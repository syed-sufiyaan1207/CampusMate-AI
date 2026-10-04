import memory_pipeline


def test_empty_message_returns_nothing():
    result = memory_pipeline.extract_and_store_memories(
        client=None,
        model_name="test-model",
        user_message="",
        owner_id="test-user",
    )

    assert result == []


def test_memories_are_stored(monkeypatch):
    def fake_extract(client, model_name, user_message):
        return [
            {
                "category": "education",
                "content": "Studies Diploma in Computer Science",
            },
            {
                "category": "goals",
                "content": "Wants to become an AI/ML engineer",
            },
        ]

    stored = []

    def fake_add_memory(owner_id, category, content, source):
        stored.append(
            {
                "owner_id": owner_id,
                "category": category,
                "content": content,
                "source": source,
            }
        )
        return f"id-{len(stored)}"

    monkeypatch.setattr(
        memory_pipeline,
        "extract_memories",
        fake_extract,
    )

    monkeypatch.setattr(
        memory_pipeline,
        "add_memory",
        fake_add_memory,
    )

    result = memory_pipeline.extract_and_store_memories(
        client="fake-client",
        model_name="test-model",
        user_message="I study CS and want to become an AI/ML engineer.",
        owner_id="test-user",
    )

    assert len(result) == 2
    assert result[0]["id"] == "id-1"
    assert result[0]["category"] == "education"
    assert result[1]["id"] == "id-2"
    assert result[1]["category"] == "goals"

    assert stored[0]["owner_id"] == "test-user"
    assert stored[0]["source"] == "user"


def test_invalid_memory_is_not_stored(monkeypatch):
    def fake_extract(client, model_name, user_message):
        return [
            {
                "category": "",
                "content": "",
            },
            {
                "category": "goals",
                "content": "Become an AI/ML engineer",
            },
        ]

    stored = []

    def fake_add_memory(owner_id, category, content, source):
        stored.append(content)
        return "valid-id"

    monkeypatch.setattr(
        memory_pipeline,
        "extract_memories",
        fake_extract,
    )

    monkeypatch.setattr(
        memory_pipeline,
        "add_memory",
        fake_add_memory,
    )

    result = memory_pipeline.extract_and_store_memories(
        client="fake-client",
        model_name="test-model",
        user_message="test",
        owner_id="test-user",
    )

    assert len(result) == 1
    assert result[0]["content"] == "Become an AI/ML engineer"
    assert stored == ["Become an AI/ML engineer"]
