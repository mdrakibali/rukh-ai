import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

const browserReact = [
  "apps/web/**/*.{js,jsx,ts,tsx}",
  "apps/coworker/**/*.{js,jsx,ts,tsx}",
  "apps/writing/**/*.{js,jsx,ts,tsx}",
  "packages/design-system/**/*.{js,jsx,ts,tsx}",
  "packages/coworker-ui/**/*.{js,jsx,ts,tsx}",
  "packages/writing-editor/**/*.{js,jsx,ts,tsx}",
  "packages/auth/**/*.{js,jsx,ts,tsx}",
];
const sharedTypeScript = [
  "packages/shared/**/*.{js,ts,tsx}",
  "packages/nlp/**/*.{js,ts,tsx}",
  "packages/http/**/*.{js,ts,tsx}",
  "packages/coworker-client/**/*.{js,ts,tsx}",
  "packages/config/**/*.{js,ts,tsx}",
  "packages/observability/**/*.{js,ts,tsx}",
];
const tests = [
  "**/*.{test,spec}.{js,jsx,ts,tsx,mjs,cjs}",
  "**/test/**/*.{js,jsx,ts,tsx,mjs,cjs}",
  "apps/web/test/**/*.{js,jsx,ts,tsx,mjs,cjs}",
  "apps/coworker/test/**/*.{js,jsx,ts,tsx,mjs,cjs}",
  "apps/writing/test/**/*.{js,jsx,ts,tsx,mjs,cjs}",
];

const reactRecommended = react.configs.flat?.recommended ?? {
  plugins: { react },
  rules: react.configs.recommended.rules,
};
const reactRuntime = react.configs.flat?.["jsx-runtime"] ?? {
  rules: react.configs["jsx-runtime"].rules,
};
const accessibility = jsxA11y.flatConfigs?.recommended ?? {
  plugins: { "jsx-a11y": jsxA11y },
  rules: jsxA11y.configs.recommended.rules,
};
const hookRules =
  reactHooks.configs.recommended?.rules ??
  reactHooks.configs["recommended-latest"]?.rules ??
  {};

export default tseslint.config(
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/.test-dist/**",
      "**/coverage/**",
      "**/.venv/**",
      "services/coworker/migrations/**",
      "data/**",
      "ml/checkpoints/**",
      "ml/models/**",
      "**/*.min.js",
      "package-lock.json",
      "uv.lock",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx,mts,cts}"],
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "separate-type-imports" },
      ],
      "no-debugger": "error",
      "no-console": ["error", { allow: ["info", "warn", "error"] }],
    },
  },
  {
    ...reactRecommended,
    files: browserReact,
    languageOptions: {
      ...reactRecommended.languageOptions,
      globals: globals.browser,
      parserOptions: {
        ...reactRecommended.languageOptions?.parserOptions,
        ecmaFeatures: { jsx: true },
      },
    },
    settings: { ...reactRecommended.settings, react: { version: "18.3" } },
    rules: {
      ...reactRecommended.rules,
      ...reactRuntime.rules,
      "react/prop-types": "off",
      "react/no-unstable-nested-components": "error",
    },
  },
  {
    ...accessibility,
    files: ["**/*.{jsx,tsx}"],
  },
  {
    files: browserReact,
    plugins: { "react-hooks": reactHooks },
    rules: {
      ...hookRules,
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",
    },
  },
  {
    files: sharedTypeScript,
    languageOptions: { globals: globals.node },
  },
  {
    files: ["apps/api-gateway/**/*.{js,mjs,cjs,ts}"],
    languageOptions: { globals: globals.node },
    rules: { "no-console": "off" },
  },
  {
    files: ["packages/observability/**/*.ts"],
    rules: {
      "no-console": ["error", { allow: ["log", "info", "warn", "error"] }],
    },
  },
  {
    files: [
      "scripts/**/*.{js,mjs,cjs,ts}",
      "*.{js,mjs,cjs}",
      "apps/**/scripts/**/*.{js,mjs,cjs}",
    ],
    languageOptions: { globals: globals.node },
    rules: { "no-console": "off" },
  },
  {
    files: [
      "packages/**/*.mjs",
      "scripts/browser_worker.mjs",
      "scripts/vite-app-smoke-worker.mjs",
    ],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  {
    files: tests,
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
    rules: {
      "no-console": "off",
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
  {
    files: ["apps/chrome-extension/**/*.{js,ts}"],
    languageOptions: { globals: { ...globals.browser, chrome: "readonly" } },
    rules: { "no-console": "off" },
  },
  prettier,
);
