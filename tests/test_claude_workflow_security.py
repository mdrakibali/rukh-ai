import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CLAUDE_WORKFLOW = ROOT / ".github" / "workflows" / "claude.yml"


class ClaudeWorkflowSecurityTests(unittest.TestCase):
    def test_claude_workflow_is_disabled_by_default_and_least_privilege(self) -> None:
        text = CLAUDE_WORKFLOW.read_text(encoding="utf-8")

        for forbidden_perm in (
            "contents: write",
            "pull-requests: write",
            "issues: write",
            "id-token: write",
            "actions: read",
        ):
            self.assertNotIn(
                forbidden_perm,
                text,
                f"claude.yml must not grant broad permission {forbidden_perm!r}",
            )

        self.assertRegex(text, r"(?m)^\s+contents:\s*read\s*$")

        is_disabled = bool(re.search(r"(?m)^\s+if:\s*false\s*$", text))
        if not is_disabled:
            self.assertNotIn(
                "anthropics/claude-code-action@beta",
                text,
                "Enabled claude.yml must pin anthropics/claude-code-action to a 40-char SHA",
            )
            self.assertIn("author_association", text)


if __name__ == "__main__":
    unittest.main()
