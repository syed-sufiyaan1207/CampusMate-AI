import os, types as pytypes, importlib.util, time, threading
from pathlib import Path

os.environ.setdefault('GEMINI_API_KEY', 'test-key')

ROOT = Path('.').resolve()


def _load_backend():
    spec = importlib.util.spec_from_file_location('backend_voice_test', ROOT / 'backend.py')
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _fake_client(text=None, delay=0, exc=None):
    class FakeModels:
        def generate_content(self, **kwargs):
            if delay:
                time.sleep(delay)
            if exc:
                raise exc
            return pytypes.SimpleNamespace(text=text)
    return pytypes.SimpleNamespace(models=FakeModels())


def test_local_fallback_is_minimal_and_safe():
    b = _load_backend()
    b.client = None
    assert b._local_voice_cleanup("  hello   world  ") == "Hello world."
    assert b._local_voice_cleanup("what are you doing today") == "What are you doing today?"
    # No crash / preserves content for already-punctuated text.
    out = b._local_voice_cleanup("Already fine.")
    assert "Already fine" in out


def test_gemini_correction_used_for_general_input():
    b = _load_backend()
    b.client = _fake_client("Hello, what's up? How are you?")
    out = b.correct_voice_transcript("hello what's up  how are you", timeout_s=0.5)
    assert out == "Hello, what's up? How are you?"


def test_multiple_sentences_preserved_from_model():
    b = _load_backend()
    b.client = _fake_client("Hi, how are you? What are you doing?")
    out = b.correct_voice_transcript("hi how are you what are you doing", timeout_s=0.5)
    assert out == "Hi, how are you? What are you doing?"


def test_complex_sentence_preserved_from_model():
    b = _load_backend()
    inp = "i know how binary search works explain its time complexity"
    b.client = _fake_client("I know how binary search works. Explain its time complexity.")
    out = b.correct_voice_transcript(inp, timeout_s=0.5)
    assert out == "I know how binary search works. Explain its time complexity."


def test_question_and_statement_mix():
    b = _load_backend()
    b.client = _fake_client("I finished the assignment. Can you check it?")
    out = b.correct_voice_transcript("i finished the assignment can you check it", timeout_s=0.5)
    assert out == "I finished the assignment. Can you check it?"


def test_repeated_words_can_be_cleaned_by_model():
    b = _load_backend()
    b.client = _fake_client("I want to learn Python.")
    out = b.correct_voice_transcript("i i want to to learn python", timeout_s=0.5)
    assert out == "I want to learn Python."


def test_long_paragraph_not_rejected_by_length_rule():
    b = _load_backend()
    inp = " ".join(["this is sentence number"] * 20)
    corrected = "This is sentence number. " * 10
    corrected = corrected.strip()
    b.client = _fake_client(corrected)
    out = b.correct_voice_transcript(inp, timeout_s=0.5)
    assert out == corrected


def test_technical_terms_and_identifiers_preserved():
    b = _load_backend()
    b.client = _fake_client("What does useState do in React?")
    out = b.correct_voice_transcript("what does useState do in react", timeout_s=0.5)
    assert "useState" in out
    assert "React" in out


def test_acronym_preservation_rejects_bad_rewrite():
    b = _load_backend()
    # model drops OSI acronym -> should fall back
    b.client = _fake_client("Tell me about the model.")
    inp = "tell about OSI model"
    out = b.correct_voice_transcript(inp, timeout_s=0.5)
    assert "OSI" in out


def test_already_correct_sentence_can_remain_unchanged():
    b = _load_backend()
    s = "How many types of inheritance are there in Java?"
    b.client = _fake_client(s)
    out = b.correct_voice_transcript(s, timeout_s=0.5)
    assert out == s


def test_ambiguous_or_incomplete_speech_falls_back_safely():
    b = _load_backend()
    # model returns empty/unsafe for ambiguous input
    b.client = _fake_client("")
    inp = "uh so maybe when the"
    out = b.correct_voice_transcript(inp, timeout_s=0.5)
    assert out  # non-empty
    assert "maybe" in out.lower()


def test_api_failure_falls_back():
    b = _load_backend()
    b.client = _fake_client(exc=RuntimeError("boom"))
    out = b.correct_voice_transcript("hello how are you", timeout_s=0.5)
    assert "hello" in out.lower()


def test_api_timeout_falls_back():
    b = _load_backend()
    b.client = _fake_client("Should not be used", delay=2)
    t0 = time.time()
    out = b.correct_voice_transcript("hello how are you", timeout_s=0.1)
    elapsed = time.time() - t0
    assert elapsed < 1.5
    assert out != "Should not be used"
    assert "hello" in out.lower()


