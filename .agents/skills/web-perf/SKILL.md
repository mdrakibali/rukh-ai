---
name: web-perf
description: Measure and improve Rukh AI Vite bundle size, startup, and interaction cost. Use for frontend performance work. Backend latency stays with performance-optimization.
---

# Web performance

Use `.agents/skills/performance-optimization/SKILL.md` for the measurement standard. This skill is the frontend slice of that standard.

## Scope

`apps/web`, `apps/coworker`, `apps/writing`, and the packages they bundle.

## Method

1. Record the current production build output and the interaction being improved.
2. Change one cause, such as an eager import, a large dependency, or a render loop.
3. Rebuild and compare the same route.
4. Report the numbers and the viewport. Do not claim a gain from inspection alone.

## Guardrails

- Preserve editor suggestion offsets, abort behavior, and Coworker approval controls.
- Do not add a second bundler.
- Do not trim Bangla fonts until a measured subset still renders conjuncts and vowel signs.

This skill has no executable scripts.
