import queue
import time
import types as pytypes

import pytest


class _FakeChunk:
    def __init__(self, text):
        self.text = text


class _FakeStream:
    def __init__(self, items, delay_before=0, delay_between=0, hang_after=None, unblock_on_close=True):
        self._items = list(items)
        self._delay_before = delay_before
        self._delay_between = delay_between
        self._hang_after = hang_after
        self.unblock_on_close = unblock_on_close
        self.closed = False

    def __iter__(self):
        if self._delay_before:
            # Simulate blocking before first token; close() may interrupt.
            waited = 0.0
            step = 0.01
            while waited < self._delay_before:
                if self.closed and self.unblock_on_close:
                    raise RuntimeError("closed")
                time.sleep(step)
                waited += step
            if self.closed and self.unblock_on_close:
                raise RuntimeError("closed")
        for i, item in enumerate(self._items):
            if self._hang_after is not None and i >= self._hang_after:
                while not self.closed:
                    time.sleep(0.01)
                raise RuntimeError("closed")
            if self._delay_between:
                waited = 0.0
                step = 0.01
                while waited < self._delay_between:
                    if self.closed and self.unblock_on_close:
                        raise RuntimeError("closed")
                    time.sleep(step)
                    waited += step
            if self.closed and self.unblock_on_close:
                raise RuntimeError("closed")
            if isinstance(item, Exception):
                raise item
            yield item
            if self.closed and self.unblock_on_close:
                return

    def close(self):
        self.closed = True


class _FakeModels:
    def __init__(self, plan):
        # plan: list of items to return/raise per call
        self.plan = list(plan)
        self.calls = []

    def generate_content_stream(self, **kwargs):
        self.calls.append(kwargs)
        if not self.plan:
            raise AssertionError("unexpected extra model call")
        next_item = self.plan.pop(0)
        if isinstance(next_item, Exception):
            raise next_item
        if callable(next_item):
            return next_item(kwargs)
        return next_item


def _load_backend(monkeypatch):
    # import backend with stubbed streamlit secrets/client init
    import sys, importlib
    fake_st = pytypes.ModuleType('streamlit')
    class _Secrets:
        def get(self, k, d=None):
            if k == 'GEMINI_API_KEY': return 'test-key'
            return d
        def __getitem__(self,k):
            if k=='GEMINI_API_KEY': return 'test-key'
            raise KeyError(k)
    fake_st.secrets = _Secrets()
    fake_st.error = lambda *a, **k: None
    fake_st.stop = lambda *a, **k: (_ for _ in ()).throw(RuntimeError('stop'))
    fake_st.session_state = {}
    monkeypatch.setitem(sys.modules, 'streamlit', fake_st)

    # minimal google genai stubs if real package missing is not an issue; real package exists.
    if 'backend' in sys.modules:
        del sys.modules['backend']
    import backend
    importlib.reload(backend)
    return backend


def test_first_model_responds_immediately(monkeypatch):
    backend = _load_backend(monkeypatch)
    fake = _FakeModels([_FakeStream([_FakeChunk('Hello'), _FakeChunk(' world')])])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1', 'm2'])

    out = list(backend.stream_gemini_response([{'role':'user','content':'hi'}], request_id='r1', first_token_deadline_s=5))

    assert out == ['Hello', ' world']
    assert len(fake.calls) == 1


def test_first_model_fails_fallback_succeeds(monkeypatch):
    backend = _load_backend(monkeypatch)
    fake = _FakeModels([
        RuntimeError('503 unavailable'),
        _FakeStream([_FakeChunk('Recovered')]),
    ])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1', 'm2'])

    out = list(backend.stream_gemini_response([{'role':'user','content':'hi'}], request_id='r2', first_token_deadline_s=5))

    assert out == ['Recovered']
    assert len(fake.calls) == 2


