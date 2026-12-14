import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { createServer } from "vite";

const root = fileURLToPath(new URL("..", import.meta.url));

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

test("TypeScript @/ stays inside the owning app", () => {
  const cases = [
    [
      "apps/web",
      "apps/web/src/main.tsx",
      "@/WorkspaceShell",
      "apps/web/src/WorkspaceShell.tsx",
    ],
    [
      "apps/coworker",
      "apps/coworker/src/main.tsx",
      "@/App",
      "apps/coworker/src/App.tsx",
    ],
    [
      "apps/writing",
      "apps/writing/src/main.tsx",
      "@/App",
      "apps/writing/src/App.tsx",
    ],
    [
      "apps/chrome-extension",
      "apps/chrome-extension/src/background.ts",
      "@/background",
      "apps/chrome-extension/src/background.ts",
    ],
  ];
  for (const [app, from, specifier, expected] of cases) {
    const resolved = resolveTypeScript(app, specifier, join(root, from));
    assert.equal(relative(root, resolved).split(sep).join("/"), expected);
  }
});

test("app @/ does not resolve another app and @shared stays canonical", () => {
  const webApp = resolveTypeScript(
    "apps/web",
    "@/App",
    join(root, "apps/web/src/main.tsx"),
  );
  assert.equal(webApp, "");
  const shared = resolveTypeScript(
    "apps/web",
    "@shared/schemas/contracts",
    join(root, "apps/web/src/main.tsx"),
  );
  assert.equal(
    relative(root, shared).split(sep).join("/"),
    "shared/schemas/contracts.ts",
  );
  const gateway = JSON.parse(
    readFileSync(join(root, "apps/api-gateway/tsconfig.json"), "utf8"),
  );
  assert.equal(gateway.compilerOptions.paths, undefined);
});

test("Vite resolves @/ with the same app-local target", async () => {
  const cases = [
    [
      "apps/web/vite.config.ts",
      "apps/web/src/main.tsx",
      "@/WorkspaceShell",
      "apps/web/src/WorkspaceShell.tsx",
    ],
    [
      "apps/coworker/vite.config.ts",
      "apps/coworker/src/main.tsx",
      "@/App",
      "apps/coworker/src/App.tsx",
    ],
    [
      "apps/writing/vite.config.ts",
      "apps/writing/src/main.tsx",
      "@/App",
      "apps/writing/src/App.tsx",
    ],
  ];
  for (const [configFile, from, specifier, expected] of cases) {
    const server = await createServer({
      configFile: join(root, configFile),
      server: { middlewareMode: true },
      logLevel: "error",
    });
    try {
      const resolved = await server.pluginContainer.resolveId(
        specifier,
        join(root, from),
      );
      const id = typeof resolved === "string" ? resolved : resolved?.id;
      assert.equal(relative(root, id).split(sep).join("/"), expected);
    } finally {
      await server.close();
    }
  }
});
