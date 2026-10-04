"""V4 memory extraction for CampusMate.

This module asks Gemini to identify durable user facts from a message.
It does not write to the database. Persistence is handled separately.
"""

from __future__ import annotations

import json
import re

from google import genai
from google.genai import types

from memory_store import VALID_CATEGORIES


MEMORY_EXTRACTION_PROMPT = """
You are the memory extraction system for CampusMate AI.

Your job is to identify ONLY durable, useful facts about the user
that CampusMate may reasonably remember for future conversations.

Good memories include:
- personal facts the user explicitly states
- education details
- technical skills or long-term learning interests
- career goals
- stable preferences
- important long-term facts

Do NOT extract:
- temporary questions
- one-time activities
- ordinary conversation
- facts about other people unless they directly matter to the user
- guesses or assumptions
- sensitive information unless the user explicitly asks CampusMate
  to remember it

Return ONLY valid JSON.

The JSON must have exactly this shape:

{
  "memories": [
    {
      "category": "personal|education|technical|goals|preferences|important",
      "content": "short factual statement"
    }
  ]
}

If there is nothing worth remembering, return:

{
  "memories": []
}

Do not include markdown.
Do not include explanations.
Do not include code fences.
"""


def _extract_json(text: str) -> dict:
    """Extract a JSON object from Gemini output."""

    if not isinstance(text, str):
        return {"memories": []}

    text = text.strip()

    if not text:
        return {"memories": []}

    # Remove accidental markdown fences.
    text = re.sub(
        r"^```(?:json)?\s*|\s*```$",
        "",
        text,
        flags=re.IGNORECASE,
    ).strip()

    try:
        parsed = json.loads(text)
    except json.JSONDecodeError:
        return {"memories": []}

    return parsed if isinstance(parsed, dict) else {"memories": []}


def validate_memories(data: dict) -> list[dict]:
    """Validate and normalize Gemini's extracted memories."""

    if not isinstance(data, dict):
        return []

    raw_memories = data.get("memories")

    if not isinstance(raw_memories, list):
        return []

    cleaned = []

    for item in raw_memories:
        if not isinstance(item, dict):
            continue

        category = item.get("category")
        content = item.get("content")

        if not isinstance(category, str):
            continue

        if not isinstance(content, str):
            continue

        category = category.strip().lower()
        content = " ".join(content.split()).strip()

        if category not in VALID_CATEGORIES:
            continue

        if not content:
            continue

        cleaned.append(
            {
                "category": category,
                "content": content[:2000],
            }
        )

    return cleaned


def parse_memory_response(text: str) -> list[dict]:
    """Parse and validate raw Gemini memory output."""

    return validate_memories(_extract_json(text))


def extract_memories(
    client: genai.Client,
    model_name: str,
    user_message: str,
) -> list[dict]:
    """Ask Gemini to extract durable memories from one user message."""

    if not isinstance(user_message, str):
        return []

    user_message = user_message.strip()

    if not user_message:
        return []

    response = client.models.generate_content(
        model=model_name,
        contents=[
            types.Content(
                role="user",
                parts=[
                    types.Part(
                        text=user_message,
                    )
                ],
            )
        ],
        config=types.GenerateContentConfig(
            system_instruction=MEMORY_EXTRACTION_PROMPT,
            max_output_tokens=500,
            temperature=0.1,
        ),
    )

    return parse_memory_response(
        getattr(response, "text", "") or ""
    )