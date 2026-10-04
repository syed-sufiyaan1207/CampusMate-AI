from memory_extractor import (
    VALID_CATEGORIES,
    parse_memory_response,
)


def test_empty_memory_response():
    assert parse_memory_response('{"memories": []}') == []


def test_valid_memory_response():
    result = parse_memory_response(
        '{"memories":[{"category":"goals","content":"The user wants to become an AI/ML engineer."}]}'
    )
    assert len(result) == 1
    assert result[0]["category"] == "goals"


def test_multiple_memories():
    result = parse_memory_response(
        '{"memories":['
        '{"category":"education","content":"The user studies Computer Science."},'
        '{"category":"preferences","content":"The user prefers concise answers."}'
        ']}'
    )
    assert len(result) == 2


def test_invalid_category_is_rejected():
    result = parse_memory_response(
        '{"memories":[{"category":"random","content":"Some fact"}]}'
    )
    assert result == []


def test_empty_content_is_rejected():
    result = parse_memory_response(
        '{"memories":[{"category":"goals","content":""}]}'
    )
    assert result == []


def test_malformed_json_returns_empty():
    assert parse_memory_response("not json") == []


def test_markdown_fenced_json_is_supported():
    result = parse_memory_response(
        '```json\n{"memories":[{"category":"personal","content":"The user lives in Bangalore."}]}\n```'
    )
    assert len(result) == 1


def test_all_categories_are_defined():
    assert set(VALID_CATEGORIES) == {
        "personal",
        "education",
        "technical",
        "goals",
        "preferences",
        "important",
    }
