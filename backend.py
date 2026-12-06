import queue
import random
import threading
import time
import uuid

import streamlit as st
from google import genai
from google.genai import types

from knowledge_base import KNOWLEDGE_BASE

# Benchmarked against the live model list on 2026-12-06. The flash-lite
# family returned the first streamed token in ~0.5-1.0s; the full flash models
# timed out for this project. ``flash-lite-latest`` tracks the newest supported
# low-latency model, with the pinned 3.5 and 2.5 releases as fallbacks.
MODEL_NAMES = [
    "gemini-flash-lite-latest",
    "gemini-3.5-flash-lite",
    "gemini-2.5-flash-lite",
]
# SDK transport timeout (ms). This is passed to the GenAI SDK as an overall
# request timeout (httpx request timeout / aiohttp ClientTimeout(total=...)).
# It must NOT be shorter than a legitimate long streamed response.
# First-token latency is enforced separately by FIRST_TOKEN_DEADLINE_S across
# the whole fallback/retry chain; post-first-token stalls are guarded by an
# idle watchdog in stream_gemini_response().
REQUEST_TIMEOUT_MS = 300000
FIRST_TOKEN_DEADLINE_S = 15.0
POST_FIRST_TOKEN_IDLE_TIMEOUT_S = 60.0

try:
    API_KEY = st.secrets["GEMINI_API_KEY"]
except Exception:
    st.error("âŒ GEMINI_API_KEY is missing from Streamlit Secrets.")
    st.stop()

try:
    client = genai.Client(
        api_key=API_KEY,
        http_options=types.HttpOptions(timeout=REQUEST_TIMEOUT_MS),
    )
except Exception as e:
    st.error("âŒ Could not initialize Gemini.")
    st.code(str(e))
    st.stop()


MAX_RECENT_MESSAGES = 10


def _build_conversation(messages):
    """
    Build Gemini conversation context while keeping the current
    CampusMate behavior and avoiding unnecessarily large requests.
    """

    recent_messages = messages[-MAX_RECENT_MESSAGES:]

    # Make sure the conversation starts with a user message.
    # This prevents an orphaned assistant message from becoming
    # the beginning of Gemini's context after older messages
    # have been trimmed.
    while recent_messages and recent_messages[0]["role"] != "user":
        recent_messages = recent_messages[1:]

    conversation = []

    for message in recent_messages:
        role = message["role"]

        if role == "assistant":
            role = "model"

        conversation.append(
            types.Content(
                role=role,
                parts=[types.Part(text=message["content"])],
            )
        )

    return conversation



def _close_stream(stream):
    close = getattr(stream, "close", None)
    if callable(close):
        try:
            close()
        except Exception:
            pass


def _stream_chunks_to_queue(response_stream, out, cancel_event=None):
    """Push stream chunks to a queue; always signal completion.

    If cancel_event is set, stop forwarding chunks (the consumer has timed out
    or moved on). This prevents cross-request contamination even when the
    underlying SDK iterator cannot be interrupted immediately.
    """
    try:
        for chunk in response_stream:
            if cancel_event is not None and cancel_event.is_set():
                return
            out.put(("chunk", chunk))
        if cancel_event is None or not cancel_event.is_set():
            out.put(("done", None))
    except Exception as e:
        if cancel_event is None or not cancel_event.is_set():
            out.put(("error", e))
    finally:
        # Ensure waiter never hangs if iterator exits unexpectedly.
        try:
            if cancel_event is None or not cancel_event.is_set():
                out.put_nowait(("end", None))
        except Exception:
            pass


def _log_timing(request_id, event, **fields):
    parts = [f"[campusmate-timing] event={event}"]
    if request_id:
        parts.append(f"request_id={request_id}")
    for k, v in fields.items():
        parts.append(f"{k}={v}")
    print(" ".join(parts))


