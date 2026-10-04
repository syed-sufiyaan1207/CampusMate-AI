import memory_pipeline


def test_duplicate_memory_is_skipped(monkeypatch):
    def fake_extract(client, model_name, user_message):
        return [
            {
                "category": "goals",
                "content": "Wants to become an AI/ML engineer",
            }
        ]

    monkeypatch.setattr(
        memory_pipeline,
        "extract_memories",
        fake_extract,
    )

    monkeypatch.setattr(
        memory_pipeline,
        "list_memories",
        lambda owner_id: [
            {
                "id": "existing-id",
                "category": "goals",
                "content": "Wants to become an AI/ML engineer",
            }
        ],
    )

    def should_not_be_called(*args, **kwargs):
        raise AssertionError("Duplicate memory was stored!")

    monkeypatch.setattr(
        memory_pipeline,
        "add_memory",
        should_not_be_called,
    )

    result = memory_pipeline.extract_and_store_memories(
        client="fake-client",
        model_name="test-model",
        user_message="I want to become an AI/ML engineer.",
        owner_id="test-user",
    )

    assert result == []
