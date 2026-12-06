import os, types as pytypes, importlib.util, time
from pathlib import Path

os.environ.setdefault('GEMINI_API_KEY', 'test-key')

ROOT = Path('.').resolve()


def _load_backend():
    spec = importlib.util.spec_from_file_location('backend_voice_test', ROOT / 'backend.py')
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def test_local_cleanup_capitalizes_and_punctuates():
    b = _load_backend()
    assert b._local_voice_cleanup('explain binary search') == 'Explain binary search.'
    assert b._local_voice_cleanup('what is overfitting') == 'What is overfitting?'


def test_correct_voice_transcript_uses_gemini_when_available(monkeypatch=None):
    b = _load_backend()
    class FakeModels:
        def generate_content(self, **kwargs):
            return pytypes.SimpleNamespace(text='Explain binary search to me.')
    b.client = pytypes.SimpleNamespace(models=FakeModels())
    out = b.correct_voice_transcript('explain me binary search', timeout_s=0.5)
    assert out == 'Explain binary search to me.'


def test_already_correct_sentence_can_remain_clean():
    b = _load_backend()
    class FakeModels:
        def generate_content(self, **kwargs):
            return pytypes.SimpleNamespace(text='How many types of inheritance are there in Java?')
    b.client = pytypes.SimpleNamespace(models=FakeModels())
    out = b.correct_voice_transcript('How many types of inheritance are there in Java?', timeout_s=0.5)
    assert out == 'How many types of inheritance are there in Java?'


def test_preserves_technical_terms_and_acronyms():
    b = _load_backend()
    class FakeModels:
        def generate_content(self, **kwargs):
            # Bad rewrite drops acronym - should be rejected
            return pytypes.SimpleNamespace(text='Tell me about the model.')
    b.client = pytypes.SimpleNamespace(models=FakeModels())
    out = b.correct_voice_transcript('tell about osi model', timeout_s=0.5)
    assert 'OSI' in out or 'osi' in out.lower()
    assert out.lower().startswith('tell')


def test_preserves_programming_identifiers():
    b = _load_backend()
    class FakeModels:
        def generate_content(self, **kwargs):
            return pytypes.SimpleNamespace(text='What does useState do in React?')
    b.client = pytypes.SimpleNamespace(models=FakeModels())
    out = b.correct_voice_transcript('what does useState do in react', timeout_s=0.5)
    assert 'useState' in out
    assert 'React' in out


def test_uses_original_when_correction_fails():
    b = _load_backend()
    class FakeModels:
        def generate_content(self, **kwargs):
            raise RuntimeError('boom')
    b.client = pytypes.SimpleNamespace(models=FakeModels())
    out = b.correct_voice_transcript('explain me binary search', timeout_s=0.5)
    assert out == 'Explain me binary search.' or 'binary search' in out.lower()


def test_uses_original_when_correction_times_out():
    b = _load_backend()
    class FakeModels:
        def generate_content(self, **kwargs):
            time.sleep(2)
            return pytypes.SimpleNamespace(text='Should not be used')
    b.client = pytypes.SimpleNamespace(models=FakeModels())
    t0 = time.time()
    out = b.correct_voice_transcript('explain me binary search', timeout_s=0.1)
    elapsed = time.time() - t0
    assert elapsed < 1.5
    assert 'binary search' in out.lower()
    assert out != 'Should not be used'


def test_empty_or_invalid_correction_output_falls_back():
    b = _load_backend()
    class FakeModels:
        def generate_content(self, **kwargs):
            return pytypes.SimpleNamespace(text='')
    b.client = pytypes.SimpleNamespace(models=FakeModels())
    out = b.correct_voice_transcript('what is overfitting and how reduce it', timeout_s=0.5)
    assert 'overfitting' in out.lower()

    class FakeModels2:
        def generate_content(self, **kwargs):
            return pytypes.SimpleNamespace(text='Corrected:   ')
    b.client = pytypes.SimpleNamespace(models=FakeModels2())
    out2 = b.correct_voice_transcript('what is overfitting', timeout_s=0.5)
    assert 'overfitting' in out2.lower()


def test_multiline_or_code_like_input_not_rewritten():
    b = _load_backend()
    called = {'n': 0}
    class FakeModels:
        def generate_content(self, **kwargs):
            called['n'] += 1
            return pytypes.SimpleNamespace(text='rewritten')
    b.client = pytypes.SimpleNamespace(models=FakeModels())
    code = 'def foo():\n    return 1'
    out = b.correct_voice_transcript(code, timeout_s=0.5)
    assert out == code
    assert called['n'] == 0
from pathlib import Path

ROOT = Path('.').resolve()


