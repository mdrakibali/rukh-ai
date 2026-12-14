import assert from "node:assert/strict";
import test from "node:test";
import { createRef, useState } from "react";
import { act, create, type ReactTestRenderer } from "react-test-renderer";
import {
  FormAlert,
  FormCheckbox,
  FormInput,
  FormSelect,
  FormTextarea,
  SubmitButton,
  fieldErrorMessages,
  resolveFieldError,
} from "../packages/design-system/src/forms";

if (typeof document === "undefined") {
  Object.defineProperty(globalThis, "document", {
    value: {},
    configurable: true,
  });
}

function render(node: React.ReactElement) {
  let renderer: ReactTestRenderer | undefined;
  act(() => {
    renderer = create(node, {
      createNodeMock(element) {
        if (element.type === "input") return { kind: "input" };
        if (element.type === "textarea") return { kind: "textarea" };
        if (element.type === "button") return { kind: "button" };
        return null;
      },
    });
  });
  return renderer!;
}

function describedBy(node: { props: { "aria-describedby"?: string } }) {
  return String(node.props["aria-describedby"] ?? "");
}

test("field errors keep the caller message", () => {
  assert.equal(resolveFieldError("Keep this sentence."), "Keep this sentence.");
  assert.equal(
    resolveFieldError(["First reason", "Second reason"]),
    "First reason",
  );
  assert.deepEqual(fieldErrorMessages(["", "Useful"]), ["Useful"]);
  assert.equal(resolveFieldError(undefined), undefined);
});

test("FormInput associates the label, hint, error, and caller description", () => {
  const ref = createRef<HTMLInputElement>();
  const renderer = render(
    <FormInput
      ref={ref}
      id="profile-name"
      name="name"
      label="Name"
      hint="Shown on the workspace."
      error={["Name is required.", "Use at least 2 characters."]}
      required
      aria-describedby="name-extra"
      defaultValue="A"
    />,
  );
  const label = renderer.root.findByType("label");
  const input = renderer.root.findByType("input");
  assert.equal(label.props.htmlFor, "profile-name");
  assert.equal(input.props.id, "profile-name");
  assert.equal(input.props.required, true);
  assert.equal(input.props["aria-invalid"], true);
  assert.match(describedBy(input), /name-extra/);
  assert.match(describedBy(input), /profile-name-error/);
  assert.match(describedBy(input), /profile-name-hint/);
  const errorNode = renderer.root
    .findAllByType("div")
    .find((node) => node.props.id === "profile-name-error");
  assert.equal(errorNode?.props.role, "alert");
  assert.match(JSON.stringify(renderer.toJSON()), /Name is required/);
  assert.equal((ref.current as { kind?: string } | null)?.kind, "input");
});

test("omitted input ids stay unique", () => {
  const renderer = render(
    <>
      <FormInput label="First" name="first" />
      <FormInput label="Second" name="second" />
    </>,
  );
  const ids = renderer.root
    .findAllByType("input")
    .map((input) => String(input.props.id));
  assert.equal(ids.length, 2);
  assert.notEqual(ids[0], ids[1]);
  assert.notEqual(ids[0], "first");
  assert.notEqual(ids[1], "second");
});

test("FormInput keeps controlled and uncontrolled values and toggles password type", () => {
  function Controlled() {
    const [value, setValue] = useState("one");
    return (
      <FormInput
        label="Title"
        name="title"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    );
  }
  const controlled = render(<Controlled />);
  const input = controlled.root.findByType("input");
  assert.equal(input.props.value, "one");
  act(() => {
    input.props.onChange({
      target: { value: "two" },
      currentTarget: { value: "two" },
    });
  });
  assert.equal(controlled.root.findByType("input").props.value, "two");

  const plain = render(
    <FormInput label="Draft" name="draft" defaultValue="saved" disabled />,
  );
  assert.equal(plain.root.findByType("input").props.defaultValue, "saved");
  assert.equal(plain.root.findByType("input").props.disabled, true);

  const password = render(
    <FormInput label="Password" name="password" type="password" />,
  );
  assert.equal(password.root.findByType("input").props.type, "password");
  const toggle = password.root.findByType("button");
  assert.equal(toggle.props.type, "button");
  act(() => {
    toggle.props.onClick();
  });
  assert.equal(password.root.findByType("input").props.type, "text");
});

test("FormTextarea forwards the ref and native value", () => {
  const ref = createRef<HTMLTextAreaElement>();
  const renderer = render(
    <FormTextarea
      ref={ref}
      id="note"
      label="Note"
      name="note"
      hint="Optional."
      error="Add a note."
      defaultValue="Hello"
    />,
  );
  const area = renderer.root.findByType("textarea");
  assert.equal(area.props.id, "note");
  assert.equal(area.props["aria-invalid"], true);
  assert.equal(area.props.defaultValue, "Hello");
  assert.match(describedBy(area), /note-error/);
  assert.equal((ref.current as { kind?: string } | null)?.kind, "textarea");
});

test("FormSelect and FormCheckbox expose values for form submission", () => {
  const renderer = render(
    <form>
      <FormSelect
        id="language"
        name="language"
        label="Language"
        defaultValue="bn"
        error="Choose a language."
        options={[
          { value: "bn", label: "Bangla" },
          { value: "en", label: "English" },
        ]}
      />
      <FormCheckbox
        id="updates"
        name="updates"
        value="yes"
        label="Updates"
        description="Optional email."
        defaultChecked
      />
    </form>,
  );
  const language = renderer.root
    .findAllByType("input")
    .find((input) => input.props.name === "language");
  const updates = renderer.root
    .findAllByType("input")
    .find((input) => input.props.name === "updates");
  assert.ok(language);
  assert.equal(language.props.value, "bn");
  assert.ok(
    renderer.root
      .findAll((node) => node.props?.id === "language")
      .some((node) => node.props["aria-invalid"] === true),
  );
  assert.ok(updates);
  assert.equal(updates.props.value, "yes");
  assert.equal(
    updates.props.checked === true || updates.props.defaultChecked === true,
    true,
  );
  const label = renderer.root
    .findAllByType("label")
    .find((item) => item.props.htmlFor === "updates");
  assert.ok(label);
});

test("SubmitButton submits unless it is pending", () => {
  let clicks = 0;
  const ready = render(
    <SubmitButton label="Save profile" onClick={() => (clicks += 1)} />,
  );
  const button = ready.root.findByType("button");
  assert.equal(button.props.type, "submit");
  assert.equal(button.props.disabled, false);
  act(() => {
    button.props.onClick();
  });
  assert.equal(clicks, 1);

  const pending = render(
    <SubmitButton pending label="Save profile" pendingLabel="Saving profile" />,
  );
  const busy = pending.root.findByType("button");
  assert.equal(busy.props.type, "submit");
  assert.equal(busy.props.disabled, true);
  assert.equal(busy.props["aria-busy"], true);
  assert.match(JSON.stringify(pending.toJSON()), /Saving profile/);

  const plain = render(<SubmitButton type="button" label="Close" />);
  assert.equal(plain.root.findByType("button").props.type, "button");
});

test("FormAlert uses alert for errors and status for other feedback", () => {
  const error = render(<FormAlert variant="error" message="Could not save." />);
  assert.equal(error.root.findByType("div").props.role, "alert");
  const info = render(<FormAlert variant="info" message="Saved locally." />);
  assert.equal(
    info.root.findAll((node) => node.props.role === "status").length > 0,
    true,
  );
  const empty = render(<FormAlert message="" />);
  assert.equal(empty.root.findAllByType("div").length, 0);
});
