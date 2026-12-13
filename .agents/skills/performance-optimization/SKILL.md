---
name: performance-optimization
description: Measure and optimize backend latency, NLP pipeline throughput, React rendering, or frontend bundle size with verified before/after baselines. Use for Phase 07/09 or concrete latency/bundle issues; do not use for unmeasured micro-optimizations or bypassing timeouts, safety checks, or budgets.
---

# Performance Optimization

## When to use / When not to use

- **Use** when investigating concrete latency, memory, token, query, bundle-size, or re-render bottlenecks in Shuddho writing analysis, FastAPI/Coworker DB queries, or Vite React frontends.
- **Do not use** without a reproducible baseline measurement, or to remove validation, ownership checks, rate/budget governors, or response deadlines.

## Required context and rules

- Read `.agents/rules/03-code-quality.md`, `.agents/rules/04-python.md`, `.agents/rules/07-react-vite.md`, `.agents/rules/14-testing.md`, and `docs/COWORKER_SLO.md` (if inspecting Coworker latency).

## Mandatory baseline rule

Never claim an optimization improved performance without recording:
1. The exact benchmark/profiling command or bundle report **before** changes
2. The exact bottleneck measured (e.g., N+1 SQL query, cold lexicon load, redundant re-render, bundle chunk size)
3. The identical measurement **after** changes showing delta and variance/sample size

## Workflow

1. **Establish baseline**: Measure current latency, CPU/memory, SQL query count/EXPLAIN plan, token usage, or `vite build` bundle output under fixed inputs (`shared/fixtures/` or reproducible script).
2. **Isolate bottleneck**: Profile before editing (`cProfile`/`py-spy`/SQL timing/React Profiler/Vite bundle analyzer). Target algorithmic complexity, redundant serialization, repeated normalization/regex compilation, N+1 DB queries, or unnecessary re-renders.
3. **Apply minimal safe optimization**: Preserve exact outputs, Bangla offset/grapheme correctness, cancellation semantics, and safety invariants. Avoid hidden cross-request mutable caches that leak owner data.
4. **Re-measure & verify correctness**: Re-run the exact baseline benchmark AND full functional/regression tests after the final edit.

## Verification

- Before/after metrics collected with identical inputs/environment.
- Zero correctness, span-offset, or security regressions in functional tests.

## Failure and blocker handling

- If a target environment (e.g., staging Postgres 17/18, live DeepSeek API, browser trace) is inaccessible locally, report local synthetic benchmark limits explicitly and never extrapolate production SLOs (such as 99.9%) from microbenchmarks.

## Output / handoff format

Report: Baseline measurement -> Root bottleneck -> Change made -> Post-change measurement (delta) -> Functional test results -> Environment scope/limits.
