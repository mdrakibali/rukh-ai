import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

export function readTestStylesheet(path) {
  const css = readFileSync(path, "utf8");
  return css.replace(/^@import\s+"(\.\/[^"]+\.css)";/gm, (_, relative) =>
    readTestStylesheet(resolve(dirname(path), relative)),
  );
}
