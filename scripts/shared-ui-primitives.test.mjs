import { after } from "node:test";
import { mkdir, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";

const directory = fileURLToPath(new URL("../.test-dist/", import.meta.url));
const output = fileURLToPath(
  new URL("../.test-dist/shared-ui-primitives.mjs", import.meta.url),
);
await mkdir(directory, { recursive: true });
await build({
  jsx: "automatic",
  entryPoints: [
    fileURLToPath(new URL("./shared-ui-primitives.cases.tsx", import.meta.url)),
  ],
  outfile: output,
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node22",
  external: ["react", "react-dom", "react-dom/*", "react-test-renderer"],
});
await import(pathToFileURL(output).href);
after(async () => {
  await rm(directory, { recursive: true, force: true });
});
