import { mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outdir = join(root, ".test-dist");
const tests = [
  "test/app-routes.test.mjs",
  "test/rukh-home.test.tsx",
  "test/editor-feature-gate.test.tsx",
  "test/coworker-app-navigation.test.tsx",
  "test/fly-workspace.test.tsx",
  "test/editor-workspace-layout.test.tsx",
  "test/rukh-responsive-ui.test.tsx",
  "test/rukh-responsive-css.test.mjs",
  "test/dependency-security.test.mjs",
  "../../packages/coworker-client/src/client.test.ts",
  "../../packages/coworker-ui/src/authConfig.test.ts",
  "../../packages/coworker-ui/src/FlyCodePanel.test.tsx",
  "../../packages/coworker-ui/src/CoworkerGate.test.tsx",
  "../../packages/coworker-ui/src/CoworkerWorkspace.test.tsx",
  "../../packages/coworker-ui/src/refreshOrder.test.ts",
  "../../packages/coworker-ui/src/conversationIdentity.test.tsx",
  "../../packages/coworker-ui/src/conversationUsability.test.tsx",
  "../../packages/coworker-ui/src/taskMemoryReview.test.ts",
  "../../packages/coworker-ui/src/groundedConversationReplies.test.tsx",
  "../../packages/coworker-ui/src/ProjectWorkspace.test.tsx",
  "../../packages/coworker-ui/src/conversationExport.test.ts",
  "../../packages/coworker-ui/src/markdownMessage.test.tsx",
  "../../packages/coworker-ui/src/speech.test.ts",
  "../../packages/coworker-ui/src/VoiceDictation.test.tsx",
  "../../packages/coworker-ui/src/ConversationReply.test.tsx",
  "../../packages/coworker-ui/src/conversationRunStatus.test.tsx",
  "../../packages/coworker-ui/src/PluginsWorkspace.test.tsx",
  "../../packages/coworker-ui/src/agentSubmissionIdentity.test.tsx",
  "../../packages/coworker-ui/src/goalRunIdentity.test.tsx",
  "../../packages/coworker-ui/src/automationLanguage.test.tsx",
  "../../packages/coworker-ui/src/connectorGrantAdmission.test.tsx",
  "../../packages/coworker-ui/src/pushNavigation.test.ts",
  "../../packages/coworker-ui/src/appNavigation.test.tsx",
  "../../packages/coworker-ui/src/features/navigation/navigation.test.tsx",
  "../../packages/coworker-ui/src/actions.test.ts",
  "../../packages/writing-editor/src/lib/api.test.ts",
  "../../packages/writing-editor/src/lib/analysis.test.ts",
  "../../packages/writing-editor/src/lib/llmStatus.test.ts",
  "../../packages/writing-editor/src/lib/suggestionAdapter.test.ts",
  "../../packages/writing-editor/src/lib/suggestionTransaction.test.ts",
  "../../packages/http/src/fetchWithTimeout.test.ts",
  "../../packages/http/src/mutation-foundation.logic.test.ts",
  "test/profile-action.test.ts",
  "../../packages/writing-editor/src/WritingAssistant.test.tsx",
  "../../packages/writing-editor/src/lib/preferences.test.ts",
  "../../packages/writing-editor/src/lib/runtimeStatus.test.ts",
  "../../packages/writing-editor/src/lib/textSurface.test.ts",
  "../../packages/writing-editor/src/lib/competitionDemo.test.ts",
];

await rm(outdir, { recursive: true, force: true });
await mkdir(outdir, { recursive: true });

for (const testFile of tests) {
  const outfile = join(outdir, testFile.replace(/\W+/g, "_") + ".mjs");
  await build({
    tsconfig: join(root, "tsconfig.json"),
    jsx: "automatic",
    entryPoints: [join(root, testFile)],
    outfile,
    bundle: true,
    banner: {
      js: 'import { createRequire } from "node:module"; const require = createRequire(import.meta.url);',
    },
    loader: { ".woff2": "dataurl" },
    external: [
      "react",
      "react-dom",
      "react-dom/*",
      "react-router",
      "react-test-renderer",
    ],
    platform: "node",
    format: "esm",
    target: "node18",
    sourcemap: "inline",
    define: {
      "import.meta.env.PROD": "false",
      "import.meta.env.DEV": "true",
      "import.meta.env.VITE_USE_GATEWAY": '"true"',
      "import.meta.env.VITE_ENABLE_LOCAL_FALLBACK": '"false"',
      "import.meta.env.VITE_API_BASE_URL": '"https://shuddho-api.onrender.com"',
      "import.meta.env.VITE_COMPETITION_DEMO_MODE": '"true"',
      "import.meta.env.VITE_MICROSOFT_ACTIONS_ENABLED": '"false"',
      "import.meta.env.VITE_COWORKER_ENABLED": JSON.stringify(
        [
          "test/editor-workspace-layout.test.tsx",
          "test/rukh-responsive-ui.test.tsx",
        ].includes(testFile)
          ? "true"
          : "false",
      ),
      "import.meta.env.VITE_SUPABASE_URL": '""',
      "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": '""',
      "import.meta.env.VITE_COWORKER_API_BASE_URL": '"/backend"',
      "import.meta.env.VITE_COWORKER_APP_URL": '"/coworker"',
      "import.meta.env.VITE_EDITOR_APP_URL": '"/writing"',
    },
  });
  await import(pathToFileURL(outfile));
}

await rm(outdir, { recursive: true, force: true });