def stream_gemini_response(messages, file_context=None, uploaded_file=None, request_id=None, first_token_deadline_s=None):
    """Stream Gemini response with a global first-token deadline.

    The first-token deadline applies across the whole fallback/retry chain.
    After the first token is received, the response is allowed to finish.
    """
    if not request_id:
        request_id = uuid.uuid4().hex[:12]
    deadline_s = FIRST_TOKEN_DEADLINE_S if first_token_deadline_s is None else float(first_token_deadline_s)
    deadline = time.monotonic() + max(0.0, deadline_s)
    started = time.perf_counter()

    conversation = _build_conversation(messages)
    system_instruction = KNOWLEDGE_BASE

    if file_context:
        system_instruction += (
            "\n\n# TEMPORARY UPLOADED FILE CONTEXT\n"
            "The user uploaded a file for this conversation. "
            "Use the file content when it is relevant to the user's "
            "question. Do not assume information that is not present "
            "in the file. Keep your normal CampusMate personality, "
            "teaching style, and behavior.\n\n"
            "FILE CONTENT:\n"
            f"{file_context}"
        )

    last_error = None
    last_error_code = None
    had_first_token = False
    _log_timing(request_id, "request_received", deadline_s=deadline_s)

    for model_name in MODEL_NAMES:
        for attempt in range(2):
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                _log_timing(request_id, "global_deadline_reached", model=model_name, attempt=attempt, elapsed_ms=round((time.perf_counter()-started)*1000))
                yield (
                    "CampusMate is taking too long to start a response right now. "
                    "Please try again in a moment."
                )
                return

            attempt_t0 = time.perf_counter()
            _log_timing(request_id, "gemini_attempt_start", model=model_name, attempt=attempt, remaining_ms=round(remaining*1000))
            response_stream = None
            try:
                model_contents = list(conversation)

                if uploaded_file and uploaded_file.get("data"):
                    import base64

                    raw_data = uploaded_file["data"]
                    if "," in raw_data:
                        _, raw_data = raw_data.split(",", 1)
                    file_bytes = base64.b64decode(raw_data)

                    user_text = uploaded_file.get("text", "").strip()
                    if not user_text:
                        user_text = (
                            "Analyze the uploaded document or image and "
                            "explain its main contents clearly."
                        )

                    model_contents.append(
                        types.Content(
                            role="user",
                            parts=[
                                types.Part.from_bytes(
                                    data=file_bytes,
                                    mime_type=uploaded_file.get("type", "application/pdf"),
                                ),
                                types.Part(text=user_text),
                            ],
                        )
                    )

                # SDK timeout is a transport/idle safety net; first-token is enforced
                # by the global deadline below (so we can fall back across models).
                response_stream = client.models.generate_content_stream(
                    model=model_name,
                    contents=model_contents,
                    config=types.GenerateContentConfig(
                        system_instruction=system_instruction,
                        max_output_tokens=1200,
                        http_options=types.HttpOptions(timeout=REQUEST_TIMEOUT_MS),
                    ),
                )

                q = queue.Queue()
                cancel_event = threading.Event()
                worker = threading.Thread(target=_stream_chunks_to_queue, args=(response_stream, q, cancel_event), daemon=True)
                worker.start()

                # Wait for first token within global remaining deadline.
                got_first = False
                while not got_first:
                    # Drain any already-queued item first (boundary-safe).
                    try:
                        item = q.get_nowait()
                    except queue.Empty:
                        item = None

                    if item is None:
                        remaining = deadline - time.monotonic()
                        if remaining <= 0:
                            cancel_event.set()
                            _close_stream(response_stream)
                            worker.join(timeout=1.0)
                            _log_timing(request_id, "global_deadline_reached", model=model_name, attempt=attempt, phase="first_token", elapsed_ms=round((time.perf_counter()-started)*1000), worker_alive=worker.is_alive())
                            yield (
                                "CampusMate is taking too long to start a response right now. "
                                "Please try again in a moment."
                            )
                            return
                        try:
                            item = q.get(timeout=min(remaining, 0.25))
                        except queue.Empty:
                            continue

                    kind, value = item
                    if kind == "chunk":
                        chunk_text = getattr(value, "text", None)
                        if chunk_text:
                            had_first_token = True
                            _log_timing(request_id, "first_token", model=model_name, attempt=attempt, ms=round((time.perf_counter()-attempt_t0)*1000), total_ms=round((time.perf_counter()-started)*1000))
                            yield chunk_text
                            got_first = True
                        # Non-text chunk before first token: keep waiting.
                        continue
                    if kind == "error":
                        raise value
                    if kind in ("done", "end"):
                        _log_timing(request_id, "stream_empty", model=model_name, attempt=attempt, ms=round((time.perf_counter()-attempt_t0)*1000))
                        raise RuntimeError("empty_stream")

                # After first token, drain remaining chunks without first-token deadline.
                # Use idle timeout as safety net; SDK transport timeout also applies.
                post_first_idle_s = POST_FIRST_TOKEN_IDLE_TIMEOUT_S
                while True:
                    try:
                        kind, value = q.get(timeout=post_first_idle_s)
                    except queue.Empty:
                        _close_stream(response_stream)
                        worker.join(timeout=1.0)
                        _log_timing(request_id, "post_first_token_idle_timeout", model=model_name, attempt=attempt, elapsed_ms=round((time.perf_counter()-started)*1000), worker_alive=worker.is_alive())
                        raise TimeoutError("stream_idle_timeout")
                    if kind == "chunk":
                        chunk_text = getattr(value, "text", None)
                        if chunk_text:
                            yield chunk_text
                    elif kind == "error":
                        raise value
                    elif kind in ("done", "end"):
                        break

                worker.join(timeout=1.0)
                _log_timing(request_id, "stream_complete", model=model_name, attempt=attempt, ms=round((time.perf_counter()-attempt_t0)*1000), total_ms=round((time.perf_counter()-started)*1000), worker_alive=worker.is_alive())
                return

            except Exception as e:
                _cancel = locals().get('cancel_event')
                if _cancel is not None:
                    try:
                        _cancel.set()
                    except Exception:
                        pass
                _close_stream(response_stream)
                _w = locals().get('worker')
                if _w is not None:
                    try:
                        _w.join(timeout=1.0)
                    except Exception:
                        pass
                last_error = e
                last_error_code = getattr(e, "code", None)
                error_text = str(e).lower()
                timed_out = isinstance(e, TimeoutError) or "timeout" in error_text or "deadline" in error_text or "timed out" in error_text
                transient_error = timed_out or (
                    last_error_code in {408, 429, 500, 502, 503, 504}
                    or any(code in error_text for code in ("408", "429", "500", "502", "503", "504"))
                )
                model_unavailable = (
                    last_error_code in {400, 403, 404}
                    or any(token in error_text for token in (
                        "not found", "not supported", "unsupported", "invalid model",
                        "permission", "permission_denied", "api key", "apikey",
                    ))
                )
                _log_timing(request_id, "attempt_error", model=model_name, attempt=attempt, ms=round((time.perf_counter()-attempt_t0)*1000), code=last_error_code, transient=transient_error, unavailable=model_unavailable, timed_out=timed_out, yielded=had_first_token)

                if had_first_token:
                    yield ("\n\n[Connection interrupted. Please try again.]")
                    return

                # If global deadline is already exhausted, stop now.
                if deadline - time.monotonic() <= 0:
                    _log_timing(request_id, "global_deadline_reached", model=model_name, attempt=attempt, phase="after_error", elapsed_ms=round((time.perf_counter()-started)*1000))
                    yield (
                        "CampusMate is taking too long to start a response right now. "
                        "Please try again in a moment."
                    )
                    return

                if model_unavailable:
                    break

                if not transient_error:
                    yield (
                        "Sorry, I couldn't process that request right now. "
                        "Please try again."
                    )
                    return

                # Backoff only if it won't consume remaining deadline meaninglessly.
                remaining = deadline - time.monotonic()
                if remaining > 1.0:
                    delay = min(1.0 if attempt == 0 else 2.0, max(0.0, remaining - 0.25))
                    delay += random.uniform(0.0, min(0.25, delay * 0.2 + 0.01))
                    time.sleep(min(delay, max(0.0, remaining)))

        # try next model

    if last_error_code in {408, 429, 500, 502, 503, 504} or (last_error and ("timeout" in str(last_error).lower())):
        yield (
            "CampusMate couldn't reach the AI service after trying "
            "multiple available models. Please try again in a moment."
        )
    else:
        yield (
            "Sorry, I couldn't process that request right now. "
            "Please try again."
        )
