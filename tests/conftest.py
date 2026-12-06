"""Keep the test-suite on SQLite unless a test explicitly opts into Postgres.

Postgres RLS tests set ``CAMPUSMATE_FORCE_SQLITE=0`` themselves and configure a
throwaway database. This fixture stops a developer's real ``SUPABASE_DB_URL``
from being touched by the ordinary unit tests.
"""

import os

import pytest


@pytest.fixture(autouse=True)
def _sqlite_by_default(monkeypatch):
    if os.environ.get("CAMPUSMATE_TEST_POSTGRES") == "1":
        return

    monkeypatch.setenv("CAMPUSMATE_FORCE_SQLITE", "1")