def test_empty_or_invalid_output_falls_back():
    b = _load_backend()
    inp = "what is overfitting"
    b.client = _fake_client("")
    out = b.correct_voice_transcript(inp, timeout_s=0.5)
    assert "overfitting" in out.lower()

    b.client = _fake_client("Corrected:   ")
    out2 = b.correct_voice_transcript(inp, timeout_s=0.5)
    assert "overfitting" in out2.lower()


def test_answer_like_hallucination_rejected():
    b = _load_backend()
    inp = "explain binary search"
    b.client = _fake_client("Binary search is an algorithm that finds an element in a sorted array by repeatedly dividing the search interval in half. Here are the steps: Step 1 ...")
    out = b.correct_voice_transcript(inp, timeout_s=0.5)
    # should fall back, not keep the answer
    assert "Step 1" not in out
    assert "binary search" in out.lower()


def test_multiline_or_code_like_input_not_rewritten():
    b = _load_backend()
    called = {"n": 0}
    class FakeModels:
        def generate_content(self, **kwargs):
            called["n"] += 1
            return pytypes.SimpleNamespace(text="rewritten")
    b.client = pytypes.SimpleNamespace(models=FakeModels())
    code = "def foo():\n    return 1"
    out = b.correct_voice_transcript(code, timeout_s=0.5)
    assert out == code
    assert called["n"] == 0


def test_typed_messages_not_corrected_gate():
    # app.py should only correct when voice_dictated is True.
    t = (ROOT / "app.py").read_text(encoding="utf-8")
    assert 'submitted.get("voice_dictated") is True' in t
    assert "correct_voice_transcript(question)" in t


def test_no_duplicate_submission_guard_present():
    t = (ROOT / "app.py").read_text(encoding="utf-8")
    assert "request_id != st.session_state.last_processed_request_id" in t
    assert "st.session_state.stream_queue is None" in t


def test_voice_transcription_requires_manual_submit():
    t = (ROOT / "campusmate_ui/frontend/src/CampusMate.tsx").read_text(encoding="utf-8")
    # recognition sets input but does not send
    assert "Do NOT auto-submit." in t
    assert "sendPrompt(input, { voiceDictated: voiceDictatedRef.current })" in t
    # no sendPrompt call inside onresult
    onresult_block = t.split("recognition.onresult", 1)[1].split("recognition.onerror", 1)[0]
    assert "sendPrompt(" not in onresult_block


def test_editing_dictated_transcript_preserves_voice_flag():
    t = (ROOT / "campusmate_ui/frontend/src/CampusMate.tsx").read_text(encoding="utf-8")
    # onChange resets only when empty; otherwise preserves existing true flag.
    assert "if (!next.trim()) {" in t
    assert "voiceDictatedRef.current = false" in t
    assert "If already voice-dictated, keep flag true while editing." in t


def test_clearing_composer_resets_voice_flag():
    t = (ROOT / "campusmate_ui/frontend/src/CampusMate.tsx").read_text(encoding="utf-8")
    # empty composer path resets flag
    assert "if (!next.trim()) {\n                      voiceDictatedRef.current = false\n                    }" in t
    # programmatic clears also reset
    assert "const clearChat = () => {\n    voiceDictatedRef.current = false" in t
    assert "const clearAllChats = () => {\n    voiceDictatedRef.current = false" in t


def test_manual_typed_messages_remain_unflagged():
    t = (ROOT / "campusmate_ui/frontend/src/CampusMate.tsx").read_text(encoding="utf-8")
    # flag starts false by default (ref initialized false) and is only set true by dictation
    assert "const voiceDictatedRef = useRef(false)" in t
    assert "voiceDictatedRef.current = true" in t  # dictation sets it
    # manual submit sends the ref value (false when typed manually)
    assert "sendPrompt(input, { voiceDictated: voiceDictatedRef.current })" in t


def test_voice_flag_resets_on_send_and_conversation_switch():
    t = (ROOT / "campusmate_ui/frontend/src/CampusMate.tsx").read_text(encoding="utf-8")
    assert "voiceDictatedRef.current = false\n    setInput(\"\")" in t
    assert "setLocalVoiceMessages([])\n    voiceDictatedRef.current = false\n  }, [activeConversationId])" in t


def test_timeout_returns_fallback_and_worker_slot_recovers():
    b = _load_backend()
    # make sure semaphore is clean
    while b._GRAMMAR_SEMAPHORE.acquire(blocking=False):
        pass
    for _ in range(b._GRAMMAR_MAX_INFLIGHT):
        b._GRAMMAR_SEMAPHORE.release()

    b.client = _fake_client("Should not be used", delay=1.0)
    t0 = time.time()
    out = b.correct_voice_transcript("hello there how are you", timeout_s=0.1)
    elapsed = time.time() - t0
    assert elapsed < 0.8
    assert out != "Should not be used"
    assert "hello" in out.lower()
    # worker was still running; wait for it to finish and release slot
    time.sleep(1.2)
    assert b._GRAMMAR_SEMAPHORE.acquire(blocking=False) is True
    b._GRAMMAR_SEMAPHORE.release()


