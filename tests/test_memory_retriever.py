import memory_retriever


OWNER_ID = "test-owner"


def test_retrieves_relevant_memory(monkeypatch):
    memories = [
        {
            "id": "1",
            "category": "technical",
            "content": "Currently learning machine learning",
            "updatedAt": 10,
        },
        {
            "id": "2",
            "category": "goals",
            "content": "Wants to become an AI/ML engineer",
            "updatedAt": 20,
        },
    ]

    monkeypatch.setattr(
        memory_retriever,
        "list_memories",
        lambda owner_id, limit=100: memories,
    )

    result = memory_retriever.retrieve_relevant_memories(
        OWNER_ID,
        "What am I currently learning?",
    )

    assert result
    assert result[0]["content"] == "Currently learning machine learning"


def test_returns_empty_for_irrelevant_query(monkeypatch):
    memories = [
        {
            "id": "1",
            "category": "technical",
            "content": "Currently learning machine learning",
            "updatedAt": 10,
        },
    ]

    monkeypatch.setattr(
        memory_retriever,
        "list_memories",
        lambda owner_id, limit=100: memories,
    )

    result = memory_retriever.retrieve_relevant_memories(
        OWNER_ID,
        "What is the weather today?",
    )

    assert result == []


def test_retrieves_multiple_relevant_memories(monkeypatch):
    memories = [
        {
            "id": "1",
            "category": "education",
            "content": "Studying Diploma in Computer Science at MS Ramaiah",
            "updatedAt": 10,
        },
        {
            "id": "2",
            "category": "goals",
            "content": "Wants to become an AI/ML engineer",
            "updatedAt": 20,
        },
        {
            "id": "3",
            "category": "technical",
            "content": "Currently learning machine learning",
            "updatedAt": 30,
        },
    ]

    monkeypatch.setattr(
        memory_retriever,
        "list_memories",
        lambda owner_id, limit=100: memories,
    )

    result = memory_retriever.retrieve_relevant_memories(
        OWNER_ID,
        "What am I studying and what am I learning?",
    )

    contents = {memory["content"] for memory in result}

    assert "Studying Diploma in Computer Science at MS Ramaiah" in contents
    assert "Currently learning machine learning" in contents


def test_owner_id_is_passed_to_memory_store(monkeypatch):
    captured = {}

    def fake_list_memories(owner_id, limit=100):
        captured["owner_id"] = owner_id
        return []

    monkeypatch.setattr(
        memory_retriever,
        "list_memories",
        fake_list_memories,
    )

    memory_retriever.retrieve_relevant_memories(
        "specific-owner",
        "What am I learning?",
    )

    assert captured["owner_id"] == "specific-owner"


def test_limit_is_respected(monkeypatch):
    memories = [
        {
            "id": str(index),
            "category": "technical",
            "content": f"Learning topic {index}",
            "updatedAt": index,
        }
        for index in range(10)
    ]

    monkeypatch.setattr(
        memory_retriever,
        "list_memories",
        lambda owner_id, limit=100: memories,
    )

    result = memory_retriever.retrieve_relevant_memories(
        OWNER_ID,
        "What am I learning topic?",
        limit=3,
    )

    assert len(result) <= 3


def test_empty_message_returns_empty(monkeypatch):
    called = {"value": False}

    def fake_list_memories(owner_id, limit=100):
        called["value"] = True
        return []

    monkeypatch.setattr(
        memory_retriever,
        "list_memories",
        fake_list_memories,
    )

    result = memory_retriever.retrieve_relevant_memories(
        OWNER_ID,
        "   ",
    )

    assert result == []
    assert called["value"] is False


def test_empty_owner_returns_empty(monkeypatch):
    called = {"value": False}

    def fake_list_memories(owner_id, limit=100):
        called["value"] = True
        return []

    monkeypatch.setattr(
        memory_retriever,
        "list_memories",
        fake_list_memories,
    )

    result = memory_retriever.retrieve_relevant_memories(
        "",
        "What am I learning?",
    )

    assert result == []
    assert called["value"] is False


def test_build_memory_context(monkeypatch):
    memories = [
        {
            "id": "1",
            "category": "technical",
            "content": "Currently learning machine learning",
            "updatedAt": 10,
        },
    ]

    monkeypatch.setattr(
        memory_retriever,
        "list_memories",
        lambda owner_id, limit=100: memories,
    )

    context = memory_retriever.build_memory_context(
        OWNER_ID,
        "What am I currently learning?",
    )

    assert "Relevant long-term memory about the user:" in context
    assert "technical: Currently learning machine learning" in context


def test_empty_context_when_no_memories(monkeypatch):
    monkeypatch.setattr(
        memory_retriever,
        "list_memories",
        lambda owner_id, limit=100: [],
    )

    context = memory_retriever.build_memory_context(
        OWNER_ID,
        "What am I learning?",
    )

    assert context == ""


def test_context_stays_within_character_limit(monkeypatch):
    memories = [
        {
            "id": str(index),
            "category": "technical",
            "content": "Learning " + ("machine learning " * 100),
            "updatedAt": index,
        }
        for index in range(10)
    ]

    monkeypatch.setattr(
        memory_retriever,
        "list_memories",
        lambda owner_id, limit=100: memories,
    )

    context = memory_retriever.build_memory_context(
        OWNER_ID,
        "What am I learning?",
        limit=10,
    )

    assert len(context) <= memory_retriever.MAX_MEMORY_CHARS
