from __future__ import annotations

import re

from memory_store import clear_memories, delete_memory, list_memories


def _clean(text: str) -> str:
    return " ".join((text or "").strip().split())


def detect_memory_command(message: str) -> tuple[str, str] | None:
    """Detect explicit remember/forget/clear-memory requests."""

    text = _clean(message)
    lowered = text.casefold()

    clear_patterns = (
        "forget everything you remember about me",
        "forget everything about me",
        "clear all my memories",
        "delete all my memories",
        "forget all my memories",
        "clear your memory",
        "clear my memory",
    )

    for pattern in clear_patterns:
        if pattern in lowered:
            return ("clear", "")

    remember_patterns = (
        "remember that ",
        "remember this: ",
        "don't forget that ",
        "dont forget that ",
    )

    for pattern in remember_patterns:
        if lowered.startswith(pattern):
            content = text[len(pattern):].strip(" .")
            if content:
                return ("remember", content)

    forget_patterns = (
        "forget that ",
        "forget this: ",
        "forget that i ",
        "forget i ",
    )

    for pattern in forget_patterns:
        if lowered.startswith(pattern):
            content = text[len(pattern):].strip(" .")
            if content:
                return ("forget", content)

    return None


def find_memory_forgetting(
    owner_id: str,
    requested_text: str,
) -> dict | None:
    """Find the closest stored memory using simple token overlap."""

    requested_tokens = {
        token
        for token in re.findall(r"[a-zA-Z0-9']+", requested_text.casefold())
        if len(token) >= 3
    }

    if not requested_tokens:
        return None

    best_memory = None
    best_score = 0

    for memory in list_memories(owner_id, limit=100):
        content = str(memory.get("content", ""))
        memory_tokens = {
            token
            for token in re.findall(r"[a-zA-Z0-9']+", content.casefold())
            if len(token) >= 3
        }

        score = len(requested_tokens & memory_tokens)

        if score > best_score:
            best_score = score
            best_memory = memory

    return best_memory


def execute_memory_command(
    owner_id: str,
    command: tuple[str, str],
) -> str:
    """Execute a validated explicit memory command."""

    action, content = command

    if action == "clear":
        count = len(list_memories(owner_id, limit=10000))
        clear_memories(owner_id)
        return f"Cleared {count} stored memories."

    if action == "remember":
        # Explicit remembering still goes through the normal extractor.
        # This helper only handles management commands.
        return ""

    if action == "forget":
        memory = find_memory_forgetting(owner_id, content)

        if not memory:
            return "I couldn't find a matching memory to forget."

        delete_memory(owner_id, memory["id"])
        return f'Forgot this memory: "{memory["content"]}"'

    return ""
