import { ThemeToggle } from "@rukh/design-system";
import { WorkspaceError } from "@rukh/coworker-client";
import { ProfileForm } from "./features/profile/ProfileForm";
import type { ProfileInput } from "./features/profile/validators/profile.validator";

async function saveProfile(input: ProfileInput, signal: AbortSignal) {
  await new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(resolve, 400);
    signal.addEventListener("abort", () => {
      window.clearTimeout(timer);
      reject(new DOMException("The operation was aborted.", "AbortError"));
    });
  });
  if (input.nickname === "taken") {
    throw new WorkspaceError(
      "That nickname is already in use.",
      409,
      "conflict",
    );
  }
  return { saved: true as const };
}

export default function FormFixture() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-lg content-start gap-6 bg-background px-4 py-6 text-foreground">
      <div className="flex items-center justify-between gap-3">
        <h1 className="m-0 text-lg font-semibold">Shared form fixture</h1>
        <ThemeToggle />
      </div>
      <ProfileForm submit={saveProfile} />
    </main>
  );
}
