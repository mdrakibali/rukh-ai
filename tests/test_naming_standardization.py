from __future__ import annotations

import json
import tomllib
from pathlib import Path


def test_root_manifests_use_rukh_ai_identities() -> None:
    root_pkg = json.loads(Path("package.json").read_text(encoding="utf-8"))
    assert root_pkg["name"] == "rukh-ai"
    assert root_pkg["workspaces"] == [
        "apps/api-gateway",
        "apps/web",
        "apps/coworker",
        "apps/writing",
        "apps/chrome-extension",
        "packages/*",
    ]

    pyproject = tomllib.loads(Path("pyproject.toml").read_text(encoding="utf-8"))
    assert pyproject["project"]["name"] == "rukh-ai"


def test_canonical_app_and_python_service_directories_exist() -> None:
    for app_dir in ("apps/web", "apps/writing", "apps/coworker", "apps/api-gateway", "apps/chrome-extension"):
        assert Path(app_dir).is_dir(), f"Missing canonical app dir: {app_dir}"
    for legacy_dir in ("apps/web-editor", "apps/editor", "apps/api"):
        assert not Path(legacy_dir).exists(), f"Obsolete app dir still exists: {legacy_dir}"

    for svc_dir in (
        "services/api/rukh_api",
        "services/analysis/rukh_analysis",
        "services/normalizer/rukh_normalizer",
        "services/rules/rukh_rules",
        "services/spell/rukh_spell",
        "services/feedback/rukh_feedback",
        "services/suggestion_manager/rukh_suggestion_manager",
    ):
        assert Path(svc_dir).is_dir(), f"Missing canonical service package: {svc_dir}"
        assert not Path(svc_dir.replace("rukh_", "shuddho_")).exists()


def test_active_deployment_and_ci_configs_have_no_obsolete_paths() -> None:
    obsolete_tokens = (
        "apps/web-editor",
        "apps/editor",
        "@shuddho/",
        "shuddho_api",
        "shuddho_analysis",
        "shuddho_normalizer",
        "shuddho_rules",
        "shuddho_spell",
        "shuddho_feedback",
        "shuddho_suggestion_manager",
    )
    for cfg in (
        "package.json",
        "vercel.json",
        ".github/workflows/ci.yml",
        "Dockerfile",
        "Dockerfile.coworker",
        "scripts/vite-app-smoke-worker.mjs",
    ):
        content = Path(cfg).read_text(encoding="utf-8")
        for token in obsolete_tokens:
            assert token not in content, f"{cfg} still references obsolete token {token!r}"
    smoke_worker = Path("scripts/vite-app-smoke-worker.mjs").read_text(encoding="utf-8")
    assert 'directory: "web-editor"' not in smoke_worker
    assert 'directory: "editor"' not in smoke_worker


def test_persisted_and_external_compatibility_contracts_preserved() -> None:
    vercel = json.loads(Path("vercel.json").read_text(encoding="utf-8"))
    assert vercel["outputDirectory"] == "apps/web/dist"
    assert any(
        r.get("destination") == "https://shuddho-api.onrender.com/:path*"
        for r in vercel.get("rewrites", [])
    )
    assert "shuddho_coworker" in Path("services/coworker/database.py").read_text(encoding="utf-8")
    assert "shuddho-documents-v1" in Path("services/coworker/config.py").read_text(encoding="utf-8")
