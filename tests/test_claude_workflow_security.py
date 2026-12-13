import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CLAUDE_WORKFLOW = ROOT / ".github" / "workflows" / "claude.yml"


def _strip_yaml_comments(text: str) -> str:
    return "\n".join(line.split("#", 1)[0] for line in text.splitlines())


def _assert_claude_workflow_secure(text: str) -> None:
    uncommented = _strip_yaml_comments(text)

    for pattern, label in (
        (r"permissions\s*:\s*write-all", "permissions: write-all"),
        (r"contents\s*:\s*write", "contents: write"),
        (r"pull-requests\s*:\s*write", "pull-requests: write"),
        (r"issues\s*:\s*write", "issues: write"),
        (r"id-token\s*:\s*write", "id-token: write"),
        (r"actions\s*:\s*read", "actions: read"),
    ):
        if re.search(pattern, uncommented):
            raise AssertionError(f"claude.yml must not grant broad permission {label!r}")

    if not re.search(r"(?m)^\s+contents\s*:\s*read\s*$", uncommented):
        raise AssertionError("claude.yml must declare least-privilege contents: read")

    is_disabled = bool(re.search(r"(?m)^\s+if\s*:\s*false\s*$", uncommented))
    if not is_disabled:
        if not re.search(
            r"uses\s*:\s*anthropics/claude-code-action@[0-9a-f]{40}\b",
            uncommented,
        ):
            raise AssertionError(
                "Enabled claude.yml must pin anthropics/claude-code-action to a 40-char SHA"
            )
        if not re.search(
            r"uses\s*:\s*actions/checkout@[0-9a-f]{40}\b",
            uncommented,
        ):
            raise AssertionError(
                "Enabled claude.yml must pin actions/checkout to a 40-char SHA"
            )
        if not re.search(
            r"(?m)^\s+if\s*:.*github\.event\.(?:comment|issue)\.author_association",
            uncommented,
        ):
            raise AssertionError(
                "Enabled claude.yml must gate execution on github.event.*.author_association"
            )


class ClaudeWorkflowSecurityTests(unittest.TestCase):
    def test_claude_workflow_is_disabled_by_default_and_least_privilege(self) -> None:
        text = CLAUDE_WORKFLOW.read_text(encoding="utf-8")
        _assert_claude_workflow_secure(text)

    def test_enabled_workflow_rejects_comment_only_author_association_and_mutable_refs(self) -> None:
        unsafe_enabled = """
name: Claude
jobs:
  claude:
    # author_association comment must not satisfy the gate
    if: contains(github.event.comment.body, '@claude')
    permissions:
      contents: read
    steps:
      - uses: actions/checkout@v4
      - uses: anthropics/claude-code-action@v1
"""
        with self.assertRaises(AssertionError):
            _assert_claude_workflow_secure(unsafe_enabled)


if __name__ == "__main__":
    unittest.main()
