import { copyFile, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { build } from "vite";

function resolveEnvAlias(rukhName, shuddhoName) {
  const rukhVal = process.env[rukhName]?.trim() || undefined;
  const shuddhoVal = process.env[shuddhoName]?.trim() || undefined;
  if (rukhVal && shuddhoVal && rukhVal !== shuddhoVal) {
    throw new Error(
      `Conflicting environment variables set: ${rukhName} and ${shuddhoName}`,
    );
  }
  return rukhVal ?? shuddhoVal;
}

const extensionRoot = process.cwd();
const distRoot = resolve(extensionRoot, "dist");
const apiBaseUrl =
  resolveEnvAlias(
    "RUKH_EXTENSION_API_BASE_URL",
    "SHUDDHO_EXTENSION_API_BASE_URL",
  ) ??
  resolveEnvAlias("RUKH_API_BASE_URL", "SHUDDHO_API_BASE_URL") ??
  "http://127.0.0.1:4000";
const endpoint = new URL(apiBaseUrl);
if (
  !["http:", "https:"].includes(endpoint.protocol) ||
  endpoint.username ||
  endpoint.password
) {
  throw new Error(
    "The extension API must use an HTTP or HTTPS URL without embedded credentials.",
  );
}

// Chrome runs manifest content scripts as classic scripts. Bundling each
// entry also resolves extensionless TypeScript imports for the worker and popup.
for (const [index, entry] of ["background", "content", "popup"].entries()) {
  await build({
    root: extensionRoot,
    configFile: false,
    publicDir: false,
    define: {
      __SHUDDHO_EXTENSION_API_BASE_URL__: JSON.stringify(
        apiBaseUrl.replace(/\/+$/, ""),
      ),
    },
    resolve: {
      alias: [
        { find: /^@\//, replacement: resolve(extensionRoot, "src") + "/" },
        {
          find: "@shared",
          replacement: resolve(extensionRoot, "../../shared"),
        },
      ],
    },
    build: {
      target: "es2022",
      outDir: distRoot,
      emptyOutDir: index === 0,
      minify: false,
      lib: {
        entry: resolve(extensionRoot, "src", entry + ".ts"),
        name: "ShuddhoExtension",
        formats: ["iife"],
        fileName: () => "src/" + entry + ".js",
      },
    },
  });
}

const manifest = JSON.parse(
  await readFile(resolve(extensionRoot, "manifest.json"), "utf8"),
);
manifest.host_permissions = [
  ...new Set([...manifest.host_permissions, endpoint.origin + "/*"]),
];
await writeFile(
  resolve(distRoot, "manifest.json"),
  JSON.stringify(manifest, null, 2) + "\n",
);
await copyFile(
  resolve(extensionRoot, "src/popup.html"),
  resolve(distRoot, manifest.action.default_popup),
);
