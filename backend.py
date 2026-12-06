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
def _local_voice_cleanup(text):
    """Minimal deterministic fallback for voice transcripts.

    This is intentionally conservative: it normalizes whitespace/capitalization/
    terminal punctuation only. It is NOT full grammar correction; Gemini is the
    primary correction engine when available.
    """
    import re
    if text is None:
        return text
    raw = str(text)
    if not raw.strip():
        return raw.strip()
    # Don't touch code-like/multiline content.
    if "\n" in raw or "```" in raw:
        return raw.strip()
    s = " ".join(raw.split()).strip()
    if not s:
        return s

    # Capitalize first alphabetic character.
    m = re.search(r"[A-Za-z]", s)
    if m:
        i = m.start()
        s = s[:i] + s[i].upper() + s[i + 1:]

    # Ensure terminal punctuation when missing.
    if s and s[-1] not in ".?!":
        # Heuristic: question-like starts get '?', otherwise '.'.
        lower = s.lower()
        q_start = ("who ", "what ", "when ", "where ", "why ", "how ", "which ",
                   "is ", "are ", "am ", "do ", "does ", "did ", "can ", "could ",
                   "will ", "would ", "should ", "may ", "might ", "have ", "has ", "had ",
                   "who'", "what'", "when'", "where'", "why'", "how'")
        if lower.startswith(q_start):
            s += "?"
        else:
            s += "."
    return s


def _looks_like_unsafe_correction(original: str, corrected: str) -> bool:
    """Reject corrections that are likely hallucinated/answers/meaning-changing."""
    import re
    orig = " ".join(str(original).split()).strip()
    cand = " ".join(str(corrected).split()).strip()
    if not cand:
        return True
    if "\n" in corrected or "```" in corrected:
        return True
    # Too short/too long relative to original.
    if len(cand) < 2:
        return True
    if len(cand) > max(240, len(orig) * 4):
        return True
    # Refusal/answer-y preambles.
    low = cand.lower()
    bad_prefixes = (
        "corrected:", "correction:", "rewrite:", "rewritten:", "message:",
        "here is", "here's", "sure", "i can", "i can't", "i cannot",
        "the corrected", "corrected transcript", "transcript:",
    )
    if low.startswith(bad_prefixes):
        # allow stripping prefix elsewhere; but if it still starts this way it's suspicious
        return True

    # If model answered instead of correcting (very long explanatory output), reject.
    # (Length ratio already handled; this catches obvious answer patterns.)
    answer_markers = (
        "as an ai", "i am an ai", "here are", "let me explain", "in summary",
        "the answer is", "you should", "you can use", "steps:", "step 1",
    )
    if any(m in low for m in answer_markers) and len(cand) > len(orig) + 80:
        return True

    # Preserve important technical tokens/numbers/acronyms/identifiers.
    orig_tokens = re.findall(r"[A-Za-z][A-Za-z0-9+_.#-]*|\d+(?:\.\d+)?", orig)
    important = []
    for raw_tok in orig_tokens:
        tok = raw_tok.strip(".,;:!?()[]{}\"'")
        if not tok:
            continue
        if tok.isdigit() or re.fullmatch(r"\d+(?:\.\d+)?", tok):
            important.append(tok)
            continue
        if any(c.isdigit() for c in tok) or any(c in tok for c in "+#_"):
            important.append(tok)
            continue
        # dots/hyphens inside identifiers (node.js, e-mail-like tokens) matter,
        # but trailing sentence punctuation should not.
        if "." in tok or (tok.count("-") > 0 and not tok.startswith("-")):
            # keep likely identifiers like node.js; skip normal words
            if any(c.isalpha() for c in tok) and any(c in tok for c in "._"):
                important.append(tok)
                continue
        if tok.isupper() and 2 <= len(tok) <= 12:
            important.append(tok)
            continue
        # Common tech/proper nouns worth preserving when present.
        if tok.lower() in {
            "java","python","javascript","typescript","c","c++","c#","sql","html","css",
            "react","node","api","http","https","tcp","udp","osi","dbms","oop","llm",
            "gemini","supabase","postgresql","sqlite","streamlit","github","oauth"
        }:
            important.append(tok)
    cand_lower = cand.lower()
    missing = [tok for tok in important if tok.lower() not in cand_lower]
    if missing:
        return True

    return False