def test_repeated_timeouts_do_not_accumulate_unbounded_workers():
    b = _load_backend()
    # reset semaphore
    while b._GRAMMAR_SEMAPHORE.acquire(blocking=False):
        pass
    for _ in range(b._GRAMMAR_MAX_INFLIGHT):
        b._GRAMMAR_SEMAPHORE.release()

    b.client = _fake_client("late", delay=1.0)
    for _ in range(10):
        out = b.correct_voice_transcript("hello there", timeout_s=0.05)
        assert "hello" in out.lower()
    # at most max inflight slots can be occupied by still-running workers
    acquired = 0
    for _ in range(b._GRAMMAR_MAX_INFLIGHT):
        if b._GRAMMAR_SEMAPHORE.acquire(blocking=False):
            acquired += 1
    # some slots may still be held by in-flight workers; none means bounded saturation happened
    # release what we acquired
    for _ in range(acquired):
        b._GRAMMAR_SEMAPHORE.release()
    # after workers finish, all slots recover
    time.sleep(1.2)
    acquired2 = 0
    for _ in range(b._GRAMMAR_MAX_INFLIGHT):
        if b._GRAMMAR_SEMAPHORE.acquire(blocking=False):
            acquired2 += 1
    for _ in range(acquired2):
        b._GRAMMAR_SEMAPHORE.release()
    assert acquired2 == b._GRAMMAR_MAX_INFLIGHT


def test_saturation_fails_open_safely():
    b = _load_backend()
    # reset semaphore
    while b._GRAMMAR_SEMAPHORE.acquire(blocking=False):
        pass
    for _ in range(b._GRAMMAR_MAX_INFLIGHT):
        b._GRAMMAR_SEMAPHORE.release()

    b.client = _fake_client("slow", delay=1.0)
    # occupy all slots with slow calls
    threads = []
    results = []
    def call():
        results.append(b.correct_voice_transcript("hello there", timeout_s=0.05))
    for _ in range(b._GRAMMAR_MAX_INFLIGHT + 2):
        th = threading.Thread(target=call)
        threads.append(th)
        th.start()
    for th in threads:
        th.join(timeout=2)
    # all calls should return some safe fallback text (not crash/hang)
    assert len(results) == b._GRAMMAR_MAX_INFLIGHT + 2
    assert all(isinstance(r, str) and "hello" in r.lower() for r in results)
    time.sleep(1.2)
    # slots recovered
    acquired = 0
    for _ in range(b._GRAMMAR_MAX_INFLIGHT):
        if b._GRAMMAR_SEMAPHORE.acquire(blocking=False):
            acquired += 1
    for _ in range(acquired):
        b._GRAMMAR_SEMAPHORE.release()
    assert acquired == b._GRAMMAR_MAX_INFLIGHT


def test_thread_start_failure_releases_slot_and_falls_back(monkeypatch):
    b = _load_backend()
    # reset semaphore to a known full state
    while b._GRAMMAR_SEMAPHORE.acquire(blocking=False):
        pass
    for _ in range(b._GRAMMAR_MAX_INFLIGHT):
        b._GRAMMAR_SEMAPHORE.release()

    b.client = _fake_client("Should not be used")

    real_start = threading.Thread.start
    def boom(self):
        raise RuntimeError("start failed")
    monkeypatch.setattr(threading.Thread, "start", boom)

    out = b.correct_voice_transcript("hello how are you", timeout_s=0.2)

    # safe fallback returned, no exception escaped
    assert isinstance(out, str)
    assert "hello" in out.lower()
    assert out != "Should not be used"

    # semaphore capacity restored to 2/2
    acquired = 0
    for _ in range(b._GRAMMAR_MAX_INFLIGHT):
        if b._GRAMMAR_SEMAPHORE.acquire(blocking=False):
            acquired += 1
    for _ in range(acquired):
        b._GRAMMAR_SEMAPHORE.release()
    assert acquired == b._GRAMMAR_MAX_INFLIGHT

    # subsequent request can acquire slot and succeed (restore real start)
    monkeypatch.setattr(threading.Thread, "start", real_start)
    b.client = _fake_client("Hello, how are you?")
    out2 = b.correct_voice_transcript("hello how are you", timeout_s=0.5)
    assert out2 == "Hello, how are you?"
