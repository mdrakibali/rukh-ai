var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../../packages/coworker-ui/src/ProjectWorkspace.test.tsx
import assert from "node:assert/strict";
import test from "node:test";
import { act, create } from "react-test-renderer";

// ../../packages/coworker-ui/src/ProjectWorkspace.tsx
import {
  useEffect as useEffect6,
  useRef as useRef13,
  useState as useState6
} from "react";

// ../../packages/coworker-ui/src/WorkspaceNavigationIcon.tsx
import { jsx } from "react/jsx-runtime";
var iconPaths = {
  chat: ["M4 4h16v12H9l-5 4V4Z"],
  layout: ["M3 4h18v16H3z", "M3 9h18", "M9 9v11"],
  search: ["M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Z", "m16 16 5 5"],
  grid: ["M3 3h6v6H3z", "M15 3h6v6h-6z", "M3 15h6v6H3z", "M15 15h6v6h-6z"],
  clock: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M12 7v5l3 2"],
  menu: ["M4 6h16", "M4 12h16", "M4 18h16"],
  sliders: ["M7 3v18", "M17 3v18", "M3 8h8", "M13 16h8"],
  settings: [
    "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z",
    "M19.4 13.5a7.6 7.6 0 0 0 0-3l1.5-1.1-1.5-2.6-1.8.7a7.7 7.7 0 0 0-2.6-1.5L14.7 4h-3.4l-.3 2a7.7 7.7 0 0 0-2.6 1.5l-1.8-.7-1.5 2.6 1.5 1.1a7.6 7.6 0 0 0 0 3l-1.5 1.1 1.5 2.6 1.8-.7a7.7 7.7 0 0 0 2.6 1.5l.3 2h3.4l.3-2a7.7 7.7 0 0 0 2.6-1.5l1.8.7 1.5-2.6-1.5-1.1Z"
  ],
  "log-out": ["M10 17l5-5-5-5", "M15 12H3", "M12 3h7v18h-7"],
  plus: ["M12 4v16", "M4 12h16"],
  arrow: ["M12 20V4", "m5 11 7-7 7 7"],
  home: ["M3 10.5 12 3l9 7.5", "M5 9v11h14V9", "M9 20v-6h6v6"],
  activity: ["M3 12h4l3-8 4 16 3-8h4"],
  target: [
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
    "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z",
    "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
  ],
  calendar: ["M4 5h16v16H4z", "M8 3v4", "M16 3v4", "M4 10h16"],
  globe: [
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
    "M3 12h18",
    "M12 3a15 15 0 0 1 0 18",
    "M12 3a15 15 0 0 0 0 18"
  ],
  "file-text": ["M6 3h8l4 4v14H6z", "M14 3v5h4", "M9 12h6", "M9 16h6"],
  folder: ["M3 6h7l2 2h9v11H3z", "M3 9h18"],
  "arrow-left": ["M19 12H5", "m12 19-7-7 7-7"],
  "arrow-right": ["M5 12h14", "m12 5 7 7-7 7"],
  shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z", "m9 12 2 2 4-4"],
  terminal: ["M4 5h16v14H4z", "m8 9 3 3-3 3", "M13 15h3"],
  wallet: ["M4 6h16v14H4z", "M6 6l2-3h10", "M15 12h5", "M16.5 12h.01"],
  handshake: ["M3 12h5l2-2 4 4 3-2 4 2", "m3 12 3 5 4-2", "m13 14 3 3 4-2"]
};
function NavigationIcon({ name }) {
  return /* @__PURE__ */ jsx(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.65",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: (iconPaths[name] ?? []).map((path, index) => /* @__PURE__ */ jsx("path", { d: path }, index))
    }
  );
}

// ../../packages/coworker-ui/src/features/projects/ProjectDetailPanel.tsx
import { useRef as useRef12 } from "react";

// ../../node_modules/@base-ui/react/button/Button.mjs
import * as React10 from "react";

// ../../node_modules/@base-ui/react/internals/use-button/useButton.mjs
import * as React6 from "react";

// ../../node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function hasWindow() {
  return typeof window !== "undefined";
}
function getWindow(node) {
  var _node$ownerDocument;
  return (node == null || (_node$ownerDocument = node.ownerDocument) == null ? void 0 : _node$ownerDocument.defaultView) || window;
}
function isElement(value) {
  if (!hasWindow()) {
    return false;
  }
  return value instanceof Element || value instanceof getWindow(value).Element;
}
function isHTMLElement(value) {
  if (!hasWindow()) {
    return false;
  }
  return value instanceof HTMLElement || value instanceof getWindow(value).HTMLElement;
}
function isShadowRoot(value) {
  if (!hasWindow() || typeof ShadowRoot === "undefined") {
    return false;
  }
  return value instanceof ShadowRoot || value instanceof getWindow(value).ShadowRoot;
}

// ../../node_modules/@base-ui/utils/safeReact.mjs
import * as React from "react";
var SafeReact = {
  ...React
};

// ../../node_modules/@base-ui/utils/useRefWithInit.mjs
import * as React2 from "react";
var UNINITIALIZED = {};
function useRefWithInit(init, initArg) {
  const ref = React2.useRef(UNINITIALIZED);
  if (ref.current === UNINITIALIZED) {
    ref.current = init(initArg);
  }
  return ref;
}

// ../../node_modules/@base-ui/utils/useStableCallback.mjs
var useInsertionEffect = SafeReact.useInsertionEffect;
var useSafeInsertionEffect = (
  // React 17 doesn't have useInsertionEffect.
  useInsertionEffect && // Preact replaces useInsertionEffect with useLayoutEffect and fires too late.
  useInsertionEffect !== SafeReact.useLayoutEffect ? useInsertionEffect : (fn) => fn()
);
function useStableCallback(callback) {
  const stable = useRefWithInit(createStableCallback).current;
  stable.next = callback;
  useSafeInsertionEffect(stable.effect);
  return stable.trampoline;
}
function createStableCallback() {
  const stable = {
    next: void 0,
    callback: assertNotCalled,
    trampoline: (...args) => stable.callback?.(...args),
    effect: () => {
      stable.callback = stable.next;
    }
  };
  return stable;
}
function assertNotCalled() {
  if (process.env.NODE_ENV !== "production") {
    throw (
      /* minify-error-disabled */
      new Error("Base UI: Cannot call an event handler while rendering.")
    );
  }
}

// ../../node_modules/@base-ui/utils/createLogOnce.mjs
var loggedMessages;
if (process.env.NODE_ENV !== "production") {
  loggedMessages = /* @__PURE__ */ new Set();
}
function createLogOnce(severity, prefix) {
  return function logOnce(...messages) {
    if (process.env.NODE_ENV !== "production") {
      const message2 = messages.join(" ");
      const output = prefix ? `${prefix}: ${message2}` : message2;
      const key = `${severity}:${output}`;
      if (!loggedMessages.has(key)) {
        loggedMessages.add(key);
        if (severity === "warn") {
          console.warn(output);
        } else {
          console.error(output);
        }
      }
    }
  };
}

// ../../node_modules/@base-ui/utils/error.mjs
var error = createLogOnce("error", "Base UI");

// ../../node_modules/@base-ui/utils/useIsoLayoutEffect.mjs
import * as React3 from "react";
var noop = () => {
};
var useIsoLayoutEffect = typeof document !== "undefined" ? React3.useLayoutEffect : noop;

// ../../node_modules/@base-ui/utils/mergeObjects.mjs
function mergeObjects(a, b) {
  if (a && !b) {
    return a;
  }
  if (!a && b) {
    return b;
  }
  if (a || b) {
    return {
      ...a,
      ...b
    };
  }
  return void 0;
}

// ../../node_modules/@base-ui/react/merge-props/mergeProps.mjs
var EMPTY_PROPS = {};
function mergeProps(a, b, c, d, e) {
  if (!c && !d && !e && !a) {
    return createInitialMergedProps(b);
  }
  let merged = createInitialMergedProps(a);
  if (b) {
    merged = mergeInto(merged, b);
  }
  if (c) {
    merged = mergeInto(merged, c);
  }
  if (d) {
    merged = mergeInto(merged, d);
  }
  if (e) {
    merged = mergeInto(merged, e);
  }
  return merged;
}
function mergePropsN(props) {
  if (props.length === 0) {
    return EMPTY_PROPS;
  }
  if (props.length === 1) {
    return createInitialMergedProps(props[0]);
  }
  let merged = createInitialMergedProps(props[0]);
  for (let i = 1; i < props.length; i += 1) {
    merged = mergeInto(merged, props[i]);
  }
  return merged;
}
function createInitialMergedProps(inputProps) {
  if (isPropsGetter(inputProps)) {
    return {
      ...inputProps(EMPTY_PROPS)
    };
  }
  return copyInitialProps(inputProps);
}
function mergeInto(merged, inputProps) {
  if (isPropsGetter(inputProps)) {
    return inputProps(merged);
  }
  return mutablyMergeInto(merged, inputProps);
}
function copyInitialProps(inputProps) {
  const copiedProps = {
    ...inputProps
  };
  for (const propName in copiedProps) {
    const propValue = copiedProps[propName];
    if (isEventHandler(propName, propValue)) {
      copiedProps[propName] = wrapEventHandler(propValue);
    }
  }
  return copiedProps;
}
function mutablyMergeInto(mergedProps, externalProps) {
  if (!externalProps) {
    return mergedProps;
  }
  for (const propName in externalProps) {
    const externalPropValue = externalProps[propName];
    switch (propName) {
      case "style": {
        mergedProps[propName] = mergeObjects(mergedProps.style, externalPropValue);
        break;
      }
      case "className": {
        mergedProps[propName] = mergeClassNames(mergedProps.className, externalPropValue);
        break;
      }
      default: {
        if (isEventHandler(propName, externalPropValue)) {
          mergedProps[propName] = mergeEventHandlers(mergedProps[propName], externalPropValue);
        } else {
          mergedProps[propName] = externalPropValue;
        }
      }
    }
  }
  return mergedProps;
}
function isEventHandler(key, value) {
  const code0 = key.charCodeAt(0);
  const code1 = key.charCodeAt(1);
  const code2 = key.charCodeAt(2);
  return code0 === 111 && code1 === 110 && code2 >= 65 && code2 <= 90 && (typeof value === "function" || typeof value === "undefined");
}
function isPropsGetter(inputProps) {
  return typeof inputProps === "function";
}
function mergeEventHandlers(ourHandler, theirHandler) {
  if (!theirHandler) {
    return ourHandler;
  }
  if (!ourHandler) {
    return wrapEventHandler(theirHandler);
  }
  return (...args) => {
    const event = args[0];
    if (isSyntheticEvent(event)) {
      const baseUIEvent = event;
      makeEventPreventable(baseUIEvent);
      const result2 = theirHandler(...args);
      if (!baseUIEvent.baseUIHandlerPrevented) {
        ourHandler?.(...args);
      }
      return result2;
    }
    const result = theirHandler(...args);
    ourHandler?.(...args);
    return result;
  };
}
function wrapEventHandler(handler) {
  if (!handler) {
    return handler;
  }
  return (...args) => {
    const event = args[0];
    if (isSyntheticEvent(event)) {
      makeEventPreventable(event);
    }
    return handler(...args);
  };
}
function makeEventPreventable(event) {
  event.preventBaseUIHandler = () => {
    event.baseUIHandlerPrevented = true;
  };
  return event;
}
function mergeClassNames(ourClassName, theirClassName) {
  if (theirClassName) {
    if (ourClassName) {
      return theirClassName + " " + ourClassName;
    }
    return theirClassName;
  }
  return ourClassName;
}
function isSyntheticEvent(event) {
  return event != null && typeof event === "object" && "nativeEvent" in event;
}

// ../../node_modules/@base-ui/utils/formatErrorMessage.mjs
function createFormatErrorMessage(baseUrl, prefix) {
  return function formatErrorMessage2(code, ...args) {
    const url = new URL(baseUrl);
    url.searchParams.set("code", code.toString());
    args.forEach((arg) => url.searchParams.append("args[]", arg));
    return `${prefix} error #${code}; visit ${url} for the full message.`;
  };
}
var formatErrorMessage = createFormatErrorMessage("https://base-ui.com/production-error", "Base UI");
var formatErrorMessage_default = formatErrorMessage;

// ../../node_modules/@base-ui/react/internals/composite/root/CompositeRootContext.mjs
import * as React4 from "react";
var CompositeRootContext = /* @__PURE__ */ React4.createContext(void 0);
if (process.env.NODE_ENV !== "production") CompositeRootContext.displayName = "CompositeRootContext";
function useCompositeRootContext(optional = false) {
  const context = React4.useContext(CompositeRootContext);
  if (context === void 0 && !optional) {
    throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: CompositeRootContext is missing. Composite parts must be placed within <Composite.Root>." : formatErrorMessage_default(16));
  }
  return context;
}

// ../../node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
import * as React5 from "react";
function useFocusableWhenDisabled(parameters) {
  const {
    focusableWhenDisabled,
    disabled: disabled2,
    composite = false,
    tabIndex: tabIndexProp = 0,
    isNativeButton
  } = parameters;
  const isFocusableComposite = composite && focusableWhenDisabled !== false;
  const isNonFocusableComposite = composite && focusableWhenDisabled === false;
  const props = React5.useMemo(() => {
    const additionalProps = {
      // allow Tabbing away from focusableWhenDisabled elements
      onKeyDown(event) {
        if (disabled2 && focusableWhenDisabled && event.key !== "Tab") {
          event.preventDefault();
        }
      }
    };
    if (!composite) {
      additionalProps.tabIndex = tabIndexProp;
      if (!isNativeButton && disabled2) {
        additionalProps.tabIndex = focusableWhenDisabled ? tabIndexProp : -1;
      }
    }
    if (isNativeButton && (focusableWhenDisabled || isFocusableComposite) || !isNativeButton && disabled2) {
      additionalProps["aria-disabled"] = disabled2;
    }
    if (isNativeButton && (!focusableWhenDisabled || isNonFocusableComposite)) {
      additionalProps.disabled = disabled2;
    }
    return additionalProps;
  }, [composite, disabled2, focusableWhenDisabled, isFocusableComposite, isNonFocusableComposite, isNativeButton, tabIndexProp]);
  return {
    props
  };
}

// ../../node_modules/@base-ui/utils/owner.mjs
function ownerDocument(node) {
  return node?.ownerDocument || document;
}

// ../../node_modules/@base-ui/react/utils/dispatchClickWithModifiers.mjs
function dispatchClickWithModifiers(target, sourceEvent, {
  detail = 0,
  pointerType = ""
} = {}) {
  target.dispatchEvent(new (getWindow(target)).PointerEvent("click", {
    bubbles: true,
    cancelable: true,
    composed: true,
    detail,
    pointerType,
    shiftKey: sourceEvent.shiftKey,
    ctrlKey: sourceEvent.ctrlKey,
    altKey: sourceEvent.altKey,
    metaKey: sourceEvent.metaKey
  }));
}

// ../../node_modules/@base-ui/react/internals/use-button/useButton.mjs
function useButton(parameters = {}) {
  const {
    disabled: disabled2 = false,
    focusableWhenDisabled,
    tabIndex = 0,
    native: isNativeButton = true,
    composite: compositeProp
  } = parameters;
  const elementRef = React6.useRef(null);
  const compositeRootContext = useCompositeRootContext(true);
  const isCompositeItem = compositeProp ?? compositeRootContext !== void 0;
  const {
    props: focusableWhenDisabledProps
  } = useFocusableWhenDisabled({
    focusableWhenDisabled,
    disabled: disabled2,
    composite: isCompositeItem,
    tabIndex,
    isNativeButton
  });
  if (process.env.NODE_ENV !== "production") {
    React6.useEffect(() => {
      if (!elementRef.current) {
        return;
      }
      const isButtonTag = isButtonElement(elementRef.current);
      if (isNativeButton) {
        if (!isButtonTag) {
          const ownerStackMessage = SafeReact.captureOwnerStack?.() || "";
          const message2 = "A component that acts as a button expected a native <button> because the `nativeButton` prop is true. Rendering a non-<button> removes native button semantics, which can impact forms and accessibility. Use a real <button> in the `render` prop, or set `nativeButton` to `false`.";
          error(`${message2}${ownerStackMessage}`);
        }
      } else if (isButtonTag) {
        const ownerStackMessage = SafeReact.captureOwnerStack?.() || "";
        const message2 = "A component that acts as a button expected a non-<button> because the `nativeButton` prop is false. Rendering a <button> keeps native behavior while Base UI applies non-native attributes and handlers, which can add unintended extra attributes (such as `role` or `aria-disabled`). Use a non-<button> in the `render` prop, or set `nativeButton` to `true`.";
        error(`${message2}${ownerStackMessage}`);
      }
    }, [isNativeButton]);
  }
  const updateDisabled = React6.useCallback(() => {
    const element = elementRef.current;
    if (!isButtonElement(element)) {
      return;
    }
    if (isCompositeItem && disabled2 && focusableWhenDisabledProps.disabled === void 0 && element.disabled) {
      element.disabled = false;
    }
  }, [disabled2, focusableWhenDisabledProps.disabled, isCompositeItem]);
  useIsoLayoutEffect(updateDisabled, [updateDisabled]);
  const getButtonProps = React6.useCallback((externalProps = {}) => {
    const {
      onClick: externalOnClick,
      onMouseDown: externalOnMouseDown,
      onKeyUp: externalOnKeyUp,
      onKeyDown: externalOnKeyDown,
      onPointerDown: externalOnPointerDown,
      ...otherExternalProps
    } = externalProps;
    return mergeProps({
      onClick(event) {
        if (disabled2) {
          event.preventDefault();
          return;
        }
        externalOnClick?.(event);
      },
      onMouseDown(event) {
        if (!disabled2) {
          externalOnMouseDown?.(event);
        }
      },
      onKeyDown(event) {
        if (disabled2) {
          return;
        }
        makeEventPreventable(event);
        externalOnKeyDown?.(event);
        if (event.baseUIHandlerPrevented) {
          return;
        }
        const isCurrentTarget = event.target === event.currentTarget;
        const currentTarget = event.currentTarget;
        const isButton = isButtonElement(currentTarget);
        const isLink = !isNativeButton && isValidLinkElement(currentTarget);
        const shouldClick = isCurrentTarget && (isNativeButton ? isButton : !isLink);
        const isEnterKey = event.key === "Enter";
        const isSpaceKey = event.key === " ";
        const role = currentTarget.getAttribute("role");
        const isTextNavigationRole = role?.startsWith("menuitem") || role === "option" || role === "gridcell";
        if (isCurrentTarget && isCompositeItem && isSpaceKey) {
          if (event.defaultPrevented && isTextNavigationRole) {
            return;
          }
          event.preventDefault();
          if (!isNativeButton || isButton) {
            event.preventBaseUIHandler();
            dispatchClickWithModifiers(currentTarget, event);
          }
          return;
        }
        if (!shouldClick || isNativeButton || !isSpaceKey && !isEnterKey) {
          if (isCurrentTarget && isLink && isSpaceKey) {
            event.preventDefault();
          }
          return;
        }
        if (event.defaultPrevented) {
          return;
        }
        event.preventDefault();
        if (isEnterKey) {
          event.preventBaseUIHandler();
          dispatchClickWithModifiers(currentTarget, event);
        }
      },
      onKeyUp(event) {
        if (disabled2) {
          return;
        }
        makeEventPreventable(event);
        externalOnKeyUp?.(event);
        if (event.target === event.currentTarget && isNativeButton && isCompositeItem && isButtonElement(event.currentTarget) && event.key === " ") {
          event.preventDefault();
          return;
        }
        if (event.baseUIHandlerPrevented) {
          return;
        }
        if (event.target === event.currentTarget && !isNativeButton && !isCompositeItem && !event.defaultPrevented && event.key === " ") {
          event.preventBaseUIHandler();
          dispatchClickWithModifiers(event.currentTarget, event);
        }
      },
      onPointerDown(event) {
        if (disabled2) {
          event.preventDefault();
          return;
        }
        externalOnPointerDown?.(event);
      }
    }, isNativeButton ? {
      type: "button"
    } : {
      role: "button"
    }, focusableWhenDisabledProps, otherExternalProps);
  }, [disabled2, focusableWhenDisabledProps, isCompositeItem, isNativeButton]);
  const buttonRef = useStableCallback((element) => {
    elementRef.current = element;
    updateDisabled();
  });
  return {
    getButtonProps,
    buttonRef
  };
}
function isButtonElement(elem) {
  return isHTMLElement(elem) && elem.tagName === "BUTTON";
}
function isValidLinkElement(elem) {
  return isHTMLElement(elem) && elem.tagName === "A" && Boolean(elem.href);
}

// ../../node_modules/@base-ui/react/internals/useRenderElement.mjs
import * as React9 from "react";

// ../../node_modules/@base-ui/utils/useMergedRefs.mjs
function useMergedRefs(a, b, c, d) {
  const forkRef = useRefWithInit(createForkRef).current;
  if (didChange(forkRef, a, b, c, d)) {
    update(forkRef, [a, b, c, d]);
  }
  return forkRef.callback;
}
function useMergedRefsN(refs) {
  const forkRef = useRefWithInit(createForkRef).current;
  if (didChangeN(forkRef, refs)) {
    update(forkRef, refs);
  }
  return forkRef.callback;
}
function createForkRef() {
  return {
    callback: null,
    cleanup: null,
    refs: []
  };
}
function didChange(forkRef, a, b, c, d) {
  return forkRef.refs[0] !== a || forkRef.refs[1] !== b || forkRef.refs[2] !== c || forkRef.refs[3] !== d;
}
function didChangeN(forkRef, newRefs) {
  return forkRef.refs.length !== newRefs.length || forkRef.refs.some((ref, index) => ref !== newRefs[index]);
}
function update(forkRef, refs) {
  forkRef.refs = refs;
  if (refs.every((ref) => ref == null)) {
    forkRef.callback = null;
    return;
  }
  forkRef.callback = (instance) => {
    if (forkRef.cleanup) {
      forkRef.cleanup();
      forkRef.cleanup = null;
    }
    if (instance != null) {
      const cleanupCallbacks = Array(refs.length).fill(null);
      for (let i = 0; i < refs.length; i += 1) {
        const ref = refs[i];
        if (ref == null) {
          continue;
        }
        switch (typeof ref) {
          case "function": {
            const refCleanup = ref(instance);
            if (typeof refCleanup === "function") {
              cleanupCallbacks[i] = refCleanup;
            }
            break;
          }
          case "object": {
            ref.current = instance;
            break;
          }
          default:
        }
      }
      forkRef.cleanup = () => {
        for (let i = 0; i < refs.length; i += 1) {
          const ref = refs[i];
          if (ref == null) {
            continue;
          }
          switch (typeof ref) {
            case "function": {
              const cleanupCallback = cleanupCallbacks[i];
              if (typeof cleanupCallback === "function") {
                cleanupCallback();
              } else {
                void ref(null);
              }
              break;
            }
            case "object": {
              ref.current = null;
              break;
            }
            default:
          }
        }
      };
    }
  };
}

// ../../node_modules/@base-ui/utils/getReactElementRef.mjs
import * as React8 from "react";

// ../../node_modules/@base-ui/utils/reactVersion.mjs
import * as React7 from "react";
var majorVersion = parseInt(React7.version, 10);
function isReactVersionAtLeast(reactVersionToCheck) {
  return majorVersion >= reactVersionToCheck;
}

// ../../node_modules/@base-ui/utils/getReactElementRef.mjs
function getReactElementRef(element) {
  if (!/* @__PURE__ */ React8.isValidElement(element)) {
    return null;
  }
  const reactElement = element;
  const propsWithRef = reactElement.props;
  return (isReactVersionAtLeast(19) ? propsWithRef?.ref : reactElement.ref) ?? null;
}

// ../../node_modules/@base-ui/utils/warn.mjs
var warn = createLogOnce("warn", "Base UI");

// ../../node_modules/@base-ui/utils/empty.mjs
function NOOP() {
}
var EMPTY_ARRAY = Object.freeze([]);
var EMPTY_OBJECT = Object.freeze({});

// ../../node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function getStateAttributesProps(state, customMapping) {
  const props = {};
  for (const key in state) {
    const value = state[key];
    if (customMapping?.hasOwnProperty(key)) {
      const customProps = customMapping[key](value);
      if (customProps != null) {
        Object.assign(props, customProps);
      }
      continue;
    }
    if (value === true) {
      props[`data-${key.toLowerCase()}`] = "";
    } else if (value) {
      props[`data-${key.toLowerCase()}`] = value.toString();
    }
  }
  return props;
}

// ../../node_modules/@base-ui/react/utils/resolveClassName.mjs
function resolveClassName(className, state) {
  return typeof className === "function" ? className(state) : className;
}

// ../../node_modules/@base-ui/react/utils/resolveStyle.mjs
function resolveStyle(style, state) {
  return typeof style === "function" ? style(state) : style;
}

// ../../node_modules/@base-ui/react/internals/useRenderElement.mjs
import { createElement as _createElement } from "react";
function useRenderElement(element, componentProps, params = {}) {
  let renderProp = componentProps.render;
  if (params.enabled !== false) {
    renderProp = unwrapLazyRenderProp(renderProp);
  }
  const outProps = useRenderElementProps(componentProps, params, renderProp);
  if (params.enabled === false) {
    return null;
  }
  const state = params.state ?? EMPTY_OBJECT;
  return evaluateRenderProp(element, renderProp, outProps, state);
}
function useRenderElementProps(componentProps, params, renderProp) {
  const {
    className: classNameProp,
    style: styleProp
  } = componentProps;
  const {
    state = EMPTY_OBJECT,
    ref,
    props,
    stateAttributesMapping: stateAttributesMapping2,
    enabled = true
  } = params;
  const className = enabled ? resolveClassName(classNameProp, state) : void 0;
  const style = enabled ? resolveStyle(styleProp, state) : void 0;
  const stateProps = enabled ? getStateAttributesProps(state, stateAttributesMapping2) : EMPTY_OBJECT;
  const resolvedProps = enabled && props ? resolveRenderFunctionProps(props) : void 0;
  const outProps = enabled ? mergeObjects(stateProps, resolvedProps) ?? {} : EMPTY_OBJECT;
  if (typeof document !== "undefined") {
    if (!enabled) {
      void useMergedRefs(null, null);
    } else if (Array.isArray(ref)) {
      outProps.ref = useMergedRefsN([outProps.ref, getReactElementRef(renderProp), ...ref]);
    } else {
      outProps.ref = useMergedRefs(outProps.ref, getReactElementRef(renderProp), ref);
    }
  }
  if (!enabled) {
    return EMPTY_OBJECT;
  }
  if (className !== void 0) {
    outProps.className = mergeClassNames(outProps.className, className);
  }
  if (style !== void 0) {
    outProps.style = mergeObjects(outProps.style, style);
  }
  return outProps;
}
function resolveRenderFunctionProps(props) {
  if (Array.isArray(props)) {
    return mergePropsN(props);
  }
  return mergeProps(void 0, props);
}
var REACT_LAZY_TYPE = Symbol.for("react.lazy");
var COMPONENT_IDENTIFIER_PATTERN = /^[A-Z][A-Za-z0-9$]*$/;
var LOWERCASE_CHARACTER_PATTERN = /[a-z]/;
function unwrapLazyRenderProp(render) {
  if (render?.$$typeof !== REACT_LAZY_TYPE) {
    return render;
  }
  const unwrapped = React9.Children.toArray(render)[0];
  return /* @__PURE__ */ React9.isValidElement(unwrapped) ? unwrapped : render;
}
function evaluateRenderProp(element, render, props, state) {
  if (render) {
    if (typeof render === "function") {
      if (process.env.NODE_ENV !== "production") {
        warnIfRenderPropLooksLikeComponent(render);
      }
      return render(props, state);
    }
    const mergedProps = mergeProps(props, render.props);
    mergedProps.ref = props.ref;
    if (process.env.NODE_ENV !== "production") {
      if (!/* @__PURE__ */ React9.isValidElement(render)) {
        throw new Error(["Base UI: The `render` prop was provided an invalid React element as `React.isValidElement(render)` is `false`.", "A valid React element must be provided to the `render` prop because it is cloned with props to replace the default element.", "https://base-ui.com/r/invalid-render-prop"].join("\n"));
      }
    }
    return /* @__PURE__ */ React9.cloneElement(render, mergedProps);
  }
  return renderTag(element, props);
}
function warnIfRenderPropLooksLikeComponent(renderFn) {
  const functionName = renderFn.name;
  if (functionName.length === 0) {
    return;
  }
  if (!COMPONENT_IDENTIFIER_PATTERN.test(functionName)) {
    return;
  }
  if (!LOWERCASE_CHARACTER_PATTERN.test(functionName)) {
    return;
  }
  warn(`The \`render\` prop received a function named \`${functionName}\` that starts with an uppercase letter.`, "This usually means a React component was passed directly as `render={Component}`.", "Base UI calls `render` as a plain function, which can break the Rules of Hooks during reconciliation.", "If this is an intentional render callback, rename it to start with a lowercase letter.", "Use `render={<Component />}` or `render={(props) => <Component {...props} />}` instead.", "https://base-ui.com/r/invalid-render-prop");
}
function renderTag(Tag, props) {
  if (Tag === "button") {
    return /* @__PURE__ */ _createElement("button", {
      type: "button",
      ...props,
      key: props.key
    });
  }
  if (Tag === "img") {
    return /* @__PURE__ */ _createElement("img", {
      alt: "",
      ...props,
      key: props.key
    });
  }
  return /* @__PURE__ */ React9.createElement(Tag, props);
}

// ../../node_modules/@base-ui/react/button/Button.mjs
var Button = /* @__PURE__ */ React10.forwardRef(function Button2(componentProps, forwardedRef) {
  const {
    render,
    className,
    disabled: disabled2 = false,
    focusableWhenDisabled = false,
    nativeButton = true,
    style,
    ...elementProps
  } = componentProps;
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled: disabled2,
    focusableWhenDisabled,
    native: nativeButton
  });
  const state = {
    disabled: disabled2
  };
  return useRenderElement("button", componentProps, {
    state,
    ref: [forwardedRef, buttonRef],
    props: [elementProps, getButtonProps]
  });
});
if (process.env.NODE_ENV !== "production") Button.displayName = "Button";

// ../../node_modules/clsx/dist/clsx.mjs
function r(e) {
  var t, f, n = "";
  if ("string" == typeof e || "number" == typeof e) n += e;
  else if ("object" == typeof e) if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
  } else for (f in e) e[f] && (n && (n += " "), n += f);
  return n;
}
function clsx() {
  for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
  return n;
}

// ../../node_modules/class-variance-authority/dist/index.mjs
var falsyToString = (value) => typeof value === "boolean" ? `${value}` : value === 0 ? "0" : value;
var cx = clsx;
var cva = (base, config) => (props) => {
  var _config_compoundVariants;
  if ((config === null || config === void 0 ? void 0 : config.variants) == null) return cx(base, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
  const { variants, defaultVariants } = config;
  const getVariantClassNames = Object.keys(variants).map((variant) => {
    const variantProp = props === null || props === void 0 ? void 0 : props[variant];
    const defaultVariantProp = defaultVariants === null || defaultVariants === void 0 ? void 0 : defaultVariants[variant];
    if (variantProp === null) return null;
    const variantKey = falsyToString(variantProp) || falsyToString(defaultVariantProp);
    return variants[variant][variantKey];
  });
  const propsWithoutUndefined = props && Object.entries(props).reduce((acc, param) => {
    let [key, value] = param;
    if (value === void 0) {
      return acc;
    }
    acc[key] = value;
    return acc;
  }, {});
  const getCompoundVariantClassNames = config === null || config === void 0 ? void 0 : (_config_compoundVariants = config.compoundVariants) === null || _config_compoundVariants === void 0 ? void 0 : _config_compoundVariants.reduce((acc, param) => {
    let { class: cvClass, className: cvClassName, ...compoundVariantOptions } = param;
    return Object.entries(compoundVariantOptions).every((param2) => {
      let [key, value] = param2;
      return Array.isArray(value) ? value.includes({
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key]) : {
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key] === value;
    }) ? [
      ...acc,
      cvClass,
      cvClassName
    ] : acc;
  }, []);
  return cx(base, getVariantClassNames, getCompoundVariantClassNames, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
};

// ../../packages/design-system/src/components/ui/button.tsx
import { forwardRef as forwardRef2 } from "react";

// ../../node_modules/tailwind-merge/dist/bundle-mjs.mjs
var concatArrays = (array1, array2) => {
  const combinedArray = new Array(array1.length + array2.length);
  for (let i = 0; i < array1.length; i++) {
    combinedArray[i] = array1[i];
  }
  for (let i = 0; i < array2.length; i++) {
    combinedArray[array1.length + i] = array2[i];
  }
  return combinedArray;
};
var createClassValidatorObject = (classGroupId, validator) => ({
  classGroupId,
  validator
});
var createClassPartObject = (nextPart = /* @__PURE__ */ new Map(), validators = null, classGroupId) => ({
  nextPart,
  validators,
  classGroupId
});
var CLASS_PART_SEPARATOR = "-";
var EMPTY_CONFLICTS = [];
var ARBITRARY_PROPERTY_PREFIX = "arbitrary..";
var createClassGroupUtils = (config) => {
  const classMap = createClassMap(config);
  const {
    conflictingClassGroups,
    conflictingClassGroupModifiers
  } = config;
  const getClassGroupId = (className) => {
    if (className.startsWith("[") && className.endsWith("]")) {
      return getGroupIdForArbitraryProperty(className);
    }
    const classParts = className.split(CLASS_PART_SEPARATOR);
    const startIndex = classParts[0] === "" && classParts.length > 1 ? 1 : 0;
    return getGroupRecursive(classParts, startIndex, classMap);
  };
  const getConflictingClassGroupIds = (classGroupId, hasPostfixModifier) => {
    if (hasPostfixModifier) {
      const modifierConflicts = conflictingClassGroupModifiers[classGroupId];
      const baseConflicts = conflictingClassGroups[classGroupId];
      if (modifierConflicts) {
        if (baseConflicts) {
          return concatArrays(baseConflicts, modifierConflicts);
        }
        return modifierConflicts;
      }
      return baseConflicts || EMPTY_CONFLICTS;
    }
    return conflictingClassGroups[classGroupId] || EMPTY_CONFLICTS;
  };
  return {
    getClassGroupId,
    getConflictingClassGroupIds
  };
};
var getGroupRecursive = (classParts, startIndex, classPartObject) => {
  const classPathsLength = classParts.length - startIndex;
  if (classPathsLength === 0) {
    return classPartObject.classGroupId;
  }
  const currentClassPart = classParts[startIndex];
  const nextClassPartObject = classPartObject.nextPart.get(currentClassPart);
  if (nextClassPartObject) {
    const result = getGroupRecursive(classParts, startIndex + 1, nextClassPartObject);
    if (result) return result;
  }
  const validators = classPartObject.validators;
  if (validators === null) {
    return void 0;
  }
  const classRest = startIndex === 0 ? classParts.join(CLASS_PART_SEPARATOR) : classParts.slice(startIndex).join(CLASS_PART_SEPARATOR);
  const validatorsLength = validators.length;
  for (let i = 0; i < validatorsLength; i++) {
    const validatorObj = validators[i];
    if (validatorObj.validator(classRest)) {
      return validatorObj.classGroupId;
    }
  }
  return void 0;
};
var getGroupIdForArbitraryProperty = (className) => className.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const content = className.slice(1, -1);
  const colonIndex = content.indexOf(":");
  const property = content.slice(0, colonIndex);
  return property ? ARBITRARY_PROPERTY_PREFIX + property : void 0;
})();
var createClassMap = (config) => {
  const {
    theme,
    classGroups
  } = config;
  return processClassGroups(classGroups, theme);
};
var processClassGroups = (classGroups, theme) => {
  const classMap = createClassPartObject();
  for (const classGroupId in classGroups) {
    const group = classGroups[classGroupId];
    processClassesRecursively(group, classMap, classGroupId, theme);
  }
  return classMap;
};
var processClassesRecursively = (classGroup, classPartObject, classGroupId, theme) => {
  const len = classGroup.length;
  for (let i = 0; i < len; i++) {
    const classDefinition = classGroup[i];
    processClassDefinition(classDefinition, classPartObject, classGroupId, theme);
  }
};
var processClassDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
  if (typeof classDefinition === "string") {
    processStringDefinition(classDefinition, classPartObject, classGroupId);
    return;
  }
  if (typeof classDefinition === "function") {
    processFunctionDefinition(classDefinition, classPartObject, classGroupId, theme);
    return;
  }
  processObjectDefinition(classDefinition, classPartObject, classGroupId, theme);
};
var processStringDefinition = (classDefinition, classPartObject, classGroupId) => {
  const classPartObjectToEdit = classDefinition === "" ? classPartObject : getPart(classPartObject, classDefinition);
  classPartObjectToEdit.classGroupId = classGroupId;
};
var processFunctionDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
  if (isThemeGetter(classDefinition)) {
    processClassesRecursively(classDefinition(theme), classPartObject, classGroupId, theme);
    return;
  }
  if (classPartObject.validators === null) {
    classPartObject.validators = [];
  }
  classPartObject.validators.push(createClassValidatorObject(classGroupId, classDefinition));
};
var processObjectDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
  const entries = Object.entries(classDefinition);
  const len = entries.length;
  for (let i = 0; i < len; i++) {
    const [key, value] = entries[i];
    processClassesRecursively(value, getPart(classPartObject, key), classGroupId, theme);
  }
};
var getPart = (classPartObject, path) => {
  let current = classPartObject;
  const parts = path.split(CLASS_PART_SEPARATOR);
  const len = parts.length;
  for (let i = 0; i < len; i++) {
    const part = parts[i];
    let next = current.nextPart.get(part);
    if (!next) {
      next = createClassPartObject();
      current.nextPart.set(part, next);
    }
    current = next;
  }
  return current;
};
var isThemeGetter = (func) => "isThemeGetter" in func && func.isThemeGetter === true;
var createLruCache = (maxCacheSize) => {
  if (maxCacheSize < 1) {
    return {
      get: () => void 0,
      set: () => {
      }
    };
  }
  let cacheSize = 0;
  let cache = /* @__PURE__ */ Object.create(null);
  let previousCache = /* @__PURE__ */ Object.create(null);
  const update2 = (key, value) => {
    cache[key] = value;
    cacheSize++;
    if (cacheSize > maxCacheSize) {
      cacheSize = 0;
      previousCache = cache;
      cache = /* @__PURE__ */ Object.create(null);
    }
  };
  return {
    get(key) {
      let value = cache[key];
      if (value !== void 0) {
        return value;
      }
      if ((value = previousCache[key]) !== void 0) {
        update2(key, value);
        return value;
      }
    },
    set(key, value) {
      if (key in cache) {
        cache[key] = value;
      } else {
        update2(key, value);
      }
    }
  };
};
var IMPORTANT_MODIFIER = "!";
var MODIFIER_SEPARATOR = ":";
var EMPTY_MODIFIERS = [];
var createResultObject = (modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition, isExternal) => ({
  modifiers,
  hasImportantModifier,
  baseClassName,
  maybePostfixModifierPosition,
  isExternal
});
var createParseClassName = (config) => {
  const {
    prefix,
    experimentalParseClassName
  } = config;
  let parseClassName = (className) => {
    const modifiers = [];
    let bracketDepth = 0;
    let parenDepth = 0;
    let modifierStart = 0;
    let postfixModifierPosition;
    const len = className.length;
    for (let index = 0; index < len; index++) {
      const currentCharacter = className[index];
      if (bracketDepth === 0 && parenDepth === 0) {
        if (currentCharacter === MODIFIER_SEPARATOR) {
          modifiers.push(className.slice(modifierStart, index));
          modifierStart = index + 1;
          continue;
        }
        if (currentCharacter === "/") {
          postfixModifierPosition = index;
          continue;
        }
      }
      if (currentCharacter === "[") bracketDepth++;
      else if (currentCharacter === "]") bracketDepth--;
      else if (currentCharacter === "(") parenDepth++;
      else if (currentCharacter === ")") parenDepth--;
      else if (currentCharacter === "\\") index++;
      else if (currentCharacter === '"' || currentCharacter === "'") {
        while (++index < len) {
          const quotedCharacter = className[index];
          if (quotedCharacter === "\\") index++;
          else if (quotedCharacter === currentCharacter) break;
        }
      }
    }
    const baseClassNameWithImportantModifier = modifiers.length === 0 ? className : className.slice(modifierStart);
    let baseClassName = baseClassNameWithImportantModifier;
    let hasImportantModifier = false;
    if (baseClassNameWithImportantModifier.endsWith(IMPORTANT_MODIFIER)) {
      baseClassName = baseClassNameWithImportantModifier.slice(0, -1);
      hasImportantModifier = true;
    } else if (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER)
    ) {
      baseClassName = baseClassNameWithImportantModifier.slice(1);
      hasImportantModifier = true;
    }
    const importantModifierOffset = hasImportantModifier && baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER) ? IMPORTANT_MODIFIER.length : 0;
    const maybePostfixModifierPosition = postfixModifierPosition && postfixModifierPosition > modifierStart ? postfixModifierPosition - modifierStart - importantModifierOffset : void 0;
    return createResultObject(modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition);
  };
  if (prefix) {
    const fullPrefix = prefix + MODIFIER_SEPARATOR;
    const parseClassNameOriginal = parseClassName;
    parseClassName = (className) => className.startsWith(fullPrefix) ? parseClassNameOriginal(className.slice(fullPrefix.length)) : createResultObject(EMPTY_MODIFIERS, false, className, void 0, true);
  }
  if (experimentalParseClassName) {
    const parseClassNameOriginal = parseClassName;
    parseClassName = (className) => experimentalParseClassName({
      className,
      parseClassName: parseClassNameOriginal
    });
  }
  return parseClassName;
};
var createSortModifiers = (config) => {
  const modifierWeights = /* @__PURE__ */ new Map();
  config.orderSensitiveModifiers.forEach((mod, index) => {
    modifierWeights.set(mod, 1e6 + index);
  });
  return (modifiers) => {
    const result = [];
    let currentSegment = [];
    for (let i = 0; i < modifiers.length; i++) {
      const modifier = modifiers[i];
      const isArbitrary = modifier[0] === "[";
      const isOrderSensitive = modifierWeights.has(modifier);
      if (isArbitrary || isOrderSensitive) {
        if (currentSegment.length > 0) {
          currentSegment.sort();
          result.push(...currentSegment);
          currentSegment = [];
        }
        result.push(modifier);
      } else {
        currentSegment.push(modifier);
      }
    }
    if (currentSegment.length > 0) {
      currentSegment.sort();
      result.push(...currentSegment);
    }
    return result;
  };
};
var createConfigUtils = (config) => ({
  cache: createLruCache(config.cacheSize),
  parseClassName: createParseClassName(config),
  sortModifiers: createSortModifiers(config),
  postfixLookupClassGroupIds: createPostfixLookupClassGroupIds(config),
  ...createClassGroupUtils(config)
});
var createPostfixLookupClassGroupIds = (config) => {
  const lookup = /* @__PURE__ */ Object.create(null);
  const classGroupIds = config.postfixLookupClassGroups;
  if (classGroupIds) {
    for (let i = 0; i < classGroupIds.length; i++) {
      lookup[classGroupIds[i]] = true;
    }
  }
  return lookup;
};
var SPLIT_CLASSES_REGEX = /\s+/;
var mergeClassList = (classList, configUtils) => {
  const {
    parseClassName,
    getClassGroupId,
    getConflictingClassGroupIds,
    sortModifiers,
    postfixLookupClassGroupIds
  } = configUtils;
  const classGroupsInConflict = [];
  const classNames = classList.trim().split(SPLIT_CLASSES_REGEX);
  let result = "";
  for (let index = classNames.length - 1; index >= 0; index -= 1) {
    const originalClassName = classNames[index];
    const {
      isExternal,
      modifiers,
      hasImportantModifier,
      baseClassName,
      maybePostfixModifierPosition
    } = parseClassName(originalClassName);
    if (isExternal) {
      result = originalClassName + (result.length > 0 ? " " + result : result);
      continue;
    }
    let hasPostfixModifier = !!maybePostfixModifierPosition;
    let classGroupId;
    if (hasPostfixModifier) {
      const baseClassNameWithoutPostfix = baseClassName.substring(0, maybePostfixModifierPosition);
      classGroupId = getClassGroupId(baseClassNameWithoutPostfix);
      const classGroupIdWithPostfix = classGroupId && postfixLookupClassGroupIds[classGroupId] ? getClassGroupId(baseClassName) : void 0;
      if (classGroupIdWithPostfix && classGroupIdWithPostfix !== classGroupId) {
        classGroupId = classGroupIdWithPostfix;
        hasPostfixModifier = false;
      }
    } else {
      classGroupId = getClassGroupId(baseClassName);
    }
    if (!classGroupId) {
      if (!hasPostfixModifier) {
        result = originalClassName + (result.length > 0 ? " " + result : result);
        continue;
      }
      classGroupId = getClassGroupId(baseClassName);
      if (!classGroupId) {
        result = originalClassName + (result.length > 0 ? " " + result : result);
        continue;
      }
      hasPostfixModifier = false;
    }
    const variantModifier = modifiers.length === 0 ? "" : modifiers.length === 1 ? modifiers[0] : sortModifiers(modifiers).join(":");
    const modifierId = hasImportantModifier ? variantModifier + IMPORTANT_MODIFIER : variantModifier;
    const classId = modifierId + classGroupId;
    if (classGroupsInConflict.indexOf(classId) > -1) {
      continue;
    }
    classGroupsInConflict.push(classId);
    const conflictGroups = getConflictingClassGroupIds(classGroupId, hasPostfixModifier);
    for (let i = 0; i < conflictGroups.length; ++i) {
      const group = conflictGroups[i];
      classGroupsInConflict.push(modifierId + group);
    }
    result = originalClassName + (result.length > 0 ? " " + result : result);
  }
  return result;
};
var twJoin = (...classLists) => {
  let index = 0;
  let argument;
  let resolvedValue;
  let string = "";
  while (index < classLists.length) {
    if (argument = classLists[index++]) {
      if (resolvedValue = toValue(argument)) {
        string && (string += " ");
        string += resolvedValue;
      }
    }
  }
  return string;
};
var toValue = (mix) => {
  if (typeof mix === "string") {
    return mix;
  }
  let resolvedValue;
  let string = "";
  for (let k = 0; k < mix.length; k++) {
    if (mix[k]) {
      if (resolvedValue = toValue(mix[k])) {
        string && (string += " ");
        string += resolvedValue;
      }
    }
  }
  return string;
};
var createTailwindMerge = (createConfigFirst, ...createConfigRest) => {
  let configUtils;
  let cacheGet;
  let cacheSet;
  let functionToCall;
  const initTailwindMerge = (classList) => {
    const config = createConfigRest.reduce((previousConfig, createConfigCurrent) => createConfigCurrent(previousConfig), createConfigFirst());
    configUtils = createConfigUtils(config);
    cacheGet = configUtils.cache.get;
    cacheSet = configUtils.cache.set;
    functionToCall = tailwindMerge;
    return tailwindMerge(classList);
  };
  const tailwindMerge = (classList) => {
    const cachedResult = cacheGet(classList);
    if (cachedResult) {
      return cachedResult;
    }
    const result = mergeClassList(classList, configUtils);
    cacheSet(classList, result);
    return result;
  };
  functionToCall = initTailwindMerge;
  return (...args) => functionToCall(twJoin(...args));
};
var fallbackThemeArr = [];
var fromTheme = (key) => {
  const themeGetter = (theme) => theme[key] || fallbackThemeArr;
  themeGetter.isThemeGetter = true;
  themeGetter.themeKey = key;
  return themeGetter;
};
var arbitraryValueRegex = /^\[(?:(\w[\w-]*):)?(.+)\]$/i;
var arbitraryVariableRegex = /^\((?:(\w[\w-]*):)?(.+)\)$/i;
var fractionRegex = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/;
var tshirtUnitRegex = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
var lengthUnitRegex = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/;
var fontRelativeLengthRegex = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/;
var colorFunctionRegex = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i;
var maskPositionRegex = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i;
var shadowRegex = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
var imageRegex = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
var isFraction = (value) => fractionRegex.test(value);
var isNumber = (value) => !!value && !Number.isNaN(Number(value));
var isInteger = (value) => !!value && Number.isInteger(Number(value));
var isPercent = (value) => value.endsWith("%") && isNumber(value.slice(0, -1));
var isTshirtSize = (value) => tshirtUnitRegex.test(value);
var isAny = () => true;
var isLengthOnly = (value) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  (lengthUnitRegex.test(value) || fontRelativeLengthRegex.test(value)) && !colorFunctionRegex.test(value)
);
var isMaskPosition = (value) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  maskPositionRegex.test(value) && !colorFunctionRegex.test(value)
);
var isNever = () => false;
var isShadow = (value) => shadowRegex.test(value);
var isImage = (value) => imageRegex.test(value);
var isAnyNonArbitrary = (value) => !isArbitraryValue(value) && !isArbitraryVariable(value);
var isNamedContainerQuery = (value) => value.startsWith("@container") && (value[10] === "/" && value[11] !== void 0 || value[11] === "s" && value[16] !== void 0 && value.startsWith("-size/", 10) || value[11] === "n" && value[18] !== void 0 && value.startsWith("-normal/", 10));
var isArbitrarySize = (value) => getIsArbitraryValue(value, isLabelSize, isNever);
var isArbitraryValue = (value) => arbitraryValueRegex.test(value);
var isArbitraryLength = (value) => getIsArbitraryValue(value, isLabelLength, isLengthOnly);
var isArbitraryMaskPosition = (value) => getIsArbitraryValue(value, isLabelMaskPosition, isMaskPosition);
var isArbitraryNumber = (value) => getIsArbitraryValue(value, isLabelNumber, isNumber);
var isArbitraryWeight = (value) => getIsArbitraryValue(value, isLabelWeight, isAny);
var isArbitraryFamilyName = (value) => getIsArbitraryValue(value, isLabelFamilyName, isNever);
var isArbitraryPosition = (value) => getIsArbitraryValue(value, isLabelPosition, isNever);
var isArbitraryImage = (value) => getIsArbitraryValue(value, isLabelImage, isImage);
var isArbitraryShadow = (value) => getIsArbitraryValue(value, isLabelShadow, isShadow);
var isArbitraryVariable = (value) => arbitraryVariableRegex.test(value);
var isArbitraryVariableLength = (value) => getIsArbitraryVariable(value, isLabelLength);
var isArbitraryVariableMaskPosition = (value) => getIsArbitraryVariable(value, isLabelMaskPosition, true);
var isArbitraryVariableFamilyName = (value) => getIsArbitraryVariable(value, isLabelFamilyName);
var isArbitraryVariablePosition = (value) => getIsArbitraryVariable(value, isLabelPosition);
var isArbitraryVariableSize = (value) => getIsArbitraryVariable(value, isLabelSize);
var isArbitraryVariableImage = (value) => getIsArbitraryVariable(value, isLabelImage);
var isArbitraryVariableShadow = (value) => getIsArbitraryVariable(value, isLabelShadow, true);
var isArbitraryVariableWeight = (value) => getIsArbitraryVariable(value, isLabelWeight, true);
var getIsArbitraryValue = (value, testLabel, testValue) => {
  const result = arbitraryValueRegex.exec(value);
  if (result) {
    if (result[1]) {
      return testLabel(result[1]);
    }
    return testValue(result[2]);
  }
  return false;
};
var getIsArbitraryVariable = (value, testLabel, shouldMatchNoLabel = false) => {
  const result = arbitraryVariableRegex.exec(value);
  if (result) {
    if (result[1]) {
      return testLabel(result[1]);
    }
    return shouldMatchNoLabel;
  }
  return false;
};
var isLabelPosition = (label) => label === "position" || label === "percentage";
var isLabelImage = (label) => label === "image" || label === "url";
var isLabelSize = (label) => label === "length" || label === "size" || label === "bg-size";
var isLabelLength = (label) => label === "length";
var isLabelMaskPosition = (label) => label !== "color";
var isLabelNumber = (label) => label === "number";
var isLabelFamilyName = (label) => label === "family-name";
var isLabelWeight = (label) => label === "number" || label === "weight";
var isLabelShadow = (label) => label === "shadow";
var getDefaultConfig = () => {
  const themeColor = fromTheme("color");
  const themeFont = fromTheme("font");
  const themeText = fromTheme("text");
  const themeFontWeight = fromTheme("font-weight");
  const themeTracking = fromTheme("tracking");
  const themeLeading = fromTheme("leading");
  const themeBreakpoint = fromTheme("breakpoint");
  const themeContainer = fromTheme("container");
  const themeSpacing = fromTheme("spacing");
  const themeRadius = fromTheme("radius");
  const themeShadow = fromTheme("shadow");
  const themeInsetShadow = fromTheme("inset-shadow");
  const themeTextShadow = fromTheme("text-shadow");
  const themeDropShadow = fromTheme("drop-shadow");
  const themeBlur = fromTheme("blur");
  const themePerspective = fromTheme("perspective");
  const themeAspect = fromTheme("aspect");
  const themeEase = fromTheme("ease");
  const themeAnimate = fromTheme("animate");
  const scaleBreak = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"];
  const scalePosition = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ];
  const scalePositionWithArbitrary = () => [...scalePosition(), isArbitraryVariable, isArbitraryValue];
  const scaleOverflow = () => ["auto", "hidden", "clip", "visible", "scroll"];
  const scaleOverscroll = () => ["auto", "contain", "none"];
  const scaleUnambiguousSpacing = () => [isArbitraryVariable, isArbitraryValue, themeSpacing];
  const scaleInset = () => [isFraction, "full", "auto", ...scaleUnambiguousSpacing()];
  const scaleGridTemplateColsRows = () => [isInteger, "none", "subgrid", isArbitraryVariable, isArbitraryValue];
  const scaleGridColRowStartAndEnd = () => ["auto", {
    span: ["full", isInteger, isArbitraryVariable, isArbitraryValue]
  }, isInteger, isArbitraryVariable, isArbitraryValue];
  const scaleGridColRowStartOrEnd = () => [isInteger, "auto", isArbitraryVariable, isArbitraryValue];
  const scaleGridAutoColsRows = () => ["auto", "min", "max", "fr", isNumber, isArbitraryVariable, isArbitraryValue];
  const scaleAlignPrimaryAxis = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"];
  const scaleAlignSecondaryAxis = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"];
  const scaleMargin = () => ["auto", ...scaleUnambiguousSpacing()];
  const scaleSizing = () => [isFraction, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...scaleUnambiguousSpacing()];
  const scaleSizingInline = () => [themeContainer, isFraction, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...scaleUnambiguousSpacing()];
  const scaleSizingBlock = () => [isFraction, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...scaleUnambiguousSpacing()];
  const scaleColor = () => [themeColor, isArbitraryVariable, isArbitraryValue];
  const scaleBgPosition = () => [...scalePosition(), isArbitraryVariablePosition, isArbitraryPosition, {
    position: [isArbitraryVariable, isArbitraryValue]
  }];
  const scaleBgRepeat = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }];
  const scaleBgSize = () => ["auto", "cover", "contain", isArbitraryVariableSize, isArbitrarySize, {
    size: [isArbitraryVariable, isArbitraryValue]
  }];
  const scaleGradientStopPosition = () => [isPercent, isArbitraryVariableLength, isArbitraryLength];
  const scaleRadius = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    themeRadius,
    isArbitraryVariable,
    isArbitraryValue
  ];
  const scaleBorderWidth = () => ["", isNumber, isArbitraryVariableLength, isArbitraryLength];
  const scaleLineStyle = () => ["solid", "dashed", "dotted", "double"];
  const scaleBlendMode = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"];
  const scaleMaskImagePosition = () => [isNumber, isPercent, isArbitraryVariableMaskPosition, isArbitraryMaskPosition];
  const scaleBlur = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    themeBlur,
    isArbitraryVariable,
    isArbitraryValue
  ];
  const scaleRotate = () => ["none", isNumber, isArbitraryVariable, isArbitraryValue];
  const scaleScale = () => ["none", isNumber, isArbitraryVariable, isArbitraryValue];
  const scaleSkew = () => [isNumber, isArbitraryVariable, isArbitraryValue];
  const scaleTranslate = () => [isFraction, "full", ...scaleUnambiguousSpacing()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [isTshirtSize],
      breakpoint: [isTshirtSize],
      color: [isAny],
      container: [isTshirtSize],
      "drop-shadow": [isTshirtSize],
      ease: ["in", "out", "in-out"],
      font: [isAnyNonArbitrary],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [isTshirtSize],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [isTshirtSize],
      shadow: [isTshirtSize],
      spacing: ["px", isNumber],
      text: [isTshirtSize],
      "text-shadow": [isTshirtSize],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", isFraction, isArbitraryValue, isArbitraryVariable, themeAspect]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Container Type
       * @see https://tailwindcss.com/docs/responsive-design#container-queries
       */
      "container-type": [{
        "@container": ["", "normal", "size", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [isNamedContainerQuery],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [isNumber, "auto", isArbitraryValue, isArbitraryVariable, themeContainer]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": scaleBreak()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": scaleBreak()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only"],
      /**
       * Not Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      "not-sr": ["not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Contain
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      contain: [{
        contain: ["none", "content", "strict", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Contain Size
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-size": [{
        contain: ["size", "inline-size"]
      }],
      /**
       * Contain Layout
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-layout": ["contain-layout"],
      /**
       * Contain Paint
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-paint": ["contain-paint"],
      /**
       * Contain Style
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-style": ["contain-style"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: scalePositionWithArbitrary()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: scaleOverflow()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": scaleOverflow()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": scaleOverflow()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: scaleOverscroll()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": scaleOverscroll()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": scaleOverscroll()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: scaleInset()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": scaleInset()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": scaleInset()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": scaleInset(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: scaleInset()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": scaleInset(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: scaleInset()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": scaleInset()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": scaleInset()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: scaleInset()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: scaleInset()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: scaleInset()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: scaleInset()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [isInteger, "auto", isArbitraryVariable, isArbitraryValue]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [isFraction, "full", "auto", themeContainer, ...scaleUnambiguousSpacing()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [isNumber, isFraction, "auto", "initial", "none", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [isInteger, "first", "last", "none", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": scaleGridTemplateColsRows()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: scaleGridColRowStartAndEnd()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": scaleGridColRowStartOrEnd()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": scaleGridColRowStartOrEnd()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": scaleGridTemplateColsRows()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: scaleGridColRowStartAndEnd()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": scaleGridColRowStartOrEnd()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": scaleGridColRowStartOrEnd()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": scaleGridAutoColsRows()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": scaleGridAutoColsRows()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: scaleUnambiguousSpacing()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": scaleUnambiguousSpacing()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": scaleUnambiguousSpacing()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...scaleAlignPrimaryAxis(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...scaleAlignSecondaryAxis(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...scaleAlignSecondaryAxis()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...scaleAlignPrimaryAxis()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...scaleAlignSecondaryAxis(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...scaleAlignSecondaryAxis(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": scaleAlignPrimaryAxis()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...scaleAlignSecondaryAxis(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...scaleAlignSecondaryAxis()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: scaleUnambiguousSpacing()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: scaleMargin()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: scaleMargin()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: scaleMargin()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: scaleMargin()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: scaleMargin()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: scaleMargin()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: scaleMargin()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: scaleMargin()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: scaleMargin()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: scaleMargin()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: scaleMargin()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": scaleUnambiguousSpacing()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": scaleUnambiguousSpacing()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: scaleSizing()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...scaleSizingInline()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...scaleSizingInline()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...scaleSizingInline()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...scaleSizingBlock()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...scaleSizingBlock()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...scaleSizingBlock()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [themeContainer, "screen", ...scaleSizing()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          themeContainer,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...scaleSizing()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          themeContainer,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [themeBreakpoint]
          },
          ...scaleSizing()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...scaleSizing()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...scaleSizing()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...scaleSizing()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", themeText, isArbitraryVariableLength, isArbitraryLength]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [themeFontWeight, isArbitraryVariableWeight, isArbitraryWeight]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", isPercent, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [isArbitraryVariableFamilyName, isArbitraryFamilyName, themeFont]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [themeTracking, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [isNumber, "none", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          themeLeading,
          ...scaleUnambiguousSpacing()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: scaleColor()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: scaleColor()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...scaleLineStyle(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [isNumber, "from-font", "auto", isArbitraryVariableLength, isArbitraryVariablePosition, isArbitraryLength]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: scaleColor()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [isNumber, "auto", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["text-ellipsis", "text-clip"],
      /**
       * Truncate
       * @see https://tailwindcss.com/docs/text-overflow
       */
      truncate: ["truncate"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: scaleUnambiguousSpacing()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [isInteger, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", isArbitraryVariable, isArbitraryValue]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: scaleBgPosition()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: scaleBgRepeat()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: scaleBgSize()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, isInteger, isArbitraryVariable, isArbitraryValue],
          radial: ["", isArbitraryVariable, isArbitraryValue],
          conic: ["", isInteger, isArbitraryVariable, isArbitraryValue]
        }, isArbitraryVariableImage, isArbitraryImage]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: scaleColor()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: scaleGradientStopPosition()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: scaleGradientStopPosition()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: scaleGradientStopPosition()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: scaleColor()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: scaleColor()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: scaleColor()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: scaleRadius()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": scaleRadius()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": scaleRadius()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": scaleRadius()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": scaleRadius()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": scaleRadius()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": scaleRadius()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": scaleRadius()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": scaleRadius()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": scaleRadius()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": scaleRadius()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": scaleRadius()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": scaleRadius()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": scaleRadius()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": scaleRadius()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: scaleBorderWidth()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": scaleBorderWidth()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": scaleBorderWidth()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": scaleBorderWidth()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": scaleBorderWidth()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": scaleBorderWidth()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": scaleBorderWidth()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": scaleBorderWidth()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": scaleBorderWidth()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": scaleBorderWidth()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": scaleBorderWidth()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": scaleBorderWidth()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": scaleBorderWidth()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...scaleLineStyle(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...scaleLineStyle(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: scaleColor()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": scaleColor()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": scaleColor()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": scaleColor()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": scaleColor()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": scaleColor()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": scaleColor()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": scaleColor()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": scaleColor()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": scaleColor()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": scaleColor()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: scaleColor()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...scaleLineStyle(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", isNumber, isArbitraryVariableLength, isArbitraryLength]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: scaleColor()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          // Deprecated since Tailwind CSS v4.0.0
          "inner",
          "none",
          themeShadow,
          isArbitraryVariableShadow,
          isArbitraryShadow
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: scaleColor()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", themeInsetShadow, isArbitraryVariableShadow, isArbitraryShadow]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": scaleColor()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: scaleBorderWidth()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: scaleColor()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [isNumber, isArbitraryLength]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": scaleColor()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": scaleBorderWidth()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": scaleColor()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", themeTextShadow, isArbitraryVariableShadow, isArbitraryShadow]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": scaleColor()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...scaleBlendMode(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": scaleBlendMode()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": scaleMaskImagePosition()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": scaleMaskImagePosition()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": scaleColor()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": scaleColor()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": scaleMaskImagePosition()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": scaleMaskImagePosition()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": scaleColor()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": scaleColor()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": scaleMaskImagePosition()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": scaleMaskImagePosition()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": scaleColor()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": scaleColor()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": scaleMaskImagePosition()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": scaleMaskImagePosition()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": scaleColor()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": scaleColor()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": scaleMaskImagePosition()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": scaleMaskImagePosition()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": scaleColor()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": scaleColor()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": scaleMaskImagePosition()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": scaleMaskImagePosition()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": scaleColor()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": scaleColor()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": scaleMaskImagePosition()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": scaleMaskImagePosition()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": scaleColor()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": scaleColor()
      }],
      "mask-image-radial": [{
        "mask-radial": [isArbitraryVariable, isArbitraryValue]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": scaleMaskImagePosition()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": scaleMaskImagePosition()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": scaleColor()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": scaleColor()
      }],
      "mask-image-radial-shape": [{
        mask: ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": scalePositionWithArbitrary()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": scaleMaskImagePosition()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": scaleMaskImagePosition()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": scaleColor()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": scaleColor()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: scaleBgPosition()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: scaleBgRepeat()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: scaleBgSize()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", isArbitraryVariable, isArbitraryValue]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          isArbitraryVariable,
          isArbitraryValue
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: scaleBlur()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          themeDropShadow,
          isArbitraryVariableShadow,
          isArbitraryShadow
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": scaleColor()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          isArbitraryVariable,
          isArbitraryValue
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": scaleBlur()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": scaleUnambiguousSpacing()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": scaleUnambiguousSpacing()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": scaleUnambiguousSpacing()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [isNumber, "initial", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", themeEase, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", themeAnimate, isArbitraryVariable, isArbitraryValue]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [themePerspective, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": scalePositionWithArbitrary()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: scaleRotate()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": scaleRotate()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": scaleRotate()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": scaleRotate()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: scaleScale()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": scaleScale()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": scaleScale()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": scaleScale()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: scaleSkew()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": scaleSkew()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": scaleSkew()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [isArbitraryVariable, isArbitraryValue, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: scalePositionWithArbitrary()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Transform Box
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "transform-box": [{
        transform: ["content", "border", "fill", "stroke", "view"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: scaleTranslate()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": scaleTranslate()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": scaleTranslate()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": scaleTranslate()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      /**
       * Translate 3D
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "translate-3d": ["translate-3d"],
      /**
       * Zoom
       * @see https://tailwindcss.com/docs/zoom
       */
      zoom: [{
        zoom: [isInteger, isArbitraryVariable, isArbitraryValue]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: scaleColor()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: scaleColor()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scrollbar Thumb Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": scaleColor()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": scaleColor()
      }],
      /**
       * Scrollbar Gutter
       * @see https://tailwindcss.com/docs/scrollbar-gutter
       */
      "scrollbar-gutter": [{
        "scrollbar-gutter": ["auto", "stable", "both"]
      }],
      /**
       * Scrollbar Width
       * @see https://tailwindcss.com/docs/scrollbar-width
       */
      "scrollbar-w": [{
        scrollbar: ["auto", "thin", "none"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", isArbitraryVariable, isArbitraryValue]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...scaleColor()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [isNumber, isArbitraryVariableLength, isArbitraryLength, isArbitraryNumber]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...scaleColor()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      "container-named": ["container-type"],
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["start", "end", "right", "left"],
      "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      "place-content": ["align-content", "justify-content"],
      "place-items": ["align-items", "justify-items"],
      "place-self": ["align-self", "justify-self"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["ps", "pe", "pr", "pl"],
      py: ["pbs", "pbe", "pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["ms", "me", "mr", "ml"],
      my: ["mbs", "mbe", "mt", "mb"],
      size: ["w", "h"],
      // Kept for compatibility although Tailwind CSS v4 doesn't need it: font sizes without a line-height modifier don't override an earlier `leading-*` class (see `conflictingClassGroupModifiers` below). Removing it in v3.7.1 changed merge results that projects relied on, so it was restored and stays until the next major version. Overriding it with an empty array opts into the Tailwind CSS v4 behavior, see the configuration docs.
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      // Tailwind emits `truncate` before the `overflow`, `text-overflow` and `whitespace` utilities, so keeping an earlier `overflow-x-auto` or `whitespace-normal` undoes part of it. A later one is meant to override just its own property.
      truncate: ["text-overflow", "overflow", "overflow-x", "overflow-y", "whitespace"],
      // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
      // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
      // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
      sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
      "not-sr": ["sr"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
      "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
      "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
      "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
      "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
      "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
      "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
      "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
      "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
      "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
      "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z", "translate-3d"],
      "translate-x": ["translate-none"],
      "translate-y": ["translate-none"],
      "translate-z": ["translate-none"],
      // `translate-3d` only switches the `translate` property to all three axis variables, so it composes with the axis utilities like `scale-3d` does with the scale ones. Only `translate-none` sets the property to something else.
      "translate-3d": ["translate-none"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
      contain: ["contain-size", "contain-layout", "contain-paint", "contain-style"],
      "contain-size": ["contain"],
      "contain-layout": ["contain"],
      "contain-paint": ["contain"],
      "contain-style": ["contain"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*` in Tailwind CSS v4: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying. This entry is what's left when the `font-size` conflict in `conflictingClassGroups` is removed.
      "font-size": ["leading"]
    },
    postfixLookupClassGroups: ["container-type"],
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
};
var mergeConfigs = (baseConfig, {
  cacheSize,
  prefix,
  experimentalParseClassName,
  extend = {},
  override = {}
}) => {
  overrideProperty(baseConfig, "cacheSize", cacheSize);
  overrideProperty(baseConfig, "prefix", prefix);
  overrideProperty(baseConfig, "experimentalParseClassName", experimentalParseClassName);
  overrideConfigProperties(baseConfig.theme, override.theme);
  overrideConfigProperties(baseConfig.classGroups, override.classGroups);
  overrideConfigProperties(baseConfig.conflictingClassGroups, override.conflictingClassGroups);
  overrideConfigProperties(baseConfig.conflictingClassGroupModifiers, override.conflictingClassGroupModifiers);
  overrideProperty(baseConfig, "postfixLookupClassGroups", override.postfixLookupClassGroups);
  overrideProperty(baseConfig, "orderSensitiveModifiers", override.orderSensitiveModifiers);
  mergeConfigProperties(baseConfig.theme, extend.theme);
  mergeConfigProperties(baseConfig.classGroups, extend.classGroups);
  mergeConfigProperties(baseConfig.conflictingClassGroups, extend.conflictingClassGroups);
  mergeConfigProperties(baseConfig.conflictingClassGroupModifiers, extend.conflictingClassGroupModifiers);
  mergeArrayProperties(baseConfig, extend, "postfixLookupClassGroups");
  mergeArrayProperties(baseConfig, extend, "orderSensitiveModifiers");
  return baseConfig;
};
var overrideProperty = (baseObject, overrideKey, overrideValue) => {
  if (overrideValue !== void 0) {
    baseObject[overrideKey] = overrideValue;
  }
};
var overrideConfigProperties = (baseObject, overrideObject) => {
  if (overrideObject) {
    for (const key in overrideObject) {
      overrideProperty(baseObject, key, overrideObject[key]);
    }
  }
};
var mergeConfigProperties = (baseObject, mergeObject) => {
  if (mergeObject) {
    for (const key in mergeObject) {
      mergeArrayProperties(baseObject, mergeObject, key);
    }
  }
};
var mergeArrayProperties = (baseObject, mergeObject, key) => {
  const mergeValue = mergeObject[key];
  if (mergeValue !== void 0) {
    baseObject[key] = baseObject[key] ? baseObject[key].concat(mergeValue) : mergeValue;
  }
};
var extendTailwindMerge = (configExtension, ...createConfig) => typeof configExtension === "function" ? createTailwindMerge(getDefaultConfig, configExtension, ...createConfig) : createTailwindMerge(() => mergeConfigs(getDefaultConfig(), configExtension), ...createConfig);

// ../../packages/design-system/src/utils/cn.ts
var twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["control"],
      text: ["ui-sm", "ui-xs"]
    }
  }
});
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// ../../packages/design-system/src/components/ui/button.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
var buttonVariants = cva(
  "gap-2 font-semibold [&_svg:not([class*='size-'])]:size-4 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control border border-transparent whitespace-nowrap transition-colors duration-150 outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-55 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-primary bg-primary text-primary-foreground hover:border-primary-hover hover:bg-primary-hover",
        primary: "border-primary bg-primary text-primary-foreground hover:border-primary-hover hover:bg-primary-hover",
        secondary: "border-border bg-card text-foreground hover:border-border-strong hover:bg-muted",
        outline: "border-border bg-card text-foreground hover:border-border-strong hover:bg-muted",
        ghost: "border-transparent bg-transparent text-primary hover:bg-primary-soft",
        destructive: "border-destructive-border bg-card text-destructive hover:bg-destructive-soft",
        danger: "border-destructive-border bg-card text-destructive hover:bg-destructive-soft",
        link: "border-transparent bg-transparent text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "min-h-11 px-4 py-2 text-ui-sm",
        sm: "font-bold min-h-[42px] px-[15px] text-ui-xs",
        compact: "min-h-10 px-3.5 py-2 text-[12px]",
        lg: "min-h-11 gap-3 px-4 py-3 w-full justify-between text-ui-sm",
        icon: "size-11 p-0 rounded-full",
        "icon-sm": "size-8 p-0 rounded-control"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var Button3 = forwardRef2(function Button4({
  className,
  variant = "default",
  size = "default",
  type = "button",
  loading = false,
  disabled: disabled2,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx2(
    Button,
    {
      ref,
      "data-slot": "button",
      type,
      disabled: Boolean(disabled2 || loading),
      "aria-busy": loading || void 0,
      className: (state) => cn(
        buttonVariants({ variant, size }),
        typeof className === "function" ? className(state) : className
      ),
      ...props
    }
  );
});

// ../../node_modules/@base-ui/react/input/Input.mjs
import * as React33 from "react";

// ../../node_modules/@base-ui/react/field/index.parts.mjs
var index_parts_exports = {};
__export(index_parts_exports, {
  Control: () => FieldControl,
  Description: () => FieldDescription,
  Error: () => FieldError,
  Item: () => FieldItem,
  Label: () => FieldLabel,
  Root: () => FieldRoot,
  Validity: () => FieldValidity
});

// ../../node_modules/@base-ui/react/field/root/FieldRoot.mjs
import * as React22 from "react";

// ../../node_modules/@base-ui/react/internals/field-root-context/FieldRootContext.mjs
import * as React11 from "react";

// ../../node_modules/@base-ui/react/field/control/FieldControlDataAttributes.mjs
var valid = "data-valid";
var invalid = "data-invalid";

// ../../node_modules/@base-ui/react/internals/field-constants/constants.mjs
var DEFAULT_VALIDITY_STATE = {
  badInput: false,
  customError: false,
  patternMismatch: false,
  rangeOverflow: false,
  rangeUnderflow: false,
  stepMismatch: false,
  tooLong: false,
  tooShort: false,
  typeMismatch: false,
  valid: null,
  valueMissing: false
};
var DEFAULT_FIELD_STATE_ATTRIBUTES = {
  valid: null,
  touched: false,
  dirty: false,
  filled: false,
  focused: false
};
var DEFAULT_FIELD_ROOT_STATE = {
  disabled: false,
  ...DEFAULT_FIELD_STATE_ATTRIBUTES
};
var fieldValidityMapping = {
  valid(value) {
    if (value === null) {
      return null;
    }
    if (value) {
      return {
        [valid]: ""
      };
    }
    return {
      [invalid]: ""
    };
  }
};

// ../../node_modules/@base-ui/react/internals/field-root-context/FieldRootContext.mjs
var DEFAULT_FIELD_ROOT_CONTEXT = {
  invalid: void 0,
  name: void 0,
  validityData: {
    state: DEFAULT_VALIDITY_STATE,
    errors: [],
    error: "",
    value: "",
    initialValue: null
  },
  setValidityData: NOOP,
  disabled: void 0,
  setTouched: NOOP,
  setDirty: NOOP,
  setFilled: NOOP,
  setFocused: NOOP,
  focusOwnerRef: {
    current: void 0
  },
  validationMode: "onSubmit",
  shouldValidateOnChange: () => false,
  state: DEFAULT_FIELD_ROOT_STATE,
  registerFieldControl: NOOP,
  validation: {
    getValidationProps: (_disabled, props = EMPTY_OBJECT) => props,
    inputRef: {
      current: null
    },
    registeredInputs: /* @__PURE__ */ new Map(),
    registerInput: NOOP,
    getInputControl: () => null,
    commit: async () => {
    },
    change: NOOP
  }
};
var FieldRootContext = /* @__PURE__ */ React11.createContext(DEFAULT_FIELD_ROOT_CONTEXT);
if (process.env.NODE_ENV !== "production") FieldRootContext.displayName = "FieldRootContext";
function useFieldRootContext(optional = true) {
  const context = React11.useContext(FieldRootContext);
  if (context.setValidityData === NOOP && !optional) {
    throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: FieldRootContext is missing. Field parts must be placed within <Field.Root>." : formatErrorMessage_default(28));
  }
  return context;
}

// ../../node_modules/@base-ui/react/fieldset/root/FieldsetRootContext.mjs
import * as React12 from "react";
var FieldsetRootContext = /* @__PURE__ */ React12.createContext(void 0);
if (process.env.NODE_ENV !== "production") FieldsetRootContext.displayName = "FieldsetRootContext";
function useFieldsetRootContext(optional = false) {
  const context = React12.useContext(FieldsetRootContext);
  if (!context && !optional) {
    throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: FieldsetRootContext is missing. Fieldset parts must be placed within <Fieldset.Root>." : formatErrorMessage_default(86));
  }
  return context;
}

// ../../node_modules/@base-ui/react/internals/form-context/FormContext.mjs
import * as React13 from "react";
var FormContext = /* @__PURE__ */ React13.createContext({
  elementRef: {
    current: null
  },
  formRef: {
    current: {
      fields: /* @__PURE__ */ new Map()
    }
  },
  errors: {},
  clearErrors: NOOP,
  validationMode: "onSubmit",
  submitCountRef: {
    current: 0
  }
});
if (process.env.NODE_ENV !== "production") FormContext.displayName = "FormContext";
function useFormContext() {
  return React13.useContext(FormContext);
}

// ../../node_modules/@base-ui/react/internals/labelable-provider/LabelableProvider.mjs
import * as React17 from "react";

// ../../node_modules/@base-ui/utils/useId.mjs
import * as React15 from "react";

// ../../node_modules/@base-ui/utils/useForcedRerendering.mjs
import * as React14 from "react";
function useForcedRerendering() {
  const [, setState] = React14.useState({});
  return React14.useCallback(() => {
    setState({});
  }, []);
}

// ../../node_modules/@base-ui/utils/useId.mjs
var globalId = 0;
function useGlobalId(idOverride, prefix = "mui") {
  const defaultId = React15.useRef(void 0);
  const forceRerender = useForcedRerendering();
  const id = idOverride ?? defaultId.current;
  React15.useEffect(() => {
    if (defaultId.current == null) {
      globalId += 1;
      defaultId.current = `${prefix}-${globalId}`;
      if (idOverride == null) {
        forceRerender();
      }
    }
  }, [idOverride, prefix, forceRerender]);
  return id;
}
var maybeReactUseId = SafeReact.useId;
function useId(idOverride, prefix) {
  if (maybeReactUseId !== void 0) {
    const reactId = maybeReactUseId();
    return idOverride ?? (prefix ? `${prefix}-${reactId}` : reactId);
  }
  return useGlobalId(idOverride, prefix);
}

// ../../node_modules/@base-ui/react/internals/useBaseUiId.mjs
function useBaseUiId(idOverride) {
  return useId(idOverride, "base-ui");
}

// ../../node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
import * as React16 from "react";
var LabelableContext = /* @__PURE__ */ React16.createContext({
  controlId: void 0,
  registerControlId: NOOP,
  resetControlId: NOOP,
  labelId: void 0,
  setLabelId: NOOP,
  messageIds: [],
  setMessageIds: NOOP,
  getDescriptionProps: (externalProps) => externalProps
});
if (process.env.NODE_ENV !== "production") LabelableContext.displayName = "LabelableContext";
function useLabelableContext() {
  return React16.useContext(LabelableContext);
}

// ../../node_modules/@base-ui/react/internals/labelable-provider/LabelableProvider.mjs
import { jsx as _jsx } from "react/jsx-runtime";
var LabelableProvider = function LabelableProvider2(props) {
  const defaultId = useBaseUiId();
  const [controlIdState, setControlIdState] = React17.useState(defaultId);
  const [labelId, setLabelId] = React17.useState();
  const [messageIds, setMessageIds] = React17.useState([]);
  const controlId = controlIdState === void 0 ? defaultId : controlIdState;
  const registrationsRef = useRefWithInit(() => /* @__PURE__ */ new Map());
  const {
    messageIds: parentMessageIds
  } = useLabelableContext();
  const registerControlId = useStableCallback((source2, nextId) => {
    const registrations = registrationsRef.current;
    if (nextId === void 0) {
      registrations.delete(source2);
    } else {
      registrations.set(source2, nextId);
    }
    setControlIdState((prev) => {
      if (registrations.size === 0) {
        return prev;
      }
      let nextControlId;
      for (const id of registrations.values()) {
        if (id === prev) {
          return prev;
        }
        if (nextControlId === void 0) {
          nextControlId = id;
        }
      }
      return nextControlId;
    });
  });
  const resetControlId = useStableCallback(() => {
    if (registrationsRef.current.size === 0) {
      setControlIdState(defaultId);
    }
  });
  const getDescriptionProps = React17.useCallback((externalProps) => {
    const ids = externalProps["aria-describedby"] ? externalProps["aria-describedby"].split(" ") : [];
    ids.push(...parentMessageIds, ...messageIds);
    return {
      ...externalProps,
      "aria-describedby": Array.from(new Set(ids)).join(" ") || void 0
    };
  }, [parentMessageIds, messageIds]);
  const contextValue = React17.useMemo(() => ({
    controlId,
    registerControlId,
    resetControlId,
    labelId,
    setLabelId,
    messageIds,
    setMessageIds,
    getDescriptionProps
  }), [controlId, registerControlId, resetControlId, labelId, setLabelId, messageIds, setMessageIds, getDescriptionProps]);
  return /* @__PURE__ */ _jsx(LabelableContext.Provider, {
    value: contextValue,
    children: props.children
  });
};
if (process.env.NODE_ENV !== "production") LabelableProvider.displayName = "LabelableProvider";

// ../../node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
import * as React18 from "react";
function useLabelableId(params = {}) {
  const {
    id,
    enabled = true
  } = params;
  const {
    controlId,
    registerControlId,
    resetControlId
  } = useLabelableContext();
  const defaultId = useBaseUiId();
  const controlSourceRef = useRefWithInit(() => Symbol());
  const hasRegisteredRef = React18.useRef(false);
  const hadExplicitIdRef = React18.useRef(false);
  const unregisterControlId = useStableCallback(() => {
    if (!hasRegisteredRef.current || registerControlId === NOOP) {
      return;
    }
    hasRegisteredRef.current = false;
    registerControlId(controlSourceRef.current, void 0);
  });
  useIsoLayoutEffect(() => {
    if (!enabled || registerControlId === NOOP) {
      unregisterControlId();
      return void 0;
    }
    let nextId;
    if (id !== void 0) {
      hadExplicitIdRef.current = true;
      nextId = id;
    } else if (hadExplicitIdRef.current) {
      nextId = defaultId;
    } else {
      resetControlId();
      return void 0;
    }
    if (nextId === void 0) {
      unregisterControlId();
      return void 0;
    }
    hasRegisteredRef.current = true;
    registerControlId(controlSourceRef.current, nextId);
    return void 0;
  }, [id, enabled, registerControlId, resetControlId, defaultId, controlSourceRef, unregisterControlId]);
  useIsoLayoutEffect(() => {
    return unregisterControlId;
  }, [unregisterControlId]);
  return (enabled ? controlId : void 0) ?? id ?? defaultId;
}

// ../../node_modules/@base-ui/utils/shadowDom.mjs
function closest(node, selector) {
  let current = node;
  while (current) {
    if (isElement(current) && current.matches(selector)) {
      return current;
    }
    current = current.assignedSlot ?? current.parentNode ?? (isShadowRoot(current) ? current.host : null);
  }
  return null;
}
function getTarget(event) {
  if ("composedPath" in event) {
    return event.composedPath()[0] ?? event.target;
  }
  return event.target;
}

// ../../node_modules/@base-ui/react/internals/TransitionStatusDataAttributes.mjs
var startingStyle = "data-starting-style";
var endingStyle = "data-ending-style";

// ../../node_modules/@base-ui/react/internals/stateAttributesMapping.mjs
var STARTING_HOOK = {
  [startingStyle]: ""
};
var ENDING_HOOK = {
  [endingStyle]: ""
};
var transitionStatusMapping = {
  transitionStatus(value) {
    if (value === "starting") {
      return STARTING_HOOK;
    }
    if (value === "ending") {
      return ENDING_HOOK;
    }
    return null;
  }
};

// ../../node_modules/@base-ui/react/utils/useRegisteredLabelId.mjs
function useRegisteredLabelId(idProp, setLabelId) {
  const id = useBaseUiId(idProp);
  useIsoLayoutEffect(() => {
    setLabelId(id);
    return () => {
      setLabelId((currentId) => currentId === id ? void 0 : currentId);
    };
  }, [id, setLabelId]);
  return id;
}

// ../../node_modules/@base-ui/react/internals/labelable-provider/useLabel.mjs
function useLabel(params = {}) {
  const {
    id: idProp,
    fallbackControlId,
    native = false,
    setLabelId: setLabelIdProp,
    focusControl: focusControlProp
  } = params;
  const {
    controlId: contextControlId,
    setLabelId: setContextLabelId
  } = useLabelableContext();
  const syncLabelId = useStableCallback((nextLabelId) => {
    setContextLabelId(nextLabelId);
    setLabelIdProp?.(nextLabelId);
  });
  const id = useRegisteredLabelId(idProp, syncLabelId);
  const resolvedControlId = contextControlId ?? fallbackControlId;
  function focusControl(event) {
    if (focusControlProp) {
      focusControlProp(event, resolvedControlId);
      return;
    }
    if (!resolvedControlId) {
      return;
    }
    const controlElement = getControlById(event.currentTarget, resolvedControlId);
    if (isHTMLElement(controlElement)) {
      focusElementWithVisible(controlElement);
    }
  }
  function handleInteraction(event) {
    const target = getTarget(event.nativeEvent);
    if (closest(target, "button,input,select,textarea")) {
      return;
    }
    if (!event.defaultPrevented && event.detail > 1) {
      event.preventDefault();
    }
    if (native) {
      return;
    }
    focusControl(event);
  }
  return native ? {
    id,
    htmlFor: resolvedControlId,
    onMouseDown: handleInteraction
  } : {
    id,
    onClick: handleInteraction,
    onPointerDown(event) {
      event.preventDefault();
    }
  };
}
function getControlById(label, id) {
  let root = label.getRootNode();
  while (isShadowRoot(root)) {
    const element = root.getElementById(id);
    if (element) {
      return element;
    }
    root = root.host.getRootNode();
  }
  return ownerDocument(label).getElementById(id);
}
function focusElementWithVisible(element) {
  element.focus({
    // Available from Chrome 144+ (January 2026).
    // Safari and Firefox already support it.
    focusVisible: true
  });
}

// ../../node_modules/@base-ui/react/field/root/useFieldValidation.mjs
import * as React20 from "react";

// ../../node_modules/@base-ui/utils/useOnMount.mjs
import * as React19 from "react";
function useOnMount(fn) {
  React19.useEffect(fn, EMPTY_ARRAY);
}

// ../../node_modules/@base-ui/utils/useTimeout.mjs
var EMPTY = 0;
var Timeout = class _Timeout {
  static create() {
    return new _Timeout();
  }
  currentId = EMPTY;
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  start(delay, fn) {
    this.clear();
    this.currentId = setTimeout(() => {
      this.currentId = EMPTY;
      fn();
    }, delay);
  }
  isStarted() {
    return this.currentId !== EMPTY;
  }
  clear = () => {
    if (this.currentId !== EMPTY) {
      clearTimeout(this.currentId);
      this.currentId = EMPTY;
    }
  };
  disposeEffect = () => {
    return this.clear;
  };
};
function useTimeout() {
  const timeout = useRefWithInit(Timeout.create).current;
  useOnMount(timeout.disposeEffect);
  return timeout;
}

// ../../node_modules/@base-ui/react/field/utils/getCombinedFieldValidityData.mjs
function getCombinedFieldValidityData(validityData, invalid2) {
  return {
    ...validityData,
    state: {
      ...validityData.state,
      valid: !invalid2 && validityData.state.valid
    }
  };
}

// ../../node_modules/@base-ui/react/field/root/useFieldValidation.mjs
var validityKeys = Object.keys(DEFAULT_VALIDITY_STATE);
function isEligibleInput(input, formElement) {
  if (input.matches(":disabled")) {
    return false;
  }
  if (!formElement || input.form === formElement) {
    return true;
  }
  return input.form === null && !input.hasAttribute("form");
}
function findRepresentativeInput(inputs, formElement) {
  let fallback = null;
  for (const input of inputs.keys()) {
    if (!isEligibleInput(input, formElement)) {
      continue;
    }
    if (!input.validity.valid) {
      return input;
    }
    fallback ??= input;
  }
  return fallback;
}
function makeState(customError) {
  return {
    ...DEFAULT_VALIDITY_STATE,
    valid: !customError,
    customError
  };
}
function getNativeErrors(element) {
  return element && element.validationMessage ? [element.validationMessage] : [];
}
function useFieldValidation(params) {
  const {
    elementRef,
    formRef
  } = useFormContext();
  const {
    setValidityData,
    validate,
    validityData,
    validationDebounceTime,
    invalid: invalid2,
    markedDirtyRef,
    state,
    shouldValidateOnChange,
    validationMode,
    registeredFieldIdRef
  } = params;
  const {
    controlId,
    getDescriptionProps
  } = useLabelableContext();
  const timeout = useTimeout();
  const inputRef = React20.useRef(null);
  const registeredInputs = useRefWithInit(() => /* @__PURE__ */ new Map()).current;
  const validationCommitIdRef = React20.useRef(0);
  const customValidityRef = React20.useRef(null);
  const registerInput = React20.useCallback((element, registration) => {
    registeredInputs.set(element, registration);
    return () => {
      registeredInputs.delete(element);
    };
  }, [registeredInputs]);
  const getInputControl = useStableCallback(() => {
    const element = findRepresentativeInput(registeredInputs, elementRef.current);
    return element && registeredInputs.get(element)?.controlRef.current || null;
  });
  const commit = useStableCallback(async (value, revalidate = false) => {
    validationCommitIdRef.current += 1;
    const validationCommitId = validationCommitIdRef.current;
    function updateRegisteredFieldValidity(nextValidityData, externalInvalid = invalid2) {
      const fieldId = registeredFieldIdRef.current ?? controlId;
      if (fieldId == null) {
        return;
      }
      const currentFieldData = formRef.current.fields.get(fieldId);
      if (!currentFieldData) {
        return;
      }
      const validityDataWithFormErrors = getCombinedFieldValidityData(nextValidityData, externalInvalid);
      formRef.current.fields.set(fieldId, {
        ...currentFieldData,
        validityData: validityDataWithFormErrors
      });
    }
    function makeValidityData(validityState, errorMessages) {
      const errors = validityState.valid === false ? errorMessages : [];
      return {
        value,
        state: validityState,
        error: errors[0] ?? "",
        errors,
        initialValue: validityData.initialValue
      };
    }
    function setCustomValidity(element2, message2) {
      const displaced = element2.validity.customError ? element2.validationMessage : "";
      const ownedMessage = message2.replace(/\r\n?/g, "\n");
      element2.setCustomValidity(ownedMessage);
      customValidityRef.current = [element2, ownedMessage, displaced];
    }
    function clearCustomValidity() {
      const record = customValidityRef.current;
      customValidityRef.current = null;
      if (record && (!record[0].willValidate || record[0].validationMessage === record[1])) {
        record[0].setCustomValidity(record[2]);
      }
    }
    function publish(validityState, errorMessages, externalInvalid) {
      const nextValidityData = makeValidityData(validityState, errorMessages);
      updateRegisteredFieldValidity(nextValidityData, externalInvalid);
      setValidityData(nextValidityData);
    }
    function getState(el) {
      const computedState = validityKeys.reduce((acc, key) => {
        acc[key] = el.validity[key];
        return acc;
      }, {});
      let hasOnlyValueMissingError = false;
      for (const key of validityKeys) {
        if (key === "valid") {
          continue;
        }
        if (key === "valueMissing" && computedState[key]) {
          hasOnlyValueMissingError = true;
        } else if (computedState[key]) {
          return computedState;
        }
      }
      if (hasOnlyValueMissingError && !markedDirtyRef.current) {
        computedState.valid = true;
        computedState.valueMissing = false;
      }
      return computedState;
    }
    function resolveRepresentativeInput() {
      return registeredInputs.size > 0 ? findRepresentativeInput(registeredInputs, elementRef.current) : inputRef.current;
    }
    let element = resolveRepresentativeInput();
    function refreshState() {
      element = resolveRepresentativeInput();
      return element?.willValidate ? getState(element) : makeState(false);
    }
    if (revalidate) {
      if (state.valid !== false || !element) {
        return;
      }
      if (!element.validity.valueMissing) {
        clearCustomValidity();
        const currentElement = resolveRepresentativeInput();
        const foreign = currentElement?.validity.customError ? getNativeErrors(currentElement) : [];
        publish(makeState(foreign.length > 0), foreign, false);
        return;
      }
      for (const key of validityKeys) {
        if (key !== "valid" && key !== "valueMissing" && key !== "customError" && element.validity[key]) {
          return;
        }
      }
    }
    timeout.clear();
    clearCustomValidity();
    let nextState = refreshState();
    let validationErrors = getNativeErrors(element);
    const isValidatingOnChange = shouldValidateOnChange();
    if (validationErrors.length === 0 || isValidatingOnChange) {
      const formValues = Array.from(formRef.current.fields.values()).reduce((acc, field) => {
        if (field.name) {
          acc[field.name] = field.getValue();
        }
        return acc;
      }, {});
      const resultOrPromise = validate(value, formValues);
      let result;
      if (typeof resultOrPromise === "object" && resultOrPromise !== null && "then" in resultOrPromise) {
        if (nextState.valid === false) {
          publish(nextState, validationErrors);
        } else if (validationMode === "onSubmit" || !validityData.state.customError) {
          nextState.valid = null;
          publish(nextState, validationErrors);
        }
        result = await resultOrPromise;
        if (validationCommitId !== validationCommitIdRef.current) {
          return;
        }
        nextState = refreshState();
      } else {
        result = resultOrPromise;
      }
      validationErrors = result ? [].concat(result).filter(Boolean) : [];
      if (validationErrors.length > 0) {
        nextState.valid = false;
        nextState.customError = true;
        if (element?.willValidate) {
          setCustomValidity(element, validationErrors.join("\n"));
        }
      } else {
        validationErrors = getNativeErrors(element);
      }
    }
    publish(nextState, validationErrors);
  });
  const change = useStableCallback((value, cancelPending = false) => {
    timeout.clear();
    validationCommitIdRef.current += 1;
    if (cancelPending) {
      return;
    }
    const validateOnChange = shouldValidateOnChange();
    if (validateOnChange && value !== "" && validationDebounceTime) {
      timeout.start(validationDebounceTime, () => {
        commit(value);
      });
    } else {
      commit(value, !validateOnChange);
    }
  });
  const getValidationProps = React20.useCallback((disabled2, externalProps = {}) => mergeProps(getDescriptionProps(externalProps), state.valid === false && !state.disabled && !disabled2 ? {
    "aria-invalid": true
  } : EMPTY_OBJECT), [getDescriptionProps, state.disabled, state.valid]);
  return React20.useMemo(() => ({
    getValidationProps,
    inputRef,
    registeredInputs,
    registerInput,
    getInputControl,
    commit,
    change
  }), [getValidationProps, registeredInputs, registerInput, getInputControl, commit, change]);
}

// ../../node_modules/@base-ui/react/internals/field-register-control/useFieldControlRegistration.mjs
import * as React21 from "react";
function useFieldControlRegistration(params) {
  const {
    change,
    commit,
    invalid: invalid2,
    markedDirtyRef,
    name,
    setRegisteredFieldName,
    registeredFieldIdRef,
    setValidityData,
    validityData
  } = params;
  const {
    formRef
  } = useFormContext();
  const activeFieldControlSourceRef = React21.useRef(null);
  const registrationRef = React21.useRef(null);
  const initialValueCapturedRef = React21.useRef(false);
  const getValueForForm = useStableCallback(() => {
    const registration = registrationRef.current;
    if (!registration) {
      return void 0;
    }
    if (registration.getValue) {
      return registration.getValue();
    }
    return registration.value;
  });
  function getRegistrationValue(registration) {
    return registration.value === void 0 ? getValueForForm() : registration.value;
  }
  const validate = useStableCallback(() => {
    const registration = registrationRef.current;
    markedDirtyRef.current = true;
    if (!registration) {
      commit(validityData.value);
      return;
    }
    commit(getRegistrationValue(registration));
  });
  function refreshRegistration() {
    const registration = registrationRef.current;
    if (!registration || !registration.id) {
      return;
    }
    formRef.current.fields.set(registration.id, {
      getValue: getValueForForm,
      name: name ?? registration.name,
      controlRef: registration.controlRef,
      validityData: getCombinedFieldValidityData(validityData, invalid2),
      validate
    });
  }
  function deleteRegistration(id = registrationRef.current?.id) {
    if (id) {
      formRef.current.fields.delete(id);
    }
  }
  function captureInitialValue(registration) {
    if (initialValueCapturedRef.current) {
      return;
    }
    initialValueCapturedRef.current = true;
    const initialValue = getRegistrationValue(registration);
    setValidityData((prev) => prev.initialValue === initialValue ? prev : {
      ...prev,
      initialValue
    });
  }
  useIsoLayoutEffect(() => {
    const registration = registrationRef.current;
    if (!registration || !registration.id) {
      return;
    }
    setRegisteredFieldName(name ? void 0 : registration.name);
    formRef.current.fields.set(registration.id, {
      getValue: getValueForForm,
      name: name ?? registration.name,
      controlRef: registration.controlRef,
      validityData: getCombinedFieldValidityData(validityData, invalid2),
      validate
    });
  }, [formRef, getValueForForm, invalid2, name, setRegisteredFieldName, validate, validityData]);
  useIsoLayoutEffect(() => {
    const fields = formRef.current.fields;
    return () => {
      const id = registrationRef.current?.id;
      if (id) {
        fields.delete(id);
      }
    };
  }, [formRef]);
  const register = useStableCallback((source2, registration) => {
    if (!registration) {
      if (activeFieldControlSourceRef.current === source2) {
        activeFieldControlSourceRef.current = null;
        change(void 0, true);
        deleteRegistration();
        registrationRef.current = null;
        setRegisteredFieldName(void 0);
        registeredFieldIdRef.current = void 0;
      }
      return;
    }
    const previousId = registrationRef.current?.id;
    const previousSource = activeFieldControlSourceRef.current;
    if (previousSource && previousSource !== source2) {
      change(void 0, true);
    }
    activeFieldControlSourceRef.current = source2;
    registrationRef.current = registration;
    if (!name) {
      setRegisteredFieldName(registration.name);
    }
    registeredFieldIdRef.current = registration.id;
    if (previousId && previousId !== registration.id) {
      deleteRegistration(previousId);
    }
    captureInitialValue(registration);
    refreshRegistration();
  });
  return [validate, register];
}

// ../../node_modules/@base-ui/react/field/root/FieldRoot.mjs
import { jsx as _jsx2 } from "react/jsx-runtime";
var FieldRootInner = /* @__PURE__ */ React22.forwardRef(function FieldRootInner2(componentProps, forwardedRef) {
  const {
    errors,
    validationMode: formValidationMode,
    submitCountRef
  } = useFormContext();
  const {
    render,
    className,
    validate: validateProp,
    validationDebounceTime = 0,
    validationMode = formValidationMode,
    name,
    disabled: disabledProp = false,
    invalid: invalidProp,
    dirty: dirtyProp,
    touched: touchedProp,
    actionsRef,
    style,
    ...elementProps
  } = componentProps;
  const disabledFieldset = useFieldsetRootContext(true)?.disabled;
  const validate = useStableCallback(validateProp || (() => null));
  const disabled2 = disabledFieldset || disabledProp;
  const [touchedState, setTouchedUnwrapped] = React22.useState(false);
  const [dirtyState, setDirtyUnwrapped] = React22.useState(false);
  const [filled, setFilled] = React22.useState(false);
  const [focused, setFocused] = React22.useState(false);
  const focusOwnerRef = React22.useRef(void 0);
  const dirty = dirtyProp ?? dirtyState;
  const touched = touchedProp ?? touchedState;
  const markedDirtyRef = React22.useRef(dirty);
  const registeredFieldIdRef = React22.useRef(void 0);
  const [registeredFieldName, setRegisteredFieldName] = React22.useState();
  const effectiveName = name ?? registeredFieldName;
  useIsoLayoutEffect(() => {
    if (dirtyProp !== void 0) {
      markedDirtyRef.current = dirtyProp;
    }
  }, [dirtyProp]);
  const setDirty = useStableCallback((value) => {
    if (dirtyProp !== void 0) {
      return;
    }
    if (value) {
      markedDirtyRef.current = true;
    }
    setDirtyUnwrapped(value);
  });
  const setTouched = useStableCallback((value) => {
    if (touchedProp !== void 0) {
      return;
    }
    setTouchedUnwrapped(value);
  });
  const shouldValidateOnChange = useStableCallback(() => validationMode === "onChange" || validationMode === "onSubmit" && submitCountRef.current > 0);
  const formError = effectiveName && Object.hasOwn(errors, effectiveName) ? errors[effectiveName] : null;
  const hasFormError = !!(Array.isArray(formError) ? formError.length : formError);
  const invalid2 = invalidProp === true || hasFormError;
  const [validityData, setValidityData] = React22.useState({
    state: DEFAULT_VALIDITY_STATE,
    error: "",
    errors: [],
    value: null,
    initialValue: null
  });
  const valid2 = !invalid2 && (disabled2 ? null : validityData.state.valid);
  const state = React22.useMemo(() => ({
    disabled: disabled2,
    touched,
    dirty,
    valid: valid2,
    filled,
    focused
  }), [disabled2, touched, dirty, valid2, filled, focused]);
  const validation = useFieldValidation({
    setValidityData,
    validate,
    validityData,
    validationDebounceTime,
    invalid: invalid2,
    markedDirtyRef,
    state,
    shouldValidateOnChange,
    validationMode,
    registeredFieldIdRef
  });
  const [validateFieldControl, registerFieldControl] = useFieldControlRegistration({
    change: validation.change,
    commit: validation.commit,
    invalid: invalid2,
    markedDirtyRef,
    name,
    setRegisteredFieldName,
    registeredFieldIdRef,
    setValidityData,
    validityData
  });
  React22.useImperativeHandle(actionsRef, () => ({
    validate: validateFieldControl
  }), [validateFieldControl]);
  const contextValue = React22.useMemo(() => ({
    invalid: invalid2,
    name: effectiveName,
    validityData,
    setValidityData,
    disabled: disabled2,
    setTouched,
    setDirty,
    setFilled,
    setFocused,
    focusOwnerRef,
    validationMode,
    shouldValidateOnChange,
    state,
    registerFieldControl,
    validation
  }), [invalid2, effectiveName, validityData, disabled2, setTouched, setDirty, setFilled, setFocused, validationMode, shouldValidateOnChange, state, registerFieldControl, validation]);
  const element = useRenderElement("div", componentProps, {
    ref: forwardedRef,
    state,
    props: elementProps,
    stateAttributesMapping: fieldValidityMapping
  });
  return /* @__PURE__ */ _jsx2(FieldRootContext.Provider, {
    value: contextValue,
    children: element
  });
});
if (process.env.NODE_ENV !== "production") FieldRootInner.displayName = "FieldRootInner";
var FieldRoot = /* @__PURE__ */ React22.forwardRef(function FieldRoot2(componentProps, forwardedRef) {
  return /* @__PURE__ */ _jsx2(LabelableProvider, {
    children: /* @__PURE__ */ _jsx2(FieldRootInner, {
      ...componentProps,
      ref: forwardedRef
    })
  });
});
if (process.env.NODE_ENV !== "production") FieldRoot.displayName = "FieldRoot";

// ../../node_modules/@base-ui/react/field/label/FieldLabel.mjs
import * as React24 from "react";

// ../../node_modules/@base-ui/react/field/item/FieldItemContext.mjs
import * as React23 from "react";
var FieldItemContext = /* @__PURE__ */ React23.createContext({
  disabled: false
});
if (process.env.NODE_ENV !== "production") FieldItemContext.displayName = "FieldItemContext";
function useFieldItemContext() {
  const context = React23.useContext(FieldItemContext);
  return context;
}

// ../../node_modules/@base-ui/react/field/label/FieldLabel.mjs
var FieldLabel = /* @__PURE__ */ React24.forwardRef(function FieldLabel2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    id: idProp,
    nativeLabel = true,
    ...elementProps
  } = componentProps;
  const fieldRootContext = useFieldRootContext(false);
  const fieldItemContext = useFieldItemContext();
  const {
    labelId
  } = useLabelableContext();
  const state = {
    ...fieldRootContext.state,
    disabled: fieldRootContext.disabled || fieldItemContext.disabled
  };
  const labelRef = React24.useRef(null);
  const labelProps = useLabel({
    id: labelId ?? idProp,
    native: nativeLabel
  });
  if (process.env.NODE_ENV !== "production") {
    React24.useEffect(() => {
      if (!labelRef.current) {
        return;
      }
      const isLabelTag = labelRef.current.tagName === "LABEL";
      if (nativeLabel) {
        if (!isLabelTag) {
          const ownerStackMessage = SafeReact.captureOwnerStack?.() || "";
          const message2 = "<Field.Label> expected a <label> element because the `nativeLabel` prop is true. Rendering a non-<label> disables native label association, so `htmlFor` will not work. Use a real <label> in the `render` prop, or set `nativeLabel` to `false`.";
          error(`${message2}${ownerStackMessage}`);
        }
      } else if (isLabelTag) {
        const ownerStackMessage = SafeReact.captureOwnerStack?.() || "";
        const message2 = "<Field.Label> expected a non-<label> element because the `nativeLabel` prop is false. Rendering a <label> assumes native label behavior while Base UI treats it as non-native, which can cause unexpected pointer behavior. Use a non-<label> in the `render` prop, or set `nativeLabel` to `true`.";
        error(`${message2}${ownerStackMessage}`);
      }
    }, [nativeLabel]);
  }
  const element = useRenderElement("label", componentProps, {
    ref: [forwardedRef, labelRef],
    state,
    props: [labelProps, elementProps],
    stateAttributesMapping: fieldValidityMapping
  });
  return element;
});
if (process.env.NODE_ENV !== "production") FieldLabel.displayName = "FieldLabel";

// ../../node_modules/@base-ui/react/field/error/FieldError.mjs
import * as React27 from "react";

// ../../node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
import * as React25 from "react";

// ../../node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
import * as ReactDOM from "react-dom";

// ../../node_modules/@base-ui/utils/useAnimationFrame.mjs
var EMPTY2 = null;
var LAST_RAF = globalThis.requestAnimationFrame;
var Scheduler = class {
  /* This implementation uses an array as a backing data-structure for frame callbacks.
   * It allows `O(1)` callback cancelling by inserting a `null` in the array, though it
   * never calls the native `cancelAnimationFrame` if there are no frames left. This can
   * be much more efficient if there is a call pattern that alterns as
   * "request-cancel-request-cancel-…".
   * But in the case of "request-request-…-cancel-cancel-…", it leaves the final animation
   * frame to run anyway. We turn that frame into a `O(1)` no-op via `callbacksCount`. */
  callbacks = [];
  callbacksCount = 0;
  nextId = 1;
  startId = 1;
  isScheduled = false;
  tick = (timestamp2) => {
    this.isScheduled = false;
    const currentCallbacks = this.callbacks;
    const currentCallbacksCount = this.callbacksCount;
    this.callbacks = [];
    this.callbacksCount = 0;
    this.startId = this.nextId;
    if (currentCallbacksCount > 0) {
      for (let i = 0; i < currentCallbacks.length; i += 1) {
        currentCallbacks[i]?.(timestamp2);
      }
    }
  };
  request(fn) {
    const id = this.nextId;
    this.nextId += 1;
    this.callbacks.push(fn);
    this.callbacksCount += 1;
    const didRAFChange = process.env.NODE_ENV !== "production" && LAST_RAF !== requestAnimationFrame && (LAST_RAF = requestAnimationFrame, true);
    if (!this.isScheduled || didRAFChange) {
      requestAnimationFrame(this.tick);
      this.isScheduled = true;
    }
    return id;
  }
  cancel(id) {
    const index = id - this.startId;
    if (index < 0 || index >= this.callbacks.length) {
      return;
    }
    if (this.callbacks[index] === null) {
      return;
    }
    this.callbacks[index] = null;
    this.callbacksCount -= 1;
  }
};
var scheduler = new Scheduler();
var AnimationFrame = class _AnimationFrame {
  static create() {
    return new _AnimationFrame();
  }
  static request(fn) {
    return scheduler.request(fn);
  }
  static cancel(id) {
    return scheduler.cancel(id);
  }
  currentId = EMPTY2;
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  request(fn) {
    this.cancel();
    this.currentId = scheduler.request(() => {
      this.currentId = EMPTY2;
      fn();
    });
  }
  cancel = () => {
    if (this.currentId !== EMPTY2) {
      scheduler.cancel(this.currentId);
      this.currentId = EMPTY2;
    }
  };
  disposeEffect = () => {
    return this.cancel;
  };
};
function useAnimationFrame() {
  const timeout = useRefWithInit(AnimationFrame.create).current;
  useOnMount(timeout.disposeEffect);
  return timeout;
}

// ../../node_modules/@base-ui/react/utils/resolveRef.mjs
function resolveRef(maybeRef) {
  if (maybeRef == null) {
    return maybeRef;
  }
  return "current" in maybeRef ? maybeRef.current : maybeRef;
}

// ../../node_modules/@base-ui/react/utils/getFiniteAnimations.mjs
function getFiniteAnimations(element, options) {
  return element.getAnimations(options).filter((animation) => {
    const timing = animation.effect?.getTiming();
    return timing?.duration !== Infinity && timing?.iterations !== Infinity;
  });
}

// ../../node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
var pendingCallbacks = null;
function flushBeforePaint(fn) {
  if (!pendingCallbacks) {
    const callbacks = [];
    pendingCallbacks = callbacks;
    queueMicrotask(() => {
      pendingCallbacks = null;
      ReactDOM.flushSync(() => {
        for (const callback of callbacks) {
          callback();
        }
      });
    });
  }
  pendingCallbacks.push(fn);
}
function useAnimationsFinished(elementOrRef, waitForStartingStyleRemoved = false, batch = false) {
  const frame = useAnimationFrame();
  return useStableCallback((fnToExecute, signal = null) => {
    frame.cancel();
    const element = resolveRef(elementOrRef);
    if (element == null) {
      return;
    }
    const resolvedElement = element;
    const done = () => {
      if (!batch) {
        ReactDOM.flushSync(fnToExecute);
        return;
      }
      flushBeforePaint(() => {
        if (!signal?.aborted) {
          fnToExecute();
        }
      });
    };
    if (typeof resolvedElement.getAnimations !== "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
      fnToExecute();
      return;
    }
    function exec() {
      Promise.all(getFiniteAnimations(resolvedElement).map((animation) => animation.finished.then(NOOP))).then(() => {
        if (!signal?.aborted) {
          done();
        }
      }, () => {
        if (signal?.aborted) {
          return;
        }
        const currentAnimations = getFiniteAnimations(resolvedElement);
        if (currentAnimations.some((animation) => animation.pending || animation.playState !== "finished")) {
          exec();
          return;
        }
        done();
      });
    }
    if (waitForStartingStyleRemoved) {
      const startingStyleAttribute = startingStyle;
      if (!resolvedElement.hasAttribute(startingStyleAttribute)) {
        frame.request(exec);
        return;
      }
      const attributeObserver = new MutationObserver(() => {
        if (!resolvedElement.hasAttribute(startingStyleAttribute)) {
          attributeObserver.disconnect();
          exec();
        }
      });
      attributeObserver.observe(resolvedElement, {
        attributes: true,
        attributeFilter: [startingStyleAttribute]
      });
      signal?.addEventListener("abort", () => attributeObserver.disconnect(), {
        once: true
      });
      return;
    }
    frame.request(exec);
  });
}

// ../../node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
function useOpenChangeComplete(parameters) {
  const {
    enabled = true,
    open,
    ref,
    batch = false,
    onComplete: onCompleteParam
  } = parameters;
  const onComplete = useStableCallback(onCompleteParam);
  const runOnceAnimationsFinish = useAnimationsFinished(ref, open, batch);
  React25.useEffect(() => {
    if (!enabled) {
      return void 0;
    }
    const abortController = new AbortController();
    runOnceAnimationsFinish(onComplete, abortController.signal);
    return () => {
      abortController.abort();
    };
  }, [enabled, open, onComplete, runOnceAnimationsFinish]);
}

// ../../node_modules/@base-ui/react/internals/useTransitionStatus.mjs
import * as React26 from "react";
function useTransitionStatus(open, enableIdleState = false, deferEndingState = false, animateInitialOpen = false) {
  const [transitionStatus, setTransitionStatus] = React26.useState(open && enableIdleState ? "idle" : void 0);
  const [mounted, setMounted] = React26.useState(open && !animateInitialOpen);
  if (open && !mounted) {
    setMounted(true);
    setTransitionStatus("starting");
  }
  if (!open && mounted && transitionStatus !== "ending" && !deferEndingState) {
    setTransitionStatus("ending");
  }
  if (!open && !mounted && transitionStatus === "ending") {
    setTransitionStatus(void 0);
  }
  useIsoLayoutEffect(() => {
    if (!open && mounted && transitionStatus !== "ending" && deferEndingState) {
      const frame = AnimationFrame.request(() => {
        setTransitionStatus("ending");
      });
      return () => {
        AnimationFrame.cancel(frame);
      };
    }
    return void 0;
  }, [open, mounted, transitionStatus, deferEndingState]);
  useIsoLayoutEffect(() => {
    if (!open || enableIdleState || transitionStatus === void 0) {
      return void 0;
    }
    const frame = AnimationFrame.request(() => {
      setTransitionStatus(void 0);
    });
    return () => {
      AnimationFrame.cancel(frame);
    };
  }, [enableIdleState, open, transitionStatus]);
  useIsoLayoutEffect(() => {
    if (!open || !enableIdleState) {
      return void 0;
    }
    if (open && mounted && transitionStatus !== "idle") {
      setTransitionStatus("starting");
    }
    const frame = AnimationFrame.request(() => {
      setTransitionStatus("idle");
    });
    return () => {
      AnimationFrame.cancel(frame);
    };
  }, [enableIdleState, open, mounted, transitionStatus]);
  return {
    mounted,
    setMounted,
    transitionStatus
  };
}

// ../../node_modules/@base-ui/react/field/error/FieldError.mjs
import { jsx as _jsx3 } from "react/jsx-runtime";
var stateAttributesMapping = {
  ...fieldValidityMapping,
  ...transitionStatusMapping
};
var FieldError = /* @__PURE__ */ React27.forwardRef(function FieldError2(componentProps, forwardedRef) {
  const {
    render,
    id: idProp,
    className,
    match,
    style,
    ...elementProps
  } = componentProps;
  const id = useBaseUiId(idProp);
  const {
    validityData,
    state: fieldState,
    name
  } = useFieldRootContext(false);
  const {
    setMessageIds
  } = useLabelableContext();
  const {
    errors
  } = useFormContext();
  const formError = name && Object.hasOwn(errors, name) ? errors[name] : null;
  const hasFormError = !!(Array.isArray(formError) ? formError.length : formError);
  const hasSpecificMatch = typeof match === "string";
  let rendered = false;
  if (match === true) {
    rendered = true;
  } else if (fieldState.disabled) {
    rendered = false;
  } else if (hasSpecificMatch) {
    rendered = Boolean(validityData.state[match]);
  } else {
    rendered = hasFormError || validityData.state.valid === false;
  }
  const {
    mounted,
    transitionStatus,
    setMounted
  } = useTransitionStatus(rendered);
  useIsoLayoutEffect(() => {
    if (!rendered || !id) {
      return void 0;
    }
    setMessageIds((v) => v.concat(id));
    return () => {
      setMessageIds((v) => v.filter((item) => item !== id));
    };
  }, [rendered, id, setMessageIds]);
  const errorRef = React27.useRef(null);
  const [lastRenderedMessage, setLastRenderedMessage] = React27.useState(null);
  const [lastRenderedMessageKey, setLastRenderedMessageKey] = React27.useState(null);
  let error2 = validityData.error;
  if (!hasSpecificMatch && hasFormError) {
    error2 = formError;
  } else if (validityData.errors.length > 1) {
    error2 = validityData.errors;
  }
  let errorMessage = error2;
  if (Array.isArray(error2)) {
    errorMessage = error2.length > 1 ? /* @__PURE__ */ _jsx3("ul", {
      children: error2.map((message2) => /* @__PURE__ */ _jsx3("li", {
        children: message2
      }, message2))
    }) : error2[0];
  }
  const errorKey = Array.isArray(error2) ? JSON.stringify(error2) : error2;
  if (rendered && errorKey !== lastRenderedMessageKey) {
    setLastRenderedMessageKey(errorKey);
    setLastRenderedMessage(errorMessage);
  }
  useOpenChangeComplete({
    open: rendered,
    ref: errorRef,
    onComplete() {
      if (!rendered) {
        setMounted(false);
      }
    }
  });
  const state = {
    ...fieldState,
    transitionStatus
  };
  const element = useRenderElement("div", componentProps, {
    ref: [forwardedRef, errorRef],
    state,
    props: [{
      id,
      children: rendered ? errorMessage : lastRenderedMessage
    }, elementProps],
    stateAttributesMapping,
    enabled: mounted
  });
  if (!mounted) {
    return null;
  }
  return element;
});
if (process.env.NODE_ENV !== "production") FieldError.displayName = "FieldError";

// ../../node_modules/@base-ui/react/field/description/FieldDescription.mjs
import * as React28 from "react";
var FieldDescription = /* @__PURE__ */ React28.forwardRef(function FieldDescription2(componentProps, forwardedRef) {
  const {
    render,
    id: idProp,
    className,
    style,
    ...elementProps
  } = componentProps;
  const id = useBaseUiId(idProp);
  const fieldRootContext = useFieldRootContext(false);
  const fieldItemContext = useFieldItemContext();
  const {
    setMessageIds
  } = useLabelableContext();
  const state = {
    ...fieldRootContext.state,
    disabled: fieldRootContext.disabled || fieldItemContext.disabled
  };
  useIsoLayoutEffect(() => {
    if (!id) {
      return void 0;
    }
    setMessageIds((v) => v.concat(id));
    return () => {
      setMessageIds((v) => v.filter((item) => item !== id));
    };
  }, [id, setMessageIds]);
  const element = useRenderElement("p", componentProps, {
    ref: forwardedRef,
    state,
    props: [{
      id
    }, elementProps],
    stateAttributesMapping: fieldValidityMapping
  });
  return element;
});
if (process.env.NODE_ENV !== "production") FieldDescription.displayName = "FieldDescription";

// ../../node_modules/@base-ui/react/field/control/FieldControl.mjs
import * as React30 from "react";

// ../../node_modules/@base-ui/react/internals/field-root-context/useSetFieldFocused.mjs
function useSetFieldFocused(disabled2, focusTargetRef, onFocusedChange) {
  const {
    setFocused,
    focusOwnerRef
  } = useFieldRootContext();
  const setFieldFocused = useStableCallback((focused) => {
    if (focused ? !disabled2 : focusOwnerRef.current === setFieldFocused) {
      focusOwnerRef.current = focused && setFieldFocused;
      onFocusedChange?.(focused);
      setFocused(focused);
    }
  });
  useIsoLayoutEffect(() => {
    const el = focusTargetRef.current;
    const root = el?.getRootNode();
    if (root?.activeElement === el) {
      setFieldFocused(true);
    }
    return () => setFieldFocused(false);
  }, [disabled2, focusTargetRef, setFieldFocused]);
  return setFieldFocused;
}

// ../../node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function useRegisterFieldControl(controlRef, id, value, getFormValueOverride, enabled = true, name) {
  const {
    registerFieldControl
  } = useFieldRootContext();
  const sourceRef = useRefWithInit(() => Symbol());
  useIsoLayoutEffect(() => {
    const source2 = sourceRef.current;
    if (!enabled) {
      registerFieldControl(source2, void 0);
      return;
    }
    const registration = {
      controlRef,
      getValue: getFormValueOverride,
      id,
      name,
      value
    };
    registerFieldControl(source2, registration);
  }, [controlRef, enabled, getFormValueOverride, id, name, registerFieldControl, sourceRef, value]);
  useIsoLayoutEffect(() => {
    const source2 = sourceRef.current;
    return () => {
      registerFieldControl(source2, void 0);
    };
  }, [registerFieldControl, sourceRef]);
}

// ../../node_modules/@base-ui/react/internals/useValueChanged.mjs
import * as React29 from "react";
function useValueChanged(value, onChange) {
  const valueRef = React29.useRef(value);
  const onChangeCallback = useStableCallback(onChange);
  useIsoLayoutEffect(() => {
    if (valueRef.current !== value) {
      onChangeCallback(valueRef.current);
    }
    valueRef.current = value;
  }, [value, onChangeCallback]);
}

// ../../node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function createChangeEventDetails(reason, event, trigger, customProperties) {
  let canceled = false;
  let allowPropagation = false;
  const custom = customProperties ?? EMPTY_OBJECT;
  const details = {
    reason,
    event: event ?? new Event("base-ui"),
    cancel() {
      canceled = true;
    },
    allowPropagation() {
      allowPropagation = true;
    },
    get isCanceled() {
      return canceled;
    },
    get isPropagationAllowed() {
      return allowPropagation;
    },
    trigger,
    ...custom
  };
  return details;
}

// ../../node_modules/@base-ui/react/internals/reason-parts.mjs
var reason_parts_exports = {};
__export(reason_parts_exports, {
  cancelOpen: () => cancelOpen,
  chipRemovePress: () => chipRemovePress,
  clearPress: () => clearPress,
  closePress: () => closePress,
  closeWatcher: () => closeWatcher,
  decrementPress: () => decrementPress,
  disabled: () => disabled,
  drag: () => drag,
  escapeKey: () => escapeKey,
  focusOut: () => focusOut,
  imperativeAction: () => imperativeAction,
  incrementPress: () => incrementPress,
  initial: () => initial,
  inputBlur: () => inputBlur,
  inputChange: () => inputChange,
  inputClear: () => inputClear,
  inputPaste: () => inputPaste,
  inputPress: () => inputPress,
  itemPress: () => itemPress,
  keyboard: () => keyboard,
  linkPress: () => linkPress,
  listNavigation: () => listNavigation,
  missing: () => missing,
  none: () => none,
  outsidePress: () => outsidePress,
  pointer: () => pointer,
  popupClose: () => popupClose,
  scrub: () => scrub,
  siblingOpen: () => siblingOpen,
  swipe: () => swipe,
  trackPress: () => trackPress,
  triggerFocus: () => triggerFocus,
  triggerHover: () => triggerHover,
  triggerPress: () => triggerPress,
  wheel: () => wheel,
  windowResize: () => windowResize
});
var none = "none";
var triggerPress = "trigger-press";
var triggerHover = "trigger-hover";
var triggerFocus = "trigger-focus";
var outsidePress = "outside-press";
var itemPress = "item-press";
var closePress = "close-press";
var linkPress = "link-press";
var clearPress = "clear-press";
var chipRemovePress = "chip-remove-press";
var trackPress = "track-press";
var incrementPress = "increment-press";
var decrementPress = "decrement-press";
var inputChange = "input-change";
var inputClear = "input-clear";
var inputBlur = "input-blur";
var inputPaste = "input-paste";
var inputPress = "input-press";
var focusOut = "focus-out";
var escapeKey = "escape-key";
var closeWatcher = "close-watcher";
var listNavigation = "list-navigation";
var keyboard = "keyboard";
var pointer = "pointer";
var drag = "drag";
var wheel = "wheel";
var scrub = "scrub";
var popupClose = "popup-close";
var cancelOpen = "cancel-open";
var siblingOpen = "sibling-open";
var disabled = "disabled";
var missing = "missing";
var initial = "initial";
var imperativeAction = "imperative-action";
var swipe = "swipe";
var windowResize = "window-resize";

// ../../node_modules/@base-ui/react/field/control/FieldControl.mjs
var FieldControl = /* @__PURE__ */ React30.forwardRef(function FieldControl2(componentProps, forwardedRef) {
  const {
    render,
    className,
    id: idProp,
    name: nameProp,
    value,
    disabled: disabledProp = false,
    onValueChange,
    defaultValue,
    autoFocus = false,
    style,
    ...elementProps
  } = componentProps;
  const {
    state: fieldState,
    name: fieldName,
    disabled: fieldDisabled,
    setTouched,
    setDirty,
    validityData,
    setFilled,
    validationMode,
    validation
  } = useFieldRootContext();
  const {
    clearErrors,
    elementRef: formElementRef,
    submitCountRef
  } = useFormContext();
  const disabled2 = fieldDisabled || disabledProp;
  const name = fieldName ?? nameProp;
  const state = {
    ...fieldState,
    disabled: disabled2
  };
  const {
    labelId
  } = useLabelableContext();
  const id = useLabelableId({
    id: idProp
  });
  const isControlled = value !== void 0;
  const serializedValue = value == null ? void 0 : String(value);
  const getValueFromInput = useStableCallback(() => validation.inputRef.current?.value);
  useRegisterFieldControl(validation.inputRef, id, serializedValue, getValueFromInput, !disabled2, nameProp);
  useIsoLayoutEffect(() => {
    const currentValue = serializedValue ?? validation.inputRef.current?.value;
    if (currentValue !== void 0) {
      setFilled(currentValue !== "");
    }
  }, [serializedValue, defaultValue, validation.inputRef, setFilled]);
  useValueChanged(serializedValue, () => {
    if (serializedValue === void 0) {
      return;
    }
    clearErrors(name);
    setDirty(serializedValue !== (validityData.initialValue ?? ""));
    validation.change(serializedValue);
  });
  const inputRef = React30.useRef(null);
  const setFocused = useSetFieldFocused(disabled2, inputRef);
  const enterValidationTimeout = useTimeout();
  const element = useRenderElement("input", componentProps, {
    ref: [forwardedRef, inputRef],
    state,
    props: [{
      id,
      disabled: disabled2,
      name,
      ref: validation.inputRef,
      "aria-labelledby": labelId,
      autoFocus,
      ...isControlled ? {
        value
      } : {
        defaultValue
      },
      onChange(event) {
        const inputValue = event.currentTarget.value;
        const details = createChangeEventDetails(reason_parts_exports.none, event.nativeEvent);
        onValueChange?.(inputValue, details);
        if (isControlled) {
          return;
        }
        setDirty(inputValue !== (validityData.initialValue ?? ""));
        setFilled(inputValue !== "");
        if (!event.nativeEvent.defaultPrevented && !details.isCanceled) {
          clearErrors(name);
          validation.change(inputValue);
        }
      },
      onFocus() {
        setFocused(true);
      },
      onBlur(event) {
        setTouched(true);
        setFocused(false);
        if (validationMode === "onBlur") {
          const inputValue = event.currentTarget.value;
          validation.commit(inputValue);
          if (isControlled) {
            queueMicrotask(() => {
              const nextValue = validation.inputRef.current?.value;
              if (nextValue !== void 0 && nextValue !== inputValue && nextValue !== (validityData.initialValue ?? "")) {
                validation.commit(nextValue);
              }
            });
          }
        }
      },
      onKeyDown(event) {
        if (event.currentTarget.tagName === "INPUT" && event.key === "Enter") {
          setTouched(true);
          const value2 = event.currentTarget.value;
          const form = event.currentTarget.form;
          if (form && form === formElementRef.current && !event.defaultPrevented) {
            const input = event.currentTarget;
            const submitCount = submitCountRef.current;
            enterValidationTimeout.start(0, () => {
              if (submitCountRef.current === submitCount) {
                validation.commit(input.value);
              }
            });
          } else {
            validation.commit(value2);
          }
        }
      }
    }, elementProps, (props) => validation.getValidationProps(disabled2, props)],
    stateAttributesMapping: fieldValidityMapping
  });
  return element;
});
if (process.env.NODE_ENV !== "production") FieldControl.displayName = "FieldControl";

// ../../node_modules/@base-ui/react/field/validity/FieldValidity.mjs
import * as React31 from "react";
import { jsx as _jsx4 } from "react/jsx-runtime";
var FieldValidity = function FieldValidity2(props) {
  const {
    children
  } = props;
  const {
    validityData,
    invalid: invalid2
  } = useFieldRootContext(false);
  const combinedFieldValidityData = React31.useMemo(() => getCombinedFieldValidityData(validityData, invalid2), [validityData, invalid2]);
  const isInvalid = combinedFieldValidityData.state.valid === false;
  const {
    transitionStatus
  } = useTransitionStatus(isInvalid);
  const fieldValidityState = React31.useMemo(() => {
    return {
      ...combinedFieldValidityData,
      validity: combinedFieldValidityData.state,
      transitionStatus
    };
  }, [combinedFieldValidityData, transitionStatus]);
  return /* @__PURE__ */ _jsx4(React31.Fragment, {
    children: children(fieldValidityState)
  });
};
if (process.env.NODE_ENV !== "production") FieldValidity.displayName = "FieldValidity";

// ../../node_modules/@base-ui/react/field/item/FieldItem.mjs
import * as React32 from "react";
import { jsx as _jsx5 } from "react/jsx-runtime";
var FieldItem = /* @__PURE__ */ React32.forwardRef(function FieldItem2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    disabled: disabledProp = false,
    ...elementProps
  } = componentProps;
  const {
    state: fieldState,
    disabled: rootDisabled
  } = useFieldRootContext(false);
  const disabled2 = rootDisabled || disabledProp;
  const state = {
    ...fieldState,
    disabled: disabled2
  };
  const fieldItemContext = React32.useMemo(() => ({
    disabled: disabled2
  }), [disabled2]);
  const element = useRenderElement("div", componentProps, {
    ref: forwardedRef,
    state,
    props: elementProps,
    stateAttributesMapping: fieldValidityMapping
  });
  return /* @__PURE__ */ _jsx5(LabelableProvider, {
    children: /* @__PURE__ */ _jsx5(FieldItemContext.Provider, {
      value: fieldItemContext,
      children: element
    })
  });
});
if (process.env.NODE_ENV !== "production") FieldItem.displayName = "FieldItem";

// ../../node_modules/@base-ui/react/input/Input.mjs
import { jsx as _jsx6 } from "react/jsx-runtime";
var Input = /* @__PURE__ */ React33.forwardRef(function Input2(props, forwardedRef) {
  return /* @__PURE__ */ _jsx6(index_parts_exports.Control, {
    ref: forwardedRef,
    ...props
  });
});
if (process.env.NODE_ENV !== "production") Input.displayName = "Input";

// ../../packages/design-system/src/components/ui/input.tsx
import { forwardRef as forwardRef10 } from "react";
import { jsx as jsx3 } from "react/jsx-runtime";
var inputClassName = "w-full min-w-0 min-h-[42px] rounded-sm border border-input bg-surface-raised px-3 py-2 text-ui-sm leading-relaxed font-normal text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-55 max-[900px]:text-[16px]";
var Input3 = forwardRef10(function Input4({ className, type, ...props }, ref) {
  return /* @__PURE__ */ jsx3(
    Input,
    {
      ref,
      type,
      "data-slot": "input",
      className: (state) => cn(
        inputClassName,
        typeof className === "function" ? className(state) : className
      ),
      ...props
    }
  );
});

// ../../packages/design-system/src/components/common/ErrorState.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
var errorStateClassName = "rounded-sm border border-destructive-border bg-destructive-soft px-3.5 py-3 text-[12px] leading-relaxed text-destructive";

// ../../packages/coworker-ui/src/uiClasses.ts
var cwPrimaryBtnClass = cn(
  buttonVariants({ variant: "default", size: "lg" }),
  "cw-primary border-0 no-underline"
);
var cwPrimaryCompactClass = cn(
  buttonVariants({ variant: "default", size: "default" }),
  "cw-primary min-h-[42px] w-auto shrink-0 no-underline"
);
var cwSecondaryBtnClass = cn(
  buttonVariants({ variant: "secondary", size: "compact" }),
  "cw-secondary w-auto shrink-0 rounded-sm border-border-strong text-primary no-underline hover:bg-primary-soft"
);
var cwTextBtnClass = cn(
  buttonVariants({ variant: "link", size: "default" }),
  "cw-text-button min-h-0 px-0 py-1 font-medium h-auto justify-start text-left text-[12px]"
);
var cwErrorClass = cn("cw-error m-0", errorStateClassName);
var cwNoticeClass = "cw-notice m-0 rounded-[9px] bg-primary-soft px-3.5 py-3 text-[12px] leading-relaxed text-primary";
var cwFieldLabelClass = "grid gap-2 text-[12px] font-semibold text-foreground";
var cwInputClass = inputClassName;
var cwTextareaClass = cn(inputClassName, "min-h-[80px] resize-y");
var cwDesignedPageClass = "rukh-designed-page mx-auto w-full max-w-[1240px] px-[50px] py-[42px] text-foreground max-[900px]:px-5 max-[900px]:py-6";
var cwPageHeadingClass = "rukh-page-heading mb-8 flex items-start justify-between gap-5 max-[900px]:mb-6 max-[900px]:flex-col max-[900px]:gap-4";
var cwProjectCardClass = "rukh-project-card flex min-w-0 min-h-[132px] flex-col items-start rounded-[14px] border border-border bg-card p-4 text-left text-foreground cursor-pointer transition-all duration-150 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-raised";

// ../../packages/coworker-ui/src/features/projects/ProjectDetailPanel.tsx
import { Fragment as Fragment2, jsx as jsx5, jsxs } from "react/jsx-runtime";
function updatedLabel(value) {
  const timestamp2 = Date.parse(value);
  if (!Number.isFinite(timestamp2)) return "Recently updated";
  const date = new Date(timestamp2);
  const today = /* @__PURE__ */ new Date();
  const dayNumber = (day) => Date.UTC(day.getFullYear(), day.getMonth(), day.getDate());
  const age = Math.floor((dayNumber(today) - dayNumber(date)) / 864e5);
  if (age === 0) return "today";
  if (age === 1) return "yesterday";
  if (age > 1 && age < 7)
    return new Intl.DateTimeFormat(void 0, { weekday: "long" }).format(date);
  return new Intl.DateTimeFormat(void 0, {
    month: "short",
    day: "numeric"
  }).format(date);
}
function ProjectDetailPanel({
  project: project2,
  activeTab,
  setActiveTab,
  backToProjects,
  editProject,
  confirmDelete,
  refreshProject,
  chats,
  files,
  resource,
  setResource,
  link,
  unlink,
  uploadFile,
  error: error2,
  notice,
  busy
}) {
  const uploadRef = useRef12(null);
  const projectChats = project2.resources.filter(
    (item) => item.resource_type === "conversation"
  );
  const projectFiles = project2.resources.filter(
    (item) => item.resource_type === "document"
  );
  const recentChats = projectChats.map((item) => ({
    ...item,
    updated_at: chats.find((chat) => chat.id === item.resource_id)?.updated_at ?? project2.updated_at
  })).sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
  const availableChats = chats.filter(
    (item) => !project2.resources.some(
      (link2) => link2.resource_type === "conversation" && link2.resource_id === item.id
    )
  );
  const availableFiles = files.filter(
    (item) => !project2.resources.some(
      (link2) => link2.resource_type === "document" && link2.resource_id === item.id
    )
  );
  const panelClass = "min-w-0 rounded-[15px] border border-border bg-card p-5 max-[640px]:p-4";
  const rowClass = "flex min-w-0 items-center gap-3 border-b border-border py-[13px] last:border-b-0 max-[640px]:gap-[9px]";
  const iconWrapClass = "grid size-9 shrink-0 place-items-center rounded-[10px] bg-muted text-primary [&_svg]:size-[18px]";
  const emptyInlineClass = "flex flex-col items-center px-3 pb-[18px] pt-6 text-center";
  const emptyIconClass = "mb-2.5 grid size-[38px] place-items-center rounded-[11px] bg-muted text-muted-foreground [&_svg]:size-[19px]";
  const emptyCtaClass = "inline-flex min-h-[34px] items-center justify-center rounded-[9px] border border-border bg-card px-[11px] py-[7px] text-[11px] font-semibold text-primary no-underline cursor-pointer hover:bg-primary-soft";
  function conversationRow(item) {
    return /* @__PURE__ */ jsxs("li", { className: rowClass, children: [
      /* @__PURE__ */ jsx5("span", { className: iconWrapClass, children: /* @__PURE__ */ jsx5(NavigationIcon, { name: "chat" }) }),
      /* @__PURE__ */ jsxs("div", { className: "min-w-0 gap-1 flex flex-1 flex-col", children: [
        /* @__PURE__ */ jsx5(
          "a",
          {
            className: "font-semibold truncate text-[12px] text-primary no-underline hover:underline",
            href: "/coworker?conversation=" + encodeURIComponent(item.resource_id) + "&project=" + encodeURIComponent(project2.id),
            children: item.title
          }
        ),
        /* @__PURE__ */ jsx5("small", { className: "text-[10px] text-muted-foreground", children: "Conversation" })
      ] }),
      /* @__PURE__ */ jsx5(
        Button3,
        {
          type: "button",
          className: `${cwTextBtnClass} p-1.5 shrink-0 text-[10px]`,
          disabled: busy,
          "aria-label": "Remove " + item.title + " from project",
          onClick: () => {
            void unlink("conversation", item.resource_id);
          },
          children: "Remove"
        }
      )
    ] }, item.resource_id);
  }
  function fileRow(item) {
    const source2 = files.find((file) => file.id === item.resource_id);
    return /* @__PURE__ */ jsxs("li", { className: rowClass, children: [
      /* @__PURE__ */ jsx5("span", { className: iconWrapClass, children: /* @__PURE__ */ jsx5(NavigationIcon, { name: "file-text" }) }),
      /* @__PURE__ */ jsxs("div", { className: "min-w-0 gap-1 flex flex-1 flex-col", children: [
        /* @__PURE__ */ jsx5("strong", { className: "font-semibold truncate text-[12px] text-foreground", children: item.title }),
        /* @__PURE__ */ jsx5("small", { className: "text-[10px] text-muted-foreground", children: source2 ? Math.ceil(source2.byte_size / 1024) + " KB \xB7 " + source2.state : "Project file" })
      ] }),
      /* @__PURE__ */ jsx5(
        Button3,
        {
          type: "button",
          className: `${cwTextBtnClass} p-1.5 shrink-0 text-[10px]`,
          disabled: busy,
          "aria-label": "Remove " + item.title + " from project",
          onClick: () => {
            void unlink("document", item.resource_id);
          },
          children: "Remove"
        }
      )
    ] }, item.resource_id);
  }
  const linkExistingWork = /* @__PURE__ */ jsxs(
    "section",
    {
      className: `${panelClass} px-5 py-[19px]`,
      "aria-label": "Add existing work",
      children: [
        /* @__PURE__ */ jsx5("div", { className: "mb-3.5 gap-3.5 flex items-start justify-between", children: /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx5("h2", { className: "m-0 font-semibold text-[15px] text-foreground", children: "Bring existing work into this project" }),
          /* @__PURE__ */ jsx5("p", { className: "mb-0 mt-[5px] text-[11px] leading-[1.55] text-muted-foreground", children: "Link conversations and files already saved in your workspace." })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "gap-3 max-[640px]:gap-2 grid grid-cols-[minmax(160px,.65fr)_minmax(220px,1.5fr)_auto] items-center max-[640px]:grid-cols-1", children: [
          /* @__PURE__ */ jsx5(
            "label",
            {
              className: "font-semibold text-[12px] text-foreground",
              htmlFor: "rukh-project-link-select",
              children: "Link existing work"
            }
          ),
          /* @__PURE__ */ jsxs(
            "select",
            {
              id: "rukh-project-link-select",
              className: `${cwInputClass} py-2 min-h-[40px] bg-background text-[12px]`,
              value: resource,
              disabled: busy,
              onChange: (event) => setResource(event.target.value),
              children: [
                /* @__PURE__ */ jsx5("option", { value: "", children: "Choose a conversation or file" }),
                availableChats.length > 0 && /* @__PURE__ */ jsx5("optgroup", { label: "Conversations", children: availableChats.map((item) => /* @__PURE__ */ jsx5("option", { value: "conversation:" + item.id, children: item.title }, item.id)) }),
                availableFiles.length > 0 && /* @__PURE__ */ jsx5("optgroup", { label: "Files", children: availableFiles.map((item) => /* @__PURE__ */ jsx5("option", { value: "document:" + item.id, children: item.filename }, item.id)) })
              ]
            }
          ),
          /* @__PURE__ */ jsx5(
            Button3,
            {
              type: "button",
              className: `${cwSecondaryBtnClass} max-[640px]:justify-self-start`,
              disabled: busy || !resource,
              onClick: () => {
                void link();
              },
              children: "Add to project"
            }
          )
        ] })
      ]
    }
  );
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsxs("div", { className: "-mt-1 gap-4 max-[640px]:gap-3 mb-[26px] flex items-center justify-between max-[900px]:items-start max-[640px]:flex-col", children: [
      /* @__PURE__ */ jsxs(
        Button3,
        {
          type: "button",
          className: "gap-2 px-2 font-semibold inline-flex min-h-[38px] cursor-pointer items-center rounded-lg border-0 bg-transparent text-[13px] text-muted-foreground hover:bg-muted hover:text-foreground [&_svg]:size-[17px]",
          onClick: backToProjects,
          children: [
            /* @__PURE__ */ jsx5(NavigationIcon, { name: "arrow-left" }),
            "All projects"
          ]
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-[9px] max-[640px]:w-full max-[640px]:[&>*]:flex-1", children: [
        /* @__PURE__ */ jsx5(
          Button3,
          {
            type: "button",
            className: cwSecondaryBtnClass,
            disabled: busy,
            onClick: editProject,
            children: "Edit project"
          }
        ),
        /* @__PURE__ */ jsx5(
          "a",
          {
            className: cwPrimaryCompactClass,
            href: "/coworker?project=" + encodeURIComponent(project2.id),
            children: "+ New project chat"
          }
        ),
        /* @__PURE__ */ jsx5(
          Button3,
          {
            type: "button",
            className: "px-3.5 py-2 font-semibold inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-[10px] border border-destructive-border bg-card text-[12px] text-destructive hover:bg-destructive-soft disabled:cursor-not-allowed disabled:opacity-65",
            disabled: busy,
            "aria-label": "Delete project " + project2.name,
            onClick: confirmDelete,
            children: "Delete project"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs("header", { className: "gap-5 rounded-2xl py-6 max-[900px]:gap-3.5 flex items-center border border-border bg-card px-[26px] max-[1050px]:flex-wrap max-[1050px]:items-start max-[900px]:p-[19px] max-[640px]:grid max-[640px]:grid-cols-[46px_minmax(0,1fr)]", children: [
      /* @__PURE__ */ jsx5("span", { className: "grid size-[54px] shrink-0 place-items-center rounded-[15px] bg-primary-soft text-primary max-[900px]:size-[46px] [&_svg]:size-[26px]", children: /* @__PURE__ */ jsx5(NavigationIcon, { name: "folder" }) }),
      /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1 max-[900px]:basis-[calc(100%-65px)]", children: [
        /* @__PURE__ */ jsx5("span", { className: "mb-1.5 font-bold block text-[10px] tracking-[0.1em] text-muted-foreground", children: "PROJECT WORKSPACE" }),
        /* @__PURE__ */ jsx5("h1", { className: "m-0 font-semibold text-[clamp(22px,2.3vw,29px)] tracking-[-0.035em] break-words text-foreground", children: project2.name }),
        /* @__PURE__ */ jsx5("p", { className: "mb-0 mt-[7px] text-[13px] leading-[1.6] break-words whitespace-pre-wrap text-muted-foreground", children: project2.description || "Keep the conversations and files for this work together." })
      ] }),
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: "max-[640px]:gap-2.5 max-[640px]:pl-0 flex items-center gap-[22px] border-l border-border pl-[22px] max-[1050px]:w-full max-[1050px]:border-t max-[1050px]:border-l-0 max-[1050px]:pt-[15px] max-[1050px]:pl-[74px] max-[900px]:pl-[60px] max-[640px]:col-span-full max-[640px]:justify-between max-[640px]:pt-[13px]",
          "aria-label": "Project contents",
          children: [
            /* @__PURE__ */ jsxs("span", { className: "gap-1 flex min-w-[42px] flex-col", children: [
              /* @__PURE__ */ jsx5("strong", { className: "font-semibold text-[14px] text-foreground", children: projectChats.length }),
              /* @__PURE__ */ jsx5("small", { className: "text-[10px] text-muted-foreground", children: "Chats" })
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "gap-1 flex min-w-[42px] flex-col", children: [
              /* @__PURE__ */ jsx5("strong", { className: "font-semibold text-[14px] text-foreground", children: projectFiles.length }),
              /* @__PURE__ */ jsx5("small", { className: "text-[10px] text-muted-foreground", children: "Files" })
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "gap-1 flex min-w-[42px] flex-col max-[640px]:text-right", children: [
              /* @__PURE__ */ jsx5("strong", { className: "font-semibold text-[14px] text-foreground", children: updatedLabel(project2.updated_at) }),
              /* @__PURE__ */ jsx5("small", { className: "text-[10px] text-muted-foreground", children: "Updated" })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx5(
      "nav",
      {
        className: "mb-5 gap-6 mt-[22px] flex items-center border-b border-border max-[640px]:gap-[22px] max-[640px]:overflow-x-auto",
        role: "tablist",
        "aria-label": "Project sections",
        children: ["overview", "chats", "files"].map((tab) => /* @__PURE__ */ jsxs(
          Button3,
          {
            type: "button",
            role: "tab",
            "aria-selected": activeTab === tab,
            className: "px-0.5 font-semibold inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-[7px] border-0 border-b-2 bg-transparent text-[12px] " + (activeTab === tab ? "is-active border-b-primary text-primary" : "border-b-transparent text-muted-foreground hover:text-foreground"),
            onClick: () => setActiveTab(tab),
            children: [
              tab === "overview" ? "Overview" : tab === "chats" ? "Chats" : "Files",
              tab === "chats" && /* @__PURE__ */ jsx5("span", { className: "inline-grid h-[19px] min-w-[19px] place-items-center rounded-[10px] bg-muted px-[5px] text-[10px] text-muted-foreground", children: projectChats.length }),
              tab === "files" && /* @__PURE__ */ jsx5("span", { className: "inline-grid h-[19px] min-w-[19px] place-items-center rounded-[10px] bg-muted px-[5px] text-[10px] text-muted-foreground", children: projectFiles.length })
            ]
          },
          tab
        ))
      }
    ),
    error2 && /* @__PURE__ */ jsxs("div", { className: cwErrorClass, role: "alert", children: [
      error2,
      /* @__PURE__ */ jsx5(Button3, { className: cwTextBtnClass, onClick: refreshProject, children: "Refresh" })
    ] }),
    notice && /* @__PURE__ */ jsx5("p", { className: cwNoticeClass, role: "status", children: notice }),
    activeTab === "overview" && /* @__PURE__ */ jsxs("div", { className: "gap-4 grid", children: [
      /* @__PURE__ */ jsxs("div", { className: "gap-4 grid grid-cols-2 items-start max-[640px]:grid-cols-1", children: [
        /* @__PURE__ */ jsxs("section", { className: panelClass, children: [
          /* @__PURE__ */ jsxs("div", { className: "mb-3.5 gap-3.5 flex items-start justify-between", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx5("h2", { className: "m-0 font-semibold text-[15px] text-foreground", children: "Recent chats" }),
              /* @__PURE__ */ jsx5("p", { className: "mb-0 mt-[5px] text-[11px] leading-[1.55] text-muted-foreground", children: "Conversations connected to this project." })
            ] }),
            /* @__PURE__ */ jsx5(
              Button3,
              {
                type: "button",
                className: `${cwTextBtnClass} shrink-0`,
                onClick: () => setActiveTab("chats"),
                children: "View all"
              }
            )
          ] }),
          recentChats.length > 0 ? /* @__PURE__ */ jsx5("ul", { className: "m-0 p-0 list-none", children: recentChats.slice(0, 4).map(conversationRow) }) : /* @__PURE__ */ jsxs("div", { className: emptyInlineClass, children: [
            /* @__PURE__ */ jsx5("span", { className: emptyIconClass, children: /* @__PURE__ */ jsx5(NavigationIcon, { name: "chat" }) }),
            /* @__PURE__ */ jsx5("strong", { className: "font-semibold text-[12px] text-foreground", children: "No chats yet" }),
            /* @__PURE__ */ jsx5("p", { className: "mb-2.5 mt-1.5 max-w-[300px] text-[11px] leading-[1.55] text-muted-foreground", children: "Start a conversation and keep it with this project." }),
            /* @__PURE__ */ jsx5(
              "a",
              {
                className: emptyCtaClass,
                href: "/coworker?project=" + encodeURIComponent(project2.id),
                children: "+ New project chat"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("section", { className: panelClass, children: [
          /* @__PURE__ */ jsxs("div", { className: "mb-3.5 gap-3.5 flex items-start justify-between", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx5("h2", { className: "m-0 font-semibold text-[15px] text-foreground", children: "Project files" }),
              /* @__PURE__ */ jsx5("p", { className: "mb-0 mt-[5px] text-[11px] leading-[1.55] text-muted-foreground", children: "Reference material saved with this project." })
            ] }),
            /* @__PURE__ */ jsx5(
              Button3,
              {
                type: "button",
                className: `${cwTextBtnClass} shrink-0`,
                onClick: () => setActiveTab("files"),
                children: "View all"
              }
            )
          ] }),
          projectFiles.length > 0 ? /* @__PURE__ */ jsx5("ul", { className: "m-0 p-0 list-none", children: projectFiles.slice(0, 4).map(fileRow) }) : /* @__PURE__ */ jsxs("div", { className: emptyInlineClass, children: [
            /* @__PURE__ */ jsx5("span", { className: emptyIconClass, children: /* @__PURE__ */ jsx5(NavigationIcon, { name: "file-text" }) }),
            /* @__PURE__ */ jsx5("strong", { className: "font-semibold text-[12px] text-foreground", children: "No files added" }),
            /* @__PURE__ */ jsx5("p", { className: "mb-2.5 mt-1.5 max-w-[300px] text-[11px] leading-[1.55] text-muted-foreground", children: "Upload a source or link a file from your workspace." }),
            /* @__PURE__ */ jsx5(
              Button3,
              {
                type: "button",
                className: emptyCtaClass,
                onClick: () => setActiveTab("files"),
                disabled: busy,
                children: "Browse files"
              }
            )
          ] })
        ] })
      ] }),
      linkExistingWork
    ] }),
    activeTab === "chats" && /* @__PURE__ */ jsxs("div", { className: "gap-4 grid", children: [
      /* @__PURE__ */ jsxs("section", { className: panelClass, children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-3.5 gap-3.5 flex items-start justify-between", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx5("h2", { className: "m-0 font-semibold text-[15px] text-foreground", children: "Project chats" }),
            /* @__PURE__ */ jsx5("p", { className: "mb-0 mt-[5px] text-[11px] leading-[1.55] text-muted-foreground", children: "Start a new conversation or reopen work already connected to this project." })
          ] }),
          /* @__PURE__ */ jsx5(
            "a",
            {
              className: cwPrimaryCompactClass,
              href: "/coworker?project=" + encodeURIComponent(project2.id),
              children: "+ New project chat"
            }
          )
        ] }),
        recentChats.length > 0 ? /* @__PURE__ */ jsx5("ul", { className: "m-0 p-0 list-none", children: recentChats.map(conversationRow) }) : /* @__PURE__ */ jsxs("div", { className: emptyInlineClass, children: [
          /* @__PURE__ */ jsx5("span", { className: emptyIconClass, children: /* @__PURE__ */ jsx5(NavigationIcon, { name: "chat" }) }),
          /* @__PURE__ */ jsx5("strong", { className: "font-semibold text-[12px] text-foreground", children: "No conversations in this project" }),
          /* @__PURE__ */ jsx5("p", { className: "mb-2.5 mt-1.5 max-w-[300px] text-[11px] leading-[1.55] text-muted-foreground", children: "Your new project chats will appear here." }),
          /* @__PURE__ */ jsx5(
            "a",
            {
              className: emptyCtaClass,
              href: "/coworker?project=" + encodeURIComponent(project2.id),
              children: "Start a project chat"
            }
          )
        ] })
      ] }),
      linkExistingWork
    ] }),
    activeTab === "files" && /* @__PURE__ */ jsxs("div", { className: "gap-4 grid", children: [
      /* @__PURE__ */ jsxs("section", { className: panelClass, children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-3.5 gap-3.5 flex items-start justify-between", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx5("h2", { className: "m-0 font-semibold text-[15px] text-foreground", children: "Project files" }),
            /* @__PURE__ */ jsx5("p", { className: "mb-0 mt-[5px] text-[11px] leading-[1.55] text-muted-foreground", children: "Keep source documents close to the conversations they support." })
          ] }),
          /* @__PURE__ */ jsx5(
            Button3,
            {
              type: "button",
              className: cwPrimaryCompactClass,
              disabled: busy,
              onClick: () => uploadRef.current?.click(),
              children: busy ? "Uploading\u2026" : "+ Upload file"
            }
          )
        ] }),
        /* @__PURE__ */ jsx5(
          "input",
          {
            ref: uploadRef,
            className: "sr-only",
            type: "file",
            "aria-label": "Upload project file",
            accept: ".txt,.docx,.pdf",
            onChange: (event) => {
              void uploadFile(event);
            },
            disabled: busy
          }
        ),
        projectFiles.length > 0 ? /* @__PURE__ */ jsx5("ul", { className: "m-0 p-0 list-none", children: projectFiles.map(fileRow) }) : /* @__PURE__ */ jsxs("div", { className: emptyInlineClass, children: [
          /* @__PURE__ */ jsx5("span", { className: emptyIconClass, children: /* @__PURE__ */ jsx5(NavigationIcon, { name: "file-text" }) }),
          /* @__PURE__ */ jsx5("strong", { className: "font-semibold text-[12px] text-foreground", children: "No files added yet" }),
          /* @__PURE__ */ jsx5("p", { className: "mb-2.5 mt-1.5 max-w-[300px] text-[11px] leading-[1.55] text-muted-foreground", children: "Upload a TXT, DOCX or PDF source, or link an existing workspace file." }),
          /* @__PURE__ */ jsx5(
            Button3,
            {
              type: "button",
              className: emptyCtaClass,
              onClick: () => uploadRef.current?.click(),
              disabled: busy,
              children: "+ Upload a file"
            }
          )
        ] })
      ] }),
      linkExistingWork
    ] })
  ] });
}

// ../../packages/coworker-ui/src/ProjectWorkspace.tsx
import { Fragment as Fragment3, jsx as jsx6, jsxs as jsxs2 } from "react/jsx-runtime";
var message = (error2) => error2 instanceof Error ? error2.message : "The project could not be updated.";
function ProjectWorkspace({
  client,
  onCreateModeChange
}) {
  const [projects, setProjects] = useState6([]);
  const [project2, setProject] = useState6(null);
  const [chats, setChats] = useState6([]);
  const [files, setFiles] = useState6([]);
  const [search, setSearch] = useState6("");
  const [error2, setError] = useState6("");
  const [notice, setNotice] = useState6("");
  const [loading, setLoading] = useState6(true);
  const [busy, setBusy] = useState6(false);
  const [editing, setEditing] = useState6(false);
  const [confirmDelete, setConfirmDelete] = useState6(false);
  const [name, setName] = useState6("");
  const [description, setDescription] = useState6("");
  const [resource, setResource] = useState6("");
  const [activeTab, setActiveTab] = useState6("overview");
  const [revision, setRevision] = useState6(0);
  const attempt = useRef13(null);
  const sequence = useRef13(0);
  useEffect6(() => {
    if (editing || project2) {
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError("");
    client.projects(controller.signal).then((value) => {
      if (!controller.signal.aborted) setProjects(value.items);
    }).catch((cause) => {
      if (!controller.signal.aborted) setError(message(cause));
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [client, revision, editing, project2]);
  useEffect6(() => {
    onCreateModeChange?.(editing && !project2);
    return () => onCreateModeChange?.(false);
  }, [editing, project2, onCreateModeChange]);
  async function open(id) {
    const current = ++sequence.current;
    setBusy(true);
    setError("");
    setNotice("");
    setActiveTab("overview");
    try {
      const [detail, conversations, documents] = await Promise.all([
        client.project(id),
        client.conversations(),
        client.documents()
      ]);
      if (current !== sequence.current) return;
      setProject(detail);
      setChats(conversations.items);
      setFiles(documents.documents);
      setResource("");
    } catch (cause) {
      if (current === sequence.current) setError(message(cause));
    } finally {
      if (current === sequence.current) setBusy(false);
    }
  }
  function backToProjects() {
    ++sequence.current;
    setProject(null);
    setError("");
    setNotice("");
    setResource("");
    setActiveTab("overview");
  }
  function edit(current) {
    setEditing(true);
    setName(current?.name ?? "");
    setDescription(current?.description ?? "");
    setError("");
    setNotice("");
  }
  async function save(event) {
    event.preventDefault();
    if (busy || !name.trim()) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      if (project2) {
        const saved = await client.editProject(
          project2.id,
          name.trim(),
          description.trim(),
          project2.revision
        );
        setProject((current) => current ? { ...current, ...saved } : null);
      } else {
        const fingerprint = JSON.stringify({
          name: name.trim(),
          description: description.trim()
        });
        if (attempt.current?.fingerprint !== fingerprint) {
          attempt.current = { fingerprint, key: crypto.randomUUID() };
        }
        const created = await client.createProject(
          name.trim(),
          description.trim(),
          attempt.current.key
        );
        setProject({ ...created, resources: [] });
        setActiveTab("overview");
        try {
          const [conversations, documents] = await Promise.all([
            client.conversations(),
            client.documents()
          ]);
          setChats(conversations.items);
          setFiles(documents.documents);
        } catch (cause) {
          setError(
            "Project saved, but existing work could not be loaded. " + message(cause)
          );
        }
        attempt.current = null;
      }
      setEditing(false);
      setRevision((value) => value + 1);
      setNotice("Project saved.");
    } catch (cause) {
      setError(message(cause));
    } finally {
      setBusy(false);
    }
  }
  async function removeProject() {
    if (!project2 || busy) return;
    const current = project2;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const result = await client.deleteProject(current.id, current.revision);
      ++sequence.current;
      setProject(null);
      setProjects((items) => items.filter((item) => item.id !== current.id));
      setConfirmDelete(false);
      setResource("");
      setActiveTab("overview");
      setNotice(result.message || "Project deleted.");
      setRevision((value) => value + 1);
    } catch (cause) {
      setConfirmDelete(false);
      setError(message(cause));
    } finally {
      setBusy(false);
    }
  }
  async function link() {
    if (!project2 || !resource || busy) return;
    const [type, id] = resource.split(":");
    if (type !== "conversation" && type !== "document") return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const saved = await client.linkProjectResource(
        project2.id,
        type,
        id,
        project2.revision
      );
      setProject(saved);
      setResource("");
      setNotice("Added to project.");
    } catch (cause) {
      setError(message(cause));
    } finally {
      setBusy(false);
    }
  }
  async function unlink(type, id) {
    if (!project2 || busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      setProject(
        await client.unlinkProjectResource(
          project2.id,
          type,
          id,
          project2.revision
        )
      );
      setNotice("Removed from project.");
    } catch (cause) {
      setError(message(cause));
    } finally {
      setBusy(false);
    }
  }
  async function uploadFile(event) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file || !project2 || busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    let uploaded = null;
    try {
      uploaded = await client.upload(file);
      const latest = await client.project(project2.id);
      const saved = await client.linkProjectResource(
        latest.id,
        "document",
        uploaded.id,
        latest.revision
      );
      setProject(saved);
      setNotice(
        "Uploaded " + uploaded.filename + " and added it to this project."
      );
      try {
        const documents = await client.documents();
        setFiles(documents.documents);
      } catch (cause) {
        setError(
          "The file was added to this project, but the file list could not refresh. " + message(cause)
        );
      }
    } catch (cause) {
      if (uploaded) {
        try {
          const [latest, documents] = await Promise.all([
            client.project(project2.id),
            client.documents()
          ]);
          setProject(latest);
          setFiles(documents.documents);
        } catch {
        }
        setError(
          uploaded.filename + " was uploaded, but could not be linked to this project. " + message(cause)
        );
      } else {
        setError(message(cause));
      }
    } finally {
      input.value = "";
      setBusy(false);
    }
  }
  const filteredProjects = projects.filter((item) => {
    const query = search.trim().toLocaleLowerCase();
    return !query || item.name.toLocaleLowerCase().includes(query) || item.description.toLocaleLowerCase().includes(query);
  });
  const dangerBtnClass = "inline-flex min-h-[40px] w-auto items-center justify-center rounded-[10px] border border-destructive-border bg-card px-3.5 py-2 text-[12px] font-semibold text-destructive cursor-pointer hover:bg-destructive-soft disabled:cursor-not-allowed disabled:opacity-65";
  return /* @__PURE__ */ jsxs2(
    "section",
    {
      className: `${cwDesignedPageClass} rukh-projects-page pb-14 max-[900px]:px-5 max-[900px]:pb-10 max-[640px]:px-4 max-[640px]:pb-8 max-w-[1320px] px-[clamp(20px,4vw,52px)] pt-[34px] max-[900px]:pt-[26px] max-[640px]:pt-[22px]`,
      "aria-label": editing && !project2 ? "New project form" : "Projects",
      children: [
        editing && !project2 ? /* @__PURE__ */ jsx6(
          "div",
          {
            className: "rukh-project-create-page px-6 pt-7 max-[640px]:px-4 max-[640px]:pb-8 grid min-h-[calc(100dvh-96px)] w-full place-items-center pb-[104px] max-[640px]:min-h-[calc(100dvh-88px)] max-[640px]:items-start max-[640px]:pt-[18px]",
            "aria-label": "New project form",
            children: /* @__PURE__ */ jsxs2(
              "form",
              {
                className: "rukh-project-create-form px-6 pb-6 pt-7 max-[640px]:pb-5 flex min-h-[472px] w-[min(100%,532px)] flex-col gap-[18px] rounded-[14px] border border-border bg-card text-foreground max-[640px]:min-h-[min(500px,calc(100dvh-130px))] max-[640px]:px-[18px] max-[640px]:pt-[22px]",
                onSubmit: save,
                children: [
                  /* @__PURE__ */ jsx6(
                    "h2",
                    {
                      id: "rukh-project-create-title",
                      className: "m-0 font-semibold text-[26px] leading-[1.25] tracking-[-0.025em] text-foreground",
                      children: "Create a project"
                    }
                  ),
                  /* @__PURE__ */ jsx6(
                    "p",
                    {
                      id: "rukh-project-create-description",
                      className: "mb-2 mt-[-10px] text-[13px] leading-[1.55] text-muted-foreground",
                      children: "Keep related chats and files together."
                    }
                  ),
                  error2 && /* @__PURE__ */ jsx6("div", { className: cwErrorClass, role: "alert", children: error2 }),
                  /* @__PURE__ */ jsxs2(
                    "label",
                    {
                      className: cwFieldLabelClass,
                      htmlFor: "rukh-project-create-name",
                      children: [
                        "Project name",
                        /* @__PURE__ */ jsx6(
                          "input",
                          {
                            id: "rukh-project-create-name",
                            className: `${cwInputClass} min-h-[44px] bg-background`,
                            "aria-label": "Project name",
                            autoFocus: true,
                            maxLength: 100,
                            required: true,
                            value: name,
                            onChange: (event) => setName(event.target.value),
                            disabled: busy,
                            placeholder: "Rukh launch"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxs2(
                    "label",
                    {
                      className: cwFieldLabelClass,
                      htmlFor: "rukh-project-create-instructions",
                      children: [
                        "Instructions \xB7 optional",
                        /* @__PURE__ */ jsx6(
                          "textarea",
                          {
                            id: "rukh-project-create-instructions",
                            className: `${cwTextareaClass} min-h-[104px] bg-background`,
                            "aria-label": "Project instructions",
                            maxLength: 2e3,
                            rows: 4,
                            value: description,
                            onChange: (event) => setDescription(event.target.value),
                            disabled: busy,
                            placeholder: "What should Rukh know about this project?"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxs2("div", { className: "gap-2.5 mt-auto grid grid-cols-2", children: [
                    /* @__PURE__ */ jsx6(
                      Button3,
                      {
                        className: `${cwSecondaryBtnClass} w-full justify-center`,
                        type: "button",
                        disabled: busy,
                        onClick: () => setEditing(false),
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsx6(
                      Button3,
                      {
                        className: `${cwPrimaryCompactClass} w-full justify-center`,
                        type: "submit",
                        disabled: busy || !name.trim(),
                        children: busy ? "Creating\u2026" : "Create project"
                      }
                    )
                  ] })
                ]
              }
            )
          }
        ) : !project2 ? /* @__PURE__ */ jsxs2(Fragment3, { children: [
          /* @__PURE__ */ jsxs2(
            "header",
            {
              className: `${cwPageHeadingClass} pt-3.5 max-[640px]:mb-6 max-[640px]:pt-0 mb-[41px] items-start max-[640px]:flex-col max-[640px]:items-stretch max-[640px]:gap-[18px]`,
              children: [
                /* @__PURE__ */ jsxs2("div", { children: [
                  /* @__PURE__ */ jsx6("h1", { className: "m-0 font-semibold text-[26px] leading-[39px] tracking-[-0.02em] text-foreground", children: "Projects" }),
                  /* @__PURE__ */ jsx6("p", { className: "mb-0 leading-5 mt-[5px] text-[13px] text-muted-foreground", children: "Give every idea a place to grow." })
                ] }),
                /* @__PURE__ */ jsx6(
                  Button3,
                  {
                    className: `${cwPrimaryCompactClass} max-[640px]:self-start`,
                    disabled: loading || Boolean(error2),
                    onClick: () => edit(null),
                    children: "+ New project"
                  }
                )
              ]
            }
          ),
          error2 && /* @__PURE__ */ jsxs2("div", { className: cwErrorClass, role: "alert", children: [
            error2,
            /* @__PURE__ */ jsx6(
              Button3,
              {
                className: cwTextBtnClass,
                onClick: () => setRevision((value) => value + 1),
                children: "Refresh"
              }
            )
          ] }),
          notice && /* @__PURE__ */ jsx6("p", { className: cwNoticeClass, role: "status", children: notice }),
          /* @__PURE__ */ jsx6("div", { className: "gap-4 mb-[23px] flex items-center justify-between max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-[9px]", children: /* @__PURE__ */ jsxs2("label", { className: "px-3.5 flex min-h-[44px] w-full items-center gap-[11px] rounded-[11px] border border-border bg-card [&_svg]:size-[18px] [&_svg]:text-muted-foreground", children: [
            /* @__PURE__ */ jsx6(NavigationIcon, { name: "search" }),
            /* @__PURE__ */ jsx6(
              "input",
              {
                className: "min-w-0 p-0 w-full border-0 bg-transparent text-[13px] text-foreground placeholder:text-muted-foreground focus-visible:outline-none max-[900px]:text-[16px]",
                type: "search",
                "aria-label": "Search projects",
                placeholder: "Search projects\u2026",
                value: search,
                onChange: (event) => setSearch(event.target.value)
              }
            )
          ] }) }),
          loading ? /* @__PURE__ */ jsx6(
            "p",
            {
              className: "py-[26px] text-[13px] text-muted-foreground",
              role: "status",
              children: "Loading projects\u2026"
            }
          ) : error2 && projects.length === 0 ? null : filteredProjects.length > 0 ? /* @__PURE__ */ jsx6("div", { className: "gap-5 grid grid-cols-3 max-[1050px]:grid-cols-2 max-[640px]:grid-cols-1", children: filteredProjects.map((item) => /* @__PURE__ */ jsxs2(
            Button3,
            {
              type: "button",
              className: cwProjectCardClass,
              disabled: busy,
              onClick: () => {
                void open(item.id);
              },
              children: [
                /* @__PURE__ */ jsx6("span", { className: "[&_svg]:size-5 grid size-[34px] shrink-0 place-items-center rounded-[9px] bg-muted text-primary", children: /* @__PURE__ */ jsx6(NavigationIcon, { name: "folder" }) }),
                /* @__PURE__ */ jsx6("span", { className: "mt-3.5 font-semibold block w-full truncate text-[15px] text-foreground", children: item.name }),
                /* @__PURE__ */ jsxs2("span", { className: "rukh-project-card-meta mt-[7px] block w-full text-[12px] leading-[1.5] break-words text-muted-foreground", children: [
                  typeof item.conversation_count === "number" ? `${item.conversation_count} ${item.conversation_count === 1 ? "chat" : "chats"} \xB7 ` : "",
                  "Updated ",
                  updatedLabel(item.updated_at)
                ] })
              ]
            },
            item.id
          )) }) : projects.length === 0 ? /* @__PURE__ */ jsxs2("div", { className: "my-6 mt-16 px-7 mx-auto flex max-w-[540px] flex-col items-center rounded-[18px] border border-dashed border-border-strong bg-card py-[42px] text-center", children: [
            /* @__PURE__ */ jsx6("span", { className: "grid size-[52px] place-items-center rounded-[15px] bg-primary-soft text-primary [&_svg]:size-[25px]", children: /* @__PURE__ */ jsx6(NavigationIcon, { name: "folder" }) }),
            /* @__PURE__ */ jsx6("h2", { className: "font-semibold mt-[18px] mb-[7px] text-[18px] text-foreground", children: "Your projects start here" }),
            /* @__PURE__ */ jsx6("p", { className: "mb-5 mt-0 max-w-[390px] text-[13px] leading-[1.65] text-muted-foreground", children: "Create a project to keep its conversations and source files in one organized space." }),
            /* @__PURE__ */ jsx6(
              Button3,
              {
                className: cwPrimaryCompactClass,
                disabled: loading,
                onClick: () => edit(null),
                children: "Create your first project"
              }
            )
          ] }) : /* @__PURE__ */ jsxs2("p", { className: "py-[26px] text-[13px] text-muted-foreground", children: [
            "No projects match \u201C",
            search,
            "\u201D. Try another search."
          ] })
        ] }) : /* @__PURE__ */ jsx6(
          ProjectDetailPanel,
          {
            project: project2,
            activeTab,
            setActiveTab,
            backToProjects,
            editProject: () => edit(project2),
            confirmDelete: () => setConfirmDelete(true),
            refreshProject: () => {
              void open(project2.id);
            },
            chats,
            files,
            resource,
            setResource,
            link,
            unlink,
            uploadFile,
            error: error2,
            notice,
            busy
          }
        ),
        confirmDelete && project2 && /* @__PURE__ */ jsx6(
          "div",
          {
            className: "rukh-project-dialog-backdrop inset-0 p-5 max-[640px]:p-0 fixed z-[300] grid place-items-center bg-scrim max-[640px]:items-end",
            onMouseDown: (event) => {
              if (event.target === event.currentTarget && !busy)
                setConfirmDelete(false);
            },
            children: /* @__PURE__ */ jsx6(
              "section",
              {
                className: "max-h-[min(90dvh,720px)] w-[min(100%,520px)] overflow-y-auto rounded-[18px] border border-border bg-card shadow-md max-[640px]:max-h-[92dvh] max-[640px]:w-full max-[640px]:rounded-b-none",
                role: "alertdialog",
                "aria-modal": "true",
                "aria-labelledby": "rukh-project-delete-title",
                "aria-describedby": "rukh-project-delete-description",
                onKeyDown: (event) => {
                  if (event.key === "Escape" && !busy) setConfirmDelete(false);
                },
                children: /* @__PURE__ */ jsxs2("div", { className: "gap-4 grid p-[26px] max-[640px]:px-[18px] max-[640px]:pt-[22px] max-[640px]:pb-[26px]", children: [
                  /* @__PURE__ */ jsx6("span", { className: "m-0 font-bold block text-[10px] tracking-[0.1em] text-muted-foreground", children: "DELETE PROJECT" }),
                  /* @__PURE__ */ jsxs2(
                    "h2",
                    {
                      id: "rukh-project-delete-title",
                      className: "m-0 font-semibold text-[21px] tracking-[-0.025em] text-foreground",
                      children: [
                        "Delete \u201C",
                        project2.name,
                        "\u201D?"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsx6(
                    "p",
                    {
                      id: "rukh-project-delete-description",
                      className: "-mt-1 mb-0.5 text-[13px] leading-[1.65] text-muted-foreground",
                      children: "This removes the project and its links. Your conversations and files will remain in your workspace."
                    }
                  ),
                  /* @__PURE__ */ jsxs2("div", { className: "mt-1 flex justify-end gap-[9px]", children: [
                    /* @__PURE__ */ jsx6(
                      Button3,
                      {
                        className: cwSecondaryBtnClass,
                        type: "button",
                        autoFocus: true,
                        disabled: busy,
                        onClick: () => setConfirmDelete(false),
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsx6(
                      Button3,
                      {
                        className: dangerBtnClass,
                        type: "button",
                        disabled: busy,
                        "aria-label": "Confirm delete project",
                        onClick: () => {
                          void removeProject();
                        },
                        children: busy ? "Deleting\u2026" : "Delete project"
                      }
                    )
                  ] })
                ] })
              }
            )
          }
        ),
        editing && project2 && /* @__PURE__ */ jsx6(
          "div",
          {
            className: "rukh-project-dialog-backdrop inset-0 p-5 max-[640px]:p-0 fixed z-[300] grid place-items-center bg-scrim max-[640px]:items-end",
            onMouseDown: (event) => {
              if (event.target === event.currentTarget && !busy)
                setEditing(false);
            },
            children: /* @__PURE__ */ jsx6(
              "section",
              {
                className: "max-h-[min(90dvh,720px)] w-[min(100%,520px)] overflow-y-auto rounded-[18px] border border-border bg-card shadow-md max-[640px]:max-h-[92dvh] max-[640px]:w-full max-[640px]:rounded-b-none",
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": "rukh-project-dialog-title",
                onKeyDown: (event) => {
                  if (event.key === "Escape" && !busy) setEditing(false);
                },
                children: /* @__PURE__ */ jsxs2(
                  "form",
                  {
                    className: "gap-3.5 grid p-[26px] max-[640px]:px-[18px] max-[640px]:pt-[22px] max-[640px]:pb-[26px]",
                    onSubmit: save,
                    children: [
                      /* @__PURE__ */ jsx6("span", { className: "m-0 font-bold block text-[10px] tracking-[0.1em] text-muted-foreground", children: project2 ? "PROJECT SETTINGS" : "NEW PROJECT" }),
                      /* @__PURE__ */ jsx6(
                        "h2",
                        {
                          id: "rukh-project-dialog-title",
                          className: "m-0 font-semibold text-[22px] tracking-[-0.025em] text-foreground",
                          children: project2 ? "Edit project" : "Create a new project"
                        }
                      ),
                      /* @__PURE__ */ jsx6("p", { className: "-mt-[7px] mb-[3px] text-[12px] leading-[1.6] text-muted-foreground", children: "Give this workspace a clear name and a short description so it is easy to find later." }),
                      /* @__PURE__ */ jsxs2("label", { className: cwFieldLabelClass, children: [
                        "Project name",
                        /* @__PURE__ */ jsx6(
                          "input",
                          {
                            className: `${cwInputClass} bg-background`,
                            autoFocus: true,
                            "aria-label": "Project name",
                            maxLength: 100,
                            required: true,
                            value: name,
                            onChange: (event) => setName(event.target.value),
                            disabled: busy,
                            placeholder: "e.g. Website redesign"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxs2("label", { className: cwFieldLabelClass, children: [
                        "Instructions \xB7 optional",
                        /* @__PURE__ */ jsx6(
                          "textarea",
                          {
                            className: `${cwTextareaClass} bg-background`,
                            "aria-label": "Project instructions",
                            maxLength: 2e3,
                            rows: 4,
                            value: description,
                            onChange: (event) => setDescription(event.target.value),
                            disabled: busy,
                            placeholder: "What should Rukh know about this project?"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsx6("p", { className: "m-0 px-3 rounded-[9px] bg-muted py-[11px] text-[10px] leading-[1.6] text-muted-foreground", children: "Only you can access this project. Linking a file or conversation does not authorize an Agent to read or act on it." }),
                      /* @__PURE__ */ jsxs2("div", { className: "mt-1 flex justify-end gap-[9px]", children: [
                        /* @__PURE__ */ jsx6(
                          Button3,
                          {
                            className: cwSecondaryBtnClass,
                            type: "button",
                            disabled: busy,
                            onClick: () => setEditing(false),
                            children: "Cancel"
                          }
                        ),
                        /* @__PURE__ */ jsx6(
                          Button3,
                          {
                            type: "submit",
                            className: cwPrimaryCompactClass,
                            disabled: busy || !name.trim(),
                            children: busy ? "Saving\u2026" : "Save project"
                          }
                        )
                      ] })
                    ]
                  }
                )
              }
            )
          }
        )
      ]
    }
  );
}

// ../../packages/coworker-ui/src/ProjectWorkspace.test.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
var projectId = "11111111-1111-4111-8111-111111111111";
var conversationId = "22222222-2222-4222-8222-222222222222";
var fileId = "33333333-3333-4333-8333-333333333333";
var timestamp = (/* @__PURE__ */ new Date()).toISOString();
var project = {
  id: projectId,
  name: "Research desk",
  description: "Research notes and source material.",
  revision: 1,
  created_at: timestamp,
  updated_at: timestamp,
  conversation_count: 1
};
var conversation = {
  id: conversationId,
  title: "Market research brief",
  message_sequence: 1,
  created_at: timestamp,
  updated_at: timestamp
};
var source = {
  id: fileId,
  filename: "research.pdf",
  state: "uploaded",
  byte_size: 2048
};
function fixture() {
  let detail = { ...project, resources: [] };
  let projectExists = true;
  const calls = {
    links: [],
    unlinks: [],
    deletions: [],
    creates: []
  };
  const client = {
    projects: async () => ({ items: projectExists ? [project] : [] }),
    project: async () => ({ ...detail, resources: [...detail.resources] }),
    createProject: async (name, description, key) => {
      calls.creates.push({ name, description, key });
      detail = {
        ...project,
        id: "44444444-4444-4444-8444-444444444444",
        name,
        description,
        revision: 1,
        updated_at: timestamp,
        resources: []
      };
      return { ...detail, conversation_count: 0 };
    },
    conversations: async () => ({ items: [conversation] }),
    documents: async () => ({ documents: [source] }),
    linkProjectResource: async (id, type, resourceId, revision) => {
      calls.links.push({ projectId: id, type, resourceId, revision });
      detail = {
        ...detail,
        revision: detail.revision + 1,
        updated_at: "2026-11-07T11:00:00Z",
        resources: [
          ...detail.resources,
          {
            resource_type: type,
            resource_id: resourceId,
            title: type === "conversation" ? conversation.title : source.filename
          }
        ]
      };
      return { ...detail, resources: [...detail.resources] };
    },
    unlinkProjectResource: async (_id, type, resourceId) => {
      calls.unlinks.push({ type, resourceId });
      detail = {
        ...detail,
        revision: detail.revision + 1,
        resources: detail.resources.filter(
          (item) => item.resource_id !== resourceId
        )
      };
      return { ...detail, resources: [...detail.resources] };
    },
    deleteProject: async (id, revision) => {
      calls.deletions.push({ projectId: id, revision });
      projectExists = false;
      return {
        message: "Project deleted. Its conversations and files are preserved."
      };
    }
  };
  return { client, calls };
}
async function mount(run, onCreateModeChange) {
  const data = fixture();
  let tree;
  try {
    await act(async () => {
      tree = create(
        /* @__PURE__ */ jsx7(
          ProjectWorkspace,
          {
            client: data.client,
            onCreateModeChange
          }
        )
      );
    });
    await run(tree, data);
  } finally {
    if (tree) await act(async () => tree.unmount());
  }
}
function hasClass(node, token) {
  return typeof node.props.className === "string" && node.props.className.split(/\s+/).includes(token);
}
function findAllByClass(root, token) {
  return root.findAll((node) => hasClass(node, token));
}
function findByClass(root, token) {
  return root.find((node) => hasClass(node, token));
}
test("Projects entry opens the project dashboard and creation is an explicit action", async () => {
  const createModes = [];
  await mount(
    async (tree) => {
      assert.ok(
        tree.root.findAllByType("h1").some((item) => item.children.includes("Projects"))
      );
      assert.equal(findAllByClass(tree.root, "rukh-project-card").length, 1);
      assert.ok(tree.root.findByProps({ "aria-label": "Search projects" }));
      assert.equal(
        findAllByClass(tree.root, "rukh-project-create-form").length,
        0
      );
      const createButton = tree.root.findAllByType("button").find((item) => item.children.join("") === "+ New project");
      assert.ok(createButton);
      await act(async () => createButton.props.onClick());
      assert.equal(
        findByClass(tree.root, "rukh-project-create-page").props["aria-label"],
        "New project form"
      );
      const cancel = tree.root.findAllByType("button").find((item) => item.children.join("") === "Cancel");
      assert.ok(cancel);
      await act(async () => cancel.props.onClick());
      assert.equal(
        findAllByClass(tree.root, "rukh-project-create-form").length,
        0
      );
      assert.equal(findAllByClass(tree.root, "rukh-project-card").length, 1);
    },
    (value) => createModes.push(value)
  );
  assert.ok(createModes.includes(true));
  assert.equal(createModes[createModes.length - 1], false);
});
test("Projects home searches real project records and opens the project workspace", async () => {
  await mount(async (tree) => {
    assert.equal(findAllByClass(tree.root, "rukh-project-card").length, 1);
    assert.equal(
      findByClass(tree.root, "rukh-project-card-meta").children.join(""),
      "1 chat \xB7 Updated today"
    );
    await act(async () => {
      tree.root.findByProps({ "aria-label": "Search projects" }).props.onChange({ target: { value: "missing" } });
    });
    assert.equal(findAllByClass(tree.root, "rukh-project-card").length, 0);
    await act(async () => {
      tree.root.findByProps({ "aria-label": "Search projects" }).props.onChange({ target: { value: "research" } });
    });
    const card = findByClass(tree.root, "rukh-project-card");
    await act(async () => card.props.onClick());
    assert.equal(
      tree.root.findByProps({ role: "tablist" }).props["aria-label"],
      "Project sections"
    );
    assert.ok(
      tree.root.findAllByProps({ role: "tab" }).some((item) => item.children.includes("Chats"))
    );
    assert.ok(
      tree.root.findAllByProps({ role: "tab" }).some((item) => item.children.includes("Files"))
    );
    assert.ok(
      tree.root.findAllByType("a").some(
        (item) => String(item.props.href).includes("project=" + projectId)
      )
    );
  });
});
test("New project opens the dedicated reference form and saves its instructions", async () => {
  const createModes = [];
  await mount(
    async (tree, data) => {
      const trigger = tree.root.findAllByType("button").find((item) => item.children.join("") === "+ New project");
      assert.ok(trigger);
      await act(async () => trigger.props.onClick());
      assert.equal(
        findByClass(tree.root, "rukh-project-create-page").props["aria-label"],
        "New project form"
      );
      assert.equal(
        findAllByClass(tree.root, "rukh-project-dialog-backdrop").length,
        0
      );
      assert.equal(
        tree.root.findByProps({ id: "rukh-project-create-title" }).children.join(""),
        "Create a project"
      );
      assert.ok(
        tree.root.findByProps({ id: "rukh-project-create-description" }).children.join("").includes("Keep related chats and files together.")
      );
      await act(async () => {
        tree.root.findByProps({ "aria-label": "Project name" }).props.onChange({ target: { value: "Rukh launch" } });
        tree.root.findByProps({ "aria-label": "Project instructions" }).props.onChange({
          target: { value: "Use concise Bangla-first project updates." }
        });
      });
      const form = findByClass(tree.root, "rukh-project-create-form");
      await act(async () => form.props.onSubmit({ preventDefault() {
      } }));
      assert.deepEqual(
        data.calls.creates.map(({ name, description }) => ({
          name,
          description
        })),
        [
          {
            name: "Rukh launch",
            description: "Use concise Bangla-first project updates."
          }
        ]
      );
      assert.ok(
        tree.root.findAllByType("h1").some((item) => item.children.includes("Rukh launch"))
      );
    },
    (value) => createModes.push(value)
  );
  assert.ok(createModes.includes(true));
  assert.equal(createModes[createModes.length - 1], false);
});
test("a disabled Projects backend does not show a misleading create-project empty state", async () => {
  const client = {
    projects: async () => {
      throw new Error("Projects are not available in this workspace yet.");
    }
  };
  let tree;
  try {
    await act(async () => {
      tree = create(/* @__PURE__ */ jsx7(ProjectWorkspace, { client }));
    });
    assert.ok(tree.root.findAllByProps({ role: "alert" }).length > 0);
    assert.equal(
      tree.root.findAllByType("button").some((item) => item.children.join("") === "Create your first project"),
      false
    );
    const createButton = tree.root.findAllByType("button").find((item) => item.children.join("") === "+ New project");
    assert.equal(createButton?.props.disabled, true);
  } finally {
    if (tree) await act(async () => tree.unmount());
  }
});
test("project deletion is confirmed, revision-bound, and preserves conversations and files", async () => {
  await mount(async (tree, data) => {
    const card = findByClass(tree.root, "rukh-project-card");
    await act(async () => card.props.onClick());
    const trigger = tree.root.findByProps({
      "aria-label": "Delete project Research desk"
    });
    await act(async () => trigger.props.onClick());
    assert.equal(
      tree.root.findByProps({ role: "alertdialog" }).props["aria-describedby"],
      "rukh-project-delete-description"
    );
    assert.ok(
      tree.root.findByProps({ id: "rukh-project-delete-description" }).children.join("").includes("conversations and files will remain")
    );
    const cancel = tree.root.findAllByType("button").find((item) => item.children.join("") === "Cancel");
    assert.ok(cancel);
    await act(async () => cancel.props.onClick());
    assert.deepEqual(data.calls.deletions, []);
    assert.ok(
      tree.root.findAllByType("h1").some((item) => item.children.includes("Research desk"))
    );
    await act(
      async () => tree.root.findByProps({ "aria-label": "Delete project Research desk" }).props.onClick()
    );
    await act(
      async () => tree.root.findByProps({ "aria-label": "Confirm delete project" }).props.onClick()
    );
    assert.deepEqual(data.calls.deletions, [{ projectId, revision: 1 }]);
    assert.equal(findAllByClass(tree.root, "rukh-project-card").length, 0);
    assert.ok(
      tree.root.findAllByProps({ role: "status" }).some(
        (item) => item.children.join("").includes("conversations and files are preserved")
      )
    );
  });
});
test("a project can link an existing conversation using the owner-scoped project API", async () => {
  await mount(async (tree, data) => {
    const card = findByClass(tree.root, "rukh-project-card");
    await act(async () => card.props.onClick());
    await act(async () => {
      tree.root.findByProps({ id: "rukh-project-link-select" }).props.onChange({
        target: { value: "conversation:" + conversationId }
      });
    });
    const add = tree.root.findAllByType("button").find((item) => item.children.join("") === "Add to project");
    assert.ok(add);
    await act(async () => add.props.onClick());
    assert.deepEqual(data.calls.links, [
      {
        projectId,
        type: "conversation",
        resourceId: conversationId,
        revision: 1
      }
    ]);
    assert.ok(
      tree.root.findAllByType("a").some((item) => item.children.includes(conversation.title))
    );
  });
});
test("the Files tab exposes the real project upload control", async () => {
  await mount(async (tree) => {
    const card = findByClass(tree.root, "rukh-project-card");
    await act(async () => card.props.onClick());
    const filesTab = tree.root.findAllByProps({ role: "tab" }).find((item) => item.children.includes("Files"));
    assert.ok(filesTab);
    await act(async () => filesTab.props.onClick());
    assert.equal(
      tree.root.findByProps({ "aria-label": "Upload project file" }).props.accept,
      ".txt,.docx,.pdf"
    );
  });
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL1Byb2plY3RXb3Jrc3BhY2UudGVzdC50c3giLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL1Byb2plY3RXb3Jrc3BhY2UudHN4IiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLXVpL3NyYy9Xb3Jrc3BhY2VOYXZpZ2F0aW9uSWNvbi50c3giLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL2ZlYXR1cmVzL3Byb2plY3RzL1Byb2plY3REZXRhaWxQYW5lbC50c3giLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2J1dHRvbi9CdXR0b24ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvdXNlLWJ1dHRvbi91c2VCdXR0b24ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AZmxvYXRpbmctdWkvdXRpbHMvZGlzdC9mbG9hdGluZy11aS51dGlscy5kb20ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy9zYWZlUmVhY3QubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy91c2VSZWZXaXRoSW5pdC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvY3JlYXRlTG9nT25jZS5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL2Vycm9yLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvbWVyZ2VPYmplY3RzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvbWVyZ2UtcHJvcHMvbWVyZ2VQcm9wcy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL2Zvcm1hdEVycm9yTWVzc2FnZS5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy9jb21wb3NpdGUvcm9vdC9Db21wb3NpdGVSb290Q29udGV4dC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L3V0aWxzL3VzZUZvY3VzYWJsZVdoZW5EaXNhYmxlZC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL293bmVyLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvdXRpbHMvZGlzcGF0Y2hDbGlja1dpdGhNb2RpZmllcnMubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvdXNlUmVuZGVyRWxlbWVudC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL3VzZU1lcmdlZFJlZnMubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy9nZXRSZWFjdEVsZW1lbnRSZWYubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy9yZWFjdFZlcnNpb24ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy93YXJuLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvZW1wdHkubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvZ2V0U3RhdGVBdHRyaWJ1dGVzUHJvcHMubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC91dGlscy9yZXNvbHZlQ2xhc3NOYW1lLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvdXRpbHMvcmVzb2x2ZVN0eWxlLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvY2xzeC9kaXN0L2Nsc3gubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9jbGFzcy12YXJpYW5jZS1hdXRob3JpdHkvZGlzdC9pbmRleC5tanMiLCAiLi4vLi4vLi4vcGFja2FnZXMvZGVzaWduLXN5c3RlbS9zcmMvY29tcG9uZW50cy91aS9idXR0b24udHN4IiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL3V0aWxzLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL2NsYXNzLWdyb3VwLXV0aWxzLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL2xydS1jYWNoZS50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9wYXJzZS1jbGFzcy1uYW1lLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL3NvcnQtbW9kaWZpZXJzLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL2NvbmZpZy11dGlscy50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9tZXJnZS1jbGFzc2xpc3QudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvdHctam9pbi50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9jcmVhdGUtdGFpbHdpbmQtbWVyZ2UudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvZnJvbS10aGVtZS50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi92YWxpZGF0b3JzLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL2RlZmF1bHQtY29uZmlnLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL21lcmdlLWNvbmZpZ3MudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvZXh0ZW5kLXRhaWx3aW5kLW1lcmdlLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL3R3LW1lcmdlLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Rlc2lnbi1zeXN0ZW0vc3JjL3V0aWxzL2NuLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnB1dC9JbnB1dC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ZpZWxkL2luZGV4LnBhcnRzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGQvcm9vdC9GaWVsZFJvb3QubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvZmllbGQtcm9vdC1jb250ZXh0L0ZpZWxkUm9vdENvbnRleHQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9maWVsZC9jb250cm9sL0ZpZWxkQ29udHJvbERhdGFBdHRyaWJ1dGVzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2ZpZWxkLWNvbnN0YW50cy9jb25zdGFudHMubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9maWVsZHNldC9yb290L0ZpZWxkc2V0Um9vdENvbnRleHQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvZm9ybS1jb250ZXh0L0Zvcm1Db250ZXh0Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci9MYWJlbGFibGVQcm92aWRlci5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL3VzZUlkLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvdXNlRm9yY2VkUmVyZW5kZXJpbmcubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvdXNlQmFzZVVpSWQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL0xhYmVsYWJsZUNvbnRleHQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL3VzZUxhYmVsYWJsZUlkLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvc2hhZG93RG9tLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL1RyYW5zaXRpb25TdGF0dXNEYXRhQXR0cmlidXRlcy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy9zdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvdXRpbHMvdXNlUmVnaXN0ZXJlZExhYmVsSWQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL3VzZUxhYmVsLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGQvcm9vdC91c2VGaWVsZFZhbGlkYXRpb24ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy91c2VPbk1vdW50Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvdXNlVGltZW91dC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ZpZWxkL3V0aWxzL2dldENvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvZmllbGQtcmVnaXN0ZXItY29udHJvbC91c2VGaWVsZENvbnRyb2xSZWdpc3RyYXRpb24ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9maWVsZC9sYWJlbC9GaWVsZExhYmVsLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGQvaXRlbS9GaWVsZEl0ZW1Db250ZXh0Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGQvZXJyb3IvRmllbGRFcnJvci5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy91c2VPcGVuQ2hhbmdlQ29tcGxldGUubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvdXNlQW5pbWF0aW9uc0ZpbmlzaGVkLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvdXNlQW5pbWF0aW9uRnJhbWUubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC91dGlscy9yZXNvbHZlUmVmLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvdXRpbHMvZ2V0RmluaXRlQW5pbWF0aW9ucy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy91c2VUcmFuc2l0aW9uU3RhdHVzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGQvZGVzY3JpcHRpb24vRmllbGREZXNjcmlwdGlvbi5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ZpZWxkL2NvbnRyb2wvRmllbGRDb250cm9sLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2ZpZWxkLXJvb3QtY29udGV4dC91c2VTZXRGaWVsZEZvY3VzZWQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvZmllbGQtcmVnaXN0ZXItY29udHJvbC91c2VSZWdpc3RlckZpZWxkQ29udHJvbC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy91c2VWYWx1ZUNoYW5nZWQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvY3JlYXRlQmFzZVVJRXZlbnREZXRhaWxzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL3JlYXNvbi1wYXJ0cy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ZpZWxkL3ZhbGlkaXR5L0ZpZWxkVmFsaWRpdHkubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9maWVsZC9pdGVtL0ZpZWxkSXRlbS5tanMiLCAiLi4vLi4vLi4vcGFja2FnZXMvZGVzaWduLXN5c3RlbS9zcmMvY29tcG9uZW50cy91aS9pbnB1dC50c3giLCAiLi4vLi4vLi4vcGFja2FnZXMvZGVzaWduLXN5c3RlbS9zcmMvY29tcG9uZW50cy9jb21tb24vRXJyb3JTdGF0ZS50c3giLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL3VpQ2xhc3Nlcy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IGFzc2VydCBmcm9tIFwibm9kZTphc3NlcnQvc3RyaWN0XCI7XG5pbXBvcnQgdGVzdCBmcm9tIFwibm9kZTp0ZXN0XCI7XG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgeyBhY3QsIGNyZWF0ZSwgdHlwZSBSZWFjdFRlc3RSZW5kZXJlciB9IGZyb20gXCJyZWFjdC10ZXN0LXJlbmRlcmVyXCI7XG5pbXBvcnQgUHJvamVjdFdvcmtzcGFjZSBmcm9tIFwiLi9Qcm9qZWN0V29ya3NwYWNlXCI7XG5pbXBvcnQgdHlwZSB7XG4gIENvd29ya2VyQ2xpZW50LFxuICBQcm9qZWN0UmVjb3JkLFxuICBQcm9qZWN0RGV0YWlsLFxuICBDb252ZXJzYXRpb25SZWNvcmQsXG4gIFNvdXJjZURvY3VtZW50LFxufSBmcm9tIFwiQHJ1a2gvY293b3JrZXItY2xpZW50XCI7XG5cbmNvbnN0IHByb2plY3RJZCA9IFwiMTExMTExMTEtMTExMS00MTExLTgxMTEtMTExMTExMTExMTExXCI7XG5jb25zdCBjb252ZXJzYXRpb25JZCA9IFwiMjIyMjIyMjItMjIyMi00MjIyLTgyMjItMjIyMjIyMjIyMjIyXCI7XG5jb25zdCBmaWxlSWQgPSBcIjMzMzMzMzMzLTMzMzMtNDMzMy04MzMzLTMzMzMzMzMzMzMzM1wiO1xuY29uc3QgdGltZXN0YW1wID0gbmV3IERhdGUoKS50b0lTT1N0cmluZygpO1xuY29uc3QgcHJvamVjdDogUHJvamVjdFJlY29yZCA9IHtcbiAgaWQ6IHByb2plY3RJZCxcbiAgbmFtZTogXCJSZXNlYXJjaCBkZXNrXCIsXG4gIGRlc2NyaXB0aW9uOiBcIlJlc2VhcmNoIG5vdGVzIGFuZCBzb3VyY2UgbWF0ZXJpYWwuXCIsXG4gIHJldmlzaW9uOiAxLFxuICBjcmVhdGVkX2F0OiB0aW1lc3RhbXAsXG4gIHVwZGF0ZWRfYXQ6IHRpbWVzdGFtcCxcbiAgY29udmVyc2F0aW9uX2NvdW50OiAxLFxufTtcbmNvbnN0IGNvbnZlcnNhdGlvbjogQ29udmVyc2F0aW9uUmVjb3JkID0ge1xuICBpZDogY29udmVyc2F0aW9uSWQsXG4gIHRpdGxlOiBcIk1hcmtldCByZXNlYXJjaCBicmllZlwiLFxuICBtZXNzYWdlX3NlcXVlbmNlOiAxLFxuICBjcmVhdGVkX2F0OiB0aW1lc3RhbXAsXG4gIHVwZGF0ZWRfYXQ6IHRpbWVzdGFtcCxcbn07XG5jb25zdCBzb3VyY2U6IFNvdXJjZURvY3VtZW50ID0ge1xuICBpZDogZmlsZUlkLFxuICBmaWxlbmFtZTogXCJyZXNlYXJjaC5wZGZcIixcbiAgc3RhdGU6IFwidXBsb2FkZWRcIixcbiAgYnl0ZV9zaXplOiAyMDQ4LFxufTtcblxuZnVuY3Rpb24gZml4dHVyZSgpIHtcbiAgbGV0IGRldGFpbDogUHJvamVjdERldGFpbCA9IHsgLi4ucHJvamVjdCwgcmVzb3VyY2VzOiBbXSB9O1xuICBsZXQgcHJvamVjdEV4aXN0cyA9IHRydWU7XG4gIGNvbnN0IGNhbGxzID0ge1xuICAgIGxpbmtzOiBbXSBhcyB7XG4gICAgICBwcm9qZWN0SWQ6IHN0cmluZztcbiAgICAgIHR5cGU6IFwiY29udmVyc2F0aW9uXCIgfCBcImRvY3VtZW50XCI7XG4gICAgICByZXNvdXJjZUlkOiBzdHJpbmc7XG4gICAgICByZXZpc2lvbjogbnVtYmVyO1xuICAgIH1bXSxcbiAgICB1bmxpbmtzOiBbXSBhcyB7IHR5cGU6IFwiY29udmVyc2F0aW9uXCIgfCBcImRvY3VtZW50XCI7IHJlc291cmNlSWQ6IHN0cmluZyB9W10sXG4gICAgZGVsZXRpb25zOiBbXSBhcyB7IHByb2plY3RJZDogc3RyaW5nOyByZXZpc2lvbjogbnVtYmVyIH1bXSxcbiAgICBjcmVhdGVzOiBbXSBhcyB7IG5hbWU6IHN0cmluZzsgZGVzY3JpcHRpb246IHN0cmluZzsga2V5OiBzdHJpbmcgfVtdLFxuICB9O1xuICBjb25zdCBjbGllbnQgPSB7XG4gICAgcHJvamVjdHM6IGFzeW5jICgpID0+ICh7IGl0ZW1zOiBwcm9qZWN0RXhpc3RzID8gW3Byb2plY3RdIDogW10gfSksXG4gICAgcHJvamVjdDogYXN5bmMgKCkgPT4gKHsgLi4uZGV0YWlsLCByZXNvdXJjZXM6IFsuLi5kZXRhaWwucmVzb3VyY2VzXSB9KSxcbiAgICBjcmVhdGVQcm9qZWN0OiBhc3luYyAobmFtZTogc3RyaW5nLCBkZXNjcmlwdGlvbjogc3RyaW5nLCBrZXk6IHN0cmluZykgPT4ge1xuICAgICAgY2FsbHMuY3JlYXRlcy5wdXNoKHsgbmFtZSwgZGVzY3JpcHRpb24sIGtleSB9KTtcbiAgICAgIGRldGFpbCA9IHtcbiAgICAgICAgLi4ucHJvamVjdCxcbiAgICAgICAgaWQ6IFwiNDQ0NDQ0NDQtNDQ0NC00NDQ0LTg0NDQtNDQ0NDQ0NDQ0NDQ0XCIsXG4gICAgICAgIG5hbWUsXG4gICAgICAgIGRlc2NyaXB0aW9uLFxuICAgICAgICByZXZpc2lvbjogMSxcbiAgICAgICAgdXBkYXRlZF9hdDogdGltZXN0YW1wLFxuICAgICAgICByZXNvdXJjZXM6IFtdLFxuICAgICAgfTtcbiAgICAgIHJldHVybiB7IC4uLmRldGFpbCwgY29udmVyc2F0aW9uX2NvdW50OiAwIH07XG4gICAgfSxcbiAgICBjb252ZXJzYXRpb25zOiBhc3luYyAoKSA9PiAoeyBpdGVtczogW2NvbnZlcnNhdGlvbl0gfSksXG4gICAgZG9jdW1lbnRzOiBhc3luYyAoKSA9PiAoeyBkb2N1bWVudHM6IFtzb3VyY2VdIH0pLFxuICAgIGxpbmtQcm9qZWN0UmVzb3VyY2U6IGFzeW5jIChcbiAgICAgIGlkOiBzdHJpbmcsXG4gICAgICB0eXBlOiBcImNvbnZlcnNhdGlvblwiIHwgXCJkb2N1bWVudFwiLFxuICAgICAgcmVzb3VyY2VJZDogc3RyaW5nLFxuICAgICAgcmV2aXNpb246IG51bWJlcixcbiAgICApID0+IHtcbiAgICAgIGNhbGxzLmxpbmtzLnB1c2goeyBwcm9qZWN0SWQ6IGlkLCB0eXBlLCByZXNvdXJjZUlkLCByZXZpc2lvbiB9KTtcbiAgICAgIGRldGFpbCA9IHtcbiAgICAgICAgLi4uZGV0YWlsLFxuICAgICAgICByZXZpc2lvbjogZGV0YWlsLnJldmlzaW9uICsgMSxcbiAgICAgICAgdXBkYXRlZF9hdDogXCIyMDI2LTExLTA3VDExOjAwOjAwWlwiLFxuICAgICAgICByZXNvdXJjZXM6IFtcbiAgICAgICAgICAuLi5kZXRhaWwucmVzb3VyY2VzLFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIHJlc291cmNlX3R5cGU6IHR5cGUsXG4gICAgICAgICAgICByZXNvdXJjZV9pZDogcmVzb3VyY2VJZCxcbiAgICAgICAgICAgIHRpdGxlOlxuICAgICAgICAgICAgICB0eXBlID09PSBcImNvbnZlcnNhdGlvblwiID8gY29udmVyc2F0aW9uLnRpdGxlIDogc291cmNlLmZpbGVuYW1lLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9O1xuICAgICAgcmV0dXJuIHsgLi4uZGV0YWlsLCByZXNvdXJjZXM6IFsuLi5kZXRhaWwucmVzb3VyY2VzXSB9O1xuICAgIH0sXG4gICAgdW5saW5rUHJvamVjdFJlc291cmNlOiBhc3luYyAoXG4gICAgICBfaWQ6IHN0cmluZyxcbiAgICAgIHR5cGU6IFwiY29udmVyc2F0aW9uXCIgfCBcImRvY3VtZW50XCIsXG4gICAgICByZXNvdXJjZUlkOiBzdHJpbmcsXG4gICAgKSA9PiB7XG4gICAgICBjYWxscy51bmxpbmtzLnB1c2goeyB0eXBlLCByZXNvdXJjZUlkIH0pO1xuICAgICAgZGV0YWlsID0ge1xuICAgICAgICAuLi5kZXRhaWwsXG4gICAgICAgIHJldmlzaW9uOiBkZXRhaWwucmV2aXNpb24gKyAxLFxuICAgICAgICByZXNvdXJjZXM6IGRldGFpbC5yZXNvdXJjZXMuZmlsdGVyKFxuICAgICAgICAgIChpdGVtKSA9PiBpdGVtLnJlc291cmNlX2lkICE9PSByZXNvdXJjZUlkLFxuICAgICAgICApLFxuICAgICAgfTtcbiAgICAgIHJldHVybiB7IC4uLmRldGFpbCwgcmVzb3VyY2VzOiBbLi4uZGV0YWlsLnJlc291cmNlc10gfTtcbiAgICB9LFxuICAgIGRlbGV0ZVByb2plY3Q6IGFzeW5jIChpZDogc3RyaW5nLCByZXZpc2lvbjogbnVtYmVyKSA9PiB7XG4gICAgICBjYWxscy5kZWxldGlvbnMucHVzaCh7IHByb2plY3RJZDogaWQsIHJldmlzaW9uIH0pO1xuICAgICAgcHJvamVjdEV4aXN0cyA9IGZhbHNlO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgbWVzc2FnZTogXCJQcm9qZWN0IGRlbGV0ZWQuIEl0cyBjb252ZXJzYXRpb25zIGFuZCBmaWxlcyBhcmUgcHJlc2VydmVkLlwiLFxuICAgICAgfTtcbiAgICB9LFxuICB9IGFzIHVua25vd24gYXMgQ293b3JrZXJDbGllbnQ7XG4gIHJldHVybiB7IGNsaWVudCwgY2FsbHMgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gbW91bnQoXG4gIHJ1bjogKFxuICAgIHRyZWU6IFJlYWN0VGVzdFJlbmRlcmVyLFxuICAgIGRhdGE6IFJldHVyblR5cGU8dHlwZW9mIGZpeHR1cmU+LFxuICApID0+IFByb21pc2U8dm9pZD4sXG4gIG9uQ3JlYXRlTW9kZUNoYW5nZT86IChjcmVhdGluZzogYm9vbGVhbikgPT4gdm9pZCxcbikge1xuICBjb25zdCBkYXRhID0gZml4dHVyZSgpO1xuICBsZXQgdHJlZSE6IFJlYWN0VGVzdFJlbmRlcmVyO1xuICB0cnkge1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICB0cmVlID0gY3JlYXRlKFxuICAgICAgICA8UHJvamVjdFdvcmtzcGFjZVxuICAgICAgICAgIGNsaWVudD17ZGF0YS5jbGllbnR9XG4gICAgICAgICAgb25DcmVhdGVNb2RlQ2hhbmdlPXtvbkNyZWF0ZU1vZGVDaGFuZ2V9XG4gICAgICAgIC8+LFxuICAgICAgKTtcbiAgICB9KTtcbiAgICBhd2FpdCBydW4odHJlZSwgZGF0YSk7XG4gIH0gZmluYWxseSB7XG4gICAgaWYgKHRyZWUpIGF3YWl0IGFjdChhc3luYyAoKSA9PiB0cmVlLnVubW91bnQoKSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gaGFzQ2xhc3Mobm9kZTogUmVhY3RUZXN0SW5zdGFuY2UsIHRva2VuOiBzdHJpbmcpIHtcbiAgcmV0dXJuIChcbiAgICB0eXBlb2Ygbm9kZS5wcm9wcy5jbGFzc05hbWUgPT09IFwic3RyaW5nXCIgJiZcbiAgICBub2RlLnByb3BzLmNsYXNzTmFtZS5zcGxpdCgvXFxzKy8pLmluY2x1ZGVzKHRva2VuKVxuICApO1xufVxuZnVuY3Rpb24gZmluZEFsbEJ5Q2xhc3Mocm9vdDogUmVhY3RUZXN0SW5zdGFuY2UsIHRva2VuOiBzdHJpbmcpIHtcbiAgcmV0dXJuIHJvb3QuZmluZEFsbCgobm9kZSkgPT4gaGFzQ2xhc3Mobm9kZSwgdG9rZW4pKTtcbn1cbmZ1bmN0aW9uIGZpbmRCeUNsYXNzKHJvb3Q6IFJlYWN0VGVzdEluc3RhbmNlLCB0b2tlbjogc3RyaW5nKSB7XG4gIHJldHVybiByb290LmZpbmQoKG5vZGUpID0+IGhhc0NsYXNzKG5vZGUsIHRva2VuKSk7XG59XG5cbnRlc3QoXCJQcm9qZWN0cyBlbnRyeSBvcGVucyB0aGUgcHJvamVjdCBkYXNoYm9hcmQgYW5kIGNyZWF0aW9uIGlzIGFuIGV4cGxpY2l0IGFjdGlvblwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IGNyZWF0ZU1vZGVzOiBib29sZWFuW10gPSBbXTtcbiAgYXdhaXQgbW91bnQoXG4gICAgYXN5bmMgKHRyZWUpID0+IHtcbiAgICAgIGFzc2VydC5vayhcbiAgICAgICAgdHJlZS5yb290XG4gICAgICAgICAgLmZpbmRBbGxCeVR5cGUoXCJoMVwiKVxuICAgICAgICAgIC5zb21lKChpdGVtKSA9PiBpdGVtLmNoaWxkcmVuLmluY2x1ZGVzKFwiUHJvamVjdHNcIikpLFxuICAgICAgKTtcbiAgICAgIGFzc2VydC5lcXVhbChmaW5kQWxsQnlDbGFzcyh0cmVlLnJvb3QsIFwicnVraC1wcm9qZWN0LWNhcmRcIikubGVuZ3RoLCAxKTtcbiAgICAgIGFzc2VydC5vayh0cmVlLnJvb3QuZmluZEJ5UHJvcHMoeyBcImFyaWEtbGFiZWxcIjogXCJTZWFyY2ggcHJvamVjdHNcIiB9KSk7XG4gICAgICBhc3NlcnQuZXF1YWwoXG4gICAgICAgIGZpbmRBbGxCeUNsYXNzKHRyZWUucm9vdCwgXCJydWtoLXByb2plY3QtY3JlYXRlLWZvcm1cIikubGVuZ3RoLFxuICAgICAgICAwLFxuICAgICAgKTtcblxuICAgICAgY29uc3QgY3JlYXRlQnV0dG9uID0gdHJlZS5yb290XG4gICAgICAgIC5maW5kQWxsQnlUeXBlKFwiYnV0dG9uXCIpXG4gICAgICAgIC5maW5kKChpdGVtKSA9PiBpdGVtLmNoaWxkcmVuLmpvaW4oXCJcIikgPT09IFwiKyBOZXcgcHJvamVjdFwiKTtcbiAgICAgIGFzc2VydC5vayhjcmVhdGVCdXR0b24pO1xuICAgICAgYXdhaXQgYWN0KGFzeW5jICgpID0+IGNyZWF0ZUJ1dHRvbiEucHJvcHMub25DbGljaygpKTtcbiAgICAgIGFzc2VydC5lcXVhbChcbiAgICAgICAgZmluZEJ5Q2xhc3ModHJlZS5yb290LCBcInJ1a2gtcHJvamVjdC1jcmVhdGUtcGFnZVwiKS5wcm9wc1tcImFyaWEtbGFiZWxcIl0sXG4gICAgICAgIFwiTmV3IHByb2plY3QgZm9ybVwiLFxuICAgICAgKTtcblxuICAgICAgY29uc3QgY2FuY2VsID0gdHJlZS5yb290XG4gICAgICAgIC5maW5kQWxsQnlUeXBlKFwiYnV0dG9uXCIpXG4gICAgICAgIC5maW5kKChpdGVtKSA9PiBpdGVtLmNoaWxkcmVuLmpvaW4oXCJcIikgPT09IFwiQ2FuY2VsXCIpO1xuICAgICAgYXNzZXJ0Lm9rKGNhbmNlbCk7XG4gICAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4gY2FuY2VsIS5wcm9wcy5vbkNsaWNrKCkpO1xuICAgICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgICBmaW5kQWxsQnlDbGFzcyh0cmVlLnJvb3QsIFwicnVraC1wcm9qZWN0LWNyZWF0ZS1mb3JtXCIpLmxlbmd0aCxcbiAgICAgICAgMCxcbiAgICAgICk7XG4gICAgICBhc3NlcnQuZXF1YWwoZmluZEFsbEJ5Q2xhc3ModHJlZS5yb290LCBcInJ1a2gtcHJvamVjdC1jYXJkXCIpLmxlbmd0aCwgMSk7XG4gICAgfSxcbiAgICAodmFsdWUpID0+IGNyZWF0ZU1vZGVzLnB1c2godmFsdWUpLFxuICApO1xuICBhc3NlcnQub2soY3JlYXRlTW9kZXMuaW5jbHVkZXModHJ1ZSkpO1xuICBhc3NlcnQuZXF1YWwoY3JlYXRlTW9kZXNbY3JlYXRlTW9kZXMubGVuZ3RoIC0gMV0sIGZhbHNlKTtcbn0pO1xuXG50ZXN0KFwiUHJvamVjdHMgaG9tZSBzZWFyY2hlcyByZWFsIHByb2plY3QgcmVjb3JkcyBhbmQgb3BlbnMgdGhlIHByb2plY3Qgd29ya3NwYWNlXCIsIGFzeW5jICgpID0+IHtcbiAgYXdhaXQgbW91bnQoYXN5bmMgKHRyZWUpID0+IHtcbiAgICBhc3NlcnQuZXF1YWwoZmluZEFsbEJ5Q2xhc3ModHJlZS5yb290LCBcInJ1a2gtcHJvamVjdC1jYXJkXCIpLmxlbmd0aCwgMSk7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgZmluZEJ5Q2xhc3ModHJlZS5yb290LCBcInJ1a2gtcHJvamVjdC1jYXJkLW1ldGFcIikuY2hpbGRyZW4uam9pbihcIlwiKSxcbiAgICAgIFwiMSBjaGF0IFx1MDBCNyBVcGRhdGVkIHRvZGF5XCIsXG4gICAgKTtcbiAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJlZS5yb290XG4gICAgICAgIC5maW5kQnlQcm9wcyh7IFwiYXJpYS1sYWJlbFwiOiBcIlNlYXJjaCBwcm9qZWN0c1wiIH0pXG4gICAgICAgIC5wcm9wcy5vbkNoYW5nZSh7IHRhcmdldDogeyB2YWx1ZTogXCJtaXNzaW5nXCIgfSB9KTtcbiAgICB9KTtcbiAgICBhc3NlcnQuZXF1YWwoZmluZEFsbEJ5Q2xhc3ModHJlZS5yb290LCBcInJ1a2gtcHJvamVjdC1jYXJkXCIpLmxlbmd0aCwgMCk7XG4gICAgYXdhaXQgYWN0KGFzeW5jICgpID0+IHtcbiAgICAgIHRyZWUucm9vdFxuICAgICAgICAuZmluZEJ5UHJvcHMoeyBcImFyaWEtbGFiZWxcIjogXCJTZWFyY2ggcHJvamVjdHNcIiB9KVxuICAgICAgICAucHJvcHMub25DaGFuZ2UoeyB0YXJnZXQ6IHsgdmFsdWU6IFwicmVzZWFyY2hcIiB9IH0pO1xuICAgIH0pO1xuICAgIGNvbnN0IGNhcmQgPSBmaW5kQnlDbGFzcyh0cmVlLnJvb3QsIFwicnVraC1wcm9qZWN0LWNhcmRcIik7XG4gICAgYXdhaXQgYWN0KGFzeW5jICgpID0+IGNhcmQucHJvcHMub25DbGljaygpKTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICB0cmVlLnJvb3QuZmluZEJ5UHJvcHMoeyByb2xlOiBcInRhYmxpc3RcIiB9KS5wcm9wc1tcImFyaWEtbGFiZWxcIl0sXG4gICAgICBcIlByb2plY3Qgc2VjdGlvbnNcIixcbiAgICApO1xuICAgIGFzc2VydC5vayhcbiAgICAgIHRyZWUucm9vdFxuICAgICAgICAuZmluZEFsbEJ5UHJvcHMoeyByb2xlOiBcInRhYlwiIH0pXG4gICAgICAgIC5zb21lKChpdGVtKSA9PiBpdGVtLmNoaWxkcmVuLmluY2x1ZGVzKFwiQ2hhdHNcIikpLFxuICAgICk7XG4gICAgYXNzZXJ0Lm9rKFxuICAgICAgdHJlZS5yb290XG4gICAgICAgIC5maW5kQWxsQnlQcm9wcyh7IHJvbGU6IFwidGFiXCIgfSlcbiAgICAgICAgLnNvbWUoKGl0ZW0pID0+IGl0ZW0uY2hpbGRyZW4uaW5jbHVkZXMoXCJGaWxlc1wiKSksXG4gICAgKTtcbiAgICBhc3NlcnQub2soXG4gICAgICB0cmVlLnJvb3RcbiAgICAgICAgLmZpbmRBbGxCeVR5cGUoXCJhXCIpXG4gICAgICAgIC5zb21lKChpdGVtKSA9PlxuICAgICAgICAgIFN0cmluZyhpdGVtLnByb3BzLmhyZWYpLmluY2x1ZGVzKFwicHJvamVjdD1cIiArIHByb2plY3RJZCksXG4gICAgICAgICksXG4gICAgKTtcbiAgfSk7XG59KTtcblxudGVzdChcIk5ldyBwcm9qZWN0IG9wZW5zIHRoZSBkZWRpY2F0ZWQgcmVmZXJlbmNlIGZvcm0gYW5kIHNhdmVzIGl0cyBpbnN0cnVjdGlvbnNcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBjcmVhdGVNb2RlczogYm9vbGVhbltdID0gW107XG4gIGF3YWl0IG1vdW50KFxuICAgIGFzeW5jICh0cmVlLCBkYXRhKSA9PiB7XG4gICAgICBjb25zdCB0cmlnZ2VyID0gdHJlZS5yb290XG4gICAgICAgIC5maW5kQWxsQnlUeXBlKFwiYnV0dG9uXCIpXG4gICAgICAgIC5maW5kKChpdGVtKSA9PiBpdGVtLmNoaWxkcmVuLmpvaW4oXCJcIikgPT09IFwiKyBOZXcgcHJvamVjdFwiKTtcbiAgICAgIGFzc2VydC5vayh0cmlnZ2VyKTtcbiAgICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB0cmlnZ2VyIS5wcm9wcy5vbkNsaWNrKCkpO1xuXG4gICAgICBhc3NlcnQuZXF1YWwoXG4gICAgICAgIGZpbmRCeUNsYXNzKHRyZWUucm9vdCwgXCJydWtoLXByb2plY3QtY3JlYXRlLXBhZ2VcIikucHJvcHNbXCJhcmlhLWxhYmVsXCJdLFxuICAgICAgICBcIk5ldyBwcm9qZWN0IGZvcm1cIixcbiAgICAgICk7XG4gICAgICBhc3NlcnQuZXF1YWwoXG4gICAgICAgIGZpbmRBbGxCeUNsYXNzKHRyZWUucm9vdCwgXCJydWtoLXByb2plY3QtZGlhbG9nLWJhY2tkcm9wXCIpLmxlbmd0aCxcbiAgICAgICAgMCxcbiAgICAgICk7XG4gICAgICBhc3NlcnQuZXF1YWwoXG4gICAgICAgIHRyZWUucm9vdFxuICAgICAgICAgIC5maW5kQnlQcm9wcyh7IGlkOiBcInJ1a2gtcHJvamVjdC1jcmVhdGUtdGl0bGVcIiB9KVxuICAgICAgICAgIC5jaGlsZHJlbi5qb2luKFwiXCIpLFxuICAgICAgICBcIkNyZWF0ZSBhIHByb2plY3RcIixcbiAgICAgICk7XG4gICAgICBhc3NlcnQub2soXG4gICAgICAgIHRyZWUucm9vdFxuICAgICAgICAgIC5maW5kQnlQcm9wcyh7IGlkOiBcInJ1a2gtcHJvamVjdC1jcmVhdGUtZGVzY3JpcHRpb25cIiB9KVxuICAgICAgICAgIC5jaGlsZHJlbi5qb2luKFwiXCIpXG4gICAgICAgICAgLmluY2x1ZGVzKFwiS2VlcCByZWxhdGVkIGNoYXRzIGFuZCBmaWxlcyB0b2dldGhlci5cIiksXG4gICAgICApO1xuXG4gICAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4ge1xuICAgICAgICB0cmVlLnJvb3RcbiAgICAgICAgICAuZmluZEJ5UHJvcHMoeyBcImFyaWEtbGFiZWxcIjogXCJQcm9qZWN0IG5hbWVcIiB9KVxuICAgICAgICAgIC5wcm9wcy5vbkNoYW5nZSh7IHRhcmdldDogeyB2YWx1ZTogXCJSdWtoIGxhdW5jaFwiIH0gfSk7XG4gICAgICAgIHRyZWUucm9vdFxuICAgICAgICAgIC5maW5kQnlQcm9wcyh7IFwiYXJpYS1sYWJlbFwiOiBcIlByb2plY3QgaW5zdHJ1Y3Rpb25zXCIgfSlcbiAgICAgICAgICAucHJvcHMub25DaGFuZ2Uoe1xuICAgICAgICAgICAgdGFyZ2V0OiB7IHZhbHVlOiBcIlVzZSBjb25jaXNlIEJhbmdsYS1maXJzdCBwcm9qZWN0IHVwZGF0ZXMuXCIgfSxcbiAgICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgY29uc3QgZm9ybSA9IGZpbmRCeUNsYXNzKHRyZWUucm9vdCwgXCJydWtoLXByb2plY3QtY3JlYXRlLWZvcm1cIik7XG4gICAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4gZm9ybS5wcm9wcy5vblN1Ym1pdCh7IHByZXZlbnREZWZhdWx0KCkge30gfSkpO1xuXG4gICAgICBhc3NlcnQuZGVlcEVxdWFsKFxuICAgICAgICBkYXRhLmNhbGxzLmNyZWF0ZXMubWFwKCh7IG5hbWUsIGRlc2NyaXB0aW9uIH0pID0+ICh7XG4gICAgICAgICAgbmFtZSxcbiAgICAgICAgICBkZXNjcmlwdGlvbixcbiAgICAgICAgfSkpLFxuICAgICAgICBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgbmFtZTogXCJSdWtoIGxhdW5jaFwiLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246IFwiVXNlIGNvbmNpc2UgQmFuZ2xhLWZpcnN0IHByb2plY3QgdXBkYXRlcy5cIixcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgKTtcbiAgICAgIGFzc2VydC5vayhcbiAgICAgICAgdHJlZS5yb290XG4gICAgICAgICAgLmZpbmRBbGxCeVR5cGUoXCJoMVwiKVxuICAgICAgICAgIC5zb21lKChpdGVtKSA9PiBpdGVtLmNoaWxkcmVuLmluY2x1ZGVzKFwiUnVraCBsYXVuY2hcIikpLFxuICAgICAgKTtcbiAgICB9LFxuICAgICh2YWx1ZSkgPT4gY3JlYXRlTW9kZXMucHVzaCh2YWx1ZSksXG4gICk7XG4gIGFzc2VydC5vayhjcmVhdGVNb2Rlcy5pbmNsdWRlcyh0cnVlKSk7XG4gIGFzc2VydC5lcXVhbChjcmVhdGVNb2Rlc1tjcmVhdGVNb2Rlcy5sZW5ndGggLSAxXSwgZmFsc2UpO1xufSk7XG5cbnRlc3QoXCJhIGRpc2FibGVkIFByb2plY3RzIGJhY2tlbmQgZG9lcyBub3Qgc2hvdyBhIG1pc2xlYWRpbmcgY3JlYXRlLXByb2plY3QgZW1wdHkgc3RhdGVcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBjbGllbnQgPSB7XG4gICAgcHJvamVjdHM6IGFzeW5jICgpID0+IHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihcIlByb2plY3RzIGFyZSBub3QgYXZhaWxhYmxlIGluIHRoaXMgd29ya3NwYWNlIHlldC5cIik7XG4gICAgfSxcbiAgfSBhcyB1bmtub3duIGFzIENvd29ya2VyQ2xpZW50O1xuICBsZXQgdHJlZSE6IFJlYWN0VGVzdFJlbmRlcmVyO1xuICB0cnkge1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICB0cmVlID0gY3JlYXRlKDxQcm9qZWN0V29ya3NwYWNlIGNsaWVudD17Y2xpZW50fSAvPik7XG4gICAgfSk7XG4gICAgYXNzZXJ0Lm9rKHRyZWUucm9vdC5maW5kQWxsQnlQcm9wcyh7IHJvbGU6IFwiYWxlcnRcIiB9KS5sZW5ndGggPiAwKTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICB0cmVlLnJvb3RcbiAgICAgICAgLmZpbmRBbGxCeVR5cGUoXCJidXR0b25cIilcbiAgICAgICAgLnNvbWUoKGl0ZW0pID0+IGl0ZW0uY2hpbGRyZW4uam9pbihcIlwiKSA9PT0gXCJDcmVhdGUgeW91ciBmaXJzdCBwcm9qZWN0XCIpLFxuICAgICAgZmFsc2UsXG4gICAgKTtcbiAgICBjb25zdCBjcmVhdGVCdXR0b24gPSB0cmVlLnJvb3RcbiAgICAgIC5maW5kQWxsQnlUeXBlKFwiYnV0dG9uXCIpXG4gICAgICAuZmluZCgoaXRlbSkgPT4gaXRlbS5jaGlsZHJlbi5qb2luKFwiXCIpID09PSBcIisgTmV3IHByb2plY3RcIik7XG4gICAgYXNzZXJ0LmVxdWFsKGNyZWF0ZUJ1dHRvbj8ucHJvcHMuZGlzYWJsZWQsIHRydWUpO1xuICB9IGZpbmFsbHkge1xuICAgIGlmICh0cmVlKSBhd2FpdCBhY3QoYXN5bmMgKCkgPT4gdHJlZS51bm1vdW50KCkpO1xuICB9XG59KTtcblxudGVzdChcInByb2plY3QgZGVsZXRpb24gaXMgY29uZmlybWVkLCByZXZpc2lvbi1ib3VuZCwgYW5kIHByZXNlcnZlcyBjb252ZXJzYXRpb25zIGFuZCBmaWxlc1wiLCBhc3luYyAoKSA9PiB7XG4gIGF3YWl0IG1vdW50KGFzeW5jICh0cmVlLCBkYXRhKSA9PiB7XG4gICAgY29uc3QgY2FyZCA9IGZpbmRCeUNsYXNzKHRyZWUucm9vdCwgXCJydWtoLXByb2plY3QtY2FyZFwiKTtcbiAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4gY2FyZC5wcm9wcy5vbkNsaWNrKCkpO1xuICAgIGNvbnN0IHRyaWdnZXIgPSB0cmVlLnJvb3QuZmluZEJ5UHJvcHMoe1xuICAgICAgXCJhcmlhLWxhYmVsXCI6IFwiRGVsZXRlIHByb2plY3QgUmVzZWFyY2ggZGVza1wiLFxuICAgIH0pO1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB0cmlnZ2VyLnByb3BzLm9uQ2xpY2soKSk7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgdHJlZS5yb290LmZpbmRCeVByb3BzKHsgcm9sZTogXCJhbGVydGRpYWxvZ1wiIH0pLnByb3BzW1wiYXJpYS1kZXNjcmliZWRieVwiXSxcbiAgICAgIFwicnVraC1wcm9qZWN0LWRlbGV0ZS1kZXNjcmlwdGlvblwiLFxuICAgICk7XG4gICAgYXNzZXJ0Lm9rKFxuICAgICAgdHJlZS5yb290XG4gICAgICAgIC5maW5kQnlQcm9wcyh7IGlkOiBcInJ1a2gtcHJvamVjdC1kZWxldGUtZGVzY3JpcHRpb25cIiB9KVxuICAgICAgICAuY2hpbGRyZW4uam9pbihcIlwiKVxuICAgICAgICAuaW5jbHVkZXMoXCJjb252ZXJzYXRpb25zIGFuZCBmaWxlcyB3aWxsIHJlbWFpblwiKSxcbiAgICApO1xuICAgIGNvbnN0IGNhbmNlbCA9IHRyZWUucm9vdFxuICAgICAgLmZpbmRBbGxCeVR5cGUoXCJidXR0b25cIilcbiAgICAgIC5maW5kKChpdGVtKSA9PiBpdGVtLmNoaWxkcmVuLmpvaW4oXCJcIikgPT09IFwiQ2FuY2VsXCIpO1xuICAgIGFzc2VydC5vayhjYW5jZWwpO1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiBjYW5jZWwhLnByb3BzLm9uQ2xpY2soKSk7XG4gICAgYXNzZXJ0LmRlZXBFcXVhbChkYXRhLmNhbGxzLmRlbGV0aW9ucywgW10pO1xuICAgIGFzc2VydC5vayhcbiAgICAgIHRyZWUucm9vdFxuICAgICAgICAuZmluZEFsbEJ5VHlwZShcImgxXCIpXG4gICAgICAgIC5zb21lKChpdGVtKSA9PiBpdGVtLmNoaWxkcmVuLmluY2x1ZGVzKFwiUmVzZWFyY2ggZGVza1wiKSksXG4gICAgKTtcblxuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PlxuICAgICAgdHJlZS5yb290XG4gICAgICAgIC5maW5kQnlQcm9wcyh7IFwiYXJpYS1sYWJlbFwiOiBcIkRlbGV0ZSBwcm9qZWN0IFJlc2VhcmNoIGRlc2tcIiB9KVxuICAgICAgICAucHJvcHMub25DbGljaygpLFxuICAgICk7XG4gICAgYXdhaXQgYWN0KGFzeW5jICgpID0+XG4gICAgICB0cmVlLnJvb3RcbiAgICAgICAgLmZpbmRCeVByb3BzKHsgXCJhcmlhLWxhYmVsXCI6IFwiQ29uZmlybSBkZWxldGUgcHJvamVjdFwiIH0pXG4gICAgICAgIC5wcm9wcy5vbkNsaWNrKCksXG4gICAgKTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKGRhdGEuY2FsbHMuZGVsZXRpb25zLCBbeyBwcm9qZWN0SWQsIHJldmlzaW9uOiAxIH1dKTtcbiAgICBhc3NlcnQuZXF1YWwoZmluZEFsbEJ5Q2xhc3ModHJlZS5yb290LCBcInJ1a2gtcHJvamVjdC1jYXJkXCIpLmxlbmd0aCwgMCk7XG4gICAgYXNzZXJ0Lm9rKFxuICAgICAgdHJlZS5yb290XG4gICAgICAgIC5maW5kQWxsQnlQcm9wcyh7IHJvbGU6IFwic3RhdHVzXCIgfSlcbiAgICAgICAgLnNvbWUoKGl0ZW0pID0+XG4gICAgICAgICAgaXRlbS5jaGlsZHJlblxuICAgICAgICAgICAgLmpvaW4oXCJcIilcbiAgICAgICAgICAgIC5pbmNsdWRlcyhcImNvbnZlcnNhdGlvbnMgYW5kIGZpbGVzIGFyZSBwcmVzZXJ2ZWRcIiksXG4gICAgICAgICksXG4gICAgKTtcbiAgfSk7XG59KTtcblxudGVzdChcImEgcHJvamVjdCBjYW4gbGluayBhbiBleGlzdGluZyBjb252ZXJzYXRpb24gdXNpbmcgdGhlIG93bmVyLXNjb3BlZCBwcm9qZWN0IEFQSVwiLCBhc3luYyAoKSA9PiB7XG4gIGF3YWl0IG1vdW50KGFzeW5jICh0cmVlLCBkYXRhKSA9PiB7XG4gICAgY29uc3QgY2FyZCA9IGZpbmRCeUNsYXNzKHRyZWUucm9vdCwgXCJydWtoLXByb2plY3QtY2FyZFwiKTtcbiAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4gY2FyZC5wcm9wcy5vbkNsaWNrKCkpO1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICB0cmVlLnJvb3QuZmluZEJ5UHJvcHMoeyBpZDogXCJydWtoLXByb2plY3QtbGluay1zZWxlY3RcIiB9KS5wcm9wcy5vbkNoYW5nZSh7XG4gICAgICAgIHRhcmdldDogeyB2YWx1ZTogXCJjb252ZXJzYXRpb246XCIgKyBjb252ZXJzYXRpb25JZCB9LFxuICAgICAgfSk7XG4gICAgfSk7XG4gICAgY29uc3QgYWRkID0gdHJlZS5yb290XG4gICAgICAuZmluZEFsbEJ5VHlwZShcImJ1dHRvblwiKVxuICAgICAgLmZpbmQoKGl0ZW0pID0+IGl0ZW0uY2hpbGRyZW4uam9pbihcIlwiKSA9PT0gXCJBZGQgdG8gcHJvamVjdFwiKTtcbiAgICBhc3NlcnQub2soYWRkKTtcbiAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4gYWRkIS5wcm9wcy5vbkNsaWNrKCkpO1xuICAgIGFzc2VydC5kZWVwRXF1YWwoZGF0YS5jYWxscy5saW5rcywgW1xuICAgICAge1xuICAgICAgICBwcm9qZWN0SWQsXG4gICAgICAgIHR5cGU6IFwiY29udmVyc2F0aW9uXCIsXG4gICAgICAgIHJlc291cmNlSWQ6IGNvbnZlcnNhdGlvbklkLFxuICAgICAgICByZXZpc2lvbjogMSxcbiAgICAgIH0sXG4gICAgXSk7XG4gICAgYXNzZXJ0Lm9rKFxuICAgICAgdHJlZS5yb290XG4gICAgICAgIC5maW5kQWxsQnlUeXBlKFwiYVwiKVxuICAgICAgICAuc29tZSgoaXRlbSkgPT4gaXRlbS5jaGlsZHJlbi5pbmNsdWRlcyhjb252ZXJzYXRpb24udGl0bGUpKSxcbiAgICApO1xuICB9KTtcbn0pO1xuXG50ZXN0KFwidGhlIEZpbGVzIHRhYiBleHBvc2VzIHRoZSByZWFsIHByb2plY3QgdXBsb2FkIGNvbnRyb2xcIiwgYXN5bmMgKCkgPT4ge1xuICBhd2FpdCBtb3VudChhc3luYyAodHJlZSkgPT4ge1xuICAgIGNvbnN0IGNhcmQgPSBmaW5kQnlDbGFzcyh0cmVlLnJvb3QsIFwicnVraC1wcm9qZWN0LWNhcmRcIik7XG4gICAgYXdhaXQgYWN0KGFzeW5jICgpID0+IGNhcmQucHJvcHMub25DbGljaygpKTtcbiAgICBjb25zdCBmaWxlc1RhYiA9IHRyZWUucm9vdFxuICAgICAgLmZpbmRBbGxCeVByb3BzKHsgcm9sZTogXCJ0YWJcIiB9KVxuICAgICAgLmZpbmQoKGl0ZW0pID0+IGl0ZW0uY2hpbGRyZW4uaW5jbHVkZXMoXCJGaWxlc1wiKSk7XG4gICAgYXNzZXJ0Lm9rKGZpbGVzVGFiKTtcbiAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4gZmlsZXNUYWIhLnByb3BzLm9uQ2xpY2soKSk7XG4gICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgdHJlZS5yb290LmZpbmRCeVByb3BzKHsgXCJhcmlhLWxhYmVsXCI6IFwiVXBsb2FkIHByb2plY3QgZmlsZVwiIH0pLnByb3BzXG4gICAgICAgIC5hY2NlcHQsXG4gICAgICBcIi50eHQsLmRvY3gsLnBkZlwiLFxuICAgICk7XG4gIH0pO1xufSk7XG4iLCAiaW1wb3J0IHtcbiAgdXNlRWZmZWN0LFxuICB1c2VSZWYsXG4gIHVzZVN0YXRlLFxuICB0eXBlIENoYW5nZUV2ZW50LFxuICB0eXBlIEZvcm1FdmVudCxcbn0gZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgdHlwZSB7IENvd29ya2VyQ2xpZW50IH0gZnJvbSBcIkBydWtoL2Nvd29ya2VyLWNsaWVudFwiO1xuaW1wb3J0IHtcbiAgdHlwZSBQcm9qZWN0UmVjb3JkLFxuICB0eXBlIFByb2plY3REZXRhaWwsXG4gIHR5cGUgQ29udmVyc2F0aW9uUmVjb3JkLFxuICB0eXBlIFNvdXJjZURvY3VtZW50LFxufSBmcm9tIFwiQHJ1a2gvY293b3JrZXItY2xpZW50XCI7XG5pbXBvcnQgTmF2aWdhdGlvbkljb24gZnJvbSBcIi4vV29ya3NwYWNlTmF2aWdhdGlvbkljb25cIjtcbmltcG9ydCB7XG4gIFByb2plY3REZXRhaWxQYW5lbCxcbiAgdXBkYXRlZExhYmVsLFxuICB0eXBlIFByb2plY3RUYWIsXG59IGZyb20gXCIuL2ZlYXR1cmVzL3Byb2plY3RzL1Byb2plY3REZXRhaWxQYW5lbFwiO1xuaW1wb3J0IHsgQnV0dG9uIH0gZnJvbSBcIkBydWtoL2Rlc2lnbi1zeXN0ZW1cIjtcbmltcG9ydCB7XG4gIGN3RGVzaWduZWRQYWdlQ2xhc3MsXG4gIGN3RXJyb3JDbGFzcyxcbiAgY3dGaWVsZExhYmVsQ2xhc3MsXG4gIGN3SW5wdXRDbGFzcyxcbiAgY3dOb3RpY2VDbGFzcyxcbiAgY3dQYWdlSGVhZGluZ0NsYXNzLFxuICBjd1ByaW1hcnlDb21wYWN0Q2xhc3MsXG4gIGN3UHJvamVjdENhcmRDbGFzcyxcbiAgY3dTZWNvbmRhcnlCdG5DbGFzcyxcbiAgY3dUZXh0YXJlYUNsYXNzLFxuICBjd1RleHRCdG5DbGFzcyxcbn0gZnJvbSBcIi4vdWlDbGFzc2VzXCI7XG5jb25zdCBtZXNzYWdlID0gKGVycm9yOiB1bmtub3duKSA9PlxuICBlcnJvciBpbnN0YW5jZW9mIEVycm9yID8gZXJyb3IubWVzc2FnZSA6IFwiVGhlIHByb2plY3QgY291bGQgbm90IGJlIHVwZGF0ZWQuXCI7XG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBQcm9qZWN0V29ya3NwYWNlKHtcbiAgY2xpZW50LFxuICBvbkNyZWF0ZU1vZGVDaGFuZ2UsXG59OiB7XG4gIGNsaWVudDogQ293b3JrZXJDbGllbnQ7XG4gIG9uQ3JlYXRlTW9kZUNoYW5nZT86IChjcmVhdGluZzogYm9vbGVhbikgPT4gdm9pZDtcbn0pIHtcbiAgY29uc3QgW3Byb2plY3RzLCBzZXRQcm9qZWN0c10gPSB1c2VTdGF0ZTxQcm9qZWN0UmVjb3JkW10+KFtdKTtcbiAgY29uc3QgW3Byb2plY3QsIHNldFByb2plY3RdID0gdXNlU3RhdGU8UHJvamVjdERldGFpbCB8IG51bGw+KG51bGwpO1xuICBjb25zdCBbY2hhdHMsIHNldENoYXRzXSA9IHVzZVN0YXRlPENvbnZlcnNhdGlvblJlY29yZFtdPihbXSk7XG4gIGNvbnN0IFtmaWxlcywgc2V0RmlsZXNdID0gdXNlU3RhdGU8U291cmNlRG9jdW1lbnRbXT4oW10pO1xuICBjb25zdCBbc2VhcmNoLCBzZXRTZWFyY2hdID0gdXNlU3RhdGUoXCJcIik7XG4gIGNvbnN0IFtlcnJvciwgc2V0RXJyb3JdID0gdXNlU3RhdGUoXCJcIik7XG4gIGNvbnN0IFtub3RpY2UsIHNldE5vdGljZV0gPSB1c2VTdGF0ZShcIlwiKTtcbiAgY29uc3QgW2xvYWRpbmcsIHNldExvYWRpbmddID0gdXNlU3RhdGUodHJ1ZSk7XG4gIGNvbnN0IFtidXN5LCBzZXRCdXN5XSA9IHVzZVN0YXRlKGZhbHNlKTtcbiAgY29uc3QgW2VkaXRpbmcsIHNldEVkaXRpbmddID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBbY29uZmlybURlbGV0ZSwgc2V0Q29uZmlybURlbGV0ZV0gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtuYW1lLCBzZXROYW1lXSA9IHVzZVN0YXRlKFwiXCIpO1xuICBjb25zdCBbZGVzY3JpcHRpb24sIHNldERlc2NyaXB0aW9uXSA9IHVzZVN0YXRlKFwiXCIpO1xuICBjb25zdCBbcmVzb3VyY2UsIHNldFJlc291cmNlXSA9IHVzZVN0YXRlKFwiXCIpO1xuICBjb25zdCBbYWN0aXZlVGFiLCBzZXRBY3RpdmVUYWJdID0gdXNlU3RhdGU8UHJvamVjdFRhYj4oXCJvdmVydmlld1wiKTtcbiAgY29uc3QgW3JldmlzaW9uLCBzZXRSZXZpc2lvbl0gPSB1c2VTdGF0ZSgwKTtcbiAgY29uc3QgYXR0ZW1wdCA9IHVzZVJlZjx7IGZpbmdlcnByaW50OiBzdHJpbmc7IGtleTogc3RyaW5nIH0gfCBudWxsPihudWxsKTtcbiAgY29uc3Qgc2VxdWVuY2UgPSB1c2VSZWYoMCk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoZWRpdGluZyB8fCBwcm9qZWN0KSB7XG4gICAgICBzZXRMb2FkaW5nKGZhbHNlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgY29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgICBzZXRMb2FkaW5nKHRydWUpO1xuICAgIHNldEVycm9yKFwiXCIpO1xuICAgIGNsaWVudFxuICAgICAgLnByb2plY3RzKGNvbnRyb2xsZXIuc2lnbmFsKVxuICAgICAgLnRoZW4oKHZhbHVlKSA9PiB7XG4gICAgICAgIGlmICghY29udHJvbGxlci5zaWduYWwuYWJvcnRlZCkgc2V0UHJvamVjdHModmFsdWUuaXRlbXMpO1xuICAgICAgfSlcbiAgICAgIC5jYXRjaCgoY2F1c2UpID0+IHtcbiAgICAgICAgaWYgKCFjb250cm9sbGVyLnNpZ25hbC5hYm9ydGVkKSBzZXRFcnJvcihtZXNzYWdlKGNhdXNlKSk7XG4gICAgICB9KVxuICAgICAgLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICBpZiAoIWNvbnRyb2xsZXIuc2lnbmFsLmFib3J0ZWQpIHNldExvYWRpbmcoZmFsc2UpO1xuICAgICAgfSk7XG4gICAgcmV0dXJuICgpID0+IGNvbnRyb2xsZXIuYWJvcnQoKTtcbiAgfSwgW2NsaWVudCwgcmV2aXNpb24sIGVkaXRpbmcsIHByb2plY3RdKTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIG9uQ3JlYXRlTW9kZUNoYW5nZT8uKGVkaXRpbmcgJiYgIXByb2plY3QpO1xuICAgIHJldHVybiAoKSA9PiBvbkNyZWF0ZU1vZGVDaGFuZ2U/LihmYWxzZSk7XG4gIH0sIFtlZGl0aW5nLCBwcm9qZWN0LCBvbkNyZWF0ZU1vZGVDaGFuZ2VdKTtcblxuICBhc3luYyBmdW5jdGlvbiBvcGVuKGlkOiBzdHJpbmcpIHtcbiAgICBjb25zdCBjdXJyZW50ID0gKytzZXF1ZW5jZS5jdXJyZW50O1xuICAgIHNldEJ1c3kodHJ1ZSk7XG4gICAgc2V0RXJyb3IoXCJcIik7XG4gICAgc2V0Tm90aWNlKFwiXCIpO1xuICAgIHNldEFjdGl2ZVRhYihcIm92ZXJ2aWV3XCIpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBbZGV0YWlsLCBjb252ZXJzYXRpb25zLCBkb2N1bWVudHNdID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgICAgICBjbGllbnQucHJvamVjdChpZCksXG4gICAgICAgIGNsaWVudC5jb252ZXJzYXRpb25zKCksXG4gICAgICAgIGNsaWVudC5kb2N1bWVudHMoKSxcbiAgICAgIF0pO1xuICAgICAgaWYgKGN1cnJlbnQgIT09IHNlcXVlbmNlLmN1cnJlbnQpIHJldHVybjtcbiAgICAgIHNldFByb2plY3QoZGV0YWlsKTtcbiAgICAgIHNldENoYXRzKGNvbnZlcnNhdGlvbnMuaXRlbXMpO1xuICAgICAgc2V0RmlsZXMoZG9jdW1lbnRzLmRvY3VtZW50cyk7XG4gICAgICBzZXRSZXNvdXJjZShcIlwiKTtcbiAgICB9IGNhdGNoIChjYXVzZSkge1xuICAgICAgaWYgKGN1cnJlbnQgPT09IHNlcXVlbmNlLmN1cnJlbnQpIHNldEVycm9yKG1lc3NhZ2UoY2F1c2UpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgaWYgKGN1cnJlbnQgPT09IHNlcXVlbmNlLmN1cnJlbnQpIHNldEJ1c3koZmFsc2UpO1xuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGJhY2tUb1Byb2plY3RzKCkge1xuICAgICsrc2VxdWVuY2UuY3VycmVudDtcbiAgICBzZXRQcm9qZWN0KG51bGwpO1xuICAgIHNldEVycm9yKFwiXCIpO1xuICAgIHNldE5vdGljZShcIlwiKTtcbiAgICBzZXRSZXNvdXJjZShcIlwiKTtcbiAgICBzZXRBY3RpdmVUYWIoXCJvdmVydmlld1wiKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVkaXQoY3VycmVudDogUHJvamVjdERldGFpbCB8IG51bGwpIHtcbiAgICBzZXRFZGl0aW5nKHRydWUpO1xuICAgIHNldE5hbWUoY3VycmVudD8ubmFtZSA/PyBcIlwiKTtcbiAgICBzZXREZXNjcmlwdGlvbihjdXJyZW50Py5kZXNjcmlwdGlvbiA/PyBcIlwiKTtcbiAgICBzZXRFcnJvcihcIlwiKTtcbiAgICBzZXROb3RpY2UoXCJcIik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBzYXZlKGV2ZW50OiBGb3JtRXZlbnQpIHtcbiAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIGlmIChidXN5IHx8ICFuYW1lLnRyaW0oKSkgcmV0dXJuO1xuICAgIHNldEJ1c3kodHJ1ZSk7XG4gICAgc2V0RXJyb3IoXCJcIik7XG4gICAgc2V0Tm90aWNlKFwiXCIpO1xuICAgIHRyeSB7XG4gICAgICBpZiAocHJvamVjdCkge1xuICAgICAgICBjb25zdCBzYXZlZCA9IGF3YWl0IGNsaWVudC5lZGl0UHJvamVjdChcbiAgICAgICAgICBwcm9qZWN0LmlkLFxuICAgICAgICAgIG5hbWUudHJpbSgpLFxuICAgICAgICAgIGRlc2NyaXB0aW9uLnRyaW0oKSxcbiAgICAgICAgICBwcm9qZWN0LnJldmlzaW9uLFxuICAgICAgICApO1xuICAgICAgICBzZXRQcm9qZWN0KChjdXJyZW50KSA9PiAoY3VycmVudCA/IHsgLi4uY3VycmVudCwgLi4uc2F2ZWQgfSA6IG51bGwpKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGZpbmdlcnByaW50ID0gSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIG5hbWU6IG5hbWUudHJpbSgpLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBkZXNjcmlwdGlvbi50cmltKCksXG4gICAgICAgIH0pO1xuICAgICAgICBpZiAoYXR0ZW1wdC5jdXJyZW50Py5maW5nZXJwcmludCAhPT0gZmluZ2VycHJpbnQpIHtcbiAgICAgICAgICBhdHRlbXB0LmN1cnJlbnQgPSB7IGZpbmdlcnByaW50LCBrZXk6IGNyeXB0by5yYW5kb21VVUlEKCkgfTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBjcmVhdGVkID0gYXdhaXQgY2xpZW50LmNyZWF0ZVByb2plY3QoXG4gICAgICAgICAgbmFtZS50cmltKCksXG4gICAgICAgICAgZGVzY3JpcHRpb24udHJpbSgpLFxuICAgICAgICAgIGF0dGVtcHQuY3VycmVudC5rZXksXG4gICAgICAgICk7XG4gICAgICAgIHNldFByb2plY3QoeyAuLi5jcmVhdGVkLCByZXNvdXJjZXM6IFtdIH0pO1xuICAgICAgICBzZXRBY3RpdmVUYWIoXCJvdmVydmlld1wiKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBbY29udmVyc2F0aW9ucywgZG9jdW1lbnRzXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICAgICAgICAgIGNsaWVudC5jb252ZXJzYXRpb25zKCksXG4gICAgICAgICAgICBjbGllbnQuZG9jdW1lbnRzKCksXG4gICAgICAgICAgXSk7XG4gICAgICAgICAgc2V0Q2hhdHMoY29udmVyc2F0aW9ucy5pdGVtcyk7XG4gICAgICAgICAgc2V0RmlsZXMoZG9jdW1lbnRzLmRvY3VtZW50cyk7XG4gICAgICAgIH0gY2F0Y2ggKGNhdXNlKSB7XG4gICAgICAgICAgc2V0RXJyb3IoXG4gICAgICAgICAgICBcIlByb2plY3Qgc2F2ZWQsIGJ1dCBleGlzdGluZyB3b3JrIGNvdWxkIG5vdCBiZSBsb2FkZWQuIFwiICtcbiAgICAgICAgICAgICAgbWVzc2FnZShjYXVzZSksXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgICBhdHRlbXB0LmN1cnJlbnQgPSBudWxsO1xuICAgICAgfVxuICAgICAgc2V0RWRpdGluZyhmYWxzZSk7XG4gICAgICBzZXRSZXZpc2lvbigodmFsdWUpID0+IHZhbHVlICsgMSk7XG4gICAgICBzZXROb3RpY2UoXCJQcm9qZWN0IHNhdmVkLlwiKTtcbiAgICB9IGNhdGNoIChjYXVzZSkge1xuICAgICAgc2V0RXJyb3IobWVzc2FnZShjYXVzZSkpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRCdXN5KGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZW1vdmVQcm9qZWN0KCkge1xuICAgIGlmICghcHJvamVjdCB8fCBidXN5KSByZXR1cm47XG4gICAgY29uc3QgY3VycmVudCA9IHByb2plY3Q7XG4gICAgc2V0QnVzeSh0cnVlKTtcbiAgICBzZXRFcnJvcihcIlwiKTtcbiAgICBzZXROb3RpY2UoXCJcIik7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IGNsaWVudC5kZWxldGVQcm9qZWN0KGN1cnJlbnQuaWQsIGN1cnJlbnQucmV2aXNpb24pO1xuICAgICAgKytzZXF1ZW5jZS5jdXJyZW50O1xuICAgICAgc2V0UHJvamVjdChudWxsKTtcbiAgICAgIHNldFByb2plY3RzKChpdGVtcykgPT4gaXRlbXMuZmlsdGVyKChpdGVtKSA9PiBpdGVtLmlkICE9PSBjdXJyZW50LmlkKSk7XG4gICAgICBzZXRDb25maXJtRGVsZXRlKGZhbHNlKTtcbiAgICAgIHNldFJlc291cmNlKFwiXCIpO1xuICAgICAgc2V0QWN0aXZlVGFiKFwib3ZlcnZpZXdcIik7XG4gICAgICBzZXROb3RpY2UocmVzdWx0Lm1lc3NhZ2UgfHwgXCJQcm9qZWN0IGRlbGV0ZWQuXCIpO1xuICAgICAgc2V0UmV2aXNpb24oKHZhbHVlKSA9PiB2YWx1ZSArIDEpO1xuICAgIH0gY2F0Y2ggKGNhdXNlKSB7XG4gICAgICBzZXRDb25maXJtRGVsZXRlKGZhbHNlKTtcbiAgICAgIHNldEVycm9yKG1lc3NhZ2UoY2F1c2UpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0QnVzeShmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gbGluaygpIHtcbiAgICBpZiAoIXByb2plY3QgfHwgIXJlc291cmNlIHx8IGJ1c3kpIHJldHVybjtcbiAgICBjb25zdCBbdHlwZSwgaWRdID0gcmVzb3VyY2Uuc3BsaXQoXCI6XCIpO1xuICAgIGlmICh0eXBlICE9PSBcImNvbnZlcnNhdGlvblwiICYmIHR5cGUgIT09IFwiZG9jdW1lbnRcIikgcmV0dXJuO1xuICAgIHNldEJ1c3kodHJ1ZSk7XG4gICAgc2V0RXJyb3IoXCJcIik7XG4gICAgc2V0Tm90aWNlKFwiXCIpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBzYXZlZCA9IGF3YWl0IGNsaWVudC5saW5rUHJvamVjdFJlc291cmNlKFxuICAgICAgICBwcm9qZWN0LmlkLFxuICAgICAgICB0eXBlLFxuICAgICAgICBpZCxcbiAgICAgICAgcHJvamVjdC5yZXZpc2lvbixcbiAgICAgICk7XG4gICAgICBzZXRQcm9qZWN0KHNhdmVkKTtcbiAgICAgIHNldFJlc291cmNlKFwiXCIpO1xuICAgICAgc2V0Tm90aWNlKFwiQWRkZWQgdG8gcHJvamVjdC5cIik7XG4gICAgfSBjYXRjaCAoY2F1c2UpIHtcbiAgICAgIHNldEVycm9yKG1lc3NhZ2UoY2F1c2UpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0QnVzeShmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5saW5rKHR5cGU6IFwiY29udmVyc2F0aW9uXCIgfCBcImRvY3VtZW50XCIsIGlkOiBzdHJpbmcpIHtcbiAgICBpZiAoIXByb2plY3QgfHwgYnVzeSkgcmV0dXJuO1xuICAgIHNldEJ1c3kodHJ1ZSk7XG4gICAgc2V0RXJyb3IoXCJcIik7XG4gICAgc2V0Tm90aWNlKFwiXCIpO1xuICAgIHRyeSB7XG4gICAgICBzZXRQcm9qZWN0KFxuICAgICAgICBhd2FpdCBjbGllbnQudW5saW5rUHJvamVjdFJlc291cmNlKFxuICAgICAgICAgIHByb2plY3QuaWQsXG4gICAgICAgICAgdHlwZSxcbiAgICAgICAgICBpZCxcbiAgICAgICAgICBwcm9qZWN0LnJldmlzaW9uLFxuICAgICAgICApLFxuICAgICAgKTtcbiAgICAgIHNldE5vdGljZShcIlJlbW92ZWQgZnJvbSBwcm9qZWN0LlwiKTtcbiAgICB9IGNhdGNoIChjYXVzZSkge1xuICAgICAgc2V0RXJyb3IobWVzc2FnZShjYXVzZSkpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRCdXN5KGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1cGxvYWRGaWxlKGV2ZW50OiBDaGFuZ2VFdmVudDxIVE1MSW5wdXRFbGVtZW50Pikge1xuICAgIGNvbnN0IGlucHV0ID0gZXZlbnQuY3VycmVudFRhcmdldDtcbiAgICBjb25zdCBmaWxlID0gaW5wdXQuZmlsZXM/LlswXTtcbiAgICBpZiAoIWZpbGUgfHwgIXByb2plY3QgfHwgYnVzeSkgcmV0dXJuO1xuICAgIHNldEJ1c3kodHJ1ZSk7XG4gICAgc2V0RXJyb3IoXCJcIik7XG4gICAgc2V0Tm90aWNlKFwiXCIpO1xuICAgIGxldCB1cGxvYWRlZDogU291cmNlRG9jdW1lbnQgfCBudWxsID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgdXBsb2FkZWQgPSBhd2FpdCBjbGllbnQudXBsb2FkKGZpbGUpO1xuICAgICAgY29uc3QgbGF0ZXN0ID0gYXdhaXQgY2xpZW50LnByb2plY3QocHJvamVjdC5pZCk7XG4gICAgICBjb25zdCBzYXZlZCA9IGF3YWl0IGNsaWVudC5saW5rUHJvamVjdFJlc291cmNlKFxuICAgICAgICBsYXRlc3QuaWQsXG4gICAgICAgIFwiZG9jdW1lbnRcIixcbiAgICAgICAgdXBsb2FkZWQuaWQsXG4gICAgICAgIGxhdGVzdC5yZXZpc2lvbixcbiAgICAgICk7XG4gICAgICBzZXRQcm9qZWN0KHNhdmVkKTtcbiAgICAgIHNldE5vdGljZShcbiAgICAgICAgXCJVcGxvYWRlZCBcIiArIHVwbG9hZGVkLmZpbGVuYW1lICsgXCIgYW5kIGFkZGVkIGl0IHRvIHRoaXMgcHJvamVjdC5cIixcbiAgICAgICk7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBkb2N1bWVudHMgPSBhd2FpdCBjbGllbnQuZG9jdW1lbnRzKCk7XG4gICAgICAgIHNldEZpbGVzKGRvY3VtZW50cy5kb2N1bWVudHMpO1xuICAgICAgfSBjYXRjaCAoY2F1c2UpIHtcbiAgICAgICAgc2V0RXJyb3IoXG4gICAgICAgICAgXCJUaGUgZmlsZSB3YXMgYWRkZWQgdG8gdGhpcyBwcm9qZWN0LCBidXQgdGhlIGZpbGUgbGlzdCBjb3VsZCBub3QgcmVmcmVzaC4gXCIgK1xuICAgICAgICAgICAgbWVzc2FnZShjYXVzZSksXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfSBjYXRjaCAoY2F1c2UpIHtcbiAgICAgIGlmICh1cGxvYWRlZCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IFtsYXRlc3QsIGRvY3VtZW50c10gPSBhd2FpdCBQcm9taXNlLmFsbChbXG4gICAgICAgICAgICBjbGllbnQucHJvamVjdChwcm9qZWN0LmlkKSxcbiAgICAgICAgICAgIGNsaWVudC5kb2N1bWVudHMoKSxcbiAgICAgICAgICBdKTtcbiAgICAgICAgICBzZXRQcm9qZWN0KGxhdGVzdCk7XG4gICAgICAgICAgc2V0RmlsZXMoZG9jdW1lbnRzLmRvY3VtZW50cyk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIFRoZSB1cGxvYWRlZCBzb3VyY2UgcmVtYWlucyBpbiB0aGUgcHJpdmF0ZSB3b3Jrc3BhY2UgZXZlbiBpZiByZWZyZXNoIGZhaWxzLlxuICAgICAgICB9XG4gICAgICAgIHNldEVycm9yKFxuICAgICAgICAgIHVwbG9hZGVkLmZpbGVuYW1lICtcbiAgICAgICAgICAgIFwiIHdhcyB1cGxvYWRlZCwgYnV0IGNvdWxkIG5vdCBiZSBsaW5rZWQgdG8gdGhpcyBwcm9qZWN0LiBcIiArXG4gICAgICAgICAgICBtZXNzYWdlKGNhdXNlKSxcbiAgICAgICAgKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNldEVycm9yKG1lc3NhZ2UoY2F1c2UpKTtcbiAgICAgIH1cbiAgICB9IGZpbmFsbHkge1xuICAgICAgaW5wdXQudmFsdWUgPSBcIlwiO1xuICAgICAgc2V0QnVzeShmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgZmlsdGVyZWRQcm9qZWN0cyA9IHByb2plY3RzLmZpbHRlcigoaXRlbSkgPT4ge1xuICAgIGNvbnN0IHF1ZXJ5ID0gc2VhcmNoLnRyaW0oKS50b0xvY2FsZUxvd2VyQ2FzZSgpO1xuICAgIHJldHVybiAoXG4gICAgICAhcXVlcnkgfHxcbiAgICAgIGl0ZW0ubmFtZS50b0xvY2FsZUxvd2VyQ2FzZSgpLmluY2x1ZGVzKHF1ZXJ5KSB8fFxuICAgICAgaXRlbS5kZXNjcmlwdGlvbi50b0xvY2FsZUxvd2VyQ2FzZSgpLmluY2x1ZGVzKHF1ZXJ5KVxuICAgICk7XG4gIH0pO1xuXG4gIGNvbnN0IGRhbmdlckJ0bkNsYXNzID1cbiAgICBcImlubGluZS1mbGV4IG1pbi1oLVs0MHB4XSB3LWF1dG8gaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHJvdW5kZWQtWzEwcHhdIGJvcmRlciBib3JkZXItZGVzdHJ1Y3RpdmUtYm9yZGVyIGJnLWNhcmQgcHgtMy41IHB5LTIgdGV4dC1bMTJweF0gZm9udC1zZW1pYm9sZCB0ZXh0LWRlc3RydWN0aXZlIGN1cnNvci1wb2ludGVyIGhvdmVyOmJnLWRlc3RydWN0aXZlLXNvZnQgZGlzYWJsZWQ6Y3Vyc29yLW5vdC1hbGxvd2VkIGRpc2FibGVkOm9wYWNpdHktNjVcIjtcbiAgcmV0dXJuIChcbiAgICA8c2VjdGlvblxuICAgICAgY2xhc3NOYW1lPXtgJHtjd0Rlc2lnbmVkUGFnZUNsYXNzfSBydWtoLXByb2plY3RzLXBhZ2UgcGItMTQgbWF4LVs5MDBweF06cHgtNSBtYXgtWzkwMHB4XTpwYi0xMCBtYXgtWzY0MHB4XTpweC00IG1heC1bNjQwcHhdOnBiLTggbWF4LXctWzEzMjBweF0gcHgtW2NsYW1wKDIwcHgsNHZ3LDUycHgpXSBwdC1bMzRweF0gbWF4LVs5MDBweF06cHQtWzI2cHhdIG1heC1bNjQwcHhdOnB0LVsyMnB4XWB9XG4gICAgICBhcmlhLWxhYmVsPXtlZGl0aW5nICYmICFwcm9qZWN0ID8gXCJOZXcgcHJvamVjdCBmb3JtXCIgOiBcIlByb2plY3RzXCJ9XG4gICAgPlxuICAgICAge2VkaXRpbmcgJiYgIXByb2plY3QgPyAoXG4gICAgICAgIDxkaXZcbiAgICAgICAgICBjbGFzc05hbWU9XCJydWtoLXByb2plY3QtY3JlYXRlLXBhZ2UgcHgtNiBwdC03IG1heC1bNjQwcHhdOnB4LTQgbWF4LVs2NDBweF06cGItOCBncmlkIG1pbi1oLVtjYWxjKDEwMGR2aC05NnB4KV0gdy1mdWxsIHBsYWNlLWl0ZW1zLWNlbnRlciBwYi1bMTA0cHhdIG1heC1bNjQwcHhdOm1pbi1oLVtjYWxjKDEwMGR2aC04OHB4KV0gbWF4LVs2NDBweF06aXRlbXMtc3RhcnQgbWF4LVs2NDBweF06cHQtWzE4cHhdXCJcbiAgICAgICAgICBhcmlhLWxhYmVsPVwiTmV3IHByb2plY3QgZm9ybVwiXG4gICAgICAgID5cbiAgICAgICAgICA8Zm9ybVxuICAgICAgICAgICAgY2xhc3NOYW1lPVwicnVraC1wcm9qZWN0LWNyZWF0ZS1mb3JtIHB4LTYgcGItNiBwdC03IG1heC1bNjQwcHhdOnBiLTUgZmxleCBtaW4taC1bNDcycHhdIHctW21pbigxMDAlLDUzMnB4KV0gZmxleC1jb2wgZ2FwLVsxOHB4XSByb3VuZGVkLVsxNHB4XSBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1jYXJkIHRleHQtZm9yZWdyb3VuZCBtYXgtWzY0MHB4XTptaW4taC1bbWluKDUwMHB4LGNhbGMoMTAwZHZoLTEzMHB4KSldIG1heC1bNjQwcHhdOnB4LVsxOHB4XSBtYXgtWzY0MHB4XTpwdC1bMjJweF1cIlxuICAgICAgICAgICAgb25TdWJtaXQ9e3NhdmV9XG4gICAgICAgICAgPlxuICAgICAgICAgICAgPGgyXG4gICAgICAgICAgICAgIGlkPVwicnVraC1wcm9qZWN0LWNyZWF0ZS10aXRsZVwiXG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cIm0tMCBmb250LXNlbWlib2xkIHRleHQtWzI2cHhdIGxlYWRpbmctWzEuMjVdIHRyYWNraW5nLVstMC4wMjVlbV0gdGV4dC1mb3JlZ3JvdW5kXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgQ3JlYXRlIGEgcHJvamVjdFxuICAgICAgICAgICAgPC9oMj5cbiAgICAgICAgICAgIDxwXG4gICAgICAgICAgICAgIGlkPVwicnVraC1wcm9qZWN0LWNyZWF0ZS1kZXNjcmlwdGlvblwiXG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cIm1iLTIgbXQtWy0xMHB4XSB0ZXh0LVsxM3B4XSBsZWFkaW5nLVsxLjU1XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICBLZWVwIHJlbGF0ZWQgY2hhdHMgYW5kIGZpbGVzIHRvZ2V0aGVyLlxuICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAge2Vycm9yICYmIChcbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9e2N3RXJyb3JDbGFzc30gcm9sZT1cImFsZXJ0XCI+XG4gICAgICAgICAgICAgICAge2Vycm9yfVxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICl9XG4gICAgICAgICAgICA8bGFiZWxcbiAgICAgICAgICAgICAgY2xhc3NOYW1lPXtjd0ZpZWxkTGFiZWxDbGFzc31cbiAgICAgICAgICAgICAgaHRtbEZvcj1cInJ1a2gtcHJvamVjdC1jcmVhdGUtbmFtZVwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIFByb2plY3QgbmFtZVxuICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICBpZD1cInJ1a2gtcHJvamVjdC1jcmVhdGUtbmFtZVwiXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtgJHtjd0lucHV0Q2xhc3N9IG1pbi1oLVs0NHB4XSBiZy1iYWNrZ3JvdW5kYH1cbiAgICAgICAgICAgICAgICBhcmlhLWxhYmVsPVwiUHJvamVjdCBuYW1lXCJcbiAgICAgICAgICAgICAgICBhdXRvRm9jdXNcbiAgICAgICAgICAgICAgICBtYXhMZW5ndGg9ezEwMH1cbiAgICAgICAgICAgICAgICByZXF1aXJlZFxuICAgICAgICAgICAgICAgIHZhbHVlPXtuYW1lfVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZXZlbnQpID0+IHNldE5hbWUoZXZlbnQudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgICAgICBkaXNhYmxlZD17YnVzeX1cbiAgICAgICAgICAgICAgICBwbGFjZWhvbGRlcj1cIlJ1a2ggbGF1bmNoXCJcbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICA8bGFiZWxcbiAgICAgICAgICAgICAgY2xhc3NOYW1lPXtjd0ZpZWxkTGFiZWxDbGFzc31cbiAgICAgICAgICAgICAgaHRtbEZvcj1cInJ1a2gtcHJvamVjdC1jcmVhdGUtaW5zdHJ1Y3Rpb25zXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgSW5zdHJ1Y3Rpb25zIFx1MDBCNyBvcHRpb25hbFxuICAgICAgICAgICAgICA8dGV4dGFyZWFcbiAgICAgICAgICAgICAgICBpZD1cInJ1a2gtcHJvamVjdC1jcmVhdGUtaW5zdHJ1Y3Rpb25zXCJcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2Ake2N3VGV4dGFyZWFDbGFzc30gbWluLWgtWzEwNHB4XSBiZy1iYWNrZ3JvdW5kYH1cbiAgICAgICAgICAgICAgICBhcmlhLWxhYmVsPVwiUHJvamVjdCBpbnN0cnVjdGlvbnNcIlxuICAgICAgICAgICAgICAgIG1heExlbmd0aD17MjAwMH1cbiAgICAgICAgICAgICAgICByb3dzPXs0fVxuICAgICAgICAgICAgICAgIHZhbHVlPXtkZXNjcmlwdGlvbn1cbiAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiBzZXREZXNjcmlwdGlvbihldmVudC50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICAgIGRpc2FibGVkPXtidXN5fVxuICAgICAgICAgICAgICAgIHBsYWNlaG9sZGVyPVwiV2hhdCBzaG91bGQgUnVraCBrbm93IGFib3V0IHRoaXMgcHJvamVjdD9cIlxuICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZ2FwLTIuNSBtdC1hdXRvIGdyaWQgZ3JpZC1jb2xzLTJcIj5cbiAgICAgICAgICAgICAgPEJ1dHRvblxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YCR7Y3dTZWNvbmRhcnlCdG5DbGFzc30gdy1mdWxsIGp1c3RpZnktY2VudGVyYH1cbiAgICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgICBkaXNhYmxlZD17YnVzeX1cbiAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBzZXRFZGl0aW5nKGZhbHNlKX1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIENhbmNlbFxuICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgICAgPEJ1dHRvblxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YCR7Y3dQcmltYXJ5Q29tcGFjdENsYXNzfSB3LWZ1bGwganVzdGlmeS1jZW50ZXJgfVxuICAgICAgICAgICAgICAgIHR5cGU9XCJzdWJtaXRcIlxuICAgICAgICAgICAgICAgIGRpc2FibGVkPXtidXN5IHx8ICFuYW1lLnRyaW0oKX1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIHtidXN5ID8gXCJDcmVhdGluZ1x1MjAyNlwiIDogXCJDcmVhdGUgcHJvamVjdFwifVxuICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZm9ybT5cbiAgICAgICAgPC9kaXY+XG4gICAgICApIDogIXByb2plY3QgPyAoXG4gICAgICAgIDw+XG4gICAgICAgICAgPGhlYWRlclxuICAgICAgICAgICAgY2xhc3NOYW1lPXtgJHtjd1BhZ2VIZWFkaW5nQ2xhc3N9IHB0LTMuNSBtYXgtWzY0MHB4XTptYi02IG1heC1bNjQwcHhdOnB0LTAgbWItWzQxcHhdIGl0ZW1zLXN0YXJ0IG1heC1bNjQwcHhdOmZsZXgtY29sIG1heC1bNjQwcHhdOml0ZW1zLXN0cmV0Y2ggbWF4LVs2NDBweF06Z2FwLVsxOHB4XWB9XG4gICAgICAgICAgPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPGgxIGNsYXNzTmFtZT1cIm0tMCBmb250LXNlbWlib2xkIHRleHQtWzI2cHhdIGxlYWRpbmctWzM5cHhdIHRyYWNraW5nLVstMC4wMmVtXSB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICBQcm9qZWN0c1xuICAgICAgICAgICAgICA8L2gxPlxuICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJtYi0wIGxlYWRpbmctNSBtdC1bNXB4XSB0ZXh0LVsxM3B4XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICBHaXZlIGV2ZXJ5IGlkZWEgYSBwbGFjZSB0byBncm93LlxuICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgY2xhc3NOYW1lPXtgJHtjd1ByaW1hcnlDb21wYWN0Q2xhc3N9IG1heC1bNjQwcHhdOnNlbGYtc3RhcnRgfVxuICAgICAgICAgICAgICBkaXNhYmxlZD17bG9hZGluZyB8fCBCb29sZWFuKGVycm9yKX1cbiAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gZWRpdChudWxsKX1cbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgKyBOZXcgcHJvamVjdFxuICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgPC9oZWFkZXI+XG4gICAgICAgICAge2Vycm9yICYmIChcbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXtjd0Vycm9yQ2xhc3N9IHJvbGU9XCJhbGVydFwiPlxuICAgICAgICAgICAgICB7ZXJyb3J9XG4gICAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2N3VGV4dEJ0bkNsYXNzfVxuICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldFJldmlzaW9uKCh2YWx1ZSkgPT4gdmFsdWUgKyAxKX1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIFJlZnJlc2hcbiAgICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICApfVxuICAgICAgICAgIHtub3RpY2UgJiYgKFxuICAgICAgICAgICAgPHAgY2xhc3NOYW1lPXtjd05vdGljZUNsYXNzfSByb2xlPVwic3RhdHVzXCI+XG4gICAgICAgICAgICAgIHtub3RpY2V9XG4gICAgICAgICAgICA8L3A+XG4gICAgICAgICAgKX1cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImdhcC00IG1iLVsyM3B4XSBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gbWF4LVs2NDBweF06ZmxleC1jb2wgbWF4LVs2NDBweF06aXRlbXMtc3RhcnQgbWF4LVs2NDBweF06Z2FwLVs5cHhdXCI+XG4gICAgICAgICAgICA8bGFiZWwgY2xhc3NOYW1lPVwicHgtMy41IGZsZXggbWluLWgtWzQ0cHhdIHctZnVsbCBpdGVtcy1jZW50ZXIgZ2FwLVsxMXB4XSByb3VuZGVkLVsxMXB4XSBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1jYXJkIFsmX3N2Z106c2l6ZS1bMThweF0gWyZfc3ZnXTp0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgPE5hdmlnYXRpb25JY29uIG5hbWU9XCJzZWFyY2hcIiAvPlxuICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJtaW4tdy0wIHAtMCB3LWZ1bGwgYm9yZGVyLTAgYmctdHJhbnNwYXJlbnQgdGV4dC1bMTNweF0gdGV4dC1mb3JlZ3JvdW5kIHBsYWNlaG9sZGVyOnRleHQtbXV0ZWQtZm9yZWdyb3VuZCBmb2N1cy12aXNpYmxlOm91dGxpbmUtbm9uZSBtYXgtWzkwMHB4XTp0ZXh0LVsxNnB4XVwiXG4gICAgICAgICAgICAgICAgdHlwZT1cInNlYXJjaFwiXG4gICAgICAgICAgICAgICAgYXJpYS1sYWJlbD1cIlNlYXJjaCBwcm9qZWN0c1wiXG4gICAgICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCJTZWFyY2ggcHJvamVjdHNcdTIwMjZcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXtzZWFyY2h9XG4gICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhldmVudCkgPT4gc2V0U2VhcmNoKGV2ZW50LnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIHtsb2FkaW5nID8gKFxuICAgICAgICAgICAgPHBcbiAgICAgICAgICAgICAgY2xhc3NOYW1lPVwicHktWzI2cHhdIHRleHQtWzEzcHhdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiXG4gICAgICAgICAgICAgIHJvbGU9XCJzdGF0dXNcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICBMb2FkaW5nIHByb2plY3RzXHUyMDI2XG4gICAgICAgICAgICA8L3A+XG4gICAgICAgICAgKSA6IGVycm9yICYmIHByb2plY3RzLmxlbmd0aCA9PT0gMCA/IG51bGwgOiBmaWx0ZXJlZFByb2plY3RzLmxlbmd0aCA+XG4gICAgICAgICAgICAwID8gKFxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJnYXAtNSBncmlkIGdyaWQtY29scy0zIG1heC1bMTA1MHB4XTpncmlkLWNvbHMtMiBtYXgtWzY0MHB4XTpncmlkLWNvbHMtMVwiPlxuICAgICAgICAgICAgICB7ZmlsdGVyZWRQcm9qZWN0cy5tYXAoKGl0ZW0pID0+IChcbiAgICAgICAgICAgICAgICA8QnV0dG9uXG4gICAgICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dQcm9qZWN0Q2FyZENsYXNzfVxuICAgICAgICAgICAgICAgICAga2V5PXtpdGVtLmlkfVxuICAgICAgICAgICAgICAgICAgZGlzYWJsZWQ9e2J1c3l9XG4gICAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHZvaWQgb3BlbihpdGVtLmlkKTtcbiAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiWyZfc3ZnXTpzaXplLTUgZ3JpZCBzaXplLVszNHB4XSBzaHJpbmstMCBwbGFjZS1pdGVtcy1jZW50ZXIgcm91bmRlZC1bOXB4XSBiZy1tdXRlZCB0ZXh0LXByaW1hcnlcIj5cbiAgICAgICAgICAgICAgICAgICAgPE5hdmlnYXRpb25JY29uIG5hbWU9XCJmb2xkZXJcIiAvPlxuICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwibXQtMy41IGZvbnQtc2VtaWJvbGQgYmxvY2sgdy1mdWxsIHRydW5jYXRlIHRleHQtWzE1cHhdIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICB7aXRlbS5uYW1lfVxuICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwicnVraC1wcm9qZWN0LWNhcmQtbWV0YSBtdC1bN3B4XSBibG9jayB3LWZ1bGwgdGV4dC1bMTJweF0gbGVhZGluZy1bMS41XSBicmVhay13b3JkcyB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAge3R5cGVvZiBpdGVtLmNvbnZlcnNhdGlvbl9jb3VudCA9PT0gXCJudW1iZXJcIlxuICAgICAgICAgICAgICAgICAgICAgID8gYCR7aXRlbS5jb252ZXJzYXRpb25fY291bnR9ICR7aXRlbS5jb252ZXJzYXRpb25fY291bnQgPT09IDEgPyBcImNoYXRcIiA6IFwiY2hhdHNcIn0gXHUwMEI3IGBcbiAgICAgICAgICAgICAgICAgICAgICA6IFwiXCJ9XG4gICAgICAgICAgICAgICAgICAgIFVwZGF0ZWQge3VwZGF0ZWRMYWJlbChpdGVtLnVwZGF0ZWRfYXQpfVxuICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvQnV0dG9uPlxuICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICkgOiBwcm9qZWN0cy5sZW5ndGggPT09IDAgPyAoXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIm15LTYgbXQtMTYgcHgtNyBteC1hdXRvIGZsZXggbWF4LXctWzU0MHB4XSBmbGV4LWNvbCBpdGVtcy1jZW50ZXIgcm91bmRlZC1bMThweF0gYm9yZGVyIGJvcmRlci1kYXNoZWQgYm9yZGVyLWJvcmRlci1zdHJvbmcgYmctY2FyZCBweS1bNDJweF0gdGV4dC1jZW50ZXJcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiZ3JpZCBzaXplLVs1MnB4XSBwbGFjZS1pdGVtcy1jZW50ZXIgcm91bmRlZC1bMTVweF0gYmctcHJpbWFyeS1zb2Z0IHRleHQtcHJpbWFyeSBbJl9zdmddOnNpemUtWzI1cHhdXCI+XG4gICAgICAgICAgICAgICAgPE5hdmlnYXRpb25JY29uIG5hbWU9XCJmb2xkZXJcIiAvPlxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgIDxoMiBjbGFzc05hbWU9XCJmb250LXNlbWlib2xkIG10LVsxOHB4XSBtYi1bN3B4XSB0ZXh0LVsxOHB4XSB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICBZb3VyIHByb2plY3RzIHN0YXJ0IGhlcmVcbiAgICAgICAgICAgICAgPC9oMj5cbiAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwibWItNSBtdC0wIG1heC13LVszOTBweF0gdGV4dC1bMTNweF0gbGVhZGluZy1bMS42NV0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgQ3JlYXRlIGEgcHJvamVjdCB0byBrZWVwIGl0cyBjb252ZXJzYXRpb25zIGFuZCBzb3VyY2UgZmlsZXMgaW5cbiAgICAgICAgICAgICAgICBvbmUgb3JnYW5pemVkIHNwYWNlLlxuICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2N3UHJpbWFyeUNvbXBhY3RDbGFzc31cbiAgICAgICAgICAgICAgICBkaXNhYmxlZD17bG9hZGluZ31cbiAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBlZGl0KG51bGwpfVxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgQ3JlYXRlIHlvdXIgZmlyc3QgcHJvamVjdFxuICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICkgOiAoXG4gICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJweS1bMjZweF0gdGV4dC1bMTNweF0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgIE5vIHByb2plY3RzIG1hdGNoIFx1MjAxQ3tzZWFyY2h9XHUyMDFELiBUcnkgYW5vdGhlciBzZWFyY2guXG4gICAgICAgICAgICA8L3A+XG4gICAgICAgICAgKX1cbiAgICAgICAgPC8+XG4gICAgICApIDogKFxuICAgICAgICA8UHJvamVjdERldGFpbFBhbmVsXG4gICAgICAgICAgcHJvamVjdD17cHJvamVjdH1cbiAgICAgICAgICBhY3RpdmVUYWI9e2FjdGl2ZVRhYn1cbiAgICAgICAgICBzZXRBY3RpdmVUYWI9e3NldEFjdGl2ZVRhYn1cbiAgICAgICAgICBiYWNrVG9Qcm9qZWN0cz17YmFja1RvUHJvamVjdHN9XG4gICAgICAgICAgZWRpdFByb2plY3Q9eygpID0+IGVkaXQocHJvamVjdCl9XG4gICAgICAgICAgY29uZmlybURlbGV0ZT17KCkgPT4gc2V0Q29uZmlybURlbGV0ZSh0cnVlKX1cbiAgICAgICAgICByZWZyZXNoUHJvamVjdD17KCkgPT4ge1xuICAgICAgICAgICAgdm9pZCBvcGVuKHByb2plY3QuaWQpO1xuICAgICAgICAgIH19XG4gICAgICAgICAgY2hhdHM9e2NoYXRzfVxuICAgICAgICAgIGZpbGVzPXtmaWxlc31cbiAgICAgICAgICByZXNvdXJjZT17cmVzb3VyY2V9XG4gICAgICAgICAgc2V0UmVzb3VyY2U9e3NldFJlc291cmNlfVxuICAgICAgICAgIGxpbms9e2xpbmt9XG4gICAgICAgICAgdW5saW5rPXt1bmxpbmt9XG4gICAgICAgICAgdXBsb2FkRmlsZT17dXBsb2FkRmlsZX1cbiAgICAgICAgICBlcnJvcj17ZXJyb3J9XG4gICAgICAgICAgbm90aWNlPXtub3RpY2V9XG4gICAgICAgICAgYnVzeT17YnVzeX1cbiAgICAgICAgLz5cbiAgICAgICl9XG4gICAgICB7Y29uZmlybURlbGV0ZSAmJiBwcm9qZWN0ICYmIChcbiAgICAgICAgPGRpdlxuICAgICAgICAgIGNsYXNzTmFtZT1cInJ1a2gtcHJvamVjdC1kaWFsb2ctYmFja2Ryb3AgaW5zZXQtMCBwLTUgbWF4LVs2NDBweF06cC0wIGZpeGVkIHotWzMwMF0gZ3JpZCBwbGFjZS1pdGVtcy1jZW50ZXIgYmctc2NyaW0gbWF4LVs2NDBweF06aXRlbXMtZW5kXCJcbiAgICAgICAgICBvbk1vdXNlRG93bj17KGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBpZiAoZXZlbnQudGFyZ2V0ID09PSBldmVudC5jdXJyZW50VGFyZ2V0ICYmICFidXN5KVxuICAgICAgICAgICAgICBzZXRDb25maXJtRGVsZXRlKGZhbHNlKTtcbiAgICAgICAgICB9fVxuICAgICAgICA+XG4gICAgICAgICAgPHNlY3Rpb25cbiAgICAgICAgICAgIGNsYXNzTmFtZT1cIm1heC1oLVttaW4oOTBkdmgsNzIwcHgpXSB3LVttaW4oMTAwJSw1MjBweCldIG92ZXJmbG93LXktYXV0byByb3VuZGVkLVsxOHB4XSBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1jYXJkIHNoYWRvdy1tZCBtYXgtWzY0MHB4XTptYXgtaC1bOTJkdmhdIG1heC1bNjQwcHhdOnctZnVsbCBtYXgtWzY0MHB4XTpyb3VuZGVkLWItbm9uZVwiXG4gICAgICAgICAgICByb2xlPVwiYWxlcnRkaWFsb2dcIlxuICAgICAgICAgICAgYXJpYS1tb2RhbD1cInRydWVcIlxuICAgICAgICAgICAgYXJpYS1sYWJlbGxlZGJ5PVwicnVraC1wcm9qZWN0LWRlbGV0ZS10aXRsZVwiXG4gICAgICAgICAgICBhcmlhLWRlc2NyaWJlZGJ5PVwicnVraC1wcm9qZWN0LWRlbGV0ZS1kZXNjcmlwdGlvblwiXG4gICAgICAgICAgICBvbktleURvd249eyhldmVudCkgPT4ge1xuICAgICAgICAgICAgICBpZiAoZXZlbnQua2V5ID09PSBcIkVzY2FwZVwiICYmICFidXN5KSBzZXRDb25maXJtRGVsZXRlKGZhbHNlKTtcbiAgICAgICAgICAgIH19XG4gICAgICAgICAgPlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJnYXAtNCBncmlkIHAtWzI2cHhdIG1heC1bNjQwcHhdOnB4LVsxOHB4XSBtYXgtWzY0MHB4XTpwdC1bMjJweF0gbWF4LVs2NDBweF06cGItWzI2cHhdXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cIm0tMCBmb250LWJvbGQgYmxvY2sgdGV4dC1bMTBweF0gdHJhY2tpbmctWzAuMWVtXSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICBERUxFVEUgUFJPSkVDVFxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgIDxoMlxuICAgICAgICAgICAgICAgIGlkPVwicnVraC1wcm9qZWN0LWRlbGV0ZS10aXRsZVwiXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwibS0wIGZvbnQtc2VtaWJvbGQgdGV4dC1bMjFweF0gdHJhY2tpbmctWy0wLjAyNWVtXSB0ZXh0LWZvcmVncm91bmRcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgRGVsZXRlIFx1MjAxQ3twcm9qZWN0Lm5hbWV9XHUyMDFEP1xuICAgICAgICAgICAgICA8L2gyPlxuICAgICAgICAgICAgICA8cFxuICAgICAgICAgICAgICAgIGlkPVwicnVraC1wcm9qZWN0LWRlbGV0ZS1kZXNjcmlwdGlvblwiXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiLW10LTEgbWItMC41IHRleHQtWzEzcHhdIGxlYWRpbmctWzEuNjVdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiXG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICBUaGlzIHJlbW92ZXMgdGhlIHByb2plY3QgYW5kIGl0cyBsaW5rcy4gWW91ciBjb252ZXJzYXRpb25zIGFuZFxuICAgICAgICAgICAgICAgIGZpbGVzIHdpbGwgcmVtYWluIGluIHlvdXIgd29ya3NwYWNlLlxuICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwibXQtMSBmbGV4IGp1c3RpZnktZW5kIGdhcC1bOXB4XVwiPlxuICAgICAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dTZWNvbmRhcnlCdG5DbGFzc31cbiAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgYXV0b0ZvY3VzXG4gICAgICAgICAgICAgICAgICBkaXNhYmxlZD17YnVzeX1cbiAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldENvbmZpcm1EZWxldGUoZmFsc2UpfVxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIENhbmNlbFxuICAgICAgICAgICAgICAgIDwvQnV0dG9uPlxuICAgICAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17ZGFuZ2VyQnRuQ2xhc3N9XG4gICAgICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgICAgIGRpc2FibGVkPXtidXN5fVxuICAgICAgICAgICAgICAgICAgYXJpYS1sYWJlbD1cIkNvbmZpcm0gZGVsZXRlIHByb2plY3RcIlxuICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICB2b2lkIHJlbW92ZVByb2plY3QoKTtcbiAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAge2J1c3kgPyBcIkRlbGV0aW5nXHUyMDI2XCIgOiBcIkRlbGV0ZSBwcm9qZWN0XCJ9XG4gICAgICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9zZWN0aW9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICl9XG4gICAgICB7ZWRpdGluZyAmJiBwcm9qZWN0ICYmIChcbiAgICAgICAgPGRpdlxuICAgICAgICAgIGNsYXNzTmFtZT1cInJ1a2gtcHJvamVjdC1kaWFsb2ctYmFja2Ryb3AgaW5zZXQtMCBwLTUgbWF4LVs2NDBweF06cC0wIGZpeGVkIHotWzMwMF0gZ3JpZCBwbGFjZS1pdGVtcy1jZW50ZXIgYmctc2NyaW0gbWF4LVs2NDBweF06aXRlbXMtZW5kXCJcbiAgICAgICAgICBvbk1vdXNlRG93bj17KGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBpZiAoZXZlbnQudGFyZ2V0ID09PSBldmVudC5jdXJyZW50VGFyZ2V0ICYmICFidXN5KVxuICAgICAgICAgICAgICBzZXRFZGl0aW5nKGZhbHNlKTtcbiAgICAgICAgICB9fVxuICAgICAgICA+XG4gICAgICAgICAgPHNlY3Rpb25cbiAgICAgICAgICAgIGNsYXNzTmFtZT1cIm1heC1oLVttaW4oOTBkdmgsNzIwcHgpXSB3LVttaW4oMTAwJSw1MjBweCldIG92ZXJmbG93LXktYXV0byByb3VuZGVkLVsxOHB4XSBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1jYXJkIHNoYWRvdy1tZCBtYXgtWzY0MHB4XTptYXgtaC1bOTJkdmhdIG1heC1bNjQwcHhdOnctZnVsbCBtYXgtWzY0MHB4XTpyb3VuZGVkLWItbm9uZVwiXG4gICAgICAgICAgICByb2xlPVwiZGlhbG9nXCJcbiAgICAgICAgICAgIGFyaWEtbW9kYWw9XCJ0cnVlXCJcbiAgICAgICAgICAgIGFyaWEtbGFiZWxsZWRieT1cInJ1a2gtcHJvamVjdC1kaWFsb2ctdGl0bGVcIlxuICAgICAgICAgICAgb25LZXlEb3duPXsoZXZlbnQpID0+IHtcbiAgICAgICAgICAgICAgaWYgKGV2ZW50LmtleSA9PT0gXCJFc2NhcGVcIiAmJiAhYnVzeSkgc2V0RWRpdGluZyhmYWxzZSk7XG4gICAgICAgICAgICB9fVxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxmb3JtXG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cImdhcC0zLjUgZ3JpZCBwLVsyNnB4XSBtYXgtWzY0MHB4XTpweC1bMThweF0gbWF4LVs2NDBweF06cHQtWzIycHhdIG1heC1bNjQwcHhdOnBiLVsyNnB4XVwiXG4gICAgICAgICAgICAgIG9uU3VibWl0PXtzYXZlfVxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJtLTAgZm9udC1ib2xkIGJsb2NrIHRleHQtWzEwcHhdIHRyYWNraW5nLVswLjFlbV0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAge3Byb2plY3QgPyBcIlBST0pFQ1QgU0VUVElOR1NcIiA6IFwiTkVXIFBST0pFQ1RcIn1cbiAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICA8aDJcbiAgICAgICAgICAgICAgICBpZD1cInJ1a2gtcHJvamVjdC1kaWFsb2ctdGl0bGVcIlxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cIm0tMCBmb250LXNlbWlib2xkIHRleHQtWzIycHhdIHRyYWNraW5nLVstMC4wMjVlbV0gdGV4dC1mb3JlZ3JvdW5kXCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIHtwcm9qZWN0ID8gXCJFZGl0IHByb2plY3RcIiA6IFwiQ3JlYXRlIGEgbmV3IHByb2plY3RcIn1cbiAgICAgICAgICAgICAgPC9oMj5cbiAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwiLW10LVs3cHhdIG1iLVszcHhdIHRleHQtWzEycHhdIGxlYWRpbmctWzEuNl0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgR2l2ZSB0aGlzIHdvcmtzcGFjZSBhIGNsZWFyIG5hbWUgYW5kIGEgc2hvcnQgZGVzY3JpcHRpb24gc28gaXRcbiAgICAgICAgICAgICAgICBpcyBlYXN5IHRvIGZpbmQgbGF0ZXIuXG4gICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT17Y3dGaWVsZExhYmVsQ2xhc3N9PlxuICAgICAgICAgICAgICAgIFByb2plY3QgbmFtZVxuICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtgJHtjd0lucHV0Q2xhc3N9IGJnLWJhY2tncm91bmRgfVxuICAgICAgICAgICAgICAgICAgYXV0b0ZvY3VzXG4gICAgICAgICAgICAgICAgICBhcmlhLWxhYmVsPVwiUHJvamVjdCBuYW1lXCJcbiAgICAgICAgICAgICAgICAgIG1heExlbmd0aD17MTAwfVxuICAgICAgICAgICAgICAgICAgcmVxdWlyZWRcbiAgICAgICAgICAgICAgICAgIHZhbHVlPXtuYW1lfVxuICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhldmVudCkgPT4gc2V0TmFtZShldmVudC50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICAgICAgZGlzYWJsZWQ9e2J1c3l9XG4gICAgICAgICAgICAgICAgICBwbGFjZWhvbGRlcj1cImUuZy4gV2Vic2l0ZSByZWRlc2lnblwiXG4gICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT17Y3dGaWVsZExhYmVsQ2xhc3N9PlxuICAgICAgICAgICAgICAgIEluc3RydWN0aW9ucyBcdTAwQjcgb3B0aW9uYWxcbiAgICAgICAgICAgICAgICA8dGV4dGFyZWFcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YCR7Y3dUZXh0YXJlYUNsYXNzfSBiZy1iYWNrZ3JvdW5kYH1cbiAgICAgICAgICAgICAgICAgIGFyaWEtbGFiZWw9XCJQcm9qZWN0IGluc3RydWN0aW9uc1wiXG4gICAgICAgICAgICAgICAgICBtYXhMZW5ndGg9ezIwMDB9XG4gICAgICAgICAgICAgICAgICByb3dzPXs0fVxuICAgICAgICAgICAgICAgICAgdmFsdWU9e2Rlc2NyaXB0aW9ufVxuICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhldmVudCkgPT4gc2V0RGVzY3JpcHRpb24oZXZlbnQudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgICAgICAgIGRpc2FibGVkPXtidXN5fVxuICAgICAgICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCJXaGF0IHNob3VsZCBSdWtoIGtub3cgYWJvdXQgdGhpcyBwcm9qZWN0P1wiXG4gICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwibS0wIHB4LTMgcm91bmRlZC1bOXB4XSBiZy1tdXRlZCBweS1bMTFweF0gdGV4dC1bMTBweF0gbGVhZGluZy1bMS42XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICBPbmx5IHlvdSBjYW4gYWNjZXNzIHRoaXMgcHJvamVjdC4gTGlua2luZyBhIGZpbGUgb3IgY29udmVyc2F0aW9uXG4gICAgICAgICAgICAgICAgZG9lcyBub3QgYXV0aG9yaXplIGFuIEFnZW50IHRvIHJlYWQgb3IgYWN0IG9uIGl0LlxuICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwibXQtMSBmbGV4IGp1c3RpZnktZW5kIGdhcC1bOXB4XVwiPlxuICAgICAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dTZWNvbmRhcnlCdG5DbGFzc31cbiAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgZGlzYWJsZWQ9e2J1c3l9XG4gICAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBzZXRFZGl0aW5nKGZhbHNlKX1cbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICBDYW5jZWxcbiAgICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgICAgICA8QnV0dG9uXG4gICAgICAgICAgICAgICAgICB0eXBlPVwic3VibWl0XCJcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dQcmltYXJ5Q29tcGFjdENsYXNzfVxuICAgICAgICAgICAgICAgICAgZGlzYWJsZWQ9e2J1c3kgfHwgIW5hbWUudHJpbSgpfVxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIHtidXN5ID8gXCJTYXZpbmdcdTIwMjZcIiA6IFwiU2F2ZSBwcm9qZWN0XCJ9XG4gICAgICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9mb3JtPlxuICAgICAgICAgIDwvc2VjdGlvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuICAgIDwvc2VjdGlvbj5cbiAgKTtcbn1cbiIsICJjb25zdCBpY29uUGF0aHM6IFJlY29yZDxzdHJpbmcsIHN0cmluZ1tdPiA9IHtcbiAgY2hhdDogW1wiTTQgNGgxNnYxMkg5bC01IDRWNFpcIl0sXG4gIGxheW91dDogW1wiTTMgNGgxOHYxNkgzelwiLCBcIk0zIDloMThcIiwgXCJNOSA5djExXCJdLFxuICBzZWFyY2g6IFtcIk0xMC41IDE3YTYuNSA2LjUgMCAxIDAgMC0xMyA2LjUgNi41IDAgMCAwIDAgMTNaXCIsIFwibTE2IDE2IDUgNVwiXSxcbiAgZ3JpZDogW1wiTTMgM2g2djZIM3pcIiwgXCJNMTUgM2g2djZoLTZ6XCIsIFwiTTMgMTVoNnY2SDN6XCIsIFwiTTE1IDE1aDZ2NmgtNnpcIl0sXG4gIGNsb2NrOiBbXCJNMTIgMjFhOSA5IDAgMSAwIDAtMTggOSA5IDAgMCAwIDAgMThaXCIsIFwiTTEyIDd2NWwzIDJcIl0sXG4gIG1lbnU6IFtcIk00IDZoMTZcIiwgXCJNNCAxMmgxNlwiLCBcIk00IDE4aDE2XCJdLFxuICBzbGlkZXJzOiBbXCJNNyAzdjE4XCIsIFwiTTE3IDN2MThcIiwgXCJNMyA4aDhcIiwgXCJNMTMgMTZoOFwiXSxcbiAgc2V0dGluZ3M6IFtcbiAgICBcIk0xMiA4LjVhMy41IDMuNSAwIDEgMCAwIDcgMy41IDMuNSAwIDAgMCAwLTdaXCIsXG4gICAgXCJNMTkuNCAxMy41YTcuNiA3LjYgMCAwIDAgMC0zbDEuNS0xLjEtMS41LTIuNi0xLjguN2E3LjcgNy43IDAgMCAwLTIuNi0xLjVMMTQuNyA0aC0zLjRsLS4zIDJhNy43IDcuNyAwIDAgMC0yLjYgMS41bC0xLjgtLjctMS41IDIuNiAxLjUgMS4xYTcuNiA3LjYgMCAwIDAgMCAzbC0xLjUgMS4xIDEuNSAyLjYgMS44LS43YTcuNyA3LjcgMCAwIDAgMi42IDEuNWwuMyAyaDMuNGwuMy0yYTcuNyA3LjcgMCAwIDAgMi42LTEuNWwxLjguNyAxLjUtMi42LTEuNS0xLjFaXCIsXG4gIF0sXG4gIFwibG9nLW91dFwiOiBbXCJNMTAgMTdsNS01LTUtNVwiLCBcIk0xNSAxMkgzXCIsIFwiTTEyIDNoN3YxOGgtN1wiXSxcbiAgcGx1czogW1wiTTEyIDR2MTZcIiwgXCJNNCAxMmgxNlwiXSxcbiAgYXJyb3c6IFtcIk0xMiAyMFY0XCIsIFwibTUgMTEgNy03IDcgN1wiXSxcbiAgaG9tZTogW1wiTTMgMTAuNSAxMiAzbDkgNy41XCIsIFwiTTUgOXYxMWgxNFY5XCIsIFwiTTkgMjB2LTZoNnY2XCJdLFxuICBhY3Rpdml0eTogW1wiTTMgMTJoNGwzLTggNCAxNiAzLThoNFwiXSxcbiAgdGFyZ2V0OiBbXG4gICAgXCJNMTIgMjFhOSA5IDAgMSAwIDAtMTggOSA5IDAgMCAwIDAgMThaXCIsXG4gICAgXCJNMTIgMTdhNSA1IDAgMSAwIDAtMTAgNSA1IDAgMCAwIDAgMTBaXCIsXG4gICAgXCJNMTIgMTNhMSAxIDAgMSAwIDAtMiAxIDEgMCAwIDAgMCAyWlwiLFxuICBdLFxuICBjYWxlbmRhcjogW1wiTTQgNWgxNnYxNkg0elwiLCBcIk04IDN2NFwiLCBcIk0xNiAzdjRcIiwgXCJNNCAxMGgxNlwiXSxcbiAgZ2xvYmU6IFtcbiAgICBcIk0xMiAyMWE5IDkgMCAxIDAgMC0xOCA5IDkgMCAwIDAgMCAxOFpcIixcbiAgICBcIk0zIDEyaDE4XCIsXG4gICAgXCJNMTIgM2ExNSAxNSAwIDAgMSAwIDE4XCIsXG4gICAgXCJNMTIgM2ExNSAxNSAwIDAgMCAwIDE4XCIsXG4gIF0sXG4gIFwiZmlsZS10ZXh0XCI6IFtcIk02IDNoOGw0IDR2MTRINnpcIiwgXCJNMTQgM3Y1aDRcIiwgXCJNOSAxMmg2XCIsIFwiTTkgMTZoNlwiXSxcbiAgZm9sZGVyOiBbXCJNMyA2aDdsMiAyaDl2MTFIM3pcIiwgXCJNMyA5aDE4XCJdLFxuICBcImFycm93LWxlZnRcIjogW1wiTTE5IDEySDVcIiwgXCJtMTIgMTktNy03IDctN1wiXSxcbiAgXCJhcnJvdy1yaWdodFwiOiBbXCJNNSAxMmgxNFwiLCBcIm0xMiA1IDcgNy03IDdcIl0sXG4gIHNoaWVsZDogW1wiTTEyIDIyczgtNCA4LTEwVjVsLTgtMy04IDN2N2MwIDYgOCAxMCA4IDEwWlwiLCBcIm05IDEyIDIgMiA0LTRcIl0sXG4gIHRlcm1pbmFsOiBbXCJNNCA1aDE2djE0SDR6XCIsIFwibTggOSAzIDMtMyAzXCIsIFwiTTEzIDE1aDNcIl0sXG4gIHdhbGxldDogW1wiTTQgNmgxNnYxNEg0elwiLCBcIk02IDZsMi0zaDEwXCIsIFwiTTE1IDEyaDVcIiwgXCJNMTYuNSAxMmguMDFcIl0sXG4gIGhhbmRzaGFrZTogW1wiTTMgMTJoNWwyLTIgNCA0IDMtMiA0IDJcIiwgXCJtMyAxMiAzIDUgNC0yXCIsIFwibTEzIDE0IDMgMyA0LTJcIl0sXG59O1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gTmF2aWdhdGlvbkljb24oeyBuYW1lIH06IHsgbmFtZTogc3RyaW5nIH0pIHtcbiAgcmV0dXJuIChcbiAgICA8c3ZnXG4gICAgICB2aWV3Qm94PVwiMCAwIDI0IDI0XCJcbiAgICAgIGZpbGw9XCJub25lXCJcbiAgICAgIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiXG4gICAgICBzdHJva2VXaWR0aD1cIjEuNjVcIlxuICAgICAgc3Ryb2tlTGluZWNhcD1cInJvdW5kXCJcbiAgICAgIHN0cm9rZUxpbmVqb2luPVwicm91bmRcIlxuICAgICAgYXJpYS1oaWRkZW49XCJ0cnVlXCJcbiAgICA+XG4gICAgICB7KGljb25QYXRoc1tuYW1lXSA/PyBbXSkubWFwKChwYXRoLCBpbmRleCkgPT4gKFxuICAgICAgICA8cGF0aCBkPXtwYXRofSBrZXk9e2luZGV4fSAvPlxuICAgICAgKSl9XG4gICAgPC9zdmc+XG4gICk7XG59XG4iLCAiaW1wb3J0IHsgdXNlUmVmLCB0eXBlIENoYW5nZUV2ZW50IH0gZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgdHlwZSB7XG4gIENvbnZlcnNhdGlvblJlY29yZCxcbiAgUHJvamVjdERldGFpbCxcbiAgUHJvamVjdFJlc291cmNlLFxuICBTb3VyY2VEb2N1bWVudCxcbn0gZnJvbSBcIkBydWtoL2Nvd29ya2VyLWNsaWVudFwiO1xuaW1wb3J0IE5hdmlnYXRpb25JY29uIGZyb20gXCIuLi8uLi9Xb3Jrc3BhY2VOYXZpZ2F0aW9uSWNvblwiO1xuaW1wb3J0IHsgQnV0dG9uIH0gZnJvbSBcIkBydWtoL2Rlc2lnbi1zeXN0ZW1cIjtcbmltcG9ydCB7XG4gIGN3RXJyb3JDbGFzcyxcbiAgY3dJbnB1dENsYXNzLFxuICBjd05vdGljZUNsYXNzLFxuICBjd1ByaW1hcnlDb21wYWN0Q2xhc3MsXG4gIGN3U2Vjb25kYXJ5QnRuQ2xhc3MsXG4gIGN3VGV4dEJ0bkNsYXNzLFxufSBmcm9tIFwiLi4vLi4vdWlDbGFzc2VzXCI7XG5leHBvcnQgZnVuY3Rpb24gdXBkYXRlZExhYmVsKHZhbHVlOiBzdHJpbmcpIHtcbiAgY29uc3QgdGltZXN0YW1wID0gRGF0ZS5wYXJzZSh2YWx1ZSk7XG4gIGlmICghTnVtYmVyLmlzRmluaXRlKHRpbWVzdGFtcCkpIHJldHVybiBcIlJlY2VudGx5IHVwZGF0ZWRcIjtcbiAgY29uc3QgZGF0ZSA9IG5ldyBEYXRlKHRpbWVzdGFtcCk7XG4gIGNvbnN0IHRvZGF5ID0gbmV3IERhdGUoKTtcbiAgY29uc3QgZGF5TnVtYmVyID0gKGRheTogRGF0ZSkgPT5cbiAgICBEYXRlLlVUQyhkYXkuZ2V0RnVsbFllYXIoKSwgZGF5LmdldE1vbnRoKCksIGRheS5nZXREYXRlKCkpO1xuICBjb25zdCBhZ2UgPSBNYXRoLmZsb29yKChkYXlOdW1iZXIodG9kYXkpIC0gZGF5TnVtYmVyKGRhdGUpKSAvIDg2NDAwMDAwKTtcbiAgaWYgKGFnZSA9PT0gMCkgcmV0dXJuIFwidG9kYXlcIjtcbiAgaWYgKGFnZSA9PT0gMSkgcmV0dXJuIFwieWVzdGVyZGF5XCI7XG4gIGlmIChhZ2UgPiAxICYmIGFnZSA8IDcpXG4gICAgcmV0dXJuIG5ldyBJbnRsLkRhdGVUaW1lRm9ybWF0KHVuZGVmaW5lZCwgeyB3ZWVrZGF5OiBcImxvbmdcIiB9KS5mb3JtYXQoZGF0ZSk7XG4gIHJldHVybiBuZXcgSW50bC5EYXRlVGltZUZvcm1hdCh1bmRlZmluZWQsIHtcbiAgICBtb250aDogXCJzaG9ydFwiLFxuICAgIGRheTogXCJudW1lcmljXCIsXG4gIH0pLmZvcm1hdChkYXRlKTtcbn1cblxuZXhwb3J0IHR5cGUgUHJvamVjdFRhYiA9IFwib3ZlcnZpZXdcIiB8IFwiY2hhdHNcIiB8IFwiZmlsZXNcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIFByb2plY3REZXRhaWxQYW5lbCh7XG4gIHByb2plY3QsXG4gIGFjdGl2ZVRhYixcbiAgc2V0QWN0aXZlVGFiLFxuICBiYWNrVG9Qcm9qZWN0cyxcbiAgZWRpdFByb2plY3QsXG4gIGNvbmZpcm1EZWxldGUsXG4gIHJlZnJlc2hQcm9qZWN0LFxuICBjaGF0cyxcbiAgZmlsZXMsXG4gIHJlc291cmNlLFxuICBzZXRSZXNvdXJjZSxcbiAgbGluayxcbiAgdW5saW5rLFxuICB1cGxvYWRGaWxlLFxuICBlcnJvcixcbiAgbm90aWNlLFxuICBidXN5LFxufToge1xuICBwcm9qZWN0OiBQcm9qZWN0RGV0YWlsO1xuICBhY3RpdmVUYWI6IFByb2plY3RUYWI7XG4gIHNldEFjdGl2ZVRhYih0YWI6IFByb2plY3RUYWIpOiB2b2lkO1xuICBiYWNrVG9Qcm9qZWN0cygpOiB2b2lkO1xuICBlZGl0UHJvamVjdCgpOiB2b2lkO1xuICBjb25maXJtRGVsZXRlKCk6IHZvaWQ7XG4gIHJlZnJlc2hQcm9qZWN0KCk6IHZvaWQ7XG4gIGNoYXRzOiBDb252ZXJzYXRpb25SZWNvcmRbXTtcbiAgZmlsZXM6IFNvdXJjZURvY3VtZW50W107XG4gIHJlc291cmNlOiBzdHJpbmc7XG4gIHNldFJlc291cmNlKHZhbHVlOiBzdHJpbmcpOiB2b2lkO1xuICBsaW5rKCk6IFByb21pc2U8dm9pZD47XG4gIHVubGluayh0eXBlOiBcImNvbnZlcnNhdGlvblwiIHwgXCJkb2N1bWVudFwiLCBpZDogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgdXBsb2FkRmlsZShldmVudDogQ2hhbmdlRXZlbnQ8SFRNTElucHV0RWxlbWVudD4pOiBQcm9taXNlPHZvaWQ+O1xuICBlcnJvcjogc3RyaW5nO1xuICBub3RpY2U6IHN0cmluZztcbiAgYnVzeTogYm9vbGVhbjtcbn0pIHtcbiAgY29uc3QgdXBsb2FkUmVmID0gdXNlUmVmPEhUTUxJbnB1dEVsZW1lbnQ+KG51bGwpO1xuICBjb25zdCBwcm9qZWN0Q2hhdHMgPSBwcm9qZWN0LnJlc291cmNlcy5maWx0ZXIoXG4gICAgKGl0ZW0pID0+IGl0ZW0ucmVzb3VyY2VfdHlwZSA9PT0gXCJjb252ZXJzYXRpb25cIixcbiAgKTtcbiAgY29uc3QgcHJvamVjdEZpbGVzID0gcHJvamVjdC5yZXNvdXJjZXMuZmlsdGVyKFxuICAgIChpdGVtKSA9PiBpdGVtLnJlc291cmNlX3R5cGUgPT09IFwiZG9jdW1lbnRcIixcbiAgKTtcbiAgY29uc3QgcmVjZW50Q2hhdHMgPSBwcm9qZWN0Q2hhdHNcbiAgICAubWFwKChpdGVtKSA9PiAoe1xuICAgICAgLi4uaXRlbSxcbiAgICAgIHVwZGF0ZWRfYXQ6XG4gICAgICAgIGNoYXRzLmZpbmQoKGNoYXQpID0+IGNoYXQuaWQgPT09IGl0ZW0ucmVzb3VyY2VfaWQpPy51cGRhdGVkX2F0ID8/XG4gICAgICAgIHByb2plY3QudXBkYXRlZF9hdCxcbiAgICB9KSlcbiAgICAuc29ydCgoYSwgYikgPT4gRGF0ZS5wYXJzZShiLnVwZGF0ZWRfYXQpIC0gRGF0ZS5wYXJzZShhLnVwZGF0ZWRfYXQpKTtcbiAgY29uc3QgYXZhaWxhYmxlQ2hhdHMgPSBjaGF0cy5maWx0ZXIoXG4gICAgKGl0ZW0pID0+XG4gICAgICAhcHJvamVjdC5yZXNvdXJjZXMuc29tZShcbiAgICAgICAgKGxpbmspID0+XG4gICAgICAgICAgbGluay5yZXNvdXJjZV90eXBlID09PSBcImNvbnZlcnNhdGlvblwiICYmIGxpbmsucmVzb3VyY2VfaWQgPT09IGl0ZW0uaWQsXG4gICAgICApLFxuICApO1xuICBjb25zdCBhdmFpbGFibGVGaWxlcyA9IGZpbGVzLmZpbHRlcihcbiAgICAoaXRlbSkgPT5cbiAgICAgICFwcm9qZWN0LnJlc291cmNlcy5zb21lKFxuICAgICAgICAobGluaykgPT5cbiAgICAgICAgICBsaW5rLnJlc291cmNlX3R5cGUgPT09IFwiZG9jdW1lbnRcIiAmJiBsaW5rLnJlc291cmNlX2lkID09PSBpdGVtLmlkLFxuICAgICAgKSxcbiAgKTtcblxuICBjb25zdCBwYW5lbENsYXNzID1cbiAgICBcIm1pbi13LTAgcm91bmRlZC1bMTVweF0gYm9yZGVyIGJvcmRlci1ib3JkZXIgYmctY2FyZCBwLTUgbWF4LVs2NDBweF06cC00XCI7XG4gIGNvbnN0IHJvd0NsYXNzID1cbiAgICBcImZsZXggbWluLXctMCBpdGVtcy1jZW50ZXIgZ2FwLTMgYm9yZGVyLWIgYm9yZGVyLWJvcmRlciBweS1bMTNweF0gbGFzdDpib3JkZXItYi0wIG1heC1bNjQwcHhdOmdhcC1bOXB4XVwiO1xuICBjb25zdCBpY29uV3JhcENsYXNzID1cbiAgICBcImdyaWQgc2l6ZS05IHNocmluay0wIHBsYWNlLWl0ZW1zLWNlbnRlciByb3VuZGVkLVsxMHB4XSBiZy1tdXRlZCB0ZXh0LXByaW1hcnkgWyZfc3ZnXTpzaXplLVsxOHB4XVwiO1xuICBjb25zdCBlbXB0eUlubGluZUNsYXNzID1cbiAgICBcImZsZXggZmxleC1jb2wgaXRlbXMtY2VudGVyIHB4LTMgcGItWzE4cHhdIHB0LTYgdGV4dC1jZW50ZXJcIjtcbiAgY29uc3QgZW1wdHlJY29uQ2xhc3MgPVxuICAgIFwibWItMi41IGdyaWQgc2l6ZS1bMzhweF0gcGxhY2UtaXRlbXMtY2VudGVyIHJvdW5kZWQtWzExcHhdIGJnLW11dGVkIHRleHQtbXV0ZWQtZm9yZWdyb3VuZCBbJl9zdmddOnNpemUtWzE5cHhdXCI7XG4gIGNvbnN0IGVtcHR5Q3RhQ2xhc3MgPVxuICAgIFwiaW5saW5lLWZsZXggbWluLWgtWzM0cHhdIGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciByb3VuZGVkLVs5cHhdIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcHgtWzExcHhdIHB5LVs3cHhdIHRleHQtWzExcHhdIGZvbnQtc2VtaWJvbGQgdGV4dC1wcmltYXJ5IG5vLXVuZGVybGluZSBjdXJzb3ItcG9pbnRlciBob3ZlcjpiZy1wcmltYXJ5LXNvZnRcIjtcblxuICBmdW5jdGlvbiBjb252ZXJzYXRpb25Sb3coaXRlbTogUHJvamVjdFJlc291cmNlKSB7XG4gICAgcmV0dXJuIChcbiAgICAgIDxsaSBjbGFzc05hbWU9e3Jvd0NsYXNzfSBrZXk9e2l0ZW0ucmVzb3VyY2VfaWR9PlxuICAgICAgICA8c3BhbiBjbGFzc05hbWU9e2ljb25XcmFwQ2xhc3N9PlxuICAgICAgICAgIDxOYXZpZ2F0aW9uSWNvbiBuYW1lPVwiY2hhdFwiIC8+XG4gICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJtaW4tdy0wIGdhcC0xIGZsZXggZmxleC0xIGZsZXgtY29sXCI+XG4gICAgICAgICAgPGFcbiAgICAgICAgICAgIGNsYXNzTmFtZT1cImZvbnQtc2VtaWJvbGQgdHJ1bmNhdGUgdGV4dC1bMTJweF0gdGV4dC1wcmltYXJ5IG5vLXVuZGVybGluZSBob3Zlcjp1bmRlcmxpbmVcIlxuICAgICAgICAgICAgaHJlZj17XG4gICAgICAgICAgICAgIFwiL2Nvd29ya2VyP2NvbnZlcnNhdGlvbj1cIiArXG4gICAgICAgICAgICAgIGVuY29kZVVSSUNvbXBvbmVudChpdGVtLnJlc291cmNlX2lkKSArXG4gICAgICAgICAgICAgIFwiJnByb2plY3Q9XCIgK1xuICAgICAgICAgICAgICBlbmNvZGVVUklDb21wb25lbnQocHJvamVjdC5pZClcbiAgICAgICAgICAgIH1cbiAgICAgICAgICA+XG4gICAgICAgICAgICB7aXRlbS50aXRsZX1cbiAgICAgICAgICA8L2E+XG4gICAgICAgICAgPHNtYWxsIGNsYXNzTmFtZT1cInRleHQtWzEwcHhdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgQ29udmVyc2F0aW9uXG4gICAgICAgICAgPC9zbWFsbD5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxCdXR0b25cbiAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICBjbGFzc05hbWU9e2Ake2N3VGV4dEJ0bkNsYXNzfSBwLTEuNSBzaHJpbmstMCB0ZXh0LVsxMHB4XWB9XG4gICAgICAgICAgZGlzYWJsZWQ9e2J1c3l9XG4gICAgICAgICAgYXJpYS1sYWJlbD17XCJSZW1vdmUgXCIgKyBpdGVtLnRpdGxlICsgXCIgZnJvbSBwcm9qZWN0XCJ9XG4gICAgICAgICAgb25DbGljaz17KCkgPT4ge1xuICAgICAgICAgICAgdm9pZCB1bmxpbmsoXCJjb252ZXJzYXRpb25cIiwgaXRlbS5yZXNvdXJjZV9pZCk7XG4gICAgICAgICAgfX1cbiAgICAgICAgPlxuICAgICAgICAgIFJlbW92ZVxuICAgICAgICA8L0J1dHRvbj5cbiAgICAgIDwvbGk+XG4gICAgKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGZpbGVSb3coaXRlbTogUHJvamVjdFJlc291cmNlKSB7XG4gICAgY29uc3Qgc291cmNlID0gZmlsZXMuZmluZCgoZmlsZSkgPT4gZmlsZS5pZCA9PT0gaXRlbS5yZXNvdXJjZV9pZCk7XG4gICAgcmV0dXJuIChcbiAgICAgIDxsaSBjbGFzc05hbWU9e3Jvd0NsYXNzfSBrZXk9e2l0ZW0ucmVzb3VyY2VfaWR9PlxuICAgICAgICA8c3BhbiBjbGFzc05hbWU9e2ljb25XcmFwQ2xhc3N9PlxuICAgICAgICAgIDxOYXZpZ2F0aW9uSWNvbiBuYW1lPVwiZmlsZS10ZXh0XCIgLz5cbiAgICAgICAgPC9zcGFuPlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIm1pbi13LTAgZ2FwLTEgZmxleCBmbGV4LTEgZmxleC1jb2xcIj5cbiAgICAgICAgICA8c3Ryb25nIGNsYXNzTmFtZT1cImZvbnQtc2VtaWJvbGQgdHJ1bmNhdGUgdGV4dC1bMTJweF0gdGV4dC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICB7aXRlbS50aXRsZX1cbiAgICAgICAgICA8L3N0cm9uZz5cbiAgICAgICAgICA8c21hbGwgY2xhc3NOYW1lPVwidGV4dC1bMTBweF0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICB7c291cmNlXG4gICAgICAgICAgICAgID8gTWF0aC5jZWlsKHNvdXJjZS5ieXRlX3NpemUgLyAxMDI0KSArIFwiIEtCIFx1MDBCNyBcIiArIHNvdXJjZS5zdGF0ZVxuICAgICAgICAgICAgICA6IFwiUHJvamVjdCBmaWxlXCJ9XG4gICAgICAgICAgPC9zbWFsbD5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxCdXR0b25cbiAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICBjbGFzc05hbWU9e2Ake2N3VGV4dEJ0bkNsYXNzfSBwLTEuNSBzaHJpbmstMCB0ZXh0LVsxMHB4XWB9XG4gICAgICAgICAgZGlzYWJsZWQ9e2J1c3l9XG4gICAgICAgICAgYXJpYS1sYWJlbD17XCJSZW1vdmUgXCIgKyBpdGVtLnRpdGxlICsgXCIgZnJvbSBwcm9qZWN0XCJ9XG4gICAgICAgICAgb25DbGljaz17KCkgPT4ge1xuICAgICAgICAgICAgdm9pZCB1bmxpbmsoXCJkb2N1bWVudFwiLCBpdGVtLnJlc291cmNlX2lkKTtcbiAgICAgICAgICB9fVxuICAgICAgICA+XG4gICAgICAgICAgUmVtb3ZlXG4gICAgICAgIDwvQnV0dG9uPlxuICAgICAgPC9saT5cbiAgICApO1xuICB9XG5cbiAgY29uc3QgbGlua0V4aXN0aW5nV29yayA9IChcbiAgICA8c2VjdGlvblxuICAgICAgY2xhc3NOYW1lPXtgJHtwYW5lbENsYXNzfSBweC01IHB5LVsxOXB4XWB9XG4gICAgICBhcmlhLWxhYmVsPVwiQWRkIGV4aXN0aW5nIHdvcmtcIlxuICAgID5cbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwibWItMy41IGdhcC0zLjUgZmxleCBpdGVtcy1zdGFydCBqdXN0aWZ5LWJldHdlZW5cIj5cbiAgICAgICAgPGRpdj5cbiAgICAgICAgICA8aDIgY2xhc3NOYW1lPVwibS0wIGZvbnQtc2VtaWJvbGQgdGV4dC1bMTVweF0gdGV4dC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICBCcmluZyBleGlzdGluZyB3b3JrIGludG8gdGhpcyBwcm9qZWN0XG4gICAgICAgICAgPC9oMj5cbiAgICAgICAgICA8cCBjbGFzc05hbWU9XCJtYi0wIG10LVs1cHhdIHRleHQtWzExcHhdIGxlYWRpbmctWzEuNTVdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgTGluayBjb252ZXJzYXRpb25zIGFuZCBmaWxlcyBhbHJlYWR5IHNhdmVkIGluIHlvdXIgd29ya3NwYWNlLlxuICAgICAgICAgIDwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZ2FwLTMgbWF4LVs2NDBweF06Z2FwLTIgZ3JpZCBncmlkLWNvbHMtW21pbm1heCgxNjBweCwuNjVmcilfbWlubWF4KDIyMHB4LDEuNWZyKV9hdXRvXSBpdGVtcy1jZW50ZXIgbWF4LVs2NDBweF06Z3JpZC1jb2xzLTFcIj5cbiAgICAgICAgPGxhYmVsXG4gICAgICAgICAgY2xhc3NOYW1lPVwiZm9udC1zZW1pYm9sZCB0ZXh0LVsxMnB4XSB0ZXh0LWZvcmVncm91bmRcIlxuICAgICAgICAgIGh0bWxGb3I9XCJydWtoLXByb2plY3QtbGluay1zZWxlY3RcIlxuICAgICAgICA+XG4gICAgICAgICAgTGluayBleGlzdGluZyB3b3JrXG4gICAgICAgIDwvbGFiZWw+XG4gICAgICAgIDxzZWxlY3RcbiAgICAgICAgICBpZD1cInJ1a2gtcHJvamVjdC1saW5rLXNlbGVjdFwiXG4gICAgICAgICAgY2xhc3NOYW1lPXtgJHtjd0lucHV0Q2xhc3N9IHB5LTIgbWluLWgtWzQwcHhdIGJnLWJhY2tncm91bmQgdGV4dC1bMTJweF1gfVxuICAgICAgICAgIHZhbHVlPXtyZXNvdXJjZX1cbiAgICAgICAgICBkaXNhYmxlZD17YnVzeX1cbiAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiBzZXRSZXNvdXJjZShldmVudC50YXJnZXQudmFsdWUpfVxuICAgICAgICA+XG4gICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cIlwiPkNob29zZSBhIGNvbnZlcnNhdGlvbiBvciBmaWxlPC9vcHRpb24+XG4gICAgICAgICAge2F2YWlsYWJsZUNoYXRzLmxlbmd0aCA+IDAgJiYgKFxuICAgICAgICAgICAgPG9wdGdyb3VwIGxhYmVsPVwiQ29udmVyc2F0aW9uc1wiPlxuICAgICAgICAgICAgICB7YXZhaWxhYmxlQ2hhdHMubWFwKChpdGVtKSA9PiAoXG4gICAgICAgICAgICAgICAgPG9wdGlvbiBrZXk9e2l0ZW0uaWR9IHZhbHVlPXtcImNvbnZlcnNhdGlvbjpcIiArIGl0ZW0uaWR9PlxuICAgICAgICAgICAgICAgICAge2l0ZW0udGl0bGV9XG4gICAgICAgICAgICAgICAgPC9vcHRpb24+XG4gICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgPC9vcHRncm91cD5cbiAgICAgICAgICApfVxuICAgICAgICAgIHthdmFpbGFibGVGaWxlcy5sZW5ndGggPiAwICYmIChcbiAgICAgICAgICAgIDxvcHRncm91cCBsYWJlbD1cIkZpbGVzXCI+XG4gICAgICAgICAgICAgIHthdmFpbGFibGVGaWxlcy5tYXAoKGl0ZW0pID0+IChcbiAgICAgICAgICAgICAgICA8b3B0aW9uIGtleT17aXRlbS5pZH0gdmFsdWU9e1wiZG9jdW1lbnQ6XCIgKyBpdGVtLmlkfT5cbiAgICAgICAgICAgICAgICAgIHtpdGVtLmZpbGVuYW1lfVxuICAgICAgICAgICAgICAgIDwvb3B0aW9uPlxuICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgIDwvb3B0Z3JvdXA+XG4gICAgICAgICAgKX1cbiAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgIDxCdXR0b25cbiAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICBjbGFzc05hbWU9e2Ake2N3U2Vjb25kYXJ5QnRuQ2xhc3N9IG1heC1bNjQwcHhdOmp1c3RpZnktc2VsZi1zdGFydGB9XG4gICAgICAgICAgZGlzYWJsZWQ9e2J1c3kgfHwgIXJlc291cmNlfVxuICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHtcbiAgICAgICAgICAgIHZvaWQgbGluaygpO1xuICAgICAgICAgIH19XG4gICAgICAgID5cbiAgICAgICAgICBBZGQgdG8gcHJvamVjdFxuICAgICAgICA8L0J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgIDwvc2VjdGlvbj5cbiAgKTtcblxuICByZXR1cm4gKFxuICAgIDw+XG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cIi1tdC0xIGdhcC00IG1heC1bNjQwcHhdOmdhcC0zIG1iLVsyNnB4XSBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gbWF4LVs5MDBweF06aXRlbXMtc3RhcnQgbWF4LVs2NDBweF06ZmxleC1jb2xcIj5cbiAgICAgICAgPEJ1dHRvblxuICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgIGNsYXNzTmFtZT1cImdhcC0yIHB4LTIgZm9udC1zZW1pYm9sZCBpbmxpbmUtZmxleCBtaW4taC1bMzhweF0gY3Vyc29yLXBvaW50ZXIgaXRlbXMtY2VudGVyIHJvdW5kZWQtbGcgYm9yZGVyLTAgYmctdHJhbnNwYXJlbnQgdGV4dC1bMTNweF0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kIGhvdmVyOmJnLW11dGVkIGhvdmVyOnRleHQtZm9yZWdyb3VuZCBbJl9zdmddOnNpemUtWzE3cHhdXCJcbiAgICAgICAgICBvbkNsaWNrPXtiYWNrVG9Qcm9qZWN0c31cbiAgICAgICAgPlxuICAgICAgICAgIDxOYXZpZ2F0aW9uSWNvbiBuYW1lPVwiYXJyb3ctbGVmdFwiIC8+XG4gICAgICAgICAgQWxsIHByb2plY3RzXG4gICAgICAgIDwvQnV0dG9uPlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGdhcC1bOXB4XSBtYXgtWzY0MHB4XTp3LWZ1bGwgbWF4LVs2NDBweF06WyY+Kl06ZmxleC0xXCI+XG4gICAgICAgICAgPEJ1dHRvblxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICBjbGFzc05hbWU9e2N3U2Vjb25kYXJ5QnRuQ2xhc3N9XG4gICAgICAgICAgICBkaXNhYmxlZD17YnVzeX1cbiAgICAgICAgICAgIG9uQ2xpY2s9e2VkaXRQcm9qZWN0fVxuICAgICAgICAgID5cbiAgICAgICAgICAgIEVkaXQgcHJvamVjdFxuICAgICAgICAgIDwvQnV0dG9uPlxuICAgICAgICAgIDxhXG4gICAgICAgICAgICBjbGFzc05hbWU9e2N3UHJpbWFyeUNvbXBhY3RDbGFzc31cbiAgICAgICAgICAgIGhyZWY9e1wiL2Nvd29ya2VyP3Byb2plY3Q9XCIgKyBlbmNvZGVVUklDb21wb25lbnQocHJvamVjdC5pZCl9XG4gICAgICAgICAgPlxuICAgICAgICAgICAgKyBOZXcgcHJvamVjdCBjaGF0XG4gICAgICAgICAgPC9hPlxuICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgY2xhc3NOYW1lPVwicHgtMy41IHB5LTIgZm9udC1zZW1pYm9sZCBpbmxpbmUtZmxleCBtaW4taC1bNDBweF0gY3Vyc29yLXBvaW50ZXIgaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHJvdW5kZWQtWzEwcHhdIGJvcmRlciBib3JkZXItZGVzdHJ1Y3RpdmUtYm9yZGVyIGJnLWNhcmQgdGV4dC1bMTJweF0gdGV4dC1kZXN0cnVjdGl2ZSBob3ZlcjpiZy1kZXN0cnVjdGl2ZS1zb2Z0IGRpc2FibGVkOmN1cnNvci1ub3QtYWxsb3dlZCBkaXNhYmxlZDpvcGFjaXR5LTY1XCJcbiAgICAgICAgICAgIGRpc2FibGVkPXtidXN5fVxuICAgICAgICAgICAgYXJpYS1sYWJlbD17XCJEZWxldGUgcHJvamVjdCBcIiArIHByb2plY3QubmFtZX1cbiAgICAgICAgICAgIG9uQ2xpY2s9e2NvbmZpcm1EZWxldGV9XG4gICAgICAgICAgPlxuICAgICAgICAgICAgRGVsZXRlIHByb2plY3RcbiAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxoZWFkZXIgY2xhc3NOYW1lPVwiZ2FwLTUgcm91bmRlZC0yeGwgcHktNiBtYXgtWzkwMHB4XTpnYXAtMy41IGZsZXggaXRlbXMtY2VudGVyIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcHgtWzI2cHhdIG1heC1bMTA1MHB4XTpmbGV4LXdyYXAgbWF4LVsxMDUwcHhdOml0ZW1zLXN0YXJ0IG1heC1bOTAwcHhdOnAtWzE5cHhdIG1heC1bNjQwcHhdOmdyaWQgbWF4LVs2NDBweF06Z3JpZC1jb2xzLVs0NnB4X21pbm1heCgwLDFmcildXCI+XG4gICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImdyaWQgc2l6ZS1bNTRweF0gc2hyaW5rLTAgcGxhY2UtaXRlbXMtY2VudGVyIHJvdW5kZWQtWzE1cHhdIGJnLXByaW1hcnktc29mdCB0ZXh0LXByaW1hcnkgbWF4LVs5MDBweF06c2l6ZS1bNDZweF0gWyZfc3ZnXTpzaXplLVsyNnB4XVwiPlxuICAgICAgICAgIDxOYXZpZ2F0aW9uSWNvbiBuYW1lPVwiZm9sZGVyXCIgLz5cbiAgICAgICAgPC9zcGFuPlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIm1pbi13LTAgZmxleC0xIG1heC1bOTAwcHhdOmJhc2lzLVtjYWxjKDEwMCUtNjVweCldXCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwibWItMS41IGZvbnQtYm9sZCBibG9jayB0ZXh0LVsxMHB4XSB0cmFja2luZy1bMC4xZW1dIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgUFJPSkVDVCBXT1JLU1BBQ0VcbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPGgxIGNsYXNzTmFtZT1cIm0tMCBmb250LXNlbWlib2xkIHRleHQtW2NsYW1wKDIycHgsMi4zdncsMjlweCldIHRyYWNraW5nLVstMC4wMzVlbV0gYnJlYWstd29yZHMgdGV4dC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICB7cHJvamVjdC5uYW1lfVxuICAgICAgICAgIDwvaDE+XG4gICAgICAgICAgPHAgY2xhc3NOYW1lPVwibWItMCBtdC1bN3B4XSB0ZXh0LVsxM3B4XSBsZWFkaW5nLVsxLjZdIGJyZWFrLXdvcmRzIHdoaXRlc3BhY2UtcHJlLXdyYXAgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICB7cHJvamVjdC5kZXNjcmlwdGlvbiB8fFxuICAgICAgICAgICAgICBcIktlZXAgdGhlIGNvbnZlcnNhdGlvbnMgYW5kIGZpbGVzIGZvciB0aGlzIHdvcmsgdG9nZXRoZXIuXCJ9XG4gICAgICAgICAgPC9wPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdlxuICAgICAgICAgIGNsYXNzTmFtZT1cIm1heC1bNjQwcHhdOmdhcC0yLjUgbWF4LVs2NDBweF06cGwtMCBmbGV4IGl0ZW1zLWNlbnRlciBnYXAtWzIycHhdIGJvcmRlci1sIGJvcmRlci1ib3JkZXIgcGwtWzIycHhdIG1heC1bMTA1MHB4XTp3LWZ1bGwgbWF4LVsxMDUwcHhdOmJvcmRlci10IG1heC1bMTA1MHB4XTpib3JkZXItbC0wIG1heC1bMTA1MHB4XTpwdC1bMTVweF0gbWF4LVsxMDUwcHhdOnBsLVs3NHB4XSBtYXgtWzkwMHB4XTpwbC1bNjBweF0gbWF4LVs2NDBweF06Y29sLXNwYW4tZnVsbCBtYXgtWzY0MHB4XTpqdXN0aWZ5LWJldHdlZW4gbWF4LVs2NDBweF06cHQtWzEzcHhdXCJcbiAgICAgICAgICBhcmlhLWxhYmVsPVwiUHJvamVjdCBjb250ZW50c1wiXG4gICAgICAgID5cbiAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJnYXAtMSBmbGV4IG1pbi13LVs0MnB4XSBmbGV4LWNvbFwiPlxuICAgICAgICAgICAgPHN0cm9uZyBjbGFzc05hbWU9XCJmb250LXNlbWlib2xkIHRleHQtWzE0cHhdIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICB7cHJvamVjdENoYXRzLmxlbmd0aH1cbiAgICAgICAgICAgIDwvc3Ryb25nPlxuICAgICAgICAgICAgPHNtYWxsIGNsYXNzTmFtZT1cInRleHQtWzEwcHhdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPkNoYXRzPC9zbWFsbD5cbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiZ2FwLTEgZmxleCBtaW4tdy1bNDJweF0gZmxleC1jb2xcIj5cbiAgICAgICAgICAgIDxzdHJvbmcgY2xhc3NOYW1lPVwiZm9udC1zZW1pYm9sZCB0ZXh0LVsxNHB4XSB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAge3Byb2plY3RGaWxlcy5sZW5ndGh9XG4gICAgICAgICAgICA8L3N0cm9uZz5cbiAgICAgICAgICAgIDxzbWFsbCBjbGFzc05hbWU9XCJ0ZXh0LVsxMHB4XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5GaWxlczwvc21hbGw+XG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImdhcC0xIGZsZXggbWluLXctWzQycHhdIGZsZXgtY29sIG1heC1bNjQwcHhdOnRleHQtcmlnaHRcIj5cbiAgICAgICAgICAgIDxzdHJvbmcgY2xhc3NOYW1lPVwiZm9udC1zZW1pYm9sZCB0ZXh0LVsxNHB4XSB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAge3VwZGF0ZWRMYWJlbChwcm9qZWN0LnVwZGF0ZWRfYXQpfVxuICAgICAgICAgICAgPC9zdHJvbmc+XG4gICAgICAgICAgICA8c21hbGwgY2xhc3NOYW1lPVwidGV4dC1bMTBweF0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+VXBkYXRlZDwvc21hbGw+XG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvaGVhZGVyPlxuICAgICAgPG5hdlxuICAgICAgICBjbGFzc05hbWU9XCJtYi01IGdhcC02IG10LVsyMnB4XSBmbGV4IGl0ZW1zLWNlbnRlciBib3JkZXItYiBib3JkZXItYm9yZGVyIG1heC1bNjQwcHhdOmdhcC1bMjJweF0gbWF4LVs2NDBweF06b3ZlcmZsb3cteC1hdXRvXCJcbiAgICAgICAgcm9sZT1cInRhYmxpc3RcIlxuICAgICAgICBhcmlhLWxhYmVsPVwiUHJvamVjdCBzZWN0aW9uc1wiXG4gICAgICA+XG4gICAgICAgIHsoW1wib3ZlcnZpZXdcIiwgXCJjaGF0c1wiLCBcImZpbGVzXCJdIGFzIGNvbnN0KS5tYXAoKHRhYikgPT4gKFxuICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgIGtleT17dGFifVxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICByb2xlPVwidGFiXCJcbiAgICAgICAgICAgIGFyaWEtc2VsZWN0ZWQ9e2FjdGl2ZVRhYiA9PT0gdGFifVxuICAgICAgICAgICAgY2xhc3NOYW1lPXtcbiAgICAgICAgICAgICAgXCJweC0wLjUgZm9udC1zZW1pYm9sZCBpbmxpbmUtZmxleCBtaW4taC1bNDJweF0gc2hyaW5rLTAgY3Vyc29yLXBvaW50ZXIgaXRlbXMtY2VudGVyIGdhcC1bN3B4XSBib3JkZXItMCBib3JkZXItYi0yIGJnLXRyYW5zcGFyZW50IHRleHQtWzEycHhdIFwiICtcbiAgICAgICAgICAgICAgKGFjdGl2ZVRhYiA9PT0gdGFiXG4gICAgICAgICAgICAgICAgPyBcImlzLWFjdGl2ZSBib3JkZXItYi1wcmltYXJ5IHRleHQtcHJpbWFyeVwiXG4gICAgICAgICAgICAgICAgOiBcImJvcmRlci1iLXRyYW5zcGFyZW50IHRleHQtbXV0ZWQtZm9yZWdyb3VuZCBob3Zlcjp0ZXh0LWZvcmVncm91bmRcIilcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldEFjdGl2ZVRhYih0YWIpfVxuICAgICAgICAgID5cbiAgICAgICAgICAgIHt0YWIgPT09IFwib3ZlcnZpZXdcIlxuICAgICAgICAgICAgICA/IFwiT3ZlcnZpZXdcIlxuICAgICAgICAgICAgICA6IHRhYiA9PT0gXCJjaGF0c1wiXG4gICAgICAgICAgICAgICAgPyBcIkNoYXRzXCJcbiAgICAgICAgICAgICAgICA6IFwiRmlsZXNcIn1cbiAgICAgICAgICAgIHt0YWIgPT09IFwiY2hhdHNcIiAmJiAoXG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImlubGluZS1ncmlkIGgtWzE5cHhdIG1pbi13LVsxOXB4XSBwbGFjZS1pdGVtcy1jZW50ZXIgcm91bmRlZC1bMTBweF0gYmctbXV0ZWQgcHgtWzVweF0gdGV4dC1bMTBweF0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAge3Byb2plY3RDaGF0cy5sZW5ndGh9XG4gICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICl9XG4gICAgICAgICAgICB7dGFiID09PSBcImZpbGVzXCIgJiYgKFxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbmxpbmUtZ3JpZCBoLVsxOXB4XSBtaW4tdy1bMTlweF0gcGxhY2UtaXRlbXMtY2VudGVyIHJvdW5kZWQtWzEwcHhdIGJnLW11dGVkIHB4LVs1cHhdIHRleHQtWzEwcHhdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgIHtwcm9qZWN0RmlsZXMubGVuZ3RofVxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICApfVxuICAgICAgICAgIDwvQnV0dG9uPlxuICAgICAgICApKX1cbiAgICAgIDwvbmF2PlxuICAgICAge2Vycm9yICYmIChcbiAgICAgICAgPGRpdiBjbGFzc05hbWU9e2N3RXJyb3JDbGFzc30gcm9sZT1cImFsZXJ0XCI+XG4gICAgICAgICAge2Vycm9yfVxuICAgICAgICAgIDxCdXR0b24gY2xhc3NOYW1lPXtjd1RleHRCdG5DbGFzc30gb25DbGljaz17cmVmcmVzaFByb2plY3R9PlxuICAgICAgICAgICAgUmVmcmVzaFxuICAgICAgICAgIDwvQnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICl9XG4gICAgICB7bm90aWNlICYmIChcbiAgICAgICAgPHAgY2xhc3NOYW1lPXtjd05vdGljZUNsYXNzfSByb2xlPVwic3RhdHVzXCI+XG4gICAgICAgICAge25vdGljZX1cbiAgICAgICAgPC9wPlxuICAgICAgKX1cbiAgICAgIHthY3RpdmVUYWIgPT09IFwib3ZlcnZpZXdcIiAmJiAoXG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZ2FwLTQgZ3JpZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZ2FwLTQgZ3JpZCBncmlkLWNvbHMtMiBpdGVtcy1zdGFydCBtYXgtWzY0MHB4XTpncmlkLWNvbHMtMVwiPlxuICAgICAgICAgICAgPHNlY3Rpb24gY2xhc3NOYW1lPXtwYW5lbENsYXNzfT5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJtYi0zLjUgZ2FwLTMuNSBmbGV4IGl0ZW1zLXN0YXJ0IGp1c3RpZnktYmV0d2VlblwiPlxuICAgICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgICA8aDIgY2xhc3NOYW1lPVwibS0wIGZvbnQtc2VtaWJvbGQgdGV4dC1bMTVweF0gdGV4dC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICAgIFJlY2VudCBjaGF0c1xuICAgICAgICAgICAgICAgICAgPC9oMj5cbiAgICAgICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cIm1iLTAgbXQtWzVweF0gdGV4dC1bMTFweF0gbGVhZGluZy1bMS41NV0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICAgIENvbnZlcnNhdGlvbnMgY29ubmVjdGVkIHRvIHRoaXMgcHJvamVjdC5cbiAgICAgICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8QnV0dG9uXG4gICAgICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YCR7Y3dUZXh0QnRuQ2xhc3N9IHNocmluay0wYH1cbiAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldEFjdGl2ZVRhYihcImNoYXRzXCIpfVxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIFZpZXcgYWxsXG4gICAgICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICB7cmVjZW50Q2hhdHMubGVuZ3RoID4gMCA/IChcbiAgICAgICAgICAgICAgICA8dWwgY2xhc3NOYW1lPVwibS0wIHAtMCBsaXN0LW5vbmVcIj5cbiAgICAgICAgICAgICAgICAgIHtyZWNlbnRDaGF0cy5zbGljZSgwLCA0KS5tYXAoY29udmVyc2F0aW9uUm93KX1cbiAgICAgICAgICAgICAgICA8L3VsPlxuICAgICAgICAgICAgICApIDogKFxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXtlbXB0eUlubGluZUNsYXNzfT5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT17ZW1wdHlJY29uQ2xhc3N9PlxuICAgICAgICAgICAgICAgICAgICA8TmF2aWdhdGlvbkljb24gbmFtZT1cImNoYXRcIiAvPlxuICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPHN0cm9uZyBjbGFzc05hbWU9XCJmb250LXNlbWlib2xkIHRleHQtWzEycHhdIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICBObyBjaGF0cyB5ZXRcbiAgICAgICAgICAgICAgICAgIDwvc3Ryb25nPlxuICAgICAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwibWItMi41IG10LTEuNSBtYXgtdy1bMzAwcHhdIHRleHQtWzExcHhdIGxlYWRpbmctWzEuNTVdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICBTdGFydCBhIGNvbnZlcnNhdGlvbiBhbmQga2VlcCBpdCB3aXRoIHRoaXMgcHJvamVjdC5cbiAgICAgICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICAgICAgIDxhXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17ZW1wdHlDdGFDbGFzc31cbiAgICAgICAgICAgICAgICAgICAgaHJlZj17XCIvY293b3JrZXI/cHJvamVjdD1cIiArIGVuY29kZVVSSUNvbXBvbmVudChwcm9qZWN0LmlkKX1cbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgKyBOZXcgcHJvamVjdCBjaGF0XG4gICAgICAgICAgICAgICAgICA8L2E+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICl9XG4gICAgICAgICAgICA8L3NlY3Rpb24+XG4gICAgICAgICAgICA8c2VjdGlvbiBjbGFzc05hbWU9e3BhbmVsQ2xhc3N9PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIm1iLTMuNSBnYXAtMy41IGZsZXggaXRlbXMtc3RhcnQganVzdGlmeS1iZXR3ZWVuXCI+XG4gICAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICAgIDxoMiBjbGFzc05hbWU9XCJtLTAgZm9udC1zZW1pYm9sZCB0ZXh0LVsxNXB4XSB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAgUHJvamVjdCBmaWxlc1xuICAgICAgICAgICAgICAgICAgPC9oMj5cbiAgICAgICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cIm1iLTAgbXQtWzVweF0gdGV4dC1bMTFweF0gbGVhZGluZy1bMS41NV0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICAgIFJlZmVyZW5jZSBtYXRlcmlhbCBzYXZlZCB3aXRoIHRoaXMgcHJvamVjdC5cbiAgICAgICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8QnV0dG9uXG4gICAgICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YCR7Y3dUZXh0QnRuQ2xhc3N9IHNocmluay0wYH1cbiAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldEFjdGl2ZVRhYihcImZpbGVzXCIpfVxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIFZpZXcgYWxsXG4gICAgICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICB7cHJvamVjdEZpbGVzLmxlbmd0aCA+IDAgPyAoXG4gICAgICAgICAgICAgICAgPHVsIGNsYXNzTmFtZT1cIm0tMCBwLTAgbGlzdC1ub25lXCI+XG4gICAgICAgICAgICAgICAgICB7cHJvamVjdEZpbGVzLnNsaWNlKDAsIDQpLm1hcChmaWxlUm93KX1cbiAgICAgICAgICAgICAgICA8L3VsPlxuICAgICAgICAgICAgICApIDogKFxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXtlbXB0eUlubGluZUNsYXNzfT5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT17ZW1wdHlJY29uQ2xhc3N9PlxuICAgICAgICAgICAgICAgICAgICA8TmF2aWdhdGlvbkljb24gbmFtZT1cImZpbGUtdGV4dFwiIC8+XG4gICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8c3Ryb25nIGNsYXNzTmFtZT1cImZvbnQtc2VtaWJvbGQgdGV4dC1bMTJweF0gdGV4dC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICAgIE5vIGZpbGVzIGFkZGVkXG4gICAgICAgICAgICAgICAgICA8L3N0cm9uZz5cbiAgICAgICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cIm1iLTIuNSBtdC0xLjUgbWF4LXctWzMwMHB4XSB0ZXh0LVsxMXB4XSBsZWFkaW5nLVsxLjU1XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAgVXBsb2FkIGEgc291cmNlIG9yIGxpbmsgYSBmaWxlIGZyb20geW91ciB3b3Jrc3BhY2UuXG4gICAgICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgICAgICA8QnV0dG9uXG4gICAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2VtcHR5Q3RhQ2xhc3N9XG4gICAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldEFjdGl2ZVRhYihcImZpbGVzXCIpfVxuICAgICAgICAgICAgICAgICAgICBkaXNhYmxlZD17YnVzeX1cbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgQnJvd3NlIGZpbGVzXG4gICAgICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgIDwvc2VjdGlvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICB7bGlua0V4aXN0aW5nV29ya31cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuICAgICAge2FjdGl2ZVRhYiA9PT0gXCJjaGF0c1wiICYmIChcbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJnYXAtNCBncmlkXCI+XG4gICAgICAgICAgPHNlY3Rpb24gY2xhc3NOYW1lPXtwYW5lbENsYXNzfT5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwibWItMy41IGdhcC0zLjUgZmxleCBpdGVtcy1zdGFydCBqdXN0aWZ5LWJldHdlZW5cIj5cbiAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICA8aDIgY2xhc3NOYW1lPVwibS0wIGZvbnQtc2VtaWJvbGQgdGV4dC1bMTVweF0gdGV4dC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICBQcm9qZWN0IGNoYXRzXG4gICAgICAgICAgICAgICAgPC9oMj5cbiAgICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJtYi0wIG10LVs1cHhdIHRleHQtWzExcHhdIGxlYWRpbmctWzEuNTVdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgU3RhcnQgYSBuZXcgY29udmVyc2F0aW9uIG9yIHJlb3BlbiB3b3JrIGFscmVhZHkgY29ubmVjdGVkIHRvXG4gICAgICAgICAgICAgICAgICB0aGlzIHByb2plY3QuXG4gICAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGFcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2N3UHJpbWFyeUNvbXBhY3RDbGFzc31cbiAgICAgICAgICAgICAgICBocmVmPXtcIi9jb3dvcmtlcj9wcm9qZWN0PVwiICsgZW5jb2RlVVJJQ29tcG9uZW50KHByb2plY3QuaWQpfVxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgKyBOZXcgcHJvamVjdCBjaGF0XG4gICAgICAgICAgICAgIDwvYT5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAge3JlY2VudENoYXRzLmxlbmd0aCA+IDAgPyAoXG4gICAgICAgICAgICAgIDx1bCBjbGFzc05hbWU9XCJtLTAgcC0wIGxpc3Qtbm9uZVwiPlxuICAgICAgICAgICAgICAgIHtyZWNlbnRDaGF0cy5tYXAoY29udmVyc2F0aW9uUm93KX1cbiAgICAgICAgICAgICAgPC91bD5cbiAgICAgICAgICAgICkgOiAoXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPXtlbXB0eUlubGluZUNsYXNzfT5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9e2VtcHR5SWNvbkNsYXNzfT5cbiAgICAgICAgICAgICAgICAgIDxOYXZpZ2F0aW9uSWNvbiBuYW1lPVwiY2hhdFwiIC8+XG4gICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzdHJvbmcgY2xhc3NOYW1lPVwiZm9udC1zZW1pYm9sZCB0ZXh0LVsxMnB4XSB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgIE5vIGNvbnZlcnNhdGlvbnMgaW4gdGhpcyBwcm9qZWN0XG4gICAgICAgICAgICAgICAgPC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwibWItMi41IG10LTEuNSBtYXgtdy1bMzAwcHhdIHRleHQtWzExcHhdIGxlYWRpbmctWzEuNTVdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgWW91ciBuZXcgcHJvamVjdCBjaGF0cyB3aWxsIGFwcGVhciBoZXJlLlxuICAgICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICAgICA8YVxuICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtlbXB0eUN0YUNsYXNzfVxuICAgICAgICAgICAgICAgICAgaHJlZj17XCIvY293b3JrZXI/cHJvamVjdD1cIiArIGVuY29kZVVSSUNvbXBvbmVudChwcm9qZWN0LmlkKX1cbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICBTdGFydCBhIHByb2plY3QgY2hhdFxuICAgICAgICAgICAgICAgIDwvYT5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApfVxuICAgICAgICAgIDwvc2VjdGlvbj5cbiAgICAgICAgICB7bGlua0V4aXN0aW5nV29ya31cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuICAgICAge2FjdGl2ZVRhYiA9PT0gXCJmaWxlc1wiICYmIChcbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJnYXAtNCBncmlkXCI+XG4gICAgICAgICAgPHNlY3Rpb24gY2xhc3NOYW1lPXtwYW5lbENsYXNzfT5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwibWItMy41IGdhcC0zLjUgZmxleCBpdGVtcy1zdGFydCBqdXN0aWZ5LWJldHdlZW5cIj5cbiAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICA8aDIgY2xhc3NOYW1lPVwibS0wIGZvbnQtc2VtaWJvbGQgdGV4dC1bMTVweF0gdGV4dC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICBQcm9qZWN0IGZpbGVzXG4gICAgICAgICAgICAgICAgPC9oMj5cbiAgICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJtYi0wIG10LVs1cHhdIHRleHQtWzExcHhdIGxlYWRpbmctWzEuNTVdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgS2VlcCBzb3VyY2UgZG9jdW1lbnRzIGNsb3NlIHRvIHRoZSBjb252ZXJzYXRpb25zIHRoZXkgc3VwcG9ydC5cbiAgICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8QnV0dG9uXG4gICAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtjd1ByaW1hcnlDb21wYWN0Q2xhc3N9XG4gICAgICAgICAgICAgICAgZGlzYWJsZWQ9e2J1c3l9XG4gICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gdXBsb2FkUmVmLmN1cnJlbnQ/LmNsaWNrKCl9XG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICB7YnVzeSA/IFwiVXBsb2FkaW5nXHUyMDI2XCIgOiBcIisgVXBsb2FkIGZpbGVcIn1cbiAgICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICByZWY9e3VwbG9hZFJlZn1cbiAgICAgICAgICAgICAgY2xhc3NOYW1lPVwic3Itb25seVwiXG4gICAgICAgICAgICAgIHR5cGU9XCJmaWxlXCJcbiAgICAgICAgICAgICAgYXJpYS1sYWJlbD1cIlVwbG9hZCBwcm9qZWN0IGZpbGVcIlxuICAgICAgICAgICAgICBhY2NlcHQ9XCIudHh0LC5kb2N4LC5wZGZcIlxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgdm9pZCB1cGxvYWRGaWxlKGV2ZW50KTtcbiAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgZGlzYWJsZWQ9e2J1c3l9XG4gICAgICAgICAgICAvPlxuICAgICAgICAgICAge3Byb2plY3RGaWxlcy5sZW5ndGggPiAwID8gKFxuICAgICAgICAgICAgICA8dWwgY2xhc3NOYW1lPVwibS0wIHAtMCBsaXN0LW5vbmVcIj57cHJvamVjdEZpbGVzLm1hcChmaWxlUm93KX08L3VsPlxuICAgICAgICAgICAgKSA6IChcbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9e2VtcHR5SW5saW5lQ2xhc3N9PlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT17ZW1wdHlJY29uQ2xhc3N9PlxuICAgICAgICAgICAgICAgICAgPE5hdmlnYXRpb25JY29uIG5hbWU9XCJmaWxlLXRleHRcIiAvPlxuICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3Ryb25nIGNsYXNzTmFtZT1cImZvbnQtc2VtaWJvbGQgdGV4dC1bMTJweF0gdGV4dC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICBObyBmaWxlcyBhZGRlZCB5ZXRcbiAgICAgICAgICAgICAgICA8L3N0cm9uZz5cbiAgICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJtYi0yLjUgbXQtMS41IG1heC13LVszMDBweF0gdGV4dC1bMTFweF0gbGVhZGluZy1bMS41NV0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICBVcGxvYWQgYSBUWFQsIERPQ1ggb3IgUERGIHNvdXJjZSwgb3IgbGluayBhbiBleGlzdGluZ1xuICAgICAgICAgICAgICAgICAgd29ya3NwYWNlIGZpbGUuXG4gICAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtlbXB0eUN0YUNsYXNzfVxuICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gdXBsb2FkUmVmLmN1cnJlbnQ/LmNsaWNrKCl9XG4gICAgICAgICAgICAgICAgICBkaXNhYmxlZD17YnVzeX1cbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICArIFVwbG9hZCBhIGZpbGVcbiAgICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApfVxuICAgICAgICAgIDwvc2VjdGlvbj5cbiAgICAgICAgICB7bGlua0V4aXN0aW5nV29ya31cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuICAgIDwvPlxuICApO1xufVxuIiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlQnV0dG9uIH0gZnJvbSBcIi4uL2ludGVybmFscy91c2UtYnV0dG9uL3VzZUJ1dHRvbi5tanNcIjtcbmltcG9ydCB7IHVzZVJlbmRlckVsZW1lbnQgfSBmcm9tIFwiLi4vaW50ZXJuYWxzL3VzZVJlbmRlckVsZW1lbnQubWpzXCI7XG4vKipcbiAqIEEgYnV0dG9uIGNvbXBvbmVudCB0aGF0IGNhbiBiZSB1c2VkIHRvIHRyaWdnZXIgYWN0aW9ucy5cbiAqIFJlbmRlcnMgYSBgPGJ1dHRvbj5gIGVsZW1lbnQuXG4gKlxuICogRG9jdW1lbnRhdGlvbjogW0Jhc2UgVUkgQnV0dG9uXShodHRwczovL2Jhc2UtdWkuY29tL3JlYWN0L2NvbXBvbmVudHMvYnV0dG9uKVxuICovXG5leHBvcnQgY29uc3QgQnV0dG9uID0gLyojX19QVVJFX18qL1JlYWN0LmZvcndhcmRSZWYoZnVuY3Rpb24gQnV0dG9uKGNvbXBvbmVudFByb3BzLCBmb3J3YXJkZWRSZWYpIHtcbiAgY29uc3Qge1xuICAgIHJlbmRlcixcbiAgICBjbGFzc05hbWUsXG4gICAgZGlzYWJsZWQgPSBmYWxzZSxcbiAgICBmb2N1c2FibGVXaGVuRGlzYWJsZWQgPSBmYWxzZSxcbiAgICBuYXRpdmVCdXR0b24gPSB0cnVlLFxuICAgIHN0eWxlLFxuICAgIC4uLmVsZW1lbnRQcm9wc1xuICB9ID0gY29tcG9uZW50UHJvcHM7XG4gIGNvbnN0IHtcbiAgICBnZXRCdXR0b25Qcm9wcyxcbiAgICBidXR0b25SZWZcbiAgfSA9IHVzZUJ1dHRvbih7XG4gICAgZGlzYWJsZWQsXG4gICAgZm9jdXNhYmxlV2hlbkRpc2FibGVkLFxuICAgIG5hdGl2ZTogbmF0aXZlQnV0dG9uXG4gIH0pO1xuICBjb25zdCBzdGF0ZSA9IHtcbiAgICBkaXNhYmxlZFxuICB9O1xuICByZXR1cm4gdXNlUmVuZGVyRWxlbWVudCgnYnV0dG9uJywgY29tcG9uZW50UHJvcHMsIHtcbiAgICBzdGF0ZSxcbiAgICByZWY6IFtmb3J3YXJkZWRSZWYsIGJ1dHRvblJlZl0sXG4gICAgcHJvcHM6IFtlbGVtZW50UHJvcHMsIGdldEJ1dHRvblByb3BzXVxuICB9KTtcbn0pO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgQnV0dG9uLmRpc3BsYXlOYW1lID0gXCJCdXR0b25cIjsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBpc0hUTUxFbGVtZW50IH0gZnJvbSAnQGZsb2F0aW5nLXVpL3V0aWxzL2RvbSc7XG5pbXBvcnQgeyB1c2VTdGFibGVDYWxsYmFjayB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrJztcbmltcG9ydCB7IGVycm9yIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvZXJyb3InO1xuaW1wb3J0IHsgU2FmZVJlYWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvc2FmZVJlYWN0JztcbmltcG9ydCB7IHVzZUlzb0xheW91dEVmZmVjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUlzb0xheW91dEVmZmVjdCc7XG5pbXBvcnQgeyBtYWtlRXZlbnRQcmV2ZW50YWJsZSwgbWVyZ2VQcm9wcyB9IGZyb20gXCIuLi8uLi9tZXJnZS1wcm9wcy9pbmRleC5tanNcIjtcbmltcG9ydCB7IHVzZUNvbXBvc2l0ZVJvb3RDb250ZXh0IH0gZnJvbSBcIi4uL2NvbXBvc2l0ZS9yb290L0NvbXBvc2l0ZVJvb3RDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlRm9jdXNhYmxlV2hlbkRpc2FibGVkIH0gZnJvbSBcIi4uLy4uL3V0aWxzL3VzZUZvY3VzYWJsZVdoZW5EaXNhYmxlZC5tanNcIjtcbmltcG9ydCB7IGRpc3BhdGNoQ2xpY2tXaXRoTW9kaWZpZXJzIH0gZnJvbSBcIi4uLy4uL3V0aWxzL2Rpc3BhdGNoQ2xpY2tXaXRoTW9kaWZpZXJzLm1qc1wiO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUJ1dHRvbihwYXJhbWV0ZXJzID0ge30pIHtcbiAgY29uc3Qge1xuICAgIGRpc2FibGVkID0gZmFsc2UsXG4gICAgZm9jdXNhYmxlV2hlbkRpc2FibGVkLFxuICAgIHRhYkluZGV4ID0gMCxcbiAgICBuYXRpdmU6IGlzTmF0aXZlQnV0dG9uID0gdHJ1ZSxcbiAgICBjb21wb3NpdGU6IGNvbXBvc2l0ZVByb3BcbiAgfSA9IHBhcmFtZXRlcnM7XG4gIGNvbnN0IGVsZW1lbnRSZWYgPSBSZWFjdC51c2VSZWYobnVsbCk7XG4gIGNvbnN0IGNvbXBvc2l0ZVJvb3RDb250ZXh0ID0gdXNlQ29tcG9zaXRlUm9vdENvbnRleHQodHJ1ZSk7XG4gIGNvbnN0IGlzQ29tcG9zaXRlSXRlbSA9IGNvbXBvc2l0ZVByb3AgPz8gY29tcG9zaXRlUm9vdENvbnRleHQgIT09IHVuZGVmaW5lZDtcbiAgY29uc3Qge1xuICAgIHByb3BzOiBmb2N1c2FibGVXaGVuRGlzYWJsZWRQcm9wc1xuICB9ID0gdXNlRm9jdXNhYmxlV2hlbkRpc2FibGVkKHtcbiAgICBmb2N1c2FibGVXaGVuRGlzYWJsZWQsXG4gICAgZGlzYWJsZWQsXG4gICAgY29tcG9zaXRlOiBpc0NvbXBvc2l0ZUl0ZW0sXG4gICAgdGFiSW5kZXgsXG4gICAgaXNOYXRpdmVCdXR0b25cbiAgfSk7XG4gIGlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gJ3Byb2R1Y3Rpb24nKSB7XG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIHJlYWN0LWhvb2tzL3J1bGVzLW9mLWhvb2tzXG4gICAgUmVhY3QudXNlRWZmZWN0KCgpID0+IHtcbiAgICAgIGlmICghZWxlbWVudFJlZi5jdXJyZW50KSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGlzQnV0dG9uVGFnID0gaXNCdXR0b25FbGVtZW50KGVsZW1lbnRSZWYuY3VycmVudCk7XG4gICAgICBpZiAoaXNOYXRpdmVCdXR0b24pIHtcbiAgICAgICAgaWYgKCFpc0J1dHRvblRhZykge1xuICAgICAgICAgIGNvbnN0IG93bmVyU3RhY2tNZXNzYWdlID0gU2FmZVJlYWN0LmNhcHR1cmVPd25lclN0YWNrPy4oKSB8fCAnJztcbiAgICAgICAgICBjb25zdCBtZXNzYWdlID0gJ0EgY29tcG9uZW50IHRoYXQgYWN0cyBhcyBhIGJ1dHRvbiBleHBlY3RlZCBhIG5hdGl2ZSA8YnV0dG9uPiBiZWNhdXNlIHRoZSAnICsgJ2BuYXRpdmVCdXR0b25gIHByb3AgaXMgdHJ1ZS4gUmVuZGVyaW5nIGEgbm9uLTxidXR0b24+IHJlbW92ZXMgbmF0aXZlIGJ1dHRvbiAnICsgJ3NlbWFudGljcywgd2hpY2ggY2FuIGltcGFjdCBmb3JtcyBhbmQgYWNjZXNzaWJpbGl0eS4gVXNlIGEgcmVhbCA8YnV0dG9uPiBpbiB0aGUgJyArICdgcmVuZGVyYCBwcm9wLCBvciBzZXQgYG5hdGl2ZUJ1dHRvbmAgdG8gYGZhbHNlYC4nO1xuICAgICAgICAgIGVycm9yKGAke21lc3NhZ2V9JHtvd25lclN0YWNrTWVzc2FnZX1gKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChpc0J1dHRvblRhZykge1xuICAgICAgICBjb25zdCBvd25lclN0YWNrTWVzc2FnZSA9IFNhZmVSZWFjdC5jYXB0dXJlT3duZXJTdGFjaz8uKCkgfHwgJyc7XG4gICAgICAgIGNvbnN0IG1lc3NhZ2UgPSAnQSBjb21wb25lbnQgdGhhdCBhY3RzIGFzIGEgYnV0dG9uIGV4cGVjdGVkIGEgbm9uLTxidXR0b24+IGJlY2F1c2UgdGhlIGBuYXRpdmVCdXR0b25gICcgKyAncHJvcCBpcyBmYWxzZS4gUmVuZGVyaW5nIGEgPGJ1dHRvbj4ga2VlcHMgbmF0aXZlIGJlaGF2aW9yIHdoaWxlIEJhc2UgVUkgYXBwbGllcyAnICsgJ25vbi1uYXRpdmUgYXR0cmlidXRlcyBhbmQgaGFuZGxlcnMsIHdoaWNoIGNhbiBhZGQgdW5pbnRlbmRlZCBleHRyYSBhdHRyaWJ1dGVzIChzdWNoICcgKyAnYXMgYHJvbGVgIG9yIGBhcmlhLWRpc2FibGVkYCkuIFVzZSBhIG5vbi08YnV0dG9uPiBpbiB0aGUgYHJlbmRlcmAgcHJvcCwgb3Igc2V0ICcgKyAnYG5hdGl2ZUJ1dHRvbmAgdG8gYHRydWVgLic7XG4gICAgICAgIGVycm9yKGAke21lc3NhZ2V9JHtvd25lclN0YWNrTWVzc2FnZX1gKTtcbiAgICAgIH1cbiAgICB9LCBbaXNOYXRpdmVCdXR0b25dKTtcbiAgfVxuXG4gIC8vIGhhbmRsZXMgYSBkaXNhYmxlZCBjb21wb3NpdGUgYnV0dG9uIHJlbmRlcmluZyBhbm90aGVyIGJ1dHRvbiwgZS5nLlxuICAvLyA8VG9vbGJhci5CdXR0b24gZGlzYWJsZWQgcmVuZGVyPXs8TWVudS5UcmlnZ2VyIC8+fSAvPlxuICAvLyB0aGUgYGRpc2FibGVkYCBwcm9wIG5lZWRzIHRvIHBhc3MgdGhyb3VnaCAyIGB1c2VCdXR0b25gcyB0aGVuIGZpbmFsbHlcbiAgLy8gZGVsZXRlIHRoZSBgZGlzYWJsZWRgIGF0dHJpYnV0ZSBmcm9tIERPTVxuICBjb25zdCB1cGRhdGVEaXNhYmxlZCA9IFJlYWN0LnVzZUNhbGxiYWNrKCgpID0+IHtcbiAgICBjb25zdCBlbGVtZW50ID0gZWxlbWVudFJlZi5jdXJyZW50O1xuICAgIGlmICghaXNCdXR0b25FbGVtZW50KGVsZW1lbnQpKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChpc0NvbXBvc2l0ZUl0ZW0gJiYgZGlzYWJsZWQgJiYgZm9jdXNhYmxlV2hlbkRpc2FibGVkUHJvcHMuZGlzYWJsZWQgPT09IHVuZGVmaW5lZCAmJiBlbGVtZW50LmRpc2FibGVkKSB7XG4gICAgICBlbGVtZW50LmRpc2FibGVkID0gZmFsc2U7XG4gICAgfVxuICB9LCBbZGlzYWJsZWQsIGZvY3VzYWJsZVdoZW5EaXNhYmxlZFByb3BzLmRpc2FibGVkLCBpc0NvbXBvc2l0ZUl0ZW1dKTtcbiAgdXNlSXNvTGF5b3V0RWZmZWN0KHVwZGF0ZURpc2FibGVkLCBbdXBkYXRlRGlzYWJsZWRdKTtcbiAgY29uc3QgZ2V0QnV0dG9uUHJvcHMgPSBSZWFjdC51c2VDYWxsYmFjaygoZXh0ZXJuYWxQcm9wcyA9IHt9KSA9PiB7XG4gICAgY29uc3Qge1xuICAgICAgb25DbGljazogZXh0ZXJuYWxPbkNsaWNrLFxuICAgICAgb25Nb3VzZURvd246IGV4dGVybmFsT25Nb3VzZURvd24sXG4gICAgICBvbktleVVwOiBleHRlcm5hbE9uS2V5VXAsXG4gICAgICBvbktleURvd246IGV4dGVybmFsT25LZXlEb3duLFxuICAgICAgb25Qb2ludGVyRG93bjogZXh0ZXJuYWxPblBvaW50ZXJEb3duLFxuICAgICAgLi4ub3RoZXJFeHRlcm5hbFByb3BzXG4gICAgfSA9IGV4dGVybmFsUHJvcHM7XG4gICAgcmV0dXJuIG1lcmdlUHJvcHMoe1xuICAgICAgb25DbGljayhldmVudCkge1xuICAgICAgICBpZiAoZGlzYWJsZWQpIHtcbiAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBleHRlcm5hbE9uQ2xpY2s/LihldmVudCk7XG4gICAgICB9LFxuICAgICAgb25Nb3VzZURvd24oZXZlbnQpIHtcbiAgICAgICAgaWYgKCFkaXNhYmxlZCkge1xuICAgICAgICAgIGV4dGVybmFsT25Nb3VzZURvd24/LihldmVudCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBvbktleURvd24oZXZlbnQpIHtcbiAgICAgICAgaWYgKGRpc2FibGVkKSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIG1ha2VFdmVudFByZXZlbnRhYmxlKGV2ZW50KTtcbiAgICAgICAgZXh0ZXJuYWxPbktleURvd24/LihldmVudCk7XG4gICAgICAgIGlmIChldmVudC5iYXNlVUlIYW5kbGVyUHJldmVudGVkKSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGlzQ3VycmVudFRhcmdldCA9IGV2ZW50LnRhcmdldCA9PT0gZXZlbnQuY3VycmVudFRhcmdldDtcbiAgICAgICAgY29uc3QgY3VycmVudFRhcmdldCA9IGV2ZW50LmN1cnJlbnRUYXJnZXQ7XG4gICAgICAgIGNvbnN0IGlzQnV0dG9uID0gaXNCdXR0b25FbGVtZW50KGN1cnJlbnRUYXJnZXQpO1xuICAgICAgICBjb25zdCBpc0xpbmsgPSAhaXNOYXRpdmVCdXR0b24gJiYgaXNWYWxpZExpbmtFbGVtZW50KGN1cnJlbnRUYXJnZXQpO1xuICAgICAgICBjb25zdCBzaG91bGRDbGljayA9IGlzQ3VycmVudFRhcmdldCAmJiAoaXNOYXRpdmVCdXR0b24gPyBpc0J1dHRvbiA6ICFpc0xpbmspO1xuICAgICAgICBjb25zdCBpc0VudGVyS2V5ID0gZXZlbnQua2V5ID09PSAnRW50ZXInO1xuICAgICAgICBjb25zdCBpc1NwYWNlS2V5ID0gZXZlbnQua2V5ID09PSAnICc7XG4gICAgICAgIGNvbnN0IHJvbGUgPSBjdXJyZW50VGFyZ2V0LmdldEF0dHJpYnV0ZSgncm9sZScpO1xuICAgICAgICBjb25zdCBpc1RleHROYXZpZ2F0aW9uUm9sZSA9IHJvbGU/LnN0YXJ0c1dpdGgoJ21lbnVpdGVtJykgfHwgcm9sZSA9PT0gJ29wdGlvbicgfHwgcm9sZSA9PT0gJ2dyaWRjZWxsJztcbiAgICAgICAgaWYgKGlzQ3VycmVudFRhcmdldCAmJiBpc0NvbXBvc2l0ZUl0ZW0gJiYgaXNTcGFjZUtleSkge1xuICAgICAgICAgIGlmIChldmVudC5kZWZhdWx0UHJldmVudGVkICYmIGlzVGV4dE5hdmlnYXRpb25Sb2xlKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbiAgICAgICAgICAvLyBPbmx5IGEgbmF0aXZlLW1vZGUgaXRlbSB0aGF0IGlzbid0IGEgcmVhbCA8YnV0dG9uPiBpcyBleGNsdWRlZC5cbiAgICAgICAgICBpZiAoIWlzTmF0aXZlQnV0dG9uIHx8IGlzQnV0dG9uKSB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50QmFzZVVJSGFuZGxlcigpO1xuICAgICAgICAgICAgZGlzcGF0Y2hDbGlja1dpdGhNb2RpZmllcnMoY3VycmVudFRhcmdldCwgZXZlbnQpO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICAvLyBLZXlib2FyZCBhY2Nlc3NpYmlsaXR5IGZvciBuYXRpdmUgYW5kIG5vbi1uYXRpdmUgZWxlbWVudHMuXG4gICAgICAgIGlmICghc2hvdWxkQ2xpY2sgfHwgaXNOYXRpdmVCdXR0b24gfHwgIWlzU3BhY2VLZXkgJiYgIWlzRW50ZXJLZXkpIHtcbiAgICAgICAgICAvLyBTcGFjZSBhY3RpdmF0ZXMgbGlua3Mgb24ga2V5dXAgKGByb2xlPVwiYnV0dG9uXCJgIHNlbWFudGljcywgbWF0Y2hpbmcgdGhlXG4gICAgICAgICAgLy8gY29tcG9zaXRlIHBhdGgpOyBwcmV2ZW50IHRoZSBwYWdlIHNjcm9sbCBTcGFjZSB3b3VsZCBvdGhlcndpc2UgdHJpZ2dlci5cbiAgICAgICAgICAvLyBFbnRlciBpcyBsZWZ0IHRvIHRoZSBicm93c2VyJ3MgbmF0aXZlIGxpbmsgYWN0aXZhdGlvbi5cbiAgICAgICAgICBpZiAoaXNDdXJyZW50VGFyZ2V0ICYmIGlzTGluayAmJiBpc1NwYWNlS2V5KSB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICAvLyBNYXRjaCBuYXRpdmUgYnV0dG9uczogcHJldmVudGluZyB0aGUga2V5ZG93bidzIGRlZmF1bHQgY2FuY2VscyBhY3RpdmF0aW9uLlxuICAgICAgICBpZiAoZXZlbnQuZGVmYXVsdFByZXZlbnRlZCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBpZiAoaXNFbnRlcktleSkge1xuICAgICAgICAgIGV2ZW50LnByZXZlbnRCYXNlVUlIYW5kbGVyKCk7XG4gICAgICAgICAgZGlzcGF0Y2hDbGlja1dpdGhNb2RpZmllcnMoY3VycmVudFRhcmdldCwgZXZlbnQpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgb25LZXlVcChldmVudCkge1xuICAgICAgICBpZiAoZGlzYWJsZWQpIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICAvLyBjYWxsaW5nIHByZXZlbnREZWZhdWx0IGluIGtleVVwIG9uIGEgPGJ1dHRvbj4gd2lsbCBub3QgZGlzcGF0Y2ggYSBjbGljayBldmVudCBpZiBTcGFjZSBpcyBwcmVzc2VkXG4gICAgICAgIC8vIGh0dHBzOi8vY29kZXNhbmRib3guaW8vcC9zYW5kYm94L2J1dHRvbi1rZXl1cC1wcmV2ZW50ZGVmYXVsdC1kbjdmMFxuICAgICAgICBtYWtlRXZlbnRQcmV2ZW50YWJsZShldmVudCk7XG4gICAgICAgIGV4dGVybmFsT25LZXlVcD8uKGV2ZW50KTtcbiAgICAgICAgaWYgKGV2ZW50LnRhcmdldCA9PT0gZXZlbnQuY3VycmVudFRhcmdldCAmJiBpc05hdGl2ZUJ1dHRvbiAmJiBpc0NvbXBvc2l0ZUl0ZW0gJiYgaXNCdXR0b25FbGVtZW50KGV2ZW50LmN1cnJlbnRUYXJnZXQpICYmIGV2ZW50LmtleSA9PT0gJyAnKSB7XG4gICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGV2ZW50LmJhc2VVSUhhbmRsZXJQcmV2ZW50ZWQpIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICAvLyBLZXlib2FyZCBhY2Nlc3NpYmlsaXR5IGZvciBub24gaW50ZXJhY3RpdmUgZWxlbWVudHMuXG4gICAgICAgIC8vIE1hdGNoIG5hdGl2ZSBidXR0b25zOiBwcmV2ZW50aW5nIHRoZSBrZXl1cCdzIGRlZmF1bHQgY2FuY2VscyBTcGFjZSBhY3RpdmF0aW9uLlxuICAgICAgICAvLyBMaW1pdGF0aW9uOiB1bmxpa2UgYSBuYXRpdmUgPGJ1dHRvbj4sIGEgcHJldmVudGVkICprZXlkb3duKiBjYW5ub3QgY2FuY2VsIHRoZVxuICAgICAgICAvLyBhY3RpdmF0aW9uIFx1MjAxNCBubyBzdGF0ZSBpcyBrZXB0IGJldHdlZW4ga2V5ZG93biBhbmQga2V5dXAsIHNvIHdlIGNhbid0IHRlbGxcbiAgICAgICAgLy8gd2hldGhlciB0aGUga2V5ZG93biB3YXMgcHJldmVudGVkIG9yIGV2ZW4gaGFwcGVuZWQgb24gdGhpcyBlbGVtZW50LlxuICAgICAgICBpZiAoZXZlbnQudGFyZ2V0ID09PSBldmVudC5jdXJyZW50VGFyZ2V0ICYmICFpc05hdGl2ZUJ1dHRvbiAmJiAhaXNDb21wb3NpdGVJdGVtICYmICFldmVudC5kZWZhdWx0UHJldmVudGVkICYmIGV2ZW50LmtleSA9PT0gJyAnKSB7XG4gICAgICAgICAgZXZlbnQucHJldmVudEJhc2VVSUhhbmRsZXIoKTtcbiAgICAgICAgICBkaXNwYXRjaENsaWNrV2l0aE1vZGlmaWVycyhldmVudC5jdXJyZW50VGFyZ2V0LCBldmVudCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBvblBvaW50ZXJEb3duKGV2ZW50KSB7XG4gICAgICAgIGlmIChkaXNhYmxlZCkge1xuICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGV4dGVybmFsT25Qb2ludGVyRG93bj8uKGV2ZW50KTtcbiAgICAgIH1cbiAgICB9LCBpc05hdGl2ZUJ1dHRvbiA/IHtcbiAgICAgIHR5cGU6ICdidXR0b24nXG4gICAgfSA6IHtcbiAgICAgIHJvbGU6ICdidXR0b24nXG4gICAgfSwgZm9jdXNhYmxlV2hlbkRpc2FibGVkUHJvcHMsIG90aGVyRXh0ZXJuYWxQcm9wcyk7XG4gIH0sIFtkaXNhYmxlZCwgZm9jdXNhYmxlV2hlbkRpc2FibGVkUHJvcHMsIGlzQ29tcG9zaXRlSXRlbSwgaXNOYXRpdmVCdXR0b25dKTtcbiAgY29uc3QgYnV0dG9uUmVmID0gdXNlU3RhYmxlQ2FsbGJhY2soZWxlbWVudCA9PiB7XG4gICAgZWxlbWVudFJlZi5jdXJyZW50ID0gZWxlbWVudDtcbiAgICB1cGRhdGVEaXNhYmxlZCgpO1xuICB9KTtcbiAgcmV0dXJuIHtcbiAgICBnZXRCdXR0b25Qcm9wcyxcbiAgICBidXR0b25SZWZcbiAgfTtcbn1cbmZ1bmN0aW9uIGlzQnV0dG9uRWxlbWVudChlbGVtKSB7XG4gIHJldHVybiBpc0hUTUxFbGVtZW50KGVsZW0pICYmIGVsZW0udGFnTmFtZSA9PT0gJ0JVVFRPTic7XG59XG5mdW5jdGlvbiBpc1ZhbGlkTGlua0VsZW1lbnQoZWxlbSkge1xuICByZXR1cm4gaXNIVE1MRWxlbWVudChlbGVtKSAmJiBlbGVtLnRhZ05hbWUgPT09ICdBJyAmJiBCb29sZWFuKGVsZW0uaHJlZik7XG59IiwgImZ1bmN0aW9uIGhhc1dpbmRvdygpIHtcbiAgcmV0dXJuIHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnO1xufVxuZnVuY3Rpb24gZ2V0Tm9kZU5hbWUobm9kZSkge1xuICBpZiAoaXNOb2RlKG5vZGUpKSB7XG4gICAgcmV0dXJuIChub2RlLm5vZGVOYW1lIHx8ICcnKS50b0xvd2VyQ2FzZSgpO1xuICB9XG4gIC8vIE1vY2tlZCBub2RlcyBpbiB0ZXN0aW5nIGVudmlyb25tZW50cyBtYXkgbm90IGJlIGluc3RhbmNlcyBvZiBOb2RlLiBCeVxuICAvLyByZXR1cm5pbmcgYCNkb2N1bWVudGAgYW4gaW5maW5pdGUgbG9vcCB3b24ndCBvY2N1ci5cbiAgLy8gaHR0cHM6Ly9naXRodWIuY29tL2Zsb2F0aW5nLXVpL2Zsb2F0aW5nLXVpL2lzc3Vlcy8yMzE3XG4gIHJldHVybiAnI2RvY3VtZW50Jztcbn1cbmZ1bmN0aW9uIGdldFdpbmRvdyhub2RlKSB7XG4gIHZhciBfbm9kZSRvd25lckRvY3VtZW50O1xuICByZXR1cm4gKG5vZGUgPT0gbnVsbCB8fCAoX25vZGUkb3duZXJEb2N1bWVudCA9IG5vZGUub3duZXJEb2N1bWVudCkgPT0gbnVsbCA/IHZvaWQgMCA6IF9ub2RlJG93bmVyRG9jdW1lbnQuZGVmYXVsdFZpZXcpIHx8IHdpbmRvdztcbn1cbmZ1bmN0aW9uIGdldERvY3VtZW50RWxlbWVudChub2RlKSB7XG4gIHZhciBfcmVmO1xuICByZXR1cm4gKF9yZWYgPSAoaXNOb2RlKG5vZGUpID8gbm9kZS5vd25lckRvY3VtZW50IDogbm9kZS5kb2N1bWVudCkgfHwgd2luZG93LmRvY3VtZW50KSA9PSBudWxsID8gdm9pZCAwIDogX3JlZi5kb2N1bWVudEVsZW1lbnQ7XG59XG5mdW5jdGlvbiBpc05vZGUodmFsdWUpIHtcbiAgaWYgKCFoYXNXaW5kb3coKSkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICByZXR1cm4gdmFsdWUgaW5zdGFuY2VvZiBOb2RlIHx8IHZhbHVlIGluc3RhbmNlb2YgZ2V0V2luZG93KHZhbHVlKS5Ob2RlO1xufVxuZnVuY3Rpb24gaXNFbGVtZW50KHZhbHVlKSB7XG4gIGlmICghaGFzV2luZG93KCkpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcmV0dXJuIHZhbHVlIGluc3RhbmNlb2YgRWxlbWVudCB8fCB2YWx1ZSBpbnN0YW5jZW9mIGdldFdpbmRvdyh2YWx1ZSkuRWxlbWVudDtcbn1cbmZ1bmN0aW9uIGlzSFRNTEVsZW1lbnQodmFsdWUpIHtcbiAgaWYgKCFoYXNXaW5kb3coKSkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICByZXR1cm4gdmFsdWUgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCB8fCB2YWx1ZSBpbnN0YW5jZW9mIGdldFdpbmRvdyh2YWx1ZSkuSFRNTEVsZW1lbnQ7XG59XG5mdW5jdGlvbiBpc1NoYWRvd1Jvb3QodmFsdWUpIHtcbiAgaWYgKCFoYXNXaW5kb3coKSB8fCB0eXBlb2YgU2hhZG93Um9vdCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcmV0dXJuIHZhbHVlIGluc3RhbmNlb2YgU2hhZG93Um9vdCB8fCB2YWx1ZSBpbnN0YW5jZW9mIGdldFdpbmRvdyh2YWx1ZSkuU2hhZG93Um9vdDtcbn1cbmZ1bmN0aW9uIGlzT3ZlcmZsb3dFbGVtZW50KGVsZW1lbnQpIHtcbiAgY29uc3Qge1xuICAgIG92ZXJmbG93LFxuICAgIG92ZXJmbG93WCxcbiAgICBvdmVyZmxvd1ksXG4gICAgZGlzcGxheVxuICB9ID0gZ2V0Q29tcHV0ZWRTdHlsZShlbGVtZW50KTtcbiAgcmV0dXJuIC9hdXRvfHNjcm9sbHxvdmVybGF5fGhpZGRlbnxjbGlwLy50ZXN0KG92ZXJmbG93ICsgb3ZlcmZsb3dZICsgb3ZlcmZsb3dYKSAmJiBkaXNwbGF5ICE9PSAnaW5saW5lJyAmJiBkaXNwbGF5ICE9PSAnY29udGVudHMnO1xufVxuZnVuY3Rpb24gaXNUYWJsZUVsZW1lbnQoZWxlbWVudCkge1xuICByZXR1cm4gL14odGFibGV8dGR8dGgpJC8udGVzdChnZXROb2RlTmFtZShlbGVtZW50KSk7XG59XG5mdW5jdGlvbiBpc1RvcExheWVyKGVsZW1lbnQpIHtcbiAgdHJ5IHtcbiAgICBpZiAoZWxlbWVudC5tYXRjaGVzKCc6cG9wb3Zlci1vcGVuJykpIHtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgfSBjYXRjaCAoX2UpIHtcbiAgICAvLyBuby1vcFxuICB9XG4gIHRyeSB7XG4gICAgcmV0dXJuIGVsZW1lbnQubWF0Y2hlcygnOm1vZGFsJyk7XG4gIH0gY2F0Y2ggKF9lKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG5jb25zdCB3aWxsQ2hhbmdlUmUgPSAvdHJhbnNmb3JtfHRyYW5zbGF0ZXxzY2FsZXxyb3RhdGV8cGVyc3BlY3RpdmV8ZmlsdGVyLztcbmNvbnN0IGNvbnRhaW5SZSA9IC9wYWludHxsYXlvdXR8c3RyaWN0fGNvbnRlbnQvO1xuY29uc3QgaXNOb3ROb25lID0gdmFsdWUgPT4gISF2YWx1ZSAmJiB2YWx1ZSAhPT0gJ25vbmUnO1xubGV0IGlzV2ViS2l0VmFsdWU7XG5mdW5jdGlvbiBpc0NvbnRhaW5pbmdCbG9jayhlbGVtZW50T3JDc3MpIHtcbiAgY29uc3QgY3NzID0gaXNFbGVtZW50KGVsZW1lbnRPckNzcykgPyBnZXRDb21wdXRlZFN0eWxlKGVsZW1lbnRPckNzcykgOiBlbGVtZW50T3JDc3M7XG5cbiAgLy8gaHR0cHM6Ly9kZXZlbG9wZXIubW96aWxsYS5vcmcvZW4tVVMvZG9jcy9XZWIvQ1NTL0NvbnRhaW5pbmdfYmxvY2sjaWRlbnRpZnlpbmdfdGhlX2NvbnRhaW5pbmdfYmxvY2tcbiAgLy8gaHR0cHM6Ly9kcmFmdHMuY3Nzd2cub3JnL2Nzcy10cmFuc2Zvcm1zLTIvI2luZGl2aWR1YWwtdHJhbnNmb3Jtc1xuICByZXR1cm4gaXNOb3ROb25lKGNzcy50cmFuc2Zvcm0pIHx8IGlzTm90Tm9uZShjc3MudHJhbnNsYXRlKSB8fCBpc05vdE5vbmUoY3NzLnNjYWxlKSB8fCBpc05vdE5vbmUoY3NzLnJvdGF0ZSkgfHwgaXNOb3ROb25lKGNzcy5wZXJzcGVjdGl2ZSkgfHwgIWlzV2ViS2l0KCkgJiYgKGlzTm90Tm9uZShjc3MuYmFja2Ryb3BGaWx0ZXIpIHx8IGlzTm90Tm9uZShjc3MuZmlsdGVyKSkgfHwgd2lsbENoYW5nZVJlLnRlc3QoY3NzLndpbGxDaGFuZ2UgfHwgJycpIHx8IGNvbnRhaW5SZS50ZXN0KGNzcy5jb250YWluIHx8ICcnKTtcbn1cbmZ1bmN0aW9uIGdldENvbnRhaW5pbmdCbG9jayhlbGVtZW50KSB7XG4gIGxldCBjdXJyZW50Tm9kZSA9IGdldFBhcmVudE5vZGUoZWxlbWVudCk7XG4gIHdoaWxlIChpc0hUTUxFbGVtZW50KGN1cnJlbnROb2RlKSAmJiAhaXNMYXN0VHJhdmVyc2FibGVOb2RlKGN1cnJlbnROb2RlKSkge1xuICAgIGlmIChpc0NvbnRhaW5pbmdCbG9jayhjdXJyZW50Tm9kZSkpIHtcbiAgICAgIHJldHVybiBjdXJyZW50Tm9kZTtcbiAgICB9IGVsc2UgaWYgKGlzVG9wTGF5ZXIoY3VycmVudE5vZGUpKSB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gICAgY3VycmVudE5vZGUgPSBnZXRQYXJlbnROb2RlKGN1cnJlbnROb2RlKTtcbiAgfVxuICByZXR1cm4gbnVsbDtcbn1cbmZ1bmN0aW9uIGlzV2ViS2l0KCkge1xuICBpZiAoaXNXZWJLaXRWYWx1ZSA9PSBudWxsKSB7XG4gICAgaXNXZWJLaXRWYWx1ZSA9IHR5cGVvZiBDU1MgIT09ICd1bmRlZmluZWQnICYmIENTUy5zdXBwb3J0cyAmJiBDU1Muc3VwcG9ydHMoJy13ZWJraXQtYmFja2Ryb3AtZmlsdGVyJywgJ25vbmUnKTtcbiAgfVxuICByZXR1cm4gaXNXZWJLaXRWYWx1ZTtcbn1cbmZ1bmN0aW9uIGlzTGFzdFRyYXZlcnNhYmxlTm9kZShub2RlKSB7XG4gIHJldHVybiAvXihodG1sfGJvZHl8I2RvY3VtZW50KSQvLnRlc3QoZ2V0Tm9kZU5hbWUobm9kZSkpO1xufVxuZnVuY3Rpb24gZ2V0Q29tcHV0ZWRTdHlsZShlbGVtZW50KSB7XG4gIHJldHVybiBnZXRXaW5kb3coZWxlbWVudCkuZ2V0Q29tcHV0ZWRTdHlsZShlbGVtZW50KTtcbn1cbmZ1bmN0aW9uIGdldE5vZGVTY3JvbGwoZWxlbWVudCkge1xuICBpZiAoaXNFbGVtZW50KGVsZW1lbnQpKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcm9sbExlZnQ6IGVsZW1lbnQuc2Nyb2xsTGVmdCxcbiAgICAgIHNjcm9sbFRvcDogZWxlbWVudC5zY3JvbGxUb3BcbiAgICB9O1xuICB9XG4gIHJldHVybiB7XG4gICAgc2Nyb2xsTGVmdDogZWxlbWVudC5zY3JvbGxYLFxuICAgIHNjcm9sbFRvcDogZWxlbWVudC5zY3JvbGxZXG4gIH07XG59XG5mdW5jdGlvbiBnZXRQYXJlbnROb2RlKG5vZGUpIHtcbiAgaWYgKGdldE5vZGVOYW1lKG5vZGUpID09PSAnaHRtbCcpIHtcbiAgICByZXR1cm4gbm9kZTtcbiAgfVxuICBjb25zdCByZXN1bHQgPVxuICAvLyBTdGVwIGludG8gdGhlIHNoYWRvdyBET00gb2YgdGhlIHBhcmVudCBvZiBhIHNsb3R0ZWQgbm9kZS5cbiAgbm9kZS5hc3NpZ25lZFNsb3QgfHxcbiAgLy8gRE9NIEVsZW1lbnQgZGV0ZWN0ZWQuXG4gIG5vZGUucGFyZW50Tm9kZSB8fFxuICAvLyBTaGFkb3dSb290IGRldGVjdGVkLlxuICBpc1NoYWRvd1Jvb3Qobm9kZSkgJiYgbm9kZS5ob3N0IHx8XG4gIC8vIEZhbGxiYWNrLlxuICBnZXREb2N1bWVudEVsZW1lbnQobm9kZSk7XG4gIHJldHVybiBpc1NoYWRvd1Jvb3QocmVzdWx0KSA/IHJlc3VsdC5ob3N0IDogcmVzdWx0O1xufVxuZnVuY3Rpb24gZ2V0TmVhcmVzdE92ZXJmbG93QW5jZXN0b3Iobm9kZSkge1xuICBjb25zdCBwYXJlbnROb2RlID0gZ2V0UGFyZW50Tm9kZShub2RlKTtcbiAgaWYgKGlzTGFzdFRyYXZlcnNhYmxlTm9kZShwYXJlbnROb2RlKSkge1xuICAgIHJldHVybiAobm9kZS5vd25lckRvY3VtZW50IHx8IG5vZGUpLmJvZHk7XG4gIH1cbiAgaWYgKGlzSFRNTEVsZW1lbnQocGFyZW50Tm9kZSkgJiYgaXNPdmVyZmxvd0VsZW1lbnQocGFyZW50Tm9kZSkpIHtcbiAgICByZXR1cm4gcGFyZW50Tm9kZTtcbiAgfVxuICByZXR1cm4gZ2V0TmVhcmVzdE92ZXJmbG93QW5jZXN0b3IocGFyZW50Tm9kZSk7XG59XG5mdW5jdGlvbiBnZXRPdmVyZmxvd0FuY2VzdG9ycyhub2RlLCBsaXN0LCB0cmF2ZXJzZUlmcmFtZXMpIHtcbiAgdmFyIF9ub2RlJG93bmVyRG9jdW1lbnQyO1xuICBpZiAobGlzdCA9PT0gdm9pZCAwKSB7XG4gICAgbGlzdCA9IFtdO1xuICB9XG4gIGlmICh0cmF2ZXJzZUlmcmFtZXMgPT09IHZvaWQgMCkge1xuICAgIHRyYXZlcnNlSWZyYW1lcyA9IHRydWU7XG4gIH1cbiAgY29uc3Qgc2Nyb2xsYWJsZUFuY2VzdG9yID0gZ2V0TmVhcmVzdE92ZXJmbG93QW5jZXN0b3Iobm9kZSk7XG4gIGNvbnN0IGlzQm9keSA9IHNjcm9sbGFibGVBbmNlc3RvciA9PT0gKChfbm9kZSRvd25lckRvY3VtZW50MiA9IG5vZGUub3duZXJEb2N1bWVudCkgPT0gbnVsbCA/IHZvaWQgMCA6IF9ub2RlJG93bmVyRG9jdW1lbnQyLmJvZHkpO1xuICBjb25zdCB3aW4gPSBnZXRXaW5kb3coc2Nyb2xsYWJsZUFuY2VzdG9yKTtcbiAgaWYgKGlzQm9keSkge1xuICAgIGNvbnN0IGZyYW1lRWxlbWVudCA9IGdldEZyYW1lRWxlbWVudCh3aW4pO1xuICAgIHJldHVybiBsaXN0LmNvbmNhdCh3aW4sIHdpbi52aXN1YWxWaWV3cG9ydCB8fCBbXSwgaXNPdmVyZmxvd0VsZW1lbnQoc2Nyb2xsYWJsZUFuY2VzdG9yKSA/IHNjcm9sbGFibGVBbmNlc3RvciA6IFtdLCBmcmFtZUVsZW1lbnQgJiYgdHJhdmVyc2VJZnJhbWVzID8gZ2V0T3ZlcmZsb3dBbmNlc3RvcnMoZnJhbWVFbGVtZW50KSA6IFtdKTtcbiAgfSBlbHNlIHtcbiAgICByZXR1cm4gbGlzdC5jb25jYXQoc2Nyb2xsYWJsZUFuY2VzdG9yLCBnZXRPdmVyZmxvd0FuY2VzdG9ycyhzY3JvbGxhYmxlQW5jZXN0b3IsIFtdLCB0cmF2ZXJzZUlmcmFtZXMpKTtcbiAgfVxufVxuZnVuY3Rpb24gZ2V0RnJhbWVFbGVtZW50KHdpbikge1xuICByZXR1cm4gd2luLnBhcmVudCAmJiBPYmplY3QuZ2V0UHJvdG90eXBlT2Yod2luLnBhcmVudCkgPyB3aW4uZnJhbWVFbGVtZW50IDogbnVsbDtcbn1cblxuZXhwb3J0IHsgZ2V0Q29tcHV0ZWRTdHlsZSwgZ2V0Q29udGFpbmluZ0Jsb2NrLCBnZXREb2N1bWVudEVsZW1lbnQsIGdldEZyYW1lRWxlbWVudCwgZ2V0TmVhcmVzdE92ZXJmbG93QW5jZXN0b3IsIGdldE5vZGVOYW1lLCBnZXROb2RlU2Nyb2xsLCBnZXRPdmVyZmxvd0FuY2VzdG9ycywgZ2V0UGFyZW50Tm9kZSwgZ2V0V2luZG93LCBpc0NvbnRhaW5pbmdCbG9jaywgaXNFbGVtZW50LCBpc0hUTUxFbGVtZW50LCBpc0xhc3RUcmF2ZXJzYWJsZU5vZGUsIGlzTm9kZSwgaXNPdmVyZmxvd0VsZW1lbnQsIGlzU2hhZG93Um9vdCwgaXNUYWJsZUVsZW1lbnQsIGlzVG9wTGF5ZXIsIGlzV2ViS2l0IH07XG4iLCAiaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuXG4vKipcbiAqIEEgY2xvbmUgb2YgdGhlIFJlYWN0IG5hbWVzcGFjZSBmb3IgcmVhZGluZyBBUElzIHRoYXQgbWF5IGJlIG1pc3NpbmcgaW4gb2xkZXJcbiAqIHN1cHBvcnRlZCBSZWFjdCB2ZXJzaW9ucy4gQnVuZGxlcnMgY2FuIHJld3JpdGUgZGlyZWN0IGBSZWFjdC5zb21lTmV3QXBpYFxuICogcmVhZHMgaW50byBuYW1lZCBpbXBvcnRzLCB3aGljaCBicmVha3MgUmVhY3QgMTcuIFJlYWRpbmcgZnJvbSB0aGlzIGNsb25lZFxuICogb2JqZWN0IGtlZXBzIHRob3NlIGxvb2t1cHMgb3B0aW9uYWwuXG4gKlxuICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vbXVpL21hdGVyaWFsLXVpL2lzc3Vlcy80MTE5MCNpc3N1ZWNvbW1lbnQtMjA0MDg3MzM3OVxuICovXG5leHBvcnQgY29uc3QgU2FmZVJlYWN0ID0ge1xuICAuLi5SZWFjdFxufTsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5jb25zdCBVTklOSVRJQUxJWkVEID0ge307XG5cbi8qKlxuICogQSBSZWFjdC51c2VSZWYoKSB0aGF0IGlzIGluaXRpYWxpemVkIHdpdGggYSBmdW5jdGlvbi4gTm90ZSB0aGF0IGl0IGFjY2VwdHMgYW4gb3B0aW9uYWxcbiAqIGluaXRpYWxpemF0aW9uIGFyZ3VtZW50LCBzbyB0aGUgaW5pdGlhbGl6YXRpb24gZnVuY3Rpb24gZG9lc24ndCBuZWVkIHRvIGJlIGFuIGlubGluZSBjbG9zdXJlLlxuICpcbiAqIEB1c2FnZVxuICogICBjb25zdCByZWYgPSB1c2VSZWZXaXRoSW5pdChzb3J0Q29sdW1ucywgY29sdW1ucylcbiAqL1xuXG5leHBvcnQgZnVuY3Rpb24gdXNlUmVmV2l0aEluaXQoaW5pdCwgaW5pdEFyZykge1xuICBjb25zdCByZWYgPSBSZWFjdC51c2VSZWYoVU5JTklUSUFMSVpFRCk7XG4gIGlmIChyZWYuY3VycmVudCA9PT0gVU5JTklUSUFMSVpFRCkge1xuICAgIHJlZi5jdXJyZW50ID0gaW5pdChpbml0QXJnKTtcbiAgfVxuICByZXR1cm4gcmVmO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCB7IFNhZmVSZWFjdCB9IGZyb20gXCIuL3NhZmVSZWFjdC5tanNcIjtcbmltcG9ydCB7IHVzZVJlZldpdGhJbml0IH0gZnJvbSBcIi4vdXNlUmVmV2l0aEluaXQubWpzXCI7XG5jb25zdCB1c2VJbnNlcnRpb25FZmZlY3QgPSBTYWZlUmVhY3QudXNlSW5zZXJ0aW9uRWZmZWN0O1xuY29uc3QgdXNlU2FmZUluc2VydGlvbkVmZmVjdCA9XG4vLyBSZWFjdCAxNyBkb2Vzbid0IGhhdmUgdXNlSW5zZXJ0aW9uRWZmZWN0LlxudXNlSW5zZXJ0aW9uRWZmZWN0ICYmXG4vLyBQcmVhY3QgcmVwbGFjZXMgdXNlSW5zZXJ0aW9uRWZmZWN0IHdpdGggdXNlTGF5b3V0RWZmZWN0IGFuZCBmaXJlcyB0b28gbGF0ZS5cbnVzZUluc2VydGlvbkVmZmVjdCAhPT0gU2FmZVJlYWN0LnVzZUxheW91dEVmZmVjdCA/IHVzZUluc2VydGlvbkVmZmVjdCA6IGZuID0+IGZuKCk7XG4vKipcbiAqIFN0YWJpbGl6ZXMgdGhlIGZ1bmN0aW9uIHBhc3NlZCBzbyBpdCdzIGFsd2F5cyB0aGUgc2FtZSBiZXR3ZWVuIHJlbmRlcnMuXG4gKlxuICogVGhlIGZ1bmN0aW9uIGJlY29tZXMgbm9uLXJlYWN0aXZlIHRvIGFueSB2YWx1ZXMgaXQgY2FwdHVyZXMuXG4gKiBJdCBjYW4gc2FmZWx5IGJlIHBhc3NlZCBhcyBhIGRlcGVuZGVuY3kgb2YgYFJlYWN0LnVzZU1lbW9gIGFuZCBgUmVhY3QudXNlRWZmZWN0YCB3aXRob3V0IHJlLXRyaWdnZXJpbmcgdGhlbSBpZiBpdHMgY2FwdHVyZWQgdmFsdWVzIGNoYW5nZS5cbiAqXG4gKiBUaGUgZnVuY3Rpb24gbXVzdCBvbmx5IGJlIGNhbGxlZCBpbnNpZGUgZWZmZWN0cyBhbmQgZXZlbnQgaGFuZGxlcnMsIG5ldmVyIGR1cmluZyByZW5kZXIgKHdoaWNoIHRocm93cyBhbiBlcnJvcikuXG4gKlxuICogVGhpcyBob29rIGlzIGEgbW9yZSBwZXJtaXNzaXZlIHZlcnNpb24gb2YgUmVhY3QgMTkuMidzIGBSZWFjdC51c2VFZmZlY3RFdmVudGAgaW4gdGhhdCBpdCBjYW4gYmUgcGFzc2VkIHRocm91Z2ggY29udGV4dHMgYW5kIGNhbGxlZCBpbiBldmVudCBoYW5kbGVyIHByb3BzLCBub3QganVzdCBlZmZlY3RzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlU3RhYmxlQ2FsbGJhY2soY2FsbGJhY2spIHtcbiAgY29uc3Qgc3RhYmxlID0gdXNlUmVmV2l0aEluaXQoY3JlYXRlU3RhYmxlQ2FsbGJhY2spLmN1cnJlbnQ7XG4gIHN0YWJsZS5uZXh0ID0gY2FsbGJhY2s7XG4gIHVzZVNhZmVJbnNlcnRpb25FZmZlY3Qoc3RhYmxlLmVmZmVjdCk7XG4gIHJldHVybiBzdGFibGUudHJhbXBvbGluZTtcbn1cbmZ1bmN0aW9uIGNyZWF0ZVN0YWJsZUNhbGxiYWNrKCkge1xuICBjb25zdCBzdGFibGUgPSB7XG4gICAgbmV4dDogdW5kZWZpbmVkLFxuICAgIGNhbGxiYWNrOiBhc3NlcnROb3RDYWxsZWQsXG4gICAgdHJhbXBvbGluZTogKC4uLmFyZ3MpID0+IHN0YWJsZS5jYWxsYmFjaz8uKC4uLmFyZ3MpLFxuICAgIGVmZmVjdDogKCkgPT4ge1xuICAgICAgc3RhYmxlLmNhbGxiYWNrID0gc3RhYmxlLm5leHQ7XG4gICAgfVxuICB9O1xuICByZXR1cm4gc3RhYmxlO1xufVxuZnVuY3Rpb24gYXNzZXJ0Tm90Q2FsbGVkKCkge1xuICBpZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09ICdwcm9kdWN0aW9uJykge1xuICAgIC8vIFRPRE86IGZpeCBtdWkvbm8tZ3VhcmRlZC10aHJvd1xuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBtdWkvbm8tZ3VhcmRlZC10aHJvd1xuICAgIHRocm93IC8qIG1pbmlmeS1lcnJvci1kaXNhYmxlZCAqL25ldyBFcnJvcignQmFzZSBVSTogQ2Fubm90IGNhbGwgYW4gZXZlbnQgaGFuZGxlciB3aGlsZSByZW5kZXJpbmcuJyk7XG4gIH1cbn0iLCAibGV0IGxvZ2dlZE1lc3NhZ2VzO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSAncHJvZHVjdGlvbicpIHtcbiAgbG9nZ2VkTWVzc2FnZXMgPSBuZXcgU2V0KCk7XG59XG5cbi8qKiBDcmVhdGVzIGEgZGV2LW9ubHkgbG9nZ2VyIHRoYXQgd3JpdGVzIGVhY2ggdW5pcXVlIG1lc3NhZ2UgdG8gYGNvbnNvbGVbc2V2ZXJpdHldYCBvbmNlLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUxvZ09uY2Uoc2V2ZXJpdHksIHByZWZpeCkge1xuICByZXR1cm4gZnVuY3Rpb24gbG9nT25jZSguLi5tZXNzYWdlcykge1xuICAgIGlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gJ3Byb2R1Y3Rpb24nKSB7XG4gICAgICBjb25zdCBtZXNzYWdlID0gbWVzc2FnZXMuam9pbignICcpO1xuICAgICAgY29uc3Qgb3V0cHV0ID0gcHJlZml4ID8gYCR7cHJlZml4fTogJHttZXNzYWdlfWAgOiBtZXNzYWdlO1xuICAgICAgY29uc3Qga2V5ID0gYCR7c2V2ZXJpdHl9OiR7b3V0cHV0fWA7XG4gICAgICBpZiAoIWxvZ2dlZE1lc3NhZ2VzLmhhcyhrZXkpKSB7XG4gICAgICAgIGxvZ2dlZE1lc3NhZ2VzLmFkZChrZXkpO1xuICAgICAgICBpZiAoc2V2ZXJpdHkgPT09ICd3YXJuJykge1xuICAgICAgICAgIGNvbnNvbGUud2FybihvdXRwdXQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbnNvbGUuZXJyb3Iob3V0cHV0KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfTtcbn1cbmV4cG9ydCBmdW5jdGlvbiByZXNldCgpIHtcbiAgbG9nZ2VkTWVzc2FnZXM/LmNsZWFyKCk7XG59IiwgImltcG9ydCB7IGNyZWF0ZUxvZ09uY2UgfSBmcm9tIFwiLi9jcmVhdGVMb2dPbmNlLm1qc1wiO1xuZXhwb3J0IGNvbnN0IGVycm9yID0gY3JlYXRlTG9nT25jZSgnZXJyb3InLCAnQmFzZSBVSScpO1xuZXhwb3J0IHsgcmVzZXQgfSBmcm9tIFwiLi9jcmVhdGVMb2dPbmNlLm1qc1wiOyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmNvbnN0IG5vb3AgPSAoKSA9PiB7fTtcbmV4cG9ydCBjb25zdCB1c2VJc29MYXlvdXRFZmZlY3QgPSB0eXBlb2YgZG9jdW1lbnQgIT09ICd1bmRlZmluZWQnID8gUmVhY3QudXNlTGF5b3V0RWZmZWN0IDogbm9vcDsiLCAiZXhwb3J0IGZ1bmN0aW9uIG1lcmdlT2JqZWN0cyhhLCBiKSB7XG4gIGlmIChhICYmICFiKSB7XG4gICAgcmV0dXJuIGE7XG4gIH1cbiAgaWYgKCFhICYmIGIpIHtcbiAgICByZXR1cm4gYjtcbiAgfVxuICBpZiAoYSB8fCBiKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIC4uLmEsXG4gICAgICAuLi5iXG4gICAgfTtcbiAgfVxuICByZXR1cm4gdW5kZWZpbmVkO1xufSIsICJpbXBvcnQgeyBtZXJnZU9iamVjdHMgfSBmcm9tICdAYmFzZS11aS91dGlscy9tZXJnZU9iamVjdHMnO1xuY29uc3QgRU1QVFlfUFJPUFMgPSB7fTtcblxuLyogZXNsaW50LWRpc2FibGUgaWQtZGVueWxpc3QgKi9cbi8qKlxuICogTWVyZ2VzIG11bHRpcGxlIHNldHMgb2YgUmVhY3QgcHJvcHMuIEl0IGZvbGxvd3MgdGhlIE9iamVjdC5hc3NpZ24gcGF0dGVybiB3aGVyZSB0aGUgcmlnaHRtb3N0IG9iamVjdCdzIGZpZWxkcyBvdmVyd3JpdGVcbiAqIHRoZSBjb25mbGljdGluZyBvbmVzIGZyb20gb3RoZXJzLiBUaGlzIGRvZXNuJ3QgYXBwbHkgdG8gZXZlbnQgaGFuZGxlcnMsIGBjbGFzc05hbWVgIGFuZCBgc3R5bGVgIHByb3BzLlxuICpcbiAqIEV2ZW50IGhhbmRsZXJzIGFyZSBtZXJnZWQgYW5kIGNhbGxlZCBpbiByaWdodC10by1sZWZ0IG9yZGVyIChyaWdodG1vc3QgaGFuZGxlciBleGVjdXRlcyBmaXJzdCwgbGVmdG1vc3QgbGFzdCkuXG4gKiBGb3IgUmVhY3Qgc3ludGhldGljIGV2ZW50cywgdGhlIHJpZ2h0bW9zdCBoYW5kbGVyIGNhbiBwcmV2ZW50IHByaW9yIChsZWZ0LXBvc2l0aW9uZWQpIGhhbmRsZXJzIGZyb20gZXhlY3V0aW5nXG4gKiBieSBjYWxsaW5nIGBldmVudC5wcmV2ZW50QmFzZVVJSGFuZGxlcigpYC4gRm9yIG5vbi1zeW50aGV0aWMgZXZlbnRzIChjdXN0b20gZXZlbnRzIHdpdGggcHJpbWl0aXZlL29iamVjdCB2YWx1ZXMpLFxuICogYWxsIGhhbmRsZXJzIGFsd2F5cyBleGVjdXRlIHdpdGhvdXQgcHJldmVudGlvbiBjYXBhYmlsaXR5LlxuICpcbiAqIFRoZSBgY2xhc3NOYW1lYCBwcm9wIGlzIG1lcmdlZCBieSBjb25jYXRlbmF0aW5nIGNsYXNzZXMgaW4gcmlnaHQtdG8tbGVmdCBvcmRlciAocmlnaHRtb3N0IGNsYXNzIGFwcGVhcnMgZmlyc3QgaW4gdGhlIHN0cmluZykuXG4gKiBUaGUgYHN0eWxlYCBwcm9wIGlzIG1lcmdlZCB3aXRoIHJpZ2h0bW9zdCBzdHlsZXMgb3ZlcndyaXRpbmcgdGhlIHByaW9yIG9uZXMuXG4gKlxuICogUHJvcHMgY2FuIGVpdGhlciBiZSBwcm92aWRlZCBhcyBvYmplY3RzIG9yIGFzIGZ1bmN0aW9ucyB0aGF0IHRha2UgdGhlIHByZXZpb3VzIHByb3BzIGFzIGFuIGFyZ3VtZW50LlxuICogVGhlIGZ1bmN0aW9uIHdpbGwgcmVjZWl2ZSB0aGUgbWVyZ2VkIHByb3BzIHVwIHRvIHRoYXQgcG9pbnQgKGdvaW5nIGZyb20gbGVmdCB0byByaWdodCk6XG4gKiBzbyBpbiB0aGUgY2FzZSBvZiBgKG9iajEsIG9iajIsIGZuLCBvYmozKWAsIGBmbmAgd2lsbCByZWNlaXZlIHRoZSBtZXJnZWQgcHJvcHMgb2YgYG9iajFgIGFuZCBgb2JqMmAuXG4gKiBUaGUgZnVuY3Rpb24gaXMgcmVzcG9uc2libGUgZm9yIGNoYWluaW5nIGV2ZW50IGhhbmRsZXJzIGlmIG5lZWRlZCAodGhhdCBpcywgd2UgZG9uJ3QgcnVuIHRoZSBtZXJnZSBsb2dpYykuXG4gKlxuICogRXZlbnQgaGFuZGxlcnMgcmV0dXJuZWQgYnkgdGhlIGZ1bmN0aW9ucyBhcmUgbm90IGF1dG9tYXRpY2FsbHkgcHJldmVudGVkIHdoZW4gYHByZXZlbnRCYXNlVUlIYW5kbGVyYCBpcyBjYWxsZWQuXG4gKiBUaGV5IG11c3QgY2hlY2sgYGV2ZW50LmJhc2VVSUhhbmRsZXJQcmV2ZW50ZWRgIHRoZW1zZWx2ZXMgYW5kIGJhaWwgb3V0IGlmIGl0J3MgdHJ1ZS5cbiAqXG4gKiBAaW1wb3J0YW50ICoqYHJlZmAgaXMgbm90IG1lcmdlZC4qKlxuICogQHBhcmFtIGEgUHJvcHMgb2JqZWN0IHRvIG1lcmdlLlxuICogQHBhcmFtIGIgUHJvcHMgb2JqZWN0IHRvIG1lcmdlLiBUaGUgZnVuY3Rpb24gd2lsbCBvdmVyd3JpdGUgY29uZmxpY3RpbmcgcHJvcHMgZnJvbSBgYWAuXG4gKiBAcGFyYW0gYyBQcm9wcyBvYmplY3QgdG8gbWVyZ2UuIFRoZSBmdW5jdGlvbiB3aWxsIG92ZXJ3cml0ZSBjb25mbGljdGluZyBwcm9wcyBmcm9tIHByZXZpb3VzIHBhcmFtZXRlcnMuXG4gKiBAcGFyYW0gZCBQcm9wcyBvYmplY3QgdG8gbWVyZ2UuIFRoZSBmdW5jdGlvbiB3aWxsIG92ZXJ3cml0ZSBjb25mbGljdGluZyBwcm9wcyBmcm9tIHByZXZpb3VzIHBhcmFtZXRlcnMuXG4gKiBAcGFyYW0gZSBQcm9wcyBvYmplY3QgdG8gbWVyZ2UuIFRoZSBmdW5jdGlvbiB3aWxsIG92ZXJ3cml0ZSBjb25mbGljdGluZyBwcm9wcyBmcm9tIHByZXZpb3VzIHBhcmFtZXRlcnMuXG4gKiBAcmV0dXJucyBUaGUgbWVyZ2VkIHByb3BzLlxuICogQHB1YmxpY1xuICovXG5cbmV4cG9ydCBmdW5jdGlvbiBtZXJnZVByb3BzKGEsIGIsIGMsIGQsIGUpIHtcbiAgaWYgKCFjICYmICFkICYmICFlICYmICFhKSB7XG4gICAgcmV0dXJuIGNyZWF0ZUluaXRpYWxNZXJnZWRQcm9wcyhiKTtcbiAgfVxuXG4gIC8vIFdlIG5lZWQgdG8gbXV0YWJseSBvd24gYG1lcmdlZGAuXG4gIGxldCBtZXJnZWQgPSBjcmVhdGVJbml0aWFsTWVyZ2VkUHJvcHMoYSk7XG4gIGlmIChiKSB7XG4gICAgbWVyZ2VkID0gbWVyZ2VJbnRvKG1lcmdlZCwgYik7XG4gIH1cbiAgaWYgKGMpIHtcbiAgICBtZXJnZWQgPSBtZXJnZUludG8obWVyZ2VkLCBjKTtcbiAgfVxuICBpZiAoZCkge1xuICAgIG1lcmdlZCA9IG1lcmdlSW50byhtZXJnZWQsIGQpO1xuICB9XG4gIGlmIChlKSB7XG4gICAgbWVyZ2VkID0gbWVyZ2VJbnRvKG1lcmdlZCwgZSk7XG4gIH1cbiAgcmV0dXJuIG1lcmdlZDtcbn1cbi8qIGVzbGludC1lbmFibGUgaWQtZGVueWxpc3QgKi9cblxuLyoqXG4gKiBNZXJnZXMgYW4gYXJiaXRyYXJ5IG51bWJlciBvZiBSZWFjdCBwcm9wcyB1c2luZyB0aGUgc2FtZSBsb2dpYyBhcyB7QGxpbmsgbWVyZ2VQcm9wc30uXG4gKiBUaGlzIGZ1bmN0aW9uIGFjY2VwdHMgYW4gYXJyYXkgb2YgcHJvcHMgaW5zdGVhZCBvZiBpbmRpdmlkdWFsIGFyZ3VtZW50cy5cbiAqXG4gKiBUaGlzIGhhcyBzbGlnaHRseSBsb3dlciBwZXJmb3JtYW5jZSB0aGFuIHtAbGluayBtZXJnZVByb3BzfSBkdWUgdG8gYWNjZXB0aW5nIGFuIGFycmF5XG4gKiBpbnN0ZWFkIG9mIGEgZml4ZWQgbnVtYmVyIG9mIGFyZ3VtZW50cy4gUHJlZmVyIHtAbGluayBtZXJnZVByb3BzfSB3aGVuIG1lcmdpbmcgNSBvclxuICogZmV3ZXIgcHJvcCBzZXRzIGZvciBiZXR0ZXIgcGVyZm9ybWFuY2UuXG4gKlxuICogQHBhcmFtIHByb3BzIEFycmF5IG9mIHByb3BzIHRvIG1lcmdlLlxuICogQHJldHVybnMgVGhlIG1lcmdlZCBwcm9wcy5cbiAqIEBzZWUgbWVyZ2VQcm9wc1xuICogQHB1YmxpY1xuICovXG5leHBvcnQgZnVuY3Rpb24gbWVyZ2VQcm9wc04ocHJvcHMpIHtcbiAgaWYgKHByb3BzLmxlbmd0aCA9PT0gMCkge1xuICAgIHJldHVybiBFTVBUWV9QUk9QUztcbiAgfVxuICBpZiAocHJvcHMubGVuZ3RoID09PSAxKSB7XG4gICAgcmV0dXJuIGNyZWF0ZUluaXRpYWxNZXJnZWRQcm9wcyhwcm9wc1swXSk7XG4gIH1cblxuICAvLyBXZSBuZWVkIHRvIG11dGFibHkgb3duIGBtZXJnZWRgLlxuICBsZXQgbWVyZ2VkID0gY3JlYXRlSW5pdGlhbE1lcmdlZFByb3BzKHByb3BzWzBdKTtcbiAgZm9yIChsZXQgaSA9IDE7IGkgPCBwcm9wcy5sZW5ndGg7IGkgKz0gMSkge1xuICAgIG1lcmdlZCA9IG1lcmdlSW50byhtZXJnZWQsIHByb3BzW2ldKTtcbiAgfVxuICByZXR1cm4gbWVyZ2VkO1xufVxuZnVuY3Rpb24gY3JlYXRlSW5pdGlhbE1lcmdlZFByb3BzKGlucHV0UHJvcHMpIHtcbiAgaWYgKGlzUHJvcHNHZXR0ZXIoaW5wdXRQcm9wcykpIHtcbiAgICAvLyBHZXR0ZXItcmV0dXJuZWQgaGFuZGxlcnMgaW50ZW50aW9uYWxseSBrZWVwIHRoZWlyIGV4aXN0aW5nIHNlbWFudGljcy5cbiAgICByZXR1cm4ge1xuICAgICAgLi4uaW5wdXRQcm9wcyhFTVBUWV9QUk9QUylcbiAgICB9O1xuICB9XG4gIHJldHVybiBjb3B5SW5pdGlhbFByb3BzKGlucHV0UHJvcHMpO1xufVxuZnVuY3Rpb24gbWVyZ2VJbnRvKG1lcmdlZCwgaW5wdXRQcm9wcykge1xuICBpZiAoaXNQcm9wc0dldHRlcihpbnB1dFByb3BzKSkge1xuICAgIHJldHVybiBpbnB1dFByb3BzKG1lcmdlZCk7XG4gIH1cbiAgcmV0dXJuIG11dGFibHlNZXJnZUludG8obWVyZ2VkLCBpbnB1dFByb3BzKTtcbn1cbmZ1bmN0aW9uIGNvcHlJbml0aWFsUHJvcHMoaW5wdXRQcm9wcykge1xuICBjb25zdCBjb3BpZWRQcm9wcyA9IHtcbiAgICAuLi5pbnB1dFByb3BzXG4gIH07XG5cbiAgLy8gYGNvcGllZFByb3BzYCBpcyBvdXIgZnJlc2ggb3duLW9iamVjdCBjb3B5LCBzbyBpdGVyYXRpbmcgd2l0aCBgZm9yLi4uaW5gIGlzIHNhZmUgaGVyZS5cbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGd1YXJkLWZvci1pblxuICBmb3IgKGNvbnN0IHByb3BOYW1lIGluIGNvcGllZFByb3BzKSB7XG4gICAgY29uc3QgcHJvcFZhbHVlID0gY29waWVkUHJvcHNbcHJvcE5hbWVdO1xuICAgIGlmIChpc0V2ZW50SGFuZGxlcihwcm9wTmFtZSwgcHJvcFZhbHVlKSkge1xuICAgICAgY29waWVkUHJvcHNbcHJvcE5hbWVdID0gd3JhcEV2ZW50SGFuZGxlcihwcm9wVmFsdWUpO1xuICAgIH1cbiAgfVxuICByZXR1cm4gY29waWVkUHJvcHM7XG59XG5cbi8qKlxuICogTWVyZ2VzIHR3byBzZXRzIG9mIHByb3BzLiBJbiBjYXNlIG9mIGNvbmZsaWN0cywgdGhlIGV4dGVybmFsIHByb3BzIHRha2UgcHJlY2VkZW5jZS5cbiAqL1xuZnVuY3Rpb24gbXV0YWJseU1lcmdlSW50byhtZXJnZWRQcm9wcywgZXh0ZXJuYWxQcm9wcykge1xuICBpZiAoIWV4dGVybmFsUHJvcHMpIHtcbiAgICByZXR1cm4gbWVyZ2VkUHJvcHM7XG4gIH1cblxuICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZ3VhcmQtZm9yLWluXG4gIGZvciAoY29uc3QgcHJvcE5hbWUgaW4gZXh0ZXJuYWxQcm9wcykge1xuICAgIGNvbnN0IGV4dGVybmFsUHJvcFZhbHVlID0gZXh0ZXJuYWxQcm9wc1twcm9wTmFtZV07XG4gICAgc3dpdGNoIChwcm9wTmFtZSkge1xuICAgICAgY2FzZSAnc3R5bGUnOlxuICAgICAgICB7XG4gICAgICAgICAgbWVyZ2VkUHJvcHNbcHJvcE5hbWVdID0gbWVyZ2VPYmplY3RzKG1lcmdlZFByb3BzLnN0eWxlLCBleHRlcm5hbFByb3BWYWx1ZSk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIGNhc2UgJ2NsYXNzTmFtZSc6XG4gICAgICAgIHtcbiAgICAgICAgICBtZXJnZWRQcm9wc1twcm9wTmFtZV0gPSBtZXJnZUNsYXNzTmFtZXMobWVyZ2VkUHJvcHMuY2xhc3NOYW1lLCBleHRlcm5hbFByb3BWYWx1ZSk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIHtcbiAgICAgICAgICBpZiAoaXNFdmVudEhhbmRsZXIocHJvcE5hbWUsIGV4dGVybmFsUHJvcFZhbHVlKSkge1xuICAgICAgICAgICAgbWVyZ2VkUHJvcHNbcHJvcE5hbWVdID0gbWVyZ2VFdmVudEhhbmRsZXJzKG1lcmdlZFByb3BzW3Byb3BOYW1lXSwgZXh0ZXJuYWxQcm9wVmFsdWUpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBtZXJnZWRQcm9wc1twcm9wTmFtZV0gPSBleHRlcm5hbFByb3BWYWx1ZTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIG1lcmdlZFByb3BzO1xufVxuZnVuY3Rpb24gaXNFdmVudEhhbmRsZXIoa2V5LCB2YWx1ZSkge1xuICAvLyBUaGlzIGFwcHJvYWNoIGlzIG1vcmUgZWZmaWNpZW50IHRoYW4gdXNpbmcgYSByZWdleC5cbiAgY29uc3QgY29kZTAgPSBrZXkuY2hhckNvZGVBdCgwKTtcbiAgY29uc3QgY29kZTEgPSBrZXkuY2hhckNvZGVBdCgxKTtcbiAgY29uc3QgY29kZTIgPSBrZXkuY2hhckNvZGVBdCgyKTtcbiAgcmV0dXJuIGNvZGUwID09PSAxMTEgLyogbyAqLyAmJiBjb2RlMSA9PT0gMTEwIC8qIG4gKi8gJiYgY29kZTIgPj0gNjUgLyogQSAqLyAmJiBjb2RlMiA8PSA5MCAvKiBaICovICYmICh0eXBlb2YgdmFsdWUgPT09ICdmdW5jdGlvbicgfHwgdHlwZW9mIHZhbHVlID09PSAndW5kZWZpbmVkJyk7XG59XG5mdW5jdGlvbiBpc1Byb3BzR2V0dGVyKGlucHV0UHJvcHMpIHtcbiAgcmV0dXJuIHR5cGVvZiBpbnB1dFByb3BzID09PSAnZnVuY3Rpb24nO1xufVxuZnVuY3Rpb24gbWVyZ2VFdmVudEhhbmRsZXJzKG91ckhhbmRsZXIsIHRoZWlySGFuZGxlcikge1xuICBpZiAoIXRoZWlySGFuZGxlcikge1xuICAgIHJldHVybiBvdXJIYW5kbGVyO1xuICB9XG4gIGlmICghb3VySGFuZGxlcikge1xuICAgIHJldHVybiB3cmFwRXZlbnRIYW5kbGVyKHRoZWlySGFuZGxlcik7XG4gIH1cbiAgcmV0dXJuICguLi5hcmdzKSA9PiB7XG4gICAgY29uc3QgZXZlbnQgPSBhcmdzWzBdO1xuICAgIGlmIChpc1N5bnRoZXRpY0V2ZW50KGV2ZW50KSkge1xuICAgICAgY29uc3QgYmFzZVVJRXZlbnQgPSBldmVudDtcbiAgICAgIG1ha2VFdmVudFByZXZlbnRhYmxlKGJhc2VVSUV2ZW50KTtcbiAgICAgIGNvbnN0IHJlc3VsdCA9IHRoZWlySGFuZGxlciguLi5hcmdzKTtcbiAgICAgIGlmICghYmFzZVVJRXZlbnQuYmFzZVVJSGFuZGxlclByZXZlbnRlZCkge1xuICAgICAgICBvdXJIYW5kbGVyPy4oLi4uYXJncyk7XG4gICAgICB9XG4gICAgICByZXR1cm4gcmVzdWx0O1xuICAgIH1cbiAgICBjb25zdCByZXN1bHQgPSB0aGVpckhhbmRsZXIoLi4uYXJncyk7XG4gICAgb3VySGFuZGxlcj8uKC4uLmFyZ3MpO1xuICAgIHJldHVybiByZXN1bHQ7XG4gIH07XG59XG5mdW5jdGlvbiB3cmFwRXZlbnRIYW5kbGVyKGhhbmRsZXIpIHtcbiAgaWYgKCFoYW5kbGVyKSB7XG4gICAgcmV0dXJuIGhhbmRsZXI7XG4gIH1cbiAgcmV0dXJuICguLi5hcmdzKSA9PiB7XG4gICAgY29uc3QgZXZlbnQgPSBhcmdzWzBdO1xuICAgIGlmIChpc1N5bnRoZXRpY0V2ZW50KGV2ZW50KSkge1xuICAgICAgbWFrZUV2ZW50UHJldmVudGFibGUoZXZlbnQpO1xuICAgIH1cbiAgICByZXR1cm4gaGFuZGxlciguLi5hcmdzKTtcbiAgfTtcbn1cbmV4cG9ydCBmdW5jdGlvbiBtYWtlRXZlbnRQcmV2ZW50YWJsZShldmVudCkge1xuICBldmVudC5wcmV2ZW50QmFzZVVJSGFuZGxlciA9ICgpID0+IHtcbiAgICBldmVudC5iYXNlVUlIYW5kbGVyUHJldmVudGVkID0gdHJ1ZTtcbiAgfTtcbiAgcmV0dXJuIGV2ZW50O1xufVxuZXhwb3J0IGZ1bmN0aW9uIG1lcmdlQ2xhc3NOYW1lcyhvdXJDbGFzc05hbWUsIHRoZWlyQ2xhc3NOYW1lKSB7XG4gIGlmICh0aGVpckNsYXNzTmFtZSkge1xuICAgIGlmIChvdXJDbGFzc05hbWUpIHtcbiAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBwcmVmZXItdGVtcGxhdGVcbiAgICAgIHJldHVybiB0aGVpckNsYXNzTmFtZSArICcgJyArIG91ckNsYXNzTmFtZTtcbiAgICB9XG4gICAgcmV0dXJuIHRoZWlyQ2xhc3NOYW1lO1xuICB9XG4gIHJldHVybiBvdXJDbGFzc05hbWU7XG59XG5mdW5jdGlvbiBpc1N5bnRoZXRpY0V2ZW50KGV2ZW50KSB7XG4gIHJldHVybiBldmVudCAhPSBudWxsICYmIHR5cGVvZiBldmVudCA9PT0gJ29iamVjdCcgJiYgJ25hdGl2ZUV2ZW50JyBpbiBldmVudDtcbn0iLCAiLyoqXG4gKiBDcmVhdGVzIGEgZm9ybWF0RXJyb3JNZXNzYWdlIGZ1bmN0aW9uIHdpdGggYSBjdXN0b20gVVJMIGFuZCBwcmVmaXguXG4gKiBAcGFyYW0gYmFzZVVybCAtIFRoZSBiYXNlIFVSTCBmb3IgdGhlIGVycm9yIHBhZ2UgKGUuZy4sICdodHRwczovL2Jhc2UtdWkuY29tL3Byb2R1Y3Rpb24tZXJyb3InKVxuICogQHBhcmFtIHByZWZpeCAtIFRoZSBwcmVmaXggZm9yIHRoZSBlcnJvciBtZXNzYWdlIChlLmcuLCAnQmFzZSBVSScpXG4gKiBAcmV0dXJucyBBIGZ1bmN0aW9uIHRoYXQgZm9ybWF0cyBlcnJvciBtZXNzYWdlcyB3aXRoIHRoZSBnaXZlbiBVUkwgYW5kIHByZWZpeFxuICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlRm9ybWF0RXJyb3JNZXNzYWdlKGJhc2VVcmwsIHByZWZpeCkge1xuICByZXR1cm4gZnVuY3Rpb24gZm9ybWF0RXJyb3JNZXNzYWdlKGNvZGUsIC4uLmFyZ3MpIHtcbiAgICBjb25zdCB1cmwgPSBuZXcgVVJMKGJhc2VVcmwpO1xuICAgIHVybC5zZWFyY2hQYXJhbXMuc2V0KCdjb2RlJywgY29kZS50b1N0cmluZygpKTtcbiAgICBhcmdzLmZvckVhY2goYXJnID0+IHVybC5zZWFyY2hQYXJhbXMuYXBwZW5kKCdhcmdzW10nLCBhcmcpKTtcbiAgICByZXR1cm4gYCR7cHJlZml4fSBlcnJvciAjJHtjb2RlfTsgdmlzaXQgJHt1cmx9IGZvciB0aGUgZnVsbCBtZXNzYWdlLmA7XG4gIH07XG59XG5cbi8qKlxuICogV0FSTklORzogRG9uJ3QgaW1wb3J0IHRoaXMgZGlyZWN0bHkuIEl0J3MgaW1wb3J0ZWQgYnkgdGhlIGNvZGUgZ2VuZXJhdGVkIGJ5XG4gKiBgQG11aS9pbnRlcm5hbC1iYWJlbC1wbHVnaW4tbWluaWZ5LWVycm9yc2AuIE1ha2Ugc3VyZSB0byBhbHdheXMgdXNlIHN0cmluZyBsaXRlcmFscyBpbiBgRXJyb3JgXG4gKiBjb25zdHJ1Y3RvcnMgdG8gZW5zdXJlIHRoZSBwbHVnaW4gd29ya3MgYXMgZXhwZWN0ZWQuIFN1cHBvcnRlZCBwYXR0ZXJucyBpbmNsdWRlOlxuICogICB0aHJvdyBuZXcgRXJyb3IoJ015IG1lc3NhZ2UnKTtcbiAqICAgdGhyb3cgbmV3IEVycm9yKGBNeSBtZXNzYWdlOiAke2Zvb31gKTtcbiAqICAgdGhyb3cgbmV3IEVycm9yKGBNeSBtZXNzYWdlOiAke2Zvb31gICsgJ2Fub3RoZXIgc3RyaW5nJyk7XG4gKiAgIC4uLlxuICovXG5jb25zdCBmb3JtYXRFcnJvck1lc3NhZ2UgPSBjcmVhdGVGb3JtYXRFcnJvck1lc3NhZ2UoJ2h0dHBzOi8vYmFzZS11aS5jb20vcHJvZHVjdGlvbi1lcnJvcicsICdCYXNlIFVJJyk7XG5leHBvcnQgZGVmYXVsdCBmb3JtYXRFcnJvck1lc3NhZ2U7IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0IF9mb3JtYXRFcnJvck1lc3NhZ2UgZnJvbSBcIkBiYXNlLXVpL3V0aWxzL2Zvcm1hdEVycm9yTWVzc2FnZVwiO1xuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuZXhwb3J0IGNvbnN0IENvbXBvc2l0ZVJvb3RDb250ZXh0ID0gLyojX19QVVJFX18qL1JlYWN0LmNyZWF0ZUNvbnRleHQodW5kZWZpbmVkKTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIENvbXBvc2l0ZVJvb3RDb250ZXh0LmRpc3BsYXlOYW1lID0gXCJDb21wb3NpdGVSb290Q29udGV4dFwiO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUNvbXBvc2l0ZVJvb3RDb250ZXh0KG9wdGlvbmFsID0gZmFsc2UpIHtcbiAgY29uc3QgY29udGV4dCA9IFJlYWN0LnVzZUNvbnRleHQoQ29tcG9zaXRlUm9vdENvbnRleHQpO1xuICBpZiAoY29udGV4dCA9PT0gdW5kZWZpbmVkICYmICFvcHRpb25hbCkge1xuICAgIHRocm93IG5ldyBFcnJvcihwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIgPyAnQmFzZSBVSTogQ29tcG9zaXRlUm9vdENvbnRleHQgaXMgbWlzc2luZy4gQ29tcG9zaXRlIHBhcnRzIG11c3QgYmUgcGxhY2VkIHdpdGhpbiA8Q29tcG9zaXRlLlJvb3Q+LicgOiBfZm9ybWF0RXJyb3JNZXNzYWdlKDE2KSk7XG4gIH1cbiAgcmV0dXJuIGNvbnRleHQ7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUZvY3VzYWJsZVdoZW5EaXNhYmxlZChwYXJhbWV0ZXJzKSB7XG4gIGNvbnN0IHtcbiAgICBmb2N1c2FibGVXaGVuRGlzYWJsZWQsXG4gICAgZGlzYWJsZWQsXG4gICAgY29tcG9zaXRlID0gZmFsc2UsXG4gICAgdGFiSW5kZXg6IHRhYkluZGV4UHJvcCA9IDAsXG4gICAgaXNOYXRpdmVCdXR0b25cbiAgfSA9IHBhcmFtZXRlcnM7XG4gIGNvbnN0IGlzRm9jdXNhYmxlQ29tcG9zaXRlID0gY29tcG9zaXRlICYmIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCAhPT0gZmFsc2U7XG4gIGNvbnN0IGlzTm9uRm9jdXNhYmxlQ29tcG9zaXRlID0gY29tcG9zaXRlICYmIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCA9PT0gZmFsc2U7XG5cbiAgLy8gd2UgY2FuJ3QgZXhwbGljaXRseSBhc3NpZ24gYHVuZGVmaW5lZGAgdG8gYW55IG9mIHRoZXNlIHByb3BzIGJlY2F1c2UgaXRcbiAgLy8gd291bGQgb3RoZXJ3aXNlIHByZXZlbnQgc3Vic2VxdWVudGx5IG1lcmdlZCBwcm9wcyBmcm9tIHNldHRpbmcgdGhlbVxuICBjb25zdCBwcm9wcyA9IFJlYWN0LnVzZU1lbW8oKCkgPT4ge1xuICAgIGNvbnN0IGFkZGl0aW9uYWxQcm9wcyA9IHtcbiAgICAgIC8vIGFsbG93IFRhYmJpbmcgYXdheSBmcm9tIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCBlbGVtZW50c1xuICAgICAgb25LZXlEb3duKGV2ZW50KSB7XG4gICAgICAgIGlmIChkaXNhYmxlZCAmJiBmb2N1c2FibGVXaGVuRGlzYWJsZWQgJiYgZXZlbnQua2V5ICE9PSAnVGFiJykge1xuICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9O1xuICAgIGlmICghY29tcG9zaXRlKSB7XG4gICAgICBhZGRpdGlvbmFsUHJvcHMudGFiSW5kZXggPSB0YWJJbmRleFByb3A7XG4gICAgICBpZiAoIWlzTmF0aXZlQnV0dG9uICYmIGRpc2FibGVkKSB7XG4gICAgICAgIGFkZGl0aW9uYWxQcm9wcy50YWJJbmRleCA9IGZvY3VzYWJsZVdoZW5EaXNhYmxlZCA/IHRhYkluZGV4UHJvcCA6IC0xO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoaXNOYXRpdmVCdXR0b24gJiYgKGZvY3VzYWJsZVdoZW5EaXNhYmxlZCB8fCBpc0ZvY3VzYWJsZUNvbXBvc2l0ZSkgfHwgIWlzTmF0aXZlQnV0dG9uICYmIGRpc2FibGVkKSB7XG4gICAgICBhZGRpdGlvbmFsUHJvcHNbJ2FyaWEtZGlzYWJsZWQnXSA9IGRpc2FibGVkO1xuICAgIH1cbiAgICBpZiAoaXNOYXRpdmVCdXR0b24gJiYgKCFmb2N1c2FibGVXaGVuRGlzYWJsZWQgfHwgaXNOb25Gb2N1c2FibGVDb21wb3NpdGUpKSB7XG4gICAgICBhZGRpdGlvbmFsUHJvcHMuZGlzYWJsZWQgPSBkaXNhYmxlZDtcbiAgICB9XG4gICAgcmV0dXJuIGFkZGl0aW9uYWxQcm9wcztcbiAgfSwgW2NvbXBvc2l0ZSwgZGlzYWJsZWQsIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCwgaXNGb2N1c2FibGVDb21wb3NpdGUsIGlzTm9uRm9jdXNhYmxlQ29tcG9zaXRlLCBpc05hdGl2ZUJ1dHRvbiwgdGFiSW5kZXhQcm9wXSk7XG4gIHJldHVybiB7XG4gICAgcHJvcHNcbiAgfTtcbn0iLCAiZXhwb3J0IHsgZ2V0V2luZG93IGFzIG93bmVyV2luZG93IH0gZnJvbSAnQGZsb2F0aW5nLXVpL3V0aWxzL2RvbSc7XG5leHBvcnQgZnVuY3Rpb24gb3duZXJEb2N1bWVudChub2RlKSB7XG4gIHJldHVybiBub2RlPy5vd25lckRvY3VtZW50IHx8IGRvY3VtZW50O1xufSIsICJpbXBvcnQgeyBvd25lcldpbmRvdyB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL293bmVyJztcbi8qKlxuICogRGlzcGF0Y2hlcyBhIGNvbnN0cnVjdGVkIGNsaWNrIG9uIHRoZSB0YXJnZXQgc28gaXQgY2FycmllcyB0aGUgc291cmNlIGV2ZW50J3NcbiAqIG1vZGlmaWVyIHN0YXRlLCB3aGljaCBgY2xpY2soKWAgYWx3YXlzIHJlcG9ydHMgYXMgdW5wcmVzc2VkLiBMaWtlIGBjbGljaygpYCxcbiAqIHRoZSB1bnRydXN0ZWQgY2xpY2sgc3RpbGwgcnVucyBuYXRpdmUgYWN0aXZhdGlvbiBiZWhhdmlvciAoZm9ybSBzdWJtaXNzaW9uLFxuICogbGluayBuYXZpZ2F0aW9uKS5cbiAqIGBkZXRhaWxgIGRlZmF1bHRzIHRvIDAgYW5kIGBwb2ludGVyVHlwZWAgdG8gYCcnYCAodGhlIG5hdGl2ZSBjb252ZW50aW9uIGZvclxuICoga2V5Ym9hcmQtZ2VuZXJhdGVkIGNsaWNrcykuIFdoZW4gdGhlIGNsaWNrIHJlcHJlc2VudHMgYSBtb3VzZSBnZXN0dXJlLCBwYXNzXG4gKiBgZGV0YWlsOiAxYCBhbmQgYHBvaW50ZXJUeXBlOiAnbW91c2UnYCBzbyBjb25zdW1lcnMgZG9uJ3QgY2xhc3NpZnkgaXQgYXMgYVxuICoga2V5Ym9hcmQgYWN0aXZhdGlvbi5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRpc3BhdGNoQ2xpY2tXaXRoTW9kaWZpZXJzKHRhcmdldCwgc291cmNlRXZlbnQsIHtcbiAgZGV0YWlsID0gMCxcbiAgcG9pbnRlclR5cGUgPSAnJ1xufSA9IHt9KSB7XG4gIHRhcmdldC5kaXNwYXRjaEV2ZW50KG5ldyAob3duZXJXaW5kb3codGFyZ2V0KS5Qb2ludGVyRXZlbnQpKCdjbGljaycsIHtcbiAgICBidWJibGVzOiB0cnVlLFxuICAgIGNhbmNlbGFibGU6IHRydWUsXG4gICAgY29tcG9zZWQ6IHRydWUsXG4gICAgZGV0YWlsLFxuICAgIHBvaW50ZXJUeXBlLFxuICAgIHNoaWZ0S2V5OiBzb3VyY2VFdmVudC5zaGlmdEtleSxcbiAgICBjdHJsS2V5OiBzb3VyY2VFdmVudC5jdHJsS2V5LFxuICAgIGFsdEtleTogc291cmNlRXZlbnQuYWx0S2V5LFxuICAgIG1ldGFLZXk6IHNvdXJjZUV2ZW50Lm1ldGFLZXlcbiAgfSkpO1xufSIsICJpbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VNZXJnZWRSZWZzLCB1c2VNZXJnZWRSZWZzTiB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZU1lcmdlZFJlZnMnO1xuaW1wb3J0IHsgZ2V0UmVhY3RFbGVtZW50UmVmIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvZ2V0UmVhY3RFbGVtZW50UmVmJztcbmltcG9ydCB7IG1lcmdlT2JqZWN0cyB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL21lcmdlT2JqZWN0cyc7XG5pbXBvcnQgeyB3YXJuIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvd2Fybic7XG5pbXBvcnQgeyBFTVBUWV9PQkpFQ1QgfSBmcm9tICdAYmFzZS11aS91dGlscy9lbXB0eSc7XG5pbXBvcnQgeyBnZXRTdGF0ZUF0dHJpYnV0ZXNQcm9wcyB9IGZyb20gXCIuL2dldFN0YXRlQXR0cmlidXRlc1Byb3BzLm1qc1wiO1xuaW1wb3J0IHsgcmVzb2x2ZUNsYXNzTmFtZSB9IGZyb20gXCIuLi91dGlscy9yZXNvbHZlQ2xhc3NOYW1lLm1qc1wiO1xuaW1wb3J0IHsgcmVzb2x2ZVN0eWxlIH0gZnJvbSBcIi4uL3V0aWxzL3Jlc29sdmVTdHlsZS5tanNcIjtcbmltcG9ydCB7IG1lcmdlUHJvcHMsIG1lcmdlUHJvcHNOLCBtZXJnZUNsYXNzTmFtZXMgfSBmcm9tIFwiLi4vbWVyZ2UtcHJvcHMvaW5kZXgubWpzXCI7XG5pbXBvcnQgeyBjcmVhdGVFbGVtZW50IGFzIF9jcmVhdGVFbGVtZW50IH0gZnJvbSBcInJlYWN0XCI7XG4vKipcbiAqIFJlbmRlcnMgYSBCYXNlIFVJIGVsZW1lbnQuXG4gKlxuICogQHBhcmFtIGVsZW1lbnQgVGhlIGRlZmF1bHQgSFRNTCBlbGVtZW50IHRvIHJlbmRlci4gQ2FuIGJlIG92ZXJyaWRkZW4gYnkgdGhlIGByZW5kZXJgIHByb3AuXG4gKiBAcGFyYW0gY29tcG9uZW50UHJvcHMgQW4gb2JqZWN0IGNvbnRhaW5pbmcgdGhlIGByZW5kZXJgIGFuZCBgY2xhc3NOYW1lYCBwcm9wcyB0byBiZSB1c2VkIGZvciBlbGVtZW50IGN1c3RvbWl6YXRpb24uIE90aGVyIHByb3BzIGFyZSBpZ25vcmVkLlxuICogQHBhcmFtIHBhcmFtcyBBZGRpdGlvbmFsIHBhcmFtZXRlcnMgZm9yIHJlbmRlcmluZyB0aGUgZWxlbWVudC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZVJlbmRlckVsZW1lbnQoZWxlbWVudCwgY29tcG9uZW50UHJvcHMsIHBhcmFtcyA9IHt9KSB7XG4gIGxldCByZW5kZXJQcm9wID0gY29tcG9uZW50UHJvcHMucmVuZGVyO1xuICBpZiAocGFyYW1zLmVuYWJsZWQgIT09IGZhbHNlKSB7XG4gICAgLy8gQSBwZW5kaW5nIGxhenkgZWxlbWVudCBzdXNwZW5kcyB3aGVuIHVud3JhcHBlZCwgc28gbGVhdmUgaXQgd3JhcHBlZCB3aGlsZSBkaXNhYmxlZC5cbiAgICByZW5kZXJQcm9wID0gdW53cmFwTGF6eVJlbmRlclByb3AocmVuZGVyUHJvcCk7XG4gIH1cbiAgY29uc3Qgb3V0UHJvcHMgPSB1c2VSZW5kZXJFbGVtZW50UHJvcHMoY29tcG9uZW50UHJvcHMsIHBhcmFtcywgcmVuZGVyUHJvcCk7XG4gIGlmIChwYXJhbXMuZW5hYmxlZCA9PT0gZmFsc2UpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuICBjb25zdCBzdGF0ZSA9IHBhcmFtcy5zdGF0ZSA/PyBFTVBUWV9PQkpFQ1Q7XG4gIHJldHVybiBldmFsdWF0ZVJlbmRlclByb3AoZWxlbWVudCwgcmVuZGVyUHJvcCwgb3V0UHJvcHMsIHN0YXRlKTtcbn1cblxuLyoqXG4gKiBDb21wdXRlcyByZW5kZXIgZWxlbWVudCBmaW5hbCBwcm9wcy5cbiAqL1xuZnVuY3Rpb24gdXNlUmVuZGVyRWxlbWVudFByb3BzKGNvbXBvbmVudFByb3BzLCBwYXJhbXMsIHJlbmRlclByb3ApIHtcbiAgY29uc3Qge1xuICAgIGNsYXNzTmFtZTogY2xhc3NOYW1lUHJvcCxcbiAgICBzdHlsZTogc3R5bGVQcm9wXG4gIH0gPSBjb21wb25lbnRQcm9wcztcbiAgY29uc3Qge1xuICAgIHN0YXRlID0gRU1QVFlfT0JKRUNULFxuICAgIHJlZixcbiAgICBwcm9wcyxcbiAgICBzdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nLFxuICAgIGVuYWJsZWQgPSB0cnVlXG4gIH0gPSBwYXJhbXM7XG4gIGNvbnN0IGNsYXNzTmFtZSA9IGVuYWJsZWQgPyByZXNvbHZlQ2xhc3NOYW1lKGNsYXNzTmFtZVByb3AsIHN0YXRlKSA6IHVuZGVmaW5lZDtcbiAgY29uc3Qgc3R5bGUgPSBlbmFibGVkID8gcmVzb2x2ZVN0eWxlKHN0eWxlUHJvcCwgc3RhdGUpIDogdW5kZWZpbmVkO1xuICBjb25zdCBzdGF0ZVByb3BzID0gZW5hYmxlZCA/IGdldFN0YXRlQXR0cmlidXRlc1Byb3BzKHN0YXRlLCBzdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nKSA6IEVNUFRZX09CSkVDVDtcbiAgY29uc3QgcmVzb2x2ZWRQcm9wcyA9IGVuYWJsZWQgJiYgcHJvcHMgPyByZXNvbHZlUmVuZGVyRnVuY3Rpb25Qcm9wcyhwcm9wcykgOiB1bmRlZmluZWQ7XG5cbiAgLy8gRW5zdXJlIG91dFByb3BzIGlzIGFsd2F5cyBhIG5ldyBtdXRhYmxlIG9iamVjdCB3aGVuIGVuYWJsZWQsIG5ldmVyIEVNUFRZX09CSkVDVC5cbiAgLy8gVGhpcyBwcmV2ZW50cyBwb3RlbnRpYWwgVHlwZUVycm9yIHdoZW4gc2V0dGluZyByZWYsIGNsYXNzTmFtZSwgb3Igc3R5bGUgcHJvcGVydGllcyxcbiAgLy8gc2luY2UgRU1QVFlfT0JKRUNUIGlzIGZyb3plbiBhbmQgbXV0YXRpb25zIHdvdWxkIGZhaWwgaW4gc3RyaWN0IG1vZGUuXG4gIGNvbnN0IG91dFByb3BzID0gZW5hYmxlZCA/IG1lcmdlT2JqZWN0cyhzdGF0ZVByb3BzLCByZXNvbHZlZFByb3BzKSA/PyB7fSA6IEVNUFRZX09CSkVDVDtcblxuICAvLyBTQUZFVFk6IFRoZSBgdXNlTWVyZ2VkUmVmc2AgZnVuY3Rpb25zIHVzZSBhIHNpbmdsZSBob29rIHRvIHN0b3JlIHRoZSBzYW1lIHZhbHVlLFxuICAvLyBzd2l0Y2hpbmcgYmV0d2VlbiB0aGVtIGF0IHJ1bnRpbWUgaXMgc2FmZS4gSWYgdGhpcyBhc3NlcnRpb24gZmFpbHMsIFJlYWN0IHdpbGxcbiAgLy8gdGhyb3cgYXQgcnVudGltZSBhbnl3YXkuXG4gIC8vIFRoaXMgYWxzbyBza2lwcyB0aGUgYHVzZU1lcmdlZFJlZnNgIGNhbGwgb24gdGhlIHNlcnZlciwgd2hpY2ggaXMgZmluZSBiZWNhdXNlXG4gIC8vIHJlZnMgYXJlIG5vdCB1c2VkIG9uIHRoZSBzZXJ2ZXIgc2lkZS5cbiAgLyogZXNsaW50LWRpc2FibGUgcmVhY3QtaG9va3MvcnVsZXMtb2YtaG9va3MgKi9cbiAgaWYgKHR5cGVvZiBkb2N1bWVudCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICBpZiAoIWVuYWJsZWQpIHtcbiAgICAgIC8vIENhbGxlZCBvbmx5IHRvIGtlZXAgdGhlIGhvb2sgb3JkZXIgc3RhYmxlIHdoZW4gZGlzYWJsZWQ7IHRoZSBtZXJnZWQgcmVmIGlzIHVudXNlZC5cbiAgICAgIHZvaWQgdXNlTWVyZ2VkUmVmcyhudWxsLCBudWxsKTtcbiAgICB9IGVsc2UgaWYgKEFycmF5LmlzQXJyYXkocmVmKSkge1xuICAgICAgb3V0UHJvcHMucmVmID0gdXNlTWVyZ2VkUmVmc04oW291dFByb3BzLnJlZiwgZ2V0UmVhY3RFbGVtZW50UmVmKHJlbmRlclByb3ApLCAuLi5yZWZdKTtcbiAgICB9IGVsc2Uge1xuICAgICAgb3V0UHJvcHMucmVmID0gdXNlTWVyZ2VkUmVmcyhvdXRQcm9wcy5yZWYsIGdldFJlYWN0RWxlbWVudFJlZihyZW5kZXJQcm9wKSwgcmVmKTtcbiAgICB9XG4gIH1cbiAgaWYgKCFlbmFibGVkKSB7XG4gICAgcmV0dXJuIEVNUFRZX09CSkVDVDtcbiAgfVxuICBpZiAoY2xhc3NOYW1lICE9PSB1bmRlZmluZWQpIHtcbiAgICBvdXRQcm9wcy5jbGFzc05hbWUgPSBtZXJnZUNsYXNzTmFtZXMob3V0UHJvcHMuY2xhc3NOYW1lLCBjbGFzc05hbWUpO1xuICB9XG4gIGlmIChzdHlsZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgb3V0UHJvcHMuc3R5bGUgPSBtZXJnZU9iamVjdHMob3V0UHJvcHMuc3R5bGUsIHN0eWxlKTtcbiAgfVxuICByZXR1cm4gb3V0UHJvcHM7XG59XG5mdW5jdGlvbiByZXNvbHZlUmVuZGVyRnVuY3Rpb25Qcm9wcyhwcm9wcykge1xuICBpZiAoQXJyYXkuaXNBcnJheShwcm9wcykpIHtcbiAgICByZXR1cm4gbWVyZ2VQcm9wc04ocHJvcHMpO1xuICB9XG4gIHJldHVybiBtZXJnZVByb3BzKHVuZGVmaW5lZCwgcHJvcHMpO1xufVxuXG4vLyBUaGUgc3ltYm9sIFJlYWN0IHVzZXMgaW50ZXJuYWxseSBmb3IgbGF6eSBjb21wb25lbnRzXG4vLyBodHRwczovL2dpdGh1Yi5jb20vcmVhY3QvcmVhY3QvYmxvYi9hMDU2NjI1MGIyMTA0OTliNGM1Njc3ZjVhYzJlZWRiZDcxZDUxYTFiL3BhY2thZ2VzL3NoYXJlZC9SZWFjdFN5bWJvbHMuanMjTDMxXG4vL1xuLy8gVE9ETyBkZWxldGUgb25jZSBodHRwczovL2dpdGh1Yi5jb20vcmVhY3QvcmVhY3QvaXNzdWVzLzMyMzkyIGlzIGZpeGVkXG5jb25zdCBSRUFDVF9MQVpZX1RZUEUgPSBTeW1ib2wuZm9yKCdyZWFjdC5sYXp5Jyk7XG5jb25zdCBDT01QT05FTlRfSURFTlRJRklFUl9QQVRURVJOID0gL15bQS1aXVtBLVphLXowLTkkXSokLztcbmNvbnN0IExPV0VSQ0FTRV9DSEFSQUNURVJfUEFUVEVSTiA9IC9bYS16XS87XG5cbi8vIFdvcmthcm91bmQgZm9yIGh0dHBzOi8vZ2l0aHViLmNvbS9yZWFjdC9yZWFjdC9pc3N1ZXMvMzIzOTJcbi8vIFRoZSBGbGlnaHQgY2xpZW50IGhhbmRzIG92ZXIgYSBsYXp5IHdyYXBwZXIgaW4gcGxhY2Ugb2YgYSByZW5kZXIgZWxlbWVudCBjcmVhdGVkIGluIGFcbi8vIFNlcnZlciBDb21wb25lbnQuIFRoZSB3cmFwcGVyIGV4cG9zZXMgbm8gYC5wcm9wc2Agb3IgYC5yZWZgLCBzbyBpdCBtdXN0IGJlIHVud3JhcHBlZFxuLy8gYmVmb3JlIHRob3NlIGFyZSByZWFkLiBUaGlzIHdvcmtzIGJlY2F1c2UgdGhlIHRvQXJyYXkoKSBsb2dpYyB1bndyYXBzIHRoZSBsYXp5XG4vLyBlbGVtZW50IHR5cGUgaW5cbi8vIGh0dHBzOi8vZ2l0aHViLmNvbS9yZWFjdC9yZWFjdC9ibG9iL2EwNTY2MjUwYjIxMDQ5OWI0YzU2NzdmNWFjMmVlZGJkNzFkNTFhMWIvcGFja2FnZXMvcmVhY3Qvc3JjL1JlYWN0Q2hpbGRyZW4uanMjTDE4NlxuZXhwb3J0IGZ1bmN0aW9uIHVud3JhcExhenlSZW5kZXJQcm9wKHJlbmRlcikge1xuICAvLyBgJCR0eXBlb2ZgIGlzIGEgUmVhY3QgaW50ZXJuYWwsIGFic2VudCBmcm9tIHRoZSBwdWJsaWMgZWxlbWVudCB0eXBlcy5cbiAgaWYgKHJlbmRlcj8uJCR0eXBlb2YgIT09IFJFQUNUX0xBWllfVFlQRSkge1xuICAgIHJldHVybiByZW5kZXI7XG4gIH1cbiAgLy8gS2VlcCB0aGUgd3JhcHBlciB1bmxlc3MgaXQgdW53cmFwcyB0byBhbiBlbGVtZW50LCBzbyBhbiBpbnZhbGlkIHJlbmRlciBwcm9wIGlzIHN0aWxsXG4gIC8vIHJlcG9ydGVkIGFzIG9uZSBpbnN0ZWFkIG9mIHNpbGVudGx5IGZhbGxpbmcgYmFjayB0byB0aGUgZGVmYXVsdCBlbGVtZW50LlxuICBjb25zdCB1bndyYXBwZWQgPSBSZWFjdC5DaGlsZHJlbi50b0FycmF5KHJlbmRlcilbMF07XG4gIHJldHVybiAvKiNfX1BVUkVfXyovUmVhY3QuaXNWYWxpZEVsZW1lbnQodW53cmFwcGVkKSA/IHVud3JhcHBlZCA6IHJlbmRlcjtcbn1cbmZ1bmN0aW9uIGV2YWx1YXRlUmVuZGVyUHJvcChlbGVtZW50LCByZW5kZXIsIHByb3BzLCBzdGF0ZSkge1xuICBpZiAocmVuZGVyKSB7XG4gICAgaWYgKHR5cGVvZiByZW5kZXIgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIGlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gJ3Byb2R1Y3Rpb24nKSB7XG4gICAgICAgIHdhcm5JZlJlbmRlclByb3BMb29rc0xpa2VDb21wb25lbnQocmVuZGVyKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiByZW5kZXIocHJvcHMsIHN0YXRlKTtcbiAgICB9XG4gICAgY29uc3QgbWVyZ2VkUHJvcHMgPSBtZXJnZVByb3BzKHByb3BzLCByZW5kZXIucHJvcHMpO1xuICAgIG1lcmdlZFByb3BzLnJlZiA9IHByb3BzLnJlZjtcblxuICAgIC8vIFRoZXJlIGlzIGEgaGlnaCBudW1iZXIgb2YgaW5kaXJlY3Rpb25zLCB0aGUgZXJyb3IgbWVzc2FnZSB0aHJvd24gYnkgUmVhY3QuY2xvbmVFbGVtZW50KCkgaXNcbiAgICAvLyBoYXJkIHRvIHVzZSBmb3IgZGV2ZWxvcGVycywgdGhpcyBsb2dpYyBwcm92aWRlcyBhIGJldHRlciBjb250ZXh0LlxuICAgIC8vXG4gICAgLy8gT3VyIGdlbmVyYWwgZ3VpZGVsaW5lIGlzIHRvIG5ldmVyIGNoYW5nZSB0aGUgY29udHJvbCBmbG93IGRlcGVuZGluZyBvbiB0aGUgZW52aXJvbm1lbnQuXG4gICAgLy8gSG93ZXZlciwgUmVhY3QuY2xvbmVFbGVtZW50KCkgdGhyb3dzIGlmIFJlYWN0LmlzVmFsaWRFbGVtZW50KCkgaXMgZmFsc2UsXG4gICAgLy8gc28gd2UgY2FuIHRocm93IGJlZm9yZSB3aXRoIGN1c3RvbSBtZXNzYWdlLlxuICAgIGlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gJ3Byb2R1Y3Rpb24nKSB7XG4gICAgICBpZiAoISAvKiNfX1BVUkVfXyovUmVhY3QuaXNWYWxpZEVsZW1lbnQocmVuZGVyKSkge1xuICAgICAgICAvLyBUT0RPOiBmaXggbXVpL25vLWd1YXJkZWQtdGhyb3dcbiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG11aS9uby1ndWFyZGVkLXRocm93XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihbJ0Jhc2UgVUk6IFRoZSBgcmVuZGVyYCBwcm9wIHdhcyBwcm92aWRlZCBhbiBpbnZhbGlkIFJlYWN0IGVsZW1lbnQgYXMgYFJlYWN0LmlzVmFsaWRFbGVtZW50KHJlbmRlcilgIGlzIGBmYWxzZWAuJywgJ0EgdmFsaWQgUmVhY3QgZWxlbWVudCBtdXN0IGJlIHByb3ZpZGVkIHRvIHRoZSBgcmVuZGVyYCBwcm9wIGJlY2F1c2UgaXQgaXMgY2xvbmVkIHdpdGggcHJvcHMgdG8gcmVwbGFjZSB0aGUgZGVmYXVsdCBlbGVtZW50LicsICdodHRwczovL2Jhc2UtdWkuY29tL3IvaW52YWxpZC1yZW5kZXItcHJvcCddLmpvaW4oJ1xcbicpKTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIC8qI19fUFVSRV9fKi9SZWFjdC5jbG9uZUVsZW1lbnQocmVuZGVyLCBtZXJnZWRQcm9wcyk7XG4gIH1cbiAgLy8gYGVsZW1lbnRgIGlzIGFsd2F5cyBwcm92aWRlZCB3aGVuIHRoZXJlIGlzIG5vIGByZW5kZXJgIHByb3AuXG4gIHJldHVybiByZW5kZXJUYWcoZWxlbWVudCwgcHJvcHMpO1xufVxuZnVuY3Rpb24gd2FybklmUmVuZGVyUHJvcExvb2tzTGlrZUNvbXBvbmVudChyZW5kZXJGbikge1xuICBjb25zdCBmdW5jdGlvbk5hbWUgPSByZW5kZXJGbi5uYW1lO1xuICBpZiAoZnVuY3Rpb25OYW1lLmxlbmd0aCA9PT0gMCkge1xuICAgIHJldHVybjtcbiAgfVxuICBpZiAoIUNPTVBPTkVOVF9JREVOVElGSUVSX1BBVFRFUk4udGVzdChmdW5jdGlvbk5hbWUpKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmICghTE9XRVJDQVNFX0NIQVJBQ1RFUl9QQVRURVJOLnRlc3QoZnVuY3Rpb25OYW1lKSkge1xuICAgIHJldHVybjtcbiAgfVxuICB3YXJuKGBUaGUgXFxgcmVuZGVyXFxgIHByb3AgcmVjZWl2ZWQgYSBmdW5jdGlvbiBuYW1lZCBcXGAke2Z1bmN0aW9uTmFtZX1cXGAgdGhhdCBzdGFydHMgd2l0aCBhbiB1cHBlcmNhc2UgbGV0dGVyLmAsICdUaGlzIHVzdWFsbHkgbWVhbnMgYSBSZWFjdCBjb21wb25lbnQgd2FzIHBhc3NlZCBkaXJlY3RseSBhcyBgcmVuZGVyPXtDb21wb25lbnR9YC4nLCAnQmFzZSBVSSBjYWxscyBgcmVuZGVyYCBhcyBhIHBsYWluIGZ1bmN0aW9uLCB3aGljaCBjYW4gYnJlYWsgdGhlIFJ1bGVzIG9mIEhvb2tzIGR1cmluZyByZWNvbmNpbGlhdGlvbi4nLCAnSWYgdGhpcyBpcyBhbiBpbnRlbnRpb25hbCByZW5kZXIgY2FsbGJhY2ssIHJlbmFtZSBpdCB0byBzdGFydCB3aXRoIGEgbG93ZXJjYXNlIGxldHRlci4nLCAnVXNlIGByZW5kZXI9ezxDb21wb25lbnQgLz59YCBvciBgcmVuZGVyPXsocHJvcHMpID0+IDxDb21wb25lbnQgey4uLnByb3BzfSAvPn1gIGluc3RlYWQuJywgJ2h0dHBzOi8vYmFzZS11aS5jb20vci9pbnZhbGlkLXJlbmRlci1wcm9wJyk7XG59XG5mdW5jdGlvbiByZW5kZXJUYWcoVGFnLCBwcm9wcykge1xuICBpZiAoVGFnID09PSAnYnV0dG9uJykge1xuICAgIHJldHVybiAvKiNfX1BVUkVfXyovX2NyZWF0ZUVsZW1lbnQoXCJidXR0b25cIiwge1xuICAgICAgdHlwZTogXCJidXR0b25cIixcbiAgICAgIC4uLnByb3BzLFxuICAgICAga2V5OiBwcm9wcy5rZXlcbiAgICB9KTtcbiAgfVxuICBpZiAoVGFnID09PSAnaW1nJykge1xuICAgIHJldHVybiAvKiNfX1BVUkVfXyovX2NyZWF0ZUVsZW1lbnQoXCJpbWdcIiwge1xuICAgICAgYWx0OiBcIlwiLFxuICAgICAgLi4ucHJvcHMsXG4gICAgICBrZXk6IHByb3BzLmtleVxuICAgIH0pO1xuICB9XG4gIHJldHVybiAvKiNfX1BVUkVfXyovUmVhY3QuY3JlYXRlRWxlbWVudChUYWcsIHByb3BzKTtcbn0iLCAiaW1wb3J0IHsgdXNlUmVmV2l0aEluaXQgfSBmcm9tIFwiLi91c2VSZWZXaXRoSW5pdC5tanNcIjtcblxuLyoqXG4gKiBNZXJnZXMgcmVmcyBpbnRvIGEgc2luZ2xlIG1lbW9pemVkIGNhbGxiYWNrIHJlZiBvciBgbnVsbGAuXG4gKiBUaGlzIG1ha2VzIHN1cmUgbXVsdGlwbGUgcmVmcyBhcmUgdXBkYXRlZCB0b2dldGhlciBhbmQgaGF2ZSB0aGUgc2FtZSB2YWx1ZS5cbiAqXG4gKiBUaGlzIGZ1bmN0aW9uIGFjY2VwdHMgdXAgdG8gZm91ciByZWZzLiBJZiB5b3UgbmVlZCB0byBtZXJnZSBtb3JlLCBvciBoYXZlIGFuIHVuc3BlY2lmaWVkIG51bWJlciBvZiByZWZzIHRvIG1lcmdlLFxuICogdXNlIGB1c2VNZXJnZWRSZWZzTmAgaW5zdGVhZC5cbiAqL1xuXG5leHBvcnQgZnVuY3Rpb24gdXNlTWVyZ2VkUmVmcyhhLCBiLCBjLCBkKSB7XG4gIGNvbnN0IGZvcmtSZWYgPSB1c2VSZWZXaXRoSW5pdChjcmVhdGVGb3JrUmVmKS5jdXJyZW50O1xuICBpZiAoZGlkQ2hhbmdlKGZvcmtSZWYsIGEsIGIsIGMsIGQpKSB7XG4gICAgdXBkYXRlKGZvcmtSZWYsIFthLCBiLCBjLCBkXSk7XG4gIH1cbiAgcmV0dXJuIGZvcmtSZWYuY2FsbGJhY2s7XG59XG5cbi8qKlxuICogTWVyZ2VzIGFuIGFycmF5IG9mIHJlZnMgaW50byBhIHNpbmdsZSBtZW1vaXplZCBjYWxsYmFjayByZWYgb3IgYG51bGxgLlxuICpcbiAqIElmIHlvdSBuZWVkIHRvIG1lcmdlIGEgZml4ZWQgbnVtYmVyICh1cCB0byBmb3VyKSBvZiByZWZzLCB1c2UgYHVzZU1lcmdlZFJlZnNgIGluc3RlYWQgZm9yIGJldHRlciBwZXJmb3JtYW5jZS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1lcmdlZFJlZnNOKHJlZnMpIHtcbiAgY29uc3QgZm9ya1JlZiA9IHVzZVJlZldpdGhJbml0KGNyZWF0ZUZvcmtSZWYpLmN1cnJlbnQ7XG4gIGlmIChkaWRDaGFuZ2VOKGZvcmtSZWYsIHJlZnMpKSB7XG4gICAgdXBkYXRlKGZvcmtSZWYsIHJlZnMpO1xuICB9XG4gIHJldHVybiBmb3JrUmVmLmNhbGxiYWNrO1xufVxuZnVuY3Rpb24gY3JlYXRlRm9ya1JlZigpIHtcbiAgcmV0dXJuIHtcbiAgICBjYWxsYmFjazogbnVsbCxcbiAgICBjbGVhbnVwOiBudWxsLFxuICAgIHJlZnM6IFtdXG4gIH07XG59XG5mdW5jdGlvbiBkaWRDaGFuZ2UoZm9ya1JlZiwgYSwgYiwgYywgZCkge1xuICAvLyBwcmV0dGllci1pZ25vcmVcbiAgcmV0dXJuIGZvcmtSZWYucmVmc1swXSAhPT0gYSB8fCBmb3JrUmVmLnJlZnNbMV0gIT09IGIgfHwgZm9ya1JlZi5yZWZzWzJdICE9PSBjIHx8IGZvcmtSZWYucmVmc1szXSAhPT0gZDtcbn1cbmZ1bmN0aW9uIGRpZENoYW5nZU4oZm9ya1JlZiwgbmV3UmVmcykge1xuICByZXR1cm4gZm9ya1JlZi5yZWZzLmxlbmd0aCAhPT0gbmV3UmVmcy5sZW5ndGggfHwgZm9ya1JlZi5yZWZzLnNvbWUoKHJlZiwgaW5kZXgpID0+IHJlZiAhPT0gbmV3UmVmc1tpbmRleF0pO1xufVxuZnVuY3Rpb24gdXBkYXRlKGZvcmtSZWYsIHJlZnMpIHtcbiAgZm9ya1JlZi5yZWZzID0gcmVmcztcbiAgaWYgKHJlZnMuZXZlcnkocmVmID0+IHJlZiA9PSBudWxsKSkge1xuICAgIGZvcmtSZWYuY2FsbGJhY2sgPSBudWxsO1xuICAgIHJldHVybjtcbiAgfVxuICBmb3JrUmVmLmNhbGxiYWNrID0gaW5zdGFuY2UgPT4ge1xuICAgIGlmIChmb3JrUmVmLmNsZWFudXApIHtcbiAgICAgIGZvcmtSZWYuY2xlYW51cCgpO1xuICAgICAgZm9ya1JlZi5jbGVhbnVwID0gbnVsbDtcbiAgICB9XG4gICAgaWYgKGluc3RhbmNlICE9IG51bGwpIHtcbiAgICAgIGNvbnN0IGNsZWFudXBDYWxsYmFja3MgPSBBcnJheShyZWZzLmxlbmd0aCkuZmlsbChudWxsKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcmVmcy5sZW5ndGg7IGkgKz0gMSkge1xuICAgICAgICBjb25zdCByZWYgPSByZWZzW2ldO1xuICAgICAgICBpZiAocmVmID09IG51bGwpIHtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBzd2l0Y2ggKHR5cGVvZiByZWYpIHtcbiAgICAgICAgICBjYXNlICdmdW5jdGlvbic6XG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIGNvbnN0IHJlZkNsZWFudXAgPSByZWYoaW5zdGFuY2UpO1xuICAgICAgICAgICAgICBpZiAodHlwZW9mIHJlZkNsZWFudXAgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgICAgICBjbGVhbnVwQ2FsbGJhY2tzW2ldID0gcmVmQ2xlYW51cDtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICBjYXNlICdvYmplY3QnOlxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICByZWYuY3VycmVudCA9IGluc3RhbmNlO1xuICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBmb3JrUmVmLmNsZWFudXAgPSAoKSA9PiB7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcmVmcy5sZW5ndGg7IGkgKz0gMSkge1xuICAgICAgICAgIGNvbnN0IHJlZiA9IHJlZnNbaV07XG4gICAgICAgICAgaWYgKHJlZiA9PSBudWxsKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICB9XG4gICAgICAgICAgc3dpdGNoICh0eXBlb2YgcmVmKSB7XG4gICAgICAgICAgICBjYXNlICdmdW5jdGlvbic6XG4gICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBjb25zdCBjbGVhbnVwQ2FsbGJhY2sgPSBjbGVhbnVwQ2FsbGJhY2tzW2ldO1xuICAgICAgICAgICAgICAgIGlmICh0eXBlb2YgY2xlYW51cENhbGxiYWNrID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICAgICAgICBjbGVhbnVwQ2FsbGJhY2soKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgLy8gTGVnYWN5IHJlZiB3aXRoIG5vIGF0dGFjaC10aW1lIGNsZWFudXA6IGRldGFjaCBieSBjYWxsaW5nIGl0IHdpdGggYG51bGxgLlxuICAgICAgICAgICAgICAgICAgLy8gSXQgcmV0dXJucyBub3RoaW5nOyBSZWFjdCAxOSBjbGVhbnVwcyBhcmUgaGFuZGxlZCBpbiB0aGUgYnJhbmNoIGFib3ZlLlxuICAgICAgICAgICAgICAgICAgdm9pZCByZWYobnVsbCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlICdvYmplY3QnOlxuICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgcmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfTtcbiAgICB9XG4gIH07XG59IiwgImltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IGlzUmVhY3RWZXJzaW9uQXRMZWFzdCB9IGZyb20gXCIuL3JlYWN0VmVyc2lvbi5tanNcIjtcblxuLyoqXG4gKiBFeHRyYWN0cyB0aGUgYHJlZmAgZnJvbSBhIFJlYWN0IGVsZW1lbnQsIGhhbmRsaW5nIGRpZmZlcmVudCBSZWFjdCB2ZXJzaW9ucy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldFJlYWN0RWxlbWVudFJlZihlbGVtZW50KSB7XG4gIGlmICghIC8qI19fUFVSRV9fKi9SZWFjdC5pc1ZhbGlkRWxlbWVudChlbGVtZW50KSkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG4gIGNvbnN0IHJlYWN0RWxlbWVudCA9IGVsZW1lbnQ7XG4gIGNvbnN0IHByb3BzV2l0aFJlZiA9IHJlYWN0RWxlbWVudC5wcm9wcztcbiAgcmV0dXJuIChpc1JlYWN0VmVyc2lvbkF0TGVhc3QoMTkpID8gcHJvcHNXaXRoUmVmPy5yZWYgOiByZWFjdEVsZW1lbnQucmVmKSA/PyBudWxsO1xufSIsICJpbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5jb25zdCBtYWpvclZlcnNpb24gPSBwYXJzZUludChSZWFjdC52ZXJzaW9uLCAxMCk7XG5leHBvcnQgZnVuY3Rpb24gaXNSZWFjdFZlcnNpb25BdExlYXN0KHJlYWN0VmVyc2lvblRvQ2hlY2spIHtcbiAgcmV0dXJuIG1ham9yVmVyc2lvbiA+PSByZWFjdFZlcnNpb25Ub0NoZWNrO1xufSIsICJpbXBvcnQgeyBjcmVhdGVMb2dPbmNlIH0gZnJvbSBcIi4vY3JlYXRlTG9nT25jZS5tanNcIjtcbmV4cG9ydCBjb25zdCB3YXJuID0gY3JlYXRlTG9nT25jZSgnd2FybicsICdCYXNlIFVJJyk7XG5leHBvcnQgeyByZXNldCB9IGZyb20gXCIuL2NyZWF0ZUxvZ09uY2UubWpzXCI7IiwgImV4cG9ydCBmdW5jdGlvbiBOT09QKCkge31cblxuLy8gVHlwZWQgYXMgbXV0YWJsZSBgbmV2ZXJbXWAgc28gaXQgaXMgYXNzaWduYWJsZSB0byBhbnkgYFRbXWAgZmFsbGJhY2sgKGZvciBleGFtcGxlXG4vLyBgZGVmYXVsdFZhbHVlID8/IEVNUFRZX0FSUkFZYCBpbiBgdXNlQ29udHJvbGxlZGAgY2FsbGVycykgd2l0aG91dCB3aWRlbmluZyBgVGAuXG4vLyBGcm96ZW4gc28gYSB3cml0ZSB0aHJvdWdoIGEgd2lkZW5lZCBhbGlhcyB0aHJvd3MgaW5zdGVhZCBvZiBtdXRhdGluZyB0aGUgc2hhcmVkIHNpbmdsZXRvbi5cbmV4cG9ydCBjb25zdCBFTVBUWV9BUlJBWSA9IE9iamVjdC5mcmVlemUoW10pO1xuZXhwb3J0IGNvbnN0IEVNUFRZX09CSkVDVCA9IE9iamVjdC5mcmVlemUoe30pOyIsICJleHBvcnQgZnVuY3Rpb24gZ2V0U3RhdGVBdHRyaWJ1dGVzUHJvcHMoc3RhdGUsIGN1c3RvbU1hcHBpbmcpIHtcbiAgY29uc3QgcHJvcHMgPSB7fTtcblxuICAvKiBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZ3VhcmQtZm9yLWluICovXG4gIGZvciAoY29uc3Qga2V5IGluIHN0YXRlKSB7XG4gICAgY29uc3QgdmFsdWUgPSBzdGF0ZVtrZXldO1xuICAgIGlmIChjdXN0b21NYXBwaW5nPy5oYXNPd25Qcm9wZXJ0eShrZXkpKSB7XG4gICAgICBjb25zdCBjdXN0b21Qcm9wcyA9IGN1c3RvbU1hcHBpbmdba2V5XSh2YWx1ZSk7XG4gICAgICBpZiAoY3VzdG9tUHJvcHMgIT0gbnVsbCkge1xuICAgICAgICBPYmplY3QuYXNzaWduKHByb3BzLCBjdXN0b21Qcm9wcyk7XG4gICAgICB9XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgaWYgKHZhbHVlID09PSB0cnVlKSB7XG4gICAgICBwcm9wc1tgZGF0YS0ke2tleS50b0xvd2VyQ2FzZSgpfWBdID0gJyc7XG4gICAgfSBlbHNlIGlmICh2YWx1ZSkge1xuICAgICAgcHJvcHNbYGRhdGEtJHtrZXkudG9Mb3dlckNhc2UoKX1gXSA9IHZhbHVlLnRvU3RyaW5nKCk7XG4gICAgfVxuICB9XG4gIHJldHVybiBwcm9wcztcbn0iLCAiLyoqXG4gKiBJZiB0aGUgcHJvdmlkZWQgY2xhc3NOYW1lIGlzIGEgc3RyaW5nLCBpdCB3aWxsIGJlIHJldHVybmVkIGFzIGlzLlxuICogT3RoZXJ3aXNlLCB0aGUgZnVuY3Rpb24gd2lsbCBjYWxsIHRoZSBjbGFzc05hbWUgZnVuY3Rpb24gd2l0aCB0aGUgc3RhdGUgYXMgdGhlIGZpcnN0IGFyZ3VtZW50LlxuICpcbiAqIEBwYXJhbSBjbGFzc05hbWVcbiAqIEBwYXJhbSBzdGF0ZVxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVzb2x2ZUNsYXNzTmFtZShjbGFzc05hbWUsIHN0YXRlKSB7XG4gIHJldHVybiB0eXBlb2YgY2xhc3NOYW1lID09PSAnZnVuY3Rpb24nID8gY2xhc3NOYW1lKHN0YXRlKSA6IGNsYXNzTmFtZTtcbn0iLCAiLyoqXG4gKiBJZiB0aGUgcHJvdmlkZWQgc3R5bGUgaXMgYW4gb2JqZWN0LCBpdCB3aWxsIGJlIHJldHVybmVkIGFzIGlzLlxuICogT3RoZXJ3aXNlLCB0aGUgZnVuY3Rpb24gd2lsbCBjYWxsIHRoZSBzdHlsZSBmdW5jdGlvbiB3aXRoIHRoZSBzdGF0ZSBhcyB0aGUgZmlyc3QgYXJndW1lbnQuXG4gKlxuICogQHBhcmFtIHN0eWxlXG4gKiBAcGFyYW0gc3RhdGVcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVTdHlsZShzdHlsZSwgc3RhdGUpIHtcbiAgcmV0dXJuIHR5cGVvZiBzdHlsZSA9PT0gJ2Z1bmN0aW9uJyA/IHN0eWxlKHN0YXRlKSA6IHN0eWxlO1xufSIsICJmdW5jdGlvbiByKGUpe3ZhciB0LGYsbj1cIlwiO2lmKFwic3RyaW5nXCI9PXR5cGVvZiBlfHxcIm51bWJlclwiPT10eXBlb2YgZSluKz1lO2Vsc2UgaWYoXCJvYmplY3RcIj09dHlwZW9mIGUpaWYoQXJyYXkuaXNBcnJheShlKSl7dmFyIG89ZS5sZW5ndGg7Zm9yKHQ9MDt0PG87dCsrKWVbdF0mJihmPXIoZVt0XSkpJiYobiYmKG4rPVwiIFwiKSxuKz1mKX1lbHNlIGZvcihmIGluIGUpZVtmXSYmKG4mJihuKz1cIiBcIiksbis9Zik7cmV0dXJuIG59ZXhwb3J0IGZ1bmN0aW9uIGNsc3goKXtmb3IodmFyIGUsdCxmPTAsbj1cIlwiLG89YXJndW1lbnRzLmxlbmd0aDtmPG87ZisrKShlPWFyZ3VtZW50c1tmXSkmJih0PXIoZSkpJiYobiYmKG4rPVwiIFwiKSxuKz10KTtyZXR1cm4gbn1leHBvcnQgZGVmYXVsdCBjbHN4OyIsICIvKipcbiAqIENvcHlyaWdodCAyMDIyIEpvZSBCZWxsLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuICpcbiAqIFRoaXMgZmlsZSBpcyBsaWNlbnNlZCB0byB5b3UgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMFxuICogKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXkgbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGVcbiAqIExpY2Vuc2UuIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLCBzb2Z0d2FyZVxuICogZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW4gXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUXG4gKiBXQVJSQU5USUVTIE9SIFJFUFJFU0VOVEFUSU9OUyBPRiBBTlkgS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gU2VlIHRoZVxuICogTGljZW5zZSBmb3IgdGhlIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnMgdW5kZXJcbiAqIHRoZSBMaWNlbnNlLlxuICovIGltcG9ydCB7IGNsc3ggfSBmcm9tIFwiY2xzeFwiO1xuY29uc3QgZmFsc3lUb1N0cmluZyA9ICh2YWx1ZSk9PnR5cGVvZiB2YWx1ZSA9PT0gXCJib29sZWFuXCIgPyBgJHt2YWx1ZX1gIDogdmFsdWUgPT09IDAgPyBcIjBcIiA6IHZhbHVlO1xuZXhwb3J0IGNvbnN0IGN4ID0gY2xzeDtcbmV4cG9ydCBjb25zdCBjdmEgPSAoYmFzZSwgY29uZmlnKT0+KHByb3BzKT0+e1xuICAgICAgICB2YXIgX2NvbmZpZ19jb21wb3VuZFZhcmlhbnRzO1xuICAgICAgICBpZiAoKGNvbmZpZyA9PT0gbnVsbCB8fCBjb25maWcgPT09IHZvaWQgMCA/IHZvaWQgMCA6IGNvbmZpZy52YXJpYW50cykgPT0gbnVsbCkgcmV0dXJuIGN4KGJhc2UsIHByb3BzID09PSBudWxsIHx8IHByb3BzID09PSB2b2lkIDAgPyB2b2lkIDAgOiBwcm9wcy5jbGFzcywgcHJvcHMgPT09IG51bGwgfHwgcHJvcHMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHByb3BzLmNsYXNzTmFtZSk7XG4gICAgICAgIGNvbnN0IHsgdmFyaWFudHMsIGRlZmF1bHRWYXJpYW50cyB9ID0gY29uZmlnO1xuICAgICAgICBjb25zdCBnZXRWYXJpYW50Q2xhc3NOYW1lcyA9IE9iamVjdC5rZXlzKHZhcmlhbnRzKS5tYXAoKHZhcmlhbnQpPT57XG4gICAgICAgICAgICBjb25zdCB2YXJpYW50UHJvcCA9IHByb3BzID09PSBudWxsIHx8IHByb3BzID09PSB2b2lkIDAgPyB2b2lkIDAgOiBwcm9wc1t2YXJpYW50XTtcbiAgICAgICAgICAgIGNvbnN0IGRlZmF1bHRWYXJpYW50UHJvcCA9IGRlZmF1bHRWYXJpYW50cyA9PT0gbnVsbCB8fCBkZWZhdWx0VmFyaWFudHMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IGRlZmF1bHRWYXJpYW50c1t2YXJpYW50XTtcbiAgICAgICAgICAgIGlmICh2YXJpYW50UHJvcCA9PT0gbnVsbCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgICBjb25zdCB2YXJpYW50S2V5ID0gZmFsc3lUb1N0cmluZyh2YXJpYW50UHJvcCkgfHwgZmFsc3lUb1N0cmluZyhkZWZhdWx0VmFyaWFudFByb3ApO1xuICAgICAgICAgICAgcmV0dXJuIHZhcmlhbnRzW3ZhcmlhbnRdW3ZhcmlhbnRLZXldO1xuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgcHJvcHNXaXRob3V0VW5kZWZpbmVkID0gcHJvcHMgJiYgT2JqZWN0LmVudHJpZXMocHJvcHMpLnJlZHVjZSgoYWNjLCBwYXJhbSk9PntcbiAgICAgICAgICAgIGxldCBba2V5LCB2YWx1ZV0gPSBwYXJhbTtcbiAgICAgICAgICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGFjYztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGFjY1trZXldID0gdmFsdWU7XG4gICAgICAgICAgICByZXR1cm4gYWNjO1xuICAgICAgICB9LCB7fSk7XG4gICAgICAgIGNvbnN0IGdldENvbXBvdW5kVmFyaWFudENsYXNzTmFtZXMgPSBjb25maWcgPT09IG51bGwgfHwgY29uZmlnID09PSB2b2lkIDAgPyB2b2lkIDAgOiAoX2NvbmZpZ19jb21wb3VuZFZhcmlhbnRzID0gY29uZmlnLmNvbXBvdW5kVmFyaWFudHMpID09PSBudWxsIHx8IF9jb25maWdfY29tcG91bmRWYXJpYW50cyA9PT0gdm9pZCAwID8gdm9pZCAwIDogX2NvbmZpZ19jb21wb3VuZFZhcmlhbnRzLnJlZHVjZSgoYWNjLCBwYXJhbSk9PntcbiAgICAgICAgICAgIGxldCB7IGNsYXNzOiBjdkNsYXNzLCBjbGFzc05hbWU6IGN2Q2xhc3NOYW1lLCAuLi5jb21wb3VuZFZhcmlhbnRPcHRpb25zIH0gPSBwYXJhbTtcbiAgICAgICAgICAgIHJldHVybiBPYmplY3QuZW50cmllcyhjb21wb3VuZFZhcmlhbnRPcHRpb25zKS5ldmVyeSgocGFyYW0pPT57XG4gICAgICAgICAgICAgICAgbGV0IFtrZXksIHZhbHVlXSA9IHBhcmFtO1xuICAgICAgICAgICAgICAgIHJldHVybiBBcnJheS5pc0FycmF5KHZhbHVlKSA/IHZhbHVlLmluY2x1ZGVzKHtcbiAgICAgICAgICAgICAgICAgICAgLi4uZGVmYXVsdFZhcmlhbnRzLFxuICAgICAgICAgICAgICAgICAgICAuLi5wcm9wc1dpdGhvdXRVbmRlZmluZWRcbiAgICAgICAgICAgICAgICB9W2tleV0pIDogKHtcbiAgICAgICAgICAgICAgICAgICAgLi4uZGVmYXVsdFZhcmlhbnRzLFxuICAgICAgICAgICAgICAgICAgICAuLi5wcm9wc1dpdGhvdXRVbmRlZmluZWRcbiAgICAgICAgICAgICAgICB9KVtrZXldID09PSB2YWx1ZTtcbiAgICAgICAgICAgIH0pID8gW1xuICAgICAgICAgICAgICAgIC4uLmFjYyxcbiAgICAgICAgICAgICAgICBjdkNsYXNzLFxuICAgICAgICAgICAgICAgIGN2Q2xhc3NOYW1lXG4gICAgICAgICAgICBdIDogYWNjO1xuICAgICAgICB9LCBbXSk7XG4gICAgICAgIHJldHVybiBjeChiYXNlLCBnZXRWYXJpYW50Q2xhc3NOYW1lcywgZ2V0Q29tcG91bmRWYXJpYW50Q2xhc3NOYW1lcywgcHJvcHMgPT09IG51bGwgfHwgcHJvcHMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHByb3BzLmNsYXNzLCBwcm9wcyA9PT0gbnVsbCB8fCBwcm9wcyA9PT0gdm9pZCAwID8gdm9pZCAwIDogcHJvcHMuY2xhc3NOYW1lKTtcbiAgICB9O1xuXG4iLCAiaW1wb3J0IHsgQnV0dG9uIGFzIEJ1dHRvblByaW1pdGl2ZSB9IGZyb20gXCJAYmFzZS11aS9yZWFjdC9idXR0b25cIjtcbmltcG9ydCB7IGN2YSwgdHlwZSBWYXJpYW50UHJvcHMgfSBmcm9tIFwiY2xhc3MtdmFyaWFuY2UtYXV0aG9yaXR5XCI7XG5pbXBvcnQgeyBmb3J3YXJkUmVmIH0gZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgeyBjbiB9IGZyb20gXCIuLi8uLi91dGlscy9jblwiO1xuXG5jb25zdCBidXR0b25WYXJpYW50cyA9IGN2YShcbiAgXCJnYXAtMiBmb250LXNlbWlib2xkIFsmX3N2Zzpub3QoW2NsYXNzKj0nc2l6ZS0nXSldOnNpemUtNCBpbmxpbmUtZmxleCBzaHJpbmstMCBjdXJzb3ItcG9pbnRlciBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgcm91bmRlZC1jb250cm9sIGJvcmRlciBib3JkZXItdHJhbnNwYXJlbnQgd2hpdGVzcGFjZS1ub3dyYXAgdHJhbnNpdGlvbi1jb2xvcnMgZHVyYXRpb24tMTUwIG91dGxpbmUtbm9uZSBzZWxlY3Qtbm9uZSBmb2N1cy12aXNpYmxlOmJvcmRlci1yaW5nIGZvY3VzLXZpc2libGU6cmluZy0zIGZvY3VzLXZpc2libGU6cmluZy1yaW5nLzUwIGRpc2FibGVkOmN1cnNvci1ub3QtYWxsb3dlZCBkaXNhYmxlZDpvcGFjaXR5LTU1IFsmX3N2Z106cG9pbnRlci1ldmVudHMtbm9uZSBbJl9zdmddOnNocmluay0wXCIsXG4gIHtcbiAgICB2YXJpYW50czoge1xuICAgICAgdmFyaWFudDoge1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIFwiYm9yZGVyLXByaW1hcnkgYmctcHJpbWFyeSB0ZXh0LXByaW1hcnktZm9yZWdyb3VuZCBob3Zlcjpib3JkZXItcHJpbWFyeS1ob3ZlciBob3ZlcjpiZy1wcmltYXJ5LWhvdmVyXCIsXG4gICAgICAgIHByaW1hcnk6XG4gICAgICAgICAgXCJib3JkZXItcHJpbWFyeSBiZy1wcmltYXJ5IHRleHQtcHJpbWFyeS1mb3JlZ3JvdW5kIGhvdmVyOmJvcmRlci1wcmltYXJ5LWhvdmVyIGhvdmVyOmJnLXByaW1hcnktaG92ZXJcIixcbiAgICAgICAgc2Vjb25kYXJ5OlxuICAgICAgICAgIFwiYm9yZGVyLWJvcmRlciBiZy1jYXJkIHRleHQtZm9yZWdyb3VuZCBob3Zlcjpib3JkZXItYm9yZGVyLXN0cm9uZyBob3ZlcjpiZy1tdXRlZFwiLFxuICAgICAgICBvdXRsaW5lOlxuICAgICAgICAgIFwiYm9yZGVyLWJvcmRlciBiZy1jYXJkIHRleHQtZm9yZWdyb3VuZCBob3Zlcjpib3JkZXItYm9yZGVyLXN0cm9uZyBob3ZlcjpiZy1tdXRlZFwiLFxuICAgICAgICBnaG9zdDpcbiAgICAgICAgICBcImJvcmRlci10cmFuc3BhcmVudCBiZy10cmFuc3BhcmVudCB0ZXh0LXByaW1hcnkgaG92ZXI6YmctcHJpbWFyeS1zb2Z0XCIsXG4gICAgICAgIGRlc3RydWN0aXZlOlxuICAgICAgICAgIFwiYm9yZGVyLWRlc3RydWN0aXZlLWJvcmRlciBiZy1jYXJkIHRleHQtZGVzdHJ1Y3RpdmUgaG92ZXI6YmctZGVzdHJ1Y3RpdmUtc29mdFwiLFxuICAgICAgICBkYW5nZXI6XG4gICAgICAgICAgXCJib3JkZXItZGVzdHJ1Y3RpdmUtYm9yZGVyIGJnLWNhcmQgdGV4dC1kZXN0cnVjdGl2ZSBob3ZlcjpiZy1kZXN0cnVjdGl2ZS1zb2Z0XCIsXG4gICAgICAgIGxpbms6IFwiYm9yZGVyLXRyYW5zcGFyZW50IGJnLXRyYW5zcGFyZW50IHRleHQtcHJpbWFyeSB1bmRlcmxpbmUtb2Zmc2V0LTQgaG92ZXI6dW5kZXJsaW5lXCIsXG4gICAgICB9LFxuICAgICAgc2l6ZToge1xuICAgICAgICBkZWZhdWx0OiBcIm1pbi1oLTExIHB4LTQgcHktMiB0ZXh0LXVpLXNtXCIsXG4gICAgICAgIHNtOiBcImZvbnQtYm9sZCBtaW4taC1bNDJweF0gcHgtWzE1cHhdIHRleHQtdWkteHNcIixcbiAgICAgICAgY29tcGFjdDogXCJtaW4taC0xMCBweC0zLjUgcHktMiB0ZXh0LVsxMnB4XVwiLFxuICAgICAgICBsZzogXCJtaW4taC0xMSBnYXAtMyBweC00IHB5LTMgdy1mdWxsIGp1c3RpZnktYmV0d2VlbiB0ZXh0LXVpLXNtXCIsXG4gICAgICAgIGljb246IFwic2l6ZS0xMSBwLTAgcm91bmRlZC1mdWxsXCIsXG4gICAgICAgIFwiaWNvbi1zbVwiOiBcInNpemUtOCBwLTAgcm91bmRlZC1jb250cm9sXCIsXG4gICAgICB9LFxuICAgIH0sXG4gICAgZGVmYXVsdFZhcmlhbnRzOiB7XG4gICAgICB2YXJpYW50OiBcImRlZmF1bHRcIixcbiAgICAgIHNpemU6IFwiZGVmYXVsdFwiLFxuICAgIH0sXG4gIH0sXG4pO1xuXG50eXBlIEJ1dHRvblZhcmlhbnQgPSBOb25OdWxsYWJsZTxcbiAgVmFyaWFudFByb3BzPHR5cGVvZiBidXR0b25WYXJpYW50cz5bXCJ2YXJpYW50XCJdXG4+O1xuXG50eXBlIEJ1dHRvblByb3BzID0gQnV0dG9uUHJpbWl0aXZlLlByb3BzICZcbiAgVmFyaWFudFByb3BzPHR5cGVvZiBidXR0b25WYXJpYW50cz4gJiB7IGxvYWRpbmc/OiBib29sZWFuIH07XG5cbmNvbnN0IEJ1dHRvbiA9IGZvcndhcmRSZWY8SFRNTEJ1dHRvbkVsZW1lbnQsIEJ1dHRvblByb3BzPihmdW5jdGlvbiBCdXR0b24oXG4gIHtcbiAgICBjbGFzc05hbWUsXG4gICAgdmFyaWFudCA9IFwiZGVmYXVsdFwiLFxuICAgIHNpemUgPSBcImRlZmF1bHRcIixcbiAgICB0eXBlID0gXCJidXR0b25cIixcbiAgICBsb2FkaW5nID0gZmFsc2UsXG4gICAgZGlzYWJsZWQsXG4gICAgLi4ucHJvcHNcbiAgfSxcbiAgcmVmLFxuKSB7XG4gIHJldHVybiAoXG4gICAgPEJ1dHRvblByaW1pdGl2ZVxuICAgICAgcmVmPXtyZWZ9XG4gICAgICBkYXRhLXNsb3Q9XCJidXR0b25cIlxuICAgICAgdHlwZT17dHlwZX1cbiAgICAgIGRpc2FibGVkPXtCb29sZWFuKGRpc2FibGVkIHx8IGxvYWRpbmcpfVxuICAgICAgYXJpYS1idXN5PXtsb2FkaW5nIHx8IHVuZGVmaW5lZH1cbiAgICAgIGNsYXNzTmFtZT17KHN0YXRlKSA9PlxuICAgICAgICBjbihcbiAgICAgICAgICBidXR0b25WYXJpYW50cyh7IHZhcmlhbnQsIHNpemUgfSksXG4gICAgICAgICAgdHlwZW9mIGNsYXNzTmFtZSA9PT0gXCJmdW5jdGlvblwiID8gY2xhc3NOYW1lKHN0YXRlKSA6IGNsYXNzTmFtZSxcbiAgICAgICAgKVxuICAgICAgfVxuICAgICAgey4uLnByb3BzfVxuICAgIC8+XG4gICk7XG59KTtcblxuZXhwb3J0IHsgQnV0dG9uLCBidXR0b25WYXJpYW50cyB9O1xuZXhwb3J0IHR5cGUgeyBCdXR0b25WYXJpYW50IH07XG4iLCAiLyoqXG4gKiBDb25jYXRlbmF0ZXMgdHdvIGFycmF5cyBmYXN0ZXIgdGhhbiB0aGUgYXJyYXkgc3ByZWFkIG9wZXJhdG9yLlxuICovXG5leHBvcnQgY29uc3QgY29uY2F0QXJyYXlzID0gPFQsIFU+KFxuICAgIGFycmF5MTogcmVhZG9ubHkgVFtdLFxuICAgIGFycmF5MjogcmVhZG9ubHkgVVtdLFxuKTogcmVhZG9ubHkgKFQgfCBVKVtdID0+IHtcbiAgICAvLyBQcmUtYWxsb2NhdGUgZm9yIGJldHRlciBWOCBvcHRpbWl6YXRpb25cbiAgICBjb25zdCBjb21iaW5lZEFycmF5OiAoVCB8IFUpW10gPSBuZXcgQXJyYXkoYXJyYXkxLmxlbmd0aCArIGFycmF5Mi5sZW5ndGgpXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBhcnJheTEubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29tYmluZWRBcnJheVtpXSA9IGFycmF5MVtpXSFcbiAgICB9XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBhcnJheTIubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29tYmluZWRBcnJheVthcnJheTEubGVuZ3RoICsgaV0gPSBhcnJheTJbaV0hXG4gICAgfVxuICAgIHJldHVybiBjb21iaW5lZEFycmF5XG59XG4iLCAiaW1wb3J0IHtcbiAgICBBbnlDbGFzc0dyb3VwSWRzLFxuICAgIEFueUNvbmZpZyxcbiAgICBBbnlUaGVtZUdyb3VwSWRzLFxuICAgIENsYXNzR3JvdXAsXG4gICAgQ2xhc3NWYWxpZGF0b3IsXG4gICAgQ29uZmlnLFxuICAgIFRoZW1lR2V0dGVyLFxuICAgIFRoZW1lT2JqZWN0LFxufSBmcm9tICcuL3R5cGVzJ1xuaW1wb3J0IHsgY29uY2F0QXJyYXlzIH0gZnJvbSAnLi91dGlscydcblxuZXhwb3J0IGludGVyZmFjZSBDbGFzc1BhcnRPYmplY3Qge1xuICAgIG5leHRQYXJ0OiBNYXA8c3RyaW5nLCBDbGFzc1BhcnRPYmplY3Q+XG4gICAgdmFsaWRhdG9yczogQ2xhc3NWYWxpZGF0b3JPYmplY3RbXSB8IG51bGxcbiAgICBjbGFzc0dyb3VwSWQ6IEFueUNsYXNzR3JvdXBJZHMgfCB1bmRlZmluZWQgLy8gQWx3YXlzIGRlZmluZSBvcHRpb25hbCBwcm9wcyBmb3IgY29uc2lzdGVudCBzaGFwZVxufVxuXG5pbnRlcmZhY2UgQ2xhc3NWYWxpZGF0b3JPYmplY3Qge1xuICAgIGNsYXNzR3JvdXBJZDogQW55Q2xhc3NHcm91cElkc1xuICAgIHZhbGlkYXRvcjogQ2xhc3NWYWxpZGF0b3Jcbn1cblxuLy8gRmFjdG9yeSBmdW5jdGlvbiBlbnN1cmVzIGNvbnNpc3RlbnQgb2JqZWN0IHNoYXBlc1xuY29uc3QgY3JlYXRlQ2xhc3NWYWxpZGF0b3JPYmplY3QgPSAoXG4gICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzLFxuICAgIHZhbGlkYXRvcjogQ2xhc3NWYWxpZGF0b3IsXG4pOiBDbGFzc1ZhbGlkYXRvck9iamVjdCA9PiAoe1xuICAgIGNsYXNzR3JvdXBJZCxcbiAgICB2YWxpZGF0b3IsXG59KVxuXG4vLyBGYWN0b3J5IGVuc3VyZXMgY29uc2lzdGVudCBDbGFzc1BhcnRPYmplY3Qgc2hhcGVcbmNvbnN0IGNyZWF0ZUNsYXNzUGFydE9iamVjdCA9IChcbiAgICBuZXh0UGFydDogTWFwPHN0cmluZywgQ2xhc3NQYXJ0T2JqZWN0PiA9IG5ldyBNYXAoKSxcbiAgICB2YWxpZGF0b3JzOiBDbGFzc1ZhbGlkYXRvck9iamVjdFtdIHwgbnVsbCA9IG51bGwsXG4gICAgY2xhc3NHcm91cElkPzogQW55Q2xhc3NHcm91cElkcyxcbik6IENsYXNzUGFydE9iamVjdCA9PiAoe1xuICAgIG5leHRQYXJ0LFxuICAgIHZhbGlkYXRvcnMsXG4gICAgY2xhc3NHcm91cElkLFxufSlcblxuY29uc3QgQ0xBU1NfUEFSVF9TRVBBUkFUT1IgPSAnLSdcblxuY29uc3QgRU1QVFlfQ09ORkxJQ1RTOiByZWFkb25seSBBbnlDbGFzc0dyb3VwSWRzW10gPSBbXVxuLy8gSSB1c2UgdHdvIGRvdHMgaGVyZSBiZWNhdXNlIG9uZSBkb3QgaXMgdXNlZCBhcyBwcmVmaXggZm9yIGNsYXNzIGdyb3VwcyBpbiBwbHVnaW5zXG5jb25zdCBBUkJJVFJBUllfUFJPUEVSVFlfUFJFRklYID0gJ2FyYml0cmFyeS4uJ1xuXG5leHBvcnQgY29uc3QgY3JlYXRlQ2xhc3NHcm91cFV0aWxzID0gKGNvbmZpZzogQW55Q29uZmlnKSA9PiB7XG4gICAgY29uc3QgY2xhc3NNYXAgPSBjcmVhdGVDbGFzc01hcChjb25maWcpXG4gICAgY29uc3QgeyBjb25mbGljdGluZ0NsYXNzR3JvdXBzLCBjb25mbGljdGluZ0NsYXNzR3JvdXBNb2RpZmllcnMgfSA9IGNvbmZpZ1xuXG4gICAgY29uc3QgZ2V0Q2xhc3NHcm91cElkID0gKGNsYXNzTmFtZTogc3RyaW5nKSA9PiB7XG4gICAgICAgIGlmIChjbGFzc05hbWUuc3RhcnRzV2l0aCgnWycpICYmIGNsYXNzTmFtZS5lbmRzV2l0aCgnXScpKSB7XG4gICAgICAgICAgICByZXR1cm4gZ2V0R3JvdXBJZEZvckFyYml0cmFyeVByb3BlcnR5KGNsYXNzTmFtZSlcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGNsYXNzUGFydHMgPSBjbGFzc05hbWUuc3BsaXQoQ0xBU1NfUEFSVF9TRVBBUkFUT1IpXG4gICAgICAgIC8vIENsYXNzZXMgbGlrZSBgLWluc2V0LTFgIHByb2R1Y2UgYW4gZW1wdHkgc3RyaW5nIGFzIGZpcnN0IGNsYXNzUGFydC4gV2UgYXNzdW1lIHRoYXQgY2xhc3NlcyBmb3IgbmVnYXRpdmUgdmFsdWVzIGFyZSB1c2VkIGNvcnJlY3RseSBhbmQgc2tpcCBpdC5cbiAgICAgICAgY29uc3Qgc3RhcnRJbmRleCA9IGNsYXNzUGFydHNbMF0gPT09ICcnICYmIGNsYXNzUGFydHMubGVuZ3RoID4gMSA/IDEgOiAwXG4gICAgICAgIHJldHVybiBnZXRHcm91cFJlY3Vyc2l2ZShjbGFzc1BhcnRzLCBzdGFydEluZGV4LCBjbGFzc01hcClcbiAgICB9XG5cbiAgICBjb25zdCBnZXRDb25mbGljdGluZ0NsYXNzR3JvdXBJZHMgPSAoXG4gICAgICAgIGNsYXNzR3JvdXBJZDogQW55Q2xhc3NHcm91cElkcyxcbiAgICAgICAgaGFzUG9zdGZpeE1vZGlmaWVyOiBib29sZWFuLFxuICAgICk6IHJlYWRvbmx5IEFueUNsYXNzR3JvdXBJZHNbXSA9PiB7XG4gICAgICAgIGlmIChoYXNQb3N0Zml4TW9kaWZpZXIpIHtcbiAgICAgICAgICAgIGNvbnN0IG1vZGlmaWVyQ29uZmxpY3RzID0gY29uZmxpY3RpbmdDbGFzc0dyb3VwTW9kaWZpZXJzW2NsYXNzR3JvdXBJZF1cbiAgICAgICAgICAgIGNvbnN0IGJhc2VDb25mbGljdHMgPSBjb25mbGljdGluZ0NsYXNzR3JvdXBzW2NsYXNzR3JvdXBJZF1cblxuICAgICAgICAgICAgaWYgKG1vZGlmaWVyQ29uZmxpY3RzKSB7XG4gICAgICAgICAgICAgICAgaWYgKGJhc2VDb25mbGljdHMpIHtcbiAgICAgICAgICAgICAgICAgICAgLy8gTWVyZ2UgYmFzZSBjb25mbGljdHMgd2l0aCBtb2RpZmllciBjb25mbGljdHNcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGNvbmNhdEFycmF5cyhiYXNlQ29uZmxpY3RzLCBtb2RpZmllckNvbmZsaWN0cylcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgLy8gT25seSBtb2RpZmllciBjb25mbGljdHNcbiAgICAgICAgICAgICAgICByZXR1cm4gbW9kaWZpZXJDb25mbGljdHNcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIEZhbGwgYmFjayB0byB3aXRob3V0IHBvc3RmaXggaWYgbm8gbW9kaWZpZXIgY29uZmxpY3RzXG4gICAgICAgICAgICByZXR1cm4gYmFzZUNvbmZsaWN0cyB8fCBFTVBUWV9DT05GTElDVFNcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBjb25mbGljdGluZ0NsYXNzR3JvdXBzW2NsYXNzR3JvdXBJZF0gfHwgRU1QVFlfQ09ORkxJQ1RTXG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgICAgZ2V0Q2xhc3NHcm91cElkLFxuICAgICAgICBnZXRDb25mbGljdGluZ0NsYXNzR3JvdXBJZHMsXG4gICAgfVxufVxuXG5jb25zdCBnZXRHcm91cFJlY3Vyc2l2ZSA9IChcbiAgICBjbGFzc1BhcnRzOiBzdHJpbmdbXSxcbiAgICBzdGFydEluZGV4OiBudW1iZXIsXG4gICAgY2xhc3NQYXJ0T2JqZWN0OiBDbGFzc1BhcnRPYmplY3QsXG4pOiBBbnlDbGFzc0dyb3VwSWRzIHwgdW5kZWZpbmVkID0+IHtcbiAgICBjb25zdCBjbGFzc1BhdGhzTGVuZ3RoID0gY2xhc3NQYXJ0cy5sZW5ndGggLSBzdGFydEluZGV4XG4gICAgaWYgKGNsYXNzUGF0aHNMZW5ndGggPT09IDApIHtcbiAgICAgICAgcmV0dXJuIGNsYXNzUGFydE9iamVjdC5jbGFzc0dyb3VwSWRcbiAgICB9XG5cbiAgICBjb25zdCBjdXJyZW50Q2xhc3NQYXJ0ID0gY2xhc3NQYXJ0c1tzdGFydEluZGV4XSFcbiAgICBjb25zdCBuZXh0Q2xhc3NQYXJ0T2JqZWN0ID0gY2xhc3NQYXJ0T2JqZWN0Lm5leHRQYXJ0LmdldChjdXJyZW50Q2xhc3NQYXJ0KVxuXG4gICAgaWYgKG5leHRDbGFzc1BhcnRPYmplY3QpIHtcbiAgICAgICAgY29uc3QgcmVzdWx0ID0gZ2V0R3JvdXBSZWN1cnNpdmUoY2xhc3NQYXJ0cywgc3RhcnRJbmRleCArIDEsIG5leHRDbGFzc1BhcnRPYmplY3QpXG4gICAgICAgIGlmIChyZXN1bHQpIHJldHVybiByZXN1bHRcbiAgICB9XG5cbiAgICBjb25zdCB2YWxpZGF0b3JzID0gY2xhc3NQYXJ0T2JqZWN0LnZhbGlkYXRvcnNcbiAgICBpZiAodmFsaWRhdG9ycyA9PT0gbnVsbCkge1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkXG4gICAgfVxuXG4gICAgLy8gQnVpbGQgY2xhc3NSZXN0IHN0cmluZyBlZmZpY2llbnRseSBieSBqb2luaW5nIGZyb20gc3RhcnRJbmRleCBvbndhcmRzXG4gICAgY29uc3QgY2xhc3NSZXN0ID1cbiAgICAgICAgc3RhcnRJbmRleCA9PT0gMFxuICAgICAgICAgICAgPyBjbGFzc1BhcnRzLmpvaW4oQ0xBU1NfUEFSVF9TRVBBUkFUT1IpXG4gICAgICAgICAgICA6IGNsYXNzUGFydHMuc2xpY2Uoc3RhcnRJbmRleCkuam9pbihDTEFTU19QQVJUX1NFUEFSQVRPUilcbiAgICBjb25zdCB2YWxpZGF0b3JzTGVuZ3RoID0gdmFsaWRhdG9ycy5sZW5ndGhcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdmFsaWRhdG9yc0xlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHZhbGlkYXRvck9iaiA9IHZhbGlkYXRvcnNbaV0hXG4gICAgICAgIGlmICh2YWxpZGF0b3JPYmoudmFsaWRhdG9yKGNsYXNzUmVzdCkpIHtcbiAgICAgICAgICAgIHJldHVybiB2YWxpZGF0b3JPYmouY2xhc3NHcm91cElkXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gdW5kZWZpbmVkXG59XG5cbi8qKlxuICogR2V0IHRoZSBjbGFzcyBncm91cCBJRCBmb3IgYW4gYXJiaXRyYXJ5IHByb3BlcnR5LlxuICpcbiAqIEBwYXJhbSBjbGFzc05hbWUgLSBUaGUgY2xhc3MgbmFtZSB0byBnZXQgdGhlIGdyb3VwIElEIGZvci4gSXMgZXhwZWN0ZWQgdG8gYmUgc3RyaW5nIHN0YXJ0aW5nIHdpdGggYFtgIGFuZCBlbmRpbmcgd2l0aCBgXWAuXG4gKi9cbmNvbnN0IGdldEdyb3VwSWRGb3JBcmJpdHJhcnlQcm9wZXJ0eSA9IChjbGFzc05hbWU6IHN0cmluZyk6IEFueUNsYXNzR3JvdXBJZHMgfCB1bmRlZmluZWQgPT5cbiAgICBjbGFzc05hbWUuc2xpY2UoMSwgLTEpLmluZGV4T2YoJzonKSA9PT0gLTFcbiAgICAgICAgPyB1bmRlZmluZWRcbiAgICAgICAgOiAoKCkgPT4ge1xuICAgICAgICAgICAgICBjb25zdCBjb250ZW50ID0gY2xhc3NOYW1lLnNsaWNlKDEsIC0xKVxuICAgICAgICAgICAgICBjb25zdCBjb2xvbkluZGV4ID0gY29udGVudC5pbmRleE9mKCc6JylcbiAgICAgICAgICAgICAgY29uc3QgcHJvcGVydHkgPSBjb250ZW50LnNsaWNlKDAsIGNvbG9uSW5kZXgpXG4gICAgICAgICAgICAgIHJldHVybiBwcm9wZXJ0eSA/IEFSQklUUkFSWV9QUk9QRVJUWV9QUkVGSVggKyBwcm9wZXJ0eSA6IHVuZGVmaW5lZFxuICAgICAgICAgIH0pKClcblxuLyoqXG4gKiBFeHBvcnRlZCBmb3IgdGVzdGluZyBvbmx5XG4gKi9cbmV4cG9ydCBjb25zdCBjcmVhdGVDbGFzc01hcCA9IChjb25maWc6IENvbmZpZzxBbnlDbGFzc0dyb3VwSWRzLCBBbnlUaGVtZUdyb3VwSWRzPikgPT4ge1xuICAgIGNvbnN0IHsgdGhlbWUsIGNsYXNzR3JvdXBzIH0gPSBjb25maWdcbiAgICByZXR1cm4gcHJvY2Vzc0NsYXNzR3JvdXBzKGNsYXNzR3JvdXBzLCB0aGVtZSlcbn1cblxuLy8gU3BsaXQgaW50byBzZXBhcmF0ZSBmdW5jdGlvbnMgdG8gbWFpbnRhaW4gbW9ub21vcnBoaWMgY2FsbCBzaXRlc1xuY29uc3QgcHJvY2Vzc0NsYXNzR3JvdXBzID0gKFxuICAgIGNsYXNzR3JvdXBzOiBSZWNvcmQ8QW55Q2xhc3NHcm91cElkcywgQ2xhc3NHcm91cDxBbnlUaGVtZUdyb3VwSWRzPj4sXG4gICAgdGhlbWU6IFRoZW1lT2JqZWN0PEFueVRoZW1lR3JvdXBJZHM+LFxuKTogQ2xhc3NQYXJ0T2JqZWN0ID0+IHtcbiAgICBjb25zdCBjbGFzc01hcCA9IGNyZWF0ZUNsYXNzUGFydE9iamVjdCgpXG5cbiAgICBmb3IgKGNvbnN0IGNsYXNzR3JvdXBJZCBpbiBjbGFzc0dyb3Vwcykge1xuICAgICAgICBjb25zdCBncm91cCA9IGNsYXNzR3JvdXBzW2NsYXNzR3JvdXBJZF0hXG4gICAgICAgIHByb2Nlc3NDbGFzc2VzUmVjdXJzaXZlbHkoZ3JvdXAsIGNsYXNzTWFwLCBjbGFzc0dyb3VwSWQsIHRoZW1lKVxuICAgIH1cblxuICAgIHJldHVybiBjbGFzc01hcFxufVxuXG5jb25zdCBwcm9jZXNzQ2xhc3Nlc1JlY3Vyc2l2ZWx5ID0gKFxuICAgIGNsYXNzR3JvdXA6IENsYXNzR3JvdXA8QW55VGhlbWVHcm91cElkcz4sXG4gICAgY2xhc3NQYXJ0T2JqZWN0OiBDbGFzc1BhcnRPYmplY3QsXG4gICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzLFxuICAgIHRoZW1lOiBUaGVtZU9iamVjdDxBbnlUaGVtZUdyb3VwSWRzPixcbikgPT4ge1xuICAgIGNvbnN0IGxlbiA9IGNsYXNzR3JvdXAubGVuZ3RoXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgICBjb25zdCBjbGFzc0RlZmluaXRpb24gPSBjbGFzc0dyb3VwW2ldIVxuICAgICAgICBwcm9jZXNzQ2xhc3NEZWZpbml0aW9uKGNsYXNzRGVmaW5pdGlvbiwgY2xhc3NQYXJ0T2JqZWN0LCBjbGFzc0dyb3VwSWQsIHRoZW1lKVxuICAgIH1cbn1cblxuLy8gU3BsaXQgaW50byBzZXBhcmF0ZSBmdW5jdGlvbnMgZm9yIGVhY2ggdHlwZSB0byBtYWludGFpbiBtb25vbW9ycGhpYyBjYWxsIHNpdGVzXG5jb25zdCBwcm9jZXNzQ2xhc3NEZWZpbml0aW9uID0gKFxuICAgIGNsYXNzRGVmaW5pdGlvbjogQ2xhc3NHcm91cDxBbnlUaGVtZUdyb3VwSWRzPltudW1iZXJdLFxuICAgIGNsYXNzUGFydE9iamVjdDogQ2xhc3NQYXJ0T2JqZWN0LFxuICAgIGNsYXNzR3JvdXBJZDogQW55Q2xhc3NHcm91cElkcyxcbiAgICB0aGVtZTogVGhlbWVPYmplY3Q8QW55VGhlbWVHcm91cElkcz4sXG4pID0+IHtcbiAgICBpZiAodHlwZW9mIGNsYXNzRGVmaW5pdGlvbiA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgcHJvY2Vzc1N0cmluZ0RlZmluaXRpb24oY2xhc3NEZWZpbml0aW9uLCBjbGFzc1BhcnRPYmplY3QsIGNsYXNzR3JvdXBJZClcbiAgICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiBjbGFzc0RlZmluaXRpb24gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcHJvY2Vzc0Z1bmN0aW9uRGVmaW5pdGlvbihjbGFzc0RlZmluaXRpb24sIGNsYXNzUGFydE9iamVjdCwgY2xhc3NHcm91cElkLCB0aGVtZSlcbiAgICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgcHJvY2Vzc09iamVjdERlZmluaXRpb24oXG4gICAgICAgIGNsYXNzRGVmaW5pdGlvbiBhcyBSZWNvcmQ8c3RyaW5nLCBDbGFzc0dyb3VwPEFueVRoZW1lR3JvdXBJZHM+PixcbiAgICAgICAgY2xhc3NQYXJ0T2JqZWN0LFxuICAgICAgICBjbGFzc0dyb3VwSWQsXG4gICAgICAgIHRoZW1lLFxuICAgIClcbn1cblxuY29uc3QgcHJvY2Vzc1N0cmluZ0RlZmluaXRpb24gPSAoXG4gICAgY2xhc3NEZWZpbml0aW9uOiBzdHJpbmcsXG4gICAgY2xhc3NQYXJ0T2JqZWN0OiBDbGFzc1BhcnRPYmplY3QsXG4gICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzLFxuKSA9PiB7XG4gICAgY29uc3QgY2xhc3NQYXJ0T2JqZWN0VG9FZGl0ID1cbiAgICAgICAgY2xhc3NEZWZpbml0aW9uID09PSAnJyA/IGNsYXNzUGFydE9iamVjdCA6IGdldFBhcnQoY2xhc3NQYXJ0T2JqZWN0LCBjbGFzc0RlZmluaXRpb24pXG4gICAgY2xhc3NQYXJ0T2JqZWN0VG9FZGl0LmNsYXNzR3JvdXBJZCA9IGNsYXNzR3JvdXBJZFxufVxuXG5jb25zdCBwcm9jZXNzRnVuY3Rpb25EZWZpbml0aW9uID0gKFxuICAgIGNsYXNzRGVmaW5pdGlvbjogRnVuY3Rpb24sXG4gICAgY2xhc3NQYXJ0T2JqZWN0OiBDbGFzc1BhcnRPYmplY3QsXG4gICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzLFxuICAgIHRoZW1lOiBUaGVtZU9iamVjdDxBbnlUaGVtZUdyb3VwSWRzPixcbikgPT4ge1xuICAgIGlmIChpc1RoZW1lR2V0dGVyKGNsYXNzRGVmaW5pdGlvbikpIHtcbiAgICAgICAgcHJvY2Vzc0NsYXNzZXNSZWN1cnNpdmVseShjbGFzc0RlZmluaXRpb24odGhlbWUpLCBjbGFzc1BhcnRPYmplY3QsIGNsYXNzR3JvdXBJZCwgdGhlbWUpXG4gICAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGlmIChjbGFzc1BhcnRPYmplY3QudmFsaWRhdG9ycyA9PT0gbnVsbCkge1xuICAgICAgICBjbGFzc1BhcnRPYmplY3QudmFsaWRhdG9ycyA9IFtdXG4gICAgfVxuICAgIGNsYXNzUGFydE9iamVjdC52YWxpZGF0b3JzLnB1c2goXG4gICAgICAgIGNyZWF0ZUNsYXNzVmFsaWRhdG9yT2JqZWN0KGNsYXNzR3JvdXBJZCwgY2xhc3NEZWZpbml0aW9uIGFzIENsYXNzVmFsaWRhdG9yKSxcbiAgICApXG59XG5cbmNvbnN0IHByb2Nlc3NPYmplY3REZWZpbml0aW9uID0gKFxuICAgIGNsYXNzRGVmaW5pdGlvbjogUmVjb3JkPHN0cmluZywgQ2xhc3NHcm91cDxBbnlUaGVtZUdyb3VwSWRzPj4sXG4gICAgY2xhc3NQYXJ0T2JqZWN0OiBDbGFzc1BhcnRPYmplY3QsXG4gICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzLFxuICAgIHRoZW1lOiBUaGVtZU9iamVjdDxBbnlUaGVtZUdyb3VwSWRzPixcbikgPT4ge1xuICAgIGNvbnN0IGVudHJpZXMgPSBPYmplY3QuZW50cmllcyhjbGFzc0RlZmluaXRpb24pXG4gICAgY29uc3QgbGVuID0gZW50cmllcy5sZW5ndGhcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICAgIGNvbnN0IFtrZXksIHZhbHVlXSA9IGVudHJpZXNbaV0hXG4gICAgICAgIHByb2Nlc3NDbGFzc2VzUmVjdXJzaXZlbHkodmFsdWUsIGdldFBhcnQoY2xhc3NQYXJ0T2JqZWN0LCBrZXkpLCBjbGFzc0dyb3VwSWQsIHRoZW1lKVxuICAgIH1cbn1cblxuY29uc3QgZ2V0UGFydCA9IChjbGFzc1BhcnRPYmplY3Q6IENsYXNzUGFydE9iamVjdCwgcGF0aDogc3RyaW5nKTogQ2xhc3NQYXJ0T2JqZWN0ID0+IHtcbiAgICBsZXQgY3VycmVudCA9IGNsYXNzUGFydE9iamVjdFxuICAgIGNvbnN0IHBhcnRzID0gcGF0aC5zcGxpdChDTEFTU19QQVJUX1NFUEFSQVRPUilcbiAgICBjb25zdCBsZW4gPSBwYXJ0cy5sZW5ndGhcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgICAgY29uc3QgcGFydCA9IHBhcnRzW2ldIVxuXG4gICAgICAgIGxldCBuZXh0ID0gY3VycmVudC5uZXh0UGFydC5nZXQocGFydClcbiAgICAgICAgaWYgKCFuZXh0KSB7XG4gICAgICAgICAgICBuZXh0ID0gY3JlYXRlQ2xhc3NQYXJ0T2JqZWN0KClcbiAgICAgICAgICAgIGN1cnJlbnQubmV4dFBhcnQuc2V0KHBhcnQsIG5leHQpXG4gICAgICAgIH1cbiAgICAgICAgY3VycmVudCA9IG5leHRcbiAgICB9XG5cbiAgICByZXR1cm4gY3VycmVudFxufVxuXG4vLyBUeXBlIGd1YXJkIG1haW50YWlucyBtb25vbW9ycGhpYyBjaGVja1xuY29uc3QgaXNUaGVtZUdldHRlciA9IChmdW5jOiBGdW5jdGlvbik6IGZ1bmMgaXMgVGhlbWVHZXR0ZXIgPT5cbiAgICAnaXNUaGVtZUdldHRlcicgaW4gZnVuYyAmJiAoZnVuYyBhcyBUaGVtZUdldHRlcikuaXNUaGVtZUdldHRlciA9PT0gdHJ1ZVxuIiwgIi8vIEV4cG9ydCBpcyBuZWVkZWQgYmVjYXVzZSBUeXBlU2NyaXB0IGNvbXBsYWlucyBhYm91dCBhbiBlcnJvciBvdGhlcndpc2U6XG4vLyBFcnJvcjogXHUyMDI2L3RhaWx3aW5kLW1lcmdlL3NyYy9jb25maWctdXRpbHMudHMoOCwxNyk6IHNlbWFudGljIGVycm9yIFRTNDA1ODogUmV0dXJuIHR5cGUgb2YgZXhwb3J0ZWQgZnVuY3Rpb24gaGFzIG9yIGlzIHVzaW5nIG5hbWUgJ0xydUNhY2hlJyBmcm9tIGV4dGVybmFsIG1vZHVsZSBcIlx1MjAyNi90YWlsd2luZC1tZXJnZS9zcmMvbHJ1LWNhY2hlXCIgYnV0IGNhbm5vdCBiZSBuYW1lZC5cbmV4cG9ydCBpbnRlcmZhY2UgTHJ1Q2FjaGU8S2V5IGV4dGVuZHMgc3RyaW5nLCBWYWx1ZT4ge1xuICAgIGdldChrZXk6IEtleSk6IFZhbHVlIHwgdW5kZWZpbmVkXG4gICAgc2V0KGtleTogS2V5LCB2YWx1ZTogVmFsdWUpOiB2b2lkXG59XG5cbi8vIExSVSBjYWNoZSBpbXBsZW1lbnRhdGlvbiB1c2luZyBwbGFpbiBvYmplY3RzIGZvciBzaW1wbGljaXR5XG5leHBvcnQgY29uc3QgY3JlYXRlTHJ1Q2FjaGUgPSA8S2V5IGV4dGVuZHMgc3RyaW5nLCBWYWx1ZT4oXG4gICAgbWF4Q2FjaGVTaXplOiBudW1iZXIsXG4pOiBMcnVDYWNoZTxLZXksIFZhbHVlPiA9PiB7XG4gICAgaWYgKG1heENhY2hlU2l6ZSA8IDEpIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIGdldDogKCkgPT4gdW5kZWZpbmVkLFxuICAgICAgICAgICAgc2V0OiAoKSA9PiB7fSxcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGxldCBjYWNoZVNpemUgPSAwXG4gICAgbGV0IGNhY2hlOiBSZWNvcmQ8S2V5LCBWYWx1ZT4gPSBPYmplY3QuY3JlYXRlKG51bGwpXG4gICAgbGV0IHByZXZpb3VzQ2FjaGU6IFJlY29yZDxLZXksIFZhbHVlPiA9IE9iamVjdC5jcmVhdGUobnVsbClcblxuICAgIGNvbnN0IHVwZGF0ZSA9IChrZXk6IEtleSwgdmFsdWU6IFZhbHVlKSA9PiB7XG4gICAgICAgIGNhY2hlW2tleV0gPSB2YWx1ZVxuICAgICAgICBjYWNoZVNpemUrK1xuXG4gICAgICAgIGlmIChjYWNoZVNpemUgPiBtYXhDYWNoZVNpemUpIHtcbiAgICAgICAgICAgIGNhY2hlU2l6ZSA9IDBcbiAgICAgICAgICAgIHByZXZpb3VzQ2FjaGUgPSBjYWNoZVxuICAgICAgICAgICAgY2FjaGUgPSBPYmplY3QuY3JlYXRlKG51bGwpXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgICBnZXQoa2V5KSB7XG4gICAgICAgICAgICBsZXQgdmFsdWUgPSBjYWNoZVtrZXldXG5cbiAgICAgICAgICAgIGlmICh2YWx1ZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHZhbHVlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoKHZhbHVlID0gcHJldmlvdXNDYWNoZVtrZXldKSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgdXBkYXRlKGtleSwgdmFsdWUpXG4gICAgICAgICAgICAgICAgcmV0dXJuIHZhbHVlXG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHNldChrZXksIHZhbHVlKSB7XG4gICAgICAgICAgICBpZiAoa2V5IGluIGNhY2hlKSB7XG4gICAgICAgICAgICAgICAgY2FjaGVba2V5XSA9IHZhbHVlXG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHVwZGF0ZShrZXksIHZhbHVlKVxuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgIH1cbn1cbiIsICJpbXBvcnQgeyBBbnlDb25maWcsIFBhcnNlZENsYXNzTmFtZSB9IGZyb20gJy4vdHlwZXMnXG5cbmV4cG9ydCBjb25zdCBJTVBPUlRBTlRfTU9ESUZJRVIgPSAnISdcblxuY29uc3QgTU9ESUZJRVJfU0VQQVJBVE9SID0gJzonXG5jb25zdCBFTVBUWV9NT0RJRklFUlM6IHN0cmluZ1tdID0gW11cblxuLy8gUHJlLWFsbG9jYXRlZCByZXN1bHQgb2JqZWN0IHNoYXBlIGZvciBjb25zaXN0ZW5jeVxuY29uc3QgY3JlYXRlUmVzdWx0T2JqZWN0ID0gKFxuICAgIG1vZGlmaWVyczogc3RyaW5nW10sXG4gICAgaGFzSW1wb3J0YW50TW9kaWZpZXI6IGJvb2xlYW4sXG4gICAgYmFzZUNsYXNzTmFtZTogc3RyaW5nLFxuICAgIG1heWJlUG9zdGZpeE1vZGlmaWVyUG9zaXRpb24/OiBudW1iZXIsXG4gICAgaXNFeHRlcm5hbD86IGJvb2xlYW4sXG4pOiBQYXJzZWRDbGFzc05hbWUgPT4gKHtcbiAgICBtb2RpZmllcnMsXG4gICAgaGFzSW1wb3J0YW50TW9kaWZpZXIsXG4gICAgYmFzZUNsYXNzTmFtZSxcbiAgICBtYXliZVBvc3RmaXhNb2RpZmllclBvc2l0aW9uLFxuICAgIGlzRXh0ZXJuYWwsXG59KVxuXG5leHBvcnQgY29uc3QgY3JlYXRlUGFyc2VDbGFzc05hbWUgPSAoY29uZmlnOiBBbnlDb25maWcpID0+IHtcbiAgICBjb25zdCB7IHByZWZpeCwgZXhwZXJpbWVudGFsUGFyc2VDbGFzc05hbWUgfSA9IGNvbmZpZ1xuXG4gICAgLyoqXG4gICAgICogUGFyc2UgY2xhc3MgbmFtZSBpbnRvIHBhcnRzLlxuICAgICAqXG4gICAgICogSW5zcGlyZWQgYnkgYHNwbGl0QXRUb3BMZXZlbE9ubHlgIHVzZWQgaW4gVGFpbHdpbmQgQ1NTXG4gICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL2Jsb2IvdjMuMi4yL3NyYy91dGlsL3NwbGl0QXRUb3BMZXZlbE9ubHkuanNcbiAgICAgKi9cbiAgICBsZXQgcGFyc2VDbGFzc05hbWUgPSAoY2xhc3NOYW1lOiBzdHJpbmcpOiBQYXJzZWRDbGFzc05hbWUgPT4ge1xuICAgICAgICAvLyBVc2Ugc2ltcGxlIGFycmF5IHdpdGggcHVzaCBmb3IgYmV0dGVyIHBlcmZvcm1hbmNlXG4gICAgICAgIGNvbnN0IG1vZGlmaWVyczogc3RyaW5nW10gPSBbXVxuXG4gICAgICAgIGxldCBicmFja2V0RGVwdGggPSAwXG4gICAgICAgIGxldCBwYXJlbkRlcHRoID0gMFxuICAgICAgICBsZXQgbW9kaWZpZXJTdGFydCA9IDBcbiAgICAgICAgbGV0IHBvc3RmaXhNb2RpZmllclBvc2l0aW9uOiBudW1iZXIgfCB1bmRlZmluZWRcblxuICAgICAgICBjb25zdCBsZW4gPSBjbGFzc05hbWUubGVuZ3RoXG4gICAgICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBsZW47IGluZGV4KyspIHtcbiAgICAgICAgICAgIGNvbnN0IGN1cnJlbnRDaGFyYWN0ZXIgPSBjbGFzc05hbWVbaW5kZXhdIVxuXG4gICAgICAgICAgICBpZiAoYnJhY2tldERlcHRoID09PSAwICYmIHBhcmVuRGVwdGggPT09IDApIHtcbiAgICAgICAgICAgICAgICBpZiAoY3VycmVudENoYXJhY3RlciA9PT0gTU9ESUZJRVJfU0VQQVJBVE9SKSB7XG4gICAgICAgICAgICAgICAgICAgIG1vZGlmaWVycy5wdXNoKGNsYXNzTmFtZS5zbGljZShtb2RpZmllclN0YXJ0LCBpbmRleCkpXG4gICAgICAgICAgICAgICAgICAgIG1vZGlmaWVyU3RhcnQgPSBpbmRleCArIDFcbiAgICAgICAgICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoY3VycmVudENoYXJhY3RlciA9PT0gJy8nKSB7XG4gICAgICAgICAgICAgICAgICAgIHBvc3RmaXhNb2RpZmllclBvc2l0aW9uID0gaW5kZXhcbiAgICAgICAgICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChjdXJyZW50Q2hhcmFjdGVyID09PSAnWycpIGJyYWNrZXREZXB0aCsrXG4gICAgICAgICAgICBlbHNlIGlmIChjdXJyZW50Q2hhcmFjdGVyID09PSAnXScpIGJyYWNrZXREZXB0aC0tXG4gICAgICAgICAgICBlbHNlIGlmIChjdXJyZW50Q2hhcmFjdGVyID09PSAnKCcpIHBhcmVuRGVwdGgrK1xuICAgICAgICAgICAgZWxzZSBpZiAoY3VycmVudENoYXJhY3RlciA9PT0gJyknKSBwYXJlbkRlcHRoLS1cbiAgICAgICAgICAgIGVsc2UgaWYgKGN1cnJlbnRDaGFyYWN0ZXIgPT09ICdcXFxcJykgaW5kZXgrK1xuICAgICAgICAgICAgZWxzZSBpZiAoY3VycmVudENoYXJhY3RlciA9PT0gJ1wiJyB8fCBjdXJyZW50Q2hhcmFjdGVyID09PSBcIidcIikge1xuICAgICAgICAgICAgICAgIC8vIFF1b3RlZCBkZWxpbWl0ZXJzIGRvIG5vdCBhZmZlY3QgbmVzdGluZyBvciBzZXBhcmF0ZSBtb2RpZmllcnMuXG4gICAgICAgICAgICAgICAgd2hpbGUgKCsraW5kZXggPCBsZW4pIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgcXVvdGVkQ2hhcmFjdGVyID0gY2xhc3NOYW1lW2luZGV4XVxuICAgICAgICAgICAgICAgICAgICBpZiAocXVvdGVkQ2hhcmFjdGVyID09PSAnXFxcXCcpIGluZGV4KytcbiAgICAgICAgICAgICAgICAgICAgZWxzZSBpZiAocXVvdGVkQ2hhcmFjdGVyID09PSBjdXJyZW50Q2hhcmFjdGVyKSBicmVha1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGJhc2VDbGFzc05hbWVXaXRoSW1wb3J0YW50TW9kaWZpZXIgPVxuICAgICAgICAgICAgbW9kaWZpZXJzLmxlbmd0aCA9PT0gMCA/IGNsYXNzTmFtZSA6IGNsYXNzTmFtZS5zbGljZShtb2RpZmllclN0YXJ0KVxuXG4gICAgICAgIC8vIElubGluZSBpbXBvcnRhbnQgbW9kaWZpZXIgY2hlY2tcbiAgICAgICAgbGV0IGJhc2VDbGFzc05hbWUgPSBiYXNlQ2xhc3NOYW1lV2l0aEltcG9ydGFudE1vZGlmaWVyXG4gICAgICAgIGxldCBoYXNJbXBvcnRhbnRNb2RpZmllciA9IGZhbHNlXG5cbiAgICAgICAgaWYgKGJhc2VDbGFzc05hbWVXaXRoSW1wb3J0YW50TW9kaWZpZXIuZW5kc1dpdGgoSU1QT1JUQU5UX01PRElGSUVSKSkge1xuICAgICAgICAgICAgYmFzZUNsYXNzTmFtZSA9IGJhc2VDbGFzc05hbWVXaXRoSW1wb3J0YW50TW9kaWZpZXIuc2xpY2UoMCwgLTEpXG4gICAgICAgICAgICBoYXNJbXBvcnRhbnRNb2RpZmllciA9IHRydWVcbiAgICAgICAgfSBlbHNlIGlmIChcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW4gVGFpbHdpbmQgQ1NTIHYzIHRoZSBpbXBvcnRhbnQgbW9kaWZpZXIgd2FzIGF0IHRoZSBzdGFydCBvZiB0aGUgYmFzZSBjbGFzcyBuYW1lLiBUaGlzIGlzIHN0aWxsIHN1cHBvcnRlZCBmb3IgbGVnYWN5IHJlYXNvbnMuXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS9kY2FzdGlsL3RhaWx3aW5kLW1lcmdlL2lzc3Vlcy81MTMjaXNzdWVjb21tZW50LTI2MTQwMjk4NjRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYmFzZUNsYXNzTmFtZVdpdGhJbXBvcnRhbnRNb2RpZmllci5zdGFydHNXaXRoKElNUE9SVEFOVF9NT0RJRklFUilcbiAgICAgICAgKSB7XG4gICAgICAgICAgICBiYXNlQ2xhc3NOYW1lID0gYmFzZUNsYXNzTmFtZVdpdGhJbXBvcnRhbnRNb2RpZmllci5zbGljZSgxKVxuICAgICAgICAgICAgaGFzSW1wb3J0YW50TW9kaWZpZXIgPSB0cnVlXG4gICAgICAgIH1cblxuICAgICAgICAvLyBgbWF5YmVQb3N0Zml4TW9kaWZpZXJQb3NpdGlvbmAgaXMgcmVsYXRpdmUgdG8gYGJhc2VDbGFzc05hbWVgLCBzbyBpdCBtdXN0IGJlIHNoaWZ0ZWQgYnlcbiAgICAgICAgLy8gaG93ZXZlciBtdWNoIHRoZSBpbXBvcnRhbnQgbW9kaWZpZXIgc2hvcnRlbmVkIHRoZSBuYW1lLiBBIGxlYWRpbmcgYCFgIGlzIHJlbW92ZWQgZnJvbVxuICAgICAgICAvLyB0aGUgZnJvbnQsIHdoaWNoIG1vdmVzIGV2ZXJ5IGZvbGxvd2luZyBpbmRleCBkb3duIGJ5IG9uZTsgdGhlIHBvc2l0aW9uIHdhcyBtZWFzdXJlZFxuICAgICAgICAvLyBhZ2FpbnN0IGBiYXNlQ2xhc3NOYW1lV2l0aEltcG9ydGFudE1vZGlmaWVyYCwgc28gd2l0aG91dCB0aGlzIGNvcnJlY3Rpb24gYCF0ZXh0LWxnLzdgXG4gICAgICAgIC8vIHJlcG9ydHMgOCBpbnN0ZWFkIG9mIDcgYW5kIGNvbnN1bWVycyBzbGljZSBgXCJ0ZXh0LWxnL1wiYCwgbWF0Y2hpbmcgbm8gY2xhc3MgZ3JvdXAuXG4gICAgICAgIGNvbnN0IGltcG9ydGFudE1vZGlmaWVyT2Zmc2V0ID1cbiAgICAgICAgICAgIGhhc0ltcG9ydGFudE1vZGlmaWVyICYmXG4gICAgICAgICAgICBiYXNlQ2xhc3NOYW1lV2l0aEltcG9ydGFudE1vZGlmaWVyLnN0YXJ0c1dpdGgoSU1QT1JUQU5UX01PRElGSUVSKVxuICAgICAgICAgICAgICAgID8gSU1QT1JUQU5UX01PRElGSUVSLmxlbmd0aFxuICAgICAgICAgICAgICAgIDogMFxuXG4gICAgICAgIGNvbnN0IG1heWJlUG9zdGZpeE1vZGlmaWVyUG9zaXRpb24gPVxuICAgICAgICAgICAgcG9zdGZpeE1vZGlmaWVyUG9zaXRpb24gJiYgcG9zdGZpeE1vZGlmaWVyUG9zaXRpb24gPiBtb2RpZmllclN0YXJ0XG4gICAgICAgICAgICAgICAgPyBwb3N0Zml4TW9kaWZpZXJQb3NpdGlvbiAtIG1vZGlmaWVyU3RhcnQgLSBpbXBvcnRhbnRNb2RpZmllck9mZnNldFxuICAgICAgICAgICAgICAgIDogdW5kZWZpbmVkXG5cbiAgICAgICAgcmV0dXJuIGNyZWF0ZVJlc3VsdE9iamVjdChcbiAgICAgICAgICAgIG1vZGlmaWVycyxcbiAgICAgICAgICAgIGhhc0ltcG9ydGFudE1vZGlmaWVyLFxuICAgICAgICAgICAgYmFzZUNsYXNzTmFtZSxcbiAgICAgICAgICAgIG1heWJlUG9zdGZpeE1vZGlmaWVyUG9zaXRpb24sXG4gICAgICAgIClcbiAgICB9XG5cbiAgICBpZiAocHJlZml4KSB7XG4gICAgICAgIGNvbnN0IGZ1bGxQcmVmaXggPSBwcmVmaXggKyBNT0RJRklFUl9TRVBBUkFUT1JcbiAgICAgICAgY29uc3QgcGFyc2VDbGFzc05hbWVPcmlnaW5hbCA9IHBhcnNlQ2xhc3NOYW1lXG4gICAgICAgIHBhcnNlQ2xhc3NOYW1lID0gKGNsYXNzTmFtZTogc3RyaW5nKSA9PlxuICAgICAgICAgICAgY2xhc3NOYW1lLnN0YXJ0c1dpdGgoZnVsbFByZWZpeClcbiAgICAgICAgICAgICAgICA/IHBhcnNlQ2xhc3NOYW1lT3JpZ2luYWwoY2xhc3NOYW1lLnNsaWNlKGZ1bGxQcmVmaXgubGVuZ3RoKSlcbiAgICAgICAgICAgICAgICA6IGNyZWF0ZVJlc3VsdE9iamVjdChFTVBUWV9NT0RJRklFUlMsIGZhbHNlLCBjbGFzc05hbWUsIHVuZGVmaW5lZCwgdHJ1ZSlcbiAgICB9XG5cbiAgICBpZiAoZXhwZXJpbWVudGFsUGFyc2VDbGFzc05hbWUpIHtcbiAgICAgICAgY29uc3QgcGFyc2VDbGFzc05hbWVPcmlnaW5hbCA9IHBhcnNlQ2xhc3NOYW1lXG4gICAgICAgIHBhcnNlQ2xhc3NOYW1lID0gKGNsYXNzTmFtZTogc3RyaW5nKSA9PlxuICAgICAgICAgICAgZXhwZXJpbWVudGFsUGFyc2VDbGFzc05hbWUoeyBjbGFzc05hbWUsIHBhcnNlQ2xhc3NOYW1lOiBwYXJzZUNsYXNzTmFtZU9yaWdpbmFsIH0pXG4gICAgfVxuXG4gICAgcmV0dXJuIHBhcnNlQ2xhc3NOYW1lXG59XG4iLCAiaW1wb3J0IHsgQW55Q29uZmlnIH0gZnJvbSAnLi90eXBlcydcblxuLyoqXG4gKiBTb3J0cyBtb2RpZmllcnMgYWNjb3JkaW5nIHRvIGZvbGxvd2luZyBzY2hlbWE6XG4gKiAtIFByZWRlZmluZWQgbW9kaWZpZXJzIGFyZSBzb3J0ZWQgYWxwaGFiZXRpY2FsbHlcbiAqIC0gV2hlbiBhbiBhcmJpdHJhcnkgdmFyaWFudCBhcHBlYXJzLCBpdCBtdXN0IGJlIHByZXNlcnZlZCB3aGljaCBtb2RpZmllcnMgYXJlIGJlZm9yZSBhbmQgYWZ0ZXIgaXRcbiAqL1xuZXhwb3J0IGNvbnN0IGNyZWF0ZVNvcnRNb2RpZmllcnMgPSAoY29uZmlnOiBBbnlDb25maWcpID0+IHtcbiAgICAvLyBQcmUtY29tcHV0ZSB3ZWlnaHRzIGZvciBhbGwga25vd24gbW9kaWZpZXJzIGZvciBPKDEpIGNvbXBhcmlzb25cbiAgICBjb25zdCBtb2RpZmllcldlaWdodHMgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpXG5cbiAgICAvLyBBc3NpZ24gd2VpZ2h0cyB0byBzZW5zaXRpdmUgbW9kaWZpZXJzIChoaWdoZXN0IHByaW9yaXR5LCBidXQgcHJlc2VydmUgb3JkZXIpXG4gICAgY29uZmlnLm9yZGVyU2Vuc2l0aXZlTW9kaWZpZXJzLmZvckVhY2goKG1vZCwgaW5kZXgpID0+IHtcbiAgICAgICAgbW9kaWZpZXJXZWlnaHRzLnNldChtb2QsIDEwMDAwMDAgKyBpbmRleCkgLy8gSGlnaCB3ZWlnaHRzIGZvciBzZW5zaXRpdmUgbW9kc1xuICAgIH0pXG5cbiAgICByZXR1cm4gKG1vZGlmaWVyczogcmVhZG9ubHkgc3RyaW5nW10pOiBzdHJpbmdbXSA9PiB7XG4gICAgICAgIGNvbnN0IHJlc3VsdDogc3RyaW5nW10gPSBbXVxuICAgICAgICBsZXQgY3VycmVudFNlZ21lbnQ6IHN0cmluZ1tdID0gW11cblxuICAgICAgICAvLyBQcm9jZXNzIG1vZGlmaWVycyBpbiBvbmUgcGFzc1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IG1vZGlmaWVycy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgY29uc3QgbW9kaWZpZXIgPSBtb2RpZmllcnNbaV0hXG5cbiAgICAgICAgICAgIC8vIENoZWNrIGlmIG1vZGlmaWVyIGlzIHNlbnNpdGl2ZSAoc3RhcnRzIHdpdGggJ1snIG9yIGluIG9yZGVyU2Vuc2l0aXZlTW9kaWZpZXJzKVxuICAgICAgICAgICAgY29uc3QgaXNBcmJpdHJhcnkgPSBtb2RpZmllclswXSA9PT0gJ1snXG4gICAgICAgICAgICBjb25zdCBpc09yZGVyU2Vuc2l0aXZlID0gbW9kaWZpZXJXZWlnaHRzLmhhcyhtb2RpZmllcilcblxuICAgICAgICAgICAgaWYgKGlzQXJiaXRyYXJ5IHx8IGlzT3JkZXJTZW5zaXRpdmUpIHtcbiAgICAgICAgICAgICAgICAvLyBTb3J0IGFuZCBmbHVzaCBjdXJyZW50IHNlZ21lbnQgYWxwaGFiZXRpY2FsbHlcbiAgICAgICAgICAgICAgICBpZiAoY3VycmVudFNlZ21lbnQubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgICAgICAgICBjdXJyZW50U2VnbWVudC5zb3J0KClcbiAgICAgICAgICAgICAgICAgICAgcmVzdWx0LnB1c2goLi4uY3VycmVudFNlZ21lbnQpXG4gICAgICAgICAgICAgICAgICAgIGN1cnJlbnRTZWdtZW50ID0gW11cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgcmVzdWx0LnB1c2gobW9kaWZpZXIpXG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIC8vIFJlZ3VsYXIgbW9kaWZpZXIgLSBhZGQgdG8gY3VycmVudCBzZWdtZW50IGZvciBiYXRjaCBzb3J0aW5nXG4gICAgICAgICAgICAgICAgY3VycmVudFNlZ21lbnQucHVzaChtb2RpZmllcilcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFNvcnQgYW5kIGFkZCBhbnkgcmVtYWluaW5nIHNlZ21lbnQgaXRlbXNcbiAgICAgICAgaWYgKGN1cnJlbnRTZWdtZW50Lmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIGN1cnJlbnRTZWdtZW50LnNvcnQoKVxuICAgICAgICAgICAgcmVzdWx0LnB1c2goLi4uY3VycmVudFNlZ21lbnQpXG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gcmVzdWx0XG4gICAgfVxufVxuIiwgImltcG9ydCB7IGNyZWF0ZUNsYXNzR3JvdXBVdGlscyB9IGZyb20gJy4vY2xhc3MtZ3JvdXAtdXRpbHMnXG5pbXBvcnQgeyBjcmVhdGVMcnVDYWNoZSB9IGZyb20gJy4vbHJ1LWNhY2hlJ1xuaW1wb3J0IHsgY3JlYXRlUGFyc2VDbGFzc05hbWUgfSBmcm9tICcuL3BhcnNlLWNsYXNzLW5hbWUnXG5pbXBvcnQgeyBjcmVhdGVTb3J0TW9kaWZpZXJzIH0gZnJvbSAnLi9zb3J0LW1vZGlmaWVycydcbmltcG9ydCB7IEFueUNsYXNzR3JvdXBJZHMsIEFueUNvbmZpZyB9IGZyb20gJy4vdHlwZXMnXG5cbmV4cG9ydCB0eXBlIENvbmZpZ1V0aWxzID0gUmV0dXJuVHlwZTx0eXBlb2YgY3JlYXRlQ29uZmlnVXRpbHM+XG5cbmV4cG9ydCBjb25zdCBjcmVhdGVDb25maWdVdGlscyA9IChjb25maWc6IEFueUNvbmZpZykgPT4gKHtcbiAgICBjYWNoZTogY3JlYXRlTHJ1Q2FjaGU8c3RyaW5nLCBzdHJpbmc+KGNvbmZpZy5jYWNoZVNpemUpLFxuICAgIHBhcnNlQ2xhc3NOYW1lOiBjcmVhdGVQYXJzZUNsYXNzTmFtZShjb25maWcpLFxuICAgIHNvcnRNb2RpZmllcnM6IGNyZWF0ZVNvcnRNb2RpZmllcnMoY29uZmlnKSxcbiAgICBwb3N0Zml4TG9va3VwQ2xhc3NHcm91cElkczogY3JlYXRlUG9zdGZpeExvb2t1cENsYXNzR3JvdXBJZHMoY29uZmlnKSxcbiAgICAuLi5jcmVhdGVDbGFzc0dyb3VwVXRpbHMoY29uZmlnKSxcbn0pXG5cbmNvbnN0IGNyZWF0ZVBvc3RmaXhMb29rdXBDbGFzc0dyb3VwSWRzID0gKGNvbmZpZzogQW55Q29uZmlnKSA9PiB7XG4gICAgY29uc3QgbG9va3VwOiBQYXJ0aWFsPFJlY29yZDxBbnlDbGFzc0dyb3VwSWRzLCB0cnVlPj4gPSBPYmplY3QuY3JlYXRlKG51bGwpXG4gICAgY29uc3QgY2xhc3NHcm91cElkcyA9IGNvbmZpZy5wb3N0Zml4TG9va3VwQ2xhc3NHcm91cHNcblxuICAgIGlmIChjbGFzc0dyb3VwSWRzKSB7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY2xhc3NHcm91cElkcy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgbG9va3VwW2NsYXNzR3JvdXBJZHNbaV0hXSA9IHRydWVcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBsb29rdXBcbn1cbiIsICJpbXBvcnQgeyBDb25maWdVdGlscyB9IGZyb20gJy4vY29uZmlnLXV0aWxzJ1xuaW1wb3J0IHsgSU1QT1JUQU5UX01PRElGSUVSIH0gZnJvbSAnLi9wYXJzZS1jbGFzcy1uYW1lJ1xuXG5jb25zdCBTUExJVF9DTEFTU0VTX1JFR0VYID0gL1xccysvXG5cbmV4cG9ydCBjb25zdCBtZXJnZUNsYXNzTGlzdCA9IChjbGFzc0xpc3Q6IHN0cmluZywgY29uZmlnVXRpbHM6IENvbmZpZ1V0aWxzKSA9PiB7XG4gICAgY29uc3Qge1xuICAgICAgICBwYXJzZUNsYXNzTmFtZSxcbiAgICAgICAgZ2V0Q2xhc3NHcm91cElkLFxuICAgICAgICBnZXRDb25mbGljdGluZ0NsYXNzR3JvdXBJZHMsXG4gICAgICAgIHNvcnRNb2RpZmllcnMsXG4gICAgICAgIHBvc3RmaXhMb29rdXBDbGFzc0dyb3VwSWRzLFxuICAgIH0gPSBjb25maWdVdGlsc1xuXG4gICAgLyoqXG4gICAgICogU2V0IG9mIGNsYXNzR3JvdXBJZHMgaW4gZm9sbG93aW5nIGZvcm1hdDpcbiAgICAgKiBge2ltcG9ydGFudE1vZGlmaWVyfXt2YXJpYW50TW9kaWZpZXJzfXtjbGFzc0dyb3VwSWR9YFxuICAgICAqIEBleGFtcGxlICdmbG9hdCdcbiAgICAgKiBAZXhhbXBsZSAnaG92ZXI6Zm9jdXM6YmctY29sb3InXG4gICAgICogQGV4YW1wbGUgJ21kOiFwcidcbiAgICAgKi9cbiAgICBjb25zdCBjbGFzc0dyb3Vwc0luQ29uZmxpY3Q6IHN0cmluZ1tdID0gW11cbiAgICBjb25zdCBjbGFzc05hbWVzID0gY2xhc3NMaXN0LnRyaW0oKS5zcGxpdChTUExJVF9DTEFTU0VTX1JFR0VYKVxuXG4gICAgbGV0IHJlc3VsdCA9ICcnXG5cbiAgICBmb3IgKGxldCBpbmRleCA9IGNsYXNzTmFtZXMubGVuZ3RoIC0gMTsgaW5kZXggPj0gMDsgaW5kZXggLT0gMSkge1xuICAgICAgICBjb25zdCBvcmlnaW5hbENsYXNzTmFtZSA9IGNsYXNzTmFtZXNbaW5kZXhdIVxuXG4gICAgICAgIGNvbnN0IHtcbiAgICAgICAgICAgIGlzRXh0ZXJuYWwsXG4gICAgICAgICAgICBtb2RpZmllcnMsXG4gICAgICAgICAgICBoYXNJbXBvcnRhbnRNb2RpZmllcixcbiAgICAgICAgICAgIGJhc2VDbGFzc05hbWUsXG4gICAgICAgICAgICBtYXliZVBvc3RmaXhNb2RpZmllclBvc2l0aW9uLFxuICAgICAgICB9ID0gcGFyc2VDbGFzc05hbWUob3JpZ2luYWxDbGFzc05hbWUpXG5cbiAgICAgICAgaWYgKGlzRXh0ZXJuYWwpIHtcbiAgICAgICAgICAgIHJlc3VsdCA9IG9yaWdpbmFsQ2xhc3NOYW1lICsgKHJlc3VsdC5sZW5ndGggPiAwID8gJyAnICsgcmVzdWx0IDogcmVzdWx0KVxuICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGxldCBoYXNQb3N0Zml4TW9kaWZpZXIgPSAhIW1heWJlUG9zdGZpeE1vZGlmaWVyUG9zaXRpb25cbiAgICAgICAgbGV0IGNsYXNzR3JvdXBJZDogUmV0dXJuVHlwZTx0eXBlb2YgZ2V0Q2xhc3NHcm91cElkPlxuXG4gICAgICAgIGlmIChoYXNQb3N0Zml4TW9kaWZpZXIpIHtcbiAgICAgICAgICAgIGNvbnN0IGJhc2VDbGFzc05hbWVXaXRob3V0UG9zdGZpeCA9IGJhc2VDbGFzc05hbWUuc3Vic3RyaW5nKFxuICAgICAgICAgICAgICAgIDAsXG4gICAgICAgICAgICAgICAgbWF5YmVQb3N0Zml4TW9kaWZpZXJQb3NpdGlvbixcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIGNsYXNzR3JvdXBJZCA9IGdldENsYXNzR3JvdXBJZChiYXNlQ2xhc3NOYW1lV2l0aG91dFBvc3RmaXgpXG5cbiAgICAgICAgICAgIGNvbnN0IGNsYXNzR3JvdXBJZFdpdGhQb3N0Zml4ID1cbiAgICAgICAgICAgICAgICBjbGFzc0dyb3VwSWQgJiYgcG9zdGZpeExvb2t1cENsYXNzR3JvdXBJZHNbY2xhc3NHcm91cElkXVxuICAgICAgICAgICAgICAgICAgICA/IGdldENsYXNzR3JvdXBJZChiYXNlQ2xhc3NOYW1lKVxuICAgICAgICAgICAgICAgICAgICA6IHVuZGVmaW5lZFxuICAgICAgICAgICAgaWYgKGNsYXNzR3JvdXBJZFdpdGhQb3N0Zml4ICYmIGNsYXNzR3JvdXBJZFdpdGhQb3N0Zml4ICE9PSBjbGFzc0dyb3VwSWQpIHtcbiAgICAgICAgICAgICAgICBjbGFzc0dyb3VwSWQgPSBjbGFzc0dyb3VwSWRXaXRoUG9zdGZpeFxuICAgICAgICAgICAgICAgIGhhc1Bvc3RmaXhNb2RpZmllciA9IGZhbHNlXG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjbGFzc0dyb3VwSWQgPSBnZXRDbGFzc0dyb3VwSWQoYmFzZUNsYXNzTmFtZSlcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghY2xhc3NHcm91cElkKSB7XG4gICAgICAgICAgICBpZiAoIWhhc1Bvc3RmaXhNb2RpZmllcikge1xuICAgICAgICAgICAgICAgIC8vIE5vdCBhIFRhaWx3aW5kIGNsYXNzXG4gICAgICAgICAgICAgICAgcmVzdWx0ID0gb3JpZ2luYWxDbGFzc05hbWUgKyAocmVzdWx0Lmxlbmd0aCA+IDAgPyAnICcgKyByZXN1bHQgOiByZXN1bHQpXG4gICAgICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY2xhc3NHcm91cElkID0gZ2V0Q2xhc3NHcm91cElkKGJhc2VDbGFzc05hbWUpXG5cbiAgICAgICAgICAgIGlmICghY2xhc3NHcm91cElkKSB7XG4gICAgICAgICAgICAgICAgLy8gTm90IGEgVGFpbHdpbmQgY2xhc3NcbiAgICAgICAgICAgICAgICByZXN1bHQgPSBvcmlnaW5hbENsYXNzTmFtZSArIChyZXN1bHQubGVuZ3RoID4gMCA/ICcgJyArIHJlc3VsdCA6IHJlc3VsdClcbiAgICAgICAgICAgICAgICBjb250aW51ZVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBoYXNQb3N0Zml4TW9kaWZpZXIgPSBmYWxzZVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gRmFzdCBwYXRoOiBza2lwIHNvcnRpbmcgZm9yIGVtcHR5IG9yIHNpbmdsZSBtb2RpZmllclxuICAgICAgICBjb25zdCB2YXJpYW50TW9kaWZpZXIgPVxuICAgICAgICAgICAgbW9kaWZpZXJzLmxlbmd0aCA9PT0gMFxuICAgICAgICAgICAgICAgID8gJydcbiAgICAgICAgICAgICAgICA6IG1vZGlmaWVycy5sZW5ndGggPT09IDFcbiAgICAgICAgICAgICAgICAgID8gbW9kaWZpZXJzWzBdIVxuICAgICAgICAgICAgICAgICAgOiBzb3J0TW9kaWZpZXJzKG1vZGlmaWVycykuam9pbignOicpXG5cbiAgICAgICAgY29uc3QgbW9kaWZpZXJJZCA9IGhhc0ltcG9ydGFudE1vZGlmaWVyXG4gICAgICAgICAgICA/IHZhcmlhbnRNb2RpZmllciArIElNUE9SVEFOVF9NT0RJRklFUlxuICAgICAgICAgICAgOiB2YXJpYW50TW9kaWZpZXJcblxuICAgICAgICBjb25zdCBjbGFzc0lkID0gbW9kaWZpZXJJZCArIGNsYXNzR3JvdXBJZFxuXG4gICAgICAgIGlmIChjbGFzc0dyb3Vwc0luQ29uZmxpY3QuaW5kZXhPZihjbGFzc0lkKSA+IC0xKSB7XG4gICAgICAgICAgICAvLyBUYWlsd2luZCBjbGFzcyBvbWl0dGVkIGR1ZSB0byBjb25mbGljdFxuICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGNsYXNzR3JvdXBzSW5Db25mbGljdC5wdXNoKGNsYXNzSWQpXG5cbiAgICAgICAgY29uc3QgY29uZmxpY3RHcm91cHMgPSBnZXRDb25mbGljdGluZ0NsYXNzR3JvdXBJZHMoY2xhc3NHcm91cElkLCBoYXNQb3N0Zml4TW9kaWZpZXIpXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY29uZmxpY3RHcm91cHMubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgICAgIGNvbnN0IGdyb3VwID0gY29uZmxpY3RHcm91cHNbaV0hXG4gICAgICAgICAgICBjbGFzc0dyb3Vwc0luQ29uZmxpY3QucHVzaChtb2RpZmllcklkICsgZ3JvdXApXG4gICAgICAgIH1cblxuICAgICAgICAvLyBUYWlsd2luZCBjbGFzcyBub3QgaW4gY29uZmxpY3RcbiAgICAgICAgcmVzdWx0ID0gb3JpZ2luYWxDbGFzc05hbWUgKyAocmVzdWx0Lmxlbmd0aCA+IDAgPyAnICcgKyByZXN1bHQgOiByZXN1bHQpXG4gICAgfVxuXG4gICAgcmV0dXJuIHJlc3VsdFxufVxuIiwgIi8qKlxuICogVGhlIGNvZGUgaW4gdGhpcyBmaWxlIGlzIGNvcGllZCBmcm9tIGh0dHBzOi8vZ2l0aHViLmNvbS9sdWtlZWQvY2xzeCBhbmQgbW9kaWZpZWQgdG8gc3VpdCB0aGUgbmVlZHMgb2YgdGFpbHdpbmQtbWVyZ2UgYmV0dGVyLlxuICpcbiAqIFNwZWNpZmljYWxseTpcbiAqIC0gUnVudGltZSBjb2RlIGZyb20gaHR0cHM6Ly9naXRodWIuY29tL2x1a2VlZC9jbHN4L2Jsb2IvdjEuMi4xL3NyYy9pbmRleC5qc1xuICogLSBUeXBlU2NyaXB0IHR5cGVzIGZyb20gaHR0cHM6Ly9naXRodWIuY29tL2x1a2VlZC9jbHN4L2Jsb2IvdjEuMi4xL2Nsc3guZC50c1xuICpcbiAqIE9yaWdpbmFsIGNvZGUgaGFzIE1JVCBsaWNlbnNlOiBDb3B5cmlnaHQgKGMpIEx1a2UgRWR3YXJkcyA8bHVrZS5lZHdhcmRzMDVAZ21haWwuY29tPiAobHVrZWVkLmNvbSlcbiAqL1xuXG5leHBvcnQgdHlwZSBDbGFzc05hbWVWYWx1ZSA9IENsYXNzTmFtZUFycmF5IHwgc3RyaW5nIHwgbnVsbCB8IHVuZGVmaW5lZCB8IDAgfCAwbiB8IGZhbHNlXG50eXBlIENsYXNzTmFtZUFycmF5ID0gcmVhZG9ubHkgQ2xhc3NOYW1lVmFsdWVbXVxuXG5leHBvcnQgY29uc3QgdHdKb2luID0gKC4uLmNsYXNzTGlzdHM6IENsYXNzTmFtZVZhbHVlW10pOiBzdHJpbmcgPT4ge1xuICAgIGxldCBpbmRleCA9IDBcbiAgICBsZXQgYXJndW1lbnQ6IENsYXNzTmFtZVZhbHVlXG4gICAgbGV0IHJlc29sdmVkVmFsdWU6IHN0cmluZ1xuICAgIGxldCBzdHJpbmcgPSAnJ1xuXG4gICAgd2hpbGUgKGluZGV4IDwgY2xhc3NMaXN0cy5sZW5ndGgpIHtcbiAgICAgICAgaWYgKChhcmd1bWVudCA9IGNsYXNzTGlzdHNbaW5kZXgrK10pKSB7XG4gICAgICAgICAgICBpZiAoKHJlc29sdmVkVmFsdWUgPSB0b1ZhbHVlKGFyZ3VtZW50KSkpIHtcbiAgICAgICAgICAgICAgICBzdHJpbmcgJiYgKHN0cmluZyArPSAnICcpXG4gICAgICAgICAgICAgICAgc3RyaW5nICs9IHJlc29sdmVkVmFsdWVcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gc3RyaW5nXG59XG5cbmNvbnN0IHRvVmFsdWUgPSAobWl4OiBDbGFzc05hbWVBcnJheSB8IHN0cmluZyk6IHN0cmluZyA9PiB7XG4gICAgLy8gRmFzdCBwYXRoIGZvciBzdHJpbmdzXG4gICAgaWYgKHR5cGVvZiBtaXggPT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHJldHVybiBtaXhcbiAgICB9XG5cbiAgICBsZXQgcmVzb2x2ZWRWYWx1ZTogc3RyaW5nXG4gICAgbGV0IHN0cmluZyA9ICcnXG5cbiAgICBmb3IgKGxldCBrID0gMDsgayA8IG1peC5sZW5ndGg7IGsrKykge1xuICAgICAgICBpZiAobWl4W2tdKSB7XG4gICAgICAgICAgICBpZiAoKHJlc29sdmVkVmFsdWUgPSB0b1ZhbHVlKG1peFtrXSBhcyBDbGFzc05hbWVBcnJheSB8IHN0cmluZykpKSB7XG4gICAgICAgICAgICAgICAgc3RyaW5nICYmIChzdHJpbmcgKz0gJyAnKVxuICAgICAgICAgICAgICAgIHN0cmluZyArPSByZXNvbHZlZFZhbHVlXG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gc3RyaW5nXG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQ29uZmlnVXRpbHMgfSBmcm9tICcuL2NvbmZpZy11dGlscydcbmltcG9ydCB7IG1lcmdlQ2xhc3NMaXN0IH0gZnJvbSAnLi9tZXJnZS1jbGFzc2xpc3QnXG5pbXBvcnQgeyBDbGFzc05hbWVWYWx1ZSwgdHdKb2luIH0gZnJvbSAnLi90dy1qb2luJ1xuaW1wb3J0IHsgQW55Q29uZmlnIH0gZnJvbSAnLi90eXBlcydcblxudHlwZSBDcmVhdGVDb25maWdGaXJzdCA9ICgpID0+IEFueUNvbmZpZ1xudHlwZSBDcmVhdGVDb25maWdTdWJzZXF1ZW50ID0gKGNvbmZpZzogQW55Q29uZmlnKSA9PiBBbnlDb25maWdcbnR5cGUgVGFpbHdpbmRNZXJnZSA9ICguLi5jbGFzc0xpc3RzOiBDbGFzc05hbWVWYWx1ZVtdKSA9PiBzdHJpbmdcbnR5cGUgQ29uZmlnVXRpbHMgPSBSZXR1cm5UeXBlPHR5cGVvZiBjcmVhdGVDb25maWdVdGlscz5cblxuZXhwb3J0IGNvbnN0IGNyZWF0ZVRhaWx3aW5kTWVyZ2UgPSAoXG4gICAgY3JlYXRlQ29uZmlnRmlyc3Q6IENyZWF0ZUNvbmZpZ0ZpcnN0LFxuICAgIC4uLmNyZWF0ZUNvbmZpZ1Jlc3Q6IENyZWF0ZUNvbmZpZ1N1YnNlcXVlbnRbXVxuKTogVGFpbHdpbmRNZXJnZSA9PiB7XG4gICAgbGV0IGNvbmZpZ1V0aWxzOiBDb25maWdVdGlsc1xuICAgIGxldCBjYWNoZUdldDogQ29uZmlnVXRpbHNbJ2NhY2hlJ11bJ2dldCddXG4gICAgbGV0IGNhY2hlU2V0OiBDb25maWdVdGlsc1snY2FjaGUnXVsnc2V0J11cbiAgICBsZXQgZnVuY3Rpb25Ub0NhbGw6IChjbGFzc0xpc3Q6IHN0cmluZykgPT4gc3RyaW5nXG5cbiAgICBjb25zdCBpbml0VGFpbHdpbmRNZXJnZSA9IChjbGFzc0xpc3Q6IHN0cmluZykgPT4ge1xuICAgICAgICBjb25zdCBjb25maWcgPSBjcmVhdGVDb25maWdSZXN0LnJlZHVjZShcbiAgICAgICAgICAgIChwcmV2aW91c0NvbmZpZywgY3JlYXRlQ29uZmlnQ3VycmVudCkgPT4gY3JlYXRlQ29uZmlnQ3VycmVudChwcmV2aW91c0NvbmZpZyksXG4gICAgICAgICAgICBjcmVhdGVDb25maWdGaXJzdCgpIGFzIEFueUNvbmZpZyxcbiAgICAgICAgKVxuXG4gICAgICAgIGNvbmZpZ1V0aWxzID0gY3JlYXRlQ29uZmlnVXRpbHMoY29uZmlnKVxuICAgICAgICBjYWNoZUdldCA9IGNvbmZpZ1V0aWxzLmNhY2hlLmdldFxuICAgICAgICBjYWNoZVNldCA9IGNvbmZpZ1V0aWxzLmNhY2hlLnNldFxuICAgICAgICBmdW5jdGlvblRvQ2FsbCA9IHRhaWx3aW5kTWVyZ2VcblxuICAgICAgICByZXR1cm4gdGFpbHdpbmRNZXJnZShjbGFzc0xpc3QpXG4gICAgfVxuXG4gICAgY29uc3QgdGFpbHdpbmRNZXJnZSA9IChjbGFzc0xpc3Q6IHN0cmluZykgPT4ge1xuICAgICAgICBjb25zdCBjYWNoZWRSZXN1bHQgPSBjYWNoZUdldChjbGFzc0xpc3QpXG5cbiAgICAgICAgaWYgKGNhY2hlZFJlc3VsdCkge1xuICAgICAgICAgICAgcmV0dXJuIGNhY2hlZFJlc3VsdFxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgcmVzdWx0ID0gbWVyZ2VDbGFzc0xpc3QoY2xhc3NMaXN0LCBjb25maWdVdGlscylcbiAgICAgICAgY2FjaGVTZXQoY2xhc3NMaXN0LCByZXN1bHQpXG5cbiAgICAgICAgcmV0dXJuIHJlc3VsdFxuICAgIH1cblxuICAgIGZ1bmN0aW9uVG9DYWxsID0gaW5pdFRhaWx3aW5kTWVyZ2VcblxuICAgIHJldHVybiAoLi4uYXJnczogQ2xhc3NOYW1lVmFsdWVbXSkgPT4gZnVuY3Rpb25Ub0NhbGwodHdKb2luKC4uLmFyZ3MpKVxufVxuIiwgImltcG9ydCB7IERlZmF1bHRUaGVtZUdyb3VwSWRzLCBOb0luZmVyLCBUaGVtZUdldHRlciwgVGhlbWVPYmplY3QgfSBmcm9tICcuL3R5cGVzJ1xuXG5jb25zdCBmYWxsYmFja1RoZW1lQXJyOiBUaGVtZU9iamVjdDxEZWZhdWx0VGhlbWVHcm91cElkcz5bRGVmYXVsdFRoZW1lR3JvdXBJZHNdID0gW11cblxuZXhwb3J0IGNvbnN0IGZyb21UaGVtZSA9IDxcbiAgICBBZGRpdGlvbmFsVGhlbWVHcm91cElkcyBleHRlbmRzIHN0cmluZyA9IG5ldmVyLFxuICAgIERlZmF1bHRUaGVtZUdyb3VwSWRzSW5uZXIgZXh0ZW5kcyBzdHJpbmcgPSBEZWZhdWx0VGhlbWVHcm91cElkcyxcbj4oXG4gICAga2V5OiBOb0luZmVyPERlZmF1bHRUaGVtZUdyb3VwSWRzSW5uZXIgfCBBZGRpdGlvbmFsVGhlbWVHcm91cElkcz4sXG4pOiBUaGVtZUdldHRlciA9PiB7XG4gICAgY29uc3QgdGhlbWVHZXR0ZXIgPSAodGhlbWU6IFRoZW1lT2JqZWN0PERlZmF1bHRUaGVtZUdyb3VwSWRzSW5uZXIgfCBBZGRpdGlvbmFsVGhlbWVHcm91cElkcz4pID0+XG4gICAgICAgIHRoZW1lW2tleV0gfHwgZmFsbGJhY2tUaGVtZUFyclxuXG4gICAgdGhlbWVHZXR0ZXIuaXNUaGVtZUdldHRlciA9IHRydWUgYXMgY29uc3RcbiAgICB0aGVtZUdldHRlci50aGVtZUtleSA9IGtleVxuXG4gICAgcmV0dXJuIHRoZW1lR2V0dGVyXG59XG4iLCAiY29uc3QgYXJiaXRyYXJ5VmFsdWVSZWdleCA9IC9eXFxbKD86KFxcd1tcXHctXSopOik/KC4rKVxcXSQvaVxuY29uc3QgYXJiaXRyYXJ5VmFyaWFibGVSZWdleCA9IC9eXFwoKD86KFxcd1tcXHctXSopOik/KC4rKVxcKSQvaVxuY29uc3QgZnJhY3Rpb25SZWdleCA9IC9eXFxkKyg/OlxcLlxcZCspP1xcL1xcZCsoPzpcXC5cXGQrKT8kL1xuY29uc3QgdHNoaXJ0VW5pdFJlZ2V4ID0gL14oXFxkKyhcXC5cXGQrKT8pPyh4c3xzbXxtZHxsZ3x4bCkkL1xuLy8gSW5jbHVkZXMgVGFpbHdpbmQncyBgLS1zcGFjaW5nKClgIGJlY2F1c2UgVGFpbHdpbmQgcmVzb2x2ZXMgaXQgdG8gYGNhbGModmFyKC0tc3BhY2luZykgKiBuKWAgYmVmb3JlIGRldGVjdGluZyB0aGUgdmFsdWUncyB0eXBlLiBPbmx5IGEgdmFsdWUgc3RhcnRpbmcgd2l0aCBpdCBjb3VudHM6IFRhaWx3aW5kIHRyZWF0cyBhbiBleHByZXNzaW9uIGxpa2UgYC0xKi0tc3BhY2luZyg0KWAgb3V0c2lkZSBvZiBgY2FsYygpYCBhcyBhIGNvbG9yLlxuY29uc3QgbGVuZ3RoVW5pdFJlZ2V4ID1cbiAgICAvXFxkKyglfHB4fHI/ZW18W3NkbF0/dihbaHdpYl18bWlufG1heCl8cHR8cGN8aW58Y218bW18UXxjYXB8Y2h8ZXh8cj9saHxjcSh3fGh8aXxifG1pbnxtYXgpKXxcXGIoY2FsY3xtaW58bWF4fGNsYW1wKVxcKC4rXFwpfF4tLXNwYWNpbmdcXCguK1xcKXxeMCQvXG5jb25zdCBmb250UmVsYXRpdmVMZW5ndGhSZWdleCA9IC9eWystXT8oPzpcXGQqXFwuKT9cXGQrKD86W2VFXVsrLV0/XFxkKyk/KD86cj9pY3xyKD86Y2FwfGNofGV4KSkkL1xuLy8gQ2FzZS1pbnNlbnNpdGl2ZSBiZWNhdXNlIENTUyBmdW5jdGlvbiBuYW1lcyBhcmUsIGFuZCBpbmNsdWRlcyBUYWlsd2luZCdzIGAtLWFscGhhKClgIGJlY2F1c2UgaXQgcmVzb2x2ZXMgdG8gYSBjb2xvci5cbmNvbnN0IGNvbG9yRnVuY3Rpb25SZWdleCA9XG4gICAgL14ocmdiYT98aHNsYT98aHdifChvayk/KGxhYnxsY2gpfGNvbG9yLW1peHxjb2xvcnxsaWdodC1kYXJrfGNvbnRyYXN0LWNvbG9yfGRldmljZS1jbXlrfC0tYWxwaGEpXFwoLitcXCkkL2lcbmNvbnN0IG1hc2tQb3NpdGlvblJlZ2V4ID1cbiAgICAvXig/Ol8qWystXT8oPzpcXGR8XFwuXFxkKXxbXFx3LV0rXFwofF8qKD86aW5oZXJpdHxpbml0aWFsfHJldmVydCg/Oi1sYXllcik/fHVuc2V0KV8qJCkvaVxuLy8gU2hhZG93IGFsd2F5cyBiZWdpbnMgd2l0aCB4IGFuZCB5IG9mZnNldCBzZXBhcmF0ZWQgYnkgdW5kZXJzY29yZSBvcHRpb25hbGx5IHByZXBlbmRlZCBieSBpbnNldFxuY29uc3Qgc2hhZG93UmVnZXggPSAvXihpbnNldF8pPy0/KChcXGQrKT9cXC4/KFxcZCspW2Etel0rfDApXy0/KChcXGQrKT9cXC4/KFxcZCspW2Etel0rfDApL1xuY29uc3QgaW1hZ2VSZWdleCA9XG4gICAgL14odXJsfGltYWdlfGltYWdlLXNldHxjcm9zcy1mYWRlfGVsZW1lbnR8KHJlcGVhdGluZy0pPyhsaW5lYXJ8cmFkaWFsfGNvbmljKS1ncmFkaWVudClcXCguK1xcKSQvXG5cbmV4cG9ydCBjb25zdCBpc0ZyYWN0aW9uID0gKHZhbHVlOiBzdHJpbmcpID0+IGZyYWN0aW9uUmVnZXgudGVzdCh2YWx1ZSlcblxuZXhwb3J0IGNvbnN0IGlzTnVtYmVyID0gKHZhbHVlOiBzdHJpbmcpID0+ICEhdmFsdWUgJiYgIU51bWJlci5pc05hTihOdW1iZXIodmFsdWUpKVxuXG5leHBvcnQgY29uc3QgaXNJbnRlZ2VyID0gKHZhbHVlOiBzdHJpbmcpID0+ICEhdmFsdWUgJiYgTnVtYmVyLmlzSW50ZWdlcihOdW1iZXIodmFsdWUpKVxuXG5leHBvcnQgY29uc3QgaXNQZXJjZW50ID0gKHZhbHVlOiBzdHJpbmcpID0+IHZhbHVlLmVuZHNXaXRoKCclJykgJiYgaXNOdW1iZXIodmFsdWUuc2xpY2UoMCwgLTEpKVxuXG5leHBvcnQgY29uc3QgaXNUc2hpcnRTaXplID0gKHZhbHVlOiBzdHJpbmcpID0+IHRzaGlydFVuaXRSZWdleC50ZXN0KHZhbHVlKVxuXG5leHBvcnQgY29uc3QgaXNBbnkgPSAoKSA9PiB0cnVlXG5cbmNvbnN0IGlzTGVuZ3RoT25seSA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIC8vIGBjb2xvckZ1bmN0aW9uUmVnZXhgIGNoZWNrIGlzIG5lY2Vzc2FyeSBiZWNhdXNlIGNvbG9yIGZ1bmN0aW9ucyBjYW4gaGF2ZSBwZXJjZW50YWdlcyBpbiB0aGVtIHdoaWNoIHdoaWNoIHdvdWxkIGJlIGluY29ycmVjdGx5IGNsYXNzaWZpZWQgYXMgbGVuZ3Rocy5cbiAgICAvLyBGb3IgZXhhbXBsZSwgYGhzbCgwIDAlIDAlKWAgd291bGQgYmUgY2xhc3NpZmllZCBhcyBhIGxlbmd0aCB3aXRob3V0IHRoaXMgY2hlY2suXG4gICAgLy8gSSBjb3VsZCBhbHNvIHVzZSBsb29rYmVoaW5kIGFzc2VydGlvbiBpbiBgbGVuZ3RoVW5pdFJlZ2V4YCBidXQgdGhhdCBpc24ndCBzdXBwb3J0ZWQgd2lkZWx5IGVub3VnaC5cbiAgICAobGVuZ3RoVW5pdFJlZ2V4LnRlc3QodmFsdWUpIHx8IGZvbnRSZWxhdGl2ZUxlbmd0aFJlZ2V4LnRlc3QodmFsdWUpKSAmJlxuICAgICFjb2xvckZ1bmN0aW9uUmVnZXgudGVzdCh2YWx1ZSlcblxuY29uc3QgaXNNYXNrUG9zaXRpb24gPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICAvLyBNYXNrIHN0b3BzIGRlZmF1bHQgdG8gcG9zaXRpb25zIGZvciB2YXJpYWJsZXMgYW5kIG5vbi1jb2xvciBDU1MgZnVuY3Rpb25zLCBpbmNsdWRpbmcgYW5nbGVzLCBzbyBjb2xvciBmdW5jdGlvbnMgbmVlZCB0byBiZSBleGNsdWRlZCBleHBsaWNpdGx5LlxuICAgIG1hc2tQb3NpdGlvblJlZ2V4LnRlc3QodmFsdWUpICYmICFjb2xvckZ1bmN0aW9uUmVnZXgudGVzdCh2YWx1ZSlcblxuY29uc3QgaXNOZXZlciA9ICgpID0+IGZhbHNlXG5cbmNvbnN0IGlzU2hhZG93ID0gKHZhbHVlOiBzdHJpbmcpID0+IHNoYWRvd1JlZ2V4LnRlc3QodmFsdWUpXG5cbmNvbnN0IGlzSW1hZ2UgPSAodmFsdWU6IHN0cmluZykgPT4gaW1hZ2VSZWdleC50ZXN0KHZhbHVlKVxuXG5leHBvcnQgY29uc3QgaXNBbnlOb25BcmJpdHJhcnkgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICAhaXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSkgJiYgIWlzQXJiaXRyYXJ5VmFyaWFibGUodmFsdWUpXG5cbmV4cG9ydCBjb25zdCBpc05hbWVkQ29udGFpbmVyUXVlcnkgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICB2YWx1ZS5zdGFydHNXaXRoKCdAY29udGFpbmVyJykgJiZcbiAgICAoKHZhbHVlWzEwXSA9PT0gJy8nICYmIHZhbHVlWzExXSAhPT0gdW5kZWZpbmVkKSB8fFxuICAgICAgICAodmFsdWVbMTFdID09PSAncycgJiYgdmFsdWVbMTZdICE9PSB1bmRlZmluZWQgJiYgdmFsdWUuc3RhcnRzV2l0aCgnLXNpemUvJywgMTApKSB8fFxuICAgICAgICAodmFsdWVbMTFdID09PSAnbicgJiYgdmFsdWVbMThdICE9PSB1bmRlZmluZWQgJiYgdmFsdWUuc3RhcnRzV2l0aCgnLW5vcm1hbC8nLCAxMCkpKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlTaXplID0gKHZhbHVlOiBzdHJpbmcpID0+IGdldElzQXJiaXRyYXJ5VmFsdWUodmFsdWUsIGlzTGFiZWxTaXplLCBpc05ldmVyKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYWx1ZSA9ICh2YWx1ZTogc3RyaW5nKSA9PiBhcmJpdHJhcnlWYWx1ZVJlZ2V4LnRlc3QodmFsdWUpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeUxlbmd0aCA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFsdWUodmFsdWUsIGlzTGFiZWxMZW5ndGgsIGlzTGVuZ3RoT25seSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5TWFza1Bvc2l0aW9uID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSwgaXNMYWJlbE1hc2tQb3NpdGlvbiwgaXNNYXNrUG9zaXRpb24pXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeU51bWJlciA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFsdWUodmFsdWUsIGlzTGFiZWxOdW1iZXIsIGlzTnVtYmVyKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlXZWlnaHQgPSAodmFsdWU6IHN0cmluZykgPT4gZ2V0SXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSwgaXNMYWJlbFdlaWdodCwgaXNBbnkpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeUZhbWlseU5hbWUgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhbHVlKHZhbHVlLCBpc0xhYmVsRmFtaWx5TmFtZSwgaXNOZXZlcilcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5UG9zaXRpb24gPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhbHVlKHZhbHVlLCBpc0xhYmVsUG9zaXRpb24sIGlzTmV2ZXIpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeUltYWdlID0gKHZhbHVlOiBzdHJpbmcpID0+IGdldElzQXJiaXRyYXJ5VmFsdWUodmFsdWUsIGlzTGFiZWxJbWFnZSwgaXNJbWFnZSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5U2hhZG93ID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSwgaXNMYWJlbFNoYWRvdywgaXNTaGFkb3cpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhcmlhYmxlID0gKHZhbHVlOiBzdHJpbmcpID0+IGFyYml0cmFyeVZhcmlhYmxlUmVnZXgudGVzdCh2YWx1ZSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5VmFyaWFibGVMZW5ndGggPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhcmlhYmxlKHZhbHVlLCBpc0xhYmVsTGVuZ3RoKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYXJpYWJsZU1hc2tQb3NpdGlvbiA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFyaWFibGUodmFsdWUsIGlzTGFiZWxNYXNrUG9zaXRpb24sIHRydWUpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhcmlhYmxlRmFtaWx5TmFtZSA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFyaWFibGUodmFsdWUsIGlzTGFiZWxGYW1pbHlOYW1lKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYXJpYWJsZVBvc2l0aW9uID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYXJpYWJsZSh2YWx1ZSwgaXNMYWJlbFBvc2l0aW9uKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYXJpYWJsZVNpemUgPSAodmFsdWU6IHN0cmluZykgPT4gZ2V0SXNBcmJpdHJhcnlWYXJpYWJsZSh2YWx1ZSwgaXNMYWJlbFNpemUpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhcmlhYmxlSW1hZ2UgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhcmlhYmxlKHZhbHVlLCBpc0xhYmVsSW1hZ2UpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhcmlhYmxlU2hhZG93ID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYXJpYWJsZSh2YWx1ZSwgaXNMYWJlbFNoYWRvdywgdHJ1ZSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5VmFyaWFibGVXZWlnaHQgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhcmlhYmxlKHZhbHVlLCBpc0xhYmVsV2VpZ2h0LCB0cnVlKVxuXG4vLyBIZWxwZXJzXG5cbmNvbnN0IGdldElzQXJiaXRyYXJ5VmFsdWUgPSAoXG4gICAgdmFsdWU6IHN0cmluZyxcbiAgICB0ZXN0TGFiZWw6IChsYWJlbDogc3RyaW5nKSA9PiBib29sZWFuLFxuICAgIHRlc3RWYWx1ZTogKHZhbHVlOiBzdHJpbmcpID0+IGJvb2xlYW4sXG4pID0+IHtcbiAgICBjb25zdCByZXN1bHQgPSBhcmJpdHJhcnlWYWx1ZVJlZ2V4LmV4ZWModmFsdWUpXG5cbiAgICBpZiAocmVzdWx0KSB7XG4gICAgICAgIGlmIChyZXN1bHRbMV0pIHtcbiAgICAgICAgICAgIHJldHVybiB0ZXN0TGFiZWwocmVzdWx0WzFdKVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHRlc3RWYWx1ZShyZXN1bHRbMl0hKVxuICAgIH1cblxuICAgIHJldHVybiBmYWxzZVxufVxuXG5jb25zdCBnZXRJc0FyYml0cmFyeVZhcmlhYmxlID0gKFxuICAgIHZhbHVlOiBzdHJpbmcsXG4gICAgdGVzdExhYmVsOiAobGFiZWw6IHN0cmluZykgPT4gYm9vbGVhbixcbiAgICBzaG91bGRNYXRjaE5vTGFiZWwgPSBmYWxzZSxcbikgPT4ge1xuICAgIGNvbnN0IHJlc3VsdCA9IGFyYml0cmFyeVZhcmlhYmxlUmVnZXguZXhlYyh2YWx1ZSlcblxuICAgIGlmIChyZXN1bHQpIHtcbiAgICAgICAgaWYgKHJlc3VsdFsxXSkge1xuICAgICAgICAgICAgcmV0dXJuIHRlc3RMYWJlbChyZXN1bHRbMV0pXG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHNob3VsZE1hdGNoTm9MYWJlbFxuICAgIH1cblxuICAgIHJldHVybiBmYWxzZVxufVxuXG4vLyBMYWJlbHNcblxuY29uc3QgaXNMYWJlbFBvc2l0aW9uID0gKGxhYmVsOiBzdHJpbmcpID0+IGxhYmVsID09PSAncG9zaXRpb24nIHx8IGxhYmVsID09PSAncGVyY2VudGFnZSdcblxuY29uc3QgaXNMYWJlbEltYWdlID0gKGxhYmVsOiBzdHJpbmcpID0+IGxhYmVsID09PSAnaW1hZ2UnIHx8IGxhYmVsID09PSAndXJsJ1xuXG5jb25zdCBpc0xhYmVsU2l6ZSA9IChsYWJlbDogc3RyaW5nKSA9PiBsYWJlbCA9PT0gJ2xlbmd0aCcgfHwgbGFiZWwgPT09ICdzaXplJyB8fCBsYWJlbCA9PT0gJ2JnLXNpemUnXG5cbmNvbnN0IGlzTGFiZWxMZW5ndGggPSAobGFiZWw6IHN0cmluZykgPT4gbGFiZWwgPT09ICdsZW5ndGgnXG5cbmNvbnN0IGlzTGFiZWxNYXNrUG9zaXRpb24gPSAobGFiZWw6IHN0cmluZykgPT4gbGFiZWwgIT09ICdjb2xvcidcblxuY29uc3QgaXNMYWJlbE51bWJlciA9IChsYWJlbDogc3RyaW5nKSA9PiBsYWJlbCA9PT0gJ251bWJlcidcblxuY29uc3QgaXNMYWJlbEZhbWlseU5hbWUgPSAobGFiZWw6IHN0cmluZykgPT4gbGFiZWwgPT09ICdmYW1pbHktbmFtZSdcblxuY29uc3QgaXNMYWJlbFdlaWdodCA9IChsYWJlbDogc3RyaW5nKSA9PiBsYWJlbCA9PT0gJ251bWJlcicgfHwgbGFiZWwgPT09ICd3ZWlnaHQnXG5cbmNvbnN0IGlzTGFiZWxTaGFkb3cgPSAobGFiZWw6IHN0cmluZykgPT4gbGFiZWwgPT09ICdzaGFkb3cnXG4iLCAiaW1wb3J0IHsgZnJvbVRoZW1lIH0gZnJvbSAnLi9mcm9tLXRoZW1lJ1xuaW1wb3J0IHsgQ29uZmlnLCBEZWZhdWx0Q2xhc3NHcm91cElkcywgRGVmYXVsdFRoZW1lR3JvdXBJZHMgfSBmcm9tICcuL3R5cGVzJ1xuaW1wb3J0IHtcbiAgICBpc0FueSxcbiAgICBpc0FueU5vbkFyYml0cmFyeSxcbiAgICBpc0FyYml0cmFyeUZhbWlseU5hbWUsXG4gICAgaXNBcmJpdHJhcnlJbWFnZSxcbiAgICBpc0FyYml0cmFyeUxlbmd0aCxcbiAgICBpc0FyYml0cmFyeU1hc2tQb3NpdGlvbixcbiAgICBpc0FyYml0cmFyeU51bWJlcixcbiAgICBpc0FyYml0cmFyeVBvc2l0aW9uLFxuICAgIGlzQXJiaXRyYXJ5U2hhZG93LFxuICAgIGlzQXJiaXRyYXJ5U2l6ZSxcbiAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgaXNBcmJpdHJhcnlWYXJpYWJsZUZhbWlseU5hbWUsXG4gICAgaXNBcmJpdHJhcnlWYXJpYWJsZUltYWdlLFxuICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVMZW5ndGgsXG4gICAgaXNBcmJpdHJhcnlWYXJpYWJsZU1hc2tQb3NpdGlvbixcbiAgICBpc0FyYml0cmFyeVZhcmlhYmxlUG9zaXRpb24sXG4gICAgaXNBcmJpdHJhcnlWYXJpYWJsZVNoYWRvdyxcbiAgICBpc0FyYml0cmFyeVZhcmlhYmxlU2l6ZSxcbiAgICBpc0FyYml0cmFyeVZhcmlhYmxlV2VpZ2h0LFxuICAgIGlzQXJiaXRyYXJ5V2VpZ2h0LFxuICAgIGlzRnJhY3Rpb24sXG4gICAgaXNJbnRlZ2VyLFxuICAgIGlzTmFtZWRDb250YWluZXJRdWVyeSxcbiAgICBpc051bWJlcixcbiAgICBpc1BlcmNlbnQsXG4gICAgaXNUc2hpcnRTaXplLFxufSBmcm9tICcuL3ZhbGlkYXRvcnMnXG5cbmV4cG9ydCBjb25zdCBnZXREZWZhdWx0Q29uZmlnID0gKCkgPT4ge1xuICAgIC8qKlxuICAgICAqIFRoZW1lIGdldHRlcnMgZm9yIHRoZW1lIHZhcmlhYmxlIG5hbWVzcGFjZXNcbiAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGhlbWUjdGhlbWUtdmFyaWFibGUtbmFtZXNwYWNlc1xuICAgICAqL1xuICAgIC8qKiovXG5cbiAgICBjb25zdCB0aGVtZUNvbG9yID0gZnJvbVRoZW1lKCdjb2xvcicpXG4gICAgY29uc3QgdGhlbWVGb250ID0gZnJvbVRoZW1lKCdmb250JylcbiAgICBjb25zdCB0aGVtZVRleHQgPSBmcm9tVGhlbWUoJ3RleHQnKVxuICAgIGNvbnN0IHRoZW1lRm9udFdlaWdodCA9IGZyb21UaGVtZSgnZm9udC13ZWlnaHQnKVxuICAgIGNvbnN0IHRoZW1lVHJhY2tpbmcgPSBmcm9tVGhlbWUoJ3RyYWNraW5nJylcbiAgICBjb25zdCB0aGVtZUxlYWRpbmcgPSBmcm9tVGhlbWUoJ2xlYWRpbmcnKVxuICAgIGNvbnN0IHRoZW1lQnJlYWtwb2ludCA9IGZyb21UaGVtZSgnYnJlYWtwb2ludCcpXG4gICAgY29uc3QgdGhlbWVDb250YWluZXIgPSBmcm9tVGhlbWUoJ2NvbnRhaW5lcicpXG4gICAgY29uc3QgdGhlbWVTcGFjaW5nID0gZnJvbVRoZW1lKCdzcGFjaW5nJylcbiAgICBjb25zdCB0aGVtZVJhZGl1cyA9IGZyb21UaGVtZSgncmFkaXVzJylcbiAgICBjb25zdCB0aGVtZVNoYWRvdyA9IGZyb21UaGVtZSgnc2hhZG93JylcbiAgICBjb25zdCB0aGVtZUluc2V0U2hhZG93ID0gZnJvbVRoZW1lKCdpbnNldC1zaGFkb3cnKVxuICAgIGNvbnN0IHRoZW1lVGV4dFNoYWRvdyA9IGZyb21UaGVtZSgndGV4dC1zaGFkb3cnKVxuICAgIGNvbnN0IHRoZW1lRHJvcFNoYWRvdyA9IGZyb21UaGVtZSgnZHJvcC1zaGFkb3cnKVxuICAgIGNvbnN0IHRoZW1lQmx1ciA9IGZyb21UaGVtZSgnYmx1cicpXG4gICAgY29uc3QgdGhlbWVQZXJzcGVjdGl2ZSA9IGZyb21UaGVtZSgncGVyc3BlY3RpdmUnKVxuICAgIGNvbnN0IHRoZW1lQXNwZWN0ID0gZnJvbVRoZW1lKCdhc3BlY3QnKVxuICAgIGNvbnN0IHRoZW1lRWFzZSA9IGZyb21UaGVtZSgnZWFzZScpXG4gICAgY29uc3QgdGhlbWVBbmltYXRlID0gZnJvbVRoZW1lKCdhbmltYXRlJylcblxuICAgIC8qKlxuICAgICAqIEhlbHBlcnMgdG8gYXZvaWQgcmVwZWF0aW5nIHRoZSBzYW1lIHNjYWxlc1xuICAgICAqXG4gICAgICogV2UgdXNlIGZ1bmN0aW9ucyB0aGF0IGNyZWF0ZSBhIG5ldyBhcnJheSBldmVyeSB0aW1lIHRoZXkncmUgY2FsbGVkIGluc3RlYWQgb2Ygc3RhdGljIGFycmF5cy5cbiAgICAgKiBUaGlzIGVuc3VyZXMgdGhhdCB1c2VycyB3aG8gbW9kaWZ5IGFueSBzY2FsZSBieSBtdXRhdGluZyB0aGUgYXJyYXkgKGUuZy4gd2l0aCBgYXJyYXkucHVzaChlbGVtZW50KWApIGRvbid0IGFjY2lkZW50YWxseSBtdXRhdGUgYXJyYXlzIGluIG90aGVyIHBhcnRzIG9mIHRoZSBjb25maWcuXG4gICAgICovXG4gICAgLyoqKi9cblxuICAgIGNvbnN0IHNjYWxlQnJlYWsgPSAoKSA9PlxuICAgICAgICBbJ2F1dG8nLCAnYXZvaWQnLCAnYWxsJywgJ2F2b2lkLXBhZ2UnLCAncGFnZScsICdsZWZ0JywgJ3JpZ2h0JywgJ2NvbHVtbiddIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVQb3NpdGlvbiA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgICdjZW50ZXInLFxuICAgICAgICAgICAgJ3RvcCcsXG4gICAgICAgICAgICAnYm90dG9tJyxcbiAgICAgICAgICAgICdsZWZ0JyxcbiAgICAgICAgICAgICdyaWdodCcsXG4gICAgICAgICAgICAndG9wLWxlZnQnLFxuICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMS4wLCBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzE3Mzc4XG4gICAgICAgICAgICAnbGVmdC10b3AnLFxuICAgICAgICAgICAgJ3RvcC1yaWdodCcsXG4gICAgICAgICAgICAvLyBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4xLjAsIHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTczNzhcbiAgICAgICAgICAgICdyaWdodC10b3AnLFxuICAgICAgICAgICAgJ2JvdHRvbS1yaWdodCcsXG4gICAgICAgICAgICAvLyBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4xLjAsIHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTczNzhcbiAgICAgICAgICAgICdyaWdodC1ib3R0b20nLFxuICAgICAgICAgICAgJ2JvdHRvbS1sZWZ0JyxcbiAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjEuMCwgc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xNzM3OFxuICAgICAgICAgICAgJ2xlZnQtYm90dG9tJyxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlUG9zaXRpb25XaXRoQXJiaXRyYXJ5ID0gKCkgPT5cbiAgICAgICAgWy4uLnNjYWxlUG9zaXRpb24oKSwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZU92ZXJmbG93ID0gKCkgPT4gWydhdXRvJywgJ2hpZGRlbicsICdjbGlwJywgJ3Zpc2libGUnLCAnc2Nyb2xsJ10gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZU92ZXJzY3JvbGwgPSAoKSA9PiBbJ2F1dG8nLCAnY29udGFpbicsICdub25lJ10gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZyA9ICgpID0+XG4gICAgICAgIFtpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlLCB0aGVtZVNwYWNpbmddIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVJbnNldCA9ICgpID0+IFtpc0ZyYWN0aW9uLCAnZnVsbCcsICdhdXRvJywgLi4uc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUdyaWRUZW1wbGF0ZUNvbHNSb3dzID0gKCkgPT5cbiAgICAgICAgW2lzSW50ZWdlciwgJ25vbmUnLCAnc3ViZ3JpZCcsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVHcmlkQ29sUm93U3RhcnRBbmRFbmQgPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICB7IHNwYW46IFsnZnVsbCcsIGlzSW50ZWdlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIGlzSW50ZWdlcixcbiAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVHcmlkQ29sUm93U3RhcnRPckVuZCA9ICgpID0+XG4gICAgICAgIFtpc0ludGVnZXIsICdhdXRvJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUdyaWRBdXRvQ29sc1Jvd3MgPSAoKSA9PlxuICAgICAgICBbJ2F1dG8nLCAnbWluJywgJ21heCcsICdmcicsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlQWxpZ25QcmltYXJ5QXhpcyA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgICdzdGFydCcsXG4gICAgICAgICAgICAnZW5kJyxcbiAgICAgICAgICAgICdjZW50ZXInLFxuICAgICAgICAgICAgJ2JldHdlZW4nLFxuICAgICAgICAgICAgJ2Fyb3VuZCcsXG4gICAgICAgICAgICAnZXZlbmx5JyxcbiAgICAgICAgICAgICdzdHJldGNoJyxcbiAgICAgICAgICAgICdiYXNlbGluZScsXG4gICAgICAgICAgICAnY2VudGVyLXNhZmUnLFxuICAgICAgICAgICAgJ2VuZC1zYWZlJyxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlQWxpZ25TZWNvbmRhcnlBeGlzID0gKCkgPT5cbiAgICAgICAgWydzdGFydCcsICdlbmQnLCAnY2VudGVyJywgJ3N0cmV0Y2gnLCAnY2VudGVyLXNhZmUnLCAnZW5kLXNhZmUnXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlTWFyZ2luID0gKCkgPT4gWydhdXRvJywgLi4uc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVNpemluZyA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgIGlzRnJhY3Rpb24sXG4gICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAnZnVsbCcsXG4gICAgICAgICAgICAnZHZ3JyxcbiAgICAgICAgICAgICdkdmgnLFxuICAgICAgICAgICAgJ2x2dycsXG4gICAgICAgICAgICAnbHZoJyxcbiAgICAgICAgICAgICdzdncnLFxuICAgICAgICAgICAgJ3N2aCcsXG4gICAgICAgICAgICAnbWluJyxcbiAgICAgICAgICAgICdtYXgnLFxuICAgICAgICAgICAgJ2ZpdCcsXG4gICAgICAgICAgICAuLi5zY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpLFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVTaXppbmdJbmxpbmUgPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICB0aGVtZUNvbnRhaW5lcixcbiAgICAgICAgICAgIGlzRnJhY3Rpb24sXG4gICAgICAgICAgICAnc2NyZWVuJyxcbiAgICAgICAgICAgICdmdWxsJyxcbiAgICAgICAgICAgICdkdncnLFxuICAgICAgICAgICAgJ2x2dycsXG4gICAgICAgICAgICAnc3Z3JyxcbiAgICAgICAgICAgICdtaW4nLFxuICAgICAgICAgICAgJ21heCcsXG4gICAgICAgICAgICAnZml0JyxcbiAgICAgICAgICAgIC4uLnNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCksXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVNpemluZ0Jsb2NrID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgaXNGcmFjdGlvbixcbiAgICAgICAgICAgICdzY3JlZW4nLFxuICAgICAgICAgICAgJ2Z1bGwnLFxuICAgICAgICAgICAgJ2xoJyxcbiAgICAgICAgICAgICdkdmgnLFxuICAgICAgICAgICAgJ2x2aCcsXG4gICAgICAgICAgICAnc3ZoJyxcbiAgICAgICAgICAgICdtaW4nLFxuICAgICAgICAgICAgJ21heCcsXG4gICAgICAgICAgICAnZml0JyxcbiAgICAgICAgICAgIC4uLnNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCksXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUNvbG9yID0gKCkgPT4gW3RoZW1lQ29sb3IsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVCZ1Bvc2l0aW9uID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgLi4uc2NhbGVQb3NpdGlvbigpLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZVBvc2l0aW9uLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlQb3NpdGlvbixcbiAgICAgICAgICAgIHsgcG9zaXRpb246IFtpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVCZ1JlcGVhdCA9ICgpID0+IFsnbm8tcmVwZWF0JywgeyByZXBlYXQ6IFsnJywgJ3gnLCAneScsICdzcGFjZScsICdyb3VuZCddIH1dIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVCZ1NpemUgPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAnY292ZXInLFxuICAgICAgICAgICAgJ2NvbnRhaW4nLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZVNpemUsXG4gICAgICAgICAgICBpc0FyYml0cmFyeVNpemUsXG4gICAgICAgICAgICB7IHNpemU6IFtpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVHcmFkaWVudFN0b3BQb3NpdGlvbiA9ICgpID0+XG4gICAgICAgIFtpc1BlcmNlbnQsIGlzQXJiaXRyYXJ5VmFyaWFibGVMZW5ndGgsIGlzQXJiaXRyYXJ5TGVuZ3RoXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlUmFkaXVzID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wXG4gICAgICAgICAgICAnJyxcbiAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICdmdWxsJyxcbiAgICAgICAgICAgIHRoZW1lUmFkaXVzLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUJvcmRlcldpZHRoID0gKCkgPT5cbiAgICAgICAgWycnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZUxlbmd0aCwgaXNBcmJpdHJhcnlMZW5ndGhdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVMaW5lU3R5bGUgPSAoKSA9PiBbJ3NvbGlkJywgJ2Rhc2hlZCcsICdkb3R0ZWQnLCAnZG91YmxlJ10gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUJsZW5kTW9kZSA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgICdub3JtYWwnLFxuICAgICAgICAgICAgJ211bHRpcGx5JyxcbiAgICAgICAgICAgICdzY3JlZW4nLFxuICAgICAgICAgICAgJ292ZXJsYXknLFxuICAgICAgICAgICAgJ2RhcmtlbicsXG4gICAgICAgICAgICAnbGlnaHRlbicsXG4gICAgICAgICAgICAnY29sb3ItZG9kZ2UnLFxuICAgICAgICAgICAgJ2NvbG9yLWJ1cm4nLFxuICAgICAgICAgICAgJ2hhcmQtbGlnaHQnLFxuICAgICAgICAgICAgJ3NvZnQtbGlnaHQnLFxuICAgICAgICAgICAgJ2RpZmZlcmVuY2UnLFxuICAgICAgICAgICAgJ2V4Y2x1c2lvbicsXG4gICAgICAgICAgICAnaHVlJyxcbiAgICAgICAgICAgICdzYXR1cmF0aW9uJyxcbiAgICAgICAgICAgICdjb2xvcicsXG4gICAgICAgICAgICAnbHVtaW5vc2l0eScsXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uID0gKCkgPT5cbiAgICAgICAgW2lzTnVtYmVyLCBpc1BlcmNlbnQsIGlzQXJiaXRyYXJ5VmFyaWFibGVNYXNrUG9zaXRpb24sIGlzQXJiaXRyYXJ5TWFza1Bvc2l0aW9uXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlQmx1ciA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMFxuICAgICAgICAgICAgJycsXG4gICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICB0aGVtZUJsdXIsXG4gICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlUm90YXRlID0gKCkgPT4gWydub25lJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVTY2FsZSA9ICgpID0+IFsnbm9uZScsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlU2tldyA9ICgpID0+IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVRyYW5zbGF0ZSA9ICgpID0+IFtpc0ZyYWN0aW9uLCAnZnVsbCcsIC4uLnNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCldIGFzIGNvbnN0XG5cbiAgICByZXR1cm4ge1xuICAgICAgICBjYWNoZVNpemU6IDUwMCxcbiAgICAgICAgdGhlbWU6IHtcbiAgICAgICAgICAgIGFuaW1hdGU6IFsnc3BpbicsICdwaW5nJywgJ3B1bHNlJywgJ2JvdW5jZSddLFxuICAgICAgICAgICAgYXNwZWN0OiBbJ3ZpZGVvJ10sXG4gICAgICAgICAgICBibHVyOiBbaXNUc2hpcnRTaXplXSxcbiAgICAgICAgICAgIGJyZWFrcG9pbnQ6IFtpc1RzaGlydFNpemVdLFxuICAgICAgICAgICAgY29sb3I6IFtpc0FueV0sXG4gICAgICAgICAgICBjb250YWluZXI6IFtpc1RzaGlydFNpemVdLFxuICAgICAgICAgICAgJ2Ryb3Atc2hhZG93JzogW2lzVHNoaXJ0U2l6ZV0sXG4gICAgICAgICAgICBlYXNlOiBbJ2luJywgJ291dCcsICdpbi1vdXQnXSxcbiAgICAgICAgICAgIGZvbnQ6IFtpc0FueU5vbkFyYml0cmFyeV0sXG4gICAgICAgICAgICAnZm9udC13ZWlnaHQnOiBbXG4gICAgICAgICAgICAgICAgJ3RoaW4nLFxuICAgICAgICAgICAgICAgICdleHRyYWxpZ2h0JyxcbiAgICAgICAgICAgICAgICAnbGlnaHQnLFxuICAgICAgICAgICAgICAgICdub3JtYWwnLFxuICAgICAgICAgICAgICAgICdtZWRpdW0nLFxuICAgICAgICAgICAgICAgICdzZW1pYm9sZCcsXG4gICAgICAgICAgICAgICAgJ2JvbGQnLFxuICAgICAgICAgICAgICAgICdleHRyYWJvbGQnLFxuICAgICAgICAgICAgICAgICdibGFjaycsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ2luc2V0LXNoYWRvdyc6IFtpc1RzaGlydFNpemVdLFxuICAgICAgICAgICAgbGVhZGluZzogWydub25lJywgJ3RpZ2h0JywgJ3NudWcnLCAnbm9ybWFsJywgJ3JlbGF4ZWQnLCAnbG9vc2UnXSxcbiAgICAgICAgICAgIHBlcnNwZWN0aXZlOiBbJ2RyYW1hdGljJywgJ25lYXInLCAnbm9ybWFsJywgJ21pZHJhbmdlJywgJ2Rpc3RhbnQnLCAnbm9uZSddLFxuICAgICAgICAgICAgcmFkaXVzOiBbaXNUc2hpcnRTaXplXSxcbiAgICAgICAgICAgIHNoYWRvdzogW2lzVHNoaXJ0U2l6ZV0sXG4gICAgICAgICAgICBzcGFjaW5nOiBbJ3B4JywgaXNOdW1iZXJdLFxuICAgICAgICAgICAgdGV4dDogW2lzVHNoaXJ0U2l6ZV0sXG4gICAgICAgICAgICAndGV4dC1zaGFkb3cnOiBbaXNUc2hpcnRTaXplXSxcbiAgICAgICAgICAgIHRyYWNraW5nOiBbJ3RpZ2h0ZXInLCAndGlnaHQnLCAnbm9ybWFsJywgJ3dpZGUnLCAnd2lkZXInLCAnd2lkZXN0J10sXG4gICAgICAgIH0sXG4gICAgICAgIGNsYXNzR3JvdXBzOiB7XG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIExheW91dCAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQXNwZWN0IFJhdGlvXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYXNwZWN0LXJhdGlvXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGFzcGVjdDogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgYXNwZWN0OiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc3F1YXJlJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzRnJhY3Rpb24sXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lQXNwZWN0LFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb250YWluZXJcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9jb250YWluZXJcbiAgICAgICAgICAgICAqIEBkZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjBcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgY29udGFpbmVyOiBbJ2NvbnRhaW5lciddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb250YWluZXIgVHlwZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Jlc3BvbnNpdmUtZGVzaWduI2NvbnRhaW5lci1xdWVyaWVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb250YWluZXItdHlwZSc6IFtcbiAgICAgICAgICAgICAgICB7ICdAY29udGFpbmVyJzogWycnLCAnbm9ybWFsJywgJ3NpemUnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udGFpbmVyIE5hbWVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9yZXNwb25zaXZlLWRlc2lnbiNuYW1lZC1jb250YWluZXJzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb250YWluZXItbmFtZWQnOiBbaXNOYW1lZENvbnRhaW5lclF1ZXJ5XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29sdW1uc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2NvbHVtbnNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgY29sdW1uczogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgY29sdW1uczogW1xuICAgICAgICAgICAgICAgICAgICAgICAgaXNOdW1iZXIsXG4gICAgICAgICAgICAgICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lQ29udGFpbmVyLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCcmVhayBBZnRlclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JyZWFrLWFmdGVyXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdicmVhay1hZnRlcic6IFt7ICdicmVhay1hZnRlcic6IHNjYWxlQnJlYWsoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQnJlYWsgQmVmb3JlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYnJlYWstYmVmb3JlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdicmVhay1iZWZvcmUnOiBbeyAnYnJlYWstYmVmb3JlJzogc2NhbGVCcmVhaygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCcmVhayBJbnNpZGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9icmVhay1pbnNpZGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JyZWFrLWluc2lkZSc6IFt7ICdicmVhay1pbnNpZGUnOiBbJ2F1dG8nLCAnYXZvaWQnLCAnYXZvaWQtcGFnZScsICdhdm9pZC1jb2x1bW4nXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm94IERlY29yYXRpb24gQnJlYWtcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3gtZGVjb3JhdGlvbi1icmVha1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm94LWRlY29yYXRpb24nOiBbeyAnYm94LWRlY29yYXRpb24nOiBbJ3NsaWNlJywgJ2Nsb25lJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJveCBTaXppbmdcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3gtc2l6aW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGJveDogW3sgYm94OiBbJ2JvcmRlcicsICdjb250ZW50J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIERpc3BsYXlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9kaXNwbGF5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGRpc3BsYXk6IFtcbiAgICAgICAgICAgICAgICAnYmxvY2snLFxuICAgICAgICAgICAgICAgICdpbmxpbmUtYmxvY2snLFxuICAgICAgICAgICAgICAgICdpbmxpbmUnLFxuICAgICAgICAgICAgICAgICdmbGV4JyxcbiAgICAgICAgICAgICAgICAnaW5saW5lLWZsZXgnLFxuICAgICAgICAgICAgICAgICd0YWJsZScsXG4gICAgICAgICAgICAgICAgJ2lubGluZS10YWJsZScsXG4gICAgICAgICAgICAgICAgJ3RhYmxlLWNhcHRpb24nLFxuICAgICAgICAgICAgICAgICd0YWJsZS1jZWxsJyxcbiAgICAgICAgICAgICAgICAndGFibGUtY29sdW1uJyxcbiAgICAgICAgICAgICAgICAndGFibGUtY29sdW1uLWdyb3VwJyxcbiAgICAgICAgICAgICAgICAndGFibGUtZm9vdGVyLWdyb3VwJyxcbiAgICAgICAgICAgICAgICAndGFibGUtaGVhZGVyLWdyb3VwJyxcbiAgICAgICAgICAgICAgICAndGFibGUtcm93LWdyb3VwJyxcbiAgICAgICAgICAgICAgICAndGFibGUtcm93JyxcbiAgICAgICAgICAgICAgICAnZmxvdy1yb290JyxcbiAgICAgICAgICAgICAgICAnZ3JpZCcsXG4gICAgICAgICAgICAgICAgJ2lubGluZS1ncmlkJyxcbiAgICAgICAgICAgICAgICAnY29udGVudHMnLFxuICAgICAgICAgICAgICAgICdsaXN0LWl0ZW0nLFxuICAgICAgICAgICAgICAgICdoaWRkZW4nLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2NyZWVuIFJlYWRlciBPbmx5XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZGlzcGxheSNzY3JlZW4tcmVhZGVyLW9ubHlcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc3I6IFsnc3Itb25seSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBOb3QgU2NyZWVuIFJlYWRlciBPbmx5XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZGlzcGxheSNzY3JlZW4tcmVhZGVyLW9ubHlcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ25vdC1zcic6IFsnbm90LXNyLW9ubHknXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmxvYXRzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmxvYXRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZmxvYXQ6IFt7IGZsb2F0OiBbJ3JpZ2h0JywgJ2xlZnQnLCAnbm9uZScsICdzdGFydCcsICdlbmQnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ2xlYXJcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9jbGVhclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBjbGVhcjogW3sgY2xlYXI6IFsnbGVmdCcsICdyaWdodCcsICdib3RoJywgJ25vbmUnLCAnc3RhcnQnLCAnZW5kJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIElzb2xhdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2lzb2xhdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBpc29sYXRpb246IFsnaXNvbGF0ZScsICdpc29sYXRpb24tYXV0byddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb250YWluXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xMjk5M1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBjb250YWluOiBbXG4gICAgICAgICAgICAgICAgeyBjb250YWluOiBbJ25vbmUnLCAnY29udGVudCcsICdzdHJpY3QnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udGFpbiBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xMjk5M1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29udGFpbi1zaXplJzogW3sgY29udGFpbjogWydzaXplJywgJ2lubGluZS1zaXplJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbnRhaW4gTGF5b3V0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xMjk5M1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29udGFpbi1sYXlvdXQnOiBbJ2NvbnRhaW4tbGF5b3V0J10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbnRhaW4gUGFpbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzEyOTkzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb250YWluLXBhaW50JzogWydjb250YWluLXBhaW50J10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbnRhaW4gU3R5bGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzEyOTkzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb250YWluLXN0eWxlJzogWydjb250YWluLXN0eWxlJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE9iamVjdCBGaXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vYmplY3QtZml0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdvYmplY3QtZml0JzogW3sgb2JqZWN0OiBbJ2NvbnRhaW4nLCAnY292ZXInLCAnZmlsbCcsICdub25lJywgJ3NjYWxlLWRvd24nXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT2JqZWN0IFBvc2l0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb2JqZWN0LXBvc2l0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdvYmplY3QtcG9zaXRpb24nOiBbeyBvYmplY3Q6IHNjYWxlUG9zaXRpb25XaXRoQXJiaXRyYXJ5KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE92ZXJmbG93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3ZlcmZsb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgb3ZlcmZsb3c6IFt7IG92ZXJmbG93OiBzY2FsZU92ZXJmbG93KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE92ZXJmbG93IFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vdmVyZmxvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnb3ZlcmZsb3cteCc6IFt7ICdvdmVyZmxvdy14Jzogc2NhbGVPdmVyZmxvdygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPdmVyZmxvdyBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3ZlcmZsb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ292ZXJmbG93LXknOiBbeyAnb3ZlcmZsb3cteSc6IHNjYWxlT3ZlcmZsb3coKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3ZlcnNjcm9sbCBCZWhhdmlvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL292ZXJzY3JvbGwtYmVoYXZpb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgb3ZlcnNjcm9sbDogW3sgb3ZlcnNjcm9sbDogc2NhbGVPdmVyc2Nyb2xsKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE92ZXJzY3JvbGwgQmVoYXZpb3IgWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL292ZXJzY3JvbGwtYmVoYXZpb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ292ZXJzY3JvbGwteCc6IFt7ICdvdmVyc2Nyb2xsLXgnOiBzY2FsZU92ZXJzY3JvbGwoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3ZlcnNjcm9sbCBCZWhhdmlvciBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3ZlcnNjcm9sbC1iZWhhdmlvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnb3ZlcnNjcm9sbC15JzogW3sgJ292ZXJzY3JvbGwteSc6IHNjYWxlT3ZlcnNjcm9sbCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQb3NpdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Bvc2l0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHBvc2l0aW9uOiBbJ3N0YXRpYycsICdmaXhlZCcsICdhYnNvbHV0ZScsICdyZWxhdGl2ZScsICdzdGlja3knXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgaW5zZXQ6IFt7IGluc2V0OiBzY2FsZUluc2V0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluc2V0IElubGluZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnaW5zZXQteCc6IFt7ICdpbnNldC14Jzogc2NhbGVJbnNldCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBCbG9ja1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnaW5zZXQteSc6IFt7ICdpbnNldC15Jzogc2NhbGVJbnNldCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBJbmxpbmUgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqIEB0b2RvIGNsYXNzIGdyb3VwIHdpbGwgYmUgcmVuYW1lZCB0byBgaW5zZXQtc2AgaW4gbmV4dCBtYWpvciByZWxlYXNlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHN0YXJ0OiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAnaW5zZXQtcyc6IHNjYWxlSW5zZXQoKSxcbiAgICAgICAgICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgICAgICAgICAqIEBkZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4yLjAgaW4gZmF2b3Igb2YgYGluc2V0LXMtKmAgdXRpbGl0aWVzLlxuICAgICAgICAgICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xOTYxM1xuICAgICAgICAgICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IHNjYWxlSW5zZXQoKSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgSW5saW5lIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICogQHRvZG8gY2xhc3MgZ3JvdXAgd2lsbCBiZSByZW5hbWVkIHRvIGBpbnNldC1lYCBpbiBuZXh0IG1ham9yIHJlbGVhc2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZW5kOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAnaW5zZXQtZSc6IHNjYWxlSW5zZXQoKSxcbiAgICAgICAgICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgICAgICAgICAqIEBkZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4yLjAgaW4gZmF2b3Igb2YgYGluc2V0LWUtKmAgdXRpbGl0aWVzLlxuICAgICAgICAgICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xOTYxM1xuICAgICAgICAgICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICAgICAgICAgZW5kOiBzY2FsZUluc2V0KCksXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluc2V0IEJsb2NrIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbnNldC1icyc6IFt7ICdpbnNldC1icyc6IHNjYWxlSW5zZXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgQmxvY2sgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbnNldC1iZSc6IFt7ICdpbnNldC1iZSc6IHNjYWxlSW5zZXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHRvcDogW3sgdG9wOiBzY2FsZUluc2V0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHJpZ2h0OiBbeyByaWdodDogc2NhbGVJbnNldCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3R0b21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYm90dG9tOiBbeyBib3R0b206IHNjYWxlSW5zZXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTGVmdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBsZWZ0OiBbeyBsZWZ0OiBzY2FsZUluc2V0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFZpc2liaWxpdHlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy92aXNpYmlsaXR5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHZpc2liaWxpdHk6IFsndmlzaWJsZScsICdpbnZpc2libGUnLCAnY29sbGFwc2UnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogWi1JbmRleFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3otaW5kZXhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgejogW3sgejogW2lzSW50ZWdlciwgJ2F1dG8nLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gRmxleGJveCBhbmQgR3JpZCAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZsZXggQmFzaXNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mbGV4LWJhc2lzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGJhc2lzOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBiYXNpczogW1xuICAgICAgICAgICAgICAgICAgICAgICAgaXNGcmFjdGlvbixcbiAgICAgICAgICAgICAgICAgICAgICAgICdmdWxsJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdhdXRvJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lQ29udGFpbmVyLFxuICAgICAgICAgICAgICAgICAgICAgICAgLi4uc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmxleCBEaXJlY3Rpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mbGV4LWRpcmVjdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZmxleC1kaXJlY3Rpb24nOiBbeyBmbGV4OiBbJ3JvdycsICdyb3ctcmV2ZXJzZScsICdjb2wnLCAnY29sLXJldmVyc2UnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmxleCBXcmFwXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmxleC13cmFwXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmbGV4LXdyYXAnOiBbeyBmbGV4OiBbJ25vd3JhcCcsICd3cmFwJywgJ3dyYXAtcmV2ZXJzZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGbGV4XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmxleFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBmbGV4OiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBmbGV4OiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBpc051bWJlcixcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzRnJhY3Rpb24sXG4gICAgICAgICAgICAgICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnaW5pdGlhbCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmxleCBHcm93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmxleC1ncm93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGdyb3c6IFt7IGdyb3c6IFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGbGV4IFNocmlua1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZsZXgtc2hyaW5rXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHNocmluazogW3sgc2hyaW5rOiBbJycsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3JkZXJcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vcmRlclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBvcmRlcjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgb3JkZXI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzSW50ZWdlcixcbiAgICAgICAgICAgICAgICAgICAgICAgICdmaXJzdCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbGFzdCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JpZCBUZW1wbGF0ZSBDb2x1bW5zXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdncmlkLWNvbHMnOiBbeyAnZ3JpZC1jb2xzJzogc2NhbGVHcmlkVGVtcGxhdGVDb2xzUm93cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIENvbHVtbiBTdGFydCAvIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtY29sdW1uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb2wtc3RhcnQtZW5kJzogW3sgY29sOiBzY2FsZUdyaWRDb2xSb3dTdGFydEFuZEVuZCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIENvbHVtbiBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtY29sdW1uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb2wtc3RhcnQnOiBbeyAnY29sLXN0YXJ0Jzogc2NhbGVHcmlkQ29sUm93U3RhcnRPckVuZCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIENvbHVtbiBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmlkLWNvbHVtblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29sLWVuZCc6IFt7ICdjb2wtZW5kJzogc2NhbGVHcmlkQ29sUm93U3RhcnRPckVuZCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIFRlbXBsYXRlIFJvd3NcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmlkLXRlbXBsYXRlLXJvd3NcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dyaWQtcm93cyc6IFt7ICdncmlkLXJvd3MnOiBzY2FsZUdyaWRUZW1wbGF0ZUNvbHNSb3dzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgUm93IFN0YXJ0IC8gRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC1yb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Jvdy1zdGFydC1lbmQnOiBbeyByb3c6IHNjYWxlR3JpZENvbFJvd1N0YXJ0QW5kRW5kKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgUm93IFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC1yb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Jvdy1zdGFydCc6IFt7ICdyb3ctc3RhcnQnOiBzY2FsZUdyaWRDb2xSb3dTdGFydE9yRW5kKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgUm93IEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtcm93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3ctZW5kJzogW3sgJ3Jvdy1lbmQnOiBzY2FsZUdyaWRDb2xSb3dTdGFydE9yRW5kKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgQXV0byBGbG93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC1hdXRvLWZsb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dyaWQtZmxvdyc6IFt7ICdncmlkLWZsb3cnOiBbJ3JvdycsICdjb2wnLCAnZGVuc2UnLCAncm93LWRlbnNlJywgJ2NvbC1kZW5zZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIEF1dG8gQ29sdW1uc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtYXV0by1jb2x1bW5zXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdhdXRvLWNvbHMnOiBbeyAnYXV0by1jb2xzJzogc2NhbGVHcmlkQXV0b0NvbHNSb3dzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgQXV0byBSb3dzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC1hdXRvLXJvd3NcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2F1dG8tcm93cyc6IFt7ICdhdXRvLXJvd3MnOiBzY2FsZUdyaWRBdXRvQ29sc1Jvd3MoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR2FwXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ2FwXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGdhcDogW3sgZ2FwOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHYXAgWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dhcFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ2FwLXgnOiBbeyAnZ2FwLXgnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHYXAgWVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dhcFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ2FwLXknOiBbeyAnZ2FwLXknOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBKdXN0aWZ5IENvbnRlbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9qdXN0aWZ5LWNvbnRlbnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2p1c3RpZnktY29udGVudCc6IFt7IGp1c3RpZnk6IFsuLi5zY2FsZUFsaWduUHJpbWFyeUF4aXMoKSwgJ25vcm1hbCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBKdXN0aWZ5IEl0ZW1zXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvanVzdGlmeS1pdGVtc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnanVzdGlmeS1pdGVtcyc6IFt7ICdqdXN0aWZ5LWl0ZW1zJzogWy4uLnNjYWxlQWxpZ25TZWNvbmRhcnlBeGlzKCksICdub3JtYWwnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSnVzdGlmeSBTZWxmXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvanVzdGlmeS1zZWxmXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdqdXN0aWZ5LXNlbGYnOiBbeyAnanVzdGlmeS1zZWxmJzogWydhdXRvJywgLi4uc2NhbGVBbGlnblNlY29uZGFyeUF4aXMoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEFsaWduIENvbnRlbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9hbGlnbi1jb250ZW50XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdhbGlnbi1jb250ZW50JzogW3sgY29udGVudDogWydub3JtYWwnLCAuLi5zY2FsZUFsaWduUHJpbWFyeUF4aXMoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEFsaWduIEl0ZW1zXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYWxpZ24taXRlbXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2FsaWduLWl0ZW1zJzogW3sgaXRlbXM6IFsuLi5zY2FsZUFsaWduU2Vjb25kYXJ5QXhpcygpLCB7IGJhc2VsaW5lOiBbJycsICdsYXN0J10gfV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEFsaWduIFNlbGZcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9hbGlnbi1zZWxmXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdhbGlnbi1zZWxmJzogW1xuICAgICAgICAgICAgICAgIHsgc2VsZjogWydhdXRvJywgLi4uc2NhbGVBbGlnblNlY29uZGFyeUF4aXMoKSwgeyBiYXNlbGluZTogWycnLCAnbGFzdCddIH1dIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQbGFjZSBDb250ZW50XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGxhY2UtY29udGVudFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncGxhY2UtY29udGVudCc6IFt7ICdwbGFjZS1jb250ZW50Jzogc2NhbGVBbGlnblByaW1hcnlBeGlzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBsYWNlIEl0ZW1zXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGxhY2UtaXRlbXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3BsYWNlLWl0ZW1zJzogW3sgJ3BsYWNlLWl0ZW1zJzogWy4uLnNjYWxlQWxpZ25TZWNvbmRhcnlBeGlzKCksICdiYXNlbGluZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQbGFjZSBTZWxmXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGxhY2Utc2VsZlxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncGxhY2Utc2VsZic6IFt7ICdwbGFjZS1zZWxmJzogWydhdXRvJywgLi4uc2NhbGVBbGlnblNlY29uZGFyeUF4aXMoKV0gfV0sXG4gICAgICAgICAgICAvLyBTcGFjaW5nXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmdcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHA6IFt7IHA6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgSW5saW5lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBweDogW3sgcHg6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgQmxvY2tcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHB5OiBbeyBweTogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBJbmxpbmUgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHBzOiBbeyBwczogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBJbmxpbmUgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwZTogW3sgcGU6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgQmxvY2sgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHBiczogW3sgcGJzOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQYWRkaW5nIEJsb2NrIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcGJlOiBbeyBwYmU6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwdDogW3sgcHQ6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHByOiBbeyBwcjogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBCb3R0b21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHBiOiBbeyBwYjogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwbDogW3sgcGw6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBtOiBbeyBtOiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW4gSW5saW5lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG14OiBbeyBteDogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIEJsb2NrXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG15OiBbeyBteTogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIElubGluZSBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBtczogW3sgbXM6IHNjYWxlTWFyZ2luKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpbiBJbmxpbmUgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG1lOiBbeyBtZTogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIEJsb2NrIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG1iczogW3sgbWJzOiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW4gQmxvY2sgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG1iZTogW3sgbWJlOiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW4gVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG10OiBbeyBtdDogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG1yOiBbeyBtcjogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIEJvdHRvbVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBtYjogW3sgbWI6IHNjYWxlTWFyZ2luKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpbiBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG1sOiBbeyBtbDogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU3BhY2UgQmV0d2VlbiBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luI2FkZGluZy1zcGFjZS1iZXR3ZWVuLWNoaWxkcmVuXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzcGFjZS14JzogW3sgJ3NwYWNlLXgnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTcGFjZSBCZXR3ZWVuIFggUmV2ZXJzZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpbiNhZGRpbmctc3BhY2UtYmV0d2Vlbi1jaGlsZHJlblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc3BhY2UteC1yZXZlcnNlJzogWydzcGFjZS14LXJldmVyc2UnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU3BhY2UgQmV0d2VlbiBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luI2FkZGluZy1zcGFjZS1iZXR3ZWVuLWNoaWxkcmVuXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzcGFjZS15JzogW3sgJ3NwYWNlLXknOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTcGFjZSBCZXR3ZWVuIFkgUmV2ZXJzZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpbiNhZGRpbmctc3BhY2UtYmV0d2Vlbi1jaGlsZHJlblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc3BhY2UteS1yZXZlcnNlJzogWydzcGFjZS15LXJldmVyc2UnXSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBTaXppbmcgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy93aWR0aCNzZXR0aW5nLWJvdGgtd2lkdGgtYW5kLWhlaWdodFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBzaXplOiBbeyBzaXplOiBzY2FsZVNpemluZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbmxpbmUgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2lubGluZS1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbmxpbmUtc2l6ZSc6IFt7IGlubGluZTogWydhdXRvJywgLi4uc2NhbGVTaXppbmdJbmxpbmUoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1pbi1JbmxpbmUgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21pbi1pbmxpbmUtc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWluLWlubGluZS1zaXplJzogW3sgJ21pbi1pbmxpbmUnOiBbJ2F1dG8nLCAuLi5zY2FsZVNpemluZ0lubGluZSgpXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWF4LUlubGluZSBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWF4LWlubGluZS1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXgtaW5saW5lLXNpemUnOiBbeyAnbWF4LWlubGluZSc6IFsnbm9uZScsIC4uLnNjYWxlU2l6aW5nSW5saW5lKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCbG9jayBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmxvY2stc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmxvY2stc2l6ZSc6IFt7IGJsb2NrOiBbJ2F1dG8nLCAuLi5zY2FsZVNpemluZ0Jsb2NrKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNaW4tQmxvY2sgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21pbi1ibG9jay1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtaW4tYmxvY2stc2l6ZSc6IFt7ICdtaW4tYmxvY2snOiBbJ2F1dG8nLCAuLi5zY2FsZVNpemluZ0Jsb2NrKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXgtQmxvY2sgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21heC1ibG9jay1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXgtYmxvY2stc2l6ZSc6IFt7ICdtYXgtYmxvY2snOiBbJ25vbmUnLCAuLi5zY2FsZVNpemluZ0Jsb2NrKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBXaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3dpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHc6IFt7IHc6IFt0aGVtZUNvbnRhaW5lciwgJ3NjcmVlbicsIC4uLnNjYWxlU2l6aW5nKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNaW4tV2lkdGhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9taW4td2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21pbi13JzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ21pbi13JzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVDb250YWluZXIsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc2NyZWVuJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIC8qKiBEZXByZWNhdGVkLiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MuY29tL2lzc3Vlcy8yMDI3I2lzc3VlY29tbWVudC0yNjIwMTUyNzU3ICovXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAuLi5zY2FsZVNpemluZygpLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXgtV2lkdGhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXgtd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21heC13JzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ21heC13JzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVDb250YWluZXIsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc2NyZWVuJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIC8qKiBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjAuIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy5jb20vaXNzdWVzLzIwMjcjaXNzdWVjb21tZW50LTI2MjAxNTI3NTcgKi9cbiAgICAgICAgICAgICAgICAgICAgICAgICdwcm9zZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAvKiogRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wLiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MuY29tL2lzc3Vlcy8yMDI3I2lzc3VlY29tbWVudC0yNjIwMTUyNzU3ICovXG4gICAgICAgICAgICAgICAgICAgICAgICB7IHNjcmVlbjogW3RoZW1lQnJlYWtwb2ludF0gfSxcbiAgICAgICAgICAgICAgICAgICAgICAgIC4uLnNjYWxlU2l6aW5nKCksXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEhlaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2hlaWdodFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBoOiBbeyBoOiBbJ3NjcmVlbicsICdsaCcsIC4uLnNjYWxlU2l6aW5nKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNaW4tSGVpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWluLWhlaWdodFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWluLWgnOiBbeyAnbWluLWgnOiBbJ3NjcmVlbicsICdsaCcsICdub25lJywgLi4uc2NhbGVTaXppbmcoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1heC1IZWlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXgtaGVpZ2h0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXgtaCc6IFt7ICdtYXgtaCc6IFsnc2NyZWVuJywgJ2xoJywgJ25vbmUnLCAuLi5zY2FsZVNpemluZygpXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gVHlwb2dyYXBoeSAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZm9udC1zaXplJzogW1xuICAgICAgICAgICAgICAgIHsgdGV4dDogWydiYXNlJywgdGhlbWVUZXh0LCBpc0FyYml0cmFyeVZhcmlhYmxlTGVuZ3RoLCBpc0FyYml0cmFyeUxlbmd0aF0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgU21vb3RoaW5nXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC1zbW9vdGhpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2ZvbnQtc21vb3RoaW5nJzogWydhbnRpYWxpYXNlZCcsICdzdWJwaXhlbC1hbnRpYWxpYXNlZCddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IFN0eWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC1zdHlsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZm9udC1zdHlsZSc6IFsnaXRhbGljJywgJ25vdC1pdGFsaWMnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBXZWlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXdlaWdodFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZm9udC13ZWlnaHQnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBmb250OiBbdGhlbWVGb250V2VpZ2h0LCBpc0FyYml0cmFyeVZhcmlhYmxlV2VpZ2h0LCBpc0FyYml0cmFyeVdlaWdodF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgU3RyZXRjaFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtc3RyZXRjaFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZm9udC1zdHJldGNoJzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ2ZvbnQtc3RyZXRjaCc6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICd1bHRyYS1jb25kZW5zZWQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2V4dHJhLWNvbmRlbnNlZCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnY29uZGVuc2VkJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdzZW1pLWNvbmRlbnNlZCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9ybWFsJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdzZW1pLWV4cGFuZGVkJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdleHBhbmRlZCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnZXh0cmEtZXhwYW5kZWQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3VsdHJhLWV4cGFuZGVkJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzUGVyY2VudCxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IEZhbWlseVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtZmFtaWx5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmb250LWZhbWlseSc6IFtcbiAgICAgICAgICAgICAgICB7IGZvbnQ6IFtpc0FyYml0cmFyeVZhcmlhYmxlRmFtaWx5TmFtZSwgaXNBcmJpdHJhcnlGYW1pbHlOYW1lLCB0aGVtZUZvbnRdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IEZlYXR1cmUgU2V0dGluZ3NcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LWZlYXR1cmUtc2V0dGluZ3NcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2ZvbnQtZmVhdHVyZXMnOiBbeyAnZm9udC1mZWF0dXJlcyc6IFtpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBWYXJpYW50IE51bWVyaWNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXZhcmlhbnQtbnVtZXJpY1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZnZuLW5vcm1hbCc6IFsnbm9ybWFsLW51bXMnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBWYXJpYW50IE51bWVyaWNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXZhcmlhbnQtbnVtZXJpY1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZnZuLW9yZGluYWwnOiBbJ29yZGluYWwnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBWYXJpYW50IE51bWVyaWNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXZhcmlhbnQtbnVtZXJpY1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZnZuLXNsYXNoZWQtemVybyc6IFsnc2xhc2hlZC16ZXJvJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgVmFyaWFudCBOdW1lcmljXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC12YXJpYW50LW51bWVyaWNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2Z2bi1maWd1cmUnOiBbJ2xpbmluZy1udW1zJywgJ29sZHN0eWxlLW51bXMnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBWYXJpYW50IE51bWVyaWNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXZhcmlhbnQtbnVtZXJpY1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZnZuLXNwYWNpbmcnOiBbJ3Byb3BvcnRpb25hbC1udW1zJywgJ3RhYnVsYXItbnVtcyddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IFZhcmlhbnQgTnVtZXJpY1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtdmFyaWFudC1udW1lcmljXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmdm4tZnJhY3Rpb24nOiBbJ2RpYWdvbmFsLWZyYWN0aW9ucycsICdzdGFja2VkLWZyYWN0aW9ucyddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBMZXR0ZXIgU3BhY2luZ1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2xldHRlci1zcGFjaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHRyYWNraW5nOiBbeyB0cmFja2luZzogW3RoZW1lVHJhY2tpbmcsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBMaW5lIENsYW1wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbGluZS1jbGFtcFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbGluZS1jbGFtcCc6IFtcbiAgICAgICAgICAgICAgICB7ICdsaW5lLWNsYW1wJzogW2lzTnVtYmVyLCAnbm9uZScsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBMaW5lIEhlaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2xpbmUtaGVpZ2h0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGxlYWRpbmc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGxlYWRpbmc6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIC8qKiBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjAuIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy5jb20vaXNzdWVzLzIwMjcjaXNzdWVjb21tZW50LTI2MjAxNTI3NTcgKi9cbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lTGVhZGluZyxcbiAgICAgICAgICAgICAgICAgICAgICAgIC4uLnNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCksXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIExpc3QgU3R5bGUgSW1hZ2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9saXN0LXN0eWxlLWltYWdlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdsaXN0LWltYWdlJzogW3sgJ2xpc3QtaW1hZ2UnOiBbJ25vbmUnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTGlzdCBTdHlsZSBQb3NpdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2xpc3Qtc3R5bGUtcG9zaXRpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2xpc3Qtc3R5bGUtcG9zaXRpb24nOiBbeyBsaXN0OiBbJ2luc2lkZScsICdvdXRzaWRlJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIExpc3QgU3R5bGUgVHlwZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2xpc3Qtc3R5bGUtdHlwZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbGlzdC1zdHlsZS10eXBlJzogW1xuICAgICAgICAgICAgICAgIHsgbGlzdDogWydkaXNjJywgJ2RlY2ltYWwnLCAnbm9uZScsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IEFsaWdubWVudFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtYWxpZ25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtYWxpZ25tZW50JzogW3sgdGV4dDogWydsZWZ0JywgJ2NlbnRlcicsICdyaWdodCcsICdqdXN0aWZ5JywgJ3N0YXJ0JywgJ2VuZCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQbGFjZWhvbGRlciBDb2xvclxuICAgICAgICAgICAgICogQGRlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHYzLjAuMFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3YzLnRhaWx3aW5kY3NzLmNvbS9kb2NzL3BsYWNlaG9sZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdwbGFjZWhvbGRlci1jb2xvcic6IFt7IHBsYWNlaG9sZGVyOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0ZXh0LWNvbG9yJzogW3sgdGV4dDogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IERlY29yYXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LWRlY29yYXRpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtZGVjb3JhdGlvbic6IFsndW5kZXJsaW5lJywgJ292ZXJsaW5lJywgJ2xpbmUtdGhyb3VnaCcsICduby11bmRlcmxpbmUnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBEZWNvcmF0aW9uIFN0eWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1kZWNvcmF0aW9uLXN0eWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0ZXh0LWRlY29yYXRpb24tc3R5bGUnOiBbeyBkZWNvcmF0aW9uOiBbLi4uc2NhbGVMaW5lU3R5bGUoKSwgJ3dhdnknXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBEZWNvcmF0aW9uIFRoaWNrbmVzc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtZGVjb3JhdGlvbi10aGlja25lc3NcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtZGVjb3JhdGlvbi10aGlja25lc3MnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBkZWNvcmF0aW9uOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBpc051bWJlcixcbiAgICAgICAgICAgICAgICAgICAgICAgICdmcm9tLWZvbnQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2F1dG8nLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZUxlbmd0aCxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVQb3NpdGlvbixcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5TGVuZ3RoLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IERlY29yYXRpb24gQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LWRlY29yYXRpb24tY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtZGVjb3JhdGlvbi1jb2xvcic6IFt7IGRlY29yYXRpb246IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBVbmRlcmxpbmUgT2Zmc2V0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC11bmRlcmxpbmUtb2Zmc2V0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd1bmRlcmxpbmUtb2Zmc2V0JzogW1xuICAgICAgICAgICAgICAgIHsgJ3VuZGVybGluZS1vZmZzZXQnOiBbaXNOdW1iZXIsICdhdXRvJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgVHJhbnNmb3JtXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC10cmFuc2Zvcm1cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtdHJhbnNmb3JtJzogWyd1cHBlcmNhc2UnLCAnbG93ZXJjYXNlJywgJ2NhcGl0YWxpemUnLCAnbm9ybWFsLWNhc2UnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBPdmVyZmxvd1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtb3ZlcmZsb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtb3ZlcmZsb3cnOiBbJ3RleHQtZWxsaXBzaXMnLCAndGV4dC1jbGlwJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRydW5jYXRlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1vdmVyZmxvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB0cnVuY2F0ZTogWyd0cnVuY2F0ZSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IFdyYXBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LXdyYXBcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtd3JhcCc6IFt7IHRleHQ6IFsnd3JhcCcsICdub3dyYXAnLCAnYmFsYW5jZScsICdwcmV0dHknXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBJbmRlbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LWluZGVudFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBpbmRlbnQ6IFt7IGluZGVudDogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGFiIFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90YWItc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGFiLXNpemUnOiBbeyB0YWI6IFtpc0ludGVnZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBWZXJ0aWNhbCBBbGlnbm1lbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy92ZXJ0aWNhbC1hbGlnblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndmVydGljYWwtYWxpZ24nOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBhbGlnbjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJ2Jhc2VsaW5lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd0b3AnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ21pZGRsZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnYm90dG9tJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd0ZXh0LXRvcCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAndGV4dC1ib3R0b20nLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3N1YicsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc3VwZXInLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFdoaXRlc3BhY2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy93aGl0ZXNwYWNlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHdoaXRlc3BhY2U6IFtcbiAgICAgICAgICAgICAgICB7IHdoaXRlc3BhY2U6IFsnbm9ybWFsJywgJ25vd3JhcCcsICdwcmUnLCAncHJlLWxpbmUnLCAncHJlLXdyYXAnLCAnYnJlYWstc3BhY2VzJ10gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFdvcmQgQnJlYWtcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy93b3JkLWJyZWFrXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGJyZWFrOiBbeyBicmVhazogWydub3JtYWwnLCAnd29yZHMnLCAnYWxsJywgJ2tlZXAnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3ZlcmZsb3cgV3JhcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL292ZXJmbG93LXdyYXBcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgd3JhcDogW3sgd3JhcDogWydicmVhay13b3JkJywgJ2FueXdoZXJlJywgJ25vcm1hbCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBIeXBoZW5zXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvaHlwaGVuc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBoeXBoZW5zOiBbeyBoeXBoZW5zOiBbJ25vbmUnLCAnbWFudWFsJywgJ2F1dG8nXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udGVudFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2NvbnRlbnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgY29udGVudDogW3sgY29udGVudDogWydub25lJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBCYWNrZ3JvdW5kcyAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZ3JvdW5kIEF0dGFjaG1lbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLWF0dGFjaG1lbnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JnLWF0dGFjaG1lbnQnOiBbeyBiZzogWydmaXhlZCcsICdsb2NhbCcsICdzY3JvbGwnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2dyb3VuZCBDbGlwXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2dyb3VuZC1jbGlwXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1jbGlwJzogW3sgJ2JnLWNsaXAnOiBbJ2JvcmRlcicsICdwYWRkaW5nJywgJ2NvbnRlbnQnLCAndGV4dCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZ3JvdW5kIE9yaWdpblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tncm91bmQtb3JpZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1vcmlnaW4nOiBbeyAnYmctb3JpZ2luJzogWydib3JkZXInLCAncGFkZGluZycsICdjb250ZW50J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tncm91bmQgUG9zaXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLXBvc2l0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1wb3NpdGlvbic6IFt7IGJnOiBzY2FsZUJnUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2dyb3VuZCBSZXBlYXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLXJlcGVhdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmctcmVwZWF0JzogW3sgYmc6IHNjYWxlQmdSZXBlYXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2dyb3VuZCBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2dyb3VuZC1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1zaXplJzogW3sgYmc6IHNjYWxlQmdTaXplKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tncm91bmQgSW1hZ2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLWltYWdlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1pbWFnZSc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGJnOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGluZWFyOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHsgdG86IFsndCcsICd0cicsICdyJywgJ2JyJywgJ2InLCAnYmwnLCAnbCcsICd0bCddIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlzSW50ZWdlcixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJhZGlhbDogWycnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25pYzogWycnLCBpc0ludGVnZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdLFxuICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVJbWFnZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5SW1hZ2UsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tncm91bmQgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1jb2xvcic6IFt7IGJnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyYWRpZW50IENvbG9yIFN0b3BzIEZyb20gUG9zaXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmFkaWVudC1jb2xvci1zdG9wc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ3JhZGllbnQtZnJvbS1wb3MnOiBbeyBmcm9tOiBzY2FsZUdyYWRpZW50U3RvcFBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyYWRpZW50IENvbG9yIFN0b3BzIFZpYSBQb3NpdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyYWRpZW50LWNvbG9yLXN0b3BzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdncmFkaWVudC12aWEtcG9zJzogW3sgdmlhOiBzY2FsZUdyYWRpZW50U3RvcFBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyYWRpZW50IENvbG9yIFN0b3BzIFRvIFBvc2l0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JhZGllbnQtY29sb3Itc3RvcHNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dyYWRpZW50LXRvLXBvcyc6IFt7IHRvOiBzY2FsZUdyYWRpZW50U3RvcFBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyYWRpZW50IENvbG9yIFN0b3BzIEZyb21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmFkaWVudC1jb2xvci1zdG9wc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ3JhZGllbnQtZnJvbSc6IFt7IGZyb206IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JhZGllbnQgQ29sb3IgU3RvcHMgVmlhXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JhZGllbnQtY29sb3Itc3RvcHNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dyYWRpZW50LXZpYSc6IFt7IHZpYTogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmFkaWVudCBDb2xvciBTdG9wcyBUb1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyYWRpZW50LWNvbG9yLXN0b3BzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdncmFkaWVudC10byc6IFt7IHRvOiBzY2FsZUNvbG9yKCkgfV0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIEJvcmRlcnMgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICByb3VuZGVkOiBbeyByb3VuZGVkOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1zJzogW3sgJ3JvdW5kZWQtcyc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1lJzogW3sgJ3JvdW5kZWQtZSc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC10JzogW3sgJ3JvdW5kZWQtdCc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLXInOiBbeyAncm91bmRlZC1yJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBCb3R0b21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLWInOiBbeyAncm91bmRlZC1iJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1sJzogW3sgJ3JvdW5kZWQtbCc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgU3RhcnQgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLXNzJzogW3sgJ3JvdW5kZWQtc3MnOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIFN0YXJ0IEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtc2UnOiBbeyAncm91bmRlZC1zZSc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgRW5kIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtZWUnOiBbeyAncm91bmRlZC1lZSc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgRW5kIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1lcyc6IFt7ICdyb3VuZGVkLWVzJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBUb3AgTGVmdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtdGwnOiBbeyAncm91bmRlZC10bCc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgVG9wIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC10cic6IFt7ICdyb3VuZGVkLXRyJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBCb3R0b20gUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLWJyJzogW3sgJ3JvdW5kZWQtYnInOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIEJvdHRvbSBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1ibCc6IFt7ICdyb3VuZGVkLWJsJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFdpZHRoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdyc6IFt7IGJvcmRlcjogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggSW5saW5lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy14JzogW3sgJ2JvcmRlci14Jzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggQmxvY2tcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LXknOiBbeyAnYm9yZGVyLXknOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBJbmxpbmUgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LXMnOiBbeyAnYm9yZGVyLXMnOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBJbmxpbmUgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy1lJzogW3sgJ2JvcmRlci1lJzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggQmxvY2sgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LWJzJzogW3sgJ2JvcmRlci1icyc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFdpZHRoIEJsb2NrIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXctYmUnOiBbeyAnYm9yZGVyLWJlJzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy10JzogW3sgJ2JvcmRlci10Jzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LXInOiBbeyAnYm9yZGVyLXInOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBCb3R0b21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LWInOiBbeyAnYm9yZGVyLWInOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy1sJzogW3sgJ2JvcmRlci1sJzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBEaXZpZGUgV2lkdGggWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aCNiZXR3ZWVuLWNoaWxkcmVuXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdkaXZpZGUteCc6IFt7ICdkaXZpZGUteCc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRGl2aWRlIFdpZHRoIFggUmV2ZXJzZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aCNiZXR3ZWVuLWNoaWxkcmVuXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdkaXZpZGUteC1yZXZlcnNlJzogWydkaXZpZGUteC1yZXZlcnNlJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIERpdmlkZSBXaWR0aCBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoI2JldHdlZW4tY2hpbGRyZW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2RpdmlkZS15JzogW3sgJ2RpdmlkZS15Jzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBEaXZpZGUgV2lkdGggWSBSZXZlcnNlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoI2JldHdlZW4tY2hpbGRyZW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2RpdmlkZS15LXJldmVyc2UnOiBbJ2RpdmlkZS15LXJldmVyc2UnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFN0eWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXN0eWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItc3R5bGUnOiBbeyBib3JkZXI6IFsuLi5zY2FsZUxpbmVTdHlsZSgpLCAnaGlkZGVuJywgJ25vbmUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRGl2aWRlIFN0eWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXN0eWxlI3NldHRpbmctdGhlLWRpdmlkZXItc3R5bGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2RpdmlkZS1zdHlsZSc6IFt7IGRpdmlkZTogWy4uLnNjYWxlTGluZVN0eWxlKCksICdoaWRkZW4nLCAnbm9uZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1jb2xvcic6IFt7IGJvcmRlcjogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3IgSW5saW5lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3IteCc6IFt7ICdib3JkZXIteCc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIEJsb2NrXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3IteSc6IFt7ICdib3JkZXIteSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIElubGluZSBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXMnOiBbeyAnYm9yZGVyLXMnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xvciBJbmxpbmUgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3ItZSc6IFt7ICdib3JkZXItZSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIEJsb2NrIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3ItYnMnOiBbeyAnYm9yZGVyLWJzJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3IgQmxvY2sgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3ItYmUnOiBbeyAnYm9yZGVyLWJlJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3IgVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3ItdCc6IFt7ICdib3JkZXItdCc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3Itcic6IFt7ICdib3JkZXItcic6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIEJvdHRvbVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLWInOiBbeyAnYm9yZGVyLWInOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xvciBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3ItbCc6IFt7ICdib3JkZXItbCc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRGl2aWRlIENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZGl2aWRlLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdkaXZpZGUtY29sb3InOiBbeyBkaXZpZGU6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3V0bGluZSBTdHlsZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL291dGxpbmUtc3R5bGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ291dGxpbmUtc3R5bGUnOiBbeyBvdXRsaW5lOiBbLi4uc2NhbGVMaW5lU3R5bGUoKSwgJ25vbmUnLCAnaGlkZGVuJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE91dGxpbmUgT2Zmc2V0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3V0bGluZS1vZmZzZXRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ291dGxpbmUtb2Zmc2V0JzogW1xuICAgICAgICAgICAgICAgIHsgJ291dGxpbmUtb2Zmc2V0JzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3V0bGluZSBXaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL291dGxpbmUtd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ291dGxpbmUtdyc6IFtcbiAgICAgICAgICAgICAgICB7IG91dGxpbmU6IFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGVMZW5ndGgsIGlzQXJiaXRyYXJ5TGVuZ3RoXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3V0bGluZSBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL291dGxpbmUtY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ291dGxpbmUtY29sb3InOiBbeyBvdXRsaW5lOiBzY2FsZUNvbG9yKCkgfV0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIEVmZmVjdHMgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3ggU2hhZG93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNoYWRvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBzaGFkb3c6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIHNoYWRvdzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wXG4gICAgICAgICAgICAgICAgICAgICAgICAnJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2lubmVyJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lU2hhZG93LFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZVNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5U2hhZG93LFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3ggU2hhZG93IENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNoYWRvdyNzZXR0aW5nLXRoZS1zaGFkb3ctY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NoYWRvdy1jb2xvcic6IFt7IHNoYWRvdzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBCb3ggU2hhZG93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNoYWRvdyNhZGRpbmctYW4taW5zZXQtc2hhZG93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbnNldC1zaGFkb3cnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAnaW5zZXQtc2hhZG93JzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVJbnNldFNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgQm94IFNoYWRvdyBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JveC1zaGFkb3cjc2V0dGluZy10aGUtaW5zZXQtc2hhZG93LWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbnNldC1zaGFkb3ctY29sb3InOiBbeyAnaW5zZXQtc2hhZG93Jzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBSaW5nIFdpZHRoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNoYWRvdyNhZGRpbmctYS1yaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyaW5nLXcnOiBbeyByaW5nOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJpbmcgV2lkdGggSW5zZXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly92My50YWlsd2luZGNzcy5jb20vZG9jcy9yaW5nLXdpZHRoI2luc2V0LXJpbmdzXG4gICAgICAgICAgICAgKiBAZGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvYmxvYi92NC4wLjAvcGFja2FnZXMvdGFpbHdpbmRjc3Mvc3JjL3V0aWxpdGllcy50cyNMNDE1OFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncmluZy13LWluc2V0JzogWydyaW5nLWluc2V0J10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJpbmcgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3gtc2hhZG93I3NldHRpbmctdGhlLXJpbmctY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JpbmctY29sb3InOiBbeyByaW5nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJpbmcgT2Zmc2V0IFdpZHRoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdjMudGFpbHdpbmRjc3MuY29tL2RvY3MvcmluZy1vZmZzZXQtd2lkdGhcbiAgICAgICAgICAgICAqIEBkZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9ibG9iL3Y0LjAuMC9wYWNrYWdlcy90YWlsd2luZGNzcy9zcmMvdXRpbGl0aWVzLnRzI0w0MTU4XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyaW5nLW9mZnNldC13JzogW3sgJ3Jpbmctb2Zmc2V0JzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeUxlbmd0aF0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJpbmcgT2Zmc2V0IENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdjMudGFpbHdpbmRjc3MuY29tL2RvY3MvcmluZy1vZmZzZXQtY29sb3JcbiAgICAgICAgICAgICAqIEBkZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9ibG9iL3Y0LjAuMC9wYWNrYWdlcy90YWlsd2luZGNzcy9zcmMvdXRpbGl0aWVzLnRzI0w0MTU4XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyaW5nLW9mZnNldC1jb2xvcic6IFt7ICdyaW5nLW9mZnNldCc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgUmluZyBXaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JveC1zaGFkb3cjYWRkaW5nLWFuLWluc2V0LXJpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2luc2V0LXJpbmctdyc6IFt7ICdpbnNldC1yaW5nJzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBSaW5nIENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNoYWRvdyNzZXR0aW5nLXRoZS1pbnNldC1yaW5nLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbnNldC1yaW5nLWNvbG9yJzogW3sgJ2luc2V0LXJpbmcnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgU2hhZG93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1zaGFkb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtc2hhZG93JzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ3RleHQtc2hhZG93JzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVUZXh0U2hhZG93LFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZVNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5U2hhZG93LFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IFNoYWRvdyBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtc2hhZG93I3NldHRpbmctdGhlLXNoYWRvdy1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGV4dC1zaGFkb3ctY29sb3InOiBbeyAndGV4dC1zaGFkb3cnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE9wYWNpdHlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vcGFjaXR5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG9wYWNpdHk6IFt7IG9wYWNpdHk6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1peCBCbGVuZCBNb2RlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWl4LWJsZW5kLW1vZGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21peC1ibGVuZCc6IFt7ICdtaXgtYmxlbmQnOiBbLi4uc2NhbGVCbGVuZE1vZGUoKSwgJ3BsdXMtZGFya2VyJywgJ3BsdXMtbGlnaHRlciddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZ3JvdW5kIEJsZW5kIE1vZGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLWJsZW5kLW1vZGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JnLWJsZW5kJzogW3sgJ2JnLWJsZW5kJzogc2NhbGVCbGVuZE1vZGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBDbGlwXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay1jbGlwXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXNrLWNsaXAnOiBbXG4gICAgICAgICAgICAgICAgeyAnbWFzay1jbGlwJzogWydib3JkZXInLCAncGFkZGluZycsICdjb250ZW50JywgJ2ZpbGwnLCAnc3Ryb2tlJywgJ3ZpZXcnXSB9LFxuICAgICAgICAgICAgICAgICdtYXNrLW5vLWNsaXAnLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBDb21wb3NpdGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXNrLWNvbXBvc2l0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay1jb21wb3NpdGUnOiBbeyBtYXNrOiBbJ2FkZCcsICdzdWJ0cmFjdCcsICdpbnRlcnNlY3QnLCAnZXhjbHVkZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXNrIEltYWdlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay1pbWFnZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1saW5lYXItcG9zJzogW1xuICAgICAgICAgICAgICAgIHsgJ21hc2stbGluZWFyJzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWxpbmVhci1mcm9tLXBvcyc6IFt7ICdtYXNrLWxpbmVhci1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtbGluZWFyLXRvLXBvcyc6IFt7ICdtYXNrLWxpbmVhci10byc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWxpbmVhci1mcm9tLWNvbG9yJzogW3sgJ21hc2stbGluZWFyLWZyb20nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1saW5lYXItdG8tY29sb3InOiBbeyAnbWFzay1saW5lYXItdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS10LWZyb20tcG9zJzogW3sgJ21hc2stdC1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtdC10by1wb3MnOiBbeyAnbWFzay10LXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtdC1mcm9tLWNvbG9yJzogW3sgJ21hc2stdC1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtdC10by1jb2xvcic6IFt7ICdtYXNrLXQtdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yLWZyb20tcG9zJzogW3sgJ21hc2stci1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2Utci10by1wb3MnOiBbeyAnbWFzay1yLXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2Utci1mcm9tLWNvbG9yJzogW3sgJ21hc2stci1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2Utci10by1jb2xvcic6IFt7ICdtYXNrLXItdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1iLWZyb20tcG9zJzogW3sgJ21hc2stYi1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtYi10by1wb3MnOiBbeyAnbWFzay1iLXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtYi1mcm9tLWNvbG9yJzogW3sgJ21hc2stYi1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtYi10by1jb2xvcic6IFt7ICdtYXNrLWItdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1sLWZyb20tcG9zJzogW3sgJ21hc2stbC1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtbC10by1wb3MnOiBbeyAnbWFzay1sLXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtbC1mcm9tLWNvbG9yJzogW3sgJ21hc2stbC1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtbC10by1jb2xvcic6IFt7ICdtYXNrLWwtdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS14LWZyb20tcG9zJzogW3sgJ21hc2steC1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteC10by1wb3MnOiBbeyAnbWFzay14LXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteC1mcm9tLWNvbG9yJzogW3sgJ21hc2steC1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteC10by1jb2xvcic6IFt7ICdtYXNrLXgtdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS15LWZyb20tcG9zJzogW3sgJ21hc2steS1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteS10by1wb3MnOiBbeyAnbWFzay15LXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteS1mcm9tLWNvbG9yJzogW3sgJ21hc2steS1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteS10by1jb2xvcic6IFt7ICdtYXNrLXktdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yYWRpYWwnOiBbeyAnbWFzay1yYWRpYWwnOiBbaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yYWRpYWwtZnJvbS1wb3MnOiBbeyAnbWFzay1yYWRpYWwtZnJvbSc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXJhZGlhbC10by1wb3MnOiBbeyAnbWFzay1yYWRpYWwtdG8nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yYWRpYWwtZnJvbS1jb2xvcic6IFt7ICdtYXNrLXJhZGlhbC1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtcmFkaWFsLXRvLWNvbG9yJzogW3sgJ21hc2stcmFkaWFsLXRvJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtcmFkaWFsLXNoYXBlJzogW3sgbWFzazogWydjaXJjbGUnLCAnZWxsaXBzZSddIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtcmFkaWFsLXNpemUnOiBbXG4gICAgICAgICAgICAgICAgeyAnbWFzay1yYWRpYWwnOiBbeyBjbG9zZXN0OiBbJ3NpZGUnLCAnY29ybmVyJ10sIGZhcnRoZXN0OiBbJ3NpZGUnLCAnY29ybmVyJ10gfV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yYWRpYWwtcG9zJzogW3sgJ21hc2stcmFkaWFsLWF0Jzogc2NhbGVQb3NpdGlvbldpdGhBcmJpdHJhcnkoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWNvbmljLXBvcyc6IFtcbiAgICAgICAgICAgICAgICB7ICdtYXNrLWNvbmljJzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWNvbmljLWZyb20tcG9zJzogW3sgJ21hc2stY29uaWMtZnJvbSc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWNvbmljLXRvLXBvcyc6IFt7ICdtYXNrLWNvbmljLXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtY29uaWMtZnJvbS1jb2xvcic6IFt7ICdtYXNrLWNvbmljLWZyb20nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1jb25pYy10by1jb2xvcic6IFt7ICdtYXNrLWNvbmljLXRvJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXNrIE1vZGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXNrLW1vZGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2stbW9kZSc6IFt7IG1hc2s6IFsnYWxwaGEnLCAnbHVtaW5hbmNlJywgJ21hdGNoJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hc2sgT3JpZ2luXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay1vcmlnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2stb3JpZ2luJzogW1xuICAgICAgICAgICAgICAgIHsgJ21hc2stb3JpZ2luJzogWydib3JkZXInLCAncGFkZGluZycsICdjb250ZW50JywgJ2ZpbGwnLCAnc3Ryb2tlJywgJ3ZpZXcnXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBQb3NpdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hc2stcG9zaXRpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2stcG9zaXRpb24nOiBbeyBtYXNrOiBzY2FsZUJnUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBSZXBlYXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXNrLXJlcGVhdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay1yZXBlYXQnOiBbeyBtYXNrOiBzY2FsZUJnUmVwZWF0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hc2sgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hc2stc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay1zaXplJzogW3sgbWFzazogc2NhbGVCZ1NpemUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBUeXBlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay10eXBlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXNrLXR5cGUnOiBbeyAnbWFzay10eXBlJzogWydhbHBoYScsICdsdW1pbmFuY2UnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBJbWFnZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hc2staW1hZ2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2staW1hZ2UnOiBbeyBtYXNrOiBbJ25vbmUnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gRmlsdGVycyAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZpbHRlclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZpbHRlclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBmaWx0ZXI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGZpbHRlcjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjMuMC4wXG4gICAgICAgICAgICAgICAgICAgICAgICAnJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCbHVyXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmx1clxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBibHVyOiBbeyBibHVyOiBzY2FsZUJsdXIoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQnJpZ2h0bmVzc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JyaWdodG5lc3NcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYnJpZ2h0bmVzczogW3sgYnJpZ2h0bmVzczogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udHJhc3RcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9jb250cmFzdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBjb250cmFzdDogW3sgY29udHJhc3Q6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIERyb3AgU2hhZG93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZHJvcC1zaGFkb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2Ryb3Atc2hhZG93JzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ2Ryb3Atc2hhZG93JzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wXG4gICAgICAgICAgICAgICAgICAgICAgICAnJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lRHJvcFNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRHJvcCBTaGFkb3cgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9maWx0ZXItZHJvcC1zaGFkb3cjc2V0dGluZy10aGUtc2hhZG93LWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdkcm9wLXNoYWRvdy1jb2xvcic6IFt7ICdkcm9wLXNoYWRvdyc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JheXNjYWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JheXNjYWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGdyYXlzY2FsZTogW3sgZ3JheXNjYWxlOiBbJycsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSHVlIFJvdGF0ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2h1ZS1yb3RhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2h1ZS1yb3RhdGUnOiBbeyAnaHVlLXJvdGF0ZSc6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEludmVydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ludmVydFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBpbnZlcnQ6IFt7IGludmVydDogWycnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNhdHVyYXRlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2F0dXJhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc2F0dXJhdGU6IFt7IHNhdHVyYXRlOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTZXBpYVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3NlcGlhXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHNlcGlhOiBbeyBzZXBpYTogWycnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tkcm9wIEZpbHRlclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLWZpbHRlclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3AtZmlsdGVyJzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ2JhY2tkcm9wLWZpbHRlcic6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHYzLjAuMFxuICAgICAgICAgICAgICAgICAgICAgICAgJycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgQmx1clxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLWJsdXJcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JhY2tkcm9wLWJsdXInOiBbeyAnYmFja2Ryb3AtYmx1cic6IHNjYWxlQmx1cigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBCcmlnaHRuZXNzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2Ryb3AtYnJpZ2h0bmVzc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3AtYnJpZ2h0bmVzcyc6IFtcbiAgICAgICAgICAgICAgICB7ICdiYWNrZHJvcC1icmlnaHRuZXNzJzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgQ29udHJhc3RcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZHJvcC1jb250cmFzdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3AtY29udHJhc3QnOiBbXG4gICAgICAgICAgICAgICAgeyAnYmFja2Ryb3AtY29udHJhc3QnOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBHcmF5c2NhbGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZHJvcC1ncmF5c2NhbGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JhY2tkcm9wLWdyYXlzY2FsZSc6IFtcbiAgICAgICAgICAgICAgICB7ICdiYWNrZHJvcC1ncmF5c2NhbGUnOiBbJycsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgSHVlIFJvdGF0ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLWh1ZS1yb3RhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JhY2tkcm9wLWh1ZS1yb3RhdGUnOiBbXG4gICAgICAgICAgICAgICAgeyAnYmFja2Ryb3AtaHVlLXJvdGF0ZSc6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tkcm9wIEludmVydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLWludmVydFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3AtaW52ZXJ0JzogW1xuICAgICAgICAgICAgICAgIHsgJ2JhY2tkcm9wLWludmVydCc6IFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBPcGFjaXR5XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2Ryb3Atb3BhY2l0eVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3Atb3BhY2l0eSc6IFtcbiAgICAgICAgICAgICAgICB7ICdiYWNrZHJvcC1vcGFjaXR5JzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgU2F0dXJhdGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZHJvcC1zYXR1cmF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3Atc2F0dXJhdGUnOiBbXG4gICAgICAgICAgICAgICAgeyAnYmFja2Ryb3Atc2F0dXJhdGUnOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBTZXBpYVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLXNlcGlhXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiYWNrZHJvcC1zZXBpYSc6IFtcbiAgICAgICAgICAgICAgICB7ICdiYWNrZHJvcC1zZXBpYSc6IFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIFRhYmxlcyAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbGxhcHNlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbGxhcHNlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sbGFwc2UnOiBbeyBib3JkZXI6IFsnY29sbGFwc2UnLCAnc2VwYXJhdGUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFNwYWNpbmdcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItc3BhY2luZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXNwYWNpbmcnOiBbeyAnYm9yZGVyLXNwYWNpbmcnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgU3BhY2luZyBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXNwYWNpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1zcGFjaW5nLXgnOiBbeyAnYm9yZGVyLXNwYWNpbmcteCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBTcGFjaW5nIFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItc3BhY2luZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXNwYWNpbmcteSc6IFt7ICdib3JkZXItc3BhY2luZy15Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGFibGUgTGF5b3V0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGFibGUtbGF5b3V0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0YWJsZS1sYXlvdXQnOiBbeyB0YWJsZTogWydhdXRvJywgJ2ZpeGVkJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENhcHRpb24gU2lkZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2NhcHRpb24tc2lkZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBjYXB0aW9uOiBbeyBjYXB0aW9uOiBbJ3RvcCcsICdib3R0b20nXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gVHJhbnNpdGlvbnMgYW5kIEFuaW1hdGlvbiAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zaXRpb24gUHJvcGVydHlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2l0aW9uLXByb3BlcnR5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHRyYW5zaXRpb246IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICcnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2FsbCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnY29sb3JzJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdvcGFjaXR5JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdzaGFkb3cnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3RyYW5zZm9ybScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNpdGlvbiBCZWhhdmlvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zaXRpb24tYmVoYXZpb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RyYW5zaXRpb24tYmVoYXZpb3InOiBbeyB0cmFuc2l0aW9uOiBbJ25vcm1hbCcsICdkaXNjcmV0ZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2l0aW9uIER1cmF0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNpdGlvbi1kdXJhdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBkdXJhdGlvbjogW3sgZHVyYXRpb246IFtpc051bWJlciwgJ2luaXRpYWwnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNpdGlvbiBUaW1pbmcgRnVuY3Rpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBlYXNlOiBbXG4gICAgICAgICAgICAgICAgeyBlYXNlOiBbJ2xpbmVhcicsICdpbml0aWFsJywgdGhlbWVFYXNlLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNpdGlvbiBEZWxheVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zaXRpb24tZGVsYXlcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZGVsYXk6IFt7IGRlbGF5OiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBBbmltYXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9hbmltYXRpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYW5pbWF0ZTogW3sgYW5pbWF0ZTogWydub25lJywgdGhlbWVBbmltYXRlLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gVHJhbnNmb3JtcyAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tmYWNlIFZpc2liaWxpdHlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZmFjZS12aXNpYmlsaXR5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGJhY2tmYWNlOiBbeyBiYWNrZmFjZTogWydoaWRkZW4nLCAndmlzaWJsZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQZXJzcGVjdGl2ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BlcnNwZWN0aXZlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHBlcnNwZWN0aXZlOiBbXG4gICAgICAgICAgICAgICAgeyBwZXJzcGVjdGl2ZTogW3RoZW1lUGVyc3BlY3RpdmUsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQZXJzcGVjdGl2ZSBPcmlnaW5cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wZXJzcGVjdGl2ZS1vcmlnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3BlcnNwZWN0aXZlLW9yaWdpbic6IFt7ICdwZXJzcGVjdGl2ZS1vcmlnaW4nOiBzY2FsZVBvc2l0aW9uV2l0aEFyYml0cmFyeSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBSb3RhdGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9yb3RhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcm90YXRlOiBbeyByb3RhdGU6IHNjYWxlUm90YXRlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJvdGF0ZSBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvcm90YXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3RhdGUteCc6IFt7ICdyb3RhdGUteCc6IHNjYWxlUm90YXRlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJvdGF0ZSBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvcm90YXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3RhdGUteSc6IFt7ICdyb3RhdGUteSc6IHNjYWxlUm90YXRlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJvdGF0ZSBaXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvcm90YXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3RhdGUteic6IFt7ICdyb3RhdGUteic6IHNjYWxlUm90YXRlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjYWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2NhbGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc2NhbGU6IFt7IHNjYWxlOiBzY2FsZVNjYWxlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjYWxlIFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY2FsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2NhbGUteCc6IFt7ICdzY2FsZS14Jzogc2NhbGVTY2FsZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY2FsZSBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2NhbGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NjYWxlLXknOiBbeyAnc2NhbGUteSc6IHNjYWxlU2NhbGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2NhbGUgWlxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3NjYWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY2FsZS16JzogW3sgJ3NjYWxlLXonOiBzY2FsZVNjYWxlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjYWxlIDNEXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2NhbGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NjYWxlLTNkJzogWydzY2FsZS0zZCddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTa2V3XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2tld1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBza2V3OiBbeyBza2V3OiBzY2FsZVNrZXcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2tldyBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2tld1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2tldy14JzogW3sgJ3NrZXcteCc6IHNjYWxlU2tldygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTa2V3IFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9za2V3XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdza2V3LXknOiBbeyAnc2tldy15Jzogc2NhbGVTa2V3KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zZm9ybVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zZm9ybVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB0cmFuc2Zvcm06IFtcbiAgICAgICAgICAgICAgICB7IHRyYW5zZm9ybTogW2lzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWUsICcnLCAnbm9uZScsICdncHUnLCAnY3B1J10gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zZm9ybSBPcmlnaW5cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2Zvcm0tb3JpZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0cmFuc2Zvcm0tb3JpZ2luJzogW3sgb3JpZ2luOiBzY2FsZVBvc2l0aW9uV2l0aEFyYml0cmFyeSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2Zvcm0gU3R5bGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2Zvcm0tc3R5bGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RyYW5zZm9ybS1zdHlsZSc6IFt7IHRyYW5zZm9ybTogWyczZCcsICdmbGF0J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zZm9ybSBCb3hcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzEzMjQ4XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0cmFuc2Zvcm0tYm94JzogW3sgdHJhbnNmb3JtOiBbJ2NvbnRlbnQnLCAnYm9yZGVyJywgJ2ZpbGwnLCAnc3Ryb2tlJywgJ3ZpZXcnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNsYXRlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNsYXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHRyYW5zbGF0ZTogW3sgdHJhbnNsYXRlOiBzY2FsZVRyYW5zbGF0ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2xhdGUgWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zbGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndHJhbnNsYXRlLXgnOiBbeyAndHJhbnNsYXRlLXgnOiBzY2FsZVRyYW5zbGF0ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2xhdGUgWVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zbGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndHJhbnNsYXRlLXknOiBbeyAndHJhbnNsYXRlLXknOiBzY2FsZVRyYW5zbGF0ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2xhdGUgWlxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zbGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndHJhbnNsYXRlLXonOiBbeyAndHJhbnNsYXRlLXonOiBzY2FsZVRyYW5zbGF0ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2xhdGUgTm9uZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zbGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndHJhbnNsYXRlLW5vbmUnOiBbJ3RyYW5zbGF0ZS1ub25lJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zbGF0ZSAzRFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTMyNDhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RyYW5zbGF0ZS0zZCc6IFsndHJhbnNsYXRlLTNkJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFpvb21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy96b29tXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHpvb206IFt7IHpvb206IFtpc0ludGVnZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBJbnRlcmFjdGl2aXR5IC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQWNjZW50IENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYWNjZW50LWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGFjY2VudDogW3sgYWNjZW50OiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEFwcGVhcmFuY2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9hcHBlYXJhbmNlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGFwcGVhcmFuY2U6IFt7IGFwcGVhcmFuY2U6IFsnbm9uZScsICdhdXRvJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENhcmV0IENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvanVzdC1pbi10aW1lLW1vZGUjY2FyZXQtY29sb3ItdXRpbGl0aWVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjYXJldC1jb2xvcic6IFt7IGNhcmV0OiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbG9yIFNjaGVtZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2NvbG9yLXNjaGVtZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29sb3Itc2NoZW1lJzogW1xuICAgICAgICAgICAgICAgIHsgc2NoZW1lOiBbJ25vcm1hbCcsICdkYXJrJywgJ2xpZ2h0JywgJ2xpZ2h0LWRhcmsnLCAnb25seS1kYXJrJywgJ29ubHktbGlnaHQnXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ3Vyc29yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvY3Vyc29yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGN1cnNvcjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgY3Vyc29yOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnZGVmYXVsdCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAncG9pbnRlcicsXG4gICAgICAgICAgICAgICAgICAgICAgICAnd2FpdCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAndGV4dCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbW92ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnaGVscCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm90LWFsbG93ZWQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2NvbnRleHQtbWVudScsXG4gICAgICAgICAgICAgICAgICAgICAgICAncHJvZ3Jlc3MnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2NlbGwnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2Nyb3NzaGFpcicsXG4gICAgICAgICAgICAgICAgICAgICAgICAndmVydGljYWwtdGV4dCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnYWxpYXMnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2NvcHknLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vLWRyb3AnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2dyYWInLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2dyYWJiaW5nJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdhbGwtc2Nyb2xsJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdjb2wtcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdyb3ctcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICduLXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnZS1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3MtcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd3LXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbmUtcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdudy1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3NlLXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc3ctcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdldy1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25zLXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbmVzdy1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ253c2UtcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd6b29tLWluJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd6b29tLW91dCcsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmllbGQgU2l6aW5nXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmllbGQtc2l6aW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmaWVsZC1zaXppbmcnOiBbeyAnZmllbGQtc2l6aW5nJzogWydmaXhlZCcsICdjb250ZW50J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBvaW50ZXIgRXZlbnRzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcG9pbnRlci1ldmVudHNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3BvaW50ZXItZXZlbnRzJzogW3sgJ3BvaW50ZXItZXZlbnRzJzogWydhdXRvJywgJ25vbmUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUmVzaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcmVzaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHJlc2l6ZTogW3sgcmVzaXplOiBbJ25vbmUnLCAnJywgJ3knLCAneCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgQmVoYXZpb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtYmVoYXZpb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1iZWhhdmlvcic6IFt7IHNjcm9sbDogWydhdXRvJywgJ3Ntb290aCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGxiYXIgVGh1bWIgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGxiYXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbGJhci10aHVtYi1jb2xvcic6IFt7ICdzY3JvbGxiYXItdGh1bWInOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbGJhciBUcmFjayBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbGJhci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsYmFyLXRyYWNrLWNvbG9yJzogW3sgJ3Njcm9sbGJhci10cmFjayc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsYmFyIEd1dHRlclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbGJhci1ndXR0ZXJcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbGJhci1ndXR0ZXInOiBbeyAnc2Nyb2xsYmFyLWd1dHRlcic6IFsnYXV0bycsICdzdGFibGUnLCAnYm90aCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGxiYXIgV2lkdGhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGxiYXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbGJhci13JzogW3sgc2Nyb2xsYmFyOiBbJ2F1dG8nLCAndGhpbicsICdub25lJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW5cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbSc6IFt7ICdzY3JvbGwtbSc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gSW5saW5lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW14JzogW3sgJ3Njcm9sbC1teCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gQmxvY2tcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbXknOiBbeyAnc2Nyb2xsLW15Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBJbmxpbmUgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbXMnOiBbeyAnc2Nyb2xsLW1zJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBJbmxpbmUgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW1lJzogW3sgJ3Njcm9sbC1tZSc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gQmxvY2sgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbWJzJzogW3sgJ3Njcm9sbC1tYnMnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgTWFyZ2luIEJsb2NrIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1tYmUnOiBbeyAnc2Nyb2xsLW1iZSc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW10JzogW3sgJ3Njcm9sbC1tdCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbXInOiBbeyAnc2Nyb2xsLW1yJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBCb3R0b21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbWInOiBbeyAnc2Nyb2xsLW1iJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW1sJzogW3sgJ3Njcm9sbC1tbCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBQYWRkaW5nXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wJzogW3sgJ3Njcm9sbC1wJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgSW5saW5lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1weCc6IFt7ICdzY3JvbGwtcHgnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBCbG9ja1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcHknOiBbeyAnc2Nyb2xsLXB5Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgSW5saW5lIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wcyc6IFt7ICdzY3JvbGwtcHMnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBJbmxpbmUgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wZSc6IFt7ICdzY3JvbGwtcGUnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBCbG9jayBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcGJzJzogW3sgJ3Njcm9sbC1wYnMnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBCbG9jayBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLXBiZSc6IFt7ICdzY3JvbGwtcGJlJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wdCc6IFt7ICdzY3JvbGwtcHQnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBSaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcHInOiBbeyAnc2Nyb2xsLXByJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgQm90dG9tXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wYic6IFt7ICdzY3JvbGwtcGInOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wbCc6IFt7ICdzY3JvbGwtcGwnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgU25hcCBBbGlnblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1zbmFwLWFsaWduXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzbmFwLWFsaWduJzogW3sgc25hcDogWydzdGFydCcsICdlbmQnLCAnY2VudGVyJywgJ2FsaWduLW5vbmUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFNuYXAgU3RvcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1zbmFwLXN0b3BcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NuYXAtc3RvcCc6IFt7IHNuYXA6IFsnbm9ybWFsJywgJ2Fsd2F5cyddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgU25hcCBUeXBlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXNuYXAtdHlwZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc25hcC10eXBlJzogW3sgc25hcDogWydub25lJywgJ3gnLCAneScsICdib3RoJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBTbmFwIFR5cGUgU3RyaWN0bmVzc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1zbmFwLXR5cGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NuYXAtc3RyaWN0bmVzcyc6IFt7IHNuYXA6IFsnbWFuZGF0b3J5JywgJ3Byb3hpbWl0eSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUb3VjaCBBY3Rpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3VjaC1hY3Rpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgdG91Y2g6IFt7IHRvdWNoOiBbJ2F1dG8nLCAnbm9uZScsICdtYW5pcHVsYXRpb24nXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVG91Y2ggQWN0aW9uIFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3VjaC1hY3Rpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RvdWNoLXgnOiBbeyAndG91Y2gtcGFuJzogWyd4JywgJ2xlZnQnLCAncmlnaHQnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVG91Y2ggQWN0aW9uIFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3VjaC1hY3Rpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RvdWNoLXknOiBbeyAndG91Y2gtcGFuJzogWyd5JywgJ3VwJywgJ2Rvd24nXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVG91Y2ggQWN0aW9uIFBpbmNoIFpvb21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3VjaC1hY3Rpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RvdWNoLXB6JzogWyd0b3VjaC1waW5jaC16b29tJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFVzZXIgU2VsZWN0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdXNlci1zZWxlY3RcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc2VsZWN0OiBbeyBzZWxlY3Q6IFsnbm9uZScsICd0ZXh0JywgJ2FsbCcsICdhdXRvJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFdpbGwgQ2hhbmdlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvd2lsbC1jaGFuZ2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3dpbGwtY2hhbmdlJzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ3dpbGwtY2hhbmdlJzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJ2F1dG8nLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3Njcm9sbCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnY29udGVudHMnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3RyYW5zZm9ybScsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBTVkcgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZpbGxcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9maWxsXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGZpbGw6IFt7IGZpbGw6IFsnbm9uZScsIC4uLnNjYWxlQ29sb3IoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFN0cm9rZSBXaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3N0cm9rZS13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc3Ryb2tlLXcnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBzdHJva2U6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzTnVtYmVyLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZUxlbmd0aCxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5TGVuZ3RoLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlOdW1iZXIsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFN0cm9rZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3N0cm9rZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBzdHJva2U6IFt7IHN0cm9rZTogWydub25lJywgLi4uc2NhbGVDb2xvcigpXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gQWNjZXNzaWJpbGl0eSAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvcmNlZCBDb2xvciBBZGp1c3RcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb3JjZWQtY29sb3ItYWRqdXN0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmb3JjZWQtY29sb3ItYWRqdXN0JzogW3sgJ2ZvcmNlZC1jb2xvci1hZGp1c3QnOiBbJ2F1dG8nLCAnbm9uZSddIH1dLFxuICAgICAgICB9LFxuICAgICAgICBjb25mbGljdGluZ0NsYXNzR3JvdXBzOiB7XG4gICAgICAgICAgICAnY29udGFpbmVyLW5hbWVkJzogWydjb250YWluZXItdHlwZSddLFxuICAgICAgICAgICAgb3ZlcmZsb3c6IFsnb3ZlcmZsb3cteCcsICdvdmVyZmxvdy15J10sXG4gICAgICAgICAgICBvdmVyc2Nyb2xsOiBbJ292ZXJzY3JvbGwteCcsICdvdmVyc2Nyb2xsLXknXSxcbiAgICAgICAgICAgIGluc2V0OiBbXG4gICAgICAgICAgICAgICAgJ2luc2V0LXgnLFxuICAgICAgICAgICAgICAgICdpbnNldC15JyxcbiAgICAgICAgICAgICAgICAnaW5zZXQtYnMnLFxuICAgICAgICAgICAgICAgICdpbnNldC1iZScsXG4gICAgICAgICAgICAgICAgJ3N0YXJ0JyxcbiAgICAgICAgICAgICAgICAnZW5kJyxcbiAgICAgICAgICAgICAgICAndG9wJyxcbiAgICAgICAgICAgICAgICAncmlnaHQnLFxuICAgICAgICAgICAgICAgICdib3R0b20nLFxuICAgICAgICAgICAgICAgICdsZWZ0JyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnaW5zZXQteCc6IFsnc3RhcnQnLCAnZW5kJywgJ3JpZ2h0JywgJ2xlZnQnXSxcbiAgICAgICAgICAgICdpbnNldC15JzogWydpbnNldC1icycsICdpbnNldC1iZScsICd0b3AnLCAnYm90dG9tJ10sXG4gICAgICAgICAgICBmbGV4OiBbJ2Jhc2lzJywgJ2dyb3cnLCAnc2hyaW5rJ10sXG4gICAgICAgICAgICBnYXA6IFsnZ2FwLXgnLCAnZ2FwLXknXSxcbiAgICAgICAgICAgICdwbGFjZS1jb250ZW50JzogWydhbGlnbi1jb250ZW50JywgJ2p1c3RpZnktY29udGVudCddLFxuICAgICAgICAgICAgJ3BsYWNlLWl0ZW1zJzogWydhbGlnbi1pdGVtcycsICdqdXN0aWZ5LWl0ZW1zJ10sXG4gICAgICAgICAgICAncGxhY2Utc2VsZic6IFsnYWxpZ24tc2VsZicsICdqdXN0aWZ5LXNlbGYnXSxcbiAgICAgICAgICAgIHA6IFsncHgnLCAncHknLCAncHMnLCAncGUnLCAncGJzJywgJ3BiZScsICdwdCcsICdwcicsICdwYicsICdwbCddLFxuICAgICAgICAgICAgcHg6IFsncHMnLCAncGUnLCAncHInLCAncGwnXSxcbiAgICAgICAgICAgIHB5OiBbJ3BicycsICdwYmUnLCAncHQnLCAncGInXSxcbiAgICAgICAgICAgIG06IFsnbXgnLCAnbXknLCAnbXMnLCAnbWUnLCAnbWJzJywgJ21iZScsICdtdCcsICdtcicsICdtYicsICdtbCddLFxuICAgICAgICAgICAgbXg6IFsnbXMnLCAnbWUnLCAnbXInLCAnbWwnXSxcbiAgICAgICAgICAgIG15OiBbJ21icycsICdtYmUnLCAnbXQnLCAnbWInXSxcbiAgICAgICAgICAgIHNpemU6IFsndycsICdoJ10sXG4gICAgICAgICAgICAvLyBLZXB0IGZvciBjb21wYXRpYmlsaXR5IGFsdGhvdWdoIFRhaWx3aW5kIENTUyB2NCBkb2Vzbid0IG5lZWQgaXQ6IGZvbnQgc2l6ZXMgd2l0aG91dCBhIGxpbmUtaGVpZ2h0IG1vZGlmaWVyIGRvbid0IG92ZXJyaWRlIGFuIGVhcmxpZXIgYGxlYWRpbmctKmAgY2xhc3MgKHNlZSBgY29uZmxpY3RpbmdDbGFzc0dyb3VwTW9kaWZpZXJzYCBiZWxvdykuIFJlbW92aW5nIGl0IGluIHYzLjcuMSBjaGFuZ2VkIG1lcmdlIHJlc3VsdHMgdGhhdCBwcm9qZWN0cyByZWxpZWQgb24sIHNvIGl0IHdhcyByZXN0b3JlZCBhbmQgc3RheXMgdW50aWwgdGhlIG5leHQgbWFqb3IgdmVyc2lvbi4gT3ZlcnJpZGluZyBpdCB3aXRoIGFuIGVtcHR5IGFycmF5IG9wdHMgaW50byB0aGUgVGFpbHdpbmQgQ1NTIHY0IGJlaGF2aW9yLCBzZWUgdGhlIGNvbmZpZ3VyYXRpb24gZG9jcy5cbiAgICAgICAgICAgICdmb250LXNpemUnOiBbJ2xlYWRpbmcnXSxcbiAgICAgICAgICAgICdmdm4tbm9ybWFsJzogW1xuICAgICAgICAgICAgICAgICdmdm4tb3JkaW5hbCcsXG4gICAgICAgICAgICAgICAgJ2Z2bi1zbGFzaGVkLXplcm8nLFxuICAgICAgICAgICAgICAgICdmdm4tZmlndXJlJyxcbiAgICAgICAgICAgICAgICAnZnZuLXNwYWNpbmcnLFxuICAgICAgICAgICAgICAgICdmdm4tZnJhY3Rpb24nLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdmdm4tb3JkaW5hbCc6IFsnZnZuLW5vcm1hbCddLFxuICAgICAgICAgICAgJ2Z2bi1zbGFzaGVkLXplcm8nOiBbJ2Z2bi1ub3JtYWwnXSxcbiAgICAgICAgICAgICdmdm4tZmlndXJlJzogWydmdm4tbm9ybWFsJ10sXG4gICAgICAgICAgICAnZnZuLXNwYWNpbmcnOiBbJ2Z2bi1ub3JtYWwnXSxcbiAgICAgICAgICAgICdmdm4tZnJhY3Rpb24nOiBbJ2Z2bi1ub3JtYWwnXSxcbiAgICAgICAgICAgICdsaW5lLWNsYW1wJzogWydkaXNwbGF5JywgJ292ZXJmbG93J10sXG4gICAgICAgICAgICAvLyBUYWlsd2luZCBlbWl0cyBgdHJ1bmNhdGVgIGJlZm9yZSB0aGUgYG92ZXJmbG93YCwgYHRleHQtb3ZlcmZsb3dgIGFuZCBgd2hpdGVzcGFjZWAgdXRpbGl0aWVzLCBzbyBrZWVwaW5nIGFuIGVhcmxpZXIgYG92ZXJmbG93LXgtYXV0b2Agb3IgYHdoaXRlc3BhY2Utbm9ybWFsYCB1bmRvZXMgcGFydCBvZiBpdC4gQSBsYXRlciBvbmUgaXMgbWVhbnQgdG8gb3ZlcnJpZGUganVzdCBpdHMgb3duIHByb3BlcnR5LlxuICAgICAgICAgICAgdHJ1bmNhdGU6IFsndGV4dC1vdmVyZmxvdycsICdvdmVyZmxvdycsICdvdmVyZmxvdy14JywgJ292ZXJmbG93LXknLCAnd2hpdGVzcGFjZSddLFxuICAgICAgICAgICAgLy8gVGFpbHdpbmQgZW1pdHMgdGhlc2UgdXRpbGl0aWVzIGFmdGVyIGBzci1vbmx5YCwgc28ga2VlcGluZyBhbiBlYXJsaWVyIGByZWxhdGl2ZWAgb3IgYHAtNGAgdW5kb2VzIHRoZSBoaWRlLiBSZW1vdmluZyB0aGVtIGlzIHNhZmUgYmVjYXVzZSBgbm90LXNyLW9ubHlgIHJlc2V0cyB0aGUgc2FtZSBwcm9wZXJ0aWVzIHdoZW4gdGhlIGVsZW1lbnQgaXMgcmV2ZWFsZWQuXG4gICAgICAgICAgICAvLyBCb3JkZXIgd2lkdGggYW5kIG1pbi9tYXggc2l6ZXMgc3RheSBpbmRlcGVuZGVudCBiZWNhdXNlIGBub3Qtc3Itb25seWAgZG9lc24ndCByZXNldCB0aGVtLCBzbyB0aGV5IHN0aWxsIGFwcGx5IG9uY2UgdGhlIGVsZW1lbnQgaXMgcmV2ZWFsZWQuIFdoaWxlIGhpZGRlbiB0aGV5IGRvbid0IHVuZG8gdGhlIGhpZGU6IHRoZSBlbGVtZW50IGlzIGFic29sdXRlbHkgcG9zaXRpb25lZCBhbmQgY2xpcHBlZCBhd2F5LlxuICAgICAgICAgICAgLy8gYG5vdC1zci1vbmx5YCBvbmx5IGNvbmZsaWN0cyB3aXRoIGBzci1vbmx5YDogVGFpbHdpbmQgZW1pdHMgdGhlc2UgdXRpbGl0aWVzIGFmdGVyIGl0IHRvbywgc28gYW4gZWFybGllciBgcmVsYXRpdmVgIG9yIGBwLTRgIGlzIG1lYW50IHRvIGFwcGx5IG9uY2UgdGhlIGVsZW1lbnQgaXMgdmlzaWJsZS5cbiAgICAgICAgICAgIHNyOiBbXG4gICAgICAgICAgICAgICAgJ25vdC1zcicsXG4gICAgICAgICAgICAgICAgJ3Bvc2l0aW9uJyxcbiAgICAgICAgICAgICAgICAnc2l6ZScsXG4gICAgICAgICAgICAgICAgJ3cnLFxuICAgICAgICAgICAgICAgICdoJyxcbiAgICAgICAgICAgICAgICAncCcsXG4gICAgICAgICAgICAgICAgJ3B4JyxcbiAgICAgICAgICAgICAgICAncHknLFxuICAgICAgICAgICAgICAgICdwcycsXG4gICAgICAgICAgICAgICAgJ3BlJyxcbiAgICAgICAgICAgICAgICAncGJzJyxcbiAgICAgICAgICAgICAgICAncGJlJyxcbiAgICAgICAgICAgICAgICAncHQnLFxuICAgICAgICAgICAgICAgICdwcicsXG4gICAgICAgICAgICAgICAgJ3BiJyxcbiAgICAgICAgICAgICAgICAncGwnLFxuICAgICAgICAgICAgICAgICdtJyxcbiAgICAgICAgICAgICAgICAnbXgnLFxuICAgICAgICAgICAgICAgICdteScsXG4gICAgICAgICAgICAgICAgJ21zJyxcbiAgICAgICAgICAgICAgICAnbWUnLFxuICAgICAgICAgICAgICAgICdtYnMnLFxuICAgICAgICAgICAgICAgICdtYmUnLFxuICAgICAgICAgICAgICAgICdtdCcsXG4gICAgICAgICAgICAgICAgJ21yJyxcbiAgICAgICAgICAgICAgICAnbWInLFxuICAgICAgICAgICAgICAgICdtbCcsXG4gICAgICAgICAgICAgICAgJ292ZXJmbG93JyxcbiAgICAgICAgICAgICAgICAnb3ZlcmZsb3cteCcsXG4gICAgICAgICAgICAgICAgJ292ZXJmbG93LXknLFxuICAgICAgICAgICAgICAgICd3aGl0ZXNwYWNlJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnbm90LXNyJzogWydzciddLFxuICAgICAgICAgICAgcm91bmRlZDogW1xuICAgICAgICAgICAgICAgICdyb3VuZGVkLXMnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLWUnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLXQnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLXInLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLWInLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLWwnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLXNzJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC1zZScsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtZWUnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLWVzJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC10bCcsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtdHInLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLWJyJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC1ibCcsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ3JvdW5kZWQtcyc6IFsncm91bmRlZC1zcycsICdyb3VuZGVkLWVzJ10sXG4gICAgICAgICAgICAncm91bmRlZC1lJzogWydyb3VuZGVkLXNlJywgJ3JvdW5kZWQtZWUnXSxcbiAgICAgICAgICAgICdyb3VuZGVkLXQnOiBbJ3JvdW5kZWQtdGwnLCAncm91bmRlZC10ciddLFxuICAgICAgICAgICAgJ3JvdW5kZWQtcic6IFsncm91bmRlZC10cicsICdyb3VuZGVkLWJyJ10sXG4gICAgICAgICAgICAncm91bmRlZC1iJzogWydyb3VuZGVkLWJyJywgJ3JvdW5kZWQtYmwnXSxcbiAgICAgICAgICAgICdyb3VuZGVkLWwnOiBbJ3JvdW5kZWQtdGwnLCAncm91bmRlZC1ibCddLFxuICAgICAgICAgICAgJ2JvcmRlci1zcGFjaW5nJzogWydib3JkZXItc3BhY2luZy14JywgJ2JvcmRlci1zcGFjaW5nLXknXSxcbiAgICAgICAgICAgICdib3JkZXItdyc6IFtcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXcteCcsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci13LXknLFxuICAgICAgICAgICAgICAgICdib3JkZXItdy1zJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXctZScsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci13LWJzJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXctYmUnLFxuICAgICAgICAgICAgICAgICdib3JkZXItdy10JyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXctcicsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci13LWInLFxuICAgICAgICAgICAgICAgICdib3JkZXItdy1sJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnYm9yZGVyLXcteCc6IFsnYm9yZGVyLXctcycsICdib3JkZXItdy1lJywgJ2JvcmRlci13LXInLCAnYm9yZGVyLXctbCddLFxuICAgICAgICAgICAgJ2JvcmRlci13LXknOiBbJ2JvcmRlci13LWJzJywgJ2JvcmRlci13LWJlJywgJ2JvcmRlci13LXQnLCAnYm9yZGVyLXctYiddLFxuICAgICAgICAgICAgJ2JvcmRlci1jb2xvcic6IFtcbiAgICAgICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXgnLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3IteScsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1zJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLWNvbG9yLWUnLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3ItYnMnLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3ItYmUnLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3ItdCcsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1yJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLWNvbG9yLWInLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3ItbCcsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci14JzogWydib3JkZXItY29sb3ItcycsICdib3JkZXItY29sb3ItZScsICdib3JkZXItY29sb3ItcicsICdib3JkZXItY29sb3ItbCddLFxuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci15JzogWydib3JkZXItY29sb3ItYnMnLCAnYm9yZGVyLWNvbG9yLWJlJywgJ2JvcmRlci1jb2xvci10JywgJ2JvcmRlci1jb2xvci1iJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS14LWZyb20tcG9zJzogWydtYXNrLWltYWdlLXItZnJvbS1wb3MnLCAnbWFzay1pbWFnZS1sLWZyb20tcG9zJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS14LXRvLXBvcyc6IFsnbWFzay1pbWFnZS1yLXRvLXBvcycsICdtYXNrLWltYWdlLWwtdG8tcG9zJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS14LWZyb20tY29sb3InOiBbJ21hc2staW1hZ2Utci1mcm9tLWNvbG9yJywgJ21hc2staW1hZ2UtbC1mcm9tLWNvbG9yJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS14LXRvLWNvbG9yJzogWydtYXNrLWltYWdlLXItdG8tY29sb3InLCAnbWFzay1pbWFnZS1sLXRvLWNvbG9yJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS15LWZyb20tcG9zJzogWydtYXNrLWltYWdlLXQtZnJvbS1wb3MnLCAnbWFzay1pbWFnZS1iLWZyb20tcG9zJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS15LXRvLXBvcyc6IFsnbWFzay1pbWFnZS10LXRvLXBvcycsICdtYXNrLWltYWdlLWItdG8tcG9zJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS15LWZyb20tY29sb3InOiBbJ21hc2staW1hZ2UtdC1mcm9tLWNvbG9yJywgJ21hc2staW1hZ2UtYi1mcm9tLWNvbG9yJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS15LXRvLWNvbG9yJzogWydtYXNrLWltYWdlLXQtdG8tY29sb3InLCAnbWFzay1pbWFnZS1iLXRvLWNvbG9yJ10sXG4gICAgICAgICAgICB0cmFuc2xhdGU6IFsndHJhbnNsYXRlLXgnLCAndHJhbnNsYXRlLXknLCAndHJhbnNsYXRlLW5vbmUnXSxcbiAgICAgICAgICAgICd0cmFuc2xhdGUtbm9uZSc6IFtcbiAgICAgICAgICAgICAgICAndHJhbnNsYXRlJyxcbiAgICAgICAgICAgICAgICAndHJhbnNsYXRlLXgnLFxuICAgICAgICAgICAgICAgICd0cmFuc2xhdGUteScsXG4gICAgICAgICAgICAgICAgJ3RyYW5zbGF0ZS16JyxcbiAgICAgICAgICAgICAgICAndHJhbnNsYXRlLTNkJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAndHJhbnNsYXRlLXgnOiBbJ3RyYW5zbGF0ZS1ub25lJ10sXG4gICAgICAgICAgICAndHJhbnNsYXRlLXknOiBbJ3RyYW5zbGF0ZS1ub25lJ10sXG4gICAgICAgICAgICAndHJhbnNsYXRlLXonOiBbJ3RyYW5zbGF0ZS1ub25lJ10sXG4gICAgICAgICAgICAvLyBgdHJhbnNsYXRlLTNkYCBvbmx5IHN3aXRjaGVzIHRoZSBgdHJhbnNsYXRlYCBwcm9wZXJ0eSB0byBhbGwgdGhyZWUgYXhpcyB2YXJpYWJsZXMsIHNvIGl0IGNvbXBvc2VzIHdpdGggdGhlIGF4aXMgdXRpbGl0aWVzIGxpa2UgYHNjYWxlLTNkYCBkb2VzIHdpdGggdGhlIHNjYWxlIG9uZXMuIE9ubHkgYHRyYW5zbGF0ZS1ub25lYCBzZXRzIHRoZSBwcm9wZXJ0eSB0byBzb21ldGhpbmcgZWxzZS5cbiAgICAgICAgICAgICd0cmFuc2xhdGUtM2QnOiBbJ3RyYW5zbGF0ZS1ub25lJ10sXG4gICAgICAgICAgICAnc2Nyb2xsLW0nOiBbXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1teCcsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1teScsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1tcycsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1tZScsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1tYnMnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtbWJlJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW10JyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW1yJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW1iJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW1sJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnc2Nyb2xsLW14JzogWydzY3JvbGwtbXMnLCAnc2Nyb2xsLW1lJywgJ3Njcm9sbC1tcicsICdzY3JvbGwtbWwnXSxcbiAgICAgICAgICAgICdzY3JvbGwtbXknOiBbJ3Njcm9sbC1tYnMnLCAnc2Nyb2xsLW1iZScsICdzY3JvbGwtbXQnLCAnc2Nyb2xsLW1iJ10sXG4gICAgICAgICAgICAnc2Nyb2xsLXAnOiBbXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1weCcsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1weScsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1wcycsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1wZScsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1wYnMnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtcGJlJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXB0JyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXByJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXBiJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXBsJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnc2Nyb2xsLXB4JzogWydzY3JvbGwtcHMnLCAnc2Nyb2xsLXBlJywgJ3Njcm9sbC1wcicsICdzY3JvbGwtcGwnXSxcbiAgICAgICAgICAgICdzY3JvbGwtcHknOiBbJ3Njcm9sbC1wYnMnLCAnc2Nyb2xsLXBiZScsICdzY3JvbGwtcHQnLCAnc2Nyb2xsLXBiJ10sXG4gICAgICAgICAgICBjb250YWluOiBbJ2NvbnRhaW4tc2l6ZScsICdjb250YWluLWxheW91dCcsICdjb250YWluLXBhaW50JywgJ2NvbnRhaW4tc3R5bGUnXSxcbiAgICAgICAgICAgICdjb250YWluLXNpemUnOiBbJ2NvbnRhaW4nXSxcbiAgICAgICAgICAgICdjb250YWluLWxheW91dCc6IFsnY29udGFpbiddLFxuICAgICAgICAgICAgJ2NvbnRhaW4tcGFpbnQnOiBbJ2NvbnRhaW4nXSxcbiAgICAgICAgICAgICdjb250YWluLXN0eWxlJzogWydjb250YWluJ10sXG4gICAgICAgICAgICB0b3VjaDogWyd0b3VjaC14JywgJ3RvdWNoLXknLCAndG91Y2gtcHonXSxcbiAgICAgICAgICAgICd0b3VjaC14JzogWyd0b3VjaCddLFxuICAgICAgICAgICAgJ3RvdWNoLXknOiBbJ3RvdWNoJ10sXG4gICAgICAgICAgICAndG91Y2gtcHonOiBbJ3RvdWNoJ10sXG4gICAgICAgIH0sXG4gICAgICAgIGNvbmZsaWN0aW5nQ2xhc3NHcm91cE1vZGlmaWVyczoge1xuICAgICAgICAgICAgLy8gT25seSBhIGZvbnQgc2l6ZSB3aXRoIGEgbGluZS1oZWlnaHQgbW9kaWZpZXIgbGlrZSBgdGV4dC1sZy83YCBzZXRzIGBsaW5lLWhlaWdodGAgZGlyZWN0bHkuIFdpdGhvdXQgYSBtb2RpZmllciwgZm9udCBzaXplcyBkb24ndCBjb25mbGljdCB3aXRoIGBsZWFkaW5nLSpgIGluIFRhaWx3aW5kIENTUyB2NDogYXJiaXRyYXJ5IG9uZXMgb25seSBzZXQgYGZvbnQtc2l6ZWAsIGFuZCB0aGUgdGhlbWUgb25lcyBzZXQgYGxpbmUtaGVpZ2h0OiB2YXIoLS10dy1sZWFkaW5nLCBcdTIwMjYpYCwgc28gYW4gZWFybGllciBgbGVhZGluZy0qYCBrZWVwcyBhcHBseWluZy4gVGhpcyBlbnRyeSBpcyB3aGF0J3MgbGVmdCB3aGVuIHRoZSBgZm9udC1zaXplYCBjb25mbGljdCBpbiBgY29uZmxpY3RpbmdDbGFzc0dyb3Vwc2AgaXMgcmVtb3ZlZC5cbiAgICAgICAgICAgICdmb250LXNpemUnOiBbJ2xlYWRpbmcnXSxcbiAgICAgICAgfSxcbiAgICAgICAgcG9zdGZpeExvb2t1cENsYXNzR3JvdXBzOiBbJ2NvbnRhaW5lci10eXBlJ10sXG4gICAgICAgIG9yZGVyU2Vuc2l0aXZlTW9kaWZpZXJzOiBbXG4gICAgICAgICAgICAnKicsXG4gICAgICAgICAgICAnKionLFxuICAgICAgICAgICAgJ2FmdGVyJyxcbiAgICAgICAgICAgICdiYWNrZHJvcCcsXG4gICAgICAgICAgICAnYmVmb3JlJyxcbiAgICAgICAgICAgICdkZXRhaWxzLWNvbnRlbnQnLFxuICAgICAgICAgICAgJ2ZpbGUnLFxuICAgICAgICAgICAgJ2ZpcnN0LWxldHRlcicsXG4gICAgICAgICAgICAnZmlyc3QtbGluZScsXG4gICAgICAgICAgICAnbWFya2VyJyxcbiAgICAgICAgICAgICdwbGFjZWhvbGRlcicsXG4gICAgICAgICAgICAnc2VsZWN0aW9uJyxcbiAgICAgICAgXSxcbiAgICB9IGFzIGNvbnN0IHNhdGlzZmllcyBDb25maWc8RGVmYXVsdENsYXNzR3JvdXBJZHMsIERlZmF1bHRUaGVtZUdyb3VwSWRzPlxufVxuIiwgImltcG9ydCB7IEFueUNvbmZpZywgQ29uZmlnRXh0ZW5zaW9uLCBOb0luZmVyIH0gZnJvbSAnLi90eXBlcydcblxuLyoqXG4gKiBAcGFyYW0gYmFzZUNvbmZpZyBDb25maWcgd2hlcmUgb3RoZXIgY29uZmlnIHdpbGwgYmUgbWVyZ2VkIGludG8uIFRoaXMgb2JqZWN0IHdpbGwgYmUgbXV0YXRlZC5cbiAqIEBwYXJhbSBjb25maWdFeHRlbnNpb24gUGFydGlhbCBjb25maWcgdG8gbWVyZ2UgaW50byB0aGUgYGJhc2VDb25maWdgLlxuICovXG5leHBvcnQgY29uc3QgbWVyZ2VDb25maWdzID0gPENsYXNzR3JvdXBJZHMgZXh0ZW5kcyBzdHJpbmcsIFRoZW1lR3JvdXBJZHMgZXh0ZW5kcyBzdHJpbmcgPSBuZXZlcj4oXG4gICAgYmFzZUNvbmZpZzogQW55Q29uZmlnLFxuICAgIHtcbiAgICAgICAgY2FjaGVTaXplLFxuICAgICAgICBwcmVmaXgsXG4gICAgICAgIGV4cGVyaW1lbnRhbFBhcnNlQ2xhc3NOYW1lLFxuICAgICAgICBleHRlbmQgPSB7fSxcbiAgICAgICAgb3ZlcnJpZGUgPSB7fSxcbiAgICB9OiBDb25maWdFeHRlbnNpb248Q2xhc3NHcm91cElkcywgVGhlbWVHcm91cElkcz4sXG4pID0+IHtcbiAgICBvdmVycmlkZVByb3BlcnR5KGJhc2VDb25maWcsICdjYWNoZVNpemUnLCBjYWNoZVNpemUpXG4gICAgb3ZlcnJpZGVQcm9wZXJ0eShiYXNlQ29uZmlnLCAncHJlZml4JywgcHJlZml4KVxuICAgIG92ZXJyaWRlUHJvcGVydHkoYmFzZUNvbmZpZywgJ2V4cGVyaW1lbnRhbFBhcnNlQ2xhc3NOYW1lJywgZXhwZXJpbWVudGFsUGFyc2VDbGFzc05hbWUpXG5cbiAgICBvdmVycmlkZUNvbmZpZ1Byb3BlcnRpZXMoYmFzZUNvbmZpZy50aGVtZSwgb3ZlcnJpZGUudGhlbWUpXG4gICAgb3ZlcnJpZGVDb25maWdQcm9wZXJ0aWVzKGJhc2VDb25maWcuY2xhc3NHcm91cHMsIG92ZXJyaWRlLmNsYXNzR3JvdXBzKVxuICAgIG92ZXJyaWRlQ29uZmlnUHJvcGVydGllcyhiYXNlQ29uZmlnLmNvbmZsaWN0aW5nQ2xhc3NHcm91cHMsIG92ZXJyaWRlLmNvbmZsaWN0aW5nQ2xhc3NHcm91cHMpXG4gICAgb3ZlcnJpZGVDb25maWdQcm9wZXJ0aWVzKFxuICAgICAgICBiYXNlQ29uZmlnLmNvbmZsaWN0aW5nQ2xhc3NHcm91cE1vZGlmaWVycyxcbiAgICAgICAgb3ZlcnJpZGUuY29uZmxpY3RpbmdDbGFzc0dyb3VwTW9kaWZpZXJzLFxuICAgIClcbiAgICBvdmVycmlkZVByb3BlcnR5KGJhc2VDb25maWcsICdwb3N0Zml4TG9va3VwQ2xhc3NHcm91cHMnLCBvdmVycmlkZS5wb3N0Zml4TG9va3VwQ2xhc3NHcm91cHMpXG4gICAgb3ZlcnJpZGVQcm9wZXJ0eShiYXNlQ29uZmlnLCAnb3JkZXJTZW5zaXRpdmVNb2RpZmllcnMnLCBvdmVycmlkZS5vcmRlclNlbnNpdGl2ZU1vZGlmaWVycylcblxuICAgIG1lcmdlQ29uZmlnUHJvcGVydGllcyhiYXNlQ29uZmlnLnRoZW1lLCBleHRlbmQudGhlbWUpXG4gICAgbWVyZ2VDb25maWdQcm9wZXJ0aWVzKGJhc2VDb25maWcuY2xhc3NHcm91cHMsIGV4dGVuZC5jbGFzc0dyb3VwcylcbiAgICBtZXJnZUNvbmZpZ1Byb3BlcnRpZXMoYmFzZUNvbmZpZy5jb25mbGljdGluZ0NsYXNzR3JvdXBzLCBleHRlbmQuY29uZmxpY3RpbmdDbGFzc0dyb3VwcylcbiAgICBtZXJnZUNvbmZpZ1Byb3BlcnRpZXMoXG4gICAgICAgIGJhc2VDb25maWcuY29uZmxpY3RpbmdDbGFzc0dyb3VwTW9kaWZpZXJzLFxuICAgICAgICBleHRlbmQuY29uZmxpY3RpbmdDbGFzc0dyb3VwTW9kaWZpZXJzLFxuICAgIClcbiAgICBtZXJnZUFycmF5UHJvcGVydGllcyhiYXNlQ29uZmlnLCBleHRlbmQsICdwb3N0Zml4TG9va3VwQ2xhc3NHcm91cHMnKVxuICAgIG1lcmdlQXJyYXlQcm9wZXJ0aWVzKGJhc2VDb25maWcsIGV4dGVuZCwgJ29yZGVyU2Vuc2l0aXZlTW9kaWZpZXJzJylcblxuICAgIHJldHVybiBiYXNlQ29uZmlnXG59XG5cbmNvbnN0IG92ZXJyaWRlUHJvcGVydHkgPSA8VCBleHRlbmRzIG9iamVjdCwgSyBleHRlbmRzIGtleW9mIFQ+KFxuICAgIGJhc2VPYmplY3Q6IFQsXG4gICAgb3ZlcnJpZGVLZXk6IEssXG4gICAgb3ZlcnJpZGVWYWx1ZTogVFtLXSB8IHVuZGVmaW5lZCxcbikgPT4ge1xuICAgIGlmIChvdmVycmlkZVZhbHVlICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgYmFzZU9iamVjdFtvdmVycmlkZUtleV0gPSBvdmVycmlkZVZhbHVlXG4gICAgfVxufVxuXG5jb25zdCBvdmVycmlkZUNvbmZpZ1Byb3BlcnRpZXMgPSAoXG4gICAgYmFzZU9iamVjdDogUGFydGlhbDxSZWNvcmQ8c3RyaW5nLCByZWFkb25seSB1bmtub3duW10+PixcbiAgICBvdmVycmlkZU9iamVjdDogUGFydGlhbDxSZWNvcmQ8c3RyaW5nLCByZWFkb25seSB1bmtub3duW10+PiB8IHVuZGVmaW5lZCxcbikgPT4ge1xuICAgIGlmIChvdmVycmlkZU9iamVjdCkge1xuICAgICAgICBmb3IgKGNvbnN0IGtleSBpbiBvdmVycmlkZU9iamVjdCkge1xuICAgICAgICAgICAgb3ZlcnJpZGVQcm9wZXJ0eShiYXNlT2JqZWN0LCBrZXksIG92ZXJyaWRlT2JqZWN0W2tleV0pXG4gICAgICAgIH1cbiAgICB9XG59XG5cbmNvbnN0IG1lcmdlQ29uZmlnUHJvcGVydGllcyA9IChcbiAgICBiYXNlT2JqZWN0OiBQYXJ0aWFsPFJlY29yZDxzdHJpbmcsIHJlYWRvbmx5IHVua25vd25bXT4+LFxuICAgIG1lcmdlT2JqZWN0OiBQYXJ0aWFsPFJlY29yZDxzdHJpbmcsIHJlYWRvbmx5IHVua25vd25bXT4+IHwgdW5kZWZpbmVkLFxuKSA9PiB7XG4gICAgaWYgKG1lcmdlT2JqZWN0KSB7XG4gICAgICAgIGZvciAoY29uc3Qga2V5IGluIG1lcmdlT2JqZWN0KSB7XG4gICAgICAgICAgICBtZXJnZUFycmF5UHJvcGVydGllcyhiYXNlT2JqZWN0LCBtZXJnZU9iamVjdCwga2V5KVxuICAgICAgICB9XG4gICAgfVxufVxuXG5jb25zdCBtZXJnZUFycmF5UHJvcGVydGllcyA9IDxLZXkgZXh0ZW5kcyBzdHJpbmc+KFxuICAgIGJhc2VPYmplY3Q6IFBhcnRpYWw8UmVjb3JkPE5vSW5mZXI8S2V5PiwgcmVhZG9ubHkgdW5rbm93bltdPj4sXG4gICAgbWVyZ2VPYmplY3Q6IFBhcnRpYWw8UmVjb3JkPE5vSW5mZXI8S2V5PiwgcmVhZG9ubHkgdW5rbm93bltdPj4sXG4gICAga2V5OiBLZXksXG4pID0+IHtcbiAgICBjb25zdCBtZXJnZVZhbHVlID0gbWVyZ2VPYmplY3Rba2V5XVxuXG4gICAgaWYgKG1lcmdlVmFsdWUgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICBiYXNlT2JqZWN0W2tleV0gPSBiYXNlT2JqZWN0W2tleV0gPyBiYXNlT2JqZWN0W2tleV0uY29uY2F0KG1lcmdlVmFsdWUpIDogbWVyZ2VWYWx1ZVxuICAgIH1cbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVUYWlsd2luZE1lcmdlIH0gZnJvbSAnLi9jcmVhdGUtdGFpbHdpbmQtbWVyZ2UnXG5pbXBvcnQgeyBnZXREZWZhdWx0Q29uZmlnIH0gZnJvbSAnLi9kZWZhdWx0LWNvbmZpZydcbmltcG9ydCB7IG1lcmdlQ29uZmlncyB9IGZyb20gJy4vbWVyZ2UtY29uZmlncydcbmltcG9ydCB7IEFueUNvbmZpZywgQ29uZmlnRXh0ZW5zaW9uLCBEZWZhdWx0Q2xhc3NHcm91cElkcywgRGVmYXVsdFRoZW1lR3JvdXBJZHMgfSBmcm9tICcuL3R5cGVzJ1xuXG50eXBlIENyZWF0ZUNvbmZpZ1N1YnNlcXVlbnQgPSAoY29uZmlnOiBBbnlDb25maWcpID0+IEFueUNvbmZpZ1xuXG5leHBvcnQgY29uc3QgZXh0ZW5kVGFpbHdpbmRNZXJnZSA9IDxcbiAgICBBZGRpdGlvbmFsQ2xhc3NHcm91cElkcyBleHRlbmRzIHN0cmluZyA9IG5ldmVyLFxuICAgIEFkZGl0aW9uYWxUaGVtZUdyb3VwSWRzIGV4dGVuZHMgc3RyaW5nID0gbmV2ZXIsXG4+KFxuICAgIGNvbmZpZ0V4dGVuc2lvbjpcbiAgICAgICAgfCBDb25maWdFeHRlbnNpb248XG4gICAgICAgICAgICAgIERlZmF1bHRDbGFzc0dyb3VwSWRzIHwgQWRkaXRpb25hbENsYXNzR3JvdXBJZHMsXG4gICAgICAgICAgICAgIERlZmF1bHRUaGVtZUdyb3VwSWRzIHwgQWRkaXRpb25hbFRoZW1lR3JvdXBJZHNcbiAgICAgICAgICA+XG4gICAgICAgIHwgQ3JlYXRlQ29uZmlnU3Vic2VxdWVudCxcbiAgICAuLi5jcmVhdGVDb25maWc6IENyZWF0ZUNvbmZpZ1N1YnNlcXVlbnRbXVxuKSA9PlxuICAgIHR5cGVvZiBjb25maWdFeHRlbnNpb24gPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBjcmVhdGVUYWlsd2luZE1lcmdlKGdldERlZmF1bHRDb25maWcsIGNvbmZpZ0V4dGVuc2lvbiwgLi4uY3JlYXRlQ29uZmlnKVxuICAgICAgICA6IGNyZWF0ZVRhaWx3aW5kTWVyZ2UoXG4gICAgICAgICAgICAgICgpID0+IG1lcmdlQ29uZmlncyhnZXREZWZhdWx0Q29uZmlnKCksIGNvbmZpZ0V4dGVuc2lvbiksXG4gICAgICAgICAgICAgIC4uLmNyZWF0ZUNvbmZpZyxcbiAgICAgICAgICApXG4iLCAiaW1wb3J0IHsgY3JlYXRlVGFpbHdpbmRNZXJnZSB9IGZyb20gJy4vY3JlYXRlLXRhaWx3aW5kLW1lcmdlJ1xuaW1wb3J0IHsgZ2V0RGVmYXVsdENvbmZpZyB9IGZyb20gJy4vZGVmYXVsdC1jb25maWcnXG5cbmV4cG9ydCBjb25zdCB0d01lcmdlID0gY3JlYXRlVGFpbHdpbmRNZXJnZShnZXREZWZhdWx0Q29uZmlnKVxuIiwgImltcG9ydCB7IHR5cGUgQ2xhc3NWYWx1ZSwgY2xzeCB9IGZyb20gXCJjbHN4XCI7XG5pbXBvcnQgeyBleHRlbmRUYWlsd2luZE1lcmdlIH0gZnJvbSBcInRhaWx3aW5kLW1lcmdlXCI7XG5cbmNvbnN0IHR3TWVyZ2UgPSBleHRlbmRUYWlsd2luZE1lcmdlKHtcbiAgZXh0ZW5kOiB7XG4gICAgdGhlbWU6IHtcbiAgICAgIHJhZGl1czogW1wiY29udHJvbFwiXSxcbiAgICAgIHRleHQ6IFtcInVpLXNtXCIsIFwidWkteHNcIl0sXG4gICAgfSxcbiAgfSxcbn0pO1xuXG5leHBvcnQgZnVuY3Rpb24gY24oLi4uaW5wdXRzOiBDbGFzc1ZhbHVlW10pIHtcbiAgcmV0dXJuIHR3TWVyZ2UoY2xzeChpbnB1dHMpKTtcbn1cblxudHlwZSBDbGFzc05hbWVQcm9wPFN0YXRlPiA9XG4gIHN0cmluZyB8ICgoc3RhdGU6IFN0YXRlKSA9PiBzdHJpbmcgfCB1bmRlZmluZWQpIHwgdW5kZWZpbmVkO1xuXG5leHBvcnQgZnVuY3Rpb24gd2l0aENsYXNzTmFtZTxTdGF0ZT4oXG4gIGNsYXNzTmFtZTogQ2xhc3NOYW1lUHJvcDxTdGF0ZT4sXG4gIC4uLmJhc2U6IENsYXNzVmFsdWVbXVxuKTogc3RyaW5nIHwgKChzdGF0ZTogU3RhdGUpID0+IHN0cmluZykge1xuICBpZiAodHlwZW9mIGNsYXNzTmFtZSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgcmV0dXJuIChzdGF0ZTogU3RhdGUpID0+IGNuKC4uLmJhc2UsIGNsYXNzTmFtZShzdGF0ZSkpO1xuICB9XG4gIHJldHVybiBjbiguLi5iYXNlLCBjbGFzc05hbWUpO1xufVxuIiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgRmllbGQgfSBmcm9tIFwiLi4vZmllbGQvaW5kZXgubWpzXCI7XG5pbXBvcnQgeyBqc3ggYXMgX2pzeCB9IGZyb20gXCJyZWFjdC9qc3gtcnVudGltZVwiO1xuLyoqXG4gKiBBIG5hdGl2ZSBpbnB1dCBlbGVtZW50IHRoYXQgYXV0b21hdGljYWxseSB3b3JrcyB3aXRoIFtGaWVsZF0oaHR0cHM6Ly9iYXNlLXVpLmNvbS9yZWFjdC9jb21wb25lbnRzL2ZpZWxkKS5cbiAqIFJlbmRlcnMgYW4gYDxpbnB1dD5gIGVsZW1lbnQuXG4gKlxuICogRG9jdW1lbnRhdGlvbjogW0Jhc2UgVUkgSW5wdXRdKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9pbnB1dClcbiAqL1xuZXhwb3J0IGNvbnN0IElucHV0ID0gLyojX19QVVJFX18qL1JlYWN0LmZvcndhcmRSZWYoZnVuY3Rpb24gSW5wdXQocHJvcHMsIGZvcndhcmRlZFJlZikge1xuICByZXR1cm4gLyojX19QVVJFX18qL19qc3goRmllbGQuQ29udHJvbCwge1xuICAgIHJlZjogZm9yd2FyZGVkUmVmLFxuICAgIC4uLnByb3BzXG4gIH0pO1xufSk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBJbnB1dC5kaXNwbGF5TmFtZSA9IFwiSW5wdXRcIjsiLCAiZXhwb3J0IHsgRmllbGRSb290IGFzIFJvb3QgfSBmcm9tIFwiLi9yb290L0ZpZWxkUm9vdC5tanNcIjtcbmV4cG9ydCB7IEZpZWxkTGFiZWwgYXMgTGFiZWwgfSBmcm9tIFwiLi9sYWJlbC9GaWVsZExhYmVsLm1qc1wiO1xuZXhwb3J0IHsgRmllbGRFcnJvciBhcyBFcnJvciB9IGZyb20gXCIuL2Vycm9yL0ZpZWxkRXJyb3IubWpzXCI7XG5leHBvcnQgeyBGaWVsZERlc2NyaXB0aW9uIGFzIERlc2NyaXB0aW9uIH0gZnJvbSBcIi4vZGVzY3JpcHRpb24vRmllbGREZXNjcmlwdGlvbi5tanNcIjtcbmV4cG9ydCB7IEZpZWxkQ29udHJvbCBhcyBDb250cm9sIH0gZnJvbSBcIi4vY29udHJvbC9GaWVsZENvbnRyb2wubWpzXCI7XG5leHBvcnQgeyBGaWVsZFZhbGlkaXR5IGFzIFZhbGlkaXR5IH0gZnJvbSBcIi4vdmFsaWRpdHkvRmllbGRWYWxpZGl0eS5tanNcIjtcbmV4cG9ydCB7IEZpZWxkSXRlbSBhcyBJdGVtIH0gZnJvbSBcIi4vaXRlbS9GaWVsZEl0ZW0ubWpzXCI7IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlSXNvTGF5b3V0RWZmZWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0JztcbmltcG9ydCB7IHVzZVN0YWJsZUNhbGxiYWNrIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlU3RhYmxlQ2FsbGJhY2snO1xuaW1wb3J0IHsgRmllbGRSb290Q29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtcm9vdC1jb250ZXh0L0ZpZWxkUm9vdENvbnRleHQubWpzXCI7XG5pbXBvcnQgeyBERUZBVUxUX1ZBTElESVRZX1NUQVRFLCBmaWVsZFZhbGlkaXR5TWFwcGluZyB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtY29uc3RhbnRzL2NvbnN0YW50cy5tanNcIjtcbmltcG9ydCB7IHVzZUZpZWxkc2V0Um9vdENvbnRleHQgfSBmcm9tIFwiLi4vLi4vZmllbGRzZXQvcm9vdC9GaWVsZHNldFJvb3RDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlRm9ybUNvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2Zvcm0tY29udGV4dC9Gb3JtQ29udGV4dC5tanNcIjtcbmltcG9ydCB7IExhYmVsYWJsZVByb3ZpZGVyIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9sYWJlbGFibGUtcHJvdmlkZXIvaW5kZXgubWpzXCI7XG5pbXBvcnQgeyB1c2VSZW5kZXJFbGVtZW50IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy91c2VSZW5kZXJFbGVtZW50Lm1qc1wiO1xuaW1wb3J0IHsgdXNlRmllbGRWYWxpZGF0aW9uIH0gZnJvbSBcIi4vdXNlRmllbGRWYWxpZGF0aW9uLm1qc1wiO1xuaW1wb3J0IHsgdXNlRmllbGRDb250cm9sUmVnaXN0cmF0aW9uIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1yZWdpc3Rlci1jb250cm9sL3VzZUZpZWxkQ29udHJvbFJlZ2lzdHJhdGlvbi5tanNcIjtcblxuLyoqXG4gKiBAaW50ZXJuYWxcbiAqL1xuaW1wb3J0IHsganN4IGFzIF9qc3ggfSBmcm9tIFwicmVhY3QvanN4LXJ1bnRpbWVcIjtcbmNvbnN0IEZpZWxkUm9vdElubmVyID0gLyojX19QVVJFX18qL1JlYWN0LmZvcndhcmRSZWYoZnVuY3Rpb24gRmllbGRSb290SW5uZXIoY29tcG9uZW50UHJvcHMsIGZvcndhcmRlZFJlZikge1xuICBjb25zdCB7XG4gICAgZXJyb3JzLFxuICAgIHZhbGlkYXRpb25Nb2RlOiBmb3JtVmFsaWRhdGlvbk1vZGUsXG4gICAgc3VibWl0Q291bnRSZWZcbiAgfSA9IHVzZUZvcm1Db250ZXh0KCk7XG4gIGNvbnN0IHtcbiAgICByZW5kZXIsXG4gICAgY2xhc3NOYW1lLFxuICAgIHZhbGlkYXRlOiB2YWxpZGF0ZVByb3AsXG4gICAgdmFsaWRhdGlvbkRlYm91bmNlVGltZSA9IDAsXG4gICAgdmFsaWRhdGlvbk1vZGUgPSBmb3JtVmFsaWRhdGlvbk1vZGUsXG4gICAgbmFtZSxcbiAgICBkaXNhYmxlZDogZGlzYWJsZWRQcm9wID0gZmFsc2UsXG4gICAgaW52YWxpZDogaW52YWxpZFByb3AsXG4gICAgZGlydHk6IGRpcnR5UHJvcCxcbiAgICB0b3VjaGVkOiB0b3VjaGVkUHJvcCxcbiAgICBhY3Rpb25zUmVmLFxuICAgIHN0eWxlLFxuICAgIC4uLmVsZW1lbnRQcm9wc1xuICB9ID0gY29tcG9uZW50UHJvcHM7XG4gIGNvbnN0IGRpc2FibGVkRmllbGRzZXQgPSB1c2VGaWVsZHNldFJvb3RDb250ZXh0KHRydWUpPy5kaXNhYmxlZDtcbiAgY29uc3QgdmFsaWRhdGUgPSB1c2VTdGFibGVDYWxsYmFjayh2YWxpZGF0ZVByb3AgfHwgKCgpID0+IG51bGwpKTtcbiAgY29uc3QgZGlzYWJsZWQgPSBkaXNhYmxlZEZpZWxkc2V0IHx8IGRpc2FibGVkUHJvcDtcbiAgY29uc3QgW3RvdWNoZWRTdGF0ZSwgc2V0VG91Y2hlZFVud3JhcHBlZF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtkaXJ0eVN0YXRlLCBzZXREaXJ0eVVud3JhcHBlZF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtmaWxsZWQsIHNldEZpbGxlZF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtmb2N1c2VkLCBzZXRGb2N1c2VkXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKTtcbiAgY29uc3QgZm9jdXNPd25lclJlZiA9IFJlYWN0LnVzZVJlZih1bmRlZmluZWQpO1xuICBjb25zdCBkaXJ0eSA9IGRpcnR5UHJvcCA/PyBkaXJ0eVN0YXRlO1xuICBjb25zdCB0b3VjaGVkID0gdG91Y2hlZFByb3AgPz8gdG91Y2hlZFN0YXRlO1xuICBjb25zdCBtYXJrZWREaXJ0eVJlZiA9IFJlYWN0LnVzZVJlZihkaXJ0eSk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRGaWVsZElkUmVmID0gUmVhY3QudXNlUmVmKHVuZGVmaW5lZCk7XG4gIGNvbnN0IFtyZWdpc3RlcmVkRmllbGROYW1lLCBzZXRSZWdpc3RlcmVkRmllbGROYW1lXSA9IFJlYWN0LnVzZVN0YXRlKCk7XG4gIGNvbnN0IGVmZmVjdGl2ZU5hbWUgPSBuYW1lID8/IHJlZ2lzdGVyZWRGaWVsZE5hbWU7XG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKGRpcnR5UHJvcCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBtYXJrZWREaXJ0eVJlZi5jdXJyZW50ID0gZGlydHlQcm9wO1xuICAgIH1cbiAgfSwgW2RpcnR5UHJvcF0pO1xuICBjb25zdCBzZXREaXJ0eSA9IHVzZVN0YWJsZUNhbGxiYWNrKHZhbHVlID0+IHtcbiAgICBpZiAoZGlydHlQcm9wICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHZhbHVlKSB7XG4gICAgICBtYXJrZWREaXJ0eVJlZi5jdXJyZW50ID0gdHJ1ZTtcbiAgICB9XG4gICAgc2V0RGlydHlVbndyYXBwZWQodmFsdWUpO1xuICB9KTtcbiAgY29uc3Qgc2V0VG91Y2hlZCA9IHVzZVN0YWJsZUNhbGxiYWNrKHZhbHVlID0+IHtcbiAgICBpZiAodG91Y2hlZFByb3AgIT09IHVuZGVmaW5lZCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzZXRUb3VjaGVkVW53cmFwcGVkKHZhbHVlKTtcbiAgfSk7XG4gIGNvbnN0IHNob3VsZFZhbGlkYXRlT25DaGFuZ2UgPSB1c2VTdGFibGVDYWxsYmFjaygoKSA9PiB2YWxpZGF0aW9uTW9kZSA9PT0gJ29uQ2hhbmdlJyB8fCB2YWxpZGF0aW9uTW9kZSA9PT0gJ29uU3VibWl0JyAmJiBzdWJtaXRDb3VudFJlZi5jdXJyZW50ID4gMCk7XG4gIGNvbnN0IGZvcm1FcnJvciA9IGVmZmVjdGl2ZU5hbWUgJiYgT2JqZWN0Lmhhc093bihlcnJvcnMsIGVmZmVjdGl2ZU5hbWUpID8gZXJyb3JzW2VmZmVjdGl2ZU5hbWVdIDogbnVsbDtcbiAgY29uc3QgaGFzRm9ybUVycm9yID0gISEoQXJyYXkuaXNBcnJheShmb3JtRXJyb3IpID8gZm9ybUVycm9yLmxlbmd0aCA6IGZvcm1FcnJvcik7XG4gIGNvbnN0IGludmFsaWQgPSBpbnZhbGlkUHJvcCA9PT0gdHJ1ZSB8fCBoYXNGb3JtRXJyb3I7XG4gIGNvbnN0IFt2YWxpZGl0eURhdGEsIHNldFZhbGlkaXR5RGF0YV0gPSBSZWFjdC51c2VTdGF0ZSh7XG4gICAgc3RhdGU6IERFRkFVTFRfVkFMSURJVFlfU1RBVEUsXG4gICAgZXJyb3I6ICcnLFxuICAgIGVycm9yczogW10sXG4gICAgdmFsdWU6IG51bGwsXG4gICAgaW5pdGlhbFZhbHVlOiBudWxsXG4gIH0pO1xuXG4gIC8vIEFwcC1jb250cm9sbGVkIGludmFsaWRpdHkgKHRoZSBgaW52YWxpZGAgcHJvcCBhbmQgYDxGb3JtPmAgZXJyb3JzKSBrZWVwcyB0aGUgZmllbGQgbWFya2VkXG4gIC8vIGludmFsaWQgZXZlbiB3aGlsZSBkaXNhYmxlZC4gT25seSBjb21wdXRlZCB2YWxpZGl0eSAobmF0aXZlIGNvbnN0cmFpbnRzIGFuZCBgdmFsaWRhdGVgKVxuICAvLyBpcyBzdXBwcmVzc2VkIHdoZW4gZGlzYWJsZWQsIG1hdGNoaW5nIGA6ZGlzYWJsZWRgIG5vdCBwYXJ0aWNpcGF0aW5nIGluIGNvbnN0cmFpbnQgdmFsaWRhdGlvbi5cbiAgY29uc3QgdmFsaWQgPSAhaW52YWxpZCAmJiAoZGlzYWJsZWQgPyBudWxsIDogdmFsaWRpdHlEYXRhLnN0YXRlLnZhbGlkKTtcbiAgY29uc3Qgc3RhdGUgPSBSZWFjdC51c2VNZW1vKCgpID0+ICh7XG4gICAgZGlzYWJsZWQsXG4gICAgdG91Y2hlZCxcbiAgICBkaXJ0eSxcbiAgICB2YWxpZCxcbiAgICBmaWxsZWQsXG4gICAgZm9jdXNlZFxuICB9KSwgW2Rpc2FibGVkLCB0b3VjaGVkLCBkaXJ0eSwgdmFsaWQsIGZpbGxlZCwgZm9jdXNlZF0pO1xuICBjb25zdCB2YWxpZGF0aW9uID0gdXNlRmllbGRWYWxpZGF0aW9uKHtcbiAgICBzZXRWYWxpZGl0eURhdGEsXG4gICAgdmFsaWRhdGUsXG4gICAgdmFsaWRpdHlEYXRhLFxuICAgIHZhbGlkYXRpb25EZWJvdW5jZVRpbWUsXG4gICAgaW52YWxpZCxcbiAgICBtYXJrZWREaXJ0eVJlZixcbiAgICBzdGF0ZSxcbiAgICBzaG91bGRWYWxpZGF0ZU9uQ2hhbmdlLFxuICAgIHZhbGlkYXRpb25Nb2RlLFxuICAgIHJlZ2lzdGVyZWRGaWVsZElkUmVmXG4gIH0pO1xuICBjb25zdCBbdmFsaWRhdGVGaWVsZENvbnRyb2wsIHJlZ2lzdGVyRmllbGRDb250cm9sXSA9IHVzZUZpZWxkQ29udHJvbFJlZ2lzdHJhdGlvbih7XG4gICAgY2hhbmdlOiB2YWxpZGF0aW9uLmNoYW5nZSxcbiAgICBjb21taXQ6IHZhbGlkYXRpb24uY29tbWl0LFxuICAgIGludmFsaWQsXG4gICAgbWFya2VkRGlydHlSZWYsXG4gICAgbmFtZSxcbiAgICBzZXRSZWdpc3RlcmVkRmllbGROYW1lLFxuICAgIHJlZ2lzdGVyZWRGaWVsZElkUmVmLFxuICAgIHNldFZhbGlkaXR5RGF0YSxcbiAgICB2YWxpZGl0eURhdGFcbiAgfSk7XG4gIFJlYWN0LnVzZUltcGVyYXRpdmVIYW5kbGUoYWN0aW9uc1JlZiwgKCkgPT4gKHtcbiAgICB2YWxpZGF0ZTogdmFsaWRhdGVGaWVsZENvbnRyb2xcbiAgfSksIFt2YWxpZGF0ZUZpZWxkQ29udHJvbF0pO1xuICBjb25zdCBjb250ZXh0VmFsdWUgPSBSZWFjdC51c2VNZW1vKCgpID0+ICh7XG4gICAgaW52YWxpZCxcbiAgICBuYW1lOiBlZmZlY3RpdmVOYW1lLFxuICAgIHZhbGlkaXR5RGF0YSxcbiAgICBzZXRWYWxpZGl0eURhdGEsXG4gICAgZGlzYWJsZWQsXG4gICAgc2V0VG91Y2hlZCxcbiAgICBzZXREaXJ0eSxcbiAgICBzZXRGaWxsZWQsXG4gICAgc2V0Rm9jdXNlZCxcbiAgICBmb2N1c093bmVyUmVmLFxuICAgIHZhbGlkYXRpb25Nb2RlLFxuICAgIHNob3VsZFZhbGlkYXRlT25DaGFuZ2UsXG4gICAgc3RhdGUsXG4gICAgcmVnaXN0ZXJGaWVsZENvbnRyb2wsXG4gICAgdmFsaWRhdGlvblxuICB9KSwgW2ludmFsaWQsIGVmZmVjdGl2ZU5hbWUsIHZhbGlkaXR5RGF0YSwgZGlzYWJsZWQsIHNldFRvdWNoZWQsIHNldERpcnR5LCBzZXRGaWxsZWQsIHNldEZvY3VzZWQsIHZhbGlkYXRpb25Nb2RlLCBzaG91bGRWYWxpZGF0ZU9uQ2hhbmdlLCBzdGF0ZSwgcmVnaXN0ZXJGaWVsZENvbnRyb2wsIHZhbGlkYXRpb25dKTtcbiAgY29uc3QgZWxlbWVudCA9IHVzZVJlbmRlckVsZW1lbnQoJ2RpdicsIGNvbXBvbmVudFByb3BzLCB7XG4gICAgcmVmOiBmb3J3YXJkZWRSZWYsXG4gICAgc3RhdGUsXG4gICAgcHJvcHM6IGVsZW1lbnRQcm9wcyxcbiAgICBzdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nOiBmaWVsZFZhbGlkaXR5TWFwcGluZ1xuICB9KTtcbiAgcmV0dXJuIC8qI19fUFVSRV9fKi9fanN4KEZpZWxkUm9vdENvbnRleHQuUHJvdmlkZXIsIHtcbiAgICB2YWx1ZTogY29udGV4dFZhbHVlLFxuICAgIGNoaWxkcmVuOiBlbGVtZW50XG4gIH0pO1xufSk7XG5cbi8qKlxuICogR3JvdXBzIGFsbCBwYXJ0cyBvZiB0aGUgZmllbGQuXG4gKiBSZW5kZXJzIGEgYDxkaXY+YCBlbGVtZW50LlxuICpcbiAqIERvY3VtZW50YXRpb246IFtCYXNlIFVJIEZpZWxkXShodHRwczovL2Jhc2UtdWkuY29tL3JlYWN0L2NvbXBvbmVudHMvZmllbGQpXG4gKi9cbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIEZpZWxkUm9vdElubmVyLmRpc3BsYXlOYW1lID0gXCJGaWVsZFJvb3RJbm5lclwiO1xuZXhwb3J0IGNvbnN0IEZpZWxkUm9vdCA9IC8qI19fUFVSRV9fKi9SZWFjdC5mb3J3YXJkUmVmKGZ1bmN0aW9uIEZpZWxkUm9vdChjb21wb25lbnRQcm9wcywgZm9yd2FyZGVkUmVmKSB7XG4gIHJldHVybiAvKiNfX1BVUkVfXyovX2pzeChMYWJlbGFibGVQcm92aWRlciwge1xuICAgIGNoaWxkcmVuOiAvKiNfX1BVUkVfXyovX2pzeChGaWVsZFJvb3RJbm5lciwge1xuICAgICAgLi4uY29tcG9uZW50UHJvcHMsXG4gICAgICByZWY6IGZvcndhcmRlZFJlZlxuICAgIH0pXG4gIH0pO1xufSk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBGaWVsZFJvb3QuZGlzcGxheU5hbWUgPSBcIkZpZWxkUm9vdFwiOyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCBfZm9ybWF0RXJyb3JNZXNzYWdlIGZyb20gXCJAYmFzZS11aS91dGlscy9mb3JtYXRFcnJvck1lc3NhZ2VcIjtcbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IEVNUFRZX09CSkVDVCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL2VtcHR5JztcbmltcG9ydCB7IE5PT1AgfSBmcm9tIFwiLi4vbm9vcC5tanNcIjtcbmltcG9ydCB7IERFRkFVTFRfRklFTERfUk9PVF9TVEFURSwgREVGQVVMVF9WQUxJRElUWV9TVEFURSB9IGZyb20gXCIuLi9maWVsZC1jb25zdGFudHMvY29uc3RhbnRzLm1qc1wiO1xuZXhwb3J0IGNvbnN0IERFRkFVTFRfRklFTERfUk9PVF9DT05URVhUID0ge1xuICBpbnZhbGlkOiB1bmRlZmluZWQsXG4gIG5hbWU6IHVuZGVmaW5lZCxcbiAgdmFsaWRpdHlEYXRhOiB7XG4gICAgc3RhdGU6IERFRkFVTFRfVkFMSURJVFlfU1RBVEUsXG4gICAgZXJyb3JzOiBbXSxcbiAgICBlcnJvcjogJycsXG4gICAgdmFsdWU6ICcnLFxuICAgIGluaXRpYWxWYWx1ZTogbnVsbFxuICB9LFxuICBzZXRWYWxpZGl0eURhdGE6IE5PT1AsXG4gIGRpc2FibGVkOiB1bmRlZmluZWQsXG4gIHNldFRvdWNoZWQ6IE5PT1AsXG4gIHNldERpcnR5OiBOT09QLFxuICBzZXRGaWxsZWQ6IE5PT1AsXG4gIHNldEZvY3VzZWQ6IE5PT1AsXG4gIGZvY3VzT3duZXJSZWY6IHtcbiAgICBjdXJyZW50OiB1bmRlZmluZWRcbiAgfSxcbiAgdmFsaWRhdGlvbk1vZGU6ICdvblN1Ym1pdCcsXG4gIHNob3VsZFZhbGlkYXRlT25DaGFuZ2U6ICgpID0+IGZhbHNlLFxuICBzdGF0ZTogREVGQVVMVF9GSUVMRF9ST09UX1NUQVRFLFxuICByZWdpc3RlckZpZWxkQ29udHJvbDogTk9PUCxcbiAgdmFsaWRhdGlvbjoge1xuICAgIGdldFZhbGlkYXRpb25Qcm9wczogKF9kaXNhYmxlZCwgcHJvcHMgPSBFTVBUWV9PQkpFQ1QpID0+IHByb3BzLFxuICAgIGlucHV0UmVmOiB7XG4gICAgICBjdXJyZW50OiBudWxsXG4gICAgfSxcbiAgICByZWdpc3RlcmVkSW5wdXRzOiBuZXcgTWFwKCksXG4gICAgcmVnaXN0ZXJJbnB1dDogTk9PUCxcbiAgICBnZXRJbnB1dENvbnRyb2w6ICgpID0+IG51bGwsXG4gICAgY29tbWl0OiBhc3luYyAoKSA9PiB7fSxcbiAgICBjaGFuZ2U6IE5PT1BcbiAgfVxufTtcbmV4cG9ydCBjb25zdCBGaWVsZFJvb3RDb250ZXh0ID0gLyojX19QVVJFX18qL1JlYWN0LmNyZWF0ZUNvbnRleHQoREVGQVVMVF9GSUVMRF9ST09UX0NPTlRFWFQpO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgRmllbGRSb290Q29udGV4dC5kaXNwbGF5TmFtZSA9IFwiRmllbGRSb290Q29udGV4dFwiO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUZpZWxkUm9vdENvbnRleHQob3B0aW9uYWwgPSB0cnVlKSB7XG4gIGNvbnN0IGNvbnRleHQgPSBSZWFjdC51c2VDb250ZXh0KEZpZWxkUm9vdENvbnRleHQpO1xuICBpZiAoY29udGV4dC5zZXRWYWxpZGl0eURhdGEgPT09IE5PT1AgJiYgIW9wdGlvbmFsKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIiA/ICdCYXNlIFVJOiBGaWVsZFJvb3RDb250ZXh0IGlzIG1pc3NpbmcuIEZpZWxkIHBhcnRzIG11c3QgYmUgcGxhY2VkIHdpdGhpbiA8RmllbGQuUm9vdD4uJyA6IF9mb3JtYXRFcnJvck1lc3NhZ2UoMjgpKTtcbiAgfVxuICByZXR1cm4gY29udGV4dDtcbn0iLCAiLyoqXG4gKiBQcmVzZW50IHdoZW4gdGhlIGZpZWxkIGlzIGRpc2FibGVkLlxuICovXG5leHBvcnQgY29uc3QgZGlzYWJsZWQgPSAnZGF0YS1kaXNhYmxlZCc7XG4vKipcbiAqIFByZXNlbnQgd2hlbiB0aGUgZmllbGQgaXMgaW4gYSB2YWxpZCBzdGF0ZS5cbiAqL1xuZXhwb3J0IGNvbnN0IHZhbGlkID0gJ2RhdGEtdmFsaWQnO1xuLyoqXG4gKiBQcmVzZW50IHdoZW4gdGhlIGZpZWxkIGlzIGluIGFuIGludmFsaWQgc3RhdGUuXG4gKi9cbmV4cG9ydCBjb25zdCBpbnZhbGlkID0gJ2RhdGEtaW52YWxpZCc7XG4vKipcbiAqIFByZXNlbnQgd2hlbiB0aGUgZmllbGQgaGFzIGJlZW4gdG91Y2hlZC5cbiAqL1xuZXhwb3J0IGNvbnN0IHRvdWNoZWQgPSAnZGF0YS10b3VjaGVkJztcbi8qKlxuICogUHJlc2VudCB3aGVuIHRoZSBmaWVsZCdzIHZhbHVlIGhhcyBjaGFuZ2VkLlxuICovXG5leHBvcnQgY29uc3QgZGlydHkgPSAnZGF0YS1kaXJ0eSc7XG4vKipcbiAqIFByZXNlbnQgd2hlbiB0aGUgZmllbGQgaXMgZmlsbGVkLlxuICovXG5leHBvcnQgY29uc3QgZmlsbGVkID0gJ2RhdGEtZmlsbGVkJztcbi8qKlxuICogUHJlc2VudCB3aGVuIHRoZSBmaWVsZCBjb250cm9sIGlzIGZvY3VzZWQuXG4gKi9cbmV4cG9ydCBjb25zdCBmb2N1c2VkID0gJ2RhdGEtZm9jdXNlZCc7IiwgImltcG9ydCAqIGFzIEZpZWxkQ29udHJvbERhdGFBdHRyaWJ1dGVzIGZyb20gXCIuLi8uLi9maWVsZC9jb250cm9sL0ZpZWxkQ29udHJvbERhdGFBdHRyaWJ1dGVzLm1qc1wiO1xuZXhwb3J0IGNvbnN0IERFRkFVTFRfVkFMSURJVFlfU1RBVEUgPSB7XG4gIGJhZElucHV0OiBmYWxzZSxcbiAgY3VzdG9tRXJyb3I6IGZhbHNlLFxuICBwYXR0ZXJuTWlzbWF0Y2g6IGZhbHNlLFxuICByYW5nZU92ZXJmbG93OiBmYWxzZSxcbiAgcmFuZ2VVbmRlcmZsb3c6IGZhbHNlLFxuICBzdGVwTWlzbWF0Y2g6IGZhbHNlLFxuICB0b29Mb25nOiBmYWxzZSxcbiAgdG9vU2hvcnQ6IGZhbHNlLFxuICB0eXBlTWlzbWF0Y2g6IGZhbHNlLFxuICB2YWxpZDogbnVsbCxcbiAgdmFsdWVNaXNzaW5nOiBmYWxzZVxufTtcbmV4cG9ydCBjb25zdCBERUZBVUxUX0ZJRUxEX1NUQVRFX0FUVFJJQlVURVMgPSB7XG4gIHZhbGlkOiBudWxsLFxuICB0b3VjaGVkOiBmYWxzZSxcbiAgZGlydHk6IGZhbHNlLFxuICBmaWxsZWQ6IGZhbHNlLFxuICBmb2N1c2VkOiBmYWxzZVxufTtcbmV4cG9ydCBjb25zdCBERUZBVUxUX0ZJRUxEX1JPT1RfU1RBVEUgPSB7XG4gIGRpc2FibGVkOiBmYWxzZSxcbiAgLi4uREVGQVVMVF9GSUVMRF9TVEFURV9BVFRSSUJVVEVTXG59O1xuZXhwb3J0IGNvbnN0IGZpZWxkVmFsaWRpdHlNYXBwaW5nID0ge1xuICB2YWxpZCh2YWx1ZSkge1xuICAgIGlmICh2YWx1ZSA9PT0gbnVsbCkge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICAgIGlmICh2YWx1ZSkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgW0ZpZWxkQ29udHJvbERhdGFBdHRyaWJ1dGVzLnZhbGlkXTogJydcbiAgICAgIH07XG4gICAgfVxuICAgIHJldHVybiB7XG4gICAgICBbRmllbGRDb250cm9sRGF0YUF0dHJpYnV0ZXMuaW52YWxpZF06ICcnXG4gICAgfTtcbiAgfVxufTsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgX2Zvcm1hdEVycm9yTWVzc2FnZSBmcm9tIFwiQGJhc2UtdWkvdXRpbHMvZm9ybWF0RXJyb3JNZXNzYWdlXCI7XG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5leHBvcnQgY29uc3QgRmllbGRzZXRSb290Q29udGV4dCA9IC8qI19fUFVSRV9fKi9SZWFjdC5jcmVhdGVDb250ZXh0KHVuZGVmaW5lZCk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBGaWVsZHNldFJvb3RDb250ZXh0LmRpc3BsYXlOYW1lID0gXCJGaWVsZHNldFJvb3RDb250ZXh0XCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlRmllbGRzZXRSb290Q29udGV4dChvcHRpb25hbCA9IGZhbHNlKSB7XG4gIGNvbnN0IGNvbnRleHQgPSBSZWFjdC51c2VDb250ZXh0KEZpZWxkc2V0Um9vdENvbnRleHQpO1xuICBpZiAoIWNvbnRleHQgJiYgIW9wdGlvbmFsKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIiA/ICdCYXNlIFVJOiBGaWVsZHNldFJvb3RDb250ZXh0IGlzIG1pc3NpbmcuIEZpZWxkc2V0IHBhcnRzIG11c3QgYmUgcGxhY2VkIHdpdGhpbiA8RmllbGRzZXQuUm9vdD4uJyA6IF9mb3JtYXRFcnJvck1lc3NhZ2UoODYpKTtcbiAgfVxuICByZXR1cm4gY29udGV4dDtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBOT09QIH0gZnJvbSBcIi4uL25vb3AubWpzXCI7XG5leHBvcnQgY29uc3QgRm9ybUNvbnRleHQgPSAvKiNfX1BVUkVfXyovUmVhY3QuY3JlYXRlQ29udGV4dCh7XG4gIGVsZW1lbnRSZWY6IHtcbiAgICBjdXJyZW50OiBudWxsXG4gIH0sXG4gIGZvcm1SZWY6IHtcbiAgICBjdXJyZW50OiB7XG4gICAgICBmaWVsZHM6IG5ldyBNYXAoKVxuICAgIH1cbiAgfSxcbiAgZXJyb3JzOiB7fSxcbiAgY2xlYXJFcnJvcnM6IE5PT1AsXG4gIHZhbGlkYXRpb25Nb2RlOiAnb25TdWJtaXQnLFxuICBzdWJtaXRDb3VudFJlZjoge1xuICAgIGN1cnJlbnQ6IDBcbiAgfVxufSk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBGb3JtQ29udGV4dC5kaXNwbGF5TmFtZSA9IFwiRm9ybUNvbnRleHRcIjtcbmV4cG9ydCBmdW5jdGlvbiB1c2VGb3JtQ29udGV4dCgpIHtcbiAgcmV0dXJuIFJlYWN0LnVzZUNvbnRleHQoRm9ybUNvbnRleHQpO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZVN0YWJsZUNhbGxiYWNrIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlU3RhYmxlQ2FsbGJhY2snO1xuaW1wb3J0IHsgdXNlUmVmV2l0aEluaXQgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VSZWZXaXRoSW5pdCc7XG5pbXBvcnQgeyB1c2VCYXNlVWlJZCB9IGZyb20gXCIuLi91c2VCYXNlVWlJZC5tanNcIjtcbmltcG9ydCB7IExhYmVsYWJsZUNvbnRleHQsIHVzZUxhYmVsYWJsZUNvbnRleHQgfSBmcm9tIFwiLi9MYWJlbGFibGVDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsganN4IGFzIF9qc3ggfSBmcm9tIFwicmVhY3QvanN4LXJ1bnRpbWVcIjtcbmV4cG9ydCBjb25zdCBMYWJlbGFibGVQcm92aWRlciA9IGZ1bmN0aW9uIExhYmVsYWJsZVByb3ZpZGVyKHByb3BzKSB7XG4gIGNvbnN0IGRlZmF1bHRJZCA9IHVzZUJhc2VVaUlkKCk7XG4gIGNvbnN0IFtjb250cm9sSWRTdGF0ZSwgc2V0Q29udHJvbElkU3RhdGVdID0gUmVhY3QudXNlU3RhdGUoZGVmYXVsdElkKTtcbiAgY29uc3QgW2xhYmVsSWQsIHNldExhYmVsSWRdID0gUmVhY3QudXNlU3RhdGUoKTtcbiAgY29uc3QgW21lc3NhZ2VJZHMsIHNldE1lc3NhZ2VJZHNdID0gUmVhY3QudXNlU3RhdGUoW10pO1xuXG4gIC8vIGB1bmRlZmluZWRgIG9ubHkgc3Vydml2ZXMgdW50aWwgdGhlIFJlYWN0IDE3IGZhbGxiYWNrIGlkIGlzIGFzc2lnbmVkLiBEbyBub3QgdXNlIGA/P2A6XG4gIC8vIGBudWxsYCBkZWxpYmVyYXRlbHkgc3VwcHJlc3NlcyBgaHRtbEZvcmAuXG4gIGNvbnN0IGNvbnRyb2xJZCA9IGNvbnRyb2xJZFN0YXRlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0SWQgOiBjb250cm9sSWRTdGF0ZTtcbiAgY29uc3QgcmVnaXN0cmF0aW9uc1JlZiA9IHVzZVJlZldpdGhJbml0KCgpID0+IG5ldyBNYXAoKSk7XG4gIGNvbnN0IHtcbiAgICBtZXNzYWdlSWRzOiBwYXJlbnRNZXNzYWdlSWRzXG4gIH0gPSB1c2VMYWJlbGFibGVDb250ZXh0KCk7XG4gIGNvbnN0IHJlZ2lzdGVyQ29udHJvbElkID0gdXNlU3RhYmxlQ2FsbGJhY2soKHNvdXJjZSwgbmV4dElkKSA9PiB7XG4gICAgY29uc3QgcmVnaXN0cmF0aW9ucyA9IHJlZ2lzdHJhdGlvbnNSZWYuY3VycmVudDtcbiAgICBpZiAobmV4dElkID09PSB1bmRlZmluZWQpIHtcbiAgICAgIHJlZ2lzdHJhdGlvbnMuZGVsZXRlKHNvdXJjZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJlZ2lzdHJhdGlvbnMuc2V0KHNvdXJjZSwgbmV4dElkKTtcbiAgICB9XG4gICAgc2V0Q29udHJvbElkU3RhdGUocHJldiA9PiB7XG4gICAgICBpZiAocmVnaXN0cmF0aW9ucy5zaXplID09PSAwKSB7XG4gICAgICAgIC8vIEEgaGlkZGVuIHN1YnRyZWUgKFJlYWN0IEFjdGl2aXR5LCBhIHJlLXN1c3BlbmRpbmcgU3VzcGVuc2UpIGRlc3Ryb3lzIGVmZmVjdHMgYnV0IGtlZXBzXG4gICAgICAgIC8vIGl0cyBET00sIHNvIHByZXNlcnZlIGl0cyBzZWxlY3RlZCBjb250cm9sLlxuICAgICAgICByZXR1cm4gcHJldjtcbiAgICAgIH1cbiAgICAgIGxldCBuZXh0Q29udHJvbElkO1xuICAgICAgZm9yIChjb25zdCBpZCBvZiByZWdpc3RyYXRpb25zLnZhbHVlcygpKSB7XG4gICAgICAgIC8vIEtlZXAgdGhlIGN1cnJlbnQgc2VsZWN0aW9uIHdoaWxlIGl0IGlzIHN0aWxsIHJlZ2lzdGVyZWQsIHNvIHJhcGlkIHVubW91bnQvcmVtb3VudFxuICAgICAgICAvLyBjeWNsZXMgZG9uJ3QgY2h1cm4gaXQuXG4gICAgICAgIGlmIChpZCA9PT0gcHJldikge1xuICAgICAgICAgIHJldHVybiBwcmV2O1xuICAgICAgICB9XG4gICAgICAgIGlmIChuZXh0Q29udHJvbElkID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICBuZXh0Q29udHJvbElkID0gaWQ7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHJldHVybiBuZXh0Q29udHJvbElkO1xuICAgIH0pO1xuICB9KTtcbiAgY29uc3QgcmVzZXRDb250cm9sSWQgPSB1c2VTdGFibGVDYWxsYmFjaygoKSA9PiB7XG4gICAgaWYgKHJlZ2lzdHJhdGlvbnNSZWYuY3VycmVudC5zaXplID09PSAwKSB7XG4gICAgICBzZXRDb250cm9sSWRTdGF0ZShkZWZhdWx0SWQpO1xuICAgIH1cbiAgfSk7XG4gIGNvbnN0IGdldERlc2NyaXB0aW9uUHJvcHMgPSBSZWFjdC51c2VDYWxsYmFjayhleHRlcm5hbFByb3BzID0+IHtcbiAgICBjb25zdCBpZHMgPSBleHRlcm5hbFByb3BzWydhcmlhLWRlc2NyaWJlZGJ5J10gPyBleHRlcm5hbFByb3BzWydhcmlhLWRlc2NyaWJlZGJ5J10uc3BsaXQoJyAnKSA6IFtdO1xuICAgIGlkcy5wdXNoKC4uLnBhcmVudE1lc3NhZ2VJZHMsIC4uLm1lc3NhZ2VJZHMpO1xuICAgIHJldHVybiB7XG4gICAgICAuLi5leHRlcm5hbFByb3BzLFxuICAgICAgJ2FyaWEtZGVzY3JpYmVkYnknOiBBcnJheS5mcm9tKG5ldyBTZXQoaWRzKSkuam9pbignICcpIHx8IHVuZGVmaW5lZFxuICAgIH07XG4gIH0sIFtwYXJlbnRNZXNzYWdlSWRzLCBtZXNzYWdlSWRzXSk7XG4gIGNvbnN0IGNvbnRleHRWYWx1ZSA9IFJlYWN0LnVzZU1lbW8oKCkgPT4gKHtcbiAgICBjb250cm9sSWQsXG4gICAgcmVnaXN0ZXJDb250cm9sSWQsXG4gICAgcmVzZXRDb250cm9sSWQsXG4gICAgbGFiZWxJZCxcbiAgICBzZXRMYWJlbElkLFxuICAgIG1lc3NhZ2VJZHMsXG4gICAgc2V0TWVzc2FnZUlkcyxcbiAgICBnZXREZXNjcmlwdGlvblByb3BzXG4gIH0pLCBbY29udHJvbElkLCByZWdpc3RlckNvbnRyb2xJZCwgcmVzZXRDb250cm9sSWQsIGxhYmVsSWQsIHNldExhYmVsSWQsIG1lc3NhZ2VJZHMsIHNldE1lc3NhZ2VJZHMsIGdldERlc2NyaXB0aW9uUHJvcHNdKTtcbiAgcmV0dXJuIC8qI19fUFVSRV9fKi9fanN4KExhYmVsYWJsZUNvbnRleHQuUHJvdmlkZXIsIHtcbiAgICB2YWx1ZTogY29udGV4dFZhbHVlLFxuICAgIGNoaWxkcmVuOiBwcm9wcy5jaGlsZHJlblxuICB9KTtcbn07XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBMYWJlbGFibGVQcm92aWRlci5kaXNwbGF5TmFtZSA9IFwiTGFiZWxhYmxlUHJvdmlkZXJcIjsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBTYWZlUmVhY3QgfSBmcm9tIFwiLi9zYWZlUmVhY3QubWpzXCI7XG5pbXBvcnQgeyB1c2VGb3JjZWRSZXJlbmRlcmluZyB9IGZyb20gXCIuL3VzZUZvcmNlZFJlcmVuZGVyaW5nLm1qc1wiO1xubGV0IGdsb2JhbElkID0gMDtcblxuLy8gVE9ETyBSZWFjdCAxNzogUmVtb3ZlIGB1c2VHbG9iYWxJZGAgb25jZSBSZWFjdCAxNyBzdXBwb3J0IGlzIHJlbW92ZWRcbmZ1bmN0aW9uIHVzZUdsb2JhbElkKGlkT3ZlcnJpZGUsIHByZWZpeCA9ICdtdWknKSB7XG4gIGNvbnN0IGRlZmF1bHRJZCA9IFJlYWN0LnVzZVJlZih1bmRlZmluZWQpO1xuICBjb25zdCBmb3JjZVJlcmVuZGVyID0gdXNlRm9yY2VkUmVyZW5kZXJpbmcoKTtcbiAgY29uc3QgaWQgPSBpZE92ZXJyaWRlID8/IGRlZmF1bHRJZC5jdXJyZW50O1xuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmIChkZWZhdWx0SWQuY3VycmVudCA9PSBudWxsKSB7XG4gICAgICAvLyBGYWxsYmFjayB0byB0aGlzIGRlZmF1bHQgaWQgd2hlbiBwb3NzaWJsZS5cbiAgICAgIC8vIFVzZSB0aGUgaW5jcmVtZW50aW5nIHZhbHVlIGZvciBjbGllbnQtc2lkZSByZW5kZXJpbmcgb25seS5cbiAgICAgIC8vIFdlIGNhbid0IHVzZSBpdCBzZXJ2ZXItc2lkZS5cbiAgICAgIC8vIElmIHlvdSB3YW50IHRvIHVzZSByYW5kb20gdmFsdWVzIHBsZWFzZSBjb25zaWRlciB0aGUgQmlydGhkYXkgUHJvYmxlbTogaHR0cHM6Ly9lbi53aWtpcGVkaWEub3JnL3dpa2kvQmlydGhkYXlfcHJvYmxlbVxuICAgICAgZ2xvYmFsSWQgKz0gMTtcbiAgICAgIGRlZmF1bHRJZC5jdXJyZW50ID0gYCR7cHJlZml4fS0ke2dsb2JhbElkfWA7XG4gICAgICAvLyBHZW5lcmF0ZSB0aGUgZmFsbGJhY2sgZXZlbiB3aGlsZSBgaWRPdmVycmlkZWAgaXMgc2V0LlxuICAgICAgLy8gUmVtb3ZpbmcgdGhlIG92ZXJyaWRlIHRoZW4gc3dhcHMgaW4gdGhlIGV4aXN0aW5nIGlkIHdpdGhpbiB0aGUgc2FtZSBjb21taXQuXG4gICAgICAvLyBEZWZlcnJpbmcgZ2VuZXJhdGlvbiB3b3VsZCBsZWF2ZSBvbmUgY29tbWl0IHdpdGggbm8gaWQsIGJyZWFraW5nIGBodG1sRm9yYCBhbmQgYGFyaWEtbGFiZWxsZWRieWAgbGlua3MuXG4gICAgICAvLyBPbmx5IHJlcmVuZGVyIHdoZW4gdGhlIGZhbGxiYWNrIGlzIHRoZSB2YWx1ZSBiZWluZyByZW5kZXJlZC5cbiAgICAgIGlmIChpZE92ZXJyaWRlID09IG51bGwpIHtcbiAgICAgICAgZm9yY2VSZXJlbmRlcigpO1xuICAgICAgfVxuICAgIH1cbiAgfSwgW2lkT3ZlcnJpZGUsIHByZWZpeCwgZm9yY2VSZXJlbmRlcl0pO1xuICByZXR1cm4gaWQ7XG59XG5jb25zdCBtYXliZVJlYWN0VXNlSWQgPSBTYWZlUmVhY3QudXNlSWQ7XG5cbi8qKlxuICpcbiAqIEBleGFtcGxlIDxkaXYgaWQ9e3VzZUlkKCl9IC8+XG4gKiBAcGFyYW0ge3N0cmluZyB8IHVuZGVmaW5lZH0gaWRPdmVycmlkZSBvdmVycmlkZXMgdGhlIGdlbmVyYXRlZCBpZCB3aGVuIHByb3ZpZGVkXG4gKiBAcGFyYW0ge3N0cmluZyB8IHVuZGVmaW5lZH0gcHJlZml4IHByZWZpeGVzIHRoZSBnZW5lcmF0ZWQgaWQgd2hlbiBwcm92aWRlZFxuICogQHJldHVybnMge3N0cmluZyB8IHVuZGVmaW5lZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUlkKGlkT3ZlcnJpZGUsIHByZWZpeCkge1xuICAvLyBSZWFjdC51c2VJZCgpIGlzIG9ubHkgYXZhaWxhYmxlIGZyb20gUmVhY3QgMTguMC4wLlxuICBpZiAobWF5YmVSZWFjdFVzZUlkICE9PSB1bmRlZmluZWQpIHtcbiAgICBjb25zdCByZWFjdElkID0gbWF5YmVSZWFjdFVzZUlkKCk7XG4gICAgcmV0dXJuIGlkT3ZlcnJpZGUgPz8gKHByZWZpeCA/IGAke3ByZWZpeH0tJHtyZWFjdElkfWAgOiByZWFjdElkKTtcbiAgfVxuXG4gIC8vIFRPRE86IHVuY29tbWVudCBvbmNlIHdlIGVuYWJsZSBlc2xpbnQtcGx1Z2luLXJlYWN0LWNvbXBpbGVyIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSByZWFjdC1jb21waWxlci9yZWFjdC1jb21waWxlclxuICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcmVhY3QtaG9va3MvcnVsZXMtb2YtaG9va3MgLS0gYFJlYWN0LnVzZUlkYCBpcyBpbnZhcmlhbnQgYXQgcnVudGltZS5cbiAgcmV0dXJuIHVzZUdsb2JhbElkKGlkT3ZlcnJpZGUsIHByZWZpeCk7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuXG4vKipcbiAqIFJldHVybnMgYSBmdW5jdGlvbiB0aGF0IGZvcmNlcyBhIHJlcmVuZGVyLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlRm9yY2VkUmVyZW5kZXJpbmcoKSB7XG4gIGNvbnN0IFssIHNldFN0YXRlXSA9IFJlYWN0LnVzZVN0YXRlKHt9KTtcbiAgcmV0dXJuIFJlYWN0LnVzZUNhbGxiYWNrKCgpID0+IHtcbiAgICBzZXRTdGF0ZSh7fSk7XG4gIH0sIFtdKTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgeyB1c2VJZCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUlkJztcblxuLyoqXG4gKiBXcmFwcyBgdXNlSWRgIGFuZCBwcmVmaXhlcyBnZW5lcmF0ZWQgYGlkYHMgd2l0aCBgYmFzZS11aS1gXG4gKiBAcGFyYW0ge3N0cmluZyB8IHVuZGVmaW5lZH0gaWRPdmVycmlkZSBvdmVycmlkZXMgdGhlIGdlbmVyYXRlZCBpZCB3aGVuIHByb3ZpZGVkXG4gKiBAcmV0dXJucyB7c3RyaW5nIHwgdW5kZWZpbmVkfVxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlQmFzZVVpSWQoaWRPdmVycmlkZSkge1xuICByZXR1cm4gdXNlSWQoaWRPdmVycmlkZSwgJ2Jhc2UtdWknKTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBOT09QIH0gZnJvbSBcIi4uL25vb3AubWpzXCI7XG4vKipcbiAqIEEgY29udGV4dCBmb3IgcHJvdmlkaW5nIFtsYWJlbGFibGUgZWxlbWVudHNdKGh0dHBzOi8vaHRtbC5zcGVjLndoYXR3Zy5vcmcvbXVsdGlwYWdlL2Zvcm1zLmh0bWwjY2F0ZWdvcnktbGFiZWwpXFxcbiAqIHdpdGggYW4gYWNjZXNzaWJsZSBuYW1lIChsYWJlbCkgYW5kIGRlc2NyaXB0aW9uLlxuICovXG5leHBvcnQgY29uc3QgTGFiZWxhYmxlQ29udGV4dCA9IC8qI19fUFVSRV9fKi9SZWFjdC5jcmVhdGVDb250ZXh0KHtcbiAgY29udHJvbElkOiB1bmRlZmluZWQsXG4gIHJlZ2lzdGVyQ29udHJvbElkOiBOT09QLFxuICByZXNldENvbnRyb2xJZDogTk9PUCxcbiAgbGFiZWxJZDogdW5kZWZpbmVkLFxuICBzZXRMYWJlbElkOiBOT09QLFxuICBtZXNzYWdlSWRzOiBbXSxcbiAgc2V0TWVzc2FnZUlkczogTk9PUCxcbiAgZ2V0RGVzY3JpcHRpb25Qcm9wczogZXh0ZXJuYWxQcm9wcyA9PiBleHRlcm5hbFByb3BzXG59KTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIExhYmVsYWJsZUNvbnRleHQuZGlzcGxheU5hbWUgPSBcIkxhYmVsYWJsZUNvbnRleHRcIjtcbmV4cG9ydCBmdW5jdGlvbiB1c2VMYWJlbGFibGVDb250ZXh0KCkge1xuICByZXR1cm4gUmVhY3QudXNlQ29udGV4dChMYWJlbGFibGVDb250ZXh0KTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VJc29MYXlvdXRFZmZlY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VJc29MYXlvdXRFZmZlY3QnO1xuaW1wb3J0IHsgdXNlU3RhYmxlQ2FsbGJhY2sgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VTdGFibGVDYWxsYmFjayc7XG5pbXBvcnQgeyB1c2VSZWZXaXRoSW5pdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVJlZldpdGhJbml0JztcbmltcG9ydCB7IE5PT1AgfSBmcm9tIFwiLi4vbm9vcC5tanNcIjtcbmltcG9ydCB7IHVzZUJhc2VVaUlkIH0gZnJvbSBcIi4uL3VzZUJhc2VVaUlkLm1qc1wiO1xuaW1wb3J0IHsgdXNlTGFiZWxhYmxlQ29udGV4dCB9IGZyb20gXCIuL0xhYmVsYWJsZUNvbnRleHQubWpzXCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlTGFiZWxhYmxlSWQocGFyYW1zID0ge30pIHtcbiAgY29uc3Qge1xuICAgIGlkLFxuICAgIGVuYWJsZWQgPSB0cnVlXG4gIH0gPSBwYXJhbXM7XG4gIGNvbnN0IHtcbiAgICBjb250cm9sSWQsXG4gICAgcmVnaXN0ZXJDb250cm9sSWQsXG4gICAgcmVzZXRDb250cm9sSWRcbiAgfSA9IHVzZUxhYmVsYWJsZUNvbnRleHQoKTtcblxuICAvLyBEZWxpYmVyYXRlbHkgbm90IHNlZWRlZCB3aXRoIGBpZGA6IG9uIFJlYWN0IDE3IHRoZSBzZWVkIHdvdWxkIHN0aWNrIGFyb3VuZCBhZnRlciB0aGVcbiAgLy8gYGlkYCBwcm9wIGlzIHJlbW92ZWQsIGxlYXZpbmcgdGhlIGNvbnRyb2wgb24gYSBzdGFsZSBpZCBmb3JldmVyLlxuICBjb25zdCBkZWZhdWx0SWQgPSB1c2VCYXNlVWlJZCgpO1xuICBjb25zdCBjb250cm9sU291cmNlUmVmID0gdXNlUmVmV2l0aEluaXQoKCkgPT4gU3ltYm9sKCkpO1xuICBjb25zdCBoYXNSZWdpc3RlcmVkUmVmID0gUmVhY3QudXNlUmVmKGZhbHNlKTtcbiAgY29uc3QgaGFkRXhwbGljaXRJZFJlZiA9IFJlYWN0LnVzZVJlZihmYWxzZSk7XG4gIGNvbnN0IHVucmVnaXN0ZXJDb250cm9sSWQgPSB1c2VTdGFibGVDYWxsYmFjaygoKSA9PiB7XG4gICAgaWYgKCFoYXNSZWdpc3RlcmVkUmVmLmN1cnJlbnQgfHwgcmVnaXN0ZXJDb250cm9sSWQgPT09IE5PT1ApIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaGFzUmVnaXN0ZXJlZFJlZi5jdXJyZW50ID0gZmFsc2U7XG4gICAgcmVnaXN0ZXJDb250cm9sSWQoY29udHJvbFNvdXJjZVJlZi5jdXJyZW50LCB1bmRlZmluZWQpO1xuICB9KTtcbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIWVuYWJsZWQgfHwgcmVnaXN0ZXJDb250cm9sSWQgPT09IE5PT1ApIHtcbiAgICAgIHVucmVnaXN0ZXJDb250cm9sSWQoKTtcbiAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGxldCBuZXh0SWQ7XG4gICAgaWYgKGlkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGhhZEV4cGxpY2l0SWRSZWYuY3VycmVudCA9IHRydWU7XG4gICAgICBuZXh0SWQgPSBpZDtcbiAgICB9IGVsc2UgaWYgKGhhZEV4cGxpY2l0SWRSZWYuY3VycmVudCkge1xuICAgICAgbmV4dElkID0gZGVmYXVsdElkO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBBbiBpZC1sZXNzIHJlcGxhY2VtZW50IG11c3QgY2xhaW0gdGhlIHByb3ZpZGVyJ3MgZmFsbGJhY2sgc28gYSBwcmV2aW91c2x5IHJlZ2lzdGVyZWRcbiAgICAgIC8vIGV4cGxpY2l0IGlkIGlzIG5vdCByZXRhaW5lZCBhZnRlciBpdHMgY29udHJvbCB1bm1vdW50cy5cbiAgICAgIHJlc2V0Q29udHJvbElkKCk7XG4gICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cblxuICAgIC8vIEVpdGhlciB0aGUgY29udHJvbCBuZXZlciBoYWQgYW4gZXhwbGljaXQgYGlkYCwgb3IgUmVhY3QgMTcgaGFzIG5vdCBhc3NpZ25lZCB0aGVcbiAgICAvLyBmYWxsYmFjayBpZCB5ZXQuIE5laXRoZXIgaXMgd29ydGggcmVnaXN0ZXJpbmcuXG4gICAgaWYgKG5leHRJZCA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICB1bnJlZ2lzdGVyQ29udHJvbElkKCk7XG4gICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBoYXNSZWdpc3RlcmVkUmVmLmN1cnJlbnQgPSB0cnVlO1xuICAgIHJlZ2lzdGVyQ29udHJvbElkKGNvbnRyb2xTb3VyY2VSZWYuY3VycmVudCwgbmV4dElkKTtcbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9LCBbaWQsIGVuYWJsZWQsIHJlZ2lzdGVyQ29udHJvbElkLCByZXNldENvbnRyb2xJZCwgZGVmYXVsdElkLCBjb250cm9sU291cmNlUmVmLCB1bnJlZ2lzdGVyQ29udHJvbElkXSk7XG5cbiAgLy8gVW5yZWdpc3RlcmluZyBpbiB0aGUgbGF5b3V0IHBoYXNlLCBub3QgYSBwYXNzaXZlIGVmZmVjdDogYSByZXBsYWNlbWVudCBjb250cm9sJ3MgbGF5b3V0XG4gIC8vIGVmZmVjdCB3b3VsZCBvdGhlcndpc2UgcnVuIGZpcnN0IGFuZCBzdGlsbCBzZWUgdGhlIG91dGdvaW5nIGNvbnRyb2wncyByZWdpc3RyYXRpb24uXG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgcmV0dXJuIHVucmVnaXN0ZXJDb250cm9sSWQ7XG4gIH0sIFt1bnJlZ2lzdGVyQ29udHJvbElkXSk7XG5cbiAgLy8gVGhlIHByb3ZpZGVyJ3MgaWQgd2lucyB1bnRpbCByZWdpc3RyYXRpb24gcnVuczogdGhlIGxhYmVsIHJlbmRlcnMgYGh0bWxGb3JgIGZyb20gdGhlXG4gIC8vIHByb3ZpZGVyJ3MgcHJlLXJlZ2lzdHJhdGlvbiBzdGF0ZSwgc28gcHJlZW1wdGluZyBpdCB3aXRoIGFuIGV4cGxpY2l0IGBpZGAgaGVyZSB3b3VsZFxuICAvLyBsZWF2ZSB0aGUgcGFpciB1bmFzc29jaWF0ZWQgaW4gc2VydmVyLXJlbmRlcmVkIG1hcmt1cC5cbiAgcmV0dXJuIChlbmFibGVkID8gY29udHJvbElkIDogdW5kZWZpbmVkKSA/PyBpZCA/PyBkZWZhdWx0SWQ7XG59IiwgImltcG9ydCB7IGlzRWxlbWVudCwgaXNTaGFkb3dSb290IH0gZnJvbSAnQGZsb2F0aW5nLXVpL3V0aWxzL2RvbSc7XG5leHBvcnQgZnVuY3Rpb24gYWN0aXZlRWxlbWVudChkb2MpIHtcbiAgbGV0IGVsZW1lbnQgPSBkb2MuYWN0aXZlRWxlbWVudDtcbiAgd2hpbGUgKGVsZW1lbnQ/LnNoYWRvd1Jvb3Q/LmFjdGl2ZUVsZW1lbnQgIT0gbnVsbCkge1xuICAgIGVsZW1lbnQgPSBlbGVtZW50LnNoYWRvd1Jvb3QuYWN0aXZlRWxlbWVudDtcbiAgfVxuICByZXR1cm4gZWxlbWVudDtcbn1cbmV4cG9ydCBmdW5jdGlvbiBjb250YWlucyhwYXJlbnQsIGNoaWxkKSB7XG4gIGlmICghcGFyZW50IHx8ICFjaGlsZCkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBjb25zdCByb290Tm9kZSA9IGNoaWxkLmdldFJvb3ROb2RlPy4oKTtcblxuICAvLyBGaXJzdCwgYXR0ZW1wdCB3aXRoIHRoZSBmYXN0ZXIgbmF0aXZlIG1ldGhvZC5cbiAgaWYgKHBhcmVudC5jb250YWlucyhjaGlsZCkpIHtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIC8vIFRoZW4gZmFsbCBiYWNrIHRvIHRyYXZlcnNpbmcgb3V0IG9mIHNoYWRvdyByb290cyB3aGVuIG5lZWRlZC5cbiAgaWYgKHJvb3ROb2RlICYmIGlzU2hhZG93Um9vdChyb290Tm9kZSkpIHtcbiAgICBsZXQgbmV4dCA9IGNoaWxkO1xuICAgIHdoaWxlIChuZXh0KSB7XG4gICAgICBpZiAocGFyZW50ID09PSBuZXh0KSB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgICAgbmV4dCA9IG5leHQucGFyZW50Tm9kZSB8fCBuZXh0Lmhvc3Q7XG4gICAgfVxuICB9XG4gIHJldHVybiBmYWxzZTtcbn1cblxuLyoqXG4gKiBGaW5kcyB0aGUgY2xvc2VzdCBtYXRjaGluZyBlbGVtZW50IGluIHRoZSBjb21wb3NlZCB0cmVlLCBjcm9zc2luZyBzbG90cyBhbmQgc2hhZG93IHJvb3RzLlxuICogYDpzY29wZWAgaXMgbm90IHN1cHBvcnRlZC5cbiAqL1xuXG5leHBvcnQgZnVuY3Rpb24gY2xvc2VzdChub2RlLCBzZWxlY3Rvcikge1xuICBsZXQgY3VycmVudCA9IG5vZGU7XG4gIHdoaWxlIChjdXJyZW50KSB7XG4gICAgaWYgKGlzRWxlbWVudChjdXJyZW50KSAmJiBjdXJyZW50Lm1hdGNoZXMoc2VsZWN0b3IpKSB7XG4gICAgICByZXR1cm4gY3VycmVudDtcbiAgICB9XG4gICAgY3VycmVudCA9IGN1cnJlbnQuYXNzaWduZWRTbG90ID8/IGN1cnJlbnQucGFyZW50Tm9kZSA/PyAoaXNTaGFkb3dSb290KGN1cnJlbnQpID8gY3VycmVudC5ob3N0IDogbnVsbCk7XG4gIH1cbiAgcmV0dXJuIG51bGw7XG59XG5leHBvcnQgZnVuY3Rpb24gZ2V0VGFyZ2V0KGV2ZW50KSB7XG4gIGlmICgnY29tcG9zZWRQYXRoJyBpbiBldmVudCkge1xuICAgIC8vIFRoZSBjb21wb3NlZCBwYXRoIGlzIGVtcHR5IG9uY2UgdGhlIGV2ZW50IGlzIG5vIGxvbmdlciBiZWluZyBkaXNwYXRjaGVkLFxuICAgIC8vIHNvIGZhbGwgYmFjayB0byBgdGFyZ2V0YCBmb3IgaGFuZGxlcnMgcnVubmluZyBhZnRlciBkaXNwYXRjaCBjb21wbGV0ZXMuXG4gICAgcmV0dXJuIGV2ZW50LmNvbXBvc2VkUGF0aCgpWzBdID8/IGV2ZW50LnRhcmdldDtcbiAgfVxuXG4gIC8vIFRTIGFzc3VtZXMgYGNvbXBvc2VkUGF0aCgpYCBhbHdheXMgZXhpc3RzLCBidXQgb2xkZXIgYnJvd3NlcnMgd2l0aG91dFxuICAvLyBzaGFkb3cgRE9NIHN1cHBvcnQgc3RpbGwgZmFsbCBiYWNrIHRvIGB0YXJnZXRgLlxuICByZXR1cm4gZXZlbnQudGFyZ2V0O1xufSIsICIvKipcbiAqIFByZXNlbnQgd2hlbiB0aGUgY29tcG9uZW50IGJlZ2lucyBhbmltYXRpbmcgaW4uXG4gKi9cbmV4cG9ydCBjb25zdCBzdGFydGluZ1N0eWxlID0gJ2RhdGEtc3RhcnRpbmctc3R5bGUnO1xuXG4vKipcbiAqIFByZXNlbnQgd2hlbiB0aGUgY29tcG9uZW50IGlzIGFuaW1hdGluZyBvdXQuXG4gKi9cbmV4cG9ydCBjb25zdCBlbmRpbmdTdHlsZSA9ICdkYXRhLWVuZGluZy1zdHlsZSc7IiwgImltcG9ydCAqIGFzIFRyYW5zaXRpb25TdGF0dXNEYXRhQXR0cmlidXRlcyBmcm9tIFwiLi9UcmFuc2l0aW9uU3RhdHVzRGF0YUF0dHJpYnV0ZXMubWpzXCI7XG5leHBvcnQgeyBUcmFuc2l0aW9uU3RhdHVzRGF0YUF0dHJpYnV0ZXMgfTtcbmNvbnN0IFNUQVJUSU5HX0hPT0sgPSB7XG4gIFtUcmFuc2l0aW9uU3RhdHVzRGF0YUF0dHJpYnV0ZXMuc3RhcnRpbmdTdHlsZV06ICcnXG59O1xuY29uc3QgRU5ESU5HX0hPT0sgPSB7XG4gIFtUcmFuc2l0aW9uU3RhdHVzRGF0YUF0dHJpYnV0ZXMuZW5kaW5nU3R5bGVdOiAnJ1xufTtcbmV4cG9ydCBjb25zdCB0cmFuc2l0aW9uU3RhdHVzTWFwcGluZyA9IHtcbiAgdHJhbnNpdGlvblN0YXR1cyh2YWx1ZSkge1xuICAgIGlmICh2YWx1ZSA9PT0gJ3N0YXJ0aW5nJykge1xuICAgICAgcmV0dXJuIFNUQVJUSU5HX0hPT0s7XG4gICAgfVxuICAgIGlmICh2YWx1ZSA9PT0gJ2VuZGluZycpIHtcbiAgICAgIHJldHVybiBFTkRJTkdfSE9PSztcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbn07IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0IHsgdXNlSXNvTGF5b3V0RWZmZWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0JztcbmltcG9ydCB7IHVzZUJhc2VVaUlkIH0gZnJvbSBcIi4uL2ludGVybmFscy91c2VCYXNlVWlJZC5tanNcIjtcbmV4cG9ydCBmdW5jdGlvbiB1c2VSZWdpc3RlcmVkTGFiZWxJZChpZFByb3AsIHNldExhYmVsSWQpIHtcbiAgY29uc3QgaWQgPSB1c2VCYXNlVWlJZChpZFByb3ApO1xuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIHNldExhYmVsSWQoaWQpO1xuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBzZXRMYWJlbElkKGN1cnJlbnRJZCA9PiBjdXJyZW50SWQgPT09IGlkID8gdW5kZWZpbmVkIDogY3VycmVudElkKTtcbiAgICB9O1xuICB9LCBbaWQsIHNldExhYmVsSWRdKTtcbiAgcmV0dXJuIGlkO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCB7IGlzSFRNTEVsZW1lbnQsIGlzU2hhZG93Um9vdCB9IGZyb20gJ0BmbG9hdGluZy11aS91dGlscy9kb20nO1xuaW1wb3J0IHsgb3duZXJEb2N1bWVudCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL293bmVyJztcbmltcG9ydCB7IHVzZVN0YWJsZUNhbGxiYWNrIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlU3RhYmxlQ2FsbGJhY2snO1xuaW1wb3J0IHsgY2xvc2VzdCwgZ2V0VGFyZ2V0IH0gZnJvbSBcIi4uLy4uL2Zsb2F0aW5nLXVpLXJlYWN0L3V0aWxzLm1qc1wiO1xuaW1wb3J0IHsgdXNlUmVnaXN0ZXJlZExhYmVsSWQgfSBmcm9tIFwiLi4vLi4vdXRpbHMvdXNlUmVnaXN0ZXJlZExhYmVsSWQubWpzXCI7XG5pbXBvcnQgeyB1c2VMYWJlbGFibGVDb250ZXh0IH0gZnJvbSBcIi4vTGFiZWxhYmxlQ29udGV4dC5tanNcIjtcbmV4cG9ydCBmdW5jdGlvbiB1c2VMYWJlbChwYXJhbXMgPSB7fSkge1xuICBjb25zdCB7XG4gICAgaWQ6IGlkUHJvcCxcbiAgICBmYWxsYmFja0NvbnRyb2xJZCxcbiAgICBuYXRpdmUgPSBmYWxzZSxcbiAgICBzZXRMYWJlbElkOiBzZXRMYWJlbElkUHJvcCxcbiAgICBmb2N1c0NvbnRyb2w6IGZvY3VzQ29udHJvbFByb3BcbiAgfSA9IHBhcmFtcztcbiAgY29uc3Qge1xuICAgIGNvbnRyb2xJZDogY29udGV4dENvbnRyb2xJZCxcbiAgICBzZXRMYWJlbElkOiBzZXRDb250ZXh0TGFiZWxJZFxuICB9ID0gdXNlTGFiZWxhYmxlQ29udGV4dCgpO1xuICBjb25zdCBzeW5jTGFiZWxJZCA9IHVzZVN0YWJsZUNhbGxiYWNrKG5leHRMYWJlbElkID0+IHtcbiAgICBzZXRDb250ZXh0TGFiZWxJZChuZXh0TGFiZWxJZCk7XG4gICAgc2V0TGFiZWxJZFByb3A/LihuZXh0TGFiZWxJZCk7XG4gIH0pO1xuICBjb25zdCBpZCA9IHVzZVJlZ2lzdGVyZWRMYWJlbElkKGlkUHJvcCwgc3luY0xhYmVsSWQpO1xuICBjb25zdCByZXNvbHZlZENvbnRyb2xJZCA9IGNvbnRleHRDb250cm9sSWQgPz8gZmFsbGJhY2tDb250cm9sSWQ7XG4gIGZ1bmN0aW9uIGZvY3VzQ29udHJvbChldmVudCkge1xuICAgIGlmIChmb2N1c0NvbnRyb2xQcm9wKSB7XG4gICAgICBmb2N1c0NvbnRyb2xQcm9wKGV2ZW50LCByZXNvbHZlZENvbnRyb2xJZCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICghcmVzb2x2ZWRDb250cm9sSWQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgY29udHJvbEVsZW1lbnQgPSBnZXRDb250cm9sQnlJZChldmVudC5jdXJyZW50VGFyZ2V0LCByZXNvbHZlZENvbnRyb2xJZCk7XG4gICAgaWYgKGlzSFRNTEVsZW1lbnQoY29udHJvbEVsZW1lbnQpKSB7XG4gICAgICBmb2N1c0VsZW1lbnRXaXRoVmlzaWJsZShjb250cm9sRWxlbWVudCk7XG4gICAgfVxuICB9XG4gIGZ1bmN0aW9uIGhhbmRsZUludGVyYWN0aW9uKGV2ZW50KSB7XG4gICAgY29uc3QgdGFyZ2V0ID0gZ2V0VGFyZ2V0KGV2ZW50Lm5hdGl2ZUV2ZW50KTtcbiAgICBpZiAoY2xvc2VzdCh0YXJnZXQsICdidXR0b24saW5wdXQsc2VsZWN0LHRleHRhcmVhJykpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBQcmV2ZW50IHRleHQgc2VsZWN0aW9uIHdoZW4gZG91YmxlIGNsaWNraW5nIGxhYmVsLlxuICAgIGlmICghZXZlbnQuZGVmYXVsdFByZXZlbnRlZCAmJiBldmVudC5kZXRhaWwgPiAxKSB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIH1cbiAgICBpZiAobmF0aXZlKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGZvY3VzQ29udHJvbChldmVudCk7XG4gIH1cbiAgcmV0dXJuIG5hdGl2ZSA/IHtcbiAgICBpZCxcbiAgICBodG1sRm9yOiByZXNvbHZlZENvbnRyb2xJZCxcbiAgICBvbk1vdXNlRG93bjogaGFuZGxlSW50ZXJhY3Rpb25cbiAgfSA6IHtcbiAgICBpZCxcbiAgICBvbkNsaWNrOiBoYW5kbGVJbnRlcmFjdGlvbixcbiAgICBvblBvaW50ZXJEb3duKGV2ZW50KSB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIH1cbiAgfTtcbn1cbmV4cG9ydCBmdW5jdGlvbiBnZXRDb250cm9sQnlJZChsYWJlbCwgaWQpIHtcbiAgbGV0IHJvb3QgPSBsYWJlbC5nZXRSb290Tm9kZSgpO1xuICB3aGlsZSAoaXNTaGFkb3dSb290KHJvb3QpKSB7XG4gICAgY29uc3QgZWxlbWVudCA9IHJvb3QuZ2V0RWxlbWVudEJ5SWQoaWQpO1xuICAgIGlmIChlbGVtZW50KSB7XG4gICAgICByZXR1cm4gZWxlbWVudDtcbiAgICB9XG4gICAgcm9vdCA9IHJvb3QuaG9zdC5nZXRSb290Tm9kZSgpO1xuICB9XG4gIHJldHVybiBvd25lckRvY3VtZW50KGxhYmVsKS5nZXRFbGVtZW50QnlJZChpZCk7XG59XG5leHBvcnQgZnVuY3Rpb24gZm9jdXNFbGVtZW50V2l0aFZpc2libGUoZWxlbWVudCkge1xuICBlbGVtZW50LmZvY3VzKHtcbiAgICAvLyBBdmFpbGFibGUgZnJvbSBDaHJvbWUgMTQ0KyAoSmFudWFyeSAyMDI2KS5cbiAgICAvLyBTYWZhcmkgYW5kIEZpcmVmb3ggYWxyZWFkeSBzdXBwb3J0IGl0LlxuICAgIGZvY3VzVmlzaWJsZTogdHJ1ZVxuICB9KTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBFTVBUWV9PQkpFQ1QgfSBmcm9tICdAYmFzZS11aS91dGlscy9lbXB0eSc7XG5pbXBvcnQgeyB1c2VUaW1lb3V0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlVGltZW91dCc7XG5pbXBvcnQgeyB1c2VTdGFibGVDYWxsYmFjayB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrJztcbmltcG9ydCB7IHVzZVJlZldpdGhJbml0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlUmVmV2l0aEluaXQnO1xuaW1wb3J0IHsgdXNlTGFiZWxhYmxlQ29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL0xhYmVsYWJsZUNvbnRleHQubWpzXCI7XG5pbXBvcnQgeyBtZXJnZVByb3BzIH0gZnJvbSBcIi4uLy4uL21lcmdlLXByb3BzL2luZGV4Lm1qc1wiO1xuaW1wb3J0IHsgREVGQVVMVF9WQUxJRElUWV9TVEFURSB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtY29uc3RhbnRzL2NvbnN0YW50cy5tanNcIjtcbmltcG9ydCB7IHVzZUZvcm1Db250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9mb3JtLWNvbnRleHQvRm9ybUNvbnRleHQubWpzXCI7XG5pbXBvcnQgeyBnZXRDb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhIH0gZnJvbSBcIi4uL3V0aWxzL2dldENvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEubWpzXCI7XG5jb25zdCB2YWxpZGl0eUtleXMgPSBPYmplY3Qua2V5cyhERUZBVUxUX1ZBTElESVRZX1NUQVRFKTtcbi8qKlxuICogV2hldGhlciBhbiBpbnB1dCBwYXJ0aWNpcGF0ZXMgaW4gdGhlIHN1cnJvdW5kaW5nIEJhc2UgVUkgRm9ybS4gSW5wdXRzIHRoYXQgYXJlIGVmZmVjdGl2ZWx5XG4gKiBkaXNhYmxlZCwgb3Igd2hvc2UgYGZvcm1gIGF0dHJpYnV0ZSBleHBsaWNpdGx5IGFzc29jaWF0ZXMgdGhlbSB3aXRoIGFub3RoZXIgZm9ybSwgYXJlIGV4Y2x1ZGVkLlxuICogRE9NIHBvc2l0aW9uIG9ubHkgbWF0dGVycyB3aGVuIGl0IGFzc29jaWF0ZXMgdGhlIGlucHV0IHdpdGggYSBkaWZmZXJlbnQgZm9ybS4gT3RoZXJ3aXNlLCBmaWVsZFxuICogcmVnaXN0cmF0aW9uIGlzIGNvbnRleHQtZHJpdmVuLCBzbyBwb3J0YWxlZCBpbnB1dHMgKGZvciBleGFtcGxlIGluc2lkZSBhIGRpYWxvZykgc3RpbGwgYmVsb25nIHRvXG4gKiB0aGUgZm9ybSBmb3IgYm90aCB2YWxpZGF0aW9uIGFuZCB2YWx1ZXMgcHJvamVjdGVkIGludG8gYG9uRm9ybVN1Ym1pdGAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBpc0VsaWdpYmxlSW5wdXQoaW5wdXQsIGZvcm1FbGVtZW50KSB7XG4gIGlmIChpbnB1dC5tYXRjaGVzKCc6ZGlzYWJsZWQnKSkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICBpZiAoIWZvcm1FbGVtZW50IHx8IGlucHV0LmZvcm0gPT09IGZvcm1FbGVtZW50KSB7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICAvLyBSZWFjdCBjb250ZXh0IGNyb3NzZXMgcG9ydGFsIGJvdW5kYXJpZXMuIEFuIHVuYXNzb2NpYXRlZCBwb3J0YWxlZCBpbnB1dCBzdGlsbCBwYXJ0aWNpcGF0ZXMgaW5cbiAgLy8gY29udGV4dHVhbCB2YWxpZGF0aW9uLCB1bmxlc3MgYW4gZXhwbGljaXQgYGZvcm1gIGF0dHJpYnV0ZSBvcHRzIGl0IG91dCBvZiB0aGUgc3Vycm91bmRpbmcgRm9ybS5cbiAgcmV0dXJuIGlucHV0LmZvcm0gPT09IG51bGwgJiYgIWlucHV0Lmhhc0F0dHJpYnV0ZSgnZm9ybScpO1xufVxuXG4vKipcbiAqIFBpY2tzIHRoZSBpbnB1dCB3aG9zZSBuYXRpdmUgdmFsaWRpdHkgc2hvdWxkIHJlcHJlc2VudCBhIGZpZWxkIHRoYXQgb3ducyBzZXZlcmFsIGlucHV0cyAoc3VjaCBhcyBhXG4gKiBjaGVja2JveCBvciByYWRpbyBncm91cCkuIFByZWZlcnMgdGhlIGZpcnN0IGVsaWdpYmxlIGN1cnJlbnRseS1pbnZhbGlkIGlucHV0LCB3aGVyZSBcImZpcnN0XCIgZm9sbG93c1xuICogcmVnaXN0cmF0aW9uIG9yZGVyIChtb3VudCBvcmRlciksIGFuZCBvdGhlcndpc2UgcmV0dXJucyB0aGUgZmlyc3QgZWxpZ2libGUgaW5wdXQuXG4gKi9cbmZ1bmN0aW9uIGZpbmRSZXByZXNlbnRhdGl2ZUlucHV0KGlucHV0cywgZm9ybUVsZW1lbnQpIHtcbiAgbGV0IGZhbGxiYWNrID0gbnVsbDtcbiAgZm9yIChjb25zdCBpbnB1dCBvZiBpbnB1dHMua2V5cygpKSB7XG4gICAgaWYgKCFpc0VsaWdpYmxlSW5wdXQoaW5wdXQsIGZvcm1FbGVtZW50KSkge1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGlmICghaW5wdXQudmFsaWRpdHkudmFsaWQpIHtcbiAgICAgIHJldHVybiBpbnB1dDtcbiAgICB9XG4gICAgZmFsbGJhY2sgPz89IGlucHV0O1xuICB9XG4gIHJldHVybiBmYWxsYmFjaztcbn1cbmZ1bmN0aW9uIG1ha2VTdGF0ZShjdXN0b21FcnJvcikge1xuICByZXR1cm4ge1xuICAgIC4uLkRFRkFVTFRfVkFMSURJVFlfU1RBVEUsXG4gICAgdmFsaWQ6ICFjdXN0b21FcnJvcixcbiAgICBjdXN0b21FcnJvclxuICB9O1xufVxuZnVuY3Rpb24gZ2V0TmF0aXZlRXJyb3JzKGVsZW1lbnQpIHtcbiAgcmV0dXJuIGVsZW1lbnQgJiYgZWxlbWVudC52YWxpZGF0aW9uTWVzc2FnZSA/IFtlbGVtZW50LnZhbGlkYXRpb25NZXNzYWdlXSA6IFtdO1xufVxuZXhwb3J0IGZ1bmN0aW9uIHVzZUZpZWxkVmFsaWRhdGlvbihwYXJhbXMpIHtcbiAgY29uc3Qge1xuICAgIGVsZW1lbnRSZWYsXG4gICAgZm9ybVJlZlxuICB9ID0gdXNlRm9ybUNvbnRleHQoKTtcbiAgY29uc3Qge1xuICAgIHNldFZhbGlkaXR5RGF0YSxcbiAgICB2YWxpZGF0ZSxcbiAgICB2YWxpZGl0eURhdGEsXG4gICAgdmFsaWRhdGlvbkRlYm91bmNlVGltZSxcbiAgICBpbnZhbGlkLFxuICAgIG1hcmtlZERpcnR5UmVmLFxuICAgIHN0YXRlLFxuICAgIHNob3VsZFZhbGlkYXRlT25DaGFuZ2UsXG4gICAgdmFsaWRhdGlvbk1vZGUsXG4gICAgcmVnaXN0ZXJlZEZpZWxkSWRSZWZcbiAgfSA9IHBhcmFtcztcbiAgY29uc3Qge1xuICAgIGNvbnRyb2xJZCxcbiAgICBnZXREZXNjcmlwdGlvblByb3BzXG4gIH0gPSB1c2VMYWJlbGFibGVDb250ZXh0KCk7XG4gIGNvbnN0IHRpbWVvdXQgPSB1c2VUaW1lb3V0KCk7XG4gIGNvbnN0IGlucHV0UmVmID0gUmVhY3QudXNlUmVmKG51bGwpO1xuICBjb25zdCByZWdpc3RlcmVkSW5wdXRzID0gdXNlUmVmV2l0aEluaXQoKCkgPT4gbmV3IE1hcCgpKS5jdXJyZW50O1xuICBjb25zdCB2YWxpZGF0aW9uQ29tbWl0SWRSZWYgPSBSZWFjdC51c2VSZWYoMCk7XG4gIC8vIFRyYWNrcyB0aGUgbWVzc2FnZSBpbnN0YWxsZWQgYnkgQmFzZSBVSSBhbmQgdGhlIGN1c3RvbSBtZXNzYWdlIGl0IGRpc3BsYWNlZC5cbiAgY29uc3QgY3VzdG9tVmFsaWRpdHlSZWYgPSBSZWFjdC51c2VSZWYobnVsbCk7XG5cbiAgLy8gR3JvdXBzIHJlZ2lzdGVyIHNldmVyYWwgaW5wdXRzIGFnYWluc3QgYSBzaW5nbGUgZmllbGQgc28gZm9jdXMsIHZhbGlkYXRpb24sIGFuZCBmb3JtLXZhbHVlXG4gIC8vIHByb2plY3Rpb24gY2FuIHVzZSB0aGUgc2FtZSBsaXZlIGNvbnRyb2xzLiBUaGlzIGFsc28gZW5zdXJlcyBhIGByZXF1aXJlZGAgY2hlY2tib3ggY2FuJ3QgYmVcbiAgLy8gc2F0aXNmaWVkIGJ5IGFub3RoZXIgaW5wdXQgaW4gdGhlIGdyb3VwLCBtYXRjaGluZyBuYXRpdmUgcGVyLWNoZWNrYm94IGJlaGF2aW9yLlxuICBjb25zdCByZWdpc3RlcklucHV0ID0gUmVhY3QudXNlQ2FsbGJhY2soKGVsZW1lbnQsIHJlZ2lzdHJhdGlvbikgPT4ge1xuICAgIHJlZ2lzdGVyZWRJbnB1dHMuc2V0KGVsZW1lbnQsIHJlZ2lzdHJhdGlvbik7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIHJlZ2lzdGVyZWRJbnB1dHMuZGVsZXRlKGVsZW1lbnQpO1xuICAgIH07XG4gIH0sIFtyZWdpc3RlcmVkSW5wdXRzXSk7XG4gIGNvbnN0IGdldElucHV0Q29udHJvbCA9IHVzZVN0YWJsZUNhbGxiYWNrKCgpID0+IHtcbiAgICBjb25zdCBlbGVtZW50ID0gZmluZFJlcHJlc2VudGF0aXZlSW5wdXQocmVnaXN0ZXJlZElucHV0cywgZWxlbWVudFJlZi5jdXJyZW50KTtcbiAgICByZXR1cm4gZWxlbWVudCAmJiByZWdpc3RlcmVkSW5wdXRzLmdldChlbGVtZW50KT8uY29udHJvbFJlZi5jdXJyZW50IHx8IG51bGw7XG4gIH0pO1xuICBjb25zdCBjb21taXQgPSB1c2VTdGFibGVDYWxsYmFjayhhc3luYyAodmFsdWUsIHJldmFsaWRhdGUgPSBmYWxzZSkgPT4ge1xuICAgIHZhbGlkYXRpb25Db21taXRJZFJlZi5jdXJyZW50ICs9IDE7XG4gICAgY29uc3QgdmFsaWRhdGlvbkNvbW1pdElkID0gdmFsaWRhdGlvbkNvbW1pdElkUmVmLmN1cnJlbnQ7XG4gICAgZnVuY3Rpb24gdXBkYXRlUmVnaXN0ZXJlZEZpZWxkVmFsaWRpdHkobmV4dFZhbGlkaXR5RGF0YSwgZXh0ZXJuYWxJbnZhbGlkID0gaW52YWxpZCkge1xuICAgICAgY29uc3QgZmllbGRJZCA9IHJlZ2lzdGVyZWRGaWVsZElkUmVmLmN1cnJlbnQgPz8gY29udHJvbElkO1xuICAgICAgaWYgKGZpZWxkSWQgPT0gbnVsbCkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBjdXJyZW50RmllbGREYXRhID0gZm9ybVJlZi5jdXJyZW50LmZpZWxkcy5nZXQoZmllbGRJZCk7XG4gICAgICBpZiAoIWN1cnJlbnRGaWVsZERhdGEpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgdmFsaWRpdHlEYXRhV2l0aEZvcm1FcnJvcnMgPSBnZXRDb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhKG5leHRWYWxpZGl0eURhdGEsIGV4dGVybmFsSW52YWxpZCk7XG4gICAgICBmb3JtUmVmLmN1cnJlbnQuZmllbGRzLnNldChmaWVsZElkLCB7XG4gICAgICAgIC4uLmN1cnJlbnRGaWVsZERhdGEsXG4gICAgICAgIHZhbGlkaXR5RGF0YTogdmFsaWRpdHlEYXRhV2l0aEZvcm1FcnJvcnNcbiAgICAgIH0pO1xuICAgIH1cbiAgICBmdW5jdGlvbiBtYWtlVmFsaWRpdHlEYXRhKHZhbGlkaXR5U3RhdGUsIGVycm9yTWVzc2FnZXMpIHtcbiAgICAgIC8vIGB2YWx1ZU1pc3NpbmdgIG1heSBiZSBzdXBwcmVzc2VkIHdoaWxlIHRoZSBuYXRpdmUgbWVzc2FnZSByZW1haW5zIG5vbi1lbXB0eS5cbiAgICAgIGNvbnN0IGVycm9ycyA9IHZhbGlkaXR5U3RhdGUudmFsaWQgPT09IGZhbHNlID8gZXJyb3JNZXNzYWdlcyA6IFtdO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgdmFsdWUsXG4gICAgICAgIHN0YXRlOiB2YWxpZGl0eVN0YXRlLFxuICAgICAgICBlcnJvcjogZXJyb3JzWzBdID8/ICcnLFxuICAgICAgICBlcnJvcnMsXG4gICAgICAgIGluaXRpYWxWYWx1ZTogdmFsaWRpdHlEYXRhLmluaXRpYWxWYWx1ZVxuICAgICAgfTtcbiAgICB9XG4gICAgZnVuY3Rpb24gc2V0Q3VzdG9tVmFsaWRpdHkoZWxlbWVudCwgbWVzc2FnZSkge1xuICAgICAgLy8gTmV2ZXIgcmVpbnN0YWxsIGEgbmF0aXZlIGNvbnN0cmFpbnQgbWVzc2FnZSBhcyBjdXN0b20gdmFsaWRpdHkuXG4gICAgICBjb25zdCBkaXNwbGFjZWQgPSBlbGVtZW50LnZhbGlkaXR5LmN1c3RvbUVycm9yID8gZWxlbWVudC52YWxpZGF0aW9uTWVzc2FnZSA6ICcnO1xuICAgICAgY29uc3Qgb3duZWRNZXNzYWdlID0gbWVzc2FnZS5yZXBsYWNlKC9cXHJcXG4/L2csICdcXG4nKTtcbiAgICAgIGVsZW1lbnQuc2V0Q3VzdG9tVmFsaWRpdHkob3duZWRNZXNzYWdlKTtcbiAgICAgIGN1c3RvbVZhbGlkaXR5UmVmLmN1cnJlbnQgPSBbZWxlbWVudCwgb3duZWRNZXNzYWdlLCBkaXNwbGFjZWRdO1xuICAgIH1cbiAgICBmdW5jdGlvbiBjbGVhckN1c3RvbVZhbGlkaXR5KCkge1xuICAgICAgY29uc3QgcmVjb3JkID0gY3VzdG9tVmFsaWRpdHlSZWYuY3VycmVudDtcbiAgICAgIGN1c3RvbVZhbGlkaXR5UmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgLy8gUmVwbGFjZW1lbnQgdHJhbnNmZXJzIG93bmVyc2hpcDsgYmFycmVkIGNvbnRyb2xzIGhpZGUgYHZhbGlkYXRpb25NZXNzYWdlYC5cbiAgICAgIGlmIChyZWNvcmQgJiYgKCFyZWNvcmRbMF0ud2lsbFZhbGlkYXRlIHx8IHJlY29yZFswXS52YWxpZGF0aW9uTWVzc2FnZSA9PT0gcmVjb3JkWzFdKSkge1xuICAgICAgICByZWNvcmRbMF0uc2V0Q3VzdG9tVmFsaWRpdHkocmVjb3JkWzJdKTtcbiAgICAgIH1cbiAgICB9XG4gICAgZnVuY3Rpb24gcHVibGlzaCh2YWxpZGl0eVN0YXRlLCBlcnJvck1lc3NhZ2VzLCBleHRlcm5hbEludmFsaWQpIHtcbiAgICAgIGNvbnN0IG5leHRWYWxpZGl0eURhdGEgPSBtYWtlVmFsaWRpdHlEYXRhKHZhbGlkaXR5U3RhdGUsIGVycm9yTWVzc2FnZXMpO1xuICAgICAgdXBkYXRlUmVnaXN0ZXJlZEZpZWxkVmFsaWRpdHkobmV4dFZhbGlkaXR5RGF0YSwgZXh0ZXJuYWxJbnZhbGlkKTtcbiAgICAgIHNldFZhbGlkaXR5RGF0YShuZXh0VmFsaWRpdHlEYXRhKTtcbiAgICB9XG4gICAgZnVuY3Rpb24gZ2V0U3RhdGUoZWwpIHtcbiAgICAgIGNvbnN0IGNvbXB1dGVkU3RhdGUgPSB2YWxpZGl0eUtleXMucmVkdWNlKChhY2MsIGtleSkgPT4ge1xuICAgICAgICBhY2Nba2V5XSA9IGVsLnZhbGlkaXR5W2tleV07XG4gICAgICAgIHJldHVybiBhY2M7XG4gICAgICB9LCB7fSk7XG4gICAgICBsZXQgaGFzT25seVZhbHVlTWlzc2luZ0Vycm9yID0gZmFsc2U7XG4gICAgICBmb3IgKGNvbnN0IGtleSBvZiB2YWxpZGl0eUtleXMpIHtcbiAgICAgICAgaWYgKGtleSA9PT0gJ3ZhbGlkJykge1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChrZXkgPT09ICd2YWx1ZU1pc3NpbmcnICYmIGNvbXB1dGVkU3RhdGVba2V5XSkge1xuICAgICAgICAgIGhhc09ubHlWYWx1ZU1pc3NpbmdFcnJvciA9IHRydWU7XG4gICAgICAgIH0gZWxzZSBpZiAoY29tcHV0ZWRTdGF0ZVtrZXldKSB7XG4gICAgICAgICAgcmV0dXJuIGNvbXB1dGVkU3RhdGU7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gT25seSBtYWtlIGB2YWx1ZU1pc3NpbmdgIG1hcmsgdGhlIGZpZWxkIGludmFsaWQgaWYgaXQncyBiZWVuIGNoYW5nZWRcbiAgICAgIC8vIHRvIHJlZHVjZSBlcnJvciBub2lzZS5cbiAgICAgIGlmIChoYXNPbmx5VmFsdWVNaXNzaW5nRXJyb3IgJiYgIW1hcmtlZERpcnR5UmVmLmN1cnJlbnQpIHtcbiAgICAgICAgY29tcHV0ZWRTdGF0ZS52YWxpZCA9IHRydWU7XG4gICAgICAgIGNvbXB1dGVkU3RhdGUudmFsdWVNaXNzaW5nID0gZmFsc2U7XG4gICAgICB9XG4gICAgICByZXR1cm4gY29tcHV0ZWRTdGF0ZTtcbiAgICB9XG5cbiAgICAvLyBBIGZpZWxkIGNhbiBvd24gc2V2ZXJhbCBpbnB1dHMgKHN1Y2ggYXMgYSBjaGVja2JveCBvciByYWRpbyBncm91cCksIGJ1dCBvbmx5IHRoZSBsYXN0LW1vdW50ZWRcbiAgICAvLyBvbmUgd2lucyB0aGUgc2hhcmVkIGBpbnB1dFJlZmAuIFZhbGlkYXRlIGFnYWluc3QgdGhlIHJlZ2lzdHJ5IGluc3RlYWQgc28gZXZlcnkgaW5wdXQgY291bnRzO1xuICAgIC8vIGBpbnB1dFJlZmAgaXMgdGhlIGZhbGxiYWNrIG9ubHkgd2hlbiBubyBpbnB1dHMgYXJlIHJlZ2lzdGVyZWQuXG4gICAgZnVuY3Rpb24gcmVzb2x2ZVJlcHJlc2VudGF0aXZlSW5wdXQoKSB7XG4gICAgICByZXR1cm4gcmVnaXN0ZXJlZElucHV0cy5zaXplID4gMCA/IGZpbmRSZXByZXNlbnRhdGl2ZUlucHV0KHJlZ2lzdGVyZWRJbnB1dHMsIGVsZW1lbnRSZWYuY3VycmVudCkgOiBpbnB1dFJlZi5jdXJyZW50O1xuICAgIH1cblxuICAgIC8vIEEgZmllbGQgd2l0aCBubyBlbGlnaWJsZSBpbnB1dCBoYXMgbm8gbmF0aXZlIGNvbnN0cmFpbnQsIGJ1dCBpdHMgY3VzdG9tIHZhbGlkYXRvciBzdGlsbFxuICAgIC8vIGFwcGxpZXMgdG8gdGhlIGxvZ2ljYWwgdmFsdWUgYXQgdGhlIGNvbmZpZ3VyZWQgdmFsaWRhdGlvbiBib3VuZGFyeS5cbiAgICBsZXQgZWxlbWVudCA9IHJlc29sdmVSZXByZXNlbnRhdGl2ZUlucHV0KCk7XG4gICAgZnVuY3Rpb24gcmVmcmVzaFN0YXRlKCkge1xuICAgICAgZWxlbWVudCA9IHJlc29sdmVSZXByZXNlbnRhdGl2ZUlucHV0KCk7XG4gICAgICAvLyBCYXJyZWQgY29udHJvbHMgZXhwb3NlIG5vIHVzYWJsZSBuYXRpdmUgY29uc3RyYWludCBzdGF0ZS5cbiAgICAgIHJldHVybiBlbGVtZW50Py53aWxsVmFsaWRhdGUgPyBnZXRTdGF0ZShlbGVtZW50KSA6IG1ha2VTdGF0ZShmYWxzZSk7XG4gICAgfVxuICAgIGlmIChyZXZhbGlkYXRlKSB7XG4gICAgICBpZiAoc3RhdGUudmFsaWQgIT09IGZhbHNlIHx8ICFlbGVtZW50KSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICghZWxlbWVudC52YWxpZGl0eS52YWx1ZU1pc3NpbmcpIHtcbiAgICAgICAgLy8gVGhlICd2YWx1ZU1pc3NpbmcnIChyZXF1aXJlZCkgY29uZGl0aW9uIGhhcyBiZWVuIHJlc29sdmVkIGJ5IHRoZSB1c2VyIHR5cGluZy5cbiAgICAgICAgLy8gVGVtcG9yYXJpbHkgbWFyayB0aGUgZmllbGQgYXMgdmFsaWQgZm9yIHRoaXMgb25DaGFuZ2UgZXZlbnQuXG4gICAgICAgIC8vIE90aGVyIG5hdGl2ZSBlcnJvcnMgKGUuZy4sIHR5cGVNaXNtYXRjaCkgd2lsbCBiZSBjYXVnaHQgYnkgZnVsbCB2YWxpZGF0aW9uIG9uIGJsdXIgb3Igc3VibWl0LlxuICAgICAgICAvLyBUaGUgcmVxdWlyZWQgdmFsdWUgaXMgbm93IHByZXNlbnQ7IGlnbm9yZSBzdGFsZSBleHRlcm5hbCBpbnZhbGlkIHN0YXRlIGZvciB0aGlzIHBhc3MuXG4gICAgICAgIGNsZWFyQ3VzdG9tVmFsaWRpdHkoKTtcbiAgICAgICAgLy8gQ2xlYXJpbmcgY2FuIG1ha2UgYW5vdGhlciByZWdpc3RlcmVkIGlucHV0IHdpdGggYSBjdXN0b20gZXJyb3IgcmVwcmVzZW50YXRpdmUuXG4gICAgICAgIGNvbnN0IGN1cnJlbnRFbGVtZW50ID0gcmVzb2x2ZVJlcHJlc2VudGF0aXZlSW5wdXQoKTtcbiAgICAgICAgY29uc3QgZm9yZWlnbiA9IGN1cnJlbnRFbGVtZW50Py52YWxpZGl0eS5jdXN0b21FcnJvciA/IGdldE5hdGl2ZUVycm9ycyhjdXJyZW50RWxlbWVudCkgOiBbXTtcbiAgICAgICAgcHVibGlzaChtYWtlU3RhdGUoZm9yZWlnbi5sZW5ndGggPiAwKSwgZm9yZWlnbiwgZmFsc2UpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIEEgc3RhbGUgY3VzdG9tIGVycm9yIGNhbiBjb2V4aXN0IHdpdGggdmFsdWVNaXNzaW5nLCBidXQgZGVmZXIgYW55IG90aGVyIG5hdGl2ZSBlcnJvcnMuXG4gICAgICBmb3IgKGNvbnN0IGtleSBvZiB2YWxpZGl0eUtleXMpIHtcbiAgICAgICAgaWYgKGtleSAhPT0gJ3ZhbGlkJyAmJiBrZXkgIT09ICd2YWx1ZU1pc3NpbmcnICYmIGtleSAhPT0gJ2N1c3RvbUVycm9yJyAmJiBlbGVtZW50LnZhbGlkaXR5W2tleV0pIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gVmFsdWUgaXMgc3RpbGwgbWlzc2luZzogcHVibGlzaCB0aGUgY3VycmVudCBuYXRpdmUgc3RhdGUgc28gdmFsdWVNaXNzaW5nIGFuZCB0aGUgY2hhbmdlZFxuICAgICAgLy8gdmFsdWUgYXJlIG9ic2VydmFibGUgaW1tZWRpYXRlbHkuIEZ1bGwgY3VzdG9tIHZhbGlkYXRpb24gc3RpbGwgd2FpdHMgZm9yIGl0cyBib3VuZGFyeS5cbiAgICB9XG4gICAgdGltZW91dC5jbGVhcigpO1xuXG4gICAgLy8gRG8gbm90IHJlYWQgQmFzZSBVSSdzIHByZXZpb3VzIG1lc3NhZ2UgYmFjayBhcyBhIG5hdGl2ZSBjb25zdHJhaW50LlxuICAgIGNsZWFyQ3VzdG9tVmFsaWRpdHkoKTtcbiAgICBsZXQgbmV4dFN0YXRlID0gcmVmcmVzaFN0YXRlKCk7XG4gICAgbGV0IHZhbGlkYXRpb25FcnJvcnMgPSBnZXROYXRpdmVFcnJvcnMoZWxlbWVudCk7XG4gICAgY29uc3QgaXNWYWxpZGF0aW5nT25DaGFuZ2UgPSBzaG91bGRWYWxpZGF0ZU9uQ2hhbmdlKCk7XG5cbiAgICAvLyBOYXRpdmUgb3IgZXh0ZXJuYWxseSBzZXQgZXJyb3JzIHRha2UgcHJlY2VkZW5jZSBvdXRzaWRlIG9uQ2hhbmdlIHZhbGlkYXRpb24uXG4gICAgaWYgKHZhbGlkYXRpb25FcnJvcnMubGVuZ3RoID09PSAwIHx8IGlzVmFsaWRhdGluZ09uQ2hhbmdlKSB7XG4gICAgICAvLyBjYWxsIHRoZSB2YWxpZGF0ZSBmdW5jdGlvbiBiZWNhdXNlIGVpdGhlclxuICAgICAgLy8gLSB2YWxpZGF0aW5nIG9uIGNoYW5nZSwgb3JcbiAgICAgIC8vIC0gbmF0aXZlIGNvbnN0cmFpbnQgdmFsaWRhdGlvbnMgcGFzc2VkLCBjdXN0b20gdmFsaWRpdHkgY2hlY2sgaXMgbmV4dFxuICAgICAgY29uc3QgZm9ybVZhbHVlcyA9IEFycmF5LmZyb20oZm9ybVJlZi5jdXJyZW50LmZpZWxkcy52YWx1ZXMoKSkucmVkdWNlKChhY2MsIGZpZWxkKSA9PiB7XG4gICAgICAgIGlmIChmaWVsZC5uYW1lKSB7XG4gICAgICAgICAgYWNjW2ZpZWxkLm5hbWVdID0gZmllbGQuZ2V0VmFsdWUoKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gYWNjO1xuICAgICAgfSwge30pO1xuICAgICAgY29uc3QgcmVzdWx0T3JQcm9taXNlID0gdmFsaWRhdGUodmFsdWUsIGZvcm1WYWx1ZXMpO1xuICAgICAgbGV0IHJlc3VsdDtcbiAgICAgIGlmICh0eXBlb2YgcmVzdWx0T3JQcm9taXNlID09PSAnb2JqZWN0JyAmJiByZXN1bHRPclByb21pc2UgIT09IG51bGwgJiYgJ3RoZW4nIGluIHJlc3VsdE9yUHJvbWlzZSkge1xuICAgICAgICAvLyBWYWxpZGl0eSBpcyB1bmtub3duIHdoaWxlIHRoZSB2YWxpZGF0b3IgcnVucywgc28gZ28gbmV1dHJhbCwgYnV0IGtlZXAgd2hhdCBtdXN0IGJsb2NrXG4gICAgICAgIC8vIHN1Ym1pc3Npb24gc3luY2hyb25vdXNseTogbmF0aXZlIGZhaWx1cmVzLCBhbmQgYSBwcmV2aW91cyBjdXN0b20gZXJyb3Igb3V0c2lkZSBvblN1Ym1pdFxuICAgICAgICAvLyBtb2RlLiBBIHByZXZpb3VzIG5hdGl2ZSBlcnJvciBpcyBuZXZlciBrZXB0LCBzaW5jZSBgbmV4dFN0YXRlYCBhbHJlYWR5IGNhcnJpZXMgdGhlIGZyZXNoXG4gICAgICAgIC8vIG5hdGl2ZSB2ZXJkaWN0LlxuICAgICAgICBpZiAobmV4dFN0YXRlLnZhbGlkID09PSBmYWxzZSkge1xuICAgICAgICAgIHB1Ymxpc2gobmV4dFN0YXRlLCB2YWxpZGF0aW9uRXJyb3JzKTtcbiAgICAgICAgfSBlbHNlIGlmICh2YWxpZGF0aW9uTW9kZSA9PT0gJ29uU3VibWl0JyB8fCAhdmFsaWRpdHlEYXRhLnN0YXRlLmN1c3RvbUVycm9yKSB7XG4gICAgICAgICAgbmV4dFN0YXRlLnZhbGlkID0gbnVsbDtcbiAgICAgICAgICBwdWJsaXNoKG5leHRTdGF0ZSwgdmFsaWRhdGlvbkVycm9ycyk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBBIHJlamVjdGVkIHZhbGlkYXRvciBrZWVwcyB0aGUgcHJldmlvdXNseSBwdWJsaXNoZWQgc3RhdGUsIHNvIGEgdHJhbnNpZW50XG4gICAgICAgIC8vIGZhaWx1cmUgY2FuJ3QgcmV0aXJlIGFuIGVycm9yIGFuZCB1bmJsb2NrIHN1Ym1pc3Npb24uXG4gICAgICAgIHJlc3VsdCA9IGF3YWl0IHJlc3VsdE9yUHJvbWlzZTtcbiAgICAgICAgaWYgKHZhbGlkYXRpb25Db21taXRJZCAhPT0gdmFsaWRhdGlvbkNvbW1pdElkUmVmLmN1cnJlbnQpIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgbmV4dFN0YXRlID0gcmVmcmVzaFN0YXRlKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICByZXN1bHQgPSByZXN1bHRPclByb21pc2U7XG4gICAgICB9XG5cbiAgICAgIC8vIEVtcHR5IHJlc3VsdHMgYW5kIGVtcHR5IGFycmF5IGVudHJpZXMgYXJlIHZhbGlkLlxuICAgICAgdmFsaWRhdGlvbkVycm9ycyA9IHJlc3VsdCA/IFtdLmNvbmNhdChyZXN1bHQpLmZpbHRlcihCb29sZWFuKSA6IFtdO1xuICAgICAgaWYgKHZhbGlkYXRpb25FcnJvcnMubGVuZ3RoID4gMCkge1xuICAgICAgICBuZXh0U3RhdGUudmFsaWQgPSBmYWxzZTtcbiAgICAgICAgbmV4dFN0YXRlLmN1c3RvbUVycm9yID0gdHJ1ZTtcbiAgICAgICAgLy8gS2VlcCBjdXN0b20gZXJyb3JzIGZvciBiYXJyZWQgY29udHJvbHMgaW4gZmllbGQgc3RhdGUgb25seS5cbiAgICAgICAgaWYgKGVsZW1lbnQ/LndpbGxWYWxpZGF0ZSkge1xuICAgICAgICAgIHNldEN1c3RvbVZhbGlkaXR5KGVsZW1lbnQsIHZhbGlkYXRpb25FcnJvcnMuam9pbignXFxuJykpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2YWxpZGF0aW9uRXJyb3JzID0gZ2V0TmF0aXZlRXJyb3JzKGVsZW1lbnQpO1xuICAgICAgfVxuICAgIH1cbiAgICBwdWJsaXNoKG5leHRTdGF0ZSwgdmFsaWRhdGlvbkVycm9ycyk7XG4gIH0pO1xuICBjb25zdCBjaGFuZ2UgPSB1c2VTdGFibGVDYWxsYmFjaygodmFsdWUsIGNhbmNlbFBlbmRpbmcgPSBmYWxzZSkgPT4ge1xuICAgIHRpbWVvdXQuY2xlYXIoKTtcbiAgICB2YWxpZGF0aW9uQ29tbWl0SWRSZWYuY3VycmVudCArPSAxO1xuICAgIGlmIChjYW5jZWxQZW5kaW5nKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHZhbGlkYXRlT25DaGFuZ2UgPSBzaG91bGRWYWxpZGF0ZU9uQ2hhbmdlKCk7XG4gICAgaWYgKHZhbGlkYXRlT25DaGFuZ2UgJiYgdmFsdWUgIT09ICcnICYmIHZhbGlkYXRpb25EZWJvdW5jZVRpbWUpIHtcbiAgICAgIHRpbWVvdXQuc3RhcnQodmFsaWRhdGlvbkRlYm91bmNlVGltZSwgKCkgPT4ge1xuICAgICAgICBjb21taXQodmFsdWUpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbW1pdCh2YWx1ZSwgIXZhbGlkYXRlT25DaGFuZ2UpO1xuICAgIH1cbiAgfSk7XG4gIGNvbnN0IGdldFZhbGlkYXRpb25Qcm9wcyA9IFJlYWN0LnVzZUNhbGxiYWNrKChkaXNhYmxlZCwgZXh0ZXJuYWxQcm9wcyA9IHt9KSA9PiBtZXJnZVByb3BzKGdldERlc2NyaXB0aW9uUHJvcHMoZXh0ZXJuYWxQcm9wcyksIHN0YXRlLnZhbGlkID09PSBmYWxzZSAmJiAhc3RhdGUuZGlzYWJsZWQgJiYgIWRpc2FibGVkID8ge1xuICAgICdhcmlhLWludmFsaWQnOiB0cnVlXG4gIH0gOiBFTVBUWV9PQkpFQ1QpLCBbZ2V0RGVzY3JpcHRpb25Qcm9wcywgc3RhdGUuZGlzYWJsZWQsIHN0YXRlLnZhbGlkXSk7XG4gIHJldHVybiBSZWFjdC51c2VNZW1vKCgpID0+ICh7XG4gICAgZ2V0VmFsaWRhdGlvblByb3BzLFxuICAgIGlucHV0UmVmLFxuICAgIHJlZ2lzdGVyZWRJbnB1dHMsXG4gICAgcmVnaXN0ZXJJbnB1dCxcbiAgICBnZXRJbnB1dENvbnRyb2wsXG4gICAgY29tbWl0LFxuICAgIGNoYW5nZVxuICB9KSwgW2dldFZhbGlkYXRpb25Qcm9wcywgcmVnaXN0ZXJlZElucHV0cywgcmVnaXN0ZXJJbnB1dCwgZ2V0SW5wdXRDb250cm9sLCBjb21taXQsIGNoYW5nZV0pO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IEVNUFRZX0FSUkFZIH0gZnJvbSBcIi4vZW1wdHkubWpzXCI7XG5cbi8qKlxuICogQSBSZWFjdC51c2VFZmZlY3QgZXF1aXZhbGVudCB0aGF0IHJ1bnMgb25jZSwgd2hlbiB0aGUgY29tcG9uZW50IGlzIG1vdW50ZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VPbk1vdW50KGZuKSB7XG4gIC8vIFRPRE86IHVuY29tbWVudCBvbmNlIHdlIGVuYWJsZSBlc2xpbnQtcGx1Z2luLXJlYWN0LWNvbXBpbGVyIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSByZWFjdC1jb21waWxlci9yZWFjdC1jb21waWxlciAtLSBubyBuZWVkIHRvIHB1dCBgZm5gIGluIHRoZSBkZXBlbmRlbmN5IGFycmF5XG4gIC8qIGVzbGludC1kaXNhYmxlIHJlYWN0LWhvb2tzL2V4aGF1c3RpdmUtZGVwcyAqL1xuICBSZWFjdC51c2VFZmZlY3QoZm4sIEVNUFRZX0FSUkFZKTtcbiAgLyogZXNsaW50LWVuYWJsZSByZWFjdC1ob29rcy9leGhhdXN0aXZlLWRlcHMgKi9cbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgeyB1c2VSZWZXaXRoSW5pdCB9IGZyb20gXCIuL3VzZVJlZldpdGhJbml0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlT25Nb3VudCB9IGZyb20gXCIuL3VzZU9uTW91bnQubWpzXCI7XG5jb25zdCBFTVBUWSA9IDA7XG5leHBvcnQgY2xhc3MgVGltZW91dCB7XG4gIHN0YXRpYyBjcmVhdGUoKSB7XG4gICAgcmV0dXJuIG5ldyBUaW1lb3V0KCk7XG4gIH1cbiAgY3VycmVudElkID0gRU1QVFk7XG5cbiAgLyoqXG4gICAqIEV4ZWN1dGVzIGBmbmAgYWZ0ZXIgYGRlbGF5YCwgY2xlYXJpbmcgYW55IHByZXZpb3VzbHkgc2NoZWR1bGVkIGNhbGwuXG4gICAqL1xuICBzdGFydChkZWxheSwgZm4pIHtcbiAgICB0aGlzLmNsZWFyKCk7XG4gICAgdGhpcy5jdXJyZW50SWQgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMuY3VycmVudElkID0gRU1QVFk7XG4gICAgICBmbigpO1xuICAgIH0sIGRlbGF5KTsgLyogTm9kZS5qcyB0eXBlcyBhcmUgZW5hYmxlZCBpbiBkZXZlbG9wbWVudCAqL1xuICB9XG4gIGlzU3RhcnRlZCgpIHtcbiAgICByZXR1cm4gdGhpcy5jdXJyZW50SWQgIT09IEVNUFRZO1xuICB9XG4gIGNsZWFyID0gKCkgPT4ge1xuICAgIGlmICh0aGlzLmN1cnJlbnRJZCAhPT0gRU1QVFkpIHtcbiAgICAgIGNsZWFyVGltZW91dCh0aGlzLmN1cnJlbnRJZCk7XG4gICAgICB0aGlzLmN1cnJlbnRJZCA9IEVNUFRZO1xuICAgIH1cbiAgfTtcbiAgZGlzcG9zZUVmZmVjdCA9ICgpID0+IHtcbiAgICByZXR1cm4gdGhpcy5jbGVhcjtcbiAgfTtcbn1cblxuLyoqXG4gKiBBIGBzZXRUaW1lb3V0YCB3aXRoIGF1dG9tYXRpYyBjbGVhbnVwIGFuZCBndWFyZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZVRpbWVvdXQoKSB7XG4gIGNvbnN0IHRpbWVvdXQgPSB1c2VSZWZXaXRoSW5pdChUaW1lb3V0LmNyZWF0ZSkuY3VycmVudDtcbiAgdXNlT25Nb3VudCh0aW1lb3V0LmRpc3Bvc2VFZmZlY3QpO1xuICByZXR1cm4gdGltZW91dDtcbn0iLCAiLyoqXG4gKiBDb21iaW5lcyB0aGUgZmllbGQncyBjbGllbnQtc2lkZSwgc3RhdGVmdWwgdmFsaWRpdHkgZGF0YSB3aXRoIHRoZSBleHRlcm5hbCBpbnZhbGlkIHN0YXRlIHRvXG4gKiBkZXRlcm1pbmUgdGhlIGZpZWxkJ3MgdHJ1ZSB2YWxpZGl0eS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldENvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEodmFsaWRpdHlEYXRhLCBpbnZhbGlkKSB7XG4gIHJldHVybiB7XG4gICAgLi4udmFsaWRpdHlEYXRhLFxuICAgIHN0YXRlOiB7XG4gICAgICAuLi52YWxpZGl0eURhdGEuc3RhdGUsXG4gICAgICB2YWxpZDogIWludmFsaWQgJiYgdmFsaWRpdHlEYXRhLnN0YXRlLnZhbGlkXG4gICAgfVxuICB9O1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZUlzb0xheW91dEVmZmVjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUlzb0xheW91dEVmZmVjdCc7XG5pbXBvcnQgeyB1c2VTdGFibGVDYWxsYmFjayB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrJztcbmltcG9ydCB7IGdldENvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEgfSBmcm9tIFwiLi4vLi4vZmllbGQvdXRpbHMvZ2V0Q29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YS5tanNcIjtcbmltcG9ydCB7IHVzZUZvcm1Db250ZXh0IH0gZnJvbSBcIi4uL2Zvcm0tY29udGV4dC9Gb3JtQ29udGV4dC5tanNcIjtcbmV4cG9ydCBmdW5jdGlvbiB1c2VGaWVsZENvbnRyb2xSZWdpc3RyYXRpb24ocGFyYW1zKSB7XG4gIGNvbnN0IHtcbiAgICBjaGFuZ2UsXG4gICAgY29tbWl0LFxuICAgIGludmFsaWQsXG4gICAgbWFya2VkRGlydHlSZWYsXG4gICAgbmFtZSxcbiAgICBzZXRSZWdpc3RlcmVkRmllbGROYW1lLFxuICAgIHJlZ2lzdGVyZWRGaWVsZElkUmVmLFxuICAgIHNldFZhbGlkaXR5RGF0YSxcbiAgICB2YWxpZGl0eURhdGFcbiAgfSA9IHBhcmFtcztcbiAgY29uc3Qge1xuICAgIGZvcm1SZWZcbiAgfSA9IHVzZUZvcm1Db250ZXh0KCk7XG4gIGNvbnN0IGFjdGl2ZUZpZWxkQ29udHJvbFNvdXJjZVJlZiA9IFJlYWN0LnVzZVJlZihudWxsKTtcbiAgY29uc3QgcmVnaXN0cmF0aW9uUmVmID0gUmVhY3QudXNlUmVmKG51bGwpO1xuICBjb25zdCBpbml0aWFsVmFsdWVDYXB0dXJlZFJlZiA9IFJlYWN0LnVzZVJlZihmYWxzZSk7XG4gIGNvbnN0IGdldFZhbHVlRm9yRm9ybSA9IHVzZVN0YWJsZUNhbGxiYWNrKCgpID0+IHtcbiAgICBjb25zdCByZWdpc3RyYXRpb24gPSByZWdpc3RyYXRpb25SZWYuY3VycmVudDtcbiAgICBpZiAoIXJlZ2lzdHJhdGlvbikge1xuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG4gICAgaWYgKHJlZ2lzdHJhdGlvbi5nZXRWYWx1ZSkge1xuICAgICAgcmV0dXJuIHJlZ2lzdHJhdGlvbi5nZXRWYWx1ZSgpO1xuICAgIH1cbiAgICByZXR1cm4gcmVnaXN0cmF0aW9uLnZhbHVlO1xuICB9KTtcbiAgZnVuY3Rpb24gZ2V0UmVnaXN0cmF0aW9uVmFsdWUocmVnaXN0cmF0aW9uKSB7XG4gICAgcmV0dXJuIHJlZ2lzdHJhdGlvbi52YWx1ZSA9PT0gdW5kZWZpbmVkID8gZ2V0VmFsdWVGb3JGb3JtKCkgOiByZWdpc3RyYXRpb24udmFsdWU7XG4gIH1cbiAgY29uc3QgdmFsaWRhdGUgPSB1c2VTdGFibGVDYWxsYmFjaygoKSA9PiB7XG4gICAgY29uc3QgcmVnaXN0cmF0aW9uID0gcmVnaXN0cmF0aW9uUmVmLmN1cnJlbnQ7XG4gICAgbWFya2VkRGlydHlSZWYuY3VycmVudCA9IHRydWU7XG4gICAgaWYgKCFyZWdpc3RyYXRpb24pIHtcbiAgICAgIGNvbW1pdCh2YWxpZGl0eURhdGEudmFsdWUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb21taXQoZ2V0UmVnaXN0cmF0aW9uVmFsdWUocmVnaXN0cmF0aW9uKSk7XG4gIH0pO1xuICBmdW5jdGlvbiByZWZyZXNoUmVnaXN0cmF0aW9uKCkge1xuICAgIGNvbnN0IHJlZ2lzdHJhdGlvbiA9IHJlZ2lzdHJhdGlvblJlZi5jdXJyZW50O1xuICAgIGlmICghcmVnaXN0cmF0aW9uIHx8ICFyZWdpc3RyYXRpb24uaWQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgZm9ybVJlZi5jdXJyZW50LmZpZWxkcy5zZXQocmVnaXN0cmF0aW9uLmlkLCB7XG4gICAgICBnZXRWYWx1ZTogZ2V0VmFsdWVGb3JGb3JtLFxuICAgICAgbmFtZTogbmFtZSA/PyByZWdpc3RyYXRpb24ubmFtZSxcbiAgICAgIGNvbnRyb2xSZWY6IHJlZ2lzdHJhdGlvbi5jb250cm9sUmVmLFxuICAgICAgdmFsaWRpdHlEYXRhOiBnZXRDb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhKHZhbGlkaXR5RGF0YSwgaW52YWxpZCksXG4gICAgICB2YWxpZGF0ZVxuICAgIH0pO1xuICB9XG4gIGZ1bmN0aW9uIGRlbGV0ZVJlZ2lzdHJhdGlvbihpZCA9IHJlZ2lzdHJhdGlvblJlZi5jdXJyZW50Py5pZCkge1xuICAgIGlmIChpZCkge1xuICAgICAgZm9ybVJlZi5jdXJyZW50LmZpZWxkcy5kZWxldGUoaWQpO1xuICAgIH1cbiAgfVxuXG4gIC8vIFRoZSBiYXNlbGluZSBiZWxvbmdzIHRvIHRoZSBmaWVsZCwgbm90IHRvIGEgY29udHJvbCBpbnN0YW5jZTogcmVnaXN0cmF0aW9uIHJlLXJ1bnMgb24gZXZlcnlcbiAgLy8gdmFsdWUgY2hhbmdlLCBhbmQgYSBjb250cm9sIHRoYXQgdW5tb3VudHMgYW5kIHJlbW91bnRzIChvciBpcyBzd2FwcGVkIGZvciBhbm90aGVyIG9uZSkgY29tZXNcbiAgLy8gYmFjayBhcyBhIGJyYW5kIG5ldyByZWdpc3RyYXRpb24uIENhcHR1cmluZyBtb3JlIHRoYW4gb25jZSB3b3VsZCB0dXJuIHdoaWNoZXZlciB2YWx1ZSB0aGVcbiAgLy8gY29udHJvbCBoYXBwZW5zIHRvIGhvbGQgYXQgdGhhdCBwb2ludCBpbnRvIHRoZSBpbml0aWFsIHZhbHVlLCBzbyBhIG1vZGlmaWVkIGZpZWxkIHdvdWxkIHJlYWRcbiAgLy8gcHJpc3RpbmUgYW5kIGl0cyByZWFsIGluaXRpYWwgdmFsdWUgd291bGQgcmVhZCBkaXJ0eS4gQ29uc3VtZXJzIHRoYXQgd2FudCBhIGZyZXNoIGJhc2VsaW5lXG4gIC8vIHJlbW91bnQgb3Iga2V5IGA8RmllbGQuUm9vdD5gIGl0c2VsZi5cbiAgZnVuY3Rpb24gY2FwdHVyZUluaXRpYWxWYWx1ZShyZWdpc3RyYXRpb24pIHtcbiAgICBpZiAoaW5pdGlhbFZhbHVlQ2FwdHVyZWRSZWYuY3VycmVudCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpbml0aWFsVmFsdWVDYXB0dXJlZFJlZi5jdXJyZW50ID0gdHJ1ZTtcbiAgICBjb25zdCBpbml0aWFsVmFsdWUgPSBnZXRSZWdpc3RyYXRpb25WYWx1ZShyZWdpc3RyYXRpb24pO1xuICAgIHNldFZhbGlkaXR5RGF0YShwcmV2ID0+IHByZXYuaW5pdGlhbFZhbHVlID09PSBpbml0aWFsVmFsdWUgPyBwcmV2IDoge1xuICAgICAgLi4ucHJldixcbiAgICAgIGluaXRpYWxWYWx1ZVxuICAgIH0pO1xuICB9XG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgcmVnaXN0cmF0aW9uID0gcmVnaXN0cmF0aW9uUmVmLmN1cnJlbnQ7XG4gICAgaWYgKCFyZWdpc3RyYXRpb24gfHwgIXJlZ2lzdHJhdGlvbi5pZCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzZXRSZWdpc3RlcmVkRmllbGROYW1lKG5hbWUgPyB1bmRlZmluZWQgOiByZWdpc3RyYXRpb24ubmFtZSk7XG4gICAgZm9ybVJlZi5jdXJyZW50LmZpZWxkcy5zZXQocmVnaXN0cmF0aW9uLmlkLCB7XG4gICAgICBnZXRWYWx1ZTogZ2V0VmFsdWVGb3JGb3JtLFxuICAgICAgbmFtZTogbmFtZSA/PyByZWdpc3RyYXRpb24ubmFtZSxcbiAgICAgIGNvbnRyb2xSZWY6IHJlZ2lzdHJhdGlvbi5jb250cm9sUmVmLFxuICAgICAgdmFsaWRpdHlEYXRhOiBnZXRDb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhKHZhbGlkaXR5RGF0YSwgaW52YWxpZCksXG4gICAgICB2YWxpZGF0ZVxuICAgIH0pO1xuICB9LCBbZm9ybVJlZiwgZ2V0VmFsdWVGb3JGb3JtLCBpbnZhbGlkLCBuYW1lLCBzZXRSZWdpc3RlcmVkRmllbGROYW1lLCB2YWxpZGF0ZSwgdmFsaWRpdHlEYXRhXSk7XG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgZmllbGRzID0gZm9ybVJlZi5jdXJyZW50LmZpZWxkcztcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgY29uc3QgaWQgPSByZWdpc3RyYXRpb25SZWYuY3VycmVudD8uaWQ7XG4gICAgICBpZiAoaWQpIHtcbiAgICAgICAgZmllbGRzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfTtcbiAgfSwgW2Zvcm1SZWZdKTtcbiAgY29uc3QgcmVnaXN0ZXIgPSB1c2VTdGFibGVDYWxsYmFjaygoc291cmNlLCByZWdpc3RyYXRpb24pID0+IHtcbiAgICBpZiAoIXJlZ2lzdHJhdGlvbikge1xuICAgICAgaWYgKGFjdGl2ZUZpZWxkQ29udHJvbFNvdXJjZVJlZi5jdXJyZW50ID09PSBzb3VyY2UpIHtcbiAgICAgICAgYWN0aXZlRmllbGRDb250cm9sU291cmNlUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgICBjaGFuZ2UodW5kZWZpbmVkLCB0cnVlKTtcbiAgICAgICAgZGVsZXRlUmVnaXN0cmF0aW9uKCk7XG4gICAgICAgIHJlZ2lzdHJhdGlvblJlZi5jdXJyZW50ID0gbnVsbDtcbiAgICAgICAgc2V0UmVnaXN0ZXJlZEZpZWxkTmFtZSh1bmRlZmluZWQpO1xuICAgICAgICByZWdpc3RlcmVkRmllbGRJZFJlZi5jdXJyZW50ID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBwcmV2aW91c0lkID0gcmVnaXN0cmF0aW9uUmVmLmN1cnJlbnQ/LmlkO1xuICAgIGNvbnN0IHByZXZpb3VzU291cmNlID0gYWN0aXZlRmllbGRDb250cm9sU291cmNlUmVmLmN1cnJlbnQ7XG5cbiAgICAvLyBEcm9wIHdvcmsgb3duZWQgYnkgYSByZXBsYWNlZCBjb250cm9sLCBidXQgbm90IG9uIGZpcnN0IHJlZ2lzdHJhdGlvbi5cbiAgICBpZiAocHJldmlvdXNTb3VyY2UgJiYgcHJldmlvdXNTb3VyY2UgIT09IHNvdXJjZSkge1xuICAgICAgY2hhbmdlKHVuZGVmaW5lZCwgdHJ1ZSk7XG4gICAgfVxuICAgIGFjdGl2ZUZpZWxkQ29udHJvbFNvdXJjZVJlZi5jdXJyZW50ID0gc291cmNlO1xuICAgIHJlZ2lzdHJhdGlvblJlZi5jdXJyZW50ID0gcmVnaXN0cmF0aW9uO1xuICAgIGlmICghbmFtZSkge1xuICAgICAgc2V0UmVnaXN0ZXJlZEZpZWxkTmFtZShyZWdpc3RyYXRpb24ubmFtZSk7XG4gICAgfVxuICAgIHJlZ2lzdGVyZWRGaWVsZElkUmVmLmN1cnJlbnQgPSByZWdpc3RyYXRpb24uaWQ7XG4gICAgaWYgKHByZXZpb3VzSWQgJiYgcHJldmlvdXNJZCAhPT0gcmVnaXN0cmF0aW9uLmlkKSB7XG4gICAgICBkZWxldGVSZWdpc3RyYXRpb24ocHJldmlvdXNJZCk7XG4gICAgfVxuICAgIGNhcHR1cmVJbml0aWFsVmFsdWUocmVnaXN0cmF0aW9uKTtcbiAgICByZWZyZXNoUmVnaXN0cmF0aW9uKCk7XG4gIH0pO1xuICByZXR1cm4gW3ZhbGlkYXRlLCByZWdpc3Rlcl07XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgZXJyb3IgfSBmcm9tICdAYmFzZS11aS91dGlscy9lcnJvcic7XG5pbXBvcnQgeyBTYWZlUmVhY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy9zYWZlUmVhY3QnO1xuaW1wb3J0IHsgdXNlRmllbGRSb290Q29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtcm9vdC1jb250ZXh0L0ZpZWxkUm9vdENvbnRleHQubWpzXCI7XG5pbXBvcnQgeyBmaWVsZFZhbGlkaXR5TWFwcGluZyB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtY29uc3RhbnRzL2NvbnN0YW50cy5tanNcIjtcbmltcG9ydCB7IHVzZVJlbmRlckVsZW1lbnQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3VzZVJlbmRlckVsZW1lbnQubWpzXCI7XG5pbXBvcnQgeyB1c2VMYWJlbGFibGVDb250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9sYWJlbGFibGUtcHJvdmlkZXIvTGFiZWxhYmxlQ29udGV4dC5tanNcIjtcbmltcG9ydCB7IHVzZUxhYmVsIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9sYWJlbGFibGUtcHJvdmlkZXIvdXNlTGFiZWwubWpzXCI7XG5pbXBvcnQgeyB1c2VGaWVsZEl0ZW1Db250ZXh0IH0gZnJvbSBcIi4uL2l0ZW0vRmllbGRJdGVtQ29udGV4dC5tanNcIjtcblxuLyoqXG4gKiBBbiBhY2Nlc3NpYmxlIGxhYmVsIHRoYXQgaXMgYXV0b21hdGljYWxseSBhc3NvY2lhdGVkIHdpdGggdGhlIGZpZWxkIGNvbnRyb2wuXG4gKiBSZW5kZXJzIGEgYDxsYWJlbD5gIGVsZW1lbnQuXG4gKlxuICogRG9jdW1lbnRhdGlvbjogW0Jhc2UgVUkgRmllbGRdKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9maWVsZClcbiAqL1xuZXhwb3J0IGNvbnN0IEZpZWxkTGFiZWwgPSAvKiNfX1BVUkVfXyovUmVhY3QuZm9yd2FyZFJlZihmdW5jdGlvbiBGaWVsZExhYmVsKGNvbXBvbmVudFByb3BzLCBmb3J3YXJkZWRSZWYpIHtcbiAgY29uc3Qge1xuICAgIHJlbmRlcixcbiAgICBjbGFzc05hbWUsXG4gICAgc3R5bGUsXG4gICAgaWQ6IGlkUHJvcCxcbiAgICBuYXRpdmVMYWJlbCA9IHRydWUsXG4gICAgLi4uZWxlbWVudFByb3BzXG4gIH0gPSBjb21wb25lbnRQcm9wcztcbiAgY29uc3QgZmllbGRSb290Q29udGV4dCA9IHVzZUZpZWxkUm9vdENvbnRleHQoZmFsc2UpO1xuICBjb25zdCBmaWVsZEl0ZW1Db250ZXh0ID0gdXNlRmllbGRJdGVtQ29udGV4dCgpO1xuICBjb25zdCB7XG4gICAgbGFiZWxJZFxuICB9ID0gdXNlTGFiZWxhYmxlQ29udGV4dCgpO1xuICBjb25zdCBzdGF0ZSA9IHtcbiAgICAuLi5maWVsZFJvb3RDb250ZXh0LnN0YXRlLFxuICAgIGRpc2FibGVkOiBmaWVsZFJvb3RDb250ZXh0LmRpc2FibGVkIHx8IGZpZWxkSXRlbUNvbnRleHQuZGlzYWJsZWRcbiAgfTtcbiAgY29uc3QgbGFiZWxSZWYgPSBSZWFjdC51c2VSZWYobnVsbCk7XG4gIGNvbnN0IGxhYmVsUHJvcHMgPSB1c2VMYWJlbCh7XG4gICAgaWQ6IGxhYmVsSWQgPz8gaWRQcm9wLFxuICAgIG5hdGl2ZTogbmF0aXZlTGFiZWxcbiAgfSk7XG4gIGlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gJ3Byb2R1Y3Rpb24nKSB7XG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIHJlYWN0LWhvb2tzL3J1bGVzLW9mLWhvb2tzXG4gICAgUmVhY3QudXNlRWZmZWN0KCgpID0+IHtcbiAgICAgIGlmICghbGFiZWxSZWYuY3VycmVudCkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBpc0xhYmVsVGFnID0gbGFiZWxSZWYuY3VycmVudC50YWdOYW1lID09PSAnTEFCRUwnO1xuICAgICAgaWYgKG5hdGl2ZUxhYmVsKSB7XG4gICAgICAgIGlmICghaXNMYWJlbFRhZykge1xuICAgICAgICAgIGNvbnN0IG93bmVyU3RhY2tNZXNzYWdlID0gU2FmZVJlYWN0LmNhcHR1cmVPd25lclN0YWNrPy4oKSB8fCAnJztcbiAgICAgICAgICBjb25zdCBtZXNzYWdlID0gJzxGaWVsZC5MYWJlbD4gZXhwZWN0ZWQgYSA8bGFiZWw+IGVsZW1lbnQgYmVjYXVzZSB0aGUgYG5hdGl2ZUxhYmVsYCBwcm9wIGlzIHRydWUuICcgKyAnUmVuZGVyaW5nIGEgbm9uLTxsYWJlbD4gZGlzYWJsZXMgbmF0aXZlIGxhYmVsIGFzc29jaWF0aW9uLCBzbyBgaHRtbEZvcmAgd2lsbCBub3QgJyArICd3b3JrLiBVc2UgYSByZWFsIDxsYWJlbD4gaW4gdGhlIGByZW5kZXJgIHByb3AsIG9yIHNldCBgbmF0aXZlTGFiZWxgIHRvIGBmYWxzZWAuJztcbiAgICAgICAgICBlcnJvcihgJHttZXNzYWdlfSR7b3duZXJTdGFja01lc3NhZ2V9YCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoaXNMYWJlbFRhZykge1xuICAgICAgICBjb25zdCBvd25lclN0YWNrTWVzc2FnZSA9IFNhZmVSZWFjdC5jYXB0dXJlT3duZXJTdGFjaz8uKCkgfHwgJyc7XG4gICAgICAgIGNvbnN0IG1lc3NhZ2UgPSAnPEZpZWxkLkxhYmVsPiBleHBlY3RlZCBhIG5vbi08bGFiZWw+IGVsZW1lbnQgYmVjYXVzZSB0aGUgYG5hdGl2ZUxhYmVsYCBwcm9wIGlzIGZhbHNlLiAnICsgJ1JlbmRlcmluZyBhIDxsYWJlbD4gYXNzdW1lcyBuYXRpdmUgbGFiZWwgYmVoYXZpb3Igd2hpbGUgQmFzZSBVSSB0cmVhdHMgaXQgYXMgJyArICdub24tbmF0aXZlLCB3aGljaCBjYW4gY2F1c2UgdW5leHBlY3RlZCBwb2ludGVyIGJlaGF2aW9yLiBVc2UgYSBub24tPGxhYmVsPiBpbiB0aGUgJyArICdgcmVuZGVyYCBwcm9wLCBvciBzZXQgYG5hdGl2ZUxhYmVsYCB0byBgdHJ1ZWAuJztcbiAgICAgICAgZXJyb3IoYCR7bWVzc2FnZX0ke293bmVyU3RhY2tNZXNzYWdlfWApO1xuICAgICAgfVxuICAgIH0sIFtuYXRpdmVMYWJlbF0pO1xuICB9XG4gIGNvbnN0IGVsZW1lbnQgPSB1c2VSZW5kZXJFbGVtZW50KCdsYWJlbCcsIGNvbXBvbmVudFByb3BzLCB7XG4gICAgcmVmOiBbZm9yd2FyZGVkUmVmLCBsYWJlbFJlZl0sXG4gICAgc3RhdGUsXG4gICAgcHJvcHM6IFtsYWJlbFByb3BzLCBlbGVtZW50UHJvcHNdLFxuICAgIHN0YXRlQXR0cmlidXRlc01hcHBpbmc6IGZpZWxkVmFsaWRpdHlNYXBwaW5nXG4gIH0pO1xuICByZXR1cm4gZWxlbWVudDtcbn0pO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgRmllbGRMYWJlbC5kaXNwbGF5TmFtZSA9IFwiRmllbGRMYWJlbFwiOyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmV4cG9ydCBjb25zdCBGaWVsZEl0ZW1Db250ZXh0ID0gLyojX19QVVJFX18qL1JlYWN0LmNyZWF0ZUNvbnRleHQoe1xuICBkaXNhYmxlZDogZmFsc2Vcbn0pO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgRmllbGRJdGVtQ29udGV4dC5kaXNwbGF5TmFtZSA9IFwiRmllbGRJdGVtQ29udGV4dFwiO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUZpZWxkSXRlbUNvbnRleHQoKSB7XG4gIGNvbnN0IGNvbnRleHQgPSBSZWFjdC51c2VDb250ZXh0KEZpZWxkSXRlbUNvbnRleHQpO1xuICByZXR1cm4gY29udGV4dDtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VJc29MYXlvdXRFZmZlY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VJc29MYXlvdXRFZmZlY3QnO1xuaW1wb3J0IHsgdXNlRmllbGRSb290Q29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtcm9vdC1jb250ZXh0L0ZpZWxkUm9vdENvbnRleHQubWpzXCI7XG5pbXBvcnQgeyB1c2VMYWJlbGFibGVDb250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9sYWJlbGFibGUtcHJvdmlkZXIvTGFiZWxhYmxlQ29udGV4dC5tanNcIjtcbmltcG9ydCB7IGZpZWxkVmFsaWRpdHlNYXBwaW5nIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1jb25zdGFudHMvY29uc3RhbnRzLm1qc1wiO1xuaW1wb3J0IHsgdXNlRm9ybUNvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2Zvcm0tY29udGV4dC9Gb3JtQ29udGV4dC5tanNcIjtcbmltcG9ydCB7IHVzZVJlbmRlckVsZW1lbnQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3VzZVJlbmRlckVsZW1lbnQubWpzXCI7XG5pbXBvcnQgeyB1c2VCYXNlVWlJZCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvdXNlQmFzZVVpSWQubWpzXCI7XG5pbXBvcnQgeyB1c2VPcGVuQ2hhbmdlQ29tcGxldGUgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3VzZU9wZW5DaGFuZ2VDb21wbGV0ZS5tanNcIjtcbmltcG9ydCB7IHRyYW5zaXRpb25TdGF0dXNNYXBwaW5nIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9zdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nLm1qc1wiO1xuaW1wb3J0IHsgdXNlVHJhbnNpdGlvblN0YXR1cyB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvdXNlVHJhbnNpdGlvblN0YXR1cy5tanNcIjtcbmltcG9ydCB7IGpzeCBhcyBfanN4IH0gZnJvbSBcInJlYWN0L2pzeC1ydW50aW1lXCI7XG5jb25zdCBzdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nID0ge1xuICAuLi5maWVsZFZhbGlkaXR5TWFwcGluZyxcbiAgLi4udHJhbnNpdGlvblN0YXR1c01hcHBpbmdcbn07XG5cbi8qKlxuICogQW4gZXJyb3IgbWVzc2FnZSBkaXNwbGF5ZWQgaWYgdGhlIGZpZWxkIGNvbnRyb2wgZmFpbHMgdmFsaWRhdGlvbi5cbiAqIFJlbmRlcnMgYSBgPGRpdj5gIGVsZW1lbnQuXG4gKlxuICogRG9jdW1lbnRhdGlvbjogW0Jhc2UgVUkgRmllbGRdKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9maWVsZClcbiAqL1xuZXhwb3J0IGNvbnN0IEZpZWxkRXJyb3IgPSAvKiNfX1BVUkVfXyovUmVhY3QuZm9yd2FyZFJlZihmdW5jdGlvbiBGaWVsZEVycm9yKGNvbXBvbmVudFByb3BzLCBmb3J3YXJkZWRSZWYpIHtcbiAgY29uc3Qge1xuICAgIHJlbmRlcixcbiAgICBpZDogaWRQcm9wLFxuICAgIGNsYXNzTmFtZSxcbiAgICBtYXRjaCxcbiAgICBzdHlsZSxcbiAgICAuLi5lbGVtZW50UHJvcHNcbiAgfSA9IGNvbXBvbmVudFByb3BzO1xuICBjb25zdCBpZCA9IHVzZUJhc2VVaUlkKGlkUHJvcCk7XG4gIGNvbnN0IHtcbiAgICB2YWxpZGl0eURhdGEsXG4gICAgc3RhdGU6IGZpZWxkU3RhdGUsXG4gICAgbmFtZVxuICB9ID0gdXNlRmllbGRSb290Q29udGV4dChmYWxzZSk7XG4gIGNvbnN0IHtcbiAgICBzZXRNZXNzYWdlSWRzXG4gIH0gPSB1c2VMYWJlbGFibGVDb250ZXh0KCk7XG4gIGNvbnN0IHtcbiAgICBlcnJvcnNcbiAgfSA9IHVzZUZvcm1Db250ZXh0KCk7XG4gIGNvbnN0IGZvcm1FcnJvciA9IG5hbWUgJiYgT2JqZWN0Lmhhc093bihlcnJvcnMsIG5hbWUpID8gZXJyb3JzW25hbWVdIDogbnVsbDtcbiAgY29uc3QgaGFzRm9ybUVycm9yID0gISEoQXJyYXkuaXNBcnJheShmb3JtRXJyb3IpID8gZm9ybUVycm9yLmxlbmd0aCA6IGZvcm1FcnJvcik7XG4gIGNvbnN0IGhhc1NwZWNpZmljTWF0Y2ggPSB0eXBlb2YgbWF0Y2ggPT09ICdzdHJpbmcnO1xuICBsZXQgcmVuZGVyZWQgPSBmYWxzZTtcbiAgaWYgKG1hdGNoID09PSB0cnVlKSB7XG4gICAgcmVuZGVyZWQgPSB0cnVlO1xuICB9IGVsc2UgaWYgKGZpZWxkU3RhdGUuZGlzYWJsZWQpIHtcbiAgICByZW5kZXJlZCA9IGZhbHNlO1xuICB9IGVsc2UgaWYgKGhhc1NwZWNpZmljTWF0Y2gpIHtcbiAgICByZW5kZXJlZCA9IEJvb2xlYW4odmFsaWRpdHlEYXRhLnN0YXRlW21hdGNoXSk7XG4gIH0gZWxzZSB7XG4gICAgcmVuZGVyZWQgPSBoYXNGb3JtRXJyb3IgfHwgdmFsaWRpdHlEYXRhLnN0YXRlLnZhbGlkID09PSBmYWxzZTtcbiAgfVxuICBjb25zdCB7XG4gICAgbW91bnRlZCxcbiAgICB0cmFuc2l0aW9uU3RhdHVzLFxuICAgIHNldE1vdW50ZWRcbiAgfSA9IHVzZVRyYW5zaXRpb25TdGF0dXMocmVuZGVyZWQpO1xuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghcmVuZGVyZWQgfHwgIWlkKSB7XG4gICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBzZXRNZXNzYWdlSWRzKHYgPT4gdi5jb25jYXQoaWQpKTtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgc2V0TWVzc2FnZUlkcyh2ID0+IHYuZmlsdGVyKGl0ZW0gPT4gaXRlbSAhPT0gaWQpKTtcbiAgICB9O1xuICB9LCBbcmVuZGVyZWQsIGlkLCBzZXRNZXNzYWdlSWRzXSk7XG4gIGNvbnN0IGVycm9yUmVmID0gUmVhY3QudXNlUmVmKG51bGwpO1xuICBjb25zdCBbbGFzdFJlbmRlcmVkTWVzc2FnZSwgc2V0TGFzdFJlbmRlcmVkTWVzc2FnZV0gPSBSZWFjdC51c2VTdGF0ZShudWxsKTtcbiAgY29uc3QgW2xhc3RSZW5kZXJlZE1lc3NhZ2VLZXksIHNldExhc3RSZW5kZXJlZE1lc3NhZ2VLZXldID0gUmVhY3QudXNlU3RhdGUobnVsbCk7XG4gIGxldCBlcnJvciA9IHZhbGlkaXR5RGF0YS5lcnJvcjtcbiAgaWYgKCFoYXNTcGVjaWZpY01hdGNoICYmIGhhc0Zvcm1FcnJvcikge1xuICAgIGVycm9yID0gZm9ybUVycm9yO1xuICB9IGVsc2UgaWYgKHZhbGlkaXR5RGF0YS5lcnJvcnMubGVuZ3RoID4gMSkge1xuICAgIGVycm9yID0gdmFsaWRpdHlEYXRhLmVycm9ycztcbiAgfVxuICBsZXQgZXJyb3JNZXNzYWdlID0gZXJyb3I7XG4gIGlmIChBcnJheS5pc0FycmF5KGVycm9yKSkge1xuICAgIGVycm9yTWVzc2FnZSA9IGVycm9yLmxlbmd0aCA+IDEgPyAvKiNfX1BVUkVfXyovX2pzeChcInVsXCIsIHtcbiAgICAgIGNoaWxkcmVuOiBlcnJvci5tYXAobWVzc2FnZSA9PiAvKiNfX1BVUkVfXyovX2pzeChcImxpXCIsIHtcbiAgICAgICAgY2hpbGRyZW46IG1lc3NhZ2VcbiAgICAgIH0sIG1lc3NhZ2UpKVxuICAgIH0pIDogZXJyb3JbMF07XG4gIH1cbiAgY29uc3QgZXJyb3JLZXkgPSBBcnJheS5pc0FycmF5KGVycm9yKSA/IEpTT04uc3RyaW5naWZ5KGVycm9yKSA6IGVycm9yO1xuICBpZiAocmVuZGVyZWQgJiYgZXJyb3JLZXkgIT09IGxhc3RSZW5kZXJlZE1lc3NhZ2VLZXkpIHtcbiAgICBzZXRMYXN0UmVuZGVyZWRNZXNzYWdlS2V5KGVycm9yS2V5KTtcbiAgICBzZXRMYXN0UmVuZGVyZWRNZXNzYWdlKGVycm9yTWVzc2FnZSk7XG4gIH1cbiAgdXNlT3BlbkNoYW5nZUNvbXBsZXRlKHtcbiAgICBvcGVuOiByZW5kZXJlZCxcbiAgICByZWY6IGVycm9yUmVmLFxuICAgIG9uQ29tcGxldGUoKSB7XG4gICAgICBpZiAoIXJlbmRlcmVkKSB7XG4gICAgICAgIHNldE1vdW50ZWQoZmFsc2UpO1xuICAgICAgfVxuICAgIH1cbiAgfSk7XG4gIGNvbnN0IHN0YXRlID0ge1xuICAgIC4uLmZpZWxkU3RhdGUsXG4gICAgdHJhbnNpdGlvblN0YXR1c1xuICB9O1xuICBjb25zdCBlbGVtZW50ID0gdXNlUmVuZGVyRWxlbWVudCgnZGl2JywgY29tcG9uZW50UHJvcHMsIHtcbiAgICByZWY6IFtmb3J3YXJkZWRSZWYsIGVycm9yUmVmXSxcbiAgICBzdGF0ZSxcbiAgICBwcm9wczogW3tcbiAgICAgIGlkLFxuICAgICAgY2hpbGRyZW46IHJlbmRlcmVkID8gZXJyb3JNZXNzYWdlIDogbGFzdFJlbmRlcmVkTWVzc2FnZVxuICAgIH0sIGVsZW1lbnRQcm9wc10sXG4gICAgc3RhdGVBdHRyaWJ1dGVzTWFwcGluZyxcbiAgICBlbmFibGVkOiBtb3VudGVkXG4gIH0pO1xuICBpZiAoIW1vdW50ZWQpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuICByZXR1cm4gZWxlbWVudDtcbn0pO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgRmllbGRFcnJvci5kaXNwbGF5TmFtZSA9IFwiRmllbGRFcnJvclwiOyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZVN0YWJsZUNhbGxiYWNrIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlU3RhYmxlQ2FsbGJhY2snO1xuaW1wb3J0IHsgdXNlQW5pbWF0aW9uc0ZpbmlzaGVkIH0gZnJvbSBcIi4vdXNlQW5pbWF0aW9uc0ZpbmlzaGVkLm1qc1wiO1xuXG4vKipcbiAqIENhbGxzIHRoZSBwcm92aWRlZCBmdW5jdGlvbiB3aGVuIHRoZSBDU1Mgb3Blbi9jbG9zZSBhbmltYXRpb24gb3IgdHJhbnNpdGlvbiBjb21wbGV0ZXMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VPcGVuQ2hhbmdlQ29tcGxldGUocGFyYW1ldGVycykge1xuICBjb25zdCB7XG4gICAgZW5hYmxlZCA9IHRydWUsXG4gICAgb3BlbixcbiAgICByZWYsXG4gICAgYmF0Y2ggPSBmYWxzZSxcbiAgICBvbkNvbXBsZXRlOiBvbkNvbXBsZXRlUGFyYW1cbiAgfSA9IHBhcmFtZXRlcnM7XG4gIGNvbnN0IG9uQ29tcGxldGUgPSB1c2VTdGFibGVDYWxsYmFjayhvbkNvbXBsZXRlUGFyYW0pO1xuICBjb25zdCBydW5PbmNlQW5pbWF0aW9uc0ZpbmlzaCA9IHVzZUFuaW1hdGlvbnNGaW5pc2hlZChyZWYsIG9wZW4sIGJhdGNoKTtcbiAgUmVhY3QudXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIWVuYWJsZWQpIHtcbiAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGNvbnN0IGFib3J0Q29udHJvbGxlciA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgICBydW5PbmNlQW5pbWF0aW9uc0ZpbmlzaChvbkNvbXBsZXRlLCBhYm9ydENvbnRyb2xsZXIuc2lnbmFsKTtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgYWJvcnRDb250cm9sbGVyLmFib3J0KCk7XG4gICAgfTtcbiAgfSwgW2VuYWJsZWQsIG9wZW4sIG9uQ29tcGxldGUsIHJ1bk9uY2VBbmltYXRpb25zRmluaXNoXSk7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3RET00gZnJvbSAncmVhY3QtZG9tJztcbmltcG9ydCB7IHVzZUFuaW1hdGlvbkZyYW1lIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlQW5pbWF0aW9uRnJhbWUnO1xuaW1wb3J0IHsgdXNlU3RhYmxlQ2FsbGJhY2sgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VTdGFibGVDYWxsYmFjayc7XG5pbXBvcnQgeyBOT09QIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvZW1wdHknO1xuaW1wb3J0IHsgcmVzb2x2ZVJlZiB9IGZyb20gXCIuLi91dGlscy9yZXNvbHZlUmVmLm1qc1wiO1xuaW1wb3J0IHsgZ2V0RmluaXRlQW5pbWF0aW9ucyB9IGZyb20gXCIuLi91dGlscy9nZXRGaW5pdGVBbmltYXRpb25zLm1qc1wiO1xuaW1wb3J0ICogYXMgVHJhbnNpdGlvblN0YXR1c0RhdGFBdHRyaWJ1dGVzIGZyb20gXCIuL1RyYW5zaXRpb25TdGF0dXNEYXRhQXR0cmlidXRlcy5tanNcIjtcbmxldCBwZW5kaW5nQ2FsbGJhY2tzID0gbnVsbDtcblxuLyoqXG4gKiBSdW5zIHRoZSBjYWxsYmFjayBpbiBhIHN5bmNocm9ub3VzIGZsdXNoIGJlZm9yZSB0aGUgYnJvd3NlciBwYWludHMsIHNvIHRoYXQgdGhlXG4gKiBicm93c2VyIGRvZXNuJ3QgcGFpbnQgYW4gaW50ZXJtZWRpYXRlIGZyYW1lOiBodHRwczovL2dpdGh1Yi5jb20vbXVpL2Jhc2UtdWkvaXNzdWVzLzk3OVxuICogQ2FsbGJhY2tzIHRoYXQgYmVjb21lIHJlYWR5IHdpdGhpbiB0aGUgc2FtZSBtaWNyb3Rhc2sgY2hlY2twb2ludCAoZS5nLiBtdWx0aXBsZSBlbGVtZW50c1xuICogd2hvc2UgYW5pbWF0aW9ucyBmaW5pc2ggdG9nZXRoZXIpIGFyZSBiYXRjaGVkIGludG8gYSBzaW5nbGUgY29tbWl0OlxuICogaHR0cHM6Ly9naXRodWIuY29tL211aS9iYXNlLXVpL2lzc3Vlcy81NDgxXG4gKi9cbmZ1bmN0aW9uIGZsdXNoQmVmb3JlUGFpbnQoZm4pIHtcbiAgaWYgKCFwZW5kaW5nQ2FsbGJhY2tzKSB7XG4gICAgY29uc3QgY2FsbGJhY2tzID0gW107XG4gICAgcGVuZGluZ0NhbGxiYWNrcyA9IGNhbGxiYWNrcztcbiAgICBxdWV1ZU1pY3JvdGFzaygoKSA9PiB7XG4gICAgICBwZW5kaW5nQ2FsbGJhY2tzID0gbnVsbDtcbiAgICAgIFJlYWN0RE9NLmZsdXNoU3luYygoKSA9PiB7XG4gICAgICAgIGZvciAoY29uc3QgY2FsbGJhY2sgb2YgY2FsbGJhY2tzKSB7XG4gICAgICAgICAgY2FsbGJhY2soKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cbiAgcGVuZGluZ0NhbGxiYWNrcy5wdXNoKGZuKTtcbn1cblxuLyoqXG4gKiBFeGVjdXRlcyBhIGZ1bmN0aW9uIG9uY2UgYWxsIGFuaW1hdGlvbnMgaGF2ZSBmaW5pc2hlZCBvbiB0aGUgcHJvdmlkZWQgZWxlbWVudC5cbiAqIElmIGFuIGFuaW1hdGlvbiBpcyBjYW5jZWxlZCwgd2FpdHMgZm9yIGFueSByZXBsYWNlbWVudCBhbmltYXRpb25zIGJlZm9yZSBleGVjdXRpbmcuXG4gKiBAcGFyYW0gZWxlbWVudE9yUmVmIC0gVGhlIGVsZW1lbnQgdG8gd2F0Y2ggZm9yIGFuaW1hdGlvbnMuXG4gKiBAcGFyYW0gd2FpdEZvclN0YXJ0aW5nU3R5bGVSZW1vdmVkIC0gV2hldGhlciB0byB3YWl0IGZvciBbZGF0YS1zdGFydGluZy1zdHlsZV0gdG8gYmUgcmVtb3ZlZCBiZWZvcmUgY2hlY2tpbmcgZm9yIGFuaW1hdGlvbnMuXG4gKiBAcGFyYW0gYmF0Y2ggLSBXaGV0aGVyIGNvbXBsZXRpb25zIHJlYWR5IGluIHRoZSBzYW1lIG1pY3JvdGFzayBtYXkgYmUgY29hbGVzY2VkIGludG8gYSBzaW5nbGVcbiAqIGNvbW1pdC4gQSBiYXRjaGVkIGNhbGxiYWNrIHJ1bnMgYmVmb3JlIGVhcmxpZXIgY2FsbGJhY2tzJyBSZWFjdCB1cGRhdGVzIGhhdmUgY29tbWl0dGVkLCBzbyBvbmx5XG4gKiBvcHQgaW4gd2hlbiB0aGUgY2FsbGJhY2sgZG9lc24ndCByZWFkIHN0YXRlIHRoYXQgYW5vdGhlciBjb21wbGV0aW9uIGNhbiBjaGFuZ2UuXG4gKiBAcmV0dXJucyBBIGZ1bmN0aW9uIHRoYXQgdGFrZXMgYSBjYWxsYmFjayB0byBleGVjdXRlIG9uY2UgYWxsIGFuaW1hdGlvbnMgaGF2ZSBmaW5pc2hlZCwgYW5kIGFuIG9wdGlvbmFsIEFib3J0U2lnbmFsIHRvIGFib3J0IHRoZSBjYWxsYmFja1xuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlQW5pbWF0aW9uc0ZpbmlzaGVkKGVsZW1lbnRPclJlZiwgd2FpdEZvclN0YXJ0aW5nU3R5bGVSZW1vdmVkID0gZmFsc2UsIGJhdGNoID0gZmFsc2UpIHtcbiAgY29uc3QgZnJhbWUgPSB1c2VBbmltYXRpb25GcmFtZSgpO1xuICByZXR1cm4gdXNlU3RhYmxlQ2FsbGJhY2soKGZuVG9FeGVjdXRlLFxuICAvKipcbiAgICogQW4gb3B0aW9uYWwgW0Fib3J0U2lnbmFsXShodHRwczovL2RldmVsb3Blci5tb3ppbGxhLm9yZy9lbi1VUy9kb2NzL1dlYi9BUEkvQWJvcnRTaWduYWwpIHRoYXRcbiAgICogY2FuIGJlIHVzZWQgdG8gYWJvcnQgYGZuVG9FeGVjdXRlYCBiZWZvcmUgYWxsIHRoZSBhbmltYXRpb25zIGhhdmUgZmluaXNoZWQuXG4gICAqIEBkZWZhdWx0IG51bGxcbiAgICovXG4gIHNpZ25hbCA9IG51bGwpID0+IHtcbiAgICBmcmFtZS5jYW5jZWwoKTtcbiAgICBjb25zdCBlbGVtZW50ID0gcmVzb2x2ZVJlZihlbGVtZW50T3JSZWYpO1xuICAgIGlmIChlbGVtZW50ID09IG51bGwpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgcmVzb2x2ZWRFbGVtZW50ID0gZWxlbWVudDtcbiAgICBjb25zdCBkb25lID0gKCkgPT4ge1xuICAgICAgaWYgKCFiYXRjaCkge1xuICAgICAgICAvLyBTeW5jaHJvbm91c2x5IGZsdXNoIHRoZSB1bm1vdW50aW5nIG9mIHRoZSBjb21wb25lbnQgc28gdGhhdCB0aGUgYnJvd3NlciBkb2Vzbid0XG4gICAgICAgIC8vIHBhaW50OiBodHRwczovL2dpdGh1Yi5jb20vbXVpL2Jhc2UtdWkvaXNzdWVzLzk3OVxuICAgICAgICAvLyBFYWNoIGNhbGxiYWNrIGdldHMgaXRzIG93biBjb21taXQgc28gdGhhdCBsYXRlciBjb21wbGV0aW9ucyBvYnNlcnZlIHRoZSBSZWFjdFxuICAgICAgICAvLyB1cGRhdGVzIGNhdXNlZCBieSBlYXJsaWVyIG9uZXMuXG4gICAgICAgIFJlYWN0RE9NLmZsdXNoU3luYyhmblRvRXhlY3V0ZSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGZsdXNoQmVmb3JlUGFpbnQoKCkgPT4ge1xuICAgICAgICAvLyBSZS1jaGVjayBhdCBmbHVzaCB0aW1lOiB0aGUgc2lnbmFsIG1heSBhYm9ydCBiZXR3ZWVuIHF1ZXVlaW5nIGFuZCB0aGUgZmx1c2guXG4gICAgICAgIGlmICghc2lnbmFsPy5hYm9ydGVkKSB7XG4gICAgICAgICAgZm5Ub0V4ZWN1dGUoKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfTtcbiAgICBpZiAodHlwZW9mIHJlc29sdmVkRWxlbWVudC5nZXRBbmltYXRpb25zICE9PSAnZnVuY3Rpb24nIHx8IGdsb2JhbFRoaXMuQkFTRV9VSV9BTklNQVRJT05TX0RJU0FCTEVEKSB7XG4gICAgICBmblRvRXhlY3V0ZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBmdW5jdGlvbiBleGVjKCkge1xuICAgICAgLy8gRGlzY2FyZCBmdWxmaWxsZWQgQW5pbWF0aW9uIHZhbHVlcyBzbyB1bmZpbmlzaGVkIGFuaW1hdGlvbnMgY2Fubm90IHJldGFpbiB0aGVpciB0YXJnZXRzLlxuICAgICAgUHJvbWlzZS5hbGwoZ2V0RmluaXRlQW5pbWF0aW9ucyhyZXNvbHZlZEVsZW1lbnQpLm1hcChhbmltYXRpb24gPT4gYW5pbWF0aW9uLmZpbmlzaGVkLnRoZW4oTk9PUCkpKS50aGVuKCgpID0+IHtcbiAgICAgICAgaWYgKCFzaWduYWw/LmFib3J0ZWQpIHtcbiAgICAgICAgICBkb25lKCk7XG4gICAgICAgIH1cbiAgICAgIH0sICgpID0+IHtcbiAgICAgICAgaWYgKHNpZ25hbD8uYWJvcnRlZCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBjdXJyZW50QW5pbWF0aW9ucyA9IGdldEZpbml0ZUFuaW1hdGlvbnMocmVzb2x2ZWRFbGVtZW50KTtcbiAgICAgICAgaWYgKGN1cnJlbnRBbmltYXRpb25zLnNvbWUoYW5pbWF0aW9uID0+IGFuaW1hdGlvbi5wZW5kaW5nIHx8IGFuaW1hdGlvbi5wbGF5U3RhdGUgIT09ICdmaW5pc2hlZCcpKSB7XG4gICAgICAgICAgLy8gU29tZXRpbWVzIGFuaW1hdGlvbnMgY2FuIGJlIGFib3J0ZWQgYmVjYXVzZSBhIHByb3BlcnR5IHRoZXkgZGVwZW5kIG9uIGNoYW5nZXMgd2hpbGUgdGhlIGFuaW1hdGlvbiBwbGF5cy5cbiAgICAgICAgICAvLyBJbiBzdWNoIGNhc2VzLCB3ZSBuZWVkIHRvIHJlLWNoZWNrIGlmIGFueSBuZXcgYW5pbWF0aW9ucyBoYXZlIHN0YXJ0ZWQuXG4gICAgICAgICAgZXhlYygpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBkb25lKCk7XG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKHdhaXRGb3JTdGFydGluZ1N0eWxlUmVtb3ZlZCkge1xuICAgICAgY29uc3Qgc3RhcnRpbmdTdHlsZUF0dHJpYnV0ZSA9IFRyYW5zaXRpb25TdGF0dXNEYXRhQXR0cmlidXRlcy5zdGFydGluZ1N0eWxlO1xuXG4gICAgICAvLyBJZiBgW2RhdGEtc3RhcnRpbmctc3R5bGVdYCBpc24ndCBwcmVzZW50LCBmYWxsIGJhY2sgdG8gd2FpdGluZyBvbmUgbW9yZSBmcmFtZVxuICAgICAgLy8gdG8gZ2l2ZSBcIm9wZW5cIiBhbmltYXRpb25zIGEgY2hhbmNlIHRvIGJlIHJlZ2lzdGVyZWQuXG4gICAgICBpZiAoIXJlc29sdmVkRWxlbWVudC5oYXNBdHRyaWJ1dGUoc3RhcnRpbmdTdHlsZUF0dHJpYnV0ZSkpIHtcbiAgICAgICAgZnJhbWUucmVxdWVzdChleGVjKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBXYWl0IGZvciBgW2RhdGEtc3RhcnRpbmctc3R5bGVdYCB0byBoYXZlIGJlZW4gcmVtb3ZlZC5cbiAgICAgIGNvbnN0IGF0dHJpYnV0ZU9ic2VydmVyID0gbmV3IE11dGF0aW9uT2JzZXJ2ZXIoKCkgPT4ge1xuICAgICAgICBpZiAoIXJlc29sdmVkRWxlbWVudC5oYXNBdHRyaWJ1dGUoc3RhcnRpbmdTdHlsZUF0dHJpYnV0ZSkpIHtcbiAgICAgICAgICBhdHRyaWJ1dGVPYnNlcnZlci5kaXNjb25uZWN0KCk7XG4gICAgICAgICAgZXhlYygpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIGF0dHJpYnV0ZU9ic2VydmVyLm9ic2VydmUocmVzb2x2ZWRFbGVtZW50LCB7XG4gICAgICAgIGF0dHJpYnV0ZXM6IHRydWUsXG4gICAgICAgIGF0dHJpYnV0ZUZpbHRlcjogW3N0YXJ0aW5nU3R5bGVBdHRyaWJ1dGVdXG4gICAgICB9KTtcbiAgICAgIHNpZ25hbD8uYWRkRXZlbnRMaXN0ZW5lcignYWJvcnQnLCAoKSA9PiBhdHRyaWJ1dGVPYnNlcnZlci5kaXNjb25uZWN0KCksIHtcbiAgICAgICAgb25jZTogdHJ1ZVxuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGZyYW1lLnJlcXVlc3QoZXhlYyk7XG4gIH0pO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCB7IHVzZVJlZldpdGhJbml0IH0gZnJvbSBcIi4vdXNlUmVmV2l0aEluaXQubWpzXCI7XG5pbXBvcnQgeyB1c2VPbk1vdW50IH0gZnJvbSBcIi4vdXNlT25Nb3VudC5tanNcIjtcbi8qKiBVbmxpa2UgYHNldFRpbWVvdXRgLCByQUYgZG9lc24ndCBndWFyYW50ZWUgYSBwb3NpdGl2ZSBpbnRlZ2VyIHJldHVybiB2YWx1ZSwgc28gd2UgY2FuJ3QgaGF2ZVxuICogYSBtb25vbW9ycGhpYyBgdWludGAgdHlwZSB3aXRoIGAwYCBtZWFuaW5nIGVtcHR5LlxuICogU2VlIHdhcm5pbmcgbm90ZSBhdDpcbiAqIGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuLVVTL2RvY3MvV2ViL0FQSS9XaW5kb3cvcmVxdWVzdEFuaW1hdGlvbkZyYW1lI3JldHVybl92YWx1ZSAqL1xuY29uc3QgRU1QVFkgPSBudWxsO1xubGV0IExBU1RfUkFGID0gZ2xvYmFsVGhpcy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWU7XG5jbGFzcyBTY2hlZHVsZXIge1xuICAvKiBUaGlzIGltcGxlbWVudGF0aW9uIHVzZXMgYW4gYXJyYXkgYXMgYSBiYWNraW5nIGRhdGEtc3RydWN0dXJlIGZvciBmcmFtZSBjYWxsYmFja3MuXG4gICAqIEl0IGFsbG93cyBgTygxKWAgY2FsbGJhY2sgY2FuY2VsbGluZyBieSBpbnNlcnRpbmcgYSBgbnVsbGAgaW4gdGhlIGFycmF5LCB0aG91Z2ggaXRcbiAgICogbmV2ZXIgY2FsbHMgdGhlIG5hdGl2ZSBgY2FuY2VsQW5pbWF0aW9uRnJhbWVgIGlmIHRoZXJlIGFyZSBubyBmcmFtZXMgbGVmdC4gVGhpcyBjYW5cbiAgICogYmUgbXVjaCBtb3JlIGVmZmljaWVudCBpZiB0aGVyZSBpcyBhIGNhbGwgcGF0dGVybiB0aGF0IGFsdGVybnMgYXNcbiAgICogXCJyZXF1ZXN0LWNhbmNlbC1yZXF1ZXN0LWNhbmNlbC1cdTIwMjZcIi5cbiAgICogQnV0IGluIHRoZSBjYXNlIG9mIFwicmVxdWVzdC1yZXF1ZXN0LVx1MjAyNi1jYW5jZWwtY2FuY2VsLVx1MjAyNlwiLCBpdCBsZWF2ZXMgdGhlIGZpbmFsIGFuaW1hdGlvblxuICAgKiBmcmFtZSB0byBydW4gYW55d2F5LiBXZSB0dXJuIHRoYXQgZnJhbWUgaW50byBhIGBPKDEpYCBuby1vcCB2aWEgYGNhbGxiYWNrc0NvdW50YC4gKi9cblxuICBjYWxsYmFja3MgPSBbXTtcbiAgY2FsbGJhY2tzQ291bnQgPSAwO1xuICBuZXh0SWQgPSAxO1xuICBzdGFydElkID0gMTtcbiAgaXNTY2hlZHVsZWQgPSBmYWxzZTtcbiAgdGljayA9IHRpbWVzdGFtcCA9PiB7XG4gICAgdGhpcy5pc1NjaGVkdWxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IGN1cnJlbnRDYWxsYmFja3MgPSB0aGlzLmNhbGxiYWNrcztcbiAgICBjb25zdCBjdXJyZW50Q2FsbGJhY2tzQ291bnQgPSB0aGlzLmNhbGxiYWNrc0NvdW50O1xuXG4gICAgLy8gVXBkYXRlIHRoZXNlIGJlZm9yZSBpdGVyYXRpbmcsIGNhbGxiYWNrcyBjb3VsZCBjYWxsIGByZXF1ZXN0QW5pbWF0aW9uRnJhbWVgIGFnYWluLlxuICAgIHRoaXMuY2FsbGJhY2tzID0gW107XG4gICAgdGhpcy5jYWxsYmFja3NDb3VudCA9IDA7XG4gICAgdGhpcy5zdGFydElkID0gdGhpcy5uZXh0SWQ7XG4gICAgaWYgKGN1cnJlbnRDYWxsYmFja3NDb3VudCA+IDApIHtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY3VycmVudENhbGxiYWNrcy5sZW5ndGg7IGkgKz0gMSkge1xuICAgICAgICBjdXJyZW50Q2FsbGJhY2tzW2ldPy4odGltZXN0YW1wKTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG4gIHJlcXVlc3QoZm4pIHtcbiAgICBjb25zdCBpZCA9IHRoaXMubmV4dElkO1xuICAgIHRoaXMubmV4dElkICs9IDE7XG4gICAgdGhpcy5jYWxsYmFja3MucHVzaChmbik7XG4gICAgdGhpcy5jYWxsYmFja3NDb3VudCArPSAxO1xuXG4gICAgLyogSW4gYSB0ZXN0IGVudmlyb25tZW50IHdpdGggZmFrZSB0aW1lcnMsIGEgZmFrZSBgcmVxdWVzdEFuaW1hdGlvbkZyYW1lYCBjYW4gYmUgY2FsbGVkXG4gICAgICogYnV0IHRoZXJlJ3Mgbm8gZ3VhcmFudGVlIHRoYXQgdGhlIGFuaW1hdGlvbiBmcmFtZSB3aWxsIGFjdHVhbGx5IHJ1biBiZWZvcmUgdGhlIGZha2VcbiAgICAgKiB0aW1lcnMgYXJlIHRlYXJlZCwgd2hpY2ggbGVhdmVzIGBpc1NjaGVkdWxlZGAgc2V0LCBidXQgd29uJ3QgcnVuIG91ciBgdGljaygpYC4gKi9cbiAgICBjb25zdCBkaWRSQUZDaGFuZ2UgPSBwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gJ3Byb2R1Y3Rpb24nICYmIExBU1RfUkFGICE9PSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUgJiYgKExBU1RfUkFGID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lLCB0cnVlKTtcbiAgICBpZiAoIXRoaXMuaXNTY2hlZHVsZWQgfHwgZGlkUkFGQ2hhbmdlKSB7XG4gICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGhpcy50aWNrKTtcbiAgICAgIHRoaXMuaXNTY2hlZHVsZWQgPSB0cnVlO1xuICAgIH1cbiAgICByZXR1cm4gaWQ7XG4gIH1cbiAgY2FuY2VsKGlkKSB7XG4gICAgY29uc3QgaW5kZXggPSBpZCAtIHRoaXMuc3RhcnRJZDtcbiAgICBpZiAoaW5kZXggPCAwIHx8IGluZGV4ID49IHRoaXMuY2FsbGJhY2tzLmxlbmd0aCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGhpcy5jYWxsYmFja3NbaW5kZXhdID09PSBudWxsKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuY2FsbGJhY2tzW2luZGV4XSA9IG51bGw7XG4gICAgdGhpcy5jYWxsYmFja3NDb3VudCAtPSAxO1xuICB9XG59XG5sZXQgc2NoZWR1bGVyID0gbmV3IFNjaGVkdWxlcigpO1xuXG4vKipcbiAqIFJlcGxhY2VzIHRoZSBzaGFyZWQgc2NoZWR1bGVyIGFuZCBkcm9wcyBhbGwgcGVuZGluZyBhbmltYXRpb24gZnJhbWUgY2FsbGJhY2tzLlxuICpcbiAqIEZvciB0ZXN0IGVudmlyb25tZW50cyBvbmx5LiBUaGUgc2NoZWR1bGVyIGlzIHByb2Nlc3MtZ2xvYmFsLCBzbyBhIGNhbGxiYWNrIHNjaGVkdWxlZCBpbiBvbmUgdGVzdFxuICogYnV0IG5ldmVyIHJ1biAoZS5nLiByZXF1ZXN0ZWQgdW5kZXIgZmFrZSB0aW1lcnMgdGhhdCB3ZXJlIHRvcm4gZG93biBiZWZvcmUgdGhlIGZyYW1lIGZpcmVkKSB3b3VsZFxuICogb3RoZXJ3aXNlIHN1cnZpdmUgaW50byBhIGxhdGVyIHRlc3QgYW5kIHJ1biB0aGVyZSBhZ2FpbnN0IHN0YWxlIHN0YXRlLiBDYWxsIGJldHdlZW4gdGVzdHMgdG8gZHJvcFxuICogc3VjaCBsZWZ0b3ZlcnMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZXNldEFuaW1hdGlvbkZyYW1lU2NoZWR1bGVyKCkge1xuICBjb25zdCBwcmV2aW91cyA9IHNjaGVkdWxlcjtcbiAgc2NoZWR1bGVyID0gbmV3IFNjaGVkdWxlcigpO1xuICAvLyBDb250aW51ZSB0aGUgaWQgc2VxdWVuY2Ugc28gYGNhbmNlbCgpYCBjYWxscyBmcm9tIGBBbmltYXRpb25GcmFtZWAgaW5zdGFuY2VzIGNyZWF0ZWQgYmVmb3JlIHRoZVxuICAvLyByZXNldCBjYW5ub3QgY2FuY2VsIGNhbGxiYWNrcyBzY2hlZHVsZWQgYWZ0ZXIgaXQuXG4gIHNjaGVkdWxlci5uZXh0SWQgPSBwcmV2aW91cy5uZXh0SWQ7XG4gIHNjaGVkdWxlci5zdGFydElkID0gcHJldmlvdXMubmV4dElkO1xuICAvLyBBIGZyYW1lIHJlcXVlc3RlZCBiZWZvcmUgdGhlIHJlc2V0IG1heSBzdGlsbCBiZSBwZW5kaW5nIGFuZCBob2xkcyB0aGUgcHJldmlvdXMgc2NoZWR1bGVyJ3NcbiAgLy8gYHRpY2tgOyBlbXB0eSBpdHMgcXVldWUgaW4gcGxhY2Ugc28gdGhhdCBmcmFtZSBydW5zIG5vdGhpbmcgd2hlbiBpdCBldmVudHVhbGx5IGZpcmVzLlxuICBwcmV2aW91cy5jYWxsYmFja3MgPSBbXTtcbiAgcHJldmlvdXMuY2FsbGJhY2tzQ291bnQgPSAwO1xufVxuZXhwb3J0IGNsYXNzIEFuaW1hdGlvbkZyYW1lIHtcbiAgc3RhdGljIGNyZWF0ZSgpIHtcbiAgICByZXR1cm4gbmV3IEFuaW1hdGlvbkZyYW1lKCk7XG4gIH1cbiAgc3RhdGljIHJlcXVlc3QoZm4pIHtcbiAgICByZXR1cm4gc2NoZWR1bGVyLnJlcXVlc3QoZm4pO1xuICB9XG4gIHN0YXRpYyBjYW5jZWwoaWQpIHtcbiAgICByZXR1cm4gc2NoZWR1bGVyLmNhbmNlbChpZCk7XG4gIH1cbiAgY3VycmVudElkID0gRU1QVFk7XG5cbiAgLyoqXG4gICAqIEV4ZWN1dGVzIGBmbmAgYWZ0ZXIgYGRlbGF5YCwgY2xlYXJpbmcgYW55IHByZXZpb3VzbHkgc2NoZWR1bGVkIGNhbGwuXG4gICAqL1xuICByZXF1ZXN0KGZuKSB7XG4gICAgdGhpcy5jYW5jZWwoKTtcbiAgICB0aGlzLmN1cnJlbnRJZCA9IHNjaGVkdWxlci5yZXF1ZXN0KCgpID0+IHtcbiAgICAgIHRoaXMuY3VycmVudElkID0gRU1QVFk7XG4gICAgICBmbigpO1xuICAgIH0pO1xuICB9XG4gIGNhbmNlbCA9ICgpID0+IHtcbiAgICBpZiAodGhpcy5jdXJyZW50SWQgIT09IEVNUFRZKSB7XG4gICAgICBzY2hlZHVsZXIuY2FuY2VsKHRoaXMuY3VycmVudElkKTtcbiAgICAgIHRoaXMuY3VycmVudElkID0gRU1QVFk7XG4gICAgfVxuICB9O1xuICBkaXNwb3NlRWZmZWN0ID0gKCkgPT4ge1xuICAgIHJldHVybiB0aGlzLmNhbmNlbDtcbiAgfTtcbn1cblxuLyoqXG4gKiBBIGByZXF1ZXN0QW5pbWF0aW9uRnJhbWVgIHdpdGggYXV0b21hdGljIGNsZWFudXAgYW5kIGd1YXJkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlQW5pbWF0aW9uRnJhbWUoKSB7XG4gIGNvbnN0IHRpbWVvdXQgPSB1c2VSZWZXaXRoSW5pdChBbmltYXRpb25GcmFtZS5jcmVhdGUpLmN1cnJlbnQ7XG4gIHVzZU9uTW91bnQodGltZW91dC5kaXNwb3NlRWZmZWN0KTtcbiAgcmV0dXJuIHRpbWVvdXQ7XG59IiwgIi8qKlxuICogSWYgdGhlIHByb3ZpZGVkIGFyZ3VtZW50IGlzIGEgcmVmIG9iamVjdCwgcmV0dXJucyBpdHMgYGN1cnJlbnRgIHZhbHVlLlxuICogT3RoZXJ3aXNlLCByZXR1cm5zIHRoZSBhcmd1bWVudCBpdHNlbGYuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZXNvbHZlUmVmKG1heWJlUmVmKSB7XG4gIGlmIChtYXliZVJlZiA9PSBudWxsKSB7XG4gICAgcmV0dXJuIG1heWJlUmVmO1xuICB9XG4gIHJldHVybiAnY3VycmVudCcgaW4gbWF5YmVSZWYgPyBtYXliZVJlZi5jdXJyZW50IDogbWF5YmVSZWY7XG59IiwgIi8qKlxuICogRXhjbHVkZXMgaW5maW5pdGUgYW5pbWF0aW9ucywgd2hvc2UgZmluaXNoZWQgcHJvbWlzZXMgbmV2ZXIgcmVzb2x2ZSB3aGlsZSB0aGV5IHJ1bi5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldEZpbml0ZUFuaW1hdGlvbnMoZWxlbWVudCwgb3B0aW9ucykge1xuICByZXR1cm4gZWxlbWVudC5nZXRBbmltYXRpb25zKG9wdGlvbnMpLmZpbHRlcihhbmltYXRpb24gPT4ge1xuICAgIGNvbnN0IHRpbWluZyA9IGFuaW1hdGlvbi5lZmZlY3Q/LmdldFRpbWluZygpO1xuICAgIHJldHVybiB0aW1pbmc/LmR1cmF0aW9uICE9PSBJbmZpbml0eSAmJiB0aW1pbmc/Lml0ZXJhdGlvbnMgIT09IEluZmluaXR5O1xuICB9KTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VJc29MYXlvdXRFZmZlY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VJc29MYXlvdXRFZmZlY3QnO1xuaW1wb3J0IHsgQW5pbWF0aW9uRnJhbWUgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VBbmltYXRpb25GcmFtZSc7XG4vKipcbiAqIFByb3ZpZGVzIGEgc3RhdHVzIHN0cmluZyBmb3IgQ1NTIGFuaW1hdGlvbnMuXG4gKiBAcGFyYW0gb3BlbiAtIGEgYm9vbGVhbiB0aGF0IGRldGVybWluZXMgaWYgdGhlIGVsZW1lbnQgaXMgb3Blbi5cbiAqIEBwYXJhbSBlbmFibGVJZGxlU3RhdGUgLSBhIGJvb2xlYW4gdGhhdCBlbmFibGVzIHRoZSBgJ2lkbGUnYCBzdGF0ZSBiZXR3ZWVuIGAnc3RhcnRpbmcnYCBhbmQgYCdlbmRpbmcnYFxuICogQHBhcmFtIGRlZmVyRW5kaW5nU3RhdGUgLSBhIGJvb2xlYW4gdGhhdCBkZWxheXMgdGhlIGAnZW5kaW5nJ2Agc3RhdGUgYnkgYSBmcmFtZVxuICogQHBhcmFtIGFuaW1hdGVJbml0aWFsT3BlbiAtIGEgYm9vbGVhbiB0aGF0IG1ha2VzIGFuIGVsZW1lbnQgd2hpY2ggbW91bnRzIGFscmVhZHkgb3BlbiBzdGlsbCBnb1xuICogICB0aHJvdWdoIGAnc3RhcnRpbmcnYC4gT2ZmIGJ5IGRlZmF1bHQgc28gY29udGVudCB0aGF0IHdhcyBvcGVuIG9uIHRoZSBmaXJzdCByZW5kZXIgKGFcbiAqICAgYGRlZmF1bHRPcGVuYCBwb3B1cCBvbiBwYWdlIGxvYWQsIFNTUidkIG1hcmt1cCkgZG9lc24ndCBhbmltYXRlIGluLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlVHJhbnNpdGlvblN0YXR1cyhvcGVuLCBlbmFibGVJZGxlU3RhdGUgPSBmYWxzZSwgZGVmZXJFbmRpbmdTdGF0ZSA9IGZhbHNlLCBhbmltYXRlSW5pdGlhbE9wZW4gPSBmYWxzZSkge1xuICBjb25zdCBbdHJhbnNpdGlvblN0YXR1cywgc2V0VHJhbnNpdGlvblN0YXR1c10gPSBSZWFjdC51c2VTdGF0ZShvcGVuICYmIGVuYWJsZUlkbGVTdGF0ZSA/ICdpZGxlJyA6IHVuZGVmaW5lZCk7XG4gIC8vIFN0YXJ0aW5nIGF0IGBmYWxzZWAgd2hpbGUgb3BlbiBsZXRzIHRoZSBgb3BlbiAmJiAhbW91bnRlZGAgYnJhbmNoIGJlbG93IHJ1biBvbiB0aGUgZmlyc3RcbiAgLy8gcmVuZGVyLCB3aGljaCBpcyB3aGF0IHByb2R1Y2VzIHRoZSBgJ3N0YXJ0aW5nJ2AgcGhhc2UuIFJlYWN0IHJlLXJlbmRlcnMgYmVmb3JlIGNvbW1pdHRpbmcsIHNvXG4gIC8vIHRoZSBlbGVtZW50IGlzIHN0aWxsIG1vdW50ZWQgaW4gdGhlIHNhbWUgcGFzcy5cbiAgY29uc3QgW21vdW50ZWQsIHNldE1vdW50ZWRdID0gUmVhY3QudXNlU3RhdGUob3BlbiAmJiAhYW5pbWF0ZUluaXRpYWxPcGVuKTtcbiAgaWYgKG9wZW4gJiYgIW1vdW50ZWQpIHtcbiAgICBzZXRNb3VudGVkKHRydWUpO1xuICAgIHNldFRyYW5zaXRpb25TdGF0dXMoJ3N0YXJ0aW5nJyk7XG4gIH1cbiAgaWYgKCFvcGVuICYmIG1vdW50ZWQgJiYgdHJhbnNpdGlvblN0YXR1cyAhPT0gJ2VuZGluZycgJiYgIWRlZmVyRW5kaW5nU3RhdGUpIHtcbiAgICBzZXRUcmFuc2l0aW9uU3RhdHVzKCdlbmRpbmcnKTtcbiAgfVxuICBpZiAoIW9wZW4gJiYgIW1vdW50ZWQgJiYgdHJhbnNpdGlvblN0YXR1cyA9PT0gJ2VuZGluZycpIHtcbiAgICBzZXRUcmFuc2l0aW9uU3RhdHVzKHVuZGVmaW5lZCk7XG4gIH1cbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIW9wZW4gJiYgbW91bnRlZCAmJiB0cmFuc2l0aW9uU3RhdHVzICE9PSAnZW5kaW5nJyAmJiBkZWZlckVuZGluZ1N0YXRlKSB7XG4gICAgICBjb25zdCBmcmFtZSA9IEFuaW1hdGlvbkZyYW1lLnJlcXVlc3QoKCkgPT4ge1xuICAgICAgICBzZXRUcmFuc2l0aW9uU3RhdHVzKCdlbmRpbmcnKTtcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuICgpID0+IHtcbiAgICAgICAgQW5pbWF0aW9uRnJhbWUuY2FuY2VsKGZyYW1lKTtcbiAgICAgIH07XG4gICAgfVxuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH0sIFtvcGVuLCBtb3VudGVkLCB0cmFuc2l0aW9uU3RhdHVzLCBkZWZlckVuZGluZ1N0YXRlXSk7XG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgLy8gTm90aGluZyB0byBjbGVhciB3aGVuIHRoZSBlbGVtZW50IG1vdW50ZWQgb3BlbiBvciByZW9wZW5lZCBhZnRlciBpdHMgZXhpdCBzZXR0bGVkLlxuICAgIGlmICghb3BlbiB8fCBlbmFibGVJZGxlU3RhdGUgfHwgdHJhbnNpdGlvblN0YXR1cyA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBjb25zdCBmcmFtZSA9IEFuaW1hdGlvbkZyYW1lLnJlcXVlc3QoKCkgPT4ge1xuICAgICAgLy8gQXZvaWQgYGZsdXNoU3luY2AgaGVyZSBkdWUgdG8gRmlyZWZveC5cbiAgICAgIC8vIFNlZSBodHRwczovL2dpdGh1Yi5jb20vbXVpL2Jhc2UtdWkvcHVsbC8zNDI0XG4gICAgICBzZXRUcmFuc2l0aW9uU3RhdHVzKHVuZGVmaW5lZCk7XG4gICAgfSk7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIEFuaW1hdGlvbkZyYW1lLmNhbmNlbChmcmFtZSk7XG4gICAgfTtcbiAgfSwgW2VuYWJsZUlkbGVTdGF0ZSwgb3BlbiwgdHJhbnNpdGlvblN0YXR1c10pO1xuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghb3BlbiB8fCAhZW5hYmxlSWRsZVN0YXRlKSB7XG4gICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBpZiAob3BlbiAmJiBtb3VudGVkICYmIHRyYW5zaXRpb25TdGF0dXMgIT09ICdpZGxlJykge1xuICAgICAgc2V0VHJhbnNpdGlvblN0YXR1cygnc3RhcnRpbmcnKTtcbiAgICB9XG4gICAgY29uc3QgZnJhbWUgPSBBbmltYXRpb25GcmFtZS5yZXF1ZXN0KCgpID0+IHtcbiAgICAgIHNldFRyYW5zaXRpb25TdGF0dXMoJ2lkbGUnKTtcbiAgICB9KTtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgQW5pbWF0aW9uRnJhbWUuY2FuY2VsKGZyYW1lKTtcbiAgICB9O1xuICB9LCBbZW5hYmxlSWRsZVN0YXRlLCBvcGVuLCBtb3VudGVkLCB0cmFuc2l0aW9uU3RhdHVzXSk7XG4gIHJldHVybiB7XG4gICAgbW91bnRlZCxcbiAgICBzZXRNb3VudGVkLFxuICAgIHRyYW5zaXRpb25TdGF0dXNcbiAgfTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VJc29MYXlvdXRFZmZlY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VJc29MYXlvdXRFZmZlY3QnO1xuaW1wb3J0IHsgdXNlRmllbGRSb290Q29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtcm9vdC1jb250ZXh0L0ZpZWxkUm9vdENvbnRleHQubWpzXCI7XG5pbXBvcnQgeyB1c2VMYWJlbGFibGVDb250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9sYWJlbGFibGUtcHJvdmlkZXIvTGFiZWxhYmxlQ29udGV4dC5tanNcIjtcbmltcG9ydCB7IGZpZWxkVmFsaWRpdHlNYXBwaW5nIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1jb25zdGFudHMvY29uc3RhbnRzLm1qc1wiO1xuaW1wb3J0IHsgdXNlQmFzZVVpSWQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3VzZUJhc2VVaUlkLm1qc1wiO1xuaW1wb3J0IHsgdXNlUmVuZGVyRWxlbWVudCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvdXNlUmVuZGVyRWxlbWVudC5tanNcIjtcbmltcG9ydCB7IHVzZUZpZWxkSXRlbUNvbnRleHQgfSBmcm9tIFwiLi4vaXRlbS9GaWVsZEl0ZW1Db250ZXh0Lm1qc1wiO1xuXG4vKipcbiAqIEEgcGFyYWdyYXBoIHdpdGggYWRkaXRpb25hbCBpbmZvcm1hdGlvbiBhYm91dCB0aGUgZmllbGQuXG4gKiBSZW5kZXJzIGEgYDxwPmAgZWxlbWVudC5cbiAqXG4gKiBEb2N1bWVudGF0aW9uOiBbQmFzZSBVSSBGaWVsZF0oaHR0cHM6Ly9iYXNlLXVpLmNvbS9yZWFjdC9jb21wb25lbnRzL2ZpZWxkKVxuICovXG5leHBvcnQgY29uc3QgRmllbGREZXNjcmlwdGlvbiA9IC8qI19fUFVSRV9fKi9SZWFjdC5mb3J3YXJkUmVmKGZ1bmN0aW9uIEZpZWxkRGVzY3JpcHRpb24oY29tcG9uZW50UHJvcHMsIGZvcndhcmRlZFJlZikge1xuICBjb25zdCB7XG4gICAgcmVuZGVyLFxuICAgIGlkOiBpZFByb3AsXG4gICAgY2xhc3NOYW1lLFxuICAgIHN0eWxlLFxuICAgIC4uLmVsZW1lbnRQcm9wc1xuICB9ID0gY29tcG9uZW50UHJvcHM7XG4gIGNvbnN0IGlkID0gdXNlQmFzZVVpSWQoaWRQcm9wKTtcbiAgY29uc3QgZmllbGRSb290Q29udGV4dCA9IHVzZUZpZWxkUm9vdENvbnRleHQoZmFsc2UpO1xuICBjb25zdCBmaWVsZEl0ZW1Db250ZXh0ID0gdXNlRmllbGRJdGVtQ29udGV4dCgpO1xuICBjb25zdCB7XG4gICAgc2V0TWVzc2FnZUlkc1xuICB9ID0gdXNlTGFiZWxhYmxlQ29udGV4dCgpO1xuICBjb25zdCBzdGF0ZSA9IHtcbiAgICAuLi5maWVsZFJvb3RDb250ZXh0LnN0YXRlLFxuICAgIGRpc2FibGVkOiBmaWVsZFJvb3RDb250ZXh0LmRpc2FibGVkIHx8IGZpZWxkSXRlbUNvbnRleHQuZGlzYWJsZWRcbiAgfTtcbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIWlkKSB7XG4gICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBzZXRNZXNzYWdlSWRzKHYgPT4gdi5jb25jYXQoaWQpKTtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgc2V0TWVzc2FnZUlkcyh2ID0+IHYuZmlsdGVyKGl0ZW0gPT4gaXRlbSAhPT0gaWQpKTtcbiAgICB9O1xuICB9LCBbaWQsIHNldE1lc3NhZ2VJZHNdKTtcbiAgY29uc3QgZWxlbWVudCA9IHVzZVJlbmRlckVsZW1lbnQoJ3AnLCBjb21wb25lbnRQcm9wcywge1xuICAgIHJlZjogZm9yd2FyZGVkUmVmLFxuICAgIHN0YXRlLFxuICAgIHByb3BzOiBbe1xuICAgICAgaWRcbiAgICB9LCBlbGVtZW50UHJvcHNdLFxuICAgIHN0YXRlQXR0cmlidXRlc01hcHBpbmc6IGZpZWxkVmFsaWRpdHlNYXBwaW5nXG4gIH0pO1xuICByZXR1cm4gZWxlbWVudDtcbn0pO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgRmllbGREZXNjcmlwdGlvbi5kaXNwbGF5TmFtZSA9IFwiRmllbGREZXNjcmlwdGlvblwiOyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZUlzb0xheW91dEVmZmVjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUlzb0xheW91dEVmZmVjdCc7XG5pbXBvcnQgeyB1c2VTdGFibGVDYWxsYmFjayB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrJztcbmltcG9ydCB7IHVzZVRpbWVvdXQgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VUaW1lb3V0JztcbmltcG9ydCB7IHVzZUZpZWxkUm9vdENvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLXJvb3QtY29udGV4dC9GaWVsZFJvb3RDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlU2V0RmllbGRGb2N1c2VkIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1yb290LWNvbnRleHQvdXNlU2V0RmllbGRGb2N1c2VkLm1qc1wiO1xuaW1wb3J0IHsgdXNlUmVnaXN0ZXJGaWVsZENvbnRyb2wgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLXJlZ2lzdGVyLWNvbnRyb2wvdXNlUmVnaXN0ZXJGaWVsZENvbnRyb2wubWpzXCI7XG5pbXBvcnQgeyB1c2VGb3JtQ29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZm9ybS1jb250ZXh0L0Zvcm1Db250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlTGFiZWxhYmxlQ29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL0xhYmVsYWJsZUNvbnRleHQubWpzXCI7XG5pbXBvcnQgeyB1c2VMYWJlbGFibGVJZCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL3VzZUxhYmVsYWJsZUlkLm1qc1wiO1xuaW1wb3J0IHsgZmllbGRWYWxpZGl0eU1hcHBpbmcgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLWNvbnN0YW50cy9jb25zdGFudHMubWpzXCI7XG5pbXBvcnQgeyB1c2VSZW5kZXJFbGVtZW50IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy91c2VSZW5kZXJFbGVtZW50Lm1qc1wiO1xuaW1wb3J0IHsgdXNlVmFsdWVDaGFuZ2VkIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy91c2VWYWx1ZUNoYW5nZWQubWpzXCI7XG5pbXBvcnQgeyBjcmVhdGVDaGFuZ2VFdmVudERldGFpbHMgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2NyZWF0ZUJhc2VVSUV2ZW50RGV0YWlscy5tanNcIjtcbmltcG9ydCB7IFJFQVNPTlMgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3JlYXNvbnMubWpzXCI7XG4vKipcbiAqIFRoZSBmb3JtIGNvbnRyb2wgdG8gbGFiZWwgYW5kIHZhbGlkYXRlLlxuICogUmVuZGVycyBhbiBgPGlucHV0PmAgZWxlbWVudC5cbiAqXG4gKiBZb3UgY2FuIG9taXQgdGhpcyBwYXJ0IGFuZCB1c2UgYW55IEJhc2UgVUkgaW5wdXQgY29tcG9uZW50IGluc3RlYWQuIEZvciBleGFtcGxlLFxuICogW0lucHV0XShodHRwczovL2Jhc2UtdWkuY29tL3JlYWN0L2NvbXBvbmVudHMvaW5wdXQpLCBbQ2hlY2tib3hdKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9jaGVja2JveCksXG4gKiBvciBbU2VsZWN0XShodHRwczovL2Jhc2UtdWkuY29tL3JlYWN0L2NvbXBvbmVudHMvc2VsZWN0KSwgYW1vbmcgb3RoZXJzLCB3aWxsIHdvcmsgd2l0aCBGaWVsZCBvdXQgb2YgdGhlIGJveC5cbiAqXG4gKiBEb2N1bWVudGF0aW9uOiBbQmFzZSBVSSBGaWVsZF0oaHR0cHM6Ly9iYXNlLXVpLmNvbS9yZWFjdC9jb21wb25lbnRzL2ZpZWxkKVxuICovXG5leHBvcnQgY29uc3QgRmllbGRDb250cm9sID0gLyojX19QVVJFX18qL1JlYWN0LmZvcndhcmRSZWYoZnVuY3Rpb24gRmllbGRDb250cm9sKGNvbXBvbmVudFByb3BzLCBmb3J3YXJkZWRSZWYpIHtcbiAgY29uc3Qge1xuICAgIHJlbmRlcixcbiAgICBjbGFzc05hbWUsXG4gICAgaWQ6IGlkUHJvcCxcbiAgICBuYW1lOiBuYW1lUHJvcCxcbiAgICB2YWx1ZSxcbiAgICBkaXNhYmxlZDogZGlzYWJsZWRQcm9wID0gZmFsc2UsXG4gICAgb25WYWx1ZUNoYW5nZSxcbiAgICBkZWZhdWx0VmFsdWUsXG4gICAgYXV0b0ZvY3VzID0gZmFsc2UsXG4gICAgc3R5bGUsXG4gICAgLi4uZWxlbWVudFByb3BzXG4gIH0gPSBjb21wb25lbnRQcm9wcztcbiAgY29uc3Qge1xuICAgIHN0YXRlOiBmaWVsZFN0YXRlLFxuICAgIG5hbWU6IGZpZWxkTmFtZSxcbiAgICBkaXNhYmxlZDogZmllbGREaXNhYmxlZCxcbiAgICBzZXRUb3VjaGVkLFxuICAgIHNldERpcnR5LFxuICAgIHZhbGlkaXR5RGF0YSxcbiAgICBzZXRGaWxsZWQsXG4gICAgdmFsaWRhdGlvbk1vZGUsXG4gICAgdmFsaWRhdGlvblxuICB9ID0gdXNlRmllbGRSb290Q29udGV4dCgpO1xuICBjb25zdCB7XG4gICAgY2xlYXJFcnJvcnMsXG4gICAgZWxlbWVudFJlZjogZm9ybUVsZW1lbnRSZWYsXG4gICAgc3VibWl0Q291bnRSZWZcbiAgfSA9IHVzZUZvcm1Db250ZXh0KCk7XG4gIGNvbnN0IGRpc2FibGVkID0gZmllbGREaXNhYmxlZCB8fCBkaXNhYmxlZFByb3A7XG4gIGNvbnN0IG5hbWUgPSBmaWVsZE5hbWUgPz8gbmFtZVByb3A7XG4gIGNvbnN0IHN0YXRlID0ge1xuICAgIC4uLmZpZWxkU3RhdGUsXG4gICAgZGlzYWJsZWRcbiAgfTtcbiAgY29uc3Qge1xuICAgIGxhYmVsSWRcbiAgfSA9IHVzZUxhYmVsYWJsZUNvbnRleHQoKTtcbiAgY29uc3QgaWQgPSB1c2VMYWJlbGFibGVJZCh7XG4gICAgaWQ6IGlkUHJvcFxuICB9KTtcbiAgY29uc3QgaXNDb250cm9sbGVkID0gdmFsdWUgIT09IHVuZGVmaW5lZDtcbiAgLy8gVGhlIERPTSB2YWx1ZSBpcyBhbHdheXMgYSBzdHJpbmcsIHNvIGRpcnR5IGNvbXBhcmlzb25zIG11c3Qgc2VyaWFsaXplIHRoZSBjb250cm9sbGVkIHZhbHVlLlxuICBjb25zdCBzZXJpYWxpemVkVmFsdWUgPSB2YWx1ZSA9PSBudWxsID8gdW5kZWZpbmVkIDogU3RyaW5nKHZhbHVlKTtcbiAgY29uc3QgZ2V0VmFsdWVGcm9tSW5wdXQgPSB1c2VTdGFibGVDYWxsYmFjaygoKSA9PiB2YWxpZGF0aW9uLmlucHV0UmVmLmN1cnJlbnQ/LnZhbHVlKTtcbiAgdXNlUmVnaXN0ZXJGaWVsZENvbnRyb2wodmFsaWRhdGlvbi5pbnB1dFJlZiwgaWQsIHNlcmlhbGl6ZWRWYWx1ZSwgZ2V0VmFsdWVGcm9tSW5wdXQsICFkaXNhYmxlZCwgbmFtZVByb3ApO1xuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IGN1cnJlbnRWYWx1ZSA9IHNlcmlhbGl6ZWRWYWx1ZSA/PyB2YWxpZGF0aW9uLmlucHV0UmVmLmN1cnJlbnQ/LnZhbHVlO1xuICAgIGlmIChjdXJyZW50VmFsdWUgIT09IHVuZGVmaW5lZCkge1xuICAgICAgc2V0RmlsbGVkKGN1cnJlbnRWYWx1ZSAhPT0gJycpO1xuICAgIH1cbiAgfSwgW3NlcmlhbGl6ZWRWYWx1ZSwgZGVmYXVsdFZhbHVlLCB2YWxpZGF0aW9uLmlucHV0UmVmLCBzZXRGaWxsZWRdKTtcbiAgdXNlVmFsdWVDaGFuZ2VkKHNlcmlhbGl6ZWRWYWx1ZSwgKCkgPT4ge1xuICAgIGlmIChzZXJpYWxpemVkVmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjbGVhckVycm9ycyhuYW1lKTtcbiAgICBzZXREaXJ0eShzZXJpYWxpemVkVmFsdWUgIT09ICh2YWxpZGl0eURhdGEuaW5pdGlhbFZhbHVlID8/ICcnKSk7XG4gICAgdmFsaWRhdGlvbi5jaGFuZ2Uoc2VyaWFsaXplZFZhbHVlKTtcbiAgfSk7XG4gIGNvbnN0IGlucHV0UmVmID0gUmVhY3QudXNlUmVmKG51bGwpO1xuICBjb25zdCBzZXRGb2N1c2VkID0gdXNlU2V0RmllbGRGb2N1c2VkKGRpc2FibGVkLCBpbnB1dFJlZik7XG4gIGNvbnN0IGVudGVyVmFsaWRhdGlvblRpbWVvdXQgPSB1c2VUaW1lb3V0KCk7XG4gIGNvbnN0IGVsZW1lbnQgPSB1c2VSZW5kZXJFbGVtZW50KCdpbnB1dCcsIGNvbXBvbmVudFByb3BzLCB7XG4gICAgcmVmOiBbZm9yd2FyZGVkUmVmLCBpbnB1dFJlZl0sXG4gICAgc3RhdGUsXG4gICAgcHJvcHM6IFt7XG4gICAgICBpZCxcbiAgICAgIGRpc2FibGVkLFxuICAgICAgbmFtZSxcbiAgICAgIHJlZjogdmFsaWRhdGlvbi5pbnB1dFJlZixcbiAgICAgICdhcmlhLWxhYmVsbGVkYnknOiBsYWJlbElkLFxuICAgICAgYXV0b0ZvY3VzLFxuICAgICAgLi4uKGlzQ29udHJvbGxlZCA/IHtcbiAgICAgICAgdmFsdWVcbiAgICAgIH0gOiB7XG4gICAgICAgIGRlZmF1bHRWYWx1ZVxuICAgICAgfSksXG4gICAgICBvbkNoYW5nZShldmVudCkge1xuICAgICAgICBjb25zdCBpbnB1dFZhbHVlID0gZXZlbnQuY3VycmVudFRhcmdldC52YWx1ZTtcbiAgICAgICAgY29uc3QgZGV0YWlscyA9IGNyZWF0ZUNoYW5nZUV2ZW50RGV0YWlscyhSRUFTT05TLm5vbmUsIGV2ZW50Lm5hdGl2ZUV2ZW50KTtcbiAgICAgICAgb25WYWx1ZUNoYW5nZT8uKGlucHV0VmFsdWUsIGRldGFpbHMpO1xuXG4gICAgICAgIC8vIENvbnRyb2xsZWQgdmFsdWVzIHN5bmMgZnJvbSB0aGUgYHZhbHVlYCBwcm9wIGluc3RlYWQsIHNvIHRoYXQgYSB2YWx1ZSB0aGUgY29uc3VtZXJcbiAgICAgICAgLy8gcmVqZWN0cyBvciByZXdyaXRlcyBuZXZlciByZWFjaGVzIHRoZSBmaWVsZCBzdGF0ZS5cbiAgICAgICAgaWYgKGlzQ29udHJvbGxlZCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIGB2YWxpZGF0aW9uLmNoYW5nZWAgcmVhZHMgYG1hcmtlZERpcnR5UmVmYCwgc28gdXBkYXRlIGRpcnR5IGJlZm9yZSB2YWxpZGF0aW5nLlxuICAgICAgICBzZXREaXJ0eShpbnB1dFZhbHVlICE9PSAodmFsaWRpdHlEYXRhLmluaXRpYWxWYWx1ZSA/PyAnJykpO1xuICAgICAgICBzZXRGaWxsZWQoaW5wdXRWYWx1ZSAhPT0gJycpO1xuXG4gICAgICAgIC8vIFdvcmthcm91bmQgZm9yIGh0dHBzOi8vZ2l0aHViLmNvbS9yZWFjdC9yZWFjdC9pc3N1ZXMvOTAyM1xuICAgICAgICBpZiAoIWV2ZW50Lm5hdGl2ZUV2ZW50LmRlZmF1bHRQcmV2ZW50ZWQgJiYgIWRldGFpbHMuaXNDYW5jZWxlZCkge1xuICAgICAgICAgIGNsZWFyRXJyb3JzKG5hbWUpO1xuICAgICAgICAgIHZhbGlkYXRpb24uY2hhbmdlKGlucHV0VmFsdWUpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgb25Gb2N1cygpIHtcbiAgICAgICAgc2V0Rm9jdXNlZCh0cnVlKTtcbiAgICAgIH0sXG4gICAgICBvbkJsdXIoZXZlbnQpIHtcbiAgICAgICAgc2V0VG91Y2hlZCh0cnVlKTtcbiAgICAgICAgc2V0Rm9jdXNlZChmYWxzZSk7XG4gICAgICAgIGlmICh2YWxpZGF0aW9uTW9kZSA9PT0gJ29uQmx1cicpIHtcbiAgICAgICAgICBjb25zdCBpbnB1dFZhbHVlID0gZXZlbnQuY3VycmVudFRhcmdldC52YWx1ZTtcbiAgICAgICAgICB2YWxpZGF0aW9uLmNvbW1pdChpbnB1dFZhbHVlKTtcbiAgICAgICAgICBpZiAoaXNDb250cm9sbGVkKSB7XG4gICAgICAgICAgICAvLyBDb250cm9sbGVkIGJsdXIgaGFuZGxlcnMgY2FuIG5vcm1hbGl6ZSB0aGUgdmFsdWUgYmVmb3JlIHRoaXMgbWljcm90YXNrIHJ1bnMuXG4gICAgICAgICAgICAvLyBBIHJld3JpdGUgYmFjayB0byB0aGUgaW5pdGlhbCB2YWx1ZSBpcyBhIHByb2dyYW1tYXRpYyByZXNldDogdGhlIGZpZWxkIGxvb2tzXG4gICAgICAgICAgICAvLyBwcmlzdGluZSwgc28gY29tbWl0dGluZyBpdCB3b3VsZCBvbmx5IHN1cmZhY2UgYHZhbHVlTWlzc2luZ2Agbm9pc2UuXG4gICAgICAgICAgICBxdWV1ZU1pY3JvdGFzaygoKSA9PiB7XG4gICAgICAgICAgICAgIGNvbnN0IG5leHRWYWx1ZSA9IHZhbGlkYXRpb24uaW5wdXRSZWYuY3VycmVudD8udmFsdWU7XG4gICAgICAgICAgICAgIGlmIChuZXh0VmFsdWUgIT09IHVuZGVmaW5lZCAmJiBuZXh0VmFsdWUgIT09IGlucHV0VmFsdWUgJiYgbmV4dFZhbHVlICE9PSAodmFsaWRpdHlEYXRhLmluaXRpYWxWYWx1ZSA/PyAnJykpIHtcbiAgICAgICAgICAgICAgICB2YWxpZGF0aW9uLmNvbW1pdChuZXh0VmFsdWUpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBvbktleURvd24oZXZlbnQpIHtcbiAgICAgICAgaWYgKGV2ZW50LmN1cnJlbnRUYXJnZXQudGFnTmFtZSA9PT0gJ0lOUFVUJyAmJiBldmVudC5rZXkgPT09ICdFbnRlcicpIHtcbiAgICAgICAgICBzZXRUb3VjaGVkKHRydWUpO1xuICAgICAgICAgIGNvbnN0IHZhbHVlID0gZXZlbnQuY3VycmVudFRhcmdldC52YWx1ZTtcbiAgICAgICAgICBjb25zdCBmb3JtID0gZXZlbnQuY3VycmVudFRhcmdldC5mb3JtO1xuICAgICAgICAgIGlmIChmb3JtICYmIGZvcm0gPT09IGZvcm1FbGVtZW50UmVmLmN1cnJlbnQgJiYgIWV2ZW50LmRlZmF1bHRQcmV2ZW50ZWQpIHtcbiAgICAgICAgICAgIGNvbnN0IGlucHV0ID0gZXZlbnQuY3VycmVudFRhcmdldDtcbiAgICAgICAgICAgIGNvbnN0IHN1Ym1pdENvdW50ID0gc3VibWl0Q291bnRSZWYuY3VycmVudDtcblxuICAgICAgICAgICAgLy8gSW1wbGljaXQgc3VibWlzc2lvbiBydW5zIGFmdGVyIGtleWRvd24uIEZhbGwgYmFjayB1bmxlc3MgRm9ybSBoYW5kbGVzIGl0IGZpcnN0LlxuICAgICAgICAgICAgZW50ZXJWYWxpZGF0aW9uVGltZW91dC5zdGFydCgwLCAoKSA9PiB7XG4gICAgICAgICAgICAgIGlmIChzdWJtaXRDb3VudFJlZi5jdXJyZW50ID09PSBzdWJtaXRDb3VudCkge1xuICAgICAgICAgICAgICAgIHZhbGlkYXRpb24uY29tbWl0KGlucHV0LnZhbHVlKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHZhbGlkYXRpb24uY29tbWl0KHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9LCBlbGVtZW50UHJvcHMsIHByb3BzID0+IHZhbGlkYXRpb24uZ2V0VmFsaWRhdGlvblByb3BzKGRpc2FibGVkLCBwcm9wcyldLFxuICAgIHN0YXRlQXR0cmlidXRlc01hcHBpbmc6IGZpZWxkVmFsaWRpdHlNYXBwaW5nXG4gIH0pO1xuICByZXR1cm4gZWxlbWVudDtcbn0pO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgRmllbGRDb250cm9sLmRpc3BsYXlOYW1lID0gXCJGaWVsZENvbnRyb2xcIjsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgeyB1c2VJc29MYXlvdXRFZmZlY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VJc29MYXlvdXRFZmZlY3QnO1xuaW1wb3J0IHsgdXNlU3RhYmxlQ2FsbGJhY2sgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VTdGFibGVDYWxsYmFjayc7XG5pbXBvcnQgeyB1c2VGaWVsZFJvb3RDb250ZXh0IH0gZnJvbSBcIi4vRmllbGRSb290Q29udGV4dC5tanNcIjtcblxuLyoqXG4gKiBSZXR1cm5zIHRoZSBmaWVsZCdzIGBzZXRGb2N1c2VkYCwgcmVjb3JkaW5nIHdoaWNoIGNvbnRyb2wgdGhlIGZvY3VzZWQgc3RhdGUgYmVsb25ncyB0by5cbiAqXG4gKiBEaXNhYmxpbmcgb3IgdW5tb3VudGluZyBhIGZvY3VzZWQgY29udHJvbCBtb3ZlcyBmb2N1cyBhd2F5IHdpdGhvdXQgZmlyaW5nIGBibHVyYCwgc28gdGhlIGZvY3VzZWRcbiAqIHN0YXRlIHdvdWxkIG90aGVyd2lzZSBzdGF5IGxhdGNoZWQuIEEgZmllbGQgY2FuIGhhdmUgc2V2ZXJhbCBmb2N1cyB0YXJnZXRzLCBzbyBhIGNvbnRyb2wgb25seVxuICogY2xlYXJzIHRoZSBzaGFyZWQgc3RhdGUgd2hlbiBmb2N1cyBsYXN0IGxhbmRlZCBvbiBpdHNlbGYuIFRoZSBzdGFibGUgY2FsbGJhY2sgZG91YmxlcyBhcyB0aGF0XG4gKiBpZGVudGl0eS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZVNldEZpZWxkRm9jdXNlZChkaXNhYmxlZCwgZm9jdXNUYXJnZXRSZWYsIG9uRm9jdXNlZENoYW5nZSkge1xuICBjb25zdCB7XG4gICAgc2V0Rm9jdXNlZCxcbiAgICBmb2N1c093bmVyUmVmXG4gIH0gPSB1c2VGaWVsZFJvb3RDb250ZXh0KCk7XG4gIGNvbnN0IHNldEZpZWxkRm9jdXNlZCA9IHVzZVN0YWJsZUNhbGxiYWNrKGZvY3VzZWQgPT4ge1xuICAgIC8vIEEgZGlzYWJsZWQgdGFyZ2V0IGNhbiBzdGlsbCBiZSBmb2N1c2VkIChgYXJpYS1kaXNhYmxlZGAgZWxlbWVudHMgc3RheSBwcm9ncmFtbWF0aWNhbGx5XG4gICAgLy8gZm9jdXNhYmxlKSwgYnV0IG11c3Qgbm90IHB1Ymxpc2ggdGhlIGZpZWxkJ3MgZm9jdXNlZCBzdHlsaW5nLlxuICAgIGlmIChmb2N1c2VkID8gIWRpc2FibGVkIDogZm9jdXNPd25lclJlZi5jdXJyZW50ID09PSBzZXRGaWVsZEZvY3VzZWQpIHtcbiAgICAgIGZvY3VzT3duZXJSZWYuY3VycmVudCA9IGZvY3VzZWQgJiYgc2V0RmllbGRGb2N1c2VkO1xuICAgICAgb25Gb2N1c2VkQ2hhbmdlPy4oZm9jdXNlZCk7XG4gICAgICBzZXRGb2N1c2VkKGZvY3VzZWQpO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gUmUtcnVuIHdoZW4gYGRpc2FibGVkYCBjaGFuZ2VzIHNvIGEgZm9jdXNlZCBjb250cm9sIHJlbGVhc2VzIHRoZSBmaWVsZCBldmVuIHdoZW4gdGhlIGJyb3dzZXJcbiAgLy8gZG9lcyBub3QgZmlyZSBgYmx1cmAuIFRoZSBzZXR1cCByZWNsYWltcyBmb2N1cyB0aGF0IG5vIGZvY3VzIGV2ZW50IHJlcG9ydGVkOiBTdHJpY3RNb2RlXG4gIC8vIHJlLXJ1bm5pbmcgZWZmZWN0cyBhZnRlciBhIG1vdW50LXRpbWUgZm9jdXMsIGEgY29udHJvbCBmb2N1c2VkIGJlZm9yZSBoeWRyYXRpb24sIG9yIGFuXG4gIC8vIGBhcmlhLWRpc2FibGVkYCBjb250cm9sIHJlLWVuYWJsZWQgd2hpbGUgaXQga2VwdCBmb2N1cy5cbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBlbCA9IGZvY3VzVGFyZ2V0UmVmLmN1cnJlbnQ7XG4gICAgY29uc3Qgcm9vdCA9IGVsPy5nZXRSb290Tm9kZSgpO1xuICAgIGlmIChyb290Py5hY3RpdmVFbGVtZW50ID09PSBlbCkge1xuICAgICAgc2V0RmllbGRGb2N1c2VkKHRydWUpO1xuICAgIH1cbiAgICByZXR1cm4gKCkgPT4gc2V0RmllbGRGb2N1c2VkKGZhbHNlKTtcbiAgfSwgW2Rpc2FibGVkLCBmb2N1c1RhcmdldFJlZiwgc2V0RmllbGRGb2N1c2VkXSk7XG4gIHJldHVybiBzZXRGaWVsZEZvY3VzZWQ7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0IHsgdXNlSXNvTGF5b3V0RWZmZWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0JztcbmltcG9ydCB7IHVzZVJlZldpdGhJbml0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlUmVmV2l0aEluaXQnO1xuaW1wb3J0IHsgdXNlRmllbGRSb290Q29udGV4dCB9IGZyb20gXCIuLi9maWVsZC1yb290LWNvbnRleHQvRmllbGRSb290Q29udGV4dC5tanNcIjtcbmV4cG9ydCBmdW5jdGlvbiB1c2VSZWdpc3RlckZpZWxkQ29udHJvbChjb250cm9sUmVmLCBpZCwgdmFsdWUsIGdldEZvcm1WYWx1ZU92ZXJyaWRlLCBlbmFibGVkID0gdHJ1ZSwgbmFtZSkge1xuICBjb25zdCB7XG4gICAgcmVnaXN0ZXJGaWVsZENvbnRyb2xcbiAgfSA9IHVzZUZpZWxkUm9vdENvbnRleHQoKTtcbiAgY29uc3Qgc291cmNlUmVmID0gdXNlUmVmV2l0aEluaXQoKCkgPT4gU3ltYm9sKCkpO1xuXG4gIC8vIFJlLXJlZ2lzdGVyIHdpdGhvdXQgdW5yZWdpc3RlcmluZyBmaXJzdDogcmUtcmVnaXN0cmF0aW9uIHdpdGggdGhlIHNhbWUgaWQgdXBkYXRlcyB0aGVcbiAgLy8gZm9ybSdzIGZpZWxkcyBNYXAgZW50cnkgaW4gcGxhY2UsIHdoaWxlIGEgZGVsZXRlICsgcmUtYWRkIHdvdWxkIG1vdmUgdGhlIGZpZWxkIHRvIHRoZVxuICAvLyBlbmQgb2YgdGhlIE1hcCBldmVyeSB0aW1lIGl0cyB2YWx1ZSBjaGFuZ2VzLlxuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IHNvdXJjZSA9IHNvdXJjZVJlZi5jdXJyZW50O1xuICAgIGlmICghZW5hYmxlZCkge1xuICAgICAgcmVnaXN0ZXJGaWVsZENvbnRyb2woc291cmNlLCB1bmRlZmluZWQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCByZWdpc3RyYXRpb24gPSB7XG4gICAgICBjb250cm9sUmVmLFxuICAgICAgZ2V0VmFsdWU6IGdldEZvcm1WYWx1ZU92ZXJyaWRlLFxuICAgICAgaWQsXG4gICAgICBuYW1lLFxuICAgICAgdmFsdWVcbiAgICB9O1xuICAgIHJlZ2lzdGVyRmllbGRDb250cm9sKHNvdXJjZSwgcmVnaXN0cmF0aW9uKTtcbiAgfSwgW2NvbnRyb2xSZWYsIGVuYWJsZWQsIGdldEZvcm1WYWx1ZU92ZXJyaWRlLCBpZCwgbmFtZSwgcmVnaXN0ZXJGaWVsZENvbnRyb2wsIHNvdXJjZVJlZiwgdmFsdWVdKTtcbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBzb3VyY2UgPSBzb3VyY2VSZWYuY3VycmVudDtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgcmVnaXN0ZXJGaWVsZENvbnRyb2woc291cmNlLCB1bmRlZmluZWQpO1xuICAgIH07XG4gIH0sIFtyZWdpc3RlckZpZWxkQ29udHJvbCwgc291cmNlUmVmXSk7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlSXNvTGF5b3V0RWZmZWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0JztcbmltcG9ydCB7IHVzZVN0YWJsZUNhbGxiYWNrIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlU3RhYmxlQ2FsbGJhY2snO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZVZhbHVlQ2hhbmdlZCh2YWx1ZSwgb25DaGFuZ2UpIHtcbiAgY29uc3QgdmFsdWVSZWYgPSBSZWFjdC51c2VSZWYodmFsdWUpO1xuICBjb25zdCBvbkNoYW5nZUNhbGxiYWNrID0gdXNlU3RhYmxlQ2FsbGJhY2sob25DaGFuZ2UpO1xuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGlmICh2YWx1ZVJlZi5jdXJyZW50ICE9PSB2YWx1ZSkge1xuICAgICAgb25DaGFuZ2VDYWxsYmFjayh2YWx1ZVJlZi5jdXJyZW50KTtcbiAgICB9XG4gICAgdmFsdWVSZWYuY3VycmVudCA9IHZhbHVlO1xuICB9LCBbdmFsdWUsIG9uQ2hhbmdlQ2FsbGJhY2tdKTtcbn0iLCAiaW1wb3J0IHsgRU1QVFlfT0JKRUNUIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvZW1wdHknO1xuXG4vKipcbiAqIE1hcHMgYSBjaGFuZ2UgYHJlYXNvbmAgc3RyaW5nIHRvIHRoZSBjb3JyZXNwb25kaW5nIG5hdGl2ZSBldmVudCB0eXBlLlxuICovXG5cbi8qKlxuICogRGV0YWlscyBvZiBjdXN0b20gY2hhbmdlIGV2ZW50cyBlbWl0dGVkIGJ5IEJhc2UgVUkgY29tcG9uZW50cy5cbiAqL1xuXG4vKipcbiAqIERldGFpbHMgb2YgY3VzdG9tIGdlbmVyaWMgZXZlbnRzIGVtaXR0ZWQgYnkgQmFzZSBVSSBjb21wb25lbnRzLlxuICovXG5cbi8qKiBIaWdobGlnaHQgbmF2aWdhdGlvbiB1c2VzIG1vdXNlIGV2ZW50cyBmb3IgaG92ZXIgYW5kIHBvaW50ZXIgZXZlbnRzIGZvciBsZWF2aW5nIGFuIGl0ZW0uICovXG5cbi8qKlxuICogQ3JlYXRlcyBhIEJhc2UgVUkgZXZlbnQgZGV0YWlscyBvYmplY3Qgd2l0aCB0aGUgZ2l2ZW4gcmVhc29uIGFuZCB1dGlsaXRpZXNcbiAqIGZvciBwcmV2ZW50aW5nIEJhc2UgVUkncyBpbnRlcm5hbCBldmVudCBoYW5kbGluZy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUNoYW5nZUV2ZW50RGV0YWlscyhyZWFzb24sIGV2ZW50LCB0cmlnZ2VyLCBjdXN0b21Qcm9wZXJ0aWVzKSB7XG4gIGxldCBjYW5jZWxlZCA9IGZhbHNlO1xuICBsZXQgYWxsb3dQcm9wYWdhdGlvbiA9IGZhbHNlO1xuICBjb25zdCBjdXN0b20gPSBjdXN0b21Qcm9wZXJ0aWVzID8/IEVNUFRZX09CSkVDVDtcbiAgY29uc3QgZGV0YWlscyA9IHtcbiAgICByZWFzb24sXG4gICAgZXZlbnQ6IGV2ZW50ID8/IG5ldyBFdmVudCgnYmFzZS11aScpLFxuICAgIGNhbmNlbCgpIHtcbiAgICAgIGNhbmNlbGVkID0gdHJ1ZTtcbiAgICB9LFxuICAgIGFsbG93UHJvcGFnYXRpb24oKSB7XG4gICAgICBhbGxvd1Byb3BhZ2F0aW9uID0gdHJ1ZTtcbiAgICB9LFxuICAgIGdldCBpc0NhbmNlbGVkKCkge1xuICAgICAgcmV0dXJuIGNhbmNlbGVkO1xuICAgIH0sXG4gICAgZ2V0IGlzUHJvcGFnYXRpb25BbGxvd2VkKCkge1xuICAgICAgcmV0dXJuIGFsbG93UHJvcGFnYXRpb247XG4gICAgfSxcbiAgICB0cmlnZ2VyLFxuICAgIC4uLmN1c3RvbVxuICB9O1xuICByZXR1cm4gZGV0YWlscztcbn1cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVHZW5lcmljRXZlbnREZXRhaWxzKHJlYXNvbiwgZXZlbnQsIGN1c3RvbVByb3BlcnRpZXMpIHtcbiAgY29uc3QgY3VzdG9tID0gY3VzdG9tUHJvcGVydGllcyA/PyBFTVBUWV9PQkpFQ1Q7XG4gIGNvbnN0IGRldGFpbHMgPSB7XG4gICAgcmVhc29uLFxuICAgIGV2ZW50OiBldmVudCA/PyBuZXcgRXZlbnQoJ2Jhc2UtdWknKSxcbiAgICAuLi5jdXN0b21cbiAgfTtcbiAgcmV0dXJuIGRldGFpbHM7XG59IiwgImV4cG9ydCBjb25zdCBub25lID0gJ25vbmUnO1xuZXhwb3J0IGNvbnN0IHRyaWdnZXJQcmVzcyA9ICd0cmlnZ2VyLXByZXNzJztcbmV4cG9ydCBjb25zdCB0cmlnZ2VySG92ZXIgPSAndHJpZ2dlci1ob3Zlcic7XG5leHBvcnQgY29uc3QgdHJpZ2dlckZvY3VzID0gJ3RyaWdnZXItZm9jdXMnO1xuZXhwb3J0IGNvbnN0IG91dHNpZGVQcmVzcyA9ICdvdXRzaWRlLXByZXNzJztcbmV4cG9ydCBjb25zdCBpdGVtUHJlc3MgPSAnaXRlbS1wcmVzcyc7XG5leHBvcnQgY29uc3QgY2xvc2VQcmVzcyA9ICdjbG9zZS1wcmVzcyc7XG5leHBvcnQgY29uc3QgbGlua1ByZXNzID0gJ2xpbmstcHJlc3MnO1xuZXhwb3J0IGNvbnN0IGNsZWFyUHJlc3MgPSAnY2xlYXItcHJlc3MnO1xuZXhwb3J0IGNvbnN0IGNoaXBSZW1vdmVQcmVzcyA9ICdjaGlwLXJlbW92ZS1wcmVzcyc7XG5leHBvcnQgY29uc3QgdHJhY2tQcmVzcyA9ICd0cmFjay1wcmVzcyc7XG5leHBvcnQgY29uc3QgaW5jcmVtZW50UHJlc3MgPSAnaW5jcmVtZW50LXByZXNzJztcbmV4cG9ydCBjb25zdCBkZWNyZW1lbnRQcmVzcyA9ICdkZWNyZW1lbnQtcHJlc3MnO1xuZXhwb3J0IGNvbnN0IGlucHV0Q2hhbmdlID0gJ2lucHV0LWNoYW5nZSc7XG5leHBvcnQgY29uc3QgaW5wdXRDbGVhciA9ICdpbnB1dC1jbGVhcic7XG5leHBvcnQgY29uc3QgaW5wdXRCbHVyID0gJ2lucHV0LWJsdXInO1xuZXhwb3J0IGNvbnN0IGlucHV0UGFzdGUgPSAnaW5wdXQtcGFzdGUnO1xuZXhwb3J0IGNvbnN0IGlucHV0UHJlc3MgPSAnaW5wdXQtcHJlc3MnO1xuZXhwb3J0IGNvbnN0IGZvY3VzT3V0ID0gJ2ZvY3VzLW91dCc7XG5leHBvcnQgY29uc3QgZXNjYXBlS2V5ID0gJ2VzY2FwZS1rZXknO1xuZXhwb3J0IGNvbnN0IGNsb3NlV2F0Y2hlciA9ICdjbG9zZS13YXRjaGVyJztcbmV4cG9ydCBjb25zdCBsaXN0TmF2aWdhdGlvbiA9ICdsaXN0LW5hdmlnYXRpb24nO1xuZXhwb3J0IGNvbnN0IGtleWJvYXJkID0gJ2tleWJvYXJkJztcbmV4cG9ydCBjb25zdCBwb2ludGVyID0gJ3BvaW50ZXInO1xuZXhwb3J0IGNvbnN0IGRyYWcgPSAnZHJhZyc7XG5leHBvcnQgY29uc3Qgd2hlZWwgPSAnd2hlZWwnO1xuZXhwb3J0IGNvbnN0IHNjcnViID0gJ3NjcnViJztcbmV4cG9ydCBjb25zdCBwb3B1cENsb3NlID0gJ3BvcHVwLWNsb3NlJztcbmV4cG9ydCBjb25zdCBjYW5jZWxPcGVuID0gJ2NhbmNlbC1vcGVuJztcbmV4cG9ydCBjb25zdCBzaWJsaW5nT3BlbiA9ICdzaWJsaW5nLW9wZW4nO1xuZXhwb3J0IGNvbnN0IGRpc2FibGVkID0gJ2Rpc2FibGVkJztcbmV4cG9ydCBjb25zdCBtaXNzaW5nID0gJ21pc3NpbmcnO1xuZXhwb3J0IGNvbnN0IGluaXRpYWwgPSAnaW5pdGlhbCc7XG5leHBvcnQgY29uc3QgaW1wZXJhdGl2ZUFjdGlvbiA9ICdpbXBlcmF0aXZlLWFjdGlvbic7XG5leHBvcnQgY29uc3Qgc3dpcGUgPSAnc3dpcGUnO1xuZXhwb3J0IGNvbnN0IHdpbmRvd1Jlc2l6ZSA9ICd3aW5kb3ctcmVzaXplJzsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VGaWVsZFJvb3RDb250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1yb290LWNvbnRleHQvRmllbGRSb290Q29udGV4dC5tanNcIjtcbmltcG9ydCB7IGdldENvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEgfSBmcm9tIFwiLi4vdXRpbHMvZ2V0Q29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YS5tanNcIjtcbmltcG9ydCB7IHVzZVRyYW5zaXRpb25TdGF0dXMgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3VzZVRyYW5zaXRpb25TdGF0dXMubWpzXCI7XG5pbXBvcnQgeyBqc3ggYXMgX2pzeCB9IGZyb20gXCJyZWFjdC9qc3gtcnVudGltZVwiO1xuLyoqXG4gKiBVc2VkIHRvIGRpc3BsYXkgYSBjdXN0b20gbWVzc2FnZSBiYXNlZCBvbiB0aGUgZmllbGQncyB2YWxpZGl0eS5cbiAqIFJlcXVpcmVzIGBjaGlsZHJlbmAgdG8gYmUgYSBmdW5jdGlvbiB0aGF0IGFjY2VwdHMgZmllbGQgdmFsaWRpdHkgc3RhdGUgYXMgYW4gYXJndW1lbnQuXG4gKlxuICogRG9jdW1lbnRhdGlvbjogW0Jhc2UgVUkgRmllbGRdKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9maWVsZClcbiAqL1xuZXhwb3J0IGNvbnN0IEZpZWxkVmFsaWRpdHkgPSBmdW5jdGlvbiBGaWVsZFZhbGlkaXR5KHByb3BzKSB7XG4gIGNvbnN0IHtcbiAgICBjaGlsZHJlblxuICB9ID0gcHJvcHM7XG4gIGNvbnN0IHtcbiAgICB2YWxpZGl0eURhdGEsXG4gICAgaW52YWxpZFxuICB9ID0gdXNlRmllbGRSb290Q29udGV4dChmYWxzZSk7XG4gIGNvbnN0IGNvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEgPSBSZWFjdC51c2VNZW1vKCgpID0+IGdldENvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEodmFsaWRpdHlEYXRhLCBpbnZhbGlkKSwgW3ZhbGlkaXR5RGF0YSwgaW52YWxpZF0pO1xuICBjb25zdCBpc0ludmFsaWQgPSBjb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhLnN0YXRlLnZhbGlkID09PSBmYWxzZTtcbiAgY29uc3Qge1xuICAgIHRyYW5zaXRpb25TdGF0dXNcbiAgfSA9IHVzZVRyYW5zaXRpb25TdGF0dXMoaXNJbnZhbGlkKTtcblxuICAvLyBgZmllbGRWYWxpZGl0eVN0YXRlYCBpcyBoYW5kZWQgc3RyYWlnaHQgdG8gYSBwdWJsaWMgcmVuZGVyIHByb3AsIHNvIGl0cyBpZGVudGl0eSBpcyBvYnNlcnZhYmxlOlxuICAvLyBjb25zdW1lcnMgY2FuIHBhc3MgaXQgdG8gYSBtZW1vaXplZCBjaGlsZC4gS2VlcCBpdCBzdGFibGUgYWNyb3NzIHVucmVsYXRlZCBmaWVsZC1zdGF0ZSBjaGFuZ2VzXG4gIC8vIChmb2N1cywgZGlydHksIGZpbGxlZCkgc28gdGhvc2UgY2hpbGRyZW4gZG9uJ3QgcmVyZW5kZXIgd2hlbiB0aGUgdmFsaWRpdHkgaXRzZWxmIGlzIHVuY2hhbmdlZC5cbiAgY29uc3QgZmllbGRWYWxpZGl0eVN0YXRlID0gUmVhY3QudXNlTWVtbygoKSA9PiB7XG4gICAgcmV0dXJuIHtcbiAgICAgIC4uLmNvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEsXG4gICAgICB2YWxpZGl0eTogY29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YS5zdGF0ZSxcbiAgICAgIHRyYW5zaXRpb25TdGF0dXNcbiAgICB9O1xuICB9LCBbY29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YSwgdHJhbnNpdGlvblN0YXR1c10pO1xuICByZXR1cm4gLyojX19QVVJFX18qL19qc3goUmVhY3QuRnJhZ21lbnQsIHtcbiAgICBjaGlsZHJlbjogY2hpbGRyZW4oZmllbGRWYWxpZGl0eVN0YXRlKVxuICB9KTtcbn07XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBGaWVsZFZhbGlkaXR5LmRpc3BsYXlOYW1lID0gXCJGaWVsZFZhbGlkaXR5XCI7IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlRmllbGRSb290Q29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtcm9vdC1jb250ZXh0L0ZpZWxkUm9vdENvbnRleHQubWpzXCI7XG5pbXBvcnQgeyBmaWVsZFZhbGlkaXR5TWFwcGluZyB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtY29uc3RhbnRzL2NvbnN0YW50cy5tanNcIjtcbmltcG9ydCB7IHVzZVJlbmRlckVsZW1lbnQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3VzZVJlbmRlckVsZW1lbnQubWpzXCI7XG5pbXBvcnQgeyBGaWVsZEl0ZW1Db250ZXh0IH0gZnJvbSBcIi4vRmllbGRJdGVtQ29udGV4dC5tanNcIjtcbmltcG9ydCB7IExhYmVsYWJsZVByb3ZpZGVyIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9sYWJlbGFibGUtcHJvdmlkZXIvaW5kZXgubWpzXCI7XG5cbi8qKlxuICogR3JvdXBzIGluZGl2aWR1YWwgaXRlbXMgaW4gYSBjaGVja2JveCBncm91cCBvciByYWRpbyBncm91cCB3aXRoIGEgbGFiZWwgYW5kIGRlc2NyaXB0aW9uLlxuICogUmVuZGVycyBhIGA8ZGl2PmAgZWxlbWVudC5cbiAqXG4gKiBEb2N1bWVudGF0aW9uOiBbQmFzZSBVSSBGaWVsZF0oaHR0cHM6Ly9iYXNlLXVpLmNvbS9yZWFjdC9jb21wb25lbnRzL2ZpZWxkKVxuICovXG5pbXBvcnQgeyBqc3ggYXMgX2pzeCB9IGZyb20gXCJyZWFjdC9qc3gtcnVudGltZVwiO1xuZXhwb3J0IGNvbnN0IEZpZWxkSXRlbSA9IC8qI19fUFVSRV9fKi9SZWFjdC5mb3J3YXJkUmVmKGZ1bmN0aW9uIEZpZWxkSXRlbShjb21wb25lbnRQcm9wcywgZm9yd2FyZGVkUmVmKSB7XG4gIGNvbnN0IHtcbiAgICByZW5kZXIsXG4gICAgY2xhc3NOYW1lLFxuICAgIHN0eWxlLFxuICAgIGRpc2FibGVkOiBkaXNhYmxlZFByb3AgPSBmYWxzZSxcbiAgICAuLi5lbGVtZW50UHJvcHNcbiAgfSA9IGNvbXBvbmVudFByb3BzO1xuICBjb25zdCB7XG4gICAgc3RhdGU6IGZpZWxkU3RhdGUsXG4gICAgZGlzYWJsZWQ6IHJvb3REaXNhYmxlZFxuICB9ID0gdXNlRmllbGRSb290Q29udGV4dChmYWxzZSk7XG4gIGNvbnN0IGRpc2FibGVkID0gcm9vdERpc2FibGVkIHx8IGRpc2FibGVkUHJvcDtcbiAgY29uc3Qgc3RhdGUgPSB7XG4gICAgLi4uZmllbGRTdGF0ZSxcbiAgICBkaXNhYmxlZFxuICB9O1xuICBjb25zdCBmaWVsZEl0ZW1Db250ZXh0ID0gUmVhY3QudXNlTWVtbygoKSA9PiAoe1xuICAgIGRpc2FibGVkXG4gIH0pLCBbZGlzYWJsZWRdKTtcbiAgY29uc3QgZWxlbWVudCA9IHVzZVJlbmRlckVsZW1lbnQoJ2RpdicsIGNvbXBvbmVudFByb3BzLCB7XG4gICAgcmVmOiBmb3J3YXJkZWRSZWYsXG4gICAgc3RhdGUsXG4gICAgcHJvcHM6IGVsZW1lbnRQcm9wcyxcbiAgICBzdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nOiBmaWVsZFZhbGlkaXR5TWFwcGluZ1xuICB9KTtcbiAgcmV0dXJuIC8qI19fUFVSRV9fKi9fanN4KExhYmVsYWJsZVByb3ZpZGVyLCB7XG4gICAgY2hpbGRyZW46IC8qI19fUFVSRV9fKi9fanN4KEZpZWxkSXRlbUNvbnRleHQuUHJvdmlkZXIsIHtcbiAgICAgIHZhbHVlOiBmaWVsZEl0ZW1Db250ZXh0LFxuICAgICAgY2hpbGRyZW46IGVsZW1lbnRcbiAgICB9KVxuICB9KTtcbn0pO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgRmllbGRJdGVtLmRpc3BsYXlOYW1lID0gXCJGaWVsZEl0ZW1cIjsiLCAiaW1wb3J0IHsgSW5wdXQgYXMgSW5wdXRQcmltaXRpdmUgfSBmcm9tIFwiQGJhc2UtdWkvcmVhY3QvaW5wdXRcIjtcbmltcG9ydCB7IGZvcndhcmRSZWYgfSBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IGNuIH0gZnJvbSBcIi4uLy4uL3V0aWxzL2NuXCI7XG5cbmNvbnN0IGlucHV0Q2xhc3NOYW1lID1cbiAgXCJ3LWZ1bGwgbWluLXctMCBtaW4taC1bNDJweF0gcm91bmRlZC1zbSBib3JkZXIgYm9yZGVyLWlucHV0IGJnLXN1cmZhY2UtcmFpc2VkIHB4LTMgcHktMiB0ZXh0LXVpLXNtIGxlYWRpbmctcmVsYXhlZCBmb250LW5vcm1hbCB0ZXh0LWZvcmVncm91bmQgb3V0bGluZS1ub25lIHBsYWNlaG9sZGVyOnRleHQtbXV0ZWQtZm9yZWdyb3VuZCBmb2N1cy12aXNpYmxlOmJvcmRlci1wcmltYXJ5IGRpc2FibGVkOmN1cnNvci1ub3QtYWxsb3dlZCBkaXNhYmxlZDpvcGFjaXR5LTU1IG1heC1bOTAwcHhdOnRleHQtWzE2cHhdXCI7XG5cbmNvbnN0IElucHV0ID0gZm9yd2FyZFJlZjxIVE1MSW5wdXRFbGVtZW50LCBJbnB1dFByaW1pdGl2ZS5Qcm9wcz4oZnVuY3Rpb24gSW5wdXQoXG4gIHsgY2xhc3NOYW1lLCB0eXBlLCAuLi5wcm9wcyB9LFxuICByZWYsXG4pIHtcbiAgcmV0dXJuIChcbiAgICA8SW5wdXRQcmltaXRpdmVcbiAgICAgIHJlZj17cmVmfVxuICAgICAgdHlwZT17dHlwZX1cbiAgICAgIGRhdGEtc2xvdD1cImlucHV0XCJcbiAgICAgIGNsYXNzTmFtZT17KHN0YXRlKSA9PlxuICAgICAgICBjbihcbiAgICAgICAgICBpbnB1dENsYXNzTmFtZSxcbiAgICAgICAgICB0eXBlb2YgY2xhc3NOYW1lID09PSBcImZ1bmN0aW9uXCIgPyBjbGFzc05hbWUoc3RhdGUpIDogY2xhc3NOYW1lLFxuICAgICAgICApXG4gICAgICB9XG4gICAgICB7Li4ucHJvcHN9XG4gICAgLz5cbiAgKTtcbn0pO1xuXG5leHBvcnQgeyBJbnB1dCwgaW5wdXRDbGFzc05hbWUgfTtcbiIsICJpbXBvcnQgdHlwZSB7IFJlYWN0Tm9kZSB9IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHsgY24gfSBmcm9tIFwiLi4vLi4vdXRpbHMvY25cIjtcblxuZXhwb3J0IGNvbnN0IGVycm9yU3RhdGVDbGFzc05hbWUgPVxuICBcInJvdW5kZWQtc20gYm9yZGVyIGJvcmRlci1kZXN0cnVjdGl2ZS1ib3JkZXIgYmctZGVzdHJ1Y3RpdmUtc29mdCBweC0zLjUgcHktMyB0ZXh0LVsxMnB4XSBsZWFkaW5nLXJlbGF4ZWQgdGV4dC1kZXN0cnVjdGl2ZVwiO1xuXG5leHBvcnQgZnVuY3Rpb24gRXJyb3JTdGF0ZSh7XG4gIGNoaWxkcmVuLFxuICBjbGFzc05hbWUsXG59OiB7XG4gIGNoaWxkcmVuOiBSZWFjdE5vZGU7XG4gIGNsYXNzTmFtZT86IHN0cmluZztcbn0pIHtcbiAgcmV0dXJuIChcbiAgICA8ZGl2IHJvbGU9XCJhbGVydFwiIGNsYXNzTmFtZT17Y24oZXJyb3JTdGF0ZUNsYXNzTmFtZSwgY2xhc3NOYW1lKX0+XG4gICAgICB7Y2hpbGRyZW59XG4gICAgPC9kaXY+XG4gICk7XG59XG4iLCAiaW1wb3J0IHtcbiAgYnV0dG9uVmFyaWFudHMsXG4gIGNuLFxuICBlcnJvclN0YXRlQ2xhc3NOYW1lLFxuICBpbnB1dENsYXNzTmFtZSxcbiAgc3RhdHVzQmFkZ2VDbGFzcyxcbn0gZnJvbSBcIkBydWtoL2Rlc2lnbi1zeXN0ZW1cIjtcblxuZXhwb3J0IGNvbnN0IGN3RXllYnJvd0NsYXNzID1cbiAgXCJjdy1leWVicm93IGJsb2NrIHRleHQtcHJpbWFyeSB1cHBlcmNhc2UgdHJhY2tpbmctWzAuMTRlbV0gdGV4dC1bMTBweF0gZm9udC1ib2xkXCI7XG5cbmV4cG9ydCBjb25zdCBjd1ByaW1hcnlCdG5DbGFzcyA9IGNuKFxuICBidXR0b25WYXJpYW50cyh7IHZhcmlhbnQ6IFwiZGVmYXVsdFwiLCBzaXplOiBcImxnXCIgfSksXG4gIFwiY3ctcHJpbWFyeSBib3JkZXItMCBuby11bmRlcmxpbmVcIixcbik7XG5cbmV4cG9ydCBjb25zdCBjd1ByaW1hcnlDb21wYWN0Q2xhc3MgPSBjbihcbiAgYnV0dG9uVmFyaWFudHMoeyB2YXJpYW50OiBcImRlZmF1bHRcIiwgc2l6ZTogXCJkZWZhdWx0XCIgfSksXG4gIFwiY3ctcHJpbWFyeSBtaW4taC1bNDJweF0gdy1hdXRvIHNocmluay0wIG5vLXVuZGVybGluZVwiLFxuKTtcblxuZXhwb3J0IGNvbnN0IGN3U2Vjb25kYXJ5QnRuQ2xhc3MgPSBjbihcbiAgYnV0dG9uVmFyaWFudHMoeyB2YXJpYW50OiBcInNlY29uZGFyeVwiLCBzaXplOiBcImNvbXBhY3RcIiB9KSxcbiAgXCJjdy1zZWNvbmRhcnkgdy1hdXRvIHNocmluay0wIHJvdW5kZWQtc20gYm9yZGVyLWJvcmRlci1zdHJvbmcgdGV4dC1wcmltYXJ5IG5vLXVuZGVybGluZSBob3ZlcjpiZy1wcmltYXJ5LXNvZnRcIixcbik7XG5cbmV4cG9ydCBjb25zdCBjd1RleHRCdG5DbGFzcyA9IGNuKFxuICBidXR0b25WYXJpYW50cyh7IHZhcmlhbnQ6IFwibGlua1wiLCBzaXplOiBcImRlZmF1bHRcIiB9KSxcbiAgXCJjdy10ZXh0LWJ1dHRvbiBtaW4taC0wIHB4LTAgcHktMSBmb250LW1lZGl1bSBoLWF1dG8ganVzdGlmeS1zdGFydCB0ZXh0LWxlZnQgdGV4dC1bMTJweF1cIixcbik7XG5cbmV4cG9ydCBjb25zdCBjd0Vycm9yQ2xhc3MgPSBjbihcImN3LWVycm9yIG0tMFwiLCBlcnJvclN0YXRlQ2xhc3NOYW1lKTtcblxuZXhwb3J0IGNvbnN0IGN3Tm90aWNlQ2xhc3MgPVxuICBcImN3LW5vdGljZSBtLTAgcm91bmRlZC1bOXB4XSBiZy1wcmltYXJ5LXNvZnQgcHgtMy41IHB5LTMgdGV4dC1bMTJweF0gbGVhZGluZy1yZWxheGVkIHRleHQtcHJpbWFyeVwiO1xuXG5leHBvcnQgY29uc3QgY3dGaW5lcHJpbnRDbGFzcyA9XG4gIFwiY3ctZmluZXByaW50IG0tMCB0ZXh0LVsxMXB4XSBsZWFkaW5nLXJlbGF4ZWQgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI7XG5cbmV4cG9ydCBjb25zdCBjd011dGVkQ2xhc3MgPVxuICBcInJ1a2gtbXV0ZWQgbS0wIHRleHQtWzExcHhdIGxlYWRpbmctcmVsYXhlZCB0ZXh0LW11dGVkLWZvcmVncm91bmRcIjtcblxuZXhwb3J0IGNvbnN0IGN3RmllbGRMYWJlbENsYXNzID1cbiAgXCJncmlkIGdhcC0yIHRleHQtWzEycHhdIGZvbnQtc2VtaWJvbGQgdGV4dC1mb3JlZ3JvdW5kXCI7XG5cbmV4cG9ydCBjb25zdCBjd0lucHV0Q2xhc3MgPSBpbnB1dENsYXNzTmFtZTtcblxuZXhwb3J0IGNvbnN0IGN3VGV4dGFyZWFDbGFzcyA9IGNuKGlucHV0Q2xhc3NOYW1lLCBcIm1pbi1oLVs4MHB4XSByZXNpemUteVwiKTtcblxuZXhwb3J0IGNvbnN0IGN3Q2FyZENsYXNzID1cbiAgXCJjdy1jYXJkIHJvdW5kZWQtMnhsIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcC02IHRleHQtZm9yZWdyb3VuZCBzaGFkb3ctc20gbWF4LVs5MDBweF06cC01XCI7XG5cbmV4cG9ydCBjb25zdCBjd0NvbXBvc2VDbGFzcyA9XG4gIFwiY3ctY29tcG9zZSBtaW4tdy0wIHJvdW5kZWQtMnhsIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcC02IHRleHQtZm9yZWdyb3VuZCBzaGFkb3ctc20gbWF4LVs5MDBweF06cC01XCI7XG5cbmV4cG9ydCBjb25zdCBjd0FnZW50UnVuQ2xhc3MgPVxuICBcImN3LWFnZW50LXJ1biByb3VuZGVkLVsxNHB4XSBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1jYXJkIHAtNSB0ZXh0LWZvcmVncm91bmQgc2hhZG93LXNtIG1heC1bNjgwcHhdOnAtNFwiO1xuXG5leHBvcnQgY29uc3QgY3dFbXB0eUNsYXNzID1cbiAgXCJjdy1lbXB0eSBmbGV4IG1pbi1oLVszNDBweF0gZmxleC1jb2wgaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHJvdW5kZWQtMnhsIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcC04IHRleHQtY2VudGVyIG1heC1bNjgwcHhdOm1pbi1oLVsyNjBweF0gbWF4LVs2ODBweF06cC02XCI7XG5cbmV4cG9ydCBjb25zdCBjd0xheW91dENsYXNzID1cbiAgXCJjdy1sYXlvdXQgZ3JpZCBncmlkLWNvbHMtW21pbm1heCgyODBweCwuOWZyKV9taW5tYXgoMCwxLjI1ZnIpXSBpdGVtcy1zdGFydCBnYXAtNSBtYXgtWzY4MHB4XTpncmlkLWNvbHMtMVwiO1xuXG5leHBvcnQgY29uc3QgY3dGaWVsZHNldENsYXNzID1cbiAgXCJjdy1hZ2VudC1maWxlcyBtLTAgZ3JpZCBnYXAtMiByb3VuZGVkLVsxMHB4XSBib3JkZXIgYm9yZGVyLWJvcmRlciBwLTMgdGV4dC1bMTJweF0gdGV4dC1mb3JlZ3JvdW5kXCI7XG5cbmV4cG9ydCBjb25zdCBjd0FjdGlvbkRldGFpbHNDbGFzcyA9XG4gIFwiY3ctYWN0aW9uLWRldGFpbHMgbS0wIGdyaWQgZ3JpZC1jb2xzLVs5NXB4X21pbm1heCgwLDFmcildIGdhcC14LTQgZ2FwLXktMi41IHRleHQtWzEycHhdIGxlYWRpbmctcmVsYXhlZCBtYXgtWzY4MHB4XTpncmlkLWNvbHMtWzc1cHhfbWlubWF4KDAsMWZyKV1cIjtcblxuZXhwb3J0IGNvbnN0IGN3RGVzaWduZWRQYWdlQ2xhc3MgPVxuICBcInJ1a2gtZGVzaWduZWQtcGFnZSBteC1hdXRvIHctZnVsbCBtYXgtdy1bMTI0MHB4XSBweC1bNTBweF0gcHktWzQycHhdIHRleHQtZm9yZWdyb3VuZCBtYXgtWzkwMHB4XTpweC01IG1heC1bOTAwcHhdOnB5LTZcIjtcblxuZXhwb3J0IGNvbnN0IGN3UGFnZUhlYWRpbmdDbGFzcyA9XG4gIFwicnVraC1wYWdlLWhlYWRpbmcgbWItOCBmbGV4IGl0ZW1zLXN0YXJ0IGp1c3RpZnktYmV0d2VlbiBnYXAtNSBtYXgtWzkwMHB4XTptYi02IG1heC1bOTAwcHhdOmZsZXgtY29sIG1heC1bOTAwcHhdOmdhcC00XCI7XG5cbmV4cG9ydCBjb25zdCBjd1Byb2plY3RDYXJkQ2xhc3MgPVxuICBcInJ1a2gtcHJvamVjdC1jYXJkIGZsZXggbWluLXctMCBtaW4taC1bMTMycHhdIGZsZXgtY29sIGl0ZW1zLXN0YXJ0IHJvdW5kZWQtWzE0cHhdIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcC00IHRleHQtbGVmdCB0ZXh0LWZvcmVncm91bmQgY3Vyc29yLXBvaW50ZXIgdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMTUwIGhvdmVyOi10cmFuc2xhdGUteS0wLjUgaG92ZXI6Ym9yZGVyLWJvcmRlci1zdHJvbmcgaG92ZXI6Ymctc3VyZmFjZS1yYWlzZWRcIjtcblxuZXhwb3J0IGNvbnN0IGN3SGlzdG9yeUxpc3RDbGFzcyA9XG4gIFwibS0wIGxpc3Qtbm9uZSBvdmVyZmxvdy1oaWRkZW4gcm91bmRlZC1bMTBweF0gYm9yZGVyIGJvcmRlci1ib3JkZXIgcC0wXCI7XG5cbmV4cG9ydCBjb25zdCBjd0hpc3RvcnlJdGVtQnRuQ2xhc3MgPVxuICBcImZsZXggdy1mdWxsIGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gZ2FwLTUgYm9yZGVyLTAgYmctc3VyZmFjZS1yYWlzZWQgcC00IHRleHQtbGVmdCBjdXJzb3ItcG9pbnRlciBob3ZlcjpiZy1tdXRlZCBhcmlhLVtwcmVzc2VkPXRydWVdOmJnLXByaW1hcnktc29mdFwiO1xuXG5leHBvcnQgZnVuY3Rpb24gY3dTdGF0dXNDbGFzcyhzdGF0ZT86IHN0cmluZyk6IHN0cmluZyB7XG4gIHJldHVybiBjbihcImN3LXN0YXR1c1wiLCBzdGF0dXNCYWRnZUNsYXNzKHN0YXRlKSk7XG59XG5cbmV4cG9ydCBjb25zdCBmbHlDb2RlQnRuQ2xhc3MgPVxuICBcImlubGluZS1mbGV4IG1pbi1oLVszMHB4XSBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgcm91bmRlZC1sZyBib3JkZXIgYm9yZGVyLWNvZGUtYm9yZGVyIGJnLWNvZGUtcGFuZWwgcHgtMi41IHB5LTEuNSB0ZXh0LVsxMXB4XSBmb250LXNlbWlib2xkIHRleHQtY29kZS10ZXh0IGN1cnNvci1wb2ludGVyIHRyYW5zaXRpb24tY29sb3JzIGhvdmVyOmJnLWNvZGUtc3VyZmFjZSBkaXNhYmxlZDpvcGFjaXR5LTQ1IGRpc2FibGVkOmN1cnNvci1ub3QtYWxsb3dlZFwiO1xuXG5leHBvcnQgY29uc3QgZmx5VG9wQnRuQ2xhc3MgPVxuICBcImlubGluZS1mbGV4IG1pbi1oLVszMnB4XSBzaHJpbmstMCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgcm91bmRlZC1sZyBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1jYXJkIHB4LTIuNSB0ZXh0LVsxMHB4XSBmb250LXNlbWlib2xkIHRleHQtZm9yZWdyb3VuZCBjdXJzb3ItcG9pbnRlciB0cmFuc2l0aW9uLWNvbG9ycyBob3ZlcjpiZy1tdXRlZCBkaXNhYmxlZDpvcGFjaXR5LTQ1IGRpc2FibGVkOmN1cnNvci1ub3QtYWxsb3dlZFwiO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7OztBQUFBLE9BQU8sWUFBWTtBQUNuQixPQUFPLFVBQVU7QUFFakIsU0FBUyxLQUFLLGNBQXNDOzs7QUNIcEQ7QUFBQSxFQUNFLGFBQUFBO0FBQUEsRUFDQSxVQUFBQztBQUFBLEVBQ0EsWUFBQUM7QUFBQSxPQUdLOzs7QUM0Q0M7QUFsRFIsSUFBTSxZQUFzQztBQUFBLEVBQzFDLE1BQU0sQ0FBQyxzQkFBc0I7QUFBQSxFQUM3QixRQUFRLENBQUMsaUJBQWlCLFdBQVcsU0FBUztBQUFBLEVBQzlDLFFBQVEsQ0FBQyxtREFBbUQsWUFBWTtBQUFBLEVBQ3hFLE1BQU0sQ0FBQyxlQUFlLGlCQUFpQixnQkFBZ0IsZ0JBQWdCO0FBQUEsRUFDdkUsT0FBTyxDQUFDLHlDQUF5QyxhQUFhO0FBQUEsRUFDOUQsTUFBTSxDQUFDLFdBQVcsWUFBWSxVQUFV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QUt4RCxhQUFhLENBQUM7UUFBRSxhQUFhLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3hELGFBQWEsQ0FBQztRQUFFLGFBQWEsd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLeEQsYUFBYSxDQUFDO1FBQUUsYUFBYSx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUt4RCxjQUFjLENBQUM7UUFBRSxjQUFjLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BSzFELGNBQWMsQ0FBQztRQUFFLGNBQWMsd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLMUQsYUFBYSxDQUFDO1FBQUUsYUFBYSx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUt4RCxhQUFhLENBQUM7UUFBRSxhQUFhLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3hELGFBQWEsQ0FBQztRQUFFLGFBQWEsd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLeEQsYUFBYSxDQUFDO1FBQUUsYUFBYSx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUt4RCxZQUFZLENBQUM7UUFBRSxZQUFZLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3RELGFBQWEsQ0FBQztRQUFFLGFBQWEsd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLeEQsYUFBYSxDQUFDO1FBQUUsYUFBYSx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUt4RCxhQUFhLENBQUM7UUFBRSxhQUFhLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3hELGFBQWEsQ0FBQztRQUFFLGFBQWEsd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLeEQsY0FBYyxDQUFDO1FBQUUsY0FBYyx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUsxRCxjQUFjLENBQUM7UUFBRSxjQUFjLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BSzFELGFBQWEsQ0FBQztRQUFFLGFBQWEsd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLeEQsYUFBYSxDQUFDO1FBQUUsYUFBYSx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUt4RCxhQUFhLENBQUM7UUFBRSxhQUFhLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3hELGFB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S0FBSyxNQUFNLE9BQU87QUFBQSxNQUNqQztBQUFBLFFBQ0U7QUFBQSxRQUNBLE1BQU07QUFBQSxRQUNOLFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxNQUNaO0FBQUEsSUFDRixDQUFDO0FBQ0QsV0FBTztBQUFBLE1BQ0wsS0FBSyxLQUNGLGNBQWMsR0FBRyxFQUNqQixLQUFLLENBQUMsU0FBUyxLQUFLLFNBQVMsU0FBUyxhQUFhLEtBQUssQ0FBQztBQUFBLElBQzlEO0FBQUEsRUFDRixDQUFDO0FBQ0gsQ0FBQztBQUVELEtBQUsseURBQXlELFlBQVk7QUFDeEUsUUFBTSxNQUFNLE9BQU8sU0FBUztBQUMxQixVQUFNLE9BQU8sWUFBWSxLQUFLLE1BQU0sbUJBQW1CO0FBQ3ZELFVBQU0sSUFBSSxZQUFZLEtBQUssTUFBTSxRQUFRLENBQUM7QUFDMUMsVUFBTSxXQUFXLEtBQUssS0FDbkIsZUFBZSxFQUFFLE1BQU0sTUFBTSxDQUFDLEVBQzlCLEtBQUssQ0FBQyxTQUFTLEtBQUssU0FBUyxTQUFTLE9BQU8sQ0FBQztBQUNqRCxXQUFPLEdBQUcsUUFBUTtBQUNsQixVQUFNLElBQUksWUFBWSxTQUFVLE1BQU0sUUFBUSxDQUFDO0FBQy9DLFdBQU87QUFBQSxNQUNMLEtBQUssS0FBSyxZQUFZLEVBQUUsY0FBYyxzQkFBc0IsQ0FBQyxFQUFFLE1BQzVEO0FBQUEsTUFDSDtBQUFBLElBQ0Y7QUFBQSxFQUNGLENBQUM7QUFDSCxDQUFDOyIsCiAgIm5hbWVzIjogWyJ1c2VFZmZlY3QiLCAidXNlUmVmIiwgInVzZVN0YXRlIiwgInVzZVJlZiIsICJSZWFjdCIsICJSZWFjdCIsICJSZWFjdCIsICJtZXNzYWdlIiwgIlJlYWN0IiwgInJlc3VsdCIsICJmb3JtYXRFcnJvck1lc3NhZ2UiLCAiUmVhY3QiLCAiUmVhY3QiLCAiZGlzYWJsZWQiLCAiZGlzYWJsZWQiLCAibWVzc2FnZSIsICJSZWFjdCIsICJSZWFjdCIsICJSZWFjdCIsICJzdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nIiwgIkJ1dHRvbiIsICJkaXNhYmxlZCIsICJwYXJhbSIsICJmb3J3YXJkUmVmIiwgInVwZGF0ZSIsICJqc3giLCAiQnV0dG9uIiwgImZvcndhcmRSZWYiLCAiZGlzYWJsZWQiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiTGFiZWxhYmxlUHJvdmlkZXIiLCAic291cmNlIiwgIlJlYWN0IiwgIlJlYWN0IiwgIlJlYWN0IiwgImludmFsaWQiLCAiaW52YWxpZCIsICJlbGVtZW50IiwgIm1lc3NhZ2UiLCAiZGlzYWJsZWQiLCAiUmVhY3QiLCAiaW52YWxpZCIsICJzb3VyY2UiLCAiX2pzeCIsICJGaWVsZFJvb3RJbm5lciIsICJkaXNhYmxlZCIsICJpbnZhbGlkIiwgInZhbGlkIiwgIkZpZWxkUm9vdCIsICJSZWFjdCIsICJSZWFjdCIsICJGaWVsZExhYmVsIiwgIm1lc3NhZ2UiLCAiUmVhY3QiLCAiUmVhY3QiLCAiRU1QVFkiLCAidGltZXN0YW1wIiwgIkVNUFRZIiwgIlJlYWN0IiwgIl9qc3giLCAiRmllbGRFcnJvciIsICJlcnJvciIsICJtZXNzYWdlIiwgIlJlYWN0IiwgIkZpZWxkRGVzY3JpcHRpb24iLCAiUmVhY3QiLCAiZGlzYWJsZWQiLCAic291cmNlIiwgIlJlYWN0IiwgIkZpZWxkQ29udHJvbCIsICJkaXNhYmxlZCIsICJ2YWx1ZSIsICJSZWFjdCIsICJfanN4IiwgIkZpZWxkVmFsaWRpdHkiLCAiaW52YWxpZCIsICJSZWFjdCIsICJfanN4IiwgIkZpZWxkSXRlbSIsICJkaXNhYmxlZCIsICJfanN4IiwgIklucHV0IiwgImZvcndhcmRSZWYiLCAianN4IiwgIklucHV0IiwgImZvcndhcmRSZWYiLCAianN4IiwgIkZyYWdtZW50IiwgImpzeCIsICJ0aW1lc3RhbXAiLCAicHJvamVjdCIsICJlcnJvciIsICJ1c2VSZWYiLCAibGluayIsICJCdXR0b24iLCAic291cmNlIiwgIkZyYWdtZW50IiwgImpzeCIsICJqc3hzIiwgImVycm9yIiwgInVzZVN0YXRlIiwgInByb2plY3QiLCAidXNlUmVmIiwgInVzZUVmZmVjdCIsICJCdXR0b24iLCAianN4Il0KfQo=