def _capitalize_first_alpha(s):
    import re
    m = re.search(r"[A-Za-z]", s)
    if not m:
        return s
    i = m.start()
    return s[:i] + s[i].upper() + s[i+1:]


def _is_question_clause(s):
    import re
    lower = s.strip().lower().strip(" .!?")
    q_starts = ("who ","what ","when ","where ","why ","how ","which ",
                "is ","are ","am ","do ","does ","did ","can ","could ",
                "will ","would ","should ","may ","might ","have ","has ","had ",
                "who'","what'","when'","where'","why'","how'",
                "who's","what's","when's","where's","why's","how's")
    if lower.startswith(q_starts):
        return True
    # common question phrases
    if lower in ("what's up", "whats up", "how are you", "how are you doing",
                 "how's it going", "hows it going", "what are you doing",
                 "what are you doing today", "what's going on", "whats going on"):
        return True
    if lower.startswith(("what's up", "whats up", "how are you", "how's it going", "hows it going",
                         "what's going on", "whats going on")):
        return True
    # Greeting + question: "Hello, what's up" / "Hey, how are you doing"
    m = re.match(r"^(?:hi|hello|hey|ok|okay|thanks|thank you)[,! ]+\s*(.+)$", lower)
    if m:
        rest = m.group(1).strip().strip(" .!?")
        if rest.startswith(q_starts):
            return True
        if rest in ("what's up", "whats up", "what's going on", "whats going on"):
            return True
        if rest.startswith(("what's up", "whats up", "how are you", "how's it going", "hows it going",
                            "what's going on", "whats going on")):
            return True
    return False


