import { mkdir, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { after } from "node:test";
import { build } from "esbuild";

const directory = fileURLToPath(
  new URL("../.test-dist-mutation/", import.meta.url),
);
const output = fileURLToPath(
  new URL("../.test-dist-mutation/mutation.mjs", import.meta.url),
);
await mkdir(directory, { recursive: true });
await build({
  jsx: "automatic",
  entryPoints: [
    fileURLToPath(new URL("./mutation-foundation.cases.tsx", import.meta.url)),
  ],
  outfile: output,
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node22",
  external: [
    "react",
    "react-dom",
    "react-dom/*",
    "react-test-renderer",
    "use-sync-external-store",
    "use-sync-external-store/*",
  ],
});
await import(pathToFileURL(output).href);

after(async () => {
  await rm(directory, { recursive: true, force: true });
});