def _strip_correction_preamble(text: str) -> str:
    s = str(text or "").strip()
    low = s.lower()
    for prefix in ("corrected transcript:", "corrected:", "correction:", "rewrite:", "rewritten:", "message:", "transcript:"):
        if low.startswith(prefix):
            s = s.split(":", 1)[1].strip()
            break
    # Remove wrapping quotes.
    if len(s) >= 2 and ((s[0] == '"' and s[-1] == '"') or (s[0] == "'" and s[-1] == "'")):
        s = s[1:-1].strip()
    return s


# Bounded voice-correction concurrency: prevents unbounded background thread
# accumulation when Gemini is slow/timed out. Saturation fails open.
_GRAMMAR_MAX_INFLIGHT = 2
_GRAMMAR_SEMAPHORE = threading.BoundedSemaphore(_GRAMMAR_MAX_INFLIGHT)
# google-genai SDK enforces minimum http_options timeout of 10s.
# Caller wait is bounded separately; workers hold a semaphore slot until done.
_GRAMMAR_SDK_TIMEOUT_MS = 10000
_GRAMMAR_CALLER_TIMEOUT_S = 4.0


def correct_voice_transcript(text, timeout_s=None):
    """General-purpose voice transcript correction.

    Primary: Gemini correction (language model) with strict instructions.
    Fallback: minimal deterministic local cleanup (not full grammar correction).
    Never raises. Caller wait is bounded; in-flight workers are bounded.
    """
    original = "" if text is None else str(text)
    cleaned = _local_voice_cleanup(original)
    if not cleaned:
        return original
    # Skip model correction for very short/empty or code-like inputs.
    if len(cleaned) < 2 or "```" in original or "\n" in original:
        return cleaned
    if client is None:
        return cleaned

    caller_timeout = _GRAMMAR_CALLER_TIMEOUT_S if timeout_s is None else max(0.1, float(timeout_s))
    # Fail open on saturation (bounded concurrency).
    acquired = _GRAMMAR_SEMAPHORE.acquire(blocking=False)
    if not acquired:
        return cleaned

    prompt = (
        "You are a transcript correction engine. Correct the user's voice transcript.\n"
        "Rules:\n"
        "- Return ONLY the corrected transcript text.\n"
        "- Do NOT answer questions, explain, summarize, or add information.\n"
        "- Do NOT remove or change the intended meaning.\n"
        "- Preserve technical terms, code, identifiers, acronyms, names, and numbers exactly when appropriate.\n"
        "- Fix grammar, punctuation, capitalization, spelling, repeated words, and sentence boundaries.\n"
        "- Split into multiple sentences when the transcript clearly contains multiple thoughts/questions.\n"
        "- If the transcript is already correct, return it unchanged.\n"
        "- If meaning is ambiguous, make the smallest safe correction.\n\n"
        f"Transcript:\n{cleaned}"
    )

    result = {"text": None, "done": False}

    def _run():
        try:
            resp = client.models.generate_content(
                model=MODEL_NAMES[0],
                contents=prompt,
                config=types.GenerateContentConfig(
                    max_output_tokens=min(512, max(120, len(cleaned) * 4)),
                    temperature=0.0,
                    http_options=types.HttpOptions(timeout=_GRAMMAR_SDK_TIMEOUT_MS),
                ),
            )
            out = (getattr(resp, "text", None) or "").strip()
            result["text"] = out
        except Exception:
            result["text"] = None
        finally:
            result["done"] = True
            try:
                _GRAMMAR_SEMAPHORE.release()
            except Exception:
                pass

    th = threading.Thread(target=_run, daemon=True, name="cm-grammar")
    try:
        th.start()
    except Exception:
        _GRAMMAR_SEMAPHORE.release()
        return cleaned
    th.join(timeout=caller_timeout)
    if not result.get("done"):
        # Caller timed out; worker holds one bounded slot until SDK returns/fails.
        return cleaned
    out = result.get("text")
    if not out:
        return cleaned

    out = _strip_correction_preamble(out)
    if _looks_like_unsafe_correction(cleaned, out):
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
