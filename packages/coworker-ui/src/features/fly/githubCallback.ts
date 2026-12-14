import { publishCoworkerLocation } from "../../coworkerHistory";

const callbackKeys = [
  "code",
  "state",
  "installation_id",
  "setup_action",
  "error",
  "error_description",
];

export function clearCallbackParameters() {
  const url = new URL(window.location.href);
  for (const key of callbackKeys) url.searchParams.delete(key);
  publishCoworkerLocation(url.pathname + url.search + url.hash, true);
}

export function safeGitHubRedirect(value: string, kind: "oauth" | "install") {
  const target = new URL(value);
  const validPath =
    kind === "oauth"
      ? target.pathname === "/login/oauth/authorize"
      : /^\/apps\/[a-z0-9-]+\/installations\/new$/.test(target.pathname);
  if (
    target.protocol !== "https:" ||
    target.hostname !== "github.com" ||
    target.port ||
    !validPath ||
    target.username ||
    target.password
  ) {
    throw new Error(
      "GitHub returned an unexpected authorization destination. No redirect was followed.",
    );
  }
  return target.toString();
}
