import type {
  FlyRepositoryTest,
  FlyStdioPlan,
  FlyTestProfile,
  FlyWorkspaceManifest,
} from "@rukh/coworker-client";

export const sha256 = (value: unknown): value is string =>
  typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
const emptySha256 =
  "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
const uint = (value: unknown): value is number =>
  Number.isSafeInteger(value) && Number(value) >= 0;
const caseId = (value: unknown): value is string =>
  typeof value === "string" &&
  Array.from(value).length >= 1 &&
  Array.from(value).length <= 64 &&
  value.trim() === value &&
  !/[\x00-\x1f\x7f]/.test(value);

export function admittedProfile(
  test: FlyRepositoryTest,
): FlyTestProfile | null {
  if (test.test_profile !== undefined) {
    return test.test_profile === "python_unittest" ||
      test.test_profile === "python_stdio_v1"
      ? test.test_profile
      : null;
  }
  // Only old, unverified unittest DTOs can omit the server's profile identity.
  const reported = test.result.repository_test?.profile;
  return reported === undefined || reported === "python_unittest"
    ? "python_unittest"
    : null;
}

export function validStdioPlan(
  plan: FlyStdioPlan | null | undefined,
): plan is FlyStdioPlan {
  return Boolean(
    plan &&
    typeof plan.case_manifest_path === "string" &&
    plan.case_manifest_path &&
    typeof plan.entrypoint === "string" &&
    plan.entrypoint &&
    typeof plan.case_manifest_version_id === "string" &&
    plan.case_manifest_version_id &&
    sha256(plan.case_manifest_sha256) &&
    sha256(plan.plan_sha256) &&
    uint(plan.declared_cases) &&
    plan.declared_cases >= 1 &&
    plan.declared_cases <= 8 &&
    Array.isArray(plan.case_ids) &&
    plan.case_ids.length === plan.declared_cases &&
    plan.case_ids.every(caseId) &&
    new Set(plan.case_ids).size === plan.declared_cases,
  );
}

export function verifiedFunctionalResult(test: FlyRepositoryTest): boolean {
  const proof = test.result.repository_test;
  const plan = test.stdio_plan;
  if (
    test.test_profile !== "python_stdio_v1" ||
    !validStdioPlan(plan) ||
    test.result.test_result_verified !== true ||
    test.result.test_evidence_trust !== "trusted_stdio_supervisor" ||
    test.result.executor_contract !== "bwrap-python311-stdio-v1" ||
    proof?.profile !== "python_stdio_v1" ||
    proof.version !== 2 ||
    !uint(proof.tests_run) ||
    proof.tests_run < 1 ||
    proof.tests_run > 8 ||
    proof.declared_cases !== proof.tests_run ||
    proof.skipped !== 0 ||
    !uint(proof.failures) ||
    !uint(proof.errors) ||
    !sha256(proof.snapshot_sha256) ||
    !sha256(test.source_sha256) ||
    proof.snapshot_sha256 !== test.source_sha256 ||
    proof.attempt !== test.attempts ||
    !uint(proof.attempt) ||
    proof.attempt < 1 ||
    proof.case_manifest_sha256 !== plan.case_manifest_sha256 ||
    proof.plan_sha256 !== plan.plan_sha256 ||
    proof.case_manifest_path !== plan.case_manifest_path ||
    proof.entrypoint !== plan.entrypoint ||
    proof.declared_cases !== plan.declared_cases ||
    !Array.isArray(proof.cases) ||
    proof.cases.length !== proof.tests_run ||
    !proof.cases.every(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        !Array.isArray(item) &&
        caseId(item.id) &&
        Number.isSafeInteger(item.exit_code) &&
        item.exit_code !== 125 &&
        typeof item.passed === "boolean" &&
        (!item.passed || item.exit_code === 0) &&
        uint(item.stdout_bytes) &&
        uint(item.stderr_bytes) &&
        uint(item.elapsed_ms) &&
        sha256(item.stdout_sha256) &&
        sha256(item.stderr_sha256) &&
        (item.stdout_bytes > 0 || item.stdout_sha256 === emptySha256) &&
        (item.stderr_bytes > 0 || item.stderr_sha256 === emptySha256),
    ) ||
    proof.cases.some((item, index) => item.id !== plan.case_ids[index])
  )
    return false;
  const errors = proof.cases.filter((item) => item.exit_code !== 0).length;
  const failures = proof.cases.filter(
    (item) => item.exit_code === 0 && !item.passed,
  ).length;
  const passed = errors === 0 && failures === 0;
  return (
    proof.errors === errors &&
    proof.failures === failures &&
    proof.outcome === (passed ? "passed" : "failed") &&
    test.result.exit_code === (passed ? 0 : 1)
  );
}

export function functionalPreview(
  workspace: FlyWorkspaceManifest | null,
  path: string,
) {
  const file = workspace?.files.find((item) => item.path === path);
  if (!file) return null;
  try {
    const plan = JSON.parse(file.content);
    if (
      plan.version !== 1 ||
      plan.profile !== "python_stdio_v1" ||
      !Array.isArray(plan.cases) ||
      plan.cases.length < 1 ||
      plan.cases.length > 8 ||
      typeof plan.entrypoint !== "string" ||
      !plan.entrypoint.endsWith(".py") ||
      !workspace?.files.some((item) => item.path === plan.entrypoint) ||
      new Set(plan.cases.map((item: { id?: string }) => item?.id)).size !==
        plan.cases.length ||
      !plan.cases.every(
        (item: { id?: string; stdin?: string; expected_stdout?: string }) =>
          item &&
          caseId(item.id) &&
          typeof item.stdin === "string" &&
          typeof item.expected_stdout === "string" &&
          new TextEncoder().encode(item.stdin).length <= 4096 &&
          new TextEncoder().encode(item.expected_stdout).length <= 4096,
      )
    )
      return null;
    return {
      file,
      entrypoint: plan.entrypoint as string,
      count: plan.cases.length as number,
      caseIds: plan.cases.map((item: { id: string }) => item.id),
    };
  } catch {
    return null;
  }
}

export function flyTestState(test: FlyRepositoryTest): string {
  if (test.state === "prepared") return "Queued";
  if (test.state === "running") return "Running";
  if (test.state === "cancelled") return "Cancelled";
  if (test.state === "failed") return "Failed";
  if (test.state !== "succeeded") return "Unavailable";
  if (
    verifiedFunctionalResult(test) &&
    test.result.repository_test?.outcome === "passed"
  )
    return "Passed";
  const proof = test.result.repository_test;
  return admittedProfile(test) === "python_unittest" &&
    test.result.exit_code === 0 &&
    proof?.version === 1 &&
    proof.profile === "python_unittest" &&
    Number.isSafeInteger(proof.tests_run) &&
    proof.tests_run > 0 &&
    Number.isSafeInteger(proof.skipped) &&
    proof.skipped >= 0 &&
    proof.tests_run > proof.skipped &&
    proof.failures === 0 &&
    proof.errors === 0 &&
    proof.outcome === "passed"
    ? "Completed — unverified"
    : "Unavailable";
}
