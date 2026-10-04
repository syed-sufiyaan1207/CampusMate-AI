from memory_commands import (
    detect_memory_command,
    execute_memory_command,
)
from memory_store import add_memory, list_memories


def test_detect_remember_command():
    assert detect_memory_command(
        "Remember that my favorite language is Python."
    ) == ("remember", "my favorite language is Python")


def test_detect_forget_command():
    assert detect_memory_command(
        "Forget that I like Python."
    ) == ("forget", "I like Python")


def test_detect_clear_command():
    assert detect_memory_command(
        "Forget everything you remember about me."
    ) == ("clear", "")


def test_forget_command_deletes_matching_memory():
    owner = "test-memory-command-forget"

    add_memory(
        owner,
        "Likes testing CampusMate",
        category="important",
    )

    command = detect_memory_command(
        "Forget that I like testing CampusMate."
    )

    result = execute_memory_command(owner, command)

    assert "Forgot this memory" in result
    assert list_memories(owner) == []


def test_forget_missing_memory():
    owner = "test-memory-command-missing"

    command = detect_memory_command(
        "Forget that I like something nonexistent."
    )

    result = execute_memory_command(owner, command)

    assert result == "I couldn't find a matching memory to forget."


def test_clear_command_deletes_all_memories():
    owner = "test-memory-command-clear"

    add_memory(owner, "Likes Python", category="preferences")
    add_memory(owner, "Studies computer science", category="education")

    command = detect_memory_command(
        "Forget everything you remember about me."
    )

    result = execute_memory_command(owner, command)

    assert result == "Cleared 2 stored memories."
    assert list_memories(owner) == []


def test_non_memory_message_returns_none():
    assert detect_memory_command("What is Python?") is None