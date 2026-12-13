"""Protect the cross-service boundaries established by Phase 04."""

import ast
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def imported_modules(source: Path) -> set[str]:
    result = set()
    for node in ast.walk(ast.parse(source.read_text(encoding="utf-8"))):
        if isinstance(node, ast.ImportFrom):
            package = list(source.relative_to(ROOT).parent.parts)
            prefix = package[:len(package) - node.level + 1] if node.level else []
            if node.module:
                prefix.append(node.module)
            module = ".".join(prefix)
            if module:
                result.add(module)
                result.update(f"{module}.{alias.name}" for alias in node.names)
        elif isinstance(node, ast.Import):
            result.update(alias.name for alias in node.names)
    return result


def assert_no_imports(tree: str, *forbidden: str) -> None:
    violations = [
        f"{source.relative_to(ROOT)}: {module}"
        for source in sorted((ROOT / tree).rglob("*.py"))
        for module in sorted(imported_modules(source))
        if any(module == prefix or module.startswith(prefix + ".") for prefix in forbidden)
    ]
    assert violations == []


def test_runtime_has_no_operational_script_dependencies():
    for tree in ("services", "shared"):
        assert_no_imports(tree, "scripts")


def test_coworker_does_not_import_writing_api():
    assert_no_imports("services/coworker", "services.api.shuddho_api", "shuddho_api")


def test_shared_llm_has_no_service_dependencies():
    assert_no_imports("shared/llm", "services", "shuddho_api")


def test_fly_worker_uses_canonical_contract_at_a_trusted_image_path():
    dockerfile = (ROOT / "Dockerfile.sandbox-worker").read_text(encoding="utf-8")
    entrypoint = (ROOT / "scripts/sandbox_entrypoint.py").read_text(encoding="utf-8")
    qualification = (ROOT / "scripts/sandbox_image_qualification.py").read_text(encoding="utf-8")
    assert "COPY shared/fly_stdio_contract.py /worker/fly_stdio_contract.py" in dockerfile
    assert '"fly_stdio_contract.py"' in entrypoint
    assert "assert not Path('/worker/fly_stdio_contract.py').exists()" in qualification


def test_ml_inference_reverse_dependency_is_limited_to_existing_span_helpers():
    allowed = {
        "services.analysis.shuddho_analysis.span_resolution",
        "services.analysis.shuddho_analysis.span_resolution.SentenceSpan",
        "services.analysis.shuddho_analysis.span_resolution.build_anchor_context",
        "services.analysis.shuddho_analysis.span_resolution.find_sentence_local_matches",
        "services.analysis.shuddho_analysis.span_resolution.split_sentences",
    }
    for source in (ROOT / "ml").rglob("*.py"):
        if source.is_relative_to(ROOT / "ml/evaluation"):
            continue
        imports = {name for name in imported_modules(source) if name.startswith("services.")}
        assert not imports or (
            source == ROOT / "ml/corrector/infer.py" and imports <= allowed
        ), f"{source.relative_to(ROOT)}: {sorted(imports)}"