def _ensure_sentence_punctuation(s):
    s = s.rstrip()
    if not s:
        return s
    if s[-1] in ".?!":
        return s
    if _is_question_clause(s):
        return s + "?"
    return s + "."


def _split_voice_sentences(s):
    """Heuristic sentence splitter for unpunctuated voice transcripts."""
    import re
    text = " ".join(s.split()).strip()
    if not text:
        return []
    # If user already included sentence punctuation, keep it (just split on it).
    if re.search(r"[.?!]\s+\S", text) or (text.endswith((".", "?", "!")) and text.count(".")+text.count("?")+text.count("!") > 1):
        parts = re.split(r"(?<=[.?!])\s+", text)
        return [p.strip() for p in parts if p.strip()]

    parts = [text]

    # Split off leading greeting when followed by more text.
    new_parts = []
    for part in parts:
        m = re.match(r"^(hi|hello|hey|ok|okay|thanks|thank you)(\s+)(.+)$", part, flags=re.IGNORECASE)
        if m:
            greeting = m.group(1)
            rest = m.group(3).strip()
            # If rest is a question clause, keep greeting as its own intro.
            # e.g. "hey how are you doing" -> "Hey," + "how are you doing?"
            new_parts.append(greeting)
            new_parts.append(rest)
        else:
            new_parts.append(part)
    parts = new_parts

    # Split before WH-question words or clear imperative-new-sentence verbs.
    # (Do not split on auxiliary verbs like is/are/do/can to avoid breaking one question.)
    split_parts = []
    for part in parts:
        words = part.split()
        if len(words) <= 3:
            split_parts.append(part)
            continue
        indices = []
        for i, w in enumerate(words):
            if i == 0:
                continue
            wl = re.sub(r"[^A-Za-z']", "", w).lower()
            prev = re.sub(r"[^A-Za-z']", "", words[i-1]).lower() if i > 0 else ""
            is_wh = bool(re.fullmatch(r"(?:how|what|where|when|why|who|which)", wl))
            is_imperative = bool(re.fullmatch(r"(?:explain|describe|define|summarize|compare|list|tell)", wl))
            if not (is_wh or is_imperative):
                continue
            # don't split continuations like "and how", "or what", "but why"
            if prev in ("and","or","but","so","then","than","that","to","for","if","whether","because","about","of","on","in","at","by","with"):
                continue
            # don't split "know how", "see how" style mid-clauses
            if prev in ("know","see","learn","understand","explain","show","tell","teach","remember","guess","check","find","figure","me","us"):
                continue
            # for imperative verbs, be extra conservative (avoid "can you explain...", "please explain...")
            if is_imperative and prev in ("you","i","we","they","he","she","it","please","just","also","lets","let","can","could","would","will","should","may","might","do","does","did"):
                continue
            # avoid splitting very small leading fragment
            if i < 2:
                continue
            # avoid splitting if what follows is tiny
            if len(words) - i < 2:
                continue
            # imperative split only when left side looks like a completed clause (>=3 words)
            if is_imperative and (i < 3):
                continue
            indices.append(i)
        if not indices:
            split_parts.append(part)
            continue
        cut = 0
        for idx in indices:
            left = " ".join(words[cut:idx]).strip()
            right = " ".join(words[idx:]).strip()
            min_left = 3 if re.fullmatch(r"(?i)(?:explain|describe|define|summarize|compare|list|tell)", re.sub(r"[^A-Za-z']", "", words[idx])) else 2
            if len(left.split()) >= min_left and len(right.split()) >= 2:
                split_parts.append(left)
                cut = idx
        tail = " ".join(words[cut:]).strip()
        if tail:
            split_parts.append(tail)
    parts = [p for p in split_parts if p.strip()]

    # Merge a lone greeting fragment with next clause using comma when appropriate.
    merged = []
    i = 0
    while i < len(parts):
        cur = parts[i].strip()
        if i == 0 and re.fullmatch(r"(?i)hi|hello|hey|ok|okay|thanks|thank you", cur) and i+1 < len(parts):
            nxt = parts[i+1].strip()
            # "Hey, how are you doing?"
            merged.append(cur + ", " + nxt)
            i += 2
            continue
        merged.append(cur)
        i += 1
    return merged


