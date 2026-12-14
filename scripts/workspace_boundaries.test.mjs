import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const readManifest = (path) =>
  JSON.parse(readFileSync(join(path, "package.json"), "utf8"));
const workspaces = ["apps", "packages"].flatMap((layer) =>
  readdirSync(join(root, layer), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => ({ layer, path: join(root, layer, entry.name) }))
    .map((workspace) => ({
      ...workspace,
      manifest: readManifest(workspace.path),
    })),
);
const packageNames = new Map(
  workspaces.map((workspace) => [workspace.manifest.name, workspace]),
);

function* sourceFiles(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (
      entry.name.startsWith(".") ||
      ["dist", "node_modules"].includes(entry.name)
    )
      continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) yield* sourceFiles(path);
    else if (/\.(?:[cm]?[jt]s|[jt]sx|css)$/.test(path)) yield path;
  }
}

function imports(file) {
  const source = readFileSync(file, "utf8");
  if (file.endsWith(".css")) {
    return Array.from(
      source.matchAll(/@import\s+(?:url\(\s*)?["']([^"']+)["']/g),
      (match) => match[1],
    );
  }
  const syntax = ts.createSourceFile(file, source, ts.ScriptTarget.Latest);
  const specifiers = [];
  const literal = (node) => {
    if (node && ts.isStringLiteralLike(node)) specifiers.push(node.text);
  };

  function visit(node) {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
      literal(node.moduleSpecifier);
    } else if (ts.isExternalModuleReference(node)) {
      literal(node.expression);
    } else if (
      ts.isImportTypeNode(node) &&
      ts.isLiteralTypeNode(node.argument)
    ) {
      literal(node.argument.literal);
    } else if (ts.isCallExpression(node)) {
      const callee = node.expression.getText(syntax);
      const first = node.arguments[0];
      if (["import", "require", "require.resolve"].includes(callee))
        literal(first);
      if (callee === "import.meta.glob" && first) {
        if (ts.isArrayLiteralExpression(first)) first.elements.forEach(literal);
        else literal(first);
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(syntax);
  return specifiers;
}

function checkImports(owner, files) {
  const errors = [];
  const { manifest } = owner;
  const declared = {
    ...manifest.dependencies,
    ...manifest.devDependencies,
    ...manifest.peerDependencies,
    ...manifest.optionalDependencies,
  };

  for (const file of files) {
    for (const specifier of imports(file)) {
      const location = relative(root, file);
      if (/^(?:node:|https?:|@shared\/)/.test(specifier)) continue;
      if (specifier.startsWith("@/")) {
        const ownerRel = owner.path
          ? relative(root, owner.path).split(sep).join("/")
          : "";
        const aliasApps = new Set([
          "apps/web",
          "apps/coworker",
          "apps/writing",
          "apps/chrome-extension",
        ]);
        if (!aliasApps.has(ownerRel)) {
          errors.push(
            `${location} uses @/ outside an app-local alias (${ownerRel || "scripts"})`,
          );
          continue;
        }
        const target = resolve(
          owner.path,
          "src",
          specifier.slice(2).split(/[?*{]/, 1)[0],
        );
        const sourceRoot = join(owner.path, "src") + sep;
        if (
          target !== join(owner.path, "src") &&
          !target.startsWith(sourceRoot)
        ) {
          errors.push(`${location} @/ alias escapes ${ownerRel}: ${specifier}`);
        }
        continue;
      }
      if (specifier.startsWith(".")) {
        const path = resolve(dirname(file), specifier.split(/[?*{]/, 1)[0]);
        const application = workspaces.find(
          (workspace) =>
            workspace.layer === "apps" && path.startsWith(workspace.path + sep),
        );
        if (application && application !== owner)
          errors.push(
            `${location} imports private application source ${specifier}`,
          );
        continue;
      }
      const name = specifier
        .split("/")
        .slice(0, specifier.startsWith("@") ? 2 : 1)
        .join("/");
      if (name === manifest.name) continue;
      if (
        packageNames.get(name)?.layer === "apps" &&
        owner !== packageNames.get(name)
      ) {
        errors.push(`${location} depends on application workspace ${name}`);
      }
      if (!Object.hasOwn(declared, name))
        errors.push(`${location} uses undeclared dependency ${name}`);
    }
  }
  return errors;
}

test("workspace imports follow application and package boundaries", () => {
  const errors = workspaces.flatMap((owner) =>
    checkImports(owner, sourceFiles(owner.path)),
  );
  assert.deepEqual(errors, []);
});

test("root scripts declare their direct dependencies", () => {
  const manifest = readManifest(root);
  assert.deepEqual(
    checkImports({ manifest }, sourceFiles(join(root, "scripts"))),
    [],
  );
});

test("Coworker client and browser HTTP transport each have one owner", () => {
  for (const [declaration, owner] of [
    ["class CoworkerClient", "packages/coworker-client/src/client.ts"],
    ["function fetchWithTimeout", "packages/http/src/fetchWithTimeout.ts"],
  ]) {
    const implementations = workspaces
      .flatMap((workspace) => Array.from(sourceFiles(workspace.path)))
      .filter(
        (file) => file.includes(sep + "src" + sep) && !file.endsWith(".css"),
      )
      .filter((file) =>
        readFileSync(file, "utf8").includes(
          "export " +
            (declaration.startsWith("function") ? "async " : "") +
            declaration,
        ),
      )
      .map((file) => relative(root, file));
    assert.deepEqual(implementations, [owner]);
  }
});