def test_global_deadline_expires_before_first_token(monkeypatch):
    backend = _load_backend(monkeypatch)
    # stream that hangs before yielding
    slow = _FakeStream([_FakeChunk('late')], delay_before=2)
    fake = _FakeModels([slow])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1'])

    t0 = time.perf_counter()
    out = list(backend.stream_gemini_response([{'role':'user','content':'hi'}], request_id='r3', first_token_deadline_s=0.3))
    elapsed = time.perf_counter() - t0

    assert len(out) == 1
    assert 'too long to start a response' in out[0].lower()
    assert elapsed < 2.0
    assert slow.closed is True


def test_multiple_models_stall_but_total_stays_within_deadline(monkeypatch):
    backend = _load_backend(monkeypatch)
    slow1 = _FakeStream([_FakeChunk('late1')], delay_before=2)
    slow2 = _FakeStream([_FakeChunk('late2')], delay_before=2)
    fake = _FakeModels([slow1, slow2])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1', 'm2'])

    t0 = time.perf_counter()
    out = list(backend.stream_gemini_response([{'role':'user','content':'hi'}], request_id='r4', first_token_deadline_s=0.4))
    elapsed = time.perf_counter() - t0

    assert 'too long to start a response' in out[0].lower()
    assert elapsed < 2.0
    # should not have started a 3rd call beyond available models
    assert len(fake.calls) <= 2
    assert slow1.closed is True


def test_non_retryable_error_does_not_retry(monkeypatch):
    backend = _load_backend(monkeypatch)
    fake = _FakeModels([RuntimeError('invalid argument: bad request format')])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1', 'm2', 'm3'])

    out = list(backend.stream_gemini_response([{'role':'user','content':'hi'}], request_id='r5', first_token_deadline_s=5))

    assert len(out) == 1
    assert "couldn't process that request" in out[0].lower()
    assert len(fake.calls) == 1


def test_first_token_before_deadline_then_stream_completes(monkeypatch):
    backend = _load_backend(monkeypatch)
    # first token quickly, remaining chunks continue after the first-token deadline window.
    stream = _FakeStream([_FakeChunk('A'), _FakeChunk('B'), _FakeChunk('C')], delay_between=0.2)
    fake = _FakeModels([stream])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1'])

    out = list(backend.stream_gemini_response([{'role':'user','content':'hi'}], request_id='r6', first_token_deadline_s=1))

    assert out == ['A', 'B', 'C']


def test_no_duplicate_messages_on_midstream_error(monkeypatch):
    backend = _load_backend(monkeypatch)
    stream = _FakeStream([_FakeChunk('Hello'), RuntimeError('connection reset')])
    fake = _FakeModels([stream])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1', 'm2'])

    out = list(backend.stream_gemini_response([{'role':'user','content':'hi'}], request_id='r7', first_token_deadline_s=5))

    # first chunk yielded, then single interruption message; no retry to second model
    assert out[0] == 'Hello'
    assert len(out) == 2
    assert 'connection interrupted' in out[1].lower()
    assert len(fake.calls) == 1

def test_worker_terminates_after_timeout(monkeypatch):
    backend = _load_backend(monkeypatch)
    threads = []
    real_thread = backend.threading.Thread
    class T(real_thread):
        def __init__(self, *a, **k):
            super().__init__(*a, **k)
            threads.append(self)
    monkeypatch.setattr(backend.threading, 'Thread', T)

    slow = _FakeStream([_FakeChunk('late')], delay_before=2)
    fake = _FakeModels([slow])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1'])

    out = list(backend.stream_gemini_response([{'role':'user','content':'hi'}], request_id='r8', first_token_deadline_s=0.2))
    assert 'too long to start a response' in out[0].lower()
    time.sleep(0.2)
    assert slow.closed is True
    assert threads
    assert all(not th.is_alive() for th in threads)