def test_typed_messages_not_corrected_gate():
    # app.py should only correct when voice_dictated is True.
    t = (ROOT / 'app.py').read_text(encoding='utf-8')
    assert 'submitted.get("voice_dictated") is True' in t
    assert 'correct_voice_transcript(question)' in t


def test_no_duplicate_submission_guard_present():
    t = (ROOT / 'app.py').read_text(encoding='utf-8')
    assert 'request_id != st.session_state.last_processed_request_id' in t
    assert 'st.session_state.stream_queue is None' in t


def test_voice_transcription_requires_manual_submit():
    t = (ROOT / 'campusmate_ui/frontend/src/CampusMate.tsx').read_text(encoding='utf-8')
    # recognition sets input but does not send
    assert 'Do NOT auto-submit.' in t
    assert 'sendPrompt(input, { voiceDictated: voiceDictatedRef.current })' in t
    # no sendPrompt call inside onresult
    onresult_block = t.split('recognition.onresult',1)[1].split('recognition.onerror',1)[0]
    assert 'sendPrompt(' not in onresult_block


def test_editing_dictated_transcript_preserves_voice_flag():
    t = (ROOT / 'campusmate_ui/frontend/src/CampusMate.tsx').read_text(encoding='utf-8')
    # onChange resets only when empty; otherwise preserves existing true flag.
    assert "if (!next.trim()) {" in t
    assert "voiceDictatedRef.current = false" in t
    assert "If already voice-dictated, keep flag true while editing." in t


def test_clearing_composer_resets_voice_flag():
    t = (ROOT / 'campusmate_ui/frontend/src/CampusMate.tsx').read_text(encoding='utf-8')
    # empty composer path resets flag
    assert "if (!next.trim()) {\n                      voiceDictatedRef.current = false\n                    }" in t
    # programmatic clears also reset
    assert "const clearChat = () => {\n    voiceDictatedRef.current = false" in t
    assert "const clearAllChats = () => {\n    voiceDictatedRef.current = false" in t


def test_manual_typed_messages_remain_unflagged():
    t = (ROOT / 'campusmate_ui/frontend/src/CampusMate.tsx').read_text(encoding='utf-8')
    # flag starts false by default (ref initialized false) and is only set true by dictation
    assert "const voiceDictatedRef = useRef(false)" in t
    assert "voiceDictatedRef.current = true" in t  # dictation sets it
    # manual submit sends the ref value (false when typed manually)
    assert "sendPrompt(input, { voiceDictated: voiceDictatedRef.current })" in t


def test_regression_hello_whats_up_how_are_you():
    b = _load_backend()
    b.client = None
    out = b.correct_voice_transcript("hello what's up  how are you", timeout_s=0.1)
    assert out == "Hello, what's up? How are you?"


def test_regression_what_are_you_doing_today():
    b = _load_backend()
    b.client = None
    out = b.correct_voice_transcript("what are you doing today", timeout_s=0.1)
    assert out == "What are you doing today?"


def test_regression_explain_me_binary_search():
    b = _load_backend()
    b.client = None
    out = b.correct_voice_transcript("explain me binary search", timeout_s=0.1)
    assert out == "Explain binary search to me."


def test_regression_hey_how_are_you_doing():
    b = _load_backend()
    b.client = None
    out = b.correct_voice_transcript("hey how are you doing", timeout_s=0.1)
    assert out == "Hey, how are you doing?"


def test_regression_hi_how_are_you_what_are_you_doing():
    b = _load_backend()
    b.client = None
    out = b.correct_voice_transcript("hi how are you what are you doing", timeout_s=0.1)
    assert out == "Hi, how are you? What are you doing?"


def test_regression_hey_whats_going_on():
    b = _load_backend()
    b.client = None
    out = b.correct_voice_transcript("hey what's going on", timeout_s=0.1)
    assert out == "Hey, what's going on?"


def test_regression_can_you_explain_ml_and_give_examples():
    b = _load_backend()
    b.client = None
    out = b.correct_voice_transcript("can you explain machine learning and give me examples", timeout_s=0.1)
    assert out == "Can you explain machine learning and give me examples?"


def test_regression_know_how_then_explain_time_complexity():
    b = _load_backend()
    b.client = None
    out = b.correct_voice_transcript("I know how binary search works explain its time complexity", timeout_s=0.1)
    assert out == "I know how binary search works. Explain its time complexity."


def test_voice_flag_resets_on_send_and_conversation_switch():
    t = (ROOT / 'campusmate_ui/frontend/src/CampusMate.tsx').read_text(encoding='utf-8')
    assert "voiceDictatedRef.current = false\n    setInput(\"\")" in t
    assert "setLocalVoiceMessages([])\n    voiceDictatedRef.current = false\n  }, [activeConversationId])" in t
