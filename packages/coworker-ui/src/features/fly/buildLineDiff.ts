export type FlyDiffLine = { kind: "add" | "remove"; text: string };

/** Small, local-only line diff. Large files deliberately fall back to a safe summary. */
export function buildLineDiff(
  before: string,
  after: string,
): FlyDiffLine[] | null {
  const lines = (value: string) => {
    const normalized = value.replace(/\r\n?/g, "\n");
    if (!normalized) return [];
    const result = normalized.split("\n");
    if (result[result.length - 1] === "") result.pop();
    return result;
  };
  const left = lines(before);
  const right = lines(after);
  if (left.length > 300 || right.length > 300) return null;

  const matrix = Array.from(
    { length: left.length + 1 },
    () => new Uint16Array(right.length + 1),
  );
  for (let i = left.length - 1; i >= 0; i -= 1) {
    for (let j = right.length - 1; j >= 0; j -= 1) {
      matrix[i][j] =
        left[i] === right[j]
          ? matrix[i + 1][j + 1] + 1
          : Math.max(matrix[i + 1][j], matrix[i][j + 1]);
    }
  }

  const changes: FlyDiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < left.length || j < right.length) {
    if (i < left.length && j < right.length && left[i] === right[j]) {
      i += 1;
      j += 1;
    } else if (
      i < left.length &&
      (j >= right.length || matrix[i + 1][j] >= matrix[i][j + 1])
    ) {
      changes.push({ kind: "remove", text: left[i] });
      i += 1;
    } else if (j < right.length) {
      changes.push({ kind: "add", text: right[j] });
      j += 1;
    }
  }
  return changes;
}
