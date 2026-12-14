import { after } from "node:test";
import assert from "node:assert/strict";
import { mkdir, rm } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";
import test from "node:test";
import ts from "typescript";
import { createServer } from "vite";

const root = fileURLToPath(new URL("..", import.meta.url));
const directory = fileURLToPath(
  new URL("../.test-dist-form-fields/", import.meta.url),
);
const output = fileURLToPath(
  new URL("../.test-dist-form-fields/form-fields.mjs", import.meta.url),
);
await mkdir(directory, { recursive: true });
await build({
  jsx: "automatic",
  entryPoints: [
    fileURLToPath(new URL("./form-fields.cases.tsx", import.meta.url)),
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

function resolveTypeScript(appDir, specifier, fromFile) {
  const configPath = join(root, appDir, "tsconfig.json");
  const read = ts.readConfigFile(configPath, ts.sys.readFile);
  const parsed = ts.parseJsonConfigFileContent(
    read.config,
    ts.sys,
    join(root, appDir),
  );
  const resolved = ts.resolveModuleName(
    specifier,
    fromFile,
    parsed.options,
    ts.sys,
  );
  return resolved.resolvedModule?.resolvedFileName ?? "";
}

test("web, coworker, and writing resolve the forms export", async () => {
  const apps = ["apps/web", "apps/coworker", "apps/writing"];
  for (const app of apps) {
    const resolved = resolveTypeScript(
      app,
      "@rukh/design-system/forms",
      join(root, app, "src/main.tsx"),
    );
    assert.equal(
      relative(root, resolved).split(sep).join("/"),
      "packages/design-system/src/forms.ts",
    );
    const server = await createServer({
      configFile: join(root, app, "vite.config.ts"),
      server: { middlewareMode: true },
      logLevel: "error",
    });
    try {
      const viteResolved = await server.pluginContainer.resolveId(
        "@rukh/design-system/forms",
        join(root, app, "src/main.tsx"),
      );
      const id =
        typeof viteResolved === "string" ? viteResolved : viteResolved?.id;
      assert.equal(
        relative(root, id ?? "")
          .split(sep)
          .join("/"),
        "packages/design-system/src/forms.ts",
      );
    } finally {
      await server.close();
    }
  }
});

after(async () => {
  await rm(directory, { recursive: true, force: true });
});
