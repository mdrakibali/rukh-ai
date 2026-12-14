import assert from "node:assert/strict";
import test from "node:test";
import { createRef } from "react";
import { act, create } from "react-test-renderer";
import { Button } from "../packages/design-system/src/components/ui/button";
import { Input } from "../packages/design-system/src/components/ui/input";

if (typeof document === "undefined") {
  Object.defineProperty(globalThis, "document", {
    value: {},
    configurable: true,
  });
}

test("Button forwards a React 18 ref and keeps a state className callback", () => {
  const ref = createRef<HTMLButtonElement>();
  const host = { kind: "button", tagName: "BUTTON" };
  let renderer: ReturnType<typeof create> | undefined;
  act(() => {
    renderer = create(
      <Button
        ref={ref}
        disabled
        loading
        className={(state) => (state.disabled ? "is-disabled" : "is-ready")}
      >
        Save
      </Button>,
      {
        createNodeMock(element) {
          return element.type === "button" ? host : null;
        },
      },
    );
  });
  const button = renderer?.root.findByType("button");
  assert.ok(button);
  assert.equal(button.props.disabled, true);
  assert.equal(button.props["aria-busy"], true);
  assert.match(String(button.props.className), /is-disabled/);
  assert.doesNotMatch(String(button.props.className), /is-ready/);
  assert.equal(ref.current, host);
});

test("Input forwards a ref and applies a string class override", () => {
  const ref = createRef<HTMLInputElement>();
  const host = { kind: "input" };
  let renderer: ReturnType<typeof create> | undefined;
  act(() => {
    renderer = create(
      <Input
        ref={ref}
        aria-label="Dictionary word"
        className="bg-card"
        defaultValue="শব্দ"
      />,
      {
        createNodeMock(element) {
          return element.type === "input" ? host : null;
        },
      },
    );
  });
  const input = renderer?.root.findByType("input");
  assert.ok(input);
  assert.equal(input.props["aria-label"], "Dictionary word");
  assert.match(String(input.props.className), /bg-card/);
  assert.match(String(input.props.className), /h-11/);
  assert.match(String(input.props.className), /rounded-control/);
  assert.equal(ref.current, host);
});

test("Input keeps a state className callback", () => {
  let renderer: ReturnType<typeof create> | undefined;
  act(() => {
    renderer = create(
      <Input
        disabled
        aria-label="Disabled field"
        className={(state) => (state.disabled ? "field-off" : "field-on")}
      />,
    );
  });
  const input = renderer?.root.findByType("input");
  assert.match(String(input?.props.className), /field-off/);
  assert.equal(input?.props.disabled, true);
});
