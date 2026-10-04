import os
import tempfile

import pytest

import conversation_store
import memory_store


@pytest.fixture()
def memory_db(monkeypatch):
    with tempfile.TemporaryDirectory() as temp_dir:
        db_path = os.path.join(temp_dir, "test_memory.db")

        monkeypatch.setenv(
            "CAMPUSMATE_HISTORY_DB",
            db_path,
        )

        conversation_store.close()

        yield db_path

        conversation_store.close()


def test_initialize_creates_database(memory_db):
    path = memory_store.initialize()

    assert path == memory_db
    assert os.path.exists(memory_db)


def test_add_and_get_memory(memory_db):
    memory_id = memory_store.add_memory(
        "user-1",
        "I want to become an AI/ML engineer.",
        "goals",
    )

    assert memory_id

    memory = memory_store.get_memory(
        "user-1",
        memory_id,
    )

    assert memory is not None
    assert memory["content"] == "I want to become an AI/ML engineer."
    assert memory["category"] == "goals"
    assert memory["source"] == "user"


def test_list_memories(memory_db):
    memory_store.add_memory(
        "user-1",
        "I study Computer Science.",
        "education",
    )

    memory_store.add_memory(
        "user-1",
        "I like Python.",
        "technical",
    )

    memories = memory_store.list_memories("user-1")

    assert len(memories) == 2
    assert {item["category"] for item in memories} == {
        "education",
        "technical",
    }


def test_list_memories_by_category(memory_db):
    memory_store.add_memory(
        "user-1",
        "I study Computer Science.",
        "education",
    )

    memory_store.add_memory(
        "user-1",
        "I like Python.",
        "technical",
    )

    memories = memory_store.list_memories(
        "user-1",
        category="education",
    )

    assert len(memories) == 1
    assert memories[0]["content"] == "I study Computer Science."


def test_memories_are_isolated_by_owner(memory_db):
    memory_store.add_memory(
        "user-1",
        "Secret information.",
        "important",
    )

    memories = memory_store.list_memories("user-2")

    assert memories == []


def test_update_memory(memory_db):
    memory_id = memory_store.add_memory(
        "user-1",
        "I like Java.",
        "technical",
    )

    updated = memory_store.update_memory(
        "user-1",
        memory_id,
        content="I like Python.",
        category="technical",
    )

    assert updated is True

    memory = memory_store.get_memory(
        "user-1",
        memory_id,
    )

    assert memory["content"] == "I like Python."


def test_delete_memory(memory_db):
    memory_id = memory_store.add_memory(
        "user-1",
        "Temporary memory.",
        "important",
    )

    deleted = memory_store.delete_memory(
        "user-1",
        memory_id,
    )

    assert deleted is True
    assert memory_store.get_memory(
        "user-1",
        memory_id,
    ) is None


def test_clear_memories(memory_db):
    memory_store.add_memory(
        "user-1",
        "Memory one.",
        "important",
    )

    memory_store.add_memory(
        "user-1",
        "Memory two.",
        "goals",
    )

    memory_store.add_memory(
        "user-2",
        "Other user's memory.",
        "important",
    )

    deleted = memory_store.clear_memories("user-1")

    assert deleted == 2
    assert memory_store.list_memories("user-1") == []
    assert len(memory_store.list_memories("user-2")) == 1


def test_empty_memory_is_rejected(memory_db):
    memory_id = memory_store.add_memory(
        "user-1",
        "",
        "important",
    )

    assert memory_id is None