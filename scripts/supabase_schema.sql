-- CampusMate 2.0 PostgreSQL schema.
-- Safe to run repeatedly in the Supabase SQL editor.
--
-- Timestamps are BIGINT milliseconds, matching the SQLite store, so existing
-- rows migrate without precision loss or type rewrites.

CREATE TABLE IF NOT EXISTS conversations (
    id            TEXT   PRIMARY KEY,
    owner_id      TEXT   NOT NULL,
    title         TEXT   NOT NULL,
    preview       TEXT   NOT NULL DEFAULT '',
    first_message TEXT   NOT NULL DEFAULT '',
    created_at    BIGINT NOT NULL,
    updated_at    BIGINT NOT NULL
);

CREATE TABLE IF NOT EXISTS messages (
    conversation_id TEXT   NOT NULL
        REFERENCES conversations(id) ON DELETE CASCADE,
    idx             INTEGER NOT NULL,
    id              TEXT   NOT NULL,
    role            TEXT   NOT NULL,
    content         TEXT   NOT NULL,
    ts              BIGINT NOT NULL,
    kind            TEXT   NOT NULL DEFAULT 'chat',
    attachments     TEXT   NOT NULL DEFAULT '[]',
    PRIMARY KEY (conversation_id, idx)
);

CREATE INDEX IF NOT EXISTS ix_conversations_owner_updated
    ON conversations(owner_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS ix_messages_conversation
    ON messages(conversation_id);

CREATE TABLE IF NOT EXISTS memories (
    id          TEXT   PRIMARY KEY,
    owner_id    TEXT   NOT NULL,
    category    TEXT   NOT NULL,
    content     TEXT   NOT NULL,
    source      TEXT   NOT NULL DEFAULT 'user',
    created_at  BIGINT NOT NULL,
    updated_at  BIGINT NOT NULL
);

CREATE INDEX IF NOT EXISTS ix_memories_owner_updated
    ON memories(owner_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS ix_memories_owner_category
    ON memories(owner_id, category);
