from __future__ import annotations

import re

from memory_store import list_memories


MAX_MEMORIES = 8
MAX_MEMORY_CHARS = 2400


def _tokens(text: str) -> set[str]:
    """Return useful lowercase word tokens from text."""

    return {
        token
        for token in re.findall(r"[a-zA-Z0-9']+", text.casefold())
        if len(token) >= 3
    }


def retrieve_relevant_memories(
    owner_id: str,
    user_message: str,
    limit: int = MAX_MEMORIES,
) -> list[dict]:
    """Return memories that are relevant to the current user message."""

    if not owner_id or not user_message.strip():
        return []

    memories = list_memories(owner_id, limit=100)

    if not memories:
        return []

    query_tokens = _tokens(user_message)

    scored = []

    for memory in memories:
        content = str(memory.get("content", "")).strip()

        if not content:
            continue

        memory_tokens = _tokens(content)
        overlap = query_tokens & memory_tokens

        score = len(overlap)

        category = str(memory.get("category", "")).strip().casefold()

        if category and category in query_tokens:
            score += 2

        if score > 0:
            scored.append((score, memory))

    scored.sort(
        key=lambda item: (
            -item[0],
            -int(item[1].get("updatedAt", 0)),
        )
    )

    return [memory for _, memory in scored[: max(1, limit)]]


def build_memory_context(
    owner_id: str,
    user_message: str,
    limit: int = MAX_MEMORIES,
) -> str:
    """Build a compact memory context block for Gemini."""

    memories = retrieve_relevant_memories(
        owner_id=owner_id,
        user_message=user_message,
        limit=limit,
    )

    if not memories:
        return ""

    lines = [
        "Relevant long-term memory about the user:",
    ]

    total_chars = len(lines[0])

    for memory in memories:
        category = str(memory.get("category", "")).strip()
        content = str(memory.get("content", "")).strip()

        if not content:
            continue

        label = f"{category}: " if category else ""
        line = f"- {label}{content}"

        if total_chars + len(line) + 1 > MAX_MEMORY_CHARS:
            break

        lines.append(line)
        total_chars += len(line) + 1

    return "\n".join(lines)
