"""Regression tests for the frontend component build/source."""

from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
FRONTEND = ROOT / "campusmate_ui" / "frontend"
DIST = FRONTEND / "dist"


def test_campusmate_tsx_has_no_trailing_template_fence():
    """A stray ```` at EOF turned the default export into a tagged template
    call (CampusMate``), which executed the component at module load and
    crashed with "Cannot read properties of null (reading 'useState')".
    """
    source = (FRONTEND / "src" / "CampusMate.tsx").read_text(encoding="utf-8")
    stripped = source.rstrip()
    assert not stripped.endswith("```"), (
        "CampusMate.tsx ends with a stray backtick fence; this makes the "
        "bundled module call the component as a tagged template literal."
    )
    assert stripped.endswith("export default CampusMate")


def test_built_bundle_exists():
    js_files = list(DIST.glob("index-*.js"))
    css_files = list(DIST.glob("index-*.css"))
    assert js_files, "missing built frontend JS bundle in campusmate_ui/frontend/dist"
    assert css_files, "missing built frontend CSS bundle in campusmate_ui/frontend/dist"
