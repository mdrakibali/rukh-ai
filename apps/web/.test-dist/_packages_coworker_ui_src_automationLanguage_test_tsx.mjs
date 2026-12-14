var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../../packages/coworker-ui/src/automationLanguage.test.tsx
import assert from "node:assert/strict";
import test from "node:test";
import {
  act,
  create
} from "react-test-renderer";

// ../../packages/coworker-ui/src/AutomationWorkspace.tsx
import { useEffect as useEffect6, useMemo as useMemo7, useRef as useRef12, useState as useState6 } from "react";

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
import { jsx } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx(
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
  const registerControlId = useStableCallback((source, nextId) => {
    const registrations = registrationsRef.current;
    if (nextId === void 0) {
      registrations.delete(source);
    } else {
      registrations.set(source, nextId);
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
  const register = useStableCallback((source, registration) => {
    if (!registration) {
      if (activeFieldControlSourceRef.current === source) {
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
    if (previousSource && previousSource !== source) {
      change(void 0, true);
    }
    activeFieldControlSourceRef.current = source;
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
  const [mounted2, setMounted] = React26.useState(open && !animateInitialOpen);
  if (open && !mounted2) {
    setMounted(true);
    setTransitionStatus("starting");
  }
  if (!open && mounted2 && transitionStatus !== "ending" && !deferEndingState) {
    setTransitionStatus("ending");
  }
  if (!open && !mounted2 && transitionStatus === "ending") {
    setTransitionStatus(void 0);
  }
  useIsoLayoutEffect(() => {
    if (!open && mounted2 && transitionStatus !== "ending" && deferEndingState) {
      const frame = AnimationFrame.request(() => {
        setTransitionStatus("ending");
      });
      return () => {
        AnimationFrame.cancel(frame);
      };
    }
    return void 0;
  }, [open, mounted2, transitionStatus, deferEndingState]);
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
    if (open && mounted2 && transitionStatus !== "idle") {
      setTransitionStatus("starting");
    }
    const frame = AnimationFrame.request(() => {
      setTransitionStatus("idle");
    });
    return () => {
      AnimationFrame.cancel(frame);
    };
  }, [enableIdleState, open, mounted2, transitionStatus]);
  return {
    mounted: mounted2,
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
    mounted: mounted2,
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
    enabled: mounted2
  });
  if (!mounted2) {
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
    const source = sourceRef.current;
    if (!enabled) {
      registerFieldControl(source, void 0);
      return;
    }
    const registration = {
      controlRef,
      getValue: getFormValueOverride,
      id,
      name,
      value
    };
    registerFieldControl(source, registration);
  }, [controlRef, enabled, getFormValueOverride, id, name, registerFieldControl, sourceRef, value]);
  useIsoLayoutEffect(() => {
    const source = sourceRef.current;
    return () => {
      registerFieldControl(source, void 0);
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
import { jsx as jsx2 } from "react/jsx-runtime";
var inputClassName = "w-full min-w-0 min-h-[42px] rounded-sm border border-input bg-surface-raised px-3 py-2 text-ui-sm leading-relaxed font-normal text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-55 max-[900px]:text-[16px]";
var Input3 = forwardRef10(function Input4({ className, type, ...props }, ref) {
  return /* @__PURE__ */ jsx2(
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
import { jsx as jsx3 } from "react/jsx-runtime";
var errorStateClassName = "rounded-sm border border-destructive-border bg-destructive-soft px-3.5 py-3 text-[12px] leading-relaxed text-destructive";

// ../../packages/coworker-ui/src/uiClasses.ts
var cwEyebrowClass = "cw-eyebrow block text-primary uppercase tracking-[0.14em] text-[10px] font-bold";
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
var cwFineprintClass = "cw-fineprint m-0 text-[11px] leading-relaxed text-muted-foreground";
var cwFieldLabelClass = "grid gap-2 text-[12px] font-semibold text-foreground";
var cwInputClass = inputClassName;
var cwTextareaClass = cn(inputClassName, "min-h-[80px] resize-y");
var cwComposeClass = "cw-compose min-w-0 rounded-2xl border border-border bg-card p-6 text-foreground shadow-sm max-[900px]:p-5";
var cwAgentRunClass = "cw-agent-run rounded-[14px] border border-border bg-card p-5 text-foreground shadow-sm max-[680px]:p-4";
var cwEmptyClass = "cw-empty flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center max-[680px]:min-h-[260px] max-[680px]:p-6";
var cwLayoutClass = "cw-layout grid grid-cols-[minmax(280px,.9fr)_minmax(0,1.25fr)] items-start gap-5 max-[680px]:grid-cols-1";
var cwFieldsetClass = "cw-agent-files m-0 grid gap-2 rounded-[10px] border border-border p-3 text-[12px] text-foreground";
var cwHistoryListClass = "m-0 list-none overflow-hidden rounded-[10px] border border-border p-0";
var cwHistoryItemBtnClass = "flex w-full items-center justify-between gap-5 border-0 bg-surface-raised p-4 text-left cursor-pointer hover:bg-muted aria-[pressed=true]:bg-primary-soft";

// ../../packages/coworker-ui/src/OutputLanguagePicker.tsx
import { Fragment as Fragment2, jsx as jsx4, jsxs } from "react/jsx-runtime";
var outputLanguages = [
  ["auto", "Same as source"],
  ["en", "English"],
  ["bn", "\u09AC\u09BE\u0982\u09B2\u09BE \xB7 Bangla"],
  ["hi", "\u0939\u093F\u0928\u094D\u0926\u0940 \xB7 Hindi"],
  ["ar", "\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \xB7 Arabic"],
  ["es", "Espa\xF1ol \xB7 Spanish"],
  ["fr", "Fran\xE7ais \xB7 French"],
  ["de", "Deutsch \xB7 German"],
  ["pt", "Portugu\xEAs \xB7 Portuguese"],
  ["ur", "\u0627\u0631\u062F\u0648 \xB7 Urdu"],
  ["zh", "\u4E2D\u6587 \xB7 Chinese"],
  ["ja", "\u65E5\u672C\u8A9E \xB7 Japanese"],
  ["ko", "\uD55C\uAD6D\uC5B4 \xB7 Korean"],
  ["it", "Italiano \xB7 Italian"],
  ["ru", "\u0420\u0443\u0441\u0441\u043A\u0438\u0439 \xB7 Russian"],
  ["id", "Bahasa Indonesia"],
  ["tr", "T\xFCrk\xE7e \xB7 Turkish"],
  ["vi", "Ti\u1EBFng Vi\u1EC7t \xB7 Vietnamese"],
  ["ta", "\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD \xB7 Tamil"],
  ["te", "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41 \xB7 Telugu"],
  ["mr", "\u092E\u0930\u093E\u0920\u0940 \xB7 Marathi"],
  ["ne", "\u0928\u0947\u092A\u093E\u0932\u0940 \xB7 Nepali"],
  ["fa", "\u0641\u0627\u0631\u0633\u06CC \xB7 Persian"],
  ["he", "\u05E2\u05D1\u05E8\u05D9\u05EA \xB7 Hebrew"],
  ["th", "\u0E44\u0E17\u0E22 \xB7 Thai"],
  ["ms", "Bahasa Melayu"],
  ["nl", "Nederlands \xB7 Dutch"],
  ["pl", "Polski \xB7 Polish"],
  ["uk", "\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430 \xB7 Ukrainian"],
  ["sv", "Svenska \xB7 Swedish"],
  ["sw", "Kiswahili \xB7 Swahili"],
  ["fil", "Filipino"]
];
var customLanguagePattern = "[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*";
var customLanguageTag = new RegExp(`^${customLanguagePattern}$`);
function validCustomLanguageTag(tag) {
  return tag.length <= 35 && customLanguageTag.test(tag);
}
function OutputLanguagePicker({
  choice,
  customTag,
  onChoice,
  onCustomTag,
  disabled: disabled2
}) {
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsxs("label", { className: cwFieldLabelClass, children: [
      "Output language",
      /* @__PURE__ */ jsxs(
        "select",
        {
          className: cwInputClass,
          value: choice,
          disabled: disabled2,
          onChange: (event) => onChoice(event.target.value),
          children: [
            outputLanguages.map(([code, label]) => /* @__PURE__ */ jsx4("option", { value: code, children: label }, code)),
            /* @__PURE__ */ jsx4("option", { value: "custom", children: "Another language" })
          ]
        }
      )
    ] }),
    choice === "custom" && /* @__PURE__ */ jsxs("label", { className: cwFieldLabelClass, children: [
      "Language code",
      /* @__PURE__ */ jsx4(
        "input",
        {
          className: cwInputClass,
          value: customTag,
          disabled: disabled2,
          onChange: (event) => onCustomTag(event.target.value),
          placeholder: "For example, en-GB or si",
          pattern: customLanguagePattern,
          maxLength: 35,
          required: true
        }
      )
    ] })
  ] });
}

// ../../packages/coworker-ui/src/features/automations/AutomationNotifications.tsx
import { Fragment as Fragment3, jsx as jsx5, jsxs as jsxs2 } from "react/jsx-runtime";
function AutomationNotifications({
  notificationPreferences,
  browserPushDeviceActive,
  browserPushConfig,
  busy,
  saveNotificationPreference,
  setBrowserPush,
  groupNotices,
  setGroupNotices,
  digests,
  notifications,
  markRead,
  markDigestRead
}) {
  return /* @__PURE__ */ jsxs2(Fragment3, { children: [
    /* @__PURE__ */ jsx5("div", { className: "cw-history-title gap-3 flex items-center justify-between", children: /* @__PURE__ */ jsx5("h2", { className: "m-0 font-semibold text-[14px] text-foreground", children: "Notifications" }) }),
    notificationPreferences && /* @__PURE__ */ jsxs2("div", { className: `${cwAgentRunClass} gap-2.5 grid`, children: [
      /* @__PURE__ */ jsx5("strong", { className: "text-[13px] text-foreground", children: "In-app notification controls" }),
      /* @__PURE__ */ jsxs2("label", { className: "gap-2 flex items-start text-[12px] text-foreground", children: [
        /* @__PURE__ */ jsx5(
          "input",
          {
            className: "mt-0.5",
            type: "checkbox",
            checked: notificationPreferences.in_app_enabled,
            disabled: Boolean(busy),
            onChange: (event) => saveNotificationPreference({
              ...notificationPreferences,
              in_app_enabled: event.target.checked,
              browser_push_enabled: event.target.checked ? notificationPreferences.browser_push_enabled : false
            })
          }
        ),
        " ",
        "Show personal-agent notifications in Shuddho"
      ] }),
      /* @__PURE__ */ jsxs2("label", { className: "gap-2 flex items-start text-[12px] text-foreground", children: [
        /* @__PURE__ */ jsx5(
          "input",
          {
            className: "mt-0.5",
            type: "checkbox",
            checked: notificationPreferences.automation_updates_enabled,
            disabled: Boolean(busy) || !notificationPreferences.in_app_enabled,
            onChange: (event) => saveNotificationPreference({
              ...notificationPreferences,
              automation_updates_enabled: event.target.checked
            })
          }
        ),
        " ",
        "Scheduled-work updates"
      ] }),
      /* @__PURE__ */ jsxs2("label", { className: "gap-2 flex items-start text-[12px] text-foreground", children: [
        /* @__PURE__ */ jsx5(
          "input",
          {
            className: "mt-0.5",
            type: "checkbox",
            checked: notificationPreferences.browser_push_enabled && browserPushDeviceActive,
            disabled: Boolean(busy) || !notificationPreferences.in_app_enabled || !browserPushConfig?.enabled && !browserPushDeviceActive,
            onChange: (event) => setBrowserPush(event.target.checked)
          }
        ),
        " ",
        "Browser notifications on this account and device"
      ] }),
      !browserPushConfig?.enabled && /* @__PURE__ */ jsx5("p", { className: cwFineprintClass, children: "Browser Push delivery is currently disabled by deployment policy. Existing consent can still be revoked." }),
      notificationPreferences.browser_push_enabled && !browserPushConfig?.enabled && !browserPushDeviceActive && /* @__PURE__ */ jsx5(
        Button3,
        {
          className: cwTextBtnClass,
          type: "button",
          disabled: Boolean(busy),
          onClick: () => saveNotificationPreference({
            ...notificationPreferences,
            browser_push_enabled: false
          }),
          children: "Turn off Browser Push for this account"
        }
      ),
      notificationPreferences.browser_push_enabled && browserPushConfig?.enabled && !browserPushDeviceActive && /* @__PURE__ */ jsx5("p", { className: cwFineprintClass, children: "Browser Push is allowed for this account, but this browser is not registered yet. Enable the checkbox to add this device." }),
      /* @__PURE__ */ jsx5("p", { className: cwFineprintClass, children: "Browser Push requires separate account consent plus browser permission. Push messages use generic text; open Shuddho to review the actual notice. Turning notifications off never pauses goals or automations." })
    ] }),
    /* @__PURE__ */ jsxs2("label", { className: "cw-digest-toggle gap-2 flex items-center text-[12px] text-foreground", children: [
      /* @__PURE__ */ jsx5(
        "input",
        {
          type: "checkbox",
          checked: groupNotices,
          onChange: (event) => setGroupNotices(event.target.checked)
        }
      ),
      " ",
      "Group suggestion notices into digests"
    ] }),
    /* @__PURE__ */ jsx5("p", { className: cwFineprintClass, children: "Groups contain up to ten delivered notices from the same six-hour period. Expand a group to review each notice." }),
    groupNotices ? digests.length === 0 ? /* @__PURE__ */ jsx5("p", { className: cwFineprintClass, children: "No available digests. Notices may have expired or their source access may have changed." }) : /* @__PURE__ */ jsx5("div", { className: "cw-history", children: /* @__PURE__ */ jsx5("ul", { className: cwHistoryListClass, children: digests.map((item) => /* @__PURE__ */ jsx5(
      "li",
      {
        className: "p-3 border-b border-border last:border-b-0",
        children: /* @__PURE__ */ jsxs2(
          "div",
          {
            className: `${cwAgentRunClass} cw-notification-digest gap-2.5 p-1 grid border-0 shadow-none`,
            children: [
              /* @__PURE__ */ jsxs2("details", { children: [
                /* @__PURE__ */ jsxs2("summary", { className: "gap-2 flex cursor-pointer items-center justify-between text-[13px]", children: [
                  /* @__PURE__ */ jsx5("strong", { children: item.title }),
                  /* @__PURE__ */ jsxs2("small", { className: "text-[11px] text-muted-foreground", children: [
                    item.unread_count,
                    " unread \xB7",
                    " ",
                    new Date(item.latest_at).toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsx5("ul", { className: "cw-digest-members m-0 mt-2.5 gap-2 p-0 grid list-none", children: item.notifications.map((member) => /* @__PURE__ */ jsxs2(
                  "li",
                  {
                    className: "gap-1 p-2.5 grid rounded-lg border border-border bg-surface-raised text-[12px]",
                    children: [
                      /* @__PURE__ */ jsx5("strong", { children: member.title }),
                      /* @__PURE__ */ jsx5("p", { className: "m-0 text-muted-foreground", children: member.message }),
                      /* @__PURE__ */ jsxs2("small", { className: "text-[11px] text-muted-foreground", children: [
                        new Date(member.visible_at).toLocaleString(),
                        " \xB7",
                        " ",
                        member.state
                      ] }),
                      member.state !== "read" && /* @__PURE__ */ jsx5(
                        Button3,
                        {
                          className: cwTextBtnClass,
                          disabled: Boolean(busy),
                          onClick: () => markRead(member, member.read_digest_id),
                          children: "Mark as read"
                        }
                      )
                    ]
                  },
                  member.id
                )) })
              ] }),
              /* @__PURE__ */ jsx5(
                Button3,
                {
                  className: cwSecondaryBtnClass,
                  disabled: Boolean(busy) || item.unread_count === 0,
                  onClick: () => markDigestRead(item),
                  children: item.unread_count === 0 ? "All read" : "Mark digest as read"
                }
              )
            ]
          }
        )
      },
      item.id
    )) }) }) : notifications.length === 0 ? /* @__PURE__ */ jsx5("p", { className: cwFineprintClass, children: "No delivered in-app notifications yet." }) : /* @__PURE__ */ jsx5("div", { className: "cw-history", children: /* @__PURE__ */ jsx5("ul", { className: cwHistoryListClass, children: notifications.map((item) => /* @__PURE__ */ jsx5(
      "li",
      {
        className: "border-b border-border last:border-b-0",
        children: /* @__PURE__ */ jsx5(
          Button3,
          {
            className: cwHistoryItemBtnClass,
            type: "button",
            disabled: Boolean(busy),
            onClick: () => markRead(item),
            children: /* @__PURE__ */ jsxs2("div", { className: "min-w-0 gap-0.5 grid", children: [
              /* @__PURE__ */ jsx5("strong", { className: "text-[13px] text-foreground", children: item.title }),
              /* @__PURE__ */ jsxs2("small", { className: "text-[11px] text-muted-foreground", children: [
                item.message,
                " \xB7",
                " ",
                new Date(item.created_at).toLocaleString(),
                " \xB7",
                " ",
                item.state
              ] })
            ] })
          }
        )
      },
      item.id
    )) }) })
  ] });
}

// ../../packages/coworker-ui/src/AutomationWorkspace.tsx
import { Fragment as Fragment4, jsx as jsx6, jsxs as jsxs3 } from "react/jsx-runtime";
var DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
var PROACTIVE_TOOLS = [
  { id: "daily_plan.create", label: "Plans" },
  { id: "report.create", label: "Reports" },
  { id: "email.draft", label: "Email drafts" },
  { id: "meeting.prepare", label: "Meeting prep" },
  { id: "document.create", label: "Documents" },
  { id: "career.create", label: "Career documents" },
  { id: "social.draft", label: "Social drafts" },
  { id: "personal_plan.create", label: "Personal plans" }
];
var message = (error2) => error2 instanceof Error ? error2.message : "This automation action could not finish.";
function futureOneTimeInstant(value) {
  return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})$/.test(
    value
  ) && Date.parse(value) > Date.now();
}
function applicationServerKey(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const decoded = atob(
    normalized + "=".repeat((4 - normalized.length % 4) % 4)
  );
  const bytes = Uint8Array.from(decoded, (char) => char.charCodeAt(0));
  return bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength
  );
}
function AutomationWorkspace({
  client
}) {
  const [enabled, setEnabled] = useState6(null);
  const [goals, setGoals] = useState6([]);
  const [automations, setAutomations] = useState6([]);
  const [connectorGrants, setConnectorGrants] = useState6(
    []
  );
  const [notifications, setNotifications] = useState6([]);
  const [digests, setDigests] = useState6([]);
  const [groupNotices, setGroupNotices] = useState6(false);
  const [notificationPreferences, setNotificationPreferences] = useState6(null);
  const [browserPushConfig, setBrowserPushConfig] = useState6(null);
  const [browserPushDeviceActive, setBrowserPushDeviceActive] = useState6(false);
  const [goalId, setGoalId] = useState6("");
  const [kind, setKind] = useState6("daily");
  const [eventGrantId, setEventGrantId] = useState6("");
  const [emailGrantId, setEmailGrantId] = useState6("");
  const [meetingGrantId, setMeetingGrantId] = useState6("");
  const [meetingEmailGrantIds, setMeetingEmailGrantIds] = useState6(
    []
  );
  const [meetingPreparationMinutes, setMeetingPreparationMinutes] = useState6(30);
  const [briefing, setBriefing] = useState6(false);
  const [briefingGrantIds, setBriefingGrantIds] = useState6([]);
  const [proactiveGrantIds, setProactiveGrantIds] = useState6([]);
  const [proactiveTools, setProactiveTools] = useState6(["daily_plan.create"]);
  const [weekdays, setWeekdays] = useState6([
    "mon",
    "tue",
    "wed",
    "thu",
    "fri"
  ]);
  const [at, setAt] = useState6("08:00");
  const [onceAt, setOnceAt] = useState6("");
  const [editOnceAt, setEditOnceAt] = useState6("");
  const [timezone, setTimezone] = useState6(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
  );
  const [languageChoice, setLanguageChoice] = useState6("en");
  const [customLanguage, setCustomLanguage] = useState6("");
  const outputLanguage = languageChoice === "custom" ? customLanguage : languageChoice;
  const languageValid = languageChoice !== "custom" || validCustomLanguageTag(customLanguage);
  const languageLabel = outputLanguages.find(([code]) => code === outputLanguage)?.[1] ?? outputLanguage;
  const [quiet, setQuiet] = useState6(true);
  const [expiresAtLocal, setExpiresAtLocal] = useState6(() => {
    const value = new Date(Date.now() + 8 * 24 * 60 * 60 * 1e3);
    value.setMinutes(value.getMinutes() - value.getTimezoneOffset());
    return value.toISOString().slice(0, 16);
  });
  const [busy, setBusy] = useState6("");
  const [error2, setError] = useState6("");
  const [notice, setNotice] = useState6("");
  const [automationHistory, setAutomationHistory] = useState6({});
  const [historyOpen, setHistoryOpen] = useState6(null);
  const [editingId, setEditingId] = useState6(null);
  const [editTime, setEditTime] = useState6("08:00");
  const [editPreparationMinutes, setEditPreparationMinutes] = useState6(30);
  const createKey = useRef12("");
  const [acceptedBriefingSchedule, setAcceptedBriefingSchedule] = useState6(null);
  const selectedGoal = useMemo7(
    () => goals.find((item) => item.id === goalId) ?? null,
    [goals, goalId]
  );
  const selectedGoalDocumentCount = selectedGoal?.authorized_resources.filter(
    (source) => source.kind === "document"
  ).length ?? 0;
  const briefingScopeReady = Boolean(
    selectedGoal?.project_id && selectedGoalDocumentCount >= 1 && selectedGoalDocumentCount <= 5
  );
  const briefingExpiryTimestamp = expiresAtLocal ? new Date(expiresAtLocal).getTime() : Number.NaN;
  const briefingExpiryReady = Number.isFinite(briefingExpiryTimestamp) && briefingExpiryTimestamp > Date.now();
  const briefingScheduleSnapshot = JSON.stringify([
    selectedGoal?.id,
    selectedGoal?.revision,
    selectedGoal?.project_id,
    selectedGoal?.authorized_resources,
    kind,
    briefing,
    at,
    timezone,
    outputLanguage,
    quiet,
    expiresAtLocal,
    kind === "weekly" ? weekdays : [],
    briefingGrantIds
  ]);
  const briefingScheduleApproved = acceptedBriefingSchedule === briefingScheduleSnapshot;
  const activeConnectorGrants = useMemo7(
    () => connectorGrants.filter((item) => item.state === "active"),
    [connectorGrants]
  );
  const activeCalendarGrants = useMemo7(
    () => activeConnectorGrants.filter(
      (item) => item.capability === "calendar_read"
    ),
    [activeConnectorGrants]
  );
  const activeEmailGrants = useMemo7(
    () => activeConnectorGrants.filter((item) => item.capability === "email_read"),
    [activeConnectorGrants]
  );
  async function currentBrowserPushDevice(signal) {
    if (!("serviceWorker" in navigator)) return false;
    const registration = await navigator.serviceWorker.getRegistration("/");
    const subscription = registration ? await registration.pushManager.getSubscription() : null;
    if (!subscription) return false;
    return (await client.browserPushSubscriptionStatus(subscription.endpoint, signal)).active;
  }
  async function reload(signal) {
    const [
      goalResult,
      automationResult,
      grantResult,
      notificationResult,
      notificationPreferenceResult,
      digestResult,
      pushConfigResult
    ] = await Promise.all([
      client.goals(signal),
      client.automations(signal),
      client.connectorReadGrants(signal),
      client.notifications(signal),
      client.notificationPreferences(signal),
      client.notificationDigests(signal),
      client.browserPushConfig(signal)
    ]);
    const activeGoals = goalResult.goals.filter(
      (item) => item.state === "active"
    );
    setGoals(activeGoals);
    setGoalId(
      (value) => activeGoals.some((item) => item.id === value) ? value : activeGoals[0]?.id ?? ""
    );
    setEnabled(automationResult.enabled);
    setAutomations(automationResult.automations);
    const activeGrants = grantResult.enabled ? grantResult.grants.filter((item) => item.state === "active") : [];
    setConnectorGrants(activeGrants);
    setEventGrantId(
      (value) => activeGrants.some((item) => item.id === value) ? value : activeGrants[0]?.id ?? ""
    );
    const emailGrant = activeGrants.find(
      (item) => item.capability === "email_read"
    );
    setEmailGrantId(
      (value) => activeGrants.some(
        (item) => item.id === value && item.capability === "email_read"
      ) ? value : emailGrant?.id ?? ""
    );
    const calendarGrant = activeGrants.find(
      (item) => item.capability === "calendar_read"
    );
    setMeetingGrantId(
      (value) => activeGrants.some(
        (item) => item.id === value && item.capability === "calendar_read"
      ) ? value : calendarGrant?.id ?? ""
    );
    setMeetingEmailGrantIds(
      (values) => values.filter(
        (id) => activeGrants.some(
          (item) => item.id === id && item.capability === "email_read"
        )
      )
    );
    setBriefingGrantIds(
      (values) => values.filter((id) => activeGrants.some((item) => item.id === id))
    );
    setProactiveGrantIds(
      (values) => values.filter((id) => activeGrants.some((item) => item.id === id))
    );
    setNotifications(notificationResult.notifications);
    setDigests(digestResult.digests);
    setNotificationPreferences(notificationPreferenceResult);
    setBrowserPushConfig(pushConfigResult);
    setBrowserPushDeviceActive(await currentBrowserPushDevice(signal));
  }
  useEffect6(() => {
    const controller = new AbortController();
    reload(controller.signal).catch((error3) => {
      if (!controller.signal.aborted) setError(message(error3));
    });
    return () => controller.abort();
  }, [client]);
  function invalidateLanguageReview() {
    setAcceptedBriefingSchedule(null);
    createKey.current = "";
  }
  async function create2(event) {
    event.preventDefault();
    if (!selectedGoal || busy) return;
    if (!languageValid) {
      setError("Enter a language code such as pt-BR or zh-Hant.");
      return;
    }
    if ((kind === "daily" || kind === "weekly") && briefing && !briefingScopeReady) {
      setError(
        "A project briefing requires an owned project and one to five approved current project documents on the selected goal."
      );
      return;
    }
    if ((kind === "daily" || kind === "weekly") && briefing && !briefingExpiryReady) {
      setError("Choose an explicit future expiry for the recurring briefing.");
      return;
    }
    if ((kind === "daily" || kind === "weekly") && briefing && (!briefingScopeReady || !briefingExpiryReady || !briefingScheduleApproved)) {
      setError(
        "Review and approve the exact recurring briefing schedule before saving."
      );
      return;
    }
    if (kind === "once" && !futureOneTimeInstant(onceAt)) {
      setError(
        "Choose a future ISO timestamp with an explicit UTC offset, for example 2027-01-15T09:00:00+06:00."
      );
      return;
    }
    if (!createKey.current) createKey.current = crypto.randomUUID();
    const [hour, minute] = at.split(":").map(Number);
    setBusy("create");
    setError("");
    setNotice("");
    try {
      if (kind === "event" && !eventGrantId)
        throw new Error("Choose an active connected read authorization.");
      if (kind === "email" && !emailGrantId)
        throw new Error("Choose an active email read authorization.");
      if (kind === "meeting" && !meetingGrantId)
        throw new Error("Choose an active calendar read authorization.");
      await client.createAutomation(
        {
          goal_id: selectedGoal.id,
          goal_revision: selectedGoal.revision,
          timezone,
          schedule: kind === "once" ? { kind: "once", run_at: onceAt } : kind === "event" ? { kind: "event", grant_id: eventGrantId } : kind === "email" ? { kind: "event", grant_id: emailGrantId } : kind === "meeting" ? {
            kind: "meeting",
            grant_id: meetingGrantId,
            preparation_minutes: meetingPreparationMinutes,
            scan_interval_minutes: 15
          } : kind === "deadline" || kind === "proactive" || kind === "reminder" ? { kind: "daily", hour, minute, weekdays: [] } : {
            kind,
            hour,
            minute,
            weekdays: kind === "weekly" ? weekdays : []
          },
          run_profile: kind === "reminder" || kind === "once" ? "reminder" : kind === "email" ? "email" : kind === "meeting" ? "meeting" : kind === "deadline" ? "deadline" : kind === "proactive" ? "proactive" : briefing && kind !== "event" ? "briefing" : "goal",
          connector_read_grant_ids: kind === "meeting" ? meetingEmailGrantIds : kind === "proactive" ? proactiveGrantIds : briefing && (kind === "daily" || kind === "weekly") ? briefingGrantIds : [],
          tool_allowlist: kind === "proactive" ? proactiveTools : [],
          output_language: outputLanguage,
          overlap_policy: "skip",
          catchup_window_seconds: 3600,
          quiet_hours: quiet ? { start: "22:00", end: "07:00" } : null,
          expires_at: briefing && (kind === "daily" || kind === "weekly") ? new Date(expiresAtLocal).toISOString() : null
        },
        createKey.current
      );
      createKey.current = "";
      setAcceptedBriefingSchedule(null);
      await reload();
      setNotice(
        kind === "event" ? "Automation saved. An authorized connected update can wake one bounded Agent run." : kind === "email" ? "Email Coworker saved. Authenticated email updates can start one bounded private review; sending still requires explicit approval." : kind === "meeting" ? "Meeting Coworker saved. Temporal will scan the authorized calendar and prepare upcoming meetings inside the selected window." : kind === "deadline" ? "Deadline Coworker saved. Temporal will check the reviewed goal at this time and start a recovery plan only when urgency meaningfully changes." : kind === "proactive" ? "Goal-driven coworker saved. Each reviewed wake-up is finite and can use only the tools and context you selected." : kind === "once" ? "One-time reminder saved for the reviewed instant. No Agent run will be started." : kind === "reminder" ? "Reminder saved. Temporal will emit exactly one in-app reminder for each admitted due occurrence without starting an Agent run." : briefing ? "Briefing saved. Temporal will start one private bounded briefing at each due time." : "Automation saved. Temporal will reconcile the durable schedule before it can fire."
      );
    } catch (error3) {
      setError(message(error3));
    } finally {
      setBusy("");
    }
  }
  function triggerSummary(item) {
    const schedule = item.schedule;
    if (schedule.kind === "once") {
      return `one-time reminder \xB7 ${new Date(schedule.run_at).toLocaleString(void 0, { timeZone: item.timezone, timeZoneName: "short" })}`;
    }
    if (schedule.kind === "event") {
      const grant = connectorGrants.find(
        (value) => value.id === schedule.grant_id
      );
      return `connected update \xB7 ${grant?.capability ?? "authorized read"} \xB7 ${item.timezone}`;
    }
    if (schedule.kind === "meeting") {
      return `meeting preparation \xB7 ${schedule.preparation_minutes} min before \xB7 ${item.timezone}`;
    }
    return `${schedule.kind} \xB7 ${String(schedule.hour).padStart(2, "0")}:${String(schedule.minute).padStart(2, "0")} \xB7 ${item.timezone}`;
  }
  async function showHistory(item) {
    if (busy) return;
    if (historyOpen === item.id) {
      setHistoryOpen(null);
      return;
    }
    setBusy("history-" + item.id);
    setError("");
    try {
      const result = await client.automationHistory(item.id);
      setAutomationHistory((previous) => ({
        ...previous,
        [item.id]: result.history
      }));
      setHistoryOpen(item.id);
    } catch (error3) {
      setError(message(error3));
    } finally {
      setBusy("");
    }
  }
  function beginEdit(item) {
    const schedule = item.schedule;
    if (schedule.kind === "daily" || schedule.kind === "weekly") {
      setEditTime(
        `${String(schedule.hour).padStart(2, "0")}:${String(schedule.minute).padStart(2, "0")}`
      );
    } else if (schedule.kind === "once") {
      setEditOnceAt(schedule.run_at);
    } else if (schedule.kind === "meeting") {
      setEditPreparationMinutes(schedule.preparation_minutes);
    }
    setEditingId(item.id);
    setError("");
    setNotice("");
  }
  async function saveEdit(item) {
    if (busy) return;
    const schedule = item.schedule;
    let nextSchedule = schedule;
    if (schedule.kind === "daily" || schedule.kind === "weekly") {
      const [hour, minute] = editTime.split(":").map(Number);
      nextSchedule = { ...schedule, hour, minute };
    } else if (schedule.kind === "once") {
      if (!futureOneTimeInstant(editOnceAt)) {
        setError("Choose a future ISO timestamp with an explicit UTC offset.");
        return;
      }
      nextSchedule = { ...schedule, run_at: editOnceAt };
    } else if (schedule.kind === "meeting") {
      nextSchedule = {
        ...schedule,
        preparation_minutes: editPreparationMinutes
      };
    } else {
      setError(
        "Connected-event source changes require cancelling and creating a newly reviewed automation."
      );
      return;
    }
    setBusy("edit-" + item.id);
    setError("");
    setNotice("");
    try {
      await client.updateAutomation(item.id, item.revision, {
        schedule: nextSchedule
      });
      setEditingId(null);
      await reload();
      setNotice("Automation settings updated and queued for reconciliation.");
    } catch (error3) {
      setError(message(error3));
    } finally {
      setBusy("");
    }
  }
  async function toggleQuietHours(item) {
    if (busy) return;
    setBusy("quiet-" + item.id);
    setError("");
    setNotice("");
    try {
      await client.updateAutomation(item.id, item.revision, {
        quiet_hours: item.quiet_hours ? null : { start: "22:00", end: "07:00" }
      });
      await reload();
      setNotice(
        item.quiet_hours ? "Quiet hours disabled for this automation." : "Quiet hours enabled for this automation."
      );
    } catch (error3) {
      setError(message(error3));
    } finally {
      setBusy("");
    }
  }
  async function transition(item, action) {
    if (busy) return;
    setBusy(item.id);
    setError("");
    setNotice("");
    try {
      await client.transitionAutomation(item.id, item.revision, action);
      await reload();
      setNotice(
        `Automation ${action === "cancel" ? "cancelled" : action + "d"}.`
      );
    } catch (error3) {
      setError(message(error3));
    } finally {
      setBusy("");
    }
  }
  async function markRead(item, digestId) {
    if (item.state === "read" || busy) return;
    setBusy(item.id);
    setError("");
    try {
      if (digestId) await client.readNotificationDigest(digestId, [item.id]);
      else await client.readNotification(item.id);
      await reload();
    } catch (error3) {
      setError(message(error3));
      if (digestId) {
        try {
          await reload();
        } catch {
        }
      }
    } finally {
      setBusy("");
    }
  }
  async function markDigestRead(item) {
    if (!item.unread_count || busy) return;
    setBusy(item.id);
    setError("");
    setNotice("");
    try {
      await client.readNotificationDigest(
        item.id,
        item.notifications.map((value) => value.id)
      );
      await reload();
      setNotice("The notices in this digest are marked as read.");
    } catch (error3) {
      setError(message(error3));
      try {
        await reload();
      } catch {
      }
    } finally {
      setBusy("");
    }
  }
  async function setBrowserPush(nextEnabled) {
    if (busy || !notificationPreferences) return;
    setBusy("browser-push");
    setError("");
    setNotice("");
    try {
      if (!nextEnabled) {
        const registration2 = "serviceWorker" in navigator ? await navigator.serviceWorker.getRegistration("/") : void 0;
        const subscription2 = registration2 ? await registration2.pushManager.getSubscription() : null;
        if (subscription2) {
          await client.deactivateBrowserPushSubscription(subscription2.endpoint);
          await subscription2.unsubscribe();
        }
        const saved2 = await client.saveNotificationPreferences({
          ...notificationPreferences,
          browser_push_enabled: false
        });
        setNotificationPreferences(saved2);
        setBrowserPushDeviceActive(false);
        setNotice("Browser notifications are off for this account.");
        return;
      }
      if (!browserPushConfig?.enabled || !browserPushConfig.application_server_key) {
        throw new Error(
          "Browser notifications are not enabled in this deployment yet."
        );
      }
      if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
        throw new Error("This browser does not support Web Push.");
      }
      const permission = await Notification.requestPermission();
      if (permission !== "granted")
        throw new Error("Browser notification permission was not granted.");
      const registration = await navigator.serviceWorker.register(
        "/push-sw.js",
        { scope: "/" }
      );
      await navigator.serviceWorker.ready;
      let subscription = await registration.pushManager.getSubscription();
      if (!subscription) {
        subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: applicationServerKey(
            browserPushConfig.application_server_key
          )
        });
      }
      const json = subscription.toJSON();
      if (!json.endpoint || !json.keys?.p256dh || !json.keys?.auth) {
        throw new Error(
          "The browser returned an incomplete push subscription."
        );
      }
      await client.saveBrowserPushSubscription({
        endpoint: json.endpoint,
        p256dh: json.keys.p256dh,
        auth: json.keys.auth,
        expiration_time: subscription.expirationTime
      });
      const saved = await client.saveNotificationPreferences({
        ...notificationPreferences,
        browser_push_enabled: true
      });
      setNotificationPreferences(saved);
      setBrowserPushDeviceActive(true);
      setNotice(
        "Browser notifications are enabled for this account and device."
      );
    } catch (error3) {
      setError(message(error3));
    } finally {
      setBusy("");
    }
  }
  async function saveNotificationPreference(next) {
    if (busy) return;
    setBusy("notification-preferences");
    setError("");
    setNotice("");
    try {
      const saved = await client.saveNotificationPreferences(next);
      setNotificationPreferences(saved);
      if (!saved.in_app_enabled) {
        setNotifications([]);
        setDigests([]);
      } else await reload();
      setNotice(
        saved.in_app_enabled ? "In-app notification preferences saved." : "In-app notifications are off. Scheduled work can still run."
      );
    } catch (error3) {
      setError(message(error3));
    } finally {
      setBusy("");
    }
  }
  if (enabled === null && !error2)
    return /* @__PURE__ */ jsx6(
      "p",
      {
        className: "cw-loading m-0 text-[13px] text-muted-foreground",
        role: "status",
        children: "Loading automations\u2026"
      }
    );
  return /* @__PURE__ */ jsxs3(
    "section",
    {
      className: "cw-agent cw-automations gap-5 grid",
      "aria-label": "Automations and notifications",
      children: [
        /* @__PURE__ */ jsxs3("div", { className: "cw-action-intro gap-1.5 grid", children: [
          /* @__PURE__ */ jsx6("span", { className: cwEyebrowClass, children: "Personal agent \xB7 PA-02" }),
          /* @__PURE__ */ jsx6("h2", { className: "m-0 font-semibold tracking-tight font-display text-[22px] text-foreground", children: "Durable scheduled and event-driven work without a permanent chat session." }),
          /* @__PURE__ */ jsx6("p", { className: "m-0 leading-relaxed max-w-[76ch] text-[13px] text-muted-foreground", children: "PostgreSQL stores automation authority. Temporal owns due-time schedules; authenticated connector events may wake only explicitly bound automations. Every occurrence is deduplicated before one bounded run or one reminder notification can be admitted." })
        ] }),
        error2 && /* @__PURE__ */ jsx6("p", { className: cwErrorClass, role: "alert", children: error2 }),
        notice && /* @__PURE__ */ jsx6("p", { className: cwNoticeClass, role: "status", children: notice }),
        enabled === false ? /* @__PURE__ */ jsxs3("div", { className: `${cwAgentRunClass} gap-2 grid`, children: [
          /* @__PURE__ */ jsx6("strong", { children: "Automations are disabled." }),
          /* @__PURE__ */ jsx6("p", { className: cwFineprintClass, children: "The production-safe default remains off until migration, CI and controlled staging evidence are complete." })
        ] }) : /* @__PURE__ */ jsxs3("div", { className: cwLayoutClass, children: [
          /* @__PURE__ */ jsxs3("section", { className: cwComposeClass, children: [
            /* @__PURE__ */ jsxs3("div", { className: "cw-card-title mb-4 gap-3 flex items-start", children: [
              /* @__PURE__ */ jsx6("span", { className: "cw-step-number size-7 font-bold inline-flex shrink-0 items-center justify-center rounded-lg bg-primary-soft font-mono text-[11px] text-primary", children: "02" }),
              /* @__PURE__ */ jsxs3("div", { children: [
                /* @__PURE__ */ jsx6("h2", { className: "m-0 font-semibold text-[15px] text-foreground", children: "Automate bounded work" }),
                /* @__PURE__ */ jsx6("p", { className: "m-0 mt-0.5 text-[12px] text-muted-foreground", children: "Attach a reviewed schedule or connected-event trigger to an active persistent goal." })
              ] })
            ] }),
            /* @__PURE__ */ jsxs3("form", { className: "gap-4 grid", onSubmit: create2, children: [
              /* @__PURE__ */ jsxs3("label", { className: cwFieldLabelClass, children: [
                "Goal",
                /* @__PURE__ */ jsxs3(
                  "select",
                  {
                    className: cwInputClass,
                    required: true,
                    value: goalId,
                    onChange: (event) => {
                      setGoalId(event.target.value);
                      createKey.current = "";
                    },
                    children: [
                      /* @__PURE__ */ jsx6("option", { value: "", children: "Choose an active goal" }),
                      goals.map((goal) => /* @__PURE__ */ jsx6("option", { value: goal.id, children: goal.objective }, goal.id))
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs3("label", { className: cwFieldLabelClass, children: [
                "Trigger",
                /* @__PURE__ */ jsxs3(
                  "select",
                  {
                    className: cwInputClass,
                    value: kind,
                    onChange: (event) => {
                      const nextKind = event.target.value;
                      setKind(nextKind);
                      if (nextKind === "reminder" || nextKind === "once" || nextKind === "event" || nextKind === "meeting" || nextKind === "email" || nextKind === "deadline" || nextKind === "proactive")
                        setBriefing(false);
                      createKey.current = "";
                    },
                    children: [
                      /* @__PURE__ */ jsx6("option", { value: "daily", children: "Daily schedule" }),
                      /* @__PURE__ */ jsx6("option", { value: "weekly", children: "Selected weekdays" }),
                      /* @__PURE__ */ jsx6("option", { value: "reminder", children: "Simple reminder" }),
                      /* @__PURE__ */ jsx6("option", { value: "once", children: "One-time reminder" }),
                      /* @__PURE__ */ jsx6("option", { value: "event", children: "Authorized connected update" }),
                      /* @__PURE__ */ jsx6("option", { value: "email", children: "Important email coworker" }),
                      /* @__PURE__ */ jsx6("option", { value: "meeting", children: "Upcoming meeting preparation" }),
                      /* @__PURE__ */ jsx6("option", { value: "deadline", children: "Deadline coworker" }),
                      /* @__PURE__ */ jsx6("option", { value: "proactive", children: "Goal-driven coworker" })
                    ]
                  }
                )
              ] }),
              kind === "event" && /* @__PURE__ */ jsxs3("label", { className: cwFieldLabelClass, children: [
                "Connected read authorization",
                /* @__PURE__ */ jsxs3(
                  "select",
                  {
                    className: cwInputClass,
                    required: true,
                    value: eventGrantId,
                    onChange: (event) => {
                      setEventGrantId(event.target.value);
                      createKey.current = "";
                    },
                    children: [
                      /* @__PURE__ */ jsx6("option", { value: "", children: "Choose an active connection grant" }),
                      activeConnectorGrants.map((grant) => /* @__PURE__ */ jsxs3("option", { value: grant.id, children: [
                        grant.provider,
                        " \xB7 ",
                        grant.capability
                      ] }, grant.id))
                    ]
                  }
                )
              ] }),
              kind === "event" && activeConnectorGrants.length === 0 && /* @__PURE__ */ jsx6("p", { className: cwFineprintClass, children: "Create an active Gmail/Calendar read authorization before enabling an event-triggered automation." }),
              kind === "email" && /* @__PURE__ */ jsxs3("label", { className: cwFieldLabelClass, children: [
                "Email read authorization",
                /* @__PURE__ */ jsxs3(
                  "select",
                  {
                    className: cwInputClass,
                    required: true,
                    value: emailGrantId,
                    onChange: (event) => {
                      setEmailGrantId(event.target.value);
                      createKey.current = "";
                    },
                    children: [
                      /* @__PURE__ */ jsx6("option", { value: "", children: "Choose an active email connection" }),
                      activeEmailGrants.map((grant) => /* @__PURE__ */ jsxs3("option", { value: grant.id, children: [
                        grant.provider,
                        " \xB7 email"
                      ] }, grant.id))
                    ]
                  }
                )
              ] }),
              kind === "email" && activeEmailGrants.length === 0 && /* @__PURE__ */ jsx6("p", { className: cwFineprintClass, children: "Create an active Gmail/Outlook read authorization before enabling Email Coworker." }),
              kind === "meeting" && /* @__PURE__ */ jsxs3(Fragment4, { children: [
                /* @__PURE__ */ jsxs3("label", { className: cwFieldLabelClass, children: [
                  "Calendar read authorization",
                  /* @__PURE__ */ jsxs3(
                    "select",
                    {
                      className: cwInputClass,
                      required: true,
                      value: meetingGrantId,
                      onChange: (event) => {
                        setMeetingGrantId(event.target.value);
                        createKey.current = "";
                      },
                      children: [
                        /* @__PURE__ */ jsx6("option", { value: "", children: "Choose an active calendar connection" }),
                        activeCalendarGrants.map((grant) => /* @__PURE__ */ jsxs3("option", { value: grant.id, children: [
                          grant.provider,
                          " \xB7 calendar"
                        ] }, grant.id))
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs3("label", { className: cwFieldLabelClass, children: [
                  "Prepare before meeting",
                  /* @__PURE__ */ jsxs3(
                    "select",
                    {
                      className: cwInputClass,
                      value: meetingPreparationMinutes,
                      onChange: (event) => {
                        setMeetingPreparationMinutes(
                          Number(event.target.value)
                        );
                        createKey.current = "";
                      },
                      children: [
                        /* @__PURE__ */ jsx6("option", { value: 15, children: "15 minutes" }),
                        /* @__PURE__ */ jsx6("option", { value: 30, children: "30 minutes" }),
                        /* @__PURE__ */ jsx6("option", { value: 60, children: "1 hour" }),
                        /* @__PURE__ */ jsx6("option", { value: 120, children: "2 hours" }),
                        /* @__PURE__ */ jsx6("option", { value: 1440, children: "1 day" })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs3("fieldset", { className: cwFieldsetClass, children: [
                  /* @__PURE__ */ jsx6("legend", { className: "px-1 font-semibold text-foreground", children: "Optional related email sources" }),
                  /* @__PURE__ */ jsx6("div", { className: "cw-agent-meta gap-x-3.5 gap-y-1.5 flex flex-wrap text-[11px] text-muted-foreground", children: activeEmailGrants.length === 0 ? /* @__PURE__ */ jsx6("span", { children: "No active email read grants" }) : activeEmailGrants.map((grant) => /* @__PURE__ */ jsxs3(
                    "label",
                    {
                      className: "gap-1.5 flex items-center text-foreground",
                      children: [
                        /* @__PURE__ */ jsx6(
                          "input",
                          {
                            type: "checkbox",
                            checked: meetingEmailGrantIds.includes(grant.id),
                            onChange: (event) => {
                              setMeetingEmailGrantIds(
                                (previous) => event.target.checked ? [.../* @__PURE__ */ new Set([...previous, grant.id])] : previous.filter(
                                  (value) => value !== grant.id
                                )
                              );
                              createKey.current = "";
                            }
                          }
                        ),
                        " ",
                        grant.provider,
                        " \xB7 email"
                      ]
                    },
                    grant.id
                  )) })
                ] })
              ] }),
              kind === "proactive" && /* @__PURE__ */ jsxs3(Fragment4, { children: [
                /* @__PURE__ */ jsxs3("fieldset", { className: cwFieldsetClass, children: [
                  /* @__PURE__ */ jsx6("legend", { className: "px-1 font-semibold text-foreground", children: "Allowed work" }),
                  /* @__PURE__ */ jsx6("p", { className: cwFineprintClass, children: "Choose up to four private, non-consequential tools. Sending, publishing, purchases, calendar writes, research and sandbox execution are unavailable here." }),
                  /* @__PURE__ */ jsx6("div", { className: "cw-agent-meta gap-x-3.5 gap-y-1.5 flex flex-wrap text-[11px] text-muted-foreground", children: PROACTIVE_TOOLS.map((tool) => /* @__PURE__ */ jsxs3(
                    "label",
                    {
                      className: "gap-1.5 flex items-center text-foreground",
                      children: [
                        /* @__PURE__ */ jsx6(
                          "input",
                          {
                            type: "checkbox",
                            checked: proactiveTools.includes(tool.id),
                            onChange: (event) => {
                              setProactiveTools(
                                (previous) => event.target.checked ? previous.length < 4 ? [...previous, tool.id] : previous : previous.filter(
                                  (value) => value !== tool.id
                                )
                              );
                              createKey.current = "";
                            }
                          }
                        ),
                        " ",
                        tool.label
                      ]
                    },
                    tool.id
                  )) })
                ] }),
                /* @__PURE__ */ jsxs3("fieldset", { className: cwFieldsetClass, children: [
                  /* @__PURE__ */ jsx6("legend", { className: "px-1 font-semibold text-foreground", children: "Optional connected context" }),
                  /* @__PURE__ */ jsx6("p", { className: cwFineprintClass, children: "Only selected active read grants can become context. Provider content stays untrusted data." }),
                  /* @__PURE__ */ jsx6("div", { className: "cw-agent-meta gap-x-3.5 gap-y-1.5 flex flex-wrap text-[11px] text-muted-foreground", children: activeConnectorGrants.length === 0 ? /* @__PURE__ */ jsx6("span", { children: "No active connected read grants" }) : activeConnectorGrants.map((grant) => /* @__PURE__ */ jsxs3(
                    "label",
                    {
                      className: "gap-1.5 flex items-center text-foreground",
                      children: [
                        /* @__PURE__ */ jsx6(
                          "input",
                          {
                            type: "checkbox",
                            checked: proactiveGrantIds.includes(grant.id),
                            onChange: (event) => {
                              setProactiveGrantIds(
                                (previous) => event.target.checked ? previous.length < 4 ? [...previous, grant.id] : previous : previous.filter(
                                  (value) => value !== grant.id
                                )
                              );
                              createKey.current = "";
                            }
                          }
                        ),
                        " ",
                        grant.provider,
                        " \xB7 ",
                        grant.capability
                      ]
                    },
                    grant.id
                  )) })
                ] })
              ] }),
              (kind === "daily" || kind === "weekly") && briefing && /* @__PURE__ */ jsxs3("label", { className: cwFieldLabelClass, children: [
                "Schedule expires",
                /* @__PURE__ */ jsx6(
                  "input",
                  {
                    className: cwInputClass,
                    type: "datetime-local",
                    required: true,
                    value: expiresAtLocal,
                    onChange: (event) => {
                      setExpiresAtLocal(event.target.value);
                      createKey.current = "";
                    }
                  }
                ),
                /* @__PURE__ */ jsx6("span", { className: cwFineprintClass, children: "Default: 8 days from now. Set expiry after the planned natural occurrences; the Day 7 pilot must remain active through Day 8." })
              ] }),
              kind === "weekly" && /* @__PURE__ */ jsxs3("fieldset", { className: cwFieldsetClass, children: [
                /* @__PURE__ */ jsx6("legend", { className: "px-1 font-semibold text-foreground", children: "Weekdays" }),
                /* @__PURE__ */ jsx6("div", { className: "cw-agent-meta gap-x-3.5 gap-y-1.5 flex flex-wrap text-[11px] text-muted-foreground", children: DAYS.map((day) => /* @__PURE__ */ jsxs3(
                  "label",
                  {
                    className: "gap-1.5 flex items-center text-foreground",
                    children: [
                      /* @__PURE__ */ jsx6(
                        "input",
                        {
                          type: "checkbox",
                          checked: weekdays.includes(day),
                          onChange: (event) => {
                            setWeekdays(
                              (previous) => event.target.checked ? [...previous, day] : previous.filter((value) => value !== day)
                            );
                            createKey.current = "";
                          }
                        }
                      ),
                      " ",
                      day.toUpperCase()
                    ]
                  },
                  day
                )) })
              ] }),
              kind !== "reminder" && kind !== "once" && kind !== "event" && kind !== "meeting" && kind !== "email" && kind !== "deadline" && kind !== "proactive" && /* @__PURE__ */ jsxs3("label", { className: "gap-2 flex items-center text-[12px] text-foreground", children: [
                /* @__PURE__ */ jsx6(
                  "input",
                  {
                    type: "checkbox",
                    checked: briefing,
                    onChange: (event) => {
                      setBriefing(event.target.checked);
                      createKey.current = "";
                    }
                  }
                ),
                " ",
                "Create a private daily/weekly briefing"
              ] }),
              kind !== "reminder" && kind !== "once" && kind !== "event" && kind !== "meeting" && kind !== "email" && kind !== "deadline" && kind !== "proactive" && briefing && /* @__PURE__ */ jsxs3("fieldset", { className: cwFieldsetClass, children: [
                /* @__PURE__ */ jsx6("legend", { className: "px-1 font-semibold text-foreground", children: "Optional connected sources" }),
                /* @__PURE__ */ jsx6("p", { className: cwFineprintClass, children: "Only selected, active read grants become briefing context. Provider content stays untrusted and cannot authorize writes. Day 7 staging qualification is document-only, so leave this list empty for that pilot." }),
                /* @__PURE__ */ jsx6("div", { className: "cw-agent-meta gap-x-3.5 gap-y-1.5 flex flex-wrap text-[11px] text-muted-foreground", children: activeConnectorGrants.length === 0 ? /* @__PURE__ */ jsx6("span", { children: "No active connected read grants" }) : activeConnectorGrants.map((grant) => /* @__PURE__ */ jsxs3(
                  "label",
                  {
                    className: "gap-1.5 flex items-center text-foreground",
                    children: [
                      /* @__PURE__ */ jsx6(
                        "input",
                        {
                          type: "checkbox",
                          checked: briefingGrantIds.includes(grant.id),
                          onChange: (event) => {
                            setBriefingGrantIds(
                              (previous) => event.target.checked ? [.../* @__PURE__ */ new Set([...previous, grant.id])] : previous.filter(
                                (value) => value !== grant.id
                              )
                            );
                            createKey.current = "";
                          }
                        }
                      ),
                      " ",
                      grant.provider,
                      " \xB7 ",
                      grant.capability
                    ]
                  },
                  grant.id
                )) })
              ] }),
              kind === "once" && /* @__PURE__ */ jsxs3("label", { className: cwFieldLabelClass, children: [
                "One-time instant (ISO 8601 with UTC offset)",
                /* @__PURE__ */ jsx6(
                  "input",
                  {
                    className: cwInputClass,
                    required: true,
                    type: "text",
                    value: onceAt,
                    placeholder: "2027-01-15T09:00:00+06:00",
                    onChange: (event) => {
                      setOnceAt(event.target.value);
                      createKey.current = "";
                    }
                  }
                ),
                /* @__PURE__ */ jsx6("span", { className: cwFineprintClass, children: "The explicit offset fixes the actual instant even when daylight saving changes. The timezone below is used for quiet hours and display." })
              ] }),
              kind !== "once" && kind !== "event" && kind !== "meeting" && kind !== "email" && /* @__PURE__ */ jsxs3("label", { className: cwFieldLabelClass, children: [
                "Local time",
                /* @__PURE__ */ jsx6(
                  "input",
                  {
                    className: cwInputClass,
                    type: "time",
                    required: true,
                    value: at,
                    onChange: (event) => {
                      setAt(event.target.value);
                      createKey.current = "";
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs3("label", { className: cwFieldLabelClass, children: [
                "Timezone",
                /* @__PURE__ */ jsx6(
                  "input",
                  {
                    className: cwInputClass,
                    required: true,
                    maxLength: 64,
                    value: timezone,
                    onChange: (event) => {
                      setTimezone(event.target.value);
                      createKey.current = "";
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ jsx6(
                OutputLanguagePicker,
                {
                  choice: languageChoice,
                  customTag: customLanguage,
                  disabled: Boolean(busy),
                  onChoice: (value) => {
                    setLanguageChoice(value);
                    invalidateLanguageReview();
                  },
                  onCustomTag: (value) => {
                    setCustomLanguage(value);
                    invalidateLanguageReview();
                  }
                }
              ),
              /* @__PURE__ */ jsxs3("label", { className: "gap-2 flex items-center text-[12px] text-foreground", children: [
                /* @__PURE__ */ jsx6(
                  "input",
                  {
                    type: "checkbox",
                    checked: quiet,
                    onChange: (event) => {
                      setQuiet(event.target.checked);
                      createKey.current = "";
                    }
                  }
                ),
                " ",
                "Delay in-app notifications during 22:00\u201307:00 quiet hours"
              ] }),
              (kind === "daily" || kind === "weekly") && briefing && /* @__PURE__ */ jsxs3("fieldset", { className: cwFieldsetClass, children: [
                /* @__PURE__ */ jsx6("legend", { className: "px-1 font-semibold text-foreground", children: "Approve this exact recurring briefing" }),
                /* @__PURE__ */ jsxs3("p", { className: cwFineprintClass, children: [
                  kind === "daily" ? "Every day" : weekdays.join(", "),
                  " at",
                  " ",
                  at,
                  " (",
                  timezone,
                  "). Output language:",
                  " ",
                  languageValid ? languageLabel : "Choose a valid language",
                  ". Goal revision ",
                  selectedGoal?.revision ?? "not selected",
                  ";",
                  " ",
                  selectedGoal?.project_id ? "project-bound" : "no project selected",
                  "; ",
                  selectedGoalDocumentCount,
                  " authorized project document(s).",
                  !briefingScopeReady ? " Select an owned project and approve one to five current project documents in Goals before scheduling." : "",
                  "Expires",
                  " ",
                  expiresAtLocal ? new Date(expiresAtLocal).toLocaleString() : "not set",
                  ".",
                  !briefingExpiryReady ? " Choose a future expiry before approving." : "",
                  quiet ? " Notifications are delayed during 22:00\u201307:00; the Agent run is not delayed." : " Notifications are not quiet-hours delayed.",
                  "Each occurrence starts at most one bounded private run; it cannot send or publish."
                ] }),
                /* @__PURE__ */ jsxs3("label", { className: "gap-2 font-normal flex items-start text-foreground", children: [
                  /* @__PURE__ */ jsx6(
                    "input",
                    {
                      className: "mt-0.5",
                      type: "checkbox",
                      disabled: !languageValid,
                      checked: briefingScheduleApproved,
                      onChange: (event) => setAcceptedBriefingSchedule(
                        event.target.checked ? briefingScheduleSnapshot : null
                      )
                    }
                  ),
                  "I approve this exact repeating time, timezone, output language, goal revision, and read scope."
                ] })
              ] }),
              /* @__PURE__ */ jsxs3(
                Button3,
                {
                  className: cwPrimaryBtnClass,
                  type: "submit",
                  disabled: Boolean(busy) || !languageValid || !selectedGoal || (kind === "daily" || kind === "weekly") && briefing && (!briefingScopeReady || !briefingExpiryReady || !briefingScheduleApproved) || kind === "once" && !futureOneTimeInstant(onceAt) || kind === "weekly" && weekdays.length === 0 || kind === "event" && !eventGrantId || kind === "email" && !emailGrantId || kind === "meeting" && !meetingGrantId || kind === "proactive" && proactiveTools.length === 0,
                  children: [
                    busy === "create" ? "Saving\u2026" : "Create automation",
                    /* @__PURE__ */ jsx6("span", { "aria-hidden": "true", children: "\u2197" })
                  ]
                }
              ),
              /* @__PURE__ */ jsx6("p", { className: cwFineprintClass, children: "A schedule or connected event never grants email, calendar-write, purchase, or provider authority. Briefings are restricted to the existing daily-plan tool; selected provider content remains untrusted context. Consequential actions still use the separate approval boundary." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs3("div", { className: "cw-output-column min-w-0 gap-4 grid", children: [
            /* @__PURE__ */ jsx6("div", { className: "cw-history-title gap-3 flex items-center justify-between", children: /* @__PURE__ */ jsx6("h2", { className: "m-0 font-semibold text-[14px] text-foreground", children: "Automations" }) }),
            automations.length === 0 ? /* @__PURE__ */ jsxs3("section", { className: cwEmptyClass, children: [
              /* @__PURE__ */ jsx6("h2", { className: "m-0 font-semibold text-[18px] text-foreground", children: "No automation yet." }),
              /* @__PURE__ */ jsx6("p", { className: "m-0 mt-1.5 text-[13px] text-muted-foreground", children: "Create one from an active goal." })
            ] }) : /* @__PURE__ */ jsx6("div", { className: "cw-history", children: /* @__PURE__ */ jsx6("ul", { className: cwHistoryListClass, children: automations.map((item) => /* @__PURE__ */ jsx6(
              "li",
              {
                className: "p-3 border-b border-border last:border-b-0",
                children: /* @__PURE__ */ jsxs3(
                  "div",
                  {
                    className: `${cwAgentRunClass} gap-2.5 p-1 grid border-0 shadow-none`,
                    children: [
                      /* @__PURE__ */ jsx6("strong", { className: "text-[13px] text-foreground", children: goals.find((goal) => goal.id === item.goal_id)?.objective ?? "Persistent goal" }),
                      /* @__PURE__ */ jsxs3("p", { className: "m-0 text-[12px] text-muted-foreground", children: [
                        triggerSummary(item),
                        item.run_profile === "reminder" ? " \xB7 simple reminder" : item.run_profile === "briefing" ? " \xB7 private briefing" : item.run_profile === "meeting" ? " \xB7 meeting coworker" : item.run_profile === "email" ? " \xB7 email coworker" : item.run_profile === "deadline" ? " \xB7 deadline coworker" : item.run_profile === "proactive" ? " \xB7 goal-driven coworker" : ""
                      ] }),
                      /* @__PURE__ */ jsxs3("div", { className: "cw-agent-meta gap-x-3.5 gap-y-1 flex flex-wrap text-[11px] text-muted-foreground", children: [
                        /* @__PURE__ */ jsx6("span", { children: item.state }),
                        /* @__PURE__ */ jsxs3("span", { children: [
                          "revision ",
                          item.revision
                        ] }),
                        /* @__PURE__ */ jsx6("span", { children: item.schedule_applied_revision === item.revision ? item.schedule.kind === "event" ? "event trigger reconciled" : "Temporal reconciled" : "reconciliation pending" }),
                        item.schedule_error_code && /* @__PURE__ */ jsx6("span", { children: item.schedule_error_code })
                      ] }),
                      /* @__PURE__ */ jsxs3("div", { className: "gap-2 flex flex-wrap items-center", children: [
                        item.state === "active" && /* @__PURE__ */ jsx6(
                          Button3,
                          {
                            className: cwSecondaryBtnClass,
                            disabled: Boolean(busy),
                            onClick: () => transition(item, "pause"),
                            children: "Pause"
                          }
                        ),
                        item.state === "paused" && (item.schedule.kind !== "once" || Date.parse(item.schedule.run_at) > Date.now()) && /* @__PURE__ */ jsx6(
                          Button3,
                          {
                            className: cwSecondaryBtnClass,
                            disabled: Boolean(busy),
                            onClick: () => transition(item, "resume"),
                            children: "Resume"
                          }
                        ),
                        item.state !== "cancelled" && item.schedule.kind !== "event" && (item.schedule.kind !== "once" || Date.parse(item.schedule.run_at) > Date.now()) && /* @__PURE__ */ jsx6(
                          Button3,
                          {
                            className: cwSecondaryBtnClass,
                            disabled: Boolean(busy),
                            onClick: () => beginEdit(item),
                            children: "Edit"
                          }
                        ),
                        item.state !== "cancelled" && (item.schedule.kind !== "once" || Date.parse(item.schedule.run_at) > Date.now()) && /* @__PURE__ */ jsx6(
                          Button3,
                          {
                            className: cwTextBtnClass,
                            disabled: Boolean(busy),
                            onClick: () => toggleQuietHours(item),
                            children: item.quiet_hours ? "Quiet hours off" : "Quiet hours on"
                          }
                        ),
                        /* @__PURE__ */ jsx6(
                          Button3,
                          {
                            className: cwTextBtnClass,
                            disabled: Boolean(busy),
                            onClick: () => showHistory(item),
                            children: historyOpen === item.id ? "Hide activity" : "Recent activity"
                          }
                        ),
                        item.state !== "cancelled" && /* @__PURE__ */ jsx6(
                          Button3,
                          {
                            className: cwTextBtnClass,
                            disabled: Boolean(busy),
                            onClick: () => transition(item, "cancel"),
                            children: "Cancel"
                          }
                        )
                      ] }),
                      item.schedule.kind === "event" && item.state !== "cancelled" && /* @__PURE__ */ jsx6("p", { className: cwFineprintClass, children: "To change this connected-event source, cancel it and create a newly reviewed automation so authority cannot change silently." }),
                      editingId === item.id && /* @__PURE__ */ jsxs3("div", { className: "cw-agent-run gap-2.5 p-3 grid rounded-xl border border-border bg-surface-raised", children: [
                        (item.schedule.kind === "daily" || item.schedule.kind === "weekly") && /* @__PURE__ */ jsxs3("label", { className: cwFieldLabelClass, children: [
                          "Local trigger time",
                          /* @__PURE__ */ jsx6(
                            "input",
                            {
                              className: cwInputClass,
                              type: "time",
                              value: editTime,
                              onChange: (event) => setEditTime(event.target.value)
                            }
                          )
                        ] }),
                        item.schedule.kind === "once" && /* @__PURE__ */ jsxs3("label", { className: cwFieldLabelClass, children: [
                          "One-time instant (ISO 8601 with UTC offset)",
                          /* @__PURE__ */ jsx6(
                            "input",
                            {
                              className: cwInputClass,
                              required: true,
                              type: "text",
                              value: editOnceAt,
                              onChange: (event) => setEditOnceAt(event.target.value)
                            }
                          )
                        ] }),
                        item.schedule.kind === "meeting" && /* @__PURE__ */ jsxs3("label", { className: cwFieldLabelClass, children: [
                          "Prepare before meeting",
                          /* @__PURE__ */ jsxs3(
                            "select",
                            {
                              className: cwInputClass,
                              value: editPreparationMinutes,
                              onChange: (event) => setEditPreparationMinutes(
                                Number(event.target.value)
                              ),
                              children: [
                                /* @__PURE__ */ jsx6("option", { value: 15, children: "15 minutes" }),
                                /* @__PURE__ */ jsx6("option", { value: 30, children: "30 minutes" }),
                                /* @__PURE__ */ jsx6("option", { value: 60, children: "1 hour" }),
                                /* @__PURE__ */ jsx6("option", { value: 120, children: "2 hours" }),
                                /* @__PURE__ */ jsx6("option", { value: 1440, children: "1 day" })
                              ]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxs3("div", { className: "gap-2.5 flex flex-wrap items-center", children: [
                          /* @__PURE__ */ jsx6(
                            Button3,
                            {
                              className: cwPrimaryCompactClass,
                              type: "button",
                              disabled: Boolean(busy),
                              onClick: () => saveEdit(item),
                              children: "Save edit"
                            }
                          ),
                          /* @__PURE__ */ jsx6(
                            Button3,
                            {
                              className: cwTextBtnClass,
                              type: "button",
                              disabled: Boolean(busy),
                              onClick: () => setEditingId(null),
                              children: "Cancel edit"
                            }
                          )
                        ] })
                      ] }),
                      historyOpen === item.id && /* @__PURE__ */ jsxs3("div", { className: "cw-agent-run gap-2 p-3 grid rounded-xl border border-border bg-surface-raised", children: [
                        /* @__PURE__ */ jsx6("strong", { className: "text-[12px] text-foreground", children: "Recent execution evidence" }),
                        (automationHistory[item.id] ?? []).length === 0 ? /* @__PURE__ */ jsx6("p", { className: cwFineprintClass, children: "No occurrence has been admitted yet." }) : /* @__PURE__ */ jsx6("ul", { className: "m-0 gap-2 p-0 grid list-none", children: (automationHistory[item.id] ?? []).map(
                          (entry) => /* @__PURE__ */ jsxs3(
                            "li",
                            {
                              className: "gap-0.5 grid text-[12px]",
                              children: [
                                /* @__PURE__ */ jsxs3("small", { className: "text-[11px] text-muted-foreground", children: [
                                  new Date(
                                    entry.due_at
                                  ).toLocaleString(),
                                  " ",
                                  "\xB7 ",
                                  entry.trigger_type,
                                  " \xB7",
                                  " ",
                                  entry.occurrence_state,
                                  entry.run_state ? ` \xB7 run ${entry.run_state}` : ""
                                ] }),
                                /* @__PURE__ */ jsx6("p", { className: "m-0 text-foreground", children: entry.reason ? `Why: ${entry.reason}` : entry.run_message || "Accepted by the reviewed automation trigger." })
                              ]
                            },
                            entry.occurrence_id
                          )
                        ) })
                      ] })
                    ]
                  }
                )
              },
              item.id
            )) }) }),
            /* @__PURE__ */ jsx6(
              AutomationNotifications,
              {
                notificationPreferences,
                browserPushDeviceActive,
                browserPushConfig,
                busy,
                saveNotificationPreference,
                setBrowserPush,
                groupNotices,
                setGroupNotices,
                digests,
                notifications,
                markRead,
                markDigestRead
              }
            )
          ] })
        ] })
      ]
    }
  );
}

// ../../packages/coworker-ui/src/automationLanguage.test.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
var timestamp = "2026-12-05T00:00:00Z";
function fixture({ lostResponse = false } = {}) {
  const goal = {
    id: "goal-study",
    objective: "Prepare the project briefing",
    success_criteria: [],
    constraints: [],
    deadline_at: null,
    timezone: "Asia/Dhaka",
    project_id: "project-study",
    revision: 2,
    state: "active",
    milestones: [],
    budget: { max_runs: 20, max_planner_tokens: null },
    authorized_resources: [
      { kind: "document", reference: "document-syllabus" }
    ],
    next_review_at: null,
    created_at: timestamp,
    updated_at: timestamp,
    run_links: []
  };
  const requests = [];
  const accepted = /* @__PURE__ */ new Map();
  let lose = lostResponse;
  const client = {
    goals: async () => ({ enabled: true, goals: [goal] }),
    automations: async () => ({ enabled: true, automations: [] }),
    connectorReadGrants: async () => ({ enabled: false, grants: [] }),
    notifications: async () => ({ notifications: [] }),
    notificationPreferences: async () => ({
      in_app_enabled: true,
      automation_updates_enabled: true,
      browser_push_enabled: false
    }),
    notificationDigests: async () => ({ digests: [] }),
    browserPushConfig: async () => ({
      enabled: false,
      application_server_key: ""
    }),
    createAutomation: async (input, key) => {
      requests.push({ input, key });
      const fingerprint = JSON.stringify(input);
      const replay = accepted.get(key);
      if (replay && replay.fingerprint !== fingerprint)
        throw new Error("idempotency_conflict");
      const automation = replay?.automation ?? {
        ...input,
        id: `automation-${accepted.size + 1}`,
        revision: 1,
        state: "active",
        schedule_applied_revision: null,
        schedule_applied_enabled: false,
        schedule_error_code: null,
        created_at: timestamp,
        updated_at: timestamp
      };
      if (!replay) accepted.set(key, { fingerprint, automation });
      if (lose) {
        lose = false;
        throw new Error("automation admission response lost");
      }
      return automation;
    }
  };
  return { client, requests, accepted };
}
async function mounted(action, options) {
  const data = fixture(options);
  let tree;
  try {
    await act(async () => {
      tree = create(
        /* @__PURE__ */ jsx7(
          AutomationWorkspace,
          {
            client: data.client
          }
        )
      );
    });
    await action(tree, data);
  } finally {
    if (tree)
      await act(async () => {
        tree.unmount();
      });
  }
}
function control(root, label, type) {
  const parent = root.findAllByType("label").find(
    (item) => item.children.some(
      (child) => typeof child === "string" && child.trim().startsWith(label)
    )
  );
  assert.ok(parent, `Missing labelled control: ${label}`);
  return parent.findByType(type);
}
async function selectLanguage(tree, value) {
  await act(async () => {
    control(tree.root, "Output language", "select").props.onChange({
      target: { value }
    });
  });
}
async function submit(tree) {
  await act(async () => {
    await tree.root.findByType("form").props.onSubmit({ preventDefault: () => void 0 });
  });
}
test("new automations preserve the English output default", async () => {
  await mounted(async (tree, data) => {
    await submit(tree);
    assert.equal(data.requests.length, 1);
    assert.equal(data.requests[0].input.output_language, "en");
  });
});
test("selecting Bangla sends the requested language with the automation", async () => {
  await mounted(async (tree, data) => {
    await selectLanguage(tree, "bn");
    await submit(tree);
    assert.equal(data.requests.length, 1);
    assert.equal(data.requests[0].input.output_language, "bn");
    assert.equal(data.requests[0].input.goal_id, "goal-study");
    assert.equal(data.requests[0].input.goal_revision, 2);
  });
});
for (const kind of ["daily", "weekly"]) {
  test(`${kind} briefing language changes require fresh exact approval`, async () => {
    await mounted(async (tree, data) => {
      await act(async () => {
        control(tree.root, "Trigger", "select").props.onChange({
          target: { value: kind }
        });
      });
      await act(async () => {
        control(
          tree.root,
          "Create a private daily/weekly briefing",
          "input"
        ).props.onChange({ target: { checked: true } });
      });
      await act(async () => {
        control(tree.root, "I approve this exact", "input").props.onChange({
          target: { checked: true }
        });
      });
      assert.equal(
        control(tree.root, "I approve this exact", "input").props.checked,
        true
      );
      await selectLanguage(tree, "bn");
      assert.equal(
        control(tree.root, "I approve this exact", "input").props.checked,
        false
      );
      assert.equal(
        tree.root.findByProps({ type: "submit" }).props.disabled,
        true
      );
      await submit(tree);
      assert.equal(
        data.requests.length,
        0,
        "a stale language approval must not create an automation"
      );
      await selectLanguage(tree, "en");
      assert.equal(
        control(tree.root, "I approve this exact", "input").props.checked,
        false,
        "changing back must not silently restore the old approval"
      );
      await selectLanguage(tree, "bn");
      const review = tree.root.findAllByType("fieldset").find(
        (item) => item.findAllByType("legend").some(
          (legend) => legend.children.includes("Approve this exact recurring briefing")
        )
      );
      assert.ok(review);
      assert.ok(
        review.findByType("p").children.some(
          (child) => typeof child === "string" && child.includes("Bangla")
        ),
        "the exact review must show the selected output language"
      );
      await act(async () => {
        control(tree.root, "I approve this exact", "input").props.onChange({
          target: { checked: true }
        });
      });
      await submit(tree);
      assert.equal(data.requests.length, 1);
      assert.equal(data.requests[0].input.output_language, "bn");
      assert.equal(data.requests[0].input.run_profile, "briefing");
      assert.equal(data.requests[0].input.schedule.kind, kind);
    });
  });
}
test("unchanged Bangla automation retries reuse the admitted request identity", async () => {
  await mounted(
    async (tree, data) => {
      await selectLanguage(tree, "bn");
      await submit(tree);
      assert.ok(
        tree.root.findAllByProps({ role: "alert" }).some(
          (item) => item.children.includes("automation admission response lost")
        )
      );
      await submit(tree);
      assert.equal(data.requests.length, 2);
      assert.equal(data.requests[0].key, data.requests[1].key);
      assert.deepEqual(
        data.requests.map((item) => item.input.output_language),
        ["bn", "bn"]
      );
      assert.equal(data.accepted.size, 1);
    },
    { lostResponse: true }
  );
});
test("changing output language after a lost response creates a distinct reviewed request", async () => {
  await mounted(
    async (tree, data) => {
      await submit(tree);
      await selectLanguage(tree, "bn");
      await submit(tree);
      assert.equal(data.requests.length, 2);
      assert.deepEqual(
        data.requests.map((item) => item.input.output_language),
        ["en", "bn"]
      );
      assert.notEqual(data.requests[0].key, data.requests[1].key);
      assert.equal(data.accepted.size, 2);
      assert.equal(tree.root.findAllByProps({ role: "alert" }).length, 0);
    },
    { lostResponse: true }
  );
});
test("named output languages and automatic selection use the existing automation contract", async () => {
  await mounted(async (tree, data) => {
    for (const tag of ["ar", "es", "hi", "auto"]) {
      const options = control(
        tree.root,
        "Output language",
        "select"
      ).findAllByType("option");
      assert.ok(
        options.some((option) => option.props.value === tag),
        `Missing selectable language: ${tag}`
      );
      await selectLanguage(tree, tag);
      await submit(tree);
      assert.equal(data.requests.at(-1)?.input.output_language, tag);
    }
  });
});
test("custom language tags bind exact briefing review and retry identity", async () => {
  await mounted(
    async (tree, data) => {
      await selectLanguage(tree, "custom");
      const enterTag = async (value) => {
        await act(async () => {
          control(tree.root, "Language code", "input").props.onChange({
            target: { value }
          });
        });
      };
      await act(async () => {
        control(
          tree.root,
          "Create a private daily/weekly briefing",
          "input"
        ).props.onChange({ target: { checked: true } });
      });
      const approval = () => control(tree.root, "I approve this exact", "input");
      const approve = async () => {
        await act(async () => {
          approval().props.onChange({ target: { checked: true } });
        });
      };
      for (const invalid2 of [
        "",
        "Brazilian Portuguese",
        "pt_BR",
        "zh-" + "a".repeat(33)
      ]) {
        await enterTag(invalid2);
        assert.equal(approval().props.disabled, true);
        assert.equal(
          tree.root.findByProps({ type: "submit" }).props.disabled,
          true
        );
        await submit(tree);
        assert.equal(data.requests.length, 0);
      }
      await enterTag("pt-BR");
      const review = tree.root.findAllByType("fieldset").find(
        (item) => item.findAllByType("legend").some(
          (legend) => legend.children.includes("Approve this exact recurring briefing")
        )
      );
      assert.ok(review);
      assert.ok(review.findByType("p").children.includes("pt-BR"));
      await approve();
      await submit(tree);
      await submit(tree);
      assert.deepEqual(
        data.requests.map((item) => item.input.output_language),
        ["pt-BR", "pt-BR"]
      );
      assert.equal(data.requests[0].key, data.requests[1].key);
      assert.equal(data.accepted.size, 1);
      await approve();
      await enterTag("zh-Hant");
      assert.equal(approval().props.checked, false);
      await submit(tree);
      assert.equal(data.requests.length, 2);
      await approve();
      await submit(tree);
      assert.equal(data.requests[2].input.output_language, "zh-Hant");
      assert.notEqual(data.requests[2].key, data.requests[1].key);
    },
    { lostResponse: true }
  );
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL2F1dG9tYXRpb25MYW5ndWFnZS50ZXN0LnRzeCIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci11aS9zcmMvQXV0b21hdGlvbldvcmtzcGFjZS50c3giLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2J1dHRvbi9CdXR0b24ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvdXNlLWJ1dHRvbi91c2VCdXR0b24ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AZmxvYXRpbmctdWkvdXRpbHMvZGlzdC9mbG9hdGluZy11aS51dGlscy5kb20ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy9zYWZlUmVhY3QubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy91c2VSZWZXaXRoSW5pdC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvY3JlYXRlTG9nT25jZS5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL2Vycm9yLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvbWVyZ2VPYmplY3RzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvbWVyZ2UtcHJvcHMvbWVyZ2VQcm9wcy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL2Zvcm1hdEVycm9yTWVzc2FnZS5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy9jb21wb3NpdGUvcm9vdC9Db21wb3NpdGVSb290Q29udGV4dC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L3V0aWxzL3VzZUZvY3VzYWJsZVdoZW5EaXNhYmxlZC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL293bmVyLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvdXRpbHMvZGlzcGF0Y2hDbGlja1dpdGhNb2RpZmllcnMubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvdXNlUmVuZGVyRWxlbWVudC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL3VzZU1lcmdlZFJlZnMubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy9nZXRSZWFjdEVsZW1lbnRSZWYubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy9yZWFjdFZlcnNpb24ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy93YXJuLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvZW1wdHkubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvZ2V0U3RhdGVBdHRyaWJ1dGVzUHJvcHMubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC91dGlscy9yZXNvbHZlQ2xhc3NOYW1lLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvdXRpbHMvcmVzb2x2ZVN0eWxlLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvY2xzeC9kaXN0L2Nsc3gubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9jbGFzcy12YXJpYW5jZS1hdXRob3JpdHkvZGlzdC9pbmRleC5tanMiLCAiLi4vLi4vLi4vcGFja2FnZXMvZGVzaWduLXN5c3RlbS9zcmMvY29tcG9uZW50cy91aS9idXR0b24udHN4IiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL3V0aWxzLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL2NsYXNzLWdyb3VwLXV0aWxzLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL2xydS1jYWNoZS50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9wYXJzZS1jbGFzcy1uYW1lLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL3NvcnQtbW9kaWZpZXJzLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL2NvbmZpZy11dGlscy50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9tZXJnZS1jbGFzc2xpc3QudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvdHctam9pbi50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9jcmVhdGUtdGFpbHdpbmQtbWVyZ2UudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvZnJvbS10aGVtZS50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi92YWxpZGF0b3JzLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL2RlZmF1bHQtY29uZmlnLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL21lcmdlLWNvbmZpZ3MudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvZXh0ZW5kLXRhaWx3aW5kLW1lcmdlLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL3R3LW1lcmdlLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Rlc2lnbi1zeXN0ZW0vc3JjL3V0aWxzL2NuLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnB1dC9JbnB1dC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ZpZWxkL2luZGV4LnBhcnRzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGQvcm9vdC9GaWVsZFJvb3QubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvZmllbGQtcm9vdC1jb250ZXh0L0ZpZWxkUm9vdENvbnRleHQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9maWVsZC9jb250cm9sL0ZpZWxkQ29udHJvbERhdGFBdHRyaWJ1dGVzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2ZpZWxkLWNvbnN0YW50cy9jb25zdGFudHMubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9maWVsZHNldC9yb290L0ZpZWxkc2V0Um9vdENvbnRleHQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvZm9ybS1jb250ZXh0L0Zvcm1Db250ZXh0Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci9MYWJlbGFibGVQcm92aWRlci5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL3VzZUlkLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvdXNlRm9yY2VkUmVyZW5kZXJpbmcubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvdXNlQmFzZVVpSWQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL0xhYmVsYWJsZUNvbnRleHQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL3VzZUxhYmVsYWJsZUlkLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvc2hhZG93RG9tLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL1RyYW5zaXRpb25TdGF0dXNEYXRhQXR0cmlidXRlcy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy9zdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvdXRpbHMvdXNlUmVnaXN0ZXJlZExhYmVsSWQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL3VzZUxhYmVsLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGQvcm9vdC91c2VGaWVsZFZhbGlkYXRpb24ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy91c2VPbk1vdW50Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvdXNlVGltZW91dC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ZpZWxkL3V0aWxzL2dldENvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvZmllbGQtcmVnaXN0ZXItY29udHJvbC91c2VGaWVsZENvbnRyb2xSZWdpc3RyYXRpb24ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9maWVsZC9sYWJlbC9GaWVsZExhYmVsLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGQvaXRlbS9GaWVsZEl0ZW1Db250ZXh0Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGQvZXJyb3IvRmllbGRFcnJvci5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy91c2VPcGVuQ2hhbmdlQ29tcGxldGUubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvdXNlQW5pbWF0aW9uc0ZpbmlzaGVkLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvdXNlQW5pbWF0aW9uRnJhbWUubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC91dGlscy9yZXNvbHZlUmVmLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvdXRpbHMvZ2V0RmluaXRlQW5pbWF0aW9ucy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy91c2VUcmFuc2l0aW9uU3RhdHVzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGQvZGVzY3JpcHRpb24vRmllbGREZXNjcmlwdGlvbi5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ZpZWxkL2NvbnRyb2wvRmllbGRDb250cm9sLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2ZpZWxkLXJvb3QtY29udGV4dC91c2VTZXRGaWVsZEZvY3VzZWQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvZmllbGQtcmVnaXN0ZXItY29udHJvbC91c2VSZWdpc3RlckZpZWxkQ29udHJvbC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy91c2VWYWx1ZUNoYW5nZWQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvY3JlYXRlQmFzZVVJRXZlbnREZXRhaWxzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL3JlYXNvbi1wYXJ0cy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ZpZWxkL3ZhbGlkaXR5L0ZpZWxkVmFsaWRpdHkubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9maWVsZC9pdGVtL0ZpZWxkSXRlbS5tanMiLCAiLi4vLi4vLi4vcGFja2FnZXMvZGVzaWduLXN5c3RlbS9zcmMvY29tcG9uZW50cy91aS9pbnB1dC50c3giLCAiLi4vLi4vLi4vcGFja2FnZXMvZGVzaWduLXN5c3RlbS9zcmMvY29tcG9uZW50cy9jb21tb24vRXJyb3JTdGF0ZS50c3giLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL3VpQ2xhc3Nlcy50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci11aS9zcmMvT3V0cHV0TGFuZ3VhZ2VQaWNrZXIudHN4IiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLXVpL3NyYy9mZWF0dXJlcy9hdXRvbWF0aW9ucy9BdXRvbWF0aW9uTm90aWZpY2F0aW9ucy50c3giXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCBhc3NlcnQgZnJvbSBcIm5vZGU6YXNzZXJ0L3N0cmljdFwiO1xuaW1wb3J0IHRlc3QgZnJvbSBcIm5vZGU6dGVzdFwiO1xuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHtcbiAgYWN0LFxuICBjcmVhdGUsXG4gIHR5cGUgUmVhY3RUZXN0SW5zdGFuY2UsXG4gIHR5cGUgUmVhY3RUZXN0UmVuZGVyZXIsXG59IGZyb20gXCJyZWFjdC10ZXN0LXJlbmRlcmVyXCI7XG5pbXBvcnQgQXV0b21hdGlvbldvcmtzcGFjZSBmcm9tIFwiLi9BdXRvbWF0aW9uV29ya3NwYWNlXCI7XG5pbXBvcnQge1xuICB0eXBlIENvd29ya2VyQ2xpZW50LFxuICB0eXBlIFBlcnNvbmFsQXV0b21hdGlvbixcbiAgdHlwZSBQZXJzb25hbEdvYWwsXG59IGZyb20gXCJAcnVraC9jb3dvcmtlci1jbGllbnRcIjtcblxudHlwZSBBdXRvbWF0aW9uSW5wdXQgPSBQYXJhbWV0ZXJzPENvd29ya2VyQ2xpZW50W1wiY3JlYXRlQXV0b21hdGlvblwiXT5bMF07XG5jb25zdCB0aW1lc3RhbXAgPSBcIjIwMjYtMTItMDVUMDA6MDA6MDBaXCI7XG5cbmZ1bmN0aW9uIGZpeHR1cmUoeyBsb3N0UmVzcG9uc2UgPSBmYWxzZSB9ID0ge30pIHtcbiAgY29uc3QgZ29hbDogUGVyc29uYWxHb2FsID0ge1xuICAgIGlkOiBcImdvYWwtc3R1ZHlcIixcbiAgICBvYmplY3RpdmU6IFwiUHJlcGFyZSB0aGUgcHJvamVjdCBicmllZmluZ1wiLFxuICAgIHN1Y2Nlc3NfY3JpdGVyaWE6IFtdLFxuICAgIGNvbnN0cmFpbnRzOiBbXSxcbiAgICBkZWFkbGluZV9hdDogbnVsbCxcbiAgICB0aW1lem9uZTogXCJBc2lhL0RoYWthXCIsXG4gICAgcHJvamVjdF9pZDogXCJwcm9qZWN0LXN0dWR5XCIsXG4gICAgcmV2aXNpb246IDIsXG4gICAgc3RhdGU6IFwiYWN0aXZlXCIsXG4gICAgbWlsZXN0b25lczogW10sXG4gICAgYnVkZ2V0OiB7IG1heF9ydW5zOiAyMCwgbWF4X3BsYW5uZXJfdG9rZW5zOiBudWxsIH0sXG4gICAgYXV0aG9yaXplZF9yZXNvdXJjZXM6IFtcbiAgICAgIHsga2luZDogXCJkb2N1bWVudFwiLCByZWZlcmVuY2U6IFwiZG9jdW1lbnQtc3lsbGFidXNcIiB9LFxuICAgIF0sXG4gICAgbmV4dF9yZXZpZXdfYXQ6IG51bGwsXG4gICAgY3JlYXRlZF9hdDogdGltZXN0YW1wLFxuICAgIHVwZGF0ZWRfYXQ6IHRpbWVzdGFtcCxcbiAgICBydW5fbGlua3M6IFtdLFxuICB9O1xuICBjb25zdCByZXF1ZXN0czogQXJyYXk8eyBpbnB1dDogQXV0b21hdGlvbklucHV0OyBrZXk6IHN0cmluZyB9PiA9IFtdO1xuICBjb25zdCBhY2NlcHRlZCA9IG5ldyBNYXA8XG4gICAgc3RyaW5nLFxuICAgIHsgZmluZ2VycHJpbnQ6IHN0cmluZzsgYXV0b21hdGlvbjogUGVyc29uYWxBdXRvbWF0aW9uIH1cbiAgPigpO1xuICBsZXQgbG9zZSA9IGxvc3RSZXNwb25zZTtcbiAgY29uc3QgY2xpZW50ID0ge1xuICAgIGdvYWxzOiBhc3luYyAoKSA9PiAoeyBlbmFibGVkOiB0cnVlLCBnb2FsczogW2dvYWxdIH0pLFxuICAgIGF1dG9tYXRpb25zOiBhc3luYyAoKSA9PiAoeyBlbmFibGVkOiB0cnVlLCBhdXRvbWF0aW9uczogW10gfSksXG4gICAgY29ubmVjdG9yUmVhZEdyYW50czogYXN5bmMgKCkgPT4gKHsgZW5hYmxlZDogZmFsc2UsIGdyYW50czogW10gfSksXG4gICAgbm90aWZpY2F0aW9uczogYXN5bmMgKCkgPT4gKHsgbm90aWZpY2F0aW9uczogW10gfSksXG4gICAgbm90aWZpY2F0aW9uUHJlZmVyZW5jZXM6IGFzeW5jICgpID0+ICh7XG4gICAgICBpbl9hcHBfZW5hYmxlZDogdHJ1ZSxcbiAgICAgIGF1dG9tYXRpb25fdXBkYXRlc19lbmFibGVkOiB0cnVlLFxuICAgICAgYnJvd3Nlcl9wdXNoX2VuYWJsZWQ6IGZhbHNlLFxuICAgIH0pLFxuICAgIG5vdGlmaWNhdGlvbkRpZ2VzdHM6IGFzeW5jICgpID0+ICh7IGRpZ2VzdHM6IFtdIH0pLFxuICAgIGJyb3dzZXJQdXNoQ29uZmlnOiBhc3luYyAoKSA9PiAoe1xuICAgICAgZW5hYmxlZDogZmFsc2UsXG4gICAgICBhcHBsaWNhdGlvbl9zZXJ2ZXJfa2V5OiBcIlwiLFxuICAgIH0pLFxuICAgIGNyZWF0ZUF1dG9tYXRpb246IGFzeW5jIChpbnB1dDogQXV0b21hdGlvbklucHV0LCBrZXk6IHN0cmluZykgPT4ge1xuICAgICAgcmVxdWVzdHMucHVzaCh7IGlucHV0LCBrZXkgfSk7XG4gICAgICBjb25zdCBmaW5nZXJwcmludCA9IEpTT04uc3RyaW5naWZ5KGlucHV0KTtcbiAgICAgIGNvbnN0IHJlcGxheSA9IGFjY2VwdGVkLmdldChrZXkpO1xuICAgICAgaWYgKHJlcGxheSAmJiByZXBsYXkuZmluZ2VycHJpbnQgIT09IGZpbmdlcnByaW50KVxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJpZGVtcG90ZW5jeV9jb25mbGljdFwiKTtcbiAgICAgIGNvbnN0IGF1dG9tYXRpb246IFBlcnNvbmFsQXV0b21hdGlvbiA9IHJlcGxheT8uYXV0b21hdGlvbiA/PyB7XG4gICAgICAgIC4uLmlucHV0LFxuICAgICAgICBpZDogYGF1dG9tYXRpb24tJHthY2NlcHRlZC5zaXplICsgMX1gLFxuICAgICAgICByZXZpc2lvbjogMSxcbiAgICAgICAgc3RhdGU6IFwiYWN0aXZlXCIsXG4gICAgICAgIHNjaGVkdWxlX2FwcGxpZWRfcmV2aXNpb246IG51bGwsXG4gICAgICAgIHNjaGVkdWxlX2FwcGxpZWRfZW5hYmxlZDogZmFsc2UsXG4gICAgICAgIHNjaGVkdWxlX2Vycm9yX2NvZGU6IG51bGwsXG4gICAgICAgIGNyZWF0ZWRfYXQ6IHRpbWVzdGFtcCxcbiAgICAgICAgdXBkYXRlZF9hdDogdGltZXN0YW1wLFxuICAgICAgfTtcbiAgICAgIGlmICghcmVwbGF5KSBhY2NlcHRlZC5zZXQoa2V5LCB7IGZpbmdlcnByaW50LCBhdXRvbWF0aW9uIH0pO1xuICAgICAgaWYgKGxvc2UpIHtcbiAgICAgICAgbG9zZSA9IGZhbHNlO1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJhdXRvbWF0aW9uIGFkbWlzc2lvbiByZXNwb25zZSBsb3N0XCIpO1xuICAgICAgfVxuICAgICAgcmV0dXJuIGF1dG9tYXRpb247XG4gICAgfSxcbiAgfTtcbiAgcmV0dXJuIHsgY2xpZW50LCByZXF1ZXN0cywgYWNjZXB0ZWQgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gbW91bnRlZChcbiAgYWN0aW9uOiAoXG4gICAgdHJlZTogUmVhY3RUZXN0UmVuZGVyZXIsXG4gICAgZGF0YTogUmV0dXJuVHlwZTx0eXBlb2YgZml4dHVyZT4sXG4gICkgPT4gUHJvbWlzZTx2b2lkPixcbiAgb3B0aW9ucz86IFBhcmFtZXRlcnM8dHlwZW9mIGZpeHR1cmU+WzBdLFxuKSB7XG4gIGNvbnN0IGRhdGEgPSBmaXh0dXJlKG9wdGlvbnMpO1xuICBsZXQgdHJlZSE6IFJlYWN0VGVzdFJlbmRlcmVyO1xuICB0cnkge1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICB0cmVlID0gY3JlYXRlKFxuICAgICAgICA8QXV0b21hdGlvbldvcmtzcGFjZVxuICAgICAgICAgIGNsaWVudD17ZGF0YS5jbGllbnQgYXMgdW5rbm93biBhcyBDb3dvcmtlckNsaWVudH1cbiAgICAgICAgLz4sXG4gICAgICApO1xuICAgIH0pO1xuICAgIGF3YWl0IGFjdGlvbih0cmVlLCBkYXRhKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBpZiAodHJlZSlcbiAgICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICAgIHRyZWUudW5tb3VudCgpO1xuICAgICAgfSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gY29udHJvbChcbiAgcm9vdDogUmVhY3RUZXN0SW5zdGFuY2UsXG4gIGxhYmVsOiBzdHJpbmcsXG4gIHR5cGU6IFwic2VsZWN0XCIgfCBcImlucHV0XCIsXG4pIHtcbiAgY29uc3QgcGFyZW50ID0gcm9vdFxuICAgIC5maW5kQWxsQnlUeXBlKFwibGFiZWxcIilcbiAgICAuZmluZCgoaXRlbSkgPT5cbiAgICAgIGl0ZW0uY2hpbGRyZW4uc29tZShcbiAgICAgICAgKGNoaWxkKSA9PiB0eXBlb2YgY2hpbGQgPT09IFwic3RyaW5nXCIgJiYgY2hpbGQudHJpbSgpLnN0YXJ0c1dpdGgobGFiZWwpLFxuICAgICAgKSxcbiAgICApO1xuICBhc3NlcnQub2socGFyZW50LCBgTWlzc2luZyBsYWJlbGxlZCBjb250cm9sOiAke2xhYmVsfWApO1xuICByZXR1cm4gcGFyZW50LmZpbmRCeVR5cGUodHlwZSk7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHNlbGVjdExhbmd1YWdlKHRyZWU6IFJlYWN0VGVzdFJlbmRlcmVyLCB2YWx1ZTogc3RyaW5nKSB7XG4gIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgY29udHJvbCh0cmVlLnJvb3QsIFwiT3V0cHV0IGxhbmd1YWdlXCIsIFwic2VsZWN0XCIpLnByb3BzLm9uQ2hhbmdlKHtcbiAgICAgIHRhcmdldDogeyB2YWx1ZSB9LFxuICAgIH0pO1xuICB9KTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gc3VibWl0KHRyZWU6IFJlYWN0VGVzdFJlbmRlcmVyKSB7XG4gIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgYXdhaXQgdHJlZS5yb290XG4gICAgICAuZmluZEJ5VHlwZShcImZvcm1cIilcbiAgICAgIC5wcm9wcy5vblN1Ym1pdCh7IHByZXZlbnREZWZhdWx0OiAoKSA9PiB1bmRlZmluZWQgfSk7XG4gIH0pO1xufVxuXG50ZXN0KFwibmV3IGF1dG9tYXRpb25zIHByZXNlcnZlIHRoZSBFbmdsaXNoIG91dHB1dCBkZWZhdWx0XCIsIGFzeW5jICgpID0+IHtcbiAgYXdhaXQgbW91bnRlZChhc3luYyAodHJlZSwgZGF0YSkgPT4ge1xuICAgIGF3YWl0IHN1Ym1pdCh0cmVlKTtcbiAgICBhc3NlcnQuZXF1YWwoZGF0YS5yZXF1ZXN0cy5sZW5ndGgsIDEpO1xuICAgIGFzc2VydC5lcXVhbChkYXRhLnJlcXVlc3RzWzBdLmlucHV0Lm91dHB1dF9sYW5ndWFnZSwgXCJlblwiKTtcbiAgfSk7XG59KTtcblxudGVzdChcInNlbGVjdGluZyBCYW5nbGEgc2VuZHMgdGhlIHJlcXVlc3RlZCBsYW5ndWFnZSB3aXRoIHRoZSBhdXRvbWF0aW9uXCIsIGFzeW5jICgpID0+IHtcbiAgYXdhaXQgbW91bnRlZChhc3luYyAodHJlZSwgZGF0YSkgPT4ge1xuICAgIGF3YWl0IHNlbGVjdExhbmd1YWdlKHRyZWUsIFwiYm5cIik7XG4gICAgYXdhaXQgc3VibWl0KHRyZWUpO1xuICAgIGFzc2VydC5lcXVhbChkYXRhLnJlcXVlc3RzLmxlbmd0aCwgMSk7XG4gICAgYXNzZXJ0LmVxdWFsKGRhdGEucmVxdWVzdHNbMF0uaW5wdXQub3V0cHV0X2xhbmd1YWdlLCBcImJuXCIpO1xuICAgIGFzc2VydC5lcXVhbChkYXRhLnJlcXVlc3RzWzBdLmlucHV0LmdvYWxfaWQsIFwiZ29hbC1zdHVkeVwiKTtcbiAgICBhc3NlcnQuZXF1YWwoZGF0YS5yZXF1ZXN0c1swXS5pbnB1dC5nb2FsX3JldmlzaW9uLCAyKTtcbiAgfSk7XG59KTtcblxuZm9yIChjb25zdCBraW5kIG9mIFtcImRhaWx5XCIsIFwid2Vla2x5XCJdIGFzIGNvbnN0KSB7XG4gIHRlc3QoYCR7a2luZH0gYnJpZWZpbmcgbGFuZ3VhZ2UgY2hhbmdlcyByZXF1aXJlIGZyZXNoIGV4YWN0IGFwcHJvdmFsYCwgYXN5bmMgKCkgPT4ge1xuICAgIGF3YWl0IG1vdW50ZWQoYXN5bmMgKHRyZWUsIGRhdGEpID0+IHtcbiAgICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICAgIGNvbnRyb2wodHJlZS5yb290LCBcIlRyaWdnZXJcIiwgXCJzZWxlY3RcIikucHJvcHMub25DaGFuZ2Uoe1xuICAgICAgICAgIHRhcmdldDogeyB2YWx1ZToga2luZCB9LFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgYXdhaXQgYWN0KGFzeW5jICgpID0+IHtcbiAgICAgICAgY29udHJvbChcbiAgICAgICAgICB0cmVlLnJvb3QsXG4gICAgICAgICAgXCJDcmVhdGUgYSBwcml2YXRlIGRhaWx5L3dlZWtseSBicmllZmluZ1wiLFxuICAgICAgICAgIFwiaW5wdXRcIixcbiAgICAgICAgKS5wcm9wcy5vbkNoYW5nZSh7IHRhcmdldDogeyBjaGVja2VkOiB0cnVlIH0gfSk7XG4gICAgICB9KTtcbiAgICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICAgIGNvbnRyb2wodHJlZS5yb290LCBcIkkgYXBwcm92ZSB0aGlzIGV4YWN0XCIsIFwiaW5wdXRcIikucHJvcHMub25DaGFuZ2Uoe1xuICAgICAgICAgIHRhcmdldDogeyBjaGVja2VkOiB0cnVlIH0sXG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgICBhc3NlcnQuZXF1YWwoXG4gICAgICAgIGNvbnRyb2wodHJlZS5yb290LCBcIkkgYXBwcm92ZSB0aGlzIGV4YWN0XCIsIFwiaW5wdXRcIikucHJvcHMuY2hlY2tlZCxcbiAgICAgICAgdHJ1ZSxcbiAgICAgICk7XG5cbiAgICAgIGF3YWl0IHNlbGVjdExhbmd1YWdlKHRyZWUsIFwiYm5cIik7XG4gICAgICBhc3NlcnQuZXF1YWwoXG4gICAgICAgIGNvbnRyb2wodHJlZS5yb290LCBcIkkgYXBwcm92ZSB0aGlzIGV4YWN0XCIsIFwiaW5wdXRcIikucHJvcHMuY2hlY2tlZCxcbiAgICAgICAgZmFsc2UsXG4gICAgICApO1xuICAgICAgYXNzZXJ0LmVxdWFsKFxuICAgICAgICB0cmVlLnJvb3QuZmluZEJ5UHJvcHMoeyB0eXBlOiBcInN1Ym1pdFwiIH0pLnByb3BzLmRpc2FibGVkLFxuICAgICAgICB0cnVlLFxuICAgICAgKTtcbiAgICAgIGF3YWl0IHN1Ym1pdCh0cmVlKTtcbiAgICAgIGFzc2VydC5lcXVhbChcbiAgICAgICAgZGF0YS5yZXF1ZXN0cy5sZW5ndGgsXG4gICAgICAgIDAsXG4gICAgICAgIFwiYSBzdGFsZSBsYW5ndWFnZSBhcHByb3ZhbCBtdXN0IG5vdCBjcmVhdGUgYW4gYXV0b21hdGlvblwiLFxuICAgICAgKTtcblxuICAgICAgYXdhaXQgc2VsZWN0TGFuZ3VhZ2UodHJlZSwgXCJlblwiKTtcbiAgICAgIGFzc2VydC5lcXVhbChcbiAgICAgICAgY29udHJvbCh0cmVlLnJvb3QsIFwiSSBhcHByb3ZlIHRoaXMgZXhhY3RcIiwgXCJpbnB1dFwiKS5wcm9wcy5jaGVja2VkLFxuICAgICAgICBmYWxzZSxcbiAgICAgICAgXCJjaGFuZ2luZyBiYWNrIG11c3Qgbm90IHNpbGVudGx5IHJlc3RvcmUgdGhlIG9sZCBhcHByb3ZhbFwiLFxuICAgICAgKTtcbiAgICAgIGF3YWl0IHNlbGVjdExhbmd1YWdlKHRyZWUsIFwiYm5cIik7XG4gICAgICBjb25zdCByZXZpZXcgPSB0cmVlLnJvb3RcbiAgICAgICAgLmZpbmRBbGxCeVR5cGUoXCJmaWVsZHNldFwiKVxuICAgICAgICAuZmluZCgoaXRlbSkgPT5cbiAgICAgICAgICBpdGVtXG4gICAgICAgICAgICAuZmluZEFsbEJ5VHlwZShcImxlZ2VuZFwiKVxuICAgICAgICAgICAgLnNvbWUoKGxlZ2VuZCkgPT5cbiAgICAgICAgICAgICAgbGVnZW5kLmNoaWxkcmVuLmluY2x1ZGVzKFwiQXBwcm92ZSB0aGlzIGV4YWN0IHJlY3VycmluZyBicmllZmluZ1wiKSxcbiAgICAgICAgICAgICksXG4gICAgICAgICk7XG4gICAgICBhc3NlcnQub2socmV2aWV3KTtcbiAgICAgIGFzc2VydC5vayhcbiAgICAgICAgcmV2aWV3XG4gICAgICAgICAgLmZpbmRCeVR5cGUoXCJwXCIpXG4gICAgICAgICAgLmNoaWxkcmVuLnNvbWUoXG4gICAgICAgICAgICAoY2hpbGQpID0+IHR5cGVvZiBjaGlsZCA9PT0gXCJzdHJpbmdcIiAmJiBjaGlsZC5pbmNsdWRlcyhcIkJhbmdsYVwiKSxcbiAgICAgICAgICApLFxuICAgICAgICBcInRoZSBleGFjdCByZXZpZXcgbXVzdCBzaG93IHRoZSBzZWxlY3RlZCBvdXRwdXQgbGFuZ3VhZ2VcIixcbiAgICAgICk7XG4gICAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4ge1xuICAgICAgICBjb250cm9sKHRyZWUucm9vdCwgXCJJIGFwcHJvdmUgdGhpcyBleGFjdFwiLCBcImlucHV0XCIpLnByb3BzLm9uQ2hhbmdlKHtcbiAgICAgICAgICB0YXJnZXQ6IHsgY2hlY2tlZDogdHJ1ZSB9LFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgYXdhaXQgc3VibWl0KHRyZWUpO1xuICAgICAgYXNzZXJ0LmVxdWFsKGRhdGEucmVxdWVzdHMubGVuZ3RoLCAxKTtcbiAgICAgIGFzc2VydC5lcXVhbChkYXRhLnJlcXVlc3RzWzBdLmlucHV0Lm91dHB1dF9sYW5ndWFnZSwgXCJiblwiKTtcbiAgICAgIGFzc2VydC5lcXVhbChkYXRhLnJlcXVlc3RzWzBdLmlucHV0LnJ1bl9wcm9maWxlLCBcImJyaWVmaW5nXCIpO1xuICAgICAgYXNzZXJ0LmVxdWFsKGRhdGEucmVxdWVzdHNbMF0uaW5wdXQuc2NoZWR1bGUua2luZCwga2luZCk7XG4gICAgfSk7XG4gIH0pO1xufVxuXG50ZXN0KFwidW5jaGFuZ2VkIEJhbmdsYSBhdXRvbWF0aW9uIHJldHJpZXMgcmV1c2UgdGhlIGFkbWl0dGVkIHJlcXVlc3QgaWRlbnRpdHlcIiwgYXN5bmMgKCkgPT4ge1xuICBhd2FpdCBtb3VudGVkKFxuICAgIGFzeW5jICh0cmVlLCBkYXRhKSA9PiB7XG4gICAgICBhd2FpdCBzZWxlY3RMYW5ndWFnZSh0cmVlLCBcImJuXCIpO1xuICAgICAgYXdhaXQgc3VibWl0KHRyZWUpO1xuICAgICAgYXNzZXJ0Lm9rKFxuICAgICAgICB0cmVlLnJvb3RcbiAgICAgICAgICAuZmluZEFsbEJ5UHJvcHMoeyByb2xlOiBcImFsZXJ0XCIgfSlcbiAgICAgICAgICAuc29tZSgoaXRlbSkgPT5cbiAgICAgICAgICAgIGl0ZW0uY2hpbGRyZW4uaW5jbHVkZXMoXCJhdXRvbWF0aW9uIGFkbWlzc2lvbiByZXNwb25zZSBsb3N0XCIpLFxuICAgICAgICAgICksXG4gICAgICApO1xuICAgICAgYXdhaXQgc3VibWl0KHRyZWUpO1xuICAgICAgYXNzZXJ0LmVxdWFsKGRhdGEucmVxdWVzdHMubGVuZ3RoLCAyKTtcbiAgICAgIGFzc2VydC5lcXVhbChkYXRhLnJlcXVlc3RzWzBdLmtleSwgZGF0YS5yZXF1ZXN0c1sxXS5rZXkpO1xuICAgICAgYXNzZXJ0LmRlZXBFcXVhbChcbiAgICAgICAgZGF0YS5yZXF1ZXN0cy5tYXAoKGl0ZW0pID0+IGl0ZW0uaW5wdXQub3V0cHV0X2xhbmd1YWdlKSxcbiAgICAgICAgW1wiYm5cIiwgXCJiblwiXSxcbiAgICAgICk7XG4gICAgICBhc3NlcnQuZXF1YWwoZGF0YS5hY2NlcHRlZC5zaXplLCAxKTtcbiAgICB9LFxuICAgIHsgbG9zdFJlc3BvbnNlOiB0cnVlIH0sXG4gICk7XG59KTtcblxudGVzdChcImNoYW5naW5nIG91dHB1dCBsYW5ndWFnZSBhZnRlciBhIGxvc3QgcmVzcG9uc2UgY3JlYXRlcyBhIGRpc3RpbmN0IHJldmlld2VkIHJlcXVlc3RcIiwgYXN5bmMgKCkgPT4ge1xuICBhd2FpdCBtb3VudGVkKFxuICAgIGFzeW5jICh0cmVlLCBkYXRhKSA9PiB7XG4gICAgICBhd2FpdCBzdWJtaXQodHJlZSk7XG4gICAgICBhd2FpdCBzZWxlY3RMYW5ndWFnZSh0cmVlLCBcImJuXCIpO1xuICAgICAgYXdhaXQgc3VibWl0KHRyZWUpO1xuICAgICAgYXNzZXJ0LmVxdWFsKGRhdGEucmVxdWVzdHMubGVuZ3RoLCAyKTtcbiAgICAgIGFzc2VydC5kZWVwRXF1YWwoXG4gICAgICAgIGRhdGEucmVxdWVzdHMubWFwKChpdGVtKSA9PiBpdGVtLmlucHV0Lm91dHB1dF9sYW5ndWFnZSksXG4gICAgICAgIFtcImVuXCIsIFwiYm5cIl0sXG4gICAgICApO1xuICAgICAgYXNzZXJ0Lm5vdEVxdWFsKGRhdGEucmVxdWVzdHNbMF0ua2V5LCBkYXRhLnJlcXVlc3RzWzFdLmtleSk7XG4gICAgICBhc3NlcnQuZXF1YWwoZGF0YS5hY2NlcHRlZC5zaXplLCAyKTtcbiAgICAgIGFzc2VydC5lcXVhbCh0cmVlLnJvb3QuZmluZEFsbEJ5UHJvcHMoeyByb2xlOiBcImFsZXJ0XCIgfSkubGVuZ3RoLCAwKTtcbiAgICB9LFxuICAgIHsgbG9zdFJlc3BvbnNlOiB0cnVlIH0sXG4gICk7XG59KTtcblxudGVzdChcIm5hbWVkIG91dHB1dCBsYW5ndWFnZXMgYW5kIGF1dG9tYXRpYyBzZWxlY3Rpb24gdXNlIHRoZSBleGlzdGluZyBhdXRvbWF0aW9uIGNvbnRyYWN0XCIsIGFzeW5jICgpID0+IHtcbiAgYXdhaXQgbW91bnRlZChhc3luYyAodHJlZSwgZGF0YSkgPT4ge1xuICAgIGZvciAoY29uc3QgdGFnIG9mIFtcImFyXCIsIFwiZXNcIiwgXCJoaVwiLCBcImF1dG9cIl0pIHtcbiAgICAgIGNvbnN0IG9wdGlvbnMgPSBjb250cm9sKFxuICAgICAgICB0cmVlLnJvb3QsXG4gICAgICAgIFwiT3V0cHV0IGxhbmd1YWdlXCIsXG4gICAgICAgIFwic2VsZWN0XCIsXG4gICAgICApLmZpbmRBbGxCeVR5cGUoXCJvcHRpb25cIik7XG4gICAgICBhc3NlcnQub2soXG4gICAgICAgIG9wdGlvbnMuc29tZSgob3B0aW9uKSA9PiBvcHRpb24ucHJvcHMudmFsdWUgPT09IHRhZyksXG4gICAgICAgIGBNaXNzaW5nIHNlbGVjdGFibGUgbGFuZ3VhZ2U6ICR7dGFnfWAsXG4gICAgICApO1xuICAgICAgYXdhaXQgc2VsZWN0TGFuZ3VhZ2UodHJlZSwgdGFnKTtcbiAgICAgIGF3YWl0IHN1Ym1pdCh0cmVlKTtcbiAgICAgIGFzc2VydC5lcXVhbChkYXRhLnJlcXVlc3RzLmF0KC0xKT8uaW5wdXQub3V0cHV0X2xhbmd1YWdlLCB0YWcpO1xuICAgIH1cbiAgfSk7XG59KTtcblxudGVzdChcImN1c3RvbSBsYW5ndWFnZSB0YWdzIGJpbmQgZXhhY3QgYnJpZWZpbmcgcmV2aWV3IGFuZCByZXRyeSBpZGVudGl0eVwiLCBhc3luYyAoKSA9PiB7XG4gIGF3YWl0IG1vdW50ZWQoXG4gICAgYXN5bmMgKHRyZWUsIGRhdGEpID0+IHtcbiAgICAgIGF3YWl0IHNlbGVjdExhbmd1YWdlKHRyZWUsIFwiY3VzdG9tXCIpO1xuICAgICAgY29uc3QgZW50ZXJUYWcgPSBhc3luYyAodmFsdWU6IHN0cmluZykgPT4ge1xuICAgICAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgIGNvbnRyb2wodHJlZS5yb290LCBcIkxhbmd1YWdlIGNvZGVcIiwgXCJpbnB1dFwiKS5wcm9wcy5vbkNoYW5nZSh7XG4gICAgICAgICAgICB0YXJnZXQ6IHsgdmFsdWUgfSxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgICB9O1xuICAgICAgYXdhaXQgYWN0KGFzeW5jICgpID0+IHtcbiAgICAgICAgY29udHJvbChcbiAgICAgICAgICB0cmVlLnJvb3QsXG4gICAgICAgICAgXCJDcmVhdGUgYSBwcml2YXRlIGRhaWx5L3dlZWtseSBicmllZmluZ1wiLFxuICAgICAgICAgIFwiaW5wdXRcIixcbiAgICAgICAgKS5wcm9wcy5vbkNoYW5nZSh7IHRhcmdldDogeyBjaGVja2VkOiB0cnVlIH0gfSk7XG4gICAgICB9KTtcbiAgICAgIGNvbnN0IGFwcHJvdmFsID0gKCkgPT5cbiAgICAgICAgY29udHJvbCh0cmVlLnJvb3QsIFwiSSBhcHByb3ZlIHRoaXMgZXhhY3RcIiwgXCJpbnB1dFwiKTtcbiAgICAgIGNvbnN0IGFwcHJvdmUgPSBhc3luYyAoKSA9PiB7XG4gICAgICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgYXBwcm92YWwoKS5wcm9wcy5vbkNoYW5nZSh7IHRhcmdldDogeyBjaGVja2VkOiB0cnVlIH0gfSk7XG4gICAgICAgIH0pO1xuICAgICAgfTtcblxuICAgICAgZm9yIChjb25zdCBpbnZhbGlkIG9mIFtcbiAgICAgICAgXCJcIixcbiAgICAgICAgXCJCcmF6aWxpYW4gUG9ydHVndWVzZVwiLFxuICAgICAgICBcInB0X0JSXCIsXG4gICAgICAgIFwiemgtXCIgKyBcImFcIi5yZXBlYXQoMzMpLFxuICAgICAgXSkge1xuICAgICAgICBhd2FpdCBlbnRlclRhZyhpbnZhbGlkKTtcbiAgICAgICAgYXNzZXJ0LmVxdWFsKGFwcHJvdmFsKCkucHJvcHMuZGlzYWJsZWQsIHRydWUpO1xuICAgICAgICBhc3NlcnQuZXF1YWwoXG4gICAgICAgICAgdHJlZS5yb290LmZpbmRCeVByb3BzKHsgdHlwZTogXCJzdWJtaXRcIiB9KS5wcm9wcy5kaXNhYmxlZCxcbiAgICAgICAgICB0cnVlLFxuICAgICAgICApO1xuICAgICAgICBhd2FpdCBzdWJtaXQodHJlZSk7XG4gICAgICAgIGFzc2VydC5lcXVhbChkYXRhLnJlcXVlc3RzLmxlbmd0aCwgMCk7XG4gICAgICB9XG5cbiAgICAgIGF3YWl0IGVudGVyVGFnKFwicHQtQlJcIik7XG4gICAgICBjb25zdCByZXZpZXcgPSB0cmVlLnJvb3RcbiAgICAgICAgLmZpbmRBbGxCeVR5cGUoXCJmaWVsZHNldFwiKVxuICAgICAgICAuZmluZCgoaXRlbSkgPT5cbiAgICAgICAgICBpdGVtXG4gICAgICAgICAgICAuZmluZEFsbEJ5VHlwZShcImxlZ2VuZFwiKVxuICAgICAgICAgICAgLnNvbWUoKGxlZ2VuZCkgPT5cbiAgICAgICAgICAgICAgbGVnZW5kLmNoaWxkcmVuLmluY2x1ZGVzKFwiQXBwcm92ZSB0aGlzIGV4YWN0IHJlY3VycmluZyBicmllZmluZ1wiKSxcbiAgICAgICAgICAgICksXG4gICAgICAgICk7XG4gICAgICBhc3NlcnQub2socmV2aWV3KTtcbiAgICAgIGFzc2VydC5vayhyZXZpZXcuZmluZEJ5VHlwZShcInBcIikuY2hpbGRyZW4uaW5jbHVkZXMoXCJwdC1CUlwiKSk7XG4gICAgICBhd2FpdCBhcHByb3ZlKCk7XG4gICAgICBhd2FpdCBzdWJtaXQodHJlZSk7XG4gICAgICBhd2FpdCBzdWJtaXQodHJlZSk7XG4gICAgICBhc3NlcnQuZGVlcEVxdWFsKFxuICAgICAgICBkYXRhLnJlcXVlc3RzLm1hcCgoaXRlbSkgPT4gaXRlbS5pbnB1dC5vdXRwdXRfbGFuZ3VhZ2UpLFxuICAgICAgICBbXCJwdC1CUlwiLCBcInB0LUJSXCJdLFxuICAgICAgKTtcbiAgICAgIGFzc2VydC5lcXVhbChkYXRhLnJlcXVlc3RzWzBdLmtleSwgZGF0YS5yZXF1ZXN0c1sxXS5rZXkpO1xuICAgICAgYXNzZXJ0LmVxdWFsKGRhdGEuYWNjZXB0ZWQuc2l6ZSwgMSk7XG5cbiAgICAgIGF3YWl0IGFwcHJvdmUoKTtcbiAgICAgIGF3YWl0IGVudGVyVGFnKFwiemgtSGFudFwiKTtcbiAgICAgIGFzc2VydC5lcXVhbChhcHByb3ZhbCgpLnByb3BzLmNoZWNrZWQsIGZhbHNlKTtcbiAgICAgIGF3YWl0IHN1Ym1pdCh0cmVlKTtcbiAgICAgIGFzc2VydC5lcXVhbChkYXRhLnJlcXVlc3RzLmxlbmd0aCwgMik7XG4gICAgICBhd2FpdCBhcHByb3ZlKCk7XG4gICAgICBhd2FpdCBzdWJtaXQodHJlZSk7XG4gICAgICBhc3NlcnQuZXF1YWwoZGF0YS5yZXF1ZXN0c1syXS5pbnB1dC5vdXRwdXRfbGFuZ3VhZ2UsIFwiemgtSGFudFwiKTtcbiAgICAgIGFzc2VydC5ub3RFcXVhbChkYXRhLnJlcXVlc3RzWzJdLmtleSwgZGF0YS5yZXF1ZXN0c1sxXS5rZXkpO1xuICAgIH0sXG4gICAgeyBsb3N0UmVzcG9uc2U6IHRydWUgfSxcbiAgKTtcbn0pO1xuIiwgImltcG9ydCB7IHVzZUVmZmVjdCwgdXNlTWVtbywgdXNlUmVmLCB1c2VTdGF0ZSwgdHlwZSBGb3JtRXZlbnQgfSBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB0eXBlIHsgQ293b3JrZXJDbGllbnQgfSBmcm9tIFwiQHJ1a2gvY293b3JrZXItY2xpZW50XCI7XG5pbXBvcnQge1xuICB0eXBlIEFnZW50Tm90aWZpY2F0aW9uLFxuICB0eXBlIEF1dG9tYXRpb25IaXN0b3J5SXRlbSxcbiAgdHlwZSBCcm93c2VyUHVzaENvbmZpZyxcbiAgdHlwZSBDb25uZWN0b3JSZWFkR3JhbnQsXG4gIHR5cGUgTm90aWZpY2F0aW9uRGlnZXN0LFxuICB0eXBlIE5vdGlmaWNhdGlvblByZWZlcmVuY2VzLFxuICB0eXBlIFBlcnNvbmFsQXV0b21hdGlvbixcbiAgdHlwZSBQZXJzb25hbEdvYWwsXG59IGZyb20gXCJAcnVraC9jb3dvcmtlci1jbGllbnRcIjtcbmltcG9ydCBPdXRwdXRMYW5ndWFnZVBpY2tlciwge1xuICBvdXRwdXRMYW5ndWFnZXMsXG4gIHZhbGlkQ3VzdG9tTGFuZ3VhZ2VUYWcsXG59IGZyb20gXCIuL091dHB1dExhbmd1YWdlUGlja2VyXCI7XG5cbmltcG9ydCB7IEF1dG9tYXRpb25Ob3RpZmljYXRpb25zIH0gZnJvbSBcIi4vZmVhdHVyZXMvYXV0b21hdGlvbnMvQXV0b21hdGlvbk5vdGlmaWNhdGlvbnNcIjtcbmltcG9ydCB7IEJ1dHRvbiB9IGZyb20gXCJAcnVraC9kZXNpZ24tc3lzdGVtXCI7XG5pbXBvcnQge1xuICBjd0FnZW50UnVuQ2xhc3MsXG4gIGN3Q29tcG9zZUNsYXNzLFxuICBjd0VtcHR5Q2xhc3MsXG4gIGN3RXJyb3JDbGFzcyxcbiAgY3dFeWVicm93Q2xhc3MsXG4gIGN3RmllbGRMYWJlbENsYXNzLFxuICBjd0ZpZWxkc2V0Q2xhc3MsXG4gIGN3RmluZXByaW50Q2xhc3MsXG4gIGN3SGlzdG9yeUxpc3RDbGFzcyxcbiAgY3dJbnB1dENsYXNzLFxuICBjd0xheW91dENsYXNzLFxuICBjd05vdGljZUNsYXNzLFxuICBjd1ByaW1hcnlCdG5DbGFzcyxcbiAgY3dQcmltYXJ5Q29tcGFjdENsYXNzLFxuICBjd1NlY29uZGFyeUJ0bkNsYXNzLFxuICBjd1RleHRCdG5DbGFzcyxcbn0gZnJvbSBcIi4vdWlDbGFzc2VzXCI7XG5jb25zdCBEQVlTID0gW1wibW9uXCIsIFwidHVlXCIsIFwid2VkXCIsIFwidGh1XCIsIFwiZnJpXCIsIFwic2F0XCIsIFwic3VuXCJdIGFzIGNvbnN0O1xuY29uc3QgUFJPQUNUSVZFX1RPT0xTOiB7XG4gIGlkOiBQZXJzb25hbEF1dG9tYXRpb25bXCJ0b29sX2FsbG93bGlzdFwiXVtudW1iZXJdO1xuICBsYWJlbDogc3RyaW5nO1xufVtdID0gW1xuICB7IGlkOiBcImRhaWx5X3BsYW4uY3JlYXRlXCIsIGxhYmVsOiBcIlBsYW5zXCIgfSxcbiAgeyBpZDogXCJyZXBvcnQuY3JlYXRlXCIsIGxhYmVsOiBcIlJlcG9ydHNcIiB9LFxuICB7IGlkOiBcImVtYWlsLmRyYWZ0XCIsIGxhYmVsOiBcIkVtYWlsIGRyYWZ0c1wiIH0sXG4gIHsgaWQ6IFwibWVldGluZy5wcmVwYXJlXCIsIGxhYmVsOiBcIk1lZXRpbmcgcHJlcFwiIH0sXG4gIHsgaWQ6IFwiZG9jdW1lbnQuY3JlYXRlXCIsIGxhYmVsOiBcIkRvY3VtZW50c1wiIH0sXG4gIHsgaWQ6IFwiY2FyZWVyLmNyZWF0ZVwiLCBsYWJlbDogXCJDYXJlZXIgZG9jdW1lbnRzXCIgfSxcbiAgeyBpZDogXCJzb2NpYWwuZHJhZnRcIiwgbGFiZWw6IFwiU29jaWFsIGRyYWZ0c1wiIH0sXG4gIHsgaWQ6IFwicGVyc29uYWxfcGxhbi5jcmVhdGVcIiwgbGFiZWw6IFwiUGVyc29uYWwgcGxhbnNcIiB9LFxuXTtcbmNvbnN0IG1lc3NhZ2UgPSAoZXJyb3I6IHVua25vd24pID0+XG4gIGVycm9yIGluc3RhbmNlb2YgRXJyb3JcbiAgICA/IGVycm9yLm1lc3NhZ2VcbiAgICA6IFwiVGhpcyBhdXRvbWF0aW9uIGFjdGlvbiBjb3VsZCBub3QgZmluaXNoLlwiO1xuXG5mdW5jdGlvbiBmdXR1cmVPbmVUaW1lSW5zdGFudCh2YWx1ZTogc3RyaW5nKTogYm9vbGVhbiB7XG4gIHJldHVybiAoXG4gICAgL15cXGR7NH0tXFxkezJ9LVxcZHsyfVRcXGR7Mn06XFxkezJ9KD86OlxcZHsyfSk/KD86WnxbKy1dXFxkezJ9OlxcZHsyfSkkLy50ZXN0KFxuICAgICAgdmFsdWUsXG4gICAgKSAmJiBEYXRlLnBhcnNlKHZhbHVlKSA+IERhdGUubm93KClcbiAgKTtcbn1cblxuZnVuY3Rpb24gYXBwbGljYXRpb25TZXJ2ZXJLZXkodmFsdWU6IHN0cmluZyk6IEFycmF5QnVmZmVyIHtcbiAgY29uc3Qgbm9ybWFsaXplZCA9IHZhbHVlLnJlcGxhY2UoLy0vZywgXCIrXCIpLnJlcGxhY2UoL18vZywgXCIvXCIpO1xuICBjb25zdCBkZWNvZGVkID0gYXRvYihcbiAgICBub3JtYWxpemVkICsgXCI9XCIucmVwZWF0KCg0IC0gKG5vcm1hbGl6ZWQubGVuZ3RoICUgNCkpICUgNCksXG4gICk7XG4gIGNvbnN0IGJ5dGVzID0gVWludDhBcnJheS5mcm9tKGRlY29kZWQsIChjaGFyKSA9PiBjaGFyLmNoYXJDb2RlQXQoMCkpO1xuICByZXR1cm4gYnl0ZXMuYnVmZmVyLnNsaWNlKFxuICAgIGJ5dGVzLmJ5dGVPZmZzZXQsXG4gICAgYnl0ZXMuYnl0ZU9mZnNldCArIGJ5dGVzLmJ5dGVMZW5ndGgsXG4gICkgYXMgQXJyYXlCdWZmZXI7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIEF1dG9tYXRpb25Xb3Jrc3BhY2Uoe1xuICBjbGllbnQsXG59OiB7XG4gIGNsaWVudDogQ293b3JrZXJDbGllbnQ7XG59KSB7XG4gIGNvbnN0IFtlbmFibGVkLCBzZXRFbmFibGVkXSA9IHVzZVN0YXRlPGJvb2xlYW4gfCBudWxsPihudWxsKTtcbiAgY29uc3QgW2dvYWxzLCBzZXRHb2Fsc10gPSB1c2VTdGF0ZTxQZXJzb25hbEdvYWxbXT4oW10pO1xuICBjb25zdCBbYXV0b21hdGlvbnMsIHNldEF1dG9tYXRpb25zXSA9IHVzZVN0YXRlPFBlcnNvbmFsQXV0b21hdGlvbltdPihbXSk7XG4gIGNvbnN0IFtjb25uZWN0b3JHcmFudHMsIHNldENvbm5lY3RvckdyYW50c10gPSB1c2VTdGF0ZTxDb25uZWN0b3JSZWFkR3JhbnRbXT4oXG4gICAgW10sXG4gICk7XG4gIGNvbnN0IFtub3RpZmljYXRpb25zLCBzZXROb3RpZmljYXRpb25zXSA9IHVzZVN0YXRlPEFnZW50Tm90aWZpY2F0aW9uW10+KFtdKTtcbiAgY29uc3QgW2RpZ2VzdHMsIHNldERpZ2VzdHNdID0gdXNlU3RhdGU8Tm90aWZpY2F0aW9uRGlnZXN0W10+KFtdKTtcbiAgY29uc3QgW2dyb3VwTm90aWNlcywgc2V0R3JvdXBOb3RpY2VzXSA9IHVzZVN0YXRlKGZhbHNlKTtcbiAgY29uc3QgW25vdGlmaWNhdGlvblByZWZlcmVuY2VzLCBzZXROb3RpZmljYXRpb25QcmVmZXJlbmNlc10gPVxuICAgIHVzZVN0YXRlPE5vdGlmaWNhdGlvblByZWZlcmVuY2VzIHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IFticm93c2VyUHVzaENvbmZpZywgc2V0QnJvd3NlclB1c2hDb25maWddID1cbiAgICB1c2VTdGF0ZTxCcm93c2VyUHVzaENvbmZpZyB8IG51bGw+KG51bGwpO1xuICBjb25zdCBbYnJvd3NlclB1c2hEZXZpY2VBY3RpdmUsIHNldEJyb3dzZXJQdXNoRGV2aWNlQWN0aXZlXSA9IHVzZVN0YXRlKGZhbHNlKTtcbiAgY29uc3QgW2dvYWxJZCwgc2V0R29hbElkXSA9IHVzZVN0YXRlKFwiXCIpO1xuICBjb25zdCBba2luZCwgc2V0S2luZF0gPSB1c2VTdGF0ZTxcbiAgICB8IFwiZGFpbHlcIlxuICAgIHwgXCJ3ZWVrbHlcIlxuICAgIHwgXCJyZW1pbmRlclwiXG4gICAgfCBcIm9uY2VcIlxuICAgIHwgXCJldmVudFwiXG4gICAgfCBcIm1lZXRpbmdcIlxuICAgIHwgXCJlbWFpbFwiXG4gICAgfCBcImRlYWRsaW5lXCJcbiAgICB8IFwicHJvYWN0aXZlXCJcbiAgPihcImRhaWx5XCIpO1xuICBjb25zdCBbZXZlbnRHcmFudElkLCBzZXRFdmVudEdyYW50SWRdID0gdXNlU3RhdGUoXCJcIik7XG4gIGNvbnN0IFtlbWFpbEdyYW50SWQsIHNldEVtYWlsR3JhbnRJZF0gPSB1c2VTdGF0ZShcIlwiKTtcbiAgY29uc3QgW21lZXRpbmdHcmFudElkLCBzZXRNZWV0aW5nR3JhbnRJZF0gPSB1c2VTdGF0ZShcIlwiKTtcbiAgY29uc3QgW21lZXRpbmdFbWFpbEdyYW50SWRzLCBzZXRNZWV0aW5nRW1haWxHcmFudElkc10gPSB1c2VTdGF0ZTxzdHJpbmdbXT4oXG4gICAgW10sXG4gICk7XG4gIGNvbnN0IFttZWV0aW5nUHJlcGFyYXRpb25NaW51dGVzLCBzZXRNZWV0aW5nUHJlcGFyYXRpb25NaW51dGVzXSA9XG4gICAgdXNlU3RhdGUoMzApO1xuICBjb25zdCBbYnJpZWZpbmcsIHNldEJyaWVmaW5nXSA9IHVzZVN0YXRlKGZhbHNlKTtcbiAgY29uc3QgW2JyaWVmaW5nR3JhbnRJZHMsIHNldEJyaWVmaW5nR3JhbnRJZHNdID0gdXNlU3RhdGU8c3RyaW5nW10+KFtdKTtcbiAgY29uc3QgW3Byb2FjdGl2ZUdyYW50SWRzLCBzZXRQcm9hY3RpdmVHcmFudElkc10gPSB1c2VTdGF0ZTxzdHJpbmdbXT4oW10pO1xuICBjb25zdCBbcHJvYWN0aXZlVG9vbHMsIHNldFByb2FjdGl2ZVRvb2xzXSA9IHVzZVN0YXRlPFxuICAgIFBlcnNvbmFsQXV0b21hdGlvbltcInRvb2xfYWxsb3dsaXN0XCJdXG4gID4oW1wiZGFpbHlfcGxhbi5jcmVhdGVcIl0pO1xuICBjb25zdCBbd2Vla2RheXMsIHNldFdlZWtkYXlzXSA9IHVzZVN0YXRlPHN0cmluZ1tdPihbXG4gICAgXCJtb25cIixcbiAgICBcInR1ZVwiLFxuICAgIFwid2VkXCIsXG4gICAgXCJ0aHVcIixcbiAgICBcImZyaVwiLFxuICBdKTtcbiAgY29uc3QgW2F0LCBzZXRBdF0gPSB1c2VTdGF0ZShcIjA4OjAwXCIpO1xuICBjb25zdCBbb25jZUF0LCBzZXRPbmNlQXRdID0gdXNlU3RhdGUoXCJcIik7XG4gIGNvbnN0IFtlZGl0T25jZUF0LCBzZXRFZGl0T25jZUF0XSA9IHVzZVN0YXRlKFwiXCIpO1xuICBjb25zdCBbdGltZXpvbmUsIHNldFRpbWV6b25lXSA9IHVzZVN0YXRlKFxuICAgICgpID0+IEludGwuRGF0ZVRpbWVGb3JtYXQoKS5yZXNvbHZlZE9wdGlvbnMoKS50aW1lWm9uZSB8fCBcIlVUQ1wiLFxuICApO1xuICBjb25zdCBbbGFuZ3VhZ2VDaG9pY2UsIHNldExhbmd1YWdlQ2hvaWNlXSA9IHVzZVN0YXRlKFwiZW5cIik7XG4gIGNvbnN0IFtjdXN0b21MYW5ndWFnZSwgc2V0Q3VzdG9tTGFuZ3VhZ2VdID0gdXNlU3RhdGUoXCJcIik7XG4gIGNvbnN0IG91dHB1dExhbmd1YWdlID1cbiAgICBsYW5ndWFnZUNob2ljZSA9PT0gXCJjdXN0b21cIiA/IGN1c3RvbUxhbmd1YWdlIDogbGFuZ3VhZ2VDaG9pY2U7XG4gIGNvbnN0IGxhbmd1YWdlVmFsaWQgPVxuICAgIGxhbmd1YWdlQ2hvaWNlICE9PSBcImN1c3RvbVwiIHx8IHZhbGlkQ3VzdG9tTGFuZ3VhZ2VUYWcoY3VzdG9tTGFuZ3VhZ2UpO1xuICBjb25zdCBsYW5ndWFnZUxhYmVsID1cbiAgICBvdXRwdXRMYW5ndWFnZXMuZmluZCgoW2NvZGVdKSA9PiBjb2RlID09PSBvdXRwdXRMYW5ndWFnZSk/LlsxXSA/P1xuICAgIG91dHB1dExhbmd1YWdlO1xuICBjb25zdCBbcXVpZXQsIHNldFF1aWV0XSA9IHVzZVN0YXRlKHRydWUpO1xuICBjb25zdCBbZXhwaXJlc0F0TG9jYWwsIHNldEV4cGlyZXNBdExvY2FsXSA9IHVzZVN0YXRlKCgpID0+IHtcbiAgICBjb25zdCB2YWx1ZSA9IG5ldyBEYXRlKERhdGUubm93KCkgKyA4ICogMjQgKiA2MCAqIDYwICogMTAwMCk7XG4gICAgdmFsdWUuc2V0TWludXRlcyh2YWx1ZS5nZXRNaW51dGVzKCkgLSB2YWx1ZS5nZXRUaW1lem9uZU9mZnNldCgpKTtcbiAgICByZXR1cm4gdmFsdWUudG9JU09TdHJpbmcoKS5zbGljZSgwLCAxNik7XG4gIH0pO1xuICBjb25zdCBbYnVzeSwgc2V0QnVzeV0gPSB1c2VTdGF0ZShcIlwiKTtcbiAgY29uc3QgW2Vycm9yLCBzZXRFcnJvcl0gPSB1c2VTdGF0ZShcIlwiKTtcbiAgY29uc3QgW25vdGljZSwgc2V0Tm90aWNlXSA9IHVzZVN0YXRlKFwiXCIpO1xuICBjb25zdCBbYXV0b21hdGlvbkhpc3RvcnksIHNldEF1dG9tYXRpb25IaXN0b3J5XSA9IHVzZVN0YXRlPFxuICAgIFJlY29yZDxzdHJpbmcsIEF1dG9tYXRpb25IaXN0b3J5SXRlbVtdPlxuICA+KHt9KTtcbiAgY29uc3QgW2hpc3RvcnlPcGVuLCBzZXRIaXN0b3J5T3Blbl0gPSB1c2VTdGF0ZTxzdHJpbmcgfCBudWxsPihudWxsKTtcbiAgY29uc3QgW2VkaXRpbmdJZCwgc2V0RWRpdGluZ0lkXSA9IHVzZVN0YXRlPHN0cmluZyB8IG51bGw+KG51bGwpO1xuICBjb25zdCBbZWRpdFRpbWUsIHNldEVkaXRUaW1lXSA9IHVzZVN0YXRlKFwiMDg6MDBcIik7XG4gIGNvbnN0IFtlZGl0UHJlcGFyYXRpb25NaW51dGVzLCBzZXRFZGl0UHJlcGFyYXRpb25NaW51dGVzXSA9IHVzZVN0YXRlKDMwKTtcbiAgY29uc3QgY3JlYXRlS2V5ID0gdXNlUmVmKFwiXCIpO1xuICBjb25zdCBbYWNjZXB0ZWRCcmllZmluZ1NjaGVkdWxlLCBzZXRBY2NlcHRlZEJyaWVmaW5nU2NoZWR1bGVdID0gdXNlU3RhdGU8XG4gICAgc3RyaW5nIHwgbnVsbFxuICA+KG51bGwpO1xuXG4gIGNvbnN0IHNlbGVjdGVkR29hbCA9IHVzZU1lbW8oXG4gICAgKCkgPT4gZ29hbHMuZmluZCgoaXRlbSkgPT4gaXRlbS5pZCA9PT0gZ29hbElkKSA/PyBudWxsLFxuICAgIFtnb2FscywgZ29hbElkXSxcbiAgKTtcbiAgY29uc3Qgc2VsZWN0ZWRHb2FsRG9jdW1lbnRDb3VudCA9XG4gICAgc2VsZWN0ZWRHb2FsPy5hdXRob3JpemVkX3Jlc291cmNlcy5maWx0ZXIoXG4gICAgICAoc291cmNlKSA9PiBzb3VyY2Uua2luZCA9PT0gXCJkb2N1bWVudFwiLFxuICAgICkubGVuZ3RoID8/IDA7XG4gIGNvbnN0IGJyaWVmaW5nU2NvcGVSZWFkeSA9IEJvb2xlYW4oXG4gICAgc2VsZWN0ZWRHb2FsPy5wcm9qZWN0X2lkICYmXG4gICAgc2VsZWN0ZWRHb2FsRG9jdW1lbnRDb3VudCA+PSAxICYmXG4gICAgc2VsZWN0ZWRHb2FsRG9jdW1lbnRDb3VudCA8PSA1LFxuICApO1xuICBjb25zdCBicmllZmluZ0V4cGlyeVRpbWVzdGFtcCA9IGV4cGlyZXNBdExvY2FsXG4gICAgPyBuZXcgRGF0ZShleHBpcmVzQXRMb2NhbCkuZ2V0VGltZSgpXG4gICAgOiBOdW1iZXIuTmFOO1xuICBjb25zdCBicmllZmluZ0V4cGlyeVJlYWR5ID1cbiAgICBOdW1iZXIuaXNGaW5pdGUoYnJpZWZpbmdFeHBpcnlUaW1lc3RhbXApICYmXG4gICAgYnJpZWZpbmdFeHBpcnlUaW1lc3RhbXAgPiBEYXRlLm5vdygpO1xuICBjb25zdCBicmllZmluZ1NjaGVkdWxlU25hcHNob3QgPSBKU09OLnN0cmluZ2lmeShbXG4gICAgc2VsZWN0ZWRHb2FsPy5pZCxcbiAgICBzZWxlY3RlZEdvYWw/LnJldmlzaW9uLFxuICAgIHNlbGVjdGVkR29hbD8ucHJvamVjdF9pZCxcbiAgICBzZWxlY3RlZEdvYWw/LmF1dGhvcml6ZWRfcmVzb3VyY2VzLFxuICAgIGtpbmQsXG4gICAgYnJpZWZpbmcsXG4gICAgYXQsXG4gICAgdGltZXpvbmUsXG4gICAgb3V0cHV0TGFuZ3VhZ2UsXG4gICAgcXVpZXQsXG4gICAgZXhwaXJlc0F0TG9jYWwsXG4gICAga2luZCA9PT0gXCJ3ZWVrbHlcIiA/IHdlZWtkYXlzIDogW10sXG4gICAgYnJpZWZpbmdHcmFudElkcyxcbiAgXSk7XG4gIGNvbnN0IGJyaWVmaW5nU2NoZWR1bGVBcHByb3ZlZCA9XG4gICAgYWNjZXB0ZWRCcmllZmluZ1NjaGVkdWxlID09PSBicmllZmluZ1NjaGVkdWxlU25hcHNob3Q7XG4gIGNvbnN0IGFjdGl2ZUNvbm5lY3RvckdyYW50cyA9IHVzZU1lbW8oXG4gICAgKCkgPT4gY29ubmVjdG9yR3JhbnRzLmZpbHRlcigoaXRlbSkgPT4gaXRlbS5zdGF0ZSA9PT0gXCJhY3RpdmVcIiksXG4gICAgW2Nvbm5lY3RvckdyYW50c10sXG4gICk7XG4gIGNvbnN0IGFjdGl2ZUNhbGVuZGFyR3JhbnRzID0gdXNlTWVtbyhcbiAgICAoKSA9PlxuICAgICAgYWN0aXZlQ29ubmVjdG9yR3JhbnRzLmZpbHRlcihcbiAgICAgICAgKGl0ZW0pID0+IGl0ZW0uY2FwYWJpbGl0eSA9PT0gXCJjYWxlbmRhcl9yZWFkXCIsXG4gICAgICApLFxuICAgIFthY3RpdmVDb25uZWN0b3JHcmFudHNdLFxuICApO1xuICBjb25zdCBhY3RpdmVFbWFpbEdyYW50cyA9IHVzZU1lbW8oXG4gICAgKCkgPT5cbiAgICAgIGFjdGl2ZUNvbm5lY3RvckdyYW50cy5maWx0ZXIoKGl0ZW0pID0+IGl0ZW0uY2FwYWJpbGl0eSA9PT0gXCJlbWFpbF9yZWFkXCIpLFxuICAgIFthY3RpdmVDb25uZWN0b3JHcmFudHNdLFxuICApO1xuXG4gIGFzeW5jIGZ1bmN0aW9uIGN1cnJlbnRCcm93c2VyUHVzaERldmljZShzaWduYWw/OiBBYm9ydFNpZ25hbCkge1xuICAgIGlmICghKFwic2VydmljZVdvcmtlclwiIGluIG5hdmlnYXRvcikpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCByZWdpc3RyYXRpb24gPSBhd2FpdCBuYXZpZ2F0b3Iuc2VydmljZVdvcmtlci5nZXRSZWdpc3RyYXRpb24oXCIvXCIpO1xuICAgIGNvbnN0IHN1YnNjcmlwdGlvbiA9IHJlZ2lzdHJhdGlvblxuICAgICAgPyBhd2FpdCByZWdpc3RyYXRpb24ucHVzaE1hbmFnZXIuZ2V0U3Vic2NyaXB0aW9uKClcbiAgICAgIDogbnVsbDtcbiAgICBpZiAoIXN1YnNjcmlwdGlvbikgcmV0dXJuIGZhbHNlO1xuICAgIHJldHVybiAoXG4gICAgICBhd2FpdCBjbGllbnQuYnJvd3NlclB1c2hTdWJzY3JpcHRpb25TdGF0dXMoc3Vic2NyaXB0aW9uLmVuZHBvaW50LCBzaWduYWwpXG4gICAgKS5hY3RpdmU7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZWxvYWQoc2lnbmFsPzogQWJvcnRTaWduYWwpIHtcbiAgICBjb25zdCBbXG4gICAgICBnb2FsUmVzdWx0LFxuICAgICAgYXV0b21hdGlvblJlc3VsdCxcbiAgICAgIGdyYW50UmVzdWx0LFxuICAgICAgbm90aWZpY2F0aW9uUmVzdWx0LFxuICAgICAgbm90aWZpY2F0aW9uUHJlZmVyZW5jZVJlc3VsdCxcbiAgICAgIGRpZ2VzdFJlc3VsdCxcbiAgICAgIHB1c2hDb25maWdSZXN1bHQsXG4gICAgXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICAgIGNsaWVudC5nb2FscyhzaWduYWwpLFxuICAgICAgY2xpZW50LmF1dG9tYXRpb25zKHNpZ25hbCksXG4gICAgICBjbGllbnQuY29ubmVjdG9yUmVhZEdyYW50cyhzaWduYWwpLFxuICAgICAgY2xpZW50Lm5vdGlmaWNhdGlvbnMoc2lnbmFsKSxcbiAgICAgIGNsaWVudC5ub3RpZmljYXRpb25QcmVmZXJlbmNlcyhzaWduYWwpLFxuICAgICAgY2xpZW50Lm5vdGlmaWNhdGlvbkRpZ2VzdHMoc2lnbmFsKSxcbiAgICAgIGNsaWVudC5icm93c2VyUHVzaENvbmZpZyhzaWduYWwpLFxuICAgIF0pO1xuICAgIGNvbnN0IGFjdGl2ZUdvYWxzID0gZ29hbFJlc3VsdC5nb2Fscy5maWx0ZXIoXG4gICAgICAoaXRlbSkgPT4gaXRlbS5zdGF0ZSA9PT0gXCJhY3RpdmVcIixcbiAgICApO1xuICAgIHNldEdvYWxzKGFjdGl2ZUdvYWxzKTtcbiAgICBzZXRHb2FsSWQoKHZhbHVlKSA9PlxuICAgICAgYWN0aXZlR29hbHMuc29tZSgoaXRlbSkgPT4gaXRlbS5pZCA9PT0gdmFsdWUpXG4gICAgICAgID8gdmFsdWVcbiAgICAgICAgOiAoYWN0aXZlR29hbHNbMF0/LmlkID8/IFwiXCIpLFxuICAgICk7XG4gICAgc2V0RW5hYmxlZChhdXRvbWF0aW9uUmVzdWx0LmVuYWJsZWQpO1xuICAgIHNldEF1dG9tYXRpb25zKGF1dG9tYXRpb25SZXN1bHQuYXV0b21hdGlvbnMpO1xuICAgIGNvbnN0IGFjdGl2ZUdyYW50cyA9IGdyYW50UmVzdWx0LmVuYWJsZWRcbiAgICAgID8gZ3JhbnRSZXN1bHQuZ3JhbnRzLmZpbHRlcigoaXRlbSkgPT4gaXRlbS5zdGF0ZSA9PT0gXCJhY3RpdmVcIilcbiAgICAgIDogW107XG4gICAgc2V0Q29ubmVjdG9yR3JhbnRzKGFjdGl2ZUdyYW50cyk7XG4gICAgc2V0RXZlbnRHcmFudElkKCh2YWx1ZSkgPT5cbiAgICAgIGFjdGl2ZUdyYW50cy5zb21lKChpdGVtKSA9PiBpdGVtLmlkID09PSB2YWx1ZSlcbiAgICAgICAgPyB2YWx1ZVxuICAgICAgICA6IChhY3RpdmVHcmFudHNbMF0/LmlkID8/IFwiXCIpLFxuICAgICk7XG4gICAgY29uc3QgZW1haWxHcmFudCA9IGFjdGl2ZUdyYW50cy5maW5kKFxuICAgICAgKGl0ZW0pID0+IGl0ZW0uY2FwYWJpbGl0eSA9PT0gXCJlbWFpbF9yZWFkXCIsXG4gICAgKTtcbiAgICBzZXRFbWFpbEdyYW50SWQoKHZhbHVlKSA9PlxuICAgICAgYWN0aXZlR3JhbnRzLnNvbWUoXG4gICAgICAgIChpdGVtKSA9PiBpdGVtLmlkID09PSB2YWx1ZSAmJiBpdGVtLmNhcGFiaWxpdHkgPT09IFwiZW1haWxfcmVhZFwiLFxuICAgICAgKVxuICAgICAgICA/IHZhbHVlXG4gICAgICAgIDogKGVtYWlsR3JhbnQ/LmlkID8/IFwiXCIpLFxuICAgICk7XG4gICAgY29uc3QgY2FsZW5kYXJHcmFudCA9IGFjdGl2ZUdyYW50cy5maW5kKFxuICAgICAgKGl0ZW0pID0+IGl0ZW0uY2FwYWJpbGl0eSA9PT0gXCJjYWxlbmRhcl9yZWFkXCIsXG4gICAgKTtcbiAgICBzZXRNZWV0aW5nR3JhbnRJZCgodmFsdWUpID0+XG4gICAgICBhY3RpdmVHcmFudHMuc29tZShcbiAgICAgICAgKGl0ZW0pID0+IGl0ZW0uaWQgPT09IHZhbHVlICYmIGl0ZW0uY2FwYWJpbGl0eSA9PT0gXCJjYWxlbmRhcl9yZWFkXCIsXG4gICAgICApXG4gICAgICAgID8gdmFsdWVcbiAgICAgICAgOiAoY2FsZW5kYXJHcmFudD8uaWQgPz8gXCJcIiksXG4gICAgKTtcbiAgICBzZXRNZWV0aW5nRW1haWxHcmFudElkcygodmFsdWVzKSA9PlxuICAgICAgdmFsdWVzLmZpbHRlcigoaWQpID0+XG4gICAgICAgIGFjdGl2ZUdyYW50cy5zb21lKFxuICAgICAgICAgIChpdGVtKSA9PiBpdGVtLmlkID09PSBpZCAmJiBpdGVtLmNhcGFiaWxpdHkgPT09IFwiZW1haWxfcmVhZFwiLFxuICAgICAgICApLFxuICAgICAgKSxcbiAgICApO1xuICAgIHNldEJyaWVmaW5nR3JhbnRJZHMoKHZhbHVlcykgPT5cbiAgICAgIHZhbHVlcy5maWx0ZXIoKGlkKSA9PiBhY3RpdmVHcmFudHMuc29tZSgoaXRlbSkgPT4gaXRlbS5pZCA9PT0gaWQpKSxcbiAgICApO1xuICAgIHNldFByb2FjdGl2ZUdyYW50SWRzKCh2YWx1ZXMpID0+XG4gICAgICB2YWx1ZXMuZmlsdGVyKChpZCkgPT4gYWN0aXZlR3JhbnRzLnNvbWUoKGl0ZW0pID0+IGl0ZW0uaWQgPT09IGlkKSksXG4gICAgKTtcbiAgICBzZXROb3RpZmljYXRpb25zKG5vdGlmaWNhdGlvblJlc3VsdC5ub3RpZmljYXRpb25zKTtcbiAgICBzZXREaWdlc3RzKGRpZ2VzdFJlc3VsdC5kaWdlc3RzKTtcbiAgICBzZXROb3RpZmljYXRpb25QcmVmZXJlbmNlcyhub3RpZmljYXRpb25QcmVmZXJlbmNlUmVzdWx0KTtcbiAgICBzZXRCcm93c2VyUHVzaENvbmZpZyhwdXNoQ29uZmlnUmVzdWx0KTtcbiAgICBzZXRCcm93c2VyUHVzaERldmljZUFjdGl2ZShhd2FpdCBjdXJyZW50QnJvd3NlclB1c2hEZXZpY2Uoc2lnbmFsKSk7XG4gIH1cblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IGNvbnRyb2xsZXIgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gICAgcmVsb2FkKGNvbnRyb2xsZXIuc2lnbmFsKS5jYXRjaCgoZXJyb3IpID0+IHtcbiAgICAgIGlmICghY29udHJvbGxlci5zaWduYWwuYWJvcnRlZCkgc2V0RXJyb3IobWVzc2FnZShlcnJvcikpO1xuICAgIH0pO1xuICAgIHJldHVybiAoKSA9PiBjb250cm9sbGVyLmFib3J0KCk7XG4gIH0sIFtjbGllbnRdKTtcblxuICBmdW5jdGlvbiBpbnZhbGlkYXRlTGFuZ3VhZ2VSZXZpZXcoKSB7XG4gICAgc2V0QWNjZXB0ZWRCcmllZmluZ1NjaGVkdWxlKG51bGwpO1xuICAgIGNyZWF0ZUtleS5jdXJyZW50ID0gXCJcIjtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGNyZWF0ZShldmVudDogRm9ybUV2ZW50KSB7XG4gICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICBpZiAoIXNlbGVjdGVkR29hbCB8fCBidXN5KSByZXR1cm47XG4gICAgaWYgKCFsYW5ndWFnZVZhbGlkKSB7XG4gICAgICBzZXRFcnJvcihcIkVudGVyIGEgbGFuZ3VhZ2UgY29kZSBzdWNoIGFzIHB0LUJSIG9yIHpoLUhhbnQuXCIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoXG4gICAgICAoa2luZCA9PT0gXCJkYWlseVwiIHx8IGtpbmQgPT09IFwid2Vla2x5XCIpICYmXG4gICAgICBicmllZmluZyAmJlxuICAgICAgIWJyaWVmaW5nU2NvcGVSZWFkeVxuICAgICkge1xuICAgICAgc2V0RXJyb3IoXG4gICAgICAgIFwiQSBwcm9qZWN0IGJyaWVmaW5nIHJlcXVpcmVzIGFuIG93bmVkIHByb2plY3QgYW5kIG9uZSB0byBmaXZlIGFwcHJvdmVkIGN1cnJlbnQgcHJvamVjdCBkb2N1bWVudHMgb24gdGhlIHNlbGVjdGVkIGdvYWwuXCIsXG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoXG4gICAgICAoa2luZCA9PT0gXCJkYWlseVwiIHx8IGtpbmQgPT09IFwid2Vla2x5XCIpICYmXG4gICAgICBicmllZmluZyAmJlxuICAgICAgIWJyaWVmaW5nRXhwaXJ5UmVhZHlcbiAgICApIHtcbiAgICAgIHNldEVycm9yKFwiQ2hvb3NlIGFuIGV4cGxpY2l0IGZ1dHVyZSBleHBpcnkgZm9yIHRoZSByZWN1cnJpbmcgYnJpZWZpbmcuXCIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoXG4gICAgICAoa2luZCA9PT0gXCJkYWlseVwiIHx8IGtpbmQgPT09IFwid2Vla2x5XCIpICYmXG4gICAgICBicmllZmluZyAmJlxuICAgICAgKCFicmllZmluZ1Njb3BlUmVhZHkgfHwgIWJyaWVmaW5nRXhwaXJ5UmVhZHkgfHwgIWJyaWVmaW5nU2NoZWR1bGVBcHByb3ZlZClcbiAgICApIHtcbiAgICAgIHNldEVycm9yKFxuICAgICAgICBcIlJldmlldyBhbmQgYXBwcm92ZSB0aGUgZXhhY3QgcmVjdXJyaW5nIGJyaWVmaW5nIHNjaGVkdWxlIGJlZm9yZSBzYXZpbmcuXCIsXG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoa2luZCA9PT0gXCJvbmNlXCIgJiYgIWZ1dHVyZU9uZVRpbWVJbnN0YW50KG9uY2VBdCkpIHtcbiAgICAgIHNldEVycm9yKFxuICAgICAgICBcIkNob29zZSBhIGZ1dHVyZSBJU08gdGltZXN0YW1wIHdpdGggYW4gZXhwbGljaXQgVVRDIG9mZnNldCwgZm9yIGV4YW1wbGUgMjAyNy0wMS0xNVQwOTowMDowMCswNjowMC5cIixcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICghY3JlYXRlS2V5LmN1cnJlbnQpIGNyZWF0ZUtleS5jdXJyZW50ID0gY3J5cHRvLnJhbmRvbVVVSUQoKTtcbiAgICBjb25zdCBbaG91ciwgbWludXRlXSA9IGF0LnNwbGl0KFwiOlwiKS5tYXAoTnVtYmVyKTtcbiAgICBzZXRCdXN5KFwiY3JlYXRlXCIpO1xuICAgIHNldEVycm9yKFwiXCIpO1xuICAgIHNldE5vdGljZShcIlwiKTtcbiAgICB0cnkge1xuICAgICAgaWYgKGtpbmQgPT09IFwiZXZlbnRcIiAmJiAhZXZlbnRHcmFudElkKVxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJDaG9vc2UgYW4gYWN0aXZlIGNvbm5lY3RlZCByZWFkIGF1dGhvcml6YXRpb24uXCIpO1xuICAgICAgaWYgKGtpbmQgPT09IFwiZW1haWxcIiAmJiAhZW1haWxHcmFudElkKVxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJDaG9vc2UgYW4gYWN0aXZlIGVtYWlsIHJlYWQgYXV0aG9yaXphdGlvbi5cIik7XG4gICAgICBpZiAoa2luZCA9PT0gXCJtZWV0aW5nXCIgJiYgIW1lZXRpbmdHcmFudElkKVxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJDaG9vc2UgYW4gYWN0aXZlIGNhbGVuZGFyIHJlYWQgYXV0aG9yaXphdGlvbi5cIik7XG4gICAgICBhd2FpdCBjbGllbnQuY3JlYXRlQXV0b21hdGlvbihcbiAgICAgICAge1xuICAgICAgICAgIGdvYWxfaWQ6IHNlbGVjdGVkR29hbC5pZCxcbiAgICAgICAgICBnb2FsX3JldmlzaW9uOiBzZWxlY3RlZEdvYWwucmV2aXNpb24sXG4gICAgICAgICAgdGltZXpvbmUsXG4gICAgICAgICAgc2NoZWR1bGU6XG4gICAgICAgICAgICBraW5kID09PSBcIm9uY2VcIlxuICAgICAgICAgICAgICA/IHsga2luZDogXCJvbmNlXCIsIHJ1bl9hdDogb25jZUF0IH1cbiAgICAgICAgICAgICAgOiBraW5kID09PSBcImV2ZW50XCJcbiAgICAgICAgICAgICAgICA/IHsga2luZDogXCJldmVudFwiLCBncmFudF9pZDogZXZlbnRHcmFudElkIH1cbiAgICAgICAgICAgICAgICA6IGtpbmQgPT09IFwiZW1haWxcIlxuICAgICAgICAgICAgICAgICAgPyB7IGtpbmQ6IFwiZXZlbnRcIiwgZ3JhbnRfaWQ6IGVtYWlsR3JhbnRJZCB9XG4gICAgICAgICAgICAgICAgICA6IGtpbmQgPT09IFwibWVldGluZ1wiXG4gICAgICAgICAgICAgICAgICAgID8ge1xuICAgICAgICAgICAgICAgICAgICAgICAga2luZDogXCJtZWV0aW5nXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICBncmFudF9pZDogbWVldGluZ0dyYW50SWQsXG4gICAgICAgICAgICAgICAgICAgICAgICBwcmVwYXJhdGlvbl9taW51dGVzOiBtZWV0aW5nUHJlcGFyYXRpb25NaW51dGVzLFxuICAgICAgICAgICAgICAgICAgICAgICAgc2Nhbl9pbnRlcnZhbF9taW51dGVzOiAxNSxcbiAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIDoga2luZCA9PT0gXCJkZWFkbGluZVwiIHx8XG4gICAgICAgICAgICAgICAgICAgICAgICBraW5kID09PSBcInByb2FjdGl2ZVwiIHx8XG4gICAgICAgICAgICAgICAgICAgICAgICBraW5kID09PSBcInJlbWluZGVyXCJcbiAgICAgICAgICAgICAgICAgICAgICA/IHsga2luZDogXCJkYWlseVwiLCBob3VyLCBtaW51dGUsIHdlZWtkYXlzOiBbXSB9XG4gICAgICAgICAgICAgICAgICAgICAgOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGtpbmQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGhvdXIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIG1pbnV0ZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgd2Vla2RheXM6IGtpbmQgPT09IFwid2Vla2x5XCIgPyB3ZWVrZGF5cyA6IFtdLFxuICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICBydW5fcHJvZmlsZTpcbiAgICAgICAgICAgIGtpbmQgPT09IFwicmVtaW5kZXJcIiB8fCBraW5kID09PSBcIm9uY2VcIlxuICAgICAgICAgICAgICA/IFwicmVtaW5kZXJcIlxuICAgICAgICAgICAgICA6IGtpbmQgPT09IFwiZW1haWxcIlxuICAgICAgICAgICAgICAgID8gXCJlbWFpbFwiXG4gICAgICAgICAgICAgICAgOiBraW5kID09PSBcIm1lZXRpbmdcIlxuICAgICAgICAgICAgICAgICAgPyBcIm1lZXRpbmdcIlxuICAgICAgICAgICAgICAgICAgOiBraW5kID09PSBcImRlYWRsaW5lXCJcbiAgICAgICAgICAgICAgICAgICAgPyBcImRlYWRsaW5lXCJcbiAgICAgICAgICAgICAgICAgICAgOiBraW5kID09PSBcInByb2FjdGl2ZVwiXG4gICAgICAgICAgICAgICAgICAgICAgPyBcInByb2FjdGl2ZVwiXG4gICAgICAgICAgICAgICAgICAgICAgOiBicmllZmluZyAmJiBraW5kICE9PSBcImV2ZW50XCJcbiAgICAgICAgICAgICAgICAgICAgICAgID8gXCJicmllZmluZ1wiXG4gICAgICAgICAgICAgICAgICAgICAgICA6IFwiZ29hbFwiLFxuICAgICAgICAgIGNvbm5lY3Rvcl9yZWFkX2dyYW50X2lkczpcbiAgICAgICAgICAgIGtpbmQgPT09IFwibWVldGluZ1wiXG4gICAgICAgICAgICAgID8gbWVldGluZ0VtYWlsR3JhbnRJZHNcbiAgICAgICAgICAgICAgOiBraW5kID09PSBcInByb2FjdGl2ZVwiXG4gICAgICAgICAgICAgICAgPyBwcm9hY3RpdmVHcmFudElkc1xuICAgICAgICAgICAgICAgIDogYnJpZWZpbmcgJiYgKGtpbmQgPT09IFwiZGFpbHlcIiB8fCBraW5kID09PSBcIndlZWtseVwiKVxuICAgICAgICAgICAgICAgICAgPyBicmllZmluZ0dyYW50SWRzXG4gICAgICAgICAgICAgICAgICA6IFtdLFxuICAgICAgICAgIHRvb2xfYWxsb3dsaXN0OiBraW5kID09PSBcInByb2FjdGl2ZVwiID8gcHJvYWN0aXZlVG9vbHMgOiBbXSxcbiAgICAgICAgICBvdXRwdXRfbGFuZ3VhZ2U6IG91dHB1dExhbmd1YWdlLFxuICAgICAgICAgIG92ZXJsYXBfcG9saWN5OiBcInNraXBcIixcbiAgICAgICAgICBjYXRjaHVwX3dpbmRvd19zZWNvbmRzOiAzNjAwLFxuICAgICAgICAgIHF1aWV0X2hvdXJzOiBxdWlldCA/IHsgc3RhcnQ6IFwiMjI6MDBcIiwgZW5kOiBcIjA3OjAwXCIgfSA6IG51bGwsXG4gICAgICAgICAgZXhwaXJlc19hdDpcbiAgICAgICAgICAgIGJyaWVmaW5nICYmIChraW5kID09PSBcImRhaWx5XCIgfHwga2luZCA9PT0gXCJ3ZWVrbHlcIilcbiAgICAgICAgICAgICAgPyBuZXcgRGF0ZShleHBpcmVzQXRMb2NhbCkudG9JU09TdHJpbmcoKVxuICAgICAgICAgICAgICA6IG51bGwsXG4gICAgICAgIH0sXG4gICAgICAgIGNyZWF0ZUtleS5jdXJyZW50LFxuICAgICAgKTtcbiAgICAgIGNyZWF0ZUtleS5jdXJyZW50ID0gXCJcIjtcbiAgICAgIHNldEFjY2VwdGVkQnJpZWZpbmdTY2hlZHVsZShudWxsKTtcbiAgICAgIGF3YWl0IHJlbG9hZCgpO1xuICAgICAgc2V0Tm90aWNlKFxuICAgICAgICBraW5kID09PSBcImV2ZW50XCJcbiAgICAgICAgICA/IFwiQXV0b21hdGlvbiBzYXZlZC4gQW4gYXV0aG9yaXplZCBjb25uZWN0ZWQgdXBkYXRlIGNhbiB3YWtlIG9uZSBib3VuZGVkIEFnZW50IHJ1bi5cIlxuICAgICAgICAgIDoga2luZCA9PT0gXCJlbWFpbFwiXG4gICAgICAgICAgICA/IFwiRW1haWwgQ293b3JrZXIgc2F2ZWQuIEF1dGhlbnRpY2F0ZWQgZW1haWwgdXBkYXRlcyBjYW4gc3RhcnQgb25lIGJvdW5kZWQgcHJpdmF0ZSByZXZpZXc7IHNlbmRpbmcgc3RpbGwgcmVxdWlyZXMgZXhwbGljaXQgYXBwcm92YWwuXCJcbiAgICAgICAgICAgIDoga2luZCA9PT0gXCJtZWV0aW5nXCJcbiAgICAgICAgICAgICAgPyBcIk1lZXRpbmcgQ293b3JrZXIgc2F2ZWQuIFRlbXBvcmFsIHdpbGwgc2NhbiB0aGUgYXV0aG9yaXplZCBjYWxlbmRhciBhbmQgcHJlcGFyZSB1cGNvbWluZyBtZWV0aW5ncyBpbnNpZGUgdGhlIHNlbGVjdGVkIHdpbmRvdy5cIlxuICAgICAgICAgICAgICA6IGtpbmQgPT09IFwiZGVhZGxpbmVcIlxuICAgICAgICAgICAgICAgID8gXCJEZWFkbGluZSBDb3dvcmtlciBzYXZlZC4gVGVtcG9yYWwgd2lsbCBjaGVjayB0aGUgcmV2aWV3ZWQgZ29hbCBhdCB0aGlzIHRpbWUgYW5kIHN0YXJ0IGEgcmVjb3ZlcnkgcGxhbiBvbmx5IHdoZW4gdXJnZW5jeSBtZWFuaW5nZnVsbHkgY2hhbmdlcy5cIlxuICAgICAgICAgICAgICAgIDoga2luZCA9PT0gXCJwcm9hY3RpdmVcIlxuICAgICAgICAgICAgICAgICAgPyBcIkdvYWwtZHJpdmVuIGNvd29ya2VyIHNhdmVkLiBFYWNoIHJldmlld2VkIHdha2UtdXAgaXMgZmluaXRlIGFuZCBjYW4gdXNlIG9ubHkgdGhlIHRvb2xzIGFuZCBjb250ZXh0IHlvdSBzZWxlY3RlZC5cIlxuICAgICAgICAgICAgICAgICAgOiBraW5kID09PSBcIm9uY2VcIlxuICAgICAgICAgICAgICAgICAgICA/IFwiT25lLXRpbWUgcmVtaW5kZXIgc2F2ZWQgZm9yIHRoZSByZXZpZXdlZCBpbnN0YW50LiBObyBBZ2VudCBydW4gd2lsbCBiZSBzdGFydGVkLlwiXG4gICAgICAgICAgICAgICAgICAgIDoga2luZCA9PT0gXCJyZW1pbmRlclwiXG4gICAgICAgICAgICAgICAgICAgICAgPyBcIlJlbWluZGVyIHNhdmVkLiBUZW1wb3JhbCB3aWxsIGVtaXQgZXhhY3RseSBvbmUgaW4tYXBwIHJlbWluZGVyIGZvciBlYWNoIGFkbWl0dGVkIGR1ZSBvY2N1cnJlbmNlIHdpdGhvdXQgc3RhcnRpbmcgYW4gQWdlbnQgcnVuLlwiXG4gICAgICAgICAgICAgICAgICAgICAgOiBicmllZmluZ1xuICAgICAgICAgICAgICAgICAgICAgICAgPyBcIkJyaWVmaW5nIHNhdmVkLiBUZW1wb3JhbCB3aWxsIHN0YXJ0IG9uZSBwcml2YXRlIGJvdW5kZWQgYnJpZWZpbmcgYXQgZWFjaCBkdWUgdGltZS5cIlxuICAgICAgICAgICAgICAgICAgICAgICAgOiBcIkF1dG9tYXRpb24gc2F2ZWQuIFRlbXBvcmFsIHdpbGwgcmVjb25jaWxlIHRoZSBkdXJhYmxlIHNjaGVkdWxlIGJlZm9yZSBpdCBjYW4gZmlyZS5cIixcbiAgICAgICk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIHNldEVycm9yKG1lc3NhZ2UoZXJyb3IpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0QnVzeShcIlwiKTtcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiB0cmlnZ2VyU3VtbWFyeShpdGVtOiBQZXJzb25hbEF1dG9tYXRpb24pIHtcbiAgICBjb25zdCBzY2hlZHVsZSA9IGl0ZW0uc2NoZWR1bGU7XG4gICAgaWYgKHNjaGVkdWxlLmtpbmQgPT09IFwib25jZVwiKSB7XG4gICAgICByZXR1cm4gYG9uZS10aW1lIHJlbWluZGVyIFx1MDBCNyAke25ldyBEYXRlKHNjaGVkdWxlLnJ1bl9hdCkudG9Mb2NhbGVTdHJpbmcodW5kZWZpbmVkLCB7IHRpbWVab25lOiBpdGVtLnRpbWV6b25lLCB0aW1lWm9uZU5hbWU6IFwic2hvcnRcIiB9KX1gO1xuICAgIH1cbiAgICBpZiAoc2NoZWR1bGUua2luZCA9PT0gXCJldmVudFwiKSB7XG4gICAgICBjb25zdCBncmFudCA9IGNvbm5lY3RvckdyYW50cy5maW5kKFxuICAgICAgICAodmFsdWUpID0+IHZhbHVlLmlkID09PSBzY2hlZHVsZS5ncmFudF9pZCxcbiAgICAgICk7XG4gICAgICByZXR1cm4gYGNvbm5lY3RlZCB1cGRhdGUgXHUwMEI3ICR7Z3JhbnQ/LmNhcGFiaWxpdHkgPz8gXCJhdXRob3JpemVkIHJlYWRcIn0gXHUwMEI3ICR7aXRlbS50aW1lem9uZX1gO1xuICAgIH1cbiAgICBpZiAoc2NoZWR1bGUua2luZCA9PT0gXCJtZWV0aW5nXCIpIHtcbiAgICAgIHJldHVybiBgbWVldGluZyBwcmVwYXJhdGlvbiBcdTAwQjcgJHtzY2hlZHVsZS5wcmVwYXJhdGlvbl9taW51dGVzfSBtaW4gYmVmb3JlIFx1MDBCNyAke2l0ZW0udGltZXpvbmV9YDtcbiAgICB9XG4gICAgcmV0dXJuIGAke3NjaGVkdWxlLmtpbmR9IFx1MDBCNyAke1N0cmluZyhzY2hlZHVsZS5ob3VyKS5wYWRTdGFydCgyLCBcIjBcIil9OiR7U3RyaW5nKHNjaGVkdWxlLm1pbnV0ZSkucGFkU3RhcnQoMiwgXCIwXCIpfSBcdTAwQjcgJHtpdGVtLnRpbWV6b25lfWA7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBzaG93SGlzdG9yeShpdGVtOiBQZXJzb25hbEF1dG9tYXRpb24pIHtcbiAgICBpZiAoYnVzeSkgcmV0dXJuO1xuICAgIGlmIChoaXN0b3J5T3BlbiA9PT0gaXRlbS5pZCkge1xuICAgICAgc2V0SGlzdG9yeU9wZW4obnVsbCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHNldEJ1c3koXCJoaXN0b3J5LVwiICsgaXRlbS5pZCk7XG4gICAgc2V0RXJyb3IoXCJcIik7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IGNsaWVudC5hdXRvbWF0aW9uSGlzdG9yeShpdGVtLmlkKTtcbiAgICAgIHNldEF1dG9tYXRpb25IaXN0b3J5KChwcmV2aW91cykgPT4gKHtcbiAgICAgICAgLi4ucHJldmlvdXMsXG4gICAgICAgIFtpdGVtLmlkXTogcmVzdWx0Lmhpc3RvcnksXG4gICAgICB9KSk7XG4gICAgICBzZXRIaXN0b3J5T3BlbihpdGVtLmlkKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgc2V0RXJyb3IobWVzc2FnZShlcnJvcikpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRCdXN5KFwiXCIpO1xuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGJlZ2luRWRpdChpdGVtOiBQZXJzb25hbEF1dG9tYXRpb24pIHtcbiAgICBjb25zdCBzY2hlZHVsZSA9IGl0ZW0uc2NoZWR1bGU7XG4gICAgaWYgKHNjaGVkdWxlLmtpbmQgPT09IFwiZGFpbHlcIiB8fCBzY2hlZHVsZS5raW5kID09PSBcIndlZWtseVwiKSB7XG4gICAgICBzZXRFZGl0VGltZShcbiAgICAgICAgYCR7U3RyaW5nKHNjaGVkdWxlLmhvdXIpLnBhZFN0YXJ0KDIsIFwiMFwiKX06JHtTdHJpbmcoc2NoZWR1bGUubWludXRlKS5wYWRTdGFydCgyLCBcIjBcIil9YCxcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmIChzY2hlZHVsZS5raW5kID09PSBcIm9uY2VcIikge1xuICAgICAgc2V0RWRpdE9uY2VBdChzY2hlZHVsZS5ydW5fYXQpO1xuICAgIH0gZWxzZSBpZiAoc2NoZWR1bGUua2luZCA9PT0gXCJtZWV0aW5nXCIpIHtcbiAgICAgIHNldEVkaXRQcmVwYXJhdGlvbk1pbnV0ZXMoc2NoZWR1bGUucHJlcGFyYXRpb25fbWludXRlcyk7XG4gICAgfVxuICAgIHNldEVkaXRpbmdJZChpdGVtLmlkKTtcbiAgICBzZXRFcnJvcihcIlwiKTtcbiAgICBzZXROb3RpY2UoXCJcIik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBzYXZlRWRpdChpdGVtOiBQZXJzb25hbEF1dG9tYXRpb24pIHtcbiAgICBpZiAoYnVzeSkgcmV0dXJuO1xuICAgIGNvbnN0IHNjaGVkdWxlID0gaXRlbS5zY2hlZHVsZTtcbiAgICBsZXQgbmV4dFNjaGVkdWxlID0gc2NoZWR1bGU7XG4gICAgaWYgKHNjaGVkdWxlLmtpbmQgPT09IFwiZGFpbHlcIiB8fCBzY2hlZHVsZS5raW5kID09PSBcIndlZWtseVwiKSB7XG4gICAgICBjb25zdCBbaG91ciwgbWludXRlXSA9IGVkaXRUaW1lLnNwbGl0KFwiOlwiKS5tYXAoTnVtYmVyKTtcbiAgICAgIG5leHRTY2hlZHVsZSA9IHsgLi4uc2NoZWR1bGUsIGhvdXIsIG1pbnV0ZSB9O1xuICAgIH0gZWxzZSBpZiAoc2NoZWR1bGUua2luZCA9PT0gXCJvbmNlXCIpIHtcbiAgICAgIGlmICghZnV0dXJlT25lVGltZUluc3RhbnQoZWRpdE9uY2VBdCkpIHtcbiAgICAgICAgc2V0RXJyb3IoXCJDaG9vc2UgYSBmdXR1cmUgSVNPIHRpbWVzdGFtcCB3aXRoIGFuIGV4cGxpY2l0IFVUQyBvZmZzZXQuXCIpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBuZXh0U2NoZWR1bGUgPSB7IC4uLnNjaGVkdWxlLCBydW5fYXQ6IGVkaXRPbmNlQXQgfTtcbiAgICB9IGVsc2UgaWYgKHNjaGVkdWxlLmtpbmQgPT09IFwibWVldGluZ1wiKSB7XG4gICAgICBuZXh0U2NoZWR1bGUgPSB7XG4gICAgICAgIC4uLnNjaGVkdWxlLFxuICAgICAgICBwcmVwYXJhdGlvbl9taW51dGVzOiBlZGl0UHJlcGFyYXRpb25NaW51dGVzLFxuICAgICAgfTtcbiAgICB9IGVsc2Uge1xuICAgICAgc2V0RXJyb3IoXG4gICAgICAgIFwiQ29ubmVjdGVkLWV2ZW50IHNvdXJjZSBjaGFuZ2VzIHJlcXVpcmUgY2FuY2VsbGluZyBhbmQgY3JlYXRpbmcgYSBuZXdseSByZXZpZXdlZCBhdXRvbWF0aW9uLlwiLFxuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc2V0QnVzeShcImVkaXQtXCIgKyBpdGVtLmlkKTtcbiAgICBzZXRFcnJvcihcIlwiKTtcbiAgICBzZXROb3RpY2UoXCJcIik7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNsaWVudC51cGRhdGVBdXRvbWF0aW9uKGl0ZW0uaWQsIGl0ZW0ucmV2aXNpb24sIHtcbiAgICAgICAgc2NoZWR1bGU6IG5leHRTY2hlZHVsZSxcbiAgICAgIH0pO1xuICAgICAgc2V0RWRpdGluZ0lkKG51bGwpO1xuICAgICAgYXdhaXQgcmVsb2FkKCk7XG4gICAgICBzZXROb3RpY2UoXCJBdXRvbWF0aW9uIHNldHRpbmdzIHVwZGF0ZWQgYW5kIHF1ZXVlZCBmb3IgcmVjb25jaWxpYXRpb24uXCIpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBzZXRFcnJvcihtZXNzYWdlKGVycm9yKSk7XG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIHNldEJ1c3koXCJcIik7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdG9nZ2xlUXVpZXRIb3VycyhpdGVtOiBQZXJzb25hbEF1dG9tYXRpb24pIHtcbiAgICBpZiAoYnVzeSkgcmV0dXJuO1xuICAgIHNldEJ1c3koXCJxdWlldC1cIiArIGl0ZW0uaWQpO1xuICAgIHNldEVycm9yKFwiXCIpO1xuICAgIHNldE5vdGljZShcIlwiKTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2xpZW50LnVwZGF0ZUF1dG9tYXRpb24oaXRlbS5pZCwgaXRlbS5yZXZpc2lvbiwge1xuICAgICAgICBxdWlldF9ob3VyczogaXRlbS5xdWlldF9ob3VycyA/IG51bGwgOiB7IHN0YXJ0OiBcIjIyOjAwXCIsIGVuZDogXCIwNzowMFwiIH0sXG4gICAgICB9KTtcbiAgICAgIGF3YWl0IHJlbG9hZCgpO1xuICAgICAgc2V0Tm90aWNlKFxuICAgICAgICBpdGVtLnF1aWV0X2hvdXJzXG4gICAgICAgICAgPyBcIlF1aWV0IGhvdXJzIGRpc2FibGVkIGZvciB0aGlzIGF1dG9tYXRpb24uXCJcbiAgICAgICAgICA6IFwiUXVpZXQgaG91cnMgZW5hYmxlZCBmb3IgdGhpcyBhdXRvbWF0aW9uLlwiLFxuICAgICAgKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgc2V0RXJyb3IobWVzc2FnZShlcnJvcikpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRCdXN5KFwiXCIpO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHRyYW5zaXRpb24oXG4gICAgaXRlbTogUGVyc29uYWxBdXRvbWF0aW9uLFxuICAgIGFjdGlvbjogXCJwYXVzZVwiIHwgXCJyZXN1bWVcIiB8IFwiY2FuY2VsXCIsXG4gICkge1xuICAgIGlmIChidXN5KSByZXR1cm47XG4gICAgc2V0QnVzeShpdGVtLmlkKTtcbiAgICBzZXRFcnJvcihcIlwiKTtcbiAgICBzZXROb3RpY2UoXCJcIik7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNsaWVudC50cmFuc2l0aW9uQXV0b21hdGlvbihpdGVtLmlkLCBpdGVtLnJldmlzaW9uLCBhY3Rpb24pO1xuICAgICAgYXdhaXQgcmVsb2FkKCk7XG4gICAgICBzZXROb3RpY2UoXG4gICAgICAgIGBBdXRvbWF0aW9uICR7YWN0aW9uID09PSBcImNhbmNlbFwiID8gXCJjYW5jZWxsZWRcIiA6IGFjdGlvbiArIFwiZFwifS5gLFxuICAgICAgKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgc2V0RXJyb3IobWVzc2FnZShlcnJvcikpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRCdXN5KFwiXCIpO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIG1hcmtSZWFkKGl0ZW06IEFnZW50Tm90aWZpY2F0aW9uLCBkaWdlc3RJZD86IHN0cmluZykge1xuICAgIGlmIChpdGVtLnN0YXRlID09PSBcInJlYWRcIiB8fCBidXN5KSByZXR1cm47XG4gICAgc2V0QnVzeShpdGVtLmlkKTtcbiAgICBzZXRFcnJvcihcIlwiKTtcbiAgICB0cnkge1xuICAgICAgaWYgKGRpZ2VzdElkKSBhd2FpdCBjbGllbnQucmVhZE5vdGlmaWNhdGlvbkRpZ2VzdChkaWdlc3RJZCwgW2l0ZW0uaWRdKTtcbiAgICAgIGVsc2UgYXdhaXQgY2xpZW50LnJlYWROb3RpZmljYXRpb24oaXRlbS5pZCk7XG4gICAgICBhd2FpdCByZWxvYWQoKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgc2V0RXJyb3IobWVzc2FnZShlcnJvcikpO1xuICAgICAgaWYgKGRpZ2VzdElkKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgYXdhaXQgcmVsb2FkKCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8qIEtlZXAgdGhlIGFjdGlvbiBlcnJvci4gKi9cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRCdXN5KFwiXCIpO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIG1hcmtEaWdlc3RSZWFkKGl0ZW06IE5vdGlmaWNhdGlvbkRpZ2VzdCkge1xuICAgIGlmICghaXRlbS51bnJlYWRfY291bnQgfHwgYnVzeSkgcmV0dXJuO1xuICAgIHNldEJ1c3koaXRlbS5pZCk7XG4gICAgc2V0RXJyb3IoXCJcIik7XG4gICAgc2V0Tm90aWNlKFwiXCIpO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjbGllbnQucmVhZE5vdGlmaWNhdGlvbkRpZ2VzdChcbiAgICAgICAgaXRlbS5pZCxcbiAgICAgICAgaXRlbS5ub3RpZmljYXRpb25zLm1hcCgodmFsdWUpID0+IHZhbHVlLmlkKSxcbiAgICAgICk7XG4gICAgICBhd2FpdCByZWxvYWQoKTtcbiAgICAgIHNldE5vdGljZShcIlRoZSBub3RpY2VzIGluIHRoaXMgZGlnZXN0IGFyZSBtYXJrZWQgYXMgcmVhZC5cIik7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIHNldEVycm9yKG1lc3NhZ2UoZXJyb3IpKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IHJlbG9hZCgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8qIEtlZXAgdGhlIG9yaWdpbmFsIGFjdGlvbiBlcnJvciB2aXNpYmxlLiAqL1xuICAgICAgfVxuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRCdXN5KFwiXCIpO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHNldEJyb3dzZXJQdXNoKG5leHRFbmFibGVkOiBib29sZWFuKSB7XG4gICAgaWYgKGJ1c3kgfHwgIW5vdGlmaWNhdGlvblByZWZlcmVuY2VzKSByZXR1cm47XG4gICAgc2V0QnVzeShcImJyb3dzZXItcHVzaFwiKTtcbiAgICBzZXRFcnJvcihcIlwiKTtcbiAgICBzZXROb3RpY2UoXCJcIik7XG4gICAgdHJ5IHtcbiAgICAgIGlmICghbmV4dEVuYWJsZWQpIHtcbiAgICAgICAgY29uc3QgcmVnaXN0cmF0aW9uID1cbiAgICAgICAgICBcInNlcnZpY2VXb3JrZXJcIiBpbiBuYXZpZ2F0b3JcbiAgICAgICAgICAgID8gYXdhaXQgbmF2aWdhdG9yLnNlcnZpY2VXb3JrZXIuZ2V0UmVnaXN0cmF0aW9uKFwiL1wiKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQ7XG4gICAgICAgIGNvbnN0IHN1YnNjcmlwdGlvbiA9IHJlZ2lzdHJhdGlvblxuICAgICAgICAgID8gYXdhaXQgcmVnaXN0cmF0aW9uLnB1c2hNYW5hZ2VyLmdldFN1YnNjcmlwdGlvbigpXG4gICAgICAgICAgOiBudWxsO1xuICAgICAgICBpZiAoc3Vic2NyaXB0aW9uKSB7XG4gICAgICAgICAgYXdhaXQgY2xpZW50LmRlYWN0aXZhdGVCcm93c2VyUHVzaFN1YnNjcmlwdGlvbihzdWJzY3JpcHRpb24uZW5kcG9pbnQpO1xuICAgICAgICAgIGF3YWl0IHN1YnNjcmlwdGlvbi51bnN1YnNjcmliZSgpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHNhdmVkID0gYXdhaXQgY2xpZW50LnNhdmVOb3RpZmljYXRpb25QcmVmZXJlbmNlcyh7XG4gICAgICAgICAgLi4ubm90aWZpY2F0aW9uUHJlZmVyZW5jZXMsXG4gICAgICAgICAgYnJvd3Nlcl9wdXNoX2VuYWJsZWQ6IGZhbHNlLFxuICAgICAgICB9KTtcbiAgICAgICAgc2V0Tm90aWZpY2F0aW9uUHJlZmVyZW5jZXMoc2F2ZWQpO1xuICAgICAgICBzZXRCcm93c2VyUHVzaERldmljZUFjdGl2ZShmYWxzZSk7XG4gICAgICAgIHNldE5vdGljZShcIkJyb3dzZXIgbm90aWZpY2F0aW9ucyBhcmUgb2ZmIGZvciB0aGlzIGFjY291bnQuXCIpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoXG4gICAgICAgICFicm93c2VyUHVzaENvbmZpZz8uZW5hYmxlZCB8fFxuICAgICAgICAhYnJvd3NlclB1c2hDb25maWcuYXBwbGljYXRpb25fc2VydmVyX2tleVxuICAgICAgKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgICAgICBcIkJyb3dzZXIgbm90aWZpY2F0aW9ucyBhcmUgbm90IGVuYWJsZWQgaW4gdGhpcyBkZXBsb3ltZW50IHlldC5cIixcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICAgIGlmIChcbiAgICAgICAgIShcInNlcnZpY2VXb3JrZXJcIiBpbiBuYXZpZ2F0b3IpIHx8XG4gICAgICAgICEoXCJQdXNoTWFuYWdlclwiIGluIHdpbmRvdykgfHxcbiAgICAgICAgIShcIk5vdGlmaWNhdGlvblwiIGluIHdpbmRvdylcbiAgICAgICkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJUaGlzIGJyb3dzZXIgZG9lcyBub3Qgc3VwcG9ydCBXZWIgUHVzaC5cIik7XG4gICAgICB9XG4gICAgICBjb25zdCBwZXJtaXNzaW9uID0gYXdhaXQgTm90aWZpY2F0aW9uLnJlcXVlc3RQZXJtaXNzaW9uKCk7XG4gICAgICBpZiAocGVybWlzc2lvbiAhPT0gXCJncmFudGVkXCIpXG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIkJyb3dzZXIgbm90aWZpY2F0aW9uIHBlcm1pc3Npb24gd2FzIG5vdCBncmFudGVkLlwiKTtcbiAgICAgIGNvbnN0IHJlZ2lzdHJhdGlvbiA9IGF3YWl0IG5hdmlnYXRvci5zZXJ2aWNlV29ya2VyLnJlZ2lzdGVyKFxuICAgICAgICBcIi9wdXNoLXN3LmpzXCIsXG4gICAgICAgIHsgc2NvcGU6IFwiL1wiIH0sXG4gICAgICApO1xuICAgICAgYXdhaXQgbmF2aWdhdG9yLnNlcnZpY2VXb3JrZXIucmVhZHk7XG4gICAgICBsZXQgc3Vic2NyaXB0aW9uID0gYXdhaXQgcmVnaXN0cmF0aW9uLnB1c2hNYW5hZ2VyLmdldFN1YnNjcmlwdGlvbigpO1xuICAgICAgaWYgKCFzdWJzY3JpcHRpb24pIHtcbiAgICAgICAgc3Vic2NyaXB0aW9uID0gYXdhaXQgcmVnaXN0cmF0aW9uLnB1c2hNYW5hZ2VyLnN1YnNjcmliZSh7XG4gICAgICAgICAgdXNlclZpc2libGVPbmx5OiB0cnVlLFxuICAgICAgICAgIGFwcGxpY2F0aW9uU2VydmVyS2V5OiBhcHBsaWNhdGlvblNlcnZlcktleShcbiAgICAgICAgICAgIGJyb3dzZXJQdXNoQ29uZmlnLmFwcGxpY2F0aW9uX3NlcnZlcl9rZXksXG4gICAgICAgICAgKSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICBjb25zdCBqc29uID0gc3Vic2NyaXB0aW9uLnRvSlNPTigpO1xuICAgICAgaWYgKCFqc29uLmVuZHBvaW50IHx8ICFqc29uLmtleXM/LnAyNTZkaCB8fCAhanNvbi5rZXlzPy5hdXRoKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgICAgICBcIlRoZSBicm93c2VyIHJldHVybmVkIGFuIGluY29tcGxldGUgcHVzaCBzdWJzY3JpcHRpb24uXCIsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICBhd2FpdCBjbGllbnQuc2F2ZUJyb3dzZXJQdXNoU3Vic2NyaXB0aW9uKHtcbiAgICAgICAgZW5kcG9pbnQ6IGpzb24uZW5kcG9pbnQsXG4gICAgICAgIHAyNTZkaDoganNvbi5rZXlzLnAyNTZkaCxcbiAgICAgICAgYXV0aDoganNvbi5rZXlzLmF1dGgsXG4gICAgICAgIGV4cGlyYXRpb25fdGltZTogc3Vic2NyaXB0aW9uLmV4cGlyYXRpb25UaW1lLFxuICAgICAgfSk7XG4gICAgICBjb25zdCBzYXZlZCA9IGF3YWl0IGNsaWVudC5zYXZlTm90aWZpY2F0aW9uUHJlZmVyZW5jZXMoe1xuICAgICAgICAuLi5ub3RpZmljYXRpb25QcmVmZXJlbmNlcyxcbiAgICAgICAgYnJvd3Nlcl9wdXNoX2VuYWJsZWQ6IHRydWUsXG4gICAgICB9KTtcbiAgICAgIHNldE5vdGlmaWNhdGlvblByZWZlcmVuY2VzKHNhdmVkKTtcbiAgICAgIHNldEJyb3dzZXJQdXNoRGV2aWNlQWN0aXZlKHRydWUpO1xuICAgICAgc2V0Tm90aWNlKFxuICAgICAgICBcIkJyb3dzZXIgbm90aWZpY2F0aW9ucyBhcmUgZW5hYmxlZCBmb3IgdGhpcyBhY2NvdW50IGFuZCBkZXZpY2UuXCIsXG4gICAgICApO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBzZXRFcnJvcihtZXNzYWdlKGVycm9yKSk7XG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIHNldEJ1c3koXCJcIik7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gc2F2ZU5vdGlmaWNhdGlvblByZWZlcmVuY2UobmV4dDogTm90aWZpY2F0aW9uUHJlZmVyZW5jZXMpIHtcbiAgICBpZiAoYnVzeSkgcmV0dXJuO1xuICAgIHNldEJ1c3koXCJub3RpZmljYXRpb24tcHJlZmVyZW5jZXNcIik7XG4gICAgc2V0RXJyb3IoXCJcIik7XG4gICAgc2V0Tm90aWNlKFwiXCIpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBzYXZlZCA9IGF3YWl0IGNsaWVudC5zYXZlTm90aWZpY2F0aW9uUHJlZmVyZW5jZXMobmV4dCk7XG4gICAgICBzZXROb3RpZmljYXRpb25QcmVmZXJlbmNlcyhzYXZlZCk7XG4gICAgICBpZiAoIXNhdmVkLmluX2FwcF9lbmFibGVkKSB7XG4gICAgICAgIHNldE5vdGlmaWNhdGlvbnMoW10pO1xuICAgICAgICBzZXREaWdlc3RzKFtdKTtcbiAgICAgIH0gZWxzZSBhd2FpdCByZWxvYWQoKTtcbiAgICAgIHNldE5vdGljZShcbiAgICAgICAgc2F2ZWQuaW5fYXBwX2VuYWJsZWRcbiAgICAgICAgICA/IFwiSW4tYXBwIG5vdGlmaWNhdGlvbiBwcmVmZXJlbmNlcyBzYXZlZC5cIlxuICAgICAgICAgIDogXCJJbi1hcHAgbm90aWZpY2F0aW9ucyBhcmUgb2ZmLiBTY2hlZHVsZWQgd29yayBjYW4gc3RpbGwgcnVuLlwiLFxuICAgICAgKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgc2V0RXJyb3IobWVzc2FnZShlcnJvcikpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRCdXN5KFwiXCIpO1xuICAgIH1cbiAgfVxuXG4gIGlmIChlbmFibGVkID09PSBudWxsICYmICFlcnJvcilcbiAgICByZXR1cm4gKFxuICAgICAgPHBcbiAgICAgICAgY2xhc3NOYW1lPVwiY3ctbG9hZGluZyBtLTAgdGV4dC1bMTNweF0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCJcbiAgICAgICAgcm9sZT1cInN0YXR1c1wiXG4gICAgICA+XG4gICAgICAgIExvYWRpbmcgYXV0b21hdGlvbnNcdTIwMjZcbiAgICAgIDwvcD5cbiAgICApO1xuXG4gIHJldHVybiAoXG4gICAgPHNlY3Rpb25cbiAgICAgIGNsYXNzTmFtZT1cImN3LWFnZW50IGN3LWF1dG9tYXRpb25zIGdhcC01IGdyaWRcIlxuICAgICAgYXJpYS1sYWJlbD1cIkF1dG9tYXRpb25zIGFuZCBub3RpZmljYXRpb25zXCJcbiAgICA+XG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cImN3LWFjdGlvbi1pbnRybyBnYXAtMS41IGdyaWRcIj5cbiAgICAgICAgPHNwYW4gY2xhc3NOYW1lPXtjd0V5ZWJyb3dDbGFzc30+UGVyc29uYWwgYWdlbnQgXHUwMEI3IFBBLTAyPC9zcGFuPlxuICAgICAgICA8aDIgY2xhc3NOYW1lPVwibS0wIGZvbnQtc2VtaWJvbGQgdHJhY2tpbmctdGlnaHQgZm9udC1kaXNwbGF5IHRleHQtWzIycHhdIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgIER1cmFibGUgc2NoZWR1bGVkIGFuZCBldmVudC1kcml2ZW4gd29yayB3aXRob3V0IGEgcGVybWFuZW50IGNoYXRcbiAgICAgICAgICBzZXNzaW9uLlxuICAgICAgICA8L2gyPlxuICAgICAgICA8cCBjbGFzc05hbWU9XCJtLTAgbGVhZGluZy1yZWxheGVkIG1heC13LVs3NmNoXSB0ZXh0LVsxM3B4XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICBQb3N0Z3JlU1FMIHN0b3JlcyBhdXRvbWF0aW9uIGF1dGhvcml0eS4gVGVtcG9yYWwgb3ducyBkdWUtdGltZVxuICAgICAgICAgIHNjaGVkdWxlczsgYXV0aGVudGljYXRlZCBjb25uZWN0b3IgZXZlbnRzIG1heSB3YWtlIG9ubHkgZXhwbGljaXRseVxuICAgICAgICAgIGJvdW5kIGF1dG9tYXRpb25zLiBFdmVyeSBvY2N1cnJlbmNlIGlzIGRlZHVwbGljYXRlZCBiZWZvcmUgb25lIGJvdW5kZWRcbiAgICAgICAgICBydW4gb3Igb25lIHJlbWluZGVyIG5vdGlmaWNhdGlvbiBjYW4gYmUgYWRtaXR0ZWQuXG4gICAgICAgIDwvcD5cbiAgICAgIDwvZGl2PlxuICAgICAge2Vycm9yICYmIChcbiAgICAgICAgPHAgY2xhc3NOYW1lPXtjd0Vycm9yQ2xhc3N9IHJvbGU9XCJhbGVydFwiPlxuICAgICAgICAgIHtlcnJvcn1cbiAgICAgICAgPC9wPlxuICAgICAgKX1cbiAgICAgIHtub3RpY2UgJiYgKFxuICAgICAgICA8cCBjbGFzc05hbWU9e2N3Tm90aWNlQ2xhc3N9IHJvbGU9XCJzdGF0dXNcIj5cbiAgICAgICAgICB7bm90aWNlfVxuICAgICAgICA8L3A+XG4gICAgICApfVxuICAgICAge2VuYWJsZWQgPT09IGZhbHNlID8gKFxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT17YCR7Y3dBZ2VudFJ1bkNsYXNzfSBnYXAtMiBncmlkYH0+XG4gICAgICAgICAgPHN0cm9uZz5BdXRvbWF0aW9ucyBhcmUgZGlzYWJsZWQuPC9zdHJvbmc+XG4gICAgICAgICAgPHAgY2xhc3NOYW1lPXtjd0ZpbmVwcmludENsYXNzfT5cbiAgICAgICAgICAgIFRoZSBwcm9kdWN0aW9uLXNhZmUgZGVmYXVsdCByZW1haW5zIG9mZiB1bnRpbCBtaWdyYXRpb24sIENJIGFuZFxuICAgICAgICAgICAgY29udHJvbGxlZCBzdGFnaW5nIGV2aWRlbmNlIGFyZSBjb21wbGV0ZS5cbiAgICAgICAgICA8L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgKSA6IChcbiAgICAgICAgPGRpdiBjbGFzc05hbWU9e2N3TGF5b3V0Q2xhc3N9PlxuICAgICAgICAgIDxzZWN0aW9uIGNsYXNzTmFtZT17Y3dDb21wb3NlQ2xhc3N9PlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJjdy1jYXJkLXRpdGxlIG1iLTQgZ2FwLTMgZmxleCBpdGVtcy1zdGFydFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJjdy1zdGVwLW51bWJlciBzaXplLTcgZm9udC1ib2xkIGlubGluZS1mbGV4IHNocmluay0wIGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciByb3VuZGVkLWxnIGJnLXByaW1hcnktc29mdCBmb250LW1vbm8gdGV4dC1bMTFweF0gdGV4dC1wcmltYXJ5XCI+XG4gICAgICAgICAgICAgICAgMDJcbiAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgIDxoMiBjbGFzc05hbWU9XCJtLTAgZm9udC1zZW1pYm9sZCB0ZXh0LVsxNXB4XSB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgIEF1dG9tYXRlIGJvdW5kZWQgd29ya1xuICAgICAgICAgICAgICAgIDwvaDI+XG4gICAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwibS0wIG10LTAuNSB0ZXh0LVsxMnB4XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgIEF0dGFjaCBhIHJldmlld2VkIHNjaGVkdWxlIG9yIGNvbm5lY3RlZC1ldmVudCB0cmlnZ2VyIHRvIGFuXG4gICAgICAgICAgICAgICAgICBhY3RpdmUgcGVyc2lzdGVudCBnb2FsLlxuICAgICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxmb3JtIGNsYXNzTmFtZT1cImdhcC00IGdyaWRcIiBvblN1Ym1pdD17Y3JlYXRlfT5cbiAgICAgICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT17Y3dGaWVsZExhYmVsQ2xhc3N9PlxuICAgICAgICAgICAgICAgIEdvYWxcbiAgICAgICAgICAgICAgICA8c2VsZWN0XG4gICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2N3SW5wdXRDbGFzc31cbiAgICAgICAgICAgICAgICAgIHJlcXVpcmVkXG4gICAgICAgICAgICAgICAgICB2YWx1ZT17Z29hbElkfVxuICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhldmVudCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBzZXRHb2FsSWQoZXZlbnQudGFyZ2V0LnZhbHVlKTtcbiAgICAgICAgICAgICAgICAgICAgY3JlYXRlS2V5LmN1cnJlbnQgPSBcIlwiO1xuICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiXCI+Q2hvb3NlIGFuIGFjdGl2ZSBnb2FsPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICB7Z29hbHMubWFwKChnb2FsKSA9PiAoXG4gICAgICAgICAgICAgICAgICAgIDxvcHRpb24ga2V5PXtnb2FsLmlkfSB2YWx1ZT17Z29hbC5pZH0+XG4gICAgICAgICAgICAgICAgICAgICAge2dvYWwub2JqZWN0aXZlfVxuICAgICAgICAgICAgICAgICAgICA8L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICA8bGFiZWwgY2xhc3NOYW1lPXtjd0ZpZWxkTGFiZWxDbGFzc30+XG4gICAgICAgICAgICAgICAgVHJpZ2dlclxuICAgICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dJbnB1dENsYXNzfVxuICAgICAgICAgICAgICAgICAgdmFsdWU9e2tpbmR9XG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IG5leHRLaW5kID0gZXZlbnQudGFyZ2V0LnZhbHVlIGFzXG4gICAgICAgICAgICAgICAgICAgICAgfCBcImRhaWx5XCJcbiAgICAgICAgICAgICAgICAgICAgICB8IFwid2Vla2x5XCJcbiAgICAgICAgICAgICAgICAgICAgICB8IFwicmVtaW5kZXJcIlxuICAgICAgICAgICAgICAgICAgICAgIHwgXCJvbmNlXCJcbiAgICAgICAgICAgICAgICAgICAgICB8IFwiZXZlbnRcIlxuICAgICAgICAgICAgICAgICAgICAgIHwgXCJtZWV0aW5nXCJcbiAgICAgICAgICAgICAgICAgICAgICB8IFwiZW1haWxcIlxuICAgICAgICAgICAgICAgICAgICAgIHwgXCJkZWFkbGluZVwiXG4gICAgICAgICAgICAgICAgICAgICAgfCBcInByb2FjdGl2ZVwiO1xuICAgICAgICAgICAgICAgICAgICBzZXRLaW5kKG5leHRLaW5kKTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKFxuICAgICAgICAgICAgICAgICAgICAgIG5leHRLaW5kID09PSBcInJlbWluZGVyXCIgfHxcbiAgICAgICAgICAgICAgICAgICAgICBuZXh0S2luZCA9PT0gXCJvbmNlXCIgfHxcbiAgICAgICAgICAgICAgICAgICAgICBuZXh0S2luZCA9PT0gXCJldmVudFwiIHx8XG4gICAgICAgICAgICAgICAgICAgICAgbmV4dEtpbmQgPT09IFwibWVldGluZ1wiIHx8XG4gICAgICAgICAgICAgICAgICAgICAgbmV4dEtpbmQgPT09IFwiZW1haWxcIiB8fFxuICAgICAgICAgICAgICAgICAgICAgIG5leHRLaW5kID09PSBcImRlYWRsaW5lXCIgfHxcbiAgICAgICAgICAgICAgICAgICAgICBuZXh0S2luZCA9PT0gXCJwcm9hY3RpdmVcIlxuICAgICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgICAgICAgc2V0QnJpZWZpbmcoZmFsc2UpO1xuICAgICAgICAgICAgICAgICAgICBjcmVhdGVLZXkuY3VycmVudCA9IFwiXCI7XG4gICAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJkYWlseVwiPkRhaWx5IHNjaGVkdWxlPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwid2Vla2x5XCI+U2VsZWN0ZWQgd2Vla2RheXM8L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJyZW1pbmRlclwiPlNpbXBsZSByZW1pbmRlcjwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cIm9uY2VcIj5PbmUtdGltZSByZW1pbmRlcjwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImV2ZW50XCI+QXV0aG9yaXplZCBjb25uZWN0ZWQgdXBkYXRlPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiZW1haWxcIj5JbXBvcnRhbnQgZW1haWwgY293b3JrZXI8L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJtZWV0aW5nXCI+VXBjb21pbmcgbWVldGluZyBwcmVwYXJhdGlvbjwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImRlYWRsaW5lXCI+RGVhZGxpbmUgY293b3JrZXI8L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJwcm9hY3RpdmVcIj5Hb2FsLWRyaXZlbiBjb3dvcmtlcjwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICB7a2luZCA9PT0gXCJldmVudFwiICYmIChcbiAgICAgICAgICAgICAgICA8bGFiZWwgY2xhc3NOYW1lPXtjd0ZpZWxkTGFiZWxDbGFzc30+XG4gICAgICAgICAgICAgICAgICBDb25uZWN0ZWQgcmVhZCBhdXRob3JpemF0aW9uXG4gICAgICAgICAgICAgICAgICA8c2VsZWN0XG4gICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dJbnB1dENsYXNzfVxuICAgICAgICAgICAgICAgICAgICByZXF1aXJlZFxuICAgICAgICAgICAgICAgICAgICB2YWx1ZT17ZXZlbnRHcmFudElkfVxuICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgc2V0RXZlbnRHcmFudElkKGV2ZW50LnRhcmdldC52YWx1ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgY3JlYXRlS2V5LmN1cnJlbnQgPSBcIlwiO1xuICAgICAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiXCI+Q2hvb3NlIGFuIGFjdGl2ZSBjb25uZWN0aW9uIGdyYW50PC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICAgIHthY3RpdmVDb25uZWN0b3JHcmFudHMubWFwKChncmFudCkgPT4gKFxuICAgICAgICAgICAgICAgICAgICAgIDxvcHRpb24ga2V5PXtncmFudC5pZH0gdmFsdWU9e2dyYW50LmlkfT5cbiAgICAgICAgICAgICAgICAgICAgICAgIHtncmFudC5wcm92aWRlcn0gXHUwMEI3IHtncmFudC5jYXBhYmlsaXR5fVxuICAgICAgICAgICAgICAgICAgICAgIDwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgIHtraW5kID09PSBcImV2ZW50XCIgJiYgYWN0aXZlQ29ubmVjdG9yR3JhbnRzLmxlbmd0aCA9PT0gMCAmJiAoXG4gICAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPXtjd0ZpbmVwcmludENsYXNzfT5cbiAgICAgICAgICAgICAgICAgIENyZWF0ZSBhbiBhY3RpdmUgR21haWwvQ2FsZW5kYXIgcmVhZCBhdXRob3JpemF0aW9uIGJlZm9yZVxuICAgICAgICAgICAgICAgICAgZW5hYmxpbmcgYW4gZXZlbnQtdHJpZ2dlcmVkIGF1dG9tYXRpb24uXG4gICAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICB7a2luZCA9PT0gXCJlbWFpbFwiICYmIChcbiAgICAgICAgICAgICAgICA8bGFiZWwgY2xhc3NOYW1lPXtjd0ZpZWxkTGFiZWxDbGFzc30+XG4gICAgICAgICAgICAgICAgICBFbWFpbCByZWFkIGF1dGhvcml6YXRpb25cbiAgICAgICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtjd0lucHV0Q2xhc3N9XG4gICAgICAgICAgICAgICAgICAgIHJlcXVpcmVkXG4gICAgICAgICAgICAgICAgICAgIHZhbHVlPXtlbWFpbEdyYW50SWR9XG4gICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZXZlbnQpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICBzZXRFbWFpbEdyYW50SWQoZXZlbnQudGFyZ2V0LnZhbHVlKTtcbiAgICAgICAgICAgICAgICAgICAgICBjcmVhdGVLZXkuY3VycmVudCA9IFwiXCI7XG4gICAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJcIj5DaG9vc2UgYW4gYWN0aXZlIGVtYWlsIGNvbm5lY3Rpb248L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgICAge2FjdGl2ZUVtYWlsR3JhbnRzLm1hcCgoZ3JhbnQpID0+IChcbiAgICAgICAgICAgICAgICAgICAgICA8b3B0aW9uIGtleT17Z3JhbnQuaWR9IHZhbHVlPXtncmFudC5pZH0+XG4gICAgICAgICAgICAgICAgICAgICAgICB7Z3JhbnQucHJvdmlkZXJ9IFx1MDBCNyBlbWFpbFxuICAgICAgICAgICAgICAgICAgICAgIDwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgIHtraW5kID09PSBcImVtYWlsXCIgJiYgYWN0aXZlRW1haWxHcmFudHMubGVuZ3RoID09PSAwICYmIChcbiAgICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9e2N3RmluZXByaW50Q2xhc3N9PlxuICAgICAgICAgICAgICAgICAgQ3JlYXRlIGFuIGFjdGl2ZSBHbWFpbC9PdXRsb29rIHJlYWQgYXV0aG9yaXphdGlvbiBiZWZvcmVcbiAgICAgICAgICAgICAgICAgIGVuYWJsaW5nIEVtYWlsIENvd29ya2VyLlxuICAgICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAge2tpbmQgPT09IFwibWVldGluZ1wiICYmIChcbiAgICAgICAgICAgICAgICA8PlxuICAgICAgICAgICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT17Y3dGaWVsZExhYmVsQ2xhc3N9PlxuICAgICAgICAgICAgICAgICAgICBDYWxlbmRhciByZWFkIGF1dGhvcml6YXRpb25cbiAgICAgICAgICAgICAgICAgICAgPHNlbGVjdFxuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dJbnB1dENsYXNzfVxuICAgICAgICAgICAgICAgICAgICAgIHJlcXVpcmVkXG4gICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e21lZXRpbmdHcmFudElkfVxuICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZXZlbnQpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHNldE1lZXRpbmdHcmFudElkKGV2ZW50LnRhcmdldC52YWx1ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBjcmVhdGVLZXkuY3VycmVudCA9IFwiXCI7XG4gICAgICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIENob29zZSBhbiBhY3RpdmUgY2FsZW5kYXIgY29ubmVjdGlvblxuICAgICAgICAgICAgICAgICAgICAgIDwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgIHthY3RpdmVDYWxlbmRhckdyYW50cy5tYXAoKGdyYW50KSA9PiAoXG4gICAgICAgICAgICAgICAgICAgICAgICA8b3B0aW9uIGtleT17Z3JhbnQuaWR9IHZhbHVlPXtncmFudC5pZH0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHtncmFudC5wcm92aWRlcn0gXHUwMEI3IGNhbGVuZGFyXG4gICAgICAgICAgICAgICAgICAgICAgICA8L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT17Y3dGaWVsZExhYmVsQ2xhc3N9PlxuICAgICAgICAgICAgICAgICAgICBQcmVwYXJlIGJlZm9yZSBtZWV0aW5nXG4gICAgICAgICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2N3SW5wdXRDbGFzc31cbiAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17bWVldGluZ1ByZXBhcmF0aW9uTWludXRlc31cbiAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBzZXRNZWV0aW5nUHJlcGFyYXRpb25NaW51dGVzKFxuICAgICAgICAgICAgICAgICAgICAgICAgICBOdW1iZXIoZXZlbnQudGFyZ2V0LnZhbHVlKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgICAgICBjcmVhdGVLZXkuY3VycmVudCA9IFwiXCI7XG4gICAgICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9ezE1fT4xNSBtaW51dGVzPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT17MzB9PjMwIG1pbnV0ZXM8L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPXs2MH0+MSBob3VyPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT17MTIwfT4yIGhvdXJzPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT17MTQ0MH0+MSBkYXk8L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICAgICAgPGZpZWxkc2V0IGNsYXNzTmFtZT17Y3dGaWVsZHNldENsYXNzfT5cbiAgICAgICAgICAgICAgICAgICAgPGxlZ2VuZCBjbGFzc05hbWU9XCJweC0xIGZvbnQtc2VtaWJvbGQgdGV4dC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICAgICAgT3B0aW9uYWwgcmVsYXRlZCBlbWFpbCBzb3VyY2VzXG4gICAgICAgICAgICAgICAgICAgIDwvbGVnZW5kPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImN3LWFnZW50LW1ldGEgZ2FwLXgtMy41IGdhcC15LTEuNSBmbGV4IGZsZXgtd3JhcCB0ZXh0LVsxMXB4XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAgICB7YWN0aXZlRW1haWxHcmFudHMubGVuZ3RoID09PSAwID8gKFxuICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4+Tm8gYWN0aXZlIGVtYWlsIHJlYWQgZ3JhbnRzPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICkgOiAoXG4gICAgICAgICAgICAgICAgICAgICAgICBhY3RpdmVFbWFpbEdyYW50cy5tYXAoKGdyYW50KSA9PiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDxsYWJlbFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImdhcC0xLjUgZmxleCBpdGVtcy1jZW50ZXIgdGV4dC1mb3JlZ3JvdW5kXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBrZXk9e2dyYW50LmlkfVxuICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17bWVldGluZ0VtYWlsR3JhbnRJZHMuaW5jbHVkZXMoZ3JhbnQuaWQpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhldmVudCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZXRNZWV0aW5nRW1haWxHcmFudElkcygocHJldmlvdXMpID0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZXZlbnQudGFyZ2V0LmNoZWNrZWRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gWy4uLm5ldyBTZXQoWy4uLnByZXZpb3VzLCBncmFudC5pZF0pXVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBwcmV2aW91cy5maWx0ZXIoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKHZhbHVlKSA9PiB2YWx1ZSAhPT0gZ3JhbnQuaWQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNyZWF0ZUtleS5jdXJyZW50ID0gXCJcIjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLz57XCIgXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAge2dyYW50LnByb3ZpZGVyfSBcdTAwQjcgZW1haWxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgICAgICAgICAgICkpXG4gICAgICAgICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICA8L2ZpZWxkc2V0PlxuICAgICAgICAgICAgICAgIDwvPlxuICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICB7a2luZCA9PT0gXCJwcm9hY3RpdmVcIiAmJiAoXG4gICAgICAgICAgICAgICAgPD5cbiAgICAgICAgICAgICAgICAgIDxmaWVsZHNldCBjbGFzc05hbWU9e2N3RmllbGRzZXRDbGFzc30+XG4gICAgICAgICAgICAgICAgICAgIDxsZWdlbmQgY2xhc3NOYW1lPVwicHgtMSBmb250LXNlbWlib2xkIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICAgIEFsbG93ZWQgd29ya1xuICAgICAgICAgICAgICAgICAgICA8L2xlZ2VuZD5cbiAgICAgICAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPXtjd0ZpbmVwcmludENsYXNzfT5cbiAgICAgICAgICAgICAgICAgICAgICBDaG9vc2UgdXAgdG8gZm91ciBwcml2YXRlLCBub24tY29uc2VxdWVudGlhbCB0b29scy5cbiAgICAgICAgICAgICAgICAgICAgICBTZW5kaW5nLCBwdWJsaXNoaW5nLCBwdXJjaGFzZXMsIGNhbGVuZGFyIHdyaXRlcywgcmVzZWFyY2hcbiAgICAgICAgICAgICAgICAgICAgICBhbmQgc2FuZGJveCBleGVjdXRpb24gYXJlIHVuYXZhaWxhYmxlIGhlcmUuXG4gICAgICAgICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJjdy1hZ2VudC1tZXRhIGdhcC14LTMuNSBnYXAteS0xLjUgZmxleCBmbGV4LXdyYXAgdGV4dC1bMTFweF0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICAgICAge1BST0FDVElWRV9UT09MUy5tYXAoKHRvb2wpID0+IChcbiAgICAgICAgICAgICAgICAgICAgICAgIDxsYWJlbFxuICAgICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJnYXAtMS41IGZsZXggaXRlbXMtY2VudGVyIHRleHQtZm9yZWdyb3VuZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGtleT17dG9vbC5pZH1cbiAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXtwcm9hY3RpdmVUb29scy5pbmNsdWRlcyh0b29sLmlkKX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZXRQcm9hY3RpdmVUb29scygocHJldmlvdXMpID0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGV2ZW50LnRhcmdldC5jaGVja2VkXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBwcmV2aW91cy5sZW5ndGggPCA0XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IFsuLi5wcmV2aW91cywgdG9vbC5pZF1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogcHJldmlvdXNcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IHByZXZpb3VzLmZpbHRlcihcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKHZhbHVlKSA9PiB2YWx1ZSAhPT0gdG9vbC5pZCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3JlYXRlS2V5LmN1cnJlbnQgPSBcIlwiO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgICAgICAgICAgIC8+e1wiIFwifVxuICAgICAgICAgICAgICAgICAgICAgICAgICB7dG9vbC5sYWJlbH1cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9maWVsZHNldD5cbiAgICAgICAgICAgICAgICAgIDxmaWVsZHNldCBjbGFzc05hbWU9e2N3RmllbGRzZXRDbGFzc30+XG4gICAgICAgICAgICAgICAgICAgIDxsZWdlbmQgY2xhc3NOYW1lPVwicHgtMSBmb250LXNlbWlib2xkIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICAgIE9wdGlvbmFsIGNvbm5lY3RlZCBjb250ZXh0XG4gICAgICAgICAgICAgICAgICAgIDwvbGVnZW5kPlxuICAgICAgICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9e2N3RmluZXByaW50Q2xhc3N9PlxuICAgICAgICAgICAgICAgICAgICAgIE9ubHkgc2VsZWN0ZWQgYWN0aXZlIHJlYWQgZ3JhbnRzIGNhbiBiZWNvbWUgY29udGV4dC5cbiAgICAgICAgICAgICAgICAgICAgICBQcm92aWRlciBjb250ZW50IHN0YXlzIHVudHJ1c3RlZCBkYXRhLlxuICAgICAgICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3ctYWdlbnQtbWV0YSBnYXAteC0zLjUgZ2FwLXktMS41IGZsZXggZmxleC13cmFwIHRleHQtWzExcHhdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICAgIHthY3RpdmVDb25uZWN0b3JHcmFudHMubGVuZ3RoID09PSAwID8gKFxuICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4+Tm8gYWN0aXZlIGNvbm5lY3RlZCByZWFkIGdyYW50czwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICApIDogKFxuICAgICAgICAgICAgICAgICAgICAgICAgYWN0aXZlQ29ubmVjdG9yR3JhbnRzLm1hcCgoZ3JhbnQpID0+IChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgPGxhYmVsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZ2FwLTEuNSBmbGV4IGl0ZW1zLWNlbnRlciB0ZXh0LWZvcmVncm91bmRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGtleT17Z3JhbnQuaWR9XG4gICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXtwcm9hY3RpdmVHcmFudElkcy5pbmNsdWRlcyhncmFudC5pZCl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNldFByb2FjdGl2ZUdyYW50SWRzKChwcmV2aW91cykgPT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBldmVudC50YXJnZXQuY2hlY2tlZFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBwcmV2aW91cy5sZW5ndGggPCA0XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gWy4uLnByZXZpb3VzLCBncmFudC5pZF1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBwcmV2aW91c1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBwcmV2aW91cy5maWx0ZXIoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKHZhbHVlKSA9PiB2YWx1ZSAhPT0gZ3JhbnQuaWQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNyZWF0ZUtleS5jdXJyZW50ID0gXCJcIjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLz57XCIgXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAge2dyYW50LnByb3ZpZGVyfSBcdTAwQjcge2dyYW50LmNhcGFiaWxpdHl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICAgICAgICAgICAgICApKVxuICAgICAgICAgICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9maWVsZHNldD5cbiAgICAgICAgICAgICAgICA8Lz5cbiAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgeyhraW5kID09PSBcImRhaWx5XCIgfHwga2luZCA9PT0gXCJ3ZWVrbHlcIikgJiYgYnJpZWZpbmcgJiYgKFxuICAgICAgICAgICAgICAgIDxsYWJlbCBjbGFzc05hbWU9e2N3RmllbGRMYWJlbENsYXNzfT5cbiAgICAgICAgICAgICAgICAgIFNjaGVkdWxlIGV4cGlyZXNcbiAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2N3SW5wdXRDbGFzc31cbiAgICAgICAgICAgICAgICAgICAgdHlwZT1cImRhdGV0aW1lLWxvY2FsXCJcbiAgICAgICAgICAgICAgICAgICAgcmVxdWlyZWRcbiAgICAgICAgICAgICAgICAgICAgdmFsdWU9e2V4cGlyZXNBdExvY2FsfVxuICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgc2V0RXhwaXJlc0F0TG9jYWwoZXZlbnQudGFyZ2V0LnZhbHVlKTtcbiAgICAgICAgICAgICAgICAgICAgICBjcmVhdGVLZXkuY3VycmVudCA9IFwiXCI7XG4gICAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPXtjd0ZpbmVwcmludENsYXNzfT5cbiAgICAgICAgICAgICAgICAgICAgRGVmYXVsdDogOCBkYXlzIGZyb20gbm93LiBTZXQgZXhwaXJ5IGFmdGVyIHRoZSBwbGFubmVkXG4gICAgICAgICAgICAgICAgICAgIG5hdHVyYWwgb2NjdXJyZW5jZXM7IHRoZSBEYXkgNyBwaWxvdCBtdXN0IHJlbWFpbiBhY3RpdmVcbiAgICAgICAgICAgICAgICAgICAgdGhyb3VnaCBEYXkgOC5cbiAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICB7a2luZCA9PT0gXCJ3ZWVrbHlcIiAmJiAoXG4gICAgICAgICAgICAgICAgPGZpZWxkc2V0IGNsYXNzTmFtZT17Y3dGaWVsZHNldENsYXNzfT5cbiAgICAgICAgICAgICAgICAgIDxsZWdlbmQgY2xhc3NOYW1lPVwicHgtMSBmb250LXNlbWlib2xkIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICBXZWVrZGF5c1xuICAgICAgICAgICAgICAgICAgPC9sZWdlbmQ+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImN3LWFnZW50LW1ldGEgZ2FwLXgtMy41IGdhcC15LTEuNSBmbGV4IGZsZXgtd3JhcCB0ZXh0LVsxMXB4XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAge0RBWVMubWFwKChkYXkpID0+IChcbiAgICAgICAgICAgICAgICAgICAgICA8bGFiZWxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImdhcC0xLjUgZmxleCBpdGVtcy1jZW50ZXIgdGV4dC1mb3JlZ3JvdW5kXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGtleT17ZGF5fVxuICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXt3ZWVrZGF5cy5pbmNsdWRlcyhkYXkpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc2V0V2Vla2RheXMoKHByZXZpb3VzKSA9PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZXZlbnQudGFyZ2V0LmNoZWNrZWRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBbLi4ucHJldmlvdXMsIGRheV1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBwcmV2aW91cy5maWx0ZXIoKHZhbHVlKSA9PiB2YWx1ZSAhPT0gZGF5KSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNyZWF0ZUtleS5jdXJyZW50ID0gXCJcIjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICAgICAgICAgIC8+e1wiIFwifVxuICAgICAgICAgICAgICAgICAgICAgICAge2RheS50b1VwcGVyQ2FzZSgpfVxuICAgICAgICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9maWVsZHNldD5cbiAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAge2tpbmQgIT09IFwicmVtaW5kZXJcIiAmJlxuICAgICAgICAgICAgICAgIGtpbmQgIT09IFwib25jZVwiICYmXG4gICAgICAgICAgICAgICAga2luZCAhPT0gXCJldmVudFwiICYmXG4gICAgICAgICAgICAgICAga2luZCAhPT0gXCJtZWV0aW5nXCIgJiZcbiAgICAgICAgICAgICAgICBraW5kICE9PSBcImVtYWlsXCIgJiZcbiAgICAgICAgICAgICAgICBraW5kICE9PSBcImRlYWRsaW5lXCIgJiZcbiAgICAgICAgICAgICAgICBraW5kICE9PSBcInByb2FjdGl2ZVwiICYmIChcbiAgICAgICAgICAgICAgICAgIDxsYWJlbCBjbGFzc05hbWU9XCJnYXAtMiBmbGV4IGl0ZW1zLWNlbnRlciB0ZXh0LVsxMnB4XSB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXticmllZmluZ31cbiAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBzZXRCcmllZmluZyhldmVudC50YXJnZXQuY2hlY2tlZCk7XG4gICAgICAgICAgICAgICAgICAgICAgICBjcmVhdGVLZXkuY3VycmVudCA9IFwiXCI7XG4gICAgICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICAgICAgLz57XCIgXCJ9XG4gICAgICAgICAgICAgICAgICAgIENyZWF0ZSBhIHByaXZhdGUgZGFpbHkvd2Vla2x5IGJyaWVmaW5nXG4gICAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgIHtraW5kICE9PSBcInJlbWluZGVyXCIgJiZcbiAgICAgICAgICAgICAgICBraW5kICE9PSBcIm9uY2VcIiAmJlxuICAgICAgICAgICAgICAgIGtpbmQgIT09IFwiZXZlbnRcIiAmJlxuICAgICAgICAgICAgICAgIGtpbmQgIT09IFwibWVldGluZ1wiICYmXG4gICAgICAgICAgICAgICAga2luZCAhPT0gXCJlbWFpbFwiICYmXG4gICAgICAgICAgICAgICAga2luZCAhPT0gXCJkZWFkbGluZVwiICYmXG4gICAgICAgICAgICAgICAga2luZCAhPT0gXCJwcm9hY3RpdmVcIiAmJlxuICAgICAgICAgICAgICAgIGJyaWVmaW5nICYmIChcbiAgICAgICAgICAgICAgICAgIDxmaWVsZHNldCBjbGFzc05hbWU9e2N3RmllbGRzZXRDbGFzc30+XG4gICAgICAgICAgICAgICAgICAgIDxsZWdlbmQgY2xhc3NOYW1lPVwicHgtMSBmb250LXNlbWlib2xkIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICAgIE9wdGlvbmFsIGNvbm5lY3RlZCBzb3VyY2VzXG4gICAgICAgICAgICAgICAgICAgIDwvbGVnZW5kPlxuICAgICAgICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9e2N3RmluZXByaW50Q2xhc3N9PlxuICAgICAgICAgICAgICAgICAgICAgIE9ubHkgc2VsZWN0ZWQsIGFjdGl2ZSByZWFkIGdyYW50cyBiZWNvbWUgYnJpZWZpbmcgY29udGV4dC5cbiAgICAgICAgICAgICAgICAgICAgICBQcm92aWRlciBjb250ZW50IHN0YXlzIHVudHJ1c3RlZCBhbmQgY2Fubm90IGF1dGhvcml6ZVxuICAgICAgICAgICAgICAgICAgICAgIHdyaXRlcy4gRGF5IDcgc3RhZ2luZyBxdWFsaWZpY2F0aW9uIGlzIGRvY3VtZW50LW9ubHksIHNvXG4gICAgICAgICAgICAgICAgICAgICAgbGVhdmUgdGhpcyBsaXN0IGVtcHR5IGZvciB0aGF0IHBpbG90LlxuICAgICAgICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3ctYWdlbnQtbWV0YSBnYXAteC0zLjUgZ2FwLXktMS41IGZsZXggZmxleC13cmFwIHRleHQtWzExcHhdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICAgIHthY3RpdmVDb25uZWN0b3JHcmFudHMubGVuZ3RoID09PSAwID8gKFxuICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4+Tm8gYWN0aXZlIGNvbm5lY3RlZCByZWFkIGdyYW50czwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICApIDogKFxuICAgICAgICAgICAgICAgICAgICAgICAgYWN0aXZlQ29ubmVjdG9yR3JhbnRzLm1hcCgoZ3JhbnQpID0+IChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgPGxhYmVsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZ2FwLTEuNSBmbGV4IGl0ZW1zLWNlbnRlciB0ZXh0LWZvcmVncm91bmRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGtleT17Z3JhbnQuaWR9XG4gICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXticmllZmluZ0dyYW50SWRzLmluY2x1ZGVzKGdyYW50LmlkKX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZXZlbnQpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2V0QnJpZWZpbmdHcmFudElkcygocHJldmlvdXMpID0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZXZlbnQudGFyZ2V0LmNoZWNrZWRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gWy4uLm5ldyBTZXQoWy4uLnByZXZpb3VzLCBncmFudC5pZF0pXVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBwcmV2aW91cy5maWx0ZXIoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKHZhbHVlKSA9PiB2YWx1ZSAhPT0gZ3JhbnQuaWQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNyZWF0ZUtleS5jdXJyZW50ID0gXCJcIjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLz57XCIgXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAge2dyYW50LnByb3ZpZGVyfSBcdTAwQjcge2dyYW50LmNhcGFiaWxpdHl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICAgICAgICAgICAgICApKVxuICAgICAgICAgICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9maWVsZHNldD5cbiAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICB7a2luZCA9PT0gXCJvbmNlXCIgJiYgKFxuICAgICAgICAgICAgICAgIDxsYWJlbCBjbGFzc05hbWU9e2N3RmllbGRMYWJlbENsYXNzfT5cbiAgICAgICAgICAgICAgICAgIE9uZS10aW1lIGluc3RhbnQgKElTTyA4NjAxIHdpdGggVVRDIG9mZnNldClcbiAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2N3SW5wdXRDbGFzc31cbiAgICAgICAgICAgICAgICAgICAgcmVxdWlyZWRcbiAgICAgICAgICAgICAgICAgICAgdHlwZT1cInRleHRcIlxuICAgICAgICAgICAgICAgICAgICB2YWx1ZT17b25jZUF0fVxuICAgICAgICAgICAgICAgICAgICBwbGFjZWhvbGRlcj1cIjIwMjctMDEtMTVUMDk6MDA6MDArMDY6MDBcIlxuICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgc2V0T25jZUF0KGV2ZW50LnRhcmdldC52YWx1ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgY3JlYXRlS2V5LmN1cnJlbnQgPSBcIlwiO1xuICAgICAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT17Y3dGaW5lcHJpbnRDbGFzc30+XG4gICAgICAgICAgICAgICAgICAgIFRoZSBleHBsaWNpdCBvZmZzZXQgZml4ZXMgdGhlIGFjdHVhbCBpbnN0YW50IGV2ZW4gd2hlblxuICAgICAgICAgICAgICAgICAgICBkYXlsaWdodCBzYXZpbmcgY2hhbmdlcy4gVGhlIHRpbWV6b25lIGJlbG93IGlzIHVzZWQgZm9yXG4gICAgICAgICAgICAgICAgICAgIHF1aWV0IGhvdXJzIGFuZCBkaXNwbGF5LlxuICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgIHtraW5kICE9PSBcIm9uY2VcIiAmJlxuICAgICAgICAgICAgICAgIGtpbmQgIT09IFwiZXZlbnRcIiAmJlxuICAgICAgICAgICAgICAgIGtpbmQgIT09IFwibWVldGluZ1wiICYmXG4gICAgICAgICAgICAgICAga2luZCAhPT0gXCJlbWFpbFwiICYmIChcbiAgICAgICAgICAgICAgICAgIDxsYWJlbCBjbGFzc05hbWU9e2N3RmllbGRMYWJlbENsYXNzfT5cbiAgICAgICAgICAgICAgICAgICAgTG9jYWwgdGltZVxuICAgICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2N3SW5wdXRDbGFzc31cbiAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwidGltZVwiXG4gICAgICAgICAgICAgICAgICAgICAgcmVxdWlyZWRcbiAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17YXR9XG4gICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhldmVudCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgc2V0QXQoZXZlbnQudGFyZ2V0LnZhbHVlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNyZWF0ZUtleS5jdXJyZW50ID0gXCJcIjtcbiAgICAgICAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICA8bGFiZWwgY2xhc3NOYW1lPXtjd0ZpZWxkTGFiZWxDbGFzc30+XG4gICAgICAgICAgICAgICAgVGltZXpvbmVcbiAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dJbnB1dENsYXNzfVxuICAgICAgICAgICAgICAgICAgcmVxdWlyZWRcbiAgICAgICAgICAgICAgICAgIG1heExlbmd0aD17NjR9XG4gICAgICAgICAgICAgICAgICB2YWx1ZT17dGltZXpvbmV9XG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHNldFRpbWV6b25lKGV2ZW50LnRhcmdldC52YWx1ZSk7XG4gICAgICAgICAgICAgICAgICAgIGNyZWF0ZUtleS5jdXJyZW50ID0gXCJcIjtcbiAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgPE91dHB1dExhbmd1YWdlUGlja2VyXG4gICAgICAgICAgICAgICAgY2hvaWNlPXtsYW5ndWFnZUNob2ljZX1cbiAgICAgICAgICAgICAgICBjdXN0b21UYWc9e2N1c3RvbUxhbmd1YWdlfVxuICAgICAgICAgICAgICAgIGRpc2FibGVkPXtCb29sZWFuKGJ1c3kpfVxuICAgICAgICAgICAgICAgIG9uQ2hvaWNlPXsodmFsdWUpID0+IHtcbiAgICAgICAgICAgICAgICAgIHNldExhbmd1YWdlQ2hvaWNlKHZhbHVlKTtcbiAgICAgICAgICAgICAgICAgIGludmFsaWRhdGVMYW5ndWFnZVJldmlldygpO1xuICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgb25DdXN0b21UYWc9eyh2YWx1ZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgc2V0Q3VzdG9tTGFuZ3VhZ2UodmFsdWUpO1xuICAgICAgICAgICAgICAgICAgaW52YWxpZGF0ZUxhbmd1YWdlUmV2aWV3KCk7XG4gICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT1cImdhcC0yIGZsZXggaXRlbXMtY2VudGVyIHRleHQtWzEycHhdIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e3F1aWV0fVxuICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhldmVudCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBzZXRRdWlldChldmVudC50YXJnZXQuY2hlY2tlZCk7XG4gICAgICAgICAgICAgICAgICAgIGNyZWF0ZUtleS5jdXJyZW50ID0gXCJcIjtcbiAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgLz57XCIgXCJ9XG4gICAgICAgICAgICAgICAgRGVsYXkgaW4tYXBwIG5vdGlmaWNhdGlvbnMgZHVyaW5nIDIyOjAwXHUyMDEzMDc6MDAgcXVpZXQgaG91cnNcbiAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgeyhraW5kID09PSBcImRhaWx5XCIgfHwga2luZCA9PT0gXCJ3ZWVrbHlcIikgJiYgYnJpZWZpbmcgJiYgKFxuICAgICAgICAgICAgICAgIDxmaWVsZHNldCBjbGFzc05hbWU9e2N3RmllbGRzZXRDbGFzc30+XG4gICAgICAgICAgICAgICAgICA8bGVnZW5kIGNsYXNzTmFtZT1cInB4LTEgZm9udC1zZW1pYm9sZCB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAgQXBwcm92ZSB0aGlzIGV4YWN0IHJlY3VycmluZyBicmllZmluZ1xuICAgICAgICAgICAgICAgICAgPC9sZWdlbmQ+XG4gICAgICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9e2N3RmluZXByaW50Q2xhc3N9PlxuICAgICAgICAgICAgICAgICAgICB7a2luZCA9PT0gXCJkYWlseVwiID8gXCJFdmVyeSBkYXlcIiA6IHdlZWtkYXlzLmpvaW4oXCIsIFwiKX0gYXR7XCIgXCJ9XG4gICAgICAgICAgICAgICAgICAgIHthdH0gKHt0aW1lem9uZX0pLiBPdXRwdXQgbGFuZ3VhZ2U6e1wiIFwifVxuICAgICAgICAgICAgICAgICAgICB7bGFuZ3VhZ2VWYWxpZCA/IGxhbmd1YWdlTGFiZWwgOiBcIkNob29zZSBhIHZhbGlkIGxhbmd1YWdlXCJ9LlxuICAgICAgICAgICAgICAgICAgICBHb2FsIHJldmlzaW9uIHtzZWxlY3RlZEdvYWw/LnJldmlzaW9uID8/IFwibm90IHNlbGVjdGVkXCJ9O3tcIiBcIn1cbiAgICAgICAgICAgICAgICAgICAge3NlbGVjdGVkR29hbD8ucHJvamVjdF9pZFxuICAgICAgICAgICAgICAgICAgICAgID8gXCJwcm9qZWN0LWJvdW5kXCJcbiAgICAgICAgICAgICAgICAgICAgICA6IFwibm8gcHJvamVjdCBzZWxlY3RlZFwifVxuICAgICAgICAgICAgICAgICAgICA7IHtzZWxlY3RlZEdvYWxEb2N1bWVudENvdW50fSBhdXRob3JpemVkIHByb2plY3RcbiAgICAgICAgICAgICAgICAgICAgZG9jdW1lbnQocykuXG4gICAgICAgICAgICAgICAgICAgIHshYnJpZWZpbmdTY29wZVJlYWR5XG4gICAgICAgICAgICAgICAgICAgICAgPyBcIiBTZWxlY3QgYW4gb3duZWQgcHJvamVjdCBhbmQgYXBwcm92ZSBvbmUgdG8gZml2ZSBjdXJyZW50IHByb2plY3QgZG9jdW1lbnRzIGluIEdvYWxzIGJlZm9yZSBzY2hlZHVsaW5nLlwiXG4gICAgICAgICAgICAgICAgICAgICAgOiBcIlwifVxuICAgICAgICAgICAgICAgICAgICBFeHBpcmVze1wiIFwifVxuICAgICAgICAgICAgICAgICAgICB7ZXhwaXJlc0F0TG9jYWxcbiAgICAgICAgICAgICAgICAgICAgICA/IG5ldyBEYXRlKGV4cGlyZXNBdExvY2FsKS50b0xvY2FsZVN0cmluZygpXG4gICAgICAgICAgICAgICAgICAgICAgOiBcIm5vdCBzZXRcIn1cbiAgICAgICAgICAgICAgICAgICAgLlxuICAgICAgICAgICAgICAgICAgICB7IWJyaWVmaW5nRXhwaXJ5UmVhZHlcbiAgICAgICAgICAgICAgICAgICAgICA/IFwiIENob29zZSBhIGZ1dHVyZSBleHBpcnkgYmVmb3JlIGFwcHJvdmluZy5cIlxuICAgICAgICAgICAgICAgICAgICAgIDogXCJcIn1cbiAgICAgICAgICAgICAgICAgICAge3F1aWV0XG4gICAgICAgICAgICAgICAgICAgICAgPyBcIiBOb3RpZmljYXRpb25zIGFyZSBkZWxheWVkIGR1cmluZyAyMjowMFx1MjAxMzA3OjAwOyB0aGUgQWdlbnQgcnVuIGlzIG5vdCBkZWxheWVkLlwiXG4gICAgICAgICAgICAgICAgICAgICAgOiBcIiBOb3RpZmljYXRpb25zIGFyZSBub3QgcXVpZXQtaG91cnMgZGVsYXllZC5cIn1cbiAgICAgICAgICAgICAgICAgICAgRWFjaCBvY2N1cnJlbmNlIHN0YXJ0cyBhdCBtb3N0IG9uZSBib3VuZGVkIHByaXZhdGUgcnVuOyBpdFxuICAgICAgICAgICAgICAgICAgICBjYW5ub3Qgc2VuZCBvciBwdWJsaXNoLlxuICAgICAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT1cImdhcC0yIGZvbnQtbm9ybWFsIGZsZXggaXRlbXMtc3RhcnQgdGV4dC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cIm10LTAuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgICAgICBkaXNhYmxlZD17IWxhbmd1YWdlVmFsaWR9XG4gICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17YnJpZWZpbmdTY2hlZHVsZUFwcHJvdmVkfVxuICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZXZlbnQpID0+XG4gICAgICAgICAgICAgICAgICAgICAgICBzZXRBY2NlcHRlZEJyaWVmaW5nU2NoZWR1bGUoXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGV2ZW50LnRhcmdldC5jaGVja2VkXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBicmllZmluZ1NjaGVkdWxlU25hcHNob3RcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IG51bGwsXG4gICAgICAgICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICBJIGFwcHJvdmUgdGhpcyBleGFjdCByZXBlYXRpbmcgdGltZSwgdGltZXpvbmUsIG91dHB1dFxuICAgICAgICAgICAgICAgICAgICBsYW5ndWFnZSwgZ29hbCByZXZpc2lvbiwgYW5kIHJlYWQgc2NvcGUuXG4gICAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICAgIDwvZmllbGRzZXQ+XG4gICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2N3UHJpbWFyeUJ0bkNsYXNzfVxuICAgICAgICAgICAgICAgIHR5cGU9XCJzdWJtaXRcIlxuICAgICAgICAgICAgICAgIGRpc2FibGVkPXtcbiAgICAgICAgICAgICAgICAgIEJvb2xlYW4oYnVzeSkgfHxcbiAgICAgICAgICAgICAgICAgICFsYW5ndWFnZVZhbGlkIHx8XG4gICAgICAgICAgICAgICAgICAhc2VsZWN0ZWRHb2FsIHx8XG4gICAgICAgICAgICAgICAgICAoKGtpbmQgPT09IFwiZGFpbHlcIiB8fCBraW5kID09PSBcIndlZWtseVwiKSAmJlxuICAgICAgICAgICAgICAgICAgICBicmllZmluZyAmJlxuICAgICAgICAgICAgICAgICAgICAoIWJyaWVmaW5nU2NvcGVSZWFkeSB8fFxuICAgICAgICAgICAgICAgICAgICAgICFicmllZmluZ0V4cGlyeVJlYWR5IHx8XG4gICAgICAgICAgICAgICAgICAgICAgIWJyaWVmaW5nU2NoZWR1bGVBcHByb3ZlZCkpIHx8XG4gICAgICAgICAgICAgICAgICAoa2luZCA9PT0gXCJvbmNlXCIgJiYgIWZ1dHVyZU9uZVRpbWVJbnN0YW50KG9uY2VBdCkpIHx8XG4gICAgICAgICAgICAgICAgICAoa2luZCA9PT0gXCJ3ZWVrbHlcIiAmJiB3ZWVrZGF5cy5sZW5ndGggPT09IDApIHx8XG4gICAgICAgICAgICAgICAgICAoa2luZCA9PT0gXCJldmVudFwiICYmICFldmVudEdyYW50SWQpIHx8XG4gICAgICAgICAgICAgICAgICAoa2luZCA9PT0gXCJlbWFpbFwiICYmICFlbWFpbEdyYW50SWQpIHx8XG4gICAgICAgICAgICAgICAgICAoa2luZCA9PT0gXCJtZWV0aW5nXCIgJiYgIW1lZXRpbmdHcmFudElkKSB8fFxuICAgICAgICAgICAgICAgICAgKGtpbmQgPT09IFwicHJvYWN0aXZlXCIgJiYgcHJvYWN0aXZlVG9vbHMubGVuZ3RoID09PSAwKVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIHtidXN5ID09PSBcImNyZWF0ZVwiID8gXCJTYXZpbmdcdTIwMjZcIiA6IFwiQ3JlYXRlIGF1dG9tYXRpb25cIn1cbiAgICAgICAgICAgICAgICA8c3BhbiBhcmlhLWhpZGRlbj1cInRydWVcIj5cdTIxOTc8L3NwYW4+XG4gICAgICAgICAgICAgIDwvQnV0dG9uPlxuICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9e2N3RmluZXByaW50Q2xhc3N9PlxuICAgICAgICAgICAgICAgIEEgc2NoZWR1bGUgb3IgY29ubmVjdGVkIGV2ZW50IG5ldmVyIGdyYW50cyBlbWFpbCxcbiAgICAgICAgICAgICAgICBjYWxlbmRhci13cml0ZSwgcHVyY2hhc2UsIG9yIHByb3ZpZGVyIGF1dGhvcml0eS4gQnJpZWZpbmdzIGFyZVxuICAgICAgICAgICAgICAgIHJlc3RyaWN0ZWQgdG8gdGhlIGV4aXN0aW5nIGRhaWx5LXBsYW4gdG9vbDsgc2VsZWN0ZWQgcHJvdmlkZXJcbiAgICAgICAgICAgICAgICBjb250ZW50IHJlbWFpbnMgdW50cnVzdGVkIGNvbnRleHQuIENvbnNlcXVlbnRpYWwgYWN0aW9ucyBzdGlsbFxuICAgICAgICAgICAgICAgIHVzZSB0aGUgc2VwYXJhdGUgYXBwcm92YWwgYm91bmRhcnkuXG4gICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgIDwvZm9ybT5cbiAgICAgICAgICA8L3NlY3Rpb24+XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJjdy1vdXRwdXQtY29sdW1uIG1pbi13LTAgZ2FwLTQgZ3JpZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJjdy1oaXN0b3J5LXRpdGxlIGdhcC0zIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlblwiPlxuICAgICAgICAgICAgICA8aDIgY2xhc3NOYW1lPVwibS0wIGZvbnQtc2VtaWJvbGQgdGV4dC1bMTRweF0gdGV4dC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgQXV0b21hdGlvbnNcbiAgICAgICAgICAgICAgPC9oMj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAge2F1dG9tYXRpb25zLmxlbmd0aCA9PT0gMCA/IChcbiAgICAgICAgICAgICAgPHNlY3Rpb24gY2xhc3NOYW1lPXtjd0VtcHR5Q2xhc3N9PlxuICAgICAgICAgICAgICAgIDxoMiBjbGFzc05hbWU9XCJtLTAgZm9udC1zZW1pYm9sZCB0ZXh0LVsxOHB4XSB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgIE5vIGF1dG9tYXRpb24geWV0LlxuICAgICAgICAgICAgICAgIDwvaDI+XG4gICAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwibS0wIG10LTEuNSB0ZXh0LVsxM3B4XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgIENyZWF0ZSBvbmUgZnJvbSBhbiBhY3RpdmUgZ29hbC5cbiAgICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgIDwvc2VjdGlvbj5cbiAgICAgICAgICAgICkgOiAoXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3ctaGlzdG9yeVwiPlxuICAgICAgICAgICAgICAgIDx1bCBjbGFzc05hbWU9e2N3SGlzdG9yeUxpc3RDbGFzc30+XG4gICAgICAgICAgICAgICAgICB7YXV0b21hdGlvbnMubWFwKChpdGVtKSA9PiAoXG4gICAgICAgICAgICAgICAgICAgIDxsaVxuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cInAtMyBib3JkZXItYiBib3JkZXItYm9yZGVyIGxhc3Q6Ym9yZGVyLWItMFwiXG4gICAgICAgICAgICAgICAgICAgICAga2V5PXtpdGVtLmlkfVxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtgJHtjd0FnZW50UnVuQ2xhc3N9IGdhcC0yLjUgcC0xIGdyaWQgYm9yZGVyLTAgc2hhZG93LW5vbmVgfVxuICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxzdHJvbmcgY2xhc3NOYW1lPVwidGV4dC1bMTNweF0gdGV4dC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHtnb2Fscy5maW5kKChnb2FsKSA9PiBnb2FsLmlkID09PSBpdGVtLmdvYWxfaWQpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPy5vYmplY3RpdmUgPz8gXCJQZXJzaXN0ZW50IGdvYWxcIn1cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvc3Ryb25nPlxuICAgICAgICAgICAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwibS0wIHRleHQtWzEycHhdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICB7dHJpZ2dlclN1bW1hcnkoaXRlbSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHtpdGVtLnJ1bl9wcm9maWxlID09PSBcInJlbWluZGVyXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IFwiIFx1MDBCNyBzaW1wbGUgcmVtaW5kZXJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogaXRlbS5ydW5fcHJvZmlsZSA9PT0gXCJicmllZmluZ1wiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IFwiIFx1MDBCNyBwcml2YXRlIGJyaWVmaW5nXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogaXRlbS5ydW5fcHJvZmlsZSA9PT0gXCJtZWV0aW5nXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBcIiBcdTAwQjcgbWVldGluZyBjb3dvcmtlclwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogaXRlbS5ydW5fcHJvZmlsZSA9PT0gXCJlbWFpbFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBcIiBcdTAwQjcgZW1haWwgY293b3JrZXJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogaXRlbS5ydW5fcHJvZmlsZSA9PT0gXCJkZWFkbGluZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IFwiIFx1MDBCNyBkZWFkbGluZSBjb3dvcmtlclwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IGl0ZW0ucnVuX3Byb2ZpbGUgPT09IFwicHJvYWN0aXZlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBcIiBcdTAwQjcgZ29hbC1kcml2ZW4gY293b3JrZXJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IFwiXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImN3LWFnZW50LW1ldGEgZ2FwLXgtMy41IGdhcC15LTEgZmxleCBmbGV4LXdyYXAgdGV4dC1bMTFweF0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuPntpdGVtLnN0YXRlfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4+cmV2aXNpb24ge2l0ZW0ucmV2aXNpb259PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8c3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB7aXRlbS5zY2hlZHVsZV9hcHBsaWVkX3JldmlzaW9uID09PSBpdGVtLnJldmlzaW9uXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IGl0ZW0uc2NoZWR1bGUua2luZCA9PT0gXCJldmVudFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gXCJldmVudCB0cmlnZ2VyIHJlY29uY2lsZWRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IFwiVGVtcG9yYWwgcmVjb25jaWxlZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IFwicmVjb25jaWxpYXRpb24gcGVuZGluZ1wifVxuICAgICAgICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHtpdGVtLnNjaGVkdWxlX2Vycm9yX2NvZGUgJiYgKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuPntpdGVtLnNjaGVkdWxlX2Vycm9yX2NvZGV9PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImdhcC0yIGZsZXggZmxleC13cmFwIGl0ZW1zLWNlbnRlclwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICB7aXRlbS5zdGF0ZSA9PT0gXCJhY3RpdmVcIiAmJiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPEJ1dHRvblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtjd1NlY29uZGFyeUJ0bkNsYXNzfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzYWJsZWQ9e0Jvb2xlYW4oYnVzeSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiB0cmFuc2l0aW9uKGl0ZW0sIFwicGF1c2VcIil9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgUGF1c2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAge2l0ZW0uc3RhdGUgPT09IFwicGF1c2VkXCIgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAoaXRlbS5zY2hlZHVsZS5raW5kICE9PSBcIm9uY2VcIiB8fFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgRGF0ZS5wYXJzZShpdGVtLnNjaGVkdWxlLnJ1bl9hdCkgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBEYXRlLm5vdygpKSAmJiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8QnV0dG9uXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dTZWNvbmRhcnlCdG5DbGFzc31cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzYWJsZWQ9e0Jvb2xlYW4oYnVzeSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHRyYW5zaXRpb24oaXRlbSwgXCJyZXN1bWVcIil9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFJlc3VtZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAge2l0ZW0uc3RhdGUgIT09IFwiY2FuY2VsbGVkXCIgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpdGVtLnNjaGVkdWxlLmtpbmQgIT09IFwiZXZlbnRcIiAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIChpdGVtLnNjaGVkdWxlLmtpbmQgIT09IFwib25jZVwiIHx8XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBEYXRlLnBhcnNlKGl0ZW0uc2NoZWR1bGUucnVuX2F0KSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIERhdGUubm93KCkpICYmIChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtjd1NlY29uZGFyeUJ0bkNsYXNzfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNhYmxlZD17Qm9vbGVhbihidXN5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gYmVnaW5FZGl0KGl0ZW0pfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBFZGl0XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICAgICAgICAgICAgICB7aXRlbS5zdGF0ZSAhPT0gXCJjYW5jZWxsZWRcIiAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIChpdGVtLnNjaGVkdWxlLmtpbmQgIT09IFwib25jZVwiIHx8XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBEYXRlLnBhcnNlKGl0ZW0uc2NoZWR1bGUucnVuX2F0KSA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIERhdGUubm93KCkpICYmIChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtjd1RleHRCdG5DbGFzc31cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzYWJsZWQ9e0Jvb2xlYW4oYnVzeSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHRvZ2dsZVF1aWV0SG91cnMoaXRlbSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtpdGVtLnF1aWV0X2hvdXJzXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBcIlF1aWV0IGhvdXJzIG9mZlwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBcIlF1aWV0IGhvdXJzIG9uXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICAgICAgICAgICAgICA8QnV0dG9uXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtjd1RleHRCdG5DbGFzc31cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNhYmxlZD17Qm9vbGVhbihidXN5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBzaG93SGlzdG9yeShpdGVtKX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtoaXN0b3J5T3BlbiA9PT0gaXRlbS5pZFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBcIkhpZGUgYWN0aXZpdHlcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBcIlJlY2VudCBhY3Rpdml0eVwifVxuICAgICAgICAgICAgICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAge2l0ZW0uc3RhdGUgIT09IFwiY2FuY2VsbGVkXCIgJiYgKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dUZXh0QnRuQ2xhc3N9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNhYmxlZD17Qm9vbGVhbihidXN5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHRyYW5zaXRpb24oaXRlbSwgXCJjYW5jZWxcIil9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgQ2FuY2VsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIHtpdGVtLnNjaGVkdWxlLmtpbmQgPT09IFwiZXZlbnRcIiAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICBpdGVtLnN0YXRlICE9PSBcImNhbmNlbGxlZFwiICYmIChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9e2N3RmluZXByaW50Q2xhc3N9PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgVG8gY2hhbmdlIHRoaXMgY29ubmVjdGVkLWV2ZW50IHNvdXJjZSwgY2FuY2VsIGl0XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbmQgY3JlYXRlIGEgbmV3bHkgcmV2aWV3ZWQgYXV0b21hdGlvbiBzb1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYXV0aG9yaXR5IGNhbm5vdCBjaGFuZ2Ugc2lsZW50bHkuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICAgICAgICAgICAge2VkaXRpbmdJZCA9PT0gaXRlbS5pZCAmJiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3ctYWdlbnQtcnVuIGdhcC0yLjUgcC0zIGdyaWQgcm91bmRlZC14bCBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1zdXJmYWNlLXJhaXNlZFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHsoaXRlbS5zY2hlZHVsZS5raW5kID09PSBcImRhaWx5XCIgfHxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGl0ZW0uc2NoZWR1bGUua2luZCA9PT0gXCJ3ZWVrbHlcIikgJiYgKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT17Y3dGaWVsZExhYmVsQ2xhc3N9PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBMb2NhbCB0cmlnZ2VyIHRpbWVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtjd0lucHV0Q2xhc3N9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHlwZT1cInRpbWVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtlZGl0VGltZX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2V0RWRpdFRpbWUoZXZlbnQudGFyZ2V0LnZhbHVlKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB7aXRlbS5zY2hlZHVsZS5raW5kID09PSBcIm9uY2VcIiAmJiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8bGFiZWwgY2xhc3NOYW1lPXtjd0ZpZWxkTGFiZWxDbGFzc30+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIE9uZS10aW1lIGluc3RhbnQgKElTTyA4NjAxIHdpdGggVVRDIG9mZnNldClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtjd0lucHV0Q2xhc3N9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxdWlyZWRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwidGV4dFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9e2VkaXRPbmNlQXR9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhldmVudCkgPT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNldEVkaXRPbmNlQXQoZXZlbnQudGFyZ2V0LnZhbHVlKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB7aXRlbS5zY2hlZHVsZS5raW5kID09PSBcIm1lZXRpbmdcIiAmJiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8bGFiZWwgY2xhc3NOYW1lPXtjd0ZpZWxkTGFiZWxDbGFzc30+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFByZXBhcmUgYmVmb3JlIG1lZXRpbmdcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHNlbGVjdFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dJbnB1dENsYXNzfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXtlZGl0UHJlcGFyYXRpb25NaW51dGVzfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZXZlbnQpID0+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZXRFZGl0UHJlcGFyYXRpb25NaW51dGVzKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBOdW1iZXIoZXZlbnQudGFyZ2V0LnZhbHVlKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPXsxNX0+MTUgbWludXRlczwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9ezMwfT4zMCBtaW51dGVzPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT17NjB9PjEgaG91cjwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9ezEyMH0+MiBob3Vyczwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9ezE0NDB9PjEgZGF5PC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZ2FwLTIuNSBmbGV4IGZsZXgtd3JhcCBpdGVtcy1jZW50ZXJcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtjd1ByaW1hcnlDb21wYWN0Q2xhc3N9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNhYmxlZD17Qm9vbGVhbihidXN5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gc2F2ZUVkaXQoaXRlbSl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFNhdmUgZWRpdFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8QnV0dG9uXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dUZXh0QnRuQ2xhc3N9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNhYmxlZD17Qm9vbGVhbihidXN5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gc2V0RWRpdGluZ0lkKG51bGwpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBDYW5jZWwgZWRpdFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgICAgICAgICAgIHtoaXN0b3J5T3BlbiA9PT0gaXRlbS5pZCAmJiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3ctYWdlbnQtcnVuIGdhcC0yIHAtMyBncmlkIHJvdW5kZWQteGwgYm9yZGVyIGJvcmRlci1ib3JkZXIgYmctc3VyZmFjZS1yYWlzZWRcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8c3Ryb25nIGNsYXNzTmFtZT1cInRleHQtWzEycHhdIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgUmVjZW50IGV4ZWN1dGlvbiBldmlkZW5jZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvc3Ryb25nPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHsoYXV0b21hdGlvbkhpc3RvcnlbaXRlbS5pZF0gPz8gW10pLmxlbmd0aCA9PT0gMCA/IChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT17Y3dGaW5lcHJpbnRDbGFzc30+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIE5vIG9jY3VycmVuY2UgaGFzIGJlZW4gYWRtaXR0ZWQgeWV0LlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICkgOiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8dWwgY2xhc3NOYW1lPVwibS0wIGdhcC0yIHAtMCBncmlkIGxpc3Qtbm9uZVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7KGF1dG9tYXRpb25IaXN0b3J5W2l0ZW0uaWRdID8/IFtdKS5tYXAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKGVudHJ5KSA9PiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8bGlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZ2FwLTAuNSBncmlkIHRleHQtWzEycHhdXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAga2V5PXtlbnRyeS5vY2N1cnJlbmNlX2lkfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8c21hbGwgY2xhc3NOYW1lPVwidGV4dC1bMTFweF0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge25ldyBEYXRlKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZW50cnkuZHVlX2F0LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkudG9Mb2NhbGVTdHJpbmcoKX17XCIgXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXHUwMEI3IHtlbnRyeS50cmlnZ2VyX3R5cGV9IFx1MDBCN3tcIiBcIn1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7ZW50cnkub2NjdXJyZW5jZV9zdGF0ZX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7ZW50cnkucnVuX3N0YXRlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IGAgXHUwMEI3IHJ1biAke2VudHJ5LnJ1bl9zdGF0ZX1gXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IFwiXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvc21hbGw+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cIm0tMCB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7ZW50cnkucmVhc29uXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IGBXaHk6ICR7ZW50cnkucmVhc29ufWBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogZW50cnkucnVuX21lc3NhZ2UgfHxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJBY2NlcHRlZCBieSB0aGUgcmV2aWV3ZWQgYXV0b21hdGlvbiB0cmlnZ2VyLlwifVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2xpPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L3VsPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPC9saT5cbiAgICAgICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgICAgIDwvdWw+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgKX1cbiAgICAgICAgICAgIDxBdXRvbWF0aW9uTm90aWZpY2F0aW9uc1xuICAgICAgICAgICAgICBub3RpZmljYXRpb25QcmVmZXJlbmNlcz17bm90aWZpY2F0aW9uUHJlZmVyZW5jZXN9XG4gICAgICAgICAgICAgIGJyb3dzZXJQdXNoRGV2aWNlQWN0aXZlPXticm93c2VyUHVzaERldmljZUFjdGl2ZX1cbiAgICAgICAgICAgICAgYnJvd3NlclB1c2hDb25maWc9e2Jyb3dzZXJQdXNoQ29uZmlnfVxuICAgICAgICAgICAgICBidXN5PXtidXN5fVxuICAgICAgICAgICAgICBzYXZlTm90aWZpY2F0aW9uUHJlZmVyZW5jZT17c2F2ZU5vdGlmaWNhdGlvblByZWZlcmVuY2V9XG4gICAgICAgICAgICAgIHNldEJyb3dzZXJQdXNoPXtzZXRCcm93c2VyUHVzaH1cbiAgICAgICAgICAgICAgZ3JvdXBOb3RpY2VzPXtncm91cE5vdGljZXN9XG4gICAgICAgICAgICAgIHNldEdyb3VwTm90aWNlcz17c2V0R3JvdXBOb3RpY2VzfVxuICAgICAgICAgICAgICBkaWdlc3RzPXtkaWdlc3RzfVxuICAgICAgICAgICAgICBub3RpZmljYXRpb25zPXtub3RpZmljYXRpb25zfVxuICAgICAgICAgICAgICBtYXJrUmVhZD17bWFya1JlYWR9XG4gICAgICAgICAgICAgIG1hcmtEaWdlc3RSZWFkPXttYXJrRGlnZXN0UmVhZH1cbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgKX1cbiAgICA8L3NlY3Rpb24+XG4gICk7XG59XG4iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VCdXR0b24gfSBmcm9tIFwiLi4vaW50ZXJuYWxzL3VzZS1idXR0b24vdXNlQnV0dG9uLm1qc1wiO1xuaW1wb3J0IHsgdXNlUmVuZGVyRWxlbWVudCB9IGZyb20gXCIuLi9pbnRlcm5hbHMvdXNlUmVuZGVyRWxlbWVudC5tanNcIjtcbi8qKlxuICogQSBidXR0b24gY29tcG9uZW50IHRoYXQgY2FuIGJlIHVzZWQgdG8gdHJpZ2dlciBhY3Rpb25zLlxuICogUmVuZGVycyBhIGA8YnV0dG9uPmAgZWxlbWVudC5cbiAqXG4gKiBEb2N1bWVudGF0aW9uOiBbQmFzZSBVSSBCdXR0b25dKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9idXR0b24pXG4gKi9cbmV4cG9ydCBjb25zdCBCdXR0b24gPSAvKiNfX1BVUkVfXyovUmVhY3QuZm9yd2FyZFJlZihmdW5jdGlvbiBCdXR0b24oY29tcG9uZW50UHJvcHMsIGZvcndhcmRlZFJlZikge1xuICBjb25zdCB7XG4gICAgcmVuZGVyLFxuICAgIGNsYXNzTmFtZSxcbiAgICBkaXNhYmxlZCA9IGZhbHNlLFxuICAgIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCA9IGZhbHNlLFxuICAgIG5hdGl2ZUJ1dHRvbiA9IHRydWUsXG4gICAgc3R5bGUsXG4gICAgLi4uZWxlbWVudFByb3BzXG4gIH0gPSBjb21wb25lbnRQcm9wcztcbiAgY29uc3Qge1xuICAgIGdldEJ1dHRvblByb3BzLFxuICAgIGJ1dHRvblJlZlxuICB9ID0gdXNlQnV0dG9uKHtcbiAgICBkaXNhYmxlZCxcbiAgICBmb2N1c2FibGVXaGVuRGlzYWJsZWQsXG4gICAgbmF0aXZlOiBuYXRpdmVCdXR0b25cbiAgfSk7XG4gIGNvbnN0IHN0YXRlID0ge1xuICAgIGRpc2FibGVkXG4gIH07XG4gIHJldHVybiB1c2VSZW5kZXJFbGVtZW50KCdidXR0b24nLCBjb21wb25lbnRQcm9wcywge1xuICAgIHN0YXRlLFxuICAgIHJlZjogW2ZvcndhcmRlZFJlZiwgYnV0dG9uUmVmXSxcbiAgICBwcm9wczogW2VsZW1lbnRQcm9wcywgZ2V0QnV0dG9uUHJvcHNdXG4gIH0pO1xufSk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBCdXR0b24uZGlzcGxheU5hbWUgPSBcIkJ1dHRvblwiOyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IGlzSFRNTEVsZW1lbnQgfSBmcm9tICdAZmxvYXRpbmctdWkvdXRpbHMvZG9tJztcbmltcG9ydCB7IHVzZVN0YWJsZUNhbGxiYWNrIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlU3RhYmxlQ2FsbGJhY2snO1xuaW1wb3J0IHsgZXJyb3IgfSBmcm9tICdAYmFzZS11aS91dGlscy9lcnJvcic7XG5pbXBvcnQgeyBTYWZlUmVhY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy9zYWZlUmVhY3QnO1xuaW1wb3J0IHsgdXNlSXNvTGF5b3V0RWZmZWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0JztcbmltcG9ydCB7IG1ha2VFdmVudFByZXZlbnRhYmxlLCBtZXJnZVByb3BzIH0gZnJvbSBcIi4uLy4uL21lcmdlLXByb3BzL2luZGV4Lm1qc1wiO1xuaW1wb3J0IHsgdXNlQ29tcG9zaXRlUm9vdENvbnRleHQgfSBmcm9tIFwiLi4vY29tcG9zaXRlL3Jvb3QvQ29tcG9zaXRlUm9vdENvbnRleHQubWpzXCI7XG5pbXBvcnQgeyB1c2VGb2N1c2FibGVXaGVuRGlzYWJsZWQgfSBmcm9tIFwiLi4vLi4vdXRpbHMvdXNlRm9jdXNhYmxlV2hlbkRpc2FibGVkLm1qc1wiO1xuaW1wb3J0IHsgZGlzcGF0Y2hDbGlja1dpdGhNb2RpZmllcnMgfSBmcm9tIFwiLi4vLi4vdXRpbHMvZGlzcGF0Y2hDbGlja1dpdGhNb2RpZmllcnMubWpzXCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlQnV0dG9uKHBhcmFtZXRlcnMgPSB7fSkge1xuICBjb25zdCB7XG4gICAgZGlzYWJsZWQgPSBmYWxzZSxcbiAgICBmb2N1c2FibGVXaGVuRGlzYWJsZWQsXG4gICAgdGFiSW5kZXggPSAwLFxuICAgIG5hdGl2ZTogaXNOYXRpdmVCdXR0b24gPSB0cnVlLFxuICAgIGNvbXBvc2l0ZTogY29tcG9zaXRlUHJvcFxuICB9ID0gcGFyYW1ldGVycztcbiAgY29uc3QgZWxlbWVudFJlZiA9IFJlYWN0LnVzZVJlZihudWxsKTtcbiAgY29uc3QgY29tcG9zaXRlUm9vdENvbnRleHQgPSB1c2VDb21wb3NpdGVSb290Q29udGV4dCh0cnVlKTtcbiAgY29uc3QgaXNDb21wb3NpdGVJdGVtID0gY29tcG9zaXRlUHJvcCA/PyBjb21wb3NpdGVSb290Q29udGV4dCAhPT0gdW5kZWZpbmVkO1xuICBjb25zdCB7XG4gICAgcHJvcHM6IGZvY3VzYWJsZVdoZW5EaXNhYmxlZFByb3BzXG4gIH0gPSB1c2VGb2N1c2FibGVXaGVuRGlzYWJsZWQoe1xuICAgIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCxcbiAgICBkaXNhYmxlZCxcbiAgICBjb21wb3NpdGU6IGlzQ29tcG9zaXRlSXRlbSxcbiAgICB0YWJJbmRleCxcbiAgICBpc05hdGl2ZUJ1dHRvblxuICB9KTtcbiAgaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSAncHJvZHVjdGlvbicpIHtcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcmVhY3QtaG9va3MvcnVsZXMtb2YtaG9va3NcbiAgICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xuICAgICAgaWYgKCFlbGVtZW50UmVmLmN1cnJlbnQpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgaXNCdXR0b25UYWcgPSBpc0J1dHRvbkVsZW1lbnQoZWxlbWVudFJlZi5jdXJyZW50KTtcbiAgICAgIGlmIChpc05hdGl2ZUJ1dHRvbikge1xuICAgICAgICBpZiAoIWlzQnV0dG9uVGFnKSB7XG4gICAgICAgICAgY29uc3Qgb3duZXJTdGFja01lc3NhZ2UgPSBTYWZlUmVhY3QuY2FwdHVyZU93bmVyU3RhY2s/LigpIHx8ICcnO1xuICAgICAgICAgIGNvbnN0IG1lc3NhZ2UgPSAnQSBjb21wb25lbnQgdGhhdCBhY3RzIGFzIGEgYnV0dG9uIGV4cGVjdGVkIGEgbmF0aXZlIDxidXR0b24+IGJlY2F1c2UgdGhlICcgKyAnYG5hdGl2ZUJ1dHRvbmAgcHJvcCBpcyB0cnVlLiBSZW5kZXJpbmcgYSBub24tPGJ1dHRvbj4gcmVtb3ZlcyBuYXRpdmUgYnV0dG9uICcgKyAnc2VtYW50aWNzLCB3aGljaCBjYW4gaW1wYWN0IGZvcm1zIGFuZCBhY2Nlc3NpYmlsaXR5LiBVc2UgYSByZWFsIDxidXR0b24+IGluIHRoZSAnICsgJ2ByZW5kZXJgIHByb3AsIG9yIHNldCBgbmF0aXZlQnV0dG9uYCB0byBgZmFsc2VgLic7XG4gICAgICAgICAgZXJyb3IoYCR7bWVzc2FnZX0ke293bmVyU3RhY2tNZXNzYWdlfWApO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGlzQnV0dG9uVGFnKSB7XG4gICAgICAgIGNvbnN0IG93bmVyU3RhY2tNZXNzYWdlID0gU2FmZVJlYWN0LmNhcHR1cmVPd25lclN0YWNrPy4oKSB8fCAnJztcbiAgICAgICAgY29uc3QgbWVzc2FnZSA9ICdBIGNvbXBvbmVudCB0aGF0IGFjdHMgYXMgYSBidXR0b24gZXhwZWN0ZWQgYSBub24tPGJ1dHRvbj4gYmVjYXVzZSB0aGUgYG5hdGl2ZUJ1dHRvbmAgJyArICdwcm9wIGlzIGZhbHNlLiBSZW5kZXJpbmcgYSA8YnV0dG9uPiBrZWVwcyBuYXRpdmUgYmVoYXZpb3Igd2hpbGUgQmFzZSBVSSBhcHBsaWVzICcgKyAnbm9uLW5hdGl2ZSBhdHRyaWJ1dGVzIGFuZCBoYW5kbGVycywgd2hpY2ggY2FuIGFkZCB1bmludGVuZGVkIGV4dHJhIGF0dHJpYnV0ZXMgKHN1Y2ggJyArICdhcyBgcm9sZWAgb3IgYGFyaWEtZGlzYWJsZWRgKS4gVXNlIGEgbm9uLTxidXR0b24+IGluIHRoZSBgcmVuZGVyYCBwcm9wLCBvciBzZXQgJyArICdgbmF0aXZlQnV0dG9uYCB0byBgdHJ1ZWAuJztcbiAgICAgICAgZXJyb3IoYCR7bWVzc2FnZX0ke293bmVyU3RhY2tNZXNzYWdlfWApO1xuICAgICAgfVxuICAgIH0sIFtpc05hdGl2ZUJ1dHRvbl0pO1xuICB9XG5cbiAgLy8gaGFuZGxlcyBhIGRpc2FibGVkIGNvbXBvc2l0ZSBidXR0b24gcmVuZGVyaW5nIGFub3RoZXIgYnV0dG9uLCBlLmcuXG4gIC8vIDxUb29sYmFyLkJ1dHRvbiBkaXNhYmxlZCByZW5kZXI9ezxNZW51LlRyaWdnZXIgLz59IC8+XG4gIC8vIHRoZSBgZGlzYWJsZWRgIHByb3AgbmVlZHMgdG8gcGFzcyB0aHJvdWdoIDIgYHVzZUJ1dHRvbmBzIHRoZW4gZmluYWxseVxuICAvLyBkZWxldGUgdGhlIGBkaXNhYmxlZGAgYXR0cmlidXRlIGZyb20gRE9NXG4gIGNvbnN0IHVwZGF0ZURpc2FibGVkID0gUmVhY3QudXNlQ2FsbGJhY2soKCkgPT4ge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBlbGVtZW50UmVmLmN1cnJlbnQ7XG4gICAgaWYgKCFpc0J1dHRvbkVsZW1lbnQoZWxlbWVudCkpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlzQ29tcG9zaXRlSXRlbSAmJiBkaXNhYmxlZCAmJiBmb2N1c2FibGVXaGVuRGlzYWJsZWRQcm9wcy5kaXNhYmxlZCA9PT0gdW5kZWZpbmVkICYmIGVsZW1lbnQuZGlzYWJsZWQpIHtcbiAgICAgIGVsZW1lbnQuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB9XG4gIH0sIFtkaXNhYmxlZCwgZm9jdXNhYmxlV2hlbkRpc2FibGVkUHJvcHMuZGlzYWJsZWQsIGlzQ29tcG9zaXRlSXRlbV0pO1xuICB1c2VJc29MYXlvdXRFZmZlY3QodXBkYXRlRGlzYWJsZWQsIFt1cGRhdGVEaXNhYmxlZF0pO1xuICBjb25zdCBnZXRCdXR0b25Qcm9wcyA9IFJlYWN0LnVzZUNhbGxiYWNrKChleHRlcm5hbFByb3BzID0ge30pID0+IHtcbiAgICBjb25zdCB7XG4gICAgICBvbkNsaWNrOiBleHRlcm5hbE9uQ2xpY2ssXG4gICAgICBvbk1vdXNlRG93bjogZXh0ZXJuYWxPbk1vdXNlRG93bixcbiAgICAgIG9uS2V5VXA6IGV4dGVybmFsT25LZXlVcCxcbiAgICAgIG9uS2V5RG93bjogZXh0ZXJuYWxPbktleURvd24sXG4gICAgICBvblBvaW50ZXJEb3duOiBleHRlcm5hbE9uUG9pbnRlckRvd24sXG4gICAgICAuLi5vdGhlckV4dGVybmFsUHJvcHNcbiAgICB9ID0gZXh0ZXJuYWxQcm9wcztcbiAgICByZXR1cm4gbWVyZ2VQcm9wcyh7XG4gICAgICBvbkNsaWNrKGV2ZW50KSB7XG4gICAgICAgIGlmIChkaXNhYmxlZCkge1xuICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGV4dGVybmFsT25DbGljaz8uKGV2ZW50KTtcbiAgICAgIH0sXG4gICAgICBvbk1vdXNlRG93bihldmVudCkge1xuICAgICAgICBpZiAoIWRpc2FibGVkKSB7XG4gICAgICAgICAgZXh0ZXJuYWxPbk1vdXNlRG93bj8uKGV2ZW50KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIG9uS2V5RG93bihldmVudCkge1xuICAgICAgICBpZiAoZGlzYWJsZWQpIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgbWFrZUV2ZW50UHJldmVudGFibGUoZXZlbnQpO1xuICAgICAgICBleHRlcm5hbE9uS2V5RG93bj8uKGV2ZW50KTtcbiAgICAgICAgaWYgKGV2ZW50LmJhc2VVSUhhbmRsZXJQcmV2ZW50ZWQpIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgaXNDdXJyZW50VGFyZ2V0ID0gZXZlbnQudGFyZ2V0ID09PSBldmVudC5jdXJyZW50VGFyZ2V0O1xuICAgICAgICBjb25zdCBjdXJyZW50VGFyZ2V0ID0gZXZlbnQuY3VycmVudFRhcmdldDtcbiAgICAgICAgY29uc3QgaXNCdXR0b24gPSBpc0J1dHRvbkVsZW1lbnQoY3VycmVudFRhcmdldCk7XG4gICAgICAgIGNvbnN0IGlzTGluayA9ICFpc05hdGl2ZUJ1dHRvbiAmJiBpc1ZhbGlkTGlua0VsZW1lbnQoY3VycmVudFRhcmdldCk7XG4gICAgICAgIGNvbnN0IHNob3VsZENsaWNrID0gaXNDdXJyZW50VGFyZ2V0ICYmIChpc05hdGl2ZUJ1dHRvbiA/IGlzQnV0dG9uIDogIWlzTGluayk7XG4gICAgICAgIGNvbnN0IGlzRW50ZXJLZXkgPSBldmVudC5rZXkgPT09ICdFbnRlcic7XG4gICAgICAgIGNvbnN0IGlzU3BhY2VLZXkgPSBldmVudC5rZXkgPT09ICcgJztcbiAgICAgICAgY29uc3Qgcm9sZSA9IGN1cnJlbnRUYXJnZXQuZ2V0QXR0cmlidXRlKCdyb2xlJyk7XG4gICAgICAgIGNvbnN0IGlzVGV4dE5hdmlnYXRpb25Sb2xlID0gcm9sZT8uc3RhcnRzV2l0aCgnbWVudWl0ZW0nKSB8fCByb2xlID09PSAnb3B0aW9uJyB8fCByb2xlID09PSAnZ3JpZGNlbGwnO1xuICAgICAgICBpZiAoaXNDdXJyZW50VGFyZ2V0ICYmIGlzQ29tcG9zaXRlSXRlbSAmJiBpc1NwYWNlS2V5KSB7XG4gICAgICAgICAgaWYgKGV2ZW50LmRlZmF1bHRQcmV2ZW50ZWQgJiYgaXNUZXh0TmF2aWdhdGlvblJvbGUpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgICAgICAgIC8vIE9ubHkgYSBuYXRpdmUtbW9kZSBpdGVtIHRoYXQgaXNuJ3QgYSByZWFsIDxidXR0b24+IGlzIGV4Y2x1ZGVkLlxuICAgICAgICAgIGlmICghaXNOYXRpdmVCdXR0b24gfHwgaXNCdXR0b24pIHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnRCYXNlVUlIYW5kbGVyKCk7XG4gICAgICAgICAgICBkaXNwYXRjaENsaWNrV2l0aE1vZGlmaWVycyhjdXJyZW50VGFyZ2V0LCBldmVudCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEtleWJvYXJkIGFjY2Vzc2liaWxpdHkgZm9yIG5hdGl2ZSBhbmQgbm9uLW5hdGl2ZSBlbGVtZW50cy5cbiAgICAgICAgaWYgKCFzaG91bGRDbGljayB8fCBpc05hdGl2ZUJ1dHRvbiB8fCAhaXNTcGFjZUtleSAmJiAhaXNFbnRlcktleSkge1xuICAgICAgICAgIC8vIFNwYWNlIGFjdGl2YXRlcyBsaW5rcyBvbiBrZXl1cCAoYHJvbGU9XCJidXR0b25cImAgc2VtYW50aWNzLCBtYXRjaGluZyB0aGVcbiAgICAgICAgICAvLyBjb21wb3NpdGUgcGF0aCk7IHByZXZlbnQgdGhlIHBhZ2Ugc2Nyb2xsIFNwYWNlIHdvdWxkIG90aGVyd2lzZSB0cmlnZ2VyLlxuICAgICAgICAgIC8vIEVudGVyIGlzIGxlZnQgdG8gdGhlIGJyb3dzZXIncyBuYXRpdmUgbGluayBhY3RpdmF0aW9uLlxuICAgICAgICAgIGlmIChpc0N1cnJlbnRUYXJnZXQgJiYgaXNMaW5rICYmIGlzU3BhY2VLZXkpIHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIE1hdGNoIG5hdGl2ZSBidXR0b25zOiBwcmV2ZW50aW5nIHRoZSBrZXlkb3duJ3MgZGVmYXVsdCBjYW5jZWxzIGFjdGl2YXRpb24uXG4gICAgICAgIGlmIChldmVudC5kZWZhdWx0UHJldmVudGVkKSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGlmIChpc0VudGVyS2V5KSB7XG4gICAgICAgICAgZXZlbnQucHJldmVudEJhc2VVSUhhbmRsZXIoKTtcbiAgICAgICAgICBkaXNwYXRjaENsaWNrV2l0aE1vZGlmaWVycyhjdXJyZW50VGFyZ2V0LCBldmVudCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBvbktleVVwKGV2ZW50KSB7XG4gICAgICAgIGlmIChkaXNhYmxlZCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIGNhbGxpbmcgcHJldmVudERlZmF1bHQgaW4ga2V5VXAgb24gYSA8YnV0dG9uPiB3aWxsIG5vdCBkaXNwYXRjaCBhIGNsaWNrIGV2ZW50IGlmIFNwYWNlIGlzIHByZXNzZWRcbiAgICAgICAgLy8gaHR0cHM6Ly9jb2Rlc2FuZGJveC5pby9wL3NhbmRib3gvYnV0dG9uLWtleXVwLXByZXZlbnRkZWZhdWx0LWRuN2YwXG4gICAgICAgIG1ha2VFdmVudFByZXZlbnRhYmxlKGV2ZW50KTtcbiAgICAgICAgZXh0ZXJuYWxPbktleVVwPy4oZXZlbnQpO1xuICAgICAgICBpZiAoZXZlbnQudGFyZ2V0ID09PSBldmVudC5jdXJyZW50VGFyZ2V0ICYmIGlzTmF0aXZlQnV0dG9uICYmIGlzQ29tcG9zaXRlSXRlbSAmJiBpc0J1dHRvbkVsZW1lbnQoZXZlbnQuY3VycmVudFRhcmdldCkgJiYgZXZlbnQua2V5ID09PSAnICcpIHtcbiAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAoZXZlbnQuYmFzZVVJSGFuZGxlclByZXZlbnRlZCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEtleWJvYXJkIGFjY2Vzc2liaWxpdHkgZm9yIG5vbiBpbnRlcmFjdGl2ZSBlbGVtZW50cy5cbiAgICAgICAgLy8gTWF0Y2ggbmF0aXZlIGJ1dHRvbnM6IHByZXZlbnRpbmcgdGhlIGtleXVwJ3MgZGVmYXVsdCBjYW5jZWxzIFNwYWNlIGFjdGl2YXRpb24uXG4gICAgICAgIC8vIExpbWl0YXRpb246IHVubGlrZSBhIG5hdGl2ZSA8YnV0dG9uPiwgYSBwcmV2ZW50ZWQgKmtleWRvd24qIGNhbm5vdCBjYW5jZWwgdGhlXG4gICAgICAgIC8vIGFjdGl2YXRpb24gXHUyMDE0IG5vIHN0YXRlIGlzIGtlcHQgYmV0d2VlbiBrZXlkb3duIGFuZCBrZXl1cCwgc28gd2UgY2FuJ3QgdGVsbFxuICAgICAgICAvLyB3aGV0aGVyIHRoZSBrZXlkb3duIHdhcyBwcmV2ZW50ZWQgb3IgZXZlbiBoYXBwZW5lZCBvbiB0aGlzIGVsZW1lbnQuXG4gICAgICAgIGlmIChldmVudC50YXJnZXQgPT09IGV2ZW50LmN1cnJlbnRUYXJnZXQgJiYgIWlzTmF0aXZlQnV0dG9uICYmICFpc0NvbXBvc2l0ZUl0ZW0gJiYgIWV2ZW50LmRlZmF1bHRQcmV2ZW50ZWQgJiYgZXZlbnQua2V5ID09PSAnICcpIHtcbiAgICAgICAgICBldmVudC5wcmV2ZW50QmFzZVVJSGFuZGxlcigpO1xuICAgICAgICAgIGRpc3BhdGNoQ2xpY2tXaXRoTW9kaWZpZXJzKGV2ZW50LmN1cnJlbnRUYXJnZXQsIGV2ZW50KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIG9uUG9pbnRlckRvd24oZXZlbnQpIHtcbiAgICAgICAgaWYgKGRpc2FibGVkKSB7XG4gICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgZXh0ZXJuYWxPblBvaW50ZXJEb3duPy4oZXZlbnQpO1xuICAgICAgfVxuICAgIH0sIGlzTmF0aXZlQnV0dG9uID8ge1xuICAgICAgdHlwZTogJ2J1dHRvbidcbiAgICB9IDoge1xuICAgICAgcm9sZTogJ2J1dHRvbidcbiAgICB9LCBmb2N1c2FibGVXaGVuRGlzYWJsZWRQcm9wcywgb3RoZXJFeHRlcm5hbFByb3BzKTtcbiAgfSwgW2Rpc2FibGVkLCBmb2N1c2FibGVXaGVuRGlzYWJsZWRQcm9wcywgaXNDb21wb3NpdGVJdGVtLCBpc05hdGl2ZUJ1dHRvbl0pO1xuICBjb25zdCBidXR0b25SZWYgPSB1c2VTdGFibGVDYWxsYmFjayhlbGVtZW50ID0+IHtcbiAgICBlbGVtZW50UmVmLmN1cnJlbnQgPSBlbGVtZW50O1xuICAgIHVwZGF0ZURpc2FibGVkKCk7XG4gIH0pO1xuICByZXR1cm4ge1xuICAgIGdldEJ1dHRvblByb3BzLFxuICAgIGJ1dHRvblJlZlxuICB9O1xufVxuZnVuY3Rpb24gaXNCdXR0b25FbGVtZW50KGVsZW0pIHtcbiAgcmV0dXJuIGlzSFRNTEVsZW1lbnQoZWxlbSkgJiYgZWxlbS50YWdOYW1lID09PSAnQlVUVE9OJztcbn1cbmZ1bmN0aW9uIGlzVmFsaWRMaW5rRWxlbWVudChlbGVtKSB7XG4gIHJldHVybiBpc0hUTUxFbGVtZW50KGVsZW0pICYmIGVsZW0udGFnTmFtZSA9PT0gJ0EnICYmIEJvb2xlYW4oZWxlbS5ocmVmKTtcbn0iLCAiZnVuY3Rpb24gaGFzV2luZG93KCkge1xuICByZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCc7XG59XG5mdW5jdGlvbiBnZXROb2RlTmFtZShub2RlKSB7XG4gIGlmIChpc05vZGUobm9kZSkpIHtcbiAgICByZXR1cm4gKG5vZGUubm9kZU5hbWUgfHwgJycpLnRvTG93ZXJDYXNlKCk7XG4gIH1cbiAgLy8gTW9ja2VkIG5vZGVzIGluIHRlc3RpbmcgZW52aXJvbm1lbnRzIG1heSBub3QgYmUgaW5zdGFuY2VzIG9mIE5vZGUuIEJ5XG4gIC8vIHJldHVybmluZyBgI2RvY3VtZW50YCBhbiBpbmZpbml0ZSBsb29wIHdvbid0IG9jY3VyLlxuICAvLyBodHRwczovL2dpdGh1Yi5jb20vZmxvYXRpbmctdWkvZmxvYXRpbmctdWkvaXNzdWVzLzIzMTdcbiAgcmV0dXJuICcjZG9jdW1lbnQnO1xufVxuZnVuY3Rpb24gZ2V0V2luZG93KG5vZGUpIHtcbiAgdmFyIF9ub2RlJG93bmVyRG9jdW1lbnQ7XG4gIHJldHVybiAobm9kZSA9PSBudWxsIHx8IChfbm9kZSRvd25lckRvY3VtZW50ID0gbm9kZS5vd25lckRvY3VtZW50KSA9PSBudWxsID8gdm9pZCAwIDogX25vZGUkb3duZXJEb2N1bWVudC5kZWZhdWx0VmlldykgfHwgd2luZG93O1xufVxuZnVuY3Rpb24gZ2V0RG9jdW1lbnRFbGVtZW50KG5vZGUpIHtcbiAgdmFyIF9yZWY7XG4gIHJldHVybiAoX3JlZiA9IChpc05vZGUobm9kZSkgPyBub2RlLm93bmVyRG9jdW1lbnQgOiBub2RlLmRvY3VtZW50KSB8fCB3aW5kb3cuZG9jdW1lbnQpID09IG51bGwgPyB2b2lkIDAgOiBfcmVmLmRvY3VtZW50RWxlbWVudDtcbn1cbmZ1bmN0aW9uIGlzTm9kZSh2YWx1ZSkge1xuICBpZiAoIWhhc1dpbmRvdygpKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIHJldHVybiB2YWx1ZSBpbnN0YW5jZW9mIE5vZGUgfHwgdmFsdWUgaW5zdGFuY2VvZiBnZXRXaW5kb3codmFsdWUpLk5vZGU7XG59XG5mdW5jdGlvbiBpc0VsZW1lbnQodmFsdWUpIHtcbiAgaWYgKCFoYXNXaW5kb3coKSkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICByZXR1cm4gdmFsdWUgaW5zdGFuY2VvZiBFbGVtZW50IHx8IHZhbHVlIGluc3RhbmNlb2YgZ2V0V2luZG93KHZhbHVlKS5FbGVtZW50O1xufVxuZnVuY3Rpb24gaXNIVE1MRWxlbWVudCh2YWx1ZSkge1xuICBpZiAoIWhhc1dpbmRvdygpKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIHJldHVybiB2YWx1ZSBpbnN0YW5jZW9mIEhUTUxFbGVtZW50IHx8IHZhbHVlIGluc3RhbmNlb2YgZ2V0V2luZG93KHZhbHVlKS5IVE1MRWxlbWVudDtcbn1cbmZ1bmN0aW9uIGlzU2hhZG93Um9vdCh2YWx1ZSkge1xuICBpZiAoIWhhc1dpbmRvdygpIHx8IHR5cGVvZiBTaGFkb3dSb290ID09PSAndW5kZWZpbmVkJykge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICByZXR1cm4gdmFsdWUgaW5zdGFuY2VvZiBTaGFkb3dSb290IHx8IHZhbHVlIGluc3RhbmNlb2YgZ2V0V2luZG93KHZhbHVlKS5TaGFkb3dSb290O1xufVxuZnVuY3Rpb24gaXNPdmVyZmxvd0VsZW1lbnQoZWxlbWVudCkge1xuICBjb25zdCB7XG4gICAgb3ZlcmZsb3csXG4gICAgb3ZlcmZsb3dYLFxuICAgIG92ZXJmbG93WSxcbiAgICBkaXNwbGF5XG4gIH0gPSBnZXRDb21wdXRlZFN0eWxlKGVsZW1lbnQpO1xuICByZXR1cm4gL2F1dG98c2Nyb2xsfG92ZXJsYXl8aGlkZGVufGNsaXAvLnRlc3Qob3ZlcmZsb3cgKyBvdmVyZmxvd1kgKyBvdmVyZmxvd1gpICYmIGRpc3BsYXkgIT09ICdpbmxpbmUnICYmIGRpc3BsYXkgIT09ICdjb250ZW50cyc7XG59XG5mdW5jdGlvbiBpc1RhYmxlRWxlbWVudChlbGVtZW50KSB7XG4gIHJldHVybiAvXih0YWJsZXx0ZHx0aCkkLy50ZXN0KGdldE5vZGVOYW1lKGVsZW1lbnQpKTtcbn1cbmZ1bmN0aW9uIGlzVG9wTGF5ZXIoZWxlbWVudCkge1xuICB0cnkge1xuICAgIGlmIChlbGVtZW50Lm1hdGNoZXMoJzpwb3BvdmVyLW9wZW4nKSkge1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICB9IGNhdGNoIChfZSkge1xuICAgIC8vIG5vLW9wXG4gIH1cbiAgdHJ5IHtcbiAgICByZXR1cm4gZWxlbWVudC5tYXRjaGVzKCc6bW9kYWwnKTtcbiAgfSBjYXRjaCAoX2UpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cbmNvbnN0IHdpbGxDaGFuZ2VSZSA9IC90cmFuc2Zvcm18dHJhbnNsYXRlfHNjYWxlfHJvdGF0ZXxwZXJzcGVjdGl2ZXxmaWx0ZXIvO1xuY29uc3QgY29udGFpblJlID0gL3BhaW50fGxheW91dHxzdHJpY3R8Y29udGVudC87XG5jb25zdCBpc05vdE5vbmUgPSB2YWx1ZSA9PiAhIXZhbHVlICYmIHZhbHVlICE9PSAnbm9uZSc7XG5sZXQgaXNXZWJLaXRWYWx1ZTtcbmZ1bmN0aW9uIGlzQ29udGFpbmluZ0Jsb2NrKGVsZW1lbnRPckNzcykge1xuICBjb25zdCBjc3MgPSBpc0VsZW1lbnQoZWxlbWVudE9yQ3NzKSA/IGdldENvbXB1dGVkU3R5bGUoZWxlbWVudE9yQ3NzKSA6IGVsZW1lbnRPckNzcztcblxuICAvLyBodHRwczovL2RldmVsb3Blci5tb3ppbGxhLm9yZy9lbi1VUy9kb2NzL1dlYi9DU1MvQ29udGFpbmluZ19ibG9jayNpZGVudGlmeWluZ190aGVfY29udGFpbmluZ19ibG9ja1xuICAvLyBodHRwczovL2RyYWZ0cy5jc3N3Zy5vcmcvY3NzLXRyYW5zZm9ybXMtMi8jaW5kaXZpZHVhbC10cmFuc2Zvcm1zXG4gIHJldHVybiBpc05vdE5vbmUoY3NzLnRyYW5zZm9ybSkgfHwgaXNOb3ROb25lKGNzcy50cmFuc2xhdGUpIHx8IGlzTm90Tm9uZShjc3Muc2NhbGUpIHx8IGlzTm90Tm9uZShjc3Mucm90YXRlKSB8fCBpc05vdE5vbmUoY3NzLnBlcnNwZWN0aXZlKSB8fCAhaXNXZWJLaXQoKSAmJiAoaXNOb3ROb25lKGNzcy5iYWNrZHJvcEZpbHRlcikgfHwgaXNOb3ROb25lKGNzcy5maWx0ZXIpKSB8fCB3aWxsQ2hhbmdlUmUudGVzdChjc3Mud2lsbENoYW5nZSB8fCAnJykgfHwgY29udGFpblJlLnRlc3QoY3NzLmNvbnRhaW4gfHwgJycpO1xufVxuZnVuY3Rpb24gZ2V0Q29udGFpbmluZ0Jsb2NrKGVsZW1lbnQpIHtcbiAgbGV0IGN1cnJlbnROb2RlID0gZ2V0UGFyZW50Tm9kZShlbGVtZW50KTtcbiAgd2hpbGUgKGlzSFRNTEVsZW1lbnQoY3VycmVudE5vZGUpICYmICFpc0xhc3RUcmF2ZXJzYWJsZU5vZGUoY3VycmVudE5vZGUpKSB7XG4gICAgaWYgKGlzQ29udGFpbmluZ0Jsb2NrKGN1cnJlbnROb2RlKSkge1xuICAgICAgcmV0dXJuIGN1cnJlbnROb2RlO1xuICAgIH0gZWxzZSBpZiAoaXNUb3BMYXllcihjdXJyZW50Tm9kZSkpIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICBjdXJyZW50Tm9kZSA9IGdldFBhcmVudE5vZGUoY3VycmVudE5vZGUpO1xuICB9XG4gIHJldHVybiBudWxsO1xufVxuZnVuY3Rpb24gaXNXZWJLaXQoKSB7XG4gIGlmIChpc1dlYktpdFZhbHVlID09IG51bGwpIHtcbiAgICBpc1dlYktpdFZhbHVlID0gdHlwZW9mIENTUyAhPT0gJ3VuZGVmaW5lZCcgJiYgQ1NTLnN1cHBvcnRzICYmIENTUy5zdXBwb3J0cygnLXdlYmtpdC1iYWNrZHJvcC1maWx0ZXInLCAnbm9uZScpO1xuICB9XG4gIHJldHVybiBpc1dlYktpdFZhbHVlO1xufVxuZnVuY3Rpb24gaXNMYXN0VHJhdmVyc2FibGVOb2RlKG5vZGUpIHtcbiAgcmV0dXJuIC9eKGh0bWx8Ym9keXwjZG9jdW1lbnQpJC8udGVzdChnZXROb2RlTmFtZShub2RlKSk7XG59XG5mdW5jdGlvbiBnZXRDb21wdXRlZFN0eWxlKGVsZW1lbnQpIHtcbiAgcmV0dXJuIGdldFdpbmRvdyhlbGVtZW50KS5nZXRDb21wdXRlZFN0eWxlKGVsZW1lbnQpO1xufVxuZnVuY3Rpb24gZ2V0Tm9kZVNjcm9sbChlbGVtZW50KSB7XG4gIGlmIChpc0VsZW1lbnQoZWxlbWVudCkpIHtcbiAgICByZXR1cm4ge1xuICAgICAgc2Nyb2xsTGVmdDogZWxlbWVudC5zY3JvbGxMZWZ0LFxuICAgICAgc2Nyb2xsVG9wOiBlbGVtZW50LnNjcm9sbFRvcFxuICAgIH07XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBzY3JvbGxMZWZ0OiBlbGVtZW50LnNjcm9sbFgsXG4gICAgc2Nyb2xsVG9wOiBlbGVtZW50LnNjcm9sbFlcbiAgfTtcbn1cbmZ1bmN0aW9uIGdldFBhcmVudE5vZGUobm9kZSkge1xuICBpZiAoZ2V0Tm9kZU5hbWUobm9kZSkgPT09ICdodG1sJykge1xuICAgIHJldHVybiBub2RlO1xuICB9XG4gIGNvbnN0IHJlc3VsdCA9XG4gIC8vIFN0ZXAgaW50byB0aGUgc2hhZG93IERPTSBvZiB0aGUgcGFyZW50IG9mIGEgc2xvdHRlZCBub2RlLlxuICBub2RlLmFzc2lnbmVkU2xvdCB8fFxuICAvLyBET00gRWxlbWVudCBkZXRlY3RlZC5cbiAgbm9kZS5wYXJlbnROb2RlIHx8XG4gIC8vIFNoYWRvd1Jvb3QgZGV0ZWN0ZWQuXG4gIGlzU2hhZG93Um9vdChub2RlKSAmJiBub2RlLmhvc3QgfHxcbiAgLy8gRmFsbGJhY2suXG4gIGdldERvY3VtZW50RWxlbWVudChub2RlKTtcbiAgcmV0dXJuIGlzU2hhZG93Um9vdChyZXN1bHQpID8gcmVzdWx0Lmhvc3QgOiByZXN1bHQ7XG59XG5mdW5jdGlvbiBnZXROZWFyZXN0T3ZlcmZsb3dBbmNlc3Rvcihub2RlKSB7XG4gIGNvbnN0IHBhcmVudE5vZGUgPSBnZXRQYXJlbnROb2RlKG5vZGUpO1xuICBpZiAoaXNMYXN0VHJhdmVyc2FibGVOb2RlKHBhcmVudE5vZGUpKSB7XG4gICAgcmV0dXJuIChub2RlLm93bmVyRG9jdW1lbnQgfHwgbm9kZSkuYm9keTtcbiAgfVxuICBpZiAoaXNIVE1MRWxlbWVudChwYXJlbnROb2RlKSAmJiBpc092ZXJmbG93RWxlbWVudChwYXJlbnROb2RlKSkge1xuICAgIHJldHVybiBwYXJlbnROb2RlO1xuICB9XG4gIHJldHVybiBnZXROZWFyZXN0T3ZlcmZsb3dBbmNlc3RvcihwYXJlbnROb2RlKTtcbn1cbmZ1bmN0aW9uIGdldE92ZXJmbG93QW5jZXN0b3JzKG5vZGUsIGxpc3QsIHRyYXZlcnNlSWZyYW1lcykge1xuICB2YXIgX25vZGUkb3duZXJEb2N1bWVudDI7XG4gIGlmIChsaXN0ID09PSB2b2lkIDApIHtcbiAgICBsaXN0ID0gW107XG4gIH1cbiAgaWYgKHRyYXZlcnNlSWZyYW1lcyA9PT0gdm9pZCAwKSB7XG4gICAgdHJhdmVyc2VJZnJhbWVzID0gdHJ1ZTtcbiAgfVxuICBjb25zdCBzY3JvbGxhYmxlQW5jZXN0b3IgPSBnZXROZWFyZXN0T3ZlcmZsb3dBbmNlc3Rvcihub2RlKTtcbiAgY29uc3QgaXNCb2R5ID0gc2Nyb2xsYWJsZUFuY2VzdG9yID09PSAoKF9ub2RlJG93bmVyRG9jdW1lbnQyID0gbm9kZS5vd25lckRvY3VtZW50KSA9PSBudWxsID8gdm9pZCAwIDogX25vZGUkb3duZXJEb2N1bWVudDIuYm9keSk7XG4gIGNvbnN0IHdpbiA9IGdldFdpbmRvdyhzY3JvbGxhYmxlQW5jZXN0b3IpO1xuICBpZiAoaXNCb2R5KSB7XG4gICAgY29uc3QgZnJhbWVFbGVtZW50ID0gZ2V0RnJhbWVFbGVtZW50KHdpbik7XG4gICAgcmV0dXJuIGxpc3QuY29uY2F0KHdpbiwgd2luLnZpc3VhbFZpZXdwb3J0IHx8IFtdLCBpc092ZXJmbG93RWxlbWVudChzY3JvbGxhYmxlQW5jZXN0b3IpID8gc2Nyb2xsYWJsZUFuY2VzdG9yIDogW10sIGZyYW1lRWxlbWVudCAmJiB0cmF2ZXJzZUlmcmFtZXMgPyBnZXRPdmVyZmxvd0FuY2VzdG9ycyhmcmFtZUVsZW1lbnQpIDogW10pO1xuICB9IGVsc2Uge1xuICAgIHJldHVybiBsaXN0LmNvbmNhdChzY3JvbGxhYmxlQW5jZXN0b3IsIGdldE92ZXJmbG93QW5jZXN0b3JzKHNjcm9sbGFibGVBbmNlc3RvciwgW10sIHRyYXZlcnNlSWZyYW1lcykpO1xuICB9XG59XG5mdW5jdGlvbiBnZXRGcmFtZUVsZW1lbnQod2luKSB7XG4gIHJldHVybiB3aW4ucGFyZW50ICYmIE9iamVjdC5nZXRQcm90b3R5cGVPZih3aW4ucGFyZW50KSA/IHdpbi5mcmFtZUVsZW1lbnQgOiBudWxsO1xufVxuXG5leHBvcnQgeyBnZXRDb21wdXRlZFN0eWxlLCBnZXRDb250YWluaW5nQmxvY2ssIGdldERvY3VtZW50RWxlbWVudCwgZ2V0RnJhbWVFbGVtZW50LCBnZXROZWFyZXN0T3ZlcmZsb3dBbmNlc3RvciwgZ2V0Tm9kZU5hbWUsIGdldE5vZGVTY3JvbGwsIGdldE92ZXJmbG93QW5jZXN0b3JzLCBnZXRQYXJlbnROb2RlLCBnZXRXaW5kb3csIGlzQ29udGFpbmluZ0Jsb2NrLCBpc0VsZW1lbnQsIGlzSFRNTEVsZW1lbnQsIGlzTGFzdFRyYXZlcnNhYmxlTm9kZSwgaXNOb2RlLCBpc092ZXJmbG93RWxlbWVudCwgaXNTaGFkb3dSb290LCBpc1RhYmxlRWxlbWVudCwgaXNUb3BMYXllciwgaXNXZWJLaXQgfTtcbiIsICJpbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5cbi8qKlxuICogQSBjbG9uZSBvZiB0aGUgUmVhY3QgbmFtZXNwYWNlIGZvciByZWFkaW5nIEFQSXMgdGhhdCBtYXkgYmUgbWlzc2luZyBpbiBvbGRlclxuICogc3VwcG9ydGVkIFJlYWN0IHZlcnNpb25zLiBCdW5kbGVycyBjYW4gcmV3cml0ZSBkaXJlY3QgYFJlYWN0LnNvbWVOZXdBcGlgXG4gKiByZWFkcyBpbnRvIG5hbWVkIGltcG9ydHMsIHdoaWNoIGJyZWFrcyBSZWFjdCAxNy4gUmVhZGluZyBmcm9tIHRoaXMgY2xvbmVkXG4gKiBvYmplY3Qga2VlcHMgdGhvc2UgbG9va3VwcyBvcHRpb25hbC5cbiAqXG4gKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS9tdWkvbWF0ZXJpYWwtdWkvaXNzdWVzLzQxMTkwI2lzc3VlY29tbWVudC0yMDQwODczMzc5XG4gKi9cbmV4cG9ydCBjb25zdCBTYWZlUmVhY3QgPSB7XG4gIC4uLlJlYWN0XG59OyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmNvbnN0IFVOSU5JVElBTElaRUQgPSB7fTtcblxuLyoqXG4gKiBBIFJlYWN0LnVzZVJlZigpIHRoYXQgaXMgaW5pdGlhbGl6ZWQgd2l0aCBhIGZ1bmN0aW9uLiBOb3RlIHRoYXQgaXQgYWNjZXB0cyBhbiBvcHRpb25hbFxuICogaW5pdGlhbGl6YXRpb24gYXJndW1lbnQsIHNvIHRoZSBpbml0aWFsaXphdGlvbiBmdW5jdGlvbiBkb2Vzbid0IG5lZWQgdG8gYmUgYW4gaW5saW5lIGNsb3N1cmUuXG4gKlxuICogQHVzYWdlXG4gKiAgIGNvbnN0IHJlZiA9IHVzZVJlZldpdGhJbml0KHNvcnRDb2x1bW5zLCBjb2x1bW5zKVxuICovXG5cbmV4cG9ydCBmdW5jdGlvbiB1c2VSZWZXaXRoSW5pdChpbml0LCBpbml0QXJnKSB7XG4gIGNvbnN0IHJlZiA9IFJlYWN0LnVzZVJlZihVTklOSVRJQUxJWkVEKTtcbiAgaWYgKHJlZi5jdXJyZW50ID09PSBVTklOSVRJQUxJWkVEKSB7XG4gICAgcmVmLmN1cnJlbnQgPSBpbml0KGluaXRBcmcpO1xuICB9XG4gIHJldHVybiByZWY7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0IHsgU2FmZVJlYWN0IH0gZnJvbSBcIi4vc2FmZVJlYWN0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlUmVmV2l0aEluaXQgfSBmcm9tIFwiLi91c2VSZWZXaXRoSW5pdC5tanNcIjtcbmNvbnN0IHVzZUluc2VydGlvbkVmZmVjdCA9IFNhZmVSZWFjdC51c2VJbnNlcnRpb25FZmZlY3Q7XG5jb25zdCB1c2VTYWZlSW5zZXJ0aW9uRWZmZWN0ID1cbi8vIFJlYWN0IDE3IGRvZXNuJ3QgaGF2ZSB1c2VJbnNlcnRpb25FZmZlY3QuXG51c2VJbnNlcnRpb25FZmZlY3QgJiZcbi8vIFByZWFjdCByZXBsYWNlcyB1c2VJbnNlcnRpb25FZmZlY3Qgd2l0aCB1c2VMYXlvdXRFZmZlY3QgYW5kIGZpcmVzIHRvbyBsYXRlLlxudXNlSW5zZXJ0aW9uRWZmZWN0ICE9PSBTYWZlUmVhY3QudXNlTGF5b3V0RWZmZWN0ID8gdXNlSW5zZXJ0aW9uRWZmZWN0IDogZm4gPT4gZm4oKTtcbi8qKlxuICogU3RhYmlsaXplcyB0aGUgZnVuY3Rpb24gcGFzc2VkIHNvIGl0J3MgYWx3YXlzIHRoZSBzYW1lIGJldHdlZW4gcmVuZGVycy5cbiAqXG4gKiBUaGUgZnVuY3Rpb24gYmVjb21lcyBub24tcmVhY3RpdmUgdG8gYW55IHZhbHVlcyBpdCBjYXB0dXJlcy5cbiAqIEl0IGNhbiBzYWZlbHkgYmUgcGFzc2VkIGFzIGEgZGVwZW5kZW5jeSBvZiBgUmVhY3QudXNlTWVtb2AgYW5kIGBSZWFjdC51c2VFZmZlY3RgIHdpdGhvdXQgcmUtdHJpZ2dlcmluZyB0aGVtIGlmIGl0cyBjYXB0dXJlZCB2YWx1ZXMgY2hhbmdlLlxuICpcbiAqIFRoZSBmdW5jdGlvbiBtdXN0IG9ubHkgYmUgY2FsbGVkIGluc2lkZSBlZmZlY3RzIGFuZCBldmVudCBoYW5kbGVycywgbmV2ZXIgZHVyaW5nIHJlbmRlciAod2hpY2ggdGhyb3dzIGFuIGVycm9yKS5cbiAqXG4gKiBUaGlzIGhvb2sgaXMgYSBtb3JlIHBlcm1pc3NpdmUgdmVyc2lvbiBvZiBSZWFjdCAxOS4yJ3MgYFJlYWN0LnVzZUVmZmVjdEV2ZW50YCBpbiB0aGF0IGl0IGNhbiBiZSBwYXNzZWQgdGhyb3VnaCBjb250ZXh0cyBhbmQgY2FsbGVkIGluIGV2ZW50IGhhbmRsZXIgcHJvcHMsIG5vdCBqdXN0IGVmZmVjdHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VTdGFibGVDYWxsYmFjayhjYWxsYmFjaykge1xuICBjb25zdCBzdGFibGUgPSB1c2VSZWZXaXRoSW5pdChjcmVhdGVTdGFibGVDYWxsYmFjaykuY3VycmVudDtcbiAgc3RhYmxlLm5leHQgPSBjYWxsYmFjaztcbiAgdXNlU2FmZUluc2VydGlvbkVmZmVjdChzdGFibGUuZWZmZWN0KTtcbiAgcmV0dXJuIHN0YWJsZS50cmFtcG9saW5lO1xufVxuZnVuY3Rpb24gY3JlYXRlU3RhYmxlQ2FsbGJhY2soKSB7XG4gIGNvbnN0IHN0YWJsZSA9IHtcbiAgICBuZXh0OiB1bmRlZmluZWQsXG4gICAgY2FsbGJhY2s6IGFzc2VydE5vdENhbGxlZCxcbiAgICB0cmFtcG9saW5lOiAoLi4uYXJncykgPT4gc3RhYmxlLmNhbGxiYWNrPy4oLi4uYXJncyksXG4gICAgZWZmZWN0OiAoKSA9PiB7XG4gICAgICBzdGFibGUuY2FsbGJhY2sgPSBzdGFibGUubmV4dDtcbiAgICB9XG4gIH07XG4gIHJldHVybiBzdGFibGU7XG59XG5mdW5jdGlvbiBhc3NlcnROb3RDYWxsZWQoKSB7XG4gIGlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gJ3Byb2R1Y3Rpb24nKSB7XG4gICAgLy8gVE9ETzogZml4IG11aS9uby1ndWFyZGVkLXRocm93XG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG11aS9uby1ndWFyZGVkLXRocm93XG4gICAgdGhyb3cgLyogbWluaWZ5LWVycm9yLWRpc2FibGVkICovbmV3IEVycm9yKCdCYXNlIFVJOiBDYW5ub3QgY2FsbCBhbiBldmVudCBoYW5kbGVyIHdoaWxlIHJlbmRlcmluZy4nKTtcbiAgfVxufSIsICJsZXQgbG9nZ2VkTWVzc2FnZXM7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09ICdwcm9kdWN0aW9uJykge1xuICBsb2dnZWRNZXNzYWdlcyA9IG5ldyBTZXQoKTtcbn1cblxuLyoqIENyZWF0ZXMgYSBkZXYtb25seSBsb2dnZXIgdGhhdCB3cml0ZXMgZWFjaCB1bmlxdWUgbWVzc2FnZSB0byBgY29uc29sZVtzZXZlcml0eV1gIG9uY2UuICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlTG9nT25jZShzZXZlcml0eSwgcHJlZml4KSB7XG4gIHJldHVybiBmdW5jdGlvbiBsb2dPbmNlKC4uLm1lc3NhZ2VzKSB7XG4gICAgaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSAncHJvZHVjdGlvbicpIHtcbiAgICAgIGNvbnN0IG1lc3NhZ2UgPSBtZXNzYWdlcy5qb2luKCcgJyk7XG4gICAgICBjb25zdCBvdXRwdXQgPSBwcmVmaXggPyBgJHtwcmVmaXh9OiAke21lc3NhZ2V9YCA6IG1lc3NhZ2U7XG4gICAgICBjb25zdCBrZXkgPSBgJHtzZXZlcml0eX06JHtvdXRwdXR9YDtcbiAgICAgIGlmICghbG9nZ2VkTWVzc2FnZXMuaGFzKGtleSkpIHtcbiAgICAgICAgbG9nZ2VkTWVzc2FnZXMuYWRkKGtleSk7XG4gICAgICAgIGlmIChzZXZlcml0eSA9PT0gJ3dhcm4nKSB7XG4gICAgICAgICAgY29uc29sZS53YXJuKG91dHB1dCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc29sZS5lcnJvcihvdXRwdXQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9O1xufVxuZXhwb3J0IGZ1bmN0aW9uIHJlc2V0KCkge1xuICBsb2dnZWRNZXNzYWdlcz8uY2xlYXIoKTtcbn0iLCAiaW1wb3J0IHsgY3JlYXRlTG9nT25jZSB9IGZyb20gXCIuL2NyZWF0ZUxvZ09uY2UubWpzXCI7XG5leHBvcnQgY29uc3QgZXJyb3IgPSBjcmVhdGVMb2dPbmNlKCdlcnJvcicsICdCYXNlIFVJJyk7XG5leHBvcnQgeyByZXNldCB9IGZyb20gXCIuL2NyZWF0ZUxvZ09uY2UubWpzXCI7IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuY29uc3Qgbm9vcCA9ICgpID0+IHt9O1xuZXhwb3J0IGNvbnN0IHVzZUlzb0xheW91dEVmZmVjdCA9IHR5cGVvZiBkb2N1bWVudCAhPT0gJ3VuZGVmaW5lZCcgPyBSZWFjdC51c2VMYXlvdXRFZmZlY3QgOiBub29wOyIsICJleHBvcnQgZnVuY3Rpb24gbWVyZ2VPYmplY3RzKGEsIGIpIHtcbiAgaWYgKGEgJiYgIWIpIHtcbiAgICByZXR1cm4gYTtcbiAgfVxuICBpZiAoIWEgJiYgYikge1xuICAgIHJldHVybiBiO1xuICB9XG4gIGlmIChhIHx8IGIpIHtcbiAgICByZXR1cm4ge1xuICAgICAgLi4uYSxcbiAgICAgIC4uLmJcbiAgICB9O1xuICB9XG4gIHJldHVybiB1bmRlZmluZWQ7XG59IiwgImltcG9ydCB7IG1lcmdlT2JqZWN0cyB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL21lcmdlT2JqZWN0cyc7XG5jb25zdCBFTVBUWV9QUk9QUyA9IHt9O1xuXG4vKiBlc2xpbnQtZGlzYWJsZSBpZC1kZW55bGlzdCAqL1xuLyoqXG4gKiBNZXJnZXMgbXVsdGlwbGUgc2V0cyBvZiBSZWFjdCBwcm9wcy4gSXQgZm9sbG93cyB0aGUgT2JqZWN0LmFzc2lnbiBwYXR0ZXJuIHdoZXJlIHRoZSByaWdodG1vc3Qgb2JqZWN0J3MgZmllbGRzIG92ZXJ3cml0ZVxuICogdGhlIGNvbmZsaWN0aW5nIG9uZXMgZnJvbSBvdGhlcnMuIFRoaXMgZG9lc24ndCBhcHBseSB0byBldmVudCBoYW5kbGVycywgYGNsYXNzTmFtZWAgYW5kIGBzdHlsZWAgcHJvcHMuXG4gKlxuICogRXZlbnQgaGFuZGxlcnMgYXJlIG1lcmdlZCBhbmQgY2FsbGVkIGluIHJpZ2h0LXRvLWxlZnQgb3JkZXIgKHJpZ2h0bW9zdCBoYW5kbGVyIGV4ZWN1dGVzIGZpcnN0LCBsZWZ0bW9zdCBsYXN0KS5cbiAqIEZvciBSZWFjdCBzeW50aGV0aWMgZXZlbnRzLCB0aGUgcmlnaHRtb3N0IGhhbmRsZXIgY2FuIHByZXZlbnQgcHJpb3IgKGxlZnQtcG9zaXRpb25lZCkgaGFuZGxlcnMgZnJvbSBleGVjdXRpbmdcbiAqIGJ5IGNhbGxpbmcgYGV2ZW50LnByZXZlbnRCYXNlVUlIYW5kbGVyKClgLiBGb3Igbm9uLXN5bnRoZXRpYyBldmVudHMgKGN1c3RvbSBldmVudHMgd2l0aCBwcmltaXRpdmUvb2JqZWN0IHZhbHVlcyksXG4gKiBhbGwgaGFuZGxlcnMgYWx3YXlzIGV4ZWN1dGUgd2l0aG91dCBwcmV2ZW50aW9uIGNhcGFiaWxpdHkuXG4gKlxuICogVGhlIGBjbGFzc05hbWVgIHByb3AgaXMgbWVyZ2VkIGJ5IGNvbmNhdGVuYXRpbmcgY2xhc3NlcyBpbiByaWdodC10by1sZWZ0IG9yZGVyIChyaWdodG1vc3QgY2xhc3MgYXBwZWFycyBmaXJzdCBpbiB0aGUgc3RyaW5nKS5cbiAqIFRoZSBgc3R5bGVgIHByb3AgaXMgbWVyZ2VkIHdpdGggcmlnaHRtb3N0IHN0eWxlcyBvdmVyd3JpdGluZyB0aGUgcHJpb3Igb25lcy5cbiAqXG4gKiBQcm9wcyBjYW4gZWl0aGVyIGJlIHByb3ZpZGVkIGFzIG9iamVjdHMgb3IgYXMgZnVuY3Rpb25zIHRoYXQgdGFrZSB0aGUgcHJldmlvdXMgcHJvcHMgYXMgYW4gYXJndW1lbnQuXG4gKiBUaGUgZnVuY3Rpb24gd2lsbCByZWNlaXZlIHRoZSBtZXJnZWQgcHJvcHMgdXAgdG8gdGhhdCBwb2ludCAoZ29pbmcgZnJvbSBsZWZ0IHRvIHJpZ2h0KTpcbiAqIHNvIGluIHRoZSBjYXNlIG9mIGAob2JqMSwgb2JqMiwgZm4sIG9iajMpYCwgYGZuYCB3aWxsIHJlY2VpdmUgdGhlIG1lcmdlZCBwcm9wcyBvZiBgb2JqMWAgYW5kIGBvYmoyYC5cbiAqIFRoZSBmdW5jdGlvbiBpcyByZXNwb25zaWJsZSBmb3IgY2hhaW5pbmcgZXZlbnQgaGFuZGxlcnMgaWYgbmVlZGVkICh0aGF0IGlzLCB3ZSBkb24ndCBydW4gdGhlIG1lcmdlIGxvZ2ljKS5cbiAqXG4gKiBFdmVudCBoYW5kbGVycyByZXR1cm5lZCBieSB0aGUgZnVuY3Rpb25zIGFyZSBub3QgYXV0b21hdGljYWxseSBwcmV2ZW50ZWQgd2hlbiBgcHJldmVudEJhc2VVSUhhbmRsZXJgIGlzIGNhbGxlZC5cbiAqIFRoZXkgbXVzdCBjaGVjayBgZXZlbnQuYmFzZVVJSGFuZGxlclByZXZlbnRlZGAgdGhlbXNlbHZlcyBhbmQgYmFpbCBvdXQgaWYgaXQncyB0cnVlLlxuICpcbiAqIEBpbXBvcnRhbnQgKipgcmVmYCBpcyBub3QgbWVyZ2VkLioqXG4gKiBAcGFyYW0gYSBQcm9wcyBvYmplY3QgdG8gbWVyZ2UuXG4gKiBAcGFyYW0gYiBQcm9wcyBvYmplY3QgdG8gbWVyZ2UuIFRoZSBmdW5jdGlvbiB3aWxsIG92ZXJ3cml0ZSBjb25mbGljdGluZyBwcm9wcyBmcm9tIGBhYC5cbiAqIEBwYXJhbSBjIFByb3BzIG9iamVjdCB0byBtZXJnZS4gVGhlIGZ1bmN0aW9uIHdpbGwgb3ZlcndyaXRlIGNvbmZsaWN0aW5nIHByb3BzIGZyb20gcHJldmlvdXMgcGFyYW1ldGVycy5cbiAqIEBwYXJhbSBkIFByb3BzIG9iamVjdCB0byBtZXJnZS4gVGhlIGZ1bmN0aW9uIHdpbGwgb3ZlcndyaXRlIGNvbmZsaWN0aW5nIHByb3BzIGZyb20gcHJldmlvdXMgcGFyYW1ldGVycy5cbiAqIEBwYXJhbSBlIFByb3BzIG9iamVjdCB0byBtZXJnZS4gVGhlIGZ1bmN0aW9uIHdpbGwgb3ZlcndyaXRlIGNvbmZsaWN0aW5nIHByb3BzIGZyb20gcHJldmlvdXMgcGFyYW1ldGVycy5cbiAqIEByZXR1cm5zIFRoZSBtZXJnZWQgcHJvcHMuXG4gKiBAcHVibGljXG4gKi9cblxuZXhwb3J0IGZ1bmN0aW9uIG1lcmdlUHJvcHMoYSwgYiwgYywgZCwgZSkge1xuICBpZiAoIWMgJiYgIWQgJiYgIWUgJiYgIWEpIHtcbiAgICByZXR1cm4gY3JlYXRlSW5pdGlhbE1lcmdlZFByb3BzKGIpO1xuICB9XG5cbiAgLy8gV2UgbmVlZCB0byBtdXRhYmx5IG93biBgbWVyZ2VkYC5cbiAgbGV0IG1lcmdlZCA9IGNyZWF0ZUluaXRpYWxNZXJnZWRQcm9wcyhhKTtcbiAgaWYgKGIpIHtcbiAgICBtZXJnZWQgPSBtZXJnZUludG8obWVyZ2VkLCBiKTtcbiAgfVxuICBpZiAoYykge1xuICAgIG1lcmdlZCA9IG1lcmdlSW50byhtZXJnZWQsIGMpO1xuICB9XG4gIGlmIChkKSB7XG4gICAgbWVyZ2VkID0gbWVyZ2VJbnRvKG1lcmdlZCwgZCk7XG4gIH1cbiAgaWYgKGUpIHtcbiAgICBtZXJnZWQgPSBtZXJnZUludG8obWVyZ2VkLCBlKTtcbiAgfVxuICByZXR1cm4gbWVyZ2VkO1xufVxuLyogZXNsaW50LWVuYWJsZSBpZC1kZW55bGlzdCAqL1xuXG4vKipcbiAqIE1lcmdlcyBhbiBhcmJpdHJhcnkgbnVtYmVyIG9mIFJlYWN0IHByb3BzIHVzaW5nIHRoZSBzYW1lIGxvZ2ljIGFzIHtAbGluayBtZXJnZVByb3BzfS5cbiAqIFRoaXMgZnVuY3Rpb24gYWNjZXB0cyBhbiBhcnJheSBvZiBwcm9wcyBpbnN0ZWFkIG9mIGluZGl2aWR1YWwgYXJndW1lbnRzLlxuICpcbiAqIFRoaXMgaGFzIHNsaWdodGx5IGxvd2VyIHBlcmZvcm1hbmNlIHRoYW4ge0BsaW5rIG1lcmdlUHJvcHN9IGR1ZSB0byBhY2NlcHRpbmcgYW4gYXJyYXlcbiAqIGluc3RlYWQgb2YgYSBmaXhlZCBudW1iZXIgb2YgYXJndW1lbnRzLiBQcmVmZXIge0BsaW5rIG1lcmdlUHJvcHN9IHdoZW4gbWVyZ2luZyA1IG9yXG4gKiBmZXdlciBwcm9wIHNldHMgZm9yIGJldHRlciBwZXJmb3JtYW5jZS5cbiAqXG4gKiBAcGFyYW0gcHJvcHMgQXJyYXkgb2YgcHJvcHMgdG8gbWVyZ2UuXG4gKiBAcmV0dXJucyBUaGUgbWVyZ2VkIHByb3BzLlxuICogQHNlZSBtZXJnZVByb3BzXG4gKiBAcHVibGljXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBtZXJnZVByb3BzTihwcm9wcykge1xuICBpZiAocHJvcHMubGVuZ3RoID09PSAwKSB7XG4gICAgcmV0dXJuIEVNUFRZX1BST1BTO1xuICB9XG4gIGlmIChwcm9wcy5sZW5ndGggPT09IDEpIHtcbiAgICByZXR1cm4gY3JlYXRlSW5pdGlhbE1lcmdlZFByb3BzKHByb3BzWzBdKTtcbiAgfVxuXG4gIC8vIFdlIG5lZWQgdG8gbXV0YWJseSBvd24gYG1lcmdlZGAuXG4gIGxldCBtZXJnZWQgPSBjcmVhdGVJbml0aWFsTWVyZ2VkUHJvcHMocHJvcHNbMF0pO1xuICBmb3IgKGxldCBpID0gMTsgaSA8IHByb3BzLmxlbmd0aDsgaSArPSAxKSB7XG4gICAgbWVyZ2VkID0gbWVyZ2VJbnRvKG1lcmdlZCwgcHJvcHNbaV0pO1xuICB9XG4gIHJldHVybiBtZXJnZWQ7XG59XG5mdW5jdGlvbiBjcmVhdGVJbml0aWFsTWVyZ2VkUHJvcHMoaW5wdXRQcm9wcykge1xuICBpZiAoaXNQcm9wc0dldHRlcihpbnB1dFByb3BzKSkge1xuICAgIC8vIEdldHRlci1yZXR1cm5lZCBoYW5kbGVycyBpbnRlbnRpb25hbGx5IGtlZXAgdGhlaXIgZXhpc3Rpbmcgc2VtYW50aWNzLlxuICAgIHJldHVybiB7XG4gICAgICAuLi5pbnB1dFByb3BzKEVNUFRZX1BST1BTKVxuICAgIH07XG4gIH1cbiAgcmV0dXJuIGNvcHlJbml0aWFsUHJvcHMoaW5wdXRQcm9wcyk7XG59XG5mdW5jdGlvbiBtZXJnZUludG8obWVyZ2VkLCBpbnB1dFByb3BzKSB7XG4gIGlmIChpc1Byb3BzR2V0dGVyKGlucHV0UHJvcHMpKSB7XG4gICAgcmV0dXJuIGlucHV0UHJvcHMobWVyZ2VkKTtcbiAgfVxuICByZXR1cm4gbXV0YWJseU1lcmdlSW50byhtZXJnZWQsIGlucHV0UHJvcHMpO1xufVxuZnVuY3Rpb24gY29weUluaXRpYWxQcm9wcyhpbnB1dFByb3BzKSB7XG4gIGNvbnN0IGNvcGllZFByb3BzID0ge1xuICAgIC4uLmlucHV0UHJvcHNcbiAgfTtcblxuICAvLyBgY29waWVkUHJvcHNgIGlzIG91ciBmcmVzaCBvd24tb2JqZWN0IGNvcHksIHNvIGl0ZXJhdGluZyB3aXRoIGBmb3IuLi5pbmAgaXMgc2FmZSBoZXJlLlxuICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZ3VhcmQtZm9yLWluXG4gIGZvciAoY29uc3QgcHJvcE5hbWUgaW4gY29waWVkUHJvcHMpIHtcbiAgICBjb25zdCBwcm9wVmFsdWUgPSBjb3BpZWRQcm9wc1twcm9wTmFtZV07XG4gICAgaWYgKGlzRXZlbnRIYW5kbGVyKHByb3BOYW1lLCBwcm9wVmFsdWUpKSB7XG4gICAgICBjb3BpZWRQcm9wc1twcm9wTmFtZV0gPSB3cmFwRXZlbnRIYW5kbGVyKHByb3BWYWx1ZSk7XG4gICAgfVxuICB9XG4gIHJldHVybiBjb3BpZWRQcm9wcztcbn1cblxuLyoqXG4gKiBNZXJnZXMgdHdvIHNldHMgb2YgcHJvcHMuIEluIGNhc2Ugb2YgY29uZmxpY3RzLCB0aGUgZXh0ZXJuYWwgcHJvcHMgdGFrZSBwcmVjZWRlbmNlLlxuICovXG5mdW5jdGlvbiBtdXRhYmx5TWVyZ2VJbnRvKG1lcmdlZFByb3BzLCBleHRlcm5hbFByb3BzKSB7XG4gIGlmICghZXh0ZXJuYWxQcm9wcykge1xuICAgIHJldHVybiBtZXJnZWRQcm9wcztcbiAgfVxuXG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBndWFyZC1mb3ItaW5cbiAgZm9yIChjb25zdCBwcm9wTmFtZSBpbiBleHRlcm5hbFByb3BzKSB7XG4gICAgY29uc3QgZXh0ZXJuYWxQcm9wVmFsdWUgPSBleHRlcm5hbFByb3BzW3Byb3BOYW1lXTtcbiAgICBzd2l0Y2ggKHByb3BOYW1lKSB7XG4gICAgICBjYXNlICdzdHlsZSc6XG4gICAgICAgIHtcbiAgICAgICAgICBtZXJnZWRQcm9wc1twcm9wTmFtZV0gPSBtZXJnZU9iamVjdHMobWVyZ2VkUHJvcHMuc3R5bGUsIGV4dGVybmFsUHJvcFZhbHVlKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgY2FzZSAnY2xhc3NOYW1lJzpcbiAgICAgICAge1xuICAgICAgICAgIG1lcmdlZFByb3BzW3Byb3BOYW1lXSA9IG1lcmdlQ2xhc3NOYW1lcyhtZXJnZWRQcm9wcy5jbGFzc05hbWUsIGV4dGVybmFsUHJvcFZhbHVlKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgZGVmYXVsdDpcbiAgICAgICAge1xuICAgICAgICAgIGlmIChpc0V2ZW50SGFuZGxlcihwcm9wTmFtZSwgZXh0ZXJuYWxQcm9wVmFsdWUpKSB7XG4gICAgICAgICAgICBtZXJnZWRQcm9wc1twcm9wTmFtZV0gPSBtZXJnZUV2ZW50SGFuZGxlcnMobWVyZ2VkUHJvcHNbcHJvcE5hbWVdLCBleHRlcm5hbFByb3BWYWx1ZSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIG1lcmdlZFByb3BzW3Byb3BOYW1lXSA9IGV4dGVybmFsUHJvcFZhbHVlO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgfVxuICByZXR1cm4gbWVyZ2VkUHJvcHM7XG59XG5mdW5jdGlvbiBpc0V2ZW50SGFuZGxlcihrZXksIHZhbHVlKSB7XG4gIC8vIFRoaXMgYXBwcm9hY2ggaXMgbW9yZSBlZmZpY2llbnQgdGhhbiB1c2luZyBhIHJlZ2V4LlxuICBjb25zdCBjb2RlMCA9IGtleS5jaGFyQ29kZUF0KDApO1xuICBjb25zdCBjb2RlMSA9IGtleS5jaGFyQ29kZUF0KDEpO1xuICBjb25zdCBjb2RlMiA9IGtleS5jaGFyQ29kZUF0KDIpO1xuICByZXR1cm4gY29kZTAgPT09IDExMSAvKiBvICovICYmIGNvZGUxID09PSAxMTAgLyogbiAqLyAmJiBjb2RlMiA+PSA2NSAvKiBBICovICYmIGNvZGUyIDw9IDkwIC8qIFogKi8gJiYgKHR5cGVvZiB2YWx1ZSA9PT0gJ2Z1bmN0aW9uJyB8fCB0eXBlb2YgdmFsdWUgPT09ICd1bmRlZmluZWQnKTtcbn1cbmZ1bmN0aW9uIGlzUHJvcHNHZXR0ZXIoaW5wdXRQcm9wcykge1xuICByZXR1cm4gdHlwZW9mIGlucHV0UHJvcHMgPT09ICdmdW5jdGlvbic7XG59XG5mdW5jdGlvbiBtZXJnZUV2ZW50SGFuZGxlcnMob3VySGFuZGxlciwgdGhlaXJIYW5kbGVyKSB7XG4gIGlmICghdGhlaXJIYW5kbGVyKSB7XG4gICAgcmV0dXJuIG91ckhhbmRsZXI7XG4gIH1cbiAgaWYgKCFvdXJIYW5kbGVyKSB7XG4gICAgcmV0dXJuIHdyYXBFdmVudEhhbmRsZXIodGhlaXJIYW5kbGVyKTtcbiAgfVxuICByZXR1cm4gKC4uLmFyZ3MpID0+IHtcbiAgICBjb25zdCBldmVudCA9IGFyZ3NbMF07XG4gICAgaWYgKGlzU3ludGhldGljRXZlbnQoZXZlbnQpKSB7XG4gICAgICBjb25zdCBiYXNlVUlFdmVudCA9IGV2ZW50O1xuICAgICAgbWFrZUV2ZW50UHJldmVudGFibGUoYmFzZVVJRXZlbnQpO1xuICAgICAgY29uc3QgcmVzdWx0ID0gdGhlaXJIYW5kbGVyKC4uLmFyZ3MpO1xuICAgICAgaWYgKCFiYXNlVUlFdmVudC5iYXNlVUlIYW5kbGVyUHJldmVudGVkKSB7XG4gICAgICAgIG91ckhhbmRsZXI/LiguLi5hcmdzKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiByZXN1bHQ7XG4gICAgfVxuICAgIGNvbnN0IHJlc3VsdCA9IHRoZWlySGFuZGxlciguLi5hcmdzKTtcbiAgICBvdXJIYW5kbGVyPy4oLi4uYXJncyk7XG4gICAgcmV0dXJuIHJlc3VsdDtcbiAgfTtcbn1cbmZ1bmN0aW9uIHdyYXBFdmVudEhhbmRsZXIoaGFuZGxlcikge1xuICBpZiAoIWhhbmRsZXIpIHtcbiAgICByZXR1cm4gaGFuZGxlcjtcbiAgfVxuICByZXR1cm4gKC4uLmFyZ3MpID0+IHtcbiAgICBjb25zdCBldmVudCA9IGFyZ3NbMF07XG4gICAgaWYgKGlzU3ludGhldGljRXZlbnQoZXZlbnQpKSB7XG4gICAgICBtYWtlRXZlbnRQcmV2ZW50YWJsZShldmVudCk7XG4gICAgfVxuICAgIHJldHVybiBoYW5kbGVyKC4uLmFyZ3MpO1xuICB9O1xufVxuZXhwb3J0IGZ1bmN0aW9uIG1ha2VFdmVudFByZXZlbnRhYmxlKGV2ZW50KSB7XG4gIGV2ZW50LnByZXZlbnRCYXNlVUlIYW5kbGVyID0gKCkgPT4ge1xuICAgIGV2ZW50LmJhc2VVSUhhbmRsZXJQcmV2ZW50ZWQgPSB0cnVlO1xuICB9O1xuICByZXR1cm4gZXZlbnQ7XG59XG5leHBvcnQgZnVuY3Rpb24gbWVyZ2VDbGFzc05hbWVzKG91ckNsYXNzTmFtZSwgdGhlaXJDbGFzc05hbWUpIHtcbiAgaWYgKHRoZWlyQ2xhc3NOYW1lKSB7XG4gICAgaWYgKG91ckNsYXNzTmFtZSkge1xuICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIHByZWZlci10ZW1wbGF0ZVxuICAgICAgcmV0dXJuIHRoZWlyQ2xhc3NOYW1lICsgJyAnICsgb3VyQ2xhc3NOYW1lO1xuICAgIH1cbiAgICByZXR1cm4gdGhlaXJDbGFzc05hbWU7XG4gIH1cbiAgcmV0dXJuIG91ckNsYXNzTmFtZTtcbn1cbmZ1bmN0aW9uIGlzU3ludGhldGljRXZlbnQoZXZlbnQpIHtcbiAgcmV0dXJuIGV2ZW50ICE9IG51bGwgJiYgdHlwZW9mIGV2ZW50ID09PSAnb2JqZWN0JyAmJiAnbmF0aXZlRXZlbnQnIGluIGV2ZW50O1xufSIsICIvKipcbiAqIENyZWF0ZXMgYSBmb3JtYXRFcnJvck1lc3NhZ2UgZnVuY3Rpb24gd2l0aCBhIGN1c3RvbSBVUkwgYW5kIHByZWZpeC5cbiAqIEBwYXJhbSBiYXNlVXJsIC0gVGhlIGJhc2UgVVJMIGZvciB0aGUgZXJyb3IgcGFnZSAoZS5nLiwgJ2h0dHBzOi8vYmFzZS11aS5jb20vcHJvZHVjdGlvbi1lcnJvcicpXG4gKiBAcGFyYW0gcHJlZml4IC0gVGhlIHByZWZpeCBmb3IgdGhlIGVycm9yIG1lc3NhZ2UgKGUuZy4sICdCYXNlIFVJJylcbiAqIEByZXR1cm5zIEEgZnVuY3Rpb24gdGhhdCBmb3JtYXRzIGVycm9yIG1lc3NhZ2VzIHdpdGggdGhlIGdpdmVuIFVSTCBhbmQgcHJlZml4XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVGb3JtYXRFcnJvck1lc3NhZ2UoYmFzZVVybCwgcHJlZml4KSB7XG4gIHJldHVybiBmdW5jdGlvbiBmb3JtYXRFcnJvck1lc3NhZ2UoY29kZSwgLi4uYXJncykge1xuICAgIGNvbnN0IHVybCA9IG5ldyBVUkwoYmFzZVVybCk7XG4gICAgdXJsLnNlYXJjaFBhcmFtcy5zZXQoJ2NvZGUnLCBjb2RlLnRvU3RyaW5nKCkpO1xuICAgIGFyZ3MuZm9yRWFjaChhcmcgPT4gdXJsLnNlYXJjaFBhcmFtcy5hcHBlbmQoJ2FyZ3NbXScsIGFyZykpO1xuICAgIHJldHVybiBgJHtwcmVmaXh9IGVycm9yICMke2NvZGV9OyB2aXNpdCAke3VybH0gZm9yIHRoZSBmdWxsIG1lc3NhZ2UuYDtcbiAgfTtcbn1cblxuLyoqXG4gKiBXQVJOSU5HOiBEb24ndCBpbXBvcnQgdGhpcyBkaXJlY3RseS4gSXQncyBpbXBvcnRlZCBieSB0aGUgY29kZSBnZW5lcmF0ZWQgYnlcbiAqIGBAbXVpL2ludGVybmFsLWJhYmVsLXBsdWdpbi1taW5pZnktZXJyb3JzYC4gTWFrZSBzdXJlIHRvIGFsd2F5cyB1c2Ugc3RyaW5nIGxpdGVyYWxzIGluIGBFcnJvcmBcbiAqIGNvbnN0cnVjdG9ycyB0byBlbnN1cmUgdGhlIHBsdWdpbiB3b3JrcyBhcyBleHBlY3RlZC4gU3VwcG9ydGVkIHBhdHRlcm5zIGluY2x1ZGU6XG4gKiAgIHRocm93IG5ldyBFcnJvcignTXkgbWVzc2FnZScpO1xuICogICB0aHJvdyBuZXcgRXJyb3IoYE15IG1lc3NhZ2U6ICR7Zm9vfWApO1xuICogICB0aHJvdyBuZXcgRXJyb3IoYE15IG1lc3NhZ2U6ICR7Zm9vfWAgKyAnYW5vdGhlciBzdHJpbmcnKTtcbiAqICAgLi4uXG4gKi9cbmNvbnN0IGZvcm1hdEVycm9yTWVzc2FnZSA9IGNyZWF0ZUZvcm1hdEVycm9yTWVzc2FnZSgnaHR0cHM6Ly9iYXNlLXVpLmNvbS9wcm9kdWN0aW9uLWVycm9yJywgJ0Jhc2UgVUknKTtcbmV4cG9ydCBkZWZhdWx0IGZvcm1hdEVycm9yTWVzc2FnZTsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgX2Zvcm1hdEVycm9yTWVzc2FnZSBmcm9tIFwiQGJhc2UtdWkvdXRpbHMvZm9ybWF0RXJyb3JNZXNzYWdlXCI7XG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5leHBvcnQgY29uc3QgQ29tcG9zaXRlUm9vdENvbnRleHQgPSAvKiNfX1BVUkVfXyovUmVhY3QuY3JlYXRlQ29udGV4dCh1bmRlZmluZWQpO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgQ29tcG9zaXRlUm9vdENvbnRleHQuZGlzcGxheU5hbWUgPSBcIkNvbXBvc2l0ZVJvb3RDb250ZXh0XCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlQ29tcG9zaXRlUm9vdENvbnRleHQob3B0aW9uYWwgPSBmYWxzZSkge1xuICBjb25zdCBjb250ZXh0ID0gUmVhY3QudXNlQ29udGV4dChDb21wb3NpdGVSb290Q29udGV4dCk7XG4gIGlmIChjb250ZXh0ID09PSB1bmRlZmluZWQgJiYgIW9wdGlvbmFsKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIiA/ICdCYXNlIFVJOiBDb21wb3NpdGVSb290Q29udGV4dCBpcyBtaXNzaW5nLiBDb21wb3NpdGUgcGFydHMgbXVzdCBiZSBwbGFjZWQgd2l0aGluIDxDb21wb3NpdGUuUm9vdD4uJyA6IF9mb3JtYXRFcnJvck1lc3NhZ2UoMTYpKTtcbiAgfVxuICByZXR1cm4gY29udGV4dDtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5leHBvcnQgZnVuY3Rpb24gdXNlRm9jdXNhYmxlV2hlbkRpc2FibGVkKHBhcmFtZXRlcnMpIHtcbiAgY29uc3Qge1xuICAgIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCxcbiAgICBkaXNhYmxlZCxcbiAgICBjb21wb3NpdGUgPSBmYWxzZSxcbiAgICB0YWJJbmRleDogdGFiSW5kZXhQcm9wID0gMCxcbiAgICBpc05hdGl2ZUJ1dHRvblxuICB9ID0gcGFyYW1ldGVycztcbiAgY29uc3QgaXNGb2N1c2FibGVDb21wb3NpdGUgPSBjb21wb3NpdGUgJiYgZm9jdXNhYmxlV2hlbkRpc2FibGVkICE9PSBmYWxzZTtcbiAgY29uc3QgaXNOb25Gb2N1c2FibGVDb21wb3NpdGUgPSBjb21wb3NpdGUgJiYgZm9jdXNhYmxlV2hlbkRpc2FibGVkID09PSBmYWxzZTtcblxuICAvLyB3ZSBjYW4ndCBleHBsaWNpdGx5IGFzc2lnbiBgdW5kZWZpbmVkYCB0byBhbnkgb2YgdGhlc2UgcHJvcHMgYmVjYXVzZSBpdFxuICAvLyB3b3VsZCBvdGhlcndpc2UgcHJldmVudCBzdWJzZXF1ZW50bHkgbWVyZ2VkIHByb3BzIGZyb20gc2V0dGluZyB0aGVtXG4gIGNvbnN0IHByb3BzID0gUmVhY3QudXNlTWVtbygoKSA9PiB7XG4gICAgY29uc3QgYWRkaXRpb25hbFByb3BzID0ge1xuICAgICAgLy8gYWxsb3cgVGFiYmluZyBhd2F5IGZyb20gZm9jdXNhYmxlV2hlbkRpc2FibGVkIGVsZW1lbnRzXG4gICAgICBvbktleURvd24oZXZlbnQpIHtcbiAgICAgICAgaWYgKGRpc2FibGVkICYmIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCAmJiBldmVudC5rZXkgIT09ICdUYWInKSB7XG4gICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH07XG4gICAgaWYgKCFjb21wb3NpdGUpIHtcbiAgICAgIGFkZGl0aW9uYWxQcm9wcy50YWJJbmRleCA9IHRhYkluZGV4UHJvcDtcbiAgICAgIGlmICghaXNOYXRpdmVCdXR0b24gJiYgZGlzYWJsZWQpIHtcbiAgICAgICAgYWRkaXRpb25hbFByb3BzLnRhYkluZGV4ID0gZm9jdXNhYmxlV2hlbkRpc2FibGVkID8gdGFiSW5kZXhQcm9wIDogLTE7XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChpc05hdGl2ZUJ1dHRvbiAmJiAoZm9jdXNhYmxlV2hlbkRpc2FibGVkIHx8IGlzRm9jdXNhYmxlQ29tcG9zaXRlKSB8fCAhaXNOYXRpdmVCdXR0b24gJiYgZGlzYWJsZWQpIHtcbiAgICAgIGFkZGl0aW9uYWxQcm9wc1snYXJpYS1kaXNhYmxlZCddID0gZGlzYWJsZWQ7XG4gICAgfVxuICAgIGlmIChpc05hdGl2ZUJ1dHRvbiAmJiAoIWZvY3VzYWJsZVdoZW5EaXNhYmxlZCB8fCBpc05vbkZvY3VzYWJsZUNvbXBvc2l0ZSkpIHtcbiAgICAgIGFkZGl0aW9uYWxQcm9wcy5kaXNhYmxlZCA9IGRpc2FibGVkO1xuICAgIH1cbiAgICByZXR1cm4gYWRkaXRpb25hbFByb3BzO1xuICB9LCBbY29tcG9zaXRlLCBkaXNhYmxlZCwgZm9jdXNhYmxlV2hlbkRpc2FibGVkLCBpc0ZvY3VzYWJsZUNvbXBvc2l0ZSwgaXNOb25Gb2N1c2FibGVDb21wb3NpdGUsIGlzTmF0aXZlQnV0dG9uLCB0YWJJbmRleFByb3BdKTtcbiAgcmV0dXJuIHtcbiAgICBwcm9wc1xuICB9O1xufSIsICJleHBvcnQgeyBnZXRXaW5kb3cgYXMgb3duZXJXaW5kb3cgfSBmcm9tICdAZmxvYXRpbmctdWkvdXRpbHMvZG9tJztcbmV4cG9ydCBmdW5jdGlvbiBvd25lckRvY3VtZW50KG5vZGUpIHtcbiAgcmV0dXJuIG5vZGU/Lm93bmVyRG9jdW1lbnQgfHwgZG9jdW1lbnQ7XG59IiwgImltcG9ydCB7IG93bmVyV2luZG93IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvb3duZXInO1xuLyoqXG4gKiBEaXNwYXRjaGVzIGEgY29uc3RydWN0ZWQgY2xpY2sgb24gdGhlIHRhcmdldCBzbyBpdCBjYXJyaWVzIHRoZSBzb3VyY2UgZXZlbnQnc1xuICogbW9kaWZpZXIgc3RhdGUsIHdoaWNoIGBjbGljaygpYCBhbHdheXMgcmVwb3J0cyBhcyB1bnByZXNzZWQuIExpa2UgYGNsaWNrKClgLFxuICogdGhlIHVudHJ1c3RlZCBjbGljayBzdGlsbCBydW5zIG5hdGl2ZSBhY3RpdmF0aW9uIGJlaGF2aW9yIChmb3JtIHN1Ym1pc3Npb24sXG4gKiBsaW5rIG5hdmlnYXRpb24pLlxuICogYGRldGFpbGAgZGVmYXVsdHMgdG8gMCBhbmQgYHBvaW50ZXJUeXBlYCB0byBgJydgICh0aGUgbmF0aXZlIGNvbnZlbnRpb24gZm9yXG4gKiBrZXlib2FyZC1nZW5lcmF0ZWQgY2xpY2tzKS4gV2hlbiB0aGUgY2xpY2sgcmVwcmVzZW50cyBhIG1vdXNlIGdlc3R1cmUsIHBhc3NcbiAqIGBkZXRhaWw6IDFgIGFuZCBgcG9pbnRlclR5cGU6ICdtb3VzZSdgIHNvIGNvbnN1bWVycyBkb24ndCBjbGFzc2lmeSBpdCBhcyBhXG4gKiBrZXlib2FyZCBhY3RpdmF0aW9uLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZGlzcGF0Y2hDbGlja1dpdGhNb2RpZmllcnModGFyZ2V0LCBzb3VyY2VFdmVudCwge1xuICBkZXRhaWwgPSAwLFxuICBwb2ludGVyVHlwZSA9ICcnXG59ID0ge30pIHtcbiAgdGFyZ2V0LmRpc3BhdGNoRXZlbnQobmV3IChvd25lcldpbmRvdyh0YXJnZXQpLlBvaW50ZXJFdmVudCkoJ2NsaWNrJywge1xuICAgIGJ1YmJsZXM6IHRydWUsXG4gICAgY2FuY2VsYWJsZTogdHJ1ZSxcbiAgICBjb21wb3NlZDogdHJ1ZSxcbiAgICBkZXRhaWwsXG4gICAgcG9pbnRlclR5cGUsXG4gICAgc2hpZnRLZXk6IHNvdXJjZUV2ZW50LnNoaWZ0S2V5LFxuICAgIGN0cmxLZXk6IHNvdXJjZUV2ZW50LmN0cmxLZXksXG4gICAgYWx0S2V5OiBzb3VyY2VFdmVudC5hbHRLZXksXG4gICAgbWV0YUtleTogc291cmNlRXZlbnQubWV0YUtleVxuICB9KSk7XG59IiwgImltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZU1lcmdlZFJlZnMsIHVzZU1lcmdlZFJlZnNOIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlTWVyZ2VkUmVmcyc7XG5pbXBvcnQgeyBnZXRSZWFjdEVsZW1lbnRSZWYgfSBmcm9tICdAYmFzZS11aS91dGlscy9nZXRSZWFjdEVsZW1lbnRSZWYnO1xuaW1wb3J0IHsgbWVyZ2VPYmplY3RzIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvbWVyZ2VPYmplY3RzJztcbmltcG9ydCB7IHdhcm4gfSBmcm9tICdAYmFzZS11aS91dGlscy93YXJuJztcbmltcG9ydCB7IEVNUFRZX09CSkVDVCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL2VtcHR5JztcbmltcG9ydCB7IGdldFN0YXRlQXR0cmlidXRlc1Byb3BzIH0gZnJvbSBcIi4vZ2V0U3RhdGVBdHRyaWJ1dGVzUHJvcHMubWpzXCI7XG5pbXBvcnQgeyByZXNvbHZlQ2xhc3NOYW1lIH0gZnJvbSBcIi4uL3V0aWxzL3Jlc29sdmVDbGFzc05hbWUubWpzXCI7XG5pbXBvcnQgeyByZXNvbHZlU3R5bGUgfSBmcm9tIFwiLi4vdXRpbHMvcmVzb2x2ZVN0eWxlLm1qc1wiO1xuaW1wb3J0IHsgbWVyZ2VQcm9wcywgbWVyZ2VQcm9wc04sIG1lcmdlQ2xhc3NOYW1lcyB9IGZyb20gXCIuLi9tZXJnZS1wcm9wcy9pbmRleC5tanNcIjtcbmltcG9ydCB7IGNyZWF0ZUVsZW1lbnQgYXMgX2NyZWF0ZUVsZW1lbnQgfSBmcm9tIFwicmVhY3RcIjtcbi8qKlxuICogUmVuZGVycyBhIEJhc2UgVUkgZWxlbWVudC5cbiAqXG4gKiBAcGFyYW0gZWxlbWVudCBUaGUgZGVmYXVsdCBIVE1MIGVsZW1lbnQgdG8gcmVuZGVyLiBDYW4gYmUgb3ZlcnJpZGRlbiBieSB0aGUgYHJlbmRlcmAgcHJvcC5cbiAqIEBwYXJhbSBjb21wb25lbnRQcm9wcyBBbiBvYmplY3QgY29udGFpbmluZyB0aGUgYHJlbmRlcmAgYW5kIGBjbGFzc05hbWVgIHByb3BzIHRvIGJlIHVzZWQgZm9yIGVsZW1lbnQgY3VzdG9taXphdGlvbi4gT3RoZXIgcHJvcHMgYXJlIGlnbm9yZWQuXG4gKiBAcGFyYW0gcGFyYW1zIEFkZGl0aW9uYWwgcGFyYW1ldGVycyBmb3IgcmVuZGVyaW5nIHRoZSBlbGVtZW50LlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlUmVuZGVyRWxlbWVudChlbGVtZW50LCBjb21wb25lbnRQcm9wcywgcGFyYW1zID0ge30pIHtcbiAgbGV0IHJlbmRlclByb3AgPSBjb21wb25lbnRQcm9wcy5yZW5kZXI7XG4gIGlmIChwYXJhbXMuZW5hYmxlZCAhPT0gZmFsc2UpIHtcbiAgICAvLyBBIHBlbmRpbmcgbGF6eSBlbGVtZW50IHN1c3BlbmRzIHdoZW4gdW53cmFwcGVkLCBzbyBsZWF2ZSBpdCB3cmFwcGVkIHdoaWxlIGRpc2FibGVkLlxuICAgIHJlbmRlclByb3AgPSB1bndyYXBMYXp5UmVuZGVyUHJvcChyZW5kZXJQcm9wKTtcbiAgfVxuICBjb25zdCBvdXRQcm9wcyA9IHVzZVJlbmRlckVsZW1lbnRQcm9wcyhjb21wb25lbnRQcm9wcywgcGFyYW1zLCByZW5kZXJQcm9wKTtcbiAgaWYgKHBhcmFtcy5lbmFibGVkID09PSBmYWxzZSkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG4gIGNvbnN0IHN0YXRlID0gcGFyYW1zLnN0YXRlID8/IEVNUFRZX09CSkVDVDtcbiAgcmV0dXJuIGV2YWx1YXRlUmVuZGVyUHJvcChlbGVtZW50LCByZW5kZXJQcm9wLCBvdXRQcm9wcywgc3RhdGUpO1xufVxuXG4vKipcbiAqIENvbXB1dGVzIHJlbmRlciBlbGVtZW50IGZpbmFsIHByb3BzLlxuICovXG5mdW5jdGlvbiB1c2VSZW5kZXJFbGVtZW50UHJvcHMoY29tcG9uZW50UHJvcHMsIHBhcmFtcywgcmVuZGVyUHJvcCkge1xuICBjb25zdCB7XG4gICAgY2xhc3NOYW1lOiBjbGFzc05hbWVQcm9wLFxuICAgIHN0eWxlOiBzdHlsZVByb3BcbiAgfSA9IGNvbXBvbmVudFByb3BzO1xuICBjb25zdCB7XG4gICAgc3RhdGUgPSBFTVBUWV9PQkpFQ1QsXG4gICAgcmVmLFxuICAgIHByb3BzLFxuICAgIHN0YXRlQXR0cmlidXRlc01hcHBpbmcsXG4gICAgZW5hYmxlZCA9IHRydWVcbiAgfSA9IHBhcmFtcztcbiAgY29uc3QgY2xhc3NOYW1lID0gZW5hYmxlZCA/IHJlc29sdmVDbGFzc05hbWUoY2xhc3NOYW1lUHJvcCwgc3RhdGUpIDogdW5kZWZpbmVkO1xuICBjb25zdCBzdHlsZSA9IGVuYWJsZWQgPyByZXNvbHZlU3R5bGUoc3R5bGVQcm9wLCBzdGF0ZSkgOiB1bmRlZmluZWQ7XG4gIGNvbnN0IHN0YXRlUHJvcHMgPSBlbmFibGVkID8gZ2V0U3RhdGVBdHRyaWJ1dGVzUHJvcHMoc3RhdGUsIHN0YXRlQXR0cmlidXRlc01hcHBpbmcpIDogRU1QVFlfT0JKRUNUO1xuICBjb25zdCByZXNvbHZlZFByb3BzID0gZW5hYmxlZCAmJiBwcm9wcyA/IHJlc29sdmVSZW5kZXJGdW5jdGlvblByb3BzKHByb3BzKSA6IHVuZGVmaW5lZDtcblxuICAvLyBFbnN1cmUgb3V0UHJvcHMgaXMgYWx3YXlzIGEgbmV3IG11dGFibGUgb2JqZWN0IHdoZW4gZW5hYmxlZCwgbmV2ZXIgRU1QVFlfT0JKRUNULlxuICAvLyBUaGlzIHByZXZlbnRzIHBvdGVudGlhbCBUeXBlRXJyb3Igd2hlbiBzZXR0aW5nIHJlZiwgY2xhc3NOYW1lLCBvciBzdHlsZSBwcm9wZXJ0aWVzLFxuICAvLyBzaW5jZSBFTVBUWV9PQkpFQ1QgaXMgZnJvemVuIGFuZCBtdXRhdGlvbnMgd291bGQgZmFpbCBpbiBzdHJpY3QgbW9kZS5cbiAgY29uc3Qgb3V0UHJvcHMgPSBlbmFibGVkID8gbWVyZ2VPYmplY3RzKHN0YXRlUHJvcHMsIHJlc29sdmVkUHJvcHMpID8/IHt9IDogRU1QVFlfT0JKRUNUO1xuXG4gIC8vIFNBRkVUWTogVGhlIGB1c2VNZXJnZWRSZWZzYCBmdW5jdGlvbnMgdXNlIGEgc2luZ2xlIGhvb2sgdG8gc3RvcmUgdGhlIHNhbWUgdmFsdWUsXG4gIC8vIHN3aXRjaGluZyBiZXR3ZWVuIHRoZW0gYXQgcnVudGltZSBpcyBzYWZlLiBJZiB0aGlzIGFzc2VydGlvbiBmYWlscywgUmVhY3Qgd2lsbFxuICAvLyB0aHJvdyBhdCBydW50aW1lIGFueXdheS5cbiAgLy8gVGhpcyBhbHNvIHNraXBzIHRoZSBgdXNlTWVyZ2VkUmVmc2AgY2FsbCBvbiB0aGUgc2VydmVyLCB3aGljaCBpcyBmaW5lIGJlY2F1c2VcbiAgLy8gcmVmcyBhcmUgbm90IHVzZWQgb24gdGhlIHNlcnZlciBzaWRlLlxuICAvKiBlc2xpbnQtZGlzYWJsZSByZWFjdC1ob29rcy9ydWxlcy1vZi1ob29rcyAqL1xuICBpZiAodHlwZW9mIGRvY3VtZW50ICE9PSAndW5kZWZpbmVkJykge1xuICAgIGlmICghZW5hYmxlZCkge1xuICAgICAgLy8gQ2FsbGVkIG9ubHkgdG8ga2VlcCB0aGUgaG9vayBvcmRlciBzdGFibGUgd2hlbiBkaXNhYmxlZDsgdGhlIG1lcmdlZCByZWYgaXMgdW51c2VkLlxuICAgICAgdm9pZCB1c2VNZXJnZWRSZWZzKG51bGwsIG51bGwpO1xuICAgIH0gZWxzZSBpZiAoQXJyYXkuaXNBcnJheShyZWYpKSB7XG4gICAgICBvdXRQcm9wcy5yZWYgPSB1c2VNZXJnZWRSZWZzTihbb3V0UHJvcHMucmVmLCBnZXRSZWFjdEVsZW1lbnRSZWYocmVuZGVyUHJvcCksIC4uLnJlZl0pO1xuICAgIH0gZWxzZSB7XG4gICAgICBvdXRQcm9wcy5yZWYgPSB1c2VNZXJnZWRSZWZzKG91dFByb3BzLnJlZiwgZ2V0UmVhY3RFbGVtZW50UmVmKHJlbmRlclByb3ApLCByZWYpO1xuICAgIH1cbiAgfVxuICBpZiAoIWVuYWJsZWQpIHtcbiAgICByZXR1cm4gRU1QVFlfT0JKRUNUO1xuICB9XG4gIGlmIChjbGFzc05hbWUgIT09IHVuZGVmaW5lZCkge1xuICAgIG91dFByb3BzLmNsYXNzTmFtZSA9IG1lcmdlQ2xhc3NOYW1lcyhvdXRQcm9wcy5jbGFzc05hbWUsIGNsYXNzTmFtZSk7XG4gIH1cbiAgaWYgKHN0eWxlICE9PSB1bmRlZmluZWQpIHtcbiAgICBvdXRQcm9wcy5zdHlsZSA9IG1lcmdlT2JqZWN0cyhvdXRQcm9wcy5zdHlsZSwgc3R5bGUpO1xuICB9XG4gIHJldHVybiBvdXRQcm9wcztcbn1cbmZ1bmN0aW9uIHJlc29sdmVSZW5kZXJGdW5jdGlvblByb3BzKHByb3BzKSB7XG4gIGlmIChBcnJheS5pc0FycmF5KHByb3BzKSkge1xuICAgIHJldHVybiBtZXJnZVByb3BzTihwcm9wcyk7XG4gIH1cbiAgcmV0dXJuIG1lcmdlUHJvcHModW5kZWZpbmVkLCBwcm9wcyk7XG59XG5cbi8vIFRoZSBzeW1ib2wgUmVhY3QgdXNlcyBpbnRlcm5hbGx5IGZvciBsYXp5IGNvbXBvbmVudHNcbi8vIGh0dHBzOi8vZ2l0aHViLmNvbS9yZWFjdC9yZWFjdC9ibG9iL2EwNTY2MjUwYjIxMDQ5OWI0YzU2NzdmNWFjMmVlZGJkNzFkNTFhMWIvcGFja2FnZXMvc2hhcmVkL1JlYWN0U3ltYm9scy5qcyNMMzFcbi8vXG4vLyBUT0RPIGRlbGV0ZSBvbmNlIGh0dHBzOi8vZ2l0aHViLmNvbS9yZWFjdC9yZWFjdC9pc3N1ZXMvMzIzOTIgaXMgZml4ZWRcbmNvbnN0IFJFQUNUX0xBWllfVFlQRSA9IFN5bWJvbC5mb3IoJ3JlYWN0LmxhenknKTtcbmNvbnN0IENPTVBPTkVOVF9JREVOVElGSUVSX1BBVFRFUk4gPSAvXltBLVpdW0EtWmEtejAtOSRdKiQvO1xuY29uc3QgTE9XRVJDQVNFX0NIQVJBQ1RFUl9QQVRURVJOID0gL1thLXpdLztcblxuLy8gV29ya2Fyb3VuZCBmb3IgaHR0cHM6Ly9naXRodWIuY29tL3JlYWN0L3JlYWN0L2lzc3Vlcy8zMjM5MlxuLy8gVGhlIEZsaWdodCBjbGllbnQgaGFuZHMgb3ZlciBhIGxhenkgd3JhcHBlciBpbiBwbGFjZSBvZiBhIHJlbmRlciBlbGVtZW50IGNyZWF0ZWQgaW4gYVxuLy8gU2VydmVyIENvbXBvbmVudC4gVGhlIHdyYXBwZXIgZXhwb3NlcyBubyBgLnByb3BzYCBvciBgLnJlZmAsIHNvIGl0IG11c3QgYmUgdW53cmFwcGVkXG4vLyBiZWZvcmUgdGhvc2UgYXJlIHJlYWQuIFRoaXMgd29ya3MgYmVjYXVzZSB0aGUgdG9BcnJheSgpIGxvZ2ljIHVud3JhcHMgdGhlIGxhenlcbi8vIGVsZW1lbnQgdHlwZSBpblxuLy8gaHR0cHM6Ly9naXRodWIuY29tL3JlYWN0L3JlYWN0L2Jsb2IvYTA1NjYyNTBiMjEwNDk5YjRjNTY3N2Y1YWMyZWVkYmQ3MWQ1MWExYi9wYWNrYWdlcy9yZWFjdC9zcmMvUmVhY3RDaGlsZHJlbi5qcyNMMTg2XG5leHBvcnQgZnVuY3Rpb24gdW53cmFwTGF6eVJlbmRlclByb3AocmVuZGVyKSB7XG4gIC8vIGAkJHR5cGVvZmAgaXMgYSBSZWFjdCBpbnRlcm5hbCwgYWJzZW50IGZyb20gdGhlIHB1YmxpYyBlbGVtZW50IHR5cGVzLlxuICBpZiAocmVuZGVyPy4kJHR5cGVvZiAhPT0gUkVBQ1RfTEFaWV9UWVBFKSB7XG4gICAgcmV0dXJuIHJlbmRlcjtcbiAgfVxuICAvLyBLZWVwIHRoZSB3cmFwcGVyIHVubGVzcyBpdCB1bndyYXBzIHRvIGFuIGVsZW1lbnQsIHNvIGFuIGludmFsaWQgcmVuZGVyIHByb3AgaXMgc3RpbGxcbiAgLy8gcmVwb3J0ZWQgYXMgb25lIGluc3RlYWQgb2Ygc2lsZW50bHkgZmFsbGluZyBiYWNrIHRvIHRoZSBkZWZhdWx0IGVsZW1lbnQuXG4gIGNvbnN0IHVud3JhcHBlZCA9IFJlYWN0LkNoaWxkcmVuLnRvQXJyYXkocmVuZGVyKVswXTtcbiAgcmV0dXJuIC8qI19fUFVSRV9fKi9SZWFjdC5pc1ZhbGlkRWxlbWVudCh1bndyYXBwZWQpID8gdW53cmFwcGVkIDogcmVuZGVyO1xufVxuZnVuY3Rpb24gZXZhbHVhdGVSZW5kZXJQcm9wKGVsZW1lbnQsIHJlbmRlciwgcHJvcHMsIHN0YXRlKSB7XG4gIGlmIChyZW5kZXIpIHtcbiAgICBpZiAodHlwZW9mIHJlbmRlciA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSAncHJvZHVjdGlvbicpIHtcbiAgICAgICAgd2FybklmUmVuZGVyUHJvcExvb2tzTGlrZUNvbXBvbmVudChyZW5kZXIpO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHJlbmRlcihwcm9wcywgc3RhdGUpO1xuICAgIH1cbiAgICBjb25zdCBtZXJnZWRQcm9wcyA9IG1lcmdlUHJvcHMocHJvcHMsIHJlbmRlci5wcm9wcyk7XG4gICAgbWVyZ2VkUHJvcHMucmVmID0gcHJvcHMucmVmO1xuXG4gICAgLy8gVGhlcmUgaXMgYSBoaWdoIG51bWJlciBvZiBpbmRpcmVjdGlvbnMsIHRoZSBlcnJvciBtZXNzYWdlIHRocm93biBieSBSZWFjdC5jbG9uZUVsZW1lbnQoKSBpc1xuICAgIC8vIGhhcmQgdG8gdXNlIGZvciBkZXZlbG9wZXJzLCB0aGlzIGxvZ2ljIHByb3ZpZGVzIGEgYmV0dGVyIGNvbnRleHQuXG4gICAgLy9cbiAgICAvLyBPdXIgZ2VuZXJhbCBndWlkZWxpbmUgaXMgdG8gbmV2ZXIgY2hhbmdlIHRoZSBjb250cm9sIGZsb3cgZGVwZW5kaW5nIG9uIHRoZSBlbnZpcm9ubWVudC5cbiAgICAvLyBIb3dldmVyLCBSZWFjdC5jbG9uZUVsZW1lbnQoKSB0aHJvd3MgaWYgUmVhY3QuaXNWYWxpZEVsZW1lbnQoKSBpcyBmYWxzZSxcbiAgICAvLyBzbyB3ZSBjYW4gdGhyb3cgYmVmb3JlIHdpdGggY3VzdG9tIG1lc3NhZ2UuXG4gICAgaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSAncHJvZHVjdGlvbicpIHtcbiAgICAgIGlmICghIC8qI19fUFVSRV9fKi9SZWFjdC5pc1ZhbGlkRWxlbWVudChyZW5kZXIpKSB7XG4gICAgICAgIC8vIFRPRE86IGZpeCBtdWkvbm8tZ3VhcmRlZC10aHJvd1xuICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbXVpL25vLWd1YXJkZWQtdGhyb3dcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFsnQmFzZSBVSTogVGhlIGByZW5kZXJgIHByb3Agd2FzIHByb3ZpZGVkIGFuIGludmFsaWQgUmVhY3QgZWxlbWVudCBhcyBgUmVhY3QuaXNWYWxpZEVsZW1lbnQocmVuZGVyKWAgaXMgYGZhbHNlYC4nLCAnQSB2YWxpZCBSZWFjdCBlbGVtZW50IG11c3QgYmUgcHJvdmlkZWQgdG8gdGhlIGByZW5kZXJgIHByb3AgYmVjYXVzZSBpdCBpcyBjbG9uZWQgd2l0aCBwcm9wcyB0byByZXBsYWNlIHRoZSBkZWZhdWx0IGVsZW1lbnQuJywgJ2h0dHBzOi8vYmFzZS11aS5jb20vci9pbnZhbGlkLXJlbmRlci1wcm9wJ10uam9pbignXFxuJykpO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gLyojX19QVVJFX18qL1JlYWN0LmNsb25lRWxlbWVudChyZW5kZXIsIG1lcmdlZFByb3BzKTtcbiAgfVxuICAvLyBgZWxlbWVudGAgaXMgYWx3YXlzIHByb3ZpZGVkIHdoZW4gdGhlcmUgaXMgbm8gYHJlbmRlcmAgcHJvcC5cbiAgcmV0dXJuIHJlbmRlclRhZyhlbGVtZW50LCBwcm9wcyk7XG59XG5mdW5jdGlvbiB3YXJuSWZSZW5kZXJQcm9wTG9va3NMaWtlQ29tcG9uZW50KHJlbmRlckZuKSB7XG4gIGNvbnN0IGZ1bmN0aW9uTmFtZSA9IHJlbmRlckZuLm5hbWU7XG4gIGlmIChmdW5jdGlvbk5hbWUubGVuZ3RoID09PSAwKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmICghQ09NUE9ORU5UX0lERU5USUZJRVJfUEFUVEVSTi50ZXN0KGZ1bmN0aW9uTmFtZSkpIHtcbiAgICByZXR1cm47XG4gIH1cbiAgaWYgKCFMT1dFUkNBU0VfQ0hBUkFDVEVSX1BBVFRFUk4udGVzdChmdW5jdGlvbk5hbWUpKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIHdhcm4oYFRoZSBcXGByZW5kZXJcXGAgcHJvcCByZWNlaXZlZCBhIGZ1bmN0aW9uIG5hbWVkIFxcYCR7ZnVuY3Rpb25OYW1lfVxcYCB0aGF0IHN0YXJ0cyB3aXRoIGFuIHVwcGVyY2FzZSBsZXR0ZXIuYCwgJ1RoaXMgdXN1YWxseSBtZWFucyBhIFJlYWN0IGNvbXBvbmVudCB3YXMgcGFzc2VkIGRpcmVjdGx5IGFzIGByZW5kZXI9e0NvbXBvbmVudH1gLicsICdCYXNlIFVJIGNhbGxzIGByZW5kZXJgIGFzIGEgcGxhaW4gZnVuY3Rpb24sIHdoaWNoIGNhbiBicmVhayB0aGUgUnVsZXMgb2YgSG9va3MgZHVyaW5nIHJlY29uY2lsaWF0aW9uLicsICdJZiB0aGlzIGlzIGFuIGludGVudGlvbmFsIHJlbmRlciBjYWxsYmFjaywgcmVuYW1lIGl0IHRvIHN0YXJ0IHdpdGggYSBsb3dlcmNhc2UgbGV0dGVyLicsICdVc2UgYHJlbmRlcj17PENvbXBvbmVudCAvPn1gIG9yIGByZW5kZXI9eyhwcm9wcykgPT4gPENvbXBvbmVudCB7Li4ucHJvcHN9IC8+fWAgaW5zdGVhZC4nLCAnaHR0cHM6Ly9iYXNlLXVpLmNvbS9yL2ludmFsaWQtcmVuZGVyLXByb3AnKTtcbn1cbmZ1bmN0aW9uIHJlbmRlclRhZyhUYWcsIHByb3BzKSB7XG4gIGlmIChUYWcgPT09ICdidXR0b24nKSB7XG4gICAgcmV0dXJuIC8qI19fUFVSRV9fKi9fY3JlYXRlRWxlbWVudChcImJ1dHRvblwiLCB7XG4gICAgICB0eXBlOiBcImJ1dHRvblwiLFxuICAgICAgLi4ucHJvcHMsXG4gICAgICBrZXk6IHByb3BzLmtleVxuICAgIH0pO1xuICB9XG4gIGlmIChUYWcgPT09ICdpbWcnKSB7XG4gICAgcmV0dXJuIC8qI19fUFVSRV9fKi9fY3JlYXRlRWxlbWVudChcImltZ1wiLCB7XG4gICAgICBhbHQ6IFwiXCIsXG4gICAgICAuLi5wcm9wcyxcbiAgICAgIGtleTogcHJvcHMua2V5XG4gICAgfSk7XG4gIH1cbiAgcmV0dXJuIC8qI19fUFVSRV9fKi9SZWFjdC5jcmVhdGVFbGVtZW50KFRhZywgcHJvcHMpO1xufSIsICJpbXBvcnQgeyB1c2VSZWZXaXRoSW5pdCB9IGZyb20gXCIuL3VzZVJlZldpdGhJbml0Lm1qc1wiO1xuXG4vKipcbiAqIE1lcmdlcyByZWZzIGludG8gYSBzaW5nbGUgbWVtb2l6ZWQgY2FsbGJhY2sgcmVmIG9yIGBudWxsYC5cbiAqIFRoaXMgbWFrZXMgc3VyZSBtdWx0aXBsZSByZWZzIGFyZSB1cGRhdGVkIHRvZ2V0aGVyIGFuZCBoYXZlIHRoZSBzYW1lIHZhbHVlLlxuICpcbiAqIFRoaXMgZnVuY3Rpb24gYWNjZXB0cyB1cCB0byBmb3VyIHJlZnMuIElmIHlvdSBuZWVkIHRvIG1lcmdlIG1vcmUsIG9yIGhhdmUgYW4gdW5zcGVjaWZpZWQgbnVtYmVyIG9mIHJlZnMgdG8gbWVyZ2UsXG4gKiB1c2UgYHVzZU1lcmdlZFJlZnNOYCBpbnN0ZWFkLlxuICovXG5cbmV4cG9ydCBmdW5jdGlvbiB1c2VNZXJnZWRSZWZzKGEsIGIsIGMsIGQpIHtcbiAgY29uc3QgZm9ya1JlZiA9IHVzZVJlZldpdGhJbml0KGNyZWF0ZUZvcmtSZWYpLmN1cnJlbnQ7XG4gIGlmIChkaWRDaGFuZ2UoZm9ya1JlZiwgYSwgYiwgYywgZCkpIHtcbiAgICB1cGRhdGUoZm9ya1JlZiwgW2EsIGIsIGMsIGRdKTtcbiAgfVxuICByZXR1cm4gZm9ya1JlZi5jYWxsYmFjaztcbn1cblxuLyoqXG4gKiBNZXJnZXMgYW4gYXJyYXkgb2YgcmVmcyBpbnRvIGEgc2luZ2xlIG1lbW9pemVkIGNhbGxiYWNrIHJlZiBvciBgbnVsbGAuXG4gKlxuICogSWYgeW91IG5lZWQgdG8gbWVyZ2UgYSBmaXhlZCBudW1iZXIgKHVwIHRvIGZvdXIpIG9mIHJlZnMsIHVzZSBgdXNlTWVyZ2VkUmVmc2AgaW5zdGVhZCBmb3IgYmV0dGVyIHBlcmZvcm1hbmNlLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlTWVyZ2VkUmVmc04ocmVmcykge1xuICBjb25zdCBmb3JrUmVmID0gdXNlUmVmV2l0aEluaXQoY3JlYXRlRm9ya1JlZikuY3VycmVudDtcbiAgaWYgKGRpZENoYW5nZU4oZm9ya1JlZiwgcmVmcykpIHtcbiAgICB1cGRhdGUoZm9ya1JlZiwgcmVmcyk7XG4gIH1cbiAgcmV0dXJuIGZvcmtSZWYuY2FsbGJhY2s7XG59XG5mdW5jdGlvbiBjcmVhdGVGb3JrUmVmKCkge1xuICByZXR1cm4ge1xuICAgIGNhbGxiYWNrOiBudWxsLFxuICAgIGNsZWFudXA6IG51bGwsXG4gICAgcmVmczogW11cbiAgfTtcbn1cbmZ1bmN0aW9uIGRpZENoYW5nZShmb3JrUmVmLCBhLCBiLCBjLCBkKSB7XG4gIC8vIHByZXR0aWVyLWlnbm9yZVxuICByZXR1cm4gZm9ya1JlZi5yZWZzWzBdICE9PSBhIHx8IGZvcmtSZWYucmVmc1sxXSAhPT0gYiB8fCBmb3JrUmVmLnJlZnNbMl0gIT09IGMgfHwgZm9ya1JlZi5yZWZzWzNdICE9PSBkO1xufVxuZnVuY3Rpb24gZGlkQ2hhbmdlTihmb3JrUmVmLCBuZXdSZWZzKSB7XG4gIHJldHVybiBmb3JrUmVmLnJlZnMubGVuZ3RoICE9PSBuZXdSZWZzLmxlbmd0aCB8fCBmb3JrUmVmLnJlZnMuc29tZSgocmVmLCBpbmRleCkgPT4gcmVmICE9PSBuZXdSZWZzW2luZGV4XSk7XG59XG5mdW5jdGlvbiB1cGRhdGUoZm9ya1JlZiwgcmVmcykge1xuICBmb3JrUmVmLnJlZnMgPSByZWZzO1xuICBpZiAocmVmcy5ldmVyeShyZWYgPT4gcmVmID09IG51bGwpKSB7XG4gICAgZm9ya1JlZi5jYWxsYmFjayA9IG51bGw7XG4gICAgcmV0dXJuO1xuICB9XG4gIGZvcmtSZWYuY2FsbGJhY2sgPSBpbnN0YW5jZSA9PiB7XG4gICAgaWYgKGZvcmtSZWYuY2xlYW51cCkge1xuICAgICAgZm9ya1JlZi5jbGVhbnVwKCk7XG4gICAgICBmb3JrUmVmLmNsZWFudXAgPSBudWxsO1xuICAgIH1cbiAgICBpZiAoaW5zdGFuY2UgIT0gbnVsbCkge1xuICAgICAgY29uc3QgY2xlYW51cENhbGxiYWNrcyA9IEFycmF5KHJlZnMubGVuZ3RoKS5maWxsKG51bGwpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCByZWZzLmxlbmd0aDsgaSArPSAxKSB7XG4gICAgICAgIGNvbnN0IHJlZiA9IHJlZnNbaV07XG4gICAgICAgIGlmIChyZWYgPT0gbnVsbCkge1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIHN3aXRjaCAodHlwZW9mIHJlZikge1xuICAgICAgICAgIGNhc2UgJ2Z1bmN0aW9uJzpcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgY29uc3QgcmVmQ2xlYW51cCA9IHJlZihpbnN0YW5jZSk7XG4gICAgICAgICAgICAgIGlmICh0eXBlb2YgcmVmQ2xlYW51cCA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgICAgIGNsZWFudXBDYWxsYmFja3NbaV0gPSByZWZDbGVhbnVwO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIGNhc2UgJ29iamVjdCc6XG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIHJlZi5jdXJyZW50ID0gaW5zdGFuY2U7XG4gICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIGRlZmF1bHQ6XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGZvcmtSZWYuY2xlYW51cCA9ICgpID0+IHtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCByZWZzLmxlbmd0aDsgaSArPSAxKSB7XG4gICAgICAgICAgY29uc3QgcmVmID0gcmVmc1tpXTtcbiAgICAgICAgICBpZiAocmVmID09IG51bGwpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgIH1cbiAgICAgICAgICBzd2l0Y2ggKHR5cGVvZiByZWYpIHtcbiAgICAgICAgICAgIGNhc2UgJ2Z1bmN0aW9uJzpcbiAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIGNvbnN0IGNsZWFudXBDYWxsYmFjayA9IGNsZWFudXBDYWxsYmFja3NbaV07XG4gICAgICAgICAgICAgICAgaWYgKHR5cGVvZiBjbGVhbnVwQ2FsbGJhY2sgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgICAgICAgIGNsZWFudXBDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAvLyBMZWdhY3kgcmVmIHdpdGggbm8gYXR0YWNoLXRpbWUgY2xlYW51cDogZGV0YWNoIGJ5IGNhbGxpbmcgaXQgd2l0aCBgbnVsbGAuXG4gICAgICAgICAgICAgICAgICAvLyBJdCByZXR1cm5zIG5vdGhpbmc7IFJlYWN0IDE5IGNsZWFudXBzIGFyZSBoYW5kbGVkIGluIHRoZSBicmFuY2ggYWJvdmUuXG4gICAgICAgICAgICAgICAgICB2b2lkIHJlZihudWxsKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgJ29iamVjdCc6XG4gICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICByZWYuY3VycmVudCA9IG51bGw7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9O1xuICAgIH1cbiAgfTtcbn0iLCAiaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgaXNSZWFjdFZlcnNpb25BdExlYXN0IH0gZnJvbSBcIi4vcmVhY3RWZXJzaW9uLm1qc1wiO1xuXG4vKipcbiAqIEV4dHJhY3RzIHRoZSBgcmVmYCBmcm9tIGEgUmVhY3QgZWxlbWVudCwgaGFuZGxpbmcgZGlmZmVyZW50IFJlYWN0IHZlcnNpb25zLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0UmVhY3RFbGVtZW50UmVmKGVsZW1lbnQpIHtcbiAgaWYgKCEgLyojX19QVVJFX18qL1JlYWN0LmlzVmFsaWRFbGVtZW50KGVsZW1lbnQpKSB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbiAgY29uc3QgcmVhY3RFbGVtZW50ID0gZWxlbWVudDtcbiAgY29uc3QgcHJvcHNXaXRoUmVmID0gcmVhY3RFbGVtZW50LnByb3BzO1xuICByZXR1cm4gKGlzUmVhY3RWZXJzaW9uQXRMZWFzdCgxOSkgPyBwcm9wc1dpdGhSZWY/LnJlZiA6IHJlYWN0RWxlbWVudC5yZWYpID8/IG51bGw7XG59IiwgImltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmNvbnN0IG1ham9yVmVyc2lvbiA9IHBhcnNlSW50KFJlYWN0LnZlcnNpb24sIDEwKTtcbmV4cG9ydCBmdW5jdGlvbiBpc1JlYWN0VmVyc2lvbkF0TGVhc3QocmVhY3RWZXJzaW9uVG9DaGVjaykge1xuICByZXR1cm4gbWFqb3JWZXJzaW9uID49IHJlYWN0VmVyc2lvblRvQ2hlY2s7XG59IiwgImltcG9ydCB7IGNyZWF0ZUxvZ09uY2UgfSBmcm9tIFwiLi9jcmVhdGVMb2dPbmNlLm1qc1wiO1xuZXhwb3J0IGNvbnN0IHdhcm4gPSBjcmVhdGVMb2dPbmNlKCd3YXJuJywgJ0Jhc2UgVUknKTtcbmV4cG9ydCB7IHJlc2V0IH0gZnJvbSBcIi4vY3JlYXRlTG9nT25jZS5tanNcIjsiLCAiZXhwb3J0IGZ1bmN0aW9uIE5PT1AoKSB7fVxuXG4vLyBUeXBlZCBhcyBtdXRhYmxlIGBuZXZlcltdYCBzbyBpdCBpcyBhc3NpZ25hYmxlIHRvIGFueSBgVFtdYCBmYWxsYmFjayAoZm9yIGV4YW1wbGVcbi8vIGBkZWZhdWx0VmFsdWUgPz8gRU1QVFlfQVJSQVlgIGluIGB1c2VDb250cm9sbGVkYCBjYWxsZXJzKSB3aXRob3V0IHdpZGVuaW5nIGBUYC5cbi8vIEZyb3plbiBzbyBhIHdyaXRlIHRocm91Z2ggYSB3aWRlbmVkIGFsaWFzIHRocm93cyBpbnN0ZWFkIG9mIG11dGF0aW5nIHRoZSBzaGFyZWQgc2luZ2xldG9uLlxuZXhwb3J0IGNvbnN0IEVNUFRZX0FSUkFZID0gT2JqZWN0LmZyZWV6ZShbXSk7XG5leHBvcnQgY29uc3QgRU1QVFlfT0JKRUNUID0gT2JqZWN0LmZyZWV6ZSh7fSk7IiwgImV4cG9ydCBmdW5jdGlvbiBnZXRTdGF0ZUF0dHJpYnV0ZXNQcm9wcyhzdGF0ZSwgY3VzdG9tTWFwcGluZykge1xuICBjb25zdCBwcm9wcyA9IHt9O1xuXG4gIC8qIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBndWFyZC1mb3ItaW4gKi9cbiAgZm9yIChjb25zdCBrZXkgaW4gc3RhdGUpIHtcbiAgICBjb25zdCB2YWx1ZSA9IHN0YXRlW2tleV07XG4gICAgaWYgKGN1c3RvbU1hcHBpbmc/Lmhhc093blByb3BlcnR5KGtleSkpIHtcbiAgICAgIGNvbnN0IGN1c3RvbVByb3BzID0gY3VzdG9tTWFwcGluZ1trZXldKHZhbHVlKTtcbiAgICAgIGlmIChjdXN0b21Qcm9wcyAhPSBudWxsKSB7XG4gICAgICAgIE9iamVjdC5hc3NpZ24ocHJvcHMsIGN1c3RvbVByb3BzKTtcbiAgICAgIH1cbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBpZiAodmFsdWUgPT09IHRydWUpIHtcbiAgICAgIHByb3BzW2BkYXRhLSR7a2V5LnRvTG93ZXJDYXNlKCl9YF0gPSAnJztcbiAgICB9IGVsc2UgaWYgKHZhbHVlKSB7XG4gICAgICBwcm9wc1tgZGF0YS0ke2tleS50b0xvd2VyQ2FzZSgpfWBdID0gdmFsdWUudG9TdHJpbmcoKTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHByb3BzO1xufSIsICIvKipcbiAqIElmIHRoZSBwcm92aWRlZCBjbGFzc05hbWUgaXMgYSBzdHJpbmcsIGl0IHdpbGwgYmUgcmV0dXJuZWQgYXMgaXMuXG4gKiBPdGhlcndpc2UsIHRoZSBmdW5jdGlvbiB3aWxsIGNhbGwgdGhlIGNsYXNzTmFtZSBmdW5jdGlvbiB3aXRoIHRoZSBzdGF0ZSBhcyB0aGUgZmlyc3QgYXJndW1lbnQuXG4gKlxuICogQHBhcmFtIGNsYXNzTmFtZVxuICogQHBhcmFtIHN0YXRlXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZXNvbHZlQ2xhc3NOYW1lKGNsYXNzTmFtZSwgc3RhdGUpIHtcbiAgcmV0dXJuIHR5cGVvZiBjbGFzc05hbWUgPT09ICdmdW5jdGlvbicgPyBjbGFzc05hbWUoc3RhdGUpIDogY2xhc3NOYW1lO1xufSIsICIvKipcbiAqIElmIHRoZSBwcm92aWRlZCBzdHlsZSBpcyBhbiBvYmplY3QsIGl0IHdpbGwgYmUgcmV0dXJuZWQgYXMgaXMuXG4gKiBPdGhlcndpc2UsIHRoZSBmdW5jdGlvbiB3aWxsIGNhbGwgdGhlIHN0eWxlIGZ1bmN0aW9uIHdpdGggdGhlIHN0YXRlIGFzIHRoZSBmaXJzdCBhcmd1bWVudC5cbiAqXG4gKiBAcGFyYW0gc3R5bGVcbiAqIEBwYXJhbSBzdGF0ZVxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVzb2x2ZVN0eWxlKHN0eWxlLCBzdGF0ZSkge1xuICByZXR1cm4gdHlwZW9mIHN0eWxlID09PSAnZnVuY3Rpb24nID8gc3R5bGUoc3RhdGUpIDogc3R5bGU7XG59IiwgImZ1bmN0aW9uIHIoZSl7dmFyIHQsZixuPVwiXCI7aWYoXCJzdHJpbmdcIj09dHlwZW9mIGV8fFwibnVtYmVyXCI9PXR5cGVvZiBlKW4rPWU7ZWxzZSBpZihcIm9iamVjdFwiPT10eXBlb2YgZSlpZihBcnJheS5pc0FycmF5KGUpKXt2YXIgbz1lLmxlbmd0aDtmb3IodD0wO3Q8bzt0KyspZVt0XSYmKGY9cihlW3RdKSkmJihuJiYobis9XCIgXCIpLG4rPWYpfWVsc2UgZm9yKGYgaW4gZSllW2ZdJiYobiYmKG4rPVwiIFwiKSxuKz1mKTtyZXR1cm4gbn1leHBvcnQgZnVuY3Rpb24gY2xzeCgpe2Zvcih2YXIgZSx0LGY9MCxuPVwiXCIsbz1hcmd1bWVudHMubGVuZ3RoO2Y8bztmKyspKGU9YXJndW1lbnRzW2ZdKSYmKHQ9cihlKSkmJihuJiYobis9XCIgXCIpLG4rPXQpO3JldHVybiBufWV4cG9ydCBkZWZhdWx0IGNsc3g7IiwgIi8qKlxuICogQ29weXJpZ2h0IDIwMjIgSm9lIEJlbGwuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4gKlxuICogVGhpcyBmaWxlIGlzIGxpY2Vuc2VkIHRvIHlvdSB1bmRlciB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wXG4gKiAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heSBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZVxuICogTGljZW5zZS4gWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsIHNvZnR3YXJlXG4gKiBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhbiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVRcbiAqIFdBUlJBTlRJRVMgT1IgUkVQUkVTRU5UQVRJT05TIE9GIEFOWSBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiBTZWUgdGhlXG4gKiBMaWNlbnNlIGZvciB0aGUgc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9ucyB1bmRlclxuICogdGhlIExpY2Vuc2UuXG4gKi8gaW1wb3J0IHsgY2xzeCB9IGZyb20gXCJjbHN4XCI7XG5jb25zdCBmYWxzeVRvU3RyaW5nID0gKHZhbHVlKT0+dHlwZW9mIHZhbHVlID09PSBcImJvb2xlYW5cIiA/IGAke3ZhbHVlfWAgOiB2YWx1ZSA9PT0gMCA/IFwiMFwiIDogdmFsdWU7XG5leHBvcnQgY29uc3QgY3ggPSBjbHN4O1xuZXhwb3J0IGNvbnN0IGN2YSA9IChiYXNlLCBjb25maWcpPT4ocHJvcHMpPT57XG4gICAgICAgIHZhciBfY29uZmlnX2NvbXBvdW5kVmFyaWFudHM7XG4gICAgICAgIGlmICgoY29uZmlnID09PSBudWxsIHx8IGNvbmZpZyA9PT0gdm9pZCAwID8gdm9pZCAwIDogY29uZmlnLnZhcmlhbnRzKSA9PSBudWxsKSByZXR1cm4gY3goYmFzZSwgcHJvcHMgPT09IG51bGwgfHwgcHJvcHMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHByb3BzLmNsYXNzLCBwcm9wcyA9PT0gbnVsbCB8fCBwcm9wcyA9PT0gdm9pZCAwID8gdm9pZCAwIDogcHJvcHMuY2xhc3NOYW1lKTtcbiAgICAgICAgY29uc3QgeyB2YXJpYW50cywgZGVmYXVsdFZhcmlhbnRzIH0gPSBjb25maWc7XG4gICAgICAgIGNvbnN0IGdldFZhcmlhbnRDbGFzc05hbWVzID0gT2JqZWN0LmtleXModmFyaWFudHMpLm1hcCgodmFyaWFudCk9PntcbiAgICAgICAgICAgIGNvbnN0IHZhcmlhbnRQcm9wID0gcHJvcHMgPT09IG51bGwgfHwgcHJvcHMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHByb3BzW3ZhcmlhbnRdO1xuICAgICAgICAgICAgY29uc3QgZGVmYXVsdFZhcmlhbnRQcm9wID0gZGVmYXVsdFZhcmlhbnRzID09PSBudWxsIHx8IGRlZmF1bHRWYXJpYW50cyA9PT0gdm9pZCAwID8gdm9pZCAwIDogZGVmYXVsdFZhcmlhbnRzW3ZhcmlhbnRdO1xuICAgICAgICAgICAgaWYgKHZhcmlhbnRQcm9wID09PSBudWxsKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICAgIGNvbnN0IHZhcmlhbnRLZXkgPSBmYWxzeVRvU3RyaW5nKHZhcmlhbnRQcm9wKSB8fCBmYWxzeVRvU3RyaW5nKGRlZmF1bHRWYXJpYW50UHJvcCk7XG4gICAgICAgICAgICByZXR1cm4gdmFyaWFudHNbdmFyaWFudF1bdmFyaWFudEtleV07XG4gICAgICAgIH0pO1xuICAgICAgICBjb25zdCBwcm9wc1dpdGhvdXRVbmRlZmluZWQgPSBwcm9wcyAmJiBPYmplY3QuZW50cmllcyhwcm9wcykucmVkdWNlKChhY2MsIHBhcmFtKT0+e1xuICAgICAgICAgICAgbGV0IFtrZXksIHZhbHVlXSA9IHBhcmFtO1xuICAgICAgICAgICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gYWNjO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgYWNjW2tleV0gPSB2YWx1ZTtcbiAgICAgICAgICAgIHJldHVybiBhY2M7XG4gICAgICAgIH0sIHt9KTtcbiAgICAgICAgY29uc3QgZ2V0Q29tcG91bmRWYXJpYW50Q2xhc3NOYW1lcyA9IGNvbmZpZyA9PT0gbnVsbCB8fCBjb25maWcgPT09IHZvaWQgMCA/IHZvaWQgMCA6IChfY29uZmlnX2NvbXBvdW5kVmFyaWFudHMgPSBjb25maWcuY29tcG91bmRWYXJpYW50cykgPT09IG51bGwgfHwgX2NvbmZpZ19jb21wb3VuZFZhcmlhbnRzID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfY29uZmlnX2NvbXBvdW5kVmFyaWFudHMucmVkdWNlKChhY2MsIHBhcmFtKT0+e1xuICAgICAgICAgICAgbGV0IHsgY2xhc3M6IGN2Q2xhc3MsIGNsYXNzTmFtZTogY3ZDbGFzc05hbWUsIC4uLmNvbXBvdW5kVmFyaWFudE9wdGlvbnMgfSA9IHBhcmFtO1xuICAgICAgICAgICAgcmV0dXJuIE9iamVjdC5lbnRyaWVzKGNvbXBvdW5kVmFyaWFudE9wdGlvbnMpLmV2ZXJ5KChwYXJhbSk9PntcbiAgICAgICAgICAgICAgICBsZXQgW2tleSwgdmFsdWVdID0gcGFyYW07XG4gICAgICAgICAgICAgICAgcmV0dXJuIEFycmF5LmlzQXJyYXkodmFsdWUpID8gdmFsdWUuaW5jbHVkZXMoe1xuICAgICAgICAgICAgICAgICAgICAuLi5kZWZhdWx0VmFyaWFudHMsXG4gICAgICAgICAgICAgICAgICAgIC4uLnByb3BzV2l0aG91dFVuZGVmaW5lZFxuICAgICAgICAgICAgICAgIH1ba2V5XSkgOiAoe1xuICAgICAgICAgICAgICAgICAgICAuLi5kZWZhdWx0VmFyaWFudHMsXG4gICAgICAgICAgICAgICAgICAgIC4uLnByb3BzV2l0aG91dFVuZGVmaW5lZFxuICAgICAgICAgICAgICAgIH0pW2tleV0gPT09IHZhbHVlO1xuICAgICAgICAgICAgfSkgPyBbXG4gICAgICAgICAgICAgICAgLi4uYWNjLFxuICAgICAgICAgICAgICAgIGN2Q2xhc3MsXG4gICAgICAgICAgICAgICAgY3ZDbGFzc05hbWVcbiAgICAgICAgICAgIF0gOiBhY2M7XG4gICAgICAgIH0sIFtdKTtcbiAgICAgICAgcmV0dXJuIGN4KGJhc2UsIGdldFZhcmlhbnRDbGFzc05hbWVzLCBnZXRDb21wb3VuZFZhcmlhbnRDbGFzc05hbWVzLCBwcm9wcyA9PT0gbnVsbCB8fCBwcm9wcyA9PT0gdm9pZCAwID8gdm9pZCAwIDogcHJvcHMuY2xhc3MsIHByb3BzID09PSBudWxsIHx8IHByb3BzID09PSB2b2lkIDAgPyB2b2lkIDAgOiBwcm9wcy5jbGFzc05hbWUpO1xuICAgIH07XG5cbiIsICJpbXBvcnQgeyBCdXR0b24gYXMgQnV0dG9uUHJpbWl0aXZlIH0gZnJvbSBcIkBiYXNlLXVpL3JlYWN0L2J1dHRvblwiO1xuaW1wb3J0IHsgY3ZhLCB0eXBlIFZhcmlhbnRQcm9wcyB9IGZyb20gXCJjbGFzcy12YXJpYW5jZS1hdXRob3JpdHlcIjtcbmltcG9ydCB7IGZvcndhcmRSZWYgfSBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IGNuIH0gZnJvbSBcIi4uLy4uL3V0aWxzL2NuXCI7XG5cbmNvbnN0IGJ1dHRvblZhcmlhbnRzID0gY3ZhKFxuICBcImdhcC0yIGZvbnQtc2VtaWJvbGQgWyZfc3ZnOm5vdChbY2xhc3MqPSdzaXplLSddKV06c2l6ZS00IGlubGluZS1mbGV4IHNocmluay0wIGN1cnNvci1wb2ludGVyIGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciByb3VuZGVkLWNvbnRyb2wgYm9yZGVyIGJvcmRlci10cmFuc3BhcmVudCB3aGl0ZXNwYWNlLW5vd3JhcCB0cmFuc2l0aW9uLWNvbG9ycyBkdXJhdGlvbi0xNTAgb3V0bGluZS1ub25lIHNlbGVjdC1ub25lIGZvY3VzLXZpc2libGU6Ym9yZGVyLXJpbmcgZm9jdXMtdmlzaWJsZTpyaW5nLTMgZm9jdXMtdmlzaWJsZTpyaW5nLXJpbmcvNTAgZGlzYWJsZWQ6Y3Vyc29yLW5vdC1hbGxvd2VkIGRpc2FibGVkOm9wYWNpdHktNTUgWyZfc3ZnXTpwb2ludGVyLWV2ZW50cy1ub25lIFsmX3N2Z106c2hyaW5rLTBcIixcbiAge1xuICAgIHZhcmlhbnRzOiB7XG4gICAgICB2YXJpYW50OiB7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgXCJib3JkZXItcHJpbWFyeSBiZy1wcmltYXJ5IHRleHQtcHJpbWFyeS1mb3JlZ3JvdW5kIGhvdmVyOmJvcmRlci1wcmltYXJ5LWhvdmVyIGhvdmVyOmJnLXByaW1hcnktaG92ZXJcIixcbiAgICAgICAgcHJpbWFyeTpcbiAgICAgICAgICBcImJvcmRlci1wcmltYXJ5IGJnLXByaW1hcnkgdGV4dC1wcmltYXJ5LWZvcmVncm91bmQgaG92ZXI6Ym9yZGVyLXByaW1hcnktaG92ZXIgaG92ZXI6YmctcHJpbWFyeS1ob3ZlclwiLFxuICAgICAgICBzZWNvbmRhcnk6XG4gICAgICAgICAgXCJib3JkZXItYm9yZGVyIGJnLWNhcmQgdGV4dC1mb3JlZ3JvdW5kIGhvdmVyOmJvcmRlci1ib3JkZXItc3Ryb25nIGhvdmVyOmJnLW11dGVkXCIsXG4gICAgICAgIG91dGxpbmU6XG4gICAgICAgICAgXCJib3JkZXItYm9yZGVyIGJnLWNhcmQgdGV4dC1mb3JlZ3JvdW5kIGhvdmVyOmJvcmRlci1ib3JkZXItc3Ryb25nIGhvdmVyOmJnLW11dGVkXCIsXG4gICAgICAgIGdob3N0OlxuICAgICAgICAgIFwiYm9yZGVyLXRyYW5zcGFyZW50IGJnLXRyYW5zcGFyZW50IHRleHQtcHJpbWFyeSBob3ZlcjpiZy1wcmltYXJ5LXNvZnRcIixcbiAgICAgICAgZGVzdHJ1Y3RpdmU6XG4gICAgICAgICAgXCJib3JkZXItZGVzdHJ1Y3RpdmUtYm9yZGVyIGJnLWNhcmQgdGV4dC1kZXN0cnVjdGl2ZSBob3ZlcjpiZy1kZXN0cnVjdGl2ZS1zb2Z0XCIsXG4gICAgICAgIGRhbmdlcjpcbiAgICAgICAgICBcImJvcmRlci1kZXN0cnVjdGl2ZS1ib3JkZXIgYmctY2FyZCB0ZXh0LWRlc3RydWN0aXZlIGhvdmVyOmJnLWRlc3RydWN0aXZlLXNvZnRcIixcbiAgICAgICAgbGluazogXCJib3JkZXItdHJhbnNwYXJlbnQgYmctdHJhbnNwYXJlbnQgdGV4dC1wcmltYXJ5IHVuZGVybGluZS1vZmZzZXQtNCBob3Zlcjp1bmRlcmxpbmVcIixcbiAgICAgIH0sXG4gICAgICBzaXplOiB7XG4gICAgICAgIGRlZmF1bHQ6IFwibWluLWgtMTEgcHgtNCBweS0yIHRleHQtdWktc21cIixcbiAgICAgICAgc206IFwiZm9udC1ib2xkIG1pbi1oLVs0MnB4XSBweC1bMTVweF0gdGV4dC11aS14c1wiLFxuICAgICAgICBjb21wYWN0OiBcIm1pbi1oLTEwIHB4LTMuNSBweS0yIHRleHQtWzEycHhdXCIsXG4gICAgICAgIGxnOiBcIm1pbi1oLTExIGdhcC0zIHB4LTQgcHktMyB3LWZ1bGwganVzdGlmeS1iZXR3ZWVuIHRleHQtdWktc21cIixcbiAgICAgICAgaWNvbjogXCJzaXplLTExIHAtMCByb3VuZGVkLWZ1bGxcIixcbiAgICAgICAgXCJpY29uLXNtXCI6IFwic2l6ZS04IHAtMCByb3VuZGVkLWNvbnRyb2xcIixcbiAgICAgIH0sXG4gICAgfSxcbiAgICBkZWZhdWx0VmFyaWFudHM6IHtcbiAgICAgIHZhcmlhbnQ6IFwiZGVmYXVsdFwiLFxuICAgICAgc2l6ZTogXCJkZWZhdWx0XCIsXG4gICAgfSxcbiAgfSxcbik7XG5cbnR5cGUgQnV0dG9uVmFyaWFudCA9IE5vbk51bGxhYmxlPFxuICBWYXJpYW50UHJvcHM8dHlwZW9mIGJ1dHRvblZhcmlhbnRzPltcInZhcmlhbnRcIl1cbj47XG5cbnR5cGUgQnV0dG9uUHJvcHMgPSBCdXR0b25QcmltaXRpdmUuUHJvcHMgJlxuICBWYXJpYW50UHJvcHM8dHlwZW9mIGJ1dHRvblZhcmlhbnRzPiAmIHsgbG9hZGluZz86IGJvb2xlYW4gfTtcblxuY29uc3QgQnV0dG9uID0gZm9yd2FyZFJlZjxIVE1MQnV0dG9uRWxlbWVudCwgQnV0dG9uUHJvcHM+KGZ1bmN0aW9uIEJ1dHRvbihcbiAge1xuICAgIGNsYXNzTmFtZSxcbiAgICB2YXJpYW50ID0gXCJkZWZhdWx0XCIsXG4gICAgc2l6ZSA9IFwiZGVmYXVsdFwiLFxuICAgIHR5cGUgPSBcImJ1dHRvblwiLFxuICAgIGxvYWRpbmcgPSBmYWxzZSxcbiAgICBkaXNhYmxlZCxcbiAgICAuLi5wcm9wc1xuICB9LFxuICByZWYsXG4pIHtcbiAgcmV0dXJuIChcbiAgICA8QnV0dG9uUHJpbWl0aXZlXG4gICAgICByZWY9e3JlZn1cbiAgICAgIGRhdGEtc2xvdD1cImJ1dHRvblwiXG4gICAgICB0eXBlPXt0eXBlfVxuICAgICAgZGlzYWJsZWQ9e0Jvb2xlYW4oZGlzYWJsZWQgfHwgbG9hZGluZyl9XG4gICAgICBhcmlhLWJ1c3k9e2xvYWRpbmcgfHwgdW5kZWZpbmVkfVxuICAgICAgY2xhc3NOYW1lPXsoc3RhdGUpID0+XG4gICAgICAgIGNuKFxuICAgICAgICAgIGJ1dHRvblZhcmlhbnRzKHsgdmFyaWFudCwgc2l6ZSB9KSxcbiAgICAgICAgICB0eXBlb2YgY2xhc3NOYW1lID09PSBcImZ1bmN0aW9uXCIgPyBjbGFzc05hbWUoc3RhdGUpIDogY2xhc3NOYW1lLFxuICAgICAgICApXG4gICAgICB9XG4gICAgICB7Li4ucHJvcHN9XG4gICAgLz5cbiAgKTtcbn0pO1xuXG5leHBvcnQgeyBCdXR0b24sIGJ1dHRvblZhcmlhbnRzIH07XG5leHBvcnQgdHlwZSB7IEJ1dHRvblZhcmlhbnQgfTtcbiIsICIvKipcbiAqIENvbmNhdGVuYXRlcyB0d28gYXJyYXlzIGZhc3RlciB0aGFuIHRoZSBhcnJheSBzcHJlYWQgb3BlcmF0b3IuXG4gKi9cbmV4cG9ydCBjb25zdCBjb25jYXRBcnJheXMgPSA8VCwgVT4oXG4gICAgYXJyYXkxOiByZWFkb25seSBUW10sXG4gICAgYXJyYXkyOiByZWFkb25seSBVW10sXG4pOiByZWFkb25seSAoVCB8IFUpW10gPT4ge1xuICAgIC8vIFByZS1hbGxvY2F0ZSBmb3IgYmV0dGVyIFY4IG9wdGltaXphdGlvblxuICAgIGNvbnN0IGNvbWJpbmVkQXJyYXk6IChUIHwgVSlbXSA9IG5ldyBBcnJheShhcnJheTEubGVuZ3RoICsgYXJyYXkyLmxlbmd0aClcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFycmF5MS5sZW5ndGg7IGkrKykge1xuICAgICAgICBjb21iaW5lZEFycmF5W2ldID0gYXJyYXkxW2ldIVxuICAgIH1cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFycmF5Mi5sZW5ndGg7IGkrKykge1xuICAgICAgICBjb21iaW5lZEFycmF5W2FycmF5MS5sZW5ndGggKyBpXSA9IGFycmF5MltpXSFcbiAgICB9XG4gICAgcmV0dXJuIGNvbWJpbmVkQXJyYXlcbn1cbiIsICJpbXBvcnQge1xuICAgIEFueUNsYXNzR3JvdXBJZHMsXG4gICAgQW55Q29uZmlnLFxuICAgIEFueVRoZW1lR3JvdXBJZHMsXG4gICAgQ2xhc3NHcm91cCxcbiAgICBDbGFzc1ZhbGlkYXRvcixcbiAgICBDb25maWcsXG4gICAgVGhlbWVHZXR0ZXIsXG4gICAgVGhlbWVPYmplY3QsXG59IGZyb20gJy4vdHlwZXMnXG5pbXBvcnQgeyBjb25jYXRBcnJheXMgfSBmcm9tICcuL3V0aWxzJ1xuXG5leHBvcnQgaW50ZXJmYWNlIENsYXNzUGFydE9iamVjdCB7XG4gICAgbmV4dFBhcnQ6IE1hcDxzdHJpbmcsIENsYXNzUGFydE9iamVjdD5cbiAgICB2YWxpZGF0b3JzOiBDbGFzc1ZhbGlkYXRvck9iamVjdFtdIHwgbnVsbFxuICAgIGNsYXNzR3JvdXBJZDogQW55Q2xhc3NHcm91cElkcyB8IHVuZGVmaW5lZCAvLyBBbHdheXMgZGVmaW5lIG9wdGlvbmFsIHByb3BzIGZvciBjb25zaXN0ZW50IHNoYXBlXG59XG5cbmludGVyZmFjZSBDbGFzc1ZhbGlkYXRvck9iamVjdCB7XG4gICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzXG4gICAgdmFsaWRhdG9yOiBDbGFzc1ZhbGlkYXRvclxufVxuXG4vLyBGYWN0b3J5IGZ1bmN0aW9uIGVuc3VyZXMgY29uc2lzdGVudCBvYmplY3Qgc2hhcGVzXG5jb25zdCBjcmVhdGVDbGFzc1ZhbGlkYXRvck9iamVjdCA9IChcbiAgICBjbGFzc0dyb3VwSWQ6IEFueUNsYXNzR3JvdXBJZHMsXG4gICAgdmFsaWRhdG9yOiBDbGFzc1ZhbGlkYXRvcixcbik6IENsYXNzVmFsaWRhdG9yT2JqZWN0ID0+ICh7XG4gICAgY2xhc3NHcm91cElkLFxuICAgIHZhbGlkYXRvcixcbn0pXG5cbi8vIEZhY3RvcnkgZW5zdXJlcyBjb25zaXN0ZW50IENsYXNzUGFydE9iamVjdCBzaGFwZVxuY29uc3QgY3JlYXRlQ2xhc3NQYXJ0T2JqZWN0ID0gKFxuICAgIG5leHRQYXJ0OiBNYXA8c3RyaW5nLCBDbGFzc1BhcnRPYmplY3Q+ID0gbmV3IE1hcCgpLFxuICAgIHZhbGlkYXRvcnM6IENsYXNzVmFsaWRhdG9yT2JqZWN0W10gfCBudWxsID0gbnVsbCxcbiAgICBjbGFzc0dyb3VwSWQ/OiBBbnlDbGFzc0dyb3VwSWRzLFxuKTogQ2xhc3NQYXJ0T2JqZWN0ID0+ICh7XG4gICAgbmV4dFBhcnQsXG4gICAgdmFsaWRhdG9ycyxcbiAgICBjbGFzc0dyb3VwSWQsXG59KVxuXG5jb25zdCBDTEFTU19QQVJUX1NFUEFSQVRPUiA9ICctJ1xuXG5jb25zdCBFTVBUWV9DT05GTElDVFM6IHJlYWRvbmx5IEFueUNsYXNzR3JvdXBJZHNbXSA9IFtdXG4vLyBJIHVzZSB0d28gZG90cyBoZXJlIGJlY2F1c2Ugb25lIGRvdCBpcyB1c2VkIGFzIHByZWZpeCBmb3IgY2xhc3MgZ3JvdXBzIGluIHBsdWdpbnNcbmNvbnN0IEFSQklUUkFSWV9QUk9QRVJUWV9QUkVGSVggPSAnYXJiaXRyYXJ5Li4nXG5cbmV4cG9ydCBjb25zdCBjcmVhdGVDbGFzc0dyb3VwVXRpbHMgPSAoY29uZmlnOiBBbnlDb25maWcpID0+IHtcbiAgICBjb25zdCBjbGFzc01hcCA9IGNyZWF0ZUNsYXNzTWFwKGNvbmZpZylcbiAgICBjb25zdCB7IGNvbmZsaWN0aW5nQ2xhc3NHcm91cHMsIGNvbmZsaWN0aW5nQ2xhc3NHcm91cE1vZGlmaWVycyB9ID0gY29uZmlnXG5cbiAgICBjb25zdCBnZXRDbGFzc0dyb3VwSWQgPSAoY2xhc3NOYW1lOiBzdHJpbmcpID0+IHtcbiAgICAgICAgaWYgKGNsYXNzTmFtZS5zdGFydHNXaXRoKCdbJykgJiYgY2xhc3NOYW1lLmVuZHNXaXRoKCddJykpIHtcbiAgICAgICAgICAgIHJldHVybiBnZXRHcm91cElkRm9yQXJiaXRyYXJ5UHJvcGVydHkoY2xhc3NOYW1lKVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgY2xhc3NQYXJ0cyA9IGNsYXNzTmFtZS5zcGxpdChDTEFTU19QQVJUX1NFUEFSQVRPUilcbiAgICAgICAgLy8gQ2xhc3NlcyBsaWtlIGAtaW5zZXQtMWAgcHJvZHVjZSBhbiBlbXB0eSBzdHJpbmcgYXMgZmlyc3QgY2xhc3NQYXJ0LiBXZSBhc3N1bWUgdGhhdCBjbGFzc2VzIGZvciBuZWdhdGl2ZSB2YWx1ZXMgYXJlIHVzZWQgY29ycmVjdGx5IGFuZCBza2lwIGl0LlxuICAgICAgICBjb25zdCBzdGFydEluZGV4ID0gY2xhc3NQYXJ0c1swXSA9PT0gJycgJiYgY2xhc3NQYXJ0cy5sZW5ndGggPiAxID8gMSA6IDBcbiAgICAgICAgcmV0dXJuIGdldEdyb3VwUmVjdXJzaXZlKGNsYXNzUGFydHMsIHN0YXJ0SW5kZXgsIGNsYXNzTWFwKVxuICAgIH1cblxuICAgIGNvbnN0IGdldENvbmZsaWN0aW5nQ2xhc3NHcm91cElkcyA9IChcbiAgICAgICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzLFxuICAgICAgICBoYXNQb3N0Zml4TW9kaWZpZXI6IGJvb2xlYW4sXG4gICAgKTogcmVhZG9ubHkgQW55Q2xhc3NHcm91cElkc1tdID0+IHtcbiAgICAgICAgaWYgKGhhc1Bvc3RmaXhNb2RpZmllcikge1xuICAgICAgICAgICAgY29uc3QgbW9kaWZpZXJDb25mbGljdHMgPSBjb25mbGljdGluZ0NsYXNzR3JvdXBNb2RpZmllcnNbY2xhc3NHcm91cElkXVxuICAgICAgICAgICAgY29uc3QgYmFzZUNvbmZsaWN0cyA9IGNvbmZsaWN0aW5nQ2xhc3NHcm91cHNbY2xhc3NHcm91cElkXVxuXG4gICAgICAgICAgICBpZiAobW9kaWZpZXJDb25mbGljdHMpIHtcbiAgICAgICAgICAgICAgICBpZiAoYmFzZUNvbmZsaWN0cykge1xuICAgICAgICAgICAgICAgICAgICAvLyBNZXJnZSBiYXNlIGNvbmZsaWN0cyB3aXRoIG1vZGlmaWVyIGNvbmZsaWN0c1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gY29uY2F0QXJyYXlzKGJhc2VDb25mbGljdHMsIG1vZGlmaWVyQ29uZmxpY3RzKVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAvLyBPbmx5IG1vZGlmaWVyIGNvbmZsaWN0c1xuICAgICAgICAgICAgICAgIHJldHVybiBtb2RpZmllckNvbmZsaWN0c1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy8gRmFsbCBiYWNrIHRvIHdpdGhvdXQgcG9zdGZpeCBpZiBubyBtb2RpZmllciBjb25mbGljdHNcbiAgICAgICAgICAgIHJldHVybiBiYXNlQ29uZmxpY3RzIHx8IEVNUFRZX0NPTkZMSUNUU1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGNvbmZsaWN0aW5nQ2xhc3NHcm91cHNbY2xhc3NHcm91cElkXSB8fCBFTVBUWV9DT05GTElDVFNcbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgICBnZXRDbGFzc0dyb3VwSWQsXG4gICAgICAgIGdldENvbmZsaWN0aW5nQ2xhc3NHcm91cElkcyxcbiAgICB9XG59XG5cbmNvbnN0IGdldEdyb3VwUmVjdXJzaXZlID0gKFxuICAgIGNsYXNzUGFydHM6IHN0cmluZ1tdLFxuICAgIHN0YXJ0SW5kZXg6IG51bWJlcixcbiAgICBjbGFzc1BhcnRPYmplY3Q6IENsYXNzUGFydE9iamVjdCxcbik6IEFueUNsYXNzR3JvdXBJZHMgfCB1bmRlZmluZWQgPT4ge1xuICAgIGNvbnN0IGNsYXNzUGF0aHNMZW5ndGggPSBjbGFzc1BhcnRzLmxlbmd0aCAtIHN0YXJ0SW5kZXhcbiAgICBpZiAoY2xhc3NQYXRoc0xlbmd0aCA9PT0gMCkge1xuICAgICAgICByZXR1cm4gY2xhc3NQYXJ0T2JqZWN0LmNsYXNzR3JvdXBJZFxuICAgIH1cblxuICAgIGNvbnN0IGN1cnJlbnRDbGFzc1BhcnQgPSBjbGFzc1BhcnRzW3N0YXJ0SW5kZXhdIVxuICAgIGNvbnN0IG5leHRDbGFzc1BhcnRPYmplY3QgPSBjbGFzc1BhcnRPYmplY3QubmV4dFBhcnQuZ2V0KGN1cnJlbnRDbGFzc1BhcnQpXG5cbiAgICBpZiAobmV4dENsYXNzUGFydE9iamVjdCkge1xuICAgICAgICBjb25zdCByZXN1bHQgPSBnZXRHcm91cFJlY3Vyc2l2ZShjbGFzc1BhcnRzLCBzdGFydEluZGV4ICsgMSwgbmV4dENsYXNzUGFydE9iamVjdClcbiAgICAgICAgaWYgKHJlc3VsdCkgcmV0dXJuIHJlc3VsdFxuICAgIH1cblxuICAgIGNvbnN0IHZhbGlkYXRvcnMgPSBjbGFzc1BhcnRPYmplY3QudmFsaWRhdG9yc1xuICAgIGlmICh2YWxpZGF0b3JzID09PSBudWxsKSB7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWRcbiAgICB9XG5cbiAgICAvLyBCdWlsZCBjbGFzc1Jlc3Qgc3RyaW5nIGVmZmljaWVudGx5IGJ5IGpvaW5pbmcgZnJvbSBzdGFydEluZGV4IG9ud2FyZHNcbiAgICBjb25zdCBjbGFzc1Jlc3QgPVxuICAgICAgICBzdGFydEluZGV4ID09PSAwXG4gICAgICAgICAgICA/IGNsYXNzUGFydHMuam9pbihDTEFTU19QQVJUX1NFUEFSQVRPUilcbiAgICAgICAgICAgIDogY2xhc3NQYXJ0cy5zbGljZShzdGFydEluZGV4KS5qb2luKENMQVNTX1BBUlRfU0VQQVJBVE9SKVxuICAgIGNvbnN0IHZhbGlkYXRvcnNMZW5ndGggPSB2YWxpZGF0b3JzLmxlbmd0aFxuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB2YWxpZGF0b3JzTGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29uc3QgdmFsaWRhdG9yT2JqID0gdmFsaWRhdG9yc1tpXSFcbiAgICAgICAgaWYgKHZhbGlkYXRvck9iai52YWxpZGF0b3IoY2xhc3NSZXN0KSkge1xuICAgICAgICAgICAgcmV0dXJuIHZhbGlkYXRvck9iai5jbGFzc0dyb3VwSWRcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiB1bmRlZmluZWRcbn1cblxuLyoqXG4gKiBHZXQgdGhlIGNsYXNzIGdyb3VwIElEIGZvciBhbiBhcmJpdHJhcnkgcHJvcGVydHkuXG4gKlxuICogQHBhcmFtIGNsYXNzTmFtZSAtIFRoZSBjbGFzcyBuYW1lIHRvIGdldCB0aGUgZ3JvdXAgSUQgZm9yLiBJcyBleHBlY3RlZCB0byBiZSBzdHJpbmcgc3RhcnRpbmcgd2l0aCBgW2AgYW5kIGVuZGluZyB3aXRoIGBdYC5cbiAqL1xuY29uc3QgZ2V0R3JvdXBJZEZvckFyYml0cmFyeVByb3BlcnR5ID0gKGNsYXNzTmFtZTogc3RyaW5nKTogQW55Q2xhc3NHcm91cElkcyB8IHVuZGVmaW5lZCA9PlxuICAgIGNsYXNzTmFtZS5zbGljZSgxLCAtMSkuaW5kZXhPZignOicpID09PSAtMVxuICAgICAgICA/IHVuZGVmaW5lZFxuICAgICAgICA6ICgoKSA9PiB7XG4gICAgICAgICAgICAgIGNvbnN0IGNvbnRlbnQgPSBjbGFzc05hbWUuc2xpY2UoMSwgLTEpXG4gICAgICAgICAgICAgIGNvbnN0IGNvbG9uSW5kZXggPSBjb250ZW50LmluZGV4T2YoJzonKVxuICAgICAgICAgICAgICBjb25zdCBwcm9wZXJ0eSA9IGNvbnRlbnQuc2xpY2UoMCwgY29sb25JbmRleClcbiAgICAgICAgICAgICAgcmV0dXJuIHByb3BlcnR5ID8gQVJCSVRSQVJZX1BST1BFUlRZX1BSRUZJWCArIHByb3BlcnR5IDogdW5kZWZpbmVkXG4gICAgICAgICAgfSkoKVxuXG4vKipcbiAqIEV4cG9ydGVkIGZvciB0ZXN0aW5nIG9ubHlcbiAqL1xuZXhwb3J0IGNvbnN0IGNyZWF0ZUNsYXNzTWFwID0gKGNvbmZpZzogQ29uZmlnPEFueUNsYXNzR3JvdXBJZHMsIEFueVRoZW1lR3JvdXBJZHM+KSA9PiB7XG4gICAgY29uc3QgeyB0aGVtZSwgY2xhc3NHcm91cHMgfSA9IGNvbmZpZ1xuICAgIHJldHVybiBwcm9jZXNzQ2xhc3NHcm91cHMoY2xhc3NHcm91cHMsIHRoZW1lKVxufVxuXG4vLyBTcGxpdCBpbnRvIHNlcGFyYXRlIGZ1bmN0aW9ucyB0byBtYWludGFpbiBtb25vbW9ycGhpYyBjYWxsIHNpdGVzXG5jb25zdCBwcm9jZXNzQ2xhc3NHcm91cHMgPSAoXG4gICAgY2xhc3NHcm91cHM6IFJlY29yZDxBbnlDbGFzc0dyb3VwSWRzLCBDbGFzc0dyb3VwPEFueVRoZW1lR3JvdXBJZHM+PixcbiAgICB0aGVtZTogVGhlbWVPYmplY3Q8QW55VGhlbWVHcm91cElkcz4sXG4pOiBDbGFzc1BhcnRPYmplY3QgPT4ge1xuICAgIGNvbnN0IGNsYXNzTWFwID0gY3JlYXRlQ2xhc3NQYXJ0T2JqZWN0KClcblxuICAgIGZvciAoY29uc3QgY2xhc3NHcm91cElkIGluIGNsYXNzR3JvdXBzKSB7XG4gICAgICAgIGNvbnN0IGdyb3VwID0gY2xhc3NHcm91cHNbY2xhc3NHcm91cElkXSFcbiAgICAgICAgcHJvY2Vzc0NsYXNzZXNSZWN1cnNpdmVseShncm91cCwgY2xhc3NNYXAsIGNsYXNzR3JvdXBJZCwgdGhlbWUpXG4gICAgfVxuXG4gICAgcmV0dXJuIGNsYXNzTWFwXG59XG5cbmNvbnN0IHByb2Nlc3NDbGFzc2VzUmVjdXJzaXZlbHkgPSAoXG4gICAgY2xhc3NHcm91cDogQ2xhc3NHcm91cDxBbnlUaGVtZUdyb3VwSWRzPixcbiAgICBjbGFzc1BhcnRPYmplY3Q6IENsYXNzUGFydE9iamVjdCxcbiAgICBjbGFzc0dyb3VwSWQ6IEFueUNsYXNzR3JvdXBJZHMsXG4gICAgdGhlbWU6IFRoZW1lT2JqZWN0PEFueVRoZW1lR3JvdXBJZHM+LFxuKSA9PiB7XG4gICAgY29uc3QgbGVuID0gY2xhc3NHcm91cC5sZW5ndGhcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGNsYXNzRGVmaW5pdGlvbiA9IGNsYXNzR3JvdXBbaV0hXG4gICAgICAgIHByb2Nlc3NDbGFzc0RlZmluaXRpb24oY2xhc3NEZWZpbml0aW9uLCBjbGFzc1BhcnRPYmplY3QsIGNsYXNzR3JvdXBJZCwgdGhlbWUpXG4gICAgfVxufVxuXG4vLyBTcGxpdCBpbnRvIHNlcGFyYXRlIGZ1bmN0aW9ucyBmb3IgZWFjaCB0eXBlIHRvIG1haW50YWluIG1vbm9tb3JwaGljIGNhbGwgc2l0ZXNcbmNvbnN0IHByb2Nlc3NDbGFzc0RlZmluaXRpb24gPSAoXG4gICAgY2xhc3NEZWZpbml0aW9uOiBDbGFzc0dyb3VwPEFueVRoZW1lR3JvdXBJZHM+W251bWJlcl0sXG4gICAgY2xhc3NQYXJ0T2JqZWN0OiBDbGFzc1BhcnRPYmplY3QsXG4gICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzLFxuICAgIHRoZW1lOiBUaGVtZU9iamVjdDxBbnlUaGVtZUdyb3VwSWRzPixcbikgPT4ge1xuICAgIGlmICh0eXBlb2YgY2xhc3NEZWZpbml0aW9uID09PSAnc3RyaW5nJykge1xuICAgICAgICBwcm9jZXNzU3RyaW5nRGVmaW5pdGlvbihjbGFzc0RlZmluaXRpb24sIGNsYXNzUGFydE9iamVjdCwgY2xhc3NHcm91cElkKVxuICAgICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIGNsYXNzRGVmaW5pdGlvbiA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICBwcm9jZXNzRnVuY3Rpb25EZWZpbml0aW9uKGNsYXNzRGVmaW5pdGlvbiwgY2xhc3NQYXJ0T2JqZWN0LCBjbGFzc0dyb3VwSWQsIHRoZW1lKVxuICAgICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBwcm9jZXNzT2JqZWN0RGVmaW5pdGlvbihcbiAgICAgICAgY2xhc3NEZWZpbml0aW9uIGFzIFJlY29yZDxzdHJpbmcsIENsYXNzR3JvdXA8QW55VGhlbWVHcm91cElkcz4+LFxuICAgICAgICBjbGFzc1BhcnRPYmplY3QsXG4gICAgICAgIGNsYXNzR3JvdXBJZCxcbiAgICAgICAgdGhlbWUsXG4gICAgKVxufVxuXG5jb25zdCBwcm9jZXNzU3RyaW5nRGVmaW5pdGlvbiA9IChcbiAgICBjbGFzc0RlZmluaXRpb246IHN0cmluZyxcbiAgICBjbGFzc1BhcnRPYmplY3Q6IENsYXNzUGFydE9iamVjdCxcbiAgICBjbGFzc0dyb3VwSWQ6IEFueUNsYXNzR3JvdXBJZHMsXG4pID0+IHtcbiAgICBjb25zdCBjbGFzc1BhcnRPYmplY3RUb0VkaXQgPVxuICAgICAgICBjbGFzc0RlZmluaXRpb24gPT09ICcnID8gY2xhc3NQYXJ0T2JqZWN0IDogZ2V0UGFydChjbGFzc1BhcnRPYmplY3QsIGNsYXNzRGVmaW5pdGlvbilcbiAgICBjbGFzc1BhcnRPYmplY3RUb0VkaXQuY2xhc3NHcm91cElkID0gY2xhc3NHcm91cElkXG59XG5cbmNvbnN0IHByb2Nlc3NGdW5jdGlvbkRlZmluaXRpb24gPSAoXG4gICAgY2xhc3NEZWZpbml0aW9uOiBGdW5jdGlvbixcbiAgICBjbGFzc1BhcnRPYmplY3Q6IENsYXNzUGFydE9iamVjdCxcbiAgICBjbGFzc0dyb3VwSWQ6IEFueUNsYXNzR3JvdXBJZHMsXG4gICAgdGhlbWU6IFRoZW1lT2JqZWN0PEFueVRoZW1lR3JvdXBJZHM+LFxuKSA9PiB7XG4gICAgaWYgKGlzVGhlbWVHZXR0ZXIoY2xhc3NEZWZpbml0aW9uKSkge1xuICAgICAgICBwcm9jZXNzQ2xhc3Nlc1JlY3Vyc2l2ZWx5KGNsYXNzRGVmaW5pdGlvbih0aGVtZSksIGNsYXNzUGFydE9iamVjdCwgY2xhc3NHcm91cElkLCB0aGVtZSlcbiAgICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgaWYgKGNsYXNzUGFydE9iamVjdC52YWxpZGF0b3JzID09PSBudWxsKSB7XG4gICAgICAgIGNsYXNzUGFydE9iamVjdC52YWxpZGF0b3JzID0gW11cbiAgICB9XG4gICAgY2xhc3NQYXJ0T2JqZWN0LnZhbGlkYXRvcnMucHVzaChcbiAgICAgICAgY3JlYXRlQ2xhc3NWYWxpZGF0b3JPYmplY3QoY2xhc3NHcm91cElkLCBjbGFzc0RlZmluaXRpb24gYXMgQ2xhc3NWYWxpZGF0b3IpLFxuICAgIClcbn1cblxuY29uc3QgcHJvY2Vzc09iamVjdERlZmluaXRpb24gPSAoXG4gICAgY2xhc3NEZWZpbml0aW9uOiBSZWNvcmQ8c3RyaW5nLCBDbGFzc0dyb3VwPEFueVRoZW1lR3JvdXBJZHM+PixcbiAgICBjbGFzc1BhcnRPYmplY3Q6IENsYXNzUGFydE9iamVjdCxcbiAgICBjbGFzc0dyb3VwSWQ6IEFueUNsYXNzR3JvdXBJZHMsXG4gICAgdGhlbWU6IFRoZW1lT2JqZWN0PEFueVRoZW1lR3JvdXBJZHM+LFxuKSA9PiB7XG4gICAgY29uc3QgZW50cmllcyA9IE9iamVjdC5lbnRyaWVzKGNsYXNzRGVmaW5pdGlvbilcbiAgICBjb25zdCBsZW4gPSBlbnRyaWVzLmxlbmd0aFxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgICAgY29uc3QgW2tleSwgdmFsdWVdID0gZW50cmllc1tpXSFcbiAgICAgICAgcHJvY2Vzc0NsYXNzZXNSZWN1cnNpdmVseSh2YWx1ZSwgZ2V0UGFydChjbGFzc1BhcnRPYmplY3QsIGtleSksIGNsYXNzR3JvdXBJZCwgdGhlbWUpXG4gICAgfVxufVxuXG5jb25zdCBnZXRQYXJ0ID0gKGNsYXNzUGFydE9iamVjdDogQ2xhc3NQYXJ0T2JqZWN0LCBwYXRoOiBzdHJpbmcpOiBDbGFzc1BhcnRPYmplY3QgPT4ge1xuICAgIGxldCBjdXJyZW50ID0gY2xhc3NQYXJ0T2JqZWN0XG4gICAgY29uc3QgcGFydHMgPSBwYXRoLnNwbGl0KENMQVNTX1BBUlRfU0VQQVJBVE9SKVxuICAgIGNvbnN0IGxlbiA9IHBhcnRzLmxlbmd0aFxuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgICBjb25zdCBwYXJ0ID0gcGFydHNbaV0hXG5cbiAgICAgICAgbGV0IG5leHQgPSBjdXJyZW50Lm5leHRQYXJ0LmdldChwYXJ0KVxuICAgICAgICBpZiAoIW5leHQpIHtcbiAgICAgICAgICAgIG5leHQgPSBjcmVhdGVDbGFzc1BhcnRPYmplY3QoKVxuICAgICAgICAgICAgY3VycmVudC5uZXh0UGFydC5zZXQocGFydCwgbmV4dClcbiAgICAgICAgfVxuICAgICAgICBjdXJyZW50ID0gbmV4dFxuICAgIH1cblxuICAgIHJldHVybiBjdXJyZW50XG59XG5cbi8vIFR5cGUgZ3VhcmQgbWFpbnRhaW5zIG1vbm9tb3JwaGljIGNoZWNrXG5jb25zdCBpc1RoZW1lR2V0dGVyID0gKGZ1bmM6IEZ1bmN0aW9uKTogZnVuYyBpcyBUaGVtZUdldHRlciA9PlxuICAgICdpc1RoZW1lR2V0dGVyJyBpbiBmdW5jICYmIChmdW5jIGFzIFRoZW1lR2V0dGVyKS5pc1RoZW1lR2V0dGVyID09PSB0cnVlXG4iLCAiLy8gRXhwb3J0IGlzIG5lZWRlZCBiZWNhdXNlIFR5cGVTY3JpcHQgY29tcGxhaW5zIGFib3V0IGFuIGVycm9yIG90aGVyd2lzZTpcbi8vIEVycm9yOiBcdTIwMjYvdGFpbHdpbmQtbWVyZ2Uvc3JjL2NvbmZpZy11dGlscy50cyg4LDE3KTogc2VtYW50aWMgZXJyb3IgVFM0MDU4OiBSZXR1cm4gdHlwZSBvZiBleHBvcnRlZCBmdW5jdGlvbiBoYXMgb3IgaXMgdXNpbmcgbmFtZSAnTHJ1Q2FjaGUnIGZyb20gZXh0ZXJuYWwgbW9kdWxlIFwiXHUyMDI2L3RhaWx3aW5kLW1lcmdlL3NyYy9scnUtY2FjaGVcIiBidXQgY2Fubm90IGJlIG5hbWVkLlxuZXhwb3J0IGludGVyZmFjZSBMcnVDYWNoZTxLZXkgZXh0ZW5kcyBzdHJpbmcsIFZhbHVlPiB7XG4gICAgZ2V0KGtleTogS2V5KTogVmFsdWUgfCB1bmRlZmluZWRcbiAgICBzZXQoa2V5OiBLZXksIHZhbHVlOiBWYWx1ZSk6IHZvaWRcbn1cblxuLy8gTFJVIGNhY2hlIGltcGxlbWVudGF0aW9uIHVzaW5nIHBsYWluIG9iamVjdHMgZm9yIHNpbXBsaWNpdHlcbmV4cG9ydCBjb25zdCBjcmVhdGVMcnVDYWNoZSA9IDxLZXkgZXh0ZW5kcyBzdHJpbmcsIFZhbHVlPihcbiAgICBtYXhDYWNoZVNpemU6IG51bWJlcixcbik6IExydUNhY2hlPEtleSwgVmFsdWU+ID0+IHtcbiAgICBpZiAobWF4Q2FjaGVTaXplIDwgMSkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgZ2V0OiAoKSA9PiB1bmRlZmluZWQsXG4gICAgICAgICAgICBzZXQ6ICgpID0+IHt9LFxuICAgICAgICB9XG4gICAgfVxuXG4gICAgbGV0IGNhY2hlU2l6ZSA9IDBcbiAgICBsZXQgY2FjaGU6IFJlY29yZDxLZXksIFZhbHVlPiA9IE9iamVjdC5jcmVhdGUobnVsbClcbiAgICBsZXQgcHJldmlvdXNDYWNoZTogUmVjb3JkPEtleSwgVmFsdWU+ID0gT2JqZWN0LmNyZWF0ZShudWxsKVxuXG4gICAgY29uc3QgdXBkYXRlID0gKGtleTogS2V5LCB2YWx1ZTogVmFsdWUpID0+IHtcbiAgICAgICAgY2FjaGVba2V5XSA9IHZhbHVlXG4gICAgICAgIGNhY2hlU2l6ZSsrXG5cbiAgICAgICAgaWYgKGNhY2hlU2l6ZSA+IG1heENhY2hlU2l6ZSkge1xuICAgICAgICAgICAgY2FjaGVTaXplID0gMFxuICAgICAgICAgICAgcHJldmlvdXNDYWNoZSA9IGNhY2hlXG4gICAgICAgICAgICBjYWNoZSA9IE9iamVjdC5jcmVhdGUobnVsbClcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICAgIGdldChrZXkpIHtcbiAgICAgICAgICAgIGxldCB2YWx1ZSA9IGNhY2hlW2tleV1cblxuICAgICAgICAgICAgaWYgKHZhbHVlICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gdmFsdWVcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICgodmFsdWUgPSBwcmV2aW91c0NhY2hlW2tleV0pICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgICAgICB1cGRhdGUoa2V5LCB2YWx1ZSlcbiAgICAgICAgICAgICAgICByZXR1cm4gdmFsdWVcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgc2V0KGtleSwgdmFsdWUpIHtcbiAgICAgICAgICAgIGlmIChrZXkgaW4gY2FjaGUpIHtcbiAgICAgICAgICAgICAgICBjYWNoZVtrZXldID0gdmFsdWVcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdXBkYXRlKGtleSwgdmFsdWUpXG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgfVxufVxuIiwgImltcG9ydCB7IEFueUNvbmZpZywgUGFyc2VkQ2xhc3NOYW1lIH0gZnJvbSAnLi90eXBlcydcblxuZXhwb3J0IGNvbnN0IElNUE9SVEFOVF9NT0RJRklFUiA9ICchJ1xuXG5jb25zdCBNT0RJRklFUl9TRVBBUkFUT1IgPSAnOidcbmNvbnN0IEVNUFRZX01PRElGSUVSUzogc3RyaW5nW10gPSBbXVxuXG4vLyBQcmUtYWxsb2NhdGVkIHJlc3VsdCBvYmplY3Qgc2hhcGUgZm9yIGNvbnNpc3RlbmN5XG5jb25zdCBjcmVhdGVSZXN1bHRPYmplY3QgPSAoXG4gICAgbW9kaWZpZXJzOiBzdHJpbmdbXSxcbiAgICBoYXNJbXBvcnRhbnRNb2RpZmllcjogYm9vbGVhbixcbiAgICBiYXNlQ2xhc3NOYW1lOiBzdHJpbmcsXG4gICAgbWF5YmVQb3N0Zml4TW9kaWZpZXJQb3NpdGlvbj86IG51bWJlcixcbiAgICBpc0V4dGVybmFsPzogYm9vbGVhbixcbik6IFBhcnNlZENsYXNzTmFtZSA9PiAoe1xuICAgIG1vZGlmaWVycyxcbiAgICBoYXNJbXBvcnRhbnRNb2RpZmllcixcbiAgICBiYXNlQ2xhc3NOYW1lLFxuICAgIG1heWJlUG9zdGZpeE1vZGlmaWVyUG9zaXRpb24sXG4gICAgaXNFeHRlcm5hbCxcbn0pXG5cbmV4cG9ydCBjb25zdCBjcmVhdGVQYXJzZUNsYXNzTmFtZSA9IChjb25maWc6IEFueUNvbmZpZykgPT4ge1xuICAgIGNvbnN0IHsgcHJlZml4LCBleHBlcmltZW50YWxQYXJzZUNsYXNzTmFtZSB9ID0gY29uZmlnXG5cbiAgICAvKipcbiAgICAgKiBQYXJzZSBjbGFzcyBuYW1lIGludG8gcGFydHMuXG4gICAgICpcbiAgICAgKiBJbnNwaXJlZCBieSBgc3BsaXRBdFRvcExldmVsT25seWAgdXNlZCBpbiBUYWlsd2luZCBDU1NcbiAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvYmxvYi92My4yLjIvc3JjL3V0aWwvc3BsaXRBdFRvcExldmVsT25seS5qc1xuICAgICAqL1xuICAgIGxldCBwYXJzZUNsYXNzTmFtZSA9IChjbGFzc05hbWU6IHN0cmluZyk6IFBhcnNlZENsYXNzTmFtZSA9PiB7XG4gICAgICAgIC8vIFVzZSBzaW1wbGUgYXJyYXkgd2l0aCBwdXNoIGZvciBiZXR0ZXIgcGVyZm9ybWFuY2VcbiAgICAgICAgY29uc3QgbW9kaWZpZXJzOiBzdHJpbmdbXSA9IFtdXG5cbiAgICAgICAgbGV0IGJyYWNrZXREZXB0aCA9IDBcbiAgICAgICAgbGV0IHBhcmVuRGVwdGggPSAwXG4gICAgICAgIGxldCBtb2RpZmllclN0YXJ0ID0gMFxuICAgICAgICBsZXQgcG9zdGZpeE1vZGlmaWVyUG9zaXRpb246IG51bWJlciB8IHVuZGVmaW5lZFxuXG4gICAgICAgIGNvbnN0IGxlbiA9IGNsYXNzTmFtZS5sZW5ndGhcbiAgICAgICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IGxlbjsgaW5kZXgrKykge1xuICAgICAgICAgICAgY29uc3QgY3VycmVudENoYXJhY3RlciA9IGNsYXNzTmFtZVtpbmRleF0hXG5cbiAgICAgICAgICAgIGlmIChicmFja2V0RGVwdGggPT09IDAgJiYgcGFyZW5EZXB0aCA9PT0gMCkge1xuICAgICAgICAgICAgICAgIGlmIChjdXJyZW50Q2hhcmFjdGVyID09PSBNT0RJRklFUl9TRVBBUkFUT1IpIHtcbiAgICAgICAgICAgICAgICAgICAgbW9kaWZpZXJzLnB1c2goY2xhc3NOYW1lLnNsaWNlKG1vZGlmaWVyU3RhcnQsIGluZGV4KSlcbiAgICAgICAgICAgICAgICAgICAgbW9kaWZpZXJTdGFydCA9IGluZGV4ICsgMVxuICAgICAgICAgICAgICAgICAgICBjb250aW51ZVxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmIChjdXJyZW50Q2hhcmFjdGVyID09PSAnLycpIHtcbiAgICAgICAgICAgICAgICAgICAgcG9zdGZpeE1vZGlmaWVyUG9zaXRpb24gPSBpbmRleFxuICAgICAgICAgICAgICAgICAgICBjb250aW51ZVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKGN1cnJlbnRDaGFyYWN0ZXIgPT09ICdbJykgYnJhY2tldERlcHRoKytcbiAgICAgICAgICAgIGVsc2UgaWYgKGN1cnJlbnRDaGFyYWN0ZXIgPT09ICddJykgYnJhY2tldERlcHRoLS1cbiAgICAgICAgICAgIGVsc2UgaWYgKGN1cnJlbnRDaGFyYWN0ZXIgPT09ICcoJykgcGFyZW5EZXB0aCsrXG4gICAgICAgICAgICBlbHNlIGlmIChjdXJyZW50Q2hhcmFjdGVyID09PSAnKScpIHBhcmVuRGVwdGgtLVxuICAgICAgICAgICAgZWxzZSBpZiAoY3VycmVudENoYXJhY3RlciA9PT0gJ1xcXFwnKSBpbmRleCsrXG4gICAgICAgICAgICBlbHNlIGlmIChjdXJyZW50Q2hhcmFjdGVyID09PSAnXCInIHx8IGN1cnJlbnRDaGFyYWN0ZXIgPT09IFwiJ1wiKSB7XG4gICAgICAgICAgICAgICAgLy8gUXVvdGVkIGRlbGltaXRlcnMgZG8gbm90IGFmZmVjdCBuZXN0aW5nIG9yIHNlcGFyYXRlIG1vZGlmaWVycy5cbiAgICAgICAgICAgICAgICB3aGlsZSAoKytpbmRleCA8IGxlbikge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBxdW90ZWRDaGFyYWN0ZXIgPSBjbGFzc05hbWVbaW5kZXhdXG4gICAgICAgICAgICAgICAgICAgIGlmIChxdW90ZWRDaGFyYWN0ZXIgPT09ICdcXFxcJykgaW5kZXgrK1xuICAgICAgICAgICAgICAgICAgICBlbHNlIGlmIChxdW90ZWRDaGFyYWN0ZXIgPT09IGN1cnJlbnRDaGFyYWN0ZXIpIGJyZWFrXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgYmFzZUNsYXNzTmFtZVdpdGhJbXBvcnRhbnRNb2RpZmllciA9XG4gICAgICAgICAgICBtb2RpZmllcnMubGVuZ3RoID09PSAwID8gY2xhc3NOYW1lIDogY2xhc3NOYW1lLnNsaWNlKG1vZGlmaWVyU3RhcnQpXG5cbiAgICAgICAgLy8gSW5saW5lIGltcG9ydGFudCBtb2RpZmllciBjaGVja1xuICAgICAgICBsZXQgYmFzZUNsYXNzTmFtZSA9IGJhc2VDbGFzc05hbWVXaXRoSW1wb3J0YW50TW9kaWZpZXJcbiAgICAgICAgbGV0IGhhc0ltcG9ydGFudE1vZGlmaWVyID0gZmFsc2VcblxuICAgICAgICBpZiAoYmFzZUNsYXNzTmFtZVdpdGhJbXBvcnRhbnRNb2RpZmllci5lbmRzV2l0aChJTVBPUlRBTlRfTU9ESUZJRVIpKSB7XG4gICAgICAgICAgICBiYXNlQ2xhc3NOYW1lID0gYmFzZUNsYXNzTmFtZVdpdGhJbXBvcnRhbnRNb2RpZmllci5zbGljZSgwLCAtMSlcbiAgICAgICAgICAgIGhhc0ltcG9ydGFudE1vZGlmaWVyID0gdHJ1ZVxuICAgICAgICB9IGVsc2UgaWYgKFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbiBUYWlsd2luZCBDU1MgdjMgdGhlIGltcG9ydGFudCBtb2RpZmllciB3YXMgYXQgdGhlIHN0YXJ0IG9mIHRoZSBiYXNlIGNsYXNzIG5hbWUuIFRoaXMgaXMgc3RpbGwgc3VwcG9ydGVkIGZvciBsZWdhY3kgcmVhc29ucy5cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL2RjYXN0aWwvdGFpbHdpbmQtbWVyZ2UvaXNzdWVzLzUxMyNpc3N1ZWNvbW1lbnQtMjYxNDAyOTg2NFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBiYXNlQ2xhc3NOYW1lV2l0aEltcG9ydGFudE1vZGlmaWVyLnN0YXJ0c1dpdGgoSU1QT1JUQU5UX01PRElGSUVSKVxuICAgICAgICApIHtcbiAgICAgICAgICAgIGJhc2VDbGFzc05hbWUgPSBiYXNlQ2xhc3NOYW1lV2l0aEltcG9ydGFudE1vZGlmaWVyLnNsaWNlKDEpXG4gICAgICAgICAgICBoYXNJbXBvcnRhbnRNb2RpZmllciA9IHRydWVcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIGBtYXliZVBvc3RmaXhNb2RpZmllclBvc2l0aW9uYCBpcyByZWxhdGl2ZSB0byBgYmFzZUNsYXNzTmFtZWAsIHNvIGl0IG11c3QgYmUgc2hpZnRlZCBieVxuICAgICAgICAvLyBob3dldmVyIG11Y2ggdGhlIGltcG9ydGFudCBtb2RpZmllciBzaG9ydGVuZWQgdGhlIG5hbWUuIEEgbGVhZGluZyBgIWAgaXMgcmVtb3ZlZCBmcm9tXG4gICAgICAgIC8vIHRoZSBmcm9udCwgd2hpY2ggbW92ZXMgZXZlcnkgZm9sbG93aW5nIGluZGV4IGRvd24gYnkgb25lOyB0aGUgcG9zaXRpb24gd2FzIG1lYXN1cmVkXG4gICAgICAgIC8vIGFnYWluc3QgYGJhc2VDbGFzc05hbWVXaXRoSW1wb3J0YW50TW9kaWZpZXJgLCBzbyB3aXRob3V0IHRoaXMgY29ycmVjdGlvbiBgIXRleHQtbGcvN2BcbiAgICAgICAgLy8gcmVwb3J0cyA4IGluc3RlYWQgb2YgNyBhbmQgY29uc3VtZXJzIHNsaWNlIGBcInRleHQtbGcvXCJgLCBtYXRjaGluZyBubyBjbGFzcyBncm91cC5cbiAgICAgICAgY29uc3QgaW1wb3J0YW50TW9kaWZpZXJPZmZzZXQgPVxuICAgICAgICAgICAgaGFzSW1wb3J0YW50TW9kaWZpZXIgJiZcbiAgICAgICAgICAgIGJhc2VDbGFzc05hbWVXaXRoSW1wb3J0YW50TW9kaWZpZXIuc3RhcnRzV2l0aChJTVBPUlRBTlRfTU9ESUZJRVIpXG4gICAgICAgICAgICAgICAgPyBJTVBPUlRBTlRfTU9ESUZJRVIubGVuZ3RoXG4gICAgICAgICAgICAgICAgOiAwXG5cbiAgICAgICAgY29uc3QgbWF5YmVQb3N0Zml4TW9kaWZpZXJQb3NpdGlvbiA9XG4gICAgICAgICAgICBwb3N0Zml4TW9kaWZpZXJQb3NpdGlvbiAmJiBwb3N0Zml4TW9kaWZpZXJQb3NpdGlvbiA+IG1vZGlmaWVyU3RhcnRcbiAgICAgICAgICAgICAgICA/IHBvc3RmaXhNb2RpZmllclBvc2l0aW9uIC0gbW9kaWZpZXJTdGFydCAtIGltcG9ydGFudE1vZGlmaWVyT2Zmc2V0XG4gICAgICAgICAgICAgICAgOiB1bmRlZmluZWRcblxuICAgICAgICByZXR1cm4gY3JlYXRlUmVzdWx0T2JqZWN0KFxuICAgICAgICAgICAgbW9kaWZpZXJzLFxuICAgICAgICAgICAgaGFzSW1wb3J0YW50TW9kaWZpZXIsXG4gICAgICAgICAgICBiYXNlQ2xhc3NOYW1lLFxuICAgICAgICAgICAgbWF5YmVQb3N0Zml4TW9kaWZpZXJQb3NpdGlvbixcbiAgICAgICAgKVxuICAgIH1cblxuICAgIGlmIChwcmVmaXgpIHtcbiAgICAgICAgY29uc3QgZnVsbFByZWZpeCA9IHByZWZpeCArIE1PRElGSUVSX1NFUEFSQVRPUlxuICAgICAgICBjb25zdCBwYXJzZUNsYXNzTmFtZU9yaWdpbmFsID0gcGFyc2VDbGFzc05hbWVcbiAgICAgICAgcGFyc2VDbGFzc05hbWUgPSAoY2xhc3NOYW1lOiBzdHJpbmcpID0+XG4gICAgICAgICAgICBjbGFzc05hbWUuc3RhcnRzV2l0aChmdWxsUHJlZml4KVxuICAgICAgICAgICAgICAgID8gcGFyc2VDbGFzc05hbWVPcmlnaW5hbChjbGFzc05hbWUuc2xpY2UoZnVsbFByZWZpeC5sZW5ndGgpKVxuICAgICAgICAgICAgICAgIDogY3JlYXRlUmVzdWx0T2JqZWN0KEVNUFRZX01PRElGSUVSUywgZmFsc2UsIGNsYXNzTmFtZSwgdW5kZWZpbmVkLCB0cnVlKVxuICAgIH1cblxuICAgIGlmIChleHBlcmltZW50YWxQYXJzZUNsYXNzTmFtZSkge1xuICAgICAgICBjb25zdCBwYXJzZUNsYXNzTmFtZU9yaWdpbmFsID0gcGFyc2VDbGFzc05hbWVcbiAgICAgICAgcGFyc2VDbGFzc05hbWUgPSAoY2xhc3NOYW1lOiBzdHJpbmcpID0+XG4gICAgICAgICAgICBleHBlcmltZW50YWxQYXJzZUNsYXNzTmFtZSh7IGNsYXNzTmFtZSwgcGFyc2VDbGFzc05hbWU6IHBhcnNlQ2xhc3NOYW1lT3JpZ2luYWwgfSlcbiAgICB9XG5cbiAgICByZXR1cm4gcGFyc2VDbGFzc05hbWVcbn1cbiIsICJpbXBvcnQgeyBBbnlDb25maWcgfSBmcm9tICcuL3R5cGVzJ1xuXG4vKipcbiAqIFNvcnRzIG1vZGlmaWVycyBhY2NvcmRpbmcgdG8gZm9sbG93aW5nIHNjaGVtYTpcbiAqIC0gUHJlZGVmaW5lZCBtb2RpZmllcnMgYXJlIHNvcnRlZCBhbHBoYWJldGljYWxseVxuICogLSBXaGVuIGFuIGFyYml0cmFyeSB2YXJpYW50IGFwcGVhcnMsIGl0IG11c3QgYmUgcHJlc2VydmVkIHdoaWNoIG1vZGlmaWVycyBhcmUgYmVmb3JlIGFuZCBhZnRlciBpdFxuICovXG5leHBvcnQgY29uc3QgY3JlYXRlU29ydE1vZGlmaWVycyA9IChjb25maWc6IEFueUNvbmZpZykgPT4ge1xuICAgIC8vIFByZS1jb21wdXRlIHdlaWdodHMgZm9yIGFsbCBrbm93biBtb2RpZmllcnMgZm9yIE8oMSkgY29tcGFyaXNvblxuICAgIGNvbnN0IG1vZGlmaWVyV2VpZ2h0cyA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KClcblxuICAgIC8vIEFzc2lnbiB3ZWlnaHRzIHRvIHNlbnNpdGl2ZSBtb2RpZmllcnMgKGhpZ2hlc3QgcHJpb3JpdHksIGJ1dCBwcmVzZXJ2ZSBvcmRlcilcbiAgICBjb25maWcub3JkZXJTZW5zaXRpdmVNb2RpZmllcnMuZm9yRWFjaCgobW9kLCBpbmRleCkgPT4ge1xuICAgICAgICBtb2RpZmllcldlaWdodHMuc2V0KG1vZCwgMTAwMDAwMCArIGluZGV4KSAvLyBIaWdoIHdlaWdodHMgZm9yIHNlbnNpdGl2ZSBtb2RzXG4gICAgfSlcblxuICAgIHJldHVybiAobW9kaWZpZXJzOiByZWFkb25seSBzdHJpbmdbXSk6IHN0cmluZ1tdID0+IHtcbiAgICAgICAgY29uc3QgcmVzdWx0OiBzdHJpbmdbXSA9IFtdXG4gICAgICAgIGxldCBjdXJyZW50U2VnbWVudDogc3RyaW5nW10gPSBbXVxuXG4gICAgICAgIC8vIFByb2Nlc3MgbW9kaWZpZXJzIGluIG9uZSBwYXNzXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbW9kaWZpZXJzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBtb2RpZmllciA9IG1vZGlmaWVyc1tpXSFcblxuICAgICAgICAgICAgLy8gQ2hlY2sgaWYgbW9kaWZpZXIgaXMgc2Vuc2l0aXZlIChzdGFydHMgd2l0aCAnWycgb3IgaW4gb3JkZXJTZW5zaXRpdmVNb2RpZmllcnMpXG4gICAgICAgICAgICBjb25zdCBpc0FyYml0cmFyeSA9IG1vZGlmaWVyWzBdID09PSAnWydcbiAgICAgICAgICAgIGNvbnN0IGlzT3JkZXJTZW5zaXRpdmUgPSBtb2RpZmllcldlaWdodHMuaGFzKG1vZGlmaWVyKVxuXG4gICAgICAgICAgICBpZiAoaXNBcmJpdHJhcnkgfHwgaXNPcmRlclNlbnNpdGl2ZSkge1xuICAgICAgICAgICAgICAgIC8vIFNvcnQgYW5kIGZsdXNoIGN1cnJlbnQgc2VnbWVudCBhbHBoYWJldGljYWxseVxuICAgICAgICAgICAgICAgIGlmIChjdXJyZW50U2VnbWVudC5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICAgICAgICAgIGN1cnJlbnRTZWdtZW50LnNvcnQoKVxuICAgICAgICAgICAgICAgICAgICByZXN1bHQucHVzaCguLi5jdXJyZW50U2VnbWVudClcbiAgICAgICAgICAgICAgICAgICAgY3VycmVudFNlZ21lbnQgPSBbXVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICByZXN1bHQucHVzaChtb2RpZmllcilcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgLy8gUmVndWxhciBtb2RpZmllciAtIGFkZCB0byBjdXJyZW50IHNlZ21lbnQgZm9yIGJhdGNoIHNvcnRpbmdcbiAgICAgICAgICAgICAgICBjdXJyZW50U2VnbWVudC5wdXNoKG1vZGlmaWVyKVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gU29ydCBhbmQgYWRkIGFueSByZW1haW5pbmcgc2VnbWVudCBpdGVtc1xuICAgICAgICBpZiAoY3VycmVudFNlZ21lbnQubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgY3VycmVudFNlZ21lbnQuc29ydCgpXG4gICAgICAgICAgICByZXN1bHQucHVzaCguLi5jdXJyZW50U2VnbWVudClcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiByZXN1bHRcbiAgICB9XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQ2xhc3NHcm91cFV0aWxzIH0gZnJvbSAnLi9jbGFzcy1ncm91cC11dGlscydcbmltcG9ydCB7IGNyZWF0ZUxydUNhY2hlIH0gZnJvbSAnLi9scnUtY2FjaGUnXG5pbXBvcnQgeyBjcmVhdGVQYXJzZUNsYXNzTmFtZSB9IGZyb20gJy4vcGFyc2UtY2xhc3MtbmFtZSdcbmltcG9ydCB7IGNyZWF0ZVNvcnRNb2RpZmllcnMgfSBmcm9tICcuL3NvcnQtbW9kaWZpZXJzJ1xuaW1wb3J0IHsgQW55Q2xhc3NHcm91cElkcywgQW55Q29uZmlnIH0gZnJvbSAnLi90eXBlcydcblxuZXhwb3J0IHR5cGUgQ29uZmlnVXRpbHMgPSBSZXR1cm5UeXBlPHR5cGVvZiBjcmVhdGVDb25maWdVdGlscz5cblxuZXhwb3J0IGNvbnN0IGNyZWF0ZUNvbmZpZ1V0aWxzID0gKGNvbmZpZzogQW55Q29uZmlnKSA9PiAoe1xuICAgIGNhY2hlOiBjcmVhdGVMcnVDYWNoZTxzdHJpbmcsIHN0cmluZz4oY29uZmlnLmNhY2hlU2l6ZSksXG4gICAgcGFyc2VDbGFzc05hbWU6IGNyZWF0ZVBhcnNlQ2xhc3NOYW1lKGNvbmZpZyksXG4gICAgc29ydE1vZGlmaWVyczogY3JlYXRlU29ydE1vZGlmaWVycyhjb25maWcpLFxuICAgIHBvc3RmaXhMb29rdXBDbGFzc0dyb3VwSWRzOiBjcmVhdGVQb3N0Zml4TG9va3VwQ2xhc3NHcm91cElkcyhjb25maWcpLFxuICAgIC4uLmNyZWF0ZUNsYXNzR3JvdXBVdGlscyhjb25maWcpLFxufSlcblxuY29uc3QgY3JlYXRlUG9zdGZpeExvb2t1cENsYXNzR3JvdXBJZHMgPSAoY29uZmlnOiBBbnlDb25maWcpID0+IHtcbiAgICBjb25zdCBsb29rdXA6IFBhcnRpYWw8UmVjb3JkPEFueUNsYXNzR3JvdXBJZHMsIHRydWU+PiA9IE9iamVjdC5jcmVhdGUobnVsbClcbiAgICBjb25zdCBjbGFzc0dyb3VwSWRzID0gY29uZmlnLnBvc3RmaXhMb29rdXBDbGFzc0dyb3Vwc1xuXG4gICAgaWYgKGNsYXNzR3JvdXBJZHMpIHtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjbGFzc0dyb3VwSWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBsb29rdXBbY2xhc3NHcm91cElkc1tpXSFdID0gdHJ1ZVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIGxvb2t1cFxufVxuIiwgImltcG9ydCB7IENvbmZpZ1V0aWxzIH0gZnJvbSAnLi9jb25maWctdXRpbHMnXG5pbXBvcnQgeyBJTVBPUlRBTlRfTU9ESUZJRVIgfSBmcm9tICcuL3BhcnNlLWNsYXNzLW5hbWUnXG5cbmNvbnN0IFNQTElUX0NMQVNTRVNfUkVHRVggPSAvXFxzKy9cblxuZXhwb3J0IGNvbnN0IG1lcmdlQ2xhc3NMaXN0ID0gKGNsYXNzTGlzdDogc3RyaW5nLCBjb25maWdVdGlsczogQ29uZmlnVXRpbHMpID0+IHtcbiAgICBjb25zdCB7XG4gICAgICAgIHBhcnNlQ2xhc3NOYW1lLFxuICAgICAgICBnZXRDbGFzc0dyb3VwSWQsXG4gICAgICAgIGdldENvbmZsaWN0aW5nQ2xhc3NHcm91cElkcyxcbiAgICAgICAgc29ydE1vZGlmaWVycyxcbiAgICAgICAgcG9zdGZpeExvb2t1cENsYXNzR3JvdXBJZHMsXG4gICAgfSA9IGNvbmZpZ1V0aWxzXG5cbiAgICAvKipcbiAgICAgKiBTZXQgb2YgY2xhc3NHcm91cElkcyBpbiBmb2xsb3dpbmcgZm9ybWF0OlxuICAgICAqIGB7aW1wb3J0YW50TW9kaWZpZXJ9e3ZhcmlhbnRNb2RpZmllcnN9e2NsYXNzR3JvdXBJZH1gXG4gICAgICogQGV4YW1wbGUgJ2Zsb2F0J1xuICAgICAqIEBleGFtcGxlICdob3Zlcjpmb2N1czpiZy1jb2xvcidcbiAgICAgKiBAZXhhbXBsZSAnbWQ6IXByJ1xuICAgICAqL1xuICAgIGNvbnN0IGNsYXNzR3JvdXBzSW5Db25mbGljdDogc3RyaW5nW10gPSBbXVxuICAgIGNvbnN0IGNsYXNzTmFtZXMgPSBjbGFzc0xpc3QudHJpbSgpLnNwbGl0KFNQTElUX0NMQVNTRVNfUkVHRVgpXG5cbiAgICBsZXQgcmVzdWx0ID0gJydcblxuICAgIGZvciAobGV0IGluZGV4ID0gY2xhc3NOYW1lcy5sZW5ndGggLSAxOyBpbmRleCA+PSAwOyBpbmRleCAtPSAxKSB7XG4gICAgICAgIGNvbnN0IG9yaWdpbmFsQ2xhc3NOYW1lID0gY2xhc3NOYW1lc1tpbmRleF0hXG5cbiAgICAgICAgY29uc3Qge1xuICAgICAgICAgICAgaXNFeHRlcm5hbCxcbiAgICAgICAgICAgIG1vZGlmaWVycyxcbiAgICAgICAgICAgIGhhc0ltcG9ydGFudE1vZGlmaWVyLFxuICAgICAgICAgICAgYmFzZUNsYXNzTmFtZSxcbiAgICAgICAgICAgIG1heWJlUG9zdGZpeE1vZGlmaWVyUG9zaXRpb24sXG4gICAgICAgIH0gPSBwYXJzZUNsYXNzTmFtZShvcmlnaW5hbENsYXNzTmFtZSlcblxuICAgICAgICBpZiAoaXNFeHRlcm5hbCkge1xuICAgICAgICAgICAgcmVzdWx0ID0gb3JpZ2luYWxDbGFzc05hbWUgKyAocmVzdWx0Lmxlbmd0aCA+IDAgPyAnICcgKyByZXN1bHQgOiByZXN1bHQpXG4gICAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgbGV0IGhhc1Bvc3RmaXhNb2RpZmllciA9ICEhbWF5YmVQb3N0Zml4TW9kaWZpZXJQb3NpdGlvblxuICAgICAgICBsZXQgY2xhc3NHcm91cElkOiBSZXR1cm5UeXBlPHR5cGVvZiBnZXRDbGFzc0dyb3VwSWQ+XG5cbiAgICAgICAgaWYgKGhhc1Bvc3RmaXhNb2RpZmllcikge1xuICAgICAgICAgICAgY29uc3QgYmFzZUNsYXNzTmFtZVdpdGhvdXRQb3N0Zml4ID0gYmFzZUNsYXNzTmFtZS5zdWJzdHJpbmcoXG4gICAgICAgICAgICAgICAgMCxcbiAgICAgICAgICAgICAgICBtYXliZVBvc3RmaXhNb2RpZmllclBvc2l0aW9uLFxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgY2xhc3NHcm91cElkID0gZ2V0Q2xhc3NHcm91cElkKGJhc2VDbGFzc05hbWVXaXRob3V0UG9zdGZpeClcblxuICAgICAgICAgICAgY29uc3QgY2xhc3NHcm91cElkV2l0aFBvc3RmaXggPVxuICAgICAgICAgICAgICAgIGNsYXNzR3JvdXBJZCAmJiBwb3N0Zml4TG9va3VwQ2xhc3NHcm91cElkc1tjbGFzc0dyb3VwSWRdXG4gICAgICAgICAgICAgICAgICAgID8gZ2V0Q2xhc3NHcm91cElkKGJhc2VDbGFzc05hbWUpXG4gICAgICAgICAgICAgICAgICAgIDogdW5kZWZpbmVkXG4gICAgICAgICAgICBpZiAoY2xhc3NHcm91cElkV2l0aFBvc3RmaXggJiYgY2xhc3NHcm91cElkV2l0aFBvc3RmaXggIT09IGNsYXNzR3JvdXBJZCkge1xuICAgICAgICAgICAgICAgIGNsYXNzR3JvdXBJZCA9IGNsYXNzR3JvdXBJZFdpdGhQb3N0Zml4XG4gICAgICAgICAgICAgICAgaGFzUG9zdGZpeE1vZGlmaWVyID0gZmFsc2VcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGNsYXNzR3JvdXBJZCA9IGdldENsYXNzR3JvdXBJZChiYXNlQ2xhc3NOYW1lKVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFjbGFzc0dyb3VwSWQpIHtcbiAgICAgICAgICAgIGlmICghaGFzUG9zdGZpeE1vZGlmaWVyKSB7XG4gICAgICAgICAgICAgICAgLy8gTm90IGEgVGFpbHdpbmQgY2xhc3NcbiAgICAgICAgICAgICAgICByZXN1bHQgPSBvcmlnaW5hbENsYXNzTmFtZSArIChyZXN1bHQubGVuZ3RoID4gMCA/ICcgJyArIHJlc3VsdCA6IHJlc3VsdClcbiAgICAgICAgICAgICAgICBjb250aW51ZVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjbGFzc0dyb3VwSWQgPSBnZXRDbGFzc0dyb3VwSWQoYmFzZUNsYXNzTmFtZSlcblxuICAgICAgICAgICAgaWYgKCFjbGFzc0dyb3VwSWQpIHtcbiAgICAgICAgICAgICAgICAvLyBOb3QgYSBUYWlsd2luZCBjbGFzc1xuICAgICAgICAgICAgICAgIHJlc3VsdCA9IG9yaWdpbmFsQ2xhc3NOYW1lICsgKHJlc3VsdC5sZW5ndGggPiAwID8gJyAnICsgcmVzdWx0IDogcmVzdWx0KVxuICAgICAgICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGhhc1Bvc3RmaXhNb2RpZmllciA9IGZhbHNlXG4gICAgICAgIH1cblxuICAgICAgICAvLyBGYXN0IHBhdGg6IHNraXAgc29ydGluZyBmb3IgZW1wdHkgb3Igc2luZ2xlIG1vZGlmaWVyXG4gICAgICAgIGNvbnN0IHZhcmlhbnRNb2RpZmllciA9XG4gICAgICAgICAgICBtb2RpZmllcnMubGVuZ3RoID09PSAwXG4gICAgICAgICAgICAgICAgPyAnJ1xuICAgICAgICAgICAgICAgIDogbW9kaWZpZXJzLmxlbmd0aCA9PT0gMVxuICAgICAgICAgICAgICAgICAgPyBtb2RpZmllcnNbMF0hXG4gICAgICAgICAgICAgICAgICA6IHNvcnRNb2RpZmllcnMobW9kaWZpZXJzKS5qb2luKCc6JylcblxuICAgICAgICBjb25zdCBtb2RpZmllcklkID0gaGFzSW1wb3J0YW50TW9kaWZpZXJcbiAgICAgICAgICAgID8gdmFyaWFudE1vZGlmaWVyICsgSU1QT1JUQU5UX01PRElGSUVSXG4gICAgICAgICAgICA6IHZhcmlhbnRNb2RpZmllclxuXG4gICAgICAgIGNvbnN0IGNsYXNzSWQgPSBtb2RpZmllcklkICsgY2xhc3NHcm91cElkXG5cbiAgICAgICAgaWYgKGNsYXNzR3JvdXBzSW5Db25mbGljdC5pbmRleE9mKGNsYXNzSWQpID4gLTEpIHtcbiAgICAgICAgICAgIC8vIFRhaWx3aW5kIGNsYXNzIG9taXR0ZWQgZHVlIHRvIGNvbmZsaWN0XG4gICAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY2xhc3NHcm91cHNJbkNvbmZsaWN0LnB1c2goY2xhc3NJZClcblxuICAgICAgICBjb25zdCBjb25mbGljdEdyb3VwcyA9IGdldENvbmZsaWN0aW5nQ2xhc3NHcm91cElkcyhjbGFzc0dyb3VwSWQsIGhhc1Bvc3RmaXhNb2RpZmllcilcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb25mbGljdEdyb3Vwcy5sZW5ndGg7ICsraSkge1xuICAgICAgICAgICAgY29uc3QgZ3JvdXAgPSBjb25mbGljdEdyb3Vwc1tpXSFcbiAgICAgICAgICAgIGNsYXNzR3JvdXBzSW5Db25mbGljdC5wdXNoKG1vZGlmaWVySWQgKyBncm91cClcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFRhaWx3aW5kIGNsYXNzIG5vdCBpbiBjb25mbGljdFxuICAgICAgICByZXN1bHQgPSBvcmlnaW5hbENsYXNzTmFtZSArIChyZXN1bHQubGVuZ3RoID4gMCA/ICcgJyArIHJlc3VsdCA6IHJlc3VsdClcbiAgICB9XG5cbiAgICByZXR1cm4gcmVzdWx0XG59XG4iLCAiLyoqXG4gKiBUaGUgY29kZSBpbiB0aGlzIGZpbGUgaXMgY29waWVkIGZyb20gaHR0cHM6Ly9naXRodWIuY29tL2x1a2VlZC9jbHN4IGFuZCBtb2RpZmllZCB0byBzdWl0IHRoZSBuZWVkcyBvZiB0YWlsd2luZC1tZXJnZSBiZXR0ZXIuXG4gKlxuICogU3BlY2lmaWNhbGx5OlxuICogLSBSdW50aW1lIGNvZGUgZnJvbSBodHRwczovL2dpdGh1Yi5jb20vbHVrZWVkL2Nsc3gvYmxvYi92MS4yLjEvc3JjL2luZGV4LmpzXG4gKiAtIFR5cGVTY3JpcHQgdHlwZXMgZnJvbSBodHRwczovL2dpdGh1Yi5jb20vbHVrZWVkL2Nsc3gvYmxvYi92MS4yLjEvY2xzeC5kLnRzXG4gKlxuICogT3JpZ2luYWwgY29kZSBoYXMgTUlUIGxpY2Vuc2U6IENvcHlyaWdodCAoYykgTHVrZSBFZHdhcmRzIDxsdWtlLmVkd2FyZHMwNUBnbWFpbC5jb20+IChsdWtlZWQuY29tKVxuICovXG5cbmV4cG9ydCB0eXBlIENsYXNzTmFtZVZhbHVlID0gQ2xhc3NOYW1lQXJyYXkgfCBzdHJpbmcgfCBudWxsIHwgdW5kZWZpbmVkIHwgMCB8IDBuIHwgZmFsc2VcbnR5cGUgQ2xhc3NOYW1lQXJyYXkgPSByZWFkb25seSBDbGFzc05hbWVWYWx1ZVtdXG5cbmV4cG9ydCBjb25zdCB0d0pvaW4gPSAoLi4uY2xhc3NMaXN0czogQ2xhc3NOYW1lVmFsdWVbXSk6IHN0cmluZyA9PiB7XG4gICAgbGV0IGluZGV4ID0gMFxuICAgIGxldCBhcmd1bWVudDogQ2xhc3NOYW1lVmFsdWVcbiAgICBsZXQgcmVzb2x2ZWRWYWx1ZTogc3RyaW5nXG4gICAgbGV0IHN0cmluZyA9ICcnXG5cbiAgICB3aGlsZSAoaW5kZXggPCBjbGFzc0xpc3RzLmxlbmd0aCkge1xuICAgICAgICBpZiAoKGFyZ3VtZW50ID0gY2xhc3NMaXN0c1tpbmRleCsrXSkpIHtcbiAgICAgICAgICAgIGlmICgocmVzb2x2ZWRWYWx1ZSA9IHRvVmFsdWUoYXJndW1lbnQpKSkge1xuICAgICAgICAgICAgICAgIHN0cmluZyAmJiAoc3RyaW5nICs9ICcgJylcbiAgICAgICAgICAgICAgICBzdHJpbmcgKz0gcmVzb2x2ZWRWYWx1ZVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiBzdHJpbmdcbn1cblxuY29uc3QgdG9WYWx1ZSA9IChtaXg6IENsYXNzTmFtZUFycmF5IHwgc3RyaW5nKTogc3RyaW5nID0+IHtcbiAgICAvLyBGYXN0IHBhdGggZm9yIHN0cmluZ3NcbiAgICBpZiAodHlwZW9mIG1peCA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgcmV0dXJuIG1peFxuICAgIH1cblxuICAgIGxldCByZXNvbHZlZFZhbHVlOiBzdHJpbmdcbiAgICBsZXQgc3RyaW5nID0gJydcblxuICAgIGZvciAobGV0IGsgPSAwOyBrIDwgbWl4Lmxlbmd0aDsgaysrKSB7XG4gICAgICAgIGlmIChtaXhba10pIHtcbiAgICAgICAgICAgIGlmICgocmVzb2x2ZWRWYWx1ZSA9IHRvVmFsdWUobWl4W2tdIGFzIENsYXNzTmFtZUFycmF5IHwgc3RyaW5nKSkpIHtcbiAgICAgICAgICAgICAgICBzdHJpbmcgJiYgKHN0cmluZyArPSAnICcpXG4gICAgICAgICAgICAgICAgc3RyaW5nICs9IHJlc29sdmVkVmFsdWVcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBzdHJpbmdcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVDb25maWdVdGlscyB9IGZyb20gJy4vY29uZmlnLXV0aWxzJ1xuaW1wb3J0IHsgbWVyZ2VDbGFzc0xpc3QgfSBmcm9tICcuL21lcmdlLWNsYXNzbGlzdCdcbmltcG9ydCB7IENsYXNzTmFtZVZhbHVlLCB0d0pvaW4gfSBmcm9tICcuL3R3LWpvaW4nXG5pbXBvcnQgeyBBbnlDb25maWcgfSBmcm9tICcuL3R5cGVzJ1xuXG50eXBlIENyZWF0ZUNvbmZpZ0ZpcnN0ID0gKCkgPT4gQW55Q29uZmlnXG50eXBlIENyZWF0ZUNvbmZpZ1N1YnNlcXVlbnQgPSAoY29uZmlnOiBBbnlDb25maWcpID0+IEFueUNvbmZpZ1xudHlwZSBUYWlsd2luZE1lcmdlID0gKC4uLmNsYXNzTGlzdHM6IENsYXNzTmFtZVZhbHVlW10pID0+IHN0cmluZ1xudHlwZSBDb25maWdVdGlscyA9IFJldHVyblR5cGU8dHlwZW9mIGNyZWF0ZUNvbmZpZ1V0aWxzPlxuXG5leHBvcnQgY29uc3QgY3JlYXRlVGFpbHdpbmRNZXJnZSA9IChcbiAgICBjcmVhdGVDb25maWdGaXJzdDogQ3JlYXRlQ29uZmlnRmlyc3QsXG4gICAgLi4uY3JlYXRlQ29uZmlnUmVzdDogQ3JlYXRlQ29uZmlnU3Vic2VxdWVudFtdXG4pOiBUYWlsd2luZE1lcmdlID0+IHtcbiAgICBsZXQgY29uZmlnVXRpbHM6IENvbmZpZ1V0aWxzXG4gICAgbGV0IGNhY2hlR2V0OiBDb25maWdVdGlsc1snY2FjaGUnXVsnZ2V0J11cbiAgICBsZXQgY2FjaGVTZXQ6IENvbmZpZ1V0aWxzWydjYWNoZSddWydzZXQnXVxuICAgIGxldCBmdW5jdGlvblRvQ2FsbDogKGNsYXNzTGlzdDogc3RyaW5nKSA9PiBzdHJpbmdcblxuICAgIGNvbnN0IGluaXRUYWlsd2luZE1lcmdlID0gKGNsYXNzTGlzdDogc3RyaW5nKSA9PiB7XG4gICAgICAgIGNvbnN0IGNvbmZpZyA9IGNyZWF0ZUNvbmZpZ1Jlc3QucmVkdWNlKFxuICAgICAgICAgICAgKHByZXZpb3VzQ29uZmlnLCBjcmVhdGVDb25maWdDdXJyZW50KSA9PiBjcmVhdGVDb25maWdDdXJyZW50KHByZXZpb3VzQ29uZmlnKSxcbiAgICAgICAgICAgIGNyZWF0ZUNvbmZpZ0ZpcnN0KCkgYXMgQW55Q29uZmlnLFxuICAgICAgICApXG5cbiAgICAgICAgY29uZmlnVXRpbHMgPSBjcmVhdGVDb25maWdVdGlscyhjb25maWcpXG4gICAgICAgIGNhY2hlR2V0ID0gY29uZmlnVXRpbHMuY2FjaGUuZ2V0XG4gICAgICAgIGNhY2hlU2V0ID0gY29uZmlnVXRpbHMuY2FjaGUuc2V0XG4gICAgICAgIGZ1bmN0aW9uVG9DYWxsID0gdGFpbHdpbmRNZXJnZVxuXG4gICAgICAgIHJldHVybiB0YWlsd2luZE1lcmdlKGNsYXNzTGlzdClcbiAgICB9XG5cbiAgICBjb25zdCB0YWlsd2luZE1lcmdlID0gKGNsYXNzTGlzdDogc3RyaW5nKSA9PiB7XG4gICAgICAgIGNvbnN0IGNhY2hlZFJlc3VsdCA9IGNhY2hlR2V0KGNsYXNzTGlzdClcblxuICAgICAgICBpZiAoY2FjaGVkUmVzdWx0KSB7XG4gICAgICAgICAgICByZXR1cm4gY2FjaGVkUmVzdWx0XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCByZXN1bHQgPSBtZXJnZUNsYXNzTGlzdChjbGFzc0xpc3QsIGNvbmZpZ1V0aWxzKVxuICAgICAgICBjYWNoZVNldChjbGFzc0xpc3QsIHJlc3VsdClcblxuICAgICAgICByZXR1cm4gcmVzdWx0XG4gICAgfVxuXG4gICAgZnVuY3Rpb25Ub0NhbGwgPSBpbml0VGFpbHdpbmRNZXJnZVxuXG4gICAgcmV0dXJuICguLi5hcmdzOiBDbGFzc05hbWVWYWx1ZVtdKSA9PiBmdW5jdGlvblRvQ2FsbCh0d0pvaW4oLi4uYXJncykpXG59XG4iLCAiaW1wb3J0IHsgRGVmYXVsdFRoZW1lR3JvdXBJZHMsIE5vSW5mZXIsIFRoZW1lR2V0dGVyLCBUaGVtZU9iamVjdCB9IGZyb20gJy4vdHlwZXMnXG5cbmNvbnN0IGZhbGxiYWNrVGhlbWVBcnI6IFRoZW1lT2JqZWN0PERlZmF1bHRUaGVtZUdyb3VwSWRzPltEZWZhdWx0VGhlbWVHcm91cElkc10gPSBbXVxuXG5leHBvcnQgY29uc3QgZnJvbVRoZW1lID0gPFxuICAgIEFkZGl0aW9uYWxUaGVtZUdyb3VwSWRzIGV4dGVuZHMgc3RyaW5nID0gbmV2ZXIsXG4gICAgRGVmYXVsdFRoZW1lR3JvdXBJZHNJbm5lciBleHRlbmRzIHN0cmluZyA9IERlZmF1bHRUaGVtZUdyb3VwSWRzLFxuPihcbiAgICBrZXk6IE5vSW5mZXI8RGVmYXVsdFRoZW1lR3JvdXBJZHNJbm5lciB8IEFkZGl0aW9uYWxUaGVtZUdyb3VwSWRzPixcbik6IFRoZW1lR2V0dGVyID0+IHtcbiAgICBjb25zdCB0aGVtZUdldHRlciA9ICh0aGVtZTogVGhlbWVPYmplY3Q8RGVmYXVsdFRoZW1lR3JvdXBJZHNJbm5lciB8IEFkZGl0aW9uYWxUaGVtZUdyb3VwSWRzPikgPT5cbiAgICAgICAgdGhlbWVba2V5XSB8fCBmYWxsYmFja1RoZW1lQXJyXG5cbiAgICB0aGVtZUdldHRlci5pc1RoZW1lR2V0dGVyID0gdHJ1ZSBhcyBjb25zdFxuICAgIHRoZW1lR2V0dGVyLnRoZW1lS2V5ID0ga2V5XG5cbiAgICByZXR1cm4gdGhlbWVHZXR0ZXJcbn1cbiIsICJjb25zdCBhcmJpdHJhcnlWYWx1ZVJlZ2V4ID0gL15cXFsoPzooXFx3W1xcdy1dKik6KT8oLispXFxdJC9pXG5jb25zdCBhcmJpdHJhcnlWYXJpYWJsZVJlZ2V4ID0gL15cXCgoPzooXFx3W1xcdy1dKik6KT8oLispXFwpJC9pXG5jb25zdCBmcmFjdGlvblJlZ2V4ID0gL15cXGQrKD86XFwuXFxkKyk/XFwvXFxkKyg/OlxcLlxcZCspPyQvXG5jb25zdCB0c2hpcnRVbml0UmVnZXggPSAvXihcXGQrKFxcLlxcZCspPyk/KHhzfHNtfG1kfGxnfHhsKSQvXG4vLyBJbmNsdWRlcyBUYWlsd2luZCdzIGAtLXNwYWNpbmcoKWAgYmVjYXVzZSBUYWlsd2luZCByZXNvbHZlcyBpdCB0byBgY2FsYyh2YXIoLS1zcGFjaW5nKSAqIG4pYCBiZWZvcmUgZGV0ZWN0aW5nIHRoZSB2YWx1ZSdzIHR5cGUuIE9ubHkgYSB2YWx1ZSBzdGFydGluZyB3aXRoIGl0IGNvdW50czogVGFpbHdpbmQgdHJlYXRzIGFuIGV4cHJlc3Npb24gbGlrZSBgLTEqLS1zcGFjaW5nKDQpYCBvdXRzaWRlIG9mIGBjYWxjKClgIGFzIGEgY29sb3IuXG5jb25zdCBsZW5ndGhVbml0UmVnZXggPVxuICAgIC9cXGQrKCV8cHh8cj9lbXxbc2RsXT92KFtod2liXXxtaW58bWF4KXxwdHxwY3xpbnxjbXxtbXxRfGNhcHxjaHxleHxyP2xofGNxKHd8aHxpfGJ8bWlufG1heCkpfFxcYihjYWxjfG1pbnxtYXh8Y2xhbXApXFwoLitcXCl8Xi0tc3BhY2luZ1xcKC4rXFwpfF4wJC9cbmNvbnN0IGZvbnRSZWxhdGl2ZUxlbmd0aFJlZ2V4ID0gL15bKy1dPyg/OlxcZCpcXC4pP1xcZCsoPzpbZUVdWystXT9cXGQrKT8oPzpyP2ljfHIoPzpjYXB8Y2h8ZXgpKSQvXG4vLyBDYXNlLWluc2Vuc2l0aXZlIGJlY2F1c2UgQ1NTIGZ1bmN0aW9uIG5hbWVzIGFyZSwgYW5kIGluY2x1ZGVzIFRhaWx3aW5kJ3MgYC0tYWxwaGEoKWAgYmVjYXVzZSBpdCByZXNvbHZlcyB0byBhIGNvbG9yLlxuY29uc3QgY29sb3JGdW5jdGlvblJlZ2V4ID1cbiAgICAvXihyZ2JhP3xoc2xhP3xod2J8KG9rKT8obGFifGxjaCl8Y29sb3ItbWl4fGNvbG9yfGxpZ2h0LWRhcmt8Y29udHJhc3QtY29sb3J8ZGV2aWNlLWNteWt8LS1hbHBoYSlcXCguK1xcKSQvaVxuY29uc3QgbWFza1Bvc2l0aW9uUmVnZXggPVxuICAgIC9eKD86XypbKy1dPyg/OlxcZHxcXC5cXGQpfFtcXHctXStcXCh8XyooPzppbmhlcml0fGluaXRpYWx8cmV2ZXJ0KD86LWxheWVyKT98dW5zZXQpXyokKS9pXG4vLyBTaGFkb3cgYWx3YXlzIGJlZ2lucyB3aXRoIHggYW5kIHkgb2Zmc2V0IHNlcGFyYXRlZCBieSB1bmRlcnNjb3JlIG9wdGlvbmFsbHkgcHJlcGVuZGVkIGJ5IGluc2V0XG5jb25zdCBzaGFkb3dSZWdleCA9IC9eKGluc2V0Xyk/LT8oKFxcZCspP1xcLj8oXFxkKylbYS16XSt8MClfLT8oKFxcZCspP1xcLj8oXFxkKylbYS16XSt8MCkvXG5jb25zdCBpbWFnZVJlZ2V4ID1cbiAgICAvXih1cmx8aW1hZ2V8aW1hZ2Utc2V0fGNyb3NzLWZhZGV8ZWxlbWVudHwocmVwZWF0aW5nLSk/KGxpbmVhcnxyYWRpYWx8Y29uaWMpLWdyYWRpZW50KVxcKC4rXFwpJC9cblxuZXhwb3J0IGNvbnN0IGlzRnJhY3Rpb24gPSAodmFsdWU6IHN0cmluZykgPT4gZnJhY3Rpb25SZWdleC50ZXN0KHZhbHVlKVxuXG5leHBvcnQgY29uc3QgaXNOdW1iZXIgPSAodmFsdWU6IHN0cmluZykgPT4gISF2YWx1ZSAmJiAhTnVtYmVyLmlzTmFOKE51bWJlcih2YWx1ZSkpXG5cbmV4cG9ydCBjb25zdCBpc0ludGVnZXIgPSAodmFsdWU6IHN0cmluZykgPT4gISF2YWx1ZSAmJiBOdW1iZXIuaXNJbnRlZ2VyKE51bWJlcih2YWx1ZSkpXG5cbmV4cG9ydCBjb25zdCBpc1BlcmNlbnQgPSAodmFsdWU6IHN0cmluZykgPT4gdmFsdWUuZW5kc1dpdGgoJyUnKSAmJiBpc051bWJlcih2YWx1ZS5zbGljZSgwLCAtMSkpXG5cbmV4cG9ydCBjb25zdCBpc1RzaGlydFNpemUgPSAodmFsdWU6IHN0cmluZykgPT4gdHNoaXJ0VW5pdFJlZ2V4LnRlc3QodmFsdWUpXG5cbmV4cG9ydCBjb25zdCBpc0FueSA9ICgpID0+IHRydWVcblxuY29uc3QgaXNMZW5ndGhPbmx5ID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgLy8gYGNvbG9yRnVuY3Rpb25SZWdleGAgY2hlY2sgaXMgbmVjZXNzYXJ5IGJlY2F1c2UgY29sb3IgZnVuY3Rpb25zIGNhbiBoYXZlIHBlcmNlbnRhZ2VzIGluIHRoZW0gd2hpY2ggd2hpY2ggd291bGQgYmUgaW5jb3JyZWN0bHkgY2xhc3NpZmllZCBhcyBsZW5ndGhzLlxuICAgIC8vIEZvciBleGFtcGxlLCBgaHNsKDAgMCUgMCUpYCB3b3VsZCBiZSBjbGFzc2lmaWVkIGFzIGEgbGVuZ3RoIHdpdGhvdXQgdGhpcyBjaGVjay5cbiAgICAvLyBJIGNvdWxkIGFsc28gdXNlIGxvb2tiZWhpbmQgYXNzZXJ0aW9uIGluIGBsZW5ndGhVbml0UmVnZXhgIGJ1dCB0aGF0IGlzbid0IHN1cHBvcnRlZCB3aWRlbHkgZW5vdWdoLlxuICAgIChsZW5ndGhVbml0UmVnZXgudGVzdCh2YWx1ZSkgfHwgZm9udFJlbGF0aXZlTGVuZ3RoUmVnZXgudGVzdCh2YWx1ZSkpICYmXG4gICAgIWNvbG9yRnVuY3Rpb25SZWdleC50ZXN0KHZhbHVlKVxuXG5jb25zdCBpc01hc2tQb3NpdGlvbiA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIC8vIE1hc2sgc3RvcHMgZGVmYXVsdCB0byBwb3NpdGlvbnMgZm9yIHZhcmlhYmxlcyBhbmQgbm9uLWNvbG9yIENTUyBmdW5jdGlvbnMsIGluY2x1ZGluZyBhbmdsZXMsIHNvIGNvbG9yIGZ1bmN0aW9ucyBuZWVkIHRvIGJlIGV4Y2x1ZGVkIGV4cGxpY2l0bHkuXG4gICAgbWFza1Bvc2l0aW9uUmVnZXgudGVzdCh2YWx1ZSkgJiYgIWNvbG9yRnVuY3Rpb25SZWdleC50ZXN0KHZhbHVlKVxuXG5jb25zdCBpc05ldmVyID0gKCkgPT4gZmFsc2VcblxuY29uc3QgaXNTaGFkb3cgPSAodmFsdWU6IHN0cmluZykgPT4gc2hhZG93UmVnZXgudGVzdCh2YWx1ZSlcblxuY29uc3QgaXNJbWFnZSA9ICh2YWx1ZTogc3RyaW5nKSA9PiBpbWFnZVJlZ2V4LnRlc3QodmFsdWUpXG5cbmV4cG9ydCBjb25zdCBpc0FueU5vbkFyYml0cmFyeSA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgICFpc0FyYml0cmFyeVZhbHVlKHZhbHVlKSAmJiAhaXNBcmJpdHJhcnlWYXJpYWJsZSh2YWx1ZSlcblxuZXhwb3J0IGNvbnN0IGlzTmFtZWRDb250YWluZXJRdWVyeSA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIHZhbHVlLnN0YXJ0c1dpdGgoJ0Bjb250YWluZXInKSAmJlxuICAgICgodmFsdWVbMTBdID09PSAnLycgJiYgdmFsdWVbMTFdICE9PSB1bmRlZmluZWQpIHx8XG4gICAgICAgICh2YWx1ZVsxMV0gPT09ICdzJyAmJiB2YWx1ZVsxNl0gIT09IHVuZGVmaW5lZCAmJiB2YWx1ZS5zdGFydHNXaXRoKCctc2l6ZS8nLCAxMCkpIHx8XG4gICAgICAgICh2YWx1ZVsxMV0gPT09ICduJyAmJiB2YWx1ZVsxOF0gIT09IHVuZGVmaW5lZCAmJiB2YWx1ZS5zdGFydHNXaXRoKCctbm9ybWFsLycsIDEwKSkpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVNpemUgPSAodmFsdWU6IHN0cmluZykgPT4gZ2V0SXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSwgaXNMYWJlbFNpemUsIGlzTmV2ZXIpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhbHVlID0gKHZhbHVlOiBzdHJpbmcpID0+IGFyYml0cmFyeVZhbHVlUmVnZXgudGVzdCh2YWx1ZSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5TGVuZ3RoID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSwgaXNMYWJlbExlbmd0aCwgaXNMZW5ndGhPbmx5KVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlNYXNrUG9zaXRpb24gPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhbHVlKHZhbHVlLCBpc0xhYmVsTWFza1Bvc2l0aW9uLCBpc01hc2tQb3NpdGlvbilcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5TnVtYmVyID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSwgaXNMYWJlbE51bWJlciwgaXNOdW1iZXIpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVdlaWdodCA9ICh2YWx1ZTogc3RyaW5nKSA9PiBnZXRJc0FyYml0cmFyeVZhbHVlKHZhbHVlLCBpc0xhYmVsV2VpZ2h0LCBpc0FueSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5RmFtaWx5TmFtZSA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFsdWUodmFsdWUsIGlzTGFiZWxGYW1pbHlOYW1lLCBpc05ldmVyKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlQb3NpdGlvbiA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFsdWUodmFsdWUsIGlzTGFiZWxQb3NpdGlvbiwgaXNOZXZlcilcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5SW1hZ2UgPSAodmFsdWU6IHN0cmluZykgPT4gZ2V0SXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSwgaXNMYWJlbEltYWdlLCBpc0ltYWdlKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlTaGFkb3cgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhbHVlKHZhbHVlLCBpc0xhYmVsU2hhZG93LCBpc1NoYWRvdylcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5VmFyaWFibGUgPSAodmFsdWU6IHN0cmluZykgPT4gYXJiaXRyYXJ5VmFyaWFibGVSZWdleC50ZXN0KHZhbHVlKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYXJpYWJsZUxlbmd0aCA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFyaWFibGUodmFsdWUsIGlzTGFiZWxMZW5ndGgpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhcmlhYmxlTWFza1Bvc2l0aW9uID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYXJpYWJsZSh2YWx1ZSwgaXNMYWJlbE1hc2tQb3NpdGlvbiwgdHJ1ZSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5VmFyaWFibGVGYW1pbHlOYW1lID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYXJpYWJsZSh2YWx1ZSwgaXNMYWJlbEZhbWlseU5hbWUpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhcmlhYmxlUG9zaXRpb24gPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhcmlhYmxlKHZhbHVlLCBpc0xhYmVsUG9zaXRpb24pXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhcmlhYmxlU2l6ZSA9ICh2YWx1ZTogc3RyaW5nKSA9PiBnZXRJc0FyYml0cmFyeVZhcmlhYmxlKHZhbHVlLCBpc0xhYmVsU2l6ZSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5VmFyaWFibGVJbWFnZSA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFyaWFibGUodmFsdWUsIGlzTGFiZWxJbWFnZSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5VmFyaWFibGVTaGFkb3cgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhcmlhYmxlKHZhbHVlLCBpc0xhYmVsU2hhZG93LCB0cnVlKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYXJpYWJsZVdlaWdodCA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFyaWFibGUodmFsdWUsIGlzTGFiZWxXZWlnaHQsIHRydWUpXG5cbi8vIEhlbHBlcnNcblxuY29uc3QgZ2V0SXNBcmJpdHJhcnlWYWx1ZSA9IChcbiAgICB2YWx1ZTogc3RyaW5nLFxuICAgIHRlc3RMYWJlbDogKGxhYmVsOiBzdHJpbmcpID0+IGJvb2xlYW4sXG4gICAgdGVzdFZhbHVlOiAodmFsdWU6IHN0cmluZykgPT4gYm9vbGVhbixcbikgPT4ge1xuICAgIGNvbnN0IHJlc3VsdCA9IGFyYml0cmFyeVZhbHVlUmVnZXguZXhlYyh2YWx1ZSlcblxuICAgIGlmIChyZXN1bHQpIHtcbiAgICAgICAgaWYgKHJlc3VsdFsxXSkge1xuICAgICAgICAgICAgcmV0dXJuIHRlc3RMYWJlbChyZXN1bHRbMV0pXG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gdGVzdFZhbHVlKHJlc3VsdFsyXSEpXG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlXG59XG5cbmNvbnN0IGdldElzQXJiaXRyYXJ5VmFyaWFibGUgPSAoXG4gICAgdmFsdWU6IHN0cmluZyxcbiAgICB0ZXN0TGFiZWw6IChsYWJlbDogc3RyaW5nKSA9PiBib29sZWFuLFxuICAgIHNob3VsZE1hdGNoTm9MYWJlbCA9IGZhbHNlLFxuKSA9PiB7XG4gICAgY29uc3QgcmVzdWx0ID0gYXJiaXRyYXJ5VmFyaWFibGVSZWdleC5leGVjKHZhbHVlKVxuXG4gICAgaWYgKHJlc3VsdCkge1xuICAgICAgICBpZiAocmVzdWx0WzFdKSB7XG4gICAgICAgICAgICByZXR1cm4gdGVzdExhYmVsKHJlc3VsdFsxXSlcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gc2hvdWxkTWF0Y2hOb0xhYmVsXG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlXG59XG5cbi8vIExhYmVsc1xuXG5jb25zdCBpc0xhYmVsUG9zaXRpb24gPSAobGFiZWw6IHN0cmluZykgPT4gbGFiZWwgPT09ICdwb3NpdGlvbicgfHwgbGFiZWwgPT09ICdwZXJjZW50YWdlJ1xuXG5jb25zdCBpc0xhYmVsSW1hZ2UgPSAobGFiZWw6IHN0cmluZykgPT4gbGFiZWwgPT09ICdpbWFnZScgfHwgbGFiZWwgPT09ICd1cmwnXG5cbmNvbnN0IGlzTGFiZWxTaXplID0gKGxhYmVsOiBzdHJpbmcpID0+IGxhYmVsID09PSAnbGVuZ3RoJyB8fCBsYWJlbCA9PT0gJ3NpemUnIHx8IGxhYmVsID09PSAnYmctc2l6ZSdcblxuY29uc3QgaXNMYWJlbExlbmd0aCA9IChsYWJlbDogc3RyaW5nKSA9PiBsYWJlbCA9PT0gJ2xlbmd0aCdcblxuY29uc3QgaXNMYWJlbE1hc2tQb3NpdGlvbiA9IChsYWJlbDogc3RyaW5nKSA9PiBsYWJlbCAhPT0gJ2NvbG9yJ1xuXG5jb25zdCBpc0xhYmVsTnVtYmVyID0gKGxhYmVsOiBzdHJpbmcpID0+IGxhYmVsID09PSAnbnVtYmVyJ1xuXG5jb25zdCBpc0xhYmVsRmFtaWx5TmFtZSA9IChsYWJlbDogc3RyaW5nKSA9PiBsYWJlbCA9PT0gJ2ZhbWlseS1uYW1lJ1xuXG5jb25zdCBpc0xhYmVsV2VpZ2h0ID0gKGxhYmVsOiBzdHJpbmcpID0+IGxhYmVsID09PSAnbnVtYmVyJyB8fCBsYWJlbCA9PT0gJ3dlaWdodCdcblxuY29uc3QgaXNMYWJlbFNoYWRvdyA9IChsYWJlbDogc3RyaW5nKSA9PiBsYWJlbCA9PT0gJ3NoYWRvdydcbiIsICJpbXBvcnQgeyBmcm9tVGhlbWUgfSBmcm9tICcuL2Zyb20tdGhlbWUnXG5pbXBvcnQgeyBDb25maWcsIERlZmF1bHRDbGFzc0dyb3VwSWRzLCBEZWZhdWx0VGhlbWVHcm91cElkcyB9IGZyb20gJy4vdHlwZXMnXG5pbXBvcnQge1xuICAgIGlzQW55LFxuICAgIGlzQW55Tm9uQXJiaXRyYXJ5LFxuICAgIGlzQXJiaXRyYXJ5RmFtaWx5TmFtZSxcbiAgICBpc0FyYml0cmFyeUltYWdlLFxuICAgIGlzQXJiaXRyYXJ5TGVuZ3RoLFxuICAgIGlzQXJiaXRyYXJ5TWFza1Bvc2l0aW9uLFxuICAgIGlzQXJiaXRyYXJ5TnVtYmVyLFxuICAgIGlzQXJiaXRyYXJ5UG9zaXRpb24sXG4gICAgaXNBcmJpdHJhcnlTaGFkb3csXG4gICAgaXNBcmJpdHJhcnlTaXplLFxuICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICBpc0FyYml0cmFyeVZhcmlhYmxlRmFtaWx5TmFtZSxcbiAgICBpc0FyYml0cmFyeVZhcmlhYmxlSW1hZ2UsXG4gICAgaXNBcmJpdHJhcnlWYXJpYWJsZUxlbmd0aCxcbiAgICBpc0FyYml0cmFyeVZhcmlhYmxlTWFza1Bvc2l0aW9uLFxuICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVQb3NpdGlvbixcbiAgICBpc0FyYml0cmFyeVZhcmlhYmxlU2hhZG93LFxuICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVTaXplLFxuICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVXZWlnaHQsXG4gICAgaXNBcmJpdHJhcnlXZWlnaHQsXG4gICAgaXNGcmFjdGlvbixcbiAgICBpc0ludGVnZXIsXG4gICAgaXNOYW1lZENvbnRhaW5lclF1ZXJ5LFxuICAgIGlzTnVtYmVyLFxuICAgIGlzUGVyY2VudCxcbiAgICBpc1RzaGlydFNpemUsXG59IGZyb20gJy4vdmFsaWRhdG9ycydcblxuZXhwb3J0IGNvbnN0IGdldERlZmF1bHRDb25maWcgPSAoKSA9PiB7XG4gICAgLyoqXG4gICAgICogVGhlbWUgZ2V0dGVycyBmb3IgdGhlbWUgdmFyaWFibGUgbmFtZXNwYWNlc1xuICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90aGVtZSN0aGVtZS12YXJpYWJsZS1uYW1lc3BhY2VzXG4gICAgICovXG4gICAgLyoqKi9cblxuICAgIGNvbnN0IHRoZW1lQ29sb3IgPSBmcm9tVGhlbWUoJ2NvbG9yJylcbiAgICBjb25zdCB0aGVtZUZvbnQgPSBmcm9tVGhlbWUoJ2ZvbnQnKVxuICAgIGNvbnN0IHRoZW1lVGV4dCA9IGZyb21UaGVtZSgndGV4dCcpXG4gICAgY29uc3QgdGhlbWVGb250V2VpZ2h0ID0gZnJvbVRoZW1lKCdmb250LXdlaWdodCcpXG4gICAgY29uc3QgdGhlbWVUcmFja2luZyA9IGZyb21UaGVtZSgndHJhY2tpbmcnKVxuICAgIGNvbnN0IHRoZW1lTGVhZGluZyA9IGZyb21UaGVtZSgnbGVhZGluZycpXG4gICAgY29uc3QgdGhlbWVCcmVha3BvaW50ID0gZnJvbVRoZW1lKCdicmVha3BvaW50JylcbiAgICBjb25zdCB0aGVtZUNvbnRhaW5lciA9IGZyb21UaGVtZSgnY29udGFpbmVyJylcbiAgICBjb25zdCB0aGVtZVNwYWNpbmcgPSBmcm9tVGhlbWUoJ3NwYWNpbmcnKVxuICAgIGNvbnN0IHRoZW1lUmFkaXVzID0gZnJvbVRoZW1lKCdyYWRpdXMnKVxuICAgIGNvbnN0IHRoZW1lU2hhZG93ID0gZnJvbVRoZW1lKCdzaGFkb3cnKVxuICAgIGNvbnN0IHRoZW1lSW5zZXRTaGFkb3cgPSBmcm9tVGhlbWUoJ2luc2V0LXNoYWRvdycpXG4gICAgY29uc3QgdGhlbWVUZXh0U2hhZG93ID0gZnJvbVRoZW1lKCd0ZXh0LXNoYWRvdycpXG4gICAgY29uc3QgdGhlbWVEcm9wU2hhZG93ID0gZnJvbVRoZW1lKCdkcm9wLXNoYWRvdycpXG4gICAgY29uc3QgdGhlbWVCbHVyID0gZnJvbVRoZW1lKCdibHVyJylcbiAgICBjb25zdCB0aGVtZVBlcnNwZWN0aXZlID0gZnJvbVRoZW1lKCdwZXJzcGVjdGl2ZScpXG4gICAgY29uc3QgdGhlbWVBc3BlY3QgPSBmcm9tVGhlbWUoJ2FzcGVjdCcpXG4gICAgY29uc3QgdGhlbWVFYXNlID0gZnJvbVRoZW1lKCdlYXNlJylcbiAgICBjb25zdCB0aGVtZUFuaW1hdGUgPSBmcm9tVGhlbWUoJ2FuaW1hdGUnKVxuXG4gICAgLyoqXG4gICAgICogSGVscGVycyB0byBhdm9pZCByZXBlYXRpbmcgdGhlIHNhbWUgc2NhbGVzXG4gICAgICpcbiAgICAgKiBXZSB1c2UgZnVuY3Rpb25zIHRoYXQgY3JlYXRlIGEgbmV3IGFycmF5IGV2ZXJ5IHRpbWUgdGhleSdyZSBjYWxsZWQgaW5zdGVhZCBvZiBzdGF0aWMgYXJyYXlzLlxuICAgICAqIFRoaXMgZW5zdXJlcyB0aGF0IHVzZXJzIHdobyBtb2RpZnkgYW55IHNjYWxlIGJ5IG11dGF0aW5nIHRoZSBhcnJheSAoZS5nLiB3aXRoIGBhcnJheS5wdXNoKGVsZW1lbnQpYCkgZG9uJ3QgYWNjaWRlbnRhbGx5IG11dGF0ZSBhcnJheXMgaW4gb3RoZXIgcGFydHMgb2YgdGhlIGNvbmZpZy5cbiAgICAgKi9cbiAgICAvKioqL1xuXG4gICAgY29uc3Qgc2NhbGVCcmVhayA9ICgpID0+XG4gICAgICAgIFsnYXV0bycsICdhdm9pZCcsICdhbGwnLCAnYXZvaWQtcGFnZScsICdwYWdlJywgJ2xlZnQnLCAncmlnaHQnLCAnY29sdW1uJ10gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVBvc2l0aW9uID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgJ2NlbnRlcicsXG4gICAgICAgICAgICAndG9wJyxcbiAgICAgICAgICAgICdib3R0b20nLFxuICAgICAgICAgICAgJ2xlZnQnLFxuICAgICAgICAgICAgJ3JpZ2h0JyxcbiAgICAgICAgICAgICd0b3AtbGVmdCcsXG4gICAgICAgICAgICAvLyBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4xLjAsIHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTczNzhcbiAgICAgICAgICAgICdsZWZ0LXRvcCcsXG4gICAgICAgICAgICAndG9wLXJpZ2h0JyxcbiAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjEuMCwgc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xNzM3OFxuICAgICAgICAgICAgJ3JpZ2h0LXRvcCcsXG4gICAgICAgICAgICAnYm90dG9tLXJpZ2h0JyxcbiAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjEuMCwgc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xNzM3OFxuICAgICAgICAgICAgJ3JpZ2h0LWJvdHRvbScsXG4gICAgICAgICAgICAnYm90dG9tLWxlZnQnLFxuICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMS4wLCBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzE3Mzc4XG4gICAgICAgICAgICAnbGVmdC1ib3R0b20nLFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVQb3NpdGlvbldpdGhBcmJpdHJhcnkgPSAoKSA9PlxuICAgICAgICBbLi4uc2NhbGVQb3NpdGlvbigpLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlT3ZlcmZsb3cgPSAoKSA9PiBbJ2F1dG8nLCAnaGlkZGVuJywgJ2NsaXAnLCAndmlzaWJsZScsICdzY3JvbGwnXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlT3ZlcnNjcm9sbCA9ICgpID0+IFsnYXV0bycsICdjb250YWluJywgJ25vbmUnXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nID0gKCkgPT5cbiAgICAgICAgW2lzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWUsIHRoZW1lU3BhY2luZ10gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUluc2V0ID0gKCkgPT4gW2lzRnJhY3Rpb24sICdmdWxsJywgJ2F1dG8nLCAuLi5zY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlR3JpZFRlbXBsYXRlQ29sc1Jvd3MgPSAoKSA9PlxuICAgICAgICBbaXNJbnRlZ2VyLCAnbm9uZScsICdzdWJncmlkJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUdyaWRDb2xSb3dTdGFydEFuZEVuZCA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgICdhdXRvJyxcbiAgICAgICAgICAgIHsgc3BhbjogWydmdWxsJywgaXNJbnRlZ2VyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgaXNJbnRlZ2VyLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUdyaWRDb2xSb3dTdGFydE9yRW5kID0gKCkgPT5cbiAgICAgICAgW2lzSW50ZWdlciwgJ2F1dG8nLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlR3JpZEF1dG9Db2xzUm93cyA9ICgpID0+XG4gICAgICAgIFsnYXV0bycsICdtaW4nLCAnbWF4JywgJ2ZyJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVBbGlnblByaW1hcnlBeGlzID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgJ3N0YXJ0JyxcbiAgICAgICAgICAgICdlbmQnLFxuICAgICAgICAgICAgJ2NlbnRlcicsXG4gICAgICAgICAgICAnYmV0d2VlbicsXG4gICAgICAgICAgICAnYXJvdW5kJyxcbiAgICAgICAgICAgICdldmVubHknLFxuICAgICAgICAgICAgJ3N0cmV0Y2gnLFxuICAgICAgICAgICAgJ2Jhc2VsaW5lJyxcbiAgICAgICAgICAgICdjZW50ZXItc2FmZScsXG4gICAgICAgICAgICAnZW5kLXNhZmUnLFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVBbGlnblNlY29uZGFyeUF4aXMgPSAoKSA9PlxuICAgICAgICBbJ3N0YXJ0JywgJ2VuZCcsICdjZW50ZXInLCAnc3RyZXRjaCcsICdjZW50ZXItc2FmZScsICdlbmQtc2FmZSddIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVNYXJnaW4gPSAoKSA9PiBbJ2F1dG8nLCAuLi5zY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlU2l6aW5nID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgaXNGcmFjdGlvbixcbiAgICAgICAgICAgICdhdXRvJyxcbiAgICAgICAgICAgICdmdWxsJyxcbiAgICAgICAgICAgICdkdncnLFxuICAgICAgICAgICAgJ2R2aCcsXG4gICAgICAgICAgICAnbHZ3JyxcbiAgICAgICAgICAgICdsdmgnLFxuICAgICAgICAgICAgJ3N2dycsXG4gICAgICAgICAgICAnc3ZoJyxcbiAgICAgICAgICAgICdtaW4nLFxuICAgICAgICAgICAgJ21heCcsXG4gICAgICAgICAgICAnZml0JyxcbiAgICAgICAgICAgIC4uLnNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCksXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVNpemluZ0lubGluZSA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgIHRoZW1lQ29udGFpbmVyLFxuICAgICAgICAgICAgaXNGcmFjdGlvbixcbiAgICAgICAgICAgICdzY3JlZW4nLFxuICAgICAgICAgICAgJ2Z1bGwnLFxuICAgICAgICAgICAgJ2R2dycsXG4gICAgICAgICAgICAnbHZ3JyxcbiAgICAgICAgICAgICdzdncnLFxuICAgICAgICAgICAgJ21pbicsXG4gICAgICAgICAgICAnbWF4JyxcbiAgICAgICAgICAgICdmaXQnLFxuICAgICAgICAgICAgLi4uc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlU2l6aW5nQmxvY2sgPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICBpc0ZyYWN0aW9uLFxuICAgICAgICAgICAgJ3NjcmVlbicsXG4gICAgICAgICAgICAnZnVsbCcsXG4gICAgICAgICAgICAnbGgnLFxuICAgICAgICAgICAgJ2R2aCcsXG4gICAgICAgICAgICAnbHZoJyxcbiAgICAgICAgICAgICdzdmgnLFxuICAgICAgICAgICAgJ21pbicsXG4gICAgICAgICAgICAnbWF4JyxcbiAgICAgICAgICAgICdmaXQnLFxuICAgICAgICAgICAgLi4uc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlQ29sb3IgPSAoKSA9PiBbdGhlbWVDb2xvciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUJnUG9zaXRpb24gPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICAuLi5zY2FsZVBvc2l0aW9uKCksXG4gICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlUG9zaXRpb24sXG4gICAgICAgICAgICBpc0FyYml0cmFyeVBvc2l0aW9uLFxuICAgICAgICAgICAgeyBwb3NpdGlvbjogW2lzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUJnUmVwZWF0ID0gKCkgPT4gWyduby1yZXBlYXQnLCB7IHJlcGVhdDogWycnLCAneCcsICd5JywgJ3NwYWNlJywgJ3JvdW5kJ10gfV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUJnU2l6ZSA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgICdhdXRvJyxcbiAgICAgICAgICAgICdjb3ZlcicsXG4gICAgICAgICAgICAnY29udGFpbicsXG4gICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlU2l6ZSxcbiAgICAgICAgICAgIGlzQXJiaXRyYXJ5U2l6ZSxcbiAgICAgICAgICAgIHsgc2l6ZTogW2lzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUdyYWRpZW50U3RvcFBvc2l0aW9uID0gKCkgPT5cbiAgICAgICAgW2lzUGVyY2VudCwgaXNBcmJpdHJhcnlWYXJpYWJsZUxlbmd0aCwgaXNBcmJpdHJhcnlMZW5ndGhdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVSYWRpdXMgPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICAvLyBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjBcbiAgICAgICAgICAgICcnLFxuICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgJ2Z1bGwnLFxuICAgICAgICAgICAgdGhlbWVSYWRpdXMsXG4gICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlQm9yZGVyV2lkdGggPSAoKSA9PlxuICAgICAgICBbJycsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlTGVuZ3RoLCBpc0FyYml0cmFyeUxlbmd0aF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUxpbmVTdHlsZSA9ICgpID0+IFsnc29saWQnLCAnZGFzaGVkJywgJ2RvdHRlZCcsICdkb3VibGUnXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlQmxlbmRNb2RlID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgJ25vcm1hbCcsXG4gICAgICAgICAgICAnbXVsdGlwbHknLFxuICAgICAgICAgICAgJ3NjcmVlbicsXG4gICAgICAgICAgICAnb3ZlcmxheScsXG4gICAgICAgICAgICAnZGFya2VuJyxcbiAgICAgICAgICAgICdsaWdodGVuJyxcbiAgICAgICAgICAgICdjb2xvci1kb2RnZScsXG4gICAgICAgICAgICAnY29sb3ItYnVybicsXG4gICAgICAgICAgICAnaGFyZC1saWdodCcsXG4gICAgICAgICAgICAnc29mdC1saWdodCcsXG4gICAgICAgICAgICAnZGlmZmVyZW5jZScsXG4gICAgICAgICAgICAnZXhjbHVzaW9uJyxcbiAgICAgICAgICAgICdodWUnLFxuICAgICAgICAgICAgJ3NhdHVyYXRpb24nLFxuICAgICAgICAgICAgJ2NvbG9yJyxcbiAgICAgICAgICAgICdsdW1pbm9zaXR5JyxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlTWFza0ltYWdlUG9zaXRpb24gPSAoKSA9PlxuICAgICAgICBbaXNOdW1iZXIsIGlzUGVyY2VudCwgaXNBcmJpdHJhcnlWYXJpYWJsZU1hc2tQb3NpdGlvbiwgaXNBcmJpdHJhcnlNYXNrUG9zaXRpb25dIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVCbHVyID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wXG4gICAgICAgICAgICAnJyxcbiAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgIHRoZW1lQmx1cixcbiAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVSb3RhdGUgPSAoKSA9PiBbJ25vbmUnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVNjYWxlID0gKCkgPT4gWydub25lJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVTa2V3ID0gKCkgPT4gW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlVHJhbnNsYXRlID0gKCkgPT4gW2lzRnJhY3Rpb24sICdmdWxsJywgLi4uc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKV0gYXMgY29uc3RcblxuICAgIHJldHVybiB7XG4gICAgICAgIGNhY2hlU2l6ZTogNTAwLFxuICAgICAgICB0aGVtZToge1xuICAgICAgICAgICAgYW5pbWF0ZTogWydzcGluJywgJ3BpbmcnLCAncHVsc2UnLCAnYm91bmNlJ10sXG4gICAgICAgICAgICBhc3BlY3Q6IFsndmlkZW8nXSxcbiAgICAgICAgICAgIGJsdXI6IFtpc1RzaGlydFNpemVdLFxuICAgICAgICAgICAgYnJlYWtwb2ludDogW2lzVHNoaXJ0U2l6ZV0sXG4gICAgICAgICAgICBjb2xvcjogW2lzQW55XSxcbiAgICAgICAgICAgIGNvbnRhaW5lcjogW2lzVHNoaXJ0U2l6ZV0sXG4gICAgICAgICAgICAnZHJvcC1zaGFkb3cnOiBbaXNUc2hpcnRTaXplXSxcbiAgICAgICAgICAgIGVhc2U6IFsnaW4nLCAnb3V0JywgJ2luLW91dCddLFxuICAgICAgICAgICAgZm9udDogW2lzQW55Tm9uQXJiaXRyYXJ5XSxcbiAgICAgICAgICAgICdmb250LXdlaWdodCc6IFtcbiAgICAgICAgICAgICAgICAndGhpbicsXG4gICAgICAgICAgICAgICAgJ2V4dHJhbGlnaHQnLFxuICAgICAgICAgICAgICAgICdsaWdodCcsXG4gICAgICAgICAgICAgICAgJ25vcm1hbCcsXG4gICAgICAgICAgICAgICAgJ21lZGl1bScsXG4gICAgICAgICAgICAgICAgJ3NlbWlib2xkJyxcbiAgICAgICAgICAgICAgICAnYm9sZCcsXG4gICAgICAgICAgICAgICAgJ2V4dHJhYm9sZCcsXG4gICAgICAgICAgICAgICAgJ2JsYWNrJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnaW5zZXQtc2hhZG93JzogW2lzVHNoaXJ0U2l6ZV0sXG4gICAgICAgICAgICBsZWFkaW5nOiBbJ25vbmUnLCAndGlnaHQnLCAnc251ZycsICdub3JtYWwnLCAncmVsYXhlZCcsICdsb29zZSddLFxuICAgICAgICAgICAgcGVyc3BlY3RpdmU6IFsnZHJhbWF0aWMnLCAnbmVhcicsICdub3JtYWwnLCAnbWlkcmFuZ2UnLCAnZGlzdGFudCcsICdub25lJ10sXG4gICAgICAgICAgICByYWRpdXM6IFtpc1RzaGlydFNpemVdLFxuICAgICAgICAgICAgc2hhZG93OiBbaXNUc2hpcnRTaXplXSxcbiAgICAgICAgICAgIHNwYWNpbmc6IFsncHgnLCBpc051bWJlcl0sXG4gICAgICAgICAgICB0ZXh0OiBbaXNUc2hpcnRTaXplXSxcbiAgICAgICAgICAgICd0ZXh0LXNoYWRvdyc6IFtpc1RzaGlydFNpemVdLFxuICAgICAgICAgICAgdHJhY2tpbmc6IFsndGlnaHRlcicsICd0aWdodCcsICdub3JtYWwnLCAnd2lkZScsICd3aWRlcicsICd3aWRlc3QnXSxcbiAgICAgICAgfSxcbiAgICAgICAgY2xhc3NHcm91cHM6IHtcbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gTGF5b3V0IC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBBc3BlY3QgUmF0aW9cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9hc3BlY3QtcmF0aW9cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYXNwZWN0OiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBhc3BlY3Q6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICdhdXRvJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdzcXVhcmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNGcmFjdGlvbixcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVBc3BlY3QsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbnRhaW5lclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2NvbnRhaW5lclxuICAgICAgICAgICAgICogQGRlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBjb250YWluZXI6IFsnY29udGFpbmVyJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbnRhaW5lciBUeXBlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcmVzcG9uc2l2ZS1kZXNpZ24jY29udGFpbmVyLXF1ZXJpZXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2NvbnRhaW5lci10eXBlJzogW1xuICAgICAgICAgICAgICAgIHsgJ0Bjb250YWluZXInOiBbJycsICdub3JtYWwnLCAnc2l6ZScsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb250YWluZXIgTmFtZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Jlc3BvbnNpdmUtZGVzaWduI25hbWVkLWNvbnRhaW5lcnNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2NvbnRhaW5lci1uYW1lZCc6IFtpc05hbWVkQ29udGFpbmVyUXVlcnldLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb2x1bW5zXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvY29sdW1uc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBjb2x1bW5zOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBjb2x1bW5zOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBpc051bWJlcixcbiAgICAgICAgICAgICAgICAgICAgICAgICdhdXRvJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVDb250YWluZXIsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJyZWFrIEFmdGVyXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYnJlYWstYWZ0ZXJcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JyZWFrLWFmdGVyJzogW3sgJ2JyZWFrLWFmdGVyJzogc2NhbGVCcmVhaygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCcmVhayBCZWZvcmVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9icmVhay1iZWZvcmVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JyZWFrLWJlZm9yZSc6IFt7ICdicmVhay1iZWZvcmUnOiBzY2FsZUJyZWFrKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJyZWFrIEluc2lkZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JyZWFrLWluc2lkZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYnJlYWstaW5zaWRlJzogW3sgJ2JyZWFrLWluc2lkZSc6IFsnYXV0bycsICdhdm9pZCcsICdhdm9pZC1wYWdlJywgJ2F2b2lkLWNvbHVtbiddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3ggRGVjb3JhdGlvbiBCcmVha1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JveC1kZWNvcmF0aW9uLWJyZWFrXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3gtZGVjb3JhdGlvbic6IFt7ICdib3gtZGVjb3JhdGlvbic6IFsnc2xpY2UnLCAnY2xvbmUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm94IFNpemluZ1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JveC1zaXppbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYm94OiBbeyBib3g6IFsnYm9yZGVyJywgJ2NvbnRlbnQnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRGlzcGxheVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2Rpc3BsYXlcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZGlzcGxheTogW1xuICAgICAgICAgICAgICAgICdibG9jaycsXG4gICAgICAgICAgICAgICAgJ2lubGluZS1ibG9jaycsXG4gICAgICAgICAgICAgICAgJ2lubGluZScsXG4gICAgICAgICAgICAgICAgJ2ZsZXgnLFxuICAgICAgICAgICAgICAgICdpbmxpbmUtZmxleCcsXG4gICAgICAgICAgICAgICAgJ3RhYmxlJyxcbiAgICAgICAgICAgICAgICAnaW5saW5lLXRhYmxlJyxcbiAgICAgICAgICAgICAgICAndGFibGUtY2FwdGlvbicsXG4gICAgICAgICAgICAgICAgJ3RhYmxlLWNlbGwnLFxuICAgICAgICAgICAgICAgICd0YWJsZS1jb2x1bW4nLFxuICAgICAgICAgICAgICAgICd0YWJsZS1jb2x1bW4tZ3JvdXAnLFxuICAgICAgICAgICAgICAgICd0YWJsZS1mb290ZXItZ3JvdXAnLFxuICAgICAgICAgICAgICAgICd0YWJsZS1oZWFkZXItZ3JvdXAnLFxuICAgICAgICAgICAgICAgICd0YWJsZS1yb3ctZ3JvdXAnLFxuICAgICAgICAgICAgICAgICd0YWJsZS1yb3cnLFxuICAgICAgICAgICAgICAgICdmbG93LXJvb3QnLFxuICAgICAgICAgICAgICAgICdncmlkJyxcbiAgICAgICAgICAgICAgICAnaW5saW5lLWdyaWQnLFxuICAgICAgICAgICAgICAgICdjb250ZW50cycsXG4gICAgICAgICAgICAgICAgJ2xpc3QtaXRlbScsXG4gICAgICAgICAgICAgICAgJ2hpZGRlbicsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JlZW4gUmVhZGVyIE9ubHlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9kaXNwbGF5I3NjcmVlbi1yZWFkZXItb25seVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBzcjogWydzci1vbmx5J10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE5vdCBTY3JlZW4gUmVhZGVyIE9ubHlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9kaXNwbGF5I3NjcmVlbi1yZWFkZXItb25seVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbm90LXNyJzogWydub3Qtc3Itb25seSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGbG9hdHNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mbG9hdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBmbG9hdDogW3sgZmxvYXQ6IFsncmlnaHQnLCAnbGVmdCcsICdub25lJywgJ3N0YXJ0JywgJ2VuZCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDbGVhclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2NsZWFyXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGNsZWFyOiBbeyBjbGVhcjogWydsZWZ0JywgJ3JpZ2h0JywgJ2JvdGgnLCAnbm9uZScsICdzdGFydCcsICdlbmQnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSXNvbGF0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvaXNvbGF0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGlzb2xhdGlvbjogWydpc29sYXRlJywgJ2lzb2xhdGlvbi1hdXRvJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbnRhaW5cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzEyOTkzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGNvbnRhaW46IFtcbiAgICAgICAgICAgICAgICB7IGNvbnRhaW46IFsnbm9uZScsICdjb250ZW50JywgJ3N0cmljdCcsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb250YWluIFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzEyOTkzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb250YWluLXNpemUnOiBbeyBjb250YWluOiBbJ3NpemUnLCAnaW5saW5lLXNpemUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udGFpbiBMYXlvdXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzEyOTkzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb250YWluLWxheW91dCc6IFsnY29udGFpbi1sYXlvdXQnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udGFpbiBQYWludFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTI5OTNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2NvbnRhaW4tcGFpbnQnOiBbJ2NvbnRhaW4tcGFpbnQnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udGFpbiBTdHlsZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTI5OTNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2NvbnRhaW4tc3R5bGUnOiBbJ2NvbnRhaW4tc3R5bGUnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT2JqZWN0IEZpdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL29iamVjdC1maXRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ29iamVjdC1maXQnOiBbeyBvYmplY3Q6IFsnY29udGFpbicsICdjb3ZlcicsICdmaWxsJywgJ25vbmUnLCAnc2NhbGUtZG93biddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPYmplY3QgUG9zaXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vYmplY3QtcG9zaXRpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ29iamVjdC1wb3NpdGlvbic6IFt7IG9iamVjdDogc2NhbGVQb3NpdGlvbldpdGhBcmJpdHJhcnkoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3ZlcmZsb3dcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vdmVyZmxvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBvdmVyZmxvdzogW3sgb3ZlcmZsb3c6IHNjYWxlT3ZlcmZsb3coKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3ZlcmZsb3cgWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL292ZXJmbG93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdvdmVyZmxvdy14JzogW3sgJ292ZXJmbG93LXgnOiBzY2FsZU92ZXJmbG93KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE92ZXJmbG93IFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vdmVyZmxvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnb3ZlcmZsb3cteSc6IFt7ICdvdmVyZmxvdy15Jzogc2NhbGVPdmVyZmxvdygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPdmVyc2Nyb2xsIEJlaGF2aW9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3ZlcnNjcm9sbC1iZWhhdmlvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBvdmVyc2Nyb2xsOiBbeyBvdmVyc2Nyb2xsOiBzY2FsZU92ZXJzY3JvbGwoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3ZlcnNjcm9sbCBCZWhhdmlvciBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3ZlcnNjcm9sbC1iZWhhdmlvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnb3ZlcnNjcm9sbC14JzogW3sgJ292ZXJzY3JvbGwteCc6IHNjYWxlT3ZlcnNjcm9sbCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPdmVyc2Nyb2xsIEJlaGF2aW9yIFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vdmVyc2Nyb2xsLWJlaGF2aW9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdvdmVyc2Nyb2xsLXknOiBbeyAnb3ZlcnNjcm9sbC15Jzogc2NhbGVPdmVyc2Nyb2xsKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBvc2l0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcG9zaXRpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcG9zaXRpb246IFsnc3RhdGljJywgJ2ZpeGVkJywgJ2Fic29sdXRlJywgJ3JlbGF0aXZlJywgJ3N0aWNreSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBpbnNldDogW3sgaW5zZXQ6IHNjYWxlSW5zZXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgSW5saW5lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbnNldC14JzogW3sgJ2luc2V0LXgnOiBzY2FsZUluc2V0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluc2V0IEJsb2NrXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbnNldC15JzogW3sgJ2luc2V0LXknOiBzY2FsZUluc2V0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluc2V0IElubGluZSBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICogQHRvZG8gY2xhc3MgZ3JvdXAgd2lsbCBiZSByZW5hbWVkIHRvIGBpbnNldC1zYCBpbiBuZXh0IG1ham9yIHJlbGVhc2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc3RhcnQ6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICdpbnNldC1zJzogc2NhbGVJbnNldCgpLFxuICAgICAgICAgICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAgICAgICAgICogQGRlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjIuMCBpbiBmYXZvciBvZiBgaW5zZXQtcy0qYCB1dGlsaXRpZXMuXG4gICAgICAgICAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzE5NjEzXG4gICAgICAgICAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgICAgICAgICBzdGFydDogc2NhbGVJbnNldCgpLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBJbmxpbmUgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKiBAdG9kbyBjbGFzcyBncm91cCB3aWxsIGJlIHJlbmFtZWQgdG8gYGluc2V0LWVgIGluIG5leHQgbWFqb3IgcmVsZWFzZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBlbmQ6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICdpbnNldC1lJzogc2NhbGVJbnNldCgpLFxuICAgICAgICAgICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAgICAgICAgICogQGRlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjIuMCBpbiBmYXZvciBvZiBgaW5zZXQtZS0qYCB1dGlsaXRpZXMuXG4gICAgICAgICAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzE5NjEzXG4gICAgICAgICAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgICAgICAgICBlbmQ6IHNjYWxlSW5zZXQoKSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgQmxvY2sgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2luc2V0LWJzJzogW3sgJ2luc2V0LWJzJzogc2NhbGVJbnNldCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBCbG9jayBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2luc2V0LWJlJzogW3sgJ2luc2V0LWJlJzogc2NhbGVJbnNldCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUb3BcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgdG9wOiBbeyB0b3A6IHNjYWxlSW5zZXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcmlnaHQ6IFt7IHJpZ2h0OiBzY2FsZUluc2V0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvdHRvbVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBib3R0b206IFt7IGJvdHRvbTogc2NhbGVJbnNldCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGxlZnQ6IFt7IGxlZnQ6IHNjYWxlSW5zZXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVmlzaWJpbGl0eVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Zpc2liaWxpdHlcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgdmlzaWJpbGl0eTogWyd2aXNpYmxlJywgJ2ludmlzaWJsZScsICdjb2xsYXBzZSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBaLUluZGV4XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvei1pbmRleFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB6OiBbeyB6OiBbaXNJbnRlZ2VyLCAnYXV0bycsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBGbGV4Ym94IGFuZCBHcmlkIC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmxleCBCYXNpc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZsZXgtYmFzaXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYmFzaXM6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGJhc2lzOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0ZyYWN0aW9uLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2Z1bGwnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2F1dG8nLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVDb250YWluZXIsXG4gICAgICAgICAgICAgICAgICAgICAgICAuLi5zY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGbGV4IERpcmVjdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZsZXgtZGlyZWN0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmbGV4LWRpcmVjdGlvbic6IFt7IGZsZXg6IFsncm93JywgJ3Jvdy1yZXZlcnNlJywgJ2NvbCcsICdjb2wtcmV2ZXJzZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGbGV4IFdyYXBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mbGV4LXdyYXBcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2ZsZXgtd3JhcCc6IFt7IGZsZXg6IFsnbm93cmFwJywgJ3dyYXAnLCAnd3JhcC1yZXZlcnNlJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZsZXhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mbGV4XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGZsZXg6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGZsZXg6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzTnVtYmVyLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNGcmFjdGlvbixcbiAgICAgICAgICAgICAgICAgICAgICAgICdhdXRvJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdpbml0aWFsJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGbGV4IEdyb3dcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mbGV4LWdyb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZ3JvdzogW3sgZ3JvdzogWycnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZsZXggU2hyaW5rXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmxleC1zaHJpbmtcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc2hyaW5rOiBbeyBzaHJpbms6IFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPcmRlclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL29yZGVyXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG9yZGVyOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBvcmRlcjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgaXNJbnRlZ2VyLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2ZpcnN0JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdsYXN0JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIFRlbXBsYXRlIENvbHVtbnNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmlkLXRlbXBsYXRlLWNvbHVtbnNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dyaWQtY29scyc6IFt7ICdncmlkLWNvbHMnOiBzY2FsZUdyaWRUZW1wbGF0ZUNvbHNSb3dzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgQ29sdW1uIFN0YXJ0IC8gRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC1jb2x1bW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2NvbC1zdGFydC1lbmQnOiBbeyBjb2w6IHNjYWxlR3JpZENvbFJvd1N0YXJ0QW5kRW5kKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgQ29sdW1uIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC1jb2x1bW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2NvbC1zdGFydCc6IFt7ICdjb2wtc3RhcnQnOiBzY2FsZUdyaWRDb2xSb3dTdGFydE9yRW5kKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgQ29sdW1uIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtY29sdW1uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb2wtZW5kJzogW3sgJ2NvbC1lbmQnOiBzY2FsZUdyaWRDb2xSb3dTdGFydE9yRW5kKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgVGVtcGxhdGUgUm93c1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtdGVtcGxhdGUtcm93c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ3JpZC1yb3dzJzogW3sgJ2dyaWQtcm93cyc6IHNjYWxlR3JpZFRlbXBsYXRlQ29sc1Jvd3MoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JpZCBSb3cgU3RhcnQgLyBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmlkLXJvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm93LXN0YXJ0LWVuZCc6IFt7IHJvdzogc2NhbGVHcmlkQ29sUm93U3RhcnRBbmRFbmQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JpZCBSb3cgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmlkLXJvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm93LXN0YXJ0JzogW3sgJ3Jvdy1zdGFydCc6IHNjYWxlR3JpZENvbFJvd1N0YXJ0T3JFbmQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JpZCBSb3cgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC1yb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Jvdy1lbmQnOiBbeyAncm93LWVuZCc6IHNjYWxlR3JpZENvbFJvd1N0YXJ0T3JFbmQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JpZCBBdXRvIEZsb3dcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmlkLWF1dG8tZmxvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ3JpZC1mbG93JzogW3sgJ2dyaWQtZmxvdyc6IFsncm93JywgJ2NvbCcsICdkZW5zZScsICdyb3ctZGVuc2UnLCAnY29sLWRlbnNlJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgQXV0byBDb2x1bW5zXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC1hdXRvLWNvbHVtbnNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2F1dG8tY29scyc6IFt7ICdhdXRvLWNvbHMnOiBzY2FsZUdyaWRBdXRvQ29sc1Jvd3MoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JpZCBBdXRvIFJvd3NcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmlkLWF1dG8tcm93c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYXV0by1yb3dzJzogW3sgJ2F1dG8tcm93cyc6IHNjYWxlR3JpZEF1dG9Db2xzUm93cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHYXBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9nYXBcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZ2FwOiBbeyBnYXA6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdhcCBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ2FwXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdnYXAteCc6IFt7ICdnYXAteCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdhcCBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ2FwXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdnYXAteSc6IFt7ICdnYXAteSc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEp1c3RpZnkgQ29udGVudFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2p1c3RpZnktY29udGVudFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnanVzdGlmeS1jb250ZW50JzogW3sganVzdGlmeTogWy4uLnNjYWxlQWxpZ25QcmltYXJ5QXhpcygpLCAnbm9ybWFsJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEp1c3RpZnkgSXRlbXNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9qdXN0aWZ5LWl0ZW1zXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdqdXN0aWZ5LWl0ZW1zJzogW3sgJ2p1c3RpZnktaXRlbXMnOiBbLi4uc2NhbGVBbGlnblNlY29uZGFyeUF4aXMoKSwgJ25vcm1hbCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBKdXN0aWZ5IFNlbGZcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9qdXN0aWZ5LXNlbGZcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2p1c3RpZnktc2VsZic6IFt7ICdqdXN0aWZ5LXNlbGYnOiBbJ2F1dG8nLCAuLi5zY2FsZUFsaWduU2Vjb25kYXJ5QXhpcygpXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQWxpZ24gQ29udGVudFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2FsaWduLWNvbnRlbnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2FsaWduLWNvbnRlbnQnOiBbeyBjb250ZW50OiBbJ25vcm1hbCcsIC4uLnNjYWxlQWxpZ25QcmltYXJ5QXhpcygpXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQWxpZ24gSXRlbXNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9hbGlnbi1pdGVtc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYWxpZ24taXRlbXMnOiBbeyBpdGVtczogWy4uLnNjYWxlQWxpZ25TZWNvbmRhcnlBeGlzKCksIHsgYmFzZWxpbmU6IFsnJywgJ2xhc3QnXSB9XSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQWxpZ24gU2VsZlxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2FsaWduLXNlbGZcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2FsaWduLXNlbGYnOiBbXG4gICAgICAgICAgICAgICAgeyBzZWxmOiBbJ2F1dG8nLCAuLi5zY2FsZUFsaWduU2Vjb25kYXJ5QXhpcygpLCB7IGJhc2VsaW5lOiBbJycsICdsYXN0J10gfV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBsYWNlIENvbnRlbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wbGFjZS1jb250ZW50XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdwbGFjZS1jb250ZW50JzogW3sgJ3BsYWNlLWNvbnRlbnQnOiBzY2FsZUFsaWduUHJpbWFyeUF4aXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGxhY2UgSXRlbXNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wbGFjZS1pdGVtc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncGxhY2UtaXRlbXMnOiBbeyAncGxhY2UtaXRlbXMnOiBbLi4uc2NhbGVBbGlnblNlY29uZGFyeUF4aXMoKSwgJ2Jhc2VsaW5lJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBsYWNlIFNlbGZcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wbGFjZS1zZWxmXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdwbGFjZS1zZWxmJzogW3sgJ3BsYWNlLXNlbGYnOiBbJ2F1dG8nLCAuLi5zY2FsZUFsaWduU2Vjb25kYXJ5QXhpcygpXSB9XSxcbiAgICAgICAgICAgIC8vIFNwYWNpbmdcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZ1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcDogW3sgcDogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBJbmxpbmVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHB4OiBbeyBweDogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBCbG9ja1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcHk6IFt7IHB5OiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQYWRkaW5nIElubGluZSBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcHM6IFt7IHBzOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQYWRkaW5nIElubGluZSBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHBlOiBbeyBwZTogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBCbG9jayBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcGJzOiBbeyBwYnM6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgQmxvY2sgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwYmU6IFt7IHBiZTogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBUb3BcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHB0OiBbeyBwdDogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBSaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcHI6IFt7IHByOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQYWRkaW5nIEJvdHRvbVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcGI6IFt7IHBiOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQYWRkaW5nIExlZnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHBsOiBbeyBwbDogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG06IFt7IG06IHNjYWxlTWFyZ2luKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpbiBJbmxpbmVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgbXg6IFt7IG14OiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW4gQmxvY2tcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgbXk6IFt7IG15OiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW4gSW5saW5lIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG1zOiBbeyBtczogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIElubGluZSBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgbWU6IFt7IG1lOiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW4gQmxvY2sgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgbWJzOiBbeyBtYnM6IHNjYWxlTWFyZ2luKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpbiBCbG9jayBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgbWJlOiBbeyBtYmU6IHNjYWxlTWFyZ2luKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpbiBUb3BcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgbXQ6IFt7IG10OiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW4gUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgbXI6IFt7IG1yOiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW4gQm90dG9tXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG1iOiBbeyBtYjogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIExlZnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgbWw6IFt7IG1sOiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTcGFjZSBCZXR3ZWVuIFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW4jYWRkaW5nLXNwYWNlLWJldHdlZW4tY2hpbGRyZW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NwYWNlLXgnOiBbeyAnc3BhY2UteCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNwYWNlIEJldHdlZW4gWCBSZXZlcnNlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luI2FkZGluZy1zcGFjZS1iZXR3ZWVuLWNoaWxkcmVuXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzcGFjZS14LXJldmVyc2UnOiBbJ3NwYWNlLXgtcmV2ZXJzZSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTcGFjZSBCZXR3ZWVuIFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW4jYWRkaW5nLXNwYWNlLWJldHdlZW4tY2hpbGRyZW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NwYWNlLXknOiBbeyAnc3BhY2UteSc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNwYWNlIEJldHdlZW4gWSBSZXZlcnNlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luI2FkZGluZy1zcGFjZS1iZXR3ZWVuLWNoaWxkcmVuXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzcGFjZS15LXJldmVyc2UnOiBbJ3NwYWNlLXktcmV2ZXJzZSddLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIFNpemluZyAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3dpZHRoI3NldHRpbmctYm90aC13aWR0aC1hbmQtaGVpZ2h0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHNpemU6IFt7IHNpemU6IHNjYWxlU2l6aW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIElubGluZSBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvaW5saW5lLXNpemVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2lubGluZS1zaXplJzogW3sgaW5saW5lOiBbJ2F1dG8nLCAuLi5zY2FsZVNpemluZ0lubGluZSgpXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWluLUlubGluZSBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWluLWlubGluZS1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtaW4taW5saW5lLXNpemUnOiBbeyAnbWluLWlubGluZSc6IFsnYXV0bycsIC4uLnNjYWxlU2l6aW5nSW5saW5lKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXgtSW5saW5lIFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXgtaW5saW5lLXNpemVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21heC1pbmxpbmUtc2l6ZSc6IFt7ICdtYXgtaW5saW5lJzogWydub25lJywgLi4uc2NhbGVTaXppbmdJbmxpbmUoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJsb2NrIFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ibG9jay1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdibG9jay1zaXplJzogW3sgYmxvY2s6IFsnYXV0bycsIC4uLnNjYWxlU2l6aW5nQmxvY2soKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1pbi1CbG9jayBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWluLWJsb2NrLXNpemVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21pbi1ibG9jay1zaXplJzogW3sgJ21pbi1ibG9jayc6IFsnYXV0bycsIC4uLnNjYWxlU2l6aW5nQmxvY2soKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1heC1CbG9jayBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWF4LWJsb2NrLXNpemVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21heC1ibG9jay1zaXplJzogW3sgJ21heC1ibG9jayc6IFsnbm9uZScsIC4uLnNjYWxlU2l6aW5nQmxvY2soKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFdpZHRoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgdzogW3sgdzogW3RoZW1lQ29udGFpbmVyLCAnc2NyZWVuJywgLi4uc2NhbGVTaXppbmcoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1pbi1XaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21pbi13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWluLXcnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAnbWluLXcnOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGVtZUNvbnRhaW5lcixcbiAgICAgICAgICAgICAgICAgICAgICAgICdzY3JlZW4nLFxuICAgICAgICAgICAgICAgICAgICAgICAgLyoqIERlcHJlY2F0ZWQuIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy5jb20vaXNzdWVzLzIwMjcjaXNzdWVjb21tZW50LTI2MjAxNTI3NTcgKi9cbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIC4uLnNjYWxlU2l6aW5nKCksXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1heC1XaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21heC13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWF4LXcnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAnbWF4LXcnOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGVtZUNvbnRhaW5lcixcbiAgICAgICAgICAgICAgICAgICAgICAgICdzY3JlZW4nLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgLyoqIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMC4gQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzLmNvbS9pc3N1ZXMvMjAyNyNpc3N1ZWNvbW1lbnQtMjYyMDE1Mjc1NyAqL1xuICAgICAgICAgICAgICAgICAgICAgICAgJ3Byb3NlJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIC8qKiBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjAuIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy5jb20vaXNzdWVzLzIwMjcjaXNzdWVjb21tZW50LTI2MjAxNTI3NTcgKi9cbiAgICAgICAgICAgICAgICAgICAgICAgIHsgc2NyZWVuOiBbdGhlbWVCcmVha3BvaW50XSB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgLi4uc2NhbGVTaXppbmcoKSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSGVpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvaGVpZ2h0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGg6IFt7IGg6IFsnc2NyZWVuJywgJ2xoJywgLi4uc2NhbGVTaXppbmcoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1pbi1IZWlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9taW4taGVpZ2h0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtaW4taCc6IFt7ICdtaW4taCc6IFsnc2NyZWVuJywgJ2xoJywgJ25vbmUnLCAuLi5zY2FsZVNpemluZygpXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWF4LUhlaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21heC1oZWlnaHRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21heC1oJzogW3sgJ21heC1oJzogWydzY3JlZW4nLCAnbGgnLCAnbm9uZScsIC4uLnNjYWxlU2l6aW5nKCldIH1dLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBUeXBvZ3JhcGh5IC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmb250LXNpemUnOiBbXG4gICAgICAgICAgICAgICAgeyB0ZXh0OiBbJ2Jhc2UnLCB0aGVtZVRleHQsIGlzQXJiaXRyYXJ5VmFyaWFibGVMZW5ndGgsIGlzQXJiaXRyYXJ5TGVuZ3RoXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBTbW9vdGhpbmdcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXNtb290aGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZm9udC1zbW9vdGhpbmcnOiBbJ2FudGlhbGlhc2VkJywgJ3N1YnBpeGVsLWFudGlhbGlhc2VkJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgU3R5bGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXN0eWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmb250LXN0eWxlJzogWydpdGFsaWMnLCAnbm90LWl0YWxpYyddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IFdlaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtd2VpZ2h0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmb250LXdlaWdodCc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGZvbnQ6IFt0aGVtZUZvbnRXZWlnaHQsIGlzQXJiaXRyYXJ5VmFyaWFibGVXZWlnaHQsIGlzQXJiaXRyYXJ5V2VpZ2h0XSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBTdHJldGNoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC1zdHJldGNoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmb250LXN0cmV0Y2gnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAnZm9udC1zdHJldGNoJzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJ3VsdHJhLWNvbmRlbnNlZCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnZXh0cmEtY29uZGVuc2VkJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdjb25kZW5zZWQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3NlbWktY29uZGVuc2VkJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub3JtYWwnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3NlbWktZXhwYW5kZWQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2V4cGFuZGVkJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdleHRyYS1leHBhbmRlZCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAndWx0cmEtZXhwYW5kZWQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNQZXJjZW50LFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgRmFtaWx5XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC1mYW1pbHlcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2ZvbnQtZmFtaWx5JzogW1xuICAgICAgICAgICAgICAgIHsgZm9udDogW2lzQXJiaXRyYXJ5VmFyaWFibGVGYW1pbHlOYW1lLCBpc0FyYml0cmFyeUZhbWlseU5hbWUsIHRoZW1lRm9udF0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgRmVhdHVyZSBTZXR0aW5nc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtZmVhdHVyZS1zZXR0aW5nc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZm9udC1mZWF0dXJlcyc6IFt7ICdmb250LWZlYXR1cmVzJzogW2lzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IFZhcmlhbnQgTnVtZXJpY1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtdmFyaWFudC1udW1lcmljXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmdm4tbm9ybWFsJzogWydub3JtYWwtbnVtcyddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IFZhcmlhbnQgTnVtZXJpY1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtdmFyaWFudC1udW1lcmljXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmdm4tb3JkaW5hbCc6IFsnb3JkaW5hbCddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IFZhcmlhbnQgTnVtZXJpY1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtdmFyaWFudC1udW1lcmljXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmdm4tc2xhc2hlZC16ZXJvJzogWydzbGFzaGVkLXplcm8nXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBWYXJpYW50IE51bWVyaWNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXZhcmlhbnQtbnVtZXJpY1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZnZuLWZpZ3VyZSc6IFsnbGluaW5nLW51bXMnLCAnb2xkc3R5bGUtbnVtcyddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IFZhcmlhbnQgTnVtZXJpY1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtdmFyaWFudC1udW1lcmljXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmdm4tc3BhY2luZyc6IFsncHJvcG9ydGlvbmFsLW51bXMnLCAndGFidWxhci1udW1zJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgVmFyaWFudCBOdW1lcmljXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC12YXJpYW50LW51bWVyaWNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2Z2bi1mcmFjdGlvbic6IFsnZGlhZ29uYWwtZnJhY3Rpb25zJywgJ3N0YWNrZWQtZnJhY3Rpb25zJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIExldHRlciBTcGFjaW5nXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbGV0dGVyLXNwYWNpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgdHJhY2tpbmc6IFt7IHRyYWNraW5nOiBbdGhlbWVUcmFja2luZywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIExpbmUgQ2xhbXBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9saW5lLWNsYW1wXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdsaW5lLWNsYW1wJzogW1xuICAgICAgICAgICAgICAgIHsgJ2xpbmUtY2xhbXAnOiBbaXNOdW1iZXIsICdub25lJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIExpbmUgSGVpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbGluZS1oZWlnaHRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgbGVhZGluZzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgbGVhZGluZzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgLyoqIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMC4gQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzLmNvbS9pc3N1ZXMvMjAyNyNpc3N1ZWNvbW1lbnQtMjYyMDE1Mjc1NyAqL1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVMZWFkaW5nLFxuICAgICAgICAgICAgICAgICAgICAgICAgLi4uc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTGlzdCBTdHlsZSBJbWFnZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2xpc3Qtc3R5bGUtaW1hZ2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2xpc3QtaW1hZ2UnOiBbeyAnbGlzdC1pbWFnZSc6IFsnbm9uZScsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBMaXN0IFN0eWxlIFBvc2l0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbGlzdC1zdHlsZS1wb3NpdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbGlzdC1zdHlsZS1wb3NpdGlvbic6IFt7IGxpc3Q6IFsnaW5zaWRlJywgJ291dHNpZGUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTGlzdCBTdHlsZSBUeXBlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbGlzdC1zdHlsZS10eXBlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdsaXN0LXN0eWxlLXR5cGUnOiBbXG4gICAgICAgICAgICAgICAgeyBsaXN0OiBbJ2Rpc2MnLCAnZGVjaW1hbCcsICdub25lJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgQWxpZ25tZW50XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1hbGlnblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGV4dC1hbGlnbm1lbnQnOiBbeyB0ZXh0OiBbJ2xlZnQnLCAnY2VudGVyJywgJ3JpZ2h0JywgJ2p1c3RpZnknLCAnc3RhcnQnLCAnZW5kJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBsYWNlaG9sZGVyIENvbG9yXG4gICAgICAgICAgICAgKiBAZGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjMuMC4wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdjMudGFpbHdpbmRjc3MuY29tL2RvY3MvcGxhY2Vob2xkZXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3BsYWNlaG9sZGVyLWNvbG9yJzogW3sgcGxhY2Vob2xkZXI6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtY29sb3InOiBbeyB0ZXh0OiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgRGVjb3JhdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtZGVjb3JhdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGV4dC1kZWNvcmF0aW9uJzogWyd1bmRlcmxpbmUnLCAnb3ZlcmxpbmUnLCAnbGluZS10aHJvdWdoJywgJ25vLXVuZGVybGluZSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IERlY29yYXRpb24gU3R5bGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LWRlY29yYXRpb24tc3R5bGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtZGVjb3JhdGlvbi1zdHlsZSc6IFt7IGRlY29yYXRpb246IFsuLi5zY2FsZUxpbmVTdHlsZSgpLCAnd2F2eSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IERlY29yYXRpb24gVGhpY2tuZXNzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1kZWNvcmF0aW9uLXRoaWNrbmVzc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGV4dC1kZWNvcmF0aW9uLXRoaWNrbmVzcyc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGRlY29yYXRpb246IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzTnVtYmVyLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2Zyb20tZm9udCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlTGVuZ3RoLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZVBvc2l0aW9uLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlMZW5ndGgsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgRGVjb3JhdGlvbiBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtZGVjb3JhdGlvbi1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGV4dC1kZWNvcmF0aW9uLWNvbG9yJzogW3sgZGVjb3JhdGlvbjogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IFVuZGVybGluZSBPZmZzZXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LXVuZGVybGluZS1vZmZzZXRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3VuZGVybGluZS1vZmZzZXQnOiBbXG4gICAgICAgICAgICAgICAgeyAndW5kZXJsaW5lLW9mZnNldCc6IFtpc051bWJlciwgJ2F1dG8nLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBUcmFuc2Zvcm1cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LXRyYW5zZm9ybVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGV4dC10cmFuc2Zvcm0nOiBbJ3VwcGVyY2FzZScsICdsb3dlcmNhc2UnLCAnY2FwaXRhbGl6ZScsICdub3JtYWwtY2FzZSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IE92ZXJmbG93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1vdmVyZmxvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGV4dC1vdmVyZmxvdyc6IFsndGV4dC1lbGxpcHNpcycsICd0ZXh0LWNsaXAnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJ1bmNhdGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LW92ZXJmbG93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHRydW5jYXRlOiBbJ3RydW5jYXRlJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgV3JhcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtd3JhcFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGV4dC13cmFwJzogW3sgdGV4dDogWyd3cmFwJywgJ25vd3JhcCcsICdiYWxhbmNlJywgJ3ByZXR0eSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IEluZGVudFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtaW5kZW50XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGluZGVudDogW3sgaW5kZW50OiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUYWIgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RhYi1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0YWItc2l6ZSc6IFt7IHRhYjogW2lzSW50ZWdlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFZlcnRpY2FsIEFsaWdubWVudFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3ZlcnRpY2FsLWFsaWduXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd2ZXJ0aWNhbC1hbGlnbic6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGFsaWduOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAnYmFzZWxpbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3RvcCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbWlkZGxlJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdib3R0b20nLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3RleHQtdG9wJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd0ZXh0LWJvdHRvbScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc3ViJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdzdXBlcicsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogV2hpdGVzcGFjZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3doaXRlc3BhY2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgd2hpdGVzcGFjZTogW1xuICAgICAgICAgICAgICAgIHsgd2hpdGVzcGFjZTogWydub3JtYWwnLCAnbm93cmFwJywgJ3ByZScsICdwcmUtbGluZScsICdwcmUtd3JhcCcsICdicmVhay1zcGFjZXMnXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogV29yZCBCcmVha1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3dvcmQtYnJlYWtcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYnJlYWs6IFt7IGJyZWFrOiBbJ25vcm1hbCcsICd3b3JkcycsICdhbGwnLCAna2VlcCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPdmVyZmxvdyBXcmFwXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3ZlcmZsb3ctd3JhcFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB3cmFwOiBbeyB3cmFwOiBbJ2JyZWFrLXdvcmQnLCAnYW55d2hlcmUnLCAnbm9ybWFsJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEh5cGhlbnNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9oeXBoZW5zXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGh5cGhlbnM6IFt7IGh5cGhlbnM6IFsnbm9uZScsICdtYW51YWwnLCAnYXV0byddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb250ZW50XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvY29udGVudFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBjb250ZW50OiBbeyBjb250ZW50OiBbJ25vbmUnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIEJhY2tncm91bmRzIC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tncm91bmQgQXR0YWNobWVudFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tncm91bmQtYXR0YWNobWVudFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmctYXR0YWNobWVudCc6IFt7IGJnOiBbJ2ZpeGVkJywgJ2xvY2FsJywgJ3Njcm9sbCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZ3JvdW5kIENsaXBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLWNsaXBcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JnLWNsaXAnOiBbeyAnYmctY2xpcCc6IFsnYm9yZGVyJywgJ3BhZGRpbmcnLCAnY29udGVudCcsICd0ZXh0J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tncm91bmQgT3JpZ2luXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2dyb3VuZC1vcmlnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JnLW9yaWdpbic6IFt7ICdiZy1vcmlnaW4nOiBbJ2JvcmRlcicsICdwYWRkaW5nJywgJ2NvbnRlbnQnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2dyb3VuZCBQb3NpdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tncm91bmQtcG9zaXRpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JnLXBvc2l0aW9uJzogW3sgYmc6IHNjYWxlQmdQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZ3JvdW5kIFJlcGVhdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tncm91bmQtcmVwZWF0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1yZXBlYXQnOiBbeyBiZzogc2NhbGVCZ1JlcGVhdCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZ3JvdW5kIFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLXNpemVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JnLXNpemUnOiBbeyBiZzogc2NhbGVCZ1NpemUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2dyb3VuZCBJbWFnZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tncm91bmQtaW1hZ2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JnLWltYWdlJzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgYmc6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaW5lYXI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgeyB0bzogWyd0JywgJ3RyJywgJ3InLCAnYnInLCAnYicsICdibCcsICdsJywgJ3RsJ10gfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNJbnRlZ2VyLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmFkaWFsOiBbJycsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbmljOiBbJycsIGlzSW50ZWdlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0sXG4gICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZUltYWdlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlJbWFnZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2dyb3VuZCBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tncm91bmQtY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JnLWNvbG9yJzogW3sgYmc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JhZGllbnQgQ29sb3IgU3RvcHMgRnJvbSBQb3NpdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyYWRpZW50LWNvbG9yLXN0b3BzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdncmFkaWVudC1mcm9tLXBvcyc6IFt7IGZyb206IHNjYWxlR3JhZGllbnRTdG9wUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JhZGllbnQgQ29sb3IgU3RvcHMgVmlhIFBvc2l0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JhZGllbnQtY29sb3Itc3RvcHNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dyYWRpZW50LXZpYS1wb3MnOiBbeyB2aWE6IHNjYWxlR3JhZGllbnRTdG9wUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JhZGllbnQgQ29sb3IgU3RvcHMgVG8gUG9zaXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmFkaWVudC1jb2xvci1zdG9wc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ3JhZGllbnQtdG8tcG9zJzogW3sgdG86IHNjYWxlR3JhZGllbnRTdG9wUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JhZGllbnQgQ29sb3IgU3RvcHMgRnJvbVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyYWRpZW50LWNvbG9yLXN0b3BzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdncmFkaWVudC1mcm9tJzogW3sgZnJvbTogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmFkaWVudCBDb2xvciBTdG9wcyBWaWFcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmFkaWVudC1jb2xvci1zdG9wc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ3JhZGllbnQtdmlhJzogW3sgdmlhOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyYWRpZW50IENvbG9yIFN0b3BzIFRvXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JhZGllbnQtY29sb3Itc3RvcHNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dyYWRpZW50LXRvJzogW3sgdG86IHNjYWxlQ29sb3IoKSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gQm9yZGVycyAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHJvdW5kZWQ6IFt7IHJvdW5kZWQ6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLXMnOiBbeyAncm91bmRlZC1zJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLWUnOiBbeyAncm91bmRlZC1lJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBUb3BcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLXQnOiBbeyAncm91bmRlZC10Jzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBSaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtcic6IFt7ICdyb3VuZGVkLXInOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIEJvdHRvbVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtYic6IFt7ICdyb3VuZGVkLWInOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIExlZnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLWwnOiBbeyAncm91bmRlZC1sJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBTdGFydCBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtc3MnOiBbeyAncm91bmRlZC1zcyc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgU3RhcnQgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1zZSc6IFt7ICdyb3VuZGVkLXNlJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBFbmQgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1lZSc6IFt7ICdyb3VuZGVkLWVlJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBFbmQgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLWVzJzogW3sgJ3JvdW5kZWQtZXMnOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIFRvcCBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC10bCc6IFt7ICdyb3VuZGVkLXRsJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBUb3AgUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLXRyJzogW3sgJ3JvdW5kZWQtdHInOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIEJvdHRvbSBSaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtYnInOiBbeyAncm91bmRlZC1icic6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgQm90dG9tIExlZnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLWJsJzogW3sgJ3JvdW5kZWQtYmwnOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13JzogW3sgYm9yZGVyOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBJbmxpbmVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LXgnOiBbeyAnYm9yZGVyLXgnOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBCbG9ja1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXcteSc6IFt7ICdib3JkZXIteSc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFdpZHRoIElubGluZSBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXctcyc6IFt7ICdib3JkZXItcyc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFdpZHRoIElubGluZSBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LWUnOiBbeyAnYm9yZGVyLWUnOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBCbG9jayBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXctYnMnOiBbeyAnYm9yZGVyLWJzJzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggQmxvY2sgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy1iZSc6IFt7ICdib3JkZXItYmUnOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBUb3BcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LXQnOiBbeyAnYm9yZGVyLXQnOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBSaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXctcic6IFt7ICdib3JkZXItcic6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFdpZHRoIEJvdHRvbVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXctYic6IFt7ICdib3JkZXItYic6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFdpZHRoIExlZnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LWwnOiBbeyAnYm9yZGVyLWwnOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIERpdmlkZSBXaWR0aCBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoI2JldHdlZW4tY2hpbGRyZW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2RpdmlkZS14JzogW3sgJ2RpdmlkZS14Jzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBEaXZpZGUgV2lkdGggWCBSZXZlcnNlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoI2JldHdlZW4tY2hpbGRyZW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2RpdmlkZS14LXJldmVyc2UnOiBbJ2RpdmlkZS14LXJldmVyc2UnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRGl2aWRlIFdpZHRoIFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGgjYmV0d2Vlbi1jaGlsZHJlblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZGl2aWRlLXknOiBbeyAnZGl2aWRlLXknOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIERpdmlkZSBXaWR0aCBZIFJldmVyc2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGgjYmV0d2Vlbi1jaGlsZHJlblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZGl2aWRlLXktcmV2ZXJzZSc6IFsnZGl2aWRlLXktcmV2ZXJzZSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgU3R5bGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItc3R5bGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1zdHlsZSc6IFt7IGJvcmRlcjogWy4uLnNjYWxlTGluZVN0eWxlKCksICdoaWRkZW4nLCAnbm9uZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBEaXZpZGUgU3R5bGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItc3R5bGUjc2V0dGluZy10aGUtZGl2aWRlci1zdHlsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZGl2aWRlLXN0eWxlJzogW3sgZGl2aWRlOiBbLi4uc2NhbGVMaW5lU3R5bGUoKSwgJ2hpZGRlbicsICdub25lJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yJzogW3sgYm9yZGVyOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xvciBJbmxpbmVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci14JzogW3sgJ2JvcmRlci14Jzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3IgQmxvY2tcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci15JzogW3sgJ2JvcmRlci15Jzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3IgSW5saW5lIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3Itcyc6IFt7ICdib3JkZXItcyc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIElubGluZSBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1lJzogW3sgJ2JvcmRlci1lJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3IgQmxvY2sgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1icyc6IFt7ICdib3JkZXItYnMnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xvciBCbG9jayBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1iZSc6IFt7ICdib3JkZXItYmUnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xvciBUb3BcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci10JzogW3sgJ2JvcmRlci10Jzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3IgUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1yJzogW3sgJ2JvcmRlci1yJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3IgQm90dG9tXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3ItYic6IFt7ICdib3JkZXItYic6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIExlZnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1sJzogW3sgJ2JvcmRlci1sJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBEaXZpZGUgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9kaXZpZGUtY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2RpdmlkZS1jb2xvcic6IFt7IGRpdmlkZTogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPdXRsaW5lIFN0eWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3V0bGluZS1zdHlsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnb3V0bGluZS1zdHlsZSc6IFt7IG91dGxpbmU6IFsuLi5zY2FsZUxpbmVTdHlsZSgpLCAnbm9uZScsICdoaWRkZW4nXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3V0bGluZSBPZmZzZXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vdXRsaW5lLW9mZnNldFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnb3V0bGluZS1vZmZzZXQnOiBbXG4gICAgICAgICAgICAgICAgeyAnb3V0bGluZS1vZmZzZXQnOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPdXRsaW5lIFdpZHRoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3V0bGluZS13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnb3V0bGluZS13JzogW1xuICAgICAgICAgICAgICAgIHsgb3V0bGluZTogWycnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZUxlbmd0aCwgaXNBcmJpdHJhcnlMZW5ndGhdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPdXRsaW5lIENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3V0bGluZS1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnb3V0bGluZS1jb2xvcic6IFt7IG91dGxpbmU6IHNjYWxlQ29sb3IoKSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gRWZmZWN0cyAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJveCBTaGFkb3dcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3gtc2hhZG93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHNoYWRvdzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgc2hhZG93OiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjBcbiAgICAgICAgICAgICAgICAgICAgICAgICcnLFxuICAgICAgICAgICAgICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wXG4gICAgICAgICAgICAgICAgICAgICAgICAnaW5uZXInLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlU2hhZG93LFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJveCBTaGFkb3cgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3gtc2hhZG93I3NldHRpbmctdGhlLXNoYWRvdy1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2hhZG93LWNvbG9yJzogW3sgc2hhZG93OiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluc2V0IEJveCBTaGFkb3dcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3gtc2hhZG93I2FkZGluZy1hbi1pbnNldC1zaGFkb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2luc2V0LXNoYWRvdyc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICdpbnNldC1zaGFkb3cnOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGVtZUluc2V0U2hhZG93LFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZVNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5U2hhZG93LFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBCb3ggU2hhZG93IENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNoYWRvdyNzZXR0aW5nLXRoZS1pbnNldC1zaGFkb3ctY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2luc2V0LXNoYWRvdy1jb2xvcic6IFt7ICdpbnNldC1zaGFkb3cnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJpbmcgV2lkdGhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3gtc2hhZG93I2FkZGluZy1hLXJpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Jpbmctdyc6IFt7IHJpbmc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUmluZyBXaWR0aCBJbnNldFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3YzLnRhaWx3aW5kY3NzLmNvbS9kb2NzL3Jpbmctd2lkdGgjaW5zZXQtcmluZ3NcbiAgICAgICAgICAgICAqIEBkZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9ibG9iL3Y0LjAuMC9wYWNrYWdlcy90YWlsd2luZGNzcy9zcmMvdXRpbGl0aWVzLnRzI0w0MTU4XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyaW5nLXctaW5zZXQnOiBbJ3JpbmctaW5zZXQnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUmluZyBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JveC1zaGFkb3cjc2V0dGluZy10aGUtcmluZy1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncmluZy1jb2xvcic6IFt7IHJpbmc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUmluZyBPZmZzZXQgV2lkdGhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly92My50YWlsd2luZGNzcy5jb20vZG9jcy9yaW5nLW9mZnNldC13aWR0aFxuICAgICAgICAgICAgICogQGRlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL2Jsb2IvdjQuMC4wL3BhY2thZ2VzL3RhaWx3aW5kY3NzL3NyYy91dGlsaXRpZXMudHMjTDQxNThcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Jpbmctb2Zmc2V0LXcnOiBbeyAncmluZy1vZmZzZXQnOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5TGVuZ3RoXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUmluZyBPZmZzZXQgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly92My50YWlsd2luZGNzcy5jb20vZG9jcy9yaW5nLW9mZnNldC1jb2xvclxuICAgICAgICAgICAgICogQGRlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL2Jsb2IvdjQuMC4wL3BhY2thZ2VzL3RhaWx3aW5kY3NzL3NyYy91dGlsaXRpZXMudHMjTDQxNThcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Jpbmctb2Zmc2V0LWNvbG9yJzogW3sgJ3Jpbmctb2Zmc2V0Jzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBSaW5nIFdpZHRoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNoYWRvdyNhZGRpbmctYW4taW5zZXQtcmluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnaW5zZXQtcmluZy13JzogW3sgJ2luc2V0LXJpbmcnOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluc2V0IFJpbmcgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3gtc2hhZG93I3NldHRpbmctdGhlLWluc2V0LXJpbmctY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2luc2V0LXJpbmctY29sb3InOiBbeyAnaW5zZXQtcmluZyc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBTaGFkb3dcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LXNoYWRvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGV4dC1zaGFkb3cnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAndGV4dC1zaGFkb3cnOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGVtZVRleHRTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlU2hhZG93LFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgU2hhZG93IENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1zaGFkb3cjc2V0dGluZy10aGUtc2hhZG93LWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0ZXh0LXNoYWRvdy1jb2xvcic6IFt7ICd0ZXh0LXNoYWRvdyc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3BhY2l0eVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL29wYWNpdHlcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgb3BhY2l0eTogW3sgb3BhY2l0eTogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWl4IEJsZW5kIE1vZGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9taXgtYmxlbmQtbW9kZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWl4LWJsZW5kJzogW3sgJ21peC1ibGVuZCc6IFsuLi5zY2FsZUJsZW5kTW9kZSgpLCAncGx1cy1kYXJrZXInLCAncGx1cy1saWdodGVyJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tncm91bmQgQmxlbmQgTW9kZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tncm91bmQtYmxlbmQtbW9kZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmctYmxlbmQnOiBbeyAnYmctYmxlbmQnOiBzY2FsZUJsZW5kTW9kZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXNrIENsaXBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXNrLWNsaXBcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2stY2xpcCc6IFtcbiAgICAgICAgICAgICAgICB7ICdtYXNrLWNsaXAnOiBbJ2JvcmRlcicsICdwYWRkaW5nJywgJ2NvbnRlbnQnLCAnZmlsbCcsICdzdHJva2UnLCAndmlldyddIH0sXG4gICAgICAgICAgICAgICAgJ21hc2stbm8tY2xpcCcsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXNrIENvbXBvc2l0ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hc2stY29tcG9zaXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXNrLWNvbXBvc2l0ZSc6IFt7IG1hc2s6IFsnYWRkJywgJ3N1YnRyYWN0JywgJ2ludGVyc2VjdCcsICdleGNsdWRlJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hc2sgSW1hZ2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXNrLWltYWdlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXNrLWltYWdlLWxpbmVhci1wb3MnOiBbXG4gICAgICAgICAgICAgICAgeyAnbWFzay1saW5lYXInOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtbGluZWFyLWZyb20tcG9zJzogW3sgJ21hc2stbGluZWFyLWZyb20nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1saW5lYXItdG8tcG9zJzogW3sgJ21hc2stbGluZWFyLXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtbGluZWFyLWZyb20tY29sb3InOiBbeyAnbWFzay1saW5lYXItZnJvbSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWxpbmVhci10by1jb2xvcic6IFt7ICdtYXNrLWxpbmVhci10byc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXQtZnJvbS1wb3MnOiBbeyAnbWFzay10LWZyb20nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS10LXRvLXBvcyc6IFt7ICdtYXNrLXQtdG8nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS10LWZyb20tY29sb3InOiBbeyAnbWFzay10LWZyb20nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS10LXRvLWNvbG9yJzogW3sgJ21hc2stdC10byc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXItZnJvbS1wb3MnOiBbeyAnbWFzay1yLWZyb20nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yLXRvLXBvcyc6IFt7ICdtYXNrLXItdG8nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yLWZyb20tY29sb3InOiBbeyAnbWFzay1yLWZyb20nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yLXRvLWNvbG9yJzogW3sgJ21hc2stci10byc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWItZnJvbS1wb3MnOiBbeyAnbWFzay1iLWZyb20nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1iLXRvLXBvcyc6IFt7ICdtYXNrLWItdG8nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1iLWZyb20tY29sb3InOiBbeyAnbWFzay1iLWZyb20nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1iLXRvLWNvbG9yJzogW3sgJ21hc2stYi10byc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWwtZnJvbS1wb3MnOiBbeyAnbWFzay1sLWZyb20nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1sLXRvLXBvcyc6IFt7ICdtYXNrLWwtdG8nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1sLWZyb20tY29sb3InOiBbeyAnbWFzay1sLWZyb20nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1sLXRvLWNvbG9yJzogW3sgJ21hc2stbC10byc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXgtZnJvbS1wb3MnOiBbeyAnbWFzay14LWZyb20nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS14LXRvLXBvcyc6IFt7ICdtYXNrLXgtdG8nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS14LWZyb20tY29sb3InOiBbeyAnbWFzay14LWZyb20nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS14LXRvLWNvbG9yJzogW3sgJ21hc2steC10byc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXktZnJvbS1wb3MnOiBbeyAnbWFzay15LWZyb20nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS15LXRvLXBvcyc6IFt7ICdtYXNrLXktdG8nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS15LWZyb20tY29sb3InOiBbeyAnbWFzay15LWZyb20nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS15LXRvLWNvbG9yJzogW3sgJ21hc2steS10byc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXJhZGlhbCc6IFt7ICdtYXNrLXJhZGlhbCc6IFtpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXJhZGlhbC1mcm9tLXBvcyc6IFt7ICdtYXNrLXJhZGlhbC1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtcmFkaWFsLXRvLXBvcyc6IFt7ICdtYXNrLXJhZGlhbC10byc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXJhZGlhbC1mcm9tLWNvbG9yJzogW3sgJ21hc2stcmFkaWFsLWZyb20nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yYWRpYWwtdG8tY29sb3InOiBbeyAnbWFzay1yYWRpYWwtdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yYWRpYWwtc2hhcGUnOiBbeyBtYXNrOiBbJ2NpcmNsZScsICdlbGxpcHNlJ10gfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yYWRpYWwtc2l6ZSc6IFtcbiAgICAgICAgICAgICAgICB7ICdtYXNrLXJhZGlhbCc6IFt7IGNsb3Nlc3Q6IFsnc2lkZScsICdjb3JuZXInXSwgZmFydGhlc3Q6IFsnc2lkZScsICdjb3JuZXInXSB9XSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXJhZGlhbC1wb3MnOiBbeyAnbWFzay1yYWRpYWwtYXQnOiBzY2FsZVBvc2l0aW9uV2l0aEFyYml0cmFyeSgpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtY29uaWMtcG9zJzogW1xuICAgICAgICAgICAgICAgIHsgJ21hc2stY29uaWMnOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtY29uaWMtZnJvbS1wb3MnOiBbeyAnbWFzay1jb25pYy1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtY29uaWMtdG8tcG9zJzogW3sgJ21hc2stY29uaWMtdG8nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1jb25pYy1mcm9tLWNvbG9yJzogW3sgJ21hc2stY29uaWMtZnJvbSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWNvbmljLXRvLWNvbG9yJzogW3sgJ21hc2stY29uaWMtdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hc2sgTW9kZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hc2stbW9kZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay1tb2RlJzogW3sgbWFzazogWydhbHBoYScsICdsdW1pbmFuY2UnLCAnbWF0Y2gnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBPcmlnaW5cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXNrLW9yaWdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay1vcmlnaW4nOiBbXG4gICAgICAgICAgICAgICAgeyAnbWFzay1vcmlnaW4nOiBbJ2JvcmRlcicsICdwYWRkaW5nJywgJ2NvbnRlbnQnLCAnZmlsbCcsICdzdHJva2UnLCAndmlldyddIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXNrIFBvc2l0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay1wb3NpdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay1wb3NpdGlvbic6IFt7IG1hc2s6IHNjYWxlQmdQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXNrIFJlcGVhdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hc2stcmVwZWF0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXNrLXJlcGVhdCc6IFt7IG1hc2s6IHNjYWxlQmdSZXBlYXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXNrLXNpemUnOiBbeyBtYXNrOiBzY2FsZUJnU2l6ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXNrIFR5cGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXNrLXR5cGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2stdHlwZSc6IFt7ICdtYXNrLXR5cGUnOiBbJ2FscGhhJywgJ2x1bWluYW5jZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXNrIEltYWdlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay1pbWFnZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay1pbWFnZSc6IFt7IG1hc2s6IFsnbm9uZScsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBGaWx0ZXJzIC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmlsdGVyXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmlsdGVyXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGZpbHRlcjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgZmlsdGVyOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2My4wLjBcbiAgICAgICAgICAgICAgICAgICAgICAgICcnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJsdXJcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ibHVyXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGJsdXI6IFt7IGJsdXI6IHNjYWxlQmx1cigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCcmlnaHRuZXNzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYnJpZ2h0bmVzc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBicmlnaHRuZXNzOiBbeyBicmlnaHRuZXNzOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb250cmFzdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2NvbnRyYXN0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGNvbnRyYXN0OiBbeyBjb250cmFzdDogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRHJvcCBTaGFkb3dcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9kcm9wLXNoYWRvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZHJvcC1zaGFkb3cnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAnZHJvcC1zaGFkb3cnOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjBcbiAgICAgICAgICAgICAgICAgICAgICAgICcnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVEcm9wU2hhZG93LFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZVNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5U2hhZG93LFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBEcm9wIFNoYWRvdyBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZpbHRlci1kcm9wLXNoYWRvdyNzZXR0aW5nLXRoZS1zaGFkb3ctY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2Ryb3Atc2hhZG93LWNvbG9yJzogW3sgJ2Ryb3Atc2hhZG93Jzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmF5c2NhbGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmF5c2NhbGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZ3JheXNjYWxlOiBbeyBncmF5c2NhbGU6IFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBIdWUgUm90YXRlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvaHVlLXJvdGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnaHVlLXJvdGF0ZSc6IFt7ICdodWUtcm90YXRlJzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW52ZXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvaW52ZXJ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGludmVydDogW3sgaW52ZXJ0OiBbJycsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2F0dXJhdGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zYXR1cmF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBzYXR1cmF0ZTogW3sgc2F0dXJhdGU6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNlcGlhXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2VwaWFcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc2VwaWE6IFt7IHNlcGlhOiBbJycsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgRmlsdGVyXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2Ryb3AtZmlsdGVyXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiYWNrZHJvcC1maWx0ZXInOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAnYmFja2Ryb3AtZmlsdGVyJzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjMuMC4wXG4gICAgICAgICAgICAgICAgICAgICAgICAnJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBCbHVyXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2Ryb3AtYmx1clxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3AtYmx1cic6IFt7ICdiYWNrZHJvcC1ibHVyJzogc2NhbGVCbHVyKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tkcm9wIEJyaWdodG5lc3NcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZHJvcC1icmlnaHRuZXNzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiYWNrZHJvcC1icmlnaHRuZXNzJzogW1xuICAgICAgICAgICAgICAgIHsgJ2JhY2tkcm9wLWJyaWdodG5lc3MnOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBDb250cmFzdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLWNvbnRyYXN0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiYWNrZHJvcC1jb250cmFzdCc6IFtcbiAgICAgICAgICAgICAgICB7ICdiYWNrZHJvcC1jb250cmFzdCc6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tkcm9wIEdyYXlzY2FsZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLWdyYXlzY2FsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3AtZ3JheXNjYWxlJzogW1xuICAgICAgICAgICAgICAgIHsgJ2JhY2tkcm9wLWdyYXlzY2FsZSc6IFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBIdWUgUm90YXRlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2Ryb3AtaHVlLXJvdGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3AtaHVlLXJvdGF0ZSc6IFtcbiAgICAgICAgICAgICAgICB7ICdiYWNrZHJvcC1odWUtcm90YXRlJzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgSW52ZXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2Ryb3AtaW52ZXJ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiYWNrZHJvcC1pbnZlcnQnOiBbXG4gICAgICAgICAgICAgICAgeyAnYmFja2Ryb3AtaW52ZXJ0JzogWycnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tkcm9wIE9wYWNpdHlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZHJvcC1vcGFjaXR5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiYWNrZHJvcC1vcGFjaXR5JzogW1xuICAgICAgICAgICAgICAgIHsgJ2JhY2tkcm9wLW9wYWNpdHknOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBTYXR1cmF0ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLXNhdHVyYXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiYWNrZHJvcC1zYXR1cmF0ZSc6IFtcbiAgICAgICAgICAgICAgICB7ICdiYWNrZHJvcC1zYXR1cmF0ZSc6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tkcm9wIFNlcGlhXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2Ryb3Atc2VwaWFcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JhY2tkcm9wLXNlcGlhJzogW1xuICAgICAgICAgICAgICAgIHsgJ2JhY2tkcm9wLXNlcGlhJzogWycnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gVGFibGVzIC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sbGFwc2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItY29sbGFwc2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1jb2xsYXBzZSc6IFt7IGJvcmRlcjogWydjb2xsYXBzZScsICdzZXBhcmF0ZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgU3BhY2luZ1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1zcGFjaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItc3BhY2luZyc6IFt7ICdib3JkZXItc3BhY2luZyc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBTcGFjaW5nIFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItc3BhY2luZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXNwYWNpbmcteCc6IFt7ICdib3JkZXItc3BhY2luZy14Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFNwYWNpbmcgWVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1zcGFjaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItc3BhY2luZy15JzogW3sgJ2JvcmRlci1zcGFjaW5nLXknOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUYWJsZSBMYXlvdXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90YWJsZS1sYXlvdXRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RhYmxlLWxheW91dCc6IFt7IHRhYmxlOiBbJ2F1dG8nLCAnZml4ZWQnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ2FwdGlvbiBTaWRlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvY2FwdGlvbi1zaWRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGNhcHRpb246IFt7IGNhcHRpb246IFsndG9wJywgJ2JvdHRvbSddIH1dLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBUcmFuc2l0aW9ucyBhbmQgQW5pbWF0aW9uIC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNpdGlvbiBQcm9wZXJ0eVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zaXRpb24tcHJvcGVydHlcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgdHJhbnNpdGlvbjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgdHJhbnNpdGlvbjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnYWxsJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdjb2xvcnMnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ29wYWNpdHknLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3NoYWRvdycsXG4gICAgICAgICAgICAgICAgICAgICAgICAndHJhbnNmb3JtJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2l0aW9uIEJlaGF2aW9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNpdGlvbi1iZWhhdmlvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndHJhbnNpdGlvbi1iZWhhdmlvcic6IFt7IHRyYW5zaXRpb246IFsnbm9ybWFsJywgJ2Rpc2NyZXRlJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zaXRpb24gRHVyYXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2l0aW9uLWR1cmF0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGR1cmF0aW9uOiBbeyBkdXJhdGlvbjogW2lzTnVtYmVyLCAnaW5pdGlhbCcsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2l0aW9uIFRpbWluZyBGdW5jdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGVhc2U6IFtcbiAgICAgICAgICAgICAgICB7IGVhc2U6IFsnbGluZWFyJywgJ2luaXRpYWwnLCB0aGVtZUVhc2UsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2l0aW9uIERlbGF5XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNpdGlvbi1kZWxheVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBkZWxheTogW3sgZGVsYXk6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEFuaW1hdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2FuaW1hdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBhbmltYXRlOiBbeyBhbmltYXRlOiBbJ25vbmUnLCB0aGVtZUFuaW1hdGUsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBUcmFuc2Zvcm1zIC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2ZhY2UgVmlzaWJpbGl0eVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tmYWNlLXZpc2liaWxpdHlcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYmFja2ZhY2U6IFt7IGJhY2tmYWNlOiBbJ2hpZGRlbicsICd2aXNpYmxlJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBlcnNwZWN0aXZlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGVyc3BlY3RpdmVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcGVyc3BlY3RpdmU6IFtcbiAgICAgICAgICAgICAgICB7IHBlcnNwZWN0aXZlOiBbdGhlbWVQZXJzcGVjdGl2ZSwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBlcnNwZWN0aXZlIE9yaWdpblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BlcnNwZWN0aXZlLW9yaWdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncGVyc3BlY3RpdmUtb3JpZ2luJzogW3sgJ3BlcnNwZWN0aXZlLW9yaWdpbic6IHNjYWxlUG9zaXRpb25XaXRoQXJiaXRyYXJ5KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJvdGF0ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3JvdGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICByb3RhdGU6IFt7IHJvdGF0ZTogc2NhbGVSb3RhdGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUm90YXRlIFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9yb3RhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdGF0ZS14JzogW3sgJ3JvdGF0ZS14Jzogc2NhbGVSb3RhdGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUm90YXRlIFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9yb3RhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdGF0ZS15JzogW3sgJ3JvdGF0ZS15Jzogc2NhbGVSb3RhdGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUm90YXRlIFpcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9yb3RhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdGF0ZS16JzogW3sgJ3JvdGF0ZS16Jzogc2NhbGVSb3RhdGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2NhbGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY2FsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBzY2FsZTogW3sgc2NhbGU6IHNjYWxlU2NhbGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2NhbGUgWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3NjYWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY2FsZS14JzogW3sgJ3NjYWxlLXgnOiBzY2FsZVNjYWxlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjYWxlIFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY2FsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2NhbGUteSc6IFt7ICdzY2FsZS15Jzogc2NhbGVTY2FsZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY2FsZSBaXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2NhbGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NjYWxlLXonOiBbeyAnc2NhbGUteic6IHNjYWxlU2NhbGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2NhbGUgM0RcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY2FsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2NhbGUtM2QnOiBbJ3NjYWxlLTNkJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNrZXdcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9za2V3XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHNrZXc6IFt7IHNrZXc6IHNjYWxlU2tldygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTa2V3IFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9za2V3XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdza2V3LXgnOiBbeyAnc2tldy14Jzogc2NhbGVTa2V3KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNrZXcgWVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3NrZXdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NrZXcteSc6IFt7ICdza2V3LXknOiBzY2FsZVNrZXcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNmb3JtXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNmb3JtXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHRyYW5zZm9ybTogW1xuICAgICAgICAgICAgICAgIHsgdHJhbnNmb3JtOiBbaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZSwgJycsICdub25lJywgJ2dwdScsICdjcHUnXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNmb3JtIE9yaWdpblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zZm9ybS1vcmlnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RyYW5zZm9ybS1vcmlnaW4nOiBbeyBvcmlnaW46IHNjYWxlUG9zaXRpb25XaXRoQXJiaXRyYXJ5KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zZm9ybSBTdHlsZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zZm9ybS1zdHlsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndHJhbnNmb3JtLXN0eWxlJzogW3sgdHJhbnNmb3JtOiBbJzNkJywgJ2ZsYXQnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNmb3JtIEJveFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTMyNDhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RyYW5zZm9ybS1ib3gnOiBbeyB0cmFuc2Zvcm06IFsnY29udGVudCcsICdib3JkZXInLCAnZmlsbCcsICdzdHJva2UnLCAndmlldyddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2xhdGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2xhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgdHJhbnNsYXRlOiBbeyB0cmFuc2xhdGU6IHNjYWxlVHJhbnNsYXRlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zbGF0ZSBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNsYXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0cmFuc2xhdGUteCc6IFt7ICd0cmFuc2xhdGUteCc6IHNjYWxlVHJhbnNsYXRlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zbGF0ZSBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNsYXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0cmFuc2xhdGUteSc6IFt7ICd0cmFuc2xhdGUteSc6IHNjYWxlVHJhbnNsYXRlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zbGF0ZSBaXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNsYXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0cmFuc2xhdGUteic6IFt7ICd0cmFuc2xhdGUteic6IHNjYWxlVHJhbnNsYXRlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zbGF0ZSBOb25lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNsYXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0cmFuc2xhdGUtbm9uZSc6IFsndHJhbnNsYXRlLW5vbmUnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNsYXRlIDNEXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xMzI0OFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndHJhbnNsYXRlLTNkJzogWyd0cmFuc2xhdGUtM2QnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogWm9vbVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3pvb21cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgem9vbTogW3sgem9vbTogW2lzSW50ZWdlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIEludGVyYWN0aXZpdHkgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBBY2NlbnQgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9hY2NlbnQtY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYWNjZW50OiBbeyBhY2NlbnQ6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQXBwZWFyYW5jZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2FwcGVhcmFuY2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYXBwZWFyYW5jZTogW3sgYXBwZWFyYW5jZTogWydub25lJywgJ2F1dG8nXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ2FyZXQgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9qdXN0LWluLXRpbWUtbW9kZSNjYXJldC1jb2xvci11dGlsaXRpZXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2NhcmV0LWNvbG9yJzogW3sgY2FyZXQ6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29sb3IgU2NoZW1lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvY29sb3Itc2NoZW1lXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb2xvci1zY2hlbWUnOiBbXG4gICAgICAgICAgICAgICAgeyBzY2hlbWU6IFsnbm9ybWFsJywgJ2RhcmsnLCAnbGlnaHQnLCAnbGlnaHQtZGFyaycsICdvbmx5LWRhcmsnLCAnb25seS1saWdodCddIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDdXJzb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9jdXJzb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgY3Vyc29yOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBjdXJzb3I6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICdhdXRvJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdkZWZhdWx0JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdwb2ludGVyJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd3YWl0JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd0ZXh0JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdtb3ZlJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdoZWxwJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub3QtYWxsb3dlZCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnY29udGV4dC1tZW51JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdwcm9ncmVzcycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnY2VsbCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnY3Jvc3NoYWlyJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd2ZXJ0aWNhbC10ZXh0JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdhbGlhcycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnY29weScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm8tZHJvcCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnZ3JhYicsXG4gICAgICAgICAgICAgICAgICAgICAgICAnZ3JhYmJpbmcnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2FsbC1zY3JvbGwnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2NvbC1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3Jvdy1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ24tcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdlLXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAncy1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3ctcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICduZS1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ253LXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc2UtcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdzdy1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2V3LXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbnMtcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICduZXN3LXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbndzZS1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3pvb20taW4nLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3pvb20tb3V0JyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGaWVsZCBTaXppbmdcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9maWVsZC1zaXppbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2ZpZWxkLXNpemluZyc6IFt7ICdmaWVsZC1zaXppbmcnOiBbJ2ZpeGVkJywgJ2NvbnRlbnQnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUG9pbnRlciBFdmVudHNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wb2ludGVyLWV2ZW50c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncG9pbnRlci1ldmVudHMnOiBbeyAncG9pbnRlci1ldmVudHMnOiBbJ2F1dG8nLCAnbm9uZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBSZXNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9yZXNpemVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcmVzaXplOiBbeyByZXNpemU6IFsnbm9uZScsICcnLCAneScsICd4J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBCZWhhdmlvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1iZWhhdmlvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLWJlaGF2aW9yJzogW3sgc2Nyb2xsOiBbJ2F1dG8nLCAnc21vb3RoJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbGJhciBUaHVtYiBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbGJhci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsYmFyLXRodW1iLWNvbG9yJzogW3sgJ3Njcm9sbGJhci10aHVtYic6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsYmFyIFRyYWNrIENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsYmFyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGxiYXItdHJhY2stY29sb3InOiBbeyAnc2Nyb2xsYmFyLXRyYWNrJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGxiYXIgR3V0dGVyXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsYmFyLWd1dHRlclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsYmFyLWd1dHRlcic6IFt7ICdzY3JvbGxiYXItZ3V0dGVyJzogWydhdXRvJywgJ3N0YWJsZScsICdib3RoJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbGJhciBXaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbGJhci13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsYmFyLXcnOiBbeyBzY3JvbGxiYXI6IFsnYXV0bycsICd0aGluJywgJ25vbmUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1tJzogW3sgJ3Njcm9sbC1tJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBJbmxpbmVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbXgnOiBbeyAnc2Nyb2xsLW14Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBCbG9ja1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1teSc6IFt7ICdzY3JvbGwtbXknOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgTWFyZ2luIElubGluZSBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1tcyc6IFt7ICdzY3JvbGwtbXMnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgTWFyZ2luIElubGluZSBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbWUnOiBbeyAnc2Nyb2xsLW1lJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBCbG9jayBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1tYnMnOiBbeyAnc2Nyb2xsLW1icyc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gQmxvY2sgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW1iZSc6IFt7ICdzY3JvbGwtbWJlJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBUb3BcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbXQnOiBbeyAnc2Nyb2xsLW10Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBSaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1tcic6IFt7ICdzY3JvbGwtbXInOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgTWFyZ2luIEJvdHRvbVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1tYic6IFt7ICdzY3JvbGwtbWInOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgTWFyZ2luIExlZnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbWwnOiBbeyAnc2Nyb2xsLW1sJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmdcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLXAnOiBbeyAnc2Nyb2xsLXAnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBJbmxpbmVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLXB4JzogW3sgJ3Njcm9sbC1weCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBQYWRkaW5nIEJsb2NrXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1weSc6IFt7ICdzY3JvbGwtcHknOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBJbmxpbmUgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLXBzJzogW3sgJ3Njcm9sbC1wcyc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBQYWRkaW5nIElubGluZSBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLXBlJzogW3sgJ3Njcm9sbC1wZSc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBQYWRkaW5nIEJsb2NrIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wYnMnOiBbeyAnc2Nyb2xsLXBicyc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBQYWRkaW5nIEJsb2NrIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcGJlJzogW3sgJ3Njcm9sbC1wYmUnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBUb3BcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLXB0JzogW3sgJ3Njcm9sbC1wdCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBQYWRkaW5nIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wcic6IFt7ICdzY3JvbGwtcHInOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBCb3R0b21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLXBiJzogW3sgJ3Njcm9sbC1wYic6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBQYWRkaW5nIExlZnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLXBsJzogW3sgJ3Njcm9sbC1wbCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBTbmFwIEFsaWduXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXNuYXAtYWxpZ25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NuYXAtYWxpZ24nOiBbeyBzbmFwOiBbJ3N0YXJ0JywgJ2VuZCcsICdjZW50ZXInLCAnYWxpZ24tbm9uZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgU25hcCBTdG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXNuYXAtc3RvcFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc25hcC1zdG9wJzogW3sgc25hcDogWydub3JtYWwnLCAnYWx3YXlzJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBTbmFwIFR5cGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtc25hcC10eXBlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzbmFwLXR5cGUnOiBbeyBzbmFwOiBbJ25vbmUnLCAneCcsICd5JywgJ2JvdGgnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFNuYXAgVHlwZSBTdHJpY3RuZXNzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXNuYXAtdHlwZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc25hcC1zdHJpY3RuZXNzJzogW3sgc25hcDogWydtYW5kYXRvcnknLCAncHJveGltaXR5J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRvdWNoIEFjdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvdWNoLWFjdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB0b3VjaDogW3sgdG91Y2g6IFsnYXV0bycsICdub25lJywgJ21hbmlwdWxhdGlvbiddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUb3VjaCBBY3Rpb24gWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvdWNoLWFjdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndG91Y2gteCc6IFt7ICd0b3VjaC1wYW4nOiBbJ3gnLCAnbGVmdCcsICdyaWdodCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUb3VjaCBBY3Rpb24gWVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvdWNoLWFjdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndG91Y2gteSc6IFt7ICd0b3VjaC1wYW4nOiBbJ3knLCAndXAnLCAnZG93biddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUb3VjaCBBY3Rpb24gUGluY2ggWm9vbVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvdWNoLWFjdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndG91Y2gtcHonOiBbJ3RvdWNoLXBpbmNoLXpvb20nXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVXNlciBTZWxlY3RcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy91c2VyLXNlbGVjdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBzZWxlY3Q6IFt7IHNlbGVjdDogWydub25lJywgJ3RleHQnLCAnYWxsJywgJ2F1dG8nXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogV2lsbCBDaGFuZ2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy93aWxsLWNoYW5nZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnd2lsbC1jaGFuZ2UnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAnd2lsbC1jaGFuZ2UnOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc2Nyb2xsJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdjb250ZW50cycsXG4gICAgICAgICAgICAgICAgICAgICAgICAndHJhbnNmb3JtJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIFNWRyAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmlsbFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZpbGxcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZmlsbDogW3sgZmlsbDogWydub25lJywgLi4uc2NhbGVDb2xvcigpXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU3Ryb2tlIFdpZHRoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc3Ryb2tlLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzdHJva2Utdyc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIHN0cm9rZTogW1xuICAgICAgICAgICAgICAgICAgICAgICAgaXNOdW1iZXIsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlTGVuZ3RoLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlMZW5ndGgsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeU51bWJlcixcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU3Ryb2tlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc3Ryb2tlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHN0cm9rZTogW3sgc3Ryb2tlOiBbJ25vbmUnLCAuLi5zY2FsZUNvbG9yKCldIH1dLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBBY2Nlc3NpYmlsaXR5IC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9yY2VkIENvbG9yIEFkanVzdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvcmNlZC1jb2xvci1hZGp1c3RcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2ZvcmNlZC1jb2xvci1hZGp1c3QnOiBbeyAnZm9yY2VkLWNvbG9yLWFkanVzdCc6IFsnYXV0bycsICdub25lJ10gfV0sXG4gICAgICAgIH0sXG4gICAgICAgIGNvbmZsaWN0aW5nQ2xhc3NHcm91cHM6IHtcbiAgICAgICAgICAgICdjb250YWluZXItbmFtZWQnOiBbJ2NvbnRhaW5lci10eXBlJ10sXG4gICAgICAgICAgICBvdmVyZmxvdzogWydvdmVyZmxvdy14JywgJ292ZXJmbG93LXknXSxcbiAgICAgICAgICAgIG92ZXJzY3JvbGw6IFsnb3ZlcnNjcm9sbC14JywgJ292ZXJzY3JvbGwteSddLFxuICAgICAgICAgICAgaW5zZXQ6IFtcbiAgICAgICAgICAgICAgICAnaW5zZXQteCcsXG4gICAgICAgICAgICAgICAgJ2luc2V0LXknLFxuICAgICAgICAgICAgICAgICdpbnNldC1icycsXG4gICAgICAgICAgICAgICAgJ2luc2V0LWJlJyxcbiAgICAgICAgICAgICAgICAnc3RhcnQnLFxuICAgICAgICAgICAgICAgICdlbmQnLFxuICAgICAgICAgICAgICAgICd0b3AnLFxuICAgICAgICAgICAgICAgICdyaWdodCcsXG4gICAgICAgICAgICAgICAgJ2JvdHRvbScsXG4gICAgICAgICAgICAgICAgJ2xlZnQnLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdpbnNldC14JzogWydzdGFydCcsICdlbmQnLCAncmlnaHQnLCAnbGVmdCddLFxuICAgICAgICAgICAgJ2luc2V0LXknOiBbJ2luc2V0LWJzJywgJ2luc2V0LWJlJywgJ3RvcCcsICdib3R0b20nXSxcbiAgICAgICAgICAgIGZsZXg6IFsnYmFzaXMnLCAnZ3JvdycsICdzaHJpbmsnXSxcbiAgICAgICAgICAgIGdhcDogWydnYXAteCcsICdnYXAteSddLFxuICAgICAgICAgICAgJ3BsYWNlLWNvbnRlbnQnOiBbJ2FsaWduLWNvbnRlbnQnLCAnanVzdGlmeS1jb250ZW50J10sXG4gICAgICAgICAgICAncGxhY2UtaXRlbXMnOiBbJ2FsaWduLWl0ZW1zJywgJ2p1c3RpZnktaXRlbXMnXSxcbiAgICAgICAgICAgICdwbGFjZS1zZWxmJzogWydhbGlnbi1zZWxmJywgJ2p1c3RpZnktc2VsZiddLFxuICAgICAgICAgICAgcDogWydweCcsICdweScsICdwcycsICdwZScsICdwYnMnLCAncGJlJywgJ3B0JywgJ3ByJywgJ3BiJywgJ3BsJ10sXG4gICAgICAgICAgICBweDogWydwcycsICdwZScsICdwcicsICdwbCddLFxuICAgICAgICAgICAgcHk6IFsncGJzJywgJ3BiZScsICdwdCcsICdwYiddLFxuICAgICAgICAgICAgbTogWydteCcsICdteScsICdtcycsICdtZScsICdtYnMnLCAnbWJlJywgJ210JywgJ21yJywgJ21iJywgJ21sJ10sXG4gICAgICAgICAgICBteDogWydtcycsICdtZScsICdtcicsICdtbCddLFxuICAgICAgICAgICAgbXk6IFsnbWJzJywgJ21iZScsICdtdCcsICdtYiddLFxuICAgICAgICAgICAgc2l6ZTogWyd3JywgJ2gnXSxcbiAgICAgICAgICAgIC8vIEtlcHQgZm9yIGNvbXBhdGliaWxpdHkgYWx0aG91Z2ggVGFpbHdpbmQgQ1NTIHY0IGRvZXNuJ3QgbmVlZCBpdDogZm9udCBzaXplcyB3aXRob3V0IGEgbGluZS1oZWlnaHQgbW9kaWZpZXIgZG9uJ3Qgb3ZlcnJpZGUgYW4gZWFybGllciBgbGVhZGluZy0qYCBjbGFzcyAoc2VlIGBjb25mbGljdGluZ0NsYXNzR3JvdXBNb2RpZmllcnNgIGJlbG93KS4gUmVtb3ZpbmcgaXQgaW4gdjMuNy4xIGNoYW5nZWQgbWVyZ2UgcmVzdWx0cyB0aGF0IHByb2plY3RzIHJlbGllZCBvbiwgc28gaXQgd2FzIHJlc3RvcmVkIGFuZCBzdGF5cyB1bnRpbCB0aGUgbmV4dCBtYWpvciB2ZXJzaW9uLiBPdmVycmlkaW5nIGl0IHdpdGggYW4gZW1wdHkgYXJyYXkgb3B0cyBpbnRvIHRoZSBUYWlsd2luZCBDU1MgdjQgYmVoYXZpb3IsIHNlZSB0aGUgY29uZmlndXJhdGlvbiBkb2NzLlxuICAgICAgICAgICAgJ2ZvbnQtc2l6ZSc6IFsnbGVhZGluZyddLFxuICAgICAgICAgICAgJ2Z2bi1ub3JtYWwnOiBbXG4gICAgICAgICAgICAgICAgJ2Z2bi1vcmRpbmFsJyxcbiAgICAgICAgICAgICAgICAnZnZuLXNsYXNoZWQtemVybycsXG4gICAgICAgICAgICAgICAgJ2Z2bi1maWd1cmUnLFxuICAgICAgICAgICAgICAgICdmdm4tc3BhY2luZycsXG4gICAgICAgICAgICAgICAgJ2Z2bi1mcmFjdGlvbicsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ2Z2bi1vcmRpbmFsJzogWydmdm4tbm9ybWFsJ10sXG4gICAgICAgICAgICAnZnZuLXNsYXNoZWQtemVybyc6IFsnZnZuLW5vcm1hbCddLFxuICAgICAgICAgICAgJ2Z2bi1maWd1cmUnOiBbJ2Z2bi1ub3JtYWwnXSxcbiAgICAgICAgICAgICdmdm4tc3BhY2luZyc6IFsnZnZuLW5vcm1hbCddLFxuICAgICAgICAgICAgJ2Z2bi1mcmFjdGlvbic6IFsnZnZuLW5vcm1hbCddLFxuICAgICAgICAgICAgJ2xpbmUtY2xhbXAnOiBbJ2Rpc3BsYXknLCAnb3ZlcmZsb3cnXSxcbiAgICAgICAgICAgIC8vIFRhaWx3aW5kIGVtaXRzIGB0cnVuY2F0ZWAgYmVmb3JlIHRoZSBgb3ZlcmZsb3dgLCBgdGV4dC1vdmVyZmxvd2AgYW5kIGB3aGl0ZXNwYWNlYCB1dGlsaXRpZXMsIHNvIGtlZXBpbmcgYW4gZWFybGllciBgb3ZlcmZsb3cteC1hdXRvYCBvciBgd2hpdGVzcGFjZS1ub3JtYWxgIHVuZG9lcyBwYXJ0IG9mIGl0LiBBIGxhdGVyIG9uZSBpcyBtZWFudCB0byBvdmVycmlkZSBqdXN0IGl0cyBvd24gcHJvcGVydHkuXG4gICAgICAgICAgICB0cnVuY2F0ZTogWyd0ZXh0LW92ZXJmbG93JywgJ292ZXJmbG93JywgJ292ZXJmbG93LXgnLCAnb3ZlcmZsb3cteScsICd3aGl0ZXNwYWNlJ10sXG4gICAgICAgICAgICAvLyBUYWlsd2luZCBlbWl0cyB0aGVzZSB1dGlsaXRpZXMgYWZ0ZXIgYHNyLW9ubHlgLCBzbyBrZWVwaW5nIGFuIGVhcmxpZXIgYHJlbGF0aXZlYCBvciBgcC00YCB1bmRvZXMgdGhlIGhpZGUuIFJlbW92aW5nIHRoZW0gaXMgc2FmZSBiZWNhdXNlIGBub3Qtc3Itb25seWAgcmVzZXRzIHRoZSBzYW1lIHByb3BlcnRpZXMgd2hlbiB0aGUgZWxlbWVudCBpcyByZXZlYWxlZC5cbiAgICAgICAgICAgIC8vIEJvcmRlciB3aWR0aCBhbmQgbWluL21heCBzaXplcyBzdGF5IGluZGVwZW5kZW50IGJlY2F1c2UgYG5vdC1zci1vbmx5YCBkb2Vzbid0IHJlc2V0IHRoZW0sIHNvIHRoZXkgc3RpbGwgYXBwbHkgb25jZSB0aGUgZWxlbWVudCBpcyByZXZlYWxlZC4gV2hpbGUgaGlkZGVuIHRoZXkgZG9uJ3QgdW5kbyB0aGUgaGlkZTogdGhlIGVsZW1lbnQgaXMgYWJzb2x1dGVseSBwb3NpdGlvbmVkIGFuZCBjbGlwcGVkIGF3YXkuXG4gICAgICAgICAgICAvLyBgbm90LXNyLW9ubHlgIG9ubHkgY29uZmxpY3RzIHdpdGggYHNyLW9ubHlgOiBUYWlsd2luZCBlbWl0cyB0aGVzZSB1dGlsaXRpZXMgYWZ0ZXIgaXQgdG9vLCBzbyBhbiBlYXJsaWVyIGByZWxhdGl2ZWAgb3IgYHAtNGAgaXMgbWVhbnQgdG8gYXBwbHkgb25jZSB0aGUgZWxlbWVudCBpcyB2aXNpYmxlLlxuICAgICAgICAgICAgc3I6IFtcbiAgICAgICAgICAgICAgICAnbm90LXNyJyxcbiAgICAgICAgICAgICAgICAncG9zaXRpb24nLFxuICAgICAgICAgICAgICAgICdzaXplJyxcbiAgICAgICAgICAgICAgICAndycsXG4gICAgICAgICAgICAgICAgJ2gnLFxuICAgICAgICAgICAgICAgICdwJyxcbiAgICAgICAgICAgICAgICAncHgnLFxuICAgICAgICAgICAgICAgICdweScsXG4gICAgICAgICAgICAgICAgJ3BzJyxcbiAgICAgICAgICAgICAgICAncGUnLFxuICAgICAgICAgICAgICAgICdwYnMnLFxuICAgICAgICAgICAgICAgICdwYmUnLFxuICAgICAgICAgICAgICAgICdwdCcsXG4gICAgICAgICAgICAgICAgJ3ByJyxcbiAgICAgICAgICAgICAgICAncGInLFxuICAgICAgICAgICAgICAgICdwbCcsXG4gICAgICAgICAgICAgICAgJ20nLFxuICAgICAgICAgICAgICAgICdteCcsXG4gICAgICAgICAgICAgICAgJ215JyxcbiAgICAgICAgICAgICAgICAnbXMnLFxuICAgICAgICAgICAgICAgICdtZScsXG4gICAgICAgICAgICAgICAgJ21icycsXG4gICAgICAgICAgICAgICAgJ21iZScsXG4gICAgICAgICAgICAgICAgJ210JyxcbiAgICAgICAgICAgICAgICAnbXInLFxuICAgICAgICAgICAgICAgICdtYicsXG4gICAgICAgICAgICAgICAgJ21sJyxcbiAgICAgICAgICAgICAgICAnb3ZlcmZsb3cnLFxuICAgICAgICAgICAgICAgICdvdmVyZmxvdy14JyxcbiAgICAgICAgICAgICAgICAnb3ZlcmZsb3cteScsXG4gICAgICAgICAgICAgICAgJ3doaXRlc3BhY2UnLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdub3Qtc3InOiBbJ3NyJ10sXG4gICAgICAgICAgICByb3VuZGVkOiBbXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtcycsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtZScsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtdCcsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtcicsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtYicsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtbCcsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtc3MnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLXNlJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC1lZScsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtZXMnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLXRsJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC10cicsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtYnInLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLWJsJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAncm91bmRlZC1zJzogWydyb3VuZGVkLXNzJywgJ3JvdW5kZWQtZXMnXSxcbiAgICAgICAgICAgICdyb3VuZGVkLWUnOiBbJ3JvdW5kZWQtc2UnLCAncm91bmRlZC1lZSddLFxuICAgICAgICAgICAgJ3JvdW5kZWQtdCc6IFsncm91bmRlZC10bCcsICdyb3VuZGVkLXRyJ10sXG4gICAgICAgICAgICAncm91bmRlZC1yJzogWydyb3VuZGVkLXRyJywgJ3JvdW5kZWQtYnInXSxcbiAgICAgICAgICAgICdyb3VuZGVkLWInOiBbJ3JvdW5kZWQtYnInLCAncm91bmRlZC1ibCddLFxuICAgICAgICAgICAgJ3JvdW5kZWQtbCc6IFsncm91bmRlZC10bCcsICdyb3VuZGVkLWJsJ10sXG4gICAgICAgICAgICAnYm9yZGVyLXNwYWNpbmcnOiBbJ2JvcmRlci1zcGFjaW5nLXgnLCAnYm9yZGVyLXNwYWNpbmcteSddLFxuICAgICAgICAgICAgJ2JvcmRlci13JzogW1xuICAgICAgICAgICAgICAgICdib3JkZXItdy14JyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXcteScsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci13LXMnLFxuICAgICAgICAgICAgICAgICdib3JkZXItdy1lJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXctYnMnLFxuICAgICAgICAgICAgICAgICdib3JkZXItdy1iZScsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci13LXQnLFxuICAgICAgICAgICAgICAgICdib3JkZXItdy1yJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXctYicsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci13LWwnLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdib3JkZXItdy14JzogWydib3JkZXItdy1zJywgJ2JvcmRlci13LWUnLCAnYm9yZGVyLXctcicsICdib3JkZXItdy1sJ10sXG4gICAgICAgICAgICAnYm9yZGVyLXcteSc6IFsnYm9yZGVyLXctYnMnLCAnYm9yZGVyLXctYmUnLCAnYm9yZGVyLXctdCcsICdib3JkZXItdy1iJ10sXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yJzogW1xuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3IteCcsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci1jb2xvci15JyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXMnLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3ItZScsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1icycsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1iZScsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci1jb2xvci10JyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXInLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3ItYicsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1sJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXgnOiBbJ2JvcmRlci1jb2xvci1zJywgJ2JvcmRlci1jb2xvci1lJywgJ2JvcmRlci1jb2xvci1yJywgJ2JvcmRlci1jb2xvci1sJ10sXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXknOiBbJ2JvcmRlci1jb2xvci1icycsICdib3JkZXItY29sb3ItYmUnLCAnYm9yZGVyLWNvbG9yLXQnLCAnYm9yZGVyLWNvbG9yLWInXSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXgtZnJvbS1wb3MnOiBbJ21hc2staW1hZ2Utci1mcm9tLXBvcycsICdtYXNrLWltYWdlLWwtZnJvbS1wb3MnXSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXgtdG8tcG9zJzogWydtYXNrLWltYWdlLXItdG8tcG9zJywgJ21hc2staW1hZ2UtbC10by1wb3MnXSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXgtZnJvbS1jb2xvcic6IFsnbWFzay1pbWFnZS1yLWZyb20tY29sb3InLCAnbWFzay1pbWFnZS1sLWZyb20tY29sb3InXSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXgtdG8tY29sb3InOiBbJ21hc2staW1hZ2Utci10by1jb2xvcicsICdtYXNrLWltYWdlLWwtdG8tY29sb3InXSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXktZnJvbS1wb3MnOiBbJ21hc2staW1hZ2UtdC1mcm9tLXBvcycsICdtYXNrLWltYWdlLWItZnJvbS1wb3MnXSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXktdG8tcG9zJzogWydtYXNrLWltYWdlLXQtdG8tcG9zJywgJ21hc2staW1hZ2UtYi10by1wb3MnXSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXktZnJvbS1jb2xvcic6IFsnbWFzay1pbWFnZS10LWZyb20tY29sb3InLCAnbWFzay1pbWFnZS1iLWZyb20tY29sb3InXSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXktdG8tY29sb3InOiBbJ21hc2staW1hZ2UtdC10by1jb2xvcicsICdtYXNrLWltYWdlLWItdG8tY29sb3InXSxcbiAgICAgICAgICAgIHRyYW5zbGF0ZTogWyd0cmFuc2xhdGUteCcsICd0cmFuc2xhdGUteScsICd0cmFuc2xhdGUtbm9uZSddLFxuICAgICAgICAgICAgJ3RyYW5zbGF0ZS1ub25lJzogW1xuICAgICAgICAgICAgICAgICd0cmFuc2xhdGUnLFxuICAgICAgICAgICAgICAgICd0cmFuc2xhdGUteCcsXG4gICAgICAgICAgICAgICAgJ3RyYW5zbGF0ZS15JyxcbiAgICAgICAgICAgICAgICAndHJhbnNsYXRlLXonLFxuICAgICAgICAgICAgICAgICd0cmFuc2xhdGUtM2QnLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICd0cmFuc2xhdGUteCc6IFsndHJhbnNsYXRlLW5vbmUnXSxcbiAgICAgICAgICAgICd0cmFuc2xhdGUteSc6IFsndHJhbnNsYXRlLW5vbmUnXSxcbiAgICAgICAgICAgICd0cmFuc2xhdGUteic6IFsndHJhbnNsYXRlLW5vbmUnXSxcbiAgICAgICAgICAgIC8vIGB0cmFuc2xhdGUtM2RgIG9ubHkgc3dpdGNoZXMgdGhlIGB0cmFuc2xhdGVgIHByb3BlcnR5IHRvIGFsbCB0aHJlZSBheGlzIHZhcmlhYmxlcywgc28gaXQgY29tcG9zZXMgd2l0aCB0aGUgYXhpcyB1dGlsaXRpZXMgbGlrZSBgc2NhbGUtM2RgIGRvZXMgd2l0aCB0aGUgc2NhbGUgb25lcy4gT25seSBgdHJhbnNsYXRlLW5vbmVgIHNldHMgdGhlIHByb3BlcnR5IHRvIHNvbWV0aGluZyBlbHNlLlxuICAgICAgICAgICAgJ3RyYW5zbGF0ZS0zZCc6IFsndHJhbnNsYXRlLW5vbmUnXSxcbiAgICAgICAgICAgICdzY3JvbGwtbSc6IFtcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW14JyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW15JyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW1zJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW1lJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW1icycsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1tYmUnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtbXQnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtbXInLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtbWInLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtbWwnLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdzY3JvbGwtbXgnOiBbJ3Njcm9sbC1tcycsICdzY3JvbGwtbWUnLCAnc2Nyb2xsLW1yJywgJ3Njcm9sbC1tbCddLFxuICAgICAgICAgICAgJ3Njcm9sbC1teSc6IFsnc2Nyb2xsLW1icycsICdzY3JvbGwtbWJlJywgJ3Njcm9sbC1tdCcsICdzY3JvbGwtbWInXSxcbiAgICAgICAgICAgICdzY3JvbGwtcCc6IFtcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXB4JyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXB5JyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXBzJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXBlJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXBicycsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1wYmUnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtcHQnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtcHInLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtcGInLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtcGwnLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdzY3JvbGwtcHgnOiBbJ3Njcm9sbC1wcycsICdzY3JvbGwtcGUnLCAnc2Nyb2xsLXByJywgJ3Njcm9sbC1wbCddLFxuICAgICAgICAgICAgJ3Njcm9sbC1weSc6IFsnc2Nyb2xsLXBicycsICdzY3JvbGwtcGJlJywgJ3Njcm9sbC1wdCcsICdzY3JvbGwtcGInXSxcbiAgICAgICAgICAgIGNvbnRhaW46IFsnY29udGFpbi1zaXplJywgJ2NvbnRhaW4tbGF5b3V0JywgJ2NvbnRhaW4tcGFpbnQnLCAnY29udGFpbi1zdHlsZSddLFxuICAgICAgICAgICAgJ2NvbnRhaW4tc2l6ZSc6IFsnY29udGFpbiddLFxuICAgICAgICAgICAgJ2NvbnRhaW4tbGF5b3V0JzogWydjb250YWluJ10sXG4gICAgICAgICAgICAnY29udGFpbi1wYWludCc6IFsnY29udGFpbiddLFxuICAgICAgICAgICAgJ2NvbnRhaW4tc3R5bGUnOiBbJ2NvbnRhaW4nXSxcbiAgICAgICAgICAgIHRvdWNoOiBbJ3RvdWNoLXgnLCAndG91Y2gteScsICd0b3VjaC1weiddLFxuICAgICAgICAgICAgJ3RvdWNoLXgnOiBbJ3RvdWNoJ10sXG4gICAgICAgICAgICAndG91Y2gteSc6IFsndG91Y2gnXSxcbiAgICAgICAgICAgICd0b3VjaC1weic6IFsndG91Y2gnXSxcbiAgICAgICAgfSxcbiAgICAgICAgY29uZmxpY3RpbmdDbGFzc0dyb3VwTW9kaWZpZXJzOiB7XG4gICAgICAgICAgICAvLyBPbmx5IGEgZm9udCBzaXplIHdpdGggYSBsaW5lLWhlaWdodCBtb2RpZmllciBsaWtlIGB0ZXh0LWxnLzdgIHNldHMgYGxpbmUtaGVpZ2h0YCBkaXJlY3RseS4gV2l0aG91dCBhIG1vZGlmaWVyLCBmb250IHNpemVzIGRvbid0IGNvbmZsaWN0IHdpdGggYGxlYWRpbmctKmAgaW4gVGFpbHdpbmQgQ1NTIHY0OiBhcmJpdHJhcnkgb25lcyBvbmx5IHNldCBgZm9udC1zaXplYCwgYW5kIHRoZSB0aGVtZSBvbmVzIHNldCBgbGluZS1oZWlnaHQ6IHZhcigtLXR3LWxlYWRpbmcsIFx1MjAyNilgLCBzbyBhbiBlYXJsaWVyIGBsZWFkaW5nLSpgIGtlZXBzIGFwcGx5aW5nLiBUaGlzIGVudHJ5IGlzIHdoYXQncyBsZWZ0IHdoZW4gdGhlIGBmb250LXNpemVgIGNvbmZsaWN0IGluIGBjb25mbGljdGluZ0NsYXNzR3JvdXBzYCBpcyByZW1vdmVkLlxuICAgICAgICAgICAgJ2ZvbnQtc2l6ZSc6IFsnbGVhZGluZyddLFxuICAgICAgICB9LFxuICAgICAgICBwb3N0Zml4TG9va3VwQ2xhc3NHcm91cHM6IFsnY29udGFpbmVyLXR5cGUnXSxcbiAgICAgICAgb3JkZXJTZW5zaXRpdmVNb2RpZmllcnM6IFtcbiAgICAgICAgICAgICcqJyxcbiAgICAgICAgICAgICcqKicsXG4gICAgICAgICAgICAnYWZ0ZXInLFxuICAgICAgICAgICAgJ2JhY2tkcm9wJyxcbiAgICAgICAgICAgICdiZWZvcmUnLFxuICAgICAgICAgICAgJ2RldGFpbHMtY29udGVudCcsXG4gICAgICAgICAgICAnZmlsZScsXG4gICAgICAgICAgICAnZmlyc3QtbGV0dGVyJyxcbiAgICAgICAgICAgICdmaXJzdC1saW5lJyxcbiAgICAgICAgICAgICdtYXJrZXInLFxuICAgICAgICAgICAgJ3BsYWNlaG9sZGVyJyxcbiAgICAgICAgICAgICdzZWxlY3Rpb24nLFxuICAgICAgICBdLFxuICAgIH0gYXMgY29uc3Qgc2F0aXNmaWVzIENvbmZpZzxEZWZhdWx0Q2xhc3NHcm91cElkcywgRGVmYXVsdFRoZW1lR3JvdXBJZHM+XG59XG4iLCAiaW1wb3J0IHsgQW55Q29uZmlnLCBDb25maWdFeHRlbnNpb24sIE5vSW5mZXIgfSBmcm9tICcuL3R5cGVzJ1xuXG4vKipcbiAqIEBwYXJhbSBiYXNlQ29uZmlnIENvbmZpZyB3aGVyZSBvdGhlciBjb25maWcgd2lsbCBiZSBtZXJnZWQgaW50by4gVGhpcyBvYmplY3Qgd2lsbCBiZSBtdXRhdGVkLlxuICogQHBhcmFtIGNvbmZpZ0V4dGVuc2lvbiBQYXJ0aWFsIGNvbmZpZyB0byBtZXJnZSBpbnRvIHRoZSBgYmFzZUNvbmZpZ2AuXG4gKi9cbmV4cG9ydCBjb25zdCBtZXJnZUNvbmZpZ3MgPSA8Q2xhc3NHcm91cElkcyBleHRlbmRzIHN0cmluZywgVGhlbWVHcm91cElkcyBleHRlbmRzIHN0cmluZyA9IG5ldmVyPihcbiAgICBiYXNlQ29uZmlnOiBBbnlDb25maWcsXG4gICAge1xuICAgICAgICBjYWNoZVNpemUsXG4gICAgICAgIHByZWZpeCxcbiAgICAgICAgZXhwZXJpbWVudGFsUGFyc2VDbGFzc05hbWUsXG4gICAgICAgIGV4dGVuZCA9IHt9LFxuICAgICAgICBvdmVycmlkZSA9IHt9LFxuICAgIH06IENvbmZpZ0V4dGVuc2lvbjxDbGFzc0dyb3VwSWRzLCBUaGVtZUdyb3VwSWRzPixcbikgPT4ge1xuICAgIG92ZXJyaWRlUHJvcGVydHkoYmFzZUNvbmZpZywgJ2NhY2hlU2l6ZScsIGNhY2hlU2l6ZSlcbiAgICBvdmVycmlkZVByb3BlcnR5KGJhc2VDb25maWcsICdwcmVmaXgnLCBwcmVmaXgpXG4gICAgb3ZlcnJpZGVQcm9wZXJ0eShiYXNlQ29uZmlnLCAnZXhwZXJpbWVudGFsUGFyc2VDbGFzc05hbWUnLCBleHBlcmltZW50YWxQYXJzZUNsYXNzTmFtZSlcblxuICAgIG92ZXJyaWRlQ29uZmlnUHJvcGVydGllcyhiYXNlQ29uZmlnLnRoZW1lLCBvdmVycmlkZS50aGVtZSlcbiAgICBvdmVycmlkZUNvbmZpZ1Byb3BlcnRpZXMoYmFzZUNvbmZpZy5jbGFzc0dyb3Vwcywgb3ZlcnJpZGUuY2xhc3NHcm91cHMpXG4gICAgb3ZlcnJpZGVDb25maWdQcm9wZXJ0aWVzKGJhc2VDb25maWcuY29uZmxpY3RpbmdDbGFzc0dyb3Vwcywgb3ZlcnJpZGUuY29uZmxpY3RpbmdDbGFzc0dyb3VwcylcbiAgICBvdmVycmlkZUNvbmZpZ1Byb3BlcnRpZXMoXG4gICAgICAgIGJhc2VDb25maWcuY29uZmxpY3RpbmdDbGFzc0dyb3VwTW9kaWZpZXJzLFxuICAgICAgICBvdmVycmlkZS5jb25mbGljdGluZ0NsYXNzR3JvdXBNb2RpZmllcnMsXG4gICAgKVxuICAgIG92ZXJyaWRlUHJvcGVydHkoYmFzZUNvbmZpZywgJ3Bvc3RmaXhMb29rdXBDbGFzc0dyb3VwcycsIG92ZXJyaWRlLnBvc3RmaXhMb29rdXBDbGFzc0dyb3VwcylcbiAgICBvdmVycmlkZVByb3BlcnR5KGJhc2VDb25maWcsICdvcmRlclNlbnNpdGl2ZU1vZGlmaWVycycsIG92ZXJyaWRlLm9yZGVyU2Vuc2l0aXZlTW9kaWZpZXJzKVxuXG4gICAgbWVyZ2VDb25maWdQcm9wZXJ0aWVzKGJhc2VDb25maWcudGhlbWUsIGV4dGVuZC50aGVtZSlcbiAgICBtZXJnZUNvbmZpZ1Byb3BlcnRpZXMoYmFzZUNvbmZpZy5jbGFzc0dyb3VwcywgZXh0ZW5kLmNsYXNzR3JvdXBzKVxuICAgIG1lcmdlQ29uZmlnUHJvcGVydGllcyhiYXNlQ29uZmlnLmNvbmZsaWN0aW5nQ2xhc3NHcm91cHMsIGV4dGVuZC5jb25mbGljdGluZ0NsYXNzR3JvdXBzKVxuICAgIG1lcmdlQ29uZmlnUHJvcGVydGllcyhcbiAgICAgICAgYmFzZUNvbmZpZy5jb25mbGljdGluZ0NsYXNzR3JvdXBNb2RpZmllcnMsXG4gICAgICAgIGV4dGVuZC5jb25mbGljdGluZ0NsYXNzR3JvdXBNb2RpZmllcnMsXG4gICAgKVxuICAgIG1lcmdlQXJyYXlQcm9wZXJ0aWVzKGJhc2VDb25maWcsIGV4dGVuZCwgJ3Bvc3RmaXhMb29rdXBDbGFzc0dyb3VwcycpXG4gICAgbWVyZ2VBcnJheVByb3BlcnRpZXMoYmFzZUNvbmZpZywgZXh0ZW5kLCAnb3JkZXJTZW5zaXRpdmVNb2RpZmllcnMnKVxuXG4gICAgcmV0dXJuIGJhc2VDb25maWdcbn1cblxuY29uc3Qgb3ZlcnJpZGVQcm9wZXJ0eSA9IDxUIGV4dGVuZHMgb2JqZWN0LCBLIGV4dGVuZHMga2V5b2YgVD4oXG4gICAgYmFzZU9iamVjdDogVCxcbiAgICBvdmVycmlkZUtleTogSyxcbiAgICBvdmVycmlkZVZhbHVlOiBUW0tdIHwgdW5kZWZpbmVkLFxuKSA9PiB7XG4gICAgaWYgKG92ZXJyaWRlVmFsdWUgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICBiYXNlT2JqZWN0W292ZXJyaWRlS2V5XSA9IG92ZXJyaWRlVmFsdWVcbiAgICB9XG59XG5cbmNvbnN0IG92ZXJyaWRlQ29uZmlnUHJvcGVydGllcyA9IChcbiAgICBiYXNlT2JqZWN0OiBQYXJ0aWFsPFJlY29yZDxzdHJpbmcsIHJlYWRvbmx5IHVua25vd25bXT4+LFxuICAgIG92ZXJyaWRlT2JqZWN0OiBQYXJ0aWFsPFJlY29yZDxzdHJpbmcsIHJlYWRvbmx5IHVua25vd25bXT4+IHwgdW5kZWZpbmVkLFxuKSA9PiB7XG4gICAgaWYgKG92ZXJyaWRlT2JqZWN0KSB7XG4gICAgICAgIGZvciAoY29uc3Qga2V5IGluIG92ZXJyaWRlT2JqZWN0KSB7XG4gICAgICAgICAgICBvdmVycmlkZVByb3BlcnR5KGJhc2VPYmplY3QsIGtleSwgb3ZlcnJpZGVPYmplY3Rba2V5XSlcbiAgICAgICAgfVxuICAgIH1cbn1cblxuY29uc3QgbWVyZ2VDb25maWdQcm9wZXJ0aWVzID0gKFxuICAgIGJhc2VPYmplY3Q6IFBhcnRpYWw8UmVjb3JkPHN0cmluZywgcmVhZG9ubHkgdW5rbm93bltdPj4sXG4gICAgbWVyZ2VPYmplY3Q6IFBhcnRpYWw8UmVjb3JkPHN0cmluZywgcmVhZG9ubHkgdW5rbm93bltdPj4gfCB1bmRlZmluZWQsXG4pID0+IHtcbiAgICBpZiAobWVyZ2VPYmplY3QpIHtcbiAgICAgICAgZm9yIChjb25zdCBrZXkgaW4gbWVyZ2VPYmplY3QpIHtcbiAgICAgICAgICAgIG1lcmdlQXJyYXlQcm9wZXJ0aWVzKGJhc2VPYmplY3QsIG1lcmdlT2JqZWN0LCBrZXkpXG4gICAgICAgIH1cbiAgICB9XG59XG5cbmNvbnN0IG1lcmdlQXJyYXlQcm9wZXJ0aWVzID0gPEtleSBleHRlbmRzIHN0cmluZz4oXG4gICAgYmFzZU9iamVjdDogUGFydGlhbDxSZWNvcmQ8Tm9JbmZlcjxLZXk+LCByZWFkb25seSB1bmtub3duW10+PixcbiAgICBtZXJnZU9iamVjdDogUGFydGlhbDxSZWNvcmQ8Tm9JbmZlcjxLZXk+LCByZWFkb25seSB1bmtub3duW10+PixcbiAgICBrZXk6IEtleSxcbikgPT4ge1xuICAgIGNvbnN0IG1lcmdlVmFsdWUgPSBtZXJnZU9iamVjdFtrZXldXG5cbiAgICBpZiAobWVyZ2VWYWx1ZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIGJhc2VPYmplY3Rba2V5XSA9IGJhc2VPYmplY3Rba2V5XSA/IGJhc2VPYmplY3Rba2V5XS5jb25jYXQobWVyZ2VWYWx1ZSkgOiBtZXJnZVZhbHVlXG4gICAgfVxufVxuIiwgImltcG9ydCB7IGNyZWF0ZVRhaWx3aW5kTWVyZ2UgfSBmcm9tICcuL2NyZWF0ZS10YWlsd2luZC1tZXJnZSdcbmltcG9ydCB7IGdldERlZmF1bHRDb25maWcgfSBmcm9tICcuL2RlZmF1bHQtY29uZmlnJ1xuaW1wb3J0IHsgbWVyZ2VDb25maWdzIH0gZnJvbSAnLi9tZXJnZS1jb25maWdzJ1xuaW1wb3J0IHsgQW55Q29uZmlnLCBDb25maWdFeHRlbnNpb24sIERlZmF1bHRDbGFzc0dyb3VwSWRzLCBEZWZhdWx0VGhlbWVHcm91cElkcyB9IGZyb20gJy4vdHlwZXMnXG5cbnR5cGUgQ3JlYXRlQ29uZmlnU3Vic2VxdWVudCA9IChjb25maWc6IEFueUNvbmZpZykgPT4gQW55Q29uZmlnXG5cbmV4cG9ydCBjb25zdCBleHRlbmRUYWlsd2luZE1lcmdlID0gPFxuICAgIEFkZGl0aW9uYWxDbGFzc0dyb3VwSWRzIGV4dGVuZHMgc3RyaW5nID0gbmV2ZXIsXG4gICAgQWRkaXRpb25hbFRoZW1lR3JvdXBJZHMgZXh0ZW5kcyBzdHJpbmcgPSBuZXZlcixcbj4oXG4gICAgY29uZmlnRXh0ZW5zaW9uOlxuICAgICAgICB8IENvbmZpZ0V4dGVuc2lvbjxcbiAgICAgICAgICAgICAgRGVmYXVsdENsYXNzR3JvdXBJZHMgfCBBZGRpdGlvbmFsQ2xhc3NHcm91cElkcyxcbiAgICAgICAgICAgICAgRGVmYXVsdFRoZW1lR3JvdXBJZHMgfCBBZGRpdGlvbmFsVGhlbWVHcm91cElkc1xuICAgICAgICAgID5cbiAgICAgICAgfCBDcmVhdGVDb25maWdTdWJzZXF1ZW50LFxuICAgIC4uLmNyZWF0ZUNvbmZpZzogQ3JlYXRlQ29uZmlnU3Vic2VxdWVudFtdXG4pID0+XG4gICAgdHlwZW9mIGNvbmZpZ0V4dGVuc2lvbiA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IGNyZWF0ZVRhaWx3aW5kTWVyZ2UoZ2V0RGVmYXVsdENvbmZpZywgY29uZmlnRXh0ZW5zaW9uLCAuLi5jcmVhdGVDb25maWcpXG4gICAgICAgIDogY3JlYXRlVGFpbHdpbmRNZXJnZShcbiAgICAgICAgICAgICAgKCkgPT4gbWVyZ2VDb25maWdzKGdldERlZmF1bHRDb25maWcoKSwgY29uZmlnRXh0ZW5zaW9uKSxcbiAgICAgICAgICAgICAgLi4uY3JlYXRlQ29uZmlnLFxuICAgICAgICAgIClcbiIsICJpbXBvcnQgeyBjcmVhdGVUYWlsd2luZE1lcmdlIH0gZnJvbSAnLi9jcmVhdGUtdGFpbHdpbmQtbWVyZ2UnXG5pbXBvcnQgeyBnZXREZWZhdWx0Q29uZmlnIH0gZnJvbSAnLi9kZWZhdWx0LWNvbmZpZydcblxuZXhwb3J0IGNvbnN0IHR3TWVyZ2UgPSBjcmVhdGVUYWlsd2luZE1lcmdlKGdldERlZmF1bHRDb25maWcpXG4iLCAiaW1wb3J0IHsgdHlwZSBDbGFzc1ZhbHVlLCBjbHN4IH0gZnJvbSBcImNsc3hcIjtcbmltcG9ydCB7IGV4dGVuZFRhaWx3aW5kTWVyZ2UgfSBmcm9tIFwidGFpbHdpbmQtbWVyZ2VcIjtcblxuY29uc3QgdHdNZXJnZSA9IGV4dGVuZFRhaWx3aW5kTWVyZ2Uoe1xuICBleHRlbmQ6IHtcbiAgICB0aGVtZToge1xuICAgICAgcmFkaXVzOiBbXCJjb250cm9sXCJdLFxuICAgICAgdGV4dDogW1widWktc21cIiwgXCJ1aS14c1wiXSxcbiAgICB9LFxuICB9LFxufSk7XG5cbmV4cG9ydCBmdW5jdGlvbiBjbiguLi5pbnB1dHM6IENsYXNzVmFsdWVbXSkge1xuICByZXR1cm4gdHdNZXJnZShjbHN4KGlucHV0cykpO1xufVxuXG50eXBlIENsYXNzTmFtZVByb3A8U3RhdGU+ID1cbiAgc3RyaW5nIHwgKChzdGF0ZTogU3RhdGUpID0+IHN0cmluZyB8IHVuZGVmaW5lZCkgfCB1bmRlZmluZWQ7XG5cbmV4cG9ydCBmdW5jdGlvbiB3aXRoQ2xhc3NOYW1lPFN0YXRlPihcbiAgY2xhc3NOYW1lOiBDbGFzc05hbWVQcm9wPFN0YXRlPixcbiAgLi4uYmFzZTogQ2xhc3NWYWx1ZVtdXG4pOiBzdHJpbmcgfCAoKHN0YXRlOiBTdGF0ZSkgPT4gc3RyaW5nKSB7XG4gIGlmICh0eXBlb2YgY2xhc3NOYW1lID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICByZXR1cm4gKHN0YXRlOiBTdGF0ZSkgPT4gY24oLi4uYmFzZSwgY2xhc3NOYW1lKHN0YXRlKSk7XG4gIH1cbiAgcmV0dXJuIGNuKC4uLmJhc2UsIGNsYXNzTmFtZSk7XG59XG4iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBGaWVsZCB9IGZyb20gXCIuLi9maWVsZC9pbmRleC5tanNcIjtcbmltcG9ydCB7IGpzeCBhcyBfanN4IH0gZnJvbSBcInJlYWN0L2pzeC1ydW50aW1lXCI7XG4vKipcbiAqIEEgbmF0aXZlIGlucHV0IGVsZW1lbnQgdGhhdCBhdXRvbWF0aWNhbGx5IHdvcmtzIHdpdGggW0ZpZWxkXShodHRwczovL2Jhc2UtdWkuY29tL3JlYWN0L2NvbXBvbmVudHMvZmllbGQpLlxuICogUmVuZGVycyBhbiBgPGlucHV0PmAgZWxlbWVudC5cbiAqXG4gKiBEb2N1bWVudGF0aW9uOiBbQmFzZSBVSSBJbnB1dF0oaHR0cHM6Ly9iYXNlLXVpLmNvbS9yZWFjdC9jb21wb25lbnRzL2lucHV0KVxuICovXG5leHBvcnQgY29uc3QgSW5wdXQgPSAvKiNfX1BVUkVfXyovUmVhY3QuZm9yd2FyZFJlZihmdW5jdGlvbiBJbnB1dChwcm9wcywgZm9yd2FyZGVkUmVmKSB7XG4gIHJldHVybiAvKiNfX1BVUkVfXyovX2pzeChGaWVsZC5Db250cm9sLCB7XG4gICAgcmVmOiBmb3J3YXJkZWRSZWYsXG4gICAgLi4ucHJvcHNcbiAgfSk7XG59KTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIElucHV0LmRpc3BsYXlOYW1lID0gXCJJbnB1dFwiOyIsICJleHBvcnQgeyBGaWVsZFJvb3QgYXMgUm9vdCB9IGZyb20gXCIuL3Jvb3QvRmllbGRSb290Lm1qc1wiO1xuZXhwb3J0IHsgRmllbGRMYWJlbCBhcyBMYWJlbCB9IGZyb20gXCIuL2xhYmVsL0ZpZWxkTGFiZWwubWpzXCI7XG5leHBvcnQgeyBGaWVsZEVycm9yIGFzIEVycm9yIH0gZnJvbSBcIi4vZXJyb3IvRmllbGRFcnJvci5tanNcIjtcbmV4cG9ydCB7IEZpZWxkRGVzY3JpcHRpb24gYXMgRGVzY3JpcHRpb24gfSBmcm9tIFwiLi9kZXNjcmlwdGlvbi9GaWVsZERlc2NyaXB0aW9uLm1qc1wiO1xuZXhwb3J0IHsgRmllbGRDb250cm9sIGFzIENvbnRyb2wgfSBmcm9tIFwiLi9jb250cm9sL0ZpZWxkQ29udHJvbC5tanNcIjtcbmV4cG9ydCB7IEZpZWxkVmFsaWRpdHkgYXMgVmFsaWRpdHkgfSBmcm9tIFwiLi92YWxpZGl0eS9GaWVsZFZhbGlkaXR5Lm1qc1wiO1xuZXhwb3J0IHsgRmllbGRJdGVtIGFzIEl0ZW0gfSBmcm9tIFwiLi9pdGVtL0ZpZWxkSXRlbS5tanNcIjsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VJc29MYXlvdXRFZmZlY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VJc29MYXlvdXRFZmZlY3QnO1xuaW1wb3J0IHsgdXNlU3RhYmxlQ2FsbGJhY2sgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VTdGFibGVDYWxsYmFjayc7XG5pbXBvcnQgeyBGaWVsZFJvb3RDb250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1yb290LWNvbnRleHQvRmllbGRSb290Q29udGV4dC5tanNcIjtcbmltcG9ydCB7IERFRkFVTFRfVkFMSURJVFlfU1RBVEUsIGZpZWxkVmFsaWRpdHlNYXBwaW5nIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1jb25zdGFudHMvY29uc3RhbnRzLm1qc1wiO1xuaW1wb3J0IHsgdXNlRmllbGRzZXRSb290Q29udGV4dCB9IGZyb20gXCIuLi8uLi9maWVsZHNldC9yb290L0ZpZWxkc2V0Um9vdENvbnRleHQubWpzXCI7XG5pbXBvcnQgeyB1c2VGb3JtQ29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZm9ybS1jb250ZXh0L0Zvcm1Db250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgTGFiZWxhYmxlUHJvdmlkZXIgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci9pbmRleC5tanNcIjtcbmltcG9ydCB7IHVzZVJlbmRlckVsZW1lbnQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3VzZVJlbmRlckVsZW1lbnQubWpzXCI7XG5pbXBvcnQgeyB1c2VGaWVsZFZhbGlkYXRpb24gfSBmcm9tIFwiLi91c2VGaWVsZFZhbGlkYXRpb24ubWpzXCI7XG5pbXBvcnQgeyB1c2VGaWVsZENvbnRyb2xSZWdpc3RyYXRpb24gfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLXJlZ2lzdGVyLWNvbnRyb2wvdXNlRmllbGRDb250cm9sUmVnaXN0cmF0aW9uLm1qc1wiO1xuXG4vKipcbiAqIEBpbnRlcm5hbFxuICovXG5pbXBvcnQgeyBqc3ggYXMgX2pzeCB9IGZyb20gXCJyZWFjdC9qc3gtcnVudGltZVwiO1xuY29uc3QgRmllbGRSb290SW5uZXIgPSAvKiNfX1BVUkVfXyovUmVhY3QuZm9yd2FyZFJlZihmdW5jdGlvbiBGaWVsZFJvb3RJbm5lcihjb21wb25lbnRQcm9wcywgZm9yd2FyZGVkUmVmKSB7XG4gIGNvbnN0IHtcbiAgICBlcnJvcnMsXG4gICAgdmFsaWRhdGlvbk1vZGU6IGZvcm1WYWxpZGF0aW9uTW9kZSxcbiAgICBzdWJtaXRDb3VudFJlZlxuICB9ID0gdXNlRm9ybUNvbnRleHQoKTtcbiAgY29uc3Qge1xuICAgIHJlbmRlcixcbiAgICBjbGFzc05hbWUsXG4gICAgdmFsaWRhdGU6IHZhbGlkYXRlUHJvcCxcbiAgICB2YWxpZGF0aW9uRGVib3VuY2VUaW1lID0gMCxcbiAgICB2YWxpZGF0aW9uTW9kZSA9IGZvcm1WYWxpZGF0aW9uTW9kZSxcbiAgICBuYW1lLFxuICAgIGRpc2FibGVkOiBkaXNhYmxlZFByb3AgPSBmYWxzZSxcbiAgICBpbnZhbGlkOiBpbnZhbGlkUHJvcCxcbiAgICBkaXJ0eTogZGlydHlQcm9wLFxuICAgIHRvdWNoZWQ6IHRvdWNoZWRQcm9wLFxuICAgIGFjdGlvbnNSZWYsXG4gICAgc3R5bGUsXG4gICAgLi4uZWxlbWVudFByb3BzXG4gIH0gPSBjb21wb25lbnRQcm9wcztcbiAgY29uc3QgZGlzYWJsZWRGaWVsZHNldCA9IHVzZUZpZWxkc2V0Um9vdENvbnRleHQodHJ1ZSk/LmRpc2FibGVkO1xuICBjb25zdCB2YWxpZGF0ZSA9IHVzZVN0YWJsZUNhbGxiYWNrKHZhbGlkYXRlUHJvcCB8fCAoKCkgPT4gbnVsbCkpO1xuICBjb25zdCBkaXNhYmxlZCA9IGRpc2FibGVkRmllbGRzZXQgfHwgZGlzYWJsZWRQcm9wO1xuICBjb25zdCBbdG91Y2hlZFN0YXRlLCBzZXRUb3VjaGVkVW53cmFwcGVkXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKTtcbiAgY29uc3QgW2RpcnR5U3RhdGUsIHNldERpcnR5VW53cmFwcGVkXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKTtcbiAgY29uc3QgW2ZpbGxlZCwgc2V0RmlsbGVkXSA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKTtcbiAgY29uc3QgW2ZvY3VzZWQsIHNldEZvY3VzZWRdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBmb2N1c093bmVyUmVmID0gUmVhY3QudXNlUmVmKHVuZGVmaW5lZCk7XG4gIGNvbnN0IGRpcnR5ID0gZGlydHlQcm9wID8/IGRpcnR5U3RhdGU7XG4gIGNvbnN0IHRvdWNoZWQgPSB0b3VjaGVkUHJvcCA/PyB0b3VjaGVkU3RhdGU7XG4gIGNvbnN0IG1hcmtlZERpcnR5UmVmID0gUmVhY3QudXNlUmVmKGRpcnR5KTtcbiAgY29uc3QgcmVnaXN0ZXJlZEZpZWxkSWRSZWYgPSBSZWFjdC51c2VSZWYodW5kZWZpbmVkKTtcbiAgY29uc3QgW3JlZ2lzdGVyZWRGaWVsZE5hbWUsIHNldFJlZ2lzdGVyZWRGaWVsZE5hbWVdID0gUmVhY3QudXNlU3RhdGUoKTtcbiAgY29uc3QgZWZmZWN0aXZlTmFtZSA9IG5hbWUgPz8gcmVnaXN0ZXJlZEZpZWxkTmFtZTtcbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBpZiAoZGlydHlQcm9wICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIG1hcmtlZERpcnR5UmVmLmN1cnJlbnQgPSBkaXJ0eVByb3A7XG4gICAgfVxuICB9LCBbZGlydHlQcm9wXSk7XG4gIGNvbnN0IHNldERpcnR5ID0gdXNlU3RhYmxlQ2FsbGJhY2sodmFsdWUgPT4ge1xuICAgIGlmIChkaXJ0eVByb3AgIT09IHVuZGVmaW5lZCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodmFsdWUpIHtcbiAgICAgIG1hcmtlZERpcnR5UmVmLmN1cnJlbnQgPSB0cnVlO1xuICAgIH1cbiAgICBzZXREaXJ0eVVud3JhcHBlZCh2YWx1ZSk7XG4gIH0pO1xuICBjb25zdCBzZXRUb3VjaGVkID0gdXNlU3RhYmxlQ2FsbGJhY2sodmFsdWUgPT4ge1xuICAgIGlmICh0b3VjaGVkUHJvcCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHNldFRvdWNoZWRVbndyYXBwZWQodmFsdWUpO1xuICB9KTtcbiAgY29uc3Qgc2hvdWxkVmFsaWRhdGVPbkNoYW5nZSA9IHVzZVN0YWJsZUNhbGxiYWNrKCgpID0+IHZhbGlkYXRpb25Nb2RlID09PSAnb25DaGFuZ2UnIHx8IHZhbGlkYXRpb25Nb2RlID09PSAnb25TdWJtaXQnICYmIHN1Ym1pdENvdW50UmVmLmN1cnJlbnQgPiAwKTtcbiAgY29uc3QgZm9ybUVycm9yID0gZWZmZWN0aXZlTmFtZSAmJiBPYmplY3QuaGFzT3duKGVycm9ycywgZWZmZWN0aXZlTmFtZSkgPyBlcnJvcnNbZWZmZWN0aXZlTmFtZV0gOiBudWxsO1xuICBjb25zdCBoYXNGb3JtRXJyb3IgPSAhIShBcnJheS5pc0FycmF5KGZvcm1FcnJvcikgPyBmb3JtRXJyb3IubGVuZ3RoIDogZm9ybUVycm9yKTtcbiAgY29uc3QgaW52YWxpZCA9IGludmFsaWRQcm9wID09PSB0cnVlIHx8IGhhc0Zvcm1FcnJvcjtcbiAgY29uc3QgW3ZhbGlkaXR5RGF0YSwgc2V0VmFsaWRpdHlEYXRhXSA9IFJlYWN0LnVzZVN0YXRlKHtcbiAgICBzdGF0ZTogREVGQVVMVF9WQUxJRElUWV9TVEFURSxcbiAgICBlcnJvcjogJycsXG4gICAgZXJyb3JzOiBbXSxcbiAgICB2YWx1ZTogbnVsbCxcbiAgICBpbml0aWFsVmFsdWU6IG51bGxcbiAgfSk7XG5cbiAgLy8gQXBwLWNvbnRyb2xsZWQgaW52YWxpZGl0eSAodGhlIGBpbnZhbGlkYCBwcm9wIGFuZCBgPEZvcm0+YCBlcnJvcnMpIGtlZXBzIHRoZSBmaWVsZCBtYXJrZWRcbiAgLy8gaW52YWxpZCBldmVuIHdoaWxlIGRpc2FibGVkLiBPbmx5IGNvbXB1dGVkIHZhbGlkaXR5IChuYXRpdmUgY29uc3RyYWludHMgYW5kIGB2YWxpZGF0ZWApXG4gIC8vIGlzIHN1cHByZXNzZWQgd2hlbiBkaXNhYmxlZCwgbWF0Y2hpbmcgYDpkaXNhYmxlZGAgbm90IHBhcnRpY2lwYXRpbmcgaW4gY29uc3RyYWludCB2YWxpZGF0aW9uLlxuICBjb25zdCB2YWxpZCA9ICFpbnZhbGlkICYmIChkaXNhYmxlZCA/IG51bGwgOiB2YWxpZGl0eURhdGEuc3RhdGUudmFsaWQpO1xuICBjb25zdCBzdGF0ZSA9IFJlYWN0LnVzZU1lbW8oKCkgPT4gKHtcbiAgICBkaXNhYmxlZCxcbiAgICB0b3VjaGVkLFxuICAgIGRpcnR5LFxuICAgIHZhbGlkLFxuICAgIGZpbGxlZCxcbiAgICBmb2N1c2VkXG4gIH0pLCBbZGlzYWJsZWQsIHRvdWNoZWQsIGRpcnR5LCB2YWxpZCwgZmlsbGVkLCBmb2N1c2VkXSk7XG4gIGNvbnN0IHZhbGlkYXRpb24gPSB1c2VGaWVsZFZhbGlkYXRpb24oe1xuICAgIHNldFZhbGlkaXR5RGF0YSxcbiAgICB2YWxpZGF0ZSxcbiAgICB2YWxpZGl0eURhdGEsXG4gICAgdmFsaWRhdGlvbkRlYm91bmNlVGltZSxcbiAgICBpbnZhbGlkLFxuICAgIG1hcmtlZERpcnR5UmVmLFxuICAgIHN0YXRlLFxuICAgIHNob3VsZFZhbGlkYXRlT25DaGFuZ2UsXG4gICAgdmFsaWRhdGlvbk1vZGUsXG4gICAgcmVnaXN0ZXJlZEZpZWxkSWRSZWZcbiAgfSk7XG4gIGNvbnN0IFt2YWxpZGF0ZUZpZWxkQ29udHJvbCwgcmVnaXN0ZXJGaWVsZENvbnRyb2xdID0gdXNlRmllbGRDb250cm9sUmVnaXN0cmF0aW9uKHtcbiAgICBjaGFuZ2U6IHZhbGlkYXRpb24uY2hhbmdlLFxuICAgIGNvbW1pdDogdmFsaWRhdGlvbi5jb21taXQsXG4gICAgaW52YWxpZCxcbiAgICBtYXJrZWREaXJ0eVJlZixcbiAgICBuYW1lLFxuICAgIHNldFJlZ2lzdGVyZWRGaWVsZE5hbWUsXG4gICAgcmVnaXN0ZXJlZEZpZWxkSWRSZWYsXG4gICAgc2V0VmFsaWRpdHlEYXRhLFxuICAgIHZhbGlkaXR5RGF0YVxuICB9KTtcbiAgUmVhY3QudXNlSW1wZXJhdGl2ZUhhbmRsZShhY3Rpb25zUmVmLCAoKSA9PiAoe1xuICAgIHZhbGlkYXRlOiB2YWxpZGF0ZUZpZWxkQ29udHJvbFxuICB9KSwgW3ZhbGlkYXRlRmllbGRDb250cm9sXSk7XG4gIGNvbnN0IGNvbnRleHRWYWx1ZSA9IFJlYWN0LnVzZU1lbW8oKCkgPT4gKHtcbiAgICBpbnZhbGlkLFxuICAgIG5hbWU6IGVmZmVjdGl2ZU5hbWUsXG4gICAgdmFsaWRpdHlEYXRhLFxuICAgIHNldFZhbGlkaXR5RGF0YSxcbiAgICBkaXNhYmxlZCxcbiAgICBzZXRUb3VjaGVkLFxuICAgIHNldERpcnR5LFxuICAgIHNldEZpbGxlZCxcbiAgICBzZXRGb2N1c2VkLFxuICAgIGZvY3VzT3duZXJSZWYsXG4gICAgdmFsaWRhdGlvbk1vZGUsXG4gICAgc2hvdWxkVmFsaWRhdGVPbkNoYW5nZSxcbiAgICBzdGF0ZSxcbiAgICByZWdpc3RlckZpZWxkQ29udHJvbCxcbiAgICB2YWxpZGF0aW9uXG4gIH0pLCBbaW52YWxpZCwgZWZmZWN0aXZlTmFtZSwgdmFsaWRpdHlEYXRhLCBkaXNhYmxlZCwgc2V0VG91Y2hlZCwgc2V0RGlydHksIHNldEZpbGxlZCwgc2V0Rm9jdXNlZCwgdmFsaWRhdGlvbk1vZGUsIHNob3VsZFZhbGlkYXRlT25DaGFuZ2UsIHN0YXRlLCByZWdpc3RlckZpZWxkQ29udHJvbCwgdmFsaWRhdGlvbl0pO1xuICBjb25zdCBlbGVtZW50ID0gdXNlUmVuZGVyRWxlbWVudCgnZGl2JywgY29tcG9uZW50UHJvcHMsIHtcbiAgICByZWY6IGZvcndhcmRlZFJlZixcbiAgICBzdGF0ZSxcbiAgICBwcm9wczogZWxlbWVudFByb3BzLFxuICAgIHN0YXRlQXR0cmlidXRlc01hcHBpbmc6IGZpZWxkVmFsaWRpdHlNYXBwaW5nXG4gIH0pO1xuICByZXR1cm4gLyojX19QVVJFX18qL19qc3goRmllbGRSb290Q29udGV4dC5Qcm92aWRlciwge1xuICAgIHZhbHVlOiBjb250ZXh0VmFsdWUsXG4gICAgY2hpbGRyZW46IGVsZW1lbnRcbiAgfSk7XG59KTtcblxuLyoqXG4gKiBHcm91cHMgYWxsIHBhcnRzIG9mIHRoZSBmaWVsZC5cbiAqIFJlbmRlcnMgYSBgPGRpdj5gIGVsZW1lbnQuXG4gKlxuICogRG9jdW1lbnRhdGlvbjogW0Jhc2UgVUkgRmllbGRdKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9maWVsZClcbiAqL1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgRmllbGRSb290SW5uZXIuZGlzcGxheU5hbWUgPSBcIkZpZWxkUm9vdElubmVyXCI7XG5leHBvcnQgY29uc3QgRmllbGRSb290ID0gLyojX19QVVJFX18qL1JlYWN0LmZvcndhcmRSZWYoZnVuY3Rpb24gRmllbGRSb290KGNvbXBvbmVudFByb3BzLCBmb3J3YXJkZWRSZWYpIHtcbiAgcmV0dXJuIC8qI19fUFVSRV9fKi9fanN4KExhYmVsYWJsZVByb3ZpZGVyLCB7XG4gICAgY2hpbGRyZW46IC8qI19fUFVSRV9fKi9fanN4KEZpZWxkUm9vdElubmVyLCB7XG4gICAgICAuLi5jb21wb25lbnRQcm9wcyxcbiAgICAgIHJlZjogZm9yd2FyZGVkUmVmXG4gICAgfSlcbiAgfSk7XG59KTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIEZpZWxkUm9vdC5kaXNwbGF5TmFtZSA9IFwiRmllbGRSb290XCI7IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0IF9mb3JtYXRFcnJvck1lc3NhZ2UgZnJvbSBcIkBiYXNlLXVpL3V0aWxzL2Zvcm1hdEVycm9yTWVzc2FnZVwiO1xuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgRU1QVFlfT0JKRUNUIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvZW1wdHknO1xuaW1wb3J0IHsgTk9PUCB9IGZyb20gXCIuLi9ub29wLm1qc1wiO1xuaW1wb3J0IHsgREVGQVVMVF9GSUVMRF9ST09UX1NUQVRFLCBERUZBVUxUX1ZBTElESVRZX1NUQVRFIH0gZnJvbSBcIi4uL2ZpZWxkLWNvbnN0YW50cy9jb25zdGFudHMubWpzXCI7XG5leHBvcnQgY29uc3QgREVGQVVMVF9GSUVMRF9ST09UX0NPTlRFWFQgPSB7XG4gIGludmFsaWQ6IHVuZGVmaW5lZCxcbiAgbmFtZTogdW5kZWZpbmVkLFxuICB2YWxpZGl0eURhdGE6IHtcbiAgICBzdGF0ZTogREVGQVVMVF9WQUxJRElUWV9TVEFURSxcbiAgICBlcnJvcnM6IFtdLFxuICAgIGVycm9yOiAnJyxcbiAgICB2YWx1ZTogJycsXG4gICAgaW5pdGlhbFZhbHVlOiBudWxsXG4gIH0sXG4gIHNldFZhbGlkaXR5RGF0YTogTk9PUCxcbiAgZGlzYWJsZWQ6IHVuZGVmaW5lZCxcbiAgc2V0VG91Y2hlZDogTk9PUCxcbiAgc2V0RGlydHk6IE5PT1AsXG4gIHNldEZpbGxlZDogTk9PUCxcbiAgc2V0Rm9jdXNlZDogTk9PUCxcbiAgZm9jdXNPd25lclJlZjoge1xuICAgIGN1cnJlbnQ6IHVuZGVmaW5lZFxuICB9LFxuICB2YWxpZGF0aW9uTW9kZTogJ29uU3VibWl0JyxcbiAgc2hvdWxkVmFsaWRhdGVPbkNoYW5nZTogKCkgPT4gZmFsc2UsXG4gIHN0YXRlOiBERUZBVUxUX0ZJRUxEX1JPT1RfU1RBVEUsXG4gIHJlZ2lzdGVyRmllbGRDb250cm9sOiBOT09QLFxuICB2YWxpZGF0aW9uOiB7XG4gICAgZ2V0VmFsaWRhdGlvblByb3BzOiAoX2Rpc2FibGVkLCBwcm9wcyA9IEVNUFRZX09CSkVDVCkgPT4gcHJvcHMsXG4gICAgaW5wdXRSZWY6IHtcbiAgICAgIGN1cnJlbnQ6IG51bGxcbiAgICB9LFxuICAgIHJlZ2lzdGVyZWRJbnB1dHM6IG5ldyBNYXAoKSxcbiAgICByZWdpc3RlcklucHV0OiBOT09QLFxuICAgIGdldElucHV0Q29udHJvbDogKCkgPT4gbnVsbCxcbiAgICBjb21taXQ6IGFzeW5jICgpID0+IHt9LFxuICAgIGNoYW5nZTogTk9PUFxuICB9XG59O1xuZXhwb3J0IGNvbnN0IEZpZWxkUm9vdENvbnRleHQgPSAvKiNfX1BVUkVfXyovUmVhY3QuY3JlYXRlQ29udGV4dChERUZBVUxUX0ZJRUxEX1JPT1RfQ09OVEVYVCk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBGaWVsZFJvb3RDb250ZXh0LmRpc3BsYXlOYW1lID0gXCJGaWVsZFJvb3RDb250ZXh0XCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlRmllbGRSb290Q29udGV4dChvcHRpb25hbCA9IHRydWUpIHtcbiAgY29uc3QgY29udGV4dCA9IFJlYWN0LnVzZUNvbnRleHQoRmllbGRSb290Q29udGV4dCk7XG4gIGlmIChjb250ZXh0LnNldFZhbGlkaXR5RGF0YSA9PT0gTk9PUCAmJiAhb3B0aW9uYWwpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiID8gJ0Jhc2UgVUk6IEZpZWxkUm9vdENvbnRleHQgaXMgbWlzc2luZy4gRmllbGQgcGFydHMgbXVzdCBiZSBwbGFjZWQgd2l0aGluIDxGaWVsZC5Sb290Pi4nIDogX2Zvcm1hdEVycm9yTWVzc2FnZSgyOCkpO1xuICB9XG4gIHJldHVybiBjb250ZXh0O1xufSIsICIvKipcbiAqIFByZXNlbnQgd2hlbiB0aGUgZmllbGQgaXMgZGlzYWJsZWQuXG4gKi9cbmV4cG9ydCBjb25zdCBkaXNhYmxlZCA9ICdkYXRhLWRpc2FibGVkJztcbi8qKlxuICogUHJlc2VudCB3aGVuIHRoZSBmaWVsZCBpcyBpbiBhIHZhbGlkIHN0YXRlLlxuICovXG5leHBvcnQgY29uc3QgdmFsaWQgPSAnZGF0YS12YWxpZCc7XG4vKipcbiAqIFByZXNlbnQgd2hlbiB0aGUgZmllbGQgaXMgaW4gYW4gaW52YWxpZCBzdGF0ZS5cbiAqL1xuZXhwb3J0IGNvbnN0IGludmFsaWQgPSAnZGF0YS1pbnZhbGlkJztcbi8qKlxuICogUHJlc2VudCB3aGVuIHRoZSBmaWVsZCBoYXMgYmVlbiB0b3VjaGVkLlxuICovXG5leHBvcnQgY29uc3QgdG91Y2hlZCA9ICdkYXRhLXRvdWNoZWQnO1xuLyoqXG4gKiBQcmVzZW50IHdoZW4gdGhlIGZpZWxkJ3MgdmFsdWUgaGFzIGNoYW5nZWQuXG4gKi9cbmV4cG9ydCBjb25zdCBkaXJ0eSA9ICdkYXRhLWRpcnR5Jztcbi8qKlxuICogUHJlc2VudCB3aGVuIHRoZSBmaWVsZCBpcyBmaWxsZWQuXG4gKi9cbmV4cG9ydCBjb25zdCBmaWxsZWQgPSAnZGF0YS1maWxsZWQnO1xuLyoqXG4gKiBQcmVzZW50IHdoZW4gdGhlIGZpZWxkIGNvbnRyb2wgaXMgZm9jdXNlZC5cbiAqL1xuZXhwb3J0IGNvbnN0IGZvY3VzZWQgPSAnZGF0YS1mb2N1c2VkJzsiLCAiaW1wb3J0ICogYXMgRmllbGRDb250cm9sRGF0YUF0dHJpYnV0ZXMgZnJvbSBcIi4uLy4uL2ZpZWxkL2NvbnRyb2wvRmllbGRDb250cm9sRGF0YUF0dHJpYnV0ZXMubWpzXCI7XG5leHBvcnQgY29uc3QgREVGQVVMVF9WQUxJRElUWV9TVEFURSA9IHtcbiAgYmFkSW5wdXQ6IGZhbHNlLFxuICBjdXN0b21FcnJvcjogZmFsc2UsXG4gIHBhdHRlcm5NaXNtYXRjaDogZmFsc2UsXG4gIHJhbmdlT3ZlcmZsb3c6IGZhbHNlLFxuICByYW5nZVVuZGVyZmxvdzogZmFsc2UsXG4gIHN0ZXBNaXNtYXRjaDogZmFsc2UsXG4gIHRvb0xvbmc6IGZhbHNlLFxuICB0b29TaG9ydDogZmFsc2UsXG4gIHR5cGVNaXNtYXRjaDogZmFsc2UsXG4gIHZhbGlkOiBudWxsLFxuICB2YWx1ZU1pc3Npbmc6IGZhbHNlXG59O1xuZXhwb3J0IGNvbnN0IERFRkFVTFRfRklFTERfU1RBVEVfQVRUUklCVVRFUyA9IHtcbiAgdmFsaWQ6IG51bGwsXG4gIHRvdWNoZWQ6IGZhbHNlLFxuICBkaXJ0eTogZmFsc2UsXG4gIGZpbGxlZDogZmFsc2UsXG4gIGZvY3VzZWQ6IGZhbHNlXG59O1xuZXhwb3J0IGNvbnN0IERFRkFVTFRfRklFTERfUk9PVF9TVEFURSA9IHtcbiAgZGlzYWJsZWQ6IGZhbHNlLFxuICAuLi5ERUZBVUxUX0ZJRUxEX1NUQVRFX0FUVFJJQlVURVNcbn07XG5leHBvcnQgY29uc3QgZmllbGRWYWxpZGl0eU1hcHBpbmcgPSB7XG4gIHZhbGlkKHZhbHVlKSB7XG4gICAgaWYgKHZhbHVlID09PSBudWxsKSB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gICAgaWYgKHZhbHVlKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBbRmllbGRDb250cm9sRGF0YUF0dHJpYnV0ZXMudmFsaWRdOiAnJ1xuICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgIFtGaWVsZENvbnRyb2xEYXRhQXR0cmlidXRlcy5pbnZhbGlkXTogJydcbiAgICB9O1xuICB9XG59OyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCBfZm9ybWF0RXJyb3JNZXNzYWdlIGZyb20gXCJAYmFzZS11aS91dGlscy9mb3JtYXRFcnJvck1lc3NhZ2VcIjtcbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmV4cG9ydCBjb25zdCBGaWVsZHNldFJvb3RDb250ZXh0ID0gLyojX19QVVJFX18qL1JlYWN0LmNyZWF0ZUNvbnRleHQodW5kZWZpbmVkKTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIEZpZWxkc2V0Um9vdENvbnRleHQuZGlzcGxheU5hbWUgPSBcIkZpZWxkc2V0Um9vdENvbnRleHRcIjtcbmV4cG9ydCBmdW5jdGlvbiB1c2VGaWVsZHNldFJvb3RDb250ZXh0KG9wdGlvbmFsID0gZmFsc2UpIHtcbiAgY29uc3QgY29udGV4dCA9IFJlYWN0LnVzZUNvbnRleHQoRmllbGRzZXRSb290Q29udGV4dCk7XG4gIGlmICghY29udGV4dCAmJiAhb3B0aW9uYWwpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiID8gJ0Jhc2UgVUk6IEZpZWxkc2V0Um9vdENvbnRleHQgaXMgbWlzc2luZy4gRmllbGRzZXQgcGFydHMgbXVzdCBiZSBwbGFjZWQgd2l0aGluIDxGaWVsZHNldC5Sb290Pi4nIDogX2Zvcm1hdEVycm9yTWVzc2FnZSg4NikpO1xuICB9XG4gIHJldHVybiBjb250ZXh0O1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IE5PT1AgfSBmcm9tIFwiLi4vbm9vcC5tanNcIjtcbmV4cG9ydCBjb25zdCBGb3JtQ29udGV4dCA9IC8qI19fUFVSRV9fKi9SZWFjdC5jcmVhdGVDb250ZXh0KHtcbiAgZWxlbWVudFJlZjoge1xuICAgIGN1cnJlbnQ6IG51bGxcbiAgfSxcbiAgZm9ybVJlZjoge1xuICAgIGN1cnJlbnQ6IHtcbiAgICAgIGZpZWxkczogbmV3IE1hcCgpXG4gICAgfVxuICB9LFxuICBlcnJvcnM6IHt9LFxuICBjbGVhckVycm9yczogTk9PUCxcbiAgdmFsaWRhdGlvbk1vZGU6ICdvblN1Ym1pdCcsXG4gIHN1Ym1pdENvdW50UmVmOiB7XG4gICAgY3VycmVudDogMFxuICB9XG59KTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIEZvcm1Db250ZXh0LmRpc3BsYXlOYW1lID0gXCJGb3JtQ29udGV4dFwiO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUZvcm1Db250ZXh0KCkge1xuICByZXR1cm4gUmVhY3QudXNlQ29udGV4dChGb3JtQ29udGV4dCk7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlU3RhYmxlQ2FsbGJhY2sgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VTdGFibGVDYWxsYmFjayc7XG5pbXBvcnQgeyB1c2VSZWZXaXRoSW5pdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVJlZldpdGhJbml0JztcbmltcG9ydCB7IHVzZUJhc2VVaUlkIH0gZnJvbSBcIi4uL3VzZUJhc2VVaUlkLm1qc1wiO1xuaW1wb3J0IHsgTGFiZWxhYmxlQ29udGV4dCwgdXNlTGFiZWxhYmxlQ29udGV4dCB9IGZyb20gXCIuL0xhYmVsYWJsZUNvbnRleHQubWpzXCI7XG5pbXBvcnQgeyBqc3ggYXMgX2pzeCB9IGZyb20gXCJyZWFjdC9qc3gtcnVudGltZVwiO1xuZXhwb3J0IGNvbnN0IExhYmVsYWJsZVByb3ZpZGVyID0gZnVuY3Rpb24gTGFiZWxhYmxlUHJvdmlkZXIocHJvcHMpIHtcbiAgY29uc3QgZGVmYXVsdElkID0gdXNlQmFzZVVpSWQoKTtcbiAgY29uc3QgW2NvbnRyb2xJZFN0YXRlLCBzZXRDb250cm9sSWRTdGF0ZV0gPSBSZWFjdC51c2VTdGF0ZShkZWZhdWx0SWQpO1xuICBjb25zdCBbbGFiZWxJZCwgc2V0TGFiZWxJZF0gPSBSZWFjdC51c2VTdGF0ZSgpO1xuICBjb25zdCBbbWVzc2FnZUlkcywgc2V0TWVzc2FnZUlkc10gPSBSZWFjdC51c2VTdGF0ZShbXSk7XG5cbiAgLy8gYHVuZGVmaW5lZGAgb25seSBzdXJ2aXZlcyB1bnRpbCB0aGUgUmVhY3QgMTcgZmFsbGJhY2sgaWQgaXMgYXNzaWduZWQuIERvIG5vdCB1c2UgYD8/YDpcbiAgLy8gYG51bGxgIGRlbGliZXJhdGVseSBzdXBwcmVzc2VzIGBodG1sRm9yYC5cbiAgY29uc3QgY29udHJvbElkID0gY29udHJvbElkU3RhdGUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRJZCA6IGNvbnRyb2xJZFN0YXRlO1xuICBjb25zdCByZWdpc3RyYXRpb25zUmVmID0gdXNlUmVmV2l0aEluaXQoKCkgPT4gbmV3IE1hcCgpKTtcbiAgY29uc3Qge1xuICAgIG1lc3NhZ2VJZHM6IHBhcmVudE1lc3NhZ2VJZHNcbiAgfSA9IHVzZUxhYmVsYWJsZUNvbnRleHQoKTtcbiAgY29uc3QgcmVnaXN0ZXJDb250cm9sSWQgPSB1c2VTdGFibGVDYWxsYmFjaygoc291cmNlLCBuZXh0SWQpID0+IHtcbiAgICBjb25zdCByZWdpc3RyYXRpb25zID0gcmVnaXN0cmF0aW9uc1JlZi5jdXJyZW50O1xuICAgIGlmIChuZXh0SWQgPT09IHVuZGVmaW5lZCkge1xuICAgICAgcmVnaXN0cmF0aW9ucy5kZWxldGUoc291cmNlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmVnaXN0cmF0aW9ucy5zZXQoc291cmNlLCBuZXh0SWQpO1xuICAgIH1cbiAgICBzZXRDb250cm9sSWRTdGF0ZShwcmV2ID0+IHtcbiAgICAgIGlmIChyZWdpc3RyYXRpb25zLnNpemUgPT09IDApIHtcbiAgICAgICAgLy8gQSBoaWRkZW4gc3VidHJlZSAoUmVhY3QgQWN0aXZpdHksIGEgcmUtc3VzcGVuZGluZyBTdXNwZW5zZSkgZGVzdHJveXMgZWZmZWN0cyBidXQga2VlcHNcbiAgICAgICAgLy8gaXRzIERPTSwgc28gcHJlc2VydmUgaXRzIHNlbGVjdGVkIGNvbnRyb2wuXG4gICAgICAgIHJldHVybiBwcmV2O1xuICAgICAgfVxuICAgICAgbGV0IG5leHRDb250cm9sSWQ7XG4gICAgICBmb3IgKGNvbnN0IGlkIG9mIHJlZ2lzdHJhdGlvbnMudmFsdWVzKCkpIHtcbiAgICAgICAgLy8gS2VlcCB0aGUgY3VycmVudCBzZWxlY3Rpb24gd2hpbGUgaXQgaXMgc3RpbGwgcmVnaXN0ZXJlZCwgc28gcmFwaWQgdW5tb3VudC9yZW1vdW50XG4gICAgICAgIC8vIGN5Y2xlcyBkb24ndCBjaHVybiBpdC5cbiAgICAgICAgaWYgKGlkID09PSBwcmV2KSB7XG4gICAgICAgICAgcmV0dXJuIHByZXY7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG5leHRDb250cm9sSWQgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgIG5leHRDb250cm9sSWQgPSBpZDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuIG5leHRDb250cm9sSWQ7XG4gICAgfSk7XG4gIH0pO1xuICBjb25zdCByZXNldENvbnRyb2xJZCA9IHVzZVN0YWJsZUNhbGxiYWNrKCgpID0+IHtcbiAgICBpZiAocmVnaXN0cmF0aW9uc1JlZi5jdXJyZW50LnNpemUgPT09IDApIHtcbiAgICAgIHNldENvbnRyb2xJZFN0YXRlKGRlZmF1bHRJZCk7XG4gICAgfVxuICB9KTtcbiAgY29uc3QgZ2V0RGVzY3JpcHRpb25Qcm9wcyA9IFJlYWN0LnVzZUNhbGxiYWNrKGV4dGVybmFsUHJvcHMgPT4ge1xuICAgIGNvbnN0IGlkcyA9IGV4dGVybmFsUHJvcHNbJ2FyaWEtZGVzY3JpYmVkYnknXSA/IGV4dGVybmFsUHJvcHNbJ2FyaWEtZGVzY3JpYmVkYnknXS5zcGxpdCgnICcpIDogW107XG4gICAgaWRzLnB1c2goLi4ucGFyZW50TWVzc2FnZUlkcywgLi4ubWVzc2FnZUlkcyk7XG4gICAgcmV0dXJuIHtcbiAgICAgIC4uLmV4dGVybmFsUHJvcHMsXG4gICAgICAnYXJpYS1kZXNjcmliZWRieSc6IEFycmF5LmZyb20obmV3IFNldChpZHMpKS5qb2luKCcgJykgfHwgdW5kZWZpbmVkXG4gICAgfTtcbiAgfSwgW3BhcmVudE1lc3NhZ2VJZHMsIG1lc3NhZ2VJZHNdKTtcbiAgY29uc3QgY29udGV4dFZhbHVlID0gUmVhY3QudXNlTWVtbygoKSA9PiAoe1xuICAgIGNvbnRyb2xJZCxcbiAgICByZWdpc3RlckNvbnRyb2xJZCxcbiAgICByZXNldENvbnRyb2xJZCxcbiAgICBsYWJlbElkLFxuICAgIHNldExhYmVsSWQsXG4gICAgbWVzc2FnZUlkcyxcbiAgICBzZXRNZXNzYWdlSWRzLFxuICAgIGdldERlc2NyaXB0aW9uUHJvcHNcbiAgfSksIFtjb250cm9sSWQsIHJlZ2lzdGVyQ29udHJvbElkLCByZXNldENvbnRyb2xJZCwgbGFiZWxJZCwgc2V0TGFiZWxJZCwgbWVzc2FnZUlkcywgc2V0TWVzc2FnZUlkcywgZ2V0RGVzY3JpcHRpb25Qcm9wc10pO1xuICByZXR1cm4gLyojX19QVVJFX18qL19qc3goTGFiZWxhYmxlQ29udGV4dC5Qcm92aWRlciwge1xuICAgIHZhbHVlOiBjb250ZXh0VmFsdWUsXG4gICAgY2hpbGRyZW46IHByb3BzLmNoaWxkcmVuXG4gIH0pO1xufTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIExhYmVsYWJsZVByb3ZpZGVyLmRpc3BsYXlOYW1lID0gXCJMYWJlbGFibGVQcm92aWRlclwiOyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IFNhZmVSZWFjdCB9IGZyb20gXCIuL3NhZmVSZWFjdC5tanNcIjtcbmltcG9ydCB7IHVzZUZvcmNlZFJlcmVuZGVyaW5nIH0gZnJvbSBcIi4vdXNlRm9yY2VkUmVyZW5kZXJpbmcubWpzXCI7XG5sZXQgZ2xvYmFsSWQgPSAwO1xuXG4vLyBUT0RPIFJlYWN0IDE3OiBSZW1vdmUgYHVzZUdsb2JhbElkYCBvbmNlIFJlYWN0IDE3IHN1cHBvcnQgaXMgcmVtb3ZlZFxuZnVuY3Rpb24gdXNlR2xvYmFsSWQoaWRPdmVycmlkZSwgcHJlZml4ID0gJ211aScpIHtcbiAgY29uc3QgZGVmYXVsdElkID0gUmVhY3QudXNlUmVmKHVuZGVmaW5lZCk7XG4gIGNvbnN0IGZvcmNlUmVyZW5kZXIgPSB1c2VGb3JjZWRSZXJlbmRlcmluZygpO1xuICBjb25zdCBpZCA9IGlkT3ZlcnJpZGUgPz8gZGVmYXVsdElkLmN1cnJlbnQ7XG4gIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKGRlZmF1bHRJZC5jdXJyZW50ID09IG51bGwpIHtcbiAgICAgIC8vIEZhbGxiYWNrIHRvIHRoaXMgZGVmYXVsdCBpZCB3aGVuIHBvc3NpYmxlLlxuICAgICAgLy8gVXNlIHRoZSBpbmNyZW1lbnRpbmcgdmFsdWUgZm9yIGNsaWVudC1zaWRlIHJlbmRlcmluZyBvbmx5LlxuICAgICAgLy8gV2UgY2FuJ3QgdXNlIGl0IHNlcnZlci1zaWRlLlxuICAgICAgLy8gSWYgeW91IHdhbnQgdG8gdXNlIHJhbmRvbSB2YWx1ZXMgcGxlYXNlIGNvbnNpZGVyIHRoZSBCaXJ0aGRheSBQcm9ibGVtOiBodHRwczovL2VuLndpa2lwZWRpYS5vcmcvd2lraS9CaXJ0aGRheV9wcm9ibGVtXG4gICAgICBnbG9iYWxJZCArPSAxO1xuICAgICAgZGVmYXVsdElkLmN1cnJlbnQgPSBgJHtwcmVmaXh9LSR7Z2xvYmFsSWR9YDtcbiAgICAgIC8vIEdlbmVyYXRlIHRoZSBmYWxsYmFjayBldmVuIHdoaWxlIGBpZE92ZXJyaWRlYCBpcyBzZXQuXG4gICAgICAvLyBSZW1vdmluZyB0aGUgb3ZlcnJpZGUgdGhlbiBzd2FwcyBpbiB0aGUgZXhpc3RpbmcgaWQgd2l0aGluIHRoZSBzYW1lIGNvbW1pdC5cbiAgICAgIC8vIERlZmVycmluZyBnZW5lcmF0aW9uIHdvdWxkIGxlYXZlIG9uZSBjb21taXQgd2l0aCBubyBpZCwgYnJlYWtpbmcgYGh0bWxGb3JgIGFuZCBgYXJpYS1sYWJlbGxlZGJ5YCBsaW5rcy5cbiAgICAgIC8vIE9ubHkgcmVyZW5kZXIgd2hlbiB0aGUgZmFsbGJhY2sgaXMgdGhlIHZhbHVlIGJlaW5nIHJlbmRlcmVkLlxuICAgICAgaWYgKGlkT3ZlcnJpZGUgPT0gbnVsbCkge1xuICAgICAgICBmb3JjZVJlcmVuZGVyKCk7XG4gICAgICB9XG4gICAgfVxuICB9LCBbaWRPdmVycmlkZSwgcHJlZml4LCBmb3JjZVJlcmVuZGVyXSk7XG4gIHJldHVybiBpZDtcbn1cbmNvbnN0IG1heWJlUmVhY3RVc2VJZCA9IFNhZmVSZWFjdC51c2VJZDtcblxuLyoqXG4gKlxuICogQGV4YW1wbGUgPGRpdiBpZD17dXNlSWQoKX0gLz5cbiAqIEBwYXJhbSB7c3RyaW5nIHwgdW5kZWZpbmVkfSBpZE92ZXJyaWRlIG92ZXJyaWRlcyB0aGUgZ2VuZXJhdGVkIGlkIHdoZW4gcHJvdmlkZWRcbiAqIEBwYXJhbSB7c3RyaW5nIHwgdW5kZWZpbmVkfSBwcmVmaXggcHJlZml4ZXMgdGhlIGdlbmVyYXRlZCBpZCB3aGVuIHByb3ZpZGVkXG4gKiBAcmV0dXJucyB7c3RyaW5nIHwgdW5kZWZpbmVkfVxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlSWQoaWRPdmVycmlkZSwgcHJlZml4KSB7XG4gIC8vIFJlYWN0LnVzZUlkKCkgaXMgb25seSBhdmFpbGFibGUgZnJvbSBSZWFjdCAxOC4wLjAuXG4gIGlmIChtYXliZVJlYWN0VXNlSWQgIT09IHVuZGVmaW5lZCkge1xuICAgIGNvbnN0IHJlYWN0SWQgPSBtYXliZVJlYWN0VXNlSWQoKTtcbiAgICByZXR1cm4gaWRPdmVycmlkZSA/PyAocHJlZml4ID8gYCR7cHJlZml4fS0ke3JlYWN0SWR9YCA6IHJlYWN0SWQpO1xuICB9XG5cbiAgLy8gVE9ETzogdW5jb21tZW50IG9uY2Ugd2UgZW5hYmxlIGVzbGludC1wbHVnaW4tcmVhY3QtY29tcGlsZXIgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIHJlYWN0LWNvbXBpbGVyL3JlYWN0LWNvbXBpbGVyXG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSByZWFjdC1ob29rcy9ydWxlcy1vZi1ob29rcyAtLSBgUmVhY3QudXNlSWRgIGlzIGludmFyaWFudCBhdCBydW50aW1lLlxuICByZXR1cm4gdXNlR2xvYmFsSWQoaWRPdmVycmlkZSwgcHJlZml4KTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5cbi8qKlxuICogUmV0dXJucyBhIGZ1bmN0aW9uIHRoYXQgZm9yY2VzIGEgcmVyZW5kZXIuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VGb3JjZWRSZXJlbmRlcmluZygpIHtcbiAgY29uc3QgWywgc2V0U3RhdGVdID0gUmVhY3QudXNlU3RhdGUoe30pO1xuICByZXR1cm4gUmVhY3QudXNlQ2FsbGJhY2soKCkgPT4ge1xuICAgIHNldFN0YXRlKHt9KTtcbiAgfSwgW10pO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCB7IHVzZUlkIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSWQnO1xuXG4vKipcbiAqIFdyYXBzIGB1c2VJZGAgYW5kIHByZWZpeGVzIGdlbmVyYXRlZCBgaWRgcyB3aXRoIGBiYXNlLXVpLWBcbiAqIEBwYXJhbSB7c3RyaW5nIHwgdW5kZWZpbmVkfSBpZE92ZXJyaWRlIG92ZXJyaWRlcyB0aGUgZ2VuZXJhdGVkIGlkIHdoZW4gcHJvdmlkZWRcbiAqIEByZXR1cm5zIHtzdHJpbmcgfCB1bmRlZmluZWR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VCYXNlVWlJZChpZE92ZXJyaWRlKSB7XG4gIHJldHVybiB1c2VJZChpZE92ZXJyaWRlLCAnYmFzZS11aScpO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IE5PT1AgfSBmcm9tIFwiLi4vbm9vcC5tanNcIjtcbi8qKlxuICogQSBjb250ZXh0IGZvciBwcm92aWRpbmcgW2xhYmVsYWJsZSBlbGVtZW50c10oaHR0cHM6Ly9odG1sLnNwZWMud2hhdHdnLm9yZy9tdWx0aXBhZ2UvZm9ybXMuaHRtbCNjYXRlZ29yeS1sYWJlbClcXFxuICogd2l0aCBhbiBhY2Nlc3NpYmxlIG5hbWUgKGxhYmVsKSBhbmQgZGVzY3JpcHRpb24uXG4gKi9cbmV4cG9ydCBjb25zdCBMYWJlbGFibGVDb250ZXh0ID0gLyojX19QVVJFX18qL1JlYWN0LmNyZWF0ZUNvbnRleHQoe1xuICBjb250cm9sSWQ6IHVuZGVmaW5lZCxcbiAgcmVnaXN0ZXJDb250cm9sSWQ6IE5PT1AsXG4gIHJlc2V0Q29udHJvbElkOiBOT09QLFxuICBsYWJlbElkOiB1bmRlZmluZWQsXG4gIHNldExhYmVsSWQ6IE5PT1AsXG4gIG1lc3NhZ2VJZHM6IFtdLFxuICBzZXRNZXNzYWdlSWRzOiBOT09QLFxuICBnZXREZXNjcmlwdGlvblByb3BzOiBleHRlcm5hbFByb3BzID0+IGV4dGVybmFsUHJvcHNcbn0pO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgTGFiZWxhYmxlQ29udGV4dC5kaXNwbGF5TmFtZSA9IFwiTGFiZWxhYmxlQ29udGV4dFwiO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUxhYmVsYWJsZUNvbnRleHQoKSB7XG4gIHJldHVybiBSZWFjdC51c2VDb250ZXh0KExhYmVsYWJsZUNvbnRleHQpO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZUlzb0xheW91dEVmZmVjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUlzb0xheW91dEVmZmVjdCc7XG5pbXBvcnQgeyB1c2VTdGFibGVDYWxsYmFjayB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrJztcbmltcG9ydCB7IHVzZVJlZldpdGhJbml0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlUmVmV2l0aEluaXQnO1xuaW1wb3J0IHsgTk9PUCB9IGZyb20gXCIuLi9ub29wLm1qc1wiO1xuaW1wb3J0IHsgdXNlQmFzZVVpSWQgfSBmcm9tIFwiLi4vdXNlQmFzZVVpSWQubWpzXCI7XG5pbXBvcnQgeyB1c2VMYWJlbGFibGVDb250ZXh0IH0gZnJvbSBcIi4vTGFiZWxhYmxlQ29udGV4dC5tanNcIjtcbmV4cG9ydCBmdW5jdGlvbiB1c2VMYWJlbGFibGVJZChwYXJhbXMgPSB7fSkge1xuICBjb25zdCB7XG4gICAgaWQsXG4gICAgZW5hYmxlZCA9IHRydWVcbiAgfSA9IHBhcmFtcztcbiAgY29uc3Qge1xuICAgIGNvbnRyb2xJZCxcbiAgICByZWdpc3RlckNvbnRyb2xJZCxcbiAgICByZXNldENvbnRyb2xJZFxuICB9ID0gdXNlTGFiZWxhYmxlQ29udGV4dCgpO1xuXG4gIC8vIERlbGliZXJhdGVseSBub3Qgc2VlZGVkIHdpdGggYGlkYDogb24gUmVhY3QgMTcgdGhlIHNlZWQgd291bGQgc3RpY2sgYXJvdW5kIGFmdGVyIHRoZVxuICAvLyBgaWRgIHByb3AgaXMgcmVtb3ZlZCwgbGVhdmluZyB0aGUgY29udHJvbCBvbiBhIHN0YWxlIGlkIGZvcmV2ZXIuXG4gIGNvbnN0IGRlZmF1bHRJZCA9IHVzZUJhc2VVaUlkKCk7XG4gIGNvbnN0IGNvbnRyb2xTb3VyY2VSZWYgPSB1c2VSZWZXaXRoSW5pdCgoKSA9PiBTeW1ib2woKSk7XG4gIGNvbnN0IGhhc1JlZ2lzdGVyZWRSZWYgPSBSZWFjdC51c2VSZWYoZmFsc2UpO1xuICBjb25zdCBoYWRFeHBsaWNpdElkUmVmID0gUmVhY3QudXNlUmVmKGZhbHNlKTtcbiAgY29uc3QgdW5yZWdpc3RlckNvbnRyb2xJZCA9IHVzZVN0YWJsZUNhbGxiYWNrKCgpID0+IHtcbiAgICBpZiAoIWhhc1JlZ2lzdGVyZWRSZWYuY3VycmVudCB8fCByZWdpc3RlckNvbnRyb2xJZCA9PT0gTk9PUCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBoYXNSZWdpc3RlcmVkUmVmLmN1cnJlbnQgPSBmYWxzZTtcbiAgICByZWdpc3RlckNvbnRyb2xJZChjb250cm9sU291cmNlUmVmLmN1cnJlbnQsIHVuZGVmaW5lZCk7XG4gIH0pO1xuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghZW5hYmxlZCB8fCByZWdpc3RlckNvbnRyb2xJZCA9PT0gTk9PUCkge1xuICAgICAgdW5yZWdpc3RlckNvbnRyb2xJZCgpO1xuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG4gICAgbGV0IG5leHRJZDtcbiAgICBpZiAoaWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgaGFkRXhwbGljaXRJZFJlZi5jdXJyZW50ID0gdHJ1ZTtcbiAgICAgIG5leHRJZCA9IGlkO1xuICAgIH0gZWxzZSBpZiAoaGFkRXhwbGljaXRJZFJlZi5jdXJyZW50KSB7XG4gICAgICBuZXh0SWQgPSBkZWZhdWx0SWQ7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIEFuIGlkLWxlc3MgcmVwbGFjZW1lbnQgbXVzdCBjbGFpbSB0aGUgcHJvdmlkZXIncyBmYWxsYmFjayBzbyBhIHByZXZpb3VzbHkgcmVnaXN0ZXJlZFxuICAgICAgLy8gZXhwbGljaXQgaWQgaXMgbm90IHJldGFpbmVkIGFmdGVyIGl0cyBjb250cm9sIHVubW91bnRzLlxuICAgICAgcmVzZXRDb250cm9sSWQoKTtcbiAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuXG4gICAgLy8gRWl0aGVyIHRoZSBjb250cm9sIG5ldmVyIGhhZCBhbiBleHBsaWNpdCBgaWRgLCBvciBSZWFjdCAxNyBoYXMgbm90IGFzc2lnbmVkIHRoZVxuICAgIC8vIGZhbGxiYWNrIGlkIHlldC4gTmVpdGhlciBpcyB3b3J0aCByZWdpc3RlcmluZy5cbiAgICBpZiAobmV4dElkID09PSB1bmRlZmluZWQpIHtcbiAgICAgIHVucmVnaXN0ZXJDb250cm9sSWQoKTtcbiAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGhhc1JlZ2lzdGVyZWRSZWYuY3VycmVudCA9IHRydWU7XG4gICAgcmVnaXN0ZXJDb250cm9sSWQoY29udHJvbFNvdXJjZVJlZi5jdXJyZW50LCBuZXh0SWQpO1xuICAgIHJldHVybiB1bmRlZmluZWQ7XG4gIH0sIFtpZCwgZW5hYmxlZCwgcmVnaXN0ZXJDb250cm9sSWQsIHJlc2V0Q29udHJvbElkLCBkZWZhdWx0SWQsIGNvbnRyb2xTb3VyY2VSZWYsIHVucmVnaXN0ZXJDb250cm9sSWRdKTtcblxuICAvLyBVbnJlZ2lzdGVyaW5nIGluIHRoZSBsYXlvdXQgcGhhc2UsIG5vdCBhIHBhc3NpdmUgZWZmZWN0OiBhIHJlcGxhY2VtZW50IGNvbnRyb2wncyBsYXlvdXRcbiAgLy8gZWZmZWN0IHdvdWxkIG90aGVyd2lzZSBydW4gZmlyc3QgYW5kIHN0aWxsIHNlZSB0aGUgb3V0Z29pbmcgY29udHJvbCdzIHJlZ2lzdHJhdGlvbi5cbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICByZXR1cm4gdW5yZWdpc3RlckNvbnRyb2xJZDtcbiAgfSwgW3VucmVnaXN0ZXJDb250cm9sSWRdKTtcblxuICAvLyBUaGUgcHJvdmlkZXIncyBpZCB3aW5zIHVudGlsIHJlZ2lzdHJhdGlvbiBydW5zOiB0aGUgbGFiZWwgcmVuZGVycyBgaHRtbEZvcmAgZnJvbSB0aGVcbiAgLy8gcHJvdmlkZXIncyBwcmUtcmVnaXN0cmF0aW9uIHN0YXRlLCBzbyBwcmVlbXB0aW5nIGl0IHdpdGggYW4gZXhwbGljaXQgYGlkYCBoZXJlIHdvdWxkXG4gIC8vIGxlYXZlIHRoZSBwYWlyIHVuYXNzb2NpYXRlZCBpbiBzZXJ2ZXItcmVuZGVyZWQgbWFya3VwLlxuICByZXR1cm4gKGVuYWJsZWQgPyBjb250cm9sSWQgOiB1bmRlZmluZWQpID8/IGlkID8/IGRlZmF1bHRJZDtcbn0iLCAiaW1wb3J0IHsgaXNFbGVtZW50LCBpc1NoYWRvd1Jvb3QgfSBmcm9tICdAZmxvYXRpbmctdWkvdXRpbHMvZG9tJztcbmV4cG9ydCBmdW5jdGlvbiBhY3RpdmVFbGVtZW50KGRvYykge1xuICBsZXQgZWxlbWVudCA9IGRvYy5hY3RpdmVFbGVtZW50O1xuICB3aGlsZSAoZWxlbWVudD8uc2hhZG93Um9vdD8uYWN0aXZlRWxlbWVudCAhPSBudWxsKSB7XG4gICAgZWxlbWVudCA9IGVsZW1lbnQuc2hhZG93Um9vdC5hY3RpdmVFbGVtZW50O1xuICB9XG4gIHJldHVybiBlbGVtZW50O1xufVxuZXhwb3J0IGZ1bmN0aW9uIGNvbnRhaW5zKHBhcmVudCwgY2hpbGQpIHtcbiAgaWYgKCFwYXJlbnQgfHwgIWNoaWxkKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIGNvbnN0IHJvb3ROb2RlID0gY2hpbGQuZ2V0Um9vdE5vZGU/LigpO1xuXG4gIC8vIEZpcnN0LCBhdHRlbXB0IHdpdGggdGhlIGZhc3RlciBuYXRpdmUgbWV0aG9kLlxuICBpZiAocGFyZW50LmNvbnRhaW5zKGNoaWxkKSkge1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgLy8gVGhlbiBmYWxsIGJhY2sgdG8gdHJhdmVyc2luZyBvdXQgb2Ygc2hhZG93IHJvb3RzIHdoZW4gbmVlZGVkLlxuICBpZiAocm9vdE5vZGUgJiYgaXNTaGFkb3dSb290KHJvb3ROb2RlKSkge1xuICAgIGxldCBuZXh0ID0gY2hpbGQ7XG4gICAgd2hpbGUgKG5leHQpIHtcbiAgICAgIGlmIChwYXJlbnQgPT09IG5leHQpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgICBuZXh0ID0gbmV4dC5wYXJlbnROb2RlIHx8IG5leHQuaG9zdDtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuXG4vKipcbiAqIEZpbmRzIHRoZSBjbG9zZXN0IG1hdGNoaW5nIGVsZW1lbnQgaW4gdGhlIGNvbXBvc2VkIHRyZWUsIGNyb3NzaW5nIHNsb3RzIGFuZCBzaGFkb3cgcm9vdHMuXG4gKiBgOnNjb3BlYCBpcyBub3Qgc3VwcG9ydGVkLlxuICovXG5cbmV4cG9ydCBmdW5jdGlvbiBjbG9zZXN0KG5vZGUsIHNlbGVjdG9yKSB7XG4gIGxldCBjdXJyZW50ID0gbm9kZTtcbiAgd2hpbGUgKGN1cnJlbnQpIHtcbiAgICBpZiAoaXNFbGVtZW50KGN1cnJlbnQpICYmIGN1cnJlbnQubWF0Y2hlcyhzZWxlY3RvcikpIHtcbiAgICAgIHJldHVybiBjdXJyZW50O1xuICAgIH1cbiAgICBjdXJyZW50ID0gY3VycmVudC5hc3NpZ25lZFNsb3QgPz8gY3VycmVudC5wYXJlbnROb2RlID8/IChpc1NoYWRvd1Jvb3QoY3VycmVudCkgPyBjdXJyZW50Lmhvc3QgOiBudWxsKTtcbiAgfVxuICByZXR1cm4gbnVsbDtcbn1cbmV4cG9ydCBmdW5jdGlvbiBnZXRUYXJnZXQoZXZlbnQpIHtcbiAgaWYgKCdjb21wb3NlZFBhdGgnIGluIGV2ZW50KSB7XG4gICAgLy8gVGhlIGNvbXBvc2VkIHBhdGggaXMgZW1wdHkgb25jZSB0aGUgZXZlbnQgaXMgbm8gbG9uZ2VyIGJlaW5nIGRpc3BhdGNoZWQsXG4gICAgLy8gc28gZmFsbCBiYWNrIHRvIGB0YXJnZXRgIGZvciBoYW5kbGVycyBydW5uaW5nIGFmdGVyIGRpc3BhdGNoIGNvbXBsZXRlcy5cbiAgICByZXR1cm4gZXZlbnQuY29tcG9zZWRQYXRoKClbMF0gPz8gZXZlbnQudGFyZ2V0O1xuICB9XG5cbiAgLy8gVFMgYXNzdW1lcyBgY29tcG9zZWRQYXRoKClgIGFsd2F5cyBleGlzdHMsIGJ1dCBvbGRlciBicm93c2VycyB3aXRob3V0XG4gIC8vIHNoYWRvdyBET00gc3VwcG9ydCBzdGlsbCBmYWxsIGJhY2sgdG8gYHRhcmdldGAuXG4gIHJldHVybiBldmVudC50YXJnZXQ7XG59IiwgIi8qKlxuICogUHJlc2VudCB3aGVuIHRoZSBjb21wb25lbnQgYmVnaW5zIGFuaW1hdGluZyBpbi5cbiAqL1xuZXhwb3J0IGNvbnN0IHN0YXJ0aW5nU3R5bGUgPSAnZGF0YS1zdGFydGluZy1zdHlsZSc7XG5cbi8qKlxuICogUHJlc2VudCB3aGVuIHRoZSBjb21wb25lbnQgaXMgYW5pbWF0aW5nIG91dC5cbiAqL1xuZXhwb3J0IGNvbnN0IGVuZGluZ1N0eWxlID0gJ2RhdGEtZW5kaW5nLXN0eWxlJzsiLCAiaW1wb3J0ICogYXMgVHJhbnNpdGlvblN0YXR1c0RhdGFBdHRyaWJ1dGVzIGZyb20gXCIuL1RyYW5zaXRpb25TdGF0dXNEYXRhQXR0cmlidXRlcy5tanNcIjtcbmV4cG9ydCB7IFRyYW5zaXRpb25TdGF0dXNEYXRhQXR0cmlidXRlcyB9O1xuY29uc3QgU1RBUlRJTkdfSE9PSyA9IHtcbiAgW1RyYW5zaXRpb25TdGF0dXNEYXRhQXR0cmlidXRlcy5zdGFydGluZ1N0eWxlXTogJydcbn07XG5jb25zdCBFTkRJTkdfSE9PSyA9IHtcbiAgW1RyYW5zaXRpb25TdGF0dXNEYXRhQXR0cmlidXRlcy5lbmRpbmdTdHlsZV06ICcnXG59O1xuZXhwb3J0IGNvbnN0IHRyYW5zaXRpb25TdGF0dXNNYXBwaW5nID0ge1xuICB0cmFuc2l0aW9uU3RhdHVzKHZhbHVlKSB7XG4gICAgaWYgKHZhbHVlID09PSAnc3RhcnRpbmcnKSB7XG4gICAgICByZXR1cm4gU1RBUlRJTkdfSE9PSztcbiAgICB9XG4gICAgaWYgKHZhbHVlID09PSAnZW5kaW5nJykge1xuICAgICAgcmV0dXJuIEVORElOR19IT09LO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxufTsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgeyB1c2VJc29MYXlvdXRFZmZlY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VJc29MYXlvdXRFZmZlY3QnO1xuaW1wb3J0IHsgdXNlQmFzZVVpSWQgfSBmcm9tIFwiLi4vaW50ZXJuYWxzL3VzZUJhc2VVaUlkLm1qc1wiO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZVJlZ2lzdGVyZWRMYWJlbElkKGlkUHJvcCwgc2V0TGFiZWxJZCkge1xuICBjb25zdCBpZCA9IHVzZUJhc2VVaUlkKGlkUHJvcCk7XG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgc2V0TGFiZWxJZChpZCk7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIHNldExhYmVsSWQoY3VycmVudElkID0+IGN1cnJlbnRJZCA9PT0gaWQgPyB1bmRlZmluZWQgOiBjdXJyZW50SWQpO1xuICAgIH07XG4gIH0sIFtpZCwgc2V0TGFiZWxJZF0pO1xuICByZXR1cm4gaWQ7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0IHsgaXNIVE1MRWxlbWVudCwgaXNTaGFkb3dSb290IH0gZnJvbSAnQGZsb2F0aW5nLXVpL3V0aWxzL2RvbSc7XG5pbXBvcnQgeyBvd25lckRvY3VtZW50IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvb3duZXInO1xuaW1wb3J0IHsgdXNlU3RhYmxlQ2FsbGJhY2sgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VTdGFibGVDYWxsYmFjayc7XG5pbXBvcnQgeyBjbG9zZXN0LCBnZXRUYXJnZXQgfSBmcm9tIFwiLi4vLi4vZmxvYXRpbmctdWktcmVhY3QvdXRpbHMubWpzXCI7XG5pbXBvcnQgeyB1c2VSZWdpc3RlcmVkTGFiZWxJZCB9IGZyb20gXCIuLi8uLi91dGlscy91c2VSZWdpc3RlcmVkTGFiZWxJZC5tanNcIjtcbmltcG9ydCB7IHVzZUxhYmVsYWJsZUNvbnRleHQgfSBmcm9tIFwiLi9MYWJlbGFibGVDb250ZXh0Lm1qc1wiO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUxhYmVsKHBhcmFtcyA9IHt9KSB7XG4gIGNvbnN0IHtcbiAgICBpZDogaWRQcm9wLFxuICAgIGZhbGxiYWNrQ29udHJvbElkLFxuICAgIG5hdGl2ZSA9IGZhbHNlLFxuICAgIHNldExhYmVsSWQ6IHNldExhYmVsSWRQcm9wLFxuICAgIGZvY3VzQ29udHJvbDogZm9jdXNDb250cm9sUHJvcFxuICB9ID0gcGFyYW1zO1xuICBjb25zdCB7XG4gICAgY29udHJvbElkOiBjb250ZXh0Q29udHJvbElkLFxuICAgIHNldExhYmVsSWQ6IHNldENvbnRleHRMYWJlbElkXG4gIH0gPSB1c2VMYWJlbGFibGVDb250ZXh0KCk7XG4gIGNvbnN0IHN5bmNMYWJlbElkID0gdXNlU3RhYmxlQ2FsbGJhY2sobmV4dExhYmVsSWQgPT4ge1xuICAgIHNldENvbnRleHRMYWJlbElkKG5leHRMYWJlbElkKTtcbiAgICBzZXRMYWJlbElkUHJvcD8uKG5leHRMYWJlbElkKTtcbiAgfSk7XG4gIGNvbnN0IGlkID0gdXNlUmVnaXN0ZXJlZExhYmVsSWQoaWRQcm9wLCBzeW5jTGFiZWxJZCk7XG4gIGNvbnN0IHJlc29sdmVkQ29udHJvbElkID0gY29udGV4dENvbnRyb2xJZCA/PyBmYWxsYmFja0NvbnRyb2xJZDtcbiAgZnVuY3Rpb24gZm9jdXNDb250cm9sKGV2ZW50KSB7XG4gICAgaWYgKGZvY3VzQ29udHJvbFByb3ApIHtcbiAgICAgIGZvY3VzQ29udHJvbFByb3AoZXZlbnQsIHJlc29sdmVkQ29udHJvbElkKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKCFyZXNvbHZlZENvbnRyb2xJZCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBjb250cm9sRWxlbWVudCA9IGdldENvbnRyb2xCeUlkKGV2ZW50LmN1cnJlbnRUYXJnZXQsIHJlc29sdmVkQ29udHJvbElkKTtcbiAgICBpZiAoaXNIVE1MRWxlbWVudChjb250cm9sRWxlbWVudCkpIHtcbiAgICAgIGZvY3VzRWxlbWVudFdpdGhWaXNpYmxlKGNvbnRyb2xFbGVtZW50KTtcbiAgICB9XG4gIH1cbiAgZnVuY3Rpb24gaGFuZGxlSW50ZXJhY3Rpb24oZXZlbnQpIHtcbiAgICBjb25zdCB0YXJnZXQgPSBnZXRUYXJnZXQoZXZlbnQubmF0aXZlRXZlbnQpO1xuICAgIGlmIChjbG9zZXN0KHRhcmdldCwgJ2J1dHRvbixpbnB1dCxzZWxlY3QsdGV4dGFyZWEnKSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFByZXZlbnQgdGV4dCBzZWxlY3Rpb24gd2hlbiBkb3VibGUgY2xpY2tpbmcgbGFiZWwuXG4gICAgaWYgKCFldmVudC5kZWZhdWx0UHJldmVudGVkICYmIGV2ZW50LmRldGFpbCA+IDEpIHtcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgfVxuICAgIGlmIChuYXRpdmUpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgZm9jdXNDb250cm9sKGV2ZW50KTtcbiAgfVxuICByZXR1cm4gbmF0aXZlID8ge1xuICAgIGlkLFxuICAgIGh0bWxGb3I6IHJlc29sdmVkQ29udHJvbElkLFxuICAgIG9uTW91c2VEb3duOiBoYW5kbGVJbnRlcmFjdGlvblxuICB9IDoge1xuICAgIGlkLFxuICAgIG9uQ2xpY2s6IGhhbmRsZUludGVyYWN0aW9uLFxuICAgIG9uUG9pbnRlckRvd24oZXZlbnQpIHtcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgfVxuICB9O1xufVxuZXhwb3J0IGZ1bmN0aW9uIGdldENvbnRyb2xCeUlkKGxhYmVsLCBpZCkge1xuICBsZXQgcm9vdCA9IGxhYmVsLmdldFJvb3ROb2RlKCk7XG4gIHdoaWxlIChpc1NoYWRvd1Jvb3Qocm9vdCkpIHtcbiAgICBjb25zdCBlbGVtZW50ID0gcm9vdC5nZXRFbGVtZW50QnlJZChpZCk7XG4gICAgaWYgKGVsZW1lbnQpIHtcbiAgICAgIHJldHVybiBlbGVtZW50O1xuICAgIH1cbiAgICByb290ID0gcm9vdC5ob3N0LmdldFJvb3ROb2RlKCk7XG4gIH1cbiAgcmV0dXJuIG93bmVyRG9jdW1lbnQobGFiZWwpLmdldEVsZW1lbnRCeUlkKGlkKTtcbn1cbmV4cG9ydCBmdW5jdGlvbiBmb2N1c0VsZW1lbnRXaXRoVmlzaWJsZShlbGVtZW50KSB7XG4gIGVsZW1lbnQuZm9jdXMoe1xuICAgIC8vIEF2YWlsYWJsZSBmcm9tIENocm9tZSAxNDQrIChKYW51YXJ5IDIwMjYpLlxuICAgIC8vIFNhZmFyaSBhbmQgRmlyZWZveCBhbHJlYWR5IHN1cHBvcnQgaXQuXG4gICAgZm9jdXNWaXNpYmxlOiB0cnVlXG4gIH0pO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IEVNUFRZX09CSkVDVCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL2VtcHR5JztcbmltcG9ydCB7IHVzZVRpbWVvdXQgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VUaW1lb3V0JztcbmltcG9ydCB7IHVzZVN0YWJsZUNhbGxiYWNrIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlU3RhYmxlQ2FsbGJhY2snO1xuaW1wb3J0IHsgdXNlUmVmV2l0aEluaXQgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VSZWZXaXRoSW5pdCc7XG5pbXBvcnQgeyB1c2VMYWJlbGFibGVDb250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9sYWJlbGFibGUtcHJvdmlkZXIvTGFiZWxhYmxlQ29udGV4dC5tanNcIjtcbmltcG9ydCB7IG1lcmdlUHJvcHMgfSBmcm9tIFwiLi4vLi4vbWVyZ2UtcHJvcHMvaW5kZXgubWpzXCI7XG5pbXBvcnQgeyBERUZBVUxUX1ZBTElESVRZX1NUQVRFIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1jb25zdGFudHMvY29uc3RhbnRzLm1qc1wiO1xuaW1wb3J0IHsgdXNlRm9ybUNvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2Zvcm0tY29udGV4dC9Gb3JtQ29udGV4dC5tanNcIjtcbmltcG9ydCB7IGdldENvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEgfSBmcm9tIFwiLi4vdXRpbHMvZ2V0Q29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YS5tanNcIjtcbmNvbnN0IHZhbGlkaXR5S2V5cyA9IE9iamVjdC5rZXlzKERFRkFVTFRfVkFMSURJVFlfU1RBVEUpO1xuLyoqXG4gKiBXaGV0aGVyIGFuIGlucHV0IHBhcnRpY2lwYXRlcyBpbiB0aGUgc3Vycm91bmRpbmcgQmFzZSBVSSBGb3JtLiBJbnB1dHMgdGhhdCBhcmUgZWZmZWN0aXZlbHlcbiAqIGRpc2FibGVkLCBvciB3aG9zZSBgZm9ybWAgYXR0cmlidXRlIGV4cGxpY2l0bHkgYXNzb2NpYXRlcyB0aGVtIHdpdGggYW5vdGhlciBmb3JtLCBhcmUgZXhjbHVkZWQuXG4gKiBET00gcG9zaXRpb24gb25seSBtYXR0ZXJzIHdoZW4gaXQgYXNzb2NpYXRlcyB0aGUgaW5wdXQgd2l0aCBhIGRpZmZlcmVudCBmb3JtLiBPdGhlcndpc2UsIGZpZWxkXG4gKiByZWdpc3RyYXRpb24gaXMgY29udGV4dC1kcml2ZW4sIHNvIHBvcnRhbGVkIGlucHV0cyAoZm9yIGV4YW1wbGUgaW5zaWRlIGEgZGlhbG9nKSBzdGlsbCBiZWxvbmcgdG9cbiAqIHRoZSBmb3JtIGZvciBib3RoIHZhbGlkYXRpb24gYW5kIHZhbHVlcyBwcm9qZWN0ZWQgaW50byBgb25Gb3JtU3VibWl0YC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGlzRWxpZ2libGVJbnB1dChpbnB1dCwgZm9ybUVsZW1lbnQpIHtcbiAgaWYgKGlucHV0Lm1hdGNoZXMoJzpkaXNhYmxlZCcpKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIGlmICghZm9ybUVsZW1lbnQgfHwgaW5wdXQuZm9ybSA9PT0gZm9ybUVsZW1lbnQpIHtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIC8vIFJlYWN0IGNvbnRleHQgY3Jvc3NlcyBwb3J0YWwgYm91bmRhcmllcy4gQW4gdW5hc3NvY2lhdGVkIHBvcnRhbGVkIGlucHV0IHN0aWxsIHBhcnRpY2lwYXRlcyBpblxuICAvLyBjb250ZXh0dWFsIHZhbGlkYXRpb24sIHVubGVzcyBhbiBleHBsaWNpdCBgZm9ybWAgYXR0cmlidXRlIG9wdHMgaXQgb3V0IG9mIHRoZSBzdXJyb3VuZGluZyBGb3JtLlxuICByZXR1cm4gaW5wdXQuZm9ybSA9PT0gbnVsbCAmJiAhaW5wdXQuaGFzQXR0cmlidXRlKCdmb3JtJyk7XG59XG5cbi8qKlxuICogUGlja3MgdGhlIGlucHV0IHdob3NlIG5hdGl2ZSB2YWxpZGl0eSBzaG91bGQgcmVwcmVzZW50IGEgZmllbGQgdGhhdCBvd25zIHNldmVyYWwgaW5wdXRzIChzdWNoIGFzIGFcbiAqIGNoZWNrYm94IG9yIHJhZGlvIGdyb3VwKS4gUHJlZmVycyB0aGUgZmlyc3QgZWxpZ2libGUgY3VycmVudGx5LWludmFsaWQgaW5wdXQsIHdoZXJlIFwiZmlyc3RcIiBmb2xsb3dzXG4gKiByZWdpc3RyYXRpb24gb3JkZXIgKG1vdW50IG9yZGVyKSwgYW5kIG90aGVyd2lzZSByZXR1cm5zIHRoZSBmaXJzdCBlbGlnaWJsZSBpbnB1dC5cbiAqL1xuZnVuY3Rpb24gZmluZFJlcHJlc2VudGF0aXZlSW5wdXQoaW5wdXRzLCBmb3JtRWxlbWVudCkge1xuICBsZXQgZmFsbGJhY2sgPSBudWxsO1xuICBmb3IgKGNvbnN0IGlucHV0IG9mIGlucHV0cy5rZXlzKCkpIHtcbiAgICBpZiAoIWlzRWxpZ2libGVJbnB1dChpbnB1dCwgZm9ybUVsZW1lbnQpKSB7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgaWYgKCFpbnB1dC52YWxpZGl0eS52YWxpZCkge1xuICAgICAgcmV0dXJuIGlucHV0O1xuICAgIH1cbiAgICBmYWxsYmFjayA/Pz0gaW5wdXQ7XG4gIH1cbiAgcmV0dXJuIGZhbGxiYWNrO1xufVxuZnVuY3Rpb24gbWFrZVN0YXRlKGN1c3RvbUVycm9yKSB7XG4gIHJldHVybiB7XG4gICAgLi4uREVGQVVMVF9WQUxJRElUWV9TVEFURSxcbiAgICB2YWxpZDogIWN1c3RvbUVycm9yLFxuICAgIGN1c3RvbUVycm9yXG4gIH07XG59XG5mdW5jdGlvbiBnZXROYXRpdmVFcnJvcnMoZWxlbWVudCkge1xuICByZXR1cm4gZWxlbWVudCAmJiBlbGVtZW50LnZhbGlkYXRpb25NZXNzYWdlID8gW2VsZW1lbnQudmFsaWRhdGlvbk1lc3NhZ2VdIDogW107XG59XG5leHBvcnQgZnVuY3Rpb24gdXNlRmllbGRWYWxpZGF0aW9uKHBhcmFtcykge1xuICBjb25zdCB7XG4gICAgZWxlbWVudFJlZixcbiAgICBmb3JtUmVmXG4gIH0gPSB1c2VGb3JtQ29udGV4dCgpO1xuICBjb25zdCB7XG4gICAgc2V0VmFsaWRpdHlEYXRhLFxuICAgIHZhbGlkYXRlLFxuICAgIHZhbGlkaXR5RGF0YSxcbiAgICB2YWxpZGF0aW9uRGVib3VuY2VUaW1lLFxuICAgIGludmFsaWQsXG4gICAgbWFya2VkRGlydHlSZWYsXG4gICAgc3RhdGUsXG4gICAgc2hvdWxkVmFsaWRhdGVPbkNoYW5nZSxcbiAgICB2YWxpZGF0aW9uTW9kZSxcbiAgICByZWdpc3RlcmVkRmllbGRJZFJlZlxuICB9ID0gcGFyYW1zO1xuICBjb25zdCB7XG4gICAgY29udHJvbElkLFxuICAgIGdldERlc2NyaXB0aW9uUHJvcHNcbiAgfSA9IHVzZUxhYmVsYWJsZUNvbnRleHQoKTtcbiAgY29uc3QgdGltZW91dCA9IHVzZVRpbWVvdXQoKTtcbiAgY29uc3QgaW5wdXRSZWYgPSBSZWFjdC51c2VSZWYobnVsbCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRJbnB1dHMgPSB1c2VSZWZXaXRoSW5pdCgoKSA9PiBuZXcgTWFwKCkpLmN1cnJlbnQ7XG4gIGNvbnN0IHZhbGlkYXRpb25Db21taXRJZFJlZiA9IFJlYWN0LnVzZVJlZigwKTtcbiAgLy8gVHJhY2tzIHRoZSBtZXNzYWdlIGluc3RhbGxlZCBieSBCYXNlIFVJIGFuZCB0aGUgY3VzdG9tIG1lc3NhZ2UgaXQgZGlzcGxhY2VkLlxuICBjb25zdCBjdXN0b21WYWxpZGl0eVJlZiA9IFJlYWN0LnVzZVJlZihudWxsKTtcblxuICAvLyBHcm91cHMgcmVnaXN0ZXIgc2V2ZXJhbCBpbnB1dHMgYWdhaW5zdCBhIHNpbmdsZSBmaWVsZCBzbyBmb2N1cywgdmFsaWRhdGlvbiwgYW5kIGZvcm0tdmFsdWVcbiAgLy8gcHJvamVjdGlvbiBjYW4gdXNlIHRoZSBzYW1lIGxpdmUgY29udHJvbHMuIFRoaXMgYWxzbyBlbnN1cmVzIGEgYHJlcXVpcmVkYCBjaGVja2JveCBjYW4ndCBiZVxuICAvLyBzYXRpc2ZpZWQgYnkgYW5vdGhlciBpbnB1dCBpbiB0aGUgZ3JvdXAsIG1hdGNoaW5nIG5hdGl2ZSBwZXItY2hlY2tib3ggYmVoYXZpb3IuXG4gIGNvbnN0IHJlZ2lzdGVySW5wdXQgPSBSZWFjdC51c2VDYWxsYmFjaygoZWxlbWVudCwgcmVnaXN0cmF0aW9uKSA9PiB7XG4gICAgcmVnaXN0ZXJlZElucHV0cy5zZXQoZWxlbWVudCwgcmVnaXN0cmF0aW9uKTtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgcmVnaXN0ZXJlZElucHV0cy5kZWxldGUoZWxlbWVudCk7XG4gICAgfTtcbiAgfSwgW3JlZ2lzdGVyZWRJbnB1dHNdKTtcbiAgY29uc3QgZ2V0SW5wdXRDb250cm9sID0gdXNlU3RhYmxlQ2FsbGJhY2soKCkgPT4ge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBmaW5kUmVwcmVzZW50YXRpdmVJbnB1dChyZWdpc3RlcmVkSW5wdXRzLCBlbGVtZW50UmVmLmN1cnJlbnQpO1xuICAgIHJldHVybiBlbGVtZW50ICYmIHJlZ2lzdGVyZWRJbnB1dHMuZ2V0KGVsZW1lbnQpPy5jb250cm9sUmVmLmN1cnJlbnQgfHwgbnVsbDtcbiAgfSk7XG4gIGNvbnN0IGNvbW1pdCA9IHVzZVN0YWJsZUNhbGxiYWNrKGFzeW5jICh2YWx1ZSwgcmV2YWxpZGF0ZSA9IGZhbHNlKSA9PiB7XG4gICAgdmFsaWRhdGlvbkNvbW1pdElkUmVmLmN1cnJlbnQgKz0gMTtcbiAgICBjb25zdCB2YWxpZGF0aW9uQ29tbWl0SWQgPSB2YWxpZGF0aW9uQ29tbWl0SWRSZWYuY3VycmVudDtcbiAgICBmdW5jdGlvbiB1cGRhdGVSZWdpc3RlcmVkRmllbGRWYWxpZGl0eShuZXh0VmFsaWRpdHlEYXRhLCBleHRlcm5hbEludmFsaWQgPSBpbnZhbGlkKSB7XG4gICAgICBjb25zdCBmaWVsZElkID0gcmVnaXN0ZXJlZEZpZWxkSWRSZWYuY3VycmVudCA/PyBjb250cm9sSWQ7XG4gICAgICBpZiAoZmllbGRJZCA9PSBudWxsKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGN1cnJlbnRGaWVsZERhdGEgPSBmb3JtUmVmLmN1cnJlbnQuZmllbGRzLmdldChmaWVsZElkKTtcbiAgICAgIGlmICghY3VycmVudEZpZWxkRGF0YSkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCB2YWxpZGl0eURhdGFXaXRoRm9ybUVycm9ycyA9IGdldENvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEobmV4dFZhbGlkaXR5RGF0YSwgZXh0ZXJuYWxJbnZhbGlkKTtcbiAgICAgIGZvcm1SZWYuY3VycmVudC5maWVsZHMuc2V0KGZpZWxkSWQsIHtcbiAgICAgICAgLi4uY3VycmVudEZpZWxkRGF0YSxcbiAgICAgICAgdmFsaWRpdHlEYXRhOiB2YWxpZGl0eURhdGFXaXRoRm9ybUVycm9yc1xuICAgICAgfSk7XG4gICAgfVxuICAgIGZ1bmN0aW9uIG1ha2VWYWxpZGl0eURhdGEodmFsaWRpdHlTdGF0ZSwgZXJyb3JNZXNzYWdlcykge1xuICAgICAgLy8gYHZhbHVlTWlzc2luZ2AgbWF5IGJlIHN1cHByZXNzZWQgd2hpbGUgdGhlIG5hdGl2ZSBtZXNzYWdlIHJlbWFpbnMgbm9uLWVtcHR5LlxuICAgICAgY29uc3QgZXJyb3JzID0gdmFsaWRpdHlTdGF0ZS52YWxpZCA9PT0gZmFsc2UgPyBlcnJvck1lc3NhZ2VzIDogW107XG4gICAgICByZXR1cm4ge1xuICAgICAgICB2YWx1ZSxcbiAgICAgICAgc3RhdGU6IHZhbGlkaXR5U3RhdGUsXG4gICAgICAgIGVycm9yOiBlcnJvcnNbMF0gPz8gJycsXG4gICAgICAgIGVycm9ycyxcbiAgICAgICAgaW5pdGlhbFZhbHVlOiB2YWxpZGl0eURhdGEuaW5pdGlhbFZhbHVlXG4gICAgICB9O1xuICAgIH1cbiAgICBmdW5jdGlvbiBzZXRDdXN0b21WYWxpZGl0eShlbGVtZW50LCBtZXNzYWdlKSB7XG4gICAgICAvLyBOZXZlciByZWluc3RhbGwgYSBuYXRpdmUgY29uc3RyYWludCBtZXNzYWdlIGFzIGN1c3RvbSB2YWxpZGl0eS5cbiAgICAgIGNvbnN0IGRpc3BsYWNlZCA9IGVsZW1lbnQudmFsaWRpdHkuY3VzdG9tRXJyb3IgPyBlbGVtZW50LnZhbGlkYXRpb25NZXNzYWdlIDogJyc7XG4gICAgICBjb25zdCBvd25lZE1lc3NhZ2UgPSBtZXNzYWdlLnJlcGxhY2UoL1xcclxcbj8vZywgJ1xcbicpO1xuICAgICAgZWxlbWVudC5zZXRDdXN0b21WYWxpZGl0eShvd25lZE1lc3NhZ2UpO1xuICAgICAgY3VzdG9tVmFsaWRpdHlSZWYuY3VycmVudCA9IFtlbGVtZW50LCBvd25lZE1lc3NhZ2UsIGRpc3BsYWNlZF07XG4gICAgfVxuICAgIGZ1bmN0aW9uIGNsZWFyQ3VzdG9tVmFsaWRpdHkoKSB7XG4gICAgICBjb25zdCByZWNvcmQgPSBjdXN0b21WYWxpZGl0eVJlZi5jdXJyZW50O1xuICAgICAgY3VzdG9tVmFsaWRpdHlSZWYuY3VycmVudCA9IG51bGw7XG4gICAgICAvLyBSZXBsYWNlbWVudCB0cmFuc2ZlcnMgb3duZXJzaGlwOyBiYXJyZWQgY29udHJvbHMgaGlkZSBgdmFsaWRhdGlvbk1lc3NhZ2VgLlxuICAgICAgaWYgKHJlY29yZCAmJiAoIXJlY29yZFswXS53aWxsVmFsaWRhdGUgfHwgcmVjb3JkWzBdLnZhbGlkYXRpb25NZXNzYWdlID09PSByZWNvcmRbMV0pKSB7XG4gICAgICAgIHJlY29yZFswXS5zZXRDdXN0b21WYWxpZGl0eShyZWNvcmRbMl0pO1xuICAgICAgfVxuICAgIH1cbiAgICBmdW5jdGlvbiBwdWJsaXNoKHZhbGlkaXR5U3RhdGUsIGVycm9yTWVzc2FnZXMsIGV4dGVybmFsSW52YWxpZCkge1xuICAgICAgY29uc3QgbmV4dFZhbGlkaXR5RGF0YSA9IG1ha2VWYWxpZGl0eURhdGEodmFsaWRpdHlTdGF0ZSwgZXJyb3JNZXNzYWdlcyk7XG4gICAgICB1cGRhdGVSZWdpc3RlcmVkRmllbGRWYWxpZGl0eShuZXh0VmFsaWRpdHlEYXRhLCBleHRlcm5hbEludmFsaWQpO1xuICAgICAgc2V0VmFsaWRpdHlEYXRhKG5leHRWYWxpZGl0eURhdGEpO1xuICAgIH1cbiAgICBmdW5jdGlvbiBnZXRTdGF0ZShlbCkge1xuICAgICAgY29uc3QgY29tcHV0ZWRTdGF0ZSA9IHZhbGlkaXR5S2V5cy5yZWR1Y2UoKGFjYywga2V5KSA9PiB7XG4gICAgICAgIGFjY1trZXldID0gZWwudmFsaWRpdHlba2V5XTtcbiAgICAgICAgcmV0dXJuIGFjYztcbiAgICAgIH0sIHt9KTtcbiAgICAgIGxldCBoYXNPbmx5VmFsdWVNaXNzaW5nRXJyb3IgPSBmYWxzZTtcbiAgICAgIGZvciAoY29uc3Qga2V5IG9mIHZhbGlkaXR5S2V5cykge1xuICAgICAgICBpZiAoa2V5ID09PSAndmFsaWQnKSB7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGtleSA9PT0gJ3ZhbHVlTWlzc2luZycgJiYgY29tcHV0ZWRTdGF0ZVtrZXldKSB7XG4gICAgICAgICAgaGFzT25seVZhbHVlTWlzc2luZ0Vycm9yID0gdHJ1ZTtcbiAgICAgICAgfSBlbHNlIGlmIChjb21wdXRlZFN0YXRlW2tleV0pIHtcbiAgICAgICAgICByZXR1cm4gY29tcHV0ZWRTdGF0ZTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBPbmx5IG1ha2UgYHZhbHVlTWlzc2luZ2AgbWFyayB0aGUgZmllbGQgaW52YWxpZCBpZiBpdCdzIGJlZW4gY2hhbmdlZFxuICAgICAgLy8gdG8gcmVkdWNlIGVycm9yIG5vaXNlLlxuICAgICAgaWYgKGhhc09ubHlWYWx1ZU1pc3NpbmdFcnJvciAmJiAhbWFya2VkRGlydHlSZWYuY3VycmVudCkge1xuICAgICAgICBjb21wdXRlZFN0YXRlLnZhbGlkID0gdHJ1ZTtcbiAgICAgICAgY29tcHV0ZWRTdGF0ZS52YWx1ZU1pc3NpbmcgPSBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBjb21wdXRlZFN0YXRlO1xuICAgIH1cblxuICAgIC8vIEEgZmllbGQgY2FuIG93biBzZXZlcmFsIGlucHV0cyAoc3VjaCBhcyBhIGNoZWNrYm94IG9yIHJhZGlvIGdyb3VwKSwgYnV0IG9ubHkgdGhlIGxhc3QtbW91bnRlZFxuICAgIC8vIG9uZSB3aW5zIHRoZSBzaGFyZWQgYGlucHV0UmVmYC4gVmFsaWRhdGUgYWdhaW5zdCB0aGUgcmVnaXN0cnkgaW5zdGVhZCBzbyBldmVyeSBpbnB1dCBjb3VudHM7XG4gICAgLy8gYGlucHV0UmVmYCBpcyB0aGUgZmFsbGJhY2sgb25seSB3aGVuIG5vIGlucHV0cyBhcmUgcmVnaXN0ZXJlZC5cbiAgICBmdW5jdGlvbiByZXNvbHZlUmVwcmVzZW50YXRpdmVJbnB1dCgpIHtcbiAgICAgIHJldHVybiByZWdpc3RlcmVkSW5wdXRzLnNpemUgPiAwID8gZmluZFJlcHJlc2VudGF0aXZlSW5wdXQocmVnaXN0ZXJlZElucHV0cywgZWxlbWVudFJlZi5jdXJyZW50KSA6IGlucHV0UmVmLmN1cnJlbnQ7XG4gICAgfVxuXG4gICAgLy8gQSBmaWVsZCB3aXRoIG5vIGVsaWdpYmxlIGlucHV0IGhhcyBubyBuYXRpdmUgY29uc3RyYWludCwgYnV0IGl0cyBjdXN0b20gdmFsaWRhdG9yIHN0aWxsXG4gICAgLy8gYXBwbGllcyB0byB0aGUgbG9naWNhbCB2YWx1ZSBhdCB0aGUgY29uZmlndXJlZCB2YWxpZGF0aW9uIGJvdW5kYXJ5LlxuICAgIGxldCBlbGVtZW50ID0gcmVzb2x2ZVJlcHJlc2VudGF0aXZlSW5wdXQoKTtcbiAgICBmdW5jdGlvbiByZWZyZXNoU3RhdGUoKSB7XG4gICAgICBlbGVtZW50ID0gcmVzb2x2ZVJlcHJlc2VudGF0aXZlSW5wdXQoKTtcbiAgICAgIC8vIEJhcnJlZCBjb250cm9scyBleHBvc2Ugbm8gdXNhYmxlIG5hdGl2ZSBjb25zdHJhaW50IHN0YXRlLlxuICAgICAgcmV0dXJuIGVsZW1lbnQ/LndpbGxWYWxpZGF0ZSA/IGdldFN0YXRlKGVsZW1lbnQpIDogbWFrZVN0YXRlKGZhbHNlKTtcbiAgICB9XG4gICAgaWYgKHJldmFsaWRhdGUpIHtcbiAgICAgIGlmIChzdGF0ZS52YWxpZCAhPT0gZmFsc2UgfHwgIWVsZW1lbnQpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKCFlbGVtZW50LnZhbGlkaXR5LnZhbHVlTWlzc2luZykge1xuICAgICAgICAvLyBUaGUgJ3ZhbHVlTWlzc2luZycgKHJlcXVpcmVkKSBjb25kaXRpb24gaGFzIGJlZW4gcmVzb2x2ZWQgYnkgdGhlIHVzZXIgdHlwaW5nLlxuICAgICAgICAvLyBUZW1wb3JhcmlseSBtYXJrIHRoZSBmaWVsZCBhcyB2YWxpZCBmb3IgdGhpcyBvbkNoYW5nZSBldmVudC5cbiAgICAgICAgLy8gT3RoZXIgbmF0aXZlIGVycm9ycyAoZS5nLiwgdHlwZU1pc21hdGNoKSB3aWxsIGJlIGNhdWdodCBieSBmdWxsIHZhbGlkYXRpb24gb24gYmx1ciBvciBzdWJtaXQuXG4gICAgICAgIC8vIFRoZSByZXF1aXJlZCB2YWx1ZSBpcyBub3cgcHJlc2VudDsgaWdub3JlIHN0YWxlIGV4dGVybmFsIGludmFsaWQgc3RhdGUgZm9yIHRoaXMgcGFzcy5cbiAgICAgICAgY2xlYXJDdXN0b21WYWxpZGl0eSgpO1xuICAgICAgICAvLyBDbGVhcmluZyBjYW4gbWFrZSBhbm90aGVyIHJlZ2lzdGVyZWQgaW5wdXQgd2l0aCBhIGN1c3RvbSBlcnJvciByZXByZXNlbnRhdGl2ZS5cbiAgICAgICAgY29uc3QgY3VycmVudEVsZW1lbnQgPSByZXNvbHZlUmVwcmVzZW50YXRpdmVJbnB1dCgpO1xuICAgICAgICBjb25zdCBmb3JlaWduID0gY3VycmVudEVsZW1lbnQ/LnZhbGlkaXR5LmN1c3RvbUVycm9yID8gZ2V0TmF0aXZlRXJyb3JzKGN1cnJlbnRFbGVtZW50KSA6IFtdO1xuICAgICAgICBwdWJsaXNoKG1ha2VTdGF0ZShmb3JlaWduLmxlbmd0aCA+IDApLCBmb3JlaWduLCBmYWxzZSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgLy8gQSBzdGFsZSBjdXN0b20gZXJyb3IgY2FuIGNvZXhpc3Qgd2l0aCB2YWx1ZU1pc3NpbmcsIGJ1dCBkZWZlciBhbnkgb3RoZXIgbmF0aXZlIGVycm9ycy5cbiAgICAgIGZvciAoY29uc3Qga2V5IG9mIHZhbGlkaXR5S2V5cykge1xuICAgICAgICBpZiAoa2V5ICE9PSAndmFsaWQnICYmIGtleSAhPT0gJ3ZhbHVlTWlzc2luZycgJiYga2V5ICE9PSAnY3VzdG9tRXJyb3InICYmIGVsZW1lbnQudmFsaWRpdHlba2V5XSkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBWYWx1ZSBpcyBzdGlsbCBtaXNzaW5nOiBwdWJsaXNoIHRoZSBjdXJyZW50IG5hdGl2ZSBzdGF0ZSBzbyB2YWx1ZU1pc3NpbmcgYW5kIHRoZSBjaGFuZ2VkXG4gICAgICAvLyB2YWx1ZSBhcmUgb2JzZXJ2YWJsZSBpbW1lZGlhdGVseS4gRnVsbCBjdXN0b20gdmFsaWRhdGlvbiBzdGlsbCB3YWl0cyBmb3IgaXRzIGJvdW5kYXJ5LlxuICAgIH1cbiAgICB0aW1lb3V0LmNsZWFyKCk7XG5cbiAgICAvLyBEbyBub3QgcmVhZCBCYXNlIFVJJ3MgcHJldmlvdXMgbWVzc2FnZSBiYWNrIGFzIGEgbmF0aXZlIGNvbnN0cmFpbnQuXG4gICAgY2xlYXJDdXN0b21WYWxpZGl0eSgpO1xuICAgIGxldCBuZXh0U3RhdGUgPSByZWZyZXNoU3RhdGUoKTtcbiAgICBsZXQgdmFsaWRhdGlvbkVycm9ycyA9IGdldE5hdGl2ZUVycm9ycyhlbGVtZW50KTtcbiAgICBjb25zdCBpc1ZhbGlkYXRpbmdPbkNoYW5nZSA9IHNob3VsZFZhbGlkYXRlT25DaGFuZ2UoKTtcblxuICAgIC8vIE5hdGl2ZSBvciBleHRlcm5hbGx5IHNldCBlcnJvcnMgdGFrZSBwcmVjZWRlbmNlIG91dHNpZGUgb25DaGFuZ2UgdmFsaWRhdGlvbi5cbiAgICBpZiAodmFsaWRhdGlvbkVycm9ycy5sZW5ndGggPT09IDAgfHwgaXNWYWxpZGF0aW5nT25DaGFuZ2UpIHtcbiAgICAgIC8vIGNhbGwgdGhlIHZhbGlkYXRlIGZ1bmN0aW9uIGJlY2F1c2UgZWl0aGVyXG4gICAgICAvLyAtIHZhbGlkYXRpbmcgb24gY2hhbmdlLCBvclxuICAgICAgLy8gLSBuYXRpdmUgY29uc3RyYWludCB2YWxpZGF0aW9ucyBwYXNzZWQsIGN1c3RvbSB2YWxpZGl0eSBjaGVjayBpcyBuZXh0XG4gICAgICBjb25zdCBmb3JtVmFsdWVzID0gQXJyYXkuZnJvbShmb3JtUmVmLmN1cnJlbnQuZmllbGRzLnZhbHVlcygpKS5yZWR1Y2UoKGFjYywgZmllbGQpID0+IHtcbiAgICAgICAgaWYgKGZpZWxkLm5hbWUpIHtcbiAgICAgICAgICBhY2NbZmllbGQubmFtZV0gPSBmaWVsZC5nZXRWYWx1ZSgpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBhY2M7XG4gICAgICB9LCB7fSk7XG4gICAgICBjb25zdCByZXN1bHRPclByb21pc2UgPSB2YWxpZGF0ZSh2YWx1ZSwgZm9ybVZhbHVlcyk7XG4gICAgICBsZXQgcmVzdWx0O1xuICAgICAgaWYgKHR5cGVvZiByZXN1bHRPclByb21pc2UgPT09ICdvYmplY3QnICYmIHJlc3VsdE9yUHJvbWlzZSAhPT0gbnVsbCAmJiAndGhlbicgaW4gcmVzdWx0T3JQcm9taXNlKSB7XG4gICAgICAgIC8vIFZhbGlkaXR5IGlzIHVua25vd24gd2hpbGUgdGhlIHZhbGlkYXRvciBydW5zLCBzbyBnbyBuZXV0cmFsLCBidXQga2VlcCB3aGF0IG11c3QgYmxvY2tcbiAgICAgICAgLy8gc3VibWlzc2lvbiBzeW5jaHJvbm91c2x5OiBuYXRpdmUgZmFpbHVyZXMsIGFuZCBhIHByZXZpb3VzIGN1c3RvbSBlcnJvciBvdXRzaWRlIG9uU3VibWl0XG4gICAgICAgIC8vIG1vZGUuIEEgcHJldmlvdXMgbmF0aXZlIGVycm9yIGlzIG5ldmVyIGtlcHQsIHNpbmNlIGBuZXh0U3RhdGVgIGFscmVhZHkgY2FycmllcyB0aGUgZnJlc2hcbiAgICAgICAgLy8gbmF0aXZlIHZlcmRpY3QuXG4gICAgICAgIGlmIChuZXh0U3RhdGUudmFsaWQgPT09IGZhbHNlKSB7XG4gICAgICAgICAgcHVibGlzaChuZXh0U3RhdGUsIHZhbGlkYXRpb25FcnJvcnMpO1xuICAgICAgICB9IGVsc2UgaWYgKHZhbGlkYXRpb25Nb2RlID09PSAnb25TdWJtaXQnIHx8ICF2YWxpZGl0eURhdGEuc3RhdGUuY3VzdG9tRXJyb3IpIHtcbiAgICAgICAgICBuZXh0U3RhdGUudmFsaWQgPSBudWxsO1xuICAgICAgICAgIHB1Ymxpc2gobmV4dFN0YXRlLCB2YWxpZGF0aW9uRXJyb3JzKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEEgcmVqZWN0ZWQgdmFsaWRhdG9yIGtlZXBzIHRoZSBwcmV2aW91c2x5IHB1Ymxpc2hlZCBzdGF0ZSwgc28gYSB0cmFuc2llbnRcbiAgICAgICAgLy8gZmFpbHVyZSBjYW4ndCByZXRpcmUgYW4gZXJyb3IgYW5kIHVuYmxvY2sgc3VibWlzc2lvbi5cbiAgICAgICAgcmVzdWx0ID0gYXdhaXQgcmVzdWx0T3JQcm9taXNlO1xuICAgICAgICBpZiAodmFsaWRhdGlvbkNvbW1pdElkICE9PSB2YWxpZGF0aW9uQ29tbWl0SWRSZWYuY3VycmVudCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBuZXh0U3RhdGUgPSByZWZyZXNoU3RhdGUoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHJlc3VsdCA9IHJlc3VsdE9yUHJvbWlzZTtcbiAgICAgIH1cblxuICAgICAgLy8gRW1wdHkgcmVzdWx0cyBhbmQgZW1wdHkgYXJyYXkgZW50cmllcyBhcmUgdmFsaWQuXG4gICAgICB2YWxpZGF0aW9uRXJyb3JzID0gcmVzdWx0ID8gW10uY29uY2F0KHJlc3VsdCkuZmlsdGVyKEJvb2xlYW4pIDogW107XG4gICAgICBpZiAodmFsaWRhdGlvbkVycm9ycy5sZW5ndGggPiAwKSB7XG4gICAgICAgIG5leHRTdGF0ZS52YWxpZCA9IGZhbHNlO1xuICAgICAgICBuZXh0U3RhdGUuY3VzdG9tRXJyb3IgPSB0cnVlO1xuICAgICAgICAvLyBLZWVwIGN1c3RvbSBlcnJvcnMgZm9yIGJhcnJlZCBjb250cm9scyBpbiBmaWVsZCBzdGF0ZSBvbmx5LlxuICAgICAgICBpZiAoZWxlbWVudD8ud2lsbFZhbGlkYXRlKSB7XG4gICAgICAgICAgc2V0Q3VzdG9tVmFsaWRpdHkoZWxlbWVudCwgdmFsaWRhdGlvbkVycm9ycy5qb2luKCdcXG4nKSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZhbGlkYXRpb25FcnJvcnMgPSBnZXROYXRpdmVFcnJvcnMoZWxlbWVudCk7XG4gICAgICB9XG4gICAgfVxuICAgIHB1Ymxpc2gobmV4dFN0YXRlLCB2YWxpZGF0aW9uRXJyb3JzKTtcbiAgfSk7XG4gIGNvbnN0IGNoYW5nZSA9IHVzZVN0YWJsZUNhbGxiYWNrKCh2YWx1ZSwgY2FuY2VsUGVuZGluZyA9IGZhbHNlKSA9PiB7XG4gICAgdGltZW91dC5jbGVhcigpO1xuICAgIHZhbGlkYXRpb25Db21taXRJZFJlZi5jdXJyZW50ICs9IDE7XG4gICAgaWYgKGNhbmNlbFBlbmRpbmcpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgdmFsaWRhdGVPbkNoYW5nZSA9IHNob3VsZFZhbGlkYXRlT25DaGFuZ2UoKTtcbiAgICBpZiAodmFsaWRhdGVPbkNoYW5nZSAmJiB2YWx1ZSAhPT0gJycgJiYgdmFsaWRhdGlvbkRlYm91bmNlVGltZSkge1xuICAgICAgdGltZW91dC5zdGFydCh2YWxpZGF0aW9uRGVib3VuY2VUaW1lLCAoKSA9PiB7XG4gICAgICAgIGNvbW1pdCh2YWx1ZSk7XG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29tbWl0KHZhbHVlLCAhdmFsaWRhdGVPbkNoYW5nZSk7XG4gICAgfVxuICB9KTtcbiAgY29uc3QgZ2V0VmFsaWRhdGlvblByb3BzID0gUmVhY3QudXNlQ2FsbGJhY2soKGRpc2FibGVkLCBleHRlcm5hbFByb3BzID0ge30pID0+IG1lcmdlUHJvcHMoZ2V0RGVzY3JpcHRpb25Qcm9wcyhleHRlcm5hbFByb3BzKSwgc3RhdGUudmFsaWQgPT09IGZhbHNlICYmICFzdGF0ZS5kaXNhYmxlZCAmJiAhZGlzYWJsZWQgPyB7XG4gICAgJ2FyaWEtaW52YWxpZCc6IHRydWVcbiAgfSA6IEVNUFRZX09CSkVDVCksIFtnZXREZXNjcmlwdGlvblByb3BzLCBzdGF0ZS5kaXNhYmxlZCwgc3RhdGUudmFsaWRdKTtcbiAgcmV0dXJuIFJlYWN0LnVzZU1lbW8oKCkgPT4gKHtcbiAgICBnZXRWYWxpZGF0aW9uUHJvcHMsXG4gICAgaW5wdXRSZWYsXG4gICAgcmVnaXN0ZXJlZElucHV0cyxcbiAgICByZWdpc3RlcklucHV0LFxuICAgIGdldElucHV0Q29udHJvbCxcbiAgICBjb21taXQsXG4gICAgY2hhbmdlXG4gIH0pLCBbZ2V0VmFsaWRhdGlvblByb3BzLCByZWdpc3RlcmVkSW5wdXRzLCByZWdpc3RlcklucHV0LCBnZXRJbnB1dENvbnRyb2wsIGNvbW1pdCwgY2hhbmdlXSk7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgRU1QVFlfQVJSQVkgfSBmcm9tIFwiLi9lbXB0eS5tanNcIjtcblxuLyoqXG4gKiBBIFJlYWN0LnVzZUVmZmVjdCBlcXVpdmFsZW50IHRoYXQgcnVucyBvbmNlLCB3aGVuIHRoZSBjb21wb25lbnQgaXMgbW91bnRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU9uTW91bnQoZm4pIHtcbiAgLy8gVE9ETzogdW5jb21tZW50IG9uY2Ugd2UgZW5hYmxlIGVzbGludC1wbHVnaW4tcmVhY3QtY29tcGlsZXIgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIHJlYWN0LWNvbXBpbGVyL3JlYWN0LWNvbXBpbGVyIC0tIG5vIG5lZWQgdG8gcHV0IGBmbmAgaW4gdGhlIGRlcGVuZGVuY3kgYXJyYXlcbiAgLyogZXNsaW50LWRpc2FibGUgcmVhY3QtaG9va3MvZXhoYXVzdGl2ZS1kZXBzICovXG4gIFJlYWN0LnVzZUVmZmVjdChmbiwgRU1QVFlfQVJSQVkpO1xuICAvKiBlc2xpbnQtZW5hYmxlIHJlYWN0LWhvb2tzL2V4aGF1c3RpdmUtZGVwcyAqL1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCB7IHVzZVJlZldpdGhJbml0IH0gZnJvbSBcIi4vdXNlUmVmV2l0aEluaXQubWpzXCI7XG5pbXBvcnQgeyB1c2VPbk1vdW50IH0gZnJvbSBcIi4vdXNlT25Nb3VudC5tanNcIjtcbmNvbnN0IEVNUFRZID0gMDtcbmV4cG9ydCBjbGFzcyBUaW1lb3V0IHtcbiAgc3RhdGljIGNyZWF0ZSgpIHtcbiAgICByZXR1cm4gbmV3IFRpbWVvdXQoKTtcbiAgfVxuICBjdXJyZW50SWQgPSBFTVBUWTtcblxuICAvKipcbiAgICogRXhlY3V0ZXMgYGZuYCBhZnRlciBgZGVsYXlgLCBjbGVhcmluZyBhbnkgcHJldmlvdXNseSBzY2hlZHVsZWQgY2FsbC5cbiAgICovXG4gIHN0YXJ0KGRlbGF5LCBmbikge1xuICAgIHRoaXMuY2xlYXIoKTtcbiAgICB0aGlzLmN1cnJlbnRJZCA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5jdXJyZW50SWQgPSBFTVBUWTtcbiAgICAgIGZuKCk7XG4gICAgfSwgZGVsYXkpOyAvKiBOb2RlLmpzIHR5cGVzIGFyZSBlbmFibGVkIGluIGRldmVsb3BtZW50ICovXG4gIH1cbiAgaXNTdGFydGVkKCkge1xuICAgIHJldHVybiB0aGlzLmN1cnJlbnRJZCAhPT0gRU1QVFk7XG4gIH1cbiAgY2xlYXIgPSAoKSA9PiB7XG4gICAgaWYgKHRoaXMuY3VycmVudElkICE9PSBFTVBUWSkge1xuICAgICAgY2xlYXJUaW1lb3V0KHRoaXMuY3VycmVudElkKTtcbiAgICAgIHRoaXMuY3VycmVudElkID0gRU1QVFk7XG4gICAgfVxuICB9O1xuICBkaXNwb3NlRWZmZWN0ID0gKCkgPT4ge1xuICAgIHJldHVybiB0aGlzLmNsZWFyO1xuICB9O1xufVxuXG4vKipcbiAqIEEgYHNldFRpbWVvdXRgIHdpdGggYXV0b21hdGljIGNsZWFudXAgYW5kIGd1YXJkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlVGltZW91dCgpIHtcbiAgY29uc3QgdGltZW91dCA9IHVzZVJlZldpdGhJbml0KFRpbWVvdXQuY3JlYXRlKS5jdXJyZW50O1xuICB1c2VPbk1vdW50KHRpbWVvdXQuZGlzcG9zZUVmZmVjdCk7XG4gIHJldHVybiB0aW1lb3V0O1xufSIsICIvKipcbiAqIENvbWJpbmVzIHRoZSBmaWVsZCdzIGNsaWVudC1zaWRlLCBzdGF0ZWZ1bCB2YWxpZGl0eSBkYXRhIHdpdGggdGhlIGV4dGVybmFsIGludmFsaWQgc3RhdGUgdG9cbiAqIGRldGVybWluZSB0aGUgZmllbGQncyB0cnVlIHZhbGlkaXR5LlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0Q29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YSh2YWxpZGl0eURhdGEsIGludmFsaWQpIHtcbiAgcmV0dXJuIHtcbiAgICAuLi52YWxpZGl0eURhdGEsXG4gICAgc3RhdGU6IHtcbiAgICAgIC4uLnZhbGlkaXR5RGF0YS5zdGF0ZSxcbiAgICAgIHZhbGlkOiAhaW52YWxpZCAmJiB2YWxpZGl0eURhdGEuc3RhdGUudmFsaWRcbiAgICB9XG4gIH07XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlSXNvTGF5b3V0RWZmZWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0JztcbmltcG9ydCB7IHVzZVN0YWJsZUNhbGxiYWNrIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlU3RhYmxlQ2FsbGJhY2snO1xuaW1wb3J0IHsgZ2V0Q29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YSB9IGZyb20gXCIuLi8uLi9maWVsZC91dGlscy9nZXRDb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhLm1qc1wiO1xuaW1wb3J0IHsgdXNlRm9ybUNvbnRleHQgfSBmcm9tIFwiLi4vZm9ybS1jb250ZXh0L0Zvcm1Db250ZXh0Lm1qc1wiO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUZpZWxkQ29udHJvbFJlZ2lzdHJhdGlvbihwYXJhbXMpIHtcbiAgY29uc3Qge1xuICAgIGNoYW5nZSxcbiAgICBjb21taXQsXG4gICAgaW52YWxpZCxcbiAgICBtYXJrZWREaXJ0eVJlZixcbiAgICBuYW1lLFxuICAgIHNldFJlZ2lzdGVyZWRGaWVsZE5hbWUsXG4gICAgcmVnaXN0ZXJlZEZpZWxkSWRSZWYsXG4gICAgc2V0VmFsaWRpdHlEYXRhLFxuICAgIHZhbGlkaXR5RGF0YVxuICB9ID0gcGFyYW1zO1xuICBjb25zdCB7XG4gICAgZm9ybVJlZlxuICB9ID0gdXNlRm9ybUNvbnRleHQoKTtcbiAgY29uc3QgYWN0aXZlRmllbGRDb250cm9sU291cmNlUmVmID0gUmVhY3QudXNlUmVmKG51bGwpO1xuICBjb25zdCByZWdpc3RyYXRpb25SZWYgPSBSZWFjdC51c2VSZWYobnVsbCk7XG4gIGNvbnN0IGluaXRpYWxWYWx1ZUNhcHR1cmVkUmVmID0gUmVhY3QudXNlUmVmKGZhbHNlKTtcbiAgY29uc3QgZ2V0VmFsdWVGb3JGb3JtID0gdXNlU3RhYmxlQ2FsbGJhY2soKCkgPT4ge1xuICAgIGNvbnN0IHJlZ2lzdHJhdGlvbiA9IHJlZ2lzdHJhdGlvblJlZi5jdXJyZW50O1xuICAgIGlmICghcmVnaXN0cmF0aW9uKSB7XG4gICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBpZiAocmVnaXN0cmF0aW9uLmdldFZhbHVlKSB7XG4gICAgICByZXR1cm4gcmVnaXN0cmF0aW9uLmdldFZhbHVlKCk7XG4gICAgfVxuICAgIHJldHVybiByZWdpc3RyYXRpb24udmFsdWU7XG4gIH0pO1xuICBmdW5jdGlvbiBnZXRSZWdpc3RyYXRpb25WYWx1ZShyZWdpc3RyYXRpb24pIHtcbiAgICByZXR1cm4gcmVnaXN0cmF0aW9uLnZhbHVlID09PSB1bmRlZmluZWQgPyBnZXRWYWx1ZUZvckZvcm0oKSA6IHJlZ2lzdHJhdGlvbi52YWx1ZTtcbiAgfVxuICBjb25zdCB2YWxpZGF0ZSA9IHVzZVN0YWJsZUNhbGxiYWNrKCgpID0+IHtcbiAgICBjb25zdCByZWdpc3RyYXRpb24gPSByZWdpc3RyYXRpb25SZWYuY3VycmVudDtcbiAgICBtYXJrZWREaXJ0eVJlZi5jdXJyZW50ID0gdHJ1ZTtcbiAgICBpZiAoIXJlZ2lzdHJhdGlvbikge1xuICAgICAgY29tbWl0KHZhbGlkaXR5RGF0YS52YWx1ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbW1pdChnZXRSZWdpc3RyYXRpb25WYWx1ZShyZWdpc3RyYXRpb24pKTtcbiAgfSk7XG4gIGZ1bmN0aW9uIHJlZnJlc2hSZWdpc3RyYXRpb24oKSB7XG4gICAgY29uc3QgcmVnaXN0cmF0aW9uID0gcmVnaXN0cmF0aW9uUmVmLmN1cnJlbnQ7XG4gICAgaWYgKCFyZWdpc3RyYXRpb24gfHwgIXJlZ2lzdHJhdGlvbi5pZCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBmb3JtUmVmLmN1cnJlbnQuZmllbGRzLnNldChyZWdpc3RyYXRpb24uaWQsIHtcbiAgICAgIGdldFZhbHVlOiBnZXRWYWx1ZUZvckZvcm0sXG4gICAgICBuYW1lOiBuYW1lID8/IHJlZ2lzdHJhdGlvbi5uYW1lLFxuICAgICAgY29udHJvbFJlZjogcmVnaXN0cmF0aW9uLmNvbnRyb2xSZWYsXG4gICAgICB2YWxpZGl0eURhdGE6IGdldENvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEodmFsaWRpdHlEYXRhLCBpbnZhbGlkKSxcbiAgICAgIHZhbGlkYXRlXG4gICAgfSk7XG4gIH1cbiAgZnVuY3Rpb24gZGVsZXRlUmVnaXN0cmF0aW9uKGlkID0gcmVnaXN0cmF0aW9uUmVmLmN1cnJlbnQ/LmlkKSB7XG4gICAgaWYgKGlkKSB7XG4gICAgICBmb3JtUmVmLmN1cnJlbnQuZmllbGRzLmRlbGV0ZShpZCk7XG4gICAgfVxuICB9XG5cbiAgLy8gVGhlIGJhc2VsaW5lIGJlbG9uZ3MgdG8gdGhlIGZpZWxkLCBub3QgdG8gYSBjb250cm9sIGluc3RhbmNlOiByZWdpc3RyYXRpb24gcmUtcnVucyBvbiBldmVyeVxuICAvLyB2YWx1ZSBjaGFuZ2UsIGFuZCBhIGNvbnRyb2wgdGhhdCB1bm1vdW50cyBhbmQgcmVtb3VudHMgKG9yIGlzIHN3YXBwZWQgZm9yIGFub3RoZXIgb25lKSBjb21lc1xuICAvLyBiYWNrIGFzIGEgYnJhbmQgbmV3IHJlZ2lzdHJhdGlvbi4gQ2FwdHVyaW5nIG1vcmUgdGhhbiBvbmNlIHdvdWxkIHR1cm4gd2hpY2hldmVyIHZhbHVlIHRoZVxuICAvLyBjb250cm9sIGhhcHBlbnMgdG8gaG9sZCBhdCB0aGF0IHBvaW50IGludG8gdGhlIGluaXRpYWwgdmFsdWUsIHNvIGEgbW9kaWZpZWQgZmllbGQgd291bGQgcmVhZFxuICAvLyBwcmlzdGluZSBhbmQgaXRzIHJlYWwgaW5pdGlhbCB2YWx1ZSB3b3VsZCByZWFkIGRpcnR5LiBDb25zdW1lcnMgdGhhdCB3YW50IGEgZnJlc2ggYmFzZWxpbmVcbiAgLy8gcmVtb3VudCBvciBrZXkgYDxGaWVsZC5Sb290PmAgaXRzZWxmLlxuICBmdW5jdGlvbiBjYXB0dXJlSW5pdGlhbFZhbHVlKHJlZ2lzdHJhdGlvbikge1xuICAgIGlmIChpbml0aWFsVmFsdWVDYXB0dXJlZFJlZi5jdXJyZW50KSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGluaXRpYWxWYWx1ZUNhcHR1cmVkUmVmLmN1cnJlbnQgPSB0cnVlO1xuICAgIGNvbnN0IGluaXRpYWxWYWx1ZSA9IGdldFJlZ2lzdHJhdGlvblZhbHVlKHJlZ2lzdHJhdGlvbik7XG4gICAgc2V0VmFsaWRpdHlEYXRhKHByZXYgPT4gcHJldi5pbml0aWFsVmFsdWUgPT09IGluaXRpYWxWYWx1ZSA/IHByZXYgOiB7XG4gICAgICAuLi5wcmV2LFxuICAgICAgaW5pdGlhbFZhbHVlXG4gICAgfSk7XG4gIH1cbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCByZWdpc3RyYXRpb24gPSByZWdpc3RyYXRpb25SZWYuY3VycmVudDtcbiAgICBpZiAoIXJlZ2lzdHJhdGlvbiB8fCAhcmVnaXN0cmF0aW9uLmlkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHNldFJlZ2lzdGVyZWRGaWVsZE5hbWUobmFtZSA/IHVuZGVmaW5lZCA6IHJlZ2lzdHJhdGlvbi5uYW1lKTtcbiAgICBmb3JtUmVmLmN1cnJlbnQuZmllbGRzLnNldChyZWdpc3RyYXRpb24uaWQsIHtcbiAgICAgIGdldFZhbHVlOiBnZXRWYWx1ZUZvckZvcm0sXG4gICAgICBuYW1lOiBuYW1lID8/IHJlZ2lzdHJhdGlvbi5uYW1lLFxuICAgICAgY29udHJvbFJlZjogcmVnaXN0cmF0aW9uLmNvbnRyb2xSZWYsXG4gICAgICB2YWxpZGl0eURhdGE6IGdldENvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEodmFsaWRpdHlEYXRhLCBpbnZhbGlkKSxcbiAgICAgIHZhbGlkYXRlXG4gICAgfSk7XG4gIH0sIFtmb3JtUmVmLCBnZXRWYWx1ZUZvckZvcm0sIGludmFsaWQsIG5hbWUsIHNldFJlZ2lzdGVyZWRGaWVsZE5hbWUsIHZhbGlkYXRlLCB2YWxpZGl0eURhdGFdKTtcbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBmaWVsZHMgPSBmb3JtUmVmLmN1cnJlbnQuZmllbGRzO1xuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBjb25zdCBpZCA9IHJlZ2lzdHJhdGlvblJlZi5jdXJyZW50Py5pZDtcbiAgICAgIGlmIChpZCkge1xuICAgICAgICBmaWVsZHMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9O1xuICB9LCBbZm9ybVJlZl0pO1xuICBjb25zdCByZWdpc3RlciA9IHVzZVN0YWJsZUNhbGxiYWNrKChzb3VyY2UsIHJlZ2lzdHJhdGlvbikgPT4ge1xuICAgIGlmICghcmVnaXN0cmF0aW9uKSB7XG4gICAgICBpZiAoYWN0aXZlRmllbGRDb250cm9sU291cmNlUmVmLmN1cnJlbnQgPT09IHNvdXJjZSkge1xuICAgICAgICBhY3RpdmVGaWVsZENvbnRyb2xTb3VyY2VSZWYuY3VycmVudCA9IG51bGw7XG4gICAgICAgIGNoYW5nZSh1bmRlZmluZWQsIHRydWUpO1xuICAgICAgICBkZWxldGVSZWdpc3RyYXRpb24oKTtcbiAgICAgICAgcmVnaXN0cmF0aW9uUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgICBzZXRSZWdpc3RlcmVkRmllbGROYW1lKHVuZGVmaW5lZCk7XG4gICAgICAgIHJlZ2lzdGVyZWRGaWVsZElkUmVmLmN1cnJlbnQgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHByZXZpb3VzSWQgPSByZWdpc3RyYXRpb25SZWYuY3VycmVudD8uaWQ7XG4gICAgY29uc3QgcHJldmlvdXNTb3VyY2UgPSBhY3RpdmVGaWVsZENvbnRyb2xTb3VyY2VSZWYuY3VycmVudDtcblxuICAgIC8vIERyb3Agd29yayBvd25lZCBieSBhIHJlcGxhY2VkIGNvbnRyb2wsIGJ1dCBub3Qgb24gZmlyc3QgcmVnaXN0cmF0aW9uLlxuICAgIGlmIChwcmV2aW91c1NvdXJjZSAmJiBwcmV2aW91c1NvdXJjZSAhPT0gc291cmNlKSB7XG4gICAgICBjaGFuZ2UodW5kZWZpbmVkLCB0cnVlKTtcbiAgICB9XG4gICAgYWN0aXZlRmllbGRDb250cm9sU291cmNlUmVmLmN1cnJlbnQgPSBzb3VyY2U7XG4gICAgcmVnaXN0cmF0aW9uUmVmLmN1cnJlbnQgPSByZWdpc3RyYXRpb247XG4gICAgaWYgKCFuYW1lKSB7XG4gICAgICBzZXRSZWdpc3RlcmVkRmllbGROYW1lKHJlZ2lzdHJhdGlvbi5uYW1lKTtcbiAgICB9XG4gICAgcmVnaXN0ZXJlZEZpZWxkSWRSZWYuY3VycmVudCA9IHJlZ2lzdHJhdGlvbi5pZDtcbiAgICBpZiAocHJldmlvdXNJZCAmJiBwcmV2aW91c0lkICE9PSByZWdpc3RyYXRpb24uaWQpIHtcbiAgICAgIGRlbGV0ZVJlZ2lzdHJhdGlvbihwcmV2aW91c0lkKTtcbiAgICB9XG4gICAgY2FwdHVyZUluaXRpYWxWYWx1ZShyZWdpc3RyYXRpb24pO1xuICAgIHJlZnJlc2hSZWdpc3RyYXRpb24oKTtcbiAgfSk7XG4gIHJldHVybiBbdmFsaWRhdGUsIHJlZ2lzdGVyXTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBlcnJvciB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL2Vycm9yJztcbmltcG9ydCB7IFNhZmVSZWFjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3NhZmVSZWFjdCc7XG5pbXBvcnQgeyB1c2VGaWVsZFJvb3RDb250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1yb290LWNvbnRleHQvRmllbGRSb290Q29udGV4dC5tanNcIjtcbmltcG9ydCB7IGZpZWxkVmFsaWRpdHlNYXBwaW5nIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1jb25zdGFudHMvY29uc3RhbnRzLm1qc1wiO1xuaW1wb3J0IHsgdXNlUmVuZGVyRWxlbWVudCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvdXNlUmVuZGVyRWxlbWVudC5tanNcIjtcbmltcG9ydCB7IHVzZUxhYmVsYWJsZUNvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci9MYWJlbGFibGVDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlTGFiZWwgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci91c2VMYWJlbC5tanNcIjtcbmltcG9ydCB7IHVzZUZpZWxkSXRlbUNvbnRleHQgfSBmcm9tIFwiLi4vaXRlbS9GaWVsZEl0ZW1Db250ZXh0Lm1qc1wiO1xuXG4vKipcbiAqIEFuIGFjY2Vzc2libGUgbGFiZWwgdGhhdCBpcyBhdXRvbWF0aWNhbGx5IGFzc29jaWF0ZWQgd2l0aCB0aGUgZmllbGQgY29udHJvbC5cbiAqIFJlbmRlcnMgYSBgPGxhYmVsPmAgZWxlbWVudC5cbiAqXG4gKiBEb2N1bWVudGF0aW9uOiBbQmFzZSBVSSBGaWVsZF0oaHR0cHM6Ly9iYXNlLXVpLmNvbS9yZWFjdC9jb21wb25lbnRzL2ZpZWxkKVxuICovXG5leHBvcnQgY29uc3QgRmllbGRMYWJlbCA9IC8qI19fUFVSRV9fKi9SZWFjdC5mb3J3YXJkUmVmKGZ1bmN0aW9uIEZpZWxkTGFiZWwoY29tcG9uZW50UHJvcHMsIGZvcndhcmRlZFJlZikge1xuICBjb25zdCB7XG4gICAgcmVuZGVyLFxuICAgIGNsYXNzTmFtZSxcbiAgICBzdHlsZSxcbiAgICBpZDogaWRQcm9wLFxuICAgIG5hdGl2ZUxhYmVsID0gdHJ1ZSxcbiAgICAuLi5lbGVtZW50UHJvcHNcbiAgfSA9IGNvbXBvbmVudFByb3BzO1xuICBjb25zdCBmaWVsZFJvb3RDb250ZXh0ID0gdXNlRmllbGRSb290Q29udGV4dChmYWxzZSk7XG4gIGNvbnN0IGZpZWxkSXRlbUNvbnRleHQgPSB1c2VGaWVsZEl0ZW1Db250ZXh0KCk7XG4gIGNvbnN0IHtcbiAgICBsYWJlbElkXG4gIH0gPSB1c2VMYWJlbGFibGVDb250ZXh0KCk7XG4gIGNvbnN0IHN0YXRlID0ge1xuICAgIC4uLmZpZWxkUm9vdENvbnRleHQuc3RhdGUsXG4gICAgZGlzYWJsZWQ6IGZpZWxkUm9vdENvbnRleHQuZGlzYWJsZWQgfHwgZmllbGRJdGVtQ29udGV4dC5kaXNhYmxlZFxuICB9O1xuICBjb25zdCBsYWJlbFJlZiA9IFJlYWN0LnVzZVJlZihudWxsKTtcbiAgY29uc3QgbGFiZWxQcm9wcyA9IHVzZUxhYmVsKHtcbiAgICBpZDogbGFiZWxJZCA/PyBpZFByb3AsXG4gICAgbmF0aXZlOiBuYXRpdmVMYWJlbFxuICB9KTtcbiAgaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSAncHJvZHVjdGlvbicpIHtcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcmVhY3QtaG9va3MvcnVsZXMtb2YtaG9va3NcbiAgICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xuICAgICAgaWYgKCFsYWJlbFJlZi5jdXJyZW50KSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGlzTGFiZWxUYWcgPSBsYWJlbFJlZi5jdXJyZW50LnRhZ05hbWUgPT09ICdMQUJFTCc7XG4gICAgICBpZiAobmF0aXZlTGFiZWwpIHtcbiAgICAgICAgaWYgKCFpc0xhYmVsVGFnKSB7XG4gICAgICAgICAgY29uc3Qgb3duZXJTdGFja01lc3NhZ2UgPSBTYWZlUmVhY3QuY2FwdHVyZU93bmVyU3RhY2s/LigpIHx8ICcnO1xuICAgICAgICAgIGNvbnN0IG1lc3NhZ2UgPSAnPEZpZWxkLkxhYmVsPiBleHBlY3RlZCBhIDxsYWJlbD4gZWxlbWVudCBiZWNhdXNlIHRoZSBgbmF0aXZlTGFiZWxgIHByb3AgaXMgdHJ1ZS4gJyArICdSZW5kZXJpbmcgYSBub24tPGxhYmVsPiBkaXNhYmxlcyBuYXRpdmUgbGFiZWwgYXNzb2NpYXRpb24sIHNvIGBodG1sRm9yYCB3aWxsIG5vdCAnICsgJ3dvcmsuIFVzZSBhIHJlYWwgPGxhYmVsPiBpbiB0aGUgYHJlbmRlcmAgcHJvcCwgb3Igc2V0IGBuYXRpdmVMYWJlbGAgdG8gYGZhbHNlYC4nO1xuICAgICAgICAgIGVycm9yKGAke21lc3NhZ2V9JHtvd25lclN0YWNrTWVzc2FnZX1gKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChpc0xhYmVsVGFnKSB7XG4gICAgICAgIGNvbnN0IG93bmVyU3RhY2tNZXNzYWdlID0gU2FmZVJlYWN0LmNhcHR1cmVPd25lclN0YWNrPy4oKSB8fCAnJztcbiAgICAgICAgY29uc3QgbWVzc2FnZSA9ICc8RmllbGQuTGFiZWw+IGV4cGVjdGVkIGEgbm9uLTxsYWJlbD4gZWxlbWVudCBiZWNhdXNlIHRoZSBgbmF0aXZlTGFiZWxgIHByb3AgaXMgZmFsc2UuICcgKyAnUmVuZGVyaW5nIGEgPGxhYmVsPiBhc3N1bWVzIG5hdGl2ZSBsYWJlbCBiZWhhdmlvciB3aGlsZSBCYXNlIFVJIHRyZWF0cyBpdCBhcyAnICsgJ25vbi1uYXRpdmUsIHdoaWNoIGNhbiBjYXVzZSB1bmV4cGVjdGVkIHBvaW50ZXIgYmVoYXZpb3IuIFVzZSBhIG5vbi08bGFiZWw+IGluIHRoZSAnICsgJ2ByZW5kZXJgIHByb3AsIG9yIHNldCBgbmF0aXZlTGFiZWxgIHRvIGB0cnVlYC4nO1xuICAgICAgICBlcnJvcihgJHttZXNzYWdlfSR7b3duZXJTdGFja01lc3NhZ2V9YCk7XG4gICAgICB9XG4gICAgfSwgW25hdGl2ZUxhYmVsXSk7XG4gIH1cbiAgY29uc3QgZWxlbWVudCA9IHVzZVJlbmRlckVsZW1lbnQoJ2xhYmVsJywgY29tcG9uZW50UHJvcHMsIHtcbiAgICByZWY6IFtmb3J3YXJkZWRSZWYsIGxhYmVsUmVmXSxcbiAgICBzdGF0ZSxcbiAgICBwcm9wczogW2xhYmVsUHJvcHMsIGVsZW1lbnRQcm9wc10sXG4gICAgc3RhdGVBdHRyaWJ1dGVzTWFwcGluZzogZmllbGRWYWxpZGl0eU1hcHBpbmdcbiAgfSk7XG4gIHJldHVybiBlbGVtZW50O1xufSk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBGaWVsZExhYmVsLmRpc3BsYXlOYW1lID0gXCJGaWVsZExhYmVsXCI7IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuZXhwb3J0IGNvbnN0IEZpZWxkSXRlbUNvbnRleHQgPSAvKiNfX1BVUkVfXyovUmVhY3QuY3JlYXRlQ29udGV4dCh7XG4gIGRpc2FibGVkOiBmYWxzZVxufSk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBGaWVsZEl0ZW1Db250ZXh0LmRpc3BsYXlOYW1lID0gXCJGaWVsZEl0ZW1Db250ZXh0XCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlRmllbGRJdGVtQ29udGV4dCgpIHtcbiAgY29uc3QgY29udGV4dCA9IFJlYWN0LnVzZUNvbnRleHQoRmllbGRJdGVtQ29udGV4dCk7XG4gIHJldHVybiBjb250ZXh0O1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZUlzb0xheW91dEVmZmVjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUlzb0xheW91dEVmZmVjdCc7XG5pbXBvcnQgeyB1c2VGaWVsZFJvb3RDb250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1yb290LWNvbnRleHQvRmllbGRSb290Q29udGV4dC5tanNcIjtcbmltcG9ydCB7IHVzZUxhYmVsYWJsZUNvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci9MYWJlbGFibGVDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgZmllbGRWYWxpZGl0eU1hcHBpbmcgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLWNvbnN0YW50cy9jb25zdGFudHMubWpzXCI7XG5pbXBvcnQgeyB1c2VGb3JtQ29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZm9ybS1jb250ZXh0L0Zvcm1Db250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlUmVuZGVyRWxlbWVudCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvdXNlUmVuZGVyRWxlbWVudC5tanNcIjtcbmltcG9ydCB7IHVzZUJhc2VVaUlkIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy91c2VCYXNlVWlJZC5tanNcIjtcbmltcG9ydCB7IHVzZU9wZW5DaGFuZ2VDb21wbGV0ZSB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvdXNlT3BlbkNoYW5nZUNvbXBsZXRlLm1qc1wiO1xuaW1wb3J0IHsgdHJhbnNpdGlvblN0YXR1c01hcHBpbmcgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3N0YXRlQXR0cmlidXRlc01hcHBpbmcubWpzXCI7XG5pbXBvcnQgeyB1c2VUcmFuc2l0aW9uU3RhdHVzIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy91c2VUcmFuc2l0aW9uU3RhdHVzLm1qc1wiO1xuaW1wb3J0IHsganN4IGFzIF9qc3ggfSBmcm9tIFwicmVhY3QvanN4LXJ1bnRpbWVcIjtcbmNvbnN0IHN0YXRlQXR0cmlidXRlc01hcHBpbmcgPSB7XG4gIC4uLmZpZWxkVmFsaWRpdHlNYXBwaW5nLFxuICAuLi50cmFuc2l0aW9uU3RhdHVzTWFwcGluZ1xufTtcblxuLyoqXG4gKiBBbiBlcnJvciBtZXNzYWdlIGRpc3BsYXllZCBpZiB0aGUgZmllbGQgY29udHJvbCBmYWlscyB2YWxpZGF0aW9uLlxuICogUmVuZGVycyBhIGA8ZGl2PmAgZWxlbWVudC5cbiAqXG4gKiBEb2N1bWVudGF0aW9uOiBbQmFzZSBVSSBGaWVsZF0oaHR0cHM6Ly9iYXNlLXVpLmNvbS9yZWFjdC9jb21wb25lbnRzL2ZpZWxkKVxuICovXG5leHBvcnQgY29uc3QgRmllbGRFcnJvciA9IC8qI19fUFVSRV9fKi9SZWFjdC5mb3J3YXJkUmVmKGZ1bmN0aW9uIEZpZWxkRXJyb3IoY29tcG9uZW50UHJvcHMsIGZvcndhcmRlZFJlZikge1xuICBjb25zdCB7XG4gICAgcmVuZGVyLFxuICAgIGlkOiBpZFByb3AsXG4gICAgY2xhc3NOYW1lLFxuICAgIG1hdGNoLFxuICAgIHN0eWxlLFxuICAgIC4uLmVsZW1lbnRQcm9wc1xuICB9ID0gY29tcG9uZW50UHJvcHM7XG4gIGNvbnN0IGlkID0gdXNlQmFzZVVpSWQoaWRQcm9wKTtcbiAgY29uc3Qge1xuICAgIHZhbGlkaXR5RGF0YSxcbiAgICBzdGF0ZTogZmllbGRTdGF0ZSxcbiAgICBuYW1lXG4gIH0gPSB1c2VGaWVsZFJvb3RDb250ZXh0KGZhbHNlKTtcbiAgY29uc3Qge1xuICAgIHNldE1lc3NhZ2VJZHNcbiAgfSA9IHVzZUxhYmVsYWJsZUNvbnRleHQoKTtcbiAgY29uc3Qge1xuICAgIGVycm9yc1xuICB9ID0gdXNlRm9ybUNvbnRleHQoKTtcbiAgY29uc3QgZm9ybUVycm9yID0gbmFtZSAmJiBPYmplY3QuaGFzT3duKGVycm9ycywgbmFtZSkgPyBlcnJvcnNbbmFtZV0gOiBudWxsO1xuICBjb25zdCBoYXNGb3JtRXJyb3IgPSAhIShBcnJheS5pc0FycmF5KGZvcm1FcnJvcikgPyBmb3JtRXJyb3IubGVuZ3RoIDogZm9ybUVycm9yKTtcbiAgY29uc3QgaGFzU3BlY2lmaWNNYXRjaCA9IHR5cGVvZiBtYXRjaCA9PT0gJ3N0cmluZyc7XG4gIGxldCByZW5kZXJlZCA9IGZhbHNlO1xuICBpZiAobWF0Y2ggPT09IHRydWUpIHtcbiAgICByZW5kZXJlZCA9IHRydWU7XG4gIH0gZWxzZSBpZiAoZmllbGRTdGF0ZS5kaXNhYmxlZCkge1xuICAgIHJlbmRlcmVkID0gZmFsc2U7XG4gIH0gZWxzZSBpZiAoaGFzU3BlY2lmaWNNYXRjaCkge1xuICAgIHJlbmRlcmVkID0gQm9vbGVhbih2YWxpZGl0eURhdGEuc3RhdGVbbWF0Y2hdKTtcbiAgfSBlbHNlIHtcbiAgICByZW5kZXJlZCA9IGhhc0Zvcm1FcnJvciB8fCB2YWxpZGl0eURhdGEuc3RhdGUudmFsaWQgPT09IGZhbHNlO1xuICB9XG4gIGNvbnN0IHtcbiAgICBtb3VudGVkLFxuICAgIHRyYW5zaXRpb25TdGF0dXMsXG4gICAgc2V0TW91bnRlZFxuICB9ID0gdXNlVHJhbnNpdGlvblN0YXR1cyhyZW5kZXJlZCk7XG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKCFyZW5kZXJlZCB8fCAhaWQpIHtcbiAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuICAgIHNldE1lc3NhZ2VJZHModiA9PiB2LmNvbmNhdChpZCkpO1xuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBzZXRNZXNzYWdlSWRzKHYgPT4gdi5maWx0ZXIoaXRlbSA9PiBpdGVtICE9PSBpZCkpO1xuICAgIH07XG4gIH0sIFtyZW5kZXJlZCwgaWQsIHNldE1lc3NhZ2VJZHNdKTtcbiAgY29uc3QgZXJyb3JSZWYgPSBSZWFjdC51c2VSZWYobnVsbCk7XG4gIGNvbnN0IFtsYXN0UmVuZGVyZWRNZXNzYWdlLCBzZXRMYXN0UmVuZGVyZWRNZXNzYWdlXSA9IFJlYWN0LnVzZVN0YXRlKG51bGwpO1xuICBjb25zdCBbbGFzdFJlbmRlcmVkTWVzc2FnZUtleSwgc2V0TGFzdFJlbmRlcmVkTWVzc2FnZUtleV0gPSBSZWFjdC51c2VTdGF0ZShudWxsKTtcbiAgbGV0IGVycm9yID0gdmFsaWRpdHlEYXRhLmVycm9yO1xuICBpZiAoIWhhc1NwZWNpZmljTWF0Y2ggJiYgaGFzRm9ybUVycm9yKSB7XG4gICAgZXJyb3IgPSBmb3JtRXJyb3I7XG4gIH0gZWxzZSBpZiAodmFsaWRpdHlEYXRhLmVycm9ycy5sZW5ndGggPiAxKSB7XG4gICAgZXJyb3IgPSB2YWxpZGl0eURhdGEuZXJyb3JzO1xuICB9XG4gIGxldCBlcnJvck1lc3NhZ2UgPSBlcnJvcjtcbiAgaWYgKEFycmF5LmlzQXJyYXkoZXJyb3IpKSB7XG4gICAgZXJyb3JNZXNzYWdlID0gZXJyb3IubGVuZ3RoID4gMSA/IC8qI19fUFVSRV9fKi9fanN4KFwidWxcIiwge1xuICAgICAgY2hpbGRyZW46IGVycm9yLm1hcChtZXNzYWdlID0+IC8qI19fUFVSRV9fKi9fanN4KFwibGlcIiwge1xuICAgICAgICBjaGlsZHJlbjogbWVzc2FnZVxuICAgICAgfSwgbWVzc2FnZSkpXG4gICAgfSkgOiBlcnJvclswXTtcbiAgfVxuICBjb25zdCBlcnJvcktleSA9IEFycmF5LmlzQXJyYXkoZXJyb3IpID8gSlNPTi5zdHJpbmdpZnkoZXJyb3IpIDogZXJyb3I7XG4gIGlmIChyZW5kZXJlZCAmJiBlcnJvcktleSAhPT0gbGFzdFJlbmRlcmVkTWVzc2FnZUtleSkge1xuICAgIHNldExhc3RSZW5kZXJlZE1lc3NhZ2VLZXkoZXJyb3JLZXkpO1xuICAgIHNldExhc3RSZW5kZXJlZE1lc3NhZ2UoZXJyb3JNZXNzYWdlKTtcbiAgfVxuICB1c2VPcGVuQ2hhbmdlQ29tcGxldGUoe1xuICAgIG9wZW46IHJlbmRlcmVkLFxuICAgIHJlZjogZXJyb3JSZWYsXG4gICAgb25Db21wbGV0ZSgpIHtcbiAgICAgIGlmICghcmVuZGVyZWQpIHtcbiAgICAgICAgc2V0TW91bnRlZChmYWxzZSk7XG4gICAgICB9XG4gICAgfVxuICB9KTtcbiAgY29uc3Qgc3RhdGUgPSB7XG4gICAgLi4uZmllbGRTdGF0ZSxcbiAgICB0cmFuc2l0aW9uU3RhdHVzXG4gIH07XG4gIGNvbnN0IGVsZW1lbnQgPSB1c2VSZW5kZXJFbGVtZW50KCdkaXYnLCBjb21wb25lbnRQcm9wcywge1xuICAgIHJlZjogW2ZvcndhcmRlZFJlZiwgZXJyb3JSZWZdLFxuICAgIHN0YXRlLFxuICAgIHByb3BzOiBbe1xuICAgICAgaWQsXG4gICAgICBjaGlsZHJlbjogcmVuZGVyZWQgPyBlcnJvck1lc3NhZ2UgOiBsYXN0UmVuZGVyZWRNZXNzYWdlXG4gICAgfSwgZWxlbWVudFByb3BzXSxcbiAgICBzdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nLFxuICAgIGVuYWJsZWQ6IG1vdW50ZWRcbiAgfSk7XG4gIGlmICghbW91bnRlZCkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG4gIHJldHVybiBlbGVtZW50O1xufSk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBGaWVsZEVycm9yLmRpc3BsYXlOYW1lID0gXCJGaWVsZEVycm9yXCI7IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlU3RhYmxlQ2FsbGJhY2sgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VTdGFibGVDYWxsYmFjayc7XG5pbXBvcnQgeyB1c2VBbmltYXRpb25zRmluaXNoZWQgfSBmcm9tIFwiLi91c2VBbmltYXRpb25zRmluaXNoZWQubWpzXCI7XG5cbi8qKlxuICogQ2FsbHMgdGhlIHByb3ZpZGVkIGZ1bmN0aW9uIHdoZW4gdGhlIENTUyBvcGVuL2Nsb3NlIGFuaW1hdGlvbiBvciB0cmFuc2l0aW9uIGNvbXBsZXRlcy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU9wZW5DaGFuZ2VDb21wbGV0ZShwYXJhbWV0ZXJzKSB7XG4gIGNvbnN0IHtcbiAgICBlbmFibGVkID0gdHJ1ZSxcbiAgICBvcGVuLFxuICAgIHJlZixcbiAgICBiYXRjaCA9IGZhbHNlLFxuICAgIG9uQ29tcGxldGU6IG9uQ29tcGxldGVQYXJhbVxuICB9ID0gcGFyYW1ldGVycztcbiAgY29uc3Qgb25Db21wbGV0ZSA9IHVzZVN0YWJsZUNhbGxiYWNrKG9uQ29tcGxldGVQYXJhbSk7XG4gIGNvbnN0IHJ1bk9uY2VBbmltYXRpb25zRmluaXNoID0gdXNlQW5pbWF0aW9uc0ZpbmlzaGVkKHJlZiwgb3BlbiwgYmF0Y2gpO1xuICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghZW5hYmxlZCkge1xuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG4gICAgY29uc3QgYWJvcnRDb250cm9sbGVyID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICAgIHJ1bk9uY2VBbmltYXRpb25zRmluaXNoKG9uQ29tcGxldGUsIGFib3J0Q29udHJvbGxlci5zaWduYWwpO1xuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBhYm9ydENvbnRyb2xsZXIuYWJvcnQoKTtcbiAgICB9O1xuICB9LCBbZW5hYmxlZCwgb3Blbiwgb25Db21wbGV0ZSwgcnVuT25jZUFuaW1hdGlvbnNGaW5pc2hdKTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdERPTSBmcm9tICdyZWFjdC1kb20nO1xuaW1wb3J0IHsgdXNlQW5pbWF0aW9uRnJhbWUgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VBbmltYXRpb25GcmFtZSc7XG5pbXBvcnQgeyB1c2VTdGFibGVDYWxsYmFjayB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrJztcbmltcG9ydCB7IE5PT1AgfSBmcm9tICdAYmFzZS11aS91dGlscy9lbXB0eSc7XG5pbXBvcnQgeyByZXNvbHZlUmVmIH0gZnJvbSBcIi4uL3V0aWxzL3Jlc29sdmVSZWYubWpzXCI7XG5pbXBvcnQgeyBnZXRGaW5pdGVBbmltYXRpb25zIH0gZnJvbSBcIi4uL3V0aWxzL2dldEZpbml0ZUFuaW1hdGlvbnMubWpzXCI7XG5pbXBvcnQgKiBhcyBUcmFuc2l0aW9uU3RhdHVzRGF0YUF0dHJpYnV0ZXMgZnJvbSBcIi4vVHJhbnNpdGlvblN0YXR1c0RhdGFBdHRyaWJ1dGVzLm1qc1wiO1xubGV0IHBlbmRpbmdDYWxsYmFja3MgPSBudWxsO1xuXG4vKipcbiAqIFJ1bnMgdGhlIGNhbGxiYWNrIGluIGEgc3luY2hyb25vdXMgZmx1c2ggYmVmb3JlIHRoZSBicm93c2VyIHBhaW50cywgc28gdGhhdCB0aGVcbiAqIGJyb3dzZXIgZG9lc24ndCBwYWludCBhbiBpbnRlcm1lZGlhdGUgZnJhbWU6IGh0dHBzOi8vZ2l0aHViLmNvbS9tdWkvYmFzZS11aS9pc3N1ZXMvOTc5XG4gKiBDYWxsYmFja3MgdGhhdCBiZWNvbWUgcmVhZHkgd2l0aGluIHRoZSBzYW1lIG1pY3JvdGFzayBjaGVja3BvaW50IChlLmcuIG11bHRpcGxlIGVsZW1lbnRzXG4gKiB3aG9zZSBhbmltYXRpb25zIGZpbmlzaCB0b2dldGhlcikgYXJlIGJhdGNoZWQgaW50byBhIHNpbmdsZSBjb21taXQ6XG4gKiBodHRwczovL2dpdGh1Yi5jb20vbXVpL2Jhc2UtdWkvaXNzdWVzLzU0ODFcbiAqL1xuZnVuY3Rpb24gZmx1c2hCZWZvcmVQYWludChmbikge1xuICBpZiAoIXBlbmRpbmdDYWxsYmFja3MpIHtcbiAgICBjb25zdCBjYWxsYmFja3MgPSBbXTtcbiAgICBwZW5kaW5nQ2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuICAgIHF1ZXVlTWljcm90YXNrKCgpID0+IHtcbiAgICAgIHBlbmRpbmdDYWxsYmFja3MgPSBudWxsO1xuICAgICAgUmVhY3RET00uZmx1c2hTeW5jKCgpID0+IHtcbiAgICAgICAgZm9yIChjb25zdCBjYWxsYmFjayBvZiBjYWxsYmFja3MpIHtcbiAgICAgICAgICBjYWxsYmFjaygpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuICBwZW5kaW5nQ2FsbGJhY2tzLnB1c2goZm4pO1xufVxuXG4vKipcbiAqIEV4ZWN1dGVzIGEgZnVuY3Rpb24gb25jZSBhbGwgYW5pbWF0aW9ucyBoYXZlIGZpbmlzaGVkIG9uIHRoZSBwcm92aWRlZCBlbGVtZW50LlxuICogSWYgYW4gYW5pbWF0aW9uIGlzIGNhbmNlbGVkLCB3YWl0cyBmb3IgYW55IHJlcGxhY2VtZW50IGFuaW1hdGlvbnMgYmVmb3JlIGV4ZWN1dGluZy5cbiAqIEBwYXJhbSBlbGVtZW50T3JSZWYgLSBUaGUgZWxlbWVudCB0byB3YXRjaCBmb3IgYW5pbWF0aW9ucy5cbiAqIEBwYXJhbSB3YWl0Rm9yU3RhcnRpbmdTdHlsZVJlbW92ZWQgLSBXaGV0aGVyIHRvIHdhaXQgZm9yIFtkYXRhLXN0YXJ0aW5nLXN0eWxlXSB0byBiZSByZW1vdmVkIGJlZm9yZSBjaGVja2luZyBmb3IgYW5pbWF0aW9ucy5cbiAqIEBwYXJhbSBiYXRjaCAtIFdoZXRoZXIgY29tcGxldGlvbnMgcmVhZHkgaW4gdGhlIHNhbWUgbWljcm90YXNrIG1heSBiZSBjb2FsZXNjZWQgaW50byBhIHNpbmdsZVxuICogY29tbWl0LiBBIGJhdGNoZWQgY2FsbGJhY2sgcnVucyBiZWZvcmUgZWFybGllciBjYWxsYmFja3MnIFJlYWN0IHVwZGF0ZXMgaGF2ZSBjb21taXR0ZWQsIHNvIG9ubHlcbiAqIG9wdCBpbiB3aGVuIHRoZSBjYWxsYmFjayBkb2Vzbid0IHJlYWQgc3RhdGUgdGhhdCBhbm90aGVyIGNvbXBsZXRpb24gY2FuIGNoYW5nZS5cbiAqIEByZXR1cm5zIEEgZnVuY3Rpb24gdGhhdCB0YWtlcyBhIGNhbGxiYWNrIHRvIGV4ZWN1dGUgb25jZSBhbGwgYW5pbWF0aW9ucyBoYXZlIGZpbmlzaGVkLCBhbmQgYW4gb3B0aW9uYWwgQWJvcnRTaWduYWwgdG8gYWJvcnQgdGhlIGNhbGxiYWNrXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VBbmltYXRpb25zRmluaXNoZWQoZWxlbWVudE9yUmVmLCB3YWl0Rm9yU3RhcnRpbmdTdHlsZVJlbW92ZWQgPSBmYWxzZSwgYmF0Y2ggPSBmYWxzZSkge1xuICBjb25zdCBmcmFtZSA9IHVzZUFuaW1hdGlvbkZyYW1lKCk7XG4gIHJldHVybiB1c2VTdGFibGVDYWxsYmFjaygoZm5Ub0V4ZWN1dGUsXG4gIC8qKlxuICAgKiBBbiBvcHRpb25hbCBbQWJvcnRTaWduYWxdKGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuLVVTL2RvY3MvV2ViL0FQSS9BYm9ydFNpZ25hbCkgdGhhdFxuICAgKiBjYW4gYmUgdXNlZCB0byBhYm9ydCBgZm5Ub0V4ZWN1dGVgIGJlZm9yZSBhbGwgdGhlIGFuaW1hdGlvbnMgaGF2ZSBmaW5pc2hlZC5cbiAgICogQGRlZmF1bHQgbnVsbFxuICAgKi9cbiAgc2lnbmFsID0gbnVsbCkgPT4ge1xuICAgIGZyYW1lLmNhbmNlbCgpO1xuICAgIGNvbnN0IGVsZW1lbnQgPSByZXNvbHZlUmVmKGVsZW1lbnRPclJlZik7XG4gICAgaWYgKGVsZW1lbnQgPT0gbnVsbCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCByZXNvbHZlZEVsZW1lbnQgPSBlbGVtZW50O1xuICAgIGNvbnN0IGRvbmUgPSAoKSA9PiB7XG4gICAgICBpZiAoIWJhdGNoKSB7XG4gICAgICAgIC8vIFN5bmNocm9ub3VzbHkgZmx1c2ggdGhlIHVubW91bnRpbmcgb2YgdGhlIGNvbXBvbmVudCBzbyB0aGF0IHRoZSBicm93c2VyIGRvZXNuJ3RcbiAgICAgICAgLy8gcGFpbnQ6IGh0dHBzOi8vZ2l0aHViLmNvbS9tdWkvYmFzZS11aS9pc3N1ZXMvOTc5XG4gICAgICAgIC8vIEVhY2ggY2FsbGJhY2sgZ2V0cyBpdHMgb3duIGNvbW1pdCBzbyB0aGF0IGxhdGVyIGNvbXBsZXRpb25zIG9ic2VydmUgdGhlIFJlYWN0XG4gICAgICAgIC8vIHVwZGF0ZXMgY2F1c2VkIGJ5IGVhcmxpZXIgb25lcy5cbiAgICAgICAgUmVhY3RET00uZmx1c2hTeW5jKGZuVG9FeGVjdXRlKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgZmx1c2hCZWZvcmVQYWludCgoKSA9PiB7XG4gICAgICAgIC8vIFJlLWNoZWNrIGF0IGZsdXNoIHRpbWU6IHRoZSBzaWduYWwgbWF5IGFib3J0IGJldHdlZW4gcXVldWVpbmcgYW5kIHRoZSBmbHVzaC5cbiAgICAgICAgaWYgKCFzaWduYWw/LmFib3J0ZWQpIHtcbiAgICAgICAgICBmblRvRXhlY3V0ZSgpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9O1xuICAgIGlmICh0eXBlb2YgcmVzb2x2ZWRFbGVtZW50LmdldEFuaW1hdGlvbnMgIT09ICdmdW5jdGlvbicgfHwgZ2xvYmFsVGhpcy5CQVNFX1VJX0FOSU1BVElPTlNfRElTQUJMRUQpIHtcbiAgICAgIGZuVG9FeGVjdXRlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGZ1bmN0aW9uIGV4ZWMoKSB7XG4gICAgICAvLyBEaXNjYXJkIGZ1bGZpbGxlZCBBbmltYXRpb24gdmFsdWVzIHNvIHVuZmluaXNoZWQgYW5pbWF0aW9ucyBjYW5ub3QgcmV0YWluIHRoZWlyIHRhcmdldHMuXG4gICAgICBQcm9taXNlLmFsbChnZXRGaW5pdGVBbmltYXRpb25zKHJlc29sdmVkRWxlbWVudCkubWFwKGFuaW1hdGlvbiA9PiBhbmltYXRpb24uZmluaXNoZWQudGhlbihOT09QKSkpLnRoZW4oKCkgPT4ge1xuICAgICAgICBpZiAoIXNpZ25hbD8uYWJvcnRlZCkge1xuICAgICAgICAgIGRvbmUoKTtcbiAgICAgICAgfVxuICAgICAgfSwgKCkgPT4ge1xuICAgICAgICBpZiAoc2lnbmFsPy5hYm9ydGVkKSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGN1cnJlbnRBbmltYXRpb25zID0gZ2V0RmluaXRlQW5pbWF0aW9ucyhyZXNvbHZlZEVsZW1lbnQpO1xuICAgICAgICBpZiAoY3VycmVudEFuaW1hdGlvbnMuc29tZShhbmltYXRpb24gPT4gYW5pbWF0aW9uLnBlbmRpbmcgfHwgYW5pbWF0aW9uLnBsYXlTdGF0ZSAhPT0gJ2ZpbmlzaGVkJykpIHtcbiAgICAgICAgICAvLyBTb21ldGltZXMgYW5pbWF0aW9ucyBjYW4gYmUgYWJvcnRlZCBiZWNhdXNlIGEgcHJvcGVydHkgdGhleSBkZXBlbmQgb24gY2hhbmdlcyB3aGlsZSB0aGUgYW5pbWF0aW9uIHBsYXlzLlxuICAgICAgICAgIC8vIEluIHN1Y2ggY2FzZXMsIHdlIG5lZWQgdG8gcmUtY2hlY2sgaWYgYW55IG5ldyBhbmltYXRpb25zIGhhdmUgc3RhcnRlZC5cbiAgICAgICAgICBleGVjKCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGRvbmUoKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAod2FpdEZvclN0YXJ0aW5nU3R5bGVSZW1vdmVkKSB7XG4gICAgICBjb25zdCBzdGFydGluZ1N0eWxlQXR0cmlidXRlID0gVHJhbnNpdGlvblN0YXR1c0RhdGFBdHRyaWJ1dGVzLnN0YXJ0aW5nU3R5bGU7XG5cbiAgICAgIC8vIElmIGBbZGF0YS1zdGFydGluZy1zdHlsZV1gIGlzbid0IHByZXNlbnQsIGZhbGwgYmFjayB0byB3YWl0aW5nIG9uZSBtb3JlIGZyYW1lXG4gICAgICAvLyB0byBnaXZlIFwib3BlblwiIGFuaW1hdGlvbnMgYSBjaGFuY2UgdG8gYmUgcmVnaXN0ZXJlZC5cbiAgICAgIGlmICghcmVzb2x2ZWRFbGVtZW50Lmhhc0F0dHJpYnV0ZShzdGFydGluZ1N0eWxlQXR0cmlidXRlKSkge1xuICAgICAgICBmcmFtZS5yZXF1ZXN0KGV4ZWMpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIFdhaXQgZm9yIGBbZGF0YS1zdGFydGluZy1zdHlsZV1gIHRvIGhhdmUgYmVlbiByZW1vdmVkLlxuICAgICAgY29uc3QgYXR0cmlidXRlT2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcigoKSA9PiB7XG4gICAgICAgIGlmICghcmVzb2x2ZWRFbGVtZW50Lmhhc0F0dHJpYnV0ZShzdGFydGluZ1N0eWxlQXR0cmlidXRlKSkge1xuICAgICAgICAgIGF0dHJpYnV0ZU9ic2VydmVyLmRpc2Nvbm5lY3QoKTtcbiAgICAgICAgICBleGVjKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgYXR0cmlidXRlT2JzZXJ2ZXIub2JzZXJ2ZShyZXNvbHZlZEVsZW1lbnQsIHtcbiAgICAgICAgYXR0cmlidXRlczogdHJ1ZSxcbiAgICAgICAgYXR0cmlidXRlRmlsdGVyOiBbc3RhcnRpbmdTdHlsZUF0dHJpYnV0ZV1cbiAgICAgIH0pO1xuICAgICAgc2lnbmFsPy5hZGRFdmVudExpc3RlbmVyKCdhYm9ydCcsICgpID0+IGF0dHJpYnV0ZU9ic2VydmVyLmRpc2Nvbm5lY3QoKSwge1xuICAgICAgICBvbmNlOiB0cnVlXG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgZnJhbWUucmVxdWVzdChleGVjKTtcbiAgfSk7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0IHsgdXNlUmVmV2l0aEluaXQgfSBmcm9tIFwiLi91c2VSZWZXaXRoSW5pdC5tanNcIjtcbmltcG9ydCB7IHVzZU9uTW91bnQgfSBmcm9tIFwiLi91c2VPbk1vdW50Lm1qc1wiO1xuLyoqIFVubGlrZSBgc2V0VGltZW91dGAsIHJBRiBkb2Vzbid0IGd1YXJhbnRlZSBhIHBvc2l0aXZlIGludGVnZXIgcmV0dXJuIHZhbHVlLCBzbyB3ZSBjYW4ndCBoYXZlXG4gKiBhIG1vbm9tb3JwaGljIGB1aW50YCB0eXBlIHdpdGggYDBgIG1lYW5pbmcgZW1wdHkuXG4gKiBTZWUgd2FybmluZyBub3RlIGF0OlxuICogaHR0cHM6Ly9kZXZlbG9wZXIubW96aWxsYS5vcmcvZW4tVVMvZG9jcy9XZWIvQVBJL1dpbmRvdy9yZXF1ZXN0QW5pbWF0aW9uRnJhbWUjcmV0dXJuX3ZhbHVlICovXG5jb25zdCBFTVBUWSA9IG51bGw7XG5sZXQgTEFTVF9SQUYgPSBnbG9iYWxUaGlzLnJlcXVlc3RBbmltYXRpb25GcmFtZTtcbmNsYXNzIFNjaGVkdWxlciB7XG4gIC8qIFRoaXMgaW1wbGVtZW50YXRpb24gdXNlcyBhbiBhcnJheSBhcyBhIGJhY2tpbmcgZGF0YS1zdHJ1Y3R1cmUgZm9yIGZyYW1lIGNhbGxiYWNrcy5cbiAgICogSXQgYWxsb3dzIGBPKDEpYCBjYWxsYmFjayBjYW5jZWxsaW5nIGJ5IGluc2VydGluZyBhIGBudWxsYCBpbiB0aGUgYXJyYXksIHRob3VnaCBpdFxuICAgKiBuZXZlciBjYWxscyB0aGUgbmF0aXZlIGBjYW5jZWxBbmltYXRpb25GcmFtZWAgaWYgdGhlcmUgYXJlIG5vIGZyYW1lcyBsZWZ0LiBUaGlzIGNhblxuICAgKiBiZSBtdWNoIG1vcmUgZWZmaWNpZW50IGlmIHRoZXJlIGlzIGEgY2FsbCBwYXR0ZXJuIHRoYXQgYWx0ZXJucyBhc1xuICAgKiBcInJlcXVlc3QtY2FuY2VsLXJlcXVlc3QtY2FuY2VsLVx1MjAyNlwiLlxuICAgKiBCdXQgaW4gdGhlIGNhc2Ugb2YgXCJyZXF1ZXN0LXJlcXVlc3QtXHUyMDI2LWNhbmNlbC1jYW5jZWwtXHUyMDI2XCIsIGl0IGxlYXZlcyB0aGUgZmluYWwgYW5pbWF0aW9uXG4gICAqIGZyYW1lIHRvIHJ1biBhbnl3YXkuIFdlIHR1cm4gdGhhdCBmcmFtZSBpbnRvIGEgYE8oMSlgIG5vLW9wIHZpYSBgY2FsbGJhY2tzQ291bnRgLiAqL1xuXG4gIGNhbGxiYWNrcyA9IFtdO1xuICBjYWxsYmFja3NDb3VudCA9IDA7XG4gIG5leHRJZCA9IDE7XG4gIHN0YXJ0SWQgPSAxO1xuICBpc1NjaGVkdWxlZCA9IGZhbHNlO1xuICB0aWNrID0gdGltZXN0YW1wID0+IHtcbiAgICB0aGlzLmlzU2NoZWR1bGVkID0gZmFsc2U7XG4gICAgY29uc3QgY3VycmVudENhbGxiYWNrcyA9IHRoaXMuY2FsbGJhY2tzO1xuICAgIGNvbnN0IGN1cnJlbnRDYWxsYmFja3NDb3VudCA9IHRoaXMuY2FsbGJhY2tzQ291bnQ7XG5cbiAgICAvLyBVcGRhdGUgdGhlc2UgYmVmb3JlIGl0ZXJhdGluZywgY2FsbGJhY2tzIGNvdWxkIGNhbGwgYHJlcXVlc3RBbmltYXRpb25GcmFtZWAgYWdhaW4uXG4gICAgdGhpcy5jYWxsYmFja3MgPSBbXTtcbiAgICB0aGlzLmNhbGxiYWNrc0NvdW50ID0gMDtcbiAgICB0aGlzLnN0YXJ0SWQgPSB0aGlzLm5leHRJZDtcbiAgICBpZiAoY3VycmVudENhbGxiYWNrc0NvdW50ID4gMCkge1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjdXJyZW50Q2FsbGJhY2tzLmxlbmd0aDsgaSArPSAxKSB7XG4gICAgICAgIGN1cnJlbnRDYWxsYmFja3NbaV0/Lih0aW1lc3RhbXApO1xuICAgICAgfVxuICAgIH1cbiAgfTtcbiAgcmVxdWVzdChmbikge1xuICAgIGNvbnN0IGlkID0gdGhpcy5uZXh0SWQ7XG4gICAgdGhpcy5uZXh0SWQgKz0gMTtcbiAgICB0aGlzLmNhbGxiYWNrcy5wdXNoKGZuKTtcbiAgICB0aGlzLmNhbGxiYWNrc0NvdW50ICs9IDE7XG5cbiAgICAvKiBJbiBhIHRlc3QgZW52aXJvbm1lbnQgd2l0aCBmYWtlIHRpbWVycywgYSBmYWtlIGByZXF1ZXN0QW5pbWF0aW9uRnJhbWVgIGNhbiBiZSBjYWxsZWRcbiAgICAgKiBidXQgdGhlcmUncyBubyBndWFyYW50ZWUgdGhhdCB0aGUgYW5pbWF0aW9uIGZyYW1lIHdpbGwgYWN0dWFsbHkgcnVuIGJlZm9yZSB0aGUgZmFrZVxuICAgICAqIHRpbWVycyBhcmUgdGVhcmVkLCB3aGljaCBsZWF2ZXMgYGlzU2NoZWR1bGVkYCBzZXQsIGJ1dCB3b24ndCBydW4gb3VyIGB0aWNrKClgLiAqL1xuICAgIGNvbnN0IGRpZFJBRkNoYW5nZSA9IHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSAncHJvZHVjdGlvbicgJiYgTEFTVF9SQUYgIT09IHJlcXVlc3RBbmltYXRpb25GcmFtZSAmJiAoTEFTVF9SQUYgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUsIHRydWUpO1xuICAgIGlmICghdGhpcy5pc1NjaGVkdWxlZCB8fCBkaWRSQUZDaGFuZ2UpIHtcbiAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSh0aGlzLnRpY2spO1xuICAgICAgdGhpcy5pc1NjaGVkdWxlZCA9IHRydWU7XG4gICAgfVxuICAgIHJldHVybiBpZDtcbiAgfVxuICBjYW5jZWwoaWQpIHtcbiAgICBjb25zdCBpbmRleCA9IGlkIC0gdGhpcy5zdGFydElkO1xuICAgIGlmIChpbmRleCA8IDAgfHwgaW5kZXggPj0gdGhpcy5jYWxsYmFja3MubGVuZ3RoKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLmNhbGxiYWNrc1tpbmRleF0gPT09IG51bGwpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5jYWxsYmFja3NbaW5kZXhdID0gbnVsbDtcbiAgICB0aGlzLmNhbGxiYWNrc0NvdW50IC09IDE7XG4gIH1cbn1cbmxldCBzY2hlZHVsZXIgPSBuZXcgU2NoZWR1bGVyKCk7XG5cbi8qKlxuICogUmVwbGFjZXMgdGhlIHNoYXJlZCBzY2hlZHVsZXIgYW5kIGRyb3BzIGFsbCBwZW5kaW5nIGFuaW1hdGlvbiBmcmFtZSBjYWxsYmFja3MuXG4gKlxuICogRm9yIHRlc3QgZW52aXJvbm1lbnRzIG9ubHkuIFRoZSBzY2hlZHVsZXIgaXMgcHJvY2Vzcy1nbG9iYWwsIHNvIGEgY2FsbGJhY2sgc2NoZWR1bGVkIGluIG9uZSB0ZXN0XG4gKiBidXQgbmV2ZXIgcnVuIChlLmcuIHJlcXVlc3RlZCB1bmRlciBmYWtlIHRpbWVycyB0aGF0IHdlcmUgdG9ybiBkb3duIGJlZm9yZSB0aGUgZnJhbWUgZmlyZWQpIHdvdWxkXG4gKiBvdGhlcndpc2Ugc3Vydml2ZSBpbnRvIGEgbGF0ZXIgdGVzdCBhbmQgcnVuIHRoZXJlIGFnYWluc3Qgc3RhbGUgc3RhdGUuIENhbGwgYmV0d2VlbiB0ZXN0cyB0byBkcm9wXG4gKiBzdWNoIGxlZnRvdmVycy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlc2V0QW5pbWF0aW9uRnJhbWVTY2hlZHVsZXIoKSB7XG4gIGNvbnN0IHByZXZpb3VzID0gc2NoZWR1bGVyO1xuICBzY2hlZHVsZXIgPSBuZXcgU2NoZWR1bGVyKCk7XG4gIC8vIENvbnRpbnVlIHRoZSBpZCBzZXF1ZW5jZSBzbyBgY2FuY2VsKClgIGNhbGxzIGZyb20gYEFuaW1hdGlvbkZyYW1lYCBpbnN0YW5jZXMgY3JlYXRlZCBiZWZvcmUgdGhlXG4gIC8vIHJlc2V0IGNhbm5vdCBjYW5jZWwgY2FsbGJhY2tzIHNjaGVkdWxlZCBhZnRlciBpdC5cbiAgc2NoZWR1bGVyLm5leHRJZCA9IHByZXZpb3VzLm5leHRJZDtcbiAgc2NoZWR1bGVyLnN0YXJ0SWQgPSBwcmV2aW91cy5uZXh0SWQ7XG4gIC8vIEEgZnJhbWUgcmVxdWVzdGVkIGJlZm9yZSB0aGUgcmVzZXQgbWF5IHN0aWxsIGJlIHBlbmRpbmcgYW5kIGhvbGRzIHRoZSBwcmV2aW91cyBzY2hlZHVsZXInc1xuICAvLyBgdGlja2A7IGVtcHR5IGl0cyBxdWV1ZSBpbiBwbGFjZSBzbyB0aGF0IGZyYW1lIHJ1bnMgbm90aGluZyB3aGVuIGl0IGV2ZW50dWFsbHkgZmlyZXMuXG4gIHByZXZpb3VzLmNhbGxiYWNrcyA9IFtdO1xuICBwcmV2aW91cy5jYWxsYmFja3NDb3VudCA9IDA7XG59XG5leHBvcnQgY2xhc3MgQW5pbWF0aW9uRnJhbWUge1xuICBzdGF0aWMgY3JlYXRlKCkge1xuICAgIHJldHVybiBuZXcgQW5pbWF0aW9uRnJhbWUoKTtcbiAgfVxuICBzdGF0aWMgcmVxdWVzdChmbikge1xuICAgIHJldHVybiBzY2hlZHVsZXIucmVxdWVzdChmbik7XG4gIH1cbiAgc3RhdGljIGNhbmNlbChpZCkge1xuICAgIHJldHVybiBzY2hlZHVsZXIuY2FuY2VsKGlkKTtcbiAgfVxuICBjdXJyZW50SWQgPSBFTVBUWTtcblxuICAvKipcbiAgICogRXhlY3V0ZXMgYGZuYCBhZnRlciBgZGVsYXlgLCBjbGVhcmluZyBhbnkgcHJldmlvdXNseSBzY2hlZHVsZWQgY2FsbC5cbiAgICovXG4gIHJlcXVlc3QoZm4pIHtcbiAgICB0aGlzLmNhbmNlbCgpO1xuICAgIHRoaXMuY3VycmVudElkID0gc2NoZWR1bGVyLnJlcXVlc3QoKCkgPT4ge1xuICAgICAgdGhpcy5jdXJyZW50SWQgPSBFTVBUWTtcbiAgICAgIGZuKCk7XG4gICAgfSk7XG4gIH1cbiAgY2FuY2VsID0gKCkgPT4ge1xuICAgIGlmICh0aGlzLmN1cnJlbnRJZCAhPT0gRU1QVFkpIHtcbiAgICAgIHNjaGVkdWxlci5jYW5jZWwodGhpcy5jdXJyZW50SWQpO1xuICAgICAgdGhpcy5jdXJyZW50SWQgPSBFTVBUWTtcbiAgICB9XG4gIH07XG4gIGRpc3Bvc2VFZmZlY3QgPSAoKSA9PiB7XG4gICAgcmV0dXJuIHRoaXMuY2FuY2VsO1xuICB9O1xufVxuXG4vKipcbiAqIEEgYHJlcXVlc3RBbmltYXRpb25GcmFtZWAgd2l0aCBhdXRvbWF0aWMgY2xlYW51cCBhbmQgZ3VhcmQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VBbmltYXRpb25GcmFtZSgpIHtcbiAgY29uc3QgdGltZW91dCA9IHVzZVJlZldpdGhJbml0KEFuaW1hdGlvbkZyYW1lLmNyZWF0ZSkuY3VycmVudDtcbiAgdXNlT25Nb3VudCh0aW1lb3V0LmRpc3Bvc2VFZmZlY3QpO1xuICByZXR1cm4gdGltZW91dDtcbn0iLCAiLyoqXG4gKiBJZiB0aGUgcHJvdmlkZWQgYXJndW1lbnQgaXMgYSByZWYgb2JqZWN0LCByZXR1cm5zIGl0cyBgY3VycmVudGAgdmFsdWUuXG4gKiBPdGhlcndpc2UsIHJldHVybnMgdGhlIGFyZ3VtZW50IGl0c2VsZi5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVSZWYobWF5YmVSZWYpIHtcbiAgaWYgKG1heWJlUmVmID09IG51bGwpIHtcbiAgICByZXR1cm4gbWF5YmVSZWY7XG4gIH1cbiAgcmV0dXJuICdjdXJyZW50JyBpbiBtYXliZVJlZiA/IG1heWJlUmVmLmN1cnJlbnQgOiBtYXliZVJlZjtcbn0iLCAiLyoqXG4gKiBFeGNsdWRlcyBpbmZpbml0ZSBhbmltYXRpb25zLCB3aG9zZSBmaW5pc2hlZCBwcm9taXNlcyBuZXZlciByZXNvbHZlIHdoaWxlIHRoZXkgcnVuLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0RmluaXRlQW5pbWF0aW9ucyhlbGVtZW50LCBvcHRpb25zKSB7XG4gIHJldHVybiBlbGVtZW50LmdldEFuaW1hdGlvbnMob3B0aW9ucykuZmlsdGVyKGFuaW1hdGlvbiA9PiB7XG4gICAgY29uc3QgdGltaW5nID0gYW5pbWF0aW9uLmVmZmVjdD8uZ2V0VGltaW5nKCk7XG4gICAgcmV0dXJuIHRpbWluZz8uZHVyYXRpb24gIT09IEluZmluaXR5ICYmIHRpbWluZz8uaXRlcmF0aW9ucyAhPT0gSW5maW5pdHk7XG4gIH0pO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZUlzb0xheW91dEVmZmVjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUlzb0xheW91dEVmZmVjdCc7XG5pbXBvcnQgeyBBbmltYXRpb25GcmFtZSB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUFuaW1hdGlvbkZyYW1lJztcbi8qKlxuICogUHJvdmlkZXMgYSBzdGF0dXMgc3RyaW5nIGZvciBDU1MgYW5pbWF0aW9ucy5cbiAqIEBwYXJhbSBvcGVuIC0gYSBib29sZWFuIHRoYXQgZGV0ZXJtaW5lcyBpZiB0aGUgZWxlbWVudCBpcyBvcGVuLlxuICogQHBhcmFtIGVuYWJsZUlkbGVTdGF0ZSAtIGEgYm9vbGVhbiB0aGF0IGVuYWJsZXMgdGhlIGAnaWRsZSdgIHN0YXRlIGJldHdlZW4gYCdzdGFydGluZydgIGFuZCBgJ2VuZGluZydgXG4gKiBAcGFyYW0gZGVmZXJFbmRpbmdTdGF0ZSAtIGEgYm9vbGVhbiB0aGF0IGRlbGF5cyB0aGUgYCdlbmRpbmcnYCBzdGF0ZSBieSBhIGZyYW1lXG4gKiBAcGFyYW0gYW5pbWF0ZUluaXRpYWxPcGVuIC0gYSBib29sZWFuIHRoYXQgbWFrZXMgYW4gZWxlbWVudCB3aGljaCBtb3VudHMgYWxyZWFkeSBvcGVuIHN0aWxsIGdvXG4gKiAgIHRocm91Z2ggYCdzdGFydGluZydgLiBPZmYgYnkgZGVmYXVsdCBzbyBjb250ZW50IHRoYXQgd2FzIG9wZW4gb24gdGhlIGZpcnN0IHJlbmRlciAoYVxuICogICBgZGVmYXVsdE9wZW5gIHBvcHVwIG9uIHBhZ2UgbG9hZCwgU1NSJ2QgbWFya3VwKSBkb2Vzbid0IGFuaW1hdGUgaW4uXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VUcmFuc2l0aW9uU3RhdHVzKG9wZW4sIGVuYWJsZUlkbGVTdGF0ZSA9IGZhbHNlLCBkZWZlckVuZGluZ1N0YXRlID0gZmFsc2UsIGFuaW1hdGVJbml0aWFsT3BlbiA9IGZhbHNlKSB7XG4gIGNvbnN0IFt0cmFuc2l0aW9uU3RhdHVzLCBzZXRUcmFuc2l0aW9uU3RhdHVzXSA9IFJlYWN0LnVzZVN0YXRlKG9wZW4gJiYgZW5hYmxlSWRsZVN0YXRlID8gJ2lkbGUnIDogdW5kZWZpbmVkKTtcbiAgLy8gU3RhcnRpbmcgYXQgYGZhbHNlYCB3aGlsZSBvcGVuIGxldHMgdGhlIGBvcGVuICYmICFtb3VudGVkYCBicmFuY2ggYmVsb3cgcnVuIG9uIHRoZSBmaXJzdFxuICAvLyByZW5kZXIsIHdoaWNoIGlzIHdoYXQgcHJvZHVjZXMgdGhlIGAnc3RhcnRpbmcnYCBwaGFzZS4gUmVhY3QgcmUtcmVuZGVycyBiZWZvcmUgY29tbWl0dGluZywgc29cbiAgLy8gdGhlIGVsZW1lbnQgaXMgc3RpbGwgbW91bnRlZCBpbiB0aGUgc2FtZSBwYXNzLlxuICBjb25zdCBbbW91bnRlZCwgc2V0TW91bnRlZF0gPSBSZWFjdC51c2VTdGF0ZShvcGVuICYmICFhbmltYXRlSW5pdGlhbE9wZW4pO1xuICBpZiAob3BlbiAmJiAhbW91bnRlZCkge1xuICAgIHNldE1vdW50ZWQodHJ1ZSk7XG4gICAgc2V0VHJhbnNpdGlvblN0YXR1cygnc3RhcnRpbmcnKTtcbiAgfVxuICBpZiAoIW9wZW4gJiYgbW91bnRlZCAmJiB0cmFuc2l0aW9uU3RhdHVzICE9PSAnZW5kaW5nJyAmJiAhZGVmZXJFbmRpbmdTdGF0ZSkge1xuICAgIHNldFRyYW5zaXRpb25TdGF0dXMoJ2VuZGluZycpO1xuICB9XG4gIGlmICghb3BlbiAmJiAhbW91bnRlZCAmJiB0cmFuc2l0aW9uU3RhdHVzID09PSAnZW5kaW5nJykge1xuICAgIHNldFRyYW5zaXRpb25TdGF0dXModW5kZWZpbmVkKTtcbiAgfVxuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghb3BlbiAmJiBtb3VudGVkICYmIHRyYW5zaXRpb25TdGF0dXMgIT09ICdlbmRpbmcnICYmIGRlZmVyRW5kaW5nU3RhdGUpIHtcbiAgICAgIGNvbnN0IGZyYW1lID0gQW5pbWF0aW9uRnJhbWUucmVxdWVzdCgoKSA9PiB7XG4gICAgICAgIHNldFRyYW5zaXRpb25TdGF0dXMoJ2VuZGluZycpO1xuICAgICAgfSk7XG4gICAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgICBBbmltYXRpb25GcmFtZS5jYW5jZWwoZnJhbWUpO1xuICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfSwgW29wZW4sIG1vdW50ZWQsIHRyYW5zaXRpb25TdGF0dXMsIGRlZmVyRW5kaW5nU3RhdGVdKTtcbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICAvLyBOb3RoaW5nIHRvIGNsZWFyIHdoZW4gdGhlIGVsZW1lbnQgbW91bnRlZCBvcGVuIG9yIHJlb3BlbmVkIGFmdGVyIGl0cyBleGl0IHNldHRsZWQuXG4gICAgaWYgKCFvcGVuIHx8IGVuYWJsZUlkbGVTdGF0ZSB8fCB0cmFuc2l0aW9uU3RhdHVzID09PSB1bmRlZmluZWQpIHtcbiAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGNvbnN0IGZyYW1lID0gQW5pbWF0aW9uRnJhbWUucmVxdWVzdCgoKSA9PiB7XG4gICAgICAvLyBBdm9pZCBgZmx1c2hTeW5jYCBoZXJlIGR1ZSB0byBGaXJlZm94LlxuICAgICAgLy8gU2VlIGh0dHBzOi8vZ2l0aHViLmNvbS9tdWkvYmFzZS11aS9wdWxsLzM0MjRcbiAgICAgIHNldFRyYW5zaXRpb25TdGF0dXModW5kZWZpbmVkKTtcbiAgICB9KTtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgQW5pbWF0aW9uRnJhbWUuY2FuY2VsKGZyYW1lKTtcbiAgICB9O1xuICB9LCBbZW5hYmxlSWRsZVN0YXRlLCBvcGVuLCB0cmFuc2l0aW9uU3RhdHVzXSk7XG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKCFvcGVuIHx8ICFlbmFibGVJZGxlU3RhdGUpIHtcbiAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGlmIChvcGVuICYmIG1vdW50ZWQgJiYgdHJhbnNpdGlvblN0YXR1cyAhPT0gJ2lkbGUnKSB7XG4gICAgICBzZXRUcmFuc2l0aW9uU3RhdHVzKCdzdGFydGluZycpO1xuICAgIH1cbiAgICBjb25zdCBmcmFtZSA9IEFuaW1hdGlvbkZyYW1lLnJlcXVlc3QoKCkgPT4ge1xuICAgICAgc2V0VHJhbnNpdGlvblN0YXR1cygnaWRsZScpO1xuICAgIH0pO1xuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBBbmltYXRpb25GcmFtZS5jYW5jZWwoZnJhbWUpO1xuICAgIH07XG4gIH0sIFtlbmFibGVJZGxlU3RhdGUsIG9wZW4sIG1vdW50ZWQsIHRyYW5zaXRpb25TdGF0dXNdKTtcbiAgcmV0dXJuIHtcbiAgICBtb3VudGVkLFxuICAgIHNldE1vdW50ZWQsXG4gICAgdHJhbnNpdGlvblN0YXR1c1xuICB9O1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZUlzb0xheW91dEVmZmVjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUlzb0xheW91dEVmZmVjdCc7XG5pbXBvcnQgeyB1c2VGaWVsZFJvb3RDb250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1yb290LWNvbnRleHQvRmllbGRSb290Q29udGV4dC5tanNcIjtcbmltcG9ydCB7IHVzZUxhYmVsYWJsZUNvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci9MYWJlbGFibGVDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgZmllbGRWYWxpZGl0eU1hcHBpbmcgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLWNvbnN0YW50cy9jb25zdGFudHMubWpzXCI7XG5pbXBvcnQgeyB1c2VCYXNlVWlJZCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvdXNlQmFzZVVpSWQubWpzXCI7XG5pbXBvcnQgeyB1c2VSZW5kZXJFbGVtZW50IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy91c2VSZW5kZXJFbGVtZW50Lm1qc1wiO1xuaW1wb3J0IHsgdXNlRmllbGRJdGVtQ29udGV4dCB9IGZyb20gXCIuLi9pdGVtL0ZpZWxkSXRlbUNvbnRleHQubWpzXCI7XG5cbi8qKlxuICogQSBwYXJhZ3JhcGggd2l0aCBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIGFib3V0IHRoZSBmaWVsZC5cbiAqIFJlbmRlcnMgYSBgPHA+YCBlbGVtZW50LlxuICpcbiAqIERvY3VtZW50YXRpb246IFtCYXNlIFVJIEZpZWxkXShodHRwczovL2Jhc2UtdWkuY29tL3JlYWN0L2NvbXBvbmVudHMvZmllbGQpXG4gKi9cbmV4cG9ydCBjb25zdCBGaWVsZERlc2NyaXB0aW9uID0gLyojX19QVVJFX18qL1JlYWN0LmZvcndhcmRSZWYoZnVuY3Rpb24gRmllbGREZXNjcmlwdGlvbihjb21wb25lbnRQcm9wcywgZm9yd2FyZGVkUmVmKSB7XG4gIGNvbnN0IHtcbiAgICByZW5kZXIsXG4gICAgaWQ6IGlkUHJvcCxcbiAgICBjbGFzc05hbWUsXG4gICAgc3R5bGUsXG4gICAgLi4uZWxlbWVudFByb3BzXG4gIH0gPSBjb21wb25lbnRQcm9wcztcbiAgY29uc3QgaWQgPSB1c2VCYXNlVWlJZChpZFByb3ApO1xuICBjb25zdCBmaWVsZFJvb3RDb250ZXh0ID0gdXNlRmllbGRSb290Q29udGV4dChmYWxzZSk7XG4gIGNvbnN0IGZpZWxkSXRlbUNvbnRleHQgPSB1c2VGaWVsZEl0ZW1Db250ZXh0KCk7XG4gIGNvbnN0IHtcbiAgICBzZXRNZXNzYWdlSWRzXG4gIH0gPSB1c2VMYWJlbGFibGVDb250ZXh0KCk7XG4gIGNvbnN0IHN0YXRlID0ge1xuICAgIC4uLmZpZWxkUm9vdENvbnRleHQuc3RhdGUsXG4gICAgZGlzYWJsZWQ6IGZpZWxkUm9vdENvbnRleHQuZGlzYWJsZWQgfHwgZmllbGRJdGVtQ29udGV4dC5kaXNhYmxlZFxuICB9O1xuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGlmICghaWQpIHtcbiAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuICAgIHNldE1lc3NhZ2VJZHModiA9PiB2LmNvbmNhdChpZCkpO1xuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBzZXRNZXNzYWdlSWRzKHYgPT4gdi5maWx0ZXIoaXRlbSA9PiBpdGVtICE9PSBpZCkpO1xuICAgIH07XG4gIH0sIFtpZCwgc2V0TWVzc2FnZUlkc10pO1xuICBjb25zdCBlbGVtZW50ID0gdXNlUmVuZGVyRWxlbWVudCgncCcsIGNvbXBvbmVudFByb3BzLCB7XG4gICAgcmVmOiBmb3J3YXJkZWRSZWYsXG4gICAgc3RhdGUsXG4gICAgcHJvcHM6IFt7XG4gICAgICBpZFxuICAgIH0sIGVsZW1lbnRQcm9wc10sXG4gICAgc3RhdGVBdHRyaWJ1dGVzTWFwcGluZzogZmllbGRWYWxpZGl0eU1hcHBpbmdcbiAgfSk7XG4gIHJldHVybiBlbGVtZW50O1xufSk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBGaWVsZERlc2NyaXB0aW9uLmRpc3BsYXlOYW1lID0gXCJGaWVsZERlc2NyaXB0aW9uXCI7IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlSXNvTGF5b3V0RWZmZWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0JztcbmltcG9ydCB7IHVzZVN0YWJsZUNhbGxiYWNrIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlU3RhYmxlQ2FsbGJhY2snO1xuaW1wb3J0IHsgdXNlVGltZW91dCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVRpbWVvdXQnO1xuaW1wb3J0IHsgdXNlRmllbGRSb290Q29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtcm9vdC1jb250ZXh0L0ZpZWxkUm9vdENvbnRleHQubWpzXCI7XG5pbXBvcnQgeyB1c2VTZXRGaWVsZEZvY3VzZWQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLXJvb3QtY29udGV4dC91c2VTZXRGaWVsZEZvY3VzZWQubWpzXCI7XG5pbXBvcnQgeyB1c2VSZWdpc3RlckZpZWxkQ29udHJvbCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtcmVnaXN0ZXItY29udHJvbC91c2VSZWdpc3RlckZpZWxkQ29udHJvbC5tanNcIjtcbmltcG9ydCB7IHVzZUZvcm1Db250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9mb3JtLWNvbnRleHQvRm9ybUNvbnRleHQubWpzXCI7XG5pbXBvcnQgeyB1c2VMYWJlbGFibGVDb250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9sYWJlbGFibGUtcHJvdmlkZXIvTGFiZWxhYmxlQ29udGV4dC5tanNcIjtcbmltcG9ydCB7IHVzZUxhYmVsYWJsZUlkIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9sYWJlbGFibGUtcHJvdmlkZXIvdXNlTGFiZWxhYmxlSWQubWpzXCI7XG5pbXBvcnQgeyBmaWVsZFZhbGlkaXR5TWFwcGluZyB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtY29uc3RhbnRzL2NvbnN0YW50cy5tanNcIjtcbmltcG9ydCB7IHVzZVJlbmRlckVsZW1lbnQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3VzZVJlbmRlckVsZW1lbnQubWpzXCI7XG5pbXBvcnQgeyB1c2VWYWx1ZUNoYW5nZWQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3VzZVZhbHVlQ2hhbmdlZC5tanNcIjtcbmltcG9ydCB7IGNyZWF0ZUNoYW5nZUV2ZW50RGV0YWlscyB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvY3JlYXRlQmFzZVVJRXZlbnREZXRhaWxzLm1qc1wiO1xuaW1wb3J0IHsgUkVBU09OUyB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvcmVhc29ucy5tanNcIjtcbi8qKlxuICogVGhlIGZvcm0gY29udHJvbCB0byBsYWJlbCBhbmQgdmFsaWRhdGUuXG4gKiBSZW5kZXJzIGFuIGA8aW5wdXQ+YCBlbGVtZW50LlxuICpcbiAqIFlvdSBjYW4gb21pdCB0aGlzIHBhcnQgYW5kIHVzZSBhbnkgQmFzZSBVSSBpbnB1dCBjb21wb25lbnQgaW5zdGVhZC4gRm9yIGV4YW1wbGUsXG4gKiBbSW5wdXRdKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9pbnB1dCksIFtDaGVja2JveF0oaHR0cHM6Ly9iYXNlLXVpLmNvbS9yZWFjdC9jb21wb25lbnRzL2NoZWNrYm94KSxcbiAqIG9yIFtTZWxlY3RdKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9zZWxlY3QpLCBhbW9uZyBvdGhlcnMsIHdpbGwgd29yayB3aXRoIEZpZWxkIG91dCBvZiB0aGUgYm94LlxuICpcbiAqIERvY3VtZW50YXRpb246IFtCYXNlIFVJIEZpZWxkXShodHRwczovL2Jhc2UtdWkuY29tL3JlYWN0L2NvbXBvbmVudHMvZmllbGQpXG4gKi9cbmV4cG9ydCBjb25zdCBGaWVsZENvbnRyb2wgPSAvKiNfX1BVUkVfXyovUmVhY3QuZm9yd2FyZFJlZihmdW5jdGlvbiBGaWVsZENvbnRyb2woY29tcG9uZW50UHJvcHMsIGZvcndhcmRlZFJlZikge1xuICBjb25zdCB7XG4gICAgcmVuZGVyLFxuICAgIGNsYXNzTmFtZSxcbiAgICBpZDogaWRQcm9wLFxuICAgIG5hbWU6IG5hbWVQcm9wLFxuICAgIHZhbHVlLFxuICAgIGRpc2FibGVkOiBkaXNhYmxlZFByb3AgPSBmYWxzZSxcbiAgICBvblZhbHVlQ2hhbmdlLFxuICAgIGRlZmF1bHRWYWx1ZSxcbiAgICBhdXRvRm9jdXMgPSBmYWxzZSxcbiAgICBzdHlsZSxcbiAgICAuLi5lbGVtZW50UHJvcHNcbiAgfSA9IGNvbXBvbmVudFByb3BzO1xuICBjb25zdCB7XG4gICAgc3RhdGU6IGZpZWxkU3RhdGUsXG4gICAgbmFtZTogZmllbGROYW1lLFxuICAgIGRpc2FibGVkOiBmaWVsZERpc2FibGVkLFxuICAgIHNldFRvdWNoZWQsXG4gICAgc2V0RGlydHksXG4gICAgdmFsaWRpdHlEYXRhLFxuICAgIHNldEZpbGxlZCxcbiAgICB2YWxpZGF0aW9uTW9kZSxcbiAgICB2YWxpZGF0aW9uXG4gIH0gPSB1c2VGaWVsZFJvb3RDb250ZXh0KCk7XG4gIGNvbnN0IHtcbiAgICBjbGVhckVycm9ycyxcbiAgICBlbGVtZW50UmVmOiBmb3JtRWxlbWVudFJlZixcbiAgICBzdWJtaXRDb3VudFJlZlxuICB9ID0gdXNlRm9ybUNvbnRleHQoKTtcbiAgY29uc3QgZGlzYWJsZWQgPSBmaWVsZERpc2FibGVkIHx8IGRpc2FibGVkUHJvcDtcbiAgY29uc3QgbmFtZSA9IGZpZWxkTmFtZSA/PyBuYW1lUHJvcDtcbiAgY29uc3Qgc3RhdGUgPSB7XG4gICAgLi4uZmllbGRTdGF0ZSxcbiAgICBkaXNhYmxlZFxuICB9O1xuICBjb25zdCB7XG4gICAgbGFiZWxJZFxuICB9ID0gdXNlTGFiZWxhYmxlQ29udGV4dCgpO1xuICBjb25zdCBpZCA9IHVzZUxhYmVsYWJsZUlkKHtcbiAgICBpZDogaWRQcm9wXG4gIH0pO1xuICBjb25zdCBpc0NvbnRyb2xsZWQgPSB2YWx1ZSAhPT0gdW5kZWZpbmVkO1xuICAvLyBUaGUgRE9NIHZhbHVlIGlzIGFsd2F5cyBhIHN0cmluZywgc28gZGlydHkgY29tcGFyaXNvbnMgbXVzdCBzZXJpYWxpemUgdGhlIGNvbnRyb2xsZWQgdmFsdWUuXG4gIGNvbnN0IHNlcmlhbGl6ZWRWYWx1ZSA9IHZhbHVlID09IG51bGwgPyB1bmRlZmluZWQgOiBTdHJpbmcodmFsdWUpO1xuICBjb25zdCBnZXRWYWx1ZUZyb21JbnB1dCA9IHVzZVN0YWJsZUNhbGxiYWNrKCgpID0+IHZhbGlkYXRpb24uaW5wdXRSZWYuY3VycmVudD8udmFsdWUpO1xuICB1c2VSZWdpc3RlckZpZWxkQ29udHJvbCh2YWxpZGF0aW9uLmlucHV0UmVmLCBpZCwgc2VyaWFsaXplZFZhbHVlLCBnZXRWYWx1ZUZyb21JbnB1dCwgIWRpc2FibGVkLCBuYW1lUHJvcCk7XG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgY3VycmVudFZhbHVlID0gc2VyaWFsaXplZFZhbHVlID8/IHZhbGlkYXRpb24uaW5wdXRSZWYuY3VycmVudD8udmFsdWU7XG4gICAgaWYgKGN1cnJlbnRWYWx1ZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBzZXRGaWxsZWQoY3VycmVudFZhbHVlICE9PSAnJyk7XG4gICAgfVxuICB9LCBbc2VyaWFsaXplZFZhbHVlLCBkZWZhdWx0VmFsdWUsIHZhbGlkYXRpb24uaW5wdXRSZWYsIHNldEZpbGxlZF0pO1xuICB1c2VWYWx1ZUNoYW5nZWQoc2VyaWFsaXplZFZhbHVlLCAoKSA9PiB7XG4gICAgaWYgKHNlcmlhbGl6ZWRWYWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNsZWFyRXJyb3JzKG5hbWUpO1xuICAgIHNldERpcnR5KHNlcmlhbGl6ZWRWYWx1ZSAhPT0gKHZhbGlkaXR5RGF0YS5pbml0aWFsVmFsdWUgPz8gJycpKTtcbiAgICB2YWxpZGF0aW9uLmNoYW5nZShzZXJpYWxpemVkVmFsdWUpO1xuICB9KTtcbiAgY29uc3QgaW5wdXRSZWYgPSBSZWFjdC51c2VSZWYobnVsbCk7XG4gIGNvbnN0IHNldEZvY3VzZWQgPSB1c2VTZXRGaWVsZEZvY3VzZWQoZGlzYWJsZWQsIGlucHV0UmVmKTtcbiAgY29uc3QgZW50ZXJWYWxpZGF0aW9uVGltZW91dCA9IHVzZVRpbWVvdXQoKTtcbiAgY29uc3QgZWxlbWVudCA9IHVzZVJlbmRlckVsZW1lbnQoJ2lucHV0JywgY29tcG9uZW50UHJvcHMsIHtcbiAgICByZWY6IFtmb3J3YXJkZWRSZWYsIGlucHV0UmVmXSxcbiAgICBzdGF0ZSxcbiAgICBwcm9wczogW3tcbiAgICAgIGlkLFxuICAgICAgZGlzYWJsZWQsXG4gICAgICBuYW1lLFxuICAgICAgcmVmOiB2YWxpZGF0aW9uLmlucHV0UmVmLFxuICAgICAgJ2FyaWEtbGFiZWxsZWRieSc6IGxhYmVsSWQsXG4gICAgICBhdXRvRm9jdXMsXG4gICAgICAuLi4oaXNDb250cm9sbGVkID8ge1xuICAgICAgICB2YWx1ZVxuICAgICAgfSA6IHtcbiAgICAgICAgZGVmYXVsdFZhbHVlXG4gICAgICB9KSxcbiAgICAgIG9uQ2hhbmdlKGV2ZW50KSB7XG4gICAgICAgIGNvbnN0IGlucHV0VmFsdWUgPSBldmVudC5jdXJyZW50VGFyZ2V0LnZhbHVlO1xuICAgICAgICBjb25zdCBkZXRhaWxzID0gY3JlYXRlQ2hhbmdlRXZlbnREZXRhaWxzKFJFQVNPTlMubm9uZSwgZXZlbnQubmF0aXZlRXZlbnQpO1xuICAgICAgICBvblZhbHVlQ2hhbmdlPy4oaW5wdXRWYWx1ZSwgZGV0YWlscyk7XG5cbiAgICAgICAgLy8gQ29udHJvbGxlZCB2YWx1ZXMgc3luYyBmcm9tIHRoZSBgdmFsdWVgIHByb3AgaW5zdGVhZCwgc28gdGhhdCBhIHZhbHVlIHRoZSBjb25zdW1lclxuICAgICAgICAvLyByZWplY3RzIG9yIHJld3JpdGVzIG5ldmVyIHJlYWNoZXMgdGhlIGZpZWxkIHN0YXRlLlxuICAgICAgICBpZiAoaXNDb250cm9sbGVkKSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gYHZhbGlkYXRpb24uY2hhbmdlYCByZWFkcyBgbWFya2VkRGlydHlSZWZgLCBzbyB1cGRhdGUgZGlydHkgYmVmb3JlIHZhbGlkYXRpbmcuXG4gICAgICAgIHNldERpcnR5KGlucHV0VmFsdWUgIT09ICh2YWxpZGl0eURhdGEuaW5pdGlhbFZhbHVlID8/ICcnKSk7XG4gICAgICAgIHNldEZpbGxlZChpbnB1dFZhbHVlICE9PSAnJyk7XG5cbiAgICAgICAgLy8gV29ya2Fyb3VuZCBmb3IgaHR0cHM6Ly9naXRodWIuY29tL3JlYWN0L3JlYWN0L2lzc3Vlcy85MDIzXG4gICAgICAgIGlmICghZXZlbnQubmF0aXZlRXZlbnQuZGVmYXVsdFByZXZlbnRlZCAmJiAhZGV0YWlscy5pc0NhbmNlbGVkKSB7XG4gICAgICAgICAgY2xlYXJFcnJvcnMobmFtZSk7XG4gICAgICAgICAgdmFsaWRhdGlvbi5jaGFuZ2UoaW5wdXRWYWx1ZSk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBvbkZvY3VzKCkge1xuICAgICAgICBzZXRGb2N1c2VkKHRydWUpO1xuICAgICAgfSxcbiAgICAgIG9uQmx1cihldmVudCkge1xuICAgICAgICBzZXRUb3VjaGVkKHRydWUpO1xuICAgICAgICBzZXRGb2N1c2VkKGZhbHNlKTtcbiAgICAgICAgaWYgKHZhbGlkYXRpb25Nb2RlID09PSAnb25CbHVyJykge1xuICAgICAgICAgIGNvbnN0IGlucHV0VmFsdWUgPSBldmVudC5jdXJyZW50VGFyZ2V0LnZhbHVlO1xuICAgICAgICAgIHZhbGlkYXRpb24uY29tbWl0KGlucHV0VmFsdWUpO1xuICAgICAgICAgIGlmIChpc0NvbnRyb2xsZWQpIHtcbiAgICAgICAgICAgIC8vIENvbnRyb2xsZWQgYmx1ciBoYW5kbGVycyBjYW4gbm9ybWFsaXplIHRoZSB2YWx1ZSBiZWZvcmUgdGhpcyBtaWNyb3Rhc2sgcnVucy5cbiAgICAgICAgICAgIC8vIEEgcmV3cml0ZSBiYWNrIHRvIHRoZSBpbml0aWFsIHZhbHVlIGlzIGEgcHJvZ3JhbW1hdGljIHJlc2V0OiB0aGUgZmllbGQgbG9va3NcbiAgICAgICAgICAgIC8vIHByaXN0aW5lLCBzbyBjb21taXR0aW5nIGl0IHdvdWxkIG9ubHkgc3VyZmFjZSBgdmFsdWVNaXNzaW5nYCBub2lzZS5cbiAgICAgICAgICAgIHF1ZXVlTWljcm90YXNrKCgpID0+IHtcbiAgICAgICAgICAgICAgY29uc3QgbmV4dFZhbHVlID0gdmFsaWRhdGlvbi5pbnB1dFJlZi5jdXJyZW50Py52YWx1ZTtcbiAgICAgICAgICAgICAgaWYgKG5leHRWYWx1ZSAhPT0gdW5kZWZpbmVkICYmIG5leHRWYWx1ZSAhPT0gaW5wdXRWYWx1ZSAmJiBuZXh0VmFsdWUgIT09ICh2YWxpZGl0eURhdGEuaW5pdGlhbFZhbHVlID8/ICcnKSkge1xuICAgICAgICAgICAgICAgIHZhbGlkYXRpb24uY29tbWl0KG5leHRWYWx1ZSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIG9uS2V5RG93bihldmVudCkge1xuICAgICAgICBpZiAoZXZlbnQuY3VycmVudFRhcmdldC50YWdOYW1lID09PSAnSU5QVVQnICYmIGV2ZW50LmtleSA9PT0gJ0VudGVyJykge1xuICAgICAgICAgIHNldFRvdWNoZWQodHJ1ZSk7XG4gICAgICAgICAgY29uc3QgdmFsdWUgPSBldmVudC5jdXJyZW50VGFyZ2V0LnZhbHVlO1xuICAgICAgICAgIGNvbnN0IGZvcm0gPSBldmVudC5jdXJyZW50VGFyZ2V0LmZvcm07XG4gICAgICAgICAgaWYgKGZvcm0gJiYgZm9ybSA9PT0gZm9ybUVsZW1lbnRSZWYuY3VycmVudCAmJiAhZXZlbnQuZGVmYXVsdFByZXZlbnRlZCkge1xuICAgICAgICAgICAgY29uc3QgaW5wdXQgPSBldmVudC5jdXJyZW50VGFyZ2V0O1xuICAgICAgICAgICAgY29uc3Qgc3VibWl0Q291bnQgPSBzdWJtaXRDb3VudFJlZi5jdXJyZW50O1xuXG4gICAgICAgICAgICAvLyBJbXBsaWNpdCBzdWJtaXNzaW9uIHJ1bnMgYWZ0ZXIga2V5ZG93bi4gRmFsbCBiYWNrIHVubGVzcyBGb3JtIGhhbmRsZXMgaXQgZmlyc3QuXG4gICAgICAgICAgICBlbnRlclZhbGlkYXRpb25UaW1lb3V0LnN0YXJ0KDAsICgpID0+IHtcbiAgICAgICAgICAgICAgaWYgKHN1Ym1pdENvdW50UmVmLmN1cnJlbnQgPT09IHN1Ym1pdENvdW50KSB7XG4gICAgICAgICAgICAgICAgdmFsaWRhdGlvbi5jb21taXQoaW5wdXQudmFsdWUpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdmFsaWRhdGlvbi5jb21taXQodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0sIGVsZW1lbnRQcm9wcywgcHJvcHMgPT4gdmFsaWRhdGlvbi5nZXRWYWxpZGF0aW9uUHJvcHMoZGlzYWJsZWQsIHByb3BzKV0sXG4gICAgc3RhdGVBdHRyaWJ1dGVzTWFwcGluZzogZmllbGRWYWxpZGl0eU1hcHBpbmdcbiAgfSk7XG4gIHJldHVybiBlbGVtZW50O1xufSk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBGaWVsZENvbnRyb2wuZGlzcGxheU5hbWUgPSBcIkZpZWxkQ29udHJvbFwiOyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCB7IHVzZUlzb0xheW91dEVmZmVjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUlzb0xheW91dEVmZmVjdCc7XG5pbXBvcnQgeyB1c2VTdGFibGVDYWxsYmFjayB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrJztcbmltcG9ydCB7IHVzZUZpZWxkUm9vdENvbnRleHQgfSBmcm9tIFwiLi9GaWVsZFJvb3RDb250ZXh0Lm1qc1wiO1xuXG4vKipcbiAqIFJldHVybnMgdGhlIGZpZWxkJ3MgYHNldEZvY3VzZWRgLCByZWNvcmRpbmcgd2hpY2ggY29udHJvbCB0aGUgZm9jdXNlZCBzdGF0ZSBiZWxvbmdzIHRvLlxuICpcbiAqIERpc2FibGluZyBvciB1bm1vdW50aW5nIGEgZm9jdXNlZCBjb250cm9sIG1vdmVzIGZvY3VzIGF3YXkgd2l0aG91dCBmaXJpbmcgYGJsdXJgLCBzbyB0aGUgZm9jdXNlZFxuICogc3RhdGUgd291bGQgb3RoZXJ3aXNlIHN0YXkgbGF0Y2hlZC4gQSBmaWVsZCBjYW4gaGF2ZSBzZXZlcmFsIGZvY3VzIHRhcmdldHMsIHNvIGEgY29udHJvbCBvbmx5XG4gKiBjbGVhcnMgdGhlIHNoYXJlZCBzdGF0ZSB3aGVuIGZvY3VzIGxhc3QgbGFuZGVkIG9uIGl0c2VsZi4gVGhlIHN0YWJsZSBjYWxsYmFjayBkb3VibGVzIGFzIHRoYXRcbiAqIGlkZW50aXR5LlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlU2V0RmllbGRGb2N1c2VkKGRpc2FibGVkLCBmb2N1c1RhcmdldFJlZiwgb25Gb2N1c2VkQ2hhbmdlKSB7XG4gIGNvbnN0IHtcbiAgICBzZXRGb2N1c2VkLFxuICAgIGZvY3VzT3duZXJSZWZcbiAgfSA9IHVzZUZpZWxkUm9vdENvbnRleHQoKTtcbiAgY29uc3Qgc2V0RmllbGRGb2N1c2VkID0gdXNlU3RhYmxlQ2FsbGJhY2soZm9jdXNlZCA9PiB7XG4gICAgLy8gQSBkaXNhYmxlZCB0YXJnZXQgY2FuIHN0aWxsIGJlIGZvY3VzZWQgKGBhcmlhLWRpc2FibGVkYCBlbGVtZW50cyBzdGF5IHByb2dyYW1tYXRpY2FsbHlcbiAgICAvLyBmb2N1c2FibGUpLCBidXQgbXVzdCBub3QgcHVibGlzaCB0aGUgZmllbGQncyBmb2N1c2VkIHN0eWxpbmcuXG4gICAgaWYgKGZvY3VzZWQgPyAhZGlzYWJsZWQgOiBmb2N1c093bmVyUmVmLmN1cnJlbnQgPT09IHNldEZpZWxkRm9jdXNlZCkge1xuICAgICAgZm9jdXNPd25lclJlZi5jdXJyZW50ID0gZm9jdXNlZCAmJiBzZXRGaWVsZEZvY3VzZWQ7XG4gICAgICBvbkZvY3VzZWRDaGFuZ2U/Lihmb2N1c2VkKTtcbiAgICAgIHNldEZvY3VzZWQoZm9jdXNlZCk7XG4gICAgfVxuICB9KTtcblxuICAvLyBSZS1ydW4gd2hlbiBgZGlzYWJsZWRgIGNoYW5nZXMgc28gYSBmb2N1c2VkIGNvbnRyb2wgcmVsZWFzZXMgdGhlIGZpZWxkIGV2ZW4gd2hlbiB0aGUgYnJvd3NlclxuICAvLyBkb2VzIG5vdCBmaXJlIGBibHVyYC4gVGhlIHNldHVwIHJlY2xhaW1zIGZvY3VzIHRoYXQgbm8gZm9jdXMgZXZlbnQgcmVwb3J0ZWQ6IFN0cmljdE1vZGVcbiAgLy8gcmUtcnVubmluZyBlZmZlY3RzIGFmdGVyIGEgbW91bnQtdGltZSBmb2N1cywgYSBjb250cm9sIGZvY3VzZWQgYmVmb3JlIGh5ZHJhdGlvbiwgb3IgYW5cbiAgLy8gYGFyaWEtZGlzYWJsZWRgIGNvbnRyb2wgcmUtZW5hYmxlZCB3aGlsZSBpdCBrZXB0IGZvY3VzLlxuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IGVsID0gZm9jdXNUYXJnZXRSZWYuY3VycmVudDtcbiAgICBjb25zdCByb290ID0gZWw/LmdldFJvb3ROb2RlKCk7XG4gICAgaWYgKHJvb3Q/LmFjdGl2ZUVsZW1lbnQgPT09IGVsKSB7XG4gICAgICBzZXRGaWVsZEZvY3VzZWQodHJ1ZSk7XG4gICAgfVxuICAgIHJldHVybiAoKSA9PiBzZXRGaWVsZEZvY3VzZWQoZmFsc2UpO1xuICB9LCBbZGlzYWJsZWQsIGZvY3VzVGFyZ2V0UmVmLCBzZXRGaWVsZEZvY3VzZWRdKTtcbiAgcmV0dXJuIHNldEZpZWxkRm9jdXNlZDtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgeyB1c2VJc29MYXlvdXRFZmZlY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VJc29MYXlvdXRFZmZlY3QnO1xuaW1wb3J0IHsgdXNlUmVmV2l0aEluaXQgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VSZWZXaXRoSW5pdCc7XG5pbXBvcnQgeyB1c2VGaWVsZFJvb3RDb250ZXh0IH0gZnJvbSBcIi4uL2ZpZWxkLXJvb3QtY29udGV4dC9GaWVsZFJvb3RDb250ZXh0Lm1qc1wiO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZVJlZ2lzdGVyRmllbGRDb250cm9sKGNvbnRyb2xSZWYsIGlkLCB2YWx1ZSwgZ2V0Rm9ybVZhbHVlT3ZlcnJpZGUsIGVuYWJsZWQgPSB0cnVlLCBuYW1lKSB7XG4gIGNvbnN0IHtcbiAgICByZWdpc3RlckZpZWxkQ29udHJvbFxuICB9ID0gdXNlRmllbGRSb290Q29udGV4dCgpO1xuICBjb25zdCBzb3VyY2VSZWYgPSB1c2VSZWZXaXRoSW5pdCgoKSA9PiBTeW1ib2woKSk7XG5cbiAgLy8gUmUtcmVnaXN0ZXIgd2l0aG91dCB1bnJlZ2lzdGVyaW5nIGZpcnN0OiByZS1yZWdpc3RyYXRpb24gd2l0aCB0aGUgc2FtZSBpZCB1cGRhdGVzIHRoZVxuICAvLyBmb3JtJ3MgZmllbGRzIE1hcCBlbnRyeSBpbiBwbGFjZSwgd2hpbGUgYSBkZWxldGUgKyByZS1hZGQgd291bGQgbW92ZSB0aGUgZmllbGQgdG8gdGhlXG4gIC8vIGVuZCBvZiB0aGUgTWFwIGV2ZXJ5IHRpbWUgaXRzIHZhbHVlIGNoYW5nZXMuXG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3Qgc291cmNlID0gc291cmNlUmVmLmN1cnJlbnQ7XG4gICAgaWYgKCFlbmFibGVkKSB7XG4gICAgICByZWdpc3RlckZpZWxkQ29udHJvbChzb3VyY2UsIHVuZGVmaW5lZCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHJlZ2lzdHJhdGlvbiA9IHtcbiAgICAgIGNvbnRyb2xSZWYsXG4gICAgICBnZXRWYWx1ZTogZ2V0Rm9ybVZhbHVlT3ZlcnJpZGUsXG4gICAgICBpZCxcbiAgICAgIG5hbWUsXG4gICAgICB2YWx1ZVxuICAgIH07XG4gICAgcmVnaXN0ZXJGaWVsZENvbnRyb2woc291cmNlLCByZWdpc3RyYXRpb24pO1xuICB9LCBbY29udHJvbFJlZiwgZW5hYmxlZCwgZ2V0Rm9ybVZhbHVlT3ZlcnJpZGUsIGlkLCBuYW1lLCByZWdpc3RlckZpZWxkQ29udHJvbCwgc291cmNlUmVmLCB2YWx1ZV0pO1xuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IHNvdXJjZSA9IHNvdXJjZVJlZi5jdXJyZW50O1xuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICByZWdpc3RlckZpZWxkQ29udHJvbChzb3VyY2UsIHVuZGVmaW5lZCk7XG4gICAgfTtcbiAgfSwgW3JlZ2lzdGVyRmllbGRDb250cm9sLCBzb3VyY2VSZWZdKTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VJc29MYXlvdXRFZmZlY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VJc29MYXlvdXRFZmZlY3QnO1xuaW1wb3J0IHsgdXNlU3RhYmxlQ2FsbGJhY2sgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VTdGFibGVDYWxsYmFjayc7XG5leHBvcnQgZnVuY3Rpb24gdXNlVmFsdWVDaGFuZ2VkKHZhbHVlLCBvbkNoYW5nZSkge1xuICBjb25zdCB2YWx1ZVJlZiA9IFJlYWN0LnVzZVJlZih2YWx1ZSk7XG4gIGNvbnN0IG9uQ2hhbmdlQ2FsbGJhY2sgPSB1c2VTdGFibGVDYWxsYmFjayhvbkNoYW5nZSk7XG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKHZhbHVlUmVmLmN1cnJlbnQgIT09IHZhbHVlKSB7XG4gICAgICBvbkNoYW5nZUNhbGxiYWNrKHZhbHVlUmVmLmN1cnJlbnQpO1xuICAgIH1cbiAgICB2YWx1ZVJlZi5jdXJyZW50ID0gdmFsdWU7XG4gIH0sIFt2YWx1ZSwgb25DaGFuZ2VDYWxsYmFja10pO1xufSIsICJpbXBvcnQgeyBFTVBUWV9PQkpFQ1QgfSBmcm9tICdAYmFzZS11aS91dGlscy9lbXB0eSc7XG5cbi8qKlxuICogTWFwcyBhIGNoYW5nZSBgcmVhc29uYCBzdHJpbmcgdG8gdGhlIGNvcnJlc3BvbmRpbmcgbmF0aXZlIGV2ZW50IHR5cGUuXG4gKi9cblxuLyoqXG4gKiBEZXRhaWxzIG9mIGN1c3RvbSBjaGFuZ2UgZXZlbnRzIGVtaXR0ZWQgYnkgQmFzZSBVSSBjb21wb25lbnRzLlxuICovXG5cbi8qKlxuICogRGV0YWlscyBvZiBjdXN0b20gZ2VuZXJpYyBldmVudHMgZW1pdHRlZCBieSBCYXNlIFVJIGNvbXBvbmVudHMuXG4gKi9cblxuLyoqIEhpZ2hsaWdodCBuYXZpZ2F0aW9uIHVzZXMgbW91c2UgZXZlbnRzIGZvciBob3ZlciBhbmQgcG9pbnRlciBldmVudHMgZm9yIGxlYXZpbmcgYW4gaXRlbS4gKi9cblxuLyoqXG4gKiBDcmVhdGVzIGEgQmFzZSBVSSBldmVudCBkZXRhaWxzIG9iamVjdCB3aXRoIHRoZSBnaXZlbiByZWFzb24gYW5kIHV0aWxpdGllc1xuICogZm9yIHByZXZlbnRpbmcgQmFzZSBVSSdzIGludGVybmFsIGV2ZW50IGhhbmRsaW5nLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQ2hhbmdlRXZlbnREZXRhaWxzKHJlYXNvbiwgZXZlbnQsIHRyaWdnZXIsIGN1c3RvbVByb3BlcnRpZXMpIHtcbiAgbGV0IGNhbmNlbGVkID0gZmFsc2U7XG4gIGxldCBhbGxvd1Byb3BhZ2F0aW9uID0gZmFsc2U7XG4gIGNvbnN0IGN1c3RvbSA9IGN1c3RvbVByb3BlcnRpZXMgPz8gRU1QVFlfT0JKRUNUO1xuICBjb25zdCBkZXRhaWxzID0ge1xuICAgIHJlYXNvbixcbiAgICBldmVudDogZXZlbnQgPz8gbmV3IEV2ZW50KCdiYXNlLXVpJyksXG4gICAgY2FuY2VsKCkge1xuICAgICAgY2FuY2VsZWQgPSB0cnVlO1xuICAgIH0sXG4gICAgYWxsb3dQcm9wYWdhdGlvbigpIHtcbiAgICAgIGFsbG93UHJvcGFnYXRpb24gPSB0cnVlO1xuICAgIH0sXG4gICAgZ2V0IGlzQ2FuY2VsZWQoKSB7XG4gICAgICByZXR1cm4gY2FuY2VsZWQ7XG4gICAgfSxcbiAgICBnZXQgaXNQcm9wYWdhdGlvbkFsbG93ZWQoKSB7XG4gICAgICByZXR1cm4gYWxsb3dQcm9wYWdhdGlvbjtcbiAgICB9LFxuICAgIHRyaWdnZXIsXG4gICAgLi4uY3VzdG9tXG4gIH07XG4gIHJldHVybiBkZXRhaWxzO1xufVxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUdlbmVyaWNFdmVudERldGFpbHMocmVhc29uLCBldmVudCwgY3VzdG9tUHJvcGVydGllcykge1xuICBjb25zdCBjdXN0b20gPSBjdXN0b21Qcm9wZXJ0aWVzID8/IEVNUFRZX09CSkVDVDtcbiAgY29uc3QgZGV0YWlscyA9IHtcbiAgICByZWFzb24sXG4gICAgZXZlbnQ6IGV2ZW50ID8/IG5ldyBFdmVudCgnYmFzZS11aScpLFxuICAgIC4uLmN1c3RvbVxuICB9O1xuICByZXR1cm4gZGV0YWlscztcbn0iLCAiZXhwb3J0IGNvbnN0IG5vbmUgPSAnbm9uZSc7XG5leHBvcnQgY29uc3QgdHJpZ2dlclByZXNzID0gJ3RyaWdnZXItcHJlc3MnO1xuZXhwb3J0IGNvbnN0IHRyaWdnZXJIb3ZlciA9ICd0cmlnZ2VyLWhvdmVyJztcbmV4cG9ydCBjb25zdCB0cmlnZ2VyRm9jdXMgPSAndHJpZ2dlci1mb2N1cyc7XG5leHBvcnQgY29uc3Qgb3V0c2lkZVByZXNzID0gJ291dHNpZGUtcHJlc3MnO1xuZXhwb3J0IGNvbnN0IGl0ZW1QcmVzcyA9ICdpdGVtLXByZXNzJztcbmV4cG9ydCBjb25zdCBjbG9zZVByZXNzID0gJ2Nsb3NlLXByZXNzJztcbmV4cG9ydCBjb25zdCBsaW5rUHJlc3MgPSAnbGluay1wcmVzcyc7XG5leHBvcnQgY29uc3QgY2xlYXJQcmVzcyA9ICdjbGVhci1wcmVzcyc7XG5leHBvcnQgY29uc3QgY2hpcFJlbW92ZVByZXNzID0gJ2NoaXAtcmVtb3ZlLXByZXNzJztcbmV4cG9ydCBjb25zdCB0cmFja1ByZXNzID0gJ3RyYWNrLXByZXNzJztcbmV4cG9ydCBjb25zdCBpbmNyZW1lbnRQcmVzcyA9ICdpbmNyZW1lbnQtcHJlc3MnO1xuZXhwb3J0IGNvbnN0IGRlY3JlbWVudFByZXNzID0gJ2RlY3JlbWVudC1wcmVzcyc7XG5leHBvcnQgY29uc3QgaW5wdXRDaGFuZ2UgPSAnaW5wdXQtY2hhbmdlJztcbmV4cG9ydCBjb25zdCBpbnB1dENsZWFyID0gJ2lucHV0LWNsZWFyJztcbmV4cG9ydCBjb25zdCBpbnB1dEJsdXIgPSAnaW5wdXQtYmx1cic7XG5leHBvcnQgY29uc3QgaW5wdXRQYXN0ZSA9ICdpbnB1dC1wYXN0ZSc7XG5leHBvcnQgY29uc3QgaW5wdXRQcmVzcyA9ICdpbnB1dC1wcmVzcyc7XG5leHBvcnQgY29uc3QgZm9jdXNPdXQgPSAnZm9jdXMtb3V0JztcbmV4cG9ydCBjb25zdCBlc2NhcGVLZXkgPSAnZXNjYXBlLWtleSc7XG5leHBvcnQgY29uc3QgY2xvc2VXYXRjaGVyID0gJ2Nsb3NlLXdhdGNoZXInO1xuZXhwb3J0IGNvbnN0IGxpc3ROYXZpZ2F0aW9uID0gJ2xpc3QtbmF2aWdhdGlvbic7XG5leHBvcnQgY29uc3Qga2V5Ym9hcmQgPSAna2V5Ym9hcmQnO1xuZXhwb3J0IGNvbnN0IHBvaW50ZXIgPSAncG9pbnRlcic7XG5leHBvcnQgY29uc3QgZHJhZyA9ICdkcmFnJztcbmV4cG9ydCBjb25zdCB3aGVlbCA9ICd3aGVlbCc7XG5leHBvcnQgY29uc3Qgc2NydWIgPSAnc2NydWInO1xuZXhwb3J0IGNvbnN0IHBvcHVwQ2xvc2UgPSAncG9wdXAtY2xvc2UnO1xuZXhwb3J0IGNvbnN0IGNhbmNlbE9wZW4gPSAnY2FuY2VsLW9wZW4nO1xuZXhwb3J0IGNvbnN0IHNpYmxpbmdPcGVuID0gJ3NpYmxpbmctb3Blbic7XG5leHBvcnQgY29uc3QgZGlzYWJsZWQgPSAnZGlzYWJsZWQnO1xuZXhwb3J0IGNvbnN0IG1pc3NpbmcgPSAnbWlzc2luZyc7XG5leHBvcnQgY29uc3QgaW5pdGlhbCA9ICdpbml0aWFsJztcbmV4cG9ydCBjb25zdCBpbXBlcmF0aXZlQWN0aW9uID0gJ2ltcGVyYXRpdmUtYWN0aW9uJztcbmV4cG9ydCBjb25zdCBzd2lwZSA9ICdzd2lwZSc7XG5leHBvcnQgY29uc3Qgd2luZG93UmVzaXplID0gJ3dpbmRvdy1yZXNpemUnOyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZUZpZWxkUm9vdENvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLXJvb3QtY29udGV4dC9GaWVsZFJvb3RDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgZ2V0Q29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YSB9IGZyb20gXCIuLi91dGlscy9nZXRDb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhLm1qc1wiO1xuaW1wb3J0IHsgdXNlVHJhbnNpdGlvblN0YXR1cyB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvdXNlVHJhbnNpdGlvblN0YXR1cy5tanNcIjtcbmltcG9ydCB7IGpzeCBhcyBfanN4IH0gZnJvbSBcInJlYWN0L2pzeC1ydW50aW1lXCI7XG4vKipcbiAqIFVzZWQgdG8gZGlzcGxheSBhIGN1c3RvbSBtZXNzYWdlIGJhc2VkIG9uIHRoZSBmaWVsZCdzIHZhbGlkaXR5LlxuICogUmVxdWlyZXMgYGNoaWxkcmVuYCB0byBiZSBhIGZ1bmN0aW9uIHRoYXQgYWNjZXB0cyBmaWVsZCB2YWxpZGl0eSBzdGF0ZSBhcyBhbiBhcmd1bWVudC5cbiAqXG4gKiBEb2N1bWVudGF0aW9uOiBbQmFzZSBVSSBGaWVsZF0oaHR0cHM6Ly9iYXNlLXVpLmNvbS9yZWFjdC9jb21wb25lbnRzL2ZpZWxkKVxuICovXG5leHBvcnQgY29uc3QgRmllbGRWYWxpZGl0eSA9IGZ1bmN0aW9uIEZpZWxkVmFsaWRpdHkocHJvcHMpIHtcbiAgY29uc3Qge1xuICAgIGNoaWxkcmVuXG4gIH0gPSBwcm9wcztcbiAgY29uc3Qge1xuICAgIHZhbGlkaXR5RGF0YSxcbiAgICBpbnZhbGlkXG4gIH0gPSB1c2VGaWVsZFJvb3RDb250ZXh0KGZhbHNlKTtcbiAgY29uc3QgY29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YSA9IFJlYWN0LnVzZU1lbW8oKCkgPT4gZ2V0Q29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YSh2YWxpZGl0eURhdGEsIGludmFsaWQpLCBbdmFsaWRpdHlEYXRhLCBpbnZhbGlkXSk7XG4gIGNvbnN0IGlzSW52YWxpZCA9IGNvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEuc3RhdGUudmFsaWQgPT09IGZhbHNlO1xuICBjb25zdCB7XG4gICAgdHJhbnNpdGlvblN0YXR1c1xuICB9ID0gdXNlVHJhbnNpdGlvblN0YXR1cyhpc0ludmFsaWQpO1xuXG4gIC8vIGBmaWVsZFZhbGlkaXR5U3RhdGVgIGlzIGhhbmRlZCBzdHJhaWdodCB0byBhIHB1YmxpYyByZW5kZXIgcHJvcCwgc28gaXRzIGlkZW50aXR5IGlzIG9ic2VydmFibGU6XG4gIC8vIGNvbnN1bWVycyBjYW4gcGFzcyBpdCB0byBhIG1lbW9pemVkIGNoaWxkLiBLZWVwIGl0IHN0YWJsZSBhY3Jvc3MgdW5yZWxhdGVkIGZpZWxkLXN0YXRlIGNoYW5nZXNcbiAgLy8gKGZvY3VzLCBkaXJ0eSwgZmlsbGVkKSBzbyB0aG9zZSBjaGlsZHJlbiBkb24ndCByZXJlbmRlciB3aGVuIHRoZSB2YWxpZGl0eSBpdHNlbGYgaXMgdW5jaGFuZ2VkLlxuICBjb25zdCBmaWVsZFZhbGlkaXR5U3RhdGUgPSBSZWFjdC51c2VNZW1vKCgpID0+IHtcbiAgICByZXR1cm4ge1xuICAgICAgLi4uY29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YSxcbiAgICAgIHZhbGlkaXR5OiBjb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhLnN0YXRlLFxuICAgICAgdHJhbnNpdGlvblN0YXR1c1xuICAgIH07XG4gIH0sIFtjb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhLCB0cmFuc2l0aW9uU3RhdHVzXSk7XG4gIHJldHVybiAvKiNfX1BVUkVfXyovX2pzeChSZWFjdC5GcmFnbWVudCwge1xuICAgIGNoaWxkcmVuOiBjaGlsZHJlbihmaWVsZFZhbGlkaXR5U3RhdGUpXG4gIH0pO1xufTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIEZpZWxkVmFsaWRpdHkuZGlzcGxheU5hbWUgPSBcIkZpZWxkVmFsaWRpdHlcIjsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VGaWVsZFJvb3RDb250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1yb290LWNvbnRleHQvRmllbGRSb290Q29udGV4dC5tanNcIjtcbmltcG9ydCB7IGZpZWxkVmFsaWRpdHlNYXBwaW5nIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1jb25zdGFudHMvY29uc3RhbnRzLm1qc1wiO1xuaW1wb3J0IHsgdXNlUmVuZGVyRWxlbWVudCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvdXNlUmVuZGVyRWxlbWVudC5tanNcIjtcbmltcG9ydCB7IEZpZWxkSXRlbUNvbnRleHQgfSBmcm9tIFwiLi9GaWVsZEl0ZW1Db250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgTGFiZWxhYmxlUHJvdmlkZXIgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci9pbmRleC5tanNcIjtcblxuLyoqXG4gKiBHcm91cHMgaW5kaXZpZHVhbCBpdGVtcyBpbiBhIGNoZWNrYm94IGdyb3VwIG9yIHJhZGlvIGdyb3VwIHdpdGggYSBsYWJlbCBhbmQgZGVzY3JpcHRpb24uXG4gKiBSZW5kZXJzIGEgYDxkaXY+YCBlbGVtZW50LlxuICpcbiAqIERvY3VtZW50YXRpb246IFtCYXNlIFVJIEZpZWxkXShodHRwczovL2Jhc2UtdWkuY29tL3JlYWN0L2NvbXBvbmVudHMvZmllbGQpXG4gKi9cbmltcG9ydCB7IGpzeCBhcyBfanN4IH0gZnJvbSBcInJlYWN0L2pzeC1ydW50aW1lXCI7XG5leHBvcnQgY29uc3QgRmllbGRJdGVtID0gLyojX19QVVJFX18qL1JlYWN0LmZvcndhcmRSZWYoZnVuY3Rpb24gRmllbGRJdGVtKGNvbXBvbmVudFByb3BzLCBmb3J3YXJkZWRSZWYpIHtcbiAgY29uc3Qge1xuICAgIHJlbmRlcixcbiAgICBjbGFzc05hbWUsXG4gICAgc3R5bGUsXG4gICAgZGlzYWJsZWQ6IGRpc2FibGVkUHJvcCA9IGZhbHNlLFxuICAgIC4uLmVsZW1lbnRQcm9wc1xuICB9ID0gY29tcG9uZW50UHJvcHM7XG4gIGNvbnN0IHtcbiAgICBzdGF0ZTogZmllbGRTdGF0ZSxcbiAgICBkaXNhYmxlZDogcm9vdERpc2FibGVkXG4gIH0gPSB1c2VGaWVsZFJvb3RDb250ZXh0KGZhbHNlKTtcbiAgY29uc3QgZGlzYWJsZWQgPSByb290RGlzYWJsZWQgfHwgZGlzYWJsZWRQcm9wO1xuICBjb25zdCBzdGF0ZSA9IHtcbiAgICAuLi5maWVsZFN0YXRlLFxuICAgIGRpc2FibGVkXG4gIH07XG4gIGNvbnN0IGZpZWxkSXRlbUNvbnRleHQgPSBSZWFjdC51c2VNZW1vKCgpID0+ICh7XG4gICAgZGlzYWJsZWRcbiAgfSksIFtkaXNhYmxlZF0pO1xuICBjb25zdCBlbGVtZW50ID0gdXNlUmVuZGVyRWxlbWVudCgnZGl2JywgY29tcG9uZW50UHJvcHMsIHtcbiAgICByZWY6IGZvcndhcmRlZFJlZixcbiAgICBzdGF0ZSxcbiAgICBwcm9wczogZWxlbWVudFByb3BzLFxuICAgIHN0YXRlQXR0cmlidXRlc01hcHBpbmc6IGZpZWxkVmFsaWRpdHlNYXBwaW5nXG4gIH0pO1xuICByZXR1cm4gLyojX19QVVJFX18qL19qc3goTGFiZWxhYmxlUHJvdmlkZXIsIHtcbiAgICBjaGlsZHJlbjogLyojX19QVVJFX18qL19qc3goRmllbGRJdGVtQ29udGV4dC5Qcm92aWRlciwge1xuICAgICAgdmFsdWU6IGZpZWxkSXRlbUNvbnRleHQsXG4gICAgICBjaGlsZHJlbjogZWxlbWVudFxuICAgIH0pXG4gIH0pO1xufSk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBGaWVsZEl0ZW0uZGlzcGxheU5hbWUgPSBcIkZpZWxkSXRlbVwiOyIsICJpbXBvcnQgeyBJbnB1dCBhcyBJbnB1dFByaW1pdGl2ZSB9IGZyb20gXCJAYmFzZS11aS9yZWFjdC9pbnB1dFwiO1xuaW1wb3J0IHsgZm9yd2FyZFJlZiB9IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHsgY24gfSBmcm9tIFwiLi4vLi4vdXRpbHMvY25cIjtcblxuY29uc3QgaW5wdXRDbGFzc05hbWUgPVxuICBcInctZnVsbCBtaW4tdy0wIG1pbi1oLVs0MnB4XSByb3VuZGVkLXNtIGJvcmRlciBib3JkZXItaW5wdXQgYmctc3VyZmFjZS1yYWlzZWQgcHgtMyBweS0yIHRleHQtdWktc20gbGVhZGluZy1yZWxheGVkIGZvbnQtbm9ybWFsIHRleHQtZm9yZWdyb3VuZCBvdXRsaW5lLW5vbmUgcGxhY2Vob2xkZXI6dGV4dC1tdXRlZC1mb3JlZ3JvdW5kIGZvY3VzLXZpc2libGU6Ym9yZGVyLXByaW1hcnkgZGlzYWJsZWQ6Y3Vyc29yLW5vdC1hbGxvd2VkIGRpc2FibGVkOm9wYWNpdHktNTUgbWF4LVs5MDBweF06dGV4dC1bMTZweF1cIjtcblxuY29uc3QgSW5wdXQgPSBmb3J3YXJkUmVmPEhUTUxJbnB1dEVsZW1lbnQsIElucHV0UHJpbWl0aXZlLlByb3BzPihmdW5jdGlvbiBJbnB1dChcbiAgeyBjbGFzc05hbWUsIHR5cGUsIC4uLnByb3BzIH0sXG4gIHJlZixcbikge1xuICByZXR1cm4gKFxuICAgIDxJbnB1dFByaW1pdGl2ZVxuICAgICAgcmVmPXtyZWZ9XG4gICAgICB0eXBlPXt0eXBlfVxuICAgICAgZGF0YS1zbG90PVwiaW5wdXRcIlxuICAgICAgY2xhc3NOYW1lPXsoc3RhdGUpID0+XG4gICAgICAgIGNuKFxuICAgICAgICAgIGlucHV0Q2xhc3NOYW1lLFxuICAgICAgICAgIHR5cGVvZiBjbGFzc05hbWUgPT09IFwiZnVuY3Rpb25cIiA/IGNsYXNzTmFtZShzdGF0ZSkgOiBjbGFzc05hbWUsXG4gICAgICAgIClcbiAgICAgIH1cbiAgICAgIHsuLi5wcm9wc31cbiAgICAvPlxuICApO1xufSk7XG5cbmV4cG9ydCB7IElucHV0LCBpbnB1dENsYXNzTmFtZSB9O1xuIiwgImltcG9ydCB0eXBlIHsgUmVhY3ROb2RlIH0gZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgeyBjbiB9IGZyb20gXCIuLi8uLi91dGlscy9jblwiO1xuXG5leHBvcnQgY29uc3QgZXJyb3JTdGF0ZUNsYXNzTmFtZSA9XG4gIFwicm91bmRlZC1zbSBib3JkZXIgYm9yZGVyLWRlc3RydWN0aXZlLWJvcmRlciBiZy1kZXN0cnVjdGl2ZS1zb2Z0IHB4LTMuNSBweS0zIHRleHQtWzEycHhdIGxlYWRpbmctcmVsYXhlZCB0ZXh0LWRlc3RydWN0aXZlXCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBFcnJvclN0YXRlKHtcbiAgY2hpbGRyZW4sXG4gIGNsYXNzTmFtZSxcbn06IHtcbiAgY2hpbGRyZW46IFJlYWN0Tm9kZTtcbiAgY2xhc3NOYW1lPzogc3RyaW5nO1xufSkge1xuICByZXR1cm4gKFxuICAgIDxkaXYgcm9sZT1cImFsZXJ0XCIgY2xhc3NOYW1lPXtjbihlcnJvclN0YXRlQ2xhc3NOYW1lLCBjbGFzc05hbWUpfT5cbiAgICAgIHtjaGlsZHJlbn1cbiAgICA8L2Rpdj5cbiAgKTtcbn1cbiIsICJpbXBvcnQge1xuICBidXR0b25WYXJpYW50cyxcbiAgY24sXG4gIGVycm9yU3RhdGVDbGFzc05hbWUsXG4gIGlucHV0Q2xhc3NOYW1lLFxuICBzdGF0dXNCYWRnZUNsYXNzLFxufSBmcm9tIFwiQHJ1a2gvZGVzaWduLXN5c3RlbVwiO1xuXG5leHBvcnQgY29uc3QgY3dFeWVicm93Q2xhc3MgPVxuICBcImN3LWV5ZWJyb3cgYmxvY2sgdGV4dC1wcmltYXJ5IHVwcGVyY2FzZSB0cmFja2luZy1bMC4xNGVtXSB0ZXh0LVsxMHB4XSBmb250LWJvbGRcIjtcblxuZXhwb3J0IGNvbnN0IGN3UHJpbWFyeUJ0bkNsYXNzID0gY24oXG4gIGJ1dHRvblZhcmlhbnRzKHsgdmFyaWFudDogXCJkZWZhdWx0XCIsIHNpemU6IFwibGdcIiB9KSxcbiAgXCJjdy1wcmltYXJ5IGJvcmRlci0wIG5vLXVuZGVybGluZVwiLFxuKTtcblxuZXhwb3J0IGNvbnN0IGN3UHJpbWFyeUNvbXBhY3RDbGFzcyA9IGNuKFxuICBidXR0b25WYXJpYW50cyh7IHZhcmlhbnQ6IFwiZGVmYXVsdFwiLCBzaXplOiBcImRlZmF1bHRcIiB9KSxcbiAgXCJjdy1wcmltYXJ5IG1pbi1oLVs0MnB4XSB3LWF1dG8gc2hyaW5rLTAgbm8tdW5kZXJsaW5lXCIsXG4pO1xuXG5leHBvcnQgY29uc3QgY3dTZWNvbmRhcnlCdG5DbGFzcyA9IGNuKFxuICBidXR0b25WYXJpYW50cyh7IHZhcmlhbnQ6IFwic2Vjb25kYXJ5XCIsIHNpemU6IFwiY29tcGFjdFwiIH0pLFxuICBcImN3LXNlY29uZGFyeSB3LWF1dG8gc2hyaW5rLTAgcm91bmRlZC1zbSBib3JkZXItYm9yZGVyLXN0cm9uZyB0ZXh0LXByaW1hcnkgbm8tdW5kZXJsaW5lIGhvdmVyOmJnLXByaW1hcnktc29mdFwiLFxuKTtcblxuZXhwb3J0IGNvbnN0IGN3VGV4dEJ0bkNsYXNzID0gY24oXG4gIGJ1dHRvblZhcmlhbnRzKHsgdmFyaWFudDogXCJsaW5rXCIsIHNpemU6IFwiZGVmYXVsdFwiIH0pLFxuICBcImN3LXRleHQtYnV0dG9uIG1pbi1oLTAgcHgtMCBweS0xIGZvbnQtbWVkaXVtIGgtYXV0byBqdXN0aWZ5LXN0YXJ0IHRleHQtbGVmdCB0ZXh0LVsxMnB4XVwiLFxuKTtcblxuZXhwb3J0IGNvbnN0IGN3RXJyb3JDbGFzcyA9IGNuKFwiY3ctZXJyb3IgbS0wXCIsIGVycm9yU3RhdGVDbGFzc05hbWUpO1xuXG5leHBvcnQgY29uc3QgY3dOb3RpY2VDbGFzcyA9XG4gIFwiY3ctbm90aWNlIG0tMCByb3VuZGVkLVs5cHhdIGJnLXByaW1hcnktc29mdCBweC0zLjUgcHktMyB0ZXh0LVsxMnB4XSBsZWFkaW5nLXJlbGF4ZWQgdGV4dC1wcmltYXJ5XCI7XG5cbmV4cG9ydCBjb25zdCBjd0ZpbmVwcmludENsYXNzID1cbiAgXCJjdy1maW5lcHJpbnQgbS0wIHRleHQtWzExcHhdIGxlYWRpbmctcmVsYXhlZCB0ZXh0LW11dGVkLWZvcmVncm91bmRcIjtcblxuZXhwb3J0IGNvbnN0IGN3TXV0ZWRDbGFzcyA9XG4gIFwicnVraC1tdXRlZCBtLTAgdGV4dC1bMTFweF0gbGVhZGluZy1yZWxheGVkIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiO1xuXG5leHBvcnQgY29uc3QgY3dGaWVsZExhYmVsQ2xhc3MgPVxuICBcImdyaWQgZ2FwLTIgdGV4dC1bMTJweF0gZm9udC1zZW1pYm9sZCB0ZXh0LWZvcmVncm91bmRcIjtcblxuZXhwb3J0IGNvbnN0IGN3SW5wdXRDbGFzcyA9IGlucHV0Q2xhc3NOYW1lO1xuXG5leHBvcnQgY29uc3QgY3dUZXh0YXJlYUNsYXNzID0gY24oaW5wdXRDbGFzc05hbWUsIFwibWluLWgtWzgwcHhdIHJlc2l6ZS15XCIpO1xuXG5leHBvcnQgY29uc3QgY3dDYXJkQ2xhc3MgPVxuICBcImN3LWNhcmQgcm91bmRlZC0yeGwgYm9yZGVyIGJvcmRlci1ib3JkZXIgYmctY2FyZCBwLTYgdGV4dC1mb3JlZ3JvdW5kIHNoYWRvdy1zbSBtYXgtWzkwMHB4XTpwLTVcIjtcblxuZXhwb3J0IGNvbnN0IGN3Q29tcG9zZUNsYXNzID1cbiAgXCJjdy1jb21wb3NlIG1pbi13LTAgcm91bmRlZC0yeGwgYm9yZGVyIGJvcmRlci1ib3JkZXIgYmctY2FyZCBwLTYgdGV4dC1mb3JlZ3JvdW5kIHNoYWRvdy1zbSBtYXgtWzkwMHB4XTpwLTVcIjtcblxuZXhwb3J0IGNvbnN0IGN3QWdlbnRSdW5DbGFzcyA9XG4gIFwiY3ctYWdlbnQtcnVuIHJvdW5kZWQtWzE0cHhdIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcC01IHRleHQtZm9yZWdyb3VuZCBzaGFkb3ctc20gbWF4LVs2ODBweF06cC00XCI7XG5cbmV4cG9ydCBjb25zdCBjd0VtcHR5Q2xhc3MgPVxuICBcImN3LWVtcHR5IGZsZXggbWluLWgtWzM0MHB4XSBmbGV4LWNvbCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgcm91bmRlZC0yeGwgYm9yZGVyIGJvcmRlci1ib3JkZXIgYmctY2FyZCBwLTggdGV4dC1jZW50ZXIgbWF4LVs2ODBweF06bWluLWgtWzI2MHB4XSBtYXgtWzY4MHB4XTpwLTZcIjtcblxuZXhwb3J0IGNvbnN0IGN3TGF5b3V0Q2xhc3MgPVxuICBcImN3LWxheW91dCBncmlkIGdyaWQtY29scy1bbWlubWF4KDI4MHB4LC45ZnIpX21pbm1heCgwLDEuMjVmcildIGl0ZW1zLXN0YXJ0IGdhcC01IG1heC1bNjgwcHhdOmdyaWQtY29scy0xXCI7XG5cbmV4cG9ydCBjb25zdCBjd0ZpZWxkc2V0Q2xhc3MgPVxuICBcImN3LWFnZW50LWZpbGVzIG0tMCBncmlkIGdhcC0yIHJvdW5kZWQtWzEwcHhdIGJvcmRlciBib3JkZXItYm9yZGVyIHAtMyB0ZXh0LVsxMnB4XSB0ZXh0LWZvcmVncm91bmRcIjtcblxuZXhwb3J0IGNvbnN0IGN3QWN0aW9uRGV0YWlsc0NsYXNzID1cbiAgXCJjdy1hY3Rpb24tZGV0YWlscyBtLTAgZ3JpZCBncmlkLWNvbHMtWzk1cHhfbWlubWF4KDAsMWZyKV0gZ2FwLXgtNCBnYXAteS0yLjUgdGV4dC1bMTJweF0gbGVhZGluZy1yZWxheGVkIG1heC1bNjgwcHhdOmdyaWQtY29scy1bNzVweF9taW5tYXgoMCwxZnIpXVwiO1xuXG5leHBvcnQgY29uc3QgY3dEZXNpZ25lZFBhZ2VDbGFzcyA9XG4gIFwicnVraC1kZXNpZ25lZC1wYWdlIG14LWF1dG8gdy1mdWxsIG1heC13LVsxMjQwcHhdIHB4LVs1MHB4XSBweS1bNDJweF0gdGV4dC1mb3JlZ3JvdW5kIG1heC1bOTAwcHhdOnB4LTUgbWF4LVs5MDBweF06cHktNlwiO1xuXG5leHBvcnQgY29uc3QgY3dQYWdlSGVhZGluZ0NsYXNzID1cbiAgXCJydWtoLXBhZ2UtaGVhZGluZyBtYi04IGZsZXggaXRlbXMtc3RhcnQganVzdGlmeS1iZXR3ZWVuIGdhcC01IG1heC1bOTAwcHhdOm1iLTYgbWF4LVs5MDBweF06ZmxleC1jb2wgbWF4LVs5MDBweF06Z2FwLTRcIjtcblxuZXhwb3J0IGNvbnN0IGN3UHJvamVjdENhcmRDbGFzcyA9XG4gIFwicnVraC1wcm9qZWN0LWNhcmQgZmxleCBtaW4tdy0wIG1pbi1oLVsxMzJweF0gZmxleC1jb2wgaXRlbXMtc3RhcnQgcm91bmRlZC1bMTRweF0gYm9yZGVyIGJvcmRlci1ib3JkZXIgYmctY2FyZCBwLTQgdGV4dC1sZWZ0IHRleHQtZm9yZWdyb3VuZCBjdXJzb3ItcG9pbnRlciB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi0xNTAgaG92ZXI6LXRyYW5zbGF0ZS15LTAuNSBob3Zlcjpib3JkZXItYm9yZGVyLXN0cm9uZyBob3ZlcjpiZy1zdXJmYWNlLXJhaXNlZFwiO1xuXG5leHBvcnQgY29uc3QgY3dIaXN0b3J5TGlzdENsYXNzID1cbiAgXCJtLTAgbGlzdC1ub25lIG92ZXJmbG93LWhpZGRlbiByb3VuZGVkLVsxMHB4XSBib3JkZXIgYm9yZGVyLWJvcmRlciBwLTBcIjtcblxuZXhwb3J0IGNvbnN0IGN3SGlzdG9yeUl0ZW1CdG5DbGFzcyA9XG4gIFwiZmxleCB3LWZ1bGwgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBnYXAtNSBib3JkZXItMCBiZy1zdXJmYWNlLXJhaXNlZCBwLTQgdGV4dC1sZWZ0IGN1cnNvci1wb2ludGVyIGhvdmVyOmJnLW11dGVkIGFyaWEtW3ByZXNzZWQ9dHJ1ZV06YmctcHJpbWFyeS1zb2Z0XCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBjd1N0YXR1c0NsYXNzKHN0YXRlPzogc3RyaW5nKTogc3RyaW5nIHtcbiAgcmV0dXJuIGNuKFwiY3ctc3RhdHVzXCIsIHN0YXR1c0JhZGdlQ2xhc3Moc3RhdGUpKTtcbn1cblxuZXhwb3J0IGNvbnN0IGZseUNvZGVCdG5DbGFzcyA9XG4gIFwiaW5saW5lLWZsZXggbWluLWgtWzMwcHhdIGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciByb3VuZGVkLWxnIGJvcmRlciBib3JkZXItY29kZS1ib3JkZXIgYmctY29kZS1wYW5lbCBweC0yLjUgcHktMS41IHRleHQtWzExcHhdIGZvbnQtc2VtaWJvbGQgdGV4dC1jb2RlLXRleHQgY3Vyc29yLXBvaW50ZXIgdHJhbnNpdGlvbi1jb2xvcnMgaG92ZXI6YmctY29kZS1zdXJmYWNlIGRpc2FibGVkOm9wYWNpdHktNDUgZGlzYWJsZWQ6Y3Vyc29yLW5vdC1hbGxvd2VkXCI7XG5cbmV4cG9ydCBjb25zdCBmbHlUb3BCdG5DbGFzcyA9XG4gIFwiaW5saW5lLWZsZXggbWluLWgtWzMycHhdIHNocmluay0wIGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciByb3VuZGVkLWxnIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcHgtMi41IHRleHQtWzEwcHhdIGZvbnQtc2VtaWJvbGQgdGV4dC1mb3JlZ3JvdW5kIGN1cnNvci1wb2ludGVyIHRyYW5zaXRpb24tY29sb3JzIGhvdmVyOmJnLW11dGVkIGRpc2FibGVkOm9wYWNpdHktNDUgZGlzYWJsZWQ6Y3Vyc29yLW5vdC1hbGxvd2VkXCI7XG4iLCAiaW1wb3J0IHsgY3dGaWVsZExhYmVsQ2xhc3MsIGN3SW5wdXRDbGFzcyB9IGZyb20gXCIuL3VpQ2xhc3Nlc1wiO1xuXG5leHBvcnQgY29uc3Qgb3V0cHV0TGFuZ3VhZ2VzID0gW1xuICBbXCJhdXRvXCIsIFwiU2FtZSBhcyBzb3VyY2VcIl0sXG4gIFtcImVuXCIsIFwiRW5nbGlzaFwiXSxcbiAgW1wiYm5cIiwgXCJcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkUgXHUwMEI3IEJhbmdsYVwiXSxcbiAgW1wiaGlcIiwgXCJcdTA5MzlcdTA5M0ZcdTA5MjhcdTA5NERcdTA5MjZcdTA5NDAgXHUwMEI3IEhpbmRpXCJdLFxuICBbXCJhclwiLCBcIlx1MDYyN1x1MDY0NFx1MDYzOVx1MDYzMVx1MDYyOFx1MDY0QVx1MDYyOSBcdTAwQjcgQXJhYmljXCJdLFxuICBbXCJlc1wiLCBcIkVzcGFcdTAwRjFvbCBcdTAwQjcgU3BhbmlzaFwiXSxcbiAgW1wiZnJcIiwgXCJGcmFuXHUwMEU3YWlzIFx1MDBCNyBGcmVuY2hcIl0sXG4gIFtcImRlXCIsIFwiRGV1dHNjaCBcdTAwQjcgR2VybWFuXCJdLFxuICBbXCJwdFwiLCBcIlBvcnR1Z3VcdTAwRUFzIFx1MDBCNyBQb3J0dWd1ZXNlXCJdLFxuICBbXCJ1clwiLCBcIlx1MDYyN1x1MDYzMVx1MDYyRlx1MDY0OCBcdTAwQjcgVXJkdVwiXSxcbiAgW1wiemhcIiwgXCJcdTRFMkRcdTY1ODcgXHUwMEI3IENoaW5lc2VcIl0sXG4gIFtcImphXCIsIFwiXHU2NUU1XHU2NzJDXHU4QTlFIFx1MDBCNyBKYXBhbmVzZVwiXSxcbiAgW1wia29cIiwgXCJcdUQ1NUNcdUFENkRcdUM1QjQgXHUwMEI3IEtvcmVhblwiXSxcbiAgW1wiaXRcIiwgXCJJdGFsaWFubyBcdTAwQjcgSXRhbGlhblwiXSxcbiAgW1wicnVcIiwgXCJcdTA0MjBcdTA0NDNcdTA0NDFcdTA0NDFcdTA0M0FcdTA0MzhcdTA0MzkgXHUwMEI3IFJ1c3NpYW5cIl0sXG4gIFtcImlkXCIsIFwiQmFoYXNhIEluZG9uZXNpYVwiXSxcbiAgW1widHJcIiwgXCJUXHUwMEZDcmtcdTAwRTdlIFx1MDBCNyBUdXJraXNoXCJdLFxuICBbXCJ2aVwiLCBcIlRpXHUxRUJGbmcgVmlcdTFFQzd0IFx1MDBCNyBWaWV0bmFtZXNlXCJdLFxuICBbXCJ0YVwiLCBcIlx1MEJBNFx1MEJBRVx1MEJCRlx1MEJCNFx1MEJDRCBcdTAwQjcgVGFtaWxcIl0sXG4gIFtcInRlXCIsIFwiXHUwQzI0XHUwQzQ2XHUwQzMyXHUwQzQxXHUwQzE3XHUwQzQxIFx1MDBCNyBUZWx1Z3VcIl0sXG4gIFtcIm1yXCIsIFwiXHUwOTJFXHUwOTMwXHUwOTNFXHUwOTIwXHUwOTQwIFx1MDBCNyBNYXJhdGhpXCJdLFxuICBbXCJuZVwiLCBcIlx1MDkyOFx1MDk0N1x1MDkyQVx1MDkzRVx1MDkzMlx1MDk0MCBcdTAwQjcgTmVwYWxpXCJdLFxuICBbXCJmYVwiLCBcIlx1MDY0MVx1MDYyN1x1MDYzMVx1MDYzM1x1MDZDQyBcdTAwQjcgUGVyc2lhblwiXSxcbiAgW1wiaGVcIiwgXCJcdTA1RTJcdTA1RDFcdTA1RThcdTA1RDlcdTA1RUEgXHUwMEI3IEhlYnJld1wiXSxcbiAgW1widGhcIiwgXCJcdTBFNDRcdTBFMTdcdTBFMjIgXHUwMEI3IFRoYWlcIl0sXG4gIFtcIm1zXCIsIFwiQmFoYXNhIE1lbGF5dVwiXSxcbiAgW1wibmxcIiwgXCJOZWRlcmxhbmRzIFx1MDBCNyBEdXRjaFwiXSxcbiAgW1wicGxcIiwgXCJQb2xza2kgXHUwMEI3IFBvbGlzaFwiXSxcbiAgW1widWtcIiwgXCJcdTA0MjNcdTA0M0FcdTA0NDBcdTA0MzBcdTA0NTdcdTA0M0RcdTA0NDFcdTA0NENcdTA0M0FcdTA0MzAgXHUwMEI3IFVrcmFpbmlhblwiXSxcbiAgW1wic3ZcIiwgXCJTdmVuc2thIFx1MDBCNyBTd2VkaXNoXCJdLFxuICBbXCJzd1wiLCBcIktpc3dhaGlsaSBcdTAwQjcgU3dhaGlsaVwiXSxcbiAgW1wiZmlsXCIsIFwiRmlsaXBpbm9cIl0sXG5dO1xuXG5jb25zdCBjdXN0b21MYW5ndWFnZVBhdHRlcm4gPSBcIltBLVphLXpdezIsM30oLVtBLVphLXowLTldezIsOH0pKlwiO1xuY29uc3QgY3VzdG9tTGFuZ3VhZ2VUYWcgPSBuZXcgUmVnRXhwKGBeJHtjdXN0b21MYW5ndWFnZVBhdHRlcm59JGApO1xuXG5leHBvcnQgZnVuY3Rpb24gdmFsaWRDdXN0b21MYW5ndWFnZVRhZyh0YWc6IHN0cmluZykge1xuICByZXR1cm4gdGFnLmxlbmd0aCA8PSAzNSAmJiBjdXN0b21MYW5ndWFnZVRhZy50ZXN0KHRhZyk7XG59XG5cbnR5cGUgUHJvcHMgPSB7XG4gIGNob2ljZTogc3RyaW5nO1xuICBjdXN0b21UYWc6IHN0cmluZztcbiAgb25DaG9pY2U6ICh2YWx1ZTogc3RyaW5nKSA9PiB2b2lkO1xuICBvbkN1c3RvbVRhZzogKHZhbHVlOiBzdHJpbmcpID0+IHZvaWQ7XG4gIGRpc2FibGVkPzogYm9vbGVhbjtcbn07XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIE91dHB1dExhbmd1YWdlUGlja2VyKHtcbiAgY2hvaWNlLFxuICBjdXN0b21UYWcsXG4gIG9uQ2hvaWNlLFxuICBvbkN1c3RvbVRhZyxcbiAgZGlzYWJsZWQsXG59OiBQcm9wcykge1xuICByZXR1cm4gKFxuICAgIDw+XG4gICAgICA8bGFiZWwgY2xhc3NOYW1lPXtjd0ZpZWxkTGFiZWxDbGFzc30+XG4gICAgICAgIE91dHB1dCBsYW5ndWFnZVxuICAgICAgICA8c2VsZWN0XG4gICAgICAgICAgY2xhc3NOYW1lPXtjd0lucHV0Q2xhc3N9XG4gICAgICAgICAgdmFsdWU9e2Nob2ljZX1cbiAgICAgICAgICBkaXNhYmxlZD17ZGlzYWJsZWR9XG4gICAgICAgICAgb25DaGFuZ2U9eyhldmVudCkgPT4gb25DaG9pY2UoZXZlbnQudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgPlxuICAgICAgICAgIHtvdXRwdXRMYW5ndWFnZXMubWFwKChbY29kZSwgbGFiZWxdKSA9PiAoXG4gICAgICAgICAgICA8b3B0aW9uIGtleT17Y29kZX0gdmFsdWU9e2NvZGV9PlxuICAgICAgICAgICAgICB7bGFiZWx9XG4gICAgICAgICAgICA8L29wdGlvbj5cbiAgICAgICAgICApKX1cbiAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiY3VzdG9tXCI+QW5vdGhlciBsYW5ndWFnZTwvb3B0aW9uPlxuICAgICAgICA8L3NlbGVjdD5cbiAgICAgIDwvbGFiZWw+XG4gICAgICB7Y2hvaWNlID09PSBcImN1c3RvbVwiICYmIChcbiAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT17Y3dGaWVsZExhYmVsQ2xhc3N9PlxuICAgICAgICAgIExhbmd1YWdlIGNvZGVcbiAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dJbnB1dENsYXNzfVxuICAgICAgICAgICAgdmFsdWU9e2N1c3RvbVRhZ31cbiAgICAgICAgICAgIGRpc2FibGVkPXtkaXNhYmxlZH1cbiAgICAgICAgICAgIG9uQ2hhbmdlPXsoZXZlbnQpID0+IG9uQ3VzdG9tVGFnKGV2ZW50LnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICBwbGFjZWhvbGRlcj1cIkZvciBleGFtcGxlLCBlbi1HQiBvciBzaVwiXG4gICAgICAgICAgICBwYXR0ZXJuPXtjdXN0b21MYW5ndWFnZVBhdHRlcm59XG4gICAgICAgICAgICBtYXhMZW5ndGg9ezM1fVxuICAgICAgICAgICAgcmVxdWlyZWRcbiAgICAgICAgICAvPlxuICAgICAgICA8L2xhYmVsPlxuICAgICAgKX1cbiAgICA8Lz5cbiAgKTtcbn1cbiIsICJpbXBvcnQgdHlwZSB7XG4gIEFnZW50Tm90aWZpY2F0aW9uLFxuICBCcm93c2VyUHVzaENvbmZpZyxcbiAgTm90aWZpY2F0aW9uRGlnZXN0LFxuICBOb3RpZmljYXRpb25QcmVmZXJlbmNlcyxcbn0gZnJvbSBcIkBydWtoL2Nvd29ya2VyLWNsaWVudFwiO1xuaW1wb3J0IHsgQnV0dG9uIH0gZnJvbSBcIkBydWtoL2Rlc2lnbi1zeXN0ZW1cIjtcbmltcG9ydCB7XG4gIGN3QWdlbnRSdW5DbGFzcyxcbiAgY3dGaW5lcHJpbnRDbGFzcyxcbiAgY3dIaXN0b3J5SXRlbUJ0bkNsYXNzLFxuICBjd0hpc3RvcnlMaXN0Q2xhc3MsXG4gIGN3U2Vjb25kYXJ5QnRuQ2xhc3MsXG4gIGN3VGV4dEJ0bkNsYXNzLFxufSBmcm9tIFwiLi4vLi4vdWlDbGFzc2VzXCI7XG5leHBvcnQgZnVuY3Rpb24gQXV0b21hdGlvbk5vdGlmaWNhdGlvbnMoe1xuICBub3RpZmljYXRpb25QcmVmZXJlbmNlcyxcbiAgYnJvd3NlclB1c2hEZXZpY2VBY3RpdmUsXG4gIGJyb3dzZXJQdXNoQ29uZmlnLFxuICBidXN5LFxuICBzYXZlTm90aWZpY2F0aW9uUHJlZmVyZW5jZSxcbiAgc2V0QnJvd3NlclB1c2gsXG4gIGdyb3VwTm90aWNlcyxcbiAgc2V0R3JvdXBOb3RpY2VzLFxuICBkaWdlc3RzLFxuICBub3RpZmljYXRpb25zLFxuICBtYXJrUmVhZCxcbiAgbWFya0RpZ2VzdFJlYWQsXG59OiB7XG4gIG5vdGlmaWNhdGlvblByZWZlcmVuY2VzOiBOb3RpZmljYXRpb25QcmVmZXJlbmNlcyB8IG51bGw7XG4gIGJyb3dzZXJQdXNoRGV2aWNlQWN0aXZlOiBib29sZWFuO1xuICBicm93c2VyUHVzaENvbmZpZzogQnJvd3NlclB1c2hDb25maWcgfCBudWxsO1xuICBidXN5OiBzdHJpbmc7XG4gIHNhdmVOb3RpZmljYXRpb25QcmVmZXJlbmNlKHZhbHVlOiBOb3RpZmljYXRpb25QcmVmZXJlbmNlcyk6IFByb21pc2U8dm9pZD47XG4gIHNldEJyb3dzZXJQdXNoKGVuYWJsZWQ6IGJvb2xlYW4pOiBQcm9taXNlPHZvaWQ+O1xuICBncm91cE5vdGljZXM6IGJvb2xlYW47XG4gIHNldEdyb3VwTm90aWNlcyhlbmFibGVkOiBib29sZWFuKTogdm9pZDtcbiAgZGlnZXN0czogTm90aWZpY2F0aW9uRGlnZXN0W107XG4gIG5vdGlmaWNhdGlvbnM6IEFnZW50Tm90aWZpY2F0aW9uW107XG4gIG1hcmtSZWFkKGl0ZW06IEFnZW50Tm90aWZpY2F0aW9uLCBkaWdlc3RJZD86IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG1hcmtEaWdlc3RSZWFkKGl0ZW06IE5vdGlmaWNhdGlvbkRpZ2VzdCk6IFByb21pc2U8dm9pZD47XG59KSB7XG4gIHJldHVybiAoXG4gICAgPD5cbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3ctaGlzdG9yeS10aXRsZSBnYXAtMyBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW5cIj5cbiAgICAgICAgPGgyIGNsYXNzTmFtZT1cIm0tMCBmb250LXNlbWlib2xkIHRleHQtWzE0cHhdIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgIE5vdGlmaWNhdGlvbnNcbiAgICAgICAgPC9oMj5cbiAgICAgIDwvZGl2PlxuICAgICAge25vdGlmaWNhdGlvblByZWZlcmVuY2VzICYmIChcbiAgICAgICAgPGRpdiBjbGFzc05hbWU9e2Ake2N3QWdlbnRSdW5DbGFzc30gZ2FwLTIuNSBncmlkYH0+XG4gICAgICAgICAgPHN0cm9uZyBjbGFzc05hbWU9XCJ0ZXh0LVsxM3B4XSB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgIEluLWFwcCBub3RpZmljYXRpb24gY29udHJvbHNcbiAgICAgICAgICA8L3N0cm9uZz5cbiAgICAgICAgICA8bGFiZWwgY2xhc3NOYW1lPVwiZ2FwLTIgZmxleCBpdGVtcy1zdGFydCB0ZXh0LVsxMnB4XSB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICBjbGFzc05hbWU9XCJtdC0wLjVcIlxuICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICBjaGVja2VkPXtub3RpZmljYXRpb25QcmVmZXJlbmNlcy5pbl9hcHBfZW5hYmxlZH1cbiAgICAgICAgICAgICAgZGlzYWJsZWQ9e0Jvb2xlYW4oYnVzeSl9XG4gICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZXZlbnQpID0+XG4gICAgICAgICAgICAgICAgc2F2ZU5vdGlmaWNhdGlvblByZWZlcmVuY2Uoe1xuICAgICAgICAgICAgICAgICAgLi4ubm90aWZpY2F0aW9uUHJlZmVyZW5jZXMsXG4gICAgICAgICAgICAgICAgICBpbl9hcHBfZW5hYmxlZDogZXZlbnQudGFyZ2V0LmNoZWNrZWQsXG4gICAgICAgICAgICAgICAgICBicm93c2VyX3B1c2hfZW5hYmxlZDogZXZlbnQudGFyZ2V0LmNoZWNrZWRcbiAgICAgICAgICAgICAgICAgICAgPyBub3RpZmljYXRpb25QcmVmZXJlbmNlcy5icm93c2VyX3B1c2hfZW5hYmxlZFxuICAgICAgICAgICAgICAgICAgICA6IGZhbHNlLFxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8+e1wiIFwifVxuICAgICAgICAgICAgU2hvdyBwZXJzb25hbC1hZ2VudCBub3RpZmljYXRpb25zIGluIFNodWRkaG9cbiAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgIDxsYWJlbCBjbGFzc05hbWU9XCJnYXAtMiBmbGV4IGl0ZW1zLXN0YXJ0IHRleHQtWzEycHhdIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cIm10LTAuNVwiXG4gICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXG4gICAgICAgICAgICAgIGNoZWNrZWQ9e25vdGlmaWNhdGlvblByZWZlcmVuY2VzLmF1dG9tYXRpb25fdXBkYXRlc19lbmFibGVkfVxuICAgICAgICAgICAgICBkaXNhYmxlZD17XG4gICAgICAgICAgICAgICAgQm9vbGVhbihidXN5KSB8fCAhbm90aWZpY2F0aW9uUHJlZmVyZW5jZXMuaW5fYXBwX2VuYWJsZWRcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PlxuICAgICAgICAgICAgICAgIHNhdmVOb3RpZmljYXRpb25QcmVmZXJlbmNlKHtcbiAgICAgICAgICAgICAgICAgIC4uLm5vdGlmaWNhdGlvblByZWZlcmVuY2VzLFxuICAgICAgICAgICAgICAgICAgYXV0b21hdGlvbl91cGRhdGVzX2VuYWJsZWQ6IGV2ZW50LnRhcmdldC5jaGVja2VkLFxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8+e1wiIFwifVxuICAgICAgICAgICAgU2NoZWR1bGVkLXdvcmsgdXBkYXRlc1xuICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT1cImdhcC0yIGZsZXggaXRlbXMtc3RhcnQgdGV4dC1bMTJweF0gdGV4dC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgY2xhc3NOYW1lPVwibXQtMC41XCJcbiAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgY2hlY2tlZD17XG4gICAgICAgICAgICAgICAgbm90aWZpY2F0aW9uUHJlZmVyZW5jZXMuYnJvd3Nlcl9wdXNoX2VuYWJsZWQgJiZcbiAgICAgICAgICAgICAgICBicm93c2VyUHVzaERldmljZUFjdGl2ZVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGRpc2FibGVkPXtcbiAgICAgICAgICAgICAgICBCb29sZWFuKGJ1c3kpIHx8XG4gICAgICAgICAgICAgICAgIW5vdGlmaWNhdGlvblByZWZlcmVuY2VzLmluX2FwcF9lbmFibGVkIHx8XG4gICAgICAgICAgICAgICAgKCFicm93c2VyUHVzaENvbmZpZz8uZW5hYmxlZCAmJiAhYnJvd3NlclB1c2hEZXZpY2VBY3RpdmUpXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgb25DaGFuZ2U9eyhldmVudCkgPT4gc2V0QnJvd3NlclB1c2goZXZlbnQudGFyZ2V0LmNoZWNrZWQpfVxuICAgICAgICAgICAgLz57XCIgXCJ9XG4gICAgICAgICAgICBCcm93c2VyIG5vdGlmaWNhdGlvbnMgb24gdGhpcyBhY2NvdW50IGFuZCBkZXZpY2VcbiAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgIHshYnJvd3NlclB1c2hDb25maWc/LmVuYWJsZWQgJiYgKFxuICAgICAgICAgICAgPHAgY2xhc3NOYW1lPXtjd0ZpbmVwcmludENsYXNzfT5cbiAgICAgICAgICAgICAgQnJvd3NlciBQdXNoIGRlbGl2ZXJ5IGlzIGN1cnJlbnRseSBkaXNhYmxlZCBieSBkZXBsb3ltZW50IHBvbGljeS5cbiAgICAgICAgICAgICAgRXhpc3RpbmcgY29uc2VudCBjYW4gc3RpbGwgYmUgcmV2b2tlZC5cbiAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICApfVxuICAgICAgICAgIHtub3RpZmljYXRpb25QcmVmZXJlbmNlcy5icm93c2VyX3B1c2hfZW5hYmxlZCAmJlxuICAgICAgICAgICAgIWJyb3dzZXJQdXNoQ29uZmlnPy5lbmFibGVkICYmXG4gICAgICAgICAgICAhYnJvd3NlclB1c2hEZXZpY2VBY3RpdmUgJiYgKFxuICAgICAgICAgICAgICA8QnV0dG9uXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtjd1RleHRCdG5DbGFzc31cbiAgICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgICBkaXNhYmxlZD17Qm9vbGVhbihidXN5KX1cbiAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PlxuICAgICAgICAgICAgICAgICAgc2F2ZU5vdGlmaWNhdGlvblByZWZlcmVuY2Uoe1xuICAgICAgICAgICAgICAgICAgICAuLi5ub3RpZmljYXRpb25QcmVmZXJlbmNlcyxcbiAgICAgICAgICAgICAgICAgICAgYnJvd3Nlcl9wdXNoX2VuYWJsZWQ6IGZhbHNlLFxuICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICBUdXJuIG9mZiBCcm93c2VyIFB1c2ggZm9yIHRoaXMgYWNjb3VudFxuICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgICl9XG4gICAgICAgICAge25vdGlmaWNhdGlvblByZWZlcmVuY2VzLmJyb3dzZXJfcHVzaF9lbmFibGVkICYmXG4gICAgICAgICAgICBicm93c2VyUHVzaENvbmZpZz8uZW5hYmxlZCAmJlxuICAgICAgICAgICAgIWJyb3dzZXJQdXNoRGV2aWNlQWN0aXZlICYmIChcbiAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPXtjd0ZpbmVwcmludENsYXNzfT5cbiAgICAgICAgICAgICAgICBCcm93c2VyIFB1c2ggaXMgYWxsb3dlZCBmb3IgdGhpcyBhY2NvdW50LCBidXQgdGhpcyBicm93c2VyIGlzXG4gICAgICAgICAgICAgICAgbm90IHJlZ2lzdGVyZWQgeWV0LiBFbmFibGUgdGhlIGNoZWNrYm94IHRvIGFkZCB0aGlzIGRldmljZS5cbiAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgKX1cbiAgICAgICAgICA8cCBjbGFzc05hbWU9e2N3RmluZXByaW50Q2xhc3N9PlxuICAgICAgICAgICAgQnJvd3NlciBQdXNoIHJlcXVpcmVzIHNlcGFyYXRlIGFjY291bnQgY29uc2VudCBwbHVzIGJyb3dzZXJcbiAgICAgICAgICAgIHBlcm1pc3Npb24uIFB1c2ggbWVzc2FnZXMgdXNlIGdlbmVyaWMgdGV4dDsgb3BlbiBTaHVkZGhvIHRvIHJldmlld1xuICAgICAgICAgICAgdGhlIGFjdHVhbCBub3RpY2UuIFR1cm5pbmcgbm90aWZpY2F0aW9ucyBvZmYgbmV2ZXIgcGF1c2VzIGdvYWxzIG9yXG4gICAgICAgICAgICBhdXRvbWF0aW9ucy5cbiAgICAgICAgICA8L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgKX1cbiAgICAgIDxsYWJlbCBjbGFzc05hbWU9XCJjdy1kaWdlc3QtdG9nZ2xlIGdhcC0yIGZsZXggaXRlbXMtY2VudGVyIHRleHQtWzEycHhdIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICA8aW5wdXRcbiAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgIGNoZWNrZWQ9e2dyb3VwTm90aWNlc31cbiAgICAgICAgICBvbkNoYW5nZT17KGV2ZW50KSA9PiBzZXRHcm91cE5vdGljZXMoZXZlbnQudGFyZ2V0LmNoZWNrZWQpfVxuICAgICAgICAvPntcIiBcIn1cbiAgICAgICAgR3JvdXAgc3VnZ2VzdGlvbiBub3RpY2VzIGludG8gZGlnZXN0c1xuICAgICAgPC9sYWJlbD5cbiAgICAgIDxwIGNsYXNzTmFtZT17Y3dGaW5lcHJpbnRDbGFzc30+XG4gICAgICAgIEdyb3VwcyBjb250YWluIHVwIHRvIHRlbiBkZWxpdmVyZWQgbm90aWNlcyBmcm9tIHRoZSBzYW1lIHNpeC1ob3VyXG4gICAgICAgIHBlcmlvZC4gRXhwYW5kIGEgZ3JvdXAgdG8gcmV2aWV3IGVhY2ggbm90aWNlLlxuICAgICAgPC9wPlxuICAgICAge2dyb3VwTm90aWNlcyA/IChcbiAgICAgICAgZGlnZXN0cy5sZW5ndGggPT09IDAgPyAoXG4gICAgICAgICAgPHAgY2xhc3NOYW1lPXtjd0ZpbmVwcmludENsYXNzfT5cbiAgICAgICAgICAgIE5vIGF2YWlsYWJsZSBkaWdlc3RzLiBOb3RpY2VzIG1heSBoYXZlIGV4cGlyZWQgb3IgdGhlaXIgc291cmNlXG4gICAgICAgICAgICBhY2Nlc3MgbWF5IGhhdmUgY2hhbmdlZC5cbiAgICAgICAgICA8L3A+XG4gICAgICAgICkgOiAoXG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJjdy1oaXN0b3J5XCI+XG4gICAgICAgICAgICA8dWwgY2xhc3NOYW1lPXtjd0hpc3RvcnlMaXN0Q2xhc3N9PlxuICAgICAgICAgICAgICB7ZGlnZXN0cy5tYXAoKGl0ZW0pID0+IChcbiAgICAgICAgICAgICAgICA8bGlcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cInAtMyBib3JkZXItYiBib3JkZXItYm9yZGVyIGxhc3Q6Ym9yZGVyLWItMFwiXG4gICAgICAgICAgICAgICAgICBrZXk9e2l0ZW0uaWR9XG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2Ake2N3QWdlbnRSdW5DbGFzc30gY3ctbm90aWZpY2F0aW9uLWRpZ2VzdCBnYXAtMi41IHAtMSBncmlkIGJvcmRlci0wIHNoYWRvdy1ub25lYH1cbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgPGRldGFpbHM+XG4gICAgICAgICAgICAgICAgICAgICAgPHN1bW1hcnkgY2xhc3NOYW1lPVwiZ2FwLTIgZmxleCBjdXJzb3ItcG9pbnRlciBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIHRleHQtWzEzcHhdXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8c3Ryb25nPntpdGVtLnRpdGxlfTwvc3Ryb25nPlxuICAgICAgICAgICAgICAgICAgICAgICAgPHNtYWxsIGNsYXNzTmFtZT1cInRleHQtWzExcHhdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICB7aXRlbS51bnJlYWRfY291bnR9IHVucmVhZCBcdTAwQjd7XCIgXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHtuZXcgRGF0ZShpdGVtLmxhdGVzdF9hdCkudG9Mb2NhbGVTdHJpbmcoKX1cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvc21hbGw+XG4gICAgICAgICAgICAgICAgICAgICAgPC9zdW1tYXJ5PlxuICAgICAgICAgICAgICAgICAgICAgIDx1bCBjbGFzc05hbWU9XCJjdy1kaWdlc3QtbWVtYmVycyBtLTAgbXQtMi41IGdhcC0yIHAtMCBncmlkIGxpc3Qtbm9uZVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAge2l0ZW0ubm90aWZpY2F0aW9ucy5tYXAoKG1lbWJlcikgPT4gKFxuICAgICAgICAgICAgICAgICAgICAgICAgICA8bGlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJnYXAtMSBwLTIuNSBncmlkIHJvdW5kZWQtbGcgYm9yZGVyIGJvcmRlci1ib3JkZXIgYmctc3VyZmFjZS1yYWlzZWQgdGV4dC1bMTJweF1cIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGtleT17bWVtYmVyLmlkfVxuICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPHN0cm9uZz57bWVtYmVyLnRpdGxlfTwvc3Ryb25nPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cIm0tMCB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHttZW1iZXIubWVzc2FnZX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPHNtYWxsIGNsYXNzTmFtZT1cInRleHQtWzExcHhdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge25ldyBEYXRlKG1lbWJlci52aXNpYmxlX2F0KS50b0xvY2FsZVN0cmluZygpfSBcdTAwQjd7XCIgXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7bWVtYmVyLnN0YXRlfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvc21hbGw+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAge21lbWJlci5zdGF0ZSAhPT0gXCJyZWFkXCIgJiYgKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPEJ1dHRvblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2N3VGV4dEJ0bkNsYXNzfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNhYmxlZD17Qm9vbGVhbihidXN5KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtYXJrUmVhZChtZW1iZXIsIG1lbWJlci5yZWFkX2RpZ2VzdF9pZClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBNYXJrIGFzIHJlYWRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvQnV0dG9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDwvbGk+XG4gICAgICAgICAgICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgICAgICAgICAgICA8L3VsPlxuICAgICAgICAgICAgICAgICAgICA8L2RldGFpbHM+XG4gICAgICAgICAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2N3U2Vjb25kYXJ5QnRuQ2xhc3N9XG4gICAgICAgICAgICAgICAgICAgICAgZGlzYWJsZWQ9e0Jvb2xlYW4oYnVzeSkgfHwgaXRlbS51bnJlYWRfY291bnQgPT09IDB9XG4gICAgICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gbWFya0RpZ2VzdFJlYWQoaXRlbSl9XG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICB7aXRlbS51bnJlYWRfY291bnQgPT09IDBcbiAgICAgICAgICAgICAgICAgICAgICAgID8gXCJBbGwgcmVhZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICA6IFwiTWFyayBkaWdlc3QgYXMgcmVhZFwifVxuICAgICAgICAgICAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDwvbGk+XG4gICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgPC91bD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgKVxuICAgICAgKSA6IG5vdGlmaWNhdGlvbnMubGVuZ3RoID09PSAwID8gKFxuICAgICAgICA8cCBjbGFzc05hbWU9e2N3RmluZXByaW50Q2xhc3N9PlxuICAgICAgICAgIE5vIGRlbGl2ZXJlZCBpbi1hcHAgbm90aWZpY2F0aW9ucyB5ZXQuXG4gICAgICAgIDwvcD5cbiAgICAgICkgOiAoXG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiY3ctaGlzdG9yeVwiPlxuICAgICAgICAgIDx1bCBjbGFzc05hbWU9e2N3SGlzdG9yeUxpc3RDbGFzc30+XG4gICAgICAgICAgICB7bm90aWZpY2F0aW9ucy5tYXAoKGl0ZW0pID0+IChcbiAgICAgICAgICAgICAgPGxpXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiYm9yZGVyLWIgYm9yZGVyLWJvcmRlciBsYXN0OmJvcmRlci1iLTBcIlxuICAgICAgICAgICAgICAgIGtleT17aXRlbS5pZH1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxCdXR0b25cbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17Y3dIaXN0b3J5SXRlbUJ0bkNsYXNzfVxuICAgICAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgICAgICBkaXNhYmxlZD17Qm9vbGVhbihidXN5KX1cbiAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IG1hcmtSZWFkKGl0ZW0pfVxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwibWluLXctMCBnYXAtMC41IGdyaWRcIj5cbiAgICAgICAgICAgICAgICAgICAgPHN0cm9uZyBjbGFzc05hbWU9XCJ0ZXh0LVsxM3B4XSB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAgICB7aXRlbS50aXRsZX1cbiAgICAgICAgICAgICAgICAgICAgPC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgICAgIDxzbWFsbCBjbGFzc05hbWU9XCJ0ZXh0LVsxMXB4XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAgICB7aXRlbS5tZXNzYWdlfSBcdTAwQjd7XCIgXCJ9XG4gICAgICAgICAgICAgICAgICAgICAge25ldyBEYXRlKGl0ZW0uY3JlYXRlZF9hdCkudG9Mb2NhbGVTdHJpbmcoKX0gXHUwMEI3e1wiIFwifVxuICAgICAgICAgICAgICAgICAgICAgIHtpdGVtLnN0YXRlfVxuICAgICAgICAgICAgICAgICAgICA8L3NtYWxsPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgICAgIDwvbGk+XG4gICAgICAgICAgICApKX1cbiAgICAgICAgICA8L3VsPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICl9XG4gICAgPC8+XG4gICk7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7O0FBQUEsT0FBTyxZQUFZO0FBQ25CLE9BQU8sVUFBVTtBQUVqQjtBQUFBLEVBQ0U7QUFBQSxFQUNBO0FBQUEsT0FHSzs7O0FDUlAsU0FBUyxhQUFBQSxZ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RSxDQUFFOzs7OztNQUt4RCxhQUFhLENBQUM7UUFBRSxhQUFhLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3hELGNBQWMsQ0FBQztRQUFFLGNBQWMsd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLMUQsY0FBYyxDQUFDO1FBQUUsY0FBYyx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUsxRCxhQUFhLENBQUM7UUFBRSxhQUFhLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3hELGFBQWEsQ0FBQztRQUFFLGFBQWEsd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLeEQsYUFBYSxDQUFDO1FBQUUsYUFBYSx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUt4RCxhQUFhLENBQUM7UUFBRSxhQUFhLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3hELFlBQVksQ0FBQztRQUFFLFlBQVksd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLdEQsYUFBYSxDQUFDO1FBQUUsYUFBYSx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUt4RCxhQUFhLENBQUM7UUFBRSxhQUFhLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3hELGFBQWEsQ0FBQztRQUFFLGFBQWEsd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLeEQsYUFBYSxDQUFDO1FBQUUsYUFBYSx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUt4RCxjQUFjLENBQUM7UUFBRSxjQUFjLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BSzFELGNBQWMsQ0FBQztRQUFFLGNBQWMsd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLMUQsYUFBYSxDQUFDO1FBQUUsYUFBYSx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUt4RCxhQUFhLENBQUM7UUFBRSxhQUFhLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3hELGFBQWEsQ0FBQztRQUFFLGFBQWEsd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLeEQsYUFBYSxDQUFDO1FBQUUsYUFBYSx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUt4RCxjQUFjLENBQUM7UUFBRSxNQUFNLENBQUMsU0FBUyxPQUFPLFVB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QVMsQ0FBQyxFQUFFLEtBQUssS0FBSyxTQUFTLENBQUMsRUFBRSxHQUFHO0FBQUEsSUFDNUQ7QUFBQSxJQUNBLEVBQUUsY0FBYyxLQUFLO0FBQUEsRUFDdkI7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogWyJ1c2VFZmZlY3QiLCAidXNlTWVtbyIsICJ1c2VSZWYiLCAidXNlU3RhdGUiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAibWVzc2FnZSIsICJSZWFjdCIsICJyZXN1bHQiLCAiZm9ybWF0RXJyb3JNZXNzYWdlIiwgIlJlYWN0IiwgIlJlYWN0IiwgImRpc2FibGVkIiwgImRpc2FibGVkIiwgIm1lc3NhZ2UiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAic3RhdGVBdHRyaWJ1dGVzTWFwcGluZyIsICJCdXR0b24iLCAiZGlzYWJsZWQiLCAicGFyYW0iLCAiZm9yd2FyZFJlZiIsICJ1cGRhdGUiLCAiQnV0dG9uIiwgImZvcndhcmRSZWYiLCAiZGlzYWJsZWQiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiTGFiZWxhYmxlUHJvdmlkZXIiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiaW52YWxpZCIsICJpbnZhbGlkIiwgImVsZW1lbnQiLCAibWVzc2FnZSIsICJkaXNhYmxlZCIsICJSZWFjdCIsICJpbnZhbGlkIiwgIl9qc3giLCAiRmllbGRSb290SW5uZXIiLCAiZGlzYWJsZWQiLCAiaW52YWxpZCIsICJ2YWxpZCIsICJGaWVsZFJvb3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiRmllbGRMYWJlbCIsICJtZXNzYWdlIiwgIlJlYWN0IiwgIlJlYWN0IiwgIkVNUFRZIiwgInRpbWVzdGFtcCIsICJFTVBUWSIsICJSZWFjdCIsICJtb3VudGVkIiwgIl9qc3giLCAiRmllbGRFcnJvciIsICJtb3VudGVkIiwgImVycm9yIiwgIm1lc3NhZ2UiLCAiUmVhY3QiLCAiRmllbGREZXNjcmlwdGlvbiIsICJSZWFjdCIsICJkaXNhYmxlZCIsICJSZWFjdCIsICJGaWVsZENvbnRyb2wiLCAiZGlzYWJsZWQiLCAidmFsdWUiLCAiUmVhY3QiLCAiX2pzeCIsICJGaWVsZFZhbGlkaXR5IiwgImludmFsaWQiLCAiUmVhY3QiLCAiX2pzeCIsICJGaWVsZEl0ZW0iLCAiZGlzYWJsZWQiLCAiX2pzeCIsICJJbnB1dCIsICJmb3J3YXJkUmVmIiwgImpzeCIsICJJbnB1dCIsICJmb3J3YXJkUmVmIiwgImpzeCIsICJGcmFnbWVudCIsICJqc3giLCAiZGlzYWJsZWQiLCAiRnJhZ21lbnQiLCAianN4IiwgImpzeHMiLCAiQnV0dG9uIiwgIkZyYWdtZW50IiwgImpzeCIsICJqc3hzIiwgImVycm9yIiwgInVzZVN0YXRlIiwgInVzZVJlZiIsICJ1c2VNZW1vIiwgInVzZUVmZmVjdCIsICJjcmVhdGUiLCAicmVnaXN0cmF0aW9uIiwgInN1YnNjcmlwdGlvbiIsICJzYXZlZCIsICJCdXR0b24iLCAianN4IiwgImludmFsaWQiXQp9Cg==
