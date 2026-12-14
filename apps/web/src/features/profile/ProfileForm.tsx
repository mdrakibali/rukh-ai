import { useMemo, useState, type FormEvent } from "react";
import {
  FieldGroup,
  FormAlert,
  FormCheckbox,
  FormInput,
  FormSelect,
  FormTextarea,
  SubmitButton,
  useFormAction,
} from "@rukh/design-system/forms";
import { formBoolean, formText } from "@rukh/http/form-values";
import { createProfileAction, type ProfileSubmit } from "./profile.action";
import type { ProfileField } from "./validators/profile.validator";

function fieldError(
  errors: Partial<Record<ProfileField, string[]>> | undefined,
  field: ProfileField,
) {
  return errors?.[field];
}

export function ProfileForm({ submit }: { submit: ProfileSubmit }) {
  const action = useMemo(() => createProfileAction(submit), [submit]);
  const { execute, pending, result, fieldErrors, formError } =
    useFormAction(action);
  const [name, setName] = useState("Rakib");
  const [language, setLanguage] = useState("bn");
  const saved = result?.success === true;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const flag = formBoolean(data, "updates");
    const next = await execute({
      name: formText(data, "name"),
      nickname: formText(data, "nickname"),
      note: formText(data, "note"),
      language: formText(data, "language"),
      password: formText(data, "password"),
      updates: flag === true,
    });
    if (!next || next.success || !next.fieldErrors) return;
    const key = Object.keys(next.fieldErrors)[0];
    const control = key ? form.elements.namedItem(key) : null;
    if (control instanceof HTMLElement) control.focus();
  }

  const message = formError
    ? formError
    : saved
      ? "Profile saved."
      : "Development fixture for validation and submission.";

  return (
    <form className="grid gap-5" noValidate onSubmit={onSubmit}>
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
          error={fieldError(fieldErrors, "name")}
        />
        <FormInput
          name="nickname"
          label="Nickname"
          hint="At least 2 characters. Whitespace is kept."
          defaultValue="Ruk"
          error={fieldError(fieldErrors, "nickname")}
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
          error={fieldError(fieldErrors, "password")}
        />
        <FormTextarea
          name="note"
          label="Note"
          hint="Optional context. Exact spaces are kept."
          placeholder="A short note"
          error={fieldError(fieldErrors, "note")}
        />
        <FormSelect
          name="language"
          label="Language"
          required
          value={language}
          onValueChange={setLanguage}
          error={fieldError(fieldErrors, "language")}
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
          error={fieldError(fieldErrors, "updates")}
        />
      </FieldGroup>
      <FormAlert
        variant={formError ? "error" : saved ? "success" : "info"}
        message={message}
      />
      <SubmitButton
        pending={pending}
        label="Save profile"
        pendingLabel="Saving profile"
      />
    </form>
  );
}
