from __future__ import annotations

from memory_extractor import extract_memories
from memory_store import add_memory, list_memories


def extract_and_store_memories(
    client,
    model_name: str,
    user_message: str,
    owner_id: str,
) -> list[dict]:
    """Extract useful memories and persist only new ones."""

    if not user_message or not user_message.strip():
        return []

    memories = extract_memories(
        client,
        model_name,
        user_message.strip(),
    )

    existing = list_memories(owner_id)

    existing_pairs = {
        (
            memory.get("category", "").strip(),
            memory.get("content", "").strip().casefold(),
        )
        for memory in existing
    }

    stored = []

    for memory in memories:
        category = memory.get("category", "").strip()
        content = memory.get("content", "").strip()

        if not category or not content:
            continue

        key = (category, content.casefold())

        if key in existing_pairs:
            continue

        memory_id = add_memory(
            owner_id=owner_id,
            category=category,
            content=content,
            source="user",
        )

        stored.append(
            {
                "id": memory_id,
                "category": category,
                "content": content,
            }
        )

        existing_pairs.add(key)

    return stored
