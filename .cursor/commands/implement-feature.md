---
name: implement-feature
description: Inspect, plan, implement, review, test, and report a bounded Rukh AI feature.
---

# Implement feature

Follow this order. Do not skip from inspection to a broad rewrite.

1. **Inspect.** Read `AGENTS.md`, the matching `.agents/rules/` file, and the skill for the surface (`react-vite`, `python-fastapi`, `nlp-ml-engineering`, `agent-temporal`, or `frontend-design`).
2. **Plan.** Name the owning package, public interface, and invariants to preserve. Keep the slice bounded.
3. **Implement.** Match local patterns. Use `@/` only inside an app that owns that alias, and `@rukh/*` across packages.
4. **Review.** Read the diff for contract, security, and file-size regressions.
5. **Test.** Run the applicable typecheck, lint baseline, and workspace tests. Use `/verify-project` when the slice is wide.
6. **Report.** List files, commands, exit codes, and anything not verified.

Do not install React Router, Zustand, TanStack Query, Zod, or shadcn as part of this command.