def _local_voice_cleanup(text):
    """Fast deterministic cleanup for voice transcripts (fail-safe)."""
    import re
    if not text:
        return text
    raw = str(text).strip()
    # Don't touch code-like/multiline content.
    if "\n" in raw or "```" in raw:
        return raw
    s = " ".join(raw.split())
    if not s:
        return s

    # Safe common spoken patterns (small, deterministic).
    m = re.match(r"^explain\s+me\s+(.+)$", s, flags=re.IGNORECASE)
    if m:
        rest = m.group(1).strip().rstrip(".?!")
        return f"Explain {rest} to me."
    m = re.match(r"^tell\s+about\s+(.+)$", s, flags=re.IGNORECASE)
    if m:
        rest = m.group(1).strip().rstrip(".?!")
        return f"Tell me about {rest}."

    parts = _split_voice_sentences(s)
    out = []
    for part in parts:
        part = part.strip()
        if not part:
            continue
        part = _capitalize_first_alpha(part)
        part = _ensure_sentence_punctuation(part)
        out.append(part)
    return " ".join(out) if out else _ensure_sentence_punctuation(_capitalize_first_alpha(s))


def correct_voice_transcript(text, timeout_s=2.0):
    """Lightweight grammar correction for voice transcripts.

    Returns corrected text, or the original/locally-cleaned text on any failure.
    Never raises. Never blocks longer than timeout_s.
    """
    import re
    original = "" if text is None else str(text)
    cleaned = _local_voice_cleanup(original)
    if not cleaned:
        return original
    # Skip correction for very short/empty or code-like inputs.
    if len(cleaned) < 4 or "```" in original or "\n" in original:
        return cleaned
    if client is None:
        return cleaned

    prompt = (
        "Rewrite the following voice-transcribed message as clear, grammatically correct text. "
        "Preserve the user's original meaning and intent exactly. "
        "Do not add information, examples, or explanations. "
        "Do not remove technical terms, acronyms, programming identifiers, code, filenames, or product names. "
        "Keep it concise and natural. Return only the corrected message text.\n\n"
        f"Message: {cleaned}"
    )

    result = {"text": None}

    def _run():
        try:
            resp = client.models.generate_content(
                model=MODEL_NAMES[0],
                contents=prompt,
                config=types.GenerateContentConfig(
                    max_output_tokens=120,
                    temperature=0.0,
                    http_options=types.HttpOptions(timeout=int(max(500, timeout_s*1000))),
                ),
            )
            out = (getattr(resp, "text", None) or "").strip()
            result["text"] = out
        except Exception:
            result["text"] = None

    th = threading.Thread(target=_run, daemon=True)
    th.start()
    th.join(timeout=timeout_s)
    out = result.get("text")
    if not out:
        return cleaned
    # Sanity checks: reject obviously bad/unsafe rewrites.
    if len(out) > max(200, len(cleaned) * 3):
        return cleaned
    if len(out) < 2:
        return cleaned
    lowered = out.lower()
    if lowered.startswith(("corrected:", "rewrite:", "message:")):
        out = out.split(":", 1)[1].strip()
    if not out:
        return cleaned
    # Preserve key technical tokens if present.
    tokens = re.findall(r"\b[A-Za-z][A-Za-z0-9+_.#-]{1,}\b", cleaned)
    important = [t for t in tokens if (t.isupper() and len(t) <= 12) or any(c.isdigit() for c in t) or any(c in t for c in "+#_.") or t.lower() in ("java","python","javascript","typescript","c","c++","c#","sql","html","css","react","node","api","http","https","osi","tcp","udp","dbms","oop")]
    missing = [t for t in important if t.lower() not in out.lower()]
    if missing:
        # If correction dropped important terms, fall back.
        return cleaned
    # Do not return multi-line/markdowny junk.
    if "\n" in out or out.startswith("```"):
        return cleaned
    return out


def get_gemini_response(user_question):
    """Compatibility wrapper for non-streaming callers."""
    messages = list(st.session_state.messages[-6:])
    messages.append(
        {
            "role": "user",
            "content": user_question,
        }
    )

    return "".join(stream_gemini_response(messages))