def test_repeated_timeouts_do_not_accumulate_workers(monkeypatch):
    backend = _load_backend(monkeypatch)
    threads = []
    real_thread = backend.threading.Thread
    class T(real_thread):
        def __init__(self, *a, **k):
            super().__init__(*a, **k)
            threads.append(self)
    monkeypatch.setattr(backend.threading, 'Thread', T)

    def make_slow(_kwargs):
        return _FakeStream([_FakeChunk('late')], delay_before=2)
    fake = _FakeModels([make_slow, make_slow, make_slow, make_slow, make_slow])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1'])

    for i in range(5):
        out = list(backend.stream_gemini_response([{'role':'user','content':'hi'}], request_id=f'rt{i}', first_token_deadline_s=0.15))
        assert 'too long to start a response' in out[0].lower()

    time.sleep(0.3)
    alive = [th for th in threads if th.is_alive()]
    assert not alive, f"alive threads: {len(alive)}/{len(threads)}"


def test_first_token_just_before_deadline_completes(monkeypatch):
    backend = _load_backend(monkeypatch)
    # first token arrives just before deadline, rest follows
    stream = _FakeStream([_FakeChunk('A'), _FakeChunk('B')], delay_before=0.15, delay_between=0.05)
    fake = _FakeModels([stream])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1'])

    out = list(backend.stream_gemini_response([{'role':'user','content':'hi'}], request_id='r9', first_token_deadline_s=0.5))
    assert out == ['A', 'B']


def test_first_token_just_after_deadline_times_out(monkeypatch):
    backend = _load_backend(monkeypatch)
    stream = _FakeStream([_FakeChunk('late')], delay_before=0.5)
    fake = _FakeModels([stream])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1'])

    out = list(backend.stream_gemini_response([{'role':'user','content':'hi'}], request_id='r10', first_token_deadline_s=0.2))
    assert len(out) == 1
    assert 'too long to start a response' in out[0].lower()


def test_midstream_failure_no_duplicate_and_no_cross_request(monkeypatch):
    backend = _load_backend(monkeypatch)
    stream1 = _FakeStream([_FakeChunk('one'), RuntimeError('boom')])
    stream2 = _FakeStream([_FakeChunk('two'), _FakeChunk('-ok')])
    fake = _FakeModels([stream1, stream2])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1'])

    out1 = list(backend.stream_gemini_response([{'role':'user','content':'hi1'}], request_id='r11a', first_token_deadline_s=2))
    out2 = list(backend.stream_gemini_response([{'role':'user','content':'hi2'}], request_id='r11b', first_token_deadline_s=2))

    assert out1 == ['one', '\n\n[Connection interrupted. Please try again.]']
    assert out2 == ['two', '-ok']


def test_long_response_beyond_20s_total_finishes_when_chunks_keep_arriving(monkeypatch):
    backend = _load_backend(monkeypatch)
    # Simulates a long response: many chunks over time; no total cutoff when chunks keep arriving.
    stream = _FakeStream([_FakeChunk(f'p{i}') for i in range(6)], delay_between=0.05)
    fake = _FakeModels([stream])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1'])

    out = list(backend.stream_gemini_response([{'role':'user','content':'hi'}], request_id='r12', first_token_deadline_s=1))

    assert out == [f'p{i}' for i in range(6)]


def test_stalled_after_first_token_fails_safely(monkeypatch):
    backend = _load_backend(monkeypatch)
    class _HangAfterFirst(_FakeStream):
        def __iter__(self):
            yield _FakeChunk('start')
            while not self.closed:
                time.sleep(0.01)
            raise RuntimeError('closed')
    stream = _HangAfterFirst([])
    fake = _FakeModels([stream])
    monkeypatch.setattr(backend, 'client', pytypes.SimpleNamespace(models=fake))
    monkeypatch.setattr(backend, 'MODEL_NAMES', ['m1'])
    monkeypatch.setattr(backend, 'POST_FIRST_TOKEN_IDLE_TIMEOUT_S', 0.2)

    out = list(backend.stream_gemini_response([{'role':'user','content':'hi'}], request_id='r13', first_token_deadline_s=1))

    assert out[0] == 'start'
    assert len(out) == 2
    assert 'connection interrupted' in out[1].lower()
    assert stream.closed is True
