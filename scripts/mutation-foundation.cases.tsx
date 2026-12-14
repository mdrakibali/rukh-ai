import "./mutation-foundation.logic.cases.ts";
import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { act, create, type ReactTestRenderer } from "react-test-renderer";
import { FormAlert, SubmitButton } from "../packages/design-system/src/forms";
import { useFormAction } from "../packages/design-system/src/hooks/useFormAction";

if (typeof document === "undefined") {
  Object.defineProperty(globalThis, "document", {
    value: {},
    configurable: true,
  });
}

function deferred() {
  let resolve: (value: { saved: true }) => void = () => undefined;
  const promise = new Promise<{ saved: true }>((done) => {
    resolve = done;
  });
  return { promise, resolve };
}

test("useFormAction tracks success, failure, reset, and one in-flight submit", async () => {
  const first = deferred();
  let calls = 0;
  const seen: unknown[] = [];
  function Probe() {
    const form = useFormAction(async (input) => {
      calls += 1;
      seen.push(input);
      if (calls === 1) await first.promise;
      if (input === "bad") {
        return {
          success: false as const,
          code: "validation" as const,
          message: "Name is too short.",
          fieldErrors: { name: ["Name is too short."] },
          retryable: false as const,
        };
      }
      return {
        success: true as const,
        data: { saved: true },
        message: "Profile saved.",
      };
    });
    return createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          void form.execute(calls === 0 ? "ok" : "bad");
        },
        "data-pending": form.pending,
        "data-error": form.formError ?? "",
        "data-field": form.fieldErrors?.name?.[0] ?? "",
        "data-saved": form.result?.success ? "yes" : "no",
      },
      "run",
    );
  }
  let renderer: ReactTestRenderer;
  act(() => {
    renderer = create(createElement(Probe));
  });
  const button = () => renderer.root.findByType("button");
  await act(async () => {
    button().props.onClick();
    button().props.onClick();
  });
  assert.equal(calls, 1);
  assert.equal(button().props["data-pending"], true);
  await act(async () => {
    first.resolve({ saved: true });
    await first.promise;
  });
  assert.equal(button().props["data-saved"], "yes");
  assert.equal(button().props["data-pending"], false);
  await act(async () => {
    button().props.onClick();
  });
  assert.equal(button().props["data-field"], "Name is too short.");
  assert.equal(seen[0], "ok");
});

test("ProfileForm wires field errors and a pending submit button", async () => {
  const gate = deferred();
  let renderer: ReactTestRenderer;
  function Probe() {
    const form = useFormAction(async () => {
      await gate.promise;
      return {
        success: false as const,
        code: "server" as const,
        message: "The request could not be completed.",
        retryable: false as const,
      };
    });
    return createElement(
      "form",
      {
        onSubmit: (event: { preventDefault: () => void }) => {
          event.preventDefault();
          void form.execute({ name: "Rakib" });
        },
      },
      createElement(FormAlert, {
        variant: form.formError ? "error" : "info",
        message: form.formError ?? "Ready",
      }),
      createElement(SubmitButton, {
        pending: form.pending,
        label: "Save profile",
        pendingLabel: "Saving profile",
      }),
    );
  }
  act(() => {
    renderer = create(createElement(Probe));
  });
  const form = renderer!.root.findByType("form");
  await act(async () => {
    form.props.onSubmit({ preventDefault() {} });
  });
  const button = renderer!.root.findByType("button");
  assert.equal(button.props.disabled, true);
  assert.equal(button.props["aria-busy"], true);
  await act(async () => {
    gate.resolve({ saved: true });
    await gate.promise;
  });
  assert.match(
    JSON.stringify(renderer!.toJSON()),
    /The request could not be completed\./,
  );
});

test("reset drops a late result and cancel hides the form error", async () => {
  const gate = deferred();
  let renderer: ReactTestRenderer;
  function Probe() {
    const form = useFormAction(async () => {
      await gate.promise;
      return { success: true as const, data: { saved: true }, message: "late" };
    });
    return createElement("button", {
      type: "button",
      onClick: () => void form.execute(null),
      onDoubleClick: () => form.cancel(),
      "data-saved": form.result?.success ? "yes" : "no",
      "data-error": form.formError ?? "",
      "data-code": form.result && !form.result.success ? form.result.code : "",
    });
  }
  act(() => {
    renderer = create(createElement(Probe));
  });
  const button = () => renderer.root.findByType("button");
  await act(async () => {
    button().props.onClick();
  });
  act(() => {
    button().props.onDoubleClick();
  });
  assert.equal(button().props["data-code"], "cancelled");
  assert.equal(button().props["data-error"], "");
  await act(async () => {
    gate.resolve({ saved: true });
    await gate.promise;
  });
  assert.equal(button().props["data-saved"], "no");
  assert.equal(button().props["data-code"], "cancelled");
  act(() => {
    renderer.unmount();
  });
});
