/** @type {import("prettier").Config & import("prettier-plugin-tailwindcss").PluginOptions} */
const config = {
  semi: true,
  singleQuote: false,
  tabWidth: 2,
  trailingComma: "all",
  printWidth: 80,
  plugins: ["prettier-plugin-tailwindcss"],
  tailwindStylesheet: "./apps/web/src/globals.css",
  tailwindFunctions: ["cn", "cva", "clsx"],
  overrides: [
    {
      files: ["apps/coworker/**/*.{js,jsx,ts,tsx,mjs,cjs,css}"],
      options: { tailwindStylesheet: "./apps/coworker/src/globals.css" },
    },
    {
      files: ["apps/writing/**/*.{js,jsx,ts,tsx,mjs,cjs,css}"],
      options: { tailwindStylesheet: "./apps/writing/src/globals.css" },
    },
    {
      files: [
        "packages/design-system/**/*.{js,jsx,ts,tsx,mjs,cjs,css}",
        "packages/coworker-ui/**/*.{js,jsx,ts,tsx,mjs,cjs,css}",
        "packages/writing-editor/**/*.{js,jsx,ts,tsx,mjs,cjs,css}",
      ],
      options: {
        tailwindStylesheet: "./packages/design-system/src/tailwind-theme.css",
      },
    },
  ],
};

export default config;
