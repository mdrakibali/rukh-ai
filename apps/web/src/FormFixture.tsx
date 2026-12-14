import { useState, type FormEvent } from "react";
import { ThemeToggle } from "@rukh/design-system";
import {
  FieldGroup,
  FormAlert,
  FormCheckbox,
  FormInput,
  FormSelect,
  FormTextarea,
  SubmitButton,
} from "@rukh/design-system/forms";

type SavedProfile = {
  name: string;
  note: string;
  language: string;
  updates: boolean;
  passwordSet: boolean;
};

export default function FormFixture() {
  const [pending, setPending] = useState(false);
  const [name, setName] = useState("Rakib");
  const [language, setLanguage] = useState("bn");
  const [nameError, setNameError] = useState<string | null>(null);
  const [saved, setSaved] = useState<SavedProfile | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const nextName = String(data.get("name") ?? "").trim();
    if (nextName.length < 2) {
      setNameError("Name must be at least 2 characters.");
      setSaved(null);
      return;
    }
    setNameError(null);
    setPending(true);
    const snapshot: SavedProfile = {
      name: nextName,
      note: String(data.get("note") ?? ""),
      language: String(data.get("language") ?? ""),
      updates: data.get("updates") === "yes",
      passwordSet: String(data.get("password") ?? "").length > 0,
    };
    window.setTimeout(() => {
      setSaved(snapshot);
      setPending(false);
    }, 400);
  }

  let feedback = "Development fixture for the shared form components.";
  let variant: "info" | "error" | "success" = "info";
  if (nameError) {
    feedback = nameError;
    variant = "error";
  } else if (saved) {
    feedback = `Saved ${saved.name} in ${saved.language}. Password ${saved.passwordSet ? "is set" : "is empty"}. Updates ${saved.updates ? "on" : "off"}. Note: ${saved.note || "none"}.`;
    variant = "success";
  }

  return (
    <main className="mx-auto grid min-h-dvh max-w-lg content-start gap-6 bg-background px-4 py-6 text-foreground">
      <div className="flex items-center justify-between gap-3">
        <h1 className="m-0 text-lg font-semibold">Shared form fixture</h1>
        <ThemeToggle />
      </div>
      <form className="grid gap-5" onSubmit={onSubmit}>
        <FieldGroup>
          <FormInput
            name="name"
            label="Name"
            hint="Shown on the workspace."
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            error={nameError ?? undefined}
          />
          <FormInput
            name="nickname"
            label="Nickname"
            hint="Letters only."
            defaultValue="A"
            error="Nickname is too short."
          />
          <FormInput
            name="email"
            type="email"
            label="Email"
            defaultValue="rakib@example.com"
            disabled
            autoComplete="email"
          />
          <FormInput
            name="password"
            type="password"
            label="Password"
            autoComplete="new-password"
            minLength={8}
            placeholder="At least 8 characters"
          />
          <FormTextarea
            name="note"
            label="Note"
            hint="Optional context."
            placeholder="A short note"
          />
          <FormSelect
            name="language"
            label="Language"
            required
            value={language}
            onValueChange={setLanguage}
            options={[
              { value: "bn", label: "Bangla" },
              { value: "en", label: "English" },
            ]}
          />
          <FormCheckbox
            name="updates"
            value="yes"
            label="Send product updates"
            description="Unchecked boxes stay out of the submitted form."
          />
        </FieldGroup>
        <FormAlert variant={variant} message={feedback} />
        <SubmitButton
          pending={pending}
          label="Save profile"
          pendingLabel="Saving profile"
        />
      </form>
    </main>
  );
}
