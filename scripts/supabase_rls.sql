-- CampusMate 2.0 row-level security.
-- Run after supabase_schema.sql. Safe to run repeatedly.
--
-- Every browser session sets:
--   request.jwt.claims = {"sub": "<google subject>", "role": "authenticated"}
-- and the policy compares owner_id with 'google:' || sub. A missed application
-- filter therefore cannot expose another account's rows.

ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE memories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS conversations_owner_isolation ON conversations;
CREATE POLICY conversations_owner_isolation ON conversations
    FOR ALL
    USING (
        owner_id = 'google:' || coalesce(
            nullif(current_setting('request.jwt.claims', true), '')
            ::jsonb ->> 'sub',
            ''
        )
    )
    WITH CHECK (
        owner_id = 'google:' || coalesce(
            nullif(current_setting('request.jwt.claims', true), '')
            ::jsonb ->> 'sub',
            ''
        )
    );

-- Messages inherit ownership from their parent conversation. The subquery is
-- itself filtered by the conversations policy, so a message row is visible
-- only when its parent is visible to the current subject.
DROP POLICY IF EXISTS messages_owner_isolation ON messages;
CREATE POLICY messages_owner_isolation ON messages
    FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM conversations c
            WHERE c.id = messages.conversation_id
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM conversations c
            WHERE c.id = messages.conversation_id
        )
    );

DROP POLICY IF EXISTS memories_owner_isolation ON memories;
CREATE POLICY memories_owner_isolation ON memories
    FOR ALL
    USING (
        owner_id = 'google:' || coalesce(
            nullif(current_setting('request.jwt.claims', true), '')
            ::jsonb ->> 'sub',
            ''
        )
    )
    WITH CHECK (
        owner_id = 'google:' || coalesce(
            nullif(current_setting('request.jwt.claims', true), '')
            ::jsonb ->> 'sub',
            ''
        )
    );

GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE
    ON conversations, messages, memories TO authenticated;
