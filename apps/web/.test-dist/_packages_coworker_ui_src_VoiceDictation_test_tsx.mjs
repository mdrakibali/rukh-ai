// ../../packages/coworker-ui/src/VoiceDictation.test.tsx
import assert from "node:assert/strict";
import test from "node:test";
import { act, create } from "react-test-renderer";

// ../../packages/coworker-ui/src/VoiceDictation.tsx
import { useEffect as useEffect2, useRef as useRef3, useState } from "react";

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
function isHTMLElement(value) {
  if (!hasWindow()) {
    return false;
  }
  return value instanceof HTMLElement || value instanceof getWindow(value).HTMLElement;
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
      const message = messages.join(" ");
      const output = prefix ? `${prefix}: ${message}` : message;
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
    disabled,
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
        if (disabled && focusableWhenDisabled && event.key !== "Tab") {
          event.preventDefault();
        }
      }
    };
    if (!composite) {
      additionalProps.tabIndex = tabIndexProp;
      if (!isNativeButton && disabled) {
        additionalProps.tabIndex = focusableWhenDisabled ? tabIndexProp : -1;
      }
    }
    if (isNativeButton && (focusableWhenDisabled || isFocusableComposite) || !isNativeButton && disabled) {
      additionalProps["aria-disabled"] = disabled;
    }
    if (isNativeButton && (!focusableWhenDisabled || isNonFocusableComposite)) {
      additionalProps.disabled = disabled;
    }
    return additionalProps;
  }, [composite, disabled, focusableWhenDisabled, isFocusableComposite, isNonFocusableComposite, isNativeButton, tabIndexProp]);
  return {
    props
  };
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
    disabled = false,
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
    disabled,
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
          const message = "A component that acts as a button expected a native <button> because the `nativeButton` prop is true. Rendering a non-<button> removes native button semantics, which can impact forms and accessibility. Use a real <button> in the `render` prop, or set `nativeButton` to `false`.";
          error(`${message}${ownerStackMessage}`);
        }
      } else if (isButtonTag) {
        const ownerStackMessage = SafeReact.captureOwnerStack?.() || "";
        const message = "A component that acts as a button expected a non-<button> because the `nativeButton` prop is false. Rendering a <button> keeps native behavior while Base UI applies non-native attributes and handlers, which can add unintended extra attributes (such as `role` or `aria-disabled`). Use a non-<button> in the `render` prop, or set `nativeButton` to `true`.";
        error(`${message}${ownerStackMessage}`);
      }
    }, [isNativeButton]);
  }
  const updateDisabled = React6.useCallback(() => {
    const element = elementRef.current;
    if (!isButtonElement(element)) {
      return;
    }
    if (isCompositeItem && disabled && focusableWhenDisabledProps.disabled === void 0 && element.disabled) {
      element.disabled = false;
    }
  }, [disabled, focusableWhenDisabledProps.disabled, isCompositeItem]);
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
        if (disabled) {
          event.preventDefault();
          return;
        }
        externalOnClick?.(event);
      },
      onMouseDown(event) {
        if (!disabled) {
          externalOnMouseDown?.(event);
        }
      },
      onKeyDown(event) {
        if (disabled) {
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
        if (disabled) {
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
        if (disabled) {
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
  }, [disabled, focusableWhenDisabledProps, isCompositeItem, isNativeButton]);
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
    stateAttributesMapping,
    enabled = true
  } = params;
  const className = enabled ? resolveClassName(classNameProp, state) : void 0;
  const style = enabled ? resolveStyle(styleProp, state) : void 0;
  const stateProps = enabled ? getStateAttributesProps(state, stateAttributesMapping) : EMPTY_OBJECT;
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
    disabled = false,
    focusableWhenDisabled = false,
    nativeButton = true,
    style,
    ...elementProps
  } = componentProps;
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled,
    focusableWhenDisabled,
    native: nativeButton
  });
  const state = {
    disabled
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
  disabled,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx(
    Button,
    {
      ref,
      "data-slot": "button",
      type,
      disabled: Boolean(disabled || loading),
      "aria-busy": loading || void 0,
      className: (state) => cn(
        buttonVariants({ variant, size }),
        typeof className === "function" ? className(state) : className
      ),
      ...props
    }
  );
});

// ../../packages/coworker-ui/src/speech.ts
function hasBrowserSpeechRecognition(host) {
  return Boolean(host?.SpeechRecognition ?? host?.webkitSpeechRecognition);
}
function createBrowserSpeechRecognition(host, language, handlers) {
  const Recognition = host?.SpeechRecognition ?? host?.webkitSpeechRecognition;
  if (!Recognition) return null;
  const recognition = new Recognition();
  recognition.lang = language;
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  const delivered = /* @__PURE__ */ new Map();
  recognition.onresult = (event) => {
    const start = Math.max(
      0,
      Math.min(event.resultIndex, event.results.length)
    );
    for (let index = start; index < event.results.length; index += 1) {
      const result = event.results[index];
      if (!result?.isFinal) continue;
      const transcript = result[0]?.transcript?.trim();
      if (!transcript || delivered.get(index) === transcript) continue;
      delivered.set(index, transcript);
      handlers.onTranscript(transcript);
    }
  };
  recognition.onerror = (event) => handlers.onError(speechRecognitionErrorMessage(event.error));
  recognition.onend = handlers.onEnd;
  return recognition;
}
function speechRecognitionErrorMessage(code) {
  switch (code) {
    case "not-allowed":
    case "service-not-allowed":
      return "Microphone permission was denied or blocked. Allow microphone access in your browser and try again.";
    case "audio-capture":
      return "No microphone was found. Connect or enable a microphone and try again.";
    case "no-speech":
      return "No speech was detected. Speak closer to the microphone and try again.";
    case "network":
      return "Speech recognition needs a network connection in this browser. Check your connection and try again.";
    case "aborted":
      return "Dictation was stopped.";
    default:
      return "Voice dictation stopped unexpectedly. You can continue typing or try again.";
  }
}
function resolveSpeechLanguage(choice, deviceLanguage2 = "en-US") {
  if (choice !== "device") return choice;
  return deviceLanguage2.trim() || "en-US";
}

// ../../packages/coworker-ui/src/VoiceDictation.tsx
import { Fragment, jsx as jsx2, jsxs } from "react/jsx-runtime";
function browserSpeechHost() {
  if (typeof window === "undefined") return void 0;
  return window;
}
function deviceLanguage() {
  return typeof navigator !== "undefined" && navigator.language ? navigator.language : "en-US";
}
function MicrophoneIcon() {
  return /* @__PURE__ */ jsxs("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", fill: "none", children: [
    /* @__PURE__ */ jsx2(
      "rect",
      {
        x: "9",
        y: "3",
        width: "6",
        height: "12",
        rx: "3",
        stroke: "currentColor",
        strokeWidth: "1.6"
      }
    ),
    /* @__PURE__ */ jsx2(
      "path",
      {
        d: "M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3m-3 0h6",
        stroke: "currentColor",
        strokeWidth: "1.6",
        strokeLinecap: "round"
      }
    )
  ] });
}
function VoiceDictation({
  draft,
  onDraftChange,
  onListeningChange,
  disabled,
  compact = false
}) {
  const [language, setLanguage] = useState("device");
  const [listening, setListening] = useState(false);
  const [status, setStatus] = useState("");
  const recognitionRef = useRef3(null);
  const draftRef = useRef3(draft);
  const stopReasonRef = useRef3(null);
  const host = browserSpeechHost();
  const supported = hasBrowserSpeechRecognition(host);
  useEffect2(() => {
    draftRef.current = draft;
  }, [draft]);
  useEffect2(() => {
    onListeningChange?.(listening);
  }, [listening, onListeningChange]);
  function stopRecognition() {
    const recognition = recognitionRef.current;
    if (!recognition || stopReasonRef.current === "user") return;
    stopReasonRef.current = "user";
    setStatus("Stopping dictation\u2026");
    try {
      recognition.stop();
    } catch {
      try {
        recognition.abort();
      } catch {
      }
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      stopReasonRef.current = null;
      setListening(false);
      setStatus("Dictation stopped.");
    }
  }
  useEffect2(() => {
    if (disabled && recognitionRef.current) stopRecognition();
  }, [disabled]);
  useEffect2(
    () => () => {
      const recognition = recognitionRef.current;
      recognitionRef.current = null;
      if (recognition) {
        recognition.onresult = null;
        recognition.onerror = null;
        recognition.onend = null;
        try {
          recognition.abort();
        } catch {
        }
      }
      onListeningChange?.(false);
    },
    [onListeningChange]
  );
  function startRecognition() {
    if (!host) {
      setStatus("Voice dictation is not available in this browser.");
      return;
    }
    let recognition = null;
    try {
      recognition = createBrowserSpeechRecognition(
        host,
        resolveSpeechLanguage(language, deviceLanguage()),
        {
          onTranscript: (segment) => {
            if (!recognition || recognitionRef.current !== recognition) return;
            const current = draftRef.current;
            const separator = current && !/\s$/.test(current) ? " " : "";
            const next = current + separator + segment;
            draftRef.current = next;
            onDraftChange(next);
          },
          onError: (message) => {
            if (!recognition || recognitionRef.current !== recognition) return;
            stopReasonRef.current = "error";
            recognitionRef.current = null;
            setListening(false);
            setStatus(message);
          },
          onEnd: () => {
            if (!recognition || recognitionRef.current !== recognition) return;
            recognitionRef.current = null;
            setListening(false);
            setStatus(
              stopReasonRef.current === "user" ? "Dictation stopped." : "Dictation finished."
            );
            stopReasonRef.current = null;
          }
        }
      );
    } catch {
      setStatus(
        "Browser speech recognition could not start. Check microphone permission and try again."
      );
      return;
    }
    if (!recognition) {
      setStatus(
        "Voice dictation is not supported in this browser. You can continue typing."
      );
      return;
    }
    recognitionRef.current = recognition;
    stopReasonRef.current = null;
    setListening(true);
    setStatus(
      "Listening. Your browser may process microphone audio; only the transcript enters this draft until you send it."
    );
    try {
      recognition.start();
    } catch {
      recognitionRef.current = null;
      stopReasonRef.current = "error";
      try {
        recognition.abort();
      } catch {
      }
      setListening(false);
      setStatus(
        "Microphone could not start. Check browser permission and try again."
      );
    }
  }
  function changeLanguage(event) {
    setLanguage(event.target.value);
    setStatus("");
  }
  const selectClasses = compact ? "absolute bottom-12 right-0 z-[24] min-h-[44px] min-w-[112px] max-w-[136px] rounded-full border border-border bg-card px-2.5 text-[11px] text-foreground disabled:cursor-not-allowed disabled:opacity-55 max-[720px]:text-[16px]" : "min-h-[44px] min-w-[112px] max-w-[136px] rounded-full border border-border bg-card px-2.5 text-[11px] text-foreground disabled:cursor-not-allowed disabled:opacity-55 max-[720px]:max-w-[124px] max-[720px]:text-[16px]";
  const btnClasses = compact ? "inline-flex size-10 min-h-[40px] items-center justify-center border-0 bg-transparent p-2.5 text-muted-foreground cursor-pointer hover:text-foreground disabled:cursor-not-allowed disabled:opacity-55 [&_svg]:size-4 [&_svg]:shrink-0 [&_span]:sr-only" : "inline-flex min-h-[44px] items-center justify-center gap-[7px] rounded-full border border-border bg-card px-[13px] text-[11px] text-foreground cursor-pointer aria-[pressed=true]:border-primary aria-[pressed=true]:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-55 [&_svg]:size-4 [&_svg]:shrink-0";
  const statusClasses = compact ? "absolute bottom-12 right-0 z-[25] w-[240px] rounded-[10px] border border-border bg-card p-2.5 text-[11px] leading-[1.45] text-muted-foreground break-words shadow-md" : "flex-[1_0_100%] min-w-0 text-[11px] leading-[1.45] text-muted-foreground break-words";
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: compact ? "gap-0 min-w-0 relative flex flex-nowrap items-center" : "min-w-0 max-[720px]:gap-1.5 flex flex-wrap items-center gap-[7px]",
      children: [
        compact ? /* @__PURE__ */ jsxs("details", { children: [
          /* @__PURE__ */ jsx2(
            "summary",
            {
              className: "p-2 cursor-pointer list-none text-muted-foreground [&::-webkit-details-marker]:hidden",
              "aria-label": "Dictation language options",
              children: "\u2304"
            }
          ),
          " ",
          /* @__PURE__ */ jsx2("label", { className: "sr-only", htmlFor: "cw-dictation-language", children: "Dictation language" }),
          /* @__PURE__ */ jsxs(
            "select",
            {
              id: "cw-dictation-language",
              className: selectClasses,
              "aria-label": "Dictation language",
              value: language,
              disabled: disabled || listening,
              onChange: changeLanguage,
              children: [
                /* @__PURE__ */ jsx2("option", { value: "device", children: "Device language" }),
                /* @__PURE__ */ jsx2("option", { value: "bn-BD", children: "\u09AC\u09BE\u0982\u09B2\u09BE" }),
                /* @__PURE__ */ jsx2("option", { value: "en-US", children: "English" })
              ]
            }
          )
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          " ",
          /* @__PURE__ */ jsx2("label", { className: "sr-only", htmlFor: "cw-dictation-language", children: "Dictation language" }),
          /* @__PURE__ */ jsxs(
            "select",
            {
              id: "cw-dictation-language",
              className: selectClasses,
              "aria-label": "Dictation language",
              value: language,
              disabled: disabled || listening,
              onChange: changeLanguage,
              children: [
                /* @__PURE__ */ jsx2("option", { value: "device", children: "Device language" }),
                /* @__PURE__ */ jsx2("option", { value: "bn-BD", children: "\u09AC\u09BE\u0982\u09B2\u09BE" }),
                /* @__PURE__ */ jsx2("option", { value: "en-US", children: "English" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs(
          Button3,
          {
            type: "button",
            className: btnClasses,
            "aria-label": listening ? "Stop voice dictation" : "Start voice dictation",
            "aria-pressed": listening,
            disabled: disabled || !supported,
            title: supported ? listening ? "Stop dictation" : "Dictate. Your browser may process microphone audio." : "Voice dictation is not supported in this browser",
            onClick: () => {
              if (listening) stopRecognition();
              else startRecognition();
            },
            children: [
              /* @__PURE__ */ jsx2(MicrophoneIcon, {}),
              /* @__PURE__ */ jsx2("span", { children: listening ? "Stop" : "Dictate" })
            ]
          }
        ),
        status ? /* @__PURE__ */ jsx2("span", { className: statusClasses, role: "status", "aria-live": "polite", children: status }) : !supported && !compact ? /* @__PURE__ */ jsx2("span", { className: statusClasses, role: "status", children: "Voice dictation is not supported in this browser." }) : null
      ]
    }
  );
}

// ../../packages/coworker-ui/src/VoiceDictation.test.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
var FakeRecognition = class {
  lang = "";
  continuous = false;
  interimResults = false;
  maxAlternatives = 0;
  onresult = null;
  onerror = null;
  onend = null;
  started = false;
  stopped = false;
  aborted = false;
  start() {
    this.started = true;
  }
  stop() {
    this.stopped = true;
  }
  abort() {
    this.aborted = true;
  }
};
function installWindow(value) {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "window");
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    writable: true,
    value
  });
  return () => {
    if (previous) Object.defineProperty(globalThis, "window", previous);
    else Reflect.deleteProperty(globalThis, "window");
  };
}
test("dictation appends final Bangla speech to the draft and stops on explicit request", async () => {
  let recognition;
  class MockRecognition extends FakeRecognition {
    constructor() {
      super();
      recognition = this;
    }
  }
  const restore = installWindow({ SpeechRecognition: MockRecognition });
  const changes = [];
  const listening = [];
  let tree;
  try {
    await act(async () => {
      tree = create(
        /* @__PURE__ */ jsx3(
          VoiceDictation,
          {
            draft: "Existing note",
            onDraftChange: (value) => changes.push(value),
            onListeningChange: (value) => listening.push(value),
            disabled: false
          }
        )
      );
    });
    await act(
      async () => tree.root.findByProps({ "aria-label": "Dictation language" }).props.onChange({ target: { value: "bn-BD" } })
    );
    await act(
      async () => tree.root.findByProps({ "aria-label": "Start voice dictation" }).props.onClick()
    );
    assert.ok(recognition);
    assert.equal(recognition.lang, "bn-BD");
    assert.equal(recognition.started, true);
    assert.ok(
      tree.root.findAllByProps({ role: "status" }).some(
        (node) => node.children.join("").includes("browser may process microphone audio")
      )
    );
    await act(
      async () => recognition.onresult?.({
        resultIndex: 0,
        results: [{ isFinal: false, 0: { transcript: "hello" } }]
      })
    );
    assert.deepEqual(changes, []);
    await act(
      async () => recognition.onresult?.({
        resultIndex: 0,
        results: [{ isFinal: true, 0: { transcript: "\u09B9\u09CD\u09AF\u09BE\u09B2\u09CB" } }]
      })
    );
    await act(
      async () => recognition.onresult?.({
        resultIndex: 0,
        results: [{ isFinal: true, 0: { transcript: "\u09B9\u09CD\u09AF\u09BE\u09B2\u09CB" } }]
      })
    );
    assert.deepEqual(changes, ["Existing note \u09B9\u09CD\u09AF\u09BE\u09B2\u09CB"]);
    await act(
      async () => tree.root.findByProps({ "aria-label": "Stop voice dictation" }).props.onClick()
    );
    assert.equal(recognition.stopped, true);
    assert.ok(
      tree.root.findAllByProps({ role: "status" }).some((node) => node.children.join("").includes("Stopping dictation"))
    );
    await act(
      async () => recognition.onresult?.({
        resultIndex: 1,
        results: [
          { isFinal: true, 0: { transcript: "\u09B9\u09CD\u09AF\u09BE\u09B2\u09CB" } },
          { isFinal: true, 0: { transcript: "\u09AC\u09BF\u09A6\u09BE\u09AF\u09BC" } }
        ]
      })
    );
    assert.deepEqual(changes, [
      "Existing note \u09B9\u09CD\u09AF\u09BE\u09B2\u09CB",
      "Existing note \u09B9\u09CD\u09AF\u09BE\u09B2\u09CB \u09AC\u09BF\u09A6\u09BE\u09AF\u09BC"
    ]);
    await act(async () => recognition.onend?.());
    assert.equal(listening[listening.length - 1], false);
    assert.ok(
      tree.root.findAllByProps({ role: "status" }).some((node) => node.children.join("").includes("Dictation stopped"))
    );
  } finally {
    if (tree)
      await act(async () => {
        tree.unmount();
      });
    restore();
  }
});
test("unsupported browsers expose a disabled dictation control and a typing fallback", async () => {
  const restore = installWindow({});
  let tree;
  try {
    await act(async () => {
      tree = create(
        /* @__PURE__ */ jsx3(
          VoiceDictation,
          {
            draft: "",
            onDraftChange: () => void 0,
            disabled: false
          }
        )
      );
    });
    assert.equal(
      tree.root.findByProps({ "aria-label": "Start voice dictation" }).props.disabled,
      true
    );
    assert.ok(
      tree.root.findAllByProps({ role: "status" }).some((node) => node.children.join("").includes("not supported"))
    );
  } finally {
    if (tree)
      await act(async () => {
        tree.unmount();
      });
    restore();
  }
});
test("dictation stops when the composer is disabled and aborts when it unmounts", async () => {
  const instances = [];
  class MockRecognition extends FakeRecognition {
    constructor() {
      super();
      instances.push(this);
    }
  }
  const restore = installWindow({ SpeechRecognition: MockRecognition });
  let tree;
  try {
    await act(async () => {
      tree = create(
        /* @__PURE__ */ jsx3(
          VoiceDictation,
          {
            draft: "",
            onDraftChange: () => void 0,
            disabled: false
          }
        )
      );
    });
    await act(
      async () => tree.root.findByProps({ "aria-label": "Start voice dictation" }).props.onClick()
    );
    assert.equal(instances[0].started, true);
    await act(async () => {
      tree.update(
        /* @__PURE__ */ jsx3(VoiceDictation, { draft: "", onDraftChange: () => void 0, disabled: true })
      );
    });
    assert.equal(instances[0].stopped, true);
    await act(async () => {
      tree.unmount();
    });
    tree = void 0;
    await act(async () => {
      tree = create(
        /* @__PURE__ */ jsx3(
          VoiceDictation,
          {
            draft: "",
            onDraftChange: () => void 0,
            disabled: false
          }
        )
      );
    });
    await act(
      async () => tree.root.findByProps({ "aria-label": "Start voice dictation" }).props.onClick()
    );
    const active = instances[1];
    await act(async () => {
      tree.unmount();
    });
    tree = void 0;
    assert.equal(active.aborted, true);
  } finally {
    if (tree)
      await act(async () => {
        tree.unmount();
      });
    restore();
  }
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL1ZvaWNlRGljdGF0aW9uLnRlc3QudHN4IiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLXVpL3NyYy9Wb2ljZURpY3RhdGlvbi50c3giLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2J1dHRvbi9CdXR0b24ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvdXNlLWJ1dHRvbi91c2VCdXR0b24ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AZmxvYXRpbmctdWkvdXRpbHMvZGlzdC9mbG9hdGluZy11aS51dGlscy5kb20ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy9zYWZlUmVhY3QubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy91c2VSZWZXaXRoSW5pdC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvY3JlYXRlTG9nT25jZS5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL2Vycm9yLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvbWVyZ2VPYmplY3RzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvbWVyZ2UtcHJvcHMvbWVyZ2VQcm9wcy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL2Zvcm1hdEVycm9yTWVzc2FnZS5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy9jb21wb3NpdGUvcm9vdC9Db21wb3NpdGVSb290Q29udGV4dC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L3V0aWxzL3VzZUZvY3VzYWJsZVdoZW5EaXNhYmxlZC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L3V0aWxzL2Rpc3BhdGNoQ2xpY2tXaXRoTW9kaWZpZXJzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL3VzZVJlbmRlckVsZW1lbnQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy91c2VNZXJnZWRSZWZzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvZ2V0UmVhY3RFbGVtZW50UmVmLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvcmVhY3RWZXJzaW9uLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvd2Fybi5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL2VtcHR5Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2dldFN0YXRlQXR0cmlidXRlc1Byb3BzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvdXRpbHMvcmVzb2x2ZUNsYXNzTmFtZS5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L3V0aWxzL3Jlc29sdmVTdHlsZS5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2Nsc3gvZGlzdC9jbHN4Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvY2xhc3MtdmFyaWFuY2UtYXV0aG9yaXR5L2Rpc3QvaW5kZXgubWpzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Rlc2lnbi1zeXN0ZW0vc3JjL2NvbXBvbmVudHMvdWkvYnV0dG9uLnRzeCIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi91dGlscy50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9jbGFzcy1ncm91cC11dGlscy50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9scnUtY2FjaGUudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvcGFyc2UtY2xhc3MtbmFtZS50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9zb3J0LW1vZGlmaWVycy50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9jb25maWctdXRpbHMudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvbWVyZ2UtY2xhc3NsaXN0LnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL3R3LWpvaW4udHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvY3JlYXRlLXRhaWx3aW5kLW1lcmdlLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL2Zyb20tdGhlbWUudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvdmFsaWRhdG9ycy50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9kZWZhdWx0LWNvbmZpZy50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9tZXJnZS1jb25maWdzLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL2V4dGVuZC10YWlsd2luZC1tZXJnZS50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi90dy1tZXJnZS50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9kZXNpZ24tc3lzdGVtL3NyYy91dGlscy9jbi50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci11aS9zcmMvc3BlZWNoLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgYXNzZXJ0IGZyb20gXCJub2RlOmFzc2VydC9zdHJpY3RcIjtcbmltcG9ydCB0ZXN0IGZyb20gXCJub2RlOnRlc3RcIjtcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IGFjdCwgY3JlYXRlLCB0eXBlIFJlYWN0VGVzdFJlbmRlcmVyIH0gZnJvbSBcInJlYWN0LXRlc3QtcmVuZGVyZXJcIjtcbmltcG9ydCBWb2ljZURpY3RhdGlvbiBmcm9tIFwiLi9Wb2ljZURpY3RhdGlvblwiO1xuaW1wb3J0IHR5cGUge1xuICBCcm93c2VyU3BlZWNoUmVjb2duaXRpb24sXG4gIFNwZWVjaFJlY29nbml0aW9uUmVzdWx0RXZlbnQsXG59IGZyb20gXCIuL3NwZWVjaFwiO1xuXG5jbGFzcyBGYWtlUmVjb2duaXRpb24gaW1wbGVtZW50cyBCcm93c2VyU3BlZWNoUmVjb2duaXRpb24ge1xuICBsYW5nID0gXCJcIjtcbiAgY29udGludW91cyA9IGZhbHNlO1xuICBpbnRlcmltUmVzdWx0cyA9IGZhbHNlO1xuICBtYXhBbHRlcm5hdGl2ZXMgPSAwO1xuICBvbnJlc3VsdDogKChldmVudDogU3BlZWNoUmVjb2duaXRpb25SZXN1bHRFdmVudCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcbiAgb25lcnJvcjogKChldmVudDogeyBlcnJvcj86IHN0cmluZyB9KSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuICBvbmVuZDogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XG4gIHN0YXJ0ZWQgPSBmYWxzZTtcbiAgc3RvcHBlZCA9IGZhbHNlO1xuICBhYm9ydGVkID0gZmFsc2U7XG4gIHN0YXJ0KCkge1xuICAgIHRoaXMuc3RhcnRlZCA9IHRydWU7XG4gIH1cbiAgc3RvcCgpIHtcbiAgICB0aGlzLnN0b3BwZWQgPSB0cnVlO1xuICB9XG4gIGFib3J0KCkge1xuICAgIHRoaXMuYWJvcnRlZCA9IHRydWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gaW5zdGFsbFdpbmRvdyh2YWx1ZTogdW5rbm93bikge1xuICBjb25zdCBwcmV2aW91cyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoZ2xvYmFsVGhpcywgXCJ3aW5kb3dcIik7XG4gIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShnbG9iYWxUaGlzLCBcIndpbmRvd1wiLCB7XG4gICAgY29uZmlndXJhYmxlOiB0cnVlLFxuICAgIHdyaXRhYmxlOiB0cnVlLFxuICAgIHZhbHVlLFxuICB9KTtcbiAgcmV0dXJuICgpID0+IHtcbiAgICBpZiAocHJldmlvdXMpIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShnbG9iYWxUaGlzLCBcIndpbmRvd1wiLCBwcmV2aW91cyk7XG4gICAgZWxzZSBSZWZsZWN0LmRlbGV0ZVByb3BlcnR5KGdsb2JhbFRoaXMsIFwid2luZG93XCIpO1xuICB9O1xufVxuXG50ZXN0KFwiZGljdGF0aW9uIGFwcGVuZHMgZmluYWwgQmFuZ2xhIHNwZWVjaCB0byB0aGUgZHJhZnQgYW5kIHN0b3BzIG9uIGV4cGxpY2l0IHJlcXVlc3RcIiwgYXN5bmMgKCkgPT4ge1xuICBsZXQgcmVjb2duaXRpb246IEZha2VSZWNvZ25pdGlvbiB8IHVuZGVmaW5lZDtcbiAgY2xhc3MgTW9ja1JlY29nbml0aW9uIGV4dGVuZHMgRmFrZVJlY29nbml0aW9uIHtcbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgIHN1cGVyKCk7XG4gICAgICByZWNvZ25pdGlvbiA9IHRoaXM7XG4gICAgfVxuICB9XG4gIGNvbnN0IHJlc3RvcmUgPSBpbnN0YWxsV2luZG93KHsgU3BlZWNoUmVjb2duaXRpb246IE1vY2tSZWNvZ25pdGlvbiB9KTtcbiAgY29uc3QgY2hhbmdlczogc3RyaW5nW10gPSBbXTtcbiAgY29uc3QgbGlzdGVuaW5nOiBib29sZWFuW10gPSBbXTtcbiAgbGV0IHRyZWU6IFJlYWN0VGVzdFJlbmRlcmVyIHwgdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICB0cmVlID0gY3JlYXRlKFxuICAgICAgICA8Vm9pY2VEaWN0YXRpb25cbiAgICAgICAgICBkcmFmdD1cIkV4aXN0aW5nIG5vdGVcIlxuICAgICAgICAgIG9uRHJhZnRDaGFuZ2U9eyh2YWx1ZSkgPT4gY2hhbmdlcy5wdXNoKHZhbHVlKX1cbiAgICAgICAgICBvbkxpc3RlbmluZ0NoYW5nZT17KHZhbHVlKSA9PiBsaXN0ZW5pbmcucHVzaCh2YWx1ZSl9XG4gICAgICAgICAgZGlzYWJsZWQ9e2ZhbHNlfVxuICAgICAgICAvPixcbiAgICAgICk7XG4gICAgfSk7XG4gICAgYXdhaXQgYWN0KGFzeW5jICgpID0+XG4gICAgICB0cmVlIS5yb290XG4gICAgICAgIC5maW5kQnlQcm9wcyh7IFwiYXJpYS1sYWJlbFwiOiBcIkRpY3RhdGlvbiBsYW5ndWFnZVwiIH0pXG4gICAgICAgIC5wcm9wcy5vbkNoYW5nZSh7IHRhcmdldDogeyB2YWx1ZTogXCJibi1CRFwiIH0gfSksXG4gICAgKTtcbiAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT5cbiAgICAgIHRyZWUhLnJvb3RcbiAgICAgICAgLmZpbmRCeVByb3BzKHsgXCJhcmlhLWxhYmVsXCI6IFwiU3RhcnQgdm9pY2UgZGljdGF0aW9uXCIgfSlcbiAgICAgICAgLnByb3BzLm9uQ2xpY2soKSxcbiAgICApO1xuICAgIGFzc2VydC5vayhyZWNvZ25pdGlvbik7XG4gICAgYXNzZXJ0LmVxdWFsKHJlY29nbml0aW9uLmxhbmcsIFwiYm4tQkRcIik7XG4gICAgYXNzZXJ0LmVxdWFsKHJlY29nbml0aW9uLnN0YXJ0ZWQsIHRydWUpO1xuICAgIGFzc2VydC5vayhcbiAgICAgIHRyZWUhLnJvb3RcbiAgICAgICAgLmZpbmRBbGxCeVByb3BzKHsgcm9sZTogXCJzdGF0dXNcIiB9KVxuICAgICAgICAuc29tZSgobm9kZSkgPT5cbiAgICAgICAgICBub2RlLmNoaWxkcmVuXG4gICAgICAgICAgICAuam9pbihcIlwiKVxuICAgICAgICAgICAgLmluY2x1ZGVzKFwiYnJvd3NlciBtYXkgcHJvY2VzcyBtaWNyb3Bob25lIGF1ZGlvXCIpLFxuICAgICAgICApLFxuICAgICk7XG5cbiAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT5cbiAgICAgIHJlY29nbml0aW9uIS5vbnJlc3VsdD8uKHtcbiAgICAgICAgcmVzdWx0SW5kZXg6IDAsXG4gICAgICAgIHJlc3VsdHM6IFt7IGlzRmluYWw6IGZhbHNlLCAwOiB7IHRyYW5zY3JpcHQ6IFwiaGVsbG9cIiB9IH1dLFxuICAgICAgfSksXG4gICAgKTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKGNoYW5nZXMsIFtdKTtcblxuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PlxuICAgICAgcmVjb2duaXRpb24hLm9ucmVzdWx0Py4oe1xuICAgICAgICByZXN1bHRJbmRleDogMCxcbiAgICAgICAgcmVzdWx0czogW3sgaXNGaW5hbDogdHJ1ZSwgMDogeyB0cmFuc2NyaXB0OiBcIlx1MDlCOVx1MDlDRFx1MDlBRlx1MDlCRVx1MDlCMlx1MDlDQlwiIH0gfV0sXG4gICAgICB9KSxcbiAgICApO1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PlxuICAgICAgcmVjb2duaXRpb24hLm9ucmVzdWx0Py4oe1xuICAgICAgICByZXN1bHRJbmRleDogMCxcbiAgICAgICAgcmVzdWx0czogW3sgaXNGaW5hbDogdHJ1ZSwgMDogeyB0cmFuc2NyaXB0OiBcIlx1MDlCOVx1MDlDRFx1MDlBRlx1MDlCRVx1MDlCMlx1MDlDQlwiIH0gfV0sXG4gICAgICB9KSxcbiAgICApO1xuICAgIGFzc2VydC5kZWVwRXF1YWwoY2hhbmdlcywgW1wiRXhpc3Rpbmcgbm90ZSBcdTA5QjlcdTA5Q0RcdTA5QUZcdTA5QkVcdTA5QjJcdTA5Q0JcIl0pO1xuXG4gICAgYXdhaXQgYWN0KGFzeW5jICgpID0+XG4gICAgICB0cmVlIS5yb290XG4gICAgICAgIC5maW5kQnlQcm9wcyh7IFwiYXJpYS1sYWJlbFwiOiBcIlN0b3Agdm9pY2UgZGljdGF0aW9uXCIgfSlcbiAgICAgICAgLnByb3BzLm9uQ2xpY2soKSxcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChyZWNvZ25pdGlvbi5zdG9wcGVkLCB0cnVlKTtcbiAgICBhc3NlcnQub2soXG4gICAgICB0cmVlIS5yb290XG4gICAgICAgIC5maW5kQWxsQnlQcm9wcyh7IHJvbGU6IFwic3RhdHVzXCIgfSlcbiAgICAgICAgLnNvbWUoKG5vZGUpID0+IG5vZGUuY2hpbGRyZW4uam9pbihcIlwiKS5pbmNsdWRlcyhcIlN0b3BwaW5nIGRpY3RhdGlvblwiKSksXG4gICAgKTtcblxuICAgIC8vIFRoZSBicm93c2VyIG1heSBkZWxpdmVyIGl0cyBmaW5hbCByZXN1bHQgYWZ0ZXIgc3RvcCgpIGlzIGNhbGxlZCBidXRcbiAgICAvLyBiZWZvcmUgb25lbmQuIFRoYXQgbGFzdCBzZWdtZW50IG11c3Qgbm90IGJlIGRpc2NhcmRlZC5cbiAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT5cbiAgICAgIHJlY29nbml0aW9uIS5vbnJlc3VsdD8uKHtcbiAgICAgICAgcmVzdWx0SW5kZXg6IDEsXG4gICAgICAgIHJlc3VsdHM6IFtcbiAgICAgICAgICB7IGlzRmluYWw6IHRydWUsIDA6IHsgdHJhbnNjcmlwdDogXCJcdTA5QjlcdTA5Q0RcdTA5QUZcdTA5QkVcdTA5QjJcdTA5Q0JcIiB9IH0sXG4gICAgICAgICAgeyBpc0ZpbmFsOiB0cnVlLCAwOiB7IHRyYW5zY3JpcHQ6IFwiXHUwOUFDXHUwOUJGXHUwOUE2XHUwOUJFXHUwOUFGXHUwOUJDXCIgfSB9LFxuICAgICAgICBdLFxuICAgICAgfSksXG4gICAgKTtcbiAgICBhc3NlcnQuZGVlcEVxdWFsKGNoYW5nZXMsIFtcbiAgICAgIFwiRXhpc3Rpbmcgbm90ZSBcdTA5QjlcdTA5Q0RcdTA5QUZcdTA5QkVcdTA5QjJcdTA5Q0JcIixcbiAgICAgIFwiRXhpc3Rpbmcgbm90ZSBcdTA5QjlcdTA5Q0RcdTA5QUZcdTA5QkVcdTA5QjJcdTA5Q0IgXHUwOUFDXHUwOUJGXHUwOUE2XHUwOUJFXHUwOUFGXHUwOUJDXCIsXG4gICAgXSk7XG5cbiAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4gcmVjb2duaXRpb24hLm9uZW5kPy4oKSk7XG4gICAgYXNzZXJ0LmVxdWFsKGxpc3RlbmluZ1tsaXN0ZW5pbmcubGVuZ3RoIC0gMV0sIGZhbHNlKTtcbiAgICBhc3NlcnQub2soXG4gICAgICB0cmVlIS5yb290XG4gICAgICAgIC5maW5kQWxsQnlQcm9wcyh7IHJvbGU6IFwic3RhdHVzXCIgfSlcbiAgICAgICAgLnNvbWUoKG5vZGUpID0+IG5vZGUuY2hpbGRyZW4uam9pbihcIlwiKS5pbmNsdWRlcyhcIkRpY3RhdGlvbiBzdG9wcGVkXCIpKSxcbiAgICApO1xuICB9IGZpbmFsbHkge1xuICAgIGlmICh0cmVlKVxuICAgICAgYXdhaXQgYWN0KGFzeW5jICgpID0+IHtcbiAgICAgICAgdHJlZSEudW5tb3VudCgpO1xuICAgICAgfSk7XG4gICAgcmVzdG9yZSgpO1xuICB9XG59KTtcblxudGVzdChcInVuc3VwcG9ydGVkIGJyb3dzZXJzIGV4cG9zZSBhIGRpc2FibGVkIGRpY3RhdGlvbiBjb250cm9sIGFuZCBhIHR5cGluZyBmYWxsYmFja1wiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IHJlc3RvcmUgPSBpbnN0YWxsV2luZG93KHt9KTtcbiAgbGV0IHRyZWU6IFJlYWN0VGVzdFJlbmRlcmVyIHwgdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICB0cmVlID0gY3JlYXRlKFxuICAgICAgICA8Vm9pY2VEaWN0YXRpb25cbiAgICAgICAgICBkcmFmdD1cIlwiXG4gICAgICAgICAgb25EcmFmdENoYW5nZT17KCkgPT4gdW5kZWZpbmVkfVxuICAgICAgICAgIGRpc2FibGVkPXtmYWxzZX1cbiAgICAgICAgLz4sXG4gICAgICApO1xuICAgIH0pO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIHRyZWUhLnJvb3QuZmluZEJ5UHJvcHMoeyBcImFyaWEtbGFiZWxcIjogXCJTdGFydCB2b2ljZSBkaWN0YXRpb25cIiB9KS5wcm9wc1xuICAgICAgICAuZGlzYWJsZWQsXG4gICAgICB0cnVlLFxuICAgICk7XG4gICAgYXNzZXJ0Lm9rKFxuICAgICAgdHJlZSEucm9vdFxuICAgICAgICAuZmluZEFsbEJ5UHJvcHMoeyByb2xlOiBcInN0YXR1c1wiIH0pXG4gICAgICAgIC5zb21lKChub2RlKSA9PiBub2RlLmNoaWxkcmVuLmpvaW4oXCJcIikuaW5jbHVkZXMoXCJub3Qgc3VwcG9ydGVkXCIpKSxcbiAgICApO1xuICB9IGZpbmFsbHkge1xuICAgIGlmICh0cmVlKVxuICAgICAgYXdhaXQgYWN0KGFzeW5jICgpID0+IHtcbiAgICAgICAgdHJlZSEudW5tb3VudCgpO1xuICAgICAgfSk7XG4gICAgcmVzdG9yZSgpO1xuICB9XG59KTtcblxudGVzdChcImRpY3RhdGlvbiBzdG9wcyB3aGVuIHRoZSBjb21wb3NlciBpcyBkaXNhYmxlZCBhbmQgYWJvcnRzIHdoZW4gaXQgdW5tb3VudHNcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBpbnN0YW5jZXM6IEZha2VSZWNvZ25pdGlvbltdID0gW107XG4gIGNsYXNzIE1vY2tSZWNvZ25pdGlvbiBleHRlbmRzIEZha2VSZWNvZ25pdGlvbiB7XG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICBzdXBlcigpO1xuICAgICAgaW5zdGFuY2VzLnB1c2godGhpcyk7XG4gICAgfVxuICB9XG4gIGNvbnN0IHJlc3RvcmUgPSBpbnN0YWxsV2luZG93KHsgU3BlZWNoUmVjb2duaXRpb246IE1vY2tSZWNvZ25pdGlvbiB9KTtcbiAgbGV0IHRyZWU6IFJlYWN0VGVzdFJlbmRlcmVyIHwgdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICB0cmVlID0gY3JlYXRlKFxuICAgICAgICA8Vm9pY2VEaWN0YXRpb25cbiAgICAgICAgICBkcmFmdD1cIlwiXG4gICAgICAgICAgb25EcmFmdENoYW5nZT17KCkgPT4gdW5kZWZpbmVkfVxuICAgICAgICAgIGRpc2FibGVkPXtmYWxzZX1cbiAgICAgICAgLz4sXG4gICAgICApO1xuICAgIH0pO1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PlxuICAgICAgdHJlZSEucm9vdFxuICAgICAgICAuZmluZEJ5UHJvcHMoeyBcImFyaWEtbGFiZWxcIjogXCJTdGFydCB2b2ljZSBkaWN0YXRpb25cIiB9KVxuICAgICAgICAucHJvcHMub25DbGljaygpLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKGluc3RhbmNlc1swXS5zdGFydGVkLCB0cnVlKTtcbiAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJlZSEudXBkYXRlKFxuICAgICAgICA8Vm9pY2VEaWN0YXRpb24gZHJhZnQ9XCJcIiBvbkRyYWZ0Q2hhbmdlPXsoKSA9PiB1bmRlZmluZWR9IGRpc2FibGVkIC8+LFxuICAgICAgKTtcbiAgICB9KTtcbiAgICBhc3NlcnQuZXF1YWwoaW5zdGFuY2VzWzBdLnN0b3BwZWQsIHRydWUpO1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICB0cmVlIS51bm1vdW50KCk7XG4gICAgfSk7XG4gICAgdHJlZSA9IHVuZGVmaW5lZDtcblxuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICB0cmVlID0gY3JlYXRlKFxuICAgICAgICA8Vm9pY2VEaWN0YXRpb25cbiAgICAgICAgICBkcmFmdD1cIlwiXG4gICAgICAgICAgb25EcmFmdENoYW5nZT17KCkgPT4gdW5kZWZpbmVkfVxuICAgICAgICAgIGRpc2FibGVkPXtmYWxzZX1cbiAgICAgICAgLz4sXG4gICAgICApO1xuICAgIH0pO1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PlxuICAgICAgdHJlZSEucm9vdFxuICAgICAgICAuZmluZEJ5UHJvcHMoeyBcImFyaWEtbGFiZWxcIjogXCJTdGFydCB2b2ljZSBkaWN0YXRpb25cIiB9KVxuICAgICAgICAucHJvcHMub25DbGljaygpLFxuICAgICk7XG4gICAgY29uc3QgYWN0aXZlID0gaW5zdGFuY2VzWzFdO1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICB0cmVlIS51bm1vdW50KCk7XG4gICAgfSk7XG4gICAgdHJlZSA9IHVuZGVmaW5lZDtcbiAgICBhc3NlcnQuZXF1YWwoYWN0aXZlLmFib3J0ZWQsIHRydWUpO1xuICB9IGZpbmFsbHkge1xuICAgIGlmICh0cmVlKVxuICAgICAgYXdhaXQgYWN0KGFzeW5jICgpID0+IHtcbiAgICAgICAgdHJlZSEudW5tb3VudCgpO1xuICAgICAgfSk7XG4gICAgcmVzdG9yZSgpO1xuICB9XG59KTtcbiIsICJpbXBvcnQgeyB1c2VFZmZlY3QsIHVzZVJlZiwgdXNlU3RhdGUsIHR5cGUgQ2hhbmdlRXZlbnQgfSBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IEJ1dHRvbiB9IGZyb20gXCJAcnVraC9kZXNpZ24tc3lzdGVtXCI7XG5pbXBvcnQge1xuICBjcmVhdGVCcm93c2VyU3BlZWNoUmVjb2duaXRpb24sXG4gIGhhc0Jyb3dzZXJTcGVlY2hSZWNvZ25pdGlvbixcbiAgcmVzb2x2ZVNwZWVjaExhbmd1YWdlLFxuICB0eXBlIEJyb3dzZXJTcGVlY2hSZWNvZ25pdGlvbixcbiAgdHlwZSBTcGVlY2hMYW5ndWFnZUNob2ljZSxcbiAgdHlwZSBTcGVlY2hSZWNvZ25pdGlvbkhvc3QsXG59IGZyb20gXCIuL3NwZWVjaFwiO1xuZnVuY3Rpb24gYnJvd3NlclNwZWVjaEhvc3QoKTogU3BlZWNoUmVjb2duaXRpb25Ib3N0IHwgdW5kZWZpbmVkIHtcbiAgaWYgKHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybiB1bmRlZmluZWQ7XG4gIHJldHVybiB3aW5kb3cgYXMgdW5rbm93biBhcyBTcGVlY2hSZWNvZ25pdGlvbkhvc3Q7XG59XG5cbmZ1bmN0aW9uIGRldmljZUxhbmd1YWdlKCk6IHN0cmluZyB7XG4gIHJldHVybiB0eXBlb2YgbmF2aWdhdG9yICE9PSBcInVuZGVmaW5lZFwiICYmIG5hdmlnYXRvci5sYW5ndWFnZVxuICAgID8gbmF2aWdhdG9yLmxhbmd1YWdlXG4gICAgOiBcImVuLVVTXCI7XG59XG5cbmZ1bmN0aW9uIE1pY3JvcGhvbmVJY29uKCkge1xuICByZXR1cm4gKFxuICAgIDxzdmcgYXJpYS1oaWRkZW49XCJ0cnVlXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCI+XG4gICAgICA8cmVjdFxuICAgICAgICB4PVwiOVwiXG4gICAgICAgIHk9XCIzXCJcbiAgICAgICAgd2lkdGg9XCI2XCJcbiAgICAgICAgaGVpZ2h0PVwiMTJcIlxuICAgICAgICByeD1cIjNcIlxuICAgICAgICBzdHJva2U9XCJjdXJyZW50Q29sb3JcIlxuICAgICAgICBzdHJva2VXaWR0aD1cIjEuNlwiXG4gICAgICAvPlxuICAgICAgPHBhdGhcbiAgICAgICAgZD1cIk01LjUgMTEuNWE2LjUgNi41IDAgMCAwIDEzIDBNMTIgMTh2M20tMyAwaDZcIlxuICAgICAgICBzdHJva2U9XCJjdXJyZW50Q29sb3JcIlxuICAgICAgICBzdHJva2VXaWR0aD1cIjEuNlwiXG4gICAgICAgIHN0cm9rZUxpbmVjYXA9XCJyb3VuZFwiXG4gICAgICAvPlxuICAgIDwvc3ZnPlxuICApO1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBWb2ljZURpY3RhdGlvbih7XG4gIGRyYWZ0LFxuICBvbkRyYWZ0Q2hhbmdlLFxuICBvbkxpc3RlbmluZ0NoYW5nZSxcbiAgZGlzYWJsZWQsXG4gIGNvbXBhY3QgPSBmYWxzZSxcbn06IHtcbiAgY29tcGFjdD86IGJvb2xlYW47XG4gIGRyYWZ0OiBzdHJpbmc7XG4gIG9uRHJhZnRDaGFuZ2U6ICh2YWx1ZTogc3RyaW5nKSA9PiB2b2lkO1xuICBvbkxpc3RlbmluZ0NoYW5nZT86IChsaXN0ZW5pbmc6IGJvb2xlYW4pID0+IHZvaWQ7XG4gIGRpc2FibGVkOiBib29sZWFuO1xufSkge1xuICBjb25zdCBbbGFuZ3VhZ2UsIHNldExhbmd1YWdlXSA9IHVzZVN0YXRlPFNwZWVjaExhbmd1YWdlQ2hvaWNlPihcImRldmljZVwiKTtcbiAgY29uc3QgW2xpc3RlbmluZywgc2V0TGlzdGVuaW5nXSA9IHVzZVN0YXRlKGZhbHNlKTtcbiAgY29uc3QgW3N0YXR1cywgc2V0U3RhdHVzXSA9IHVzZVN0YXRlKFwiXCIpO1xuICBjb25zdCByZWNvZ25pdGlvblJlZiA9IHVzZVJlZjxCcm93c2VyU3BlZWNoUmVjb2duaXRpb24gfCBudWxsPihudWxsKTtcbiAgY29uc3QgZHJhZnRSZWYgPSB1c2VSZWYoZHJhZnQpO1xuICBjb25zdCBzdG9wUmVhc29uUmVmID0gdXNlUmVmPFwidXNlclwiIHwgXCJlcnJvclwiIHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IGhvc3QgPSBicm93c2VyU3BlZWNoSG9zdCgpO1xuICBjb25zdCBzdXBwb3J0ZWQgPSBoYXNCcm93c2VyU3BlZWNoUmVjb2duaXRpb24oaG9zdCk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBkcmFmdFJlZi5jdXJyZW50ID0gZHJhZnQ7XG4gIH0sIFtkcmFmdF0pO1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIG9uTGlzdGVuaW5nQ2hhbmdlPy4obGlzdGVuaW5nKTtcbiAgfSwgW2xpc3RlbmluZywgb25MaXN0ZW5pbmdDaGFuZ2VdKTtcblxuICBmdW5jdGlvbiBzdG9wUmVjb2duaXRpb24oKSB7XG4gICAgY29uc3QgcmVjb2duaXRpb24gPSByZWNvZ25pdGlvblJlZi5jdXJyZW50O1xuICAgIGlmICghcmVjb2duaXRpb24gfHwgc3RvcFJlYXNvblJlZi5jdXJyZW50ID09PSBcInVzZXJcIikgcmV0dXJuO1xuICAgIHN0b3BSZWFzb25SZWYuY3VycmVudCA9IFwidXNlclwiO1xuICAgIHNldFN0YXR1cyhcIlN0b3BwaW5nIGRpY3RhdGlvblx1MjAyNlwiKTtcbiAgICB0cnkge1xuICAgICAgLy8gS2VlcCB0aGUgaW5zdGFuY2UgYWN0aXZlIHVudGlsIG9uZW5kOiBzdG9wKCkgbWF5IHN0aWxsIGVtaXQgb25lIGZpbmFsXG4gICAgICAvLyByZXN1bHQgZXZlbnQsIGFuZCB0aGF0IHRyYW5zY3JpcHQgbXVzdCBiZSBhcHBlbmRlZCB0byB0aGUgZHJhZnQuXG4gICAgICByZWNvZ25pdGlvbi5zdG9wKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICB0cnkge1xuICAgICAgICByZWNvZ25pdGlvbi5hYm9ydCgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8qIEJyb3dzZXIgYWxyZWFkeSBzdG9wcGVkLiAqL1xuICAgICAgfVxuICAgICAgaWYgKHJlY29nbml0aW9uUmVmLmN1cnJlbnQgPT09IHJlY29nbml0aW9uKSByZWNvZ25pdGlvblJlZi5jdXJyZW50ID0gbnVsbDtcbiAgICAgIHN0b3BSZWFzb25SZWYuY3VycmVudCA9IG51bGw7XG4gICAgICBzZXRMaXN0ZW5pbmcoZmFsc2UpO1xuICAgICAgc2V0U3RhdHVzKFwiRGljdGF0aW9uIHN0b3BwZWQuXCIpO1xuICAgIH1cbiAgfVxuXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKGRpc2FibGVkICYmIHJlY29nbml0aW9uUmVmLmN1cnJlbnQpIHN0b3BSZWNvZ25pdGlvbigpO1xuICB9LCBbZGlzYWJsZWRdKTtcblxuICB1c2VFZmZlY3QoXG4gICAgKCkgPT4gKCkgPT4ge1xuICAgICAgY29uc3QgcmVjb2duaXRpb24gPSByZWNvZ25pdGlvblJlZi5jdXJyZW50O1xuICAgICAgcmVjb2duaXRpb25SZWYuY3VycmVudCA9IG51bGw7XG4gICAgICBpZiAocmVjb2duaXRpb24pIHtcbiAgICAgICAgcmVjb2duaXRpb24ub25yZXN1bHQgPSBudWxsO1xuICAgICAgICByZWNvZ25pdGlvbi5vbmVycm9yID0gbnVsbDtcbiAgICAgICAgcmVjb2duaXRpb24ub25lbmQgPSBudWxsO1xuICAgICAgICB0cnkge1xuICAgICAgICAgIHJlY29nbml0aW9uLmFib3J0KCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8qIEJyb3dzZXIgYWxyZWFkeSBzdG9wcGVkLiAqL1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBvbkxpc3RlbmluZ0NoYW5nZT8uKGZhbHNlKTtcbiAgICB9LFxuICAgIFtvbkxpc3RlbmluZ0NoYW5nZV0sXG4gICk7XG5cbiAgZnVuY3Rpb24gc3RhcnRSZWNvZ25pdGlvbigpIHtcbiAgICBpZiAoIWhvc3QpIHtcbiAgICAgIHNldFN0YXR1cyhcIlZvaWNlIGRpY3RhdGlvbiBpcyBub3QgYXZhaWxhYmxlIGluIHRoaXMgYnJvd3Nlci5cIik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGxldCByZWNvZ25pdGlvbjogQnJvd3NlclNwZWVjaFJlY29nbml0aW9uIHwgbnVsbCA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIHJlY29nbml0aW9uID0gY3JlYXRlQnJvd3NlclNwZWVjaFJlY29nbml0aW9uKFxuICAgICAgICBob3N0LFxuICAgICAgICByZXNvbHZlU3BlZWNoTGFuZ3VhZ2UobGFuZ3VhZ2UsIGRldmljZUxhbmd1YWdlKCkpLFxuICAgICAgICB7XG4gICAgICAgICAgb25UcmFuc2NyaXB0OiAoc2VnbWVudCkgPT4ge1xuICAgICAgICAgICAgaWYgKCFyZWNvZ25pdGlvbiB8fCByZWNvZ25pdGlvblJlZi5jdXJyZW50ICE9PSByZWNvZ25pdGlvbikgcmV0dXJuO1xuICAgICAgICAgICAgY29uc3QgY3VycmVudCA9IGRyYWZ0UmVmLmN1cnJlbnQ7XG4gICAgICAgICAgICBjb25zdCBzZXBhcmF0b3IgPSBjdXJyZW50ICYmICEvXFxzJC8udGVzdChjdXJyZW50KSA/IFwiIFwiIDogXCJcIjtcbiAgICAgICAgICAgIGNvbnN0IG5leHQgPSBjdXJyZW50ICsgc2VwYXJhdG9yICsgc2VnbWVudDtcbiAgICAgICAgICAgIGRyYWZ0UmVmLmN1cnJlbnQgPSBuZXh0O1xuICAgICAgICAgICAgb25EcmFmdENoYW5nZShuZXh0KTtcbiAgICAgICAgICB9LFxuICAgICAgICAgIG9uRXJyb3I6IChtZXNzYWdlKSA9PiB7XG4gICAgICAgICAgICBpZiAoIXJlY29nbml0aW9uIHx8IHJlY29nbml0aW9uUmVmLmN1cnJlbnQgIT09IHJlY29nbml0aW9uKSByZXR1cm47XG4gICAgICAgICAgICBzdG9wUmVhc29uUmVmLmN1cnJlbnQgPSBcImVycm9yXCI7XG4gICAgICAgICAgICByZWNvZ25pdGlvblJlZi5jdXJyZW50ID0gbnVsbDtcbiAgICAgICAgICAgIHNldExpc3RlbmluZyhmYWxzZSk7XG4gICAgICAgICAgICBzZXRTdGF0dXMobWVzc2FnZSk7XG4gICAgICAgICAgfSxcbiAgICAgICAgICBvbkVuZDogKCkgPT4ge1xuICAgICAgICAgICAgaWYgKCFyZWNvZ25pdGlvbiB8fCByZWNvZ25pdGlvblJlZi5jdXJyZW50ICE9PSByZWNvZ25pdGlvbikgcmV0dXJuO1xuICAgICAgICAgICAgcmVjb2duaXRpb25SZWYuY3VycmVudCA9IG51bGw7XG4gICAgICAgICAgICBzZXRMaXN0ZW5pbmcoZmFsc2UpO1xuICAgICAgICAgICAgc2V0U3RhdHVzKFxuICAgICAgICAgICAgICBzdG9wUmVhc29uUmVmLmN1cnJlbnQgPT09IFwidXNlclwiXG4gICAgICAgICAgICAgICAgPyBcIkRpY3RhdGlvbiBzdG9wcGVkLlwiXG4gICAgICAgICAgICAgICAgOiBcIkRpY3RhdGlvbiBmaW5pc2hlZC5cIixcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICBzdG9wUmVhc29uUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgc2V0U3RhdHVzKFxuICAgICAgICBcIkJyb3dzZXIgc3BlZWNoIHJlY29nbml0aW9uIGNvdWxkIG5vdCBzdGFydC4gQ2hlY2sgbWljcm9waG9uZSBwZXJtaXNzaW9uIGFuZCB0cnkgYWdhaW4uXCIsXG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoIXJlY29nbml0aW9uKSB7XG4gICAgICBzZXRTdGF0dXMoXG4gICAgICAgIFwiVm9pY2UgZGljdGF0aW9uIGlzIG5vdCBzdXBwb3J0ZWQgaW4gdGhpcyBicm93c2VyLiBZb3UgY2FuIGNvbnRpbnVlIHR5cGluZy5cIixcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgcmVjb2duaXRpb25SZWYuY3VycmVudCA9IHJlY29nbml0aW9uO1xuICAgIHN0b3BSZWFzb25SZWYuY3VycmVudCA9IG51bGw7XG4gICAgc2V0TGlzdGVuaW5nKHRydWUpO1xuICAgIHNldFN0YXR1cyhcbiAgICAgIFwiTGlzdGVuaW5nLiBZb3VyIGJyb3dzZXIgbWF5IHByb2Nlc3MgbWljcm9waG9uZSBhdWRpbzsgb25seSB0aGUgdHJhbnNjcmlwdCBlbnRlcnMgdGhpcyBkcmFmdCB1bnRpbCB5b3Ugc2VuZCBpdC5cIixcbiAgICApO1xuICAgIHRyeSB7XG4gICAgICByZWNvZ25pdGlvbi5zdGFydCgpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmVjb2duaXRpb25SZWYuY3VycmVudCA9IG51bGw7XG4gICAgICBzdG9wUmVhc29uUmVmLmN1cnJlbnQgPSBcImVycm9yXCI7XG4gICAgICB0cnkge1xuICAgICAgICByZWNvZ25pdGlvbi5hYm9ydCgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8qIEJyb3dzZXIgYWxyZWFkeSBzdG9wcGVkLiAqL1xuICAgICAgfVxuICAgICAgc2V0TGlzdGVuaW5nKGZhbHNlKTtcbiAgICAgIHNldFN0YXR1cyhcbiAgICAgICAgXCJNaWNyb3Bob25lIGNvdWxkIG5vdCBzdGFydC4gQ2hlY2sgYnJvd3NlciBwZXJtaXNzaW9uIGFuZCB0cnkgYWdhaW4uXCIsXG4gICAgICApO1xuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGNoYW5nZUxhbmd1YWdlKGV2ZW50OiBDaGFuZ2VFdmVudDxIVE1MU2VsZWN0RWxlbWVudD4pIHtcbiAgICBzZXRMYW5ndWFnZShldmVudC50YXJnZXQudmFsdWUgYXMgU3BlZWNoTGFuZ3VhZ2VDaG9pY2UpO1xuICAgIHNldFN0YXR1cyhcIlwiKTtcbiAgfVxuXG4gIGNvbnN0IHNlbGVjdENsYXNzZXMgPSBjb21wYWN0XG4gICAgPyBcImFic29sdXRlIGJvdHRvbS0xMiByaWdodC0wIHotWzI0XSBtaW4taC1bNDRweF0gbWluLXctWzExMnB4XSBtYXgtdy1bMTM2cHhdIHJvdW5kZWQtZnVsbCBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1jYXJkIHB4LTIuNSB0ZXh0LVsxMXB4XSB0ZXh0LWZvcmVncm91bmQgZGlzYWJsZWQ6Y3Vyc29yLW5vdC1hbGxvd2VkIGRpc2FibGVkOm9wYWNpdHktNTUgbWF4LVs3MjBweF06dGV4dC1bMTZweF1cIlxuICAgIDogXCJtaW4taC1bNDRweF0gbWluLXctWzExMnB4XSBtYXgtdy1bMTM2cHhdIHJvdW5kZWQtZnVsbCBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1jYXJkIHB4LTIuNSB0ZXh0LVsxMXB4XSB0ZXh0LWZvcmVncm91bmQgZGlzYWJsZWQ6Y3Vyc29yLW5vdC1hbGxvd2VkIGRpc2FibGVkOm9wYWNpdHktNTUgbWF4LVs3MjBweF06bWF4LXctWzEyNHB4XSBtYXgtWzcyMHB4XTp0ZXh0LVsxNnB4XVwiO1xuICBjb25zdCBidG5DbGFzc2VzID0gY29tcGFjdFxuICAgID8gXCJpbmxpbmUtZmxleCBzaXplLTEwIG1pbi1oLVs0MHB4XSBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgYm9yZGVyLTAgYmctdHJhbnNwYXJlbnQgcC0yLjUgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kIGN1cnNvci1wb2ludGVyIGhvdmVyOnRleHQtZm9yZWdyb3VuZCBkaXNhYmxlZDpjdXJzb3Itbm90LWFsbG93ZWQgZGlzYWJsZWQ6b3BhY2l0eS01NSBbJl9zdmddOnNpemUtNCBbJl9zdmddOnNocmluay0wIFsmX3NwYW5dOnNyLW9ubHlcIlxuICAgIDogXCJpbmxpbmUtZmxleCBtaW4taC1bNDRweF0gaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIGdhcC1bN3B4XSByb3VuZGVkLWZ1bGwgYm9yZGVyIGJvcmRlci1ib3JkZXIgYmctY2FyZCBweC1bMTNweF0gdGV4dC1bMTFweF0gdGV4dC1mb3JlZ3JvdW5kIGN1cnNvci1wb2ludGVyIGFyaWEtW3ByZXNzZWQ9dHJ1ZV06Ym9yZGVyLXByaW1hcnkgYXJpYS1bcHJlc3NlZD10cnVlXTpiZy1wcmltYXJ5LXNvZnQgZGlzYWJsZWQ6Y3Vyc29yLW5vdC1hbGxvd2VkIGRpc2FibGVkOm9wYWNpdHktNTUgWyZfc3ZnXTpzaXplLTQgWyZfc3ZnXTpzaHJpbmstMFwiO1xuICBjb25zdCBzdGF0dXNDbGFzc2VzID0gY29tcGFjdFxuICAgID8gXCJhYnNvbHV0ZSBib3R0b20tMTIgcmlnaHQtMCB6LVsyNV0gdy1bMjQwcHhdIHJvdW5kZWQtWzEwcHhdIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcC0yLjUgdGV4dC1bMTFweF0gbGVhZGluZy1bMS40NV0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kIGJyZWFrLXdvcmRzIHNoYWRvdy1tZFwiXG4gICAgOiBcImZsZXgtWzFfMF8xMDAlXSBtaW4tdy0wIHRleHQtWzExcHhdIGxlYWRpbmctWzEuNDVdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZCBicmVhay13b3Jkc1wiO1xuXG4gIHJldHVybiAoXG4gICAgPGRpdlxuICAgICAgY2xhc3NOYW1lPXtcbiAgICAgICAgY29tcGFjdFxuICAgICAgICAgID8gXCJnYXAtMCBtaW4tdy0wIHJlbGF0aXZlIGZsZXggZmxleC1ub3dyYXAgaXRlbXMtY2VudGVyXCJcbiAgICAgICAgICA6IFwibWluLXctMCBtYXgtWzcyMHB4XTpnYXAtMS41IGZsZXggZmxleC13cmFwIGl0ZW1zLWNlbnRlciBnYXAtWzdweF1cIlxuICAgICAgfVxuICAgID5cbiAgICAgIHtjb21wYWN0ID8gKFxuICAgICAgICA8ZGV0YWlscz5cbiAgICAgICAgICA8c3VtbWFyeVxuICAgICAgICAgICAgY2xhc3NOYW1lPVwicC0yIGN1cnNvci1wb2ludGVyIGxpc3Qtbm9uZSB0ZXh0LW11dGVkLWZvcmVncm91bmQgWyY6Oi13ZWJraXQtZGV0YWlscy1tYXJrZXJdOmhpZGRlblwiXG4gICAgICAgICAgICBhcmlhLWxhYmVsPVwiRGljdGF0aW9uIGxhbmd1YWdlIG9wdGlvbnNcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIFx1MjMwNFxuICAgICAgICAgIDwvc3VtbWFyeT57XCIgXCJ9XG4gICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT1cInNyLW9ubHlcIiBodG1sRm9yPVwiY3ctZGljdGF0aW9uLWxhbmd1YWdlXCI+XG4gICAgICAgICAgICBEaWN0YXRpb24gbGFuZ3VhZ2VcbiAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgIGlkPVwiY3ctZGljdGF0aW9uLWxhbmd1YWdlXCJcbiAgICAgICAgICAgIGNsYXNzTmFtZT17c2VsZWN0Q2xhc3Nlc31cbiAgICAgICAgICAgIGFyaWEtbGFiZWw9XCJEaWN0YXRpb24gbGFuZ3VhZ2VcIlxuICAgICAgICAgICAgdmFsdWU9e2xhbmd1YWdlfVxuICAgICAgICAgICAgZGlzYWJsZWQ9e2Rpc2FibGVkIHx8IGxpc3RlbmluZ31cbiAgICAgICAgICAgIG9uQ2hhbmdlPXtjaGFuZ2VMYW5ndWFnZX1cbiAgICAgICAgICA+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiZGV2aWNlXCI+RGV2aWNlIGxhbmd1YWdlPC9vcHRpb24+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiYm4tQkRcIj5cdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkU8L29wdGlvbj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJlbi1VU1wiPkVuZ2xpc2g8L29wdGlvbj5cbiAgICAgICAgICA8L3NlbGVjdD5cbiAgICAgICAgPC9kZXRhaWxzPlxuICAgICAgKSA6IChcbiAgICAgICAgPD5cbiAgICAgICAgICB7XCIgXCJ9XG4gICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT1cInNyLW9ubHlcIiBodG1sRm9yPVwiY3ctZGljdGF0aW9uLWxhbmd1YWdlXCI+XG4gICAgICAgICAgICBEaWN0YXRpb24gbGFuZ3VhZ2VcbiAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgIGlkPVwiY3ctZGljdGF0aW9uLWxhbmd1YWdlXCJcbiAgICAgICAgICAgIGNsYXNzTmFtZT17c2VsZWN0Q2xhc3Nlc31cbiAgICAgICAgICAgIGFyaWEtbGFiZWw9XCJEaWN0YXRpb24gbGFuZ3VhZ2VcIlxuICAgICAgICAgICAgdmFsdWU9e2xhbmd1YWdlfVxuICAgICAgICAgICAgZGlzYWJsZWQ9e2Rpc2FibGVkIHx8IGxpc3RlbmluZ31cbiAgICAgICAgICAgIG9uQ2hhbmdlPXtjaGFuZ2VMYW5ndWFnZX1cbiAgICAgICAgICA+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiZGV2aWNlXCI+RGV2aWNlIGxhbmd1YWdlPC9vcHRpb24+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiYm4tQkRcIj5cdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkU8L29wdGlvbj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJlbi1VU1wiPkVuZ2xpc2g8L29wdGlvbj5cbiAgICAgICAgICA8L3NlbGVjdD5cbiAgICAgICAgPC8+XG4gICAgICApfVxuICAgICAgPEJ1dHRvblxuICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgY2xhc3NOYW1lPXtidG5DbGFzc2VzfVxuICAgICAgICBhcmlhLWxhYmVsPXtcbiAgICAgICAgICBsaXN0ZW5pbmcgPyBcIlN0b3Agdm9pY2UgZGljdGF0aW9uXCIgOiBcIlN0YXJ0IHZvaWNlIGRpY3RhdGlvblwiXG4gICAgICAgIH1cbiAgICAgICAgYXJpYS1wcmVzc2VkPXtsaXN0ZW5pbmd9XG4gICAgICAgIGRpc2FibGVkPXtkaXNhYmxlZCB8fCAhc3VwcG9ydGVkfVxuICAgICAgICB0aXRsZT17XG4gICAgICAgICAgc3VwcG9ydGVkXG4gICAgICAgICAgICA/IGxpc3RlbmluZ1xuICAgICAgICAgICAgICA/IFwiU3RvcCBkaWN0YXRpb25cIlxuICAgICAgICAgICAgICA6IFwiRGljdGF0ZS4gWW91ciBicm93c2VyIG1heSBwcm9jZXNzIG1pY3JvcGhvbmUgYXVkaW8uXCJcbiAgICAgICAgICAgIDogXCJWb2ljZSBkaWN0YXRpb24gaXMgbm90IHN1cHBvcnRlZCBpbiB0aGlzIGJyb3dzZXJcIlxuICAgICAgICB9XG4gICAgICAgIG9uQ2xpY2s9eygpID0+IHtcbiAgICAgICAgICBpZiAobGlzdGVuaW5nKSBzdG9wUmVjb2duaXRpb24oKTtcbiAgICAgICAgICBlbHNlIHN0YXJ0UmVjb2duaXRpb24oKTtcbiAgICAgICAgfX1cbiAgICAgID5cbiAgICAgICAgPE1pY3JvcGhvbmVJY29uIC8+XG4gICAgICAgIDxzcGFuPntsaXN0ZW5pbmcgPyBcIlN0b3BcIiA6IFwiRGljdGF0ZVwifTwvc3Bhbj5cbiAgICAgIDwvQnV0dG9uPlxuICAgICAge3N0YXR1cyA/IChcbiAgICAgICAgPHNwYW4gY2xhc3NOYW1lPXtzdGF0dXNDbGFzc2VzfSByb2xlPVwic3RhdHVzXCIgYXJpYS1saXZlPVwicG9saXRlXCI+XG4gICAgICAgICAge3N0YXR1c31cbiAgICAgICAgPC9zcGFuPlxuICAgICAgKSA6ICFzdXBwb3J0ZWQgJiYgIWNvbXBhY3QgPyAoXG4gICAgICAgIDxzcGFuIGNsYXNzTmFtZT17c3RhdHVzQ2xhc3Nlc30gcm9sZT1cInN0YXR1c1wiPlxuICAgICAgICAgIFZvaWNlIGRpY3RhdGlvbiBpcyBub3Qgc3VwcG9ydGVkIGluIHRoaXMgYnJvd3Nlci5cbiAgICAgICAgPC9zcGFuPlxuICAgICAgKSA6IG51bGx9XG4gICAgPC9kaXY+XG4gICk7XG59XG4iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VCdXR0b24gfSBmcm9tIFwiLi4vaW50ZXJuYWxzL3VzZS1idXR0b24vdXNlQnV0dG9uLm1qc1wiO1xuaW1wb3J0IHsgdXNlUmVuZGVyRWxlbWVudCB9IGZyb20gXCIuLi9pbnRlcm5hbHMvdXNlUmVuZGVyRWxlbWVudC5tanNcIjtcbi8qKlxuICogQSBidXR0b24gY29tcG9uZW50IHRoYXQgY2FuIGJlIHVzZWQgdG8gdHJpZ2dlciBhY3Rpb25zLlxuICogUmVuZGVycyBhIGA8YnV0dG9uPmAgZWxlbWVudC5cbiAqXG4gKiBEb2N1bWVudGF0aW9uOiBbQmFzZSBVSSBCdXR0b25dKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9idXR0b24pXG4gKi9cbmV4cG9ydCBjb25zdCBCdXR0b24gPSAvKiNfX1BVUkVfXyovUmVhY3QuZm9yd2FyZFJlZihmdW5jdGlvbiBCdXR0b24oY29tcG9uZW50UHJvcHMsIGZvcndhcmRlZFJlZikge1xuICBjb25zdCB7XG4gICAgcmVuZGVyLFxuICAgIGNsYXNzTmFtZSxcbiAgICBkaXNhYmxlZCA9IGZhbHNlLFxuICAgIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCA9IGZhbHNlLFxuICAgIG5hdGl2ZUJ1dHRvbiA9IHRydWUsXG4gICAgc3R5bGUsXG4gICAgLi4uZWxlbWVudFByb3BzXG4gIH0gPSBjb21wb25lbnRQcm9wcztcbiAgY29uc3Qge1xuICAgIGdldEJ1dHRvblByb3BzLFxuICAgIGJ1dHRvblJlZlxuICB9ID0gdXNlQnV0dG9uKHtcbiAgICBkaXNhYmxlZCxcbiAgICBmb2N1c2FibGVXaGVuRGlzYWJsZWQsXG4gICAgbmF0aXZlOiBuYXRpdmVCdXR0b25cbiAgfSk7XG4gIGNvbnN0IHN0YXRlID0ge1xuICAgIGRpc2FibGVkXG4gIH07XG4gIHJldHVybiB1c2VSZW5kZXJFbGVtZW50KCdidXR0b24nLCBjb21wb25lbnRQcm9wcywge1xuICAgIHN0YXRlLFxuICAgIHJlZjogW2ZvcndhcmRlZFJlZiwgYnV0dG9uUmVmXSxcbiAgICBwcm9wczogW2VsZW1lbnRQcm9wcywgZ2V0QnV0dG9uUHJvcHNdXG4gIH0pO1xufSk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBCdXR0b24uZGlzcGxheU5hbWUgPSBcIkJ1dHRvblwiOyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IGlzSFRNTEVsZW1lbnQgfSBmcm9tICdAZmxvYXRpbmctdWkvdXRpbHMvZG9tJztcbmltcG9ydCB7IHVzZVN0YWJsZUNhbGxiYWNrIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlU3RhYmxlQ2FsbGJhY2snO1xuaW1wb3J0IHsgZXJyb3IgfSBmcm9tICdAYmFzZS11aS91dGlscy9lcnJvcic7XG5pbXBvcnQgeyBTYWZlUmVhY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy9zYWZlUmVhY3QnO1xuaW1wb3J0IHsgdXNlSXNvTGF5b3V0RWZmZWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0JztcbmltcG9ydCB7IG1ha2VFdmVudFByZXZlbnRhYmxlLCBtZXJnZVByb3BzIH0gZnJvbSBcIi4uLy4uL21lcmdlLXByb3BzL2luZGV4Lm1qc1wiO1xuaW1wb3J0IHsgdXNlQ29tcG9zaXRlUm9vdENvbnRleHQgfSBmcm9tIFwiLi4vY29tcG9zaXRlL3Jvb3QvQ29tcG9zaXRlUm9vdENvbnRleHQubWpzXCI7XG5pbXBvcnQgeyB1c2VGb2N1c2FibGVXaGVuRGlzYWJsZWQgfSBmcm9tIFwiLi4vLi4vdXRpbHMvdXNlRm9jdXNhYmxlV2hlbkRpc2FibGVkLm1qc1wiO1xuaW1wb3J0IHsgZGlzcGF0Y2hDbGlja1dpdGhNb2RpZmllcnMgfSBmcm9tIFwiLi4vLi4vdXRpbHMvZGlzcGF0Y2hDbGlja1dpdGhNb2RpZmllcnMubWpzXCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlQnV0dG9uKHBhcmFtZXRlcnMgPSB7fSkge1xuICBjb25zdCB7XG4gICAgZGlzYWJsZWQgPSBmYWxzZSxcbiAgICBmb2N1c2FibGVXaGVuRGlzYWJsZWQsXG4gICAgdGFiSW5kZXggPSAwLFxuICAgIG5hdGl2ZTogaXNOYXRpdmVCdXR0b24gPSB0cnVlLFxuICAgIGNvbXBvc2l0ZTogY29tcG9zaXRlUHJvcFxuICB9ID0gcGFyYW1ldGVycztcbiAgY29uc3QgZWxlbWVudFJlZiA9IFJlYWN0LnVzZVJlZihudWxsKTtcbiAgY29uc3QgY29tcG9zaXRlUm9vdENvbnRleHQgPSB1c2VDb21wb3NpdGVSb290Q29udGV4dCh0cnVlKTtcbiAgY29uc3QgaXNDb21wb3NpdGVJdGVtID0gY29tcG9zaXRlUHJvcCA/PyBjb21wb3NpdGVSb290Q29udGV4dCAhPT0gdW5kZWZpbmVkO1xuICBjb25zdCB7XG4gICAgcHJvcHM6IGZvY3VzYWJsZVdoZW5EaXNhYmxlZFByb3BzXG4gIH0gPSB1c2VGb2N1c2FibGVXaGVuRGlzYWJsZWQoe1xuICAgIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCxcbiAgICBkaXNhYmxlZCxcbiAgICBjb21wb3NpdGU6IGlzQ29tcG9zaXRlSXRlbSxcbiAgICB0YWJJbmRleCxcbiAgICBpc05hdGl2ZUJ1dHRvblxuICB9KTtcbiAgaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSAncHJvZHVjdGlvbicpIHtcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcmVhY3QtaG9va3MvcnVsZXMtb2YtaG9va3NcbiAgICBSZWFjdC51c2VFZmZlY3QoKCkgPT4ge1xuICAgICAgaWYgKCFlbGVtZW50UmVmLmN1cnJlbnQpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgaXNCdXR0b25UYWcgPSBpc0J1dHRvbkVsZW1lbnQoZWxlbWVudFJlZi5jdXJyZW50KTtcbiAgICAgIGlmIChpc05hdGl2ZUJ1dHRvbikge1xuICAgICAgICBpZiAoIWlzQnV0dG9uVGFnKSB7XG4gICAgICAgICAgY29uc3Qgb3duZXJTdGFja01lc3NhZ2UgPSBTYWZlUmVhY3QuY2FwdHVyZU93bmVyU3RhY2s/LigpIHx8ICcnO1xuICAgICAgICAgIGNvbnN0IG1lc3NhZ2UgPSAnQSBjb21wb25lbnQgdGhhdCBhY3RzIGFzIGEgYnV0dG9uIGV4cGVjdGVkIGEgbmF0aXZlIDxidXR0b24+IGJlY2F1c2UgdGhlICcgKyAnYG5hdGl2ZUJ1dHRvbmAgcHJvcCBpcyB0cnVlLiBSZW5kZXJpbmcgYSBub24tPGJ1dHRvbj4gcmVtb3ZlcyBuYXRpdmUgYnV0dG9uICcgKyAnc2VtYW50aWNzLCB3aGljaCBjYW4gaW1wYWN0IGZvcm1zIGFuZCBhY2Nlc3NpYmlsaXR5LiBVc2UgYSByZWFsIDxidXR0b24+IGluIHRoZSAnICsgJ2ByZW5kZXJgIHByb3AsIG9yIHNldCBgbmF0aXZlQnV0dG9uYCB0byBgZmFsc2VgLic7XG4gICAgICAgICAgZXJyb3IoYCR7bWVzc2FnZX0ke293bmVyU3RhY2tNZXNzYWdlfWApO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGlzQnV0dG9uVGFnKSB7XG4gICAgICAgIGNvbnN0IG93bmVyU3RhY2tNZXNzYWdlID0gU2FmZVJlYWN0LmNhcHR1cmVPd25lclN0YWNrPy4oKSB8fCAnJztcbiAgICAgICAgY29uc3QgbWVzc2FnZSA9ICdBIGNvbXBvbmVudCB0aGF0IGFjdHMgYXMgYSBidXR0b24gZXhwZWN0ZWQgYSBub24tPGJ1dHRvbj4gYmVjYXVzZSB0aGUgYG5hdGl2ZUJ1dHRvbmAgJyArICdwcm9wIGlzIGZhbHNlLiBSZW5kZXJpbmcgYSA8YnV0dG9uPiBrZWVwcyBuYXRpdmUgYmVoYXZpb3Igd2hpbGUgQmFzZSBVSSBhcHBsaWVzICcgKyAnbm9uLW5hdGl2ZSBhdHRyaWJ1dGVzIGFuZCBoYW5kbGVycywgd2hpY2ggY2FuIGFkZCB1bmludGVuZGVkIGV4dHJhIGF0dHJpYnV0ZXMgKHN1Y2ggJyArICdhcyBgcm9sZWAgb3IgYGFyaWEtZGlzYWJsZWRgKS4gVXNlIGEgbm9uLTxidXR0b24+IGluIHRoZSBgcmVuZGVyYCBwcm9wLCBvciBzZXQgJyArICdgbmF0aXZlQnV0dG9uYCB0byBgdHJ1ZWAuJztcbiAgICAgICAgZXJyb3IoYCR7bWVzc2FnZX0ke293bmVyU3RhY2tNZXNzYWdlfWApO1xuICAgICAgfVxuICAgIH0sIFtpc05hdGl2ZUJ1dHRvbl0pO1xuICB9XG5cbiAgLy8gaGFuZGxlcyBhIGRpc2FibGVkIGNvbXBvc2l0ZSBidXR0b24gcmVuZGVyaW5nIGFub3RoZXIgYnV0dG9uLCBlLmcuXG4gIC8vIDxUb29sYmFyLkJ1dHRvbiBkaXNhYmxlZCByZW5kZXI9ezxNZW51LlRyaWdnZXIgLz59IC8+XG4gIC8vIHRoZSBgZGlzYWJsZWRgIHByb3AgbmVlZHMgdG8gcGFzcyB0aHJvdWdoIDIgYHVzZUJ1dHRvbmBzIHRoZW4gZmluYWxseVxuICAvLyBkZWxldGUgdGhlIGBkaXNhYmxlZGAgYXR0cmlidXRlIGZyb20gRE9NXG4gIGNvbnN0IHVwZGF0ZURpc2FibGVkID0gUmVhY3QudXNlQ2FsbGJhY2soKCkgPT4ge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBlbGVtZW50UmVmLmN1cnJlbnQ7XG4gICAgaWYgKCFpc0J1dHRvbkVsZW1lbnQoZWxlbWVudCkpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGlzQ29tcG9zaXRlSXRlbSAmJiBkaXNhYmxlZCAmJiBmb2N1c2FibGVXaGVuRGlzYWJsZWRQcm9wcy5kaXNhYmxlZCA9PT0gdW5kZWZpbmVkICYmIGVsZW1lbnQuZGlzYWJsZWQpIHtcbiAgICAgIGVsZW1lbnQuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB9XG4gIH0sIFtkaXNhYmxlZCwgZm9jdXNhYmxlV2hlbkRpc2FibGVkUHJvcHMuZGlzYWJsZWQsIGlzQ29tcG9zaXRlSXRlbV0pO1xuICB1c2VJc29MYXlvdXRFZmZlY3QodXBkYXRlRGlzYWJsZWQsIFt1cGRhdGVEaXNhYmxlZF0pO1xuICBjb25zdCBnZXRCdXR0b25Qcm9wcyA9IFJlYWN0LnVzZUNhbGxiYWNrKChleHRlcm5hbFByb3BzID0ge30pID0+IHtcbiAgICBjb25zdCB7XG4gICAgICBvbkNsaWNrOiBleHRlcm5hbE9uQ2xpY2ssXG4gICAgICBvbk1vdXNlRG93bjogZXh0ZXJuYWxPbk1vdXNlRG93bixcbiAgICAgIG9uS2V5VXA6IGV4dGVybmFsT25LZXlVcCxcbiAgICAgIG9uS2V5RG93bjogZXh0ZXJuYWxPbktleURvd24sXG4gICAgICBvblBvaW50ZXJEb3duOiBleHRlcm5hbE9uUG9pbnRlckRvd24sXG4gICAgICAuLi5vdGhlckV4dGVybmFsUHJvcHNcbiAgICB9ID0gZXh0ZXJuYWxQcm9wcztcbiAgICByZXR1cm4gbWVyZ2VQcm9wcyh7XG4gICAgICBvbkNsaWNrKGV2ZW50KSB7XG4gICAgICAgIGlmIChkaXNhYmxlZCkge1xuICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGV4dGVybmFsT25DbGljaz8uKGV2ZW50KTtcbiAgICAgIH0sXG4gICAgICBvbk1vdXNlRG93bihldmVudCkge1xuICAgICAgICBpZiAoIWRpc2FibGVkKSB7XG4gICAgICAgICAgZXh0ZXJuYWxPbk1vdXNlRG93bj8uKGV2ZW50KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIG9uS2V5RG93bihldmVudCkge1xuICAgICAgICBpZiAoZGlzYWJsZWQpIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgbWFrZUV2ZW50UHJldmVudGFibGUoZXZlbnQpO1xuICAgICAgICBleHRlcm5hbE9uS2V5RG93bj8uKGV2ZW50KTtcbiAgICAgICAgaWYgKGV2ZW50LmJhc2VVSUhhbmRsZXJQcmV2ZW50ZWQpIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgaXNDdXJyZW50VGFyZ2V0ID0gZXZlbnQudGFyZ2V0ID09PSBldmVudC5jdXJyZW50VGFyZ2V0O1xuICAgICAgICBjb25zdCBjdXJyZW50VGFyZ2V0ID0gZXZlbnQuY3VycmVudFRhcmdldDtcbiAgICAgICAgY29uc3QgaXNCdXR0b24gPSBpc0J1dHRvbkVsZW1lbnQoY3VycmVudFRhcmdldCk7XG4gICAgICAgIGNvbnN0IGlzTGluayA9ICFpc05hdGl2ZUJ1dHRvbiAmJiBpc1ZhbGlkTGlua0VsZW1lbnQoY3VycmVudFRhcmdldCk7XG4gICAgICAgIGNvbnN0IHNob3VsZENsaWNrID0gaXNDdXJyZW50VGFyZ2V0ICYmIChpc05hdGl2ZUJ1dHRvbiA/IGlzQnV0dG9uIDogIWlzTGluayk7XG4gICAgICAgIGNvbnN0IGlzRW50ZXJLZXkgPSBldmVudC5rZXkgPT09ICdFbnRlcic7XG4gICAgICAgIGNvbnN0IGlzU3BhY2VLZXkgPSBldmVudC5rZXkgPT09ICcgJztcbiAgICAgICAgY29uc3Qgcm9sZSA9IGN1cnJlbnRUYXJnZXQuZ2V0QXR0cmlidXRlKCdyb2xlJyk7XG4gICAgICAgIGNvbnN0IGlzVGV4dE5hdmlnYXRpb25Sb2xlID0gcm9sZT8uc3RhcnRzV2l0aCgnbWVudWl0ZW0nKSB8fCByb2xlID09PSAnb3B0aW9uJyB8fCByb2xlID09PSAnZ3JpZGNlbGwnO1xuICAgICAgICBpZiAoaXNDdXJyZW50VGFyZ2V0ICYmIGlzQ29tcG9zaXRlSXRlbSAmJiBpc1NwYWNlS2V5KSB7XG4gICAgICAgICAgaWYgKGV2ZW50LmRlZmF1bHRQcmV2ZW50ZWQgJiYgaXNUZXh0TmF2aWdhdGlvblJvbGUpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgICAgICAgIC8vIE9ubHkgYSBuYXRpdmUtbW9kZSBpdGVtIHRoYXQgaXNuJ3QgYSByZWFsIDxidXR0b24+IGlzIGV4Y2x1ZGVkLlxuICAgICAgICAgIGlmICghaXNOYXRpdmVCdXR0b24gfHwgaXNCdXR0b24pIHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnRCYXNlVUlIYW5kbGVyKCk7XG4gICAgICAgICAgICBkaXNwYXRjaENsaWNrV2l0aE1vZGlmaWVycyhjdXJyZW50VGFyZ2V0LCBldmVudCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEtleWJvYXJkIGFjY2Vzc2liaWxpdHkgZm9yIG5hdGl2ZSBhbmQgbm9uLW5hdGl2ZSBlbGVtZW50cy5cbiAgICAgICAgaWYgKCFzaG91bGRDbGljayB8fCBpc05hdGl2ZUJ1dHRvbiB8fCAhaXNTcGFjZUtleSAmJiAhaXNFbnRlcktleSkge1xuICAgICAgICAgIC8vIFNwYWNlIGFjdGl2YXRlcyBsaW5rcyBvbiBrZXl1cCAoYHJvbGU9XCJidXR0b25cImAgc2VtYW50aWNzLCBtYXRjaGluZyB0aGVcbiAgICAgICAgICAvLyBjb21wb3NpdGUgcGF0aCk7IHByZXZlbnQgdGhlIHBhZ2Ugc2Nyb2xsIFNwYWNlIHdvdWxkIG90aGVyd2lzZSB0cmlnZ2VyLlxuICAgICAgICAgIC8vIEVudGVyIGlzIGxlZnQgdG8gdGhlIGJyb3dzZXIncyBuYXRpdmUgbGluayBhY3RpdmF0aW9uLlxuICAgICAgICAgIGlmIChpc0N1cnJlbnRUYXJnZXQgJiYgaXNMaW5rICYmIGlzU3BhY2VLZXkpIHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIE1hdGNoIG5hdGl2ZSBidXR0b25zOiBwcmV2ZW50aW5nIHRoZSBrZXlkb3duJ3MgZGVmYXVsdCBjYW5jZWxzIGFjdGl2YXRpb24uXG4gICAgICAgIGlmIChldmVudC5kZWZhdWx0UHJldmVudGVkKSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGlmIChpc0VudGVyS2V5KSB7XG4gICAgICAgICAgZXZlbnQucHJldmVudEJhc2VVSUhhbmRsZXIoKTtcbiAgICAgICAgICBkaXNwYXRjaENsaWNrV2l0aE1vZGlmaWVycyhjdXJyZW50VGFyZ2V0LCBldmVudCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBvbktleVVwKGV2ZW50KSB7XG4gICAgICAgIGlmIChkaXNhYmxlZCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIGNhbGxpbmcgcHJldmVudERlZmF1bHQgaW4ga2V5VXAgb24gYSA8YnV0dG9uPiB3aWxsIG5vdCBkaXNwYXRjaCBhIGNsaWNrIGV2ZW50IGlmIFNwYWNlIGlzIHByZXNzZWRcbiAgICAgICAgLy8gaHR0cHM6Ly9jb2Rlc2FuZGJveC5pby9wL3NhbmRib3gvYnV0dG9uLWtleXVwLXByZXZlbnRkZWZhdWx0LWRuN2YwXG4gICAgICAgIG1ha2VFdmVudFByZXZlbnRhYmxlKGV2ZW50KTtcbiAgICAgICAgZXh0ZXJuYWxPbktleVVwPy4oZXZlbnQpO1xuICAgICAgICBpZiAoZXZlbnQudGFyZ2V0ID09PSBldmVudC5jdXJyZW50VGFyZ2V0ICYmIGlzTmF0aXZlQnV0dG9uICYmIGlzQ29tcG9zaXRlSXRlbSAmJiBpc0J1dHRvbkVsZW1lbnQoZXZlbnQuY3VycmVudFRhcmdldCkgJiYgZXZlbnQua2V5ID09PSAnICcpIHtcbiAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAoZXZlbnQuYmFzZVVJSGFuZGxlclByZXZlbnRlZCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEtleWJvYXJkIGFjY2Vzc2liaWxpdHkgZm9yIG5vbiBpbnRlcmFjdGl2ZSBlbGVtZW50cy5cbiAgICAgICAgLy8gTWF0Y2ggbmF0aXZlIGJ1dHRvbnM6IHByZXZlbnRpbmcgdGhlIGtleXVwJ3MgZGVmYXVsdCBjYW5jZWxzIFNwYWNlIGFjdGl2YXRpb24uXG4gICAgICAgIC8vIExpbWl0YXRpb246IHVubGlrZSBhIG5hdGl2ZSA8YnV0dG9uPiwgYSBwcmV2ZW50ZWQgKmtleWRvd24qIGNhbm5vdCBjYW5jZWwgdGhlXG4gICAgICAgIC8vIGFjdGl2YXRpb24gXHUyMDE0IG5vIHN0YXRlIGlzIGtlcHQgYmV0d2VlbiBrZXlkb3duIGFuZCBrZXl1cCwgc28gd2UgY2FuJ3QgdGVsbFxuICAgICAgICAvLyB3aGV0aGVyIHRoZSBrZXlkb3duIHdhcyBwcmV2ZW50ZWQgb3IgZXZlbiBoYXBwZW5lZCBvbiB0aGlzIGVsZW1lbnQuXG4gICAgICAgIGlmIChldmVudC50YXJnZXQgPT09IGV2ZW50LmN1cnJlbnRUYXJnZXQgJiYgIWlzTmF0aXZlQnV0dG9uICYmICFpc0NvbXBvc2l0ZUl0ZW0gJiYgIWV2ZW50LmRlZmF1bHRQcmV2ZW50ZWQgJiYgZXZlbnQua2V5ID09PSAnICcpIHtcbiAgICAgICAgICBldmVudC5wcmV2ZW50QmFzZVVJSGFuZGxlcigpO1xuICAgICAgICAgIGRpc3BhdGNoQ2xpY2tXaXRoTW9kaWZpZXJzKGV2ZW50LmN1cnJlbnRUYXJnZXQsIGV2ZW50KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIG9uUG9pbnRlckRvd24oZXZlbnQpIHtcbiAgICAgICAgaWYgKGRpc2FibGVkKSB7XG4gICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgZXh0ZXJuYWxPblBvaW50ZXJEb3duPy4oZXZlbnQpO1xuICAgICAgfVxuICAgIH0sIGlzTmF0aXZlQnV0dG9uID8ge1xuICAgICAgdHlwZTogJ2J1dHRvbidcbiAgICB9IDoge1xuICAgICAgcm9sZTogJ2J1dHRvbidcbiAgICB9LCBmb2N1c2FibGVXaGVuRGlzYWJsZWRQcm9wcywgb3RoZXJFeHRlcm5hbFByb3BzKTtcbiAgfSwgW2Rpc2FibGVkLCBmb2N1c2FibGVXaGVuRGlzYWJsZWRQcm9wcywgaXNDb21wb3NpdGVJdGVtLCBpc05hdGl2ZUJ1dHRvbl0pO1xuICBjb25zdCBidXR0b25SZWYgPSB1c2VTdGFibGVDYWxsYmFjayhlbGVtZW50ID0+IHtcbiAgICBlbGVtZW50UmVmLmN1cnJlbnQgPSBlbGVtZW50O1xuICAgIHVwZGF0ZURpc2FibGVkKCk7XG4gIH0pO1xuICByZXR1cm4ge1xuICAgIGdldEJ1dHRvblByb3BzLFxuICAgIGJ1dHRvblJlZlxuICB9O1xufVxuZnVuY3Rpb24gaXNCdXR0b25FbGVtZW50KGVsZW0pIHtcbiAgcmV0dXJuIGlzSFRNTEVsZW1lbnQoZWxlbSkgJiYgZWxlbS50YWdOYW1lID09PSAnQlVUVE9OJztcbn1cbmZ1bmN0aW9uIGlzVmFsaWRMaW5rRWxlbWVudChlbGVtKSB7XG4gIHJldHVybiBpc0hUTUxFbGVtZW50KGVsZW0pICYmIGVsZW0udGFnTmFtZSA9PT0gJ0EnICYmIEJvb2xlYW4oZWxlbS5ocmVmKTtcbn0iLCAiZnVuY3Rpb24gaGFzV2luZG93KCkge1xuICByZXR1cm4gdHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCc7XG59XG5mdW5jdGlvbiBnZXROb2RlTmFtZShub2RlKSB7XG4gIGlmIChpc05vZGUobm9kZSkpIHtcbiAgICByZXR1cm4gKG5vZGUubm9kZU5hbWUgfHwgJycpLnRvTG93ZXJDYXNlKCk7XG4gIH1cbiAgLy8gTW9ja2VkIG5vZGVzIGluIHRlc3RpbmcgZW52aXJvbm1lbnRzIG1heSBub3QgYmUgaW5zdGFuY2VzIG9mIE5vZGUuIEJ5XG4gIC8vIHJldHVybmluZyBgI2RvY3VtZW50YCBhbiBpbmZpbml0ZSBsb29wIHdvbid0IG9jY3VyLlxuICAvLyBodHRwczovL2dpdGh1Yi5jb20vZmxvYXRpbmctdWkvZmxvYXRpbmctdWkvaXNzdWVzLzIzMTdcbiAgcmV0dXJuICcjZG9jdW1lbnQnO1xufVxuZnVuY3Rpb24gZ2V0V2luZG93KG5vZGUpIHtcbiAgdmFyIF9ub2RlJG93bmVyRG9jdW1lbnQ7XG4gIHJldHVybiAobm9kZSA9PSBudWxsIHx8IChfbm9kZSRvd25lckRvY3VtZW50ID0gbm9kZS5vd25lckRvY3VtZW50KSA9PSBudWxsID8gdm9pZCAwIDogX25vZGUkb3duZXJEb2N1bWVudC5kZWZhdWx0VmlldykgfHwgd2luZG93O1xufVxuZnVuY3Rpb24gZ2V0RG9jdW1lbnRFbGVtZW50KG5vZGUpIHtcbiAgdmFyIF9yZWY7XG4gIHJldHVybiAoX3JlZiA9IChpc05vZGUobm9kZSkgPyBub2RlLm93bmVyRG9jdW1lbnQgOiBub2RlLmRvY3VtZW50KSB8fCB3aW5kb3cuZG9jdW1lbnQpID09IG51bGwgPyB2b2lkIDAgOiBfcmVmLmRvY3VtZW50RWxlbWVudDtcbn1cbmZ1bmN0aW9uIGlzTm9kZSh2YWx1ZSkge1xuICBpZiAoIWhhc1dpbmRvdygpKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIHJldHVybiB2YWx1ZSBpbnN0YW5jZW9mIE5vZGUgfHwgdmFsdWUgaW5zdGFuY2VvZiBnZXRXaW5kb3codmFsdWUpLk5vZGU7XG59XG5mdW5jdGlvbiBpc0VsZW1lbnQodmFsdWUpIHtcbiAgaWYgKCFoYXNXaW5kb3coKSkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICByZXR1cm4gdmFsdWUgaW5zdGFuY2VvZiBFbGVtZW50IHx8IHZhbHVlIGluc3RhbmNlb2YgZ2V0V2luZG93KHZhbHVlKS5FbGVtZW50O1xufVxuZnVuY3Rpb24gaXNIVE1MRWxlbWVudCh2YWx1ZSkge1xuICBpZiAoIWhhc1dpbmRvdygpKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIHJldHVybiB2YWx1ZSBpbnN0YW5jZW9mIEhUTUxFbGVtZW50IHx8IHZhbHVlIGluc3RhbmNlb2YgZ2V0V2luZG93KHZhbHVlKS5IVE1MRWxlbWVudDtcbn1cbmZ1bmN0aW9uIGlzU2hhZG93Um9vdCh2YWx1ZSkge1xuICBpZiAoIWhhc1dpbmRvdygpIHx8IHR5cGVvZiBTaGFkb3dSb290ID09PSAndW5kZWZpbmVkJykge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuICByZXR1cm4gdmFsdWUgaW5zdGFuY2VvZiBTaGFkb3dSb290IHx8IHZhbHVlIGluc3RhbmNlb2YgZ2V0V2luZG93KHZhbHVlKS5TaGFkb3dSb290O1xufVxuZnVuY3Rpb24gaXNPdmVyZmxvd0VsZW1lbnQoZWxlbWVudCkge1xuICBjb25zdCB7XG4gICAgb3ZlcmZsb3csXG4gICAgb3ZlcmZsb3dYLFxuICAgIG92ZXJmbG93WSxcbiAgICBkaXNwbGF5XG4gIH0gPSBnZXRDb21wdXRlZFN0eWxlKGVsZW1lbnQpO1xuICByZXR1cm4gL2F1dG98c2Nyb2xsfG92ZXJsYXl8aGlkZGVufGNsaXAvLnRlc3Qob3ZlcmZsb3cgKyBvdmVyZmxvd1kgKyBvdmVyZmxvd1gpICYmIGRpc3BsYXkgIT09ICdpbmxpbmUnICYmIGRpc3BsYXkgIT09ICdjb250ZW50cyc7XG59XG5mdW5jdGlvbiBpc1RhYmxlRWxlbWVudChlbGVtZW50KSB7XG4gIHJldHVybiAvXih0YWJsZXx0ZHx0aCkkLy50ZXN0KGdldE5vZGVOYW1lKGVsZW1lbnQpKTtcbn1cbmZ1bmN0aW9uIGlzVG9wTGF5ZXIoZWxlbWVudCkge1xuICB0cnkge1xuICAgIGlmIChlbGVtZW50Lm1hdGNoZXMoJzpwb3BvdmVyLW9wZW4nKSkge1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICB9IGNhdGNoIChfZSkge1xuICAgIC8vIG5vLW9wXG4gIH1cbiAgdHJ5IHtcbiAgICByZXR1cm4gZWxlbWVudC5tYXRjaGVzKCc6bW9kYWwnKTtcbiAgfSBjYXRjaCAoX2UpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cbmNvbnN0IHdpbGxDaGFuZ2VSZSA9IC90cmFuc2Zvcm18dHJhbnNsYXRlfHNjYWxlfHJvdGF0ZXxwZXJzcGVjdGl2ZXxmaWx0ZXIvO1xuY29uc3QgY29udGFpblJlID0gL3BhaW50fGxheW91dHxzdHJpY3R8Y29udGVudC87XG5jb25zdCBpc05vdE5vbmUgPSB2YWx1ZSA9PiAhIXZhbHVlICYmIHZhbHVlICE9PSAnbm9uZSc7XG5sZXQgaXNXZWJLaXRWYWx1ZTtcbmZ1bmN0aW9uIGlzQ29udGFpbmluZ0Jsb2NrKGVsZW1lbnRPckNzcykge1xuICBjb25zdCBjc3MgPSBpc0VsZW1lbnQoZWxlbWVudE9yQ3NzKSA/IGdldENvbXB1dGVkU3R5bGUoZWxlbWVudE9yQ3NzKSA6IGVsZW1lbnRPckNzcztcblxuICAvLyBodHRwczovL2RldmVsb3Blci5tb3ppbGxhLm9yZy9lbi1VUy9kb2NzL1dlYi9DU1MvQ29udGFpbmluZ19ibG9jayNpZGVudGlmeWluZ190aGVfY29udGFpbmluZ19ibG9ja1xuICAvLyBodHRwczovL2RyYWZ0cy5jc3N3Zy5vcmcvY3NzLXRyYW5zZm9ybXMtMi8jaW5kaXZpZHVhbC10cmFuc2Zvcm1zXG4gIHJldHVybiBpc05vdE5vbmUoY3NzLnRyYW5zZm9ybSkgfHwgaXNOb3ROb25lKGNzcy50cmFuc2xhdGUpIHx8IGlzTm90Tm9uZShjc3Muc2NhbGUpIHx8IGlzTm90Tm9uZShjc3Mucm90YXRlKSB8fCBpc05vdE5vbmUoY3NzLnBlcnNwZWN0aXZlKSB8fCAhaXNXZWJLaXQoKSAmJiAoaXNOb3ROb25lKGNzcy5iYWNrZHJvcEZpbHRlcikgfHwgaXNOb3ROb25lKGNzcy5maWx0ZXIpKSB8fCB3aWxsQ2hhbmdlUmUudGVzdChjc3Mud2lsbENoYW5nZSB8fCAnJykgfHwgY29udGFpblJlLnRlc3QoY3NzLmNvbnRhaW4gfHwgJycpO1xufVxuZnVuY3Rpb24gZ2V0Q29udGFpbmluZ0Jsb2NrKGVsZW1lbnQpIHtcbiAgbGV0IGN1cnJlbnROb2RlID0gZ2V0UGFyZW50Tm9kZShlbGVtZW50KTtcbiAgd2hpbGUgKGlzSFRNTEVsZW1lbnQoY3VycmVudE5vZGUpICYmICFpc0xhc3RUcmF2ZXJzYWJsZU5vZGUoY3VycmVudE5vZGUpKSB7XG4gICAgaWYgKGlzQ29udGFpbmluZ0Jsb2NrKGN1cnJlbnROb2RlKSkge1xuICAgICAgcmV0dXJuIGN1cnJlbnROb2RlO1xuICAgIH0gZWxzZSBpZiAoaXNUb3BMYXllcihjdXJyZW50Tm9kZSkpIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICBjdXJyZW50Tm9kZSA9IGdldFBhcmVudE5vZGUoY3VycmVudE5vZGUpO1xuICB9XG4gIHJldHVybiBudWxsO1xufVxuZnVuY3Rpb24gaXNXZWJLaXQoKSB7XG4gIGlmIChpc1dlYktpdFZhbHVlID09IG51bGwpIHtcbiAgICBpc1dlYktpdFZhbHVlID0gdHlwZW9mIENTUyAhPT0gJ3VuZGVmaW5lZCcgJiYgQ1NTLnN1cHBvcnRzICYmIENTUy5zdXBwb3J0cygnLXdlYmtpdC1iYWNrZHJvcC1maWx0ZXInLCAnbm9uZScpO1xuICB9XG4gIHJldHVybiBpc1dlYktpdFZhbHVlO1xufVxuZnVuY3Rpb24gaXNMYXN0VHJhdmVyc2FibGVOb2RlKG5vZGUpIHtcbiAgcmV0dXJuIC9eKGh0bWx8Ym9keXwjZG9jdW1lbnQpJC8udGVzdChnZXROb2RlTmFtZShub2RlKSk7XG59XG5mdW5jdGlvbiBnZXRDb21wdXRlZFN0eWxlKGVsZW1lbnQpIHtcbiAgcmV0dXJuIGdldFdpbmRvdyhlbGVtZW50KS5nZXRDb21wdXRlZFN0eWxlKGVsZW1lbnQpO1xufVxuZnVuY3Rpb24gZ2V0Tm9kZVNjcm9sbChlbGVtZW50KSB7XG4gIGlmIChpc0VsZW1lbnQoZWxlbWVudCkpIHtcbiAgICByZXR1cm4ge1xuICAgICAgc2Nyb2xsTGVmdDogZWxlbWVudC5zY3JvbGxMZWZ0LFxuICAgICAgc2Nyb2xsVG9wOiBlbGVtZW50LnNjcm9sbFRvcFxuICAgIH07XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBzY3JvbGxMZWZ0OiBlbGVtZW50LnNjcm9sbFgsXG4gICAgc2Nyb2xsVG9wOiBlbGVtZW50LnNjcm9sbFlcbiAgfTtcbn1cbmZ1bmN0aW9uIGdldFBhcmVudE5vZGUobm9kZSkge1xuICBpZiAoZ2V0Tm9kZU5hbWUobm9kZSkgPT09ICdodG1sJykge1xuICAgIHJldHVybiBub2RlO1xuICB9XG4gIGNvbnN0IHJlc3VsdCA9XG4gIC8vIFN0ZXAgaW50byB0aGUgc2hhZG93IERPTSBvZiB0aGUgcGFyZW50IG9mIGEgc2xvdHRlZCBub2RlLlxuICBub2RlLmFzc2lnbmVkU2xvdCB8fFxuICAvLyBET00gRWxlbWVudCBkZXRlY3RlZC5cbiAgbm9kZS5wYXJlbnROb2RlIHx8XG4gIC8vIFNoYWRvd1Jvb3QgZGV0ZWN0ZWQuXG4gIGlzU2hhZG93Um9vdChub2RlKSAmJiBub2RlLmhvc3QgfHxcbiAgLy8gRmFsbGJhY2suXG4gIGdldERvY3VtZW50RWxlbWVudChub2RlKTtcbiAgcmV0dXJuIGlzU2hhZG93Um9vdChyZXN1bHQpID8gcmVzdWx0Lmhvc3QgOiByZXN1bHQ7XG59XG5mdW5jdGlvbiBnZXROZWFyZXN0T3ZlcmZsb3dBbmNlc3Rvcihub2RlKSB7XG4gIGNvbnN0IHBhcmVudE5vZGUgPSBnZXRQYXJlbnROb2RlKG5vZGUpO1xuICBpZiAoaXNMYXN0VHJhdmVyc2FibGVOb2RlKHBhcmVudE5vZGUpKSB7XG4gICAgcmV0dXJuIChub2RlLm93bmVyRG9jdW1lbnQgfHwgbm9kZSkuYm9keTtcbiAgfVxuICBpZiAoaXNIVE1MRWxlbWVudChwYXJlbnROb2RlKSAmJiBpc092ZXJmbG93RWxlbWVudChwYXJlbnROb2RlKSkge1xuICAgIHJldHVybiBwYXJlbnROb2RlO1xuICB9XG4gIHJldHVybiBnZXROZWFyZXN0T3ZlcmZsb3dBbmNlc3RvcihwYXJlbnROb2RlKTtcbn1cbmZ1bmN0aW9uIGdldE92ZXJmbG93QW5jZXN0b3JzKG5vZGUsIGxpc3QsIHRyYXZlcnNlSWZyYW1lcykge1xuICB2YXIgX25vZGUkb3duZXJEb2N1bWVudDI7XG4gIGlmIChsaXN0ID09PSB2b2lkIDApIHtcbiAgICBsaXN0ID0gW107XG4gIH1cbiAgaWYgKHRyYXZlcnNlSWZyYW1lcyA9PT0gdm9pZCAwKSB7XG4gICAgdHJhdmVyc2VJZnJhbWVzID0gdHJ1ZTtcbiAgfVxuICBjb25zdCBzY3JvbGxhYmxlQW5jZXN0b3IgPSBnZXROZWFyZXN0T3ZlcmZsb3dBbmNlc3Rvcihub2RlKTtcbiAgY29uc3QgaXNCb2R5ID0gc2Nyb2xsYWJsZUFuY2VzdG9yID09PSAoKF9ub2RlJG93bmVyRG9jdW1lbnQyID0gbm9kZS5vd25lckRvY3VtZW50KSA9PSBudWxsID8gdm9pZCAwIDogX25vZGUkb3duZXJEb2N1bWVudDIuYm9keSk7XG4gIGNvbnN0IHdpbiA9IGdldFdpbmRvdyhzY3JvbGxhYmxlQW5jZXN0b3IpO1xuICBpZiAoaXNCb2R5KSB7XG4gICAgY29uc3QgZnJhbWVFbGVtZW50ID0gZ2V0RnJhbWVFbGVtZW50KHdpbik7XG4gICAgcmV0dXJuIGxpc3QuY29uY2F0KHdpbiwgd2luLnZpc3VhbFZpZXdwb3J0IHx8IFtdLCBpc092ZXJmbG93RWxlbWVudChzY3JvbGxhYmxlQW5jZXN0b3IpID8gc2Nyb2xsYWJsZUFuY2VzdG9yIDogW10sIGZyYW1lRWxlbWVudCAmJiB0cmF2ZXJzZUlmcmFtZXMgPyBnZXRPdmVyZmxvd0FuY2VzdG9ycyhmcmFtZUVsZW1lbnQpIDogW10pO1xuICB9IGVsc2Uge1xuICAgIHJldHVybiBsaXN0LmNvbmNhdChzY3JvbGxhYmxlQW5jZXN0b3IsIGdldE92ZXJmbG93QW5jZXN0b3JzKHNjcm9sbGFibGVBbmNlc3RvciwgW10sIHRyYXZlcnNlSWZyYW1lcykpO1xuICB9XG59XG5mdW5jdGlvbiBnZXRGcmFtZUVsZW1lbnQod2luKSB7XG4gIHJldHVybiB3aW4ucGFyZW50ICYmIE9iamVjdC5nZXRQcm90b3R5cGVPZih3aW4ucGFyZW50KSA/IHdpbi5mcmFtZUVsZW1lbnQgOiBudWxsO1xufVxuXG5leHBvcnQgeyBnZXRDb21wdXRlZFN0eWxlLCBnZXRDb250YWluaW5nQmxvY2ssIGdldERvY3VtZW50RWxlbWVudCwgZ2V0RnJhbWVFbGVtZW50LCBnZXROZWFyZXN0T3ZlcmZsb3dBbmNlc3RvciwgZ2V0Tm9kZU5hbWUsIGdldE5vZGVTY3JvbGwsIGdldE92ZXJmbG93QW5jZXN0b3JzLCBnZXRQYXJlbnROb2RlLCBnZXRXaW5kb3csIGlzQ29udGFpbmluZ0Jsb2NrLCBpc0VsZW1lbnQsIGlzSFRNTEVsZW1lbnQsIGlzTGFzdFRyYXZlcnNhYmxlTm9kZSwgaXNOb2RlLCBpc092ZXJmbG93RWxlbWVudCwgaXNTaGFkb3dSb290LCBpc1RhYmxlRWxlbWVudCwgaXNUb3BMYXllciwgaXNXZWJLaXQgfTtcbiIsICJpbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5cbi8qKlxuICogQSBjbG9uZSBvZiB0aGUgUmVhY3QgbmFtZXNwYWNlIGZvciByZWFkaW5nIEFQSXMgdGhhdCBtYXkgYmUgbWlzc2luZyBpbiBvbGRlclxuICogc3VwcG9ydGVkIFJlYWN0IHZlcnNpb25zLiBCdW5kbGVycyBjYW4gcmV3cml0ZSBkaXJlY3QgYFJlYWN0LnNvbWVOZXdBcGlgXG4gKiByZWFkcyBpbnRvIG5hbWVkIGltcG9ydHMsIHdoaWNoIGJyZWFrcyBSZWFjdCAxNy4gUmVhZGluZyBmcm9tIHRoaXMgY2xvbmVkXG4gKiBvYmplY3Qga2VlcHMgdGhvc2UgbG9va3VwcyBvcHRpb25hbC5cbiAqXG4gKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS9tdWkvbWF0ZXJpYWwtdWkvaXNzdWVzLzQxMTkwI2lzc3VlY29tbWVudC0yMDQwODczMzc5XG4gKi9cbmV4cG9ydCBjb25zdCBTYWZlUmVhY3QgPSB7XG4gIC4uLlJlYWN0XG59OyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmNvbnN0IFVOSU5JVElBTElaRUQgPSB7fTtcblxuLyoqXG4gKiBBIFJlYWN0LnVzZVJlZigpIHRoYXQgaXMgaW5pdGlhbGl6ZWQgd2l0aCBhIGZ1bmN0aW9uLiBOb3RlIHRoYXQgaXQgYWNjZXB0cyBhbiBvcHRpb25hbFxuICogaW5pdGlhbGl6YXRpb24gYXJndW1lbnQsIHNvIHRoZSBpbml0aWFsaXphdGlvbiBmdW5jdGlvbiBkb2Vzbid0IG5lZWQgdG8gYmUgYW4gaW5saW5lIGNsb3N1cmUuXG4gKlxuICogQHVzYWdlXG4gKiAgIGNvbnN0IHJlZiA9IHVzZVJlZldpdGhJbml0KHNvcnRDb2x1bW5zLCBjb2x1bW5zKVxuICovXG5cbmV4cG9ydCBmdW5jdGlvbiB1c2VSZWZXaXRoSW5pdChpbml0LCBpbml0QXJnKSB7XG4gIGNvbnN0IHJlZiA9IFJlYWN0LnVzZVJlZihVTklOSVRJQUxJWkVEKTtcbiAgaWYgKHJlZi5jdXJyZW50ID09PSBVTklOSVRJQUxJWkVEKSB7XG4gICAgcmVmLmN1cnJlbnQgPSBpbml0KGluaXRBcmcpO1xuICB9XG4gIHJldHVybiByZWY7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0IHsgU2FmZVJlYWN0IH0gZnJvbSBcIi4vc2FmZVJlYWN0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlUmVmV2l0aEluaXQgfSBmcm9tIFwiLi91c2VSZWZXaXRoSW5pdC5tanNcIjtcbmNvbnN0IHVzZUluc2VydGlvbkVmZmVjdCA9IFNhZmVSZWFjdC51c2VJbnNlcnRpb25FZmZlY3Q7XG5jb25zdCB1c2VTYWZlSW5zZXJ0aW9uRWZmZWN0ID1cbi8vIFJlYWN0IDE3IGRvZXNuJ3QgaGF2ZSB1c2VJbnNlcnRpb25FZmZlY3QuXG51c2VJbnNlcnRpb25FZmZlY3QgJiZcbi8vIFByZWFjdCByZXBsYWNlcyB1c2VJbnNlcnRpb25FZmZlY3Qgd2l0aCB1c2VMYXlvdXRFZmZlY3QgYW5kIGZpcmVzIHRvbyBsYXRlLlxudXNlSW5zZXJ0aW9uRWZmZWN0ICE9PSBTYWZlUmVhY3QudXNlTGF5b3V0RWZmZWN0ID8gdXNlSW5zZXJ0aW9uRWZmZWN0IDogZm4gPT4gZm4oKTtcbi8qKlxuICogU3RhYmlsaXplcyB0aGUgZnVuY3Rpb24gcGFzc2VkIHNvIGl0J3MgYWx3YXlzIHRoZSBzYW1lIGJldHdlZW4gcmVuZGVycy5cbiAqXG4gKiBUaGUgZnVuY3Rpb24gYmVjb21lcyBub24tcmVhY3RpdmUgdG8gYW55IHZhbHVlcyBpdCBjYXB0dXJlcy5cbiAqIEl0IGNhbiBzYWZlbHkgYmUgcGFzc2VkIGFzIGEgZGVwZW5kZW5jeSBvZiBgUmVhY3QudXNlTWVtb2AgYW5kIGBSZWFjdC51c2VFZmZlY3RgIHdpdGhvdXQgcmUtdHJpZ2dlcmluZyB0aGVtIGlmIGl0cyBjYXB0dXJlZCB2YWx1ZXMgY2hhbmdlLlxuICpcbiAqIFRoZSBmdW5jdGlvbiBtdXN0IG9ubHkgYmUgY2FsbGVkIGluc2lkZSBlZmZlY3RzIGFuZCBldmVudCBoYW5kbGVycywgbmV2ZXIgZHVyaW5nIHJlbmRlciAod2hpY2ggdGhyb3dzIGFuIGVycm9yKS5cbiAqXG4gKiBUaGlzIGhvb2sgaXMgYSBtb3JlIHBlcm1pc3NpdmUgdmVyc2lvbiBvZiBSZWFjdCAxOS4yJ3MgYFJlYWN0LnVzZUVmZmVjdEV2ZW50YCBpbiB0aGF0IGl0IGNhbiBiZSBwYXNzZWQgdGhyb3VnaCBjb250ZXh0cyBhbmQgY2FsbGVkIGluIGV2ZW50IGhhbmRsZXIgcHJvcHMsIG5vdCBqdXN0IGVmZmVjdHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VTdGFibGVDYWxsYmFjayhjYWxsYmFjaykge1xuICBjb25zdCBzdGFibGUgPSB1c2VSZWZXaXRoSW5pdChjcmVhdGVTdGFibGVDYWxsYmFjaykuY3VycmVudDtcbiAgc3RhYmxlLm5leHQgPSBjYWxsYmFjaztcbiAgdXNlU2FmZUluc2VydGlvbkVmZmVjdChzdGFibGUuZWZmZWN0KTtcbiAgcmV0dXJuIHN0YWJsZS50cmFtcG9saW5lO1xufVxuZnVuY3Rpb24gY3JlYXRlU3RhYmxlQ2FsbGJhY2soKSB7XG4gIGNvbnN0IHN0YWJsZSA9IHtcbiAgICBuZXh0OiB1bmRlZmluZWQsXG4gICAgY2FsbGJhY2s6IGFzc2VydE5vdENhbGxlZCxcbiAgICB0cmFtcG9saW5lOiAoLi4uYXJncykgPT4gc3RhYmxlLmNhbGxiYWNrPy4oLi4uYXJncyksXG4gICAgZWZmZWN0OiAoKSA9PiB7XG4gICAgICBzdGFibGUuY2FsbGJhY2sgPSBzdGFibGUubmV4dDtcbiAgICB9XG4gIH07XG4gIHJldHVybiBzdGFibGU7XG59XG5mdW5jdGlvbiBhc3NlcnROb3RDYWxsZWQoKSB7XG4gIGlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gJ3Byb2R1Y3Rpb24nKSB7XG4gICAgLy8gVE9ETzogZml4IG11aS9uby1ndWFyZGVkLXRocm93XG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG11aS9uby1ndWFyZGVkLXRocm93XG4gICAgdGhyb3cgLyogbWluaWZ5LWVycm9yLWRpc2FibGVkICovbmV3IEVycm9yKCdCYXNlIFVJOiBDYW5ub3QgY2FsbCBhbiBldmVudCBoYW5kbGVyIHdoaWxlIHJlbmRlcmluZy4nKTtcbiAgfVxufSIsICJsZXQgbG9nZ2VkTWVzc2FnZXM7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09ICdwcm9kdWN0aW9uJykge1xuICBsb2dnZWRNZXNzYWdlcyA9IG5ldyBTZXQoKTtcbn1cblxuLyoqIENyZWF0ZXMgYSBkZXYtb25seSBsb2dnZXIgdGhhdCB3cml0ZXMgZWFjaCB1bmlxdWUgbWVzc2FnZSB0byBgY29uc29sZVtzZXZlcml0eV1gIG9uY2UuICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlTG9nT25jZShzZXZlcml0eSwgcHJlZml4KSB7XG4gIHJldHVybiBmdW5jdGlvbiBsb2dPbmNlKC4uLm1lc3NhZ2VzKSB7XG4gICAgaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSAncHJvZHVjdGlvbicpIHtcbiAgICAgIGNvbnN0IG1lc3NhZ2UgPSBtZXNzYWdlcy5qb2luKCcgJyk7XG4gICAgICBjb25zdCBvdXRwdXQgPSBwcmVmaXggPyBgJHtwcmVmaXh9OiAke21lc3NhZ2V9YCA6IG1lc3NhZ2U7XG4gICAgICBjb25zdCBrZXkgPSBgJHtzZXZlcml0eX06JHtvdXRwdXR9YDtcbiAgICAgIGlmICghbG9nZ2VkTWVzc2FnZXMuaGFzKGtleSkpIHtcbiAgICAgICAgbG9nZ2VkTWVzc2FnZXMuYWRkKGtleSk7XG4gICAgICAgIGlmIChzZXZlcml0eSA9PT0gJ3dhcm4nKSB7XG4gICAgICAgICAgY29uc29sZS53YXJuKG91dHB1dCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc29sZS5lcnJvcihvdXRwdXQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9O1xufVxuZXhwb3J0IGZ1bmN0aW9uIHJlc2V0KCkge1xuICBsb2dnZWRNZXNzYWdlcz8uY2xlYXIoKTtcbn0iLCAiaW1wb3J0IHsgY3JlYXRlTG9nT25jZSB9IGZyb20gXCIuL2NyZWF0ZUxvZ09uY2UubWpzXCI7XG5leHBvcnQgY29uc3QgZXJyb3IgPSBjcmVhdGVMb2dPbmNlKCdlcnJvcicsICdCYXNlIFVJJyk7XG5leHBvcnQgeyByZXNldCB9IGZyb20gXCIuL2NyZWF0ZUxvZ09uY2UubWpzXCI7IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuY29uc3Qgbm9vcCA9ICgpID0+IHt9O1xuZXhwb3J0IGNvbnN0IHVzZUlzb0xheW91dEVmZmVjdCA9IHR5cGVvZiBkb2N1bWVudCAhPT0gJ3VuZGVmaW5lZCcgPyBSZWFjdC51c2VMYXlvdXRFZmZlY3QgOiBub29wOyIsICJleHBvcnQgZnVuY3Rpb24gbWVyZ2VPYmplY3RzKGEsIGIpIHtcbiAgaWYgKGEgJiYgIWIpIHtcbiAgICByZXR1cm4gYTtcbiAgfVxuICBpZiAoIWEgJiYgYikge1xuICAgIHJldHVybiBiO1xuICB9XG4gIGlmIChhIHx8IGIpIHtcbiAgICByZXR1cm4ge1xuICAgICAgLi4uYSxcbiAgICAgIC4uLmJcbiAgICB9O1xuICB9XG4gIHJldHVybiB1bmRlZmluZWQ7XG59IiwgImltcG9ydCB7IG1lcmdlT2JqZWN0cyB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL21lcmdlT2JqZWN0cyc7XG5jb25zdCBFTVBUWV9QUk9QUyA9IHt9O1xuXG4vKiBlc2xpbnQtZGlzYWJsZSBpZC1kZW55bGlzdCAqL1xuLyoqXG4gKiBNZXJnZXMgbXVsdGlwbGUgc2V0cyBvZiBSZWFjdCBwcm9wcy4gSXQgZm9sbG93cyB0aGUgT2JqZWN0LmFzc2lnbiBwYXR0ZXJuIHdoZXJlIHRoZSByaWdodG1vc3Qgb2JqZWN0J3MgZmllbGRzIG92ZXJ3cml0ZVxuICogdGhlIGNvbmZsaWN0aW5nIG9uZXMgZnJvbSBvdGhlcnMuIFRoaXMgZG9lc24ndCBhcHBseSB0byBldmVudCBoYW5kbGVycywgYGNsYXNzTmFtZWAgYW5kIGBzdHlsZWAgcHJvcHMuXG4gKlxuICogRXZlbnQgaGFuZGxlcnMgYXJlIG1lcmdlZCBhbmQgY2FsbGVkIGluIHJpZ2h0LXRvLWxlZnQgb3JkZXIgKHJpZ2h0bW9zdCBoYW5kbGVyIGV4ZWN1dGVzIGZpcnN0LCBsZWZ0bW9zdCBsYXN0KS5cbiAqIEZvciBSZWFjdCBzeW50aGV0aWMgZXZlbnRzLCB0aGUgcmlnaHRtb3N0IGhhbmRsZXIgY2FuIHByZXZlbnQgcHJpb3IgKGxlZnQtcG9zaXRpb25lZCkgaGFuZGxlcnMgZnJvbSBleGVjdXRpbmdcbiAqIGJ5IGNhbGxpbmcgYGV2ZW50LnByZXZlbnRCYXNlVUlIYW5kbGVyKClgLiBGb3Igbm9uLXN5bnRoZXRpYyBldmVudHMgKGN1c3RvbSBldmVudHMgd2l0aCBwcmltaXRpdmUvb2JqZWN0IHZhbHVlcyksXG4gKiBhbGwgaGFuZGxlcnMgYWx3YXlzIGV4ZWN1dGUgd2l0aG91dCBwcmV2ZW50aW9uIGNhcGFiaWxpdHkuXG4gKlxuICogVGhlIGBjbGFzc05hbWVgIHByb3AgaXMgbWVyZ2VkIGJ5IGNvbmNhdGVuYXRpbmcgY2xhc3NlcyBpbiByaWdodC10by1sZWZ0IG9yZGVyIChyaWdodG1vc3QgY2xhc3MgYXBwZWFycyBmaXJzdCBpbiB0aGUgc3RyaW5nKS5cbiAqIFRoZSBgc3R5bGVgIHByb3AgaXMgbWVyZ2VkIHdpdGggcmlnaHRtb3N0IHN0eWxlcyBvdmVyd3JpdGluZyB0aGUgcHJpb3Igb25lcy5cbiAqXG4gKiBQcm9wcyBjYW4gZWl0aGVyIGJlIHByb3ZpZGVkIGFzIG9iamVjdHMgb3IgYXMgZnVuY3Rpb25zIHRoYXQgdGFrZSB0aGUgcHJldmlvdXMgcHJvcHMgYXMgYW4gYXJndW1lbnQuXG4gKiBUaGUgZnVuY3Rpb24gd2lsbCByZWNlaXZlIHRoZSBtZXJnZWQgcHJvcHMgdXAgdG8gdGhhdCBwb2ludCAoZ29pbmcgZnJvbSBsZWZ0IHRvIHJpZ2h0KTpcbiAqIHNvIGluIHRoZSBjYXNlIG9mIGAob2JqMSwgb2JqMiwgZm4sIG9iajMpYCwgYGZuYCB3aWxsIHJlY2VpdmUgdGhlIG1lcmdlZCBwcm9wcyBvZiBgb2JqMWAgYW5kIGBvYmoyYC5cbiAqIFRoZSBmdW5jdGlvbiBpcyByZXNwb25zaWJsZSBmb3IgY2hhaW5pbmcgZXZlbnQgaGFuZGxlcnMgaWYgbmVlZGVkICh0aGF0IGlzLCB3ZSBkb24ndCBydW4gdGhlIG1lcmdlIGxvZ2ljKS5cbiAqXG4gKiBFdmVudCBoYW5kbGVycyByZXR1cm5lZCBieSB0aGUgZnVuY3Rpb25zIGFyZSBub3QgYXV0b21hdGljYWxseSBwcmV2ZW50ZWQgd2hlbiBgcHJldmVudEJhc2VVSUhhbmRsZXJgIGlzIGNhbGxlZC5cbiAqIFRoZXkgbXVzdCBjaGVjayBgZXZlbnQuYmFzZVVJSGFuZGxlclByZXZlbnRlZGAgdGhlbXNlbHZlcyBhbmQgYmFpbCBvdXQgaWYgaXQncyB0cnVlLlxuICpcbiAqIEBpbXBvcnRhbnQgKipgcmVmYCBpcyBub3QgbWVyZ2VkLioqXG4gKiBAcGFyYW0gYSBQcm9wcyBvYmplY3QgdG8gbWVyZ2UuXG4gKiBAcGFyYW0gYiBQcm9wcyBvYmplY3QgdG8gbWVyZ2UuIFRoZSBmdW5jdGlvbiB3aWxsIG92ZXJ3cml0ZSBjb25mbGljdGluZyBwcm9wcyBmcm9tIGBhYC5cbiAqIEBwYXJhbSBjIFByb3BzIG9iamVjdCB0byBtZXJnZS4gVGhlIGZ1bmN0aW9uIHdpbGwgb3ZlcndyaXRlIGNvbmZsaWN0aW5nIHByb3BzIGZyb20gcHJldmlvdXMgcGFyYW1ldGVycy5cbiAqIEBwYXJhbSBkIFByb3BzIG9iamVjdCB0byBtZXJnZS4gVGhlIGZ1bmN0aW9uIHdpbGwgb3ZlcndyaXRlIGNvbmZsaWN0aW5nIHByb3BzIGZyb20gcHJldmlvdXMgcGFyYW1ldGVycy5cbiAqIEBwYXJhbSBlIFByb3BzIG9iamVjdCB0byBtZXJnZS4gVGhlIGZ1bmN0aW9uIHdpbGwgb3ZlcndyaXRlIGNvbmZsaWN0aW5nIHByb3BzIGZyb20gcHJldmlvdXMgcGFyYW1ldGVycy5cbiAqIEByZXR1cm5zIFRoZSBtZXJnZWQgcHJvcHMuXG4gKiBAcHVibGljXG4gKi9cblxuZXhwb3J0IGZ1bmN0aW9uIG1lcmdlUHJvcHMoYSwgYiwgYywgZCwgZSkge1xuICBpZiAoIWMgJiYgIWQgJiYgIWUgJiYgIWEpIHtcbiAgICByZXR1cm4gY3JlYXRlSW5pdGlhbE1lcmdlZFByb3BzKGIpO1xuICB9XG5cbiAgLy8gV2UgbmVlZCB0byBtdXRhYmx5IG93biBgbWVyZ2VkYC5cbiAgbGV0IG1lcmdlZCA9IGNyZWF0ZUluaXRpYWxNZXJnZWRQcm9wcyhhKTtcbiAgaWYgKGIpIHtcbiAgICBtZXJnZWQgPSBtZXJnZUludG8obWVyZ2VkLCBiKTtcbiAgfVxuICBpZiAoYykge1xuICAgIG1lcmdlZCA9IG1lcmdlSW50byhtZXJnZWQsIGMpO1xuICB9XG4gIGlmIChkKSB7XG4gICAgbWVyZ2VkID0gbWVyZ2VJbnRvKG1lcmdlZCwgZCk7XG4gIH1cbiAgaWYgKGUpIHtcbiAgICBtZXJnZWQgPSBtZXJnZUludG8obWVyZ2VkLCBlKTtcbiAgfVxuICByZXR1cm4gbWVyZ2VkO1xufVxuLyogZXNsaW50LWVuYWJsZSBpZC1kZW55bGlzdCAqL1xuXG4vKipcbiAqIE1lcmdlcyBhbiBhcmJpdHJhcnkgbnVtYmVyIG9mIFJlYWN0IHByb3BzIHVzaW5nIHRoZSBzYW1lIGxvZ2ljIGFzIHtAbGluayBtZXJnZVByb3BzfS5cbiAqIFRoaXMgZnVuY3Rpb24gYWNjZXB0cyBhbiBhcnJheSBvZiBwcm9wcyBpbnN0ZWFkIG9mIGluZGl2aWR1YWwgYXJndW1lbnRzLlxuICpcbiAqIFRoaXMgaGFzIHNsaWdodGx5IGxvd2VyIHBlcmZvcm1hbmNlIHRoYW4ge0BsaW5rIG1lcmdlUHJvcHN9IGR1ZSB0byBhY2NlcHRpbmcgYW4gYXJyYXlcbiAqIGluc3RlYWQgb2YgYSBmaXhlZCBudW1iZXIgb2YgYXJndW1lbnRzLiBQcmVmZXIge0BsaW5rIG1lcmdlUHJvcHN9IHdoZW4gbWVyZ2luZyA1IG9yXG4gKiBmZXdlciBwcm9wIHNldHMgZm9yIGJldHRlciBwZXJmb3JtYW5jZS5cbiAqXG4gKiBAcGFyYW0gcHJvcHMgQXJyYXkgb2YgcHJvcHMgdG8gbWVyZ2UuXG4gKiBAcmV0dXJucyBUaGUgbWVyZ2VkIHByb3BzLlxuICogQHNlZSBtZXJnZVByb3BzXG4gKiBAcHVibGljXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBtZXJnZVByb3BzTihwcm9wcykge1xuICBpZiAocHJvcHMubGVuZ3RoID09PSAwKSB7XG4gICAgcmV0dXJuIEVNUFRZX1BST1BTO1xuICB9XG4gIGlmIChwcm9wcy5sZW5ndGggPT09IDEpIHtcbiAgICByZXR1cm4gY3JlYXRlSW5pdGlhbE1lcmdlZFByb3BzKHByb3BzWzBdKTtcbiAgfVxuXG4gIC8vIFdlIG5lZWQgdG8gbXV0YWJseSBvd24gYG1lcmdlZGAuXG4gIGxldCBtZXJnZWQgPSBjcmVhdGVJbml0aWFsTWVyZ2VkUHJvcHMocHJvcHNbMF0pO1xuICBmb3IgKGxldCBpID0gMTsgaSA8IHByb3BzLmxlbmd0aDsgaSArPSAxKSB7XG4gICAgbWVyZ2VkID0gbWVyZ2VJbnRvKG1lcmdlZCwgcHJvcHNbaV0pO1xuICB9XG4gIHJldHVybiBtZXJnZWQ7XG59XG5mdW5jdGlvbiBjcmVhdGVJbml0aWFsTWVyZ2VkUHJvcHMoaW5wdXRQcm9wcykge1xuICBpZiAoaXNQcm9wc0dldHRlcihpbnB1dFByb3BzKSkge1xuICAgIC8vIEdldHRlci1yZXR1cm5lZCBoYW5kbGVycyBpbnRlbnRpb25hbGx5IGtlZXAgdGhlaXIgZXhpc3Rpbmcgc2VtYW50aWNzLlxuICAgIHJldHVybiB7XG4gICAgICAuLi5pbnB1dFByb3BzKEVNUFRZX1BST1BTKVxuICAgIH07XG4gIH1cbiAgcmV0dXJuIGNvcHlJbml0aWFsUHJvcHMoaW5wdXRQcm9wcyk7XG59XG5mdW5jdGlvbiBtZXJnZUludG8obWVyZ2VkLCBpbnB1dFByb3BzKSB7XG4gIGlmIChpc1Byb3BzR2V0dGVyKGlucHV0UHJvcHMpKSB7XG4gICAgcmV0dXJuIGlucHV0UHJvcHMobWVyZ2VkKTtcbiAgfVxuICByZXR1cm4gbXV0YWJseU1lcmdlSW50byhtZXJnZWQsIGlucHV0UHJvcHMpO1xufVxuZnVuY3Rpb24gY29weUluaXRpYWxQcm9wcyhpbnB1dFByb3BzKSB7XG4gIGNvbnN0IGNvcGllZFByb3BzID0ge1xuICAgIC4uLmlucHV0UHJvcHNcbiAgfTtcblxuICAvLyBgY29waWVkUHJvcHNgIGlzIG91ciBmcmVzaCBvd24tb2JqZWN0IGNvcHksIHNvIGl0ZXJhdGluZyB3aXRoIGBmb3IuLi5pbmAgaXMgc2FmZSBoZXJlLlxuICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZ3VhcmQtZm9yLWluXG4gIGZvciAoY29uc3QgcHJvcE5hbWUgaW4gY29waWVkUHJvcHMpIHtcbiAgICBjb25zdCBwcm9wVmFsdWUgPSBjb3BpZWRQcm9wc1twcm9wTmFtZV07XG4gICAgaWYgKGlzRXZlbnRIYW5kbGVyKHByb3BOYW1lLCBwcm9wVmFsdWUpKSB7XG4gICAgICBjb3BpZWRQcm9wc1twcm9wTmFtZV0gPSB3cmFwRXZlbnRIYW5kbGVyKHByb3BWYWx1ZSk7XG4gICAgfVxuICB9XG4gIHJldHVybiBjb3BpZWRQcm9wcztcbn1cblxuLyoqXG4gKiBNZXJnZXMgdHdvIHNldHMgb2YgcHJvcHMuIEluIGNhc2Ugb2YgY29uZmxpY3RzLCB0aGUgZXh0ZXJuYWwgcHJvcHMgdGFrZSBwcmVjZWRlbmNlLlxuICovXG5mdW5jdGlvbiBtdXRhYmx5TWVyZ2VJbnRvKG1lcmdlZFByb3BzLCBleHRlcm5hbFByb3BzKSB7XG4gIGlmICghZXh0ZXJuYWxQcm9wcykge1xuICAgIHJldHVybiBtZXJnZWRQcm9wcztcbiAgfVxuXG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBndWFyZC1mb3ItaW5cbiAgZm9yIChjb25zdCBwcm9wTmFtZSBpbiBleHRlcm5hbFByb3BzKSB7XG4gICAgY29uc3QgZXh0ZXJuYWxQcm9wVmFsdWUgPSBleHRlcm5hbFByb3BzW3Byb3BOYW1lXTtcbiAgICBzd2l0Y2ggKHByb3BOYW1lKSB7XG4gICAgICBjYXNlICdzdHlsZSc6XG4gICAgICAgIHtcbiAgICAgICAgICBtZXJnZWRQcm9wc1twcm9wTmFtZV0gPSBtZXJnZU9iamVjdHMobWVyZ2VkUHJvcHMuc3R5bGUsIGV4dGVybmFsUHJvcFZhbHVlKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgY2FzZSAnY2xhc3NOYW1lJzpcbiAgICAgICAge1xuICAgICAgICAgIG1lcmdlZFByb3BzW3Byb3BOYW1lXSA9IG1lcmdlQ2xhc3NOYW1lcyhtZXJnZWRQcm9wcy5jbGFzc05hbWUsIGV4dGVybmFsUHJvcFZhbHVlKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgZGVmYXVsdDpcbiAgICAgICAge1xuICAgICAgICAgIGlmIChpc0V2ZW50SGFuZGxlcihwcm9wTmFtZSwgZXh0ZXJuYWxQcm9wVmFsdWUpKSB7XG4gICAgICAgICAgICBtZXJnZWRQcm9wc1twcm9wTmFtZV0gPSBtZXJnZUV2ZW50SGFuZGxlcnMobWVyZ2VkUHJvcHNbcHJvcE5hbWVdLCBleHRlcm5hbFByb3BWYWx1ZSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIG1lcmdlZFByb3BzW3Byb3BOYW1lXSA9IGV4dGVybmFsUHJvcFZhbHVlO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgfVxuICByZXR1cm4gbWVyZ2VkUHJvcHM7XG59XG5mdW5jdGlvbiBpc0V2ZW50SGFuZGxlcihrZXksIHZhbHVlKSB7XG4gIC8vIFRoaXMgYXBwcm9hY2ggaXMgbW9yZSBlZmZpY2llbnQgdGhhbiB1c2luZyBhIHJlZ2V4LlxuICBjb25zdCBjb2RlMCA9IGtleS5jaGFyQ29kZUF0KDApO1xuICBjb25zdCBjb2RlMSA9IGtleS5jaGFyQ29kZUF0KDEpO1xuICBjb25zdCBjb2RlMiA9IGtleS5jaGFyQ29kZUF0KDIpO1xuICByZXR1cm4gY29kZTAgPT09IDExMSAvKiBvICovICYmIGNvZGUxID09PSAxMTAgLyogbiAqLyAmJiBjb2RlMiA+PSA2NSAvKiBBICovICYmIGNvZGUyIDw9IDkwIC8qIFogKi8gJiYgKHR5cGVvZiB2YWx1ZSA9PT0gJ2Z1bmN0aW9uJyB8fCB0eXBlb2YgdmFsdWUgPT09ICd1bmRlZmluZWQnKTtcbn1cbmZ1bmN0aW9uIGlzUHJvcHNHZXR0ZXIoaW5wdXRQcm9wcykge1xuICByZXR1cm4gdHlwZW9mIGlucHV0UHJvcHMgPT09ICdmdW5jdGlvbic7XG59XG5mdW5jdGlvbiBtZXJnZUV2ZW50SGFuZGxlcnMob3VySGFuZGxlciwgdGhlaXJIYW5kbGVyKSB7XG4gIGlmICghdGhlaXJIYW5kbGVyKSB7XG4gICAgcmV0dXJuIG91ckhhbmRsZXI7XG4gIH1cbiAgaWYgKCFvdXJIYW5kbGVyKSB7XG4gICAgcmV0dXJuIHdyYXBFdmVudEhhbmRsZXIodGhlaXJIYW5kbGVyKTtcbiAgfVxuICByZXR1cm4gKC4uLmFyZ3MpID0+IHtcbiAgICBjb25zdCBldmVudCA9IGFyZ3NbMF07XG4gICAgaWYgKGlzU3ludGhldGljRXZlbnQoZXZlbnQpKSB7XG4gICAgICBjb25zdCBiYXNlVUlFdmVudCA9IGV2ZW50O1xuICAgICAgbWFrZUV2ZW50UHJldmVudGFibGUoYmFzZVVJRXZlbnQpO1xuICAgICAgY29uc3QgcmVzdWx0ID0gdGhlaXJIYW5kbGVyKC4uLmFyZ3MpO1xuICAgICAgaWYgKCFiYXNlVUlFdmVudC5iYXNlVUlIYW5kbGVyUHJldmVudGVkKSB7XG4gICAgICAgIG91ckhhbmRsZXI/LiguLi5hcmdzKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiByZXN1bHQ7XG4gICAgfVxuICAgIGNvbnN0IHJlc3VsdCA9IHRoZWlySGFuZGxlciguLi5hcmdzKTtcbiAgICBvdXJIYW5kbGVyPy4oLi4uYXJncyk7XG4gICAgcmV0dXJuIHJlc3VsdDtcbiAgfTtcbn1cbmZ1bmN0aW9uIHdyYXBFdmVudEhhbmRsZXIoaGFuZGxlcikge1xuICBpZiAoIWhhbmRsZXIpIHtcbiAgICByZXR1cm4gaGFuZGxlcjtcbiAgfVxuICByZXR1cm4gKC4uLmFyZ3MpID0+IHtcbiAgICBjb25zdCBldmVudCA9IGFyZ3NbMF07XG4gICAgaWYgKGlzU3ludGhldGljRXZlbnQoZXZlbnQpKSB7XG4gICAgICBtYWtlRXZlbnRQcmV2ZW50YWJsZShldmVudCk7XG4gICAgfVxuICAgIHJldHVybiBoYW5kbGVyKC4uLmFyZ3MpO1xuICB9O1xufVxuZXhwb3J0IGZ1bmN0aW9uIG1ha2VFdmVudFByZXZlbnRhYmxlKGV2ZW50KSB7XG4gIGV2ZW50LnByZXZlbnRCYXNlVUlIYW5kbGVyID0gKCkgPT4ge1xuICAgIGV2ZW50LmJhc2VVSUhhbmRsZXJQcmV2ZW50ZWQgPSB0cnVlO1xuICB9O1xuICByZXR1cm4gZXZlbnQ7XG59XG5leHBvcnQgZnVuY3Rpb24gbWVyZ2VDbGFzc05hbWVzKG91ckNsYXNzTmFtZSwgdGhlaXJDbGFzc05hbWUpIHtcbiAgaWYgKHRoZWlyQ2xhc3NOYW1lKSB7XG4gICAgaWYgKG91ckNsYXNzTmFtZSkge1xuICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIHByZWZlci10ZW1wbGF0ZVxuICAgICAgcmV0dXJuIHRoZWlyQ2xhc3NOYW1lICsgJyAnICsgb3VyQ2xhc3NOYW1lO1xuICAgIH1cbiAgICByZXR1cm4gdGhlaXJDbGFzc05hbWU7XG4gIH1cbiAgcmV0dXJuIG91ckNsYXNzTmFtZTtcbn1cbmZ1bmN0aW9uIGlzU3ludGhldGljRXZlbnQoZXZlbnQpIHtcbiAgcmV0dXJuIGV2ZW50ICE9IG51bGwgJiYgdHlwZW9mIGV2ZW50ID09PSAnb2JqZWN0JyAmJiAnbmF0aXZlRXZlbnQnIGluIGV2ZW50O1xufSIsICIvKipcbiAqIENyZWF0ZXMgYSBmb3JtYXRFcnJvck1lc3NhZ2UgZnVuY3Rpb24gd2l0aCBhIGN1c3RvbSBVUkwgYW5kIHByZWZpeC5cbiAqIEBwYXJhbSBiYXNlVXJsIC0gVGhlIGJhc2UgVVJMIGZvciB0aGUgZXJyb3IgcGFnZSAoZS5nLiwgJ2h0dHBzOi8vYmFzZS11aS5jb20vcHJvZHVjdGlvbi1lcnJvcicpXG4gKiBAcGFyYW0gcHJlZml4IC0gVGhlIHByZWZpeCBmb3IgdGhlIGVycm9yIG1lc3NhZ2UgKGUuZy4sICdCYXNlIFVJJylcbiAqIEByZXR1cm5zIEEgZnVuY3Rpb24gdGhhdCBmb3JtYXRzIGVycm9yIG1lc3NhZ2VzIHdpdGggdGhlIGdpdmVuIFVSTCBhbmQgcHJlZml4XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVGb3JtYXRFcnJvck1lc3NhZ2UoYmFzZVVybCwgcHJlZml4KSB7XG4gIHJldHVybiBmdW5jdGlvbiBmb3JtYXRFcnJvck1lc3NhZ2UoY29kZSwgLi4uYXJncykge1xuICAgIGNvbnN0IHVybCA9IG5ldyBVUkwoYmFzZVVybCk7XG4gICAgdXJsLnNlYXJjaFBhcmFtcy5zZXQoJ2NvZGUnLCBjb2RlLnRvU3RyaW5nKCkpO1xuICAgIGFyZ3MuZm9yRWFjaChhcmcgPT4gdXJsLnNlYXJjaFBhcmFtcy5hcHBlbmQoJ2FyZ3NbXScsIGFyZykpO1xuICAgIHJldHVybiBgJHtwcmVmaXh9IGVycm9yICMke2NvZGV9OyB2aXNpdCAke3VybH0gZm9yIHRoZSBmdWxsIG1lc3NhZ2UuYDtcbiAgfTtcbn1cblxuLyoqXG4gKiBXQVJOSU5HOiBEb24ndCBpbXBvcnQgdGhpcyBkaXJlY3RseS4gSXQncyBpbXBvcnRlZCBieSB0aGUgY29kZSBnZW5lcmF0ZWQgYnlcbiAqIGBAbXVpL2ludGVybmFsLWJhYmVsLXBsdWdpbi1taW5pZnktZXJyb3JzYC4gTWFrZSBzdXJlIHRvIGFsd2F5cyB1c2Ugc3RyaW5nIGxpdGVyYWxzIGluIGBFcnJvcmBcbiAqIGNvbnN0cnVjdG9ycyB0byBlbnN1cmUgdGhlIHBsdWdpbiB3b3JrcyBhcyBleHBlY3RlZC4gU3VwcG9ydGVkIHBhdHRlcm5zIGluY2x1ZGU6XG4gKiAgIHRocm93IG5ldyBFcnJvcignTXkgbWVzc2FnZScpO1xuICogICB0aHJvdyBuZXcgRXJyb3IoYE15IG1lc3NhZ2U6ICR7Zm9vfWApO1xuICogICB0aHJvdyBuZXcgRXJyb3IoYE15IG1lc3NhZ2U6ICR7Zm9vfWAgKyAnYW5vdGhlciBzdHJpbmcnKTtcbiAqICAgLi4uXG4gKi9cbmNvbnN0IGZvcm1hdEVycm9yTWVzc2FnZSA9IGNyZWF0ZUZvcm1hdEVycm9yTWVzc2FnZSgnaHR0cHM6Ly9iYXNlLXVpLmNvbS9wcm9kdWN0aW9uLWVycm9yJywgJ0Jhc2UgVUknKTtcbmV4cG9ydCBkZWZhdWx0IGZvcm1hdEVycm9yTWVzc2FnZTsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgX2Zvcm1hdEVycm9yTWVzc2FnZSBmcm9tIFwiQGJhc2UtdWkvdXRpbHMvZm9ybWF0RXJyb3JNZXNzYWdlXCI7XG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5leHBvcnQgY29uc3QgQ29tcG9zaXRlUm9vdENvbnRleHQgPSAvKiNfX1BVUkVfXyovUmVhY3QuY3JlYXRlQ29udGV4dCh1bmRlZmluZWQpO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgQ29tcG9zaXRlUm9vdENvbnRleHQuZGlzcGxheU5hbWUgPSBcIkNvbXBvc2l0ZVJvb3RDb250ZXh0XCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlQ29tcG9zaXRlUm9vdENvbnRleHQob3B0aW9uYWwgPSBmYWxzZSkge1xuICBjb25zdCBjb250ZXh0ID0gUmVhY3QudXNlQ29udGV4dChDb21wb3NpdGVSb290Q29udGV4dCk7XG4gIGlmIChjb250ZXh0ID09PSB1bmRlZmluZWQgJiYgIW9wdGlvbmFsKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIiA/ICdCYXNlIFVJOiBDb21wb3NpdGVSb290Q29udGV4dCBpcyBtaXNzaW5nLiBDb21wb3NpdGUgcGFydHMgbXVzdCBiZSBwbGFjZWQgd2l0aGluIDxDb21wb3NpdGUuUm9vdD4uJyA6IF9mb3JtYXRFcnJvck1lc3NhZ2UoMTYpKTtcbiAgfVxuICByZXR1cm4gY29udGV4dDtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5leHBvcnQgZnVuY3Rpb24gdXNlRm9jdXNhYmxlV2hlbkRpc2FibGVkKHBhcmFtZXRlcnMpIHtcbiAgY29uc3Qge1xuICAgIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCxcbiAgICBkaXNhYmxlZCxcbiAgICBjb21wb3NpdGUgPSBmYWxzZSxcbiAgICB0YWJJbmRleDogdGFiSW5kZXhQcm9wID0gMCxcbiAgICBpc05hdGl2ZUJ1dHRvblxuICB9ID0gcGFyYW1ldGVycztcbiAgY29uc3QgaXNGb2N1c2FibGVDb21wb3NpdGUgPSBjb21wb3NpdGUgJiYgZm9jdXNhYmxlV2hlbkRpc2FibGVkICE9PSBmYWxzZTtcbiAgY29uc3QgaXNOb25Gb2N1c2FibGVDb21wb3NpdGUgPSBjb21wb3NpdGUgJiYgZm9jdXNhYmxlV2hlbkRpc2FibGVkID09PSBmYWxzZTtcblxuICAvLyB3ZSBjYW4ndCBleHBsaWNpdGx5IGFzc2lnbiBgdW5kZWZpbmVkYCB0byBhbnkgb2YgdGhlc2UgcHJvcHMgYmVjYXVzZSBpdFxuICAvLyB3b3VsZCBvdGhlcndpc2UgcHJldmVudCBzdWJzZXF1ZW50bHkgbWVyZ2VkIHByb3BzIGZyb20gc2V0dGluZyB0aGVtXG4gIGNvbnN0IHByb3BzID0gUmVhY3QudXNlTWVtbygoKSA9PiB7XG4gICAgY29uc3QgYWRkaXRpb25hbFByb3BzID0ge1xuICAgICAgLy8gYWxsb3cgVGFiYmluZyBhd2F5IGZyb20gZm9jdXNhYmxlV2hlbkRpc2FibGVkIGVsZW1lbnRzXG4gICAgICBvbktleURvd24oZXZlbnQpIHtcbiAgICAgICAgaWYgKGRpc2FibGVkICYmIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCAmJiBldmVudC5rZXkgIT09ICdUYWInKSB7XG4gICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH07XG4gICAgaWYgKCFjb21wb3NpdGUpIHtcbiAgICAgIGFkZGl0aW9uYWxQcm9wcy50YWJJbmRleCA9IHRhYkluZGV4UHJvcDtcbiAgICAgIGlmICghaXNOYXRpdmVCdXR0b24gJiYgZGlzYWJsZWQpIHtcbiAgICAgICAgYWRkaXRpb25hbFByb3BzLnRhYkluZGV4ID0gZm9jdXNhYmxlV2hlbkRpc2FibGVkID8gdGFiSW5kZXhQcm9wIDogLTE7XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChpc05hdGl2ZUJ1dHRvbiAmJiAoZm9jdXNhYmxlV2hlbkRpc2FibGVkIHx8IGlzRm9jdXNhYmxlQ29tcG9zaXRlKSB8fCAhaXNOYXRpdmVCdXR0b24gJiYgZGlzYWJsZWQpIHtcbiAgICAgIGFkZGl0aW9uYWxQcm9wc1snYXJpYS1kaXNhYmxlZCddID0gZGlzYWJsZWQ7XG4gICAgfVxuICAgIGlmIChpc05hdGl2ZUJ1dHRvbiAmJiAoIWZvY3VzYWJsZVdoZW5EaXNhYmxlZCB8fCBpc05vbkZvY3VzYWJsZUNvbXBvc2l0ZSkpIHtcbiAgICAgIGFkZGl0aW9uYWxQcm9wcy5kaXNhYmxlZCA9IGRpc2FibGVkO1xuICAgIH1cbiAgICByZXR1cm4gYWRkaXRpb25hbFByb3BzO1xuICB9LCBbY29tcG9zaXRlLCBkaXNhYmxlZCwgZm9jdXNhYmxlV2hlbkRpc2FibGVkLCBpc0ZvY3VzYWJsZUNvbXBvc2l0ZSwgaXNOb25Gb2N1c2FibGVDb21wb3NpdGUsIGlzTmF0aXZlQnV0dG9uLCB0YWJJbmRleFByb3BdKTtcbiAgcmV0dXJuIHtcbiAgICBwcm9wc1xuICB9O1xufSIsICJpbXBvcnQgeyBvd25lcldpbmRvdyB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL293bmVyJztcbi8qKlxuICogRGlzcGF0Y2hlcyBhIGNvbnN0cnVjdGVkIGNsaWNrIG9uIHRoZSB0YXJnZXQgc28gaXQgY2FycmllcyB0aGUgc291cmNlIGV2ZW50J3NcbiAqIG1vZGlmaWVyIHN0YXRlLCB3aGljaCBgY2xpY2soKWAgYWx3YXlzIHJlcG9ydHMgYXMgdW5wcmVzc2VkLiBMaWtlIGBjbGljaygpYCxcbiAqIHRoZSB1bnRydXN0ZWQgY2xpY2sgc3RpbGwgcnVucyBuYXRpdmUgYWN0aXZhdGlvbiBiZWhhdmlvciAoZm9ybSBzdWJtaXNzaW9uLFxuICogbGluayBuYXZpZ2F0aW9uKS5cbiAqIGBkZXRhaWxgIGRlZmF1bHRzIHRvIDAgYW5kIGBwb2ludGVyVHlwZWAgdG8gYCcnYCAodGhlIG5hdGl2ZSBjb252ZW50aW9uIGZvclxuICoga2V5Ym9hcmQtZ2VuZXJhdGVkIGNsaWNrcykuIFdoZW4gdGhlIGNsaWNrIHJlcHJlc2VudHMgYSBtb3VzZSBnZXN0dXJlLCBwYXNzXG4gKiBgZGV0YWlsOiAxYCBhbmQgYHBvaW50ZXJUeXBlOiAnbW91c2UnYCBzbyBjb25zdW1lcnMgZG9uJ3QgY2xhc3NpZnkgaXQgYXMgYVxuICoga2V5Ym9hcmQgYWN0aXZhdGlvbi5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRpc3BhdGNoQ2xpY2tXaXRoTW9kaWZpZXJzKHRhcmdldCwgc291cmNlRXZlbnQsIHtcbiAgZGV0YWlsID0gMCxcbiAgcG9pbnRlclR5cGUgPSAnJ1xufSA9IHt9KSB7XG4gIHRhcmdldC5kaXNwYXRjaEV2ZW50KG5ldyAob3duZXJXaW5kb3codGFyZ2V0KS5Qb2ludGVyRXZlbnQpKCdjbGljaycsIHtcbiAgICBidWJibGVzOiB0cnVlLFxuICAgIGNhbmNlbGFibGU6IHRydWUsXG4gICAgY29tcG9zZWQ6IHRydWUsXG4gICAgZGV0YWlsLFxuICAgIHBvaW50ZXJUeXBlLFxuICAgIHNoaWZ0S2V5OiBzb3VyY2VFdmVudC5zaGlmdEtleSxcbiAgICBjdHJsS2V5OiBzb3VyY2VFdmVudC5jdHJsS2V5LFxuICAgIGFsdEtleTogc291cmNlRXZlbnQuYWx0S2V5LFxuICAgIG1ldGFLZXk6IHNvdXJjZUV2ZW50Lm1ldGFLZXlcbiAgfSkpO1xufSIsICJpbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VNZXJnZWRSZWZzLCB1c2VNZXJnZWRSZWZzTiB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZU1lcmdlZFJlZnMnO1xuaW1wb3J0IHsgZ2V0UmVhY3RFbGVtZW50UmVmIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvZ2V0UmVhY3RFbGVtZW50UmVmJztcbmltcG9ydCB7IG1lcmdlT2JqZWN0cyB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL21lcmdlT2JqZWN0cyc7XG5pbXBvcnQgeyB3YXJuIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvd2Fybic7XG5pbXBvcnQgeyBFTVBUWV9PQkpFQ1QgfSBmcm9tICdAYmFzZS11aS91dGlscy9lbXB0eSc7XG5pbXBvcnQgeyBnZXRTdGF0ZUF0dHJpYnV0ZXNQcm9wcyB9IGZyb20gXCIuL2dldFN0YXRlQXR0cmlidXRlc1Byb3BzLm1qc1wiO1xuaW1wb3J0IHsgcmVzb2x2ZUNsYXNzTmFtZSB9IGZyb20gXCIuLi91dGlscy9yZXNvbHZlQ2xhc3NOYW1lLm1qc1wiO1xuaW1wb3J0IHsgcmVzb2x2ZVN0eWxlIH0gZnJvbSBcIi4uL3V0aWxzL3Jlc29sdmVTdHlsZS5tanNcIjtcbmltcG9ydCB7IG1lcmdlUHJvcHMsIG1lcmdlUHJvcHNOLCBtZXJnZUNsYXNzTmFtZXMgfSBmcm9tIFwiLi4vbWVyZ2UtcHJvcHMvaW5kZXgubWpzXCI7XG5pbXBvcnQgeyBjcmVhdGVFbGVtZW50IGFzIF9jcmVhdGVFbGVtZW50IH0gZnJvbSBcInJlYWN0XCI7XG4vKipcbiAqIFJlbmRlcnMgYSBCYXNlIFVJIGVsZW1lbnQuXG4gKlxuICogQHBhcmFtIGVsZW1lbnQgVGhlIGRlZmF1bHQgSFRNTCBlbGVtZW50IHRvIHJlbmRlci4gQ2FuIGJlIG92ZXJyaWRkZW4gYnkgdGhlIGByZW5kZXJgIHByb3AuXG4gKiBAcGFyYW0gY29tcG9uZW50UHJvcHMgQW4gb2JqZWN0IGNvbnRhaW5pbmcgdGhlIGByZW5kZXJgIGFuZCBgY2xhc3NOYW1lYCBwcm9wcyB0byBiZSB1c2VkIGZvciBlbGVtZW50IGN1c3RvbWl6YXRpb24uIE90aGVyIHByb3BzIGFyZSBpZ25vcmVkLlxuICogQHBhcmFtIHBhcmFtcyBBZGRpdGlvbmFsIHBhcmFtZXRlcnMgZm9yIHJlbmRlcmluZyB0aGUgZWxlbWVudC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZVJlbmRlckVsZW1lbnQoZWxlbWVudCwgY29tcG9uZW50UHJvcHMsIHBhcmFtcyA9IHt9KSB7XG4gIGxldCByZW5kZXJQcm9wID0gY29tcG9uZW50UHJvcHMucmVuZGVyO1xuICBpZiAocGFyYW1zLmVuYWJsZWQgIT09IGZhbHNlKSB7XG4gICAgLy8gQSBwZW5kaW5nIGxhenkgZWxlbWVudCBzdXNwZW5kcyB3aGVuIHVud3JhcHBlZCwgc28gbGVhdmUgaXQgd3JhcHBlZCB3aGlsZSBkaXNhYmxlZC5cbiAgICByZW5kZXJQcm9wID0gdW53cmFwTGF6eVJlbmRlclByb3AocmVuZGVyUHJvcCk7XG4gIH1cbiAgY29uc3Qgb3V0UHJvcHMgPSB1c2VSZW5kZXJFbGVtZW50UHJvcHMoY29tcG9uZW50UHJvcHMsIHBhcmFtcywgcmVuZGVyUHJvcCk7XG4gIGlmIChwYXJhbXMuZW5hYmxlZCA9PT0gZmFsc2UpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuICBjb25zdCBzdGF0ZSA9IHBhcmFtcy5zdGF0ZSA/PyBFTVBUWV9PQkpFQ1Q7XG4gIHJldHVybiBldmFsdWF0ZVJlbmRlclByb3AoZWxlbWVudCwgcmVuZGVyUHJvcCwgb3V0UHJvcHMsIHN0YXRlKTtcbn1cblxuLyoqXG4gKiBDb21wdXRlcyByZW5kZXIgZWxlbWVudCBmaW5hbCBwcm9wcy5cbiAqL1xuZnVuY3Rpb24gdXNlUmVuZGVyRWxlbWVudFByb3BzKGNvbXBvbmVudFByb3BzLCBwYXJhbXMsIHJlbmRlclByb3ApIHtcbiAgY29uc3Qge1xuICAgIGNsYXNzTmFtZTogY2xhc3NOYW1lUHJvcCxcbiAgICBzdHlsZTogc3R5bGVQcm9wXG4gIH0gPSBjb21wb25lbnRQcm9wcztcbiAgY29uc3Qge1xuICAgIHN0YXRlID0gRU1QVFlfT0JKRUNULFxuICAgIHJlZixcbiAgICBwcm9wcyxcbiAgICBzdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nLFxuICAgIGVuYWJsZWQgPSB0cnVlXG4gIH0gPSBwYXJhbXM7XG4gIGNvbnN0IGNsYXNzTmFtZSA9IGVuYWJsZWQgPyByZXNvbHZlQ2xhc3NOYW1lKGNsYXNzTmFtZVByb3AsIHN0YXRlKSA6IHVuZGVmaW5lZDtcbiAgY29uc3Qgc3R5bGUgPSBlbmFibGVkID8gcmVzb2x2ZVN0eWxlKHN0eWxlUHJvcCwgc3RhdGUpIDogdW5kZWZpbmVkO1xuICBjb25zdCBzdGF0ZVByb3BzID0gZW5hYmxlZCA/IGdldFN0YXRlQXR0cmlidXRlc1Byb3BzKHN0YXRlLCBzdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nKSA6IEVNUFRZX09CSkVDVDtcbiAgY29uc3QgcmVzb2x2ZWRQcm9wcyA9IGVuYWJsZWQgJiYgcHJvcHMgPyByZXNvbHZlUmVuZGVyRnVuY3Rpb25Qcm9wcyhwcm9wcykgOiB1bmRlZmluZWQ7XG5cbiAgLy8gRW5zdXJlIG91dFByb3BzIGlzIGFsd2F5cyBhIG5ldyBtdXRhYmxlIG9iamVjdCB3aGVuIGVuYWJsZWQsIG5ldmVyIEVNUFRZX09CSkVDVC5cbiAgLy8gVGhpcyBwcmV2ZW50cyBwb3RlbnRpYWwgVHlwZUVycm9yIHdoZW4gc2V0dGluZyByZWYsIGNsYXNzTmFtZSwgb3Igc3R5bGUgcHJvcGVydGllcyxcbiAgLy8gc2luY2UgRU1QVFlfT0JKRUNUIGlzIGZyb3plbiBhbmQgbXV0YXRpb25zIHdvdWxkIGZhaWwgaW4gc3RyaWN0IG1vZGUuXG4gIGNvbnN0IG91dFByb3BzID0gZW5hYmxlZCA/IG1lcmdlT2JqZWN0cyhzdGF0ZVByb3BzLCByZXNvbHZlZFByb3BzKSA/PyB7fSA6IEVNUFRZX09CSkVDVDtcblxuICAvLyBTQUZFVFk6IFRoZSBgdXNlTWVyZ2VkUmVmc2AgZnVuY3Rpb25zIHVzZSBhIHNpbmdsZSBob29rIHRvIHN0b3JlIHRoZSBzYW1lIHZhbHVlLFxuICAvLyBzd2l0Y2hpbmcgYmV0d2VlbiB0aGVtIGF0IHJ1bnRpbWUgaXMgc2FmZS4gSWYgdGhpcyBhc3NlcnRpb24gZmFpbHMsIFJlYWN0IHdpbGxcbiAgLy8gdGhyb3cgYXQgcnVudGltZSBhbnl3YXkuXG4gIC8vIFRoaXMgYWxzbyBza2lwcyB0aGUgYHVzZU1lcmdlZFJlZnNgIGNhbGwgb24gdGhlIHNlcnZlciwgd2hpY2ggaXMgZmluZSBiZWNhdXNlXG4gIC8vIHJlZnMgYXJlIG5vdCB1c2VkIG9uIHRoZSBzZXJ2ZXIgc2lkZS5cbiAgLyogZXNsaW50LWRpc2FibGUgcmVhY3QtaG9va3MvcnVsZXMtb2YtaG9va3MgKi9cbiAgaWYgKHR5cGVvZiBkb2N1bWVudCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICBpZiAoIWVuYWJsZWQpIHtcbiAgICAgIC8vIENhbGxlZCBvbmx5IHRvIGtlZXAgdGhlIGhvb2sgb3JkZXIgc3RhYmxlIHdoZW4gZGlzYWJsZWQ7IHRoZSBtZXJnZWQgcmVmIGlzIHVudXNlZC5cbiAgICAgIHZvaWQgdXNlTWVyZ2VkUmVmcyhudWxsLCBudWxsKTtcbiAgICB9IGVsc2UgaWYgKEFycmF5LmlzQXJyYXkocmVmKSkge1xuICAgICAgb3V0UHJvcHMucmVmID0gdXNlTWVyZ2VkUmVmc04oW291dFByb3BzLnJlZiwgZ2V0UmVhY3RFbGVtZW50UmVmKHJlbmRlclByb3ApLCAuLi5yZWZdKTtcbiAgICB9IGVsc2Uge1xuICAgICAgb3V0UHJvcHMucmVmID0gdXNlTWVyZ2VkUmVmcyhvdXRQcm9wcy5yZWYsIGdldFJlYWN0RWxlbWVudFJlZihyZW5kZXJQcm9wKSwgcmVmKTtcbiAgICB9XG4gIH1cbiAgaWYgKCFlbmFibGVkKSB7XG4gICAgcmV0dXJuIEVNUFRZX09CSkVDVDtcbiAgfVxuICBpZiAoY2xhc3NOYW1lICE9PSB1bmRlZmluZWQpIHtcbiAgICBvdXRQcm9wcy5jbGFzc05hbWUgPSBtZXJnZUNsYXNzTmFtZXMob3V0UHJvcHMuY2xhc3NOYW1lLCBjbGFzc05hbWUpO1xuICB9XG4gIGlmIChzdHlsZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgb3V0UHJvcHMuc3R5bGUgPSBtZXJnZU9iamVjdHMob3V0UHJvcHMuc3R5bGUsIHN0eWxlKTtcbiAgfVxuICByZXR1cm4gb3V0UHJvcHM7XG59XG5mdW5jdGlvbiByZXNvbHZlUmVuZGVyRnVuY3Rpb25Qcm9wcyhwcm9wcykge1xuICBpZiAoQXJyYXkuaXNBcnJheShwcm9wcykpIHtcbiAgICByZXR1cm4gbWVyZ2VQcm9wc04ocHJvcHMpO1xuICB9XG4gIHJldHVybiBtZXJnZVByb3BzKHVuZGVmaW5lZCwgcHJvcHMpO1xufVxuXG4vLyBUaGUgc3ltYm9sIFJlYWN0IHVzZXMgaW50ZXJuYWxseSBmb3IgbGF6eSBjb21wb25lbnRzXG4vLyBodHRwczovL2dpdGh1Yi5jb20vcmVhY3QvcmVhY3QvYmxvYi9hMDU2NjI1MGIyMTA0OTliNGM1Njc3ZjVhYzJlZWRiZDcxZDUxYTFiL3BhY2thZ2VzL3NoYXJlZC9SZWFjdFN5bWJvbHMuanMjTDMxXG4vL1xuLy8gVE9ETyBkZWxldGUgb25jZSBodHRwczovL2dpdGh1Yi5jb20vcmVhY3QvcmVhY3QvaXNzdWVzLzMyMzkyIGlzIGZpeGVkXG5jb25zdCBSRUFDVF9MQVpZX1RZUEUgPSBTeW1ib2wuZm9yKCdyZWFjdC5sYXp5Jyk7XG5jb25zdCBDT01QT05FTlRfSURFTlRJRklFUl9QQVRURVJOID0gL15bQS1aXVtBLVphLXowLTkkXSokLztcbmNvbnN0IExPV0VSQ0FTRV9DSEFSQUNURVJfUEFUVEVSTiA9IC9bYS16XS87XG5cbi8vIFdvcmthcm91bmQgZm9yIGh0dHBzOi8vZ2l0aHViLmNvbS9yZWFjdC9yZWFjdC9pc3N1ZXMvMzIzOTJcbi8vIFRoZSBGbGlnaHQgY2xpZW50IGhhbmRzIG92ZXIgYSBsYXp5IHdyYXBwZXIgaW4gcGxhY2Ugb2YgYSByZW5kZXIgZWxlbWVudCBjcmVhdGVkIGluIGFcbi8vIFNlcnZlciBDb21wb25lbnQuIFRoZSB3cmFwcGVyIGV4cG9zZXMgbm8gYC5wcm9wc2Agb3IgYC5yZWZgLCBzbyBpdCBtdXN0IGJlIHVud3JhcHBlZFxuLy8gYmVmb3JlIHRob3NlIGFyZSByZWFkLiBUaGlzIHdvcmtzIGJlY2F1c2UgdGhlIHRvQXJyYXkoKSBsb2dpYyB1bndyYXBzIHRoZSBsYXp5XG4vLyBlbGVtZW50IHR5cGUgaW5cbi8vIGh0dHBzOi8vZ2l0aHViLmNvbS9yZWFjdC9yZWFjdC9ibG9iL2EwNTY2MjUwYjIxMDQ5OWI0YzU2NzdmNWFjMmVlZGJkNzFkNTFhMWIvcGFja2FnZXMvcmVhY3Qvc3JjL1JlYWN0Q2hpbGRyZW4uanMjTDE4NlxuZXhwb3J0IGZ1bmN0aW9uIHVud3JhcExhenlSZW5kZXJQcm9wKHJlbmRlcikge1xuICAvLyBgJCR0eXBlb2ZgIGlzIGEgUmVhY3QgaW50ZXJuYWwsIGFic2VudCBmcm9tIHRoZSBwdWJsaWMgZWxlbWVudCB0eXBlcy5cbiAgaWYgKHJlbmRlcj8uJCR0eXBlb2YgIT09IFJFQUNUX0xBWllfVFlQRSkge1xuICAgIHJldHVybiByZW5kZXI7XG4gIH1cbiAgLy8gS2VlcCB0aGUgd3JhcHBlciB1bmxlc3MgaXQgdW53cmFwcyB0byBhbiBlbGVtZW50LCBzbyBhbiBpbnZhbGlkIHJlbmRlciBwcm9wIGlzIHN0aWxsXG4gIC8vIHJlcG9ydGVkIGFzIG9uZSBpbnN0ZWFkIG9mIHNpbGVudGx5IGZhbGxpbmcgYmFjayB0byB0aGUgZGVmYXVsdCBlbGVtZW50LlxuICBjb25zdCB1bndyYXBwZWQgPSBSZWFjdC5DaGlsZHJlbi50b0FycmF5KHJlbmRlcilbMF07XG4gIHJldHVybiAvKiNfX1BVUkVfXyovUmVhY3QuaXNWYWxpZEVsZW1lbnQodW53cmFwcGVkKSA/IHVud3JhcHBlZCA6IHJlbmRlcjtcbn1cbmZ1bmN0aW9uIGV2YWx1YXRlUmVuZGVyUHJvcChlbGVtZW50LCByZW5kZXIsIHByb3BzLCBzdGF0ZSkge1xuICBpZiAocmVuZGVyKSB7XG4gICAgaWYgKHR5cGVvZiByZW5kZXIgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIGlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gJ3Byb2R1Y3Rpb24nKSB7XG4gICAgICAgIHdhcm5JZlJlbmRlclByb3BMb29rc0xpa2VDb21wb25lbnQocmVuZGVyKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiByZW5kZXIocHJvcHMsIHN0YXRlKTtcbiAgICB9XG4gICAgY29uc3QgbWVyZ2VkUHJvcHMgPSBtZXJnZVByb3BzKHByb3BzLCByZW5kZXIucHJvcHMpO1xuICAgIG1lcmdlZFByb3BzLnJlZiA9IHByb3BzLnJlZjtcblxuICAgIC8vIFRoZXJlIGlzIGEgaGlnaCBudW1iZXIgb2YgaW5kaXJlY3Rpb25zLCB0aGUgZXJyb3IgbWVzc2FnZSB0aHJvd24gYnkgUmVhY3QuY2xvbmVFbGVtZW50KCkgaXNcbiAgICAvLyBoYXJkIHRvIHVzZSBmb3IgZGV2ZWxvcGVycywgdGhpcyBsb2dpYyBwcm92aWRlcyBhIGJldHRlciBjb250ZXh0LlxuICAgIC8vXG4gICAgLy8gT3VyIGdlbmVyYWwgZ3VpZGVsaW5lIGlzIHRvIG5ldmVyIGNoYW5nZSB0aGUgY29udHJvbCBmbG93IGRlcGVuZGluZyBvbiB0aGUgZW52aXJvbm1lbnQuXG4gICAgLy8gSG93ZXZlciwgUmVhY3QuY2xvbmVFbGVtZW50KCkgdGhyb3dzIGlmIFJlYWN0LmlzVmFsaWRFbGVtZW50KCkgaXMgZmFsc2UsXG4gICAgLy8gc28gd2UgY2FuIHRocm93IGJlZm9yZSB3aXRoIGN1c3RvbSBtZXNzYWdlLlxuICAgIGlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gJ3Byb2R1Y3Rpb24nKSB7XG4gICAgICBpZiAoISAvKiNfX1BVUkVfXyovUmVhY3QuaXNWYWxpZEVsZW1lbnQocmVuZGVyKSkge1xuICAgICAgICAvLyBUT0RPOiBmaXggbXVpL25vLWd1YXJkZWQtdGhyb3dcbiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG11aS9uby1ndWFyZGVkLXRocm93XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihbJ0Jhc2UgVUk6IFRoZSBgcmVuZGVyYCBwcm9wIHdhcyBwcm92aWRlZCBhbiBpbnZhbGlkIFJlYWN0IGVsZW1lbnQgYXMgYFJlYWN0LmlzVmFsaWRFbGVtZW50KHJlbmRlcilgIGlzIGBmYWxzZWAuJywgJ0EgdmFsaWQgUmVhY3QgZWxlbWVudCBtdXN0IGJlIHByb3ZpZGVkIHRvIHRoZSBgcmVuZGVyYCBwcm9wIGJlY2F1c2UgaXQgaXMgY2xvbmVkIHdpdGggcHJvcHMgdG8gcmVwbGFjZSB0aGUgZGVmYXVsdCBlbGVtZW50LicsICdodHRwczovL2Jhc2UtdWkuY29tL3IvaW52YWxpZC1yZW5kZXItcHJvcCddLmpvaW4oJ1xcbicpKTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIC8qI19fUFVSRV9fKi9SZWFjdC5jbG9uZUVsZW1lbnQocmVuZGVyLCBtZXJnZWRQcm9wcyk7XG4gIH1cbiAgLy8gYGVsZW1lbnRgIGlzIGFsd2F5cyBwcm92aWRlZCB3aGVuIHRoZXJlIGlzIG5vIGByZW5kZXJgIHByb3AuXG4gIHJldHVybiByZW5kZXJUYWcoZWxlbWVudCwgcHJvcHMpO1xufVxuZnVuY3Rpb24gd2FybklmUmVuZGVyUHJvcExvb2tzTGlrZUNvbXBvbmVudChyZW5kZXJGbikge1xuICBjb25zdCBmdW5jdGlvbk5hbWUgPSByZW5kZXJGbi5uYW1lO1xuICBpZiAoZnVuY3Rpb25OYW1lLmxlbmd0aCA9PT0gMCkge1xuICAgIHJldHVybjtcbiAgfVxuICBpZiAoIUNPTVBPTkVOVF9JREVOVElGSUVSX1BBVFRFUk4udGVzdChmdW5jdGlvbk5hbWUpKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmICghTE9XRVJDQVNFX0NIQVJBQ1RFUl9QQVRURVJOLnRlc3QoZnVuY3Rpb25OYW1lKSkge1xuICAgIHJldHVybjtcbiAgfVxuICB3YXJuKGBUaGUgXFxgcmVuZGVyXFxgIHByb3AgcmVjZWl2ZWQgYSBmdW5jdGlvbiBuYW1lZCBcXGAke2Z1bmN0aW9uTmFtZX1cXGAgdGhhdCBzdGFydHMgd2l0aCBhbiB1cHBlcmNhc2UgbGV0dGVyLmAsICdUaGlzIHVzdWFsbHkgbWVhbnMgYSBSZWFjdCBjb21wb25lbnQgd2FzIHBhc3NlZCBkaXJlY3RseSBhcyBgcmVuZGVyPXtDb21wb25lbnR9YC4nLCAnQmFzZSBVSSBjYWxscyBgcmVuZGVyYCBhcyBhIHBsYWluIGZ1bmN0aW9uLCB3aGljaCBjYW4gYnJlYWsgdGhlIFJ1bGVzIG9mIEhvb2tzIGR1cmluZyByZWNvbmNpbGlhdGlvbi4nLCAnSWYgdGhpcyBpcyBhbiBpbnRlbnRpb25hbCByZW5kZXIgY2FsbGJhY2ssIHJlbmFtZSBpdCB0byBzdGFydCB3aXRoIGEgbG93ZXJjYXNlIGxldHRlci4nLCAnVXNlIGByZW5kZXI9ezxDb21wb25lbnQgLz59YCBvciBgcmVuZGVyPXsocHJvcHMpID0+IDxDb21wb25lbnQgey4uLnByb3BzfSAvPn1gIGluc3RlYWQuJywgJ2h0dHBzOi8vYmFzZS11aS5jb20vci9pbnZhbGlkLXJlbmRlci1wcm9wJyk7XG59XG5mdW5jdGlvbiByZW5kZXJUYWcoVGFnLCBwcm9wcykge1xuICBpZiAoVGFnID09PSAnYnV0dG9uJykge1xuICAgIHJldHVybiAvKiNfX1BVUkVfXyovX2NyZWF0ZUVsZW1lbnQoXCJidXR0b25cIiwge1xuICAgICAgdHlwZTogXCJidXR0b25cIixcbiAgICAgIC4uLnByb3BzLFxuICAgICAga2V5OiBwcm9wcy5rZXlcbiAgICB9KTtcbiAgfVxuICBpZiAoVGFnID09PSAnaW1nJykge1xuICAgIHJldHVybiAvKiNfX1BVUkVfXyovX2NyZWF0ZUVsZW1lbnQoXCJpbWdcIiwge1xuICAgICAgYWx0OiBcIlwiLFxuICAgICAgLi4ucHJvcHMsXG4gICAgICBrZXk6IHByb3BzLmtleVxuICAgIH0pO1xuICB9XG4gIHJldHVybiAvKiNfX1BVUkVfXyovUmVhY3QuY3JlYXRlRWxlbWVudChUYWcsIHByb3BzKTtcbn0iLCAiaW1wb3J0IHsgdXNlUmVmV2l0aEluaXQgfSBmcm9tIFwiLi91c2VSZWZXaXRoSW5pdC5tanNcIjtcblxuLyoqXG4gKiBNZXJnZXMgcmVmcyBpbnRvIGEgc2luZ2xlIG1lbW9pemVkIGNhbGxiYWNrIHJlZiBvciBgbnVsbGAuXG4gKiBUaGlzIG1ha2VzIHN1cmUgbXVsdGlwbGUgcmVmcyBhcmUgdXBkYXRlZCB0b2dldGhlciBhbmQgaGF2ZSB0aGUgc2FtZSB2YWx1ZS5cbiAqXG4gKiBUaGlzIGZ1bmN0aW9uIGFjY2VwdHMgdXAgdG8gZm91ciByZWZzLiBJZiB5b3UgbmVlZCB0byBtZXJnZSBtb3JlLCBvciBoYXZlIGFuIHVuc3BlY2lmaWVkIG51bWJlciBvZiByZWZzIHRvIG1lcmdlLFxuICogdXNlIGB1c2VNZXJnZWRSZWZzTmAgaW5zdGVhZC5cbiAqL1xuXG5leHBvcnQgZnVuY3Rpb24gdXNlTWVyZ2VkUmVmcyhhLCBiLCBjLCBkKSB7XG4gIGNvbnN0IGZvcmtSZWYgPSB1c2VSZWZXaXRoSW5pdChjcmVhdGVGb3JrUmVmKS5jdXJyZW50O1xuICBpZiAoZGlkQ2hhbmdlKGZvcmtSZWYsIGEsIGIsIGMsIGQpKSB7XG4gICAgdXBkYXRlKGZvcmtSZWYsIFthLCBiLCBjLCBkXSk7XG4gIH1cbiAgcmV0dXJuIGZvcmtSZWYuY2FsbGJhY2s7XG59XG5cbi8qKlxuICogTWVyZ2VzIGFuIGFycmF5IG9mIHJlZnMgaW50byBhIHNpbmdsZSBtZW1vaXplZCBjYWxsYmFjayByZWYgb3IgYG51bGxgLlxuICpcbiAqIElmIHlvdSBuZWVkIHRvIG1lcmdlIGEgZml4ZWQgbnVtYmVyICh1cCB0byBmb3VyKSBvZiByZWZzLCB1c2UgYHVzZU1lcmdlZFJlZnNgIGluc3RlYWQgZm9yIGJldHRlciBwZXJmb3JtYW5jZS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZU1lcmdlZFJlZnNOKHJlZnMpIHtcbiAgY29uc3QgZm9ya1JlZiA9IHVzZVJlZldpdGhJbml0KGNyZWF0ZUZvcmtSZWYpLmN1cnJlbnQ7XG4gIGlmIChkaWRDaGFuZ2VOKGZvcmtSZWYsIHJlZnMpKSB7XG4gICAgdXBkYXRlKGZvcmtSZWYsIHJlZnMpO1xuICB9XG4gIHJldHVybiBmb3JrUmVmLmNhbGxiYWNrO1xufVxuZnVuY3Rpb24gY3JlYXRlRm9ya1JlZigpIHtcbiAgcmV0dXJuIHtcbiAgICBjYWxsYmFjazogbnVsbCxcbiAgICBjbGVhbnVwOiBudWxsLFxuICAgIHJlZnM6IFtdXG4gIH07XG59XG5mdW5jdGlvbiBkaWRDaGFuZ2UoZm9ya1JlZiwgYSwgYiwgYywgZCkge1xuICAvLyBwcmV0dGllci1pZ25vcmVcbiAgcmV0dXJuIGZvcmtSZWYucmVmc1swXSAhPT0gYSB8fCBmb3JrUmVmLnJlZnNbMV0gIT09IGIgfHwgZm9ya1JlZi5yZWZzWzJdICE9PSBjIHx8IGZvcmtSZWYucmVmc1szXSAhPT0gZDtcbn1cbmZ1bmN0aW9uIGRpZENoYW5nZU4oZm9ya1JlZiwgbmV3UmVmcykge1xuICByZXR1cm4gZm9ya1JlZi5yZWZzLmxlbmd0aCAhPT0gbmV3UmVmcy5sZW5ndGggfHwgZm9ya1JlZi5yZWZzLnNvbWUoKHJlZiwgaW5kZXgpID0+IHJlZiAhPT0gbmV3UmVmc1tpbmRleF0pO1xufVxuZnVuY3Rpb24gdXBkYXRlKGZvcmtSZWYsIHJlZnMpIHtcbiAgZm9ya1JlZi5yZWZzID0gcmVmcztcbiAgaWYgKHJlZnMuZXZlcnkocmVmID0+IHJlZiA9PSBudWxsKSkge1xuICAgIGZvcmtSZWYuY2FsbGJhY2sgPSBudWxsO1xuICAgIHJldHVybjtcbiAgfVxuICBmb3JrUmVmLmNhbGxiYWNrID0gaW5zdGFuY2UgPT4ge1xuICAgIGlmIChmb3JrUmVmLmNsZWFudXApIHtcbiAgICAgIGZvcmtSZWYuY2xlYW51cCgpO1xuICAgICAgZm9ya1JlZi5jbGVhbnVwID0gbnVsbDtcbiAgICB9XG4gICAgaWYgKGluc3RhbmNlICE9IG51bGwpIHtcbiAgICAgIGNvbnN0IGNsZWFudXBDYWxsYmFja3MgPSBBcnJheShyZWZzLmxlbmd0aCkuZmlsbChudWxsKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcmVmcy5sZW5ndGg7IGkgKz0gMSkge1xuICAgICAgICBjb25zdCByZWYgPSByZWZzW2ldO1xuICAgICAgICBpZiAocmVmID09IG51bGwpIHtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBzd2l0Y2ggKHR5cGVvZiByZWYpIHtcbiAgICAgICAgICBjYXNlICdmdW5jdGlvbic6XG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIGNvbnN0IHJlZkNsZWFudXAgPSByZWYoaW5zdGFuY2UpO1xuICAgICAgICAgICAgICBpZiAodHlwZW9mIHJlZkNsZWFudXAgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgICAgICBjbGVhbnVwQ2FsbGJhY2tzW2ldID0gcmVmQ2xlYW51cDtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICBjYXNlICdvYmplY3QnOlxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICByZWYuY3VycmVudCA9IGluc3RhbmNlO1xuICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBmb3JrUmVmLmNsZWFudXAgPSAoKSA9PiB7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcmVmcy5sZW5ndGg7IGkgKz0gMSkge1xuICAgICAgICAgIGNvbnN0IHJlZiA9IHJlZnNbaV07XG4gICAgICAgICAgaWYgKHJlZiA9PSBudWxsKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICB9XG4gICAgICAgICAgc3dpdGNoICh0eXBlb2YgcmVmKSB7XG4gICAgICAgICAgICBjYXNlICdmdW5jdGlvbic6XG4gICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBjb25zdCBjbGVhbnVwQ2FsbGJhY2sgPSBjbGVhbnVwQ2FsbGJhY2tzW2ldO1xuICAgICAgICAgICAgICAgIGlmICh0eXBlb2YgY2xlYW51cENhbGxiYWNrID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICAgICAgICBjbGVhbnVwQ2FsbGJhY2soKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgLy8gTGVnYWN5IHJlZiB3aXRoIG5vIGF0dGFjaC10aW1lIGNsZWFudXA6IGRldGFjaCBieSBjYWxsaW5nIGl0IHdpdGggYG51bGxgLlxuICAgICAgICAgICAgICAgICAgLy8gSXQgcmV0dXJucyBub3RoaW5nOyBSZWFjdCAxOSBjbGVhbnVwcyBhcmUgaGFuZGxlZCBpbiB0aGUgYnJhbmNoIGFib3ZlLlxuICAgICAgICAgICAgICAgICAgdm9pZCByZWYobnVsbCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlICdvYmplY3QnOlxuICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgcmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfTtcbiAgICB9XG4gIH07XG59IiwgImltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IGlzUmVhY3RWZXJzaW9uQXRMZWFzdCB9IGZyb20gXCIuL3JlYWN0VmVyc2lvbi5tanNcIjtcblxuLyoqXG4gKiBFeHRyYWN0cyB0aGUgYHJlZmAgZnJvbSBhIFJlYWN0IGVsZW1lbnQsIGhhbmRsaW5nIGRpZmZlcmVudCBSZWFjdCB2ZXJzaW9ucy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldFJlYWN0RWxlbWVudFJlZihlbGVtZW50KSB7XG4gIGlmICghIC8qI19fUFVSRV9fKi9SZWFjdC5pc1ZhbGlkRWxlbWVudChlbGVtZW50KSkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG4gIGNvbnN0IHJlYWN0RWxlbWVudCA9IGVsZW1lbnQ7XG4gIGNvbnN0IHByb3BzV2l0aFJlZiA9IHJlYWN0RWxlbWVudC5wcm9wcztcbiAgcmV0dXJuIChpc1JlYWN0VmVyc2lvbkF0TGVhc3QoMTkpID8gcHJvcHNXaXRoUmVmPy5yZWYgOiByZWFjdEVsZW1lbnQucmVmKSA/PyBudWxsO1xufSIsICJpbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5jb25zdCBtYWpvclZlcnNpb24gPSBwYXJzZUludChSZWFjdC52ZXJzaW9uLCAxMCk7XG5leHBvcnQgZnVuY3Rpb24gaXNSZWFjdFZlcnNpb25BdExlYXN0KHJlYWN0VmVyc2lvblRvQ2hlY2spIHtcbiAgcmV0dXJuIG1ham9yVmVyc2lvbiA+PSByZWFjdFZlcnNpb25Ub0NoZWNrO1xufSIsICJpbXBvcnQgeyBjcmVhdGVMb2dPbmNlIH0gZnJvbSBcIi4vY3JlYXRlTG9nT25jZS5tanNcIjtcbmV4cG9ydCBjb25zdCB3YXJuID0gY3JlYXRlTG9nT25jZSgnd2FybicsICdCYXNlIFVJJyk7XG5leHBvcnQgeyByZXNldCB9IGZyb20gXCIuL2NyZWF0ZUxvZ09uY2UubWpzXCI7IiwgImV4cG9ydCBmdW5jdGlvbiBOT09QKCkge31cblxuLy8gVHlwZWQgYXMgbXV0YWJsZSBgbmV2ZXJbXWAgc28gaXQgaXMgYXNzaWduYWJsZSB0byBhbnkgYFRbXWAgZmFsbGJhY2sgKGZvciBleGFtcGxlXG4vLyBgZGVmYXVsdFZhbHVlID8/IEVNUFRZX0FSUkFZYCBpbiBgdXNlQ29udHJvbGxlZGAgY2FsbGVycykgd2l0aG91dCB3aWRlbmluZyBgVGAuXG4vLyBGcm96ZW4gc28gYSB3cml0ZSB0aHJvdWdoIGEgd2lkZW5lZCBhbGlhcyB0aHJvd3MgaW5zdGVhZCBvZiBtdXRhdGluZyB0aGUgc2hhcmVkIHNpbmdsZXRvbi5cbmV4cG9ydCBjb25zdCBFTVBUWV9BUlJBWSA9IE9iamVjdC5mcmVlemUoW10pO1xuZXhwb3J0IGNvbnN0IEVNUFRZX09CSkVDVCA9IE9iamVjdC5mcmVlemUoe30pOyIsICJleHBvcnQgZnVuY3Rpb24gZ2V0U3RhdGVBdHRyaWJ1dGVzUHJvcHMoc3RhdGUsIGN1c3RvbU1hcHBpbmcpIHtcbiAgY29uc3QgcHJvcHMgPSB7fTtcblxuICAvKiBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZ3VhcmQtZm9yLWluICovXG4gIGZvciAoY29uc3Qga2V5IGluIHN0YXRlKSB7XG4gICAgY29uc3QgdmFsdWUgPSBzdGF0ZVtrZXldO1xuICAgIGlmIChjdXN0b21NYXBwaW5nPy5oYXNPd25Qcm9wZXJ0eShrZXkpKSB7XG4gICAgICBjb25zdCBjdXN0b21Qcm9wcyA9IGN1c3RvbU1hcHBpbmdba2V5XSh2YWx1ZSk7XG4gICAgICBpZiAoY3VzdG9tUHJvcHMgIT0gbnVsbCkge1xuICAgICAgICBPYmplY3QuYXNzaWduKHByb3BzLCBjdXN0b21Qcm9wcyk7XG4gICAgICB9XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgaWYgKHZhbHVlID09PSB0cnVlKSB7XG4gICAgICBwcm9wc1tgZGF0YS0ke2tleS50b0xvd2VyQ2FzZSgpfWBdID0gJyc7XG4gICAgfSBlbHNlIGlmICh2YWx1ZSkge1xuICAgICAgcHJvcHNbYGRhdGEtJHtrZXkudG9Mb3dlckNhc2UoKX1gXSA9IHZhbHVlLnRvU3RyaW5nKCk7XG4gICAgfVxuICB9XG4gIHJldHVybiBwcm9wcztcbn0iLCAiLyoqXG4gKiBJZiB0aGUgcHJvdmlkZWQgY2xhc3NOYW1lIGlzIGEgc3RyaW5nLCBpdCB3aWxsIGJlIHJldHVybmVkIGFzIGlzLlxuICogT3RoZXJ3aXNlLCB0aGUgZnVuY3Rpb24gd2lsbCBjYWxsIHRoZSBjbGFzc05hbWUgZnVuY3Rpb24gd2l0aCB0aGUgc3RhdGUgYXMgdGhlIGZpcnN0IGFyZ3VtZW50LlxuICpcbiAqIEBwYXJhbSBjbGFzc05hbWVcbiAqIEBwYXJhbSBzdGF0ZVxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVzb2x2ZUNsYXNzTmFtZShjbGFzc05hbWUsIHN0YXRlKSB7XG4gIHJldHVybiB0eXBlb2YgY2xhc3NOYW1lID09PSAnZnVuY3Rpb24nID8gY2xhc3NOYW1lKHN0YXRlKSA6IGNsYXNzTmFtZTtcbn0iLCAiLyoqXG4gKiBJZiB0aGUgcHJvdmlkZWQgc3R5bGUgaXMgYW4gb2JqZWN0LCBpdCB3aWxsIGJlIHJldHVybmVkIGFzIGlzLlxuICogT3RoZXJ3aXNlLCB0aGUgZnVuY3Rpb24gd2lsbCBjYWxsIHRoZSBzdHlsZSBmdW5jdGlvbiB3aXRoIHRoZSBzdGF0ZSBhcyB0aGUgZmlyc3QgYXJndW1lbnQuXG4gKlxuICogQHBhcmFtIHN0eWxlXG4gKiBAcGFyYW0gc3RhdGVcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVTdHlsZShzdHlsZSwgc3RhdGUpIHtcbiAgcmV0dXJuIHR5cGVvZiBzdHlsZSA9PT0gJ2Z1bmN0aW9uJyA/IHN0eWxlKHN0YXRlKSA6IHN0eWxlO1xufSIsICJmdW5jdGlvbiByKGUpe3ZhciB0LGYsbj1cIlwiO2lmKFwic3RyaW5nXCI9PXR5cGVvZiBlfHxcIm51bWJlclwiPT10eXBlb2YgZSluKz1lO2Vsc2UgaWYoXCJvYmplY3RcIj09dHlwZW9mIGUpaWYoQXJyYXkuaXNBcnJheShlKSl7dmFyIG89ZS5sZW5ndGg7Zm9yKHQ9MDt0PG87dCsrKWVbdF0mJihmPXIoZVt0XSkpJiYobiYmKG4rPVwiIFwiKSxuKz1mKX1lbHNlIGZvcihmIGluIGUpZVtmXSYmKG4mJihuKz1cIiBcIiksbis9Zik7cmV0dXJuIG59ZXhwb3J0IGZ1bmN0aW9uIGNsc3goKXtmb3IodmFyIGUsdCxmPTAsbj1cIlwiLG89YXJndW1lbnRzLmxlbmd0aDtmPG87ZisrKShlPWFyZ3VtZW50c1tmXSkmJih0PXIoZSkpJiYobiYmKG4rPVwiIFwiKSxuKz10KTtyZXR1cm4gbn1leHBvcnQgZGVmYXVsdCBjbHN4OyIsICIvKipcbiAqIENvcHlyaWdodCAyMDIyIEpvZSBCZWxsLiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuICpcbiAqIFRoaXMgZmlsZSBpcyBsaWNlbnNlZCB0byB5b3UgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMFxuICogKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXkgbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGVcbiAqIExpY2Vuc2UuIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLCBzb2Z0d2FyZVxuICogZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW4gXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUXG4gKiBXQVJSQU5USUVTIE9SIFJFUFJFU0VOVEFUSU9OUyBPRiBBTlkgS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gU2VlIHRoZVxuICogTGljZW5zZSBmb3IgdGhlIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnMgdW5kZXJcbiAqIHRoZSBMaWNlbnNlLlxuICovIGltcG9ydCB7IGNsc3ggfSBmcm9tIFwiY2xzeFwiO1xuY29uc3QgZmFsc3lUb1N0cmluZyA9ICh2YWx1ZSk9PnR5cGVvZiB2YWx1ZSA9PT0gXCJib29sZWFuXCIgPyBgJHt2YWx1ZX1gIDogdmFsdWUgPT09IDAgPyBcIjBcIiA6IHZhbHVlO1xuZXhwb3J0IGNvbnN0IGN4ID0gY2xzeDtcbmV4cG9ydCBjb25zdCBjdmEgPSAoYmFzZSwgY29uZmlnKT0+KHByb3BzKT0+e1xuICAgICAgICB2YXIgX2NvbmZpZ19jb21wb3VuZFZhcmlhbnRzO1xuICAgICAgICBpZiAoKGNvbmZpZyA9PT0gbnVsbCB8fCBjb25maWcgPT09IHZvaWQgMCA/IHZvaWQgMCA6IGNvbmZpZy52YXJpYW50cykgPT0gbnVsbCkgcmV0dXJuIGN4KGJhc2UsIHByb3BzID09PSBudWxsIHx8IHByb3BzID09PSB2b2lkIDAgPyB2b2lkIDAgOiBwcm9wcy5jbGFzcywgcHJvcHMgPT09IG51bGwgfHwgcHJvcHMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHByb3BzLmNsYXNzTmFtZSk7XG4gICAgICAgIGNvbnN0IHsgdmFyaWFudHMsIGRlZmF1bHRWYXJpYW50cyB9ID0gY29uZmlnO1xuICAgICAgICBjb25zdCBnZXRWYXJpYW50Q2xhc3NOYW1lcyA9IE9iamVjdC5rZXlzKHZhcmlhbnRzKS5tYXAoKHZhcmlhbnQpPT57XG4gICAgICAgICAgICBjb25zdCB2YXJpYW50UHJvcCA9IHByb3BzID09PSBudWxsIHx8IHByb3BzID09PSB2b2lkIDAgPyB2b2lkIDAgOiBwcm9wc1t2YXJpYW50XTtcbiAgICAgICAgICAgIGNvbnN0IGRlZmF1bHRWYXJpYW50UHJvcCA9IGRlZmF1bHRWYXJpYW50cyA9PT0gbnVsbCB8fCBkZWZhdWx0VmFyaWFudHMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IGRlZmF1bHRWYXJpYW50c1t2YXJpYW50XTtcbiAgICAgICAgICAgIGlmICh2YXJpYW50UHJvcCA9PT0gbnVsbCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgICBjb25zdCB2YXJpYW50S2V5ID0gZmFsc3lUb1N0cmluZyh2YXJpYW50UHJvcCkgfHwgZmFsc3lUb1N0cmluZyhkZWZhdWx0VmFyaWFudFByb3ApO1xuICAgICAgICAgICAgcmV0dXJuIHZhcmlhbnRzW3ZhcmlhbnRdW3ZhcmlhbnRLZXldO1xuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgcHJvcHNXaXRob3V0VW5kZWZpbmVkID0gcHJvcHMgJiYgT2JqZWN0LmVudHJpZXMocHJvcHMpLnJlZHVjZSgoYWNjLCBwYXJhbSk9PntcbiAgICAgICAgICAgIGxldCBba2V5LCB2YWx1ZV0gPSBwYXJhbTtcbiAgICAgICAgICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGFjYztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGFjY1trZXldID0gdmFsdWU7XG4gICAgICAgICAgICByZXR1cm4gYWNjO1xuICAgICAgICB9LCB7fSk7XG4gICAgICAgIGNvbnN0IGdldENvbXBvdW5kVmFyaWFudENsYXNzTmFtZXMgPSBjb25maWcgPT09IG51bGwgfHwgY29uZmlnID09PSB2b2lkIDAgPyB2b2lkIDAgOiAoX2NvbmZpZ19jb21wb3VuZFZhcmlhbnRzID0gY29uZmlnLmNvbXBvdW5kVmFyaWFudHMpID09PSBudWxsIHx8IF9jb25maWdfY29tcG91bmRWYXJpYW50cyA9PT0gdm9pZCAwID8gdm9pZCAwIDogX2NvbmZpZ19jb21wb3VuZFZhcmlhbnRzLnJlZHVjZSgoYWNjLCBwYXJhbSk9PntcbiAgICAgICAgICAgIGxldCB7IGNsYXNzOiBjdkNsYXNzLCBjbGFzc05hbWU6IGN2Q2xhc3NOYW1lLCAuLi5jb21wb3VuZFZhcmlhbnRPcHRpb25zIH0gPSBwYXJhbTtcbiAgICAgICAgICAgIHJldHVybiBPYmplY3QuZW50cmllcyhjb21wb3VuZFZhcmlhbnRPcHRpb25zKS5ldmVyeSgocGFyYW0pPT57XG4gICAgICAgICAgICAgICAgbGV0IFtrZXksIHZhbHVlXSA9IHBhcmFtO1xuICAgICAgICAgICAgICAgIHJldHVybiBBcnJheS5pc0FycmF5KHZhbHVlKSA/IHZhbHVlLmluY2x1ZGVzKHtcbiAgICAgICAgICAgICAgICAgICAgLi4uZGVmYXVsdFZhcmlhbnRzLFxuICAgICAgICAgICAgICAgICAgICAuLi5wcm9wc1dpdGhvdXRVbmRlZmluZWRcbiAgICAgICAgICAgICAgICB9W2tleV0pIDogKHtcbiAgICAgICAgICAgICAgICAgICAgLi4uZGVmYXVsdFZhcmlhbnRzLFxuICAgICAgICAgICAgICAgICAgICAuLi5wcm9wc1dpdGhvdXRVbmRlZmluZWRcbiAgICAgICAgICAgICAgICB9KVtrZXldID09PSB2YWx1ZTtcbiAgICAgICAgICAgIH0pID8gW1xuICAgICAgICAgICAgICAgIC4uLmFjYyxcbiAgICAgICAgICAgICAgICBjdkNsYXNzLFxuICAgICAgICAgICAgICAgIGN2Q2xhc3NOYW1lXG4gICAgICAgICAgICBdIDogYWNjO1xuICAgICAgICB9LCBbXSk7XG4gICAgICAgIHJldHVybiBjeChiYXNlLCBnZXRWYXJpYW50Q2xhc3NOYW1lcywgZ2V0Q29tcG91bmRWYXJpYW50Q2xhc3NOYW1lcywgcHJvcHMgPT09IG51bGwgfHwgcHJvcHMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHByb3BzLmNsYXNzLCBwcm9wcyA9PT0gbnVsbCB8fCBwcm9wcyA9PT0gdm9pZCAwID8gdm9pZCAwIDogcHJvcHMuY2xhc3NOYW1lKTtcbiAgICB9O1xuXG4iLCAiaW1wb3J0IHsgQnV0dG9uIGFzIEJ1dHRvblByaW1pdGl2ZSB9IGZyb20gXCJAYmFzZS11aS9yZWFjdC9idXR0b25cIjtcbmltcG9ydCB7IGN2YSwgdHlwZSBWYXJpYW50UHJvcHMgfSBmcm9tIFwiY2xhc3MtdmFyaWFuY2UtYXV0aG9yaXR5XCI7XG5pbXBvcnQgeyBmb3J3YXJkUmVmIH0gZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgeyBjbiB9IGZyb20gXCIuLi8uLi91dGlscy9jblwiO1xuXG5jb25zdCBidXR0b25WYXJpYW50cyA9IGN2YShcbiAgXCJnYXAtMiBmb250LXNlbWlib2xkIFsmX3N2Zzpub3QoW2NsYXNzKj0nc2l6ZS0nXSldOnNpemUtNCBpbmxpbmUtZmxleCBzaHJpbmstMCBjdXJzb3ItcG9pbnRlciBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgcm91bmRlZC1jb250cm9sIGJvcmRlciBib3JkZXItdHJhbnNwYXJlbnQgd2hpdGVzcGFjZS1ub3dyYXAgdHJhbnNpdGlvbi1jb2xvcnMgZHVyYXRpb24tMTUwIG91dGxpbmUtbm9uZSBzZWxlY3Qtbm9uZSBmb2N1cy12aXNpYmxlOmJvcmRlci1yaW5nIGZvY3VzLXZpc2libGU6cmluZy0zIGZvY3VzLXZpc2libGU6cmluZy1yaW5nLzUwIGRpc2FibGVkOmN1cnNvci1ub3QtYWxsb3dlZCBkaXNhYmxlZDpvcGFjaXR5LTU1IFsmX3N2Z106cG9pbnRlci1ldmVudHMtbm9uZSBbJl9zdmddOnNocmluay0wXCIsXG4gIHtcbiAgICB2YXJpYW50czoge1xuICAgICAgdmFyaWFudDoge1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIFwiYm9yZGVyLXByaW1hcnkgYmctcHJpbWFyeSB0ZXh0LXByaW1hcnktZm9yZWdyb3VuZCBob3Zlcjpib3JkZXItcHJpbWFyeS1ob3ZlciBob3ZlcjpiZy1wcmltYXJ5LWhvdmVyXCIsXG4gICAgICAgIHByaW1hcnk6XG4gICAgICAgICAgXCJib3JkZXItcHJpbWFyeSBiZy1wcmltYXJ5IHRleHQtcHJpbWFyeS1mb3JlZ3JvdW5kIGhvdmVyOmJvcmRlci1wcmltYXJ5LWhvdmVyIGhvdmVyOmJnLXByaW1hcnktaG92ZXJcIixcbiAgICAgICAgc2Vjb25kYXJ5OlxuICAgICAgICAgIFwiYm9yZGVyLWJvcmRlciBiZy1jYXJkIHRleHQtZm9yZWdyb3VuZCBob3Zlcjpib3JkZXItYm9yZGVyLXN0cm9uZyBob3ZlcjpiZy1tdXRlZFwiLFxuICAgICAgICBvdXRsaW5lOlxuICAgICAgICAgIFwiYm9yZGVyLWJvcmRlciBiZy1jYXJkIHRleHQtZm9yZWdyb3VuZCBob3Zlcjpib3JkZXItYm9yZGVyLXN0cm9uZyBob3ZlcjpiZy1tdXRlZFwiLFxuICAgICAgICBnaG9zdDpcbiAgICAgICAgICBcImJvcmRlci10cmFuc3BhcmVudCBiZy10cmFuc3BhcmVudCB0ZXh0LXByaW1hcnkgaG92ZXI6YmctcHJpbWFyeS1zb2Z0XCIsXG4gICAgICAgIGRlc3RydWN0aXZlOlxuICAgICAgICAgIFwiYm9yZGVyLWRlc3RydWN0aXZlLWJvcmRlciBiZy1jYXJkIHRleHQtZGVzdHJ1Y3RpdmUgaG92ZXI6YmctZGVzdHJ1Y3RpdmUtc29mdFwiLFxuICAgICAgICBkYW5nZXI6XG4gICAgICAgICAgXCJib3JkZXItZGVzdHJ1Y3RpdmUtYm9yZGVyIGJnLWNhcmQgdGV4dC1kZXN0cnVjdGl2ZSBob3ZlcjpiZy1kZXN0cnVjdGl2ZS1zb2Z0XCIsXG4gICAgICAgIGxpbms6IFwiYm9yZGVyLXRyYW5zcGFyZW50IGJnLXRyYW5zcGFyZW50IHRleHQtcHJpbWFyeSB1bmRlcmxpbmUtb2Zmc2V0LTQgaG92ZXI6dW5kZXJsaW5lXCIsXG4gICAgICB9LFxuICAgICAgc2l6ZToge1xuICAgICAgICBkZWZhdWx0OiBcIm1pbi1oLTExIHB4LTQgcHktMiB0ZXh0LXVpLXNtXCIsXG4gICAgICAgIHNtOiBcImZvbnQtYm9sZCBtaW4taC1bNDJweF0gcHgtWzE1cHhdIHRleHQtdWkteHNcIixcbiAgICAgICAgY29tcGFjdDogXCJtaW4taC0xMCBweC0zLjUgcHktMiB0ZXh0LVsxMnB4XVwiLFxuICAgICAgICBsZzogXCJtaW4taC0xMSBnYXAtMyBweC00IHB5LTMgdy1mdWxsIGp1c3RpZnktYmV0d2VlbiB0ZXh0LXVpLXNtXCIsXG4gICAgICAgIGljb246IFwic2l6ZS0xMSBwLTAgcm91bmRlZC1mdWxsXCIsXG4gICAgICAgIFwiaWNvbi1zbVwiOiBcInNpemUtOCBwLTAgcm91bmRlZC1jb250cm9sXCIsXG4gICAgICB9LFxuICAgIH0sXG4gICAgZGVmYXVsdFZhcmlhbnRzOiB7XG4gICAgICB2YXJpYW50OiBcImRlZmF1bHRcIixcbiAgICAgIHNpemU6IFwiZGVmYXVsdFwiLFxuICAgIH0sXG4gIH0sXG4pO1xuXG50eXBlIEJ1dHRvblZhcmlhbnQgPSBOb25OdWxsYWJsZTxcbiAgVmFyaWFudFByb3BzPHR5cGVvZiBidXR0b25WYXJpYW50cz5bXCJ2YXJpYW50XCJdXG4+O1xuXG50eXBlIEJ1dHRvblByb3BzID0gQnV0dG9uUHJpbWl0aXZlLlByb3BzICZcbiAgVmFyaWFudFByb3BzPHR5cGVvZiBidXR0b25WYXJpYW50cz4gJiB7IGxvYWRpbmc/OiBib29sZWFuIH07XG5cbmNvbnN0IEJ1dHRvbiA9IGZvcndhcmRSZWY8SFRNTEJ1dHRvbkVsZW1lbnQsIEJ1dHRvblByb3BzPihmdW5jdGlvbiBCdXR0b24oXG4gIHtcbiAgICBjbGFzc05hbWUsXG4gICAgdmFyaWFudCA9IFwiZGVmYXVsdFwiLFxuICAgIHNpemUgPSBcImRlZmF1bHRcIixcbiAgICB0eXBlID0gXCJidXR0b25cIixcbiAgICBsb2FkaW5nID0gZmFsc2UsXG4gICAgZGlzYWJsZWQsXG4gICAgLi4ucHJvcHNcbiAgfSxcbiAgcmVmLFxuKSB7XG4gIHJldHVybiAoXG4gICAgPEJ1dHRvblByaW1pdGl2ZVxuICAgICAgcmVmPXtyZWZ9XG4gICAgICBkYXRhLXNsb3Q9XCJidXR0b25cIlxuICAgICAgdHlwZT17dHlwZX1cbiAgICAgIGRpc2FibGVkPXtCb29sZWFuKGRpc2FibGVkIHx8IGxvYWRpbmcpfVxuICAgICAgYXJpYS1idXN5PXtsb2FkaW5nIHx8IHVuZGVmaW5lZH1cbiAgICAgIGNsYXNzTmFtZT17KHN0YXRlKSA9PlxuICAgICAgICBjbihcbiAgICAgICAgICBidXR0b25WYXJpYW50cyh7IHZhcmlhbnQsIHNpemUgfSksXG4gICAgICAgICAgdHlwZW9mIGNsYXNzTmFtZSA9PT0gXCJmdW5jdGlvblwiID8gY2xhc3NOYW1lKHN0YXRlKSA6IGNsYXNzTmFtZSxcbiAgICAgICAgKVxuICAgICAgfVxuICAgICAgey4uLnByb3BzfVxuICAgIC8+XG4gICk7XG59KTtcblxuZXhwb3J0IHsgQnV0dG9uLCBidXR0b25WYXJpYW50cyB9O1xuZXhwb3J0IHR5cGUgeyBCdXR0b25WYXJpYW50IH07XG4iLCAiLyoqXG4gKiBDb25jYXRlbmF0ZXMgdHdvIGFycmF5cyBmYXN0ZXIgdGhhbiB0aGUgYXJyYXkgc3ByZWFkIG9wZXJhdG9yLlxuICovXG5leHBvcnQgY29uc3QgY29uY2F0QXJyYXlzID0gPFQsIFU+KFxuICAgIGFycmF5MTogcmVhZG9ubHkgVFtdLFxuICAgIGFycmF5MjogcmVhZG9ubHkgVVtdLFxuKTogcmVhZG9ubHkgKFQgfCBVKVtdID0+IHtcbiAgICAvLyBQcmUtYWxsb2NhdGUgZm9yIGJldHRlciBWOCBvcHRpbWl6YXRpb25cbiAgICBjb25zdCBjb21iaW5lZEFycmF5OiAoVCB8IFUpW10gPSBuZXcgQXJyYXkoYXJyYXkxLmxlbmd0aCArIGFycmF5Mi5sZW5ndGgpXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBhcnJheTEubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29tYmluZWRBcnJheVtpXSA9IGFycmF5MVtpXSFcbiAgICB9XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBhcnJheTIubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29tYmluZWRBcnJheVthcnJheTEubGVuZ3RoICsgaV0gPSBhcnJheTJbaV0hXG4gICAgfVxuICAgIHJldHVybiBjb21iaW5lZEFycmF5XG59XG4iLCAiaW1wb3J0IHtcbiAgICBBbnlDbGFzc0dyb3VwSWRzLFxuICAgIEFueUNvbmZpZyxcbiAgICBBbnlUaGVtZUdyb3VwSWRzLFxuICAgIENsYXNzR3JvdXAsXG4gICAgQ2xhc3NWYWxpZGF0b3IsXG4gICAgQ29uZmlnLFxuICAgIFRoZW1lR2V0dGVyLFxuICAgIFRoZW1lT2JqZWN0LFxufSBmcm9tICcuL3R5cGVzJ1xuaW1wb3J0IHsgY29uY2F0QXJyYXlzIH0gZnJvbSAnLi91dGlscydcblxuZXhwb3J0IGludGVyZmFjZSBDbGFzc1BhcnRPYmplY3Qge1xuICAgIG5leHRQYXJ0OiBNYXA8c3RyaW5nLCBDbGFzc1BhcnRPYmplY3Q+XG4gICAgdmFsaWRhdG9yczogQ2xhc3NWYWxpZGF0b3JPYmplY3RbXSB8IG51bGxcbiAgICBjbGFzc0dyb3VwSWQ6IEFueUNsYXNzR3JvdXBJZHMgfCB1bmRlZmluZWQgLy8gQWx3YXlzIGRlZmluZSBvcHRpb25hbCBwcm9wcyBmb3IgY29uc2lzdGVudCBzaGFwZVxufVxuXG5pbnRlcmZhY2UgQ2xhc3NWYWxpZGF0b3JPYmplY3Qge1xuICAgIGNsYXNzR3JvdXBJZDogQW55Q2xhc3NHcm91cElkc1xuICAgIHZhbGlkYXRvcjogQ2xhc3NWYWxpZGF0b3Jcbn1cblxuLy8gRmFjdG9yeSBmdW5jdGlvbiBlbnN1cmVzIGNvbnNpc3RlbnQgb2JqZWN0IHNoYXBlc1xuY29uc3QgY3JlYXRlQ2xhc3NWYWxpZGF0b3JPYmplY3QgPSAoXG4gICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzLFxuICAgIHZhbGlkYXRvcjogQ2xhc3NWYWxpZGF0b3IsXG4pOiBDbGFzc1ZhbGlkYXRvck9iamVjdCA9PiAoe1xuICAgIGNsYXNzR3JvdXBJZCxcbiAgICB2YWxpZGF0b3IsXG59KVxuXG4vLyBGYWN0b3J5IGVuc3VyZXMgY29uc2lzdGVudCBDbGFzc1BhcnRPYmplY3Qgc2hhcGVcbmNvbnN0IGNyZWF0ZUNsYXNzUGFydE9iamVjdCA9IChcbiAgICBuZXh0UGFydDogTWFwPHN0cmluZywgQ2xhc3NQYXJ0T2JqZWN0PiA9IG5ldyBNYXAoKSxcbiAgICB2YWxpZGF0b3JzOiBDbGFzc1ZhbGlkYXRvck9iamVjdFtdIHwgbnVsbCA9IG51bGwsXG4gICAgY2xhc3NHcm91cElkPzogQW55Q2xhc3NHcm91cElkcyxcbik6IENsYXNzUGFydE9iamVjdCA9PiAoe1xuICAgIG5leHRQYXJ0LFxuICAgIHZhbGlkYXRvcnMsXG4gICAgY2xhc3NHcm91cElkLFxufSlcblxuY29uc3QgQ0xBU1NfUEFSVF9TRVBBUkFUT1IgPSAnLSdcblxuY29uc3QgRU1QVFlfQ09ORkxJQ1RTOiByZWFkb25seSBBbnlDbGFzc0dyb3VwSWRzW10gPSBbXVxuLy8gSSB1c2UgdHdvIGRvdHMgaGVyZSBiZWNhdXNlIG9uZSBkb3QgaXMgdXNlZCBhcyBwcmVmaXggZm9yIGNsYXNzIGdyb3VwcyBpbiBwbHVnaW5zXG5jb25zdCBBUkJJVFJBUllfUFJPUEVSVFlfUFJFRklYID0gJ2FyYml0cmFyeS4uJ1xuXG5leHBvcnQgY29uc3QgY3JlYXRlQ2xhc3NHcm91cFV0aWxzID0gKGNvbmZpZzogQW55Q29uZmlnKSA9PiB7XG4gICAgY29uc3QgY2xhc3NNYXAgPSBjcmVhdGVDbGFzc01hcChjb25maWcpXG4gICAgY29uc3QgeyBjb25mbGljdGluZ0NsYXNzR3JvdXBzLCBjb25mbGljdGluZ0NsYXNzR3JvdXBNb2RpZmllcnMgfSA9IGNvbmZpZ1xuXG4gICAgY29uc3QgZ2V0Q2xhc3NHcm91cElkID0gKGNsYXNzTmFtZTogc3RyaW5nKSA9PiB7XG4gICAgICAgIGlmIChjbGFzc05hbWUuc3RhcnRzV2l0aCgnWycpICYmIGNsYXNzTmFtZS5lbmRzV2l0aCgnXScpKSB7XG4gICAgICAgICAgICByZXR1cm4gZ2V0R3JvdXBJZEZvckFyYml0cmFyeVByb3BlcnR5KGNsYXNzTmFtZSlcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGNsYXNzUGFydHMgPSBjbGFzc05hbWUuc3BsaXQoQ0xBU1NfUEFSVF9TRVBBUkFUT1IpXG4gICAgICAgIC8vIENsYXNzZXMgbGlrZSBgLWluc2V0LTFgIHByb2R1Y2UgYW4gZW1wdHkgc3RyaW5nIGFzIGZpcnN0IGNsYXNzUGFydC4gV2UgYXNzdW1lIHRoYXQgY2xhc3NlcyBmb3IgbmVnYXRpdmUgdmFsdWVzIGFyZSB1c2VkIGNvcnJlY3RseSBhbmQgc2tpcCBpdC5cbiAgICAgICAgY29uc3Qgc3RhcnRJbmRleCA9IGNsYXNzUGFydHNbMF0gPT09ICcnICYmIGNsYXNzUGFydHMubGVuZ3RoID4gMSA/IDEgOiAwXG4gICAgICAgIHJldHVybiBnZXRHcm91cFJlY3Vyc2l2ZShjbGFzc1BhcnRzLCBzdGFydEluZGV4LCBjbGFzc01hcClcbiAgICB9XG5cbiAgICBjb25zdCBnZXRDb25mbGljdGluZ0NsYXNzR3JvdXBJZHMgPSAoXG4gICAgICAgIGNsYXNzR3JvdXBJZDogQW55Q2xhc3NHcm91cElkcyxcbiAgICAgICAgaGFzUG9zdGZpeE1vZGlmaWVyOiBib29sZWFuLFxuICAgICk6IHJlYWRvbmx5IEFueUNsYXNzR3JvdXBJZHNbXSA9PiB7XG4gICAgICAgIGlmIChoYXNQb3N0Zml4TW9kaWZpZXIpIHtcbiAgICAgICAgICAgIGNvbnN0IG1vZGlmaWVyQ29uZmxpY3RzID0gY29uZmxpY3RpbmdDbGFzc0dyb3VwTW9kaWZpZXJzW2NsYXNzR3JvdXBJZF1cbiAgICAgICAgICAgIGNvbnN0IGJhc2VDb25mbGljdHMgPSBjb25mbGljdGluZ0NsYXNzR3JvdXBzW2NsYXNzR3JvdXBJZF1cblxuICAgICAgICAgICAgaWYgKG1vZGlmaWVyQ29uZmxpY3RzKSB7XG4gICAgICAgICAgICAgICAgaWYgKGJhc2VDb25mbGljdHMpIHtcbiAgICAgICAgICAgICAgICAgICAgLy8gTWVyZ2UgYmFzZSBjb25mbGljdHMgd2l0aCBtb2RpZmllciBjb25mbGljdHNcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGNvbmNhdEFycmF5cyhiYXNlQ29uZmxpY3RzLCBtb2RpZmllckNvbmZsaWN0cylcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgLy8gT25seSBtb2RpZmllciBjb25mbGljdHNcbiAgICAgICAgICAgICAgICByZXR1cm4gbW9kaWZpZXJDb25mbGljdHNcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIEZhbGwgYmFjayB0byB3aXRob3V0IHBvc3RmaXggaWYgbm8gbW9kaWZpZXIgY29uZmxpY3RzXG4gICAgICAgICAgICByZXR1cm4gYmFzZUNvbmZsaWN0cyB8fCBFTVBUWV9DT05GTElDVFNcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBjb25mbGljdGluZ0NsYXNzR3JvdXBzW2NsYXNzR3JvdXBJZF0gfHwgRU1QVFlfQ09ORkxJQ1RTXG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgICAgZ2V0Q2xhc3NHcm91cElkLFxuICAgICAgICBnZXRDb25mbGljdGluZ0NsYXNzR3JvdXBJZHMsXG4gICAgfVxufVxuXG5jb25zdCBnZXRHcm91cFJlY3Vyc2l2ZSA9IChcbiAgICBjbGFzc1BhcnRzOiBzdHJpbmdbXSxcbiAgICBzdGFydEluZGV4OiBudW1iZXIsXG4gICAgY2xhc3NQYXJ0T2JqZWN0OiBDbGFzc1BhcnRPYmplY3QsXG4pOiBBbnlDbGFzc0dyb3VwSWRzIHwgdW5kZWZpbmVkID0+IHtcbiAgICBjb25zdCBjbGFzc1BhdGhzTGVuZ3RoID0gY2xhc3NQYXJ0cy5sZW5ndGggLSBzdGFydEluZGV4XG4gICAgaWYgKGNsYXNzUGF0aHNMZW5ndGggPT09IDApIHtcbiAgICAgICAgcmV0dXJuIGNsYXNzUGFydE9iamVjdC5jbGFzc0dyb3VwSWRcbiAgICB9XG5cbiAgICBjb25zdCBjdXJyZW50Q2xhc3NQYXJ0ID0gY2xhc3NQYXJ0c1tzdGFydEluZGV4XSFcbiAgICBjb25zdCBuZXh0Q2xhc3NQYXJ0T2JqZWN0ID0gY2xhc3NQYXJ0T2JqZWN0Lm5leHRQYXJ0LmdldChjdXJyZW50Q2xhc3NQYXJ0KVxuXG4gICAgaWYgKG5leHRDbGFzc1BhcnRPYmplY3QpIHtcbiAgICAgICAgY29uc3QgcmVzdWx0ID0gZ2V0R3JvdXBSZWN1cnNpdmUoY2xhc3NQYXJ0cywgc3RhcnRJbmRleCArIDEsIG5leHRDbGFzc1BhcnRPYmplY3QpXG4gICAgICAgIGlmIChyZXN1bHQpIHJldHVybiByZXN1bHRcbiAgICB9XG5cbiAgICBjb25zdCB2YWxpZGF0b3JzID0gY2xhc3NQYXJ0T2JqZWN0LnZhbGlkYXRvcnNcbiAgICBpZiAodmFsaWRhdG9ycyA9PT0gbnVsbCkge1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkXG4gICAgfVxuXG4gICAgLy8gQnVpbGQgY2xhc3NSZXN0IHN0cmluZyBlZmZpY2llbnRseSBieSBqb2luaW5nIGZyb20gc3RhcnRJbmRleCBvbndhcmRzXG4gICAgY29uc3QgY2xhc3NSZXN0ID1cbiAgICAgICAgc3RhcnRJbmRleCA9PT0gMFxuICAgICAgICAgICAgPyBjbGFzc1BhcnRzLmpvaW4oQ0xBU1NfUEFSVF9TRVBBUkFUT1IpXG4gICAgICAgICAgICA6IGNsYXNzUGFydHMuc2xpY2Uoc3RhcnRJbmRleCkuam9pbihDTEFTU19QQVJUX1NFUEFSQVRPUilcbiAgICBjb25zdCB2YWxpZGF0b3JzTGVuZ3RoID0gdmFsaWRhdG9ycy5sZW5ndGhcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdmFsaWRhdG9yc0xlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHZhbGlkYXRvck9iaiA9IHZhbGlkYXRvcnNbaV0hXG4gICAgICAgIGlmICh2YWxpZGF0b3JPYmoudmFsaWRhdG9yKGNsYXNzUmVzdCkpIHtcbiAgICAgICAgICAgIHJldHVybiB2YWxpZGF0b3JPYmouY2xhc3NHcm91cElkXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gdW5kZWZpbmVkXG59XG5cbi8qKlxuICogR2V0IHRoZSBjbGFzcyBncm91cCBJRCBmb3IgYW4gYXJiaXRyYXJ5IHByb3BlcnR5LlxuICpcbiAqIEBwYXJhbSBjbGFzc05hbWUgLSBUaGUgY2xhc3MgbmFtZSB0byBnZXQgdGhlIGdyb3VwIElEIGZvci4gSXMgZXhwZWN0ZWQgdG8gYmUgc3RyaW5nIHN0YXJ0aW5nIHdpdGggYFtgIGFuZCBlbmRpbmcgd2l0aCBgXWAuXG4gKi9cbmNvbnN0IGdldEdyb3VwSWRGb3JBcmJpdHJhcnlQcm9wZXJ0eSA9IChjbGFzc05hbWU6IHN0cmluZyk6IEFueUNsYXNzR3JvdXBJZHMgfCB1bmRlZmluZWQgPT5cbiAgICBjbGFzc05hbWUuc2xpY2UoMSwgLTEpLmluZGV4T2YoJzonKSA9PT0gLTFcbiAgICAgICAgPyB1bmRlZmluZWRcbiAgICAgICAgOiAoKCkgPT4ge1xuICAgICAgICAgICAgICBjb25zdCBjb250ZW50ID0gY2xhc3NOYW1lLnNsaWNlKDEsIC0xKVxuICAgICAgICAgICAgICBjb25zdCBjb2xvbkluZGV4ID0gY29udGVudC5pbmRleE9mKCc6JylcbiAgICAgICAgICAgICAgY29uc3QgcHJvcGVydHkgPSBjb250ZW50LnNsaWNlKDAsIGNvbG9uSW5kZXgpXG4gICAgICAgICAgICAgIHJldHVybiBwcm9wZXJ0eSA/IEFSQklUUkFSWV9QUk9QRVJUWV9QUkVGSVggKyBwcm9wZXJ0eSA6IHVuZGVmaW5lZFxuICAgICAgICAgIH0pKClcblxuLyoqXG4gKiBFeHBvcnRlZCBmb3IgdGVzdGluZyBvbmx5XG4gKi9cbmV4cG9ydCBjb25zdCBjcmVhdGVDbGFzc01hcCA9IChjb25maWc6IENvbmZpZzxBbnlDbGFzc0dyb3VwSWRzLCBBbnlUaGVtZUdyb3VwSWRzPikgPT4ge1xuICAgIGNvbnN0IHsgdGhlbWUsIGNsYXNzR3JvdXBzIH0gPSBjb25maWdcbiAgICByZXR1cm4gcHJvY2Vzc0NsYXNzR3JvdXBzKGNsYXNzR3JvdXBzLCB0aGVtZSlcbn1cblxuLy8gU3BsaXQgaW50byBzZXBhcmF0ZSBmdW5jdGlvbnMgdG8gbWFpbnRhaW4gbW9ub21vcnBoaWMgY2FsbCBzaXRlc1xuY29uc3QgcHJvY2Vzc0NsYXNzR3JvdXBzID0gKFxuICAgIGNsYXNzR3JvdXBzOiBSZWNvcmQ8QW55Q2xhc3NHcm91cElkcywgQ2xhc3NHcm91cDxBbnlUaGVtZUdyb3VwSWRzPj4sXG4gICAgdGhlbWU6IFRoZW1lT2JqZWN0PEFueVRoZW1lR3JvdXBJZHM+LFxuKTogQ2xhc3NQYXJ0T2JqZWN0ID0+IHtcbiAgICBjb25zdCBjbGFzc01hcCA9IGNyZWF0ZUNsYXNzUGFydE9iamVjdCgpXG5cbiAgICBmb3IgKGNvbnN0IGNsYXNzR3JvdXBJZCBpbiBjbGFzc0dyb3Vwcykge1xuICAgICAgICBjb25zdCBncm91cCA9IGNsYXNzR3JvdXBzW2NsYXNzR3JvdXBJZF0hXG4gICAgICAgIHByb2Nlc3NDbGFzc2VzUmVjdXJzaXZlbHkoZ3JvdXAsIGNsYXNzTWFwLCBjbGFzc0dyb3VwSWQsIHRoZW1lKVxuICAgIH1cblxuICAgIHJldHVybiBjbGFzc01hcFxufVxuXG5jb25zdCBwcm9jZXNzQ2xhc3Nlc1JlY3Vyc2l2ZWx5ID0gKFxuICAgIGNsYXNzR3JvdXA6IENsYXNzR3JvdXA8QW55VGhlbWVHcm91cElkcz4sXG4gICAgY2xhc3NQYXJ0T2JqZWN0OiBDbGFzc1BhcnRPYmplY3QsXG4gICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzLFxuICAgIHRoZW1lOiBUaGVtZU9iamVjdDxBbnlUaGVtZUdyb3VwSWRzPixcbikgPT4ge1xuICAgIGNvbnN0IGxlbiA9IGNsYXNzR3JvdXAubGVuZ3RoXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgICBjb25zdCBjbGFzc0RlZmluaXRpb24gPSBjbGFzc0dyb3VwW2ldIVxuICAgICAgICBwcm9jZXNzQ2xhc3NEZWZpbml0aW9uKGNsYXNzRGVmaW5pdGlvbiwgY2xhc3NQYXJ0T2JqZWN0LCBjbGFzc0dyb3VwSWQsIHRoZW1lKVxuICAgIH1cbn1cblxuLy8gU3BsaXQgaW50byBzZXBhcmF0ZSBmdW5jdGlvbnMgZm9yIGVhY2ggdHlwZSB0byBtYWludGFpbiBtb25vbW9ycGhpYyBjYWxsIHNpdGVzXG5jb25zdCBwcm9jZXNzQ2xhc3NEZWZpbml0aW9uID0gKFxuICAgIGNsYXNzRGVmaW5pdGlvbjogQ2xhc3NHcm91cDxBbnlUaGVtZUdyb3VwSWRzPltudW1iZXJdLFxuICAgIGNsYXNzUGFydE9iamVjdDogQ2xhc3NQYXJ0T2JqZWN0LFxuICAgIGNsYXNzR3JvdXBJZDogQW55Q2xhc3NHcm91cElkcyxcbiAgICB0aGVtZTogVGhlbWVPYmplY3Q8QW55VGhlbWVHcm91cElkcz4sXG4pID0+IHtcbiAgICBpZiAodHlwZW9mIGNsYXNzRGVmaW5pdGlvbiA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgcHJvY2Vzc1N0cmluZ0RlZmluaXRpb24oY2xhc3NEZWZpbml0aW9uLCBjbGFzc1BhcnRPYmplY3QsIGNsYXNzR3JvdXBJZClcbiAgICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiBjbGFzc0RlZmluaXRpb24gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcHJvY2Vzc0Z1bmN0aW9uRGVmaW5pdGlvbihjbGFzc0RlZmluaXRpb24sIGNsYXNzUGFydE9iamVjdCwgY2xhc3NHcm91cElkLCB0aGVtZSlcbiAgICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgcHJvY2Vzc09iamVjdERlZmluaXRpb24oXG4gICAgICAgIGNsYXNzRGVmaW5pdGlvbiBhcyBSZWNvcmQ8c3RyaW5nLCBDbGFzc0dyb3VwPEFueVRoZW1lR3JvdXBJZHM+PixcbiAgICAgICAgY2xhc3NQYXJ0T2JqZWN0LFxuICAgICAgICBjbGFzc0dyb3VwSWQsXG4gICAgICAgIHRoZW1lLFxuICAgIClcbn1cblxuY29uc3QgcHJvY2Vzc1N0cmluZ0RlZmluaXRpb24gPSAoXG4gICAgY2xhc3NEZWZpbml0aW9uOiBzdHJpbmcsXG4gICAgY2xhc3NQYXJ0T2JqZWN0OiBDbGFzc1BhcnRPYmplY3QsXG4gICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzLFxuKSA9PiB7XG4gICAgY29uc3QgY2xhc3NQYXJ0T2JqZWN0VG9FZGl0ID1cbiAgICAgICAgY2xhc3NEZWZpbml0aW9uID09PSAnJyA/IGNsYXNzUGFydE9iamVjdCA6IGdldFBhcnQoY2xhc3NQYXJ0T2JqZWN0LCBjbGFzc0RlZmluaXRpb24pXG4gICAgY2xhc3NQYXJ0T2JqZWN0VG9FZGl0LmNsYXNzR3JvdXBJZCA9IGNsYXNzR3JvdXBJZFxufVxuXG5jb25zdCBwcm9jZXNzRnVuY3Rpb25EZWZpbml0aW9uID0gKFxuICAgIGNsYXNzRGVmaW5pdGlvbjogRnVuY3Rpb24sXG4gICAgY2xhc3NQYXJ0T2JqZWN0OiBDbGFzc1BhcnRPYmplY3QsXG4gICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzLFxuICAgIHRoZW1lOiBUaGVtZU9iamVjdDxBbnlUaGVtZUdyb3VwSWRzPixcbikgPT4ge1xuICAgIGlmIChpc1RoZW1lR2V0dGVyKGNsYXNzRGVmaW5pdGlvbikpIHtcbiAgICAgICAgcHJvY2Vzc0NsYXNzZXNSZWN1cnNpdmVseShjbGFzc0RlZmluaXRpb24odGhlbWUpLCBjbGFzc1BhcnRPYmplY3QsIGNsYXNzR3JvdXBJZCwgdGhlbWUpXG4gICAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGlmIChjbGFzc1BhcnRPYmplY3QudmFsaWRhdG9ycyA9PT0gbnVsbCkge1xuICAgICAgICBjbGFzc1BhcnRPYmplY3QudmFsaWRhdG9ycyA9IFtdXG4gICAgfVxuICAgIGNsYXNzUGFydE9iamVjdC52YWxpZGF0b3JzLnB1c2goXG4gICAgICAgIGNyZWF0ZUNsYXNzVmFsaWRhdG9yT2JqZWN0KGNsYXNzR3JvdXBJZCwgY2xhc3NEZWZpbml0aW9uIGFzIENsYXNzVmFsaWRhdG9yKSxcbiAgICApXG59XG5cbmNvbnN0IHByb2Nlc3NPYmplY3REZWZpbml0aW9uID0gKFxuICAgIGNsYXNzRGVmaW5pdGlvbjogUmVjb3JkPHN0cmluZywgQ2xhc3NHcm91cDxBbnlUaGVtZUdyb3VwSWRzPj4sXG4gICAgY2xhc3NQYXJ0T2JqZWN0OiBDbGFzc1BhcnRPYmplY3QsXG4gICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzLFxuICAgIHRoZW1lOiBUaGVtZU9iamVjdDxBbnlUaGVtZUdyb3VwSWRzPixcbikgPT4ge1xuICAgIGNvbnN0IGVudHJpZXMgPSBPYmplY3QuZW50cmllcyhjbGFzc0RlZmluaXRpb24pXG4gICAgY29uc3QgbGVuID0gZW50cmllcy5sZW5ndGhcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICAgIGNvbnN0IFtrZXksIHZhbHVlXSA9IGVudHJpZXNbaV0hXG4gICAgICAgIHByb2Nlc3NDbGFzc2VzUmVjdXJzaXZlbHkodmFsdWUsIGdldFBhcnQoY2xhc3NQYXJ0T2JqZWN0LCBrZXkpLCBjbGFzc0dyb3VwSWQsIHRoZW1lKVxuICAgIH1cbn1cblxuY29uc3QgZ2V0UGFydCA9IChjbGFzc1BhcnRPYmplY3Q6IENsYXNzUGFydE9iamVjdCwgcGF0aDogc3RyaW5nKTogQ2xhc3NQYXJ0T2JqZWN0ID0+IHtcbiAgICBsZXQgY3VycmVudCA9IGNsYXNzUGFydE9iamVjdFxuICAgIGNvbnN0IHBhcnRzID0gcGF0aC5zcGxpdChDTEFTU19QQVJUX1NFUEFSQVRPUilcbiAgICBjb25zdCBsZW4gPSBwYXJ0cy5sZW5ndGhcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgICAgY29uc3QgcGFydCA9IHBhcnRzW2ldIVxuXG4gICAgICAgIGxldCBuZXh0ID0gY3VycmVudC5uZXh0UGFydC5nZXQocGFydClcbiAgICAgICAgaWYgKCFuZXh0KSB7XG4gICAgICAgICAgICBuZXh0ID0gY3JlYXRlQ2xhc3NQYXJ0T2JqZWN0KClcbiAgICAgICAgICAgIGN1cnJlbnQubmV4dFBhcnQuc2V0KHBhcnQsIG5leHQpXG4gICAgICAgIH1cbiAgICAgICAgY3VycmVudCA9IG5leHRcbiAgICB9XG5cbiAgICByZXR1cm4gY3VycmVudFxufVxuXG4vLyBUeXBlIGd1YXJkIG1haW50YWlucyBtb25vbW9ycGhpYyBjaGVja1xuY29uc3QgaXNUaGVtZUdldHRlciA9IChmdW5jOiBGdW5jdGlvbik6IGZ1bmMgaXMgVGhlbWVHZXR0ZXIgPT5cbiAgICAnaXNUaGVtZUdldHRlcicgaW4gZnVuYyAmJiAoZnVuYyBhcyBUaGVtZUdldHRlcikuaXNUaGVtZUdldHRlciA9PT0gdHJ1ZVxuIiwgIi8vIEV4cG9ydCBpcyBuZWVkZWQgYmVjYXVzZSBUeXBlU2NyaXB0IGNvbXBsYWlucyBhYm91dCBhbiBlcnJvciBvdGhlcndpc2U6XG4vLyBFcnJvcjogXHUyMDI2L3RhaWx3aW5kLW1lcmdlL3NyYy9jb25maWctdXRpbHMudHMoOCwxNyk6IHNlbWFudGljIGVycm9yIFRTNDA1ODogUmV0dXJuIHR5cGUgb2YgZXhwb3J0ZWQgZnVuY3Rpb24gaGFzIG9yIGlzIHVzaW5nIG5hbWUgJ0xydUNhY2hlJyBmcm9tIGV4dGVybmFsIG1vZHVsZSBcIlx1MjAyNi90YWlsd2luZC1tZXJnZS9zcmMvbHJ1LWNhY2hlXCIgYnV0IGNhbm5vdCBiZSBuYW1lZC5cbmV4cG9ydCBpbnRlcmZhY2UgTHJ1Q2FjaGU8S2V5IGV4dGVuZHMgc3RyaW5nLCBWYWx1ZT4ge1xuICAgIGdldChrZXk6IEtleSk6IFZhbHVlIHwgdW5kZWZpbmVkXG4gICAgc2V0KGtleTogS2V5LCB2YWx1ZTogVmFsdWUpOiB2b2lkXG59XG5cbi8vIExSVSBjYWNoZSBpbXBsZW1lbnRhdGlvbiB1c2luZyBwbGFpbiBvYmplY3RzIGZvciBzaW1wbGljaXR5XG5leHBvcnQgY29uc3QgY3JlYXRlTHJ1Q2FjaGUgPSA8S2V5IGV4dGVuZHMgc3RyaW5nLCBWYWx1ZT4oXG4gICAgbWF4Q2FjaGVTaXplOiBudW1iZXIsXG4pOiBMcnVDYWNoZTxLZXksIFZhbHVlPiA9PiB7XG4gICAgaWYgKG1heENhY2hlU2l6ZSA8IDEpIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIGdldDogKCkgPT4gdW5kZWZpbmVkLFxuICAgICAgICAgICAgc2V0OiAoKSA9PiB7fSxcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGxldCBjYWNoZVNpemUgPSAwXG4gICAgbGV0IGNhY2hlOiBSZWNvcmQ8S2V5LCBWYWx1ZT4gPSBPYmplY3QuY3JlYXRlKG51bGwpXG4gICAgbGV0IHByZXZpb3VzQ2FjaGU6IFJlY29yZDxLZXksIFZhbHVlPiA9IE9iamVjdC5jcmVhdGUobnVsbClcblxuICAgIGNvbnN0IHVwZGF0ZSA9IChrZXk6IEtleSwgdmFsdWU6IFZhbHVlKSA9PiB7XG4gICAgICAgIGNhY2hlW2tleV0gPSB2YWx1ZVxuICAgICAgICBjYWNoZVNpemUrK1xuXG4gICAgICAgIGlmIChjYWNoZVNpemUgPiBtYXhDYWNoZVNpemUpIHtcbiAgICAgICAgICAgIGNhY2hlU2l6ZSA9IDBcbiAgICAgICAgICAgIHByZXZpb3VzQ2FjaGUgPSBjYWNoZVxuICAgICAgICAgICAgY2FjaGUgPSBPYmplY3QuY3JlYXRlKG51bGwpXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgICBnZXQoa2V5KSB7XG4gICAgICAgICAgICBsZXQgdmFsdWUgPSBjYWNoZVtrZXldXG5cbiAgICAgICAgICAgIGlmICh2YWx1ZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHZhbHVlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoKHZhbHVlID0gcHJldmlvdXNDYWNoZVtrZXldKSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgdXBkYXRlKGtleSwgdmFsdWUpXG4gICAgICAgICAgICAgICAgcmV0dXJuIHZhbHVlXG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHNldChrZXksIHZhbHVlKSB7XG4gICAgICAgICAgICBpZiAoa2V5IGluIGNhY2hlKSB7XG4gICAgICAgICAgICAgICAgY2FjaGVba2V5XSA9IHZhbHVlXG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHVwZGF0ZShrZXksIHZhbHVlKVxuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgIH1cbn1cbiIsICJpbXBvcnQgeyBBbnlDb25maWcsIFBhcnNlZENsYXNzTmFtZSB9IGZyb20gJy4vdHlwZXMnXG5cbmV4cG9ydCBjb25zdCBJTVBPUlRBTlRfTU9ESUZJRVIgPSAnISdcblxuY29uc3QgTU9ESUZJRVJfU0VQQVJBVE9SID0gJzonXG5jb25zdCBFTVBUWV9NT0RJRklFUlM6IHN0cmluZ1tdID0gW11cblxuLy8gUHJlLWFsbG9jYXRlZCByZXN1bHQgb2JqZWN0IHNoYXBlIGZvciBjb25zaXN0ZW5jeVxuY29uc3QgY3JlYXRlUmVzdWx0T2JqZWN0ID0gKFxuICAgIG1vZGlmaWVyczogc3RyaW5nW10sXG4gICAgaGFzSW1wb3J0YW50TW9kaWZpZXI6IGJvb2xlYW4sXG4gICAgYmFzZUNsYXNzTmFtZTogc3RyaW5nLFxuICAgIG1heWJlUG9zdGZpeE1vZGlmaWVyUG9zaXRpb24/OiBudW1iZXIsXG4gICAgaXNFeHRlcm5hbD86IGJvb2xlYW4sXG4pOiBQYXJzZWRDbGFzc05hbWUgPT4gKHtcbiAgICBtb2RpZmllcnMsXG4gICAgaGFzSW1wb3J0YW50TW9kaWZpZXIsXG4gICAgYmFzZUNsYXNzTmFtZSxcbiAgICBtYXliZVBvc3RmaXhNb2RpZmllclBvc2l0aW9uLFxuICAgIGlzRXh0ZXJuYWwsXG59KVxuXG5leHBvcnQgY29uc3QgY3JlYXRlUGFyc2VDbGFzc05hbWUgPSAoY29uZmlnOiBBbnlDb25maWcpID0+IHtcbiAgICBjb25zdCB7IHByZWZpeCwgZXhwZXJpbWVudGFsUGFyc2VDbGFzc05hbWUgfSA9IGNvbmZpZ1xuXG4gICAgLyoqXG4gICAgICogUGFyc2UgY2xhc3MgbmFtZSBpbnRvIHBhcnRzLlxuICAgICAqXG4gICAgICogSW5zcGlyZWQgYnkgYHNwbGl0QXRUb3BMZXZlbE9ubHlgIHVzZWQgaW4gVGFpbHdpbmQgQ1NTXG4gICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL2Jsb2IvdjMuMi4yL3NyYy91dGlsL3NwbGl0QXRUb3BMZXZlbE9ubHkuanNcbiAgICAgKi9cbiAgICBsZXQgcGFyc2VDbGFzc05hbWUgPSAoY2xhc3NOYW1lOiBzdHJpbmcpOiBQYXJzZWRDbGFzc05hbWUgPT4ge1xuICAgICAgICAvLyBVc2Ugc2ltcGxlIGFycmF5IHdpdGggcHVzaCBmb3IgYmV0dGVyIHBlcmZvcm1hbmNlXG4gICAgICAgIGNvbnN0IG1vZGlmaWVyczogc3RyaW5nW10gPSBbXVxuXG4gICAgICAgIGxldCBicmFja2V0RGVwdGggPSAwXG4gICAgICAgIGxldCBwYXJlbkRlcHRoID0gMFxuICAgICAgICBsZXQgbW9kaWZpZXJTdGFydCA9IDBcbiAgICAgICAgbGV0IHBvc3RmaXhNb2RpZmllclBvc2l0aW9uOiBudW1iZXIgfCB1bmRlZmluZWRcblxuICAgICAgICBjb25zdCBsZW4gPSBjbGFzc05hbWUubGVuZ3RoXG4gICAgICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBsZW47IGluZGV4KyspIHtcbiAgICAgICAgICAgIGNvbnN0IGN1cnJlbnRDaGFyYWN0ZXIgPSBjbGFzc05hbWVbaW5kZXhdIVxuXG4gICAgICAgICAgICBpZiAoYnJhY2tldERlcHRoID09PSAwICYmIHBhcmVuRGVwdGggPT09IDApIHtcbiAgICAgICAgICAgICAgICBpZiAoY3VycmVudENoYXJhY3RlciA9PT0gTU9ESUZJRVJfU0VQQVJBVE9SKSB7XG4gICAgICAgICAgICAgICAgICAgIG1vZGlmaWVycy5wdXNoKGNsYXNzTmFtZS5zbGljZShtb2RpZmllclN0YXJ0LCBpbmRleCkpXG4gICAgICAgICAgICAgICAgICAgIG1vZGlmaWVyU3RhcnQgPSBpbmRleCArIDFcbiAgICAgICAgICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoY3VycmVudENoYXJhY3RlciA9PT0gJy8nKSB7XG4gICAgICAgICAgICAgICAgICAgIHBvc3RmaXhNb2RpZmllclBvc2l0aW9uID0gaW5kZXhcbiAgICAgICAgICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChjdXJyZW50Q2hhcmFjdGVyID09PSAnWycpIGJyYWNrZXREZXB0aCsrXG4gICAgICAgICAgICBlbHNlIGlmIChjdXJyZW50Q2hhcmFjdGVyID09PSAnXScpIGJyYWNrZXREZXB0aC0tXG4gICAgICAgICAgICBlbHNlIGlmIChjdXJyZW50Q2hhcmFjdGVyID09PSAnKCcpIHBhcmVuRGVwdGgrK1xuICAgICAgICAgICAgZWxzZSBpZiAoY3VycmVudENoYXJhY3RlciA9PT0gJyknKSBwYXJlbkRlcHRoLS1cbiAgICAgICAgICAgIGVsc2UgaWYgKGN1cnJlbnRDaGFyYWN0ZXIgPT09ICdcXFxcJykgaW5kZXgrK1xuICAgICAgICAgICAgZWxzZSBpZiAoY3VycmVudENoYXJhY3RlciA9PT0gJ1wiJyB8fCBjdXJyZW50Q2hhcmFjdGVyID09PSBcIidcIikge1xuICAgICAgICAgICAgICAgIC8vIFF1b3RlZCBkZWxpbWl0ZXJzIGRvIG5vdCBhZmZlY3QgbmVzdGluZyBvciBzZXBhcmF0ZSBtb2RpZmllcnMuXG4gICAgICAgICAgICAgICAgd2hpbGUgKCsraW5kZXggPCBsZW4pIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgcXVvdGVkQ2hhcmFjdGVyID0gY2xhc3NOYW1lW2luZGV4XVxuICAgICAgICAgICAgICAgICAgICBpZiAocXVvdGVkQ2hhcmFjdGVyID09PSAnXFxcXCcpIGluZGV4KytcbiAgICAgICAgICAgICAgICAgICAgZWxzZSBpZiAocXVvdGVkQ2hhcmFjdGVyID09PSBjdXJyZW50Q2hhcmFjdGVyKSBicmVha1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGJhc2VDbGFzc05hbWVXaXRoSW1wb3J0YW50TW9kaWZpZXIgPVxuICAgICAgICAgICAgbW9kaWZpZXJzLmxlbmd0aCA9PT0gMCA/IGNsYXNzTmFtZSA6IGNsYXNzTmFtZS5zbGljZShtb2RpZmllclN0YXJ0KVxuXG4gICAgICAgIC8vIElubGluZSBpbXBvcnRhbnQgbW9kaWZpZXIgY2hlY2tcbiAgICAgICAgbGV0IGJhc2VDbGFzc05hbWUgPSBiYXNlQ2xhc3NOYW1lV2l0aEltcG9ydGFudE1vZGlmaWVyXG4gICAgICAgIGxldCBoYXNJbXBvcnRhbnRNb2RpZmllciA9IGZhbHNlXG5cbiAgICAgICAgaWYgKGJhc2VDbGFzc05hbWVXaXRoSW1wb3J0YW50TW9kaWZpZXIuZW5kc1dpdGgoSU1QT1JUQU5UX01PRElGSUVSKSkge1xuICAgICAgICAgICAgYmFzZUNsYXNzTmFtZSA9IGJhc2VDbGFzc05hbWVXaXRoSW1wb3J0YW50TW9kaWZpZXIuc2xpY2UoMCwgLTEpXG4gICAgICAgICAgICBoYXNJbXBvcnRhbnRNb2RpZmllciA9IHRydWVcbiAgICAgICAgfSBlbHNlIGlmIChcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW4gVGFpbHdpbmQgQ1NTIHYzIHRoZSBpbXBvcnRhbnQgbW9kaWZpZXIgd2FzIGF0IHRoZSBzdGFydCBvZiB0aGUgYmFzZSBjbGFzcyBuYW1lLiBUaGlzIGlzIHN0aWxsIHN1cHBvcnRlZCBmb3IgbGVnYWN5IHJlYXNvbnMuXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS9kY2FzdGlsL3RhaWx3aW5kLW1lcmdlL2lzc3Vlcy81MTMjaXNzdWVjb21tZW50LTI2MTQwMjk4NjRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYmFzZUNsYXNzTmFtZVdpdGhJbXBvcnRhbnRNb2RpZmllci5zdGFydHNXaXRoKElNUE9SVEFOVF9NT0RJRklFUilcbiAgICAgICAgKSB7XG4gICAgICAgICAgICBiYXNlQ2xhc3NOYW1lID0gYmFzZUNsYXNzTmFtZVdpdGhJbXBvcnRhbnRNb2RpZmllci5zbGljZSgxKVxuICAgICAgICAgICAgaGFzSW1wb3J0YW50TW9kaWZpZXIgPSB0cnVlXG4gICAgICAgIH1cblxuICAgICAgICAvLyBgbWF5YmVQb3N0Zml4TW9kaWZpZXJQb3NpdGlvbmAgaXMgcmVsYXRpdmUgdG8gYGJhc2VDbGFzc05hbWVgLCBzbyBpdCBtdXN0IGJlIHNoaWZ0ZWQgYnlcbiAgICAgICAgLy8gaG93ZXZlciBtdWNoIHRoZSBpbXBvcnRhbnQgbW9kaWZpZXIgc2hvcnRlbmVkIHRoZSBuYW1lLiBBIGxlYWRpbmcgYCFgIGlzIHJlbW92ZWQgZnJvbVxuICAgICAgICAvLyB0aGUgZnJvbnQsIHdoaWNoIG1vdmVzIGV2ZXJ5IGZvbGxvd2luZyBpbmRleCBkb3duIGJ5IG9uZTsgdGhlIHBvc2l0aW9uIHdhcyBtZWFzdXJlZFxuICAgICAgICAvLyBhZ2FpbnN0IGBiYXNlQ2xhc3NOYW1lV2l0aEltcG9ydGFudE1vZGlmaWVyYCwgc28gd2l0aG91dCB0aGlzIGNvcnJlY3Rpb24gYCF0ZXh0LWxnLzdgXG4gICAgICAgIC8vIHJlcG9ydHMgOCBpbnN0ZWFkIG9mIDcgYW5kIGNvbnN1bWVycyBzbGljZSBgXCJ0ZXh0LWxnL1wiYCwgbWF0Y2hpbmcgbm8gY2xhc3MgZ3JvdXAuXG4gICAgICAgIGNvbnN0IGltcG9ydGFudE1vZGlmaWVyT2Zmc2V0ID1cbiAgICAgICAgICAgIGhhc0ltcG9ydGFudE1vZGlmaWVyICYmXG4gICAgICAgICAgICBiYXNlQ2xhc3NOYW1lV2l0aEltcG9ydGFudE1vZGlmaWVyLnN0YXJ0c1dpdGgoSU1QT1JUQU5UX01PRElGSUVSKVxuICAgICAgICAgICAgICAgID8gSU1QT1JUQU5UX01PRElGSUVSLmxlbmd0aFxuICAgICAgICAgICAgICAgIDogMFxuXG4gICAgICAgIGNvbnN0IG1heWJlUG9zdGZpeE1vZGlmaWVyUG9zaXRpb24gPVxuICAgICAgICAgICAgcG9zdGZpeE1vZGlmaWVyUG9zaXRpb24gJiYgcG9zdGZpeE1vZGlmaWVyUG9zaXRpb24gPiBtb2RpZmllclN0YXJ0XG4gICAgICAgICAgICAgICAgPyBwb3N0Zml4TW9kaWZpZXJQb3NpdGlvbiAtIG1vZGlmaWVyU3RhcnQgLSBpbXBvcnRhbnRNb2RpZmllck9mZnNldFxuICAgICAgICAgICAgICAgIDogdW5kZWZpbmVkXG5cbiAgICAgICAgcmV0dXJuIGNyZWF0ZVJlc3VsdE9iamVjdChcbiAgICAgICAgICAgIG1vZGlmaWVycyxcbiAgICAgICAgICAgIGhhc0ltcG9ydGFudE1vZGlmaWVyLFxuICAgICAgICAgICAgYmFzZUNsYXNzTmFtZSxcbiAgICAgICAgICAgIG1heWJlUG9zdGZpeE1vZGlmaWVyUG9zaXRpb24sXG4gICAgICAgIClcbiAgICB9XG5cbiAgICBpZiAocHJlZml4KSB7XG4gICAgICAgIGNvbnN0IGZ1bGxQcmVmaXggPSBwcmVmaXggKyBNT0RJRklFUl9TRVBBUkFUT1JcbiAgICAgICAgY29uc3QgcGFyc2VDbGFzc05hbWVPcmlnaW5hbCA9IHBhcnNlQ2xhc3NOYW1lXG4gICAgICAgIHBhcnNlQ2xhc3NOYW1lID0gKGNsYXNzTmFtZTogc3RyaW5nKSA9PlxuICAgICAgICAgICAgY2xhc3NOYW1lLnN0YXJ0c1dpdGgoZnVsbFByZWZpeClcbiAgICAgICAgICAgICAgICA/IHBhcnNlQ2xhc3NOYW1lT3JpZ2luYWwoY2xhc3NOYW1lLnNsaWNlKGZ1bGxQcmVmaXgubGVuZ3RoKSlcbiAgICAgICAgICAgICAgICA6IGNyZWF0ZVJlc3VsdE9iamVjdChFTVBUWV9NT0RJRklFUlMsIGZhbHNlLCBjbGFzc05hbWUsIHVuZGVmaW5lZCwgdHJ1ZSlcbiAgICB9XG5cbiAgICBpZiAoZXhwZXJpbWVudGFsUGFyc2VDbGFzc05hbWUpIHtcbiAgICAgICAgY29uc3QgcGFyc2VDbGFzc05hbWVPcmlnaW5hbCA9IHBhcnNlQ2xhc3NOYW1lXG4gICAgICAgIHBhcnNlQ2xhc3NOYW1lID0gKGNsYXNzTmFtZTogc3RyaW5nKSA9PlxuICAgICAgICAgICAgZXhwZXJpbWVudGFsUGFyc2VDbGFzc05hbWUoeyBjbGFzc05hbWUsIHBhcnNlQ2xhc3NOYW1lOiBwYXJzZUNsYXNzTmFtZU9yaWdpbmFsIH0pXG4gICAgfVxuXG4gICAgcmV0dXJuIHBhcnNlQ2xhc3NOYW1lXG59XG4iLCAiaW1wb3J0IHsgQW55Q29uZmlnIH0gZnJvbSAnLi90eXBlcydcblxuLyoqXG4gKiBTb3J0cyBtb2RpZmllcnMgYWNjb3JkaW5nIHRvIGZvbGxvd2luZyBzY2hlbWE6XG4gKiAtIFByZWRlZmluZWQgbW9kaWZpZXJzIGFyZSBzb3J0ZWQgYWxwaGFiZXRpY2FsbHlcbiAqIC0gV2hlbiBhbiBhcmJpdHJhcnkgdmFyaWFudCBhcHBlYXJzLCBpdCBtdXN0IGJlIHByZXNlcnZlZCB3aGljaCBtb2RpZmllcnMgYXJlIGJlZm9yZSBhbmQgYWZ0ZXIgaXRcbiAqL1xuZXhwb3J0IGNvbnN0IGNyZWF0ZVNvcnRNb2RpZmllcnMgPSAoY29uZmlnOiBBbnlDb25maWcpID0+IHtcbiAgICAvLyBQcmUtY29tcHV0ZSB3ZWlnaHRzIGZvciBhbGwga25vd24gbW9kaWZpZXJzIGZvciBPKDEpIGNvbXBhcmlzb25cbiAgICBjb25zdCBtb2RpZmllcldlaWdodHMgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpXG5cbiAgICAvLyBBc3NpZ24gd2VpZ2h0cyB0byBzZW5zaXRpdmUgbW9kaWZpZXJzIChoaWdoZXN0IHByaW9yaXR5LCBidXQgcHJlc2VydmUgb3JkZXIpXG4gICAgY29uZmlnLm9yZGVyU2Vuc2l0aXZlTW9kaWZpZXJzLmZvckVhY2goKG1vZCwgaW5kZXgpID0+IHtcbiAgICAgICAgbW9kaWZpZXJXZWlnaHRzLnNldChtb2QsIDEwMDAwMDAgKyBpbmRleCkgLy8gSGlnaCB3ZWlnaHRzIGZvciBzZW5zaXRpdmUgbW9kc1xuICAgIH0pXG5cbiAgICByZXR1cm4gKG1vZGlmaWVyczogcmVhZG9ubHkgc3RyaW5nW10pOiBzdHJpbmdbXSA9PiB7XG4gICAgICAgIGNvbnN0IHJlc3VsdDogc3RyaW5nW10gPSBbXVxuICAgICAgICBsZXQgY3VycmVudFNlZ21lbnQ6IHN0cmluZ1tdID0gW11cblxuICAgICAgICAvLyBQcm9jZXNzIG1vZGlmaWVycyBpbiBvbmUgcGFzc1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IG1vZGlmaWVycy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgY29uc3QgbW9kaWZpZXIgPSBtb2RpZmllcnNbaV0hXG5cbiAgICAgICAgICAgIC8vIENoZWNrIGlmIG1vZGlmaWVyIGlzIHNlbnNpdGl2ZSAoc3RhcnRzIHdpdGggJ1snIG9yIGluIG9yZGVyU2Vuc2l0aXZlTW9kaWZpZXJzKVxuICAgICAgICAgICAgY29uc3QgaXNBcmJpdHJhcnkgPSBtb2RpZmllclswXSA9PT0gJ1snXG4gICAgICAgICAgICBjb25zdCBpc09yZGVyU2Vuc2l0aXZlID0gbW9kaWZpZXJXZWlnaHRzLmhhcyhtb2RpZmllcilcblxuICAgICAgICAgICAgaWYgKGlzQXJiaXRyYXJ5IHx8IGlzT3JkZXJTZW5zaXRpdmUpIHtcbiAgICAgICAgICAgICAgICAvLyBTb3J0IGFuZCBmbHVzaCBjdXJyZW50IHNlZ21lbnQgYWxwaGFiZXRpY2FsbHlcbiAgICAgICAgICAgICAgICBpZiAoY3VycmVudFNlZ21lbnQubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgICAgICAgICBjdXJyZW50U2VnbWVudC5zb3J0KClcbiAgICAgICAgICAgICAgICAgICAgcmVzdWx0LnB1c2goLi4uY3VycmVudFNlZ21lbnQpXG4gICAgICAgICAgICAgICAgICAgIGN1cnJlbnRTZWdtZW50ID0gW11cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgcmVzdWx0LnB1c2gobW9kaWZpZXIpXG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIC8vIFJlZ3VsYXIgbW9kaWZpZXIgLSBhZGQgdG8gY3VycmVudCBzZWdtZW50IGZvciBiYXRjaCBzb3J0aW5nXG4gICAgICAgICAgICAgICAgY3VycmVudFNlZ21lbnQucHVzaChtb2RpZmllcilcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFNvcnQgYW5kIGFkZCBhbnkgcmVtYWluaW5nIHNlZ21lbnQgaXRlbXNcbiAgICAgICAgaWYgKGN1cnJlbnRTZWdtZW50Lmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIGN1cnJlbnRTZWdtZW50LnNvcnQoKVxuICAgICAgICAgICAgcmVzdWx0LnB1c2goLi4uY3VycmVudFNlZ21lbnQpXG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gcmVzdWx0XG4gICAgfVxufVxuIiwgImltcG9ydCB7IGNyZWF0ZUNsYXNzR3JvdXBVdGlscyB9IGZyb20gJy4vY2xhc3MtZ3JvdXAtdXRpbHMnXG5pbXBvcnQgeyBjcmVhdGVMcnVDYWNoZSB9IGZyb20gJy4vbHJ1LWNhY2hlJ1xuaW1wb3J0IHsgY3JlYXRlUGFyc2VDbGFzc05hbWUgfSBmcm9tICcuL3BhcnNlLWNsYXNzLW5hbWUnXG5pbXBvcnQgeyBjcmVhdGVTb3J0TW9kaWZpZXJzIH0gZnJvbSAnLi9zb3J0LW1vZGlmaWVycydcbmltcG9ydCB7IEFueUNsYXNzR3JvdXBJZHMsIEFueUNvbmZpZyB9IGZyb20gJy4vdHlwZXMnXG5cbmV4cG9ydCB0eXBlIENvbmZpZ1V0aWxzID0gUmV0dXJuVHlwZTx0eXBlb2YgY3JlYXRlQ29uZmlnVXRpbHM+XG5cbmV4cG9ydCBjb25zdCBjcmVhdGVDb25maWdVdGlscyA9IChjb25maWc6IEFueUNvbmZpZykgPT4gKHtcbiAgICBjYWNoZTogY3JlYXRlTHJ1Q2FjaGU8c3RyaW5nLCBzdHJpbmc+KGNvbmZpZy5jYWNoZVNpemUpLFxuICAgIHBhcnNlQ2xhc3NOYW1lOiBjcmVhdGVQYXJzZUNsYXNzTmFtZShjb25maWcpLFxuICAgIHNvcnRNb2RpZmllcnM6IGNyZWF0ZVNvcnRNb2RpZmllcnMoY29uZmlnKSxcbiAgICBwb3N0Zml4TG9va3VwQ2xhc3NHcm91cElkczogY3JlYXRlUG9zdGZpeExvb2t1cENsYXNzR3JvdXBJZHMoY29uZmlnKSxcbiAgICAuLi5jcmVhdGVDbGFzc0dyb3VwVXRpbHMoY29uZmlnKSxcbn0pXG5cbmNvbnN0IGNyZWF0ZVBvc3RmaXhMb29rdXBDbGFzc0dyb3VwSWRzID0gKGNvbmZpZzogQW55Q29uZmlnKSA9PiB7XG4gICAgY29uc3QgbG9va3VwOiBQYXJ0aWFsPFJlY29yZDxBbnlDbGFzc0dyb3VwSWRzLCB0cnVlPj4gPSBPYmplY3QuY3JlYXRlKG51bGwpXG4gICAgY29uc3QgY2xhc3NHcm91cElkcyA9IGNvbmZpZy5wb3N0Zml4TG9va3VwQ2xhc3NHcm91cHNcblxuICAgIGlmIChjbGFzc0dyb3VwSWRzKSB7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY2xhc3NHcm91cElkcy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgbG9va3VwW2NsYXNzR3JvdXBJZHNbaV0hXSA9IHRydWVcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBsb29rdXBcbn1cbiIsICJpbXBvcnQgeyBDb25maWdVdGlscyB9IGZyb20gJy4vY29uZmlnLXV0aWxzJ1xuaW1wb3J0IHsgSU1QT1JUQU5UX01PRElGSUVSIH0gZnJvbSAnLi9wYXJzZS1jbGFzcy1uYW1lJ1xuXG5jb25zdCBTUExJVF9DTEFTU0VTX1JFR0VYID0gL1xccysvXG5cbmV4cG9ydCBjb25zdCBtZXJnZUNsYXNzTGlzdCA9IChjbGFzc0xpc3Q6IHN0cmluZywgY29uZmlnVXRpbHM6IENvbmZpZ1V0aWxzKSA9PiB7XG4gICAgY29uc3Qge1xuICAgICAgICBwYXJzZUNsYXNzTmFtZSxcbiAgICAgICAgZ2V0Q2xhc3NHcm91cElkLFxuICAgICAgICBnZXRDb25mbGljdGluZ0NsYXNzR3JvdXBJZHMsXG4gICAgICAgIHNvcnRNb2RpZmllcnMsXG4gICAgICAgIHBvc3RmaXhMb29rdXBDbGFzc0dyb3VwSWRzLFxuICAgIH0gPSBjb25maWdVdGlsc1xuXG4gICAgLyoqXG4gICAgICogU2V0IG9mIGNsYXNzR3JvdXBJZHMgaW4gZm9sbG93aW5nIGZvcm1hdDpcbiAgICAgKiBge2ltcG9ydGFudE1vZGlmaWVyfXt2YXJpYW50TW9kaWZpZXJzfXtjbGFzc0dyb3VwSWR9YFxuICAgICAqIEBleGFtcGxlICdmbG9hdCdcbiAgICAgKiBAZXhhbXBsZSAnaG92ZXI6Zm9jdXM6YmctY29sb3InXG4gICAgICogQGV4YW1wbGUgJ21kOiFwcidcbiAgICAgKi9cbiAgICBjb25zdCBjbGFzc0dyb3Vwc0luQ29uZmxpY3Q6IHN0cmluZ1tdID0gW11cbiAgICBjb25zdCBjbGFzc05hbWVzID0gY2xhc3NMaXN0LnRyaW0oKS5zcGxpdChTUExJVF9DTEFTU0VTX1JFR0VYKVxuXG4gICAgbGV0IHJlc3VsdCA9ICcnXG5cbiAgICBmb3IgKGxldCBpbmRleCA9IGNsYXNzTmFtZXMubGVuZ3RoIC0gMTsgaW5kZXggPj0gMDsgaW5kZXggLT0gMSkge1xuICAgICAgICBjb25zdCBvcmlnaW5hbENsYXNzTmFtZSA9IGNsYXNzTmFtZXNbaW5kZXhdIVxuXG4gICAgICAgIGNvbnN0IHtcbiAgICAgICAgICAgIGlzRXh0ZXJuYWwsXG4gICAgICAgICAgICBtb2RpZmllcnMsXG4gICAgICAgICAgICBoYXNJbXBvcnRhbnRNb2RpZmllcixcbiAgICAgICAgICAgIGJhc2VDbGFzc05hbWUsXG4gICAgICAgICAgICBtYXliZVBvc3RmaXhNb2RpZmllclBvc2l0aW9uLFxuICAgICAgICB9ID0gcGFyc2VDbGFzc05hbWUob3JpZ2luYWxDbGFzc05hbWUpXG5cbiAgICAgICAgaWYgKGlzRXh0ZXJuYWwpIHtcbiAgICAgICAgICAgIHJlc3VsdCA9IG9yaWdpbmFsQ2xhc3NOYW1lICsgKHJlc3VsdC5sZW5ndGggPiAwID8gJyAnICsgcmVzdWx0IDogcmVzdWx0KVxuICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGxldCBoYXNQb3N0Zml4TW9kaWZpZXIgPSAhIW1heWJlUG9zdGZpeE1vZGlmaWVyUG9zaXRpb25cbiAgICAgICAgbGV0IGNsYXNzR3JvdXBJZDogUmV0dXJuVHlwZTx0eXBlb2YgZ2V0Q2xhc3NHcm91cElkPlxuXG4gICAgICAgIGlmIChoYXNQb3N0Zml4TW9kaWZpZXIpIHtcbiAgICAgICAgICAgIGNvbnN0IGJhc2VDbGFzc05hbWVXaXRob3V0UG9zdGZpeCA9IGJhc2VDbGFzc05hbWUuc3Vic3RyaW5nKFxuICAgICAgICAgICAgICAgIDAsXG4gICAgICAgICAgICAgICAgbWF5YmVQb3N0Zml4TW9kaWZpZXJQb3NpdGlvbixcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIGNsYXNzR3JvdXBJZCA9IGdldENsYXNzR3JvdXBJZChiYXNlQ2xhc3NOYW1lV2l0aG91dFBvc3RmaXgpXG5cbiAgICAgICAgICAgIGNvbnN0IGNsYXNzR3JvdXBJZFdpdGhQb3N0Zml4ID1cbiAgICAgICAgICAgICAgICBjbGFzc0dyb3VwSWQgJiYgcG9zdGZpeExvb2t1cENsYXNzR3JvdXBJZHNbY2xhc3NHcm91cElkXVxuICAgICAgICAgICAgICAgICAgICA/IGdldENsYXNzR3JvdXBJZChiYXNlQ2xhc3NOYW1lKVxuICAgICAgICAgICAgICAgICAgICA6IHVuZGVmaW5lZFxuICAgICAgICAgICAgaWYgKGNsYXNzR3JvdXBJZFdpdGhQb3N0Zml4ICYmIGNsYXNzR3JvdXBJZFdpdGhQb3N0Zml4ICE9PSBjbGFzc0dyb3VwSWQpIHtcbiAgICAgICAgICAgICAgICBjbGFzc0dyb3VwSWQgPSBjbGFzc0dyb3VwSWRXaXRoUG9zdGZpeFxuICAgICAgICAgICAgICAgIGhhc1Bvc3RmaXhNb2RpZmllciA9IGZhbHNlXG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjbGFzc0dyb3VwSWQgPSBnZXRDbGFzc0dyb3VwSWQoYmFzZUNsYXNzTmFtZSlcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghY2xhc3NHcm91cElkKSB7XG4gICAgICAgICAgICBpZiAoIWhhc1Bvc3RmaXhNb2RpZmllcikge1xuICAgICAgICAgICAgICAgIC8vIE5vdCBhIFRhaWx3aW5kIGNsYXNzXG4gICAgICAgICAgICAgICAgcmVzdWx0ID0gb3JpZ2luYWxDbGFzc05hbWUgKyAocmVzdWx0Lmxlbmd0aCA+IDAgPyAnICcgKyByZXN1bHQgOiByZXN1bHQpXG4gICAgICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY2xhc3NHcm91cElkID0gZ2V0Q2xhc3NHcm91cElkKGJhc2VDbGFzc05hbWUpXG5cbiAgICAgICAgICAgIGlmICghY2xhc3NHcm91cElkKSB7XG4gICAgICAgICAgICAgICAgLy8gTm90IGEgVGFpbHdpbmQgY2xhc3NcbiAgICAgICAgICAgICAgICByZXN1bHQgPSBvcmlnaW5hbENsYXNzTmFtZSArIChyZXN1bHQubGVuZ3RoID4gMCA/ICcgJyArIHJlc3VsdCA6IHJlc3VsdClcbiAgICAgICAgICAgICAgICBjb250aW51ZVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBoYXNQb3N0Zml4TW9kaWZpZXIgPSBmYWxzZVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gRmFzdCBwYXRoOiBza2lwIHNvcnRpbmcgZm9yIGVtcHR5IG9yIHNpbmdsZSBtb2RpZmllclxuICAgICAgICBjb25zdCB2YXJpYW50TW9kaWZpZXIgPVxuICAgICAgICAgICAgbW9kaWZpZXJzLmxlbmd0aCA9PT0gMFxuICAgICAgICAgICAgICAgID8gJydcbiAgICAgICAgICAgICAgICA6IG1vZGlmaWVycy5sZW5ndGggPT09IDFcbiAgICAgICAgICAgICAgICAgID8gbW9kaWZpZXJzWzBdIVxuICAgICAgICAgICAgICAgICAgOiBzb3J0TW9kaWZpZXJzKG1vZGlmaWVycykuam9pbignOicpXG5cbiAgICAgICAgY29uc3QgbW9kaWZpZXJJZCA9IGhhc0ltcG9ydGFudE1vZGlmaWVyXG4gICAgICAgICAgICA/IHZhcmlhbnRNb2RpZmllciArIElNUE9SVEFOVF9NT0RJRklFUlxuICAgICAgICAgICAgOiB2YXJpYW50TW9kaWZpZXJcblxuICAgICAgICBjb25zdCBjbGFzc0lkID0gbW9kaWZpZXJJZCArIGNsYXNzR3JvdXBJZFxuXG4gICAgICAgIGlmIChjbGFzc0dyb3Vwc0luQ29uZmxpY3QuaW5kZXhPZihjbGFzc0lkKSA+IC0xKSB7XG4gICAgICAgICAgICAvLyBUYWlsd2luZCBjbGFzcyBvbWl0dGVkIGR1ZSB0byBjb25mbGljdFxuICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGNsYXNzR3JvdXBzSW5Db25mbGljdC5wdXNoKGNsYXNzSWQpXG5cbiAgICAgICAgY29uc3QgY29uZmxpY3RHcm91cHMgPSBnZXRDb25mbGljdGluZ0NsYXNzR3JvdXBJZHMoY2xhc3NHcm91cElkLCBoYXNQb3N0Zml4TW9kaWZpZXIpXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY29uZmxpY3RHcm91cHMubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgICAgIGNvbnN0IGdyb3VwID0gY29uZmxpY3RHcm91cHNbaV0hXG4gICAgICAgICAgICBjbGFzc0dyb3Vwc0luQ29uZmxpY3QucHVzaChtb2RpZmllcklkICsgZ3JvdXApXG4gICAgICAgIH1cblxuICAgICAgICAvLyBUYWlsd2luZCBjbGFzcyBub3QgaW4gY29uZmxpY3RcbiAgICAgICAgcmVzdWx0ID0gb3JpZ2luYWxDbGFzc05hbWUgKyAocmVzdWx0Lmxlbmd0aCA+IDAgPyAnICcgKyByZXN1bHQgOiByZXN1bHQpXG4gICAgfVxuXG4gICAgcmV0dXJuIHJlc3VsdFxufVxuIiwgIi8qKlxuICogVGhlIGNvZGUgaW4gdGhpcyBmaWxlIGlzIGNvcGllZCBmcm9tIGh0dHBzOi8vZ2l0aHViLmNvbS9sdWtlZWQvY2xzeCBhbmQgbW9kaWZpZWQgdG8gc3VpdCB0aGUgbmVlZHMgb2YgdGFpbHdpbmQtbWVyZ2UgYmV0dGVyLlxuICpcbiAqIFNwZWNpZmljYWxseTpcbiAqIC0gUnVudGltZSBjb2RlIGZyb20gaHR0cHM6Ly9naXRodWIuY29tL2x1a2VlZC9jbHN4L2Jsb2IvdjEuMi4xL3NyYy9pbmRleC5qc1xuICogLSBUeXBlU2NyaXB0IHR5cGVzIGZyb20gaHR0cHM6Ly9naXRodWIuY29tL2x1a2VlZC9jbHN4L2Jsb2IvdjEuMi4xL2Nsc3guZC50c1xuICpcbiAqIE9yaWdpbmFsIGNvZGUgaGFzIE1JVCBsaWNlbnNlOiBDb3B5cmlnaHQgKGMpIEx1a2UgRWR3YXJkcyA8bHVrZS5lZHdhcmRzMDVAZ21haWwuY29tPiAobHVrZWVkLmNvbSlcbiAqL1xuXG5leHBvcnQgdHlwZSBDbGFzc05hbWVWYWx1ZSA9IENsYXNzTmFtZUFycmF5IHwgc3RyaW5nIHwgbnVsbCB8IHVuZGVmaW5lZCB8IDAgfCAwbiB8IGZhbHNlXG50eXBlIENsYXNzTmFtZUFycmF5ID0gcmVhZG9ubHkgQ2xhc3NOYW1lVmFsdWVbXVxuXG5leHBvcnQgY29uc3QgdHdKb2luID0gKC4uLmNsYXNzTGlzdHM6IENsYXNzTmFtZVZhbHVlW10pOiBzdHJpbmcgPT4ge1xuICAgIGxldCBpbmRleCA9IDBcbiAgICBsZXQgYXJndW1lbnQ6IENsYXNzTmFtZVZhbHVlXG4gICAgbGV0IHJlc29sdmVkVmFsdWU6IHN0cmluZ1xuICAgIGxldCBzdHJpbmcgPSAnJ1xuXG4gICAgd2hpbGUgKGluZGV4IDwgY2xhc3NMaXN0cy5sZW5ndGgpIHtcbiAgICAgICAgaWYgKChhcmd1bWVudCA9IGNsYXNzTGlzdHNbaW5kZXgrK10pKSB7XG4gICAgICAgICAgICBpZiAoKHJlc29sdmVkVmFsdWUgPSB0b1ZhbHVlKGFyZ3VtZW50KSkpIHtcbiAgICAgICAgICAgICAgICBzdHJpbmcgJiYgKHN0cmluZyArPSAnICcpXG4gICAgICAgICAgICAgICAgc3RyaW5nICs9IHJlc29sdmVkVmFsdWVcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gc3RyaW5nXG59XG5cbmNvbnN0IHRvVmFsdWUgPSAobWl4OiBDbGFzc05hbWVBcnJheSB8IHN0cmluZyk6IHN0cmluZyA9PiB7XG4gICAgLy8gRmFzdCBwYXRoIGZvciBzdHJpbmdzXG4gICAgaWYgKHR5cGVvZiBtaXggPT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHJldHVybiBtaXhcbiAgICB9XG5cbiAgICBsZXQgcmVzb2x2ZWRWYWx1ZTogc3RyaW5nXG4gICAgbGV0IHN0cmluZyA9ICcnXG5cbiAgICBmb3IgKGxldCBrID0gMDsgayA8IG1peC5sZW5ndGg7IGsrKykge1xuICAgICAgICBpZiAobWl4W2tdKSB7XG4gICAgICAgICAgICBpZiAoKHJlc29sdmVkVmFsdWUgPSB0b1ZhbHVlKG1peFtrXSBhcyBDbGFzc05hbWVBcnJheSB8IHN0cmluZykpKSB7XG4gICAgICAgICAgICAgICAgc3RyaW5nICYmIChzdHJpbmcgKz0gJyAnKVxuICAgICAgICAgICAgICAgIHN0cmluZyArPSByZXNvbHZlZFZhbHVlXG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gc3RyaW5nXG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQ29uZmlnVXRpbHMgfSBmcm9tICcuL2NvbmZpZy11dGlscydcbmltcG9ydCB7IG1lcmdlQ2xhc3NMaXN0IH0gZnJvbSAnLi9tZXJnZS1jbGFzc2xpc3QnXG5pbXBvcnQgeyBDbGFzc05hbWVWYWx1ZSwgdHdKb2luIH0gZnJvbSAnLi90dy1qb2luJ1xuaW1wb3J0IHsgQW55Q29uZmlnIH0gZnJvbSAnLi90eXBlcydcblxudHlwZSBDcmVhdGVDb25maWdGaXJzdCA9ICgpID0+IEFueUNvbmZpZ1xudHlwZSBDcmVhdGVDb25maWdTdWJzZXF1ZW50ID0gKGNvbmZpZzogQW55Q29uZmlnKSA9PiBBbnlDb25maWdcbnR5cGUgVGFpbHdpbmRNZXJnZSA9ICguLi5jbGFzc0xpc3RzOiBDbGFzc05hbWVWYWx1ZVtdKSA9PiBzdHJpbmdcbnR5cGUgQ29uZmlnVXRpbHMgPSBSZXR1cm5UeXBlPHR5cGVvZiBjcmVhdGVDb25maWdVdGlscz5cblxuZXhwb3J0IGNvbnN0IGNyZWF0ZVRhaWx3aW5kTWVyZ2UgPSAoXG4gICAgY3JlYXRlQ29uZmlnRmlyc3Q6IENyZWF0ZUNvbmZpZ0ZpcnN0LFxuICAgIC4uLmNyZWF0ZUNvbmZpZ1Jlc3Q6IENyZWF0ZUNvbmZpZ1N1YnNlcXVlbnRbXVxuKTogVGFpbHdpbmRNZXJnZSA9PiB7XG4gICAgbGV0IGNvbmZpZ1V0aWxzOiBDb25maWdVdGlsc1xuICAgIGxldCBjYWNoZUdldDogQ29uZmlnVXRpbHNbJ2NhY2hlJ11bJ2dldCddXG4gICAgbGV0IGNhY2hlU2V0OiBDb25maWdVdGlsc1snY2FjaGUnXVsnc2V0J11cbiAgICBsZXQgZnVuY3Rpb25Ub0NhbGw6IChjbGFzc0xpc3Q6IHN0cmluZykgPT4gc3RyaW5nXG5cbiAgICBjb25zdCBpbml0VGFpbHdpbmRNZXJnZSA9IChjbGFzc0xpc3Q6IHN0cmluZykgPT4ge1xuICAgICAgICBjb25zdCBjb25maWcgPSBjcmVhdGVDb25maWdSZXN0LnJlZHVjZShcbiAgICAgICAgICAgIChwcmV2aW91c0NvbmZpZywgY3JlYXRlQ29uZmlnQ3VycmVudCkgPT4gY3JlYXRlQ29uZmlnQ3VycmVudChwcmV2aW91c0NvbmZpZyksXG4gICAgICAgICAgICBjcmVhdGVDb25maWdGaXJzdCgpIGFzIEFueUNvbmZpZyxcbiAgICAgICAgKVxuXG4gICAgICAgIGNvbmZpZ1V0aWxzID0gY3JlYXRlQ29uZmlnVXRpbHMoY29uZmlnKVxuICAgICAgICBjYWNoZUdldCA9IGNvbmZpZ1V0aWxzLmNhY2hlLmdldFxuICAgICAgICBjYWNoZVNldCA9IGNvbmZpZ1V0aWxzLmNhY2hlLnNldFxuICAgICAgICBmdW5jdGlvblRvQ2FsbCA9IHRhaWx3aW5kTWVyZ2VcblxuICAgICAgICByZXR1cm4gdGFpbHdpbmRNZXJnZShjbGFzc0xpc3QpXG4gICAgfVxuXG4gICAgY29uc3QgdGFpbHdpbmRNZXJnZSA9IChjbGFzc0xpc3Q6IHN0cmluZykgPT4ge1xuICAgICAgICBjb25zdCBjYWNoZWRSZXN1bHQgPSBjYWNoZUdldChjbGFzc0xpc3QpXG5cbiAgICAgICAgaWYgKGNhY2hlZFJlc3VsdCkge1xuICAgICAgICAgICAgcmV0dXJuIGNhY2hlZFJlc3VsdFxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgcmVzdWx0ID0gbWVyZ2VDbGFzc0xpc3QoY2xhc3NMaXN0LCBjb25maWdVdGlscylcbiAgICAgICAgY2FjaGVTZXQoY2xhc3NMaXN0LCByZXN1bHQpXG5cbiAgICAgICAgcmV0dXJuIHJlc3VsdFxuICAgIH1cblxuICAgIGZ1bmN0aW9uVG9DYWxsID0gaW5pdFRhaWx3aW5kTWVyZ2VcblxuICAgIHJldHVybiAoLi4uYXJnczogQ2xhc3NOYW1lVmFsdWVbXSkgPT4gZnVuY3Rpb25Ub0NhbGwodHdKb2luKC4uLmFyZ3MpKVxufVxuIiwgImltcG9ydCB7IERlZmF1bHRUaGVtZUdyb3VwSWRzLCBOb0luZmVyLCBUaGVtZUdldHRlciwgVGhlbWVPYmplY3QgfSBmcm9tICcuL3R5cGVzJ1xuXG5jb25zdCBmYWxsYmFja1RoZW1lQXJyOiBUaGVtZU9iamVjdDxEZWZhdWx0VGhlbWVHcm91cElkcz5bRGVmYXVsdFRoZW1lR3JvdXBJZHNdID0gW11cblxuZXhwb3J0IGNvbnN0IGZyb21UaGVtZSA9IDxcbiAgICBBZGRpdGlvbmFsVGhlbWVHcm91cElkcyBleHRlbmRzIHN0cmluZyA9IG5ldmVyLFxuICAgIERlZmF1bHRUaGVtZUdyb3VwSWRzSW5uZXIgZXh0ZW5kcyBzdHJpbmcgPSBEZWZhdWx0VGhlbWVHcm91cElkcyxcbj4oXG4gICAga2V5OiBOb0luZmVyPERlZmF1bHRUaGVtZUdyb3VwSWRzSW5uZXIgfCBBZGRpdGlvbmFsVGhlbWVHcm91cElkcz4sXG4pOiBUaGVtZUdldHRlciA9PiB7XG4gICAgY29uc3QgdGhlbWVHZXR0ZXIgPSAodGhlbWU6IFRoZW1lT2JqZWN0PERlZmF1bHRUaGVtZUdyb3VwSWRzSW5uZXIgfCBBZGRpdGlvbmFsVGhlbWVHcm91cElkcz4pID0+XG4gICAgICAgIHRoZW1lW2tleV0gfHwgZmFsbGJhY2tUaGVtZUFyclxuXG4gICAgdGhlbWVHZXR0ZXIuaXNUaGVtZUdldHRlciA9IHRydWUgYXMgY29uc3RcbiAgICB0aGVtZUdldHRlci50aGVtZUtleSA9IGtleVxuXG4gICAgcmV0dXJuIHRoZW1lR2V0dGVyXG59XG4iLCAiY29uc3QgYXJiaXRyYXJ5VmFsdWVSZWdleCA9IC9eXFxbKD86KFxcd1tcXHctXSopOik/KC4rKVxcXSQvaVxuY29uc3QgYXJiaXRyYXJ5VmFyaWFibGVSZWdleCA9IC9eXFwoKD86KFxcd1tcXHctXSopOik/KC4rKVxcKSQvaVxuY29uc3QgZnJhY3Rpb25SZWdleCA9IC9eXFxkKyg/OlxcLlxcZCspP1xcL1xcZCsoPzpcXC5cXGQrKT8kL1xuY29uc3QgdHNoaXJ0VW5pdFJlZ2V4ID0gL14oXFxkKyhcXC5cXGQrKT8pPyh4c3xzbXxtZHxsZ3x4bCkkL1xuLy8gSW5jbHVkZXMgVGFpbHdpbmQncyBgLS1zcGFjaW5nKClgIGJlY2F1c2UgVGFpbHdpbmQgcmVzb2x2ZXMgaXQgdG8gYGNhbGModmFyKC0tc3BhY2luZykgKiBuKWAgYmVmb3JlIGRldGVjdGluZyB0aGUgdmFsdWUncyB0eXBlLiBPbmx5IGEgdmFsdWUgc3RhcnRpbmcgd2l0aCBpdCBjb3VudHM6IFRhaWx3aW5kIHRyZWF0cyBhbiBleHByZXNzaW9uIGxpa2UgYC0xKi0tc3BhY2luZyg0KWAgb3V0c2lkZSBvZiBgY2FsYygpYCBhcyBhIGNvbG9yLlxuY29uc3QgbGVuZ3RoVW5pdFJlZ2V4ID1cbiAgICAvXFxkKyglfHB4fHI/ZW18W3NkbF0/dihbaHdpYl18bWlufG1heCl8cHR8cGN8aW58Y218bW18UXxjYXB8Y2h8ZXh8cj9saHxjcSh3fGh8aXxifG1pbnxtYXgpKXxcXGIoY2FsY3xtaW58bWF4fGNsYW1wKVxcKC4rXFwpfF4tLXNwYWNpbmdcXCguK1xcKXxeMCQvXG5jb25zdCBmb250UmVsYXRpdmVMZW5ndGhSZWdleCA9IC9eWystXT8oPzpcXGQqXFwuKT9cXGQrKD86W2VFXVsrLV0/XFxkKyk/KD86cj9pY3xyKD86Y2FwfGNofGV4KSkkL1xuLy8gQ2FzZS1pbnNlbnNpdGl2ZSBiZWNhdXNlIENTUyBmdW5jdGlvbiBuYW1lcyBhcmUsIGFuZCBpbmNsdWRlcyBUYWlsd2luZCdzIGAtLWFscGhhKClgIGJlY2F1c2UgaXQgcmVzb2x2ZXMgdG8gYSBjb2xvci5cbmNvbnN0IGNvbG9yRnVuY3Rpb25SZWdleCA9XG4gICAgL14ocmdiYT98aHNsYT98aHdifChvayk/KGxhYnxsY2gpfGNvbG9yLW1peHxjb2xvcnxsaWdodC1kYXJrfGNvbnRyYXN0LWNvbG9yfGRldmljZS1jbXlrfC0tYWxwaGEpXFwoLitcXCkkL2lcbmNvbnN0IG1hc2tQb3NpdGlvblJlZ2V4ID1cbiAgICAvXig/Ol8qWystXT8oPzpcXGR8XFwuXFxkKXxbXFx3LV0rXFwofF8qKD86aW5oZXJpdHxpbml0aWFsfHJldmVydCg/Oi1sYXllcik/fHVuc2V0KV8qJCkvaVxuLy8gU2hhZG93IGFsd2F5cyBiZWdpbnMgd2l0aCB4IGFuZCB5IG9mZnNldCBzZXBhcmF0ZWQgYnkgdW5kZXJzY29yZSBvcHRpb25hbGx5IHByZXBlbmRlZCBieSBpbnNldFxuY29uc3Qgc2hhZG93UmVnZXggPSAvXihpbnNldF8pPy0/KChcXGQrKT9cXC4/KFxcZCspW2Etel0rfDApXy0/KChcXGQrKT9cXC4/KFxcZCspW2Etel0rfDApL1xuY29uc3QgaW1hZ2VSZWdleCA9XG4gICAgL14odXJsfGltYWdlfGltYWdlLXNldHxjcm9zcy1mYWRlfGVsZW1lbnR8KHJlcGVhdGluZy0pPyhsaW5lYXJ8cmFkaWFsfGNvbmljKS1ncmFkaWVudClcXCguK1xcKSQvXG5cbmV4cG9ydCBjb25zdCBpc0ZyYWN0aW9uID0gKHZhbHVlOiBzdHJpbmcpID0+IGZyYWN0aW9uUmVnZXgudGVzdCh2YWx1ZSlcblxuZXhwb3J0IGNvbnN0IGlzTnVtYmVyID0gKHZhbHVlOiBzdHJpbmcpID0+ICEhdmFsdWUgJiYgIU51bWJlci5pc05hTihOdW1iZXIodmFsdWUpKVxuXG5leHBvcnQgY29uc3QgaXNJbnRlZ2VyID0gKHZhbHVlOiBzdHJpbmcpID0+ICEhdmFsdWUgJiYgTnVtYmVyLmlzSW50ZWdlcihOdW1iZXIodmFsdWUpKVxuXG5leHBvcnQgY29uc3QgaXNQZXJjZW50ID0gKHZhbHVlOiBzdHJpbmcpID0+IHZhbHVlLmVuZHNXaXRoKCclJykgJiYgaXNOdW1iZXIodmFsdWUuc2xpY2UoMCwgLTEpKVxuXG5leHBvcnQgY29uc3QgaXNUc2hpcnRTaXplID0gKHZhbHVlOiBzdHJpbmcpID0+IHRzaGlydFVuaXRSZWdleC50ZXN0KHZhbHVlKVxuXG5leHBvcnQgY29uc3QgaXNBbnkgPSAoKSA9PiB0cnVlXG5cbmNvbnN0IGlzTGVuZ3RoT25seSA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIC8vIGBjb2xvckZ1bmN0aW9uUmVnZXhgIGNoZWNrIGlzIG5lY2Vzc2FyeSBiZWNhdXNlIGNvbG9yIGZ1bmN0aW9ucyBjYW4gaGF2ZSBwZXJjZW50YWdlcyBpbiB0aGVtIHdoaWNoIHdoaWNoIHdvdWxkIGJlIGluY29ycmVjdGx5IGNsYXNzaWZpZWQgYXMgbGVuZ3Rocy5cbiAgICAvLyBGb3IgZXhhbXBsZSwgYGhzbCgwIDAlIDAlKWAgd291bGQgYmUgY2xhc3NpZmllZCBhcyBhIGxlbmd0aCB3aXRob3V0IHRoaXMgY2hlY2suXG4gICAgLy8gSSBjb3VsZCBhbHNvIHVzZSBsb29rYmVoaW5kIGFzc2VydGlvbiBpbiBgbGVuZ3RoVW5pdFJlZ2V4YCBidXQgdGhhdCBpc24ndCBzdXBwb3J0ZWQgd2lkZWx5IGVub3VnaC5cbiAgICAobGVuZ3RoVW5pdFJlZ2V4LnRlc3QodmFsdWUpIHx8IGZvbnRSZWxhdGl2ZUxlbmd0aFJlZ2V4LnRlc3QodmFsdWUpKSAmJlxuICAgICFjb2xvckZ1bmN0aW9uUmVnZXgudGVzdCh2YWx1ZSlcblxuY29uc3QgaXNNYXNrUG9zaXRpb24gPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICAvLyBNYXNrIHN0b3BzIGRlZmF1bHQgdG8gcG9zaXRpb25zIGZvciB2YXJpYWJsZXMgYW5kIG5vbi1jb2xvciBDU1MgZnVuY3Rpb25zLCBpbmNsdWRpbmcgYW5nbGVzLCBzbyBjb2xvciBmdW5jdGlvbnMgbmVlZCB0byBiZSBleGNsdWRlZCBleHBsaWNpdGx5LlxuICAgIG1hc2tQb3NpdGlvblJlZ2V4LnRlc3QodmFsdWUpICYmICFjb2xvckZ1bmN0aW9uUmVnZXgudGVzdCh2YWx1ZSlcblxuY29uc3QgaXNOZXZlciA9ICgpID0+IGZhbHNlXG5cbmNvbnN0IGlzU2hhZG93ID0gKHZhbHVlOiBzdHJpbmcpID0+IHNoYWRvd1JlZ2V4LnRlc3QodmFsdWUpXG5cbmNvbnN0IGlzSW1hZ2UgPSAodmFsdWU6IHN0cmluZykgPT4gaW1hZ2VSZWdleC50ZXN0KHZhbHVlKVxuXG5leHBvcnQgY29uc3QgaXNBbnlOb25BcmJpdHJhcnkgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICAhaXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSkgJiYgIWlzQXJiaXRyYXJ5VmFyaWFibGUodmFsdWUpXG5cbmV4cG9ydCBjb25zdCBpc05hbWVkQ29udGFpbmVyUXVlcnkgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICB2YWx1ZS5zdGFydHNXaXRoKCdAY29udGFpbmVyJykgJiZcbiAgICAoKHZhbHVlWzEwXSA9PT0gJy8nICYmIHZhbHVlWzExXSAhPT0gdW5kZWZpbmVkKSB8fFxuICAgICAgICAodmFsdWVbMTFdID09PSAncycgJiYgdmFsdWVbMTZdICE9PSB1bmRlZmluZWQgJiYgdmFsdWUuc3RhcnRzV2l0aCgnLXNpemUvJywgMTApKSB8fFxuICAgICAgICAodmFsdWVbMTFdID09PSAnbicgJiYgdmFsdWVbMThdICE9PSB1bmRlZmluZWQgJiYgdmFsdWUuc3RhcnRzV2l0aCgnLW5vcm1hbC8nLCAxMCkpKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlTaXplID0gKHZhbHVlOiBzdHJpbmcpID0+IGdldElzQXJiaXRyYXJ5VmFsdWUodmFsdWUsIGlzTGFiZWxTaXplLCBpc05ldmVyKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYWx1ZSA9ICh2YWx1ZTogc3RyaW5nKSA9PiBhcmJpdHJhcnlWYWx1ZVJlZ2V4LnRlc3QodmFsdWUpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeUxlbmd0aCA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFsdWUodmFsdWUsIGlzTGFiZWxMZW5ndGgsIGlzTGVuZ3RoT25seSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5TWFza1Bvc2l0aW9uID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSwgaXNMYWJlbE1hc2tQb3NpdGlvbiwgaXNNYXNrUG9zaXRpb24pXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeU51bWJlciA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFsdWUodmFsdWUsIGlzTGFiZWxOdW1iZXIsIGlzTnVtYmVyKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlXZWlnaHQgPSAodmFsdWU6IHN0cmluZykgPT4gZ2V0SXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSwgaXNMYWJlbFdlaWdodCwgaXNBbnkpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeUZhbWlseU5hbWUgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhbHVlKHZhbHVlLCBpc0xhYmVsRmFtaWx5TmFtZSwgaXNOZXZlcilcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5UG9zaXRpb24gPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhbHVlKHZhbHVlLCBpc0xhYmVsUG9zaXRpb24sIGlzTmV2ZXIpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeUltYWdlID0gKHZhbHVlOiBzdHJpbmcpID0+IGdldElzQXJiaXRyYXJ5VmFsdWUodmFsdWUsIGlzTGFiZWxJbWFnZSwgaXNJbWFnZSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5U2hhZG93ID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSwgaXNMYWJlbFNoYWRvdywgaXNTaGFkb3cpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhcmlhYmxlID0gKHZhbHVlOiBzdHJpbmcpID0+IGFyYml0cmFyeVZhcmlhYmxlUmVnZXgudGVzdCh2YWx1ZSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5VmFyaWFibGVMZW5ndGggPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhcmlhYmxlKHZhbHVlLCBpc0xhYmVsTGVuZ3RoKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYXJpYWJsZU1hc2tQb3NpdGlvbiA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFyaWFibGUodmFsdWUsIGlzTGFiZWxNYXNrUG9zaXRpb24sIHRydWUpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhcmlhYmxlRmFtaWx5TmFtZSA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFyaWFibGUodmFsdWUsIGlzTGFiZWxGYW1pbHlOYW1lKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYXJpYWJsZVBvc2l0aW9uID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYXJpYWJsZSh2YWx1ZSwgaXNMYWJlbFBvc2l0aW9uKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYXJpYWJsZVNpemUgPSAodmFsdWU6IHN0cmluZykgPT4gZ2V0SXNBcmJpdHJhcnlWYXJpYWJsZSh2YWx1ZSwgaXNMYWJlbFNpemUpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhcmlhYmxlSW1hZ2UgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhcmlhYmxlKHZhbHVlLCBpc0xhYmVsSW1hZ2UpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhcmlhYmxlU2hhZG93ID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYXJpYWJsZSh2YWx1ZSwgaXNMYWJlbFNoYWRvdywgdHJ1ZSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5VmFyaWFibGVXZWlnaHQgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhcmlhYmxlKHZhbHVlLCBpc0xhYmVsV2VpZ2h0LCB0cnVlKVxuXG4vLyBIZWxwZXJzXG5cbmNvbnN0IGdldElzQXJiaXRyYXJ5VmFsdWUgPSAoXG4gICAgdmFsdWU6IHN0cmluZyxcbiAgICB0ZXN0TGFiZWw6IChsYWJlbDogc3RyaW5nKSA9PiBib29sZWFuLFxuICAgIHRlc3RWYWx1ZTogKHZhbHVlOiBzdHJpbmcpID0+IGJvb2xlYW4sXG4pID0+IHtcbiAgICBjb25zdCByZXN1bHQgPSBhcmJpdHJhcnlWYWx1ZVJlZ2V4LmV4ZWModmFsdWUpXG5cbiAgICBpZiAocmVzdWx0KSB7XG4gICAgICAgIGlmIChyZXN1bHRbMV0pIHtcbiAgICAgICAgICAgIHJldHVybiB0ZXN0TGFiZWwocmVzdWx0WzFdKVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHRlc3RWYWx1ZShyZXN1bHRbMl0hKVxuICAgIH1cblxuICAgIHJldHVybiBmYWxzZVxufVxuXG5jb25zdCBnZXRJc0FyYml0cmFyeVZhcmlhYmxlID0gKFxuICAgIHZhbHVlOiBzdHJpbmcsXG4gICAgdGVzdExhYmVsOiAobGFiZWw6IHN0cmluZykgPT4gYm9vbGVhbixcbiAgICBzaG91bGRNYXRjaE5vTGFiZWwgPSBmYWxzZSxcbikgPT4ge1xuICAgIGNvbnN0IHJlc3VsdCA9IGFyYml0cmFyeVZhcmlhYmxlUmVnZXguZXhlYyh2YWx1ZSlcblxuICAgIGlmIChyZXN1bHQpIHtcbiAgICAgICAgaWYgKHJlc3VsdFsxXSkge1xuICAgICAgICAgICAgcmV0dXJuIHRlc3RMYWJlbChyZXN1bHRbMV0pXG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHNob3VsZE1hdGNoTm9MYWJlbFxuICAgIH1cblxuICAgIHJldHVybiBmYWxzZVxufVxuXG4vLyBMYWJlbHNcblxuY29uc3QgaXNMYWJlbFBvc2l0aW9uID0gKGxhYmVsOiBzdHJpbmcpID0+IGxhYmVsID09PSAncG9zaXRpb24nIHx8IGxhYmVsID09PSAncGVyY2VudGFnZSdcblxuY29uc3QgaXNMYWJlbEltYWdlID0gKGxhYmVsOiBzdHJpbmcpID0+IGxhYmVsID09PSAnaW1hZ2UnIHx8IGxhYmVsID09PSAndXJsJ1xuXG5jb25zdCBpc0xhYmVsU2l6ZSA9IChsYWJlbDogc3RyaW5nKSA9PiBsYWJlbCA9PT0gJ2xlbmd0aCcgfHwgbGFiZWwgPT09ICdzaXplJyB8fCBsYWJlbCA9PT0gJ2JnLXNpemUnXG5cbmNvbnN0IGlzTGFiZWxMZW5ndGggPSAobGFiZWw6IHN0cmluZykgPT4gbGFiZWwgPT09ICdsZW5ndGgnXG5cbmNvbnN0IGlzTGFiZWxNYXNrUG9zaXRpb24gPSAobGFiZWw6IHN0cmluZykgPT4gbGFiZWwgIT09ICdjb2xvcidcblxuY29uc3QgaXNMYWJlbE51bWJlciA9IChsYWJlbDogc3RyaW5nKSA9PiBsYWJlbCA9PT0gJ251bWJlcidcblxuY29uc3QgaXNMYWJlbEZhbWlseU5hbWUgPSAobGFiZWw6IHN0cmluZykgPT4gbGFiZWwgPT09ICdmYW1pbHktbmFtZSdcblxuY29uc3QgaXNMYWJlbFdlaWdodCA9IChsYWJlbDogc3RyaW5nKSA9PiBsYWJlbCA9PT0gJ251bWJlcicgfHwgbGFiZWwgPT09ICd3ZWlnaHQnXG5cbmNvbnN0IGlzTGFiZWxTaGFkb3cgPSAobGFiZWw6IHN0cmluZykgPT4gbGFiZWwgPT09ICdzaGFkb3cnXG4iLCAiaW1wb3J0IHsgZnJvbVRoZW1lIH0gZnJvbSAnLi9mcm9tLXRoZW1lJ1xuaW1wb3J0IHsgQ29uZmlnLCBEZWZhdWx0Q2xhc3NHcm91cElkcywgRGVmYXVsdFRoZW1lR3JvdXBJZHMgfSBmcm9tICcuL3R5cGVzJ1xuaW1wb3J0IHtcbiAgICBpc0FueSxcbiAgICBpc0FueU5vbkFyYml0cmFyeSxcbiAgICBpc0FyYml0cmFyeUZhbWlseU5hbWUsXG4gICAgaXNBcmJpdHJhcnlJbWFnZSxcbiAgICBpc0FyYml0cmFyeUxlbmd0aCxcbiAgICBpc0FyYml0cmFyeU1hc2tQb3NpdGlvbixcbiAgICBpc0FyYml0cmFyeU51bWJlcixcbiAgICBpc0FyYml0cmFyeVBvc2l0aW9uLFxuICAgIGlzQXJiaXRyYXJ5U2hhZG93LFxuICAgIGlzQXJiaXRyYXJ5U2l6ZSxcbiAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgaXNBcmJpdHJhcnlWYXJpYWJsZUZhbWlseU5hbWUsXG4gICAgaXNBcmJpdHJhcnlWYXJpYWJsZUltYWdlLFxuICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVMZW5ndGgsXG4gICAgaXNBcmJpdHJhcnlWYXJpYWJsZU1hc2tQb3NpdGlvbixcbiAgICBpc0FyYml0cmFyeVZhcmlhYmxlUG9zaXRpb24sXG4gICAgaXNBcmJpdHJhcnlWYXJpYWJsZVNoYWRvdyxcbiAgICBpc0FyYml0cmFyeVZhcmlhYmxlU2l6ZSxcbiAgICBpc0FyYml0cmFyeVZhcmlhYmxlV2VpZ2h0LFxuICAgIGlzQXJiaXRyYXJ5V2VpZ2h0LFxuICAgIGlzRnJhY3Rpb24sXG4gICAgaXNJbnRlZ2VyLFxuICAgIGlzTmFtZWRDb250YWluZXJRdWVyeSxcbiAgICBpc051bWJlcixcbiAgICBpc1BlcmNlbnQsXG4gICAgaXNUc2hpcnRTaXplLFxufSBmcm9tICcuL3ZhbGlkYXRvcnMnXG5cbmV4cG9ydCBjb25zdCBnZXREZWZhdWx0Q29uZmlnID0gKCkgPT4ge1xuICAgIC8qKlxuICAgICAqIFRoZW1lIGdldHRlcnMgZm9yIHRoZW1lIHZhcmlhYmxlIG5hbWVzcGFjZXNcbiAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGhlbWUjdGhlbWUtdmFyaWFibGUtbmFtZXNwYWNlc1xuICAgICAqL1xuICAgIC8qKiovXG5cbiAgICBjb25zdCB0aGVtZUNvbG9yID0gZnJvbVRoZW1lKCdjb2xvcicpXG4gICAgY29uc3QgdGhlbWVGb250ID0gZnJvbVRoZW1lKCdmb250JylcbiAgICBjb25zdCB0aGVtZVRleHQgPSBmcm9tVGhlbWUoJ3RleHQnKVxuICAgIGNvbnN0IHRoZW1lRm9udFdlaWdodCA9IGZyb21UaGVtZSgnZm9udC13ZWlnaHQnKVxuICAgIGNvbnN0IHRoZW1lVHJhY2tpbmcgPSBmcm9tVGhlbWUoJ3RyYWNraW5nJylcbiAgICBjb25zdCB0aGVtZUxlYWRpbmcgPSBmcm9tVGhlbWUoJ2xlYWRpbmcnKVxuICAgIGNvbnN0IHRoZW1lQnJlYWtwb2ludCA9IGZyb21UaGVtZSgnYnJlYWtwb2ludCcpXG4gICAgY29uc3QgdGhlbWVDb250YWluZXIgPSBmcm9tVGhlbWUoJ2NvbnRhaW5lcicpXG4gICAgY29uc3QgdGhlbWVTcGFjaW5nID0gZnJvbVRoZW1lKCdzcGFjaW5nJylcbiAgICBjb25zdCB0aGVtZVJhZGl1cyA9IGZyb21UaGVtZSgncmFkaXVzJylcbiAgICBjb25zdCB0aGVtZVNoYWRvdyA9IGZyb21UaGVtZSgnc2hhZG93JylcbiAgICBjb25zdCB0aGVtZUluc2V0U2hhZG93ID0gZnJvbVRoZW1lKCdpbnNldC1zaGFkb3cnKVxuICAgIGNvbnN0IHRoZW1lVGV4dFNoYWRvdyA9IGZyb21UaGVtZSgndGV4dC1zaGFkb3cnKVxuICAgIGNvbnN0IHRoZW1lRHJvcFNoYWRvdyA9IGZyb21UaGVtZSgnZHJvcC1zaGFkb3cnKVxuICAgIGNvbnN0IHRoZW1lQmx1ciA9IGZyb21UaGVtZSgnYmx1cicpXG4gICAgY29uc3QgdGhlbWVQZXJzcGVjdGl2ZSA9IGZyb21UaGVtZSgncGVyc3BlY3RpdmUnKVxuICAgIGNvbnN0IHRoZW1lQXNwZWN0ID0gZnJvbVRoZW1lKCdhc3BlY3QnKVxuICAgIGNvbnN0IHRoZW1lRWFzZSA9IGZyb21UaGVtZSgnZWFzZScpXG4gICAgY29uc3QgdGhlbWVBbmltYXRlID0gZnJvbVRoZW1lKCdhbmltYXRlJylcblxuICAgIC8qKlxuICAgICAqIEhlbHBlcnMgdG8gYXZvaWQgcmVwZWF0aW5nIHRoZSBzYW1lIHNjYWxlc1xuICAgICAqXG4gICAgICogV2UgdXNlIGZ1bmN0aW9ucyB0aGF0IGNyZWF0ZSBhIG5ldyBhcnJheSBldmVyeSB0aW1lIHRoZXkncmUgY2FsbGVkIGluc3RlYWQgb2Ygc3RhdGljIGFycmF5cy5cbiAgICAgKiBUaGlzIGVuc3VyZXMgdGhhdCB1c2VycyB3aG8gbW9kaWZ5IGFueSBzY2FsZSBieSBtdXRhdGluZyB0aGUgYXJyYXkgKGUuZy4gd2l0aCBgYXJyYXkucHVzaChlbGVtZW50KWApIGRvbid0IGFjY2lkZW50YWxseSBtdXRhdGUgYXJyYXlzIGluIG90aGVyIHBhcnRzIG9mIHRoZSBjb25maWcuXG4gICAgICovXG4gICAgLyoqKi9cblxuICAgIGNvbnN0IHNjYWxlQnJlYWsgPSAoKSA9PlxuICAgICAgICBbJ2F1dG8nLCAnYXZvaWQnLCAnYWxsJywgJ2F2b2lkLXBhZ2UnLCAncGFnZScsICdsZWZ0JywgJ3JpZ2h0JywgJ2NvbHVtbiddIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVQb3NpdGlvbiA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgICdjZW50ZXInLFxuICAgICAgICAgICAgJ3RvcCcsXG4gICAgICAgICAgICAnYm90dG9tJyxcbiAgICAgICAgICAgICdsZWZ0JyxcbiAgICAgICAgICAgICdyaWdodCcsXG4gICAgICAgICAgICAndG9wLWxlZnQnLFxuICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMS4wLCBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzE3Mzc4XG4gICAgICAgICAgICAnbGVmdC10b3AnLFxuICAgICAgICAgICAgJ3RvcC1yaWdodCcsXG4gICAgICAgICAgICAvLyBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4xLjAsIHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTczNzhcbiAgICAgICAgICAgICdyaWdodC10b3AnLFxuICAgICAgICAgICAgJ2JvdHRvbS1yaWdodCcsXG4gICAgICAgICAgICAvLyBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4xLjAsIHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTczNzhcbiAgICAgICAgICAgICdyaWdodC1ib3R0b20nLFxuICAgICAgICAgICAgJ2JvdHRvbS1sZWZ0JyxcbiAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjEuMCwgc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xNzM3OFxuICAgICAgICAgICAgJ2xlZnQtYm90dG9tJyxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlUG9zaXRpb25XaXRoQXJiaXRyYXJ5ID0gKCkgPT5cbiAgICAgICAgWy4uLnNjYWxlUG9zaXRpb24oKSwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZU92ZXJmbG93ID0gKCkgPT4gWydhdXRvJywgJ2hpZGRlbicsICdjbGlwJywgJ3Zpc2libGUnLCAnc2Nyb2xsJ10gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZU92ZXJzY3JvbGwgPSAoKSA9PiBbJ2F1dG8nLCAnY29udGFpbicsICdub25lJ10gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZyA9ICgpID0+XG4gICAgICAgIFtpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlLCB0aGVtZVNwYWNpbmddIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVJbnNldCA9ICgpID0+IFtpc0ZyYWN0aW9uLCAnZnVsbCcsICdhdXRvJywgLi4uc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUdyaWRUZW1wbGF0ZUNvbHNSb3dzID0gKCkgPT5cbiAgICAgICAgW2lzSW50ZWdlciwgJ25vbmUnLCAnc3ViZ3JpZCcsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVHcmlkQ29sUm93U3RhcnRBbmRFbmQgPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICB7IHNwYW46IFsnZnVsbCcsIGlzSW50ZWdlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIGlzSW50ZWdlcixcbiAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVHcmlkQ29sUm93U3RhcnRPckVuZCA9ICgpID0+XG4gICAgICAgIFtpc0ludGVnZXIsICdhdXRvJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUdyaWRBdXRvQ29sc1Jvd3MgPSAoKSA9PlxuICAgICAgICBbJ2F1dG8nLCAnbWluJywgJ21heCcsICdmcicsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlQWxpZ25QcmltYXJ5QXhpcyA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgICdzdGFydCcsXG4gICAgICAgICAgICAnZW5kJyxcbiAgICAgICAgICAgICdjZW50ZXInLFxuICAgICAgICAgICAgJ2JldHdlZW4nLFxuICAgICAgICAgICAgJ2Fyb3VuZCcsXG4gICAgICAgICAgICAnZXZlbmx5JyxcbiAgICAgICAgICAgICdzdHJldGNoJyxcbiAgICAgICAgICAgICdiYXNlbGluZScsXG4gICAgICAgICAgICAnY2VudGVyLXNhZmUnLFxuICAgICAgICAgICAgJ2VuZC1zYWZlJyxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlQWxpZ25TZWNvbmRhcnlBeGlzID0gKCkgPT5cbiAgICAgICAgWydzdGFydCcsICdlbmQnLCAnY2VudGVyJywgJ3N0cmV0Y2gnLCAnY2VudGVyLXNhZmUnLCAnZW5kLXNhZmUnXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlTWFyZ2luID0gKCkgPT4gWydhdXRvJywgLi4uc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVNpemluZyA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgIGlzRnJhY3Rpb24sXG4gICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAnZnVsbCcsXG4gICAgICAgICAgICAnZHZ3JyxcbiAgICAgICAgICAgICdkdmgnLFxuICAgICAgICAgICAgJ2x2dycsXG4gICAgICAgICAgICAnbHZoJyxcbiAgICAgICAgICAgICdzdncnLFxuICAgICAgICAgICAgJ3N2aCcsXG4gICAgICAgICAgICAnbWluJyxcbiAgICAgICAgICAgICdtYXgnLFxuICAgICAgICAgICAgJ2ZpdCcsXG4gICAgICAgICAgICAuLi5zY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpLFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVTaXppbmdJbmxpbmUgPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICB0aGVtZUNvbnRhaW5lcixcbiAgICAgICAgICAgIGlzRnJhY3Rpb24sXG4gICAgICAgICAgICAnc2NyZWVuJyxcbiAgICAgICAgICAgICdmdWxsJyxcbiAgICAgICAgICAgICdkdncnLFxuICAgICAgICAgICAgJ2x2dycsXG4gICAgICAgICAgICAnc3Z3JyxcbiAgICAgICAgICAgICdtaW4nLFxuICAgICAgICAgICAgJ21heCcsXG4gICAgICAgICAgICAnZml0JyxcbiAgICAgICAgICAgIC4uLnNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCksXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVNpemluZ0Jsb2NrID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgaXNGcmFjdGlvbixcbiAgICAgICAgICAgICdzY3JlZW4nLFxuICAgICAgICAgICAgJ2Z1bGwnLFxuICAgICAgICAgICAgJ2xoJyxcbiAgICAgICAgICAgICdkdmgnLFxuICAgICAgICAgICAgJ2x2aCcsXG4gICAgICAgICAgICAnc3ZoJyxcbiAgICAgICAgICAgICdtaW4nLFxuICAgICAgICAgICAgJ21heCcsXG4gICAgICAgICAgICAnZml0JyxcbiAgICAgICAgICAgIC4uLnNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCksXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUNvbG9yID0gKCkgPT4gW3RoZW1lQ29sb3IsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVCZ1Bvc2l0aW9uID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgLi4uc2NhbGVQb3NpdGlvbigpLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZVBvc2l0aW9uLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlQb3NpdGlvbixcbiAgICAgICAgICAgIHsgcG9zaXRpb246IFtpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVCZ1JlcGVhdCA9ICgpID0+IFsnbm8tcmVwZWF0JywgeyByZXBlYXQ6IFsnJywgJ3gnLCAneScsICdzcGFjZScsICdyb3VuZCddIH1dIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVCZ1NpemUgPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAnY292ZXInLFxuICAgICAgICAgICAgJ2NvbnRhaW4nLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZVNpemUsXG4gICAgICAgICAgICBpc0FyYml0cmFyeVNpemUsXG4gICAgICAgICAgICB7IHNpemU6IFtpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVHcmFkaWVudFN0b3BQb3NpdGlvbiA9ICgpID0+XG4gICAgICAgIFtpc1BlcmNlbnQsIGlzQXJiaXRyYXJ5VmFyaWFibGVMZW5ndGgsIGlzQXJiaXRyYXJ5TGVuZ3RoXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlUmFkaXVzID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wXG4gICAgICAgICAgICAnJyxcbiAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICdmdWxsJyxcbiAgICAgICAgICAgIHRoZW1lUmFkaXVzLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUJvcmRlcldpZHRoID0gKCkgPT5cbiAgICAgICAgWycnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZUxlbmd0aCwgaXNBcmJpdHJhcnlMZW5ndGhdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVMaW5lU3R5bGUgPSAoKSA9PiBbJ3NvbGlkJywgJ2Rhc2hlZCcsICdkb3R0ZWQnLCAnZG91YmxlJ10gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUJsZW5kTW9kZSA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgICdub3JtYWwnLFxuICAgICAgICAgICAgJ211bHRpcGx5JyxcbiAgICAgICAgICAgICdzY3JlZW4nLFxuICAgICAgICAgICAgJ292ZXJsYXknLFxuICAgICAgICAgICAgJ2RhcmtlbicsXG4gICAgICAgICAgICAnbGlnaHRlbicsXG4gICAgICAgICAgICAnY29sb3ItZG9kZ2UnLFxuICAgICAgICAgICAgJ2NvbG9yLWJ1cm4nLFxuICAgICAgICAgICAgJ2hhcmQtbGlnaHQnLFxuICAgICAgICAgICAgJ3NvZnQtbGlnaHQnLFxuICAgICAgICAgICAgJ2RpZmZlcmVuY2UnLFxuICAgICAgICAgICAgJ2V4Y2x1c2lvbicsXG4gICAgICAgICAgICAnaHVlJyxcbiAgICAgICAgICAgICdzYXR1cmF0aW9uJyxcbiAgICAgICAgICAgICdjb2xvcicsXG4gICAgICAgICAgICAnbHVtaW5vc2l0eScsXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uID0gKCkgPT5cbiAgICAgICAgW2lzTnVtYmVyLCBpc1BlcmNlbnQsIGlzQXJiaXRyYXJ5VmFyaWFibGVNYXNrUG9zaXRpb24sIGlzQXJiaXRyYXJ5TWFza1Bvc2l0aW9uXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlQmx1ciA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMFxuICAgICAgICAgICAgJycsXG4gICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICB0aGVtZUJsdXIsXG4gICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlUm90YXRlID0gKCkgPT4gWydub25lJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVTY2FsZSA9ICgpID0+IFsnbm9uZScsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlU2tldyA9ICgpID0+IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVRyYW5zbGF0ZSA9ICgpID0+IFtpc0ZyYWN0aW9uLCAnZnVsbCcsIC4uLnNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCldIGFzIGNvbnN0XG5cbiAgICByZXR1cm4ge1xuICAgICAgICBjYWNoZVNpemU6IDUwMCxcbiAgICAgICAgdGhlbWU6IHtcbiAgICAgICAgICAgIGFuaW1hdGU6IFsnc3BpbicsICdwaW5nJywgJ3B1bHNlJywgJ2JvdW5jZSddLFxuICAgICAgICAgICAgYXNwZWN0OiBbJ3ZpZGVvJ10sXG4gICAgICAgICAgICBibHVyOiBbaXNUc2hpcnRTaXplXSxcbiAgICAgICAgICAgIGJyZWFrcG9pbnQ6IFtpc1RzaGlydFNpemVdLFxuICAgICAgICAgICAgY29sb3I6IFtpc0FueV0sXG4gICAgICAgICAgICBjb250YWluZXI6IFtpc1RzaGlydFNpemVdLFxuICAgICAgICAgICAgJ2Ryb3Atc2hhZG93JzogW2lzVHNoaXJ0U2l6ZV0sXG4gICAgICAgICAgICBlYXNlOiBbJ2luJywgJ291dCcsICdpbi1vdXQnXSxcbiAgICAgICAgICAgIGZvbnQ6IFtpc0FueU5vbkFyYml0cmFyeV0sXG4gICAgICAgICAgICAnZm9udC13ZWlnaHQnOiBbXG4gICAgICAgICAgICAgICAgJ3RoaW4nLFxuICAgICAgICAgICAgICAgICdleHRyYWxpZ2h0JyxcbiAgICAgICAgICAgICAgICAnbGlnaHQnLFxuICAgICAgICAgICAgICAgICdub3JtYWwnLFxuICAgICAgICAgICAgICAgICdtZWRpdW0nLFxuICAgICAgICAgICAgICAgICdzZW1pYm9sZCcsXG4gICAgICAgICAgICAgICAgJ2JvbGQnLFxuICAgICAgICAgICAgICAgICdleHRyYWJvbGQnLFxuICAgICAgICAgICAgICAgICdibGFjaycsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ2luc2V0LXNoYWRvdyc6IFtpc1RzaGlydFNpemVdLFxuICAgICAgICAgICAgbGVhZGluZzogWydub25lJywgJ3RpZ2h0JywgJ3NudWcnLCAnbm9ybWFsJywgJ3JlbGF4ZWQnLCAnbG9vc2UnXSxcbiAgICAgICAgICAgIHBlcnNwZWN0aXZlOiBbJ2RyYW1hdGljJywgJ25lYXInLCAnbm9ybWFsJywgJ21pZHJhbmdlJywgJ2Rpc3RhbnQnLCAnbm9uZSddLFxuICAgICAgICAgICAgcmFkaXVzOiBbaXNUc2hpcnRTaXplXSxcbiAgICAgICAgICAgIHNoYWRvdzogW2lzVHNoaXJ0U2l6ZV0sXG4gICAgICAgICAgICBzcGFjaW5nOiBbJ3B4JywgaXNOdW1iZXJdLFxuICAgICAgICAgICAgdGV4dDogW2lzVHNoaXJ0U2l6ZV0sXG4gICAgICAgICAgICAndGV4dC1zaGFkb3cnOiBbaXNUc2hpcnRTaXplXSxcbiAgICAgICAgICAgIHRyYWNraW5nOiBbJ3RpZ2h0ZXInLCAndGlnaHQnLCAnbm9ybWFsJywgJ3dpZGUnLCAnd2lkZXInLCAnd2lkZXN0J10sXG4gICAgICAgIH0sXG4gICAgICAgIGNsYXNzR3JvdXBzOiB7XG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIExheW91dCAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQXNwZWN0IFJhdGlvXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYXNwZWN0LXJhdGlvXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGFzcGVjdDogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgYXNwZWN0OiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc3F1YXJlJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzRnJhY3Rpb24sXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lQXNwZWN0LFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb250YWluZXJcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9jb250YWluZXJcbiAgICAgICAgICAgICAqIEBkZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjBcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgY29udGFpbmVyOiBbJ2NvbnRhaW5lciddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb250YWluZXIgVHlwZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Jlc3BvbnNpdmUtZGVzaWduI2NvbnRhaW5lci1xdWVyaWVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb250YWluZXItdHlwZSc6IFtcbiAgICAgICAgICAgICAgICB7ICdAY29udGFpbmVyJzogWycnLCAnbm9ybWFsJywgJ3NpemUnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udGFpbmVyIE5hbWVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9yZXNwb25zaXZlLWRlc2lnbiNuYW1lZC1jb250YWluZXJzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb250YWluZXItbmFtZWQnOiBbaXNOYW1lZENvbnRhaW5lclF1ZXJ5XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29sdW1uc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2NvbHVtbnNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgY29sdW1uczogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgY29sdW1uczogW1xuICAgICAgICAgICAgICAgICAgICAgICAgaXNOdW1iZXIsXG4gICAgICAgICAgICAgICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lQ29udGFpbmVyLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCcmVhayBBZnRlclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JyZWFrLWFmdGVyXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdicmVhay1hZnRlcic6IFt7ICdicmVhay1hZnRlcic6IHNjYWxlQnJlYWsoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQnJlYWsgQmVmb3JlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYnJlYWstYmVmb3JlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdicmVhay1iZWZvcmUnOiBbeyAnYnJlYWstYmVmb3JlJzogc2NhbGVCcmVhaygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCcmVhayBJbnNpZGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9icmVhay1pbnNpZGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JyZWFrLWluc2lkZSc6IFt7ICdicmVhay1pbnNpZGUnOiBbJ2F1dG8nLCAnYXZvaWQnLCAnYXZvaWQtcGFnZScsICdhdm9pZC1jb2x1bW4nXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm94IERlY29yYXRpb24gQnJlYWtcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3gtZGVjb3JhdGlvbi1icmVha1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm94LWRlY29yYXRpb24nOiBbeyAnYm94LWRlY29yYXRpb24nOiBbJ3NsaWNlJywgJ2Nsb25lJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJveCBTaXppbmdcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3gtc2l6aW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGJveDogW3sgYm94OiBbJ2JvcmRlcicsICdjb250ZW50J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIERpc3BsYXlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9kaXNwbGF5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGRpc3BsYXk6IFtcbiAgICAgICAgICAgICAgICAnYmxvY2snLFxuICAgICAgICAgICAgICAgICdpbmxpbmUtYmxvY2snLFxuICAgICAgICAgICAgICAgICdpbmxpbmUnLFxuICAgICAgICAgICAgICAgICdmbGV4JyxcbiAgICAgICAgICAgICAgICAnaW5saW5lLWZsZXgnLFxuICAgICAgICAgICAgICAgICd0YWJsZScsXG4gICAgICAgICAgICAgICAgJ2lubGluZS10YWJsZScsXG4gICAgICAgICAgICAgICAgJ3RhYmxlLWNhcHRpb24nLFxuICAgICAgICAgICAgICAgICd0YWJsZS1jZWxsJyxcbiAgICAgICAgICAgICAgICAndGFibGUtY29sdW1uJyxcbiAgICAgICAgICAgICAgICAndGFibGUtY29sdW1uLWdyb3VwJyxcbiAgICAgICAgICAgICAgICAndGFibGUtZm9vdGVyLWdyb3VwJyxcbiAgICAgICAgICAgICAgICAndGFibGUtaGVhZGVyLWdyb3VwJyxcbiAgICAgICAgICAgICAgICAndGFibGUtcm93LWdyb3VwJyxcbiAgICAgICAgICAgICAgICAndGFibGUtcm93JyxcbiAgICAgICAgICAgICAgICAnZmxvdy1yb290JyxcbiAgICAgICAgICAgICAgICAnZ3JpZCcsXG4gICAgICAgICAgICAgICAgJ2lubGluZS1ncmlkJyxcbiAgICAgICAgICAgICAgICAnY29udGVudHMnLFxuICAgICAgICAgICAgICAgICdsaXN0LWl0ZW0nLFxuICAgICAgICAgICAgICAgICdoaWRkZW4nLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2NyZWVuIFJlYWRlciBPbmx5XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZGlzcGxheSNzY3JlZW4tcmVhZGVyLW9ubHlcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc3I6IFsnc3Itb25seSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBOb3QgU2NyZWVuIFJlYWRlciBPbmx5XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZGlzcGxheSNzY3JlZW4tcmVhZGVyLW9ubHlcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ25vdC1zcic6IFsnbm90LXNyLW9ubHknXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmxvYXRzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmxvYXRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZmxvYXQ6IFt7IGZsb2F0OiBbJ3JpZ2h0JywgJ2xlZnQnLCAnbm9uZScsICdzdGFydCcsICdlbmQnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ2xlYXJcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9jbGVhclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBjbGVhcjogW3sgY2xlYXI6IFsnbGVmdCcsICdyaWdodCcsICdib3RoJywgJ25vbmUnLCAnc3RhcnQnLCAnZW5kJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIElzb2xhdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2lzb2xhdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBpc29sYXRpb246IFsnaXNvbGF0ZScsICdpc29sYXRpb24tYXV0byddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb250YWluXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xMjk5M1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBjb250YWluOiBbXG4gICAgICAgICAgICAgICAgeyBjb250YWluOiBbJ25vbmUnLCAnY29udGVudCcsICdzdHJpY3QnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udGFpbiBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xMjk5M1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29udGFpbi1zaXplJzogW3sgY29udGFpbjogWydzaXplJywgJ2lubGluZS1zaXplJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbnRhaW4gTGF5b3V0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xMjk5M1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29udGFpbi1sYXlvdXQnOiBbJ2NvbnRhaW4tbGF5b3V0J10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbnRhaW4gUGFpbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzEyOTkzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb250YWluLXBhaW50JzogWydjb250YWluLXBhaW50J10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbnRhaW4gU3R5bGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzEyOTkzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb250YWluLXN0eWxlJzogWydjb250YWluLXN0eWxlJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE9iamVjdCBGaXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vYmplY3QtZml0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdvYmplY3QtZml0JzogW3sgb2JqZWN0OiBbJ2NvbnRhaW4nLCAnY292ZXInLCAnZmlsbCcsICdub25lJywgJ3NjYWxlLWRvd24nXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT2JqZWN0IFBvc2l0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb2JqZWN0LXBvc2l0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdvYmplY3QtcG9zaXRpb24nOiBbeyBvYmplY3Q6IHNjYWxlUG9zaXRpb25XaXRoQXJiaXRyYXJ5KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE92ZXJmbG93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3ZlcmZsb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgb3ZlcmZsb3c6IFt7IG92ZXJmbG93OiBzY2FsZU92ZXJmbG93KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE92ZXJmbG93IFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vdmVyZmxvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnb3ZlcmZsb3cteCc6IFt7ICdvdmVyZmxvdy14Jzogc2NhbGVPdmVyZmxvdygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPdmVyZmxvdyBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3ZlcmZsb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ292ZXJmbG93LXknOiBbeyAnb3ZlcmZsb3cteSc6IHNjYWxlT3ZlcmZsb3coKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3ZlcnNjcm9sbCBCZWhhdmlvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL292ZXJzY3JvbGwtYmVoYXZpb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgb3ZlcnNjcm9sbDogW3sgb3ZlcnNjcm9sbDogc2NhbGVPdmVyc2Nyb2xsKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE92ZXJzY3JvbGwgQmVoYXZpb3IgWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL292ZXJzY3JvbGwtYmVoYXZpb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ292ZXJzY3JvbGwteCc6IFt7ICdvdmVyc2Nyb2xsLXgnOiBzY2FsZU92ZXJzY3JvbGwoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3ZlcnNjcm9sbCBCZWhhdmlvciBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3ZlcnNjcm9sbC1iZWhhdmlvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnb3ZlcnNjcm9sbC15JzogW3sgJ292ZXJzY3JvbGwteSc6IHNjYWxlT3ZlcnNjcm9sbCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQb3NpdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Bvc2l0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHBvc2l0aW9uOiBbJ3N0YXRpYycsICdmaXhlZCcsICdhYnNvbHV0ZScsICdyZWxhdGl2ZScsICdzdGlja3knXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgaW5zZXQ6IFt7IGluc2V0OiBzY2FsZUluc2V0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluc2V0IElubGluZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnaW5zZXQteCc6IFt7ICdpbnNldC14Jzogc2NhbGVJbnNldCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBCbG9ja1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnaW5zZXQteSc6IFt7ICdpbnNldC15Jzogc2NhbGVJbnNldCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBJbmxpbmUgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqIEB0b2RvIGNsYXNzIGdyb3VwIHdpbGwgYmUgcmVuYW1lZCB0byBgaW5zZXQtc2AgaW4gbmV4dCBtYWpvciByZWxlYXNlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHN0YXJ0OiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAnaW5zZXQtcyc6IHNjYWxlSW5zZXQoKSxcbiAgICAgICAgICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgICAgICAgICAqIEBkZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4yLjAgaW4gZmF2b3Igb2YgYGluc2V0LXMtKmAgdXRpbGl0aWVzLlxuICAgICAgICAgICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xOTYxM1xuICAgICAgICAgICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IHNjYWxlSW5zZXQoKSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgSW5saW5lIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICogQHRvZG8gY2xhc3MgZ3JvdXAgd2lsbCBiZSByZW5hbWVkIHRvIGBpbnNldC1lYCBpbiBuZXh0IG1ham9yIHJlbGVhc2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZW5kOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAnaW5zZXQtZSc6IHNjYWxlSW5zZXQoKSxcbiAgICAgICAgICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgICAgICAgICAqIEBkZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4yLjAgaW4gZmF2b3Igb2YgYGluc2V0LWUtKmAgdXRpbGl0aWVzLlxuICAgICAgICAgICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xOTYxM1xuICAgICAgICAgICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICAgICAgICAgZW5kOiBzY2FsZUluc2V0KCksXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluc2V0IEJsb2NrIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbnNldC1icyc6IFt7ICdpbnNldC1icyc6IHNjYWxlSW5zZXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgQmxvY2sgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbnNldC1iZSc6IFt7ICdpbnNldC1iZSc6IHNjYWxlSW5zZXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHRvcDogW3sgdG9wOiBzY2FsZUluc2V0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHJpZ2h0OiBbeyByaWdodDogc2NhbGVJbnNldCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3R0b21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYm90dG9tOiBbeyBib3R0b206IHNjYWxlSW5zZXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTGVmdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBsZWZ0OiBbeyBsZWZ0OiBzY2FsZUluc2V0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFZpc2liaWxpdHlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy92aXNpYmlsaXR5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHZpc2liaWxpdHk6IFsndmlzaWJsZScsICdpbnZpc2libGUnLCAnY29sbGFwc2UnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogWi1JbmRleFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3otaW5kZXhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgejogW3sgejogW2lzSW50ZWdlciwgJ2F1dG8nLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gRmxleGJveCBhbmQgR3JpZCAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZsZXggQmFzaXNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mbGV4LWJhc2lzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGJhc2lzOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBiYXNpczogW1xuICAgICAgICAgICAgICAgICAgICAgICAgaXNGcmFjdGlvbixcbiAgICAgICAgICAgICAgICAgICAgICAgICdmdWxsJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdhdXRvJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lQ29udGFpbmVyLFxuICAgICAgICAgICAgICAgICAgICAgICAgLi4uc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmxleCBEaXJlY3Rpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mbGV4LWRpcmVjdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZmxleC1kaXJlY3Rpb24nOiBbeyBmbGV4OiBbJ3JvdycsICdyb3ctcmV2ZXJzZScsICdjb2wnLCAnY29sLXJldmVyc2UnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmxleCBXcmFwXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmxleC13cmFwXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmbGV4LXdyYXAnOiBbeyBmbGV4OiBbJ25vd3JhcCcsICd3cmFwJywgJ3dyYXAtcmV2ZXJzZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGbGV4XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmxleFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBmbGV4OiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBmbGV4OiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBpc051bWJlcixcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzRnJhY3Rpb24sXG4gICAgICAgICAgICAgICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnaW5pdGlhbCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmxleCBHcm93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmxleC1ncm93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGdyb3c6IFt7IGdyb3c6IFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGbGV4IFNocmlua1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZsZXgtc2hyaW5rXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHNocmluazogW3sgc2hyaW5rOiBbJycsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3JkZXJcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vcmRlclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBvcmRlcjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgb3JkZXI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzSW50ZWdlcixcbiAgICAgICAgICAgICAgICAgICAgICAgICdmaXJzdCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbGFzdCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JpZCBUZW1wbGF0ZSBDb2x1bW5zXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdncmlkLWNvbHMnOiBbeyAnZ3JpZC1jb2xzJzogc2NhbGVHcmlkVGVtcGxhdGVDb2xzUm93cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIENvbHVtbiBTdGFydCAvIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtY29sdW1uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb2wtc3RhcnQtZW5kJzogW3sgY29sOiBzY2FsZUdyaWRDb2xSb3dTdGFydEFuZEVuZCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIENvbHVtbiBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtY29sdW1uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjb2wtc3RhcnQnOiBbeyAnY29sLXN0YXJ0Jzogc2NhbGVHcmlkQ29sUm93U3RhcnRPckVuZCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIENvbHVtbiBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmlkLWNvbHVtblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29sLWVuZCc6IFt7ICdjb2wtZW5kJzogc2NhbGVHcmlkQ29sUm93U3RhcnRPckVuZCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIFRlbXBsYXRlIFJvd3NcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmlkLXRlbXBsYXRlLXJvd3NcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dyaWQtcm93cyc6IFt7ICdncmlkLXJvd3MnOiBzY2FsZUdyaWRUZW1wbGF0ZUNvbHNSb3dzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgUm93IFN0YXJ0IC8gRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC1yb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Jvdy1zdGFydC1lbmQnOiBbeyByb3c6IHNjYWxlR3JpZENvbFJvd1N0YXJ0QW5kRW5kKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgUm93IFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC1yb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Jvdy1zdGFydCc6IFt7ICdyb3ctc3RhcnQnOiBzY2FsZUdyaWRDb2xSb3dTdGFydE9yRW5kKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgUm93IEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtcm93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3ctZW5kJzogW3sgJ3Jvdy1lbmQnOiBzY2FsZUdyaWRDb2xSb3dTdGFydE9yRW5kKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgQXV0byBGbG93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC1hdXRvLWZsb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dyaWQtZmxvdyc6IFt7ICdncmlkLWZsb3cnOiBbJ3JvdycsICdjb2wnLCAnZGVuc2UnLCAncm93LWRlbnNlJywgJ2NvbC1kZW5zZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIEF1dG8gQ29sdW1uc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtYXV0by1jb2x1bW5zXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdhdXRvLWNvbHMnOiBbeyAnYXV0by1jb2xzJzogc2NhbGVHcmlkQXV0b0NvbHNSb3dzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgQXV0byBSb3dzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC1hdXRvLXJvd3NcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2F1dG8tcm93cyc6IFt7ICdhdXRvLXJvd3MnOiBzY2FsZUdyaWRBdXRvQ29sc1Jvd3MoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR2FwXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ2FwXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGdhcDogW3sgZ2FwOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHYXAgWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dhcFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ2FwLXgnOiBbeyAnZ2FwLXgnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHYXAgWVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dhcFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ2FwLXknOiBbeyAnZ2FwLXknOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBKdXN0aWZ5IENvbnRlbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9qdXN0aWZ5LWNvbnRlbnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2p1c3RpZnktY29udGVudCc6IFt7IGp1c3RpZnk6IFsuLi5zY2FsZUFsaWduUHJpbWFyeUF4aXMoKSwgJ25vcm1hbCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBKdXN0aWZ5IEl0ZW1zXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvanVzdGlmeS1pdGVtc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnanVzdGlmeS1pdGVtcyc6IFt7ICdqdXN0aWZ5LWl0ZW1zJzogWy4uLnNjYWxlQWxpZ25TZWNvbmRhcnlBeGlzKCksICdub3JtYWwnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSnVzdGlmeSBTZWxmXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvanVzdGlmeS1zZWxmXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdqdXN0aWZ5LXNlbGYnOiBbeyAnanVzdGlmeS1zZWxmJzogWydhdXRvJywgLi4uc2NhbGVBbGlnblNlY29uZGFyeUF4aXMoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEFsaWduIENvbnRlbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9hbGlnbi1jb250ZW50XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdhbGlnbi1jb250ZW50JzogW3sgY29udGVudDogWydub3JtYWwnLCAuLi5zY2FsZUFsaWduUHJpbWFyeUF4aXMoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEFsaWduIEl0ZW1zXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYWxpZ24taXRlbXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2FsaWduLWl0ZW1zJzogW3sgaXRlbXM6IFsuLi5zY2FsZUFsaWduU2Vjb25kYXJ5QXhpcygpLCB7IGJhc2VsaW5lOiBbJycsICdsYXN0J10gfV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEFsaWduIFNlbGZcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9hbGlnbi1zZWxmXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdhbGlnbi1zZWxmJzogW1xuICAgICAgICAgICAgICAgIHsgc2VsZjogWydhdXRvJywgLi4uc2NhbGVBbGlnblNlY29uZGFyeUF4aXMoKSwgeyBiYXNlbGluZTogWycnLCAnbGFzdCddIH1dIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQbGFjZSBDb250ZW50XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGxhY2UtY29udGVudFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncGxhY2UtY29udGVudCc6IFt7ICdwbGFjZS1jb250ZW50Jzogc2NhbGVBbGlnblByaW1hcnlBeGlzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBsYWNlIEl0ZW1zXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGxhY2UtaXRlbXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3BsYWNlLWl0ZW1zJzogW3sgJ3BsYWNlLWl0ZW1zJzogWy4uLnNjYWxlQWxpZ25TZWNvbmRhcnlBeGlzKCksICdiYXNlbGluZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQbGFjZSBTZWxmXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGxhY2Utc2VsZlxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncGxhY2Utc2VsZic6IFt7ICdwbGFjZS1zZWxmJzogWydhdXRvJywgLi4uc2NhbGVBbGlnblNlY29uZGFyeUF4aXMoKV0gfV0sXG4gICAgICAgICAgICAvLyBTcGFjaW5nXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmdcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHA6IFt7IHA6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgSW5saW5lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBweDogW3sgcHg6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgQmxvY2tcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHB5OiBbeyBweTogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBJbmxpbmUgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHBzOiBbeyBwczogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBJbmxpbmUgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwZTogW3sgcGU6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgQmxvY2sgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHBiczogW3sgcGJzOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQYWRkaW5nIEJsb2NrIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcGJlOiBbeyBwYmU6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwdDogW3sgcHQ6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHByOiBbeyBwcjogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBCb3R0b21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHBiOiBbeyBwYjogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwbDogW3sgcGw6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBtOiBbeyBtOiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW4gSW5saW5lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG14OiBbeyBteDogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIEJsb2NrXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG15OiBbeyBteTogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIElubGluZSBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBtczogW3sgbXM6IHNjYWxlTWFyZ2luKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpbiBJbmxpbmUgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG1lOiBbeyBtZTogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIEJsb2NrIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG1iczogW3sgbWJzOiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW4gQmxvY2sgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG1iZTogW3sgbWJlOiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW4gVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG10OiBbeyBtdDogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG1yOiBbeyBtcjogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIEJvdHRvbVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBtYjogW3sgbWI6IHNjYWxlTWFyZ2luKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpbiBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG1sOiBbeyBtbDogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU3BhY2UgQmV0d2VlbiBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luI2FkZGluZy1zcGFjZS1iZXR3ZWVuLWNoaWxkcmVuXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzcGFjZS14JzogW3sgJ3NwYWNlLXgnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTcGFjZSBCZXR3ZWVuIFggUmV2ZXJzZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpbiNhZGRpbmctc3BhY2UtYmV0d2Vlbi1jaGlsZHJlblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc3BhY2UteC1yZXZlcnNlJzogWydzcGFjZS14LXJldmVyc2UnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU3BhY2UgQmV0d2VlbiBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFyZ2luI2FkZGluZy1zcGFjZS1iZXR3ZWVuLWNoaWxkcmVuXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzcGFjZS15JzogW3sgJ3NwYWNlLXknOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTcGFjZSBCZXR3ZWVuIFkgUmV2ZXJzZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpbiNhZGRpbmctc3BhY2UtYmV0d2Vlbi1jaGlsZHJlblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc3BhY2UteS1yZXZlcnNlJzogWydzcGFjZS15LXJldmVyc2UnXSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBTaXppbmcgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy93aWR0aCNzZXR0aW5nLWJvdGgtd2lkdGgtYW5kLWhlaWdodFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBzaXplOiBbeyBzaXplOiBzY2FsZVNpemluZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbmxpbmUgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2lubGluZS1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbmxpbmUtc2l6ZSc6IFt7IGlubGluZTogWydhdXRvJywgLi4uc2NhbGVTaXppbmdJbmxpbmUoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1pbi1JbmxpbmUgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21pbi1pbmxpbmUtc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWluLWlubGluZS1zaXplJzogW3sgJ21pbi1pbmxpbmUnOiBbJ2F1dG8nLCAuLi5zY2FsZVNpemluZ0lubGluZSgpXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWF4LUlubGluZSBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWF4LWlubGluZS1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXgtaW5saW5lLXNpemUnOiBbeyAnbWF4LWlubGluZSc6IFsnbm9uZScsIC4uLnNjYWxlU2l6aW5nSW5saW5lKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCbG9jayBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmxvY2stc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmxvY2stc2l6ZSc6IFt7IGJsb2NrOiBbJ2F1dG8nLCAuLi5zY2FsZVNpemluZ0Jsb2NrKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNaW4tQmxvY2sgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21pbi1ibG9jay1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtaW4tYmxvY2stc2l6ZSc6IFt7ICdtaW4tYmxvY2snOiBbJ2F1dG8nLCAuLi5zY2FsZVNpemluZ0Jsb2NrKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXgtQmxvY2sgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21heC1ibG9jay1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXgtYmxvY2stc2l6ZSc6IFt7ICdtYXgtYmxvY2snOiBbJ25vbmUnLCAuLi5zY2FsZVNpemluZ0Jsb2NrKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBXaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3dpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHc6IFt7IHc6IFt0aGVtZUNvbnRhaW5lciwgJ3NjcmVlbicsIC4uLnNjYWxlU2l6aW5nKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNaW4tV2lkdGhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9taW4td2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21pbi13JzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ21pbi13JzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVDb250YWluZXIsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc2NyZWVuJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIC8qKiBEZXByZWNhdGVkLiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MuY29tL2lzc3Vlcy8yMDI3I2lzc3VlY29tbWVudC0yNjIwMTUyNzU3ICovXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAuLi5zY2FsZVNpemluZygpLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXgtV2lkdGhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXgtd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21heC13JzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ21heC13JzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVDb250YWluZXIsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc2NyZWVuJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIC8qKiBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjAuIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy5jb20vaXNzdWVzLzIwMjcjaXNzdWVjb21tZW50LTI2MjAxNTI3NTcgKi9cbiAgICAgICAgICAgICAgICAgICAgICAgICdwcm9zZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAvKiogRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wLiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MuY29tL2lzc3Vlcy8yMDI3I2lzc3VlY29tbWVudC0yNjIwMTUyNzU3ICovXG4gICAgICAgICAgICAgICAgICAgICAgICB7IHNjcmVlbjogW3RoZW1lQnJlYWtwb2ludF0gfSxcbiAgICAgICAgICAgICAgICAgICAgICAgIC4uLnNjYWxlU2l6aW5nKCksXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEhlaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2hlaWdodFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBoOiBbeyBoOiBbJ3NjcmVlbicsICdsaCcsIC4uLnNjYWxlU2l6aW5nKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNaW4tSGVpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWluLWhlaWdodFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWluLWgnOiBbeyAnbWluLWgnOiBbJ3NjcmVlbicsICdsaCcsICdub25lJywgLi4uc2NhbGVTaXppbmcoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1heC1IZWlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXgtaGVpZ2h0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXgtaCc6IFt7ICdtYXgtaCc6IFsnc2NyZWVuJywgJ2xoJywgJ25vbmUnLCAuLi5zY2FsZVNpemluZygpXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gVHlwb2dyYXBoeSAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZm9udC1zaXplJzogW1xuICAgICAgICAgICAgICAgIHsgdGV4dDogWydiYXNlJywgdGhlbWVUZXh0LCBpc0FyYml0cmFyeVZhcmlhYmxlTGVuZ3RoLCBpc0FyYml0cmFyeUxlbmd0aF0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgU21vb3RoaW5nXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC1zbW9vdGhpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2ZvbnQtc21vb3RoaW5nJzogWydhbnRpYWxpYXNlZCcsICdzdWJwaXhlbC1hbnRpYWxpYXNlZCddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IFN0eWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC1zdHlsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZm9udC1zdHlsZSc6IFsnaXRhbGljJywgJ25vdC1pdGFsaWMnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBXZWlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXdlaWdodFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZm9udC13ZWlnaHQnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBmb250OiBbdGhlbWVGb250V2VpZ2h0LCBpc0FyYml0cmFyeVZhcmlhYmxlV2VpZ2h0LCBpc0FyYml0cmFyeVdlaWdodF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgU3RyZXRjaFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtc3RyZXRjaFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZm9udC1zdHJldGNoJzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ2ZvbnQtc3RyZXRjaCc6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICd1bHRyYS1jb25kZW5zZWQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2V4dHJhLWNvbmRlbnNlZCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnY29uZGVuc2VkJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdzZW1pLWNvbmRlbnNlZCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9ybWFsJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdzZW1pLWV4cGFuZGVkJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdleHBhbmRlZCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnZXh0cmEtZXhwYW5kZWQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3VsdHJhLWV4cGFuZGVkJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzUGVyY2VudCxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IEZhbWlseVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtZmFtaWx5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmb250LWZhbWlseSc6IFtcbiAgICAgICAgICAgICAgICB7IGZvbnQ6IFtpc0FyYml0cmFyeVZhcmlhYmxlRmFtaWx5TmFtZSwgaXNBcmJpdHJhcnlGYW1pbHlOYW1lLCB0aGVtZUZvbnRdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IEZlYXR1cmUgU2V0dGluZ3NcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LWZlYXR1cmUtc2V0dGluZ3NcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2ZvbnQtZmVhdHVyZXMnOiBbeyAnZm9udC1mZWF0dXJlcyc6IFtpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBWYXJpYW50IE51bWVyaWNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXZhcmlhbnQtbnVtZXJpY1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZnZuLW5vcm1hbCc6IFsnbm9ybWFsLW51bXMnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBWYXJpYW50IE51bWVyaWNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXZhcmlhbnQtbnVtZXJpY1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZnZuLW9yZGluYWwnOiBbJ29yZGluYWwnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBWYXJpYW50IE51bWVyaWNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXZhcmlhbnQtbnVtZXJpY1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZnZuLXNsYXNoZWQtemVybyc6IFsnc2xhc2hlZC16ZXJvJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgVmFyaWFudCBOdW1lcmljXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC12YXJpYW50LW51bWVyaWNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2Z2bi1maWd1cmUnOiBbJ2xpbmluZy1udW1zJywgJ29sZHN0eWxlLW51bXMnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBWYXJpYW50IE51bWVyaWNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXZhcmlhbnQtbnVtZXJpY1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZnZuLXNwYWNpbmcnOiBbJ3Byb3BvcnRpb25hbC1udW1zJywgJ3RhYnVsYXItbnVtcyddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IFZhcmlhbnQgTnVtZXJpY1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtdmFyaWFudC1udW1lcmljXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmdm4tZnJhY3Rpb24nOiBbJ2RpYWdvbmFsLWZyYWN0aW9ucycsICdzdGFja2VkLWZyYWN0aW9ucyddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBMZXR0ZXIgU3BhY2luZ1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2xldHRlci1zcGFjaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHRyYWNraW5nOiBbeyB0cmFja2luZzogW3RoZW1lVHJhY2tpbmcsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBMaW5lIENsYW1wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbGluZS1jbGFtcFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbGluZS1jbGFtcCc6IFtcbiAgICAgICAgICAgICAgICB7ICdsaW5lLWNsYW1wJzogW2lzTnVtYmVyLCAnbm9uZScsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBMaW5lIEhlaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2xpbmUtaGVpZ2h0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGxlYWRpbmc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGxlYWRpbmc6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIC8qKiBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjAuIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy5jb20vaXNzdWVzLzIwMjcjaXNzdWVjb21tZW50LTI2MjAxNTI3NTcgKi9cbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lTGVhZGluZyxcbiAgICAgICAgICAgICAgICAgICAgICAgIC4uLnNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCksXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIExpc3QgU3R5bGUgSW1hZ2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9saXN0LXN0eWxlLWltYWdlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdsaXN0LWltYWdlJzogW3sgJ2xpc3QtaW1hZ2UnOiBbJ25vbmUnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTGlzdCBTdHlsZSBQb3NpdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2xpc3Qtc3R5bGUtcG9zaXRpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2xpc3Qtc3R5bGUtcG9zaXRpb24nOiBbeyBsaXN0OiBbJ2luc2lkZScsICdvdXRzaWRlJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIExpc3QgU3R5bGUgVHlwZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2xpc3Qtc3R5bGUtdHlwZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbGlzdC1zdHlsZS10eXBlJzogW1xuICAgICAgICAgICAgICAgIHsgbGlzdDogWydkaXNjJywgJ2RlY2ltYWwnLCAnbm9uZScsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IEFsaWdubWVudFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtYWxpZ25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtYWxpZ25tZW50JzogW3sgdGV4dDogWydsZWZ0JywgJ2NlbnRlcicsICdyaWdodCcsICdqdXN0aWZ5JywgJ3N0YXJ0JywgJ2VuZCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQbGFjZWhvbGRlciBDb2xvclxuICAgICAgICAgICAgICogQGRlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHYzLjAuMFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3YzLnRhaWx3aW5kY3NzLmNvbS9kb2NzL3BsYWNlaG9sZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdwbGFjZWhvbGRlci1jb2xvcic6IFt7IHBsYWNlaG9sZGVyOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0ZXh0LWNvbG9yJzogW3sgdGV4dDogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IERlY29yYXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LWRlY29yYXRpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtZGVjb3JhdGlvbic6IFsndW5kZXJsaW5lJywgJ292ZXJsaW5lJywgJ2xpbmUtdGhyb3VnaCcsICduby11bmRlcmxpbmUnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBEZWNvcmF0aW9uIFN0eWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1kZWNvcmF0aW9uLXN0eWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0ZXh0LWRlY29yYXRpb24tc3R5bGUnOiBbeyBkZWNvcmF0aW9uOiBbLi4uc2NhbGVMaW5lU3R5bGUoKSwgJ3dhdnknXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBEZWNvcmF0aW9uIFRoaWNrbmVzc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtZGVjb3JhdGlvbi10aGlja25lc3NcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtZGVjb3JhdGlvbi10aGlja25lc3MnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBkZWNvcmF0aW9uOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBpc051bWJlcixcbiAgICAgICAgICAgICAgICAgICAgICAgICdmcm9tLWZvbnQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2F1dG8nLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZUxlbmd0aCxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVQb3NpdGlvbixcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5TGVuZ3RoLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IERlY29yYXRpb24gQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LWRlY29yYXRpb24tY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtZGVjb3JhdGlvbi1jb2xvcic6IFt7IGRlY29yYXRpb246IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBVbmRlcmxpbmUgT2Zmc2V0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC11bmRlcmxpbmUtb2Zmc2V0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd1bmRlcmxpbmUtb2Zmc2V0JzogW1xuICAgICAgICAgICAgICAgIHsgJ3VuZGVybGluZS1vZmZzZXQnOiBbaXNOdW1iZXIsICdhdXRvJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgVHJhbnNmb3JtXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC10cmFuc2Zvcm1cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtdHJhbnNmb3JtJzogWyd1cHBlcmNhc2UnLCAnbG93ZXJjYXNlJywgJ2NhcGl0YWxpemUnLCAnbm9ybWFsLWNhc2UnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBPdmVyZmxvd1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtb3ZlcmZsb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtb3ZlcmZsb3cnOiBbJ3RleHQtZWxsaXBzaXMnLCAndGV4dC1jbGlwJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRydW5jYXRlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1vdmVyZmxvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB0cnVuY2F0ZTogWyd0cnVuY2F0ZSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IFdyYXBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LXdyYXBcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtd3JhcCc6IFt7IHRleHQ6IFsnd3JhcCcsICdub3dyYXAnLCAnYmFsYW5jZScsICdwcmV0dHknXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBJbmRlbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LWluZGVudFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBpbmRlbnQ6IFt7IGluZGVudDogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGFiIFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90YWItc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGFiLXNpemUnOiBbeyB0YWI6IFtpc0ludGVnZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBWZXJ0aWNhbCBBbGlnbm1lbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy92ZXJ0aWNhbC1hbGlnblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndmVydGljYWwtYWxpZ24nOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBhbGlnbjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJ2Jhc2VsaW5lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd0b3AnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ21pZGRsZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnYm90dG9tJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd0ZXh0LXRvcCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAndGV4dC1ib3R0b20nLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3N1YicsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc3VwZXInLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFdoaXRlc3BhY2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy93aGl0ZXNwYWNlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHdoaXRlc3BhY2U6IFtcbiAgICAgICAgICAgICAgICB7IHdoaXRlc3BhY2U6IFsnbm9ybWFsJywgJ25vd3JhcCcsICdwcmUnLCAncHJlLWxpbmUnLCAncHJlLXdyYXAnLCAnYnJlYWstc3BhY2VzJ10gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFdvcmQgQnJlYWtcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy93b3JkLWJyZWFrXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGJyZWFrOiBbeyBicmVhazogWydub3JtYWwnLCAnd29yZHMnLCAnYWxsJywgJ2tlZXAnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3ZlcmZsb3cgV3JhcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL292ZXJmbG93LXdyYXBcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgd3JhcDogW3sgd3JhcDogWydicmVhay13b3JkJywgJ2FueXdoZXJlJywgJ25vcm1hbCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBIeXBoZW5zXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvaHlwaGVuc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBoeXBoZW5zOiBbeyBoeXBoZW5zOiBbJ25vbmUnLCAnbWFudWFsJywgJ2F1dG8nXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udGVudFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2NvbnRlbnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgY29udGVudDogW3sgY29udGVudDogWydub25lJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBCYWNrZ3JvdW5kcyAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZ3JvdW5kIEF0dGFjaG1lbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLWF0dGFjaG1lbnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JnLWF0dGFjaG1lbnQnOiBbeyBiZzogWydmaXhlZCcsICdsb2NhbCcsICdzY3JvbGwnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2dyb3VuZCBDbGlwXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2dyb3VuZC1jbGlwXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1jbGlwJzogW3sgJ2JnLWNsaXAnOiBbJ2JvcmRlcicsICdwYWRkaW5nJywgJ2NvbnRlbnQnLCAndGV4dCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZ3JvdW5kIE9yaWdpblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tncm91bmQtb3JpZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1vcmlnaW4nOiBbeyAnYmctb3JpZ2luJzogWydib3JkZXInLCAncGFkZGluZycsICdjb250ZW50J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tncm91bmQgUG9zaXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLXBvc2l0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1wb3NpdGlvbic6IFt7IGJnOiBzY2FsZUJnUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2dyb3VuZCBSZXBlYXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLXJlcGVhdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmctcmVwZWF0JzogW3sgYmc6IHNjYWxlQmdSZXBlYXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2dyb3VuZCBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2dyb3VuZC1zaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1zaXplJzogW3sgYmc6IHNjYWxlQmdTaXplKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tncm91bmQgSW1hZ2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLWltYWdlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1pbWFnZSc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGJnOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGluZWFyOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHsgdG86IFsndCcsICd0cicsICdyJywgJ2JyJywgJ2InLCAnYmwnLCAnbCcsICd0bCddIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlzSW50ZWdlcixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJhZGlhbDogWycnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25pYzogWycnLCBpc0ludGVnZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdLFxuICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVJbWFnZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5SW1hZ2UsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tncm91bmQgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1jb2xvcic6IFt7IGJnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyYWRpZW50IENvbG9yIFN0b3BzIEZyb20gUG9zaXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmFkaWVudC1jb2xvci1zdG9wc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ3JhZGllbnQtZnJvbS1wb3MnOiBbeyBmcm9tOiBzY2FsZUdyYWRpZW50U3RvcFBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyYWRpZW50IENvbG9yIFN0b3BzIFZpYSBQb3NpdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyYWRpZW50LWNvbG9yLXN0b3BzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdncmFkaWVudC12aWEtcG9zJzogW3sgdmlhOiBzY2FsZUdyYWRpZW50U3RvcFBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyYWRpZW50IENvbG9yIFN0b3BzIFRvIFBvc2l0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JhZGllbnQtY29sb3Itc3RvcHNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dyYWRpZW50LXRvLXBvcyc6IFt7IHRvOiBzY2FsZUdyYWRpZW50U3RvcFBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyYWRpZW50IENvbG9yIFN0b3BzIEZyb21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmFkaWVudC1jb2xvci1zdG9wc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ3JhZGllbnQtZnJvbSc6IFt7IGZyb206IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JhZGllbnQgQ29sb3IgU3RvcHMgVmlhXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JhZGllbnQtY29sb3Itc3RvcHNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dyYWRpZW50LXZpYSc6IFt7IHZpYTogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmFkaWVudCBDb2xvciBTdG9wcyBUb1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyYWRpZW50LWNvbG9yLXN0b3BzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdncmFkaWVudC10byc6IFt7IHRvOiBzY2FsZUNvbG9yKCkgfV0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIEJvcmRlcnMgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICByb3VuZGVkOiBbeyByb3VuZGVkOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1zJzogW3sgJ3JvdW5kZWQtcyc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1lJzogW3sgJ3JvdW5kZWQtZSc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC10JzogW3sgJ3JvdW5kZWQtdCc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLXInOiBbeyAncm91bmRlZC1yJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBCb3R0b21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLWInOiBbeyAncm91bmRlZC1iJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1sJzogW3sgJ3JvdW5kZWQtbCc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgU3RhcnQgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLXNzJzogW3sgJ3JvdW5kZWQtc3MnOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIFN0YXJ0IEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtc2UnOiBbeyAncm91bmRlZC1zZSc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgRW5kIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtZWUnOiBbeyAncm91bmRlZC1lZSc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgRW5kIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1lcyc6IFt7ICdyb3VuZGVkLWVzJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBUb3AgTGVmdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtdGwnOiBbeyAncm91bmRlZC10bCc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgVG9wIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC10cic6IFt7ICdyb3VuZGVkLXRyJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBCb3R0b20gUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLWJyJzogW3sgJ3JvdW5kZWQtYnInOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIEJvdHRvbSBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1ibCc6IFt7ICdyb3VuZGVkLWJsJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFdpZHRoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdyc6IFt7IGJvcmRlcjogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggSW5saW5lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy14JzogW3sgJ2JvcmRlci14Jzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggQmxvY2tcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LXknOiBbeyAnYm9yZGVyLXknOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBJbmxpbmUgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LXMnOiBbeyAnYm9yZGVyLXMnOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBJbmxpbmUgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy1lJzogW3sgJ2JvcmRlci1lJzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggQmxvY2sgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LWJzJzogW3sgJ2JvcmRlci1icyc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFdpZHRoIEJsb2NrIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXctYmUnOiBbeyAnYm9yZGVyLWJlJzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy10JzogW3sgJ2JvcmRlci10Jzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LXInOiBbeyAnYm9yZGVyLXInOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBCb3R0b21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LWInOiBbeyAnYm9yZGVyLWInOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy1sJzogW3sgJ2JvcmRlci1sJzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBEaXZpZGUgV2lkdGggWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aCNiZXR3ZWVuLWNoaWxkcmVuXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdkaXZpZGUteCc6IFt7ICdkaXZpZGUteCc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRGl2aWRlIFdpZHRoIFggUmV2ZXJzZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aCNiZXR3ZWVuLWNoaWxkcmVuXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdkaXZpZGUteC1yZXZlcnNlJzogWydkaXZpZGUteC1yZXZlcnNlJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIERpdmlkZSBXaWR0aCBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoI2JldHdlZW4tY2hpbGRyZW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2RpdmlkZS15JzogW3sgJ2RpdmlkZS15Jzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBEaXZpZGUgV2lkdGggWSBSZXZlcnNlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoI2JldHdlZW4tY2hpbGRyZW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2RpdmlkZS15LXJldmVyc2UnOiBbJ2RpdmlkZS15LXJldmVyc2UnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFN0eWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXN0eWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItc3R5bGUnOiBbeyBib3JkZXI6IFsuLi5zY2FsZUxpbmVTdHlsZSgpLCAnaGlkZGVuJywgJ25vbmUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRGl2aWRlIFN0eWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXN0eWxlI3NldHRpbmctdGhlLWRpdmlkZXItc3R5bGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2RpdmlkZS1zdHlsZSc6IFt7IGRpdmlkZTogWy4uLnNjYWxlTGluZVN0eWxlKCksICdoaWRkZW4nLCAnbm9uZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1jb2xvcic6IFt7IGJvcmRlcjogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3IgSW5saW5lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3IteCc6IFt7ICdib3JkZXIteCc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIEJsb2NrXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3IteSc6IFt7ICdib3JkZXIteSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIElubGluZSBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXMnOiBbeyAnYm9yZGVyLXMnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xvciBJbmxpbmUgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3ItZSc6IFt7ICdib3JkZXItZSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIEJsb2NrIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3ItYnMnOiBbeyAnYm9yZGVyLWJzJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3IgQmxvY2sgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3ItYmUnOiBbeyAnYm9yZGVyLWJlJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3IgVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3ItdCc6IFt7ICdib3JkZXItdCc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3Itcic6IFt7ICdib3JkZXItcic6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIEJvdHRvbVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLWInOiBbeyAnYm9yZGVyLWInOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xvciBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3ItbCc6IFt7ICdib3JkZXItbCc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRGl2aWRlIENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZGl2aWRlLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdkaXZpZGUtY29sb3InOiBbeyBkaXZpZGU6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3V0bGluZSBTdHlsZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL291dGxpbmUtc3R5bGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ291dGxpbmUtc3R5bGUnOiBbeyBvdXRsaW5lOiBbLi4uc2NhbGVMaW5lU3R5bGUoKSwgJ25vbmUnLCAnaGlkZGVuJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE91dGxpbmUgT2Zmc2V0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3V0bGluZS1vZmZzZXRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ291dGxpbmUtb2Zmc2V0JzogW1xuICAgICAgICAgICAgICAgIHsgJ291dGxpbmUtb2Zmc2V0JzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3V0bGluZSBXaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL291dGxpbmUtd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ291dGxpbmUtdyc6IFtcbiAgICAgICAgICAgICAgICB7IG91dGxpbmU6IFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGVMZW5ndGgsIGlzQXJiaXRyYXJ5TGVuZ3RoXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3V0bGluZSBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL291dGxpbmUtY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ291dGxpbmUtY29sb3InOiBbeyBvdXRsaW5lOiBzY2FsZUNvbG9yKCkgfV0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIEVmZmVjdHMgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3ggU2hhZG93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNoYWRvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBzaGFkb3c6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIHNoYWRvdzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wXG4gICAgICAgICAgICAgICAgICAgICAgICAnJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2lubmVyJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lU2hhZG93LFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZVNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5U2hhZG93LFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3ggU2hhZG93IENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNoYWRvdyNzZXR0aW5nLXRoZS1zaGFkb3ctY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NoYWRvdy1jb2xvcic6IFt7IHNoYWRvdzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBCb3ggU2hhZG93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNoYWRvdyNhZGRpbmctYW4taW5zZXQtc2hhZG93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbnNldC1zaGFkb3cnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAnaW5zZXQtc2hhZG93JzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVJbnNldFNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgQm94IFNoYWRvdyBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JveC1zaGFkb3cjc2V0dGluZy10aGUtaW5zZXQtc2hhZG93LWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbnNldC1zaGFkb3ctY29sb3InOiBbeyAnaW5zZXQtc2hhZG93Jzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBSaW5nIFdpZHRoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNoYWRvdyNhZGRpbmctYS1yaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyaW5nLXcnOiBbeyByaW5nOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJpbmcgV2lkdGggSW5zZXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly92My50YWlsd2luZGNzcy5jb20vZG9jcy9yaW5nLXdpZHRoI2luc2V0LXJpbmdzXG4gICAgICAgICAgICAgKiBAZGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvYmxvYi92NC4wLjAvcGFja2FnZXMvdGFpbHdpbmRjc3Mvc3JjL3V0aWxpdGllcy50cyNMNDE1OFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncmluZy13LWluc2V0JzogWydyaW5nLWluc2V0J10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJpbmcgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3gtc2hhZG93I3NldHRpbmctdGhlLXJpbmctY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JpbmctY29sb3InOiBbeyByaW5nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJpbmcgT2Zmc2V0IFdpZHRoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdjMudGFpbHdpbmRjc3MuY29tL2RvY3MvcmluZy1vZmZzZXQtd2lkdGhcbiAgICAgICAgICAgICAqIEBkZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9ibG9iL3Y0LjAuMC9wYWNrYWdlcy90YWlsd2luZGNzcy9zcmMvdXRpbGl0aWVzLnRzI0w0MTU4XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyaW5nLW9mZnNldC13JzogW3sgJ3Jpbmctb2Zmc2V0JzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeUxlbmd0aF0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJpbmcgT2Zmc2V0IENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdjMudGFpbHdpbmRjc3MuY29tL2RvY3MvcmluZy1vZmZzZXQtY29sb3JcbiAgICAgICAgICAgICAqIEBkZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9ibG9iL3Y0LjAuMC9wYWNrYWdlcy90YWlsd2luZGNzcy9zcmMvdXRpbGl0aWVzLnRzI0w0MTU4XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyaW5nLW9mZnNldC1jb2xvcic6IFt7ICdyaW5nLW9mZnNldCc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgUmluZyBXaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JveC1zaGFkb3cjYWRkaW5nLWFuLWluc2V0LXJpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2luc2V0LXJpbmctdyc6IFt7ICdpbnNldC1yaW5nJzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBSaW5nIENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNoYWRvdyNzZXR0aW5nLXRoZS1pbnNldC1yaW5nLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbnNldC1yaW5nLWNvbG9yJzogW3sgJ2luc2V0LXJpbmcnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgU2hhZG93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1zaGFkb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtc2hhZG93JzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ3RleHQtc2hhZG93JzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhlbWVUZXh0U2hhZG93LFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZVNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5U2hhZG93LFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IFNoYWRvdyBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtc2hhZG93I3NldHRpbmctdGhlLXNoYWRvdy1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGV4dC1zaGFkb3ctY29sb3InOiBbeyAndGV4dC1zaGFkb3cnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE9wYWNpdHlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vcGFjaXR5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG9wYWNpdHk6IFt7IG9wYWNpdHk6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1peCBCbGVuZCBNb2RlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWl4LWJsZW5kLW1vZGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21peC1ibGVuZCc6IFt7ICdtaXgtYmxlbmQnOiBbLi4uc2NhbGVCbGVuZE1vZGUoKSwgJ3BsdXMtZGFya2VyJywgJ3BsdXMtbGlnaHRlciddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZ3JvdW5kIEJsZW5kIE1vZGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLWJsZW5kLW1vZGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JnLWJsZW5kJzogW3sgJ2JnLWJsZW5kJzogc2NhbGVCbGVuZE1vZGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBDbGlwXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay1jbGlwXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXNrLWNsaXAnOiBbXG4gICAgICAgICAgICAgICAgeyAnbWFzay1jbGlwJzogWydib3JkZXInLCAncGFkZGluZycsICdjb250ZW50JywgJ2ZpbGwnLCAnc3Ryb2tlJywgJ3ZpZXcnXSB9LFxuICAgICAgICAgICAgICAgICdtYXNrLW5vLWNsaXAnLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBDb21wb3NpdGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXNrLWNvbXBvc2l0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay1jb21wb3NpdGUnOiBbeyBtYXNrOiBbJ2FkZCcsICdzdWJ0cmFjdCcsICdpbnRlcnNlY3QnLCAnZXhjbHVkZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXNrIEltYWdlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay1pbWFnZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1saW5lYXItcG9zJzogW1xuICAgICAgICAgICAgICAgIHsgJ21hc2stbGluZWFyJzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWxpbmVhci1mcm9tLXBvcyc6IFt7ICdtYXNrLWxpbmVhci1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtbGluZWFyLXRvLXBvcyc6IFt7ICdtYXNrLWxpbmVhci10byc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWxpbmVhci1mcm9tLWNvbG9yJzogW3sgJ21hc2stbGluZWFyLWZyb20nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1saW5lYXItdG8tY29sb3InOiBbeyAnbWFzay1saW5lYXItdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS10LWZyb20tcG9zJzogW3sgJ21hc2stdC1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtdC10by1wb3MnOiBbeyAnbWFzay10LXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtdC1mcm9tLWNvbG9yJzogW3sgJ21hc2stdC1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtdC10by1jb2xvcic6IFt7ICdtYXNrLXQtdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yLWZyb20tcG9zJzogW3sgJ21hc2stci1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2Utci10by1wb3MnOiBbeyAnbWFzay1yLXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2Utci1mcm9tLWNvbG9yJzogW3sgJ21hc2stci1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2Utci10by1jb2xvcic6IFt7ICdtYXNrLXItdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1iLWZyb20tcG9zJzogW3sgJ21hc2stYi1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtYi10by1wb3MnOiBbeyAnbWFzay1iLXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtYi1mcm9tLWNvbG9yJzogW3sgJ21hc2stYi1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtYi10by1jb2xvcic6IFt7ICdtYXNrLWItdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1sLWZyb20tcG9zJzogW3sgJ21hc2stbC1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtbC10by1wb3MnOiBbeyAnbWFzay1sLXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtbC1mcm9tLWNvbG9yJzogW3sgJ21hc2stbC1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtbC10by1jb2xvcic6IFt7ICdtYXNrLWwtdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS14LWZyb20tcG9zJzogW3sgJ21hc2steC1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteC10by1wb3MnOiBbeyAnbWFzay14LXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteC1mcm9tLWNvbG9yJzogW3sgJ21hc2steC1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteC10by1jb2xvcic6IFt7ICdtYXNrLXgtdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS15LWZyb20tcG9zJzogW3sgJ21hc2steS1mcm9tJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteS10by1wb3MnOiBbeyAnbWFzay15LXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteS1mcm9tLWNvbG9yJzogW3sgJ21hc2steS1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteS10by1jb2xvcic6IFt7ICdtYXNrLXktdG8nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yYWRpYWwnOiBbeyAnbWFzay1yYWRpYWwnOiBbaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yYWRpYWwtZnJvbS1wb3MnOiBbeyAnbWFzay1yYWRpYWwtZnJvbSc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXJhZGlhbC10by1wb3MnOiBbeyAnbWFzay1yYWRpYWwtdG8nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yYWRpYWwtZnJvbS1jb2xvcic6IFt7ICdtYXNrLXJhZGlhbC1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtcmFkaWFsLXRvLWNvbG9yJzogW3sgJ21hc2stcmFkaWFsLXRvJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtcmFkaWFsLXNoYXBlJzogW3sgbWFzazogWydjaXJjbGUnLCAnZWxsaXBzZSddIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtcmFkaWFsLXNpemUnOiBbXG4gICAgICAgICAgICAgICAgeyAnbWFzay1yYWRpYWwnOiBbeyBjbG9zZXN0OiBbJ3NpZGUnLCAnY29ybmVyJ10sIGZhcnRoZXN0OiBbJ3NpZGUnLCAnY29ybmVyJ10gfV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yYWRpYWwtcG9zJzogW3sgJ21hc2stcmFkaWFsLWF0Jzogc2NhbGVQb3NpdGlvbldpdGhBcmJpdHJhcnkoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWNvbmljLXBvcyc6IFtcbiAgICAgICAgICAgICAgICB7ICdtYXNrLWNvbmljJzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWNvbmljLWZyb20tcG9zJzogW3sgJ21hc2stY29uaWMtZnJvbSc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWNvbmljLXRvLXBvcyc6IFt7ICdtYXNrLWNvbmljLXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtY29uaWMtZnJvbS1jb2xvcic6IFt7ICdtYXNrLWNvbmljLWZyb20nOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1jb25pYy10by1jb2xvcic6IFt7ICdtYXNrLWNvbmljLXRvJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXNrIE1vZGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXNrLW1vZGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2stbW9kZSc6IFt7IG1hc2s6IFsnYWxwaGEnLCAnbHVtaW5hbmNlJywgJ21hdGNoJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hc2sgT3JpZ2luXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay1vcmlnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2stb3JpZ2luJzogW1xuICAgICAgICAgICAgICAgIHsgJ21hc2stb3JpZ2luJzogWydib3JkZXInLCAncGFkZGluZycsICdjb250ZW50JywgJ2ZpbGwnLCAnc3Ryb2tlJywgJ3ZpZXcnXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBQb3NpdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hc2stcG9zaXRpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2stcG9zaXRpb24nOiBbeyBtYXNrOiBzY2FsZUJnUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBSZXBlYXRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXNrLXJlcGVhdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay1yZXBlYXQnOiBbeyBtYXNrOiBzY2FsZUJnUmVwZWF0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hc2sgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hc2stc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay1zaXplJzogW3sgbWFzazogc2NhbGVCZ1NpemUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBUeXBlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay10eXBlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXNrLXR5cGUnOiBbeyAnbWFzay10eXBlJzogWydhbHBoYScsICdsdW1pbmFuY2UnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBJbWFnZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hc2staW1hZ2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2staW1hZ2UnOiBbeyBtYXNrOiBbJ25vbmUnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gRmlsdGVycyAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZpbHRlclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZpbHRlclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBmaWx0ZXI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGZpbHRlcjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjMuMC4wXG4gICAgICAgICAgICAgICAgICAgICAgICAnJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCbHVyXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmx1clxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBibHVyOiBbeyBibHVyOiBzY2FsZUJsdXIoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQnJpZ2h0bmVzc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JyaWdodG5lc3NcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYnJpZ2h0bmVzczogW3sgYnJpZ2h0bmVzczogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udHJhc3RcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9jb250cmFzdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBjb250cmFzdDogW3sgY29udHJhc3Q6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIERyb3AgU2hhZG93XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZHJvcC1zaGFkb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2Ryb3Atc2hhZG93JzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ2Ryb3Atc2hhZG93JzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wXG4gICAgICAgICAgICAgICAgICAgICAgICAnJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lRHJvcFNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRHJvcCBTaGFkb3cgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9maWx0ZXItZHJvcC1zaGFkb3cjc2V0dGluZy10aGUtc2hhZG93LWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdkcm9wLXNoYWRvdy1jb2xvcic6IFt7ICdkcm9wLXNoYWRvdyc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JheXNjYWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JheXNjYWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGdyYXlzY2FsZTogW3sgZ3JheXNjYWxlOiBbJycsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSHVlIFJvdGF0ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2h1ZS1yb3RhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2h1ZS1yb3RhdGUnOiBbeyAnaHVlLXJvdGF0ZSc6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEludmVydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ludmVydFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBpbnZlcnQ6IFt7IGludmVydDogWycnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNhdHVyYXRlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2F0dXJhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc2F0dXJhdGU6IFt7IHNhdHVyYXRlOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTZXBpYVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3NlcGlhXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHNlcGlhOiBbeyBzZXBpYTogWycnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tkcm9wIEZpbHRlclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLWZpbHRlclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3AtZmlsdGVyJzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ2JhY2tkcm9wLWZpbHRlcic6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHYzLjAuMFxuICAgICAgICAgICAgICAgICAgICAgICAgJycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgQmx1clxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLWJsdXJcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JhY2tkcm9wLWJsdXInOiBbeyAnYmFja2Ryb3AtYmx1cic6IHNjYWxlQmx1cigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBCcmlnaHRuZXNzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2Ryb3AtYnJpZ2h0bmVzc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3AtYnJpZ2h0bmVzcyc6IFtcbiAgICAgICAgICAgICAgICB7ICdiYWNrZHJvcC1icmlnaHRuZXNzJzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgQ29udHJhc3RcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZHJvcC1jb250cmFzdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3AtY29udHJhc3QnOiBbXG4gICAgICAgICAgICAgICAgeyAnYmFja2Ryb3AtY29udHJhc3QnOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBHcmF5c2NhbGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZHJvcC1ncmF5c2NhbGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JhY2tkcm9wLWdyYXlzY2FsZSc6IFtcbiAgICAgICAgICAgICAgICB7ICdiYWNrZHJvcC1ncmF5c2NhbGUnOiBbJycsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgSHVlIFJvdGF0ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLWh1ZS1yb3RhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JhY2tkcm9wLWh1ZS1yb3RhdGUnOiBbXG4gICAgICAgICAgICAgICAgeyAnYmFja2Ryb3AtaHVlLXJvdGF0ZSc6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tkcm9wIEludmVydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLWludmVydFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3AtaW52ZXJ0JzogW1xuICAgICAgICAgICAgICAgIHsgJ2JhY2tkcm9wLWludmVydCc6IFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBPcGFjaXR5XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2Ryb3Atb3BhY2l0eVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3Atb3BhY2l0eSc6IFtcbiAgICAgICAgICAgICAgICB7ICdiYWNrZHJvcC1vcGFjaXR5JzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgU2F0dXJhdGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZHJvcC1zYXR1cmF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3Atc2F0dXJhdGUnOiBbXG4gICAgICAgICAgICAgICAgeyAnYmFja2Ryb3Atc2F0dXJhdGUnOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBTZXBpYVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLXNlcGlhXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiYWNrZHJvcC1zZXBpYSc6IFtcbiAgICAgICAgICAgICAgICB7ICdiYWNrZHJvcC1zZXBpYSc6IFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIFRhYmxlcyAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbGxhcHNlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbGxhcHNlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sbGFwc2UnOiBbeyBib3JkZXI6IFsnY29sbGFwc2UnLCAnc2VwYXJhdGUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFNwYWNpbmdcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItc3BhY2luZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXNwYWNpbmcnOiBbeyAnYm9yZGVyLXNwYWNpbmcnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgU3BhY2luZyBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXNwYWNpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1zcGFjaW5nLXgnOiBbeyAnYm9yZGVyLXNwYWNpbmcteCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBTcGFjaW5nIFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItc3BhY2luZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXNwYWNpbmcteSc6IFt7ICdib3JkZXItc3BhY2luZy15Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGFibGUgTGF5b3V0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGFibGUtbGF5b3V0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0YWJsZS1sYXlvdXQnOiBbeyB0YWJsZTogWydhdXRvJywgJ2ZpeGVkJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENhcHRpb24gU2lkZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2NhcHRpb24tc2lkZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBjYXB0aW9uOiBbeyBjYXB0aW9uOiBbJ3RvcCcsICdib3R0b20nXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gVHJhbnNpdGlvbnMgYW5kIEFuaW1hdGlvbiAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zaXRpb24gUHJvcGVydHlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2l0aW9uLXByb3BlcnR5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHRyYW5zaXRpb246IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICcnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2FsbCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnY29sb3JzJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdvcGFjaXR5JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdzaGFkb3cnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3RyYW5zZm9ybScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNpdGlvbiBCZWhhdmlvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zaXRpb24tYmVoYXZpb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RyYW5zaXRpb24tYmVoYXZpb3InOiBbeyB0cmFuc2l0aW9uOiBbJ25vcm1hbCcsICdkaXNjcmV0ZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2l0aW9uIER1cmF0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNpdGlvbi1kdXJhdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBkdXJhdGlvbjogW3sgZHVyYXRpb246IFtpc051bWJlciwgJ2luaXRpYWwnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNpdGlvbiBUaW1pbmcgRnVuY3Rpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBlYXNlOiBbXG4gICAgICAgICAgICAgICAgeyBlYXNlOiBbJ2xpbmVhcicsICdpbml0aWFsJywgdGhlbWVFYXNlLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNpdGlvbiBEZWxheVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zaXRpb24tZGVsYXlcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZGVsYXk6IFt7IGRlbGF5OiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBBbmltYXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9hbmltYXRpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYW5pbWF0ZTogW3sgYW5pbWF0ZTogWydub25lJywgdGhlbWVBbmltYXRlLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gVHJhbnNmb3JtcyAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tmYWNlIFZpc2liaWxpdHlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZmFjZS12aXNpYmlsaXR5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGJhY2tmYWNlOiBbeyBiYWNrZmFjZTogWydoaWRkZW4nLCAndmlzaWJsZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQZXJzcGVjdGl2ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BlcnNwZWN0aXZlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHBlcnNwZWN0aXZlOiBbXG4gICAgICAgICAgICAgICAgeyBwZXJzcGVjdGl2ZTogW3RoZW1lUGVyc3BlY3RpdmUsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQZXJzcGVjdGl2ZSBPcmlnaW5cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wZXJzcGVjdGl2ZS1vcmlnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3BlcnNwZWN0aXZlLW9yaWdpbic6IFt7ICdwZXJzcGVjdGl2ZS1vcmlnaW4nOiBzY2FsZVBvc2l0aW9uV2l0aEFyYml0cmFyeSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBSb3RhdGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9yb3RhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcm90YXRlOiBbeyByb3RhdGU6IHNjYWxlUm90YXRlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJvdGF0ZSBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvcm90YXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3RhdGUteCc6IFt7ICdyb3RhdGUteCc6IHNjYWxlUm90YXRlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJvdGF0ZSBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvcm90YXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3RhdGUteSc6IFt7ICdyb3RhdGUteSc6IHNjYWxlUm90YXRlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJvdGF0ZSBaXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvcm90YXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3RhdGUteic6IFt7ICdyb3RhdGUteic6IHNjYWxlUm90YXRlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjYWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2NhbGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc2NhbGU6IFt7IHNjYWxlOiBzY2FsZVNjYWxlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjYWxlIFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY2FsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2NhbGUteCc6IFt7ICdzY2FsZS14Jzogc2NhbGVTY2FsZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY2FsZSBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2NhbGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NjYWxlLXknOiBbeyAnc2NhbGUteSc6IHNjYWxlU2NhbGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2NhbGUgWlxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3NjYWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY2FsZS16JzogW3sgJ3NjYWxlLXonOiBzY2FsZVNjYWxlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjYWxlIDNEXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2NhbGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NjYWxlLTNkJzogWydzY2FsZS0zZCddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTa2V3XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2tld1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBza2V3OiBbeyBza2V3OiBzY2FsZVNrZXcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2tldyBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2tld1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2tldy14JzogW3sgJ3NrZXcteCc6IHNjYWxlU2tldygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTa2V3IFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9za2V3XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdza2V3LXknOiBbeyAnc2tldy15Jzogc2NhbGVTa2V3KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zZm9ybVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zZm9ybVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB0cmFuc2Zvcm06IFtcbiAgICAgICAgICAgICAgICB7IHRyYW5zZm9ybTogW2lzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWUsICcnLCAnbm9uZScsICdncHUnLCAnY3B1J10gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zZm9ybSBPcmlnaW5cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2Zvcm0tb3JpZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0cmFuc2Zvcm0tb3JpZ2luJzogW3sgb3JpZ2luOiBzY2FsZVBvc2l0aW9uV2l0aEFyYml0cmFyeSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2Zvcm0gU3R5bGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2Zvcm0tc3R5bGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RyYW5zZm9ybS1zdHlsZSc6IFt7IHRyYW5zZm9ybTogWyczZCcsICdmbGF0J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zZm9ybSBCb3hcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzEzMjQ4XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0cmFuc2Zvcm0tYm94JzogW3sgdHJhbnNmb3JtOiBbJ2NvbnRlbnQnLCAnYm9yZGVyJywgJ2ZpbGwnLCAnc3Ryb2tlJywgJ3ZpZXcnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNsYXRlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNsYXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHRyYW5zbGF0ZTogW3sgdHJhbnNsYXRlOiBzY2FsZVRyYW5zbGF0ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2xhdGUgWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zbGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndHJhbnNsYXRlLXgnOiBbeyAndHJhbnNsYXRlLXgnOiBzY2FsZVRyYW5zbGF0ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2xhdGUgWVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zbGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndHJhbnNsYXRlLXknOiBbeyAndHJhbnNsYXRlLXknOiBzY2FsZVRyYW5zbGF0ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2xhdGUgWlxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zbGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndHJhbnNsYXRlLXonOiBbeyAndHJhbnNsYXRlLXonOiBzY2FsZVRyYW5zbGF0ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2xhdGUgTm9uZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zbGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndHJhbnNsYXRlLW5vbmUnOiBbJ3RyYW5zbGF0ZS1ub25lJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zbGF0ZSAzRFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTMyNDhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RyYW5zbGF0ZS0zZCc6IFsndHJhbnNsYXRlLTNkJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFpvb21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy96b29tXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHpvb206IFt7IHpvb206IFtpc0ludGVnZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBJbnRlcmFjdGl2aXR5IC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQWNjZW50IENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYWNjZW50LWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGFjY2VudDogW3sgYWNjZW50OiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEFwcGVhcmFuY2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9hcHBlYXJhbmNlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGFwcGVhcmFuY2U6IFt7IGFwcGVhcmFuY2U6IFsnbm9uZScsICdhdXRvJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENhcmV0IENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvanVzdC1pbi10aW1lLW1vZGUjY2FyZXQtY29sb3ItdXRpbGl0aWVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdjYXJldC1jb2xvcic6IFt7IGNhcmV0OiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbG9yIFNjaGVtZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2NvbG9yLXNjaGVtZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29sb3Itc2NoZW1lJzogW1xuICAgICAgICAgICAgICAgIHsgc2NoZW1lOiBbJ25vcm1hbCcsICdkYXJrJywgJ2xpZ2h0JywgJ2xpZ2h0LWRhcmsnLCAnb25seS1kYXJrJywgJ29ubHktbGlnaHQnXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ3Vyc29yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvY3Vyc29yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGN1cnNvcjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgY3Vyc29yOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnZGVmYXVsdCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAncG9pbnRlcicsXG4gICAgICAgICAgICAgICAgICAgICAgICAnd2FpdCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAndGV4dCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbW92ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnaGVscCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm90LWFsbG93ZWQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2NvbnRleHQtbWVudScsXG4gICAgICAgICAgICAgICAgICAgICAgICAncHJvZ3Jlc3MnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2NlbGwnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2Nyb3NzaGFpcicsXG4gICAgICAgICAgICAgICAgICAgICAgICAndmVydGljYWwtdGV4dCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnYWxpYXMnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2NvcHknLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vLWRyb3AnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2dyYWInLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2dyYWJiaW5nJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdhbGwtc2Nyb2xsJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdjb2wtcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdyb3ctcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICduLXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnZS1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3MtcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd3LXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbmUtcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdudy1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3NlLXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc3ctcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdldy1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25zLXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbmVzdy1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ253c2UtcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd6b29tLWluJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd6b29tLW91dCcsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmllbGQgU2l6aW5nXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmllbGQtc2l6aW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmaWVsZC1zaXppbmcnOiBbeyAnZmllbGQtc2l6aW5nJzogWydmaXhlZCcsICdjb250ZW50J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBvaW50ZXIgRXZlbnRzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcG9pbnRlci1ldmVudHNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3BvaW50ZXItZXZlbnRzJzogW3sgJ3BvaW50ZXItZXZlbnRzJzogWydhdXRvJywgJ25vbmUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUmVzaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcmVzaXplXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHJlc2l6ZTogW3sgcmVzaXplOiBbJ25vbmUnLCAnJywgJ3knLCAneCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgQmVoYXZpb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtYmVoYXZpb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1iZWhhdmlvcic6IFt7IHNjcm9sbDogWydhdXRvJywgJ3Ntb290aCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGxiYXIgVGh1bWIgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGxiYXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbGJhci10aHVtYi1jb2xvcic6IFt7ICdzY3JvbGxiYXItdGh1bWInOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbGJhciBUcmFjayBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbGJhci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsYmFyLXRyYWNrLWNvbG9yJzogW3sgJ3Njcm9sbGJhci10cmFjayc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsYmFyIEd1dHRlclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbGJhci1ndXR0ZXJcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbGJhci1ndXR0ZXInOiBbeyAnc2Nyb2xsYmFyLWd1dHRlcic6IFsnYXV0bycsICdzdGFibGUnLCAnYm90aCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGxiYXIgV2lkdGhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGxiYXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbGJhci13JzogW3sgc2Nyb2xsYmFyOiBbJ2F1dG8nLCAndGhpbicsICdub25lJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW5cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbSc6IFt7ICdzY3JvbGwtbSc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gSW5saW5lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW14JzogW3sgJ3Njcm9sbC1teCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gQmxvY2tcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbXknOiBbeyAnc2Nyb2xsLW15Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBJbmxpbmUgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbXMnOiBbeyAnc2Nyb2xsLW1zJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBJbmxpbmUgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW1lJzogW3sgJ3Njcm9sbC1tZSc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gQmxvY2sgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbWJzJzogW3sgJ3Njcm9sbC1tYnMnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgTWFyZ2luIEJsb2NrIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1tYmUnOiBbeyAnc2Nyb2xsLW1iZSc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW10JzogW3sgJ3Njcm9sbC1tdCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbXInOiBbeyAnc2Nyb2xsLW1yJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBCb3R0b21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbWInOiBbeyAnc2Nyb2xsLW1iJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW1sJzogW3sgJ3Njcm9sbC1tbCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBQYWRkaW5nXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wJzogW3sgJ3Njcm9sbC1wJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgSW5saW5lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1weCc6IFt7ICdzY3JvbGwtcHgnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBCbG9ja1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcHknOiBbeyAnc2Nyb2xsLXB5Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgSW5saW5lIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wcyc6IFt7ICdzY3JvbGwtcHMnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBJbmxpbmUgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wZSc6IFt7ICdzY3JvbGwtcGUnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBCbG9jayBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcGJzJzogW3sgJ3Njcm9sbC1wYnMnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBCbG9jayBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLXBiZSc6IFt7ICdzY3JvbGwtcGJlJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgVG9wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wdCc6IFt7ICdzY3JvbGwtcHQnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBSaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcHInOiBbeyAnc2Nyb2xsLXByJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgQm90dG9tXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wYic6IFt7ICdzY3JvbGwtcGInOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZyBMZWZ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wbCc6IFt7ICdzY3JvbGwtcGwnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgU25hcCBBbGlnblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1zbmFwLWFsaWduXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzbmFwLWFsaWduJzogW3sgc25hcDogWydzdGFydCcsICdlbmQnLCAnY2VudGVyJywgJ2FsaWduLW5vbmUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFNuYXAgU3RvcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1zbmFwLXN0b3BcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NuYXAtc3RvcCc6IFt7IHNuYXA6IFsnbm9ybWFsJywgJ2Fsd2F5cyddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgU25hcCBUeXBlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXNuYXAtdHlwZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc25hcC10eXBlJzogW3sgc25hcDogWydub25lJywgJ3gnLCAneScsICdib3RoJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBTbmFwIFR5cGUgU3RyaWN0bmVzc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1zbmFwLXR5cGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NuYXAtc3RyaWN0bmVzcyc6IFt7IHNuYXA6IFsnbWFuZGF0b3J5JywgJ3Byb3hpbWl0eSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUb3VjaCBBY3Rpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3VjaC1hY3Rpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgdG91Y2g6IFt7IHRvdWNoOiBbJ2F1dG8nLCAnbm9uZScsICdtYW5pcHVsYXRpb24nXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVG91Y2ggQWN0aW9uIFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3VjaC1hY3Rpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RvdWNoLXgnOiBbeyAndG91Y2gtcGFuJzogWyd4JywgJ2xlZnQnLCAncmlnaHQnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVG91Y2ggQWN0aW9uIFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3VjaC1hY3Rpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RvdWNoLXknOiBbeyAndG91Y2gtcGFuJzogWyd5JywgJ3VwJywgJ2Rvd24nXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVG91Y2ggQWN0aW9uIFBpbmNoIFpvb21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3VjaC1hY3Rpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RvdWNoLXB6JzogWyd0b3VjaC1waW5jaC16b29tJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFVzZXIgU2VsZWN0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdXNlci1zZWxlY3RcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc2VsZWN0OiBbeyBzZWxlY3Q6IFsnbm9uZScsICd0ZXh0JywgJ2FsbCcsICdhdXRvJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFdpbGwgQ2hhbmdlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvd2lsbC1jaGFuZ2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3dpbGwtY2hhbmdlJzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ3dpbGwtY2hhbmdlJzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJ2F1dG8nLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3Njcm9sbCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnY29udGVudHMnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3RyYW5zZm9ybScsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBTVkcgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZpbGxcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9maWxsXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGZpbGw6IFt7IGZpbGw6IFsnbm9uZScsIC4uLnNjYWxlQ29sb3IoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFN0cm9rZSBXaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3N0cm9rZS13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc3Ryb2tlLXcnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBzdHJva2U6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzTnVtYmVyLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZUxlbmd0aCxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5TGVuZ3RoLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlOdW1iZXIsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFN0cm9rZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3N0cm9rZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBzdHJva2U6IFt7IHN0cm9rZTogWydub25lJywgLi4uc2NhbGVDb2xvcigpXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gQWNjZXNzaWJpbGl0eSAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvcmNlZCBDb2xvciBBZGp1c3RcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb3JjZWQtY29sb3ItYWRqdXN0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmb3JjZWQtY29sb3ItYWRqdXN0JzogW3sgJ2ZvcmNlZC1jb2xvci1hZGp1c3QnOiBbJ2F1dG8nLCAnbm9uZSddIH1dLFxuICAgICAgICB9LFxuICAgICAgICBjb25mbGljdGluZ0NsYXNzR3JvdXBzOiB7XG4gICAgICAgICAgICAnY29udGFpbmVyLW5hbWVkJzogWydjb250YWluZXItdHlwZSddLFxuICAgICAgICAgICAgb3ZlcmZsb3c6IFsnb3ZlcmZsb3cteCcsICdvdmVyZmxvdy15J10sXG4gICAgICAgICAgICBvdmVyc2Nyb2xsOiBbJ292ZXJzY3JvbGwteCcsICdvdmVyc2Nyb2xsLXknXSxcbiAgICAgICAgICAgIGluc2V0OiBbXG4gICAgICAgICAgICAgICAgJ2luc2V0LXgnLFxuICAgICAgICAgICAgICAgICdpbnNldC15JyxcbiAgICAgICAgICAgICAgICAnaW5zZXQtYnMnLFxuICAgICAgICAgICAgICAgICdpbnNldC1iZScsXG4gICAgICAgICAgICAgICAgJ3N0YXJ0JyxcbiAgICAgICAgICAgICAgICAnZW5kJyxcbiAgICAgICAgICAgICAgICAndG9wJyxcbiAgICAgICAgICAgICAgICAncmlnaHQnLFxuICAgICAgICAgICAgICAgICdib3R0b20nLFxuICAgICAgICAgICAgICAgICdsZWZ0JyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnaW5zZXQteCc6IFsnc3RhcnQnLCAnZW5kJywgJ3JpZ2h0JywgJ2xlZnQnXSxcbiAgICAgICAgICAgICdpbnNldC15JzogWydpbnNldC1icycsICdpbnNldC1iZScsICd0b3AnLCAnYm90dG9tJ10sXG4gICAgICAgICAgICBmbGV4OiBbJ2Jhc2lzJywgJ2dyb3cnLCAnc2hyaW5rJ10sXG4gICAgICAgICAgICBnYXA6IFsnZ2FwLXgnLCAnZ2FwLXknXSxcbiAgICAgICAgICAgICdwbGFjZS1jb250ZW50JzogWydhbGlnbi1jb250ZW50JywgJ2p1c3RpZnktY29udGVudCddLFxuICAgICAgICAgICAgJ3BsYWNlLWl0ZW1zJzogWydhbGlnbi1pdGVtcycsICdqdXN0aWZ5LWl0ZW1zJ10sXG4gICAgICAgICAgICAncGxhY2Utc2VsZic6IFsnYWxpZ24tc2VsZicsICdqdXN0aWZ5LXNlbGYnXSxcbiAgICAgICAgICAgIHA6IFsncHgnLCAncHknLCAncHMnLCAncGUnLCAncGJzJywgJ3BiZScsICdwdCcsICdwcicsICdwYicsICdwbCddLFxuICAgICAgICAgICAgcHg6IFsncHMnLCAncGUnLCAncHInLCAncGwnXSxcbiAgICAgICAgICAgIHB5OiBbJ3BicycsICdwYmUnLCAncHQnLCAncGInXSxcbiAgICAgICAgICAgIG06IFsnbXgnLCAnbXknLCAnbXMnLCAnbWUnLCAnbWJzJywgJ21iZScsICdtdCcsICdtcicsICdtYicsICdtbCddLFxuICAgICAgICAgICAgbXg6IFsnbXMnLCAnbWUnLCAnbXInLCAnbWwnXSxcbiAgICAgICAgICAgIG15OiBbJ21icycsICdtYmUnLCAnbXQnLCAnbWInXSxcbiAgICAgICAgICAgIHNpemU6IFsndycsICdoJ10sXG4gICAgICAgICAgICAvLyBLZXB0IGZvciBjb21wYXRpYmlsaXR5IGFsdGhvdWdoIFRhaWx3aW5kIENTUyB2NCBkb2Vzbid0IG5lZWQgaXQ6IGZvbnQgc2l6ZXMgd2l0aG91dCBhIGxpbmUtaGVpZ2h0IG1vZGlmaWVyIGRvbid0IG92ZXJyaWRlIGFuIGVhcmxpZXIgYGxlYWRpbmctKmAgY2xhc3MgKHNlZSBgY29uZmxpY3RpbmdDbGFzc0dyb3VwTW9kaWZpZXJzYCBiZWxvdykuIFJlbW92aW5nIGl0IGluIHYzLjcuMSBjaGFuZ2VkIG1lcmdlIHJlc3VsdHMgdGhhdCBwcm9qZWN0cyByZWxpZWQgb24sIHNvIGl0IHdhcyByZXN0b3JlZCBhbmQgc3RheXMgdW50aWwgdGhlIG5leHQgbWFqb3IgdmVyc2lvbi4gT3ZlcnJpZGluZyBpdCB3aXRoIGFuIGVtcHR5IGFycmF5IG9wdHMgaW50byB0aGUgVGFpbHdpbmQgQ1NTIHY0IGJlaGF2aW9yLCBzZWUgdGhlIGNvbmZpZ3VyYXRpb24gZG9jcy5cbiAgICAgICAgICAgICdmb250LXNpemUnOiBbJ2xlYWRpbmcnXSxcbiAgICAgICAgICAgICdmdm4tbm9ybWFsJzogW1xuICAgICAgICAgICAgICAgICdmdm4tb3JkaW5hbCcsXG4gICAgICAgICAgICAgICAgJ2Z2bi1zbGFzaGVkLXplcm8nLFxuICAgICAgICAgICAgICAgICdmdm4tZmlndXJlJyxcbiAgICAgICAgICAgICAgICAnZnZuLXNwYWNpbmcnLFxuICAgICAgICAgICAgICAgICdmdm4tZnJhY3Rpb24nLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdmdm4tb3JkaW5hbCc6IFsnZnZuLW5vcm1hbCddLFxuICAgICAgICAgICAgJ2Z2bi1zbGFzaGVkLXplcm8nOiBbJ2Z2bi1ub3JtYWwnXSxcbiAgICAgICAgICAgICdmdm4tZmlndXJlJzogWydmdm4tbm9ybWFsJ10sXG4gICAgICAgICAgICAnZnZuLXNwYWNpbmcnOiBbJ2Z2bi1ub3JtYWwnXSxcbiAgICAgICAgICAgICdmdm4tZnJhY3Rpb24nOiBbJ2Z2bi1ub3JtYWwnXSxcbiAgICAgICAgICAgICdsaW5lLWNsYW1wJzogWydkaXNwbGF5JywgJ292ZXJmbG93J10sXG4gICAgICAgICAgICAvLyBUYWlsd2luZCBlbWl0cyBgdHJ1bmNhdGVgIGJlZm9yZSB0aGUgYG92ZXJmbG93YCwgYHRleHQtb3ZlcmZsb3dgIGFuZCBgd2hpdGVzcGFjZWAgdXRpbGl0aWVzLCBzbyBrZWVwaW5nIGFuIGVhcmxpZXIgYG92ZXJmbG93LXgtYXV0b2Agb3IgYHdoaXRlc3BhY2Utbm9ybWFsYCB1bmRvZXMgcGFydCBvZiBpdC4gQSBsYXRlciBvbmUgaXMgbWVhbnQgdG8gb3ZlcnJpZGUganVzdCBpdHMgb3duIHByb3BlcnR5LlxuICAgICAgICAgICAgdHJ1bmNhdGU6IFsndGV4dC1vdmVyZmxvdycsICdvdmVyZmxvdycsICdvdmVyZmxvdy14JywgJ292ZXJmbG93LXknLCAnd2hpdGVzcGFjZSddLFxuICAgICAgICAgICAgLy8gVGFpbHdpbmQgZW1pdHMgdGhlc2UgdXRpbGl0aWVzIGFmdGVyIGBzci1vbmx5YCwgc28ga2VlcGluZyBhbiBlYXJsaWVyIGByZWxhdGl2ZWAgb3IgYHAtNGAgdW5kb2VzIHRoZSBoaWRlLiBSZW1vdmluZyB0aGVtIGlzIHNhZmUgYmVjYXVzZSBgbm90LXNyLW9ubHlgIHJlc2V0cyB0aGUgc2FtZSBwcm9wZXJ0aWVzIHdoZW4gdGhlIGVsZW1lbnQgaXMgcmV2ZWFsZWQuXG4gICAgICAgICAgICAvLyBCb3JkZXIgd2lkdGggYW5kIG1pbi9tYXggc2l6ZXMgc3RheSBpbmRlcGVuZGVudCBiZWNhdXNlIGBub3Qtc3Itb25seWAgZG9lc24ndCByZXNldCB0aGVtLCBzbyB0aGV5IHN0aWxsIGFwcGx5IG9uY2UgdGhlIGVsZW1lbnQgaXMgcmV2ZWFsZWQuIFdoaWxlIGhpZGRlbiB0aGV5IGRvbid0IHVuZG8gdGhlIGhpZGU6IHRoZSBlbGVtZW50IGlzIGFic29sdXRlbHkgcG9zaXRpb25lZCBhbmQgY2xpcHBlZCBhd2F5LlxuICAgICAgICAgICAgLy8gYG5vdC1zci1vbmx5YCBvbmx5IGNvbmZsaWN0cyB3aXRoIGBzci1vbmx5YDogVGFpbHdpbmQgZW1pdHMgdGhlc2UgdXRpbGl0aWVzIGFmdGVyIGl0IHRvbywgc28gYW4gZWFybGllciBgcmVsYXRpdmVgIG9yIGBwLTRgIGlzIG1lYW50IHRvIGFwcGx5IG9uY2UgdGhlIGVsZW1lbnQgaXMgdmlzaWJsZS5cbiAgICAgICAgICAgIHNyOiBbXG4gICAgICAgICAgICAgICAgJ25vdC1zcicsXG4gICAgICAgICAgICAgICAgJ3Bvc2l0aW9uJyxcbiAgICAgICAgICAgICAgICAnc2l6ZScsXG4gICAgICAgICAgICAgICAgJ3cnLFxuICAgICAgICAgICAgICAgICdoJyxcbiAgICAgICAgICAgICAgICAncCcsXG4gICAgICAgICAgICAgICAgJ3B4JyxcbiAgICAgICAgICAgICAgICAncHknLFxuICAgICAgICAgICAgICAgICdwcycsXG4gICAgICAgICAgICAgICAgJ3BlJyxcbiAgICAgICAgICAgICAgICAncGJzJyxcbiAgICAgICAgICAgICAgICAncGJlJyxcbiAgICAgICAgICAgICAgICAncHQnLFxuICAgICAgICAgICAgICAgICdwcicsXG4gICAgICAgICAgICAgICAgJ3BiJyxcbiAgICAgICAgICAgICAgICAncGwnLFxuICAgICAgICAgICAgICAgICdtJyxcbiAgICAgICAgICAgICAgICAnbXgnLFxuICAgICAgICAgICAgICAgICdteScsXG4gICAgICAgICAgICAgICAgJ21zJyxcbiAgICAgICAgICAgICAgICAnbWUnLFxuICAgICAgICAgICAgICAgICdtYnMnLFxuICAgICAgICAgICAgICAgICdtYmUnLFxuICAgICAgICAgICAgICAgICdtdCcsXG4gICAgICAgICAgICAgICAgJ21yJyxcbiAgICAgICAgICAgICAgICAnbWInLFxuICAgICAgICAgICAgICAgICdtbCcsXG4gICAgICAgICAgICAgICAgJ292ZXJmbG93JyxcbiAgICAgICAgICAgICAgICAnb3ZlcmZsb3cteCcsXG4gICAgICAgICAgICAgICAgJ292ZXJmbG93LXknLFxuICAgICAgICAgICAgICAgICd3aGl0ZXNwYWNlJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnbm90LXNyJzogWydzciddLFxuICAgICAgICAgICAgcm91bmRlZDogW1xuICAgICAgICAgICAgICAgICdyb3VuZGVkLXMnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLWUnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLXQnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLXInLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLWInLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLWwnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLXNzJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC1zZScsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtZWUnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLWVzJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC10bCcsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtdHInLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLWJyJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC1ibCcsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ3JvdW5kZWQtcyc6IFsncm91bmRlZC1zcycsICdyb3VuZGVkLWVzJ10sXG4gICAgICAgICAgICAncm91bmRlZC1lJzogWydyb3VuZGVkLXNlJywgJ3JvdW5kZWQtZWUnXSxcbiAgICAgICAgICAgICdyb3VuZGVkLXQnOiBbJ3JvdW5kZWQtdGwnLCAncm91bmRlZC10ciddLFxuICAgICAgICAgICAgJ3JvdW5kZWQtcic6IFsncm91bmRlZC10cicsICdyb3VuZGVkLWJyJ10sXG4gICAgICAgICAgICAncm91bmRlZC1iJzogWydyb3VuZGVkLWJyJywgJ3JvdW5kZWQtYmwnXSxcbiAgICAgICAgICAgICdyb3VuZGVkLWwnOiBbJ3JvdW5kZWQtdGwnLCAncm91bmRlZC1ibCddLFxuICAgICAgICAgICAgJ2JvcmRlci1zcGFjaW5nJzogWydib3JkZXItc3BhY2luZy14JywgJ2JvcmRlci1zcGFjaW5nLXknXSxcbiAgICAgICAgICAgICdib3JkZXItdyc6IFtcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXcteCcsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci13LXknLFxuICAgICAgICAgICAgICAgICdib3JkZXItdy1zJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXctZScsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci13LWJzJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXctYmUnLFxuICAgICAgICAgICAgICAgICdib3JkZXItdy10JyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXctcicsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci13LWInLFxuICAgICAgICAgICAgICAgICdib3JkZXItdy1sJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnYm9yZGVyLXcteCc6IFsnYm9yZGVyLXctcycsICdib3JkZXItdy1lJywgJ2JvcmRlci13LXInLCAnYm9yZGVyLXctbCddLFxuICAgICAgICAgICAgJ2JvcmRlci13LXknOiBbJ2JvcmRlci13LWJzJywgJ2JvcmRlci13LWJlJywgJ2JvcmRlci13LXQnLCAnYm9yZGVyLXctYiddLFxuICAgICAgICAgICAgJ2JvcmRlci1jb2xvcic6IFtcbiAgICAgICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXgnLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3IteScsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1zJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLWNvbG9yLWUnLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3ItYnMnLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3ItYmUnLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3ItdCcsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1yJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLWNvbG9yLWInLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3ItbCcsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci14JzogWydib3JkZXItY29sb3ItcycsICdib3JkZXItY29sb3ItZScsICdib3JkZXItY29sb3ItcicsICdib3JkZXItY29sb3ItbCddLFxuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci15JzogWydib3JkZXItY29sb3ItYnMnLCAnYm9yZGVyLWNvbG9yLWJlJywgJ2JvcmRlci1jb2xvci10JywgJ2JvcmRlci1jb2xvci1iJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS14LWZyb20tcG9zJzogWydtYXNrLWltYWdlLXItZnJvbS1wb3MnLCAnbWFzay1pbWFnZS1sLWZyb20tcG9zJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS14LXRvLXBvcyc6IFsnbWFzay1pbWFnZS1yLXRvLXBvcycsICdtYXNrLWltYWdlLWwtdG8tcG9zJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS14LWZyb20tY29sb3InOiBbJ21hc2staW1hZ2Utci1mcm9tLWNvbG9yJywgJ21hc2staW1hZ2UtbC1mcm9tLWNvbG9yJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS14LXRvLWNvbG9yJzogWydtYXNrLWltYWdlLXItdG8tY29sb3InLCAnbWFzay1pbWFnZS1sLXRvLWNvbG9yJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS15LWZyb20tcG9zJzogWydtYXNrLWltYWdlLXQtZnJvbS1wb3MnLCAnbWFzay1pbWFnZS1iLWZyb20tcG9zJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS15LXRvLXBvcyc6IFsnbWFzay1pbWFnZS10LXRvLXBvcycsICdtYXNrLWltYWdlLWItdG8tcG9zJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS15LWZyb20tY29sb3InOiBbJ21hc2staW1hZ2UtdC1mcm9tLWNvbG9yJywgJ21hc2staW1hZ2UtYi1mcm9tLWNvbG9yJ10sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS15LXRvLWNvbG9yJzogWydtYXNrLWltYWdlLXQtdG8tY29sb3InLCAnbWFzay1pbWFnZS1iLXRvLWNvbG9yJ10sXG4gICAgICAgICAgICB0cmFuc2xhdGU6IFsndHJhbnNsYXRlLXgnLCAndHJhbnNsYXRlLXknLCAndHJhbnNsYXRlLW5vbmUnXSxcbiAgICAgICAgICAgICd0cmFuc2xhdGUtbm9uZSc6IFtcbiAgICAgICAgICAgICAgICAndHJhbnNsYXRlJyxcbiAgICAgICAgICAgICAgICAndHJhbnNsYXRlLXgnLFxuICAgICAgICAgICAgICAgICd0cmFuc2xhdGUteScsXG4gICAgICAgICAgICAgICAgJ3RyYW5zbGF0ZS16JyxcbiAgICAgICAgICAgICAgICAndHJhbnNsYXRlLTNkJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAndHJhbnNsYXRlLXgnOiBbJ3RyYW5zbGF0ZS1ub25lJ10sXG4gICAgICAgICAgICAndHJhbnNsYXRlLXknOiBbJ3RyYW5zbGF0ZS1ub25lJ10sXG4gICAgICAgICAgICAndHJhbnNsYXRlLXonOiBbJ3RyYW5zbGF0ZS1ub25lJ10sXG4gICAgICAgICAgICAvLyBgdHJhbnNsYXRlLTNkYCBvbmx5IHN3aXRjaGVzIHRoZSBgdHJhbnNsYXRlYCBwcm9wZXJ0eSB0byBhbGwgdGhyZWUgYXhpcyB2YXJpYWJsZXMsIHNvIGl0IGNvbXBvc2VzIHdpdGggdGhlIGF4aXMgdXRpbGl0aWVzIGxpa2UgYHNjYWxlLTNkYCBkb2VzIHdpdGggdGhlIHNjYWxlIG9uZXMuIE9ubHkgYHRyYW5zbGF0ZS1ub25lYCBzZXRzIHRoZSBwcm9wZXJ0eSB0byBzb21ldGhpbmcgZWxzZS5cbiAgICAgICAgICAgICd0cmFuc2xhdGUtM2QnOiBbJ3RyYW5zbGF0ZS1ub25lJ10sXG4gICAgICAgICAgICAnc2Nyb2xsLW0nOiBbXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1teCcsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1teScsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1tcycsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1tZScsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1tYnMnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtbWJlJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW10JyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW1yJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW1iJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW1sJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnc2Nyb2xsLW14JzogWydzY3JvbGwtbXMnLCAnc2Nyb2xsLW1lJywgJ3Njcm9sbC1tcicsICdzY3JvbGwtbWwnXSxcbiAgICAgICAgICAgICdzY3JvbGwtbXknOiBbJ3Njcm9sbC1tYnMnLCAnc2Nyb2xsLW1iZScsICdzY3JvbGwtbXQnLCAnc2Nyb2xsLW1iJ10sXG4gICAgICAgICAgICAnc2Nyb2xsLXAnOiBbXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1weCcsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1weScsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1wcycsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1wZScsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1wYnMnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtcGJlJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXB0JyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXByJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXBiJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXBsJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnc2Nyb2xsLXB4JzogWydzY3JvbGwtcHMnLCAnc2Nyb2xsLXBlJywgJ3Njcm9sbC1wcicsICdzY3JvbGwtcGwnXSxcbiAgICAgICAgICAgICdzY3JvbGwtcHknOiBbJ3Njcm9sbC1wYnMnLCAnc2Nyb2xsLXBiZScsICdzY3JvbGwtcHQnLCAnc2Nyb2xsLXBiJ10sXG4gICAgICAgICAgICBjb250YWluOiBbJ2NvbnRhaW4tc2l6ZScsICdjb250YWluLWxheW91dCcsICdjb250YWluLXBhaW50JywgJ2NvbnRhaW4tc3R5bGUnXSxcbiAgICAgICAgICAgICdjb250YWluLXNpemUnOiBbJ2NvbnRhaW4nXSxcbiAgICAgICAgICAgICdjb250YWluLWxheW91dCc6IFsnY29udGFpbiddLFxuICAgICAgICAgICAgJ2NvbnRhaW4tcGFpbnQnOiBbJ2NvbnRhaW4nXSxcbiAgICAgICAgICAgICdjb250YWluLXN0eWxlJzogWydjb250YWluJ10sXG4gICAgICAgICAgICB0b3VjaDogWyd0b3VjaC14JywgJ3RvdWNoLXknLCAndG91Y2gtcHonXSxcbiAgICAgICAgICAgICd0b3VjaC14JzogWyd0b3VjaCddLFxuICAgICAgICAgICAgJ3RvdWNoLXknOiBbJ3RvdWNoJ10sXG4gICAgICAgICAgICAndG91Y2gtcHonOiBbJ3RvdWNoJ10sXG4gICAgICAgIH0sXG4gICAgICAgIGNvbmZsaWN0aW5nQ2xhc3NHcm91cE1vZGlmaWVyczoge1xuICAgICAgICAgICAgLy8gT25seSBhIGZvbnQgc2l6ZSB3aXRoIGEgbGluZS1oZWlnaHQgbW9kaWZpZXIgbGlrZSBgdGV4dC1sZy83YCBzZXRzIGBsaW5lLWhlaWdodGAgZGlyZWN0bHkuIFdpdGhvdXQgYSBtb2RpZmllciwgZm9udCBzaXplcyBkb24ndCBjb25mbGljdCB3aXRoIGBsZWFkaW5nLSpgIGluIFRhaWx3aW5kIENTUyB2NDogYXJiaXRyYXJ5IG9uZXMgb25seSBzZXQgYGZvbnQtc2l6ZWAsIGFuZCB0aGUgdGhlbWUgb25lcyBzZXQgYGxpbmUtaGVpZ2h0OiB2YXIoLS10dy1sZWFkaW5nLCBcdTIwMjYpYCwgc28gYW4gZWFybGllciBgbGVhZGluZy0qYCBrZWVwcyBhcHBseWluZy4gVGhpcyBlbnRyeSBpcyB3aGF0J3MgbGVmdCB3aGVuIHRoZSBgZm9udC1zaXplYCBjb25mbGljdCBpbiBgY29uZmxpY3RpbmdDbGFzc0dyb3Vwc2AgaXMgcmVtb3ZlZC5cbiAgICAgICAgICAgICdmb250LXNpemUnOiBbJ2xlYWRpbmcnXSxcbiAgICAgICAgfSxcbiAgICAgICAgcG9zdGZpeExvb2t1cENsYXNzR3JvdXBzOiBbJ2NvbnRhaW5lci10eXBlJ10sXG4gICAgICAgIG9yZGVyU2Vuc2l0aXZlTW9kaWZpZXJzOiBbXG4gICAgICAgICAgICAnKicsXG4gICAgICAgICAgICAnKionLFxuICAgICAgICAgICAgJ2FmdGVyJyxcbiAgICAgICAgICAgICdiYWNrZHJvcCcsXG4gICAgICAgICAgICAnYmVmb3JlJyxcbiAgICAgICAgICAgICdkZXRhaWxzLWNvbnRlbnQnLFxuICAgICAgICAgICAgJ2ZpbGUnLFxuICAgICAgICAgICAgJ2ZpcnN0LWxldHRlcicsXG4gICAgICAgICAgICAnZmlyc3QtbGluZScsXG4gICAgICAgICAgICAnbWFya2VyJyxcbiAgICAgICAgICAgICdwbGFjZWhvbGRlcicsXG4gICAgICAgICAgICAnc2VsZWN0aW9uJyxcbiAgICAgICAgXSxcbiAgICB9IGFzIGNvbnN0IHNhdGlzZmllcyBDb25maWc8RGVmYXVsdENsYXNzR3JvdXBJZHMsIERlZmF1bHRUaGVtZUdyb3VwSWRzPlxufVxuIiwgImltcG9ydCB7IEFueUNvbmZpZywgQ29uZmlnRXh0ZW5zaW9uLCBOb0luZmVyIH0gZnJvbSAnLi90eXBlcydcblxuLyoqXG4gKiBAcGFyYW0gYmFzZUNvbmZpZyBDb25maWcgd2hlcmUgb3RoZXIgY29uZmlnIHdpbGwgYmUgbWVyZ2VkIGludG8uIFRoaXMgb2JqZWN0IHdpbGwgYmUgbXV0YXRlZC5cbiAqIEBwYXJhbSBjb25maWdFeHRlbnNpb24gUGFydGlhbCBjb25maWcgdG8gbWVyZ2UgaW50byB0aGUgYGJhc2VDb25maWdgLlxuICovXG5leHBvcnQgY29uc3QgbWVyZ2VDb25maWdzID0gPENsYXNzR3JvdXBJZHMgZXh0ZW5kcyBzdHJpbmcsIFRoZW1lR3JvdXBJZHMgZXh0ZW5kcyBzdHJpbmcgPSBuZXZlcj4oXG4gICAgYmFzZUNvbmZpZzogQW55Q29uZmlnLFxuICAgIHtcbiAgICAgICAgY2FjaGVTaXplLFxuICAgICAgICBwcmVmaXgsXG4gICAgICAgIGV4cGVyaW1lbnRhbFBhcnNlQ2xhc3NOYW1lLFxuICAgICAgICBleHRlbmQgPSB7fSxcbiAgICAgICAgb3ZlcnJpZGUgPSB7fSxcbiAgICB9OiBDb25maWdFeHRlbnNpb248Q2xhc3NHcm91cElkcywgVGhlbWVHcm91cElkcz4sXG4pID0+IHtcbiAgICBvdmVycmlkZVByb3BlcnR5KGJhc2VDb25maWcsICdjYWNoZVNpemUnLCBjYWNoZVNpemUpXG4gICAgb3ZlcnJpZGVQcm9wZXJ0eShiYXNlQ29uZmlnLCAncHJlZml4JywgcHJlZml4KVxuICAgIG92ZXJyaWRlUHJvcGVydHkoYmFzZUNvbmZpZywgJ2V4cGVyaW1lbnRhbFBhcnNlQ2xhc3NOYW1lJywgZXhwZXJpbWVudGFsUGFyc2VDbGFzc05hbWUpXG5cbiAgICBvdmVycmlkZUNvbmZpZ1Byb3BlcnRpZXMoYmFzZUNvbmZpZy50aGVtZSwgb3ZlcnJpZGUudGhlbWUpXG4gICAgb3ZlcnJpZGVDb25maWdQcm9wZXJ0aWVzKGJhc2VDb25maWcuY2xhc3NHcm91cHMsIG92ZXJyaWRlLmNsYXNzR3JvdXBzKVxuICAgIG92ZXJyaWRlQ29uZmlnUHJvcGVydGllcyhiYXNlQ29uZmlnLmNvbmZsaWN0aW5nQ2xhc3NHcm91cHMsIG92ZXJyaWRlLmNvbmZsaWN0aW5nQ2xhc3NHcm91cHMpXG4gICAgb3ZlcnJpZGVDb25maWdQcm9wZXJ0aWVzKFxuICAgICAgICBiYXNlQ29uZmlnLmNvbmZsaWN0aW5nQ2xhc3NHcm91cE1vZGlmaWVycyxcbiAgICAgICAgb3ZlcnJpZGUuY29uZmxpY3RpbmdDbGFzc0dyb3VwTW9kaWZpZXJzLFxuICAgIClcbiAgICBvdmVycmlkZVByb3BlcnR5KGJhc2VDb25maWcsICdwb3N0Zml4TG9va3VwQ2xhc3NHcm91cHMnLCBvdmVycmlkZS5wb3N0Zml4TG9va3VwQ2xhc3NHcm91cHMpXG4gICAgb3ZlcnJpZGVQcm9wZXJ0eShiYXNlQ29uZmlnLCAnb3JkZXJTZW5zaXRpdmVNb2RpZmllcnMnLCBvdmVycmlkZS5vcmRlclNlbnNpdGl2ZU1vZGlmaWVycylcblxuICAgIG1lcmdlQ29uZmlnUHJvcGVydGllcyhiYXNlQ29uZmlnLnRoZW1lLCBleHRlbmQudGhlbWUpXG4gICAgbWVyZ2VDb25maWdQcm9wZXJ0aWVzKGJhc2VDb25maWcuY2xhc3NHcm91cHMsIGV4dGVuZC5jbGFzc0dyb3VwcylcbiAgICBtZXJnZUNvbmZpZ1Byb3BlcnRpZXMoYmFzZUNvbmZpZy5jb25mbGljdGluZ0NsYXNzR3JvdXBzLCBleHRlbmQuY29uZmxpY3RpbmdDbGFzc0dyb3VwcylcbiAgICBtZXJnZUNvbmZpZ1Byb3BlcnRpZXMoXG4gICAgICAgIGJhc2VDb25maWcuY29uZmxpY3RpbmdDbGFzc0dyb3VwTW9kaWZpZXJzLFxuICAgICAgICBleHRlbmQuY29uZmxpY3RpbmdDbGFzc0dyb3VwTW9kaWZpZXJzLFxuICAgIClcbiAgICBtZXJnZUFycmF5UHJvcGVydGllcyhiYXNlQ29uZmlnLCBleHRlbmQsICdwb3N0Zml4TG9va3VwQ2xhc3NHcm91cHMnKVxuICAgIG1lcmdlQXJyYXlQcm9wZXJ0aWVzKGJhc2VDb25maWcsIGV4dGVuZCwgJ29yZGVyU2Vuc2l0aXZlTW9kaWZpZXJzJylcblxuICAgIHJldHVybiBiYXNlQ29uZmlnXG59XG5cbmNvbnN0IG92ZXJyaWRlUHJvcGVydHkgPSA8VCBleHRlbmRzIG9iamVjdCwgSyBleHRlbmRzIGtleW9mIFQ+KFxuICAgIGJhc2VPYmplY3Q6IFQsXG4gICAgb3ZlcnJpZGVLZXk6IEssXG4gICAgb3ZlcnJpZGVWYWx1ZTogVFtLXSB8IHVuZGVmaW5lZCxcbikgPT4ge1xuICAgIGlmIChvdmVycmlkZVZhbHVlICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgYmFzZU9iamVjdFtvdmVycmlkZUtleV0gPSBvdmVycmlkZVZhbHVlXG4gICAgfVxufVxuXG5jb25zdCBvdmVycmlkZUNvbmZpZ1Byb3BlcnRpZXMgPSAoXG4gICAgYmFzZU9iamVjdDogUGFydGlhbDxSZWNvcmQ8c3RyaW5nLCByZWFkb25seSB1bmtub3duW10+PixcbiAgICBvdmVycmlkZU9iamVjdDogUGFydGlhbDxSZWNvcmQ8c3RyaW5nLCByZWFkb25seSB1bmtub3duW10+PiB8IHVuZGVmaW5lZCxcbikgPT4ge1xuICAgIGlmIChvdmVycmlkZU9iamVjdCkge1xuICAgICAgICBmb3IgKGNvbnN0IGtleSBpbiBvdmVycmlkZU9iamVjdCkge1xuICAgICAgICAgICAgb3ZlcnJpZGVQcm9wZXJ0eShiYXNlT2JqZWN0LCBrZXksIG92ZXJyaWRlT2JqZWN0W2tleV0pXG4gICAgICAgIH1cbiAgICB9XG59XG5cbmNvbnN0IG1lcmdlQ29uZmlnUHJvcGVydGllcyA9IChcbiAgICBiYXNlT2JqZWN0OiBQYXJ0aWFsPFJlY29yZDxzdHJpbmcsIHJlYWRvbmx5IHVua25vd25bXT4+LFxuICAgIG1lcmdlT2JqZWN0OiBQYXJ0aWFsPFJlY29yZDxzdHJpbmcsIHJlYWRvbmx5IHVua25vd25bXT4+IHwgdW5kZWZpbmVkLFxuKSA9PiB7XG4gICAgaWYgKG1lcmdlT2JqZWN0KSB7XG4gICAgICAgIGZvciAoY29uc3Qga2V5IGluIG1lcmdlT2JqZWN0KSB7XG4gICAgICAgICAgICBtZXJnZUFycmF5UHJvcGVydGllcyhiYXNlT2JqZWN0LCBtZXJnZU9iamVjdCwga2V5KVxuICAgICAgICB9XG4gICAgfVxufVxuXG5jb25zdCBtZXJnZUFycmF5UHJvcGVydGllcyA9IDxLZXkgZXh0ZW5kcyBzdHJpbmc+KFxuICAgIGJhc2VPYmplY3Q6IFBhcnRpYWw8UmVjb3JkPE5vSW5mZXI8S2V5PiwgcmVhZG9ubHkgdW5rbm93bltdPj4sXG4gICAgbWVyZ2VPYmplY3Q6IFBhcnRpYWw8UmVjb3JkPE5vSW5mZXI8S2V5PiwgcmVhZG9ubHkgdW5rbm93bltdPj4sXG4gICAga2V5OiBLZXksXG4pID0+IHtcbiAgICBjb25zdCBtZXJnZVZhbHVlID0gbWVyZ2VPYmplY3Rba2V5XVxuXG4gICAgaWYgKG1lcmdlVmFsdWUgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICBiYXNlT2JqZWN0W2tleV0gPSBiYXNlT2JqZWN0W2tleV0gPyBiYXNlT2JqZWN0W2tleV0uY29uY2F0KG1lcmdlVmFsdWUpIDogbWVyZ2VWYWx1ZVxuICAgIH1cbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVUYWlsd2luZE1lcmdlIH0gZnJvbSAnLi9jcmVhdGUtdGFpbHdpbmQtbWVyZ2UnXG5pbXBvcnQgeyBnZXREZWZhdWx0Q29uZmlnIH0gZnJvbSAnLi9kZWZhdWx0LWNvbmZpZydcbmltcG9ydCB7IG1lcmdlQ29uZmlncyB9IGZyb20gJy4vbWVyZ2UtY29uZmlncydcbmltcG9ydCB7IEFueUNvbmZpZywgQ29uZmlnRXh0ZW5zaW9uLCBEZWZhdWx0Q2xhc3NHcm91cElkcywgRGVmYXVsdFRoZW1lR3JvdXBJZHMgfSBmcm9tICcuL3R5cGVzJ1xuXG50eXBlIENyZWF0ZUNvbmZpZ1N1YnNlcXVlbnQgPSAoY29uZmlnOiBBbnlDb25maWcpID0+IEFueUNvbmZpZ1xuXG5leHBvcnQgY29uc3QgZXh0ZW5kVGFpbHdpbmRNZXJnZSA9IDxcbiAgICBBZGRpdGlvbmFsQ2xhc3NHcm91cElkcyBleHRlbmRzIHN0cmluZyA9IG5ldmVyLFxuICAgIEFkZGl0aW9uYWxUaGVtZUdyb3VwSWRzIGV4dGVuZHMgc3RyaW5nID0gbmV2ZXIsXG4+KFxuICAgIGNvbmZpZ0V4dGVuc2lvbjpcbiAgICAgICAgfCBDb25maWdFeHRlbnNpb248XG4gICAgICAgICAgICAgIERlZmF1bHRDbGFzc0dyb3VwSWRzIHwgQWRkaXRpb25hbENsYXNzR3JvdXBJZHMsXG4gICAgICAgICAgICAgIERlZmF1bHRUaGVtZUdyb3VwSWRzIHwgQWRkaXRpb25hbFRoZW1lR3JvdXBJZHNcbiAgICAgICAgICA+XG4gICAgICAgIHwgQ3JlYXRlQ29uZmlnU3Vic2VxdWVudCxcbiAgICAuLi5jcmVhdGVDb25maWc6IENyZWF0ZUNvbmZpZ1N1YnNlcXVlbnRbXVxuKSA9PlxuICAgIHR5cGVvZiBjb25maWdFeHRlbnNpb24gPT09ICdmdW5jdGlvbidcbiAgICAgICAgPyBjcmVhdGVUYWlsd2luZE1lcmdlKGdldERlZmF1bHRDb25maWcsIGNvbmZpZ0V4dGVuc2lvbiwgLi4uY3JlYXRlQ29uZmlnKVxuICAgICAgICA6IGNyZWF0ZVRhaWx3aW5kTWVyZ2UoXG4gICAgICAgICAgICAgICgpID0+IG1lcmdlQ29uZmlncyhnZXREZWZhdWx0Q29uZmlnKCksIGNvbmZpZ0V4dGVuc2lvbiksXG4gICAgICAgICAgICAgIC4uLmNyZWF0ZUNvbmZpZyxcbiAgICAgICAgICApXG4iLCAiaW1wb3J0IHsgY3JlYXRlVGFpbHdpbmRNZXJnZSB9IGZyb20gJy4vY3JlYXRlLXRhaWx3aW5kLW1lcmdlJ1xuaW1wb3J0IHsgZ2V0RGVmYXVsdENvbmZpZyB9IGZyb20gJy4vZGVmYXVsdC1jb25maWcnXG5cbmV4cG9ydCBjb25zdCB0d01lcmdlID0gY3JlYXRlVGFpbHdpbmRNZXJnZShnZXREZWZhdWx0Q29uZmlnKVxuIiwgImltcG9ydCB7IHR5cGUgQ2xhc3NWYWx1ZSwgY2xzeCB9IGZyb20gXCJjbHN4XCI7XG5pbXBvcnQgeyBleHRlbmRUYWlsd2luZE1lcmdlIH0gZnJvbSBcInRhaWx3aW5kLW1lcmdlXCI7XG5cbmNvbnN0IHR3TWVyZ2UgPSBleHRlbmRUYWlsd2luZE1lcmdlKHtcbiAgZXh0ZW5kOiB7XG4gICAgdGhlbWU6IHtcbiAgICAgIHJhZGl1czogW1wiY29udHJvbFwiXSxcbiAgICAgIHRleHQ6IFtcInVpLXNtXCIsIFwidWkteHNcIl0sXG4gICAgfSxcbiAgfSxcbn0pO1xuXG5leHBvcnQgZnVuY3Rpb24gY24oLi4uaW5wdXRzOiBDbGFzc1ZhbHVlW10pIHtcbiAgcmV0dXJuIHR3TWVyZ2UoY2xzeChpbnB1dHMpKTtcbn1cblxudHlwZSBDbGFzc05hbWVQcm9wPFN0YXRlPiA9XG4gIHN0cmluZyB8ICgoc3RhdGU6IFN0YXRlKSA9PiBzdHJpbmcgfCB1bmRlZmluZWQpIHwgdW5kZWZpbmVkO1xuXG5leHBvcnQgZnVuY3Rpb24gd2l0aENsYXNzTmFtZTxTdGF0ZT4oXG4gIGNsYXNzTmFtZTogQ2xhc3NOYW1lUHJvcDxTdGF0ZT4sXG4gIC4uLmJhc2U6IENsYXNzVmFsdWVbXVxuKTogc3RyaW5nIHwgKChzdGF0ZTogU3RhdGUpID0+IHN0cmluZykge1xuICBpZiAodHlwZW9mIGNsYXNzTmFtZSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgcmV0dXJuIChzdGF0ZTogU3RhdGUpID0+IGNuKC4uLmJhc2UsIGNsYXNzTmFtZShzdGF0ZSkpO1xuICB9XG4gIHJldHVybiBjbiguLi5iYXNlLCBjbGFzc05hbWUpO1xufVxuIiwgIi8qKiBCcm93c2VyLW5hdGl2ZSB2b2ljZSBoZWxwZXJzLiBSdWtoIGRvZXMgbm90IHVwbG9hZCBvciBwZXJzaXN0IHJhdyBhdWRpbzsgYnJvd3NlciBzcGVlY2ggc2VydmljZXMgbWF5IHByb2Nlc3MgaXQgdW5kZXIgdGhlaXIgb3duIHBvbGljeS4gKi9cbmV4cG9ydCB0eXBlIFNwZWVjaExhbmd1YWdlQ2hvaWNlID0gXCJkZXZpY2VcIiB8IFwiYm4tQkRcIiB8IFwiZW4tVVNcIjtcbmV4cG9ydCB0eXBlIFNwZWVjaFJlY29nbml0aW9uUmVzdWx0ID0ge1xuICBpc0ZpbmFsOiBib29sZWFuO1xuICAwPzogeyB0cmFuc2NyaXB0Pzogc3RyaW5nIH07XG59O1xuZXhwb3J0IHR5cGUgU3BlZWNoUmVjb2duaXRpb25SZXN1bHRFdmVudCA9IHtcbiAgcmVzdWx0SW5kZXg6IG51bWJlcjtcbiAgcmVzdWx0czogQXJyYXlMaWtlPFNwZWVjaFJlY29nbml0aW9uUmVzdWx0Pjtcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgQnJvd3NlclNwZWVjaFJlY29nbml0aW9uIHtcbiAgbGFuZzogc3RyaW5nO1xuICBjb250aW51b3VzOiBib29sZWFuO1xuICBpbnRlcmltUmVzdWx0czogYm9vbGVhbjtcbiAgbWF4QWx0ZXJuYXRpdmVzOiBudW1iZXI7XG4gIG9ucmVzdWx0OiAoKGV2ZW50OiBTcGVlY2hSZWNvZ25pdGlvblJlc3VsdEV2ZW50KSA9PiB2b2lkKSB8IG51bGw7XG4gIG9uZXJyb3I6ICgoZXZlbnQ6IHsgZXJyb3I/OiBzdHJpbmcgfSkgPT4gdm9pZCkgfCBudWxsO1xuICBvbmVuZDogKCgpID0+IHZvaWQpIHwgbnVsbDtcbiAgc3RhcnQoKTogdm9pZDtcbiAgc3RvcCgpOiB2b2lkO1xuICBhYm9ydCgpOiB2b2lkO1xufVxuXG5leHBvcnQgdHlwZSBTcGVlY2hSZWNvZ25pdGlvbkhvc3QgPSB7XG4gIFNwZWVjaFJlY29nbml0aW9uPzogbmV3ICgpID0+IEJyb3dzZXJTcGVlY2hSZWNvZ25pdGlvbjtcbiAgd2Via2l0U3BlZWNoUmVjb2duaXRpb24/OiBuZXcgKCkgPT4gQnJvd3NlclNwZWVjaFJlY29nbml0aW9uO1xufTtcblxuZXhwb3J0IHR5cGUgU3BlZWNoUmVjb2duaXRpb25IYW5kbGVycyA9IHtcbiAgb25UcmFuc2NyaXB0KHZhbHVlOiBzdHJpbmcpOiB2b2lkO1xuICBvbkVycm9yKG1lc3NhZ2U6IHN0cmluZyk6IHZvaWQ7XG4gIG9uRW5kKCk6IHZvaWQ7XG59O1xuXG5leHBvcnQgdHlwZSBTcGVlY2hTeW50aGVzaXNIb3N0ID0ge1xuICBzcGVlY2hTeW50aGVzaXM/OiBQaWNrPFNwZWVjaFN5bnRoZXNpcywgXCJzcGVha1wiIHwgXCJjYW5jZWxcIj47XG4gIFNwZWVjaFN5bnRoZXNpc1V0dGVyYW5jZT86IG5ldyAodGV4dD86IHN0cmluZykgPT4gU3BlZWNoU3ludGhlc2lzVXR0ZXJhbmNlO1xufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGhhc0Jyb3dzZXJTcGVlY2hSZWNvZ25pdGlvbihcbiAgaG9zdD86IFNwZWVjaFJlY29nbml0aW9uSG9zdCxcbik6IGJvb2xlYW4ge1xuICByZXR1cm4gQm9vbGVhbihob3N0Py5TcGVlY2hSZWNvZ25pdGlvbiA/PyBob3N0Py53ZWJraXRTcGVlY2hSZWNvZ25pdGlvbik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVCcm93c2VyU3BlZWNoUmVjb2duaXRpb24oXG4gIGhvc3Q6IFNwZWVjaFJlY29nbml0aW9uSG9zdCB8IHVuZGVmaW5lZCxcbiAgbGFuZ3VhZ2U6IHN0cmluZyxcbiAgaGFuZGxlcnM6IFNwZWVjaFJlY29nbml0aW9uSGFuZGxlcnMsXG4pOiBCcm93c2VyU3BlZWNoUmVjb2duaXRpb24gfCBudWxsIHtcbiAgY29uc3QgUmVjb2duaXRpb24gPSBob3N0Py5TcGVlY2hSZWNvZ25pdGlvbiA/PyBob3N0Py53ZWJraXRTcGVlY2hSZWNvZ25pdGlvbjtcbiAgaWYgKCFSZWNvZ25pdGlvbikgcmV0dXJuIG51bGw7XG5cbiAgY29uc3QgcmVjb2duaXRpb24gPSBuZXcgUmVjb2duaXRpb24oKTtcbiAgcmVjb2duaXRpb24ubGFuZyA9IGxhbmd1YWdlO1xuICByZWNvZ25pdGlvbi5jb250aW51b3VzID0gdHJ1ZTtcbiAgcmVjb2duaXRpb24uaW50ZXJpbVJlc3VsdHMgPSB0cnVlO1xuICByZWNvZ25pdGlvbi5tYXhBbHRlcm5hdGl2ZXMgPSAxO1xuXG4gIC8vIEEgcmVzdWx0IGxpc3QgY29udGFpbnMgZWFybGllciBmaW5hbCBzZWdtZW50cyBhcyB3ZWxsIGFzIHRoZSBjaGFuZ2VkXG4gIC8vIHNlZ21lbnQuIFRyYWNrIGZpbmFsIGluZGV4ZXMgc28gYnJvd3NlciByZS1lbWlzc2lvbnMgY2Fubm90IGR1cGxpY2F0ZSB0ZXh0LlxuICBjb25zdCBkZWxpdmVyZWQgPSBuZXcgTWFwPG51bWJlciwgc3RyaW5nPigpO1xuICByZWNvZ25pdGlvbi5vbnJlc3VsdCA9IChldmVudCkgPT4ge1xuICAgIGNvbnN0IHN0YXJ0ID0gTWF0aC5tYXgoXG4gICAgICAwLFxuICAgICAgTWF0aC5taW4oZXZlbnQucmVzdWx0SW5kZXgsIGV2ZW50LnJlc3VsdHMubGVuZ3RoKSxcbiAgICApO1xuICAgIGZvciAobGV0IGluZGV4ID0gc3RhcnQ7IGluZGV4IDwgZXZlbnQucmVzdWx0cy5sZW5ndGg7IGluZGV4ICs9IDEpIHtcbiAgICAgIGNvbnN0IHJlc3VsdCA9IGV2ZW50LnJlc3VsdHNbaW5kZXhdO1xuICAgICAgaWYgKCFyZXN1bHQ/LmlzRmluYWwpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdHJhbnNjcmlwdCA9IHJlc3VsdFswXT8udHJhbnNjcmlwdD8udHJpbSgpO1xuICAgICAgaWYgKCF0cmFuc2NyaXB0IHx8IGRlbGl2ZXJlZC5nZXQoaW5kZXgpID09PSB0cmFuc2NyaXB0KSBjb250aW51ZTtcbiAgICAgIGRlbGl2ZXJlZC5zZXQoaW5kZXgsIHRyYW5zY3JpcHQpO1xuICAgICAgaGFuZGxlcnMub25UcmFuc2NyaXB0KHRyYW5zY3JpcHQpO1xuICAgIH1cbiAgfTtcbiAgcmVjb2duaXRpb24ub25lcnJvciA9IChldmVudCkgPT5cbiAgICBoYW5kbGVycy5vbkVycm9yKHNwZWVjaFJlY29nbml0aW9uRXJyb3JNZXNzYWdlKGV2ZW50LmVycm9yKSk7XG4gIHJlY29nbml0aW9uLm9uZW5kID0gaGFuZGxlcnMub25FbmQ7XG4gIHJldHVybiByZWNvZ25pdGlvbjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNwZWVjaFJlY29nbml0aW9uRXJyb3JNZXNzYWdlKGNvZGU/OiBzdHJpbmcpOiBzdHJpbmcge1xuICBzd2l0Y2ggKGNvZGUpIHtcbiAgICBjYXNlIFwibm90LWFsbG93ZWRcIjpcbiAgICBjYXNlIFwic2VydmljZS1ub3QtYWxsb3dlZFwiOlxuICAgICAgcmV0dXJuIFwiTWljcm9waG9uZSBwZXJtaXNzaW9uIHdhcyBkZW5pZWQgb3IgYmxvY2tlZC4gQWxsb3cgbWljcm9waG9uZSBhY2Nlc3MgaW4geW91ciBicm93c2VyIGFuZCB0cnkgYWdhaW4uXCI7XG4gICAgY2FzZSBcImF1ZGlvLWNhcHR1cmVcIjpcbiAgICAgIHJldHVybiBcIk5vIG1pY3JvcGhvbmUgd2FzIGZvdW5kLiBDb25uZWN0IG9yIGVuYWJsZSBhIG1pY3JvcGhvbmUgYW5kIHRyeSBhZ2Fpbi5cIjtcbiAgICBjYXNlIFwibm8tc3BlZWNoXCI6XG4gICAgICByZXR1cm4gXCJObyBzcGVlY2ggd2FzIGRldGVjdGVkLiBTcGVhayBjbG9zZXIgdG8gdGhlIG1pY3JvcGhvbmUgYW5kIHRyeSBhZ2Fpbi5cIjtcbiAgICBjYXNlIFwibmV0d29ya1wiOlxuICAgICAgcmV0dXJuIFwiU3BlZWNoIHJlY29nbml0aW9uIG5lZWRzIGEgbmV0d29yayBjb25uZWN0aW9uIGluIHRoaXMgYnJvd3Nlci4gQ2hlY2sgeW91ciBjb25uZWN0aW9uIGFuZCB0cnkgYWdhaW4uXCI7XG4gICAgY2FzZSBcImFib3J0ZWRcIjpcbiAgICAgIHJldHVybiBcIkRpY3RhdGlvbiB3YXMgc3RvcHBlZC5cIjtcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIFwiVm9pY2UgZGljdGF0aW9uIHN0b3BwZWQgdW5leHBlY3RlZGx5LiBZb3UgY2FuIGNvbnRpbnVlIHR5cGluZyBvciB0cnkgYWdhaW4uXCI7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVTcGVlY2hMYW5ndWFnZShcbiAgY2hvaWNlOiBTcGVlY2hMYW5ndWFnZUNob2ljZSxcbiAgZGV2aWNlTGFuZ3VhZ2UgPSBcImVuLVVTXCIsXG4pOiBzdHJpbmcge1xuICBpZiAoY2hvaWNlICE9PSBcImRldmljZVwiKSByZXR1cm4gY2hvaWNlO1xuICByZXR1cm4gZGV2aWNlTGFuZ3VhZ2UudHJpbSgpIHx8IFwiZW4tVVNcIjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhhc0Jyb3dzZXJTcGVlY2hTeW50aGVzaXMoaG9zdD86IFNwZWVjaFN5bnRoZXNpc0hvc3QpOiBib29sZWFuIHtcbiAgcmV0dXJuIEJvb2xlYW4oaG9zdD8uc3BlZWNoU3ludGhlc2lzICYmIGhvc3QuU3BlZWNoU3ludGhlc2lzVXR0ZXJhbmNlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVNwZWVjaFV0dGVyYW5jZShcbiAgaG9zdDogU3BlZWNoU3ludGhlc2lzSG9zdCB8IHVuZGVmaW5lZCxcbiAgdGV4dDogc3RyaW5nLFxuICBsYW5ndWFnZTogc3RyaW5nLFxuKTogU3BlZWNoU3ludGhlc2lzVXR0ZXJhbmNlIHwgbnVsbCB7XG4gIGlmICghaG9zdD8uc3BlZWNoU3ludGhlc2lzIHx8ICFob3N0LlNwZWVjaFN5bnRoZXNpc1V0dGVyYW5jZSB8fCAhdGV4dC50cmltKCkpXG4gICAgcmV0dXJuIG51bGw7XG4gIGhvc3Quc3BlZWNoU3ludGhlc2lzLmNhbmNlbCgpO1xuICBjb25zdCB1dHRlcmFuY2UgPSBuZXcgaG9zdC5TcGVlY2hTeW50aGVzaXNVdHRlcmFuY2UodGV4dCk7XG4gIHV0dGVyYW5jZS5sYW5nID0gbGFuZ3VhZ2U7XG4gIGhvc3Quc3BlZWNoU3ludGhlc2lzLnNwZWFrKHV0dGVyYW5jZSk7XG4gIHJldHVybiB1dHRlcmFuY2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYW5jZWxTcGVlY2hTeW50aGVzaXMoaG9zdD86IFNwZWVjaFN5bnRoZXNpc0hvc3QpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBob3N0Py5zcGVlY2hTeW50aGVzaXM/LmNhbmNlbCgpO1xuICB9IGNhdGNoIHtcbiAgICAvKiBBIGJyb3dzZXIgbWF5IGFscmVhZHkgaGF2ZSB0b3JuIGRvd24gaXRzIHNwZWVjaCBzZXJ2aWNlLiAqL1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsT0FBTyxZQUFZO0FBQ25CLE9BQU8sVUFBVTtBQUVqQixTQUFTLEtBQUssY0FBc0M7OztBQ0hwRCxTQUFTLGFBQUFBLFlBQVcsVUFBQUMsU0FBUSxnQkFBa0M7OztBQ0U5RCxZQUFZQyxhQUFXOzs7QUNBdkIsWUFBWUMsWUFBVzs7O0FDRnZCLFNBQVMsWUFBWTtBQUNuQixTQUFPLE9BQU8sV0FBVztBQUMzQjtBQVVBLFNBQVMsVUFBVSxNQUFNO0FBQ3ZCLE1BQUk7QUFDSixVQUFRLFFBQVEsU0FBUyxzQkFBc0IsS0FBSyxrQkFBa0IsT0FBTyxTQUFTLG9CQUFvQixnQkFBZ0I7QUFDNUg7QUFpQkEsU0FBUyxjQUFjLE9BQU87QUFDNUIsTUFBSSxDQUFDLFVBQVUsR0FBRztBQUNoQixXQUFPO0FBQUEsRUFDVDtBQUNBLFNBQU8saUJBQWlCLGVBQWUsaUJBQWlCLFVBQVUsS0FBSyxFQUFFO0FBQzNFOzs7QUNyQ0EsWUFBWSxXQUFXO0FBVWhCLElBQU0sWUFBWTtBQUFBLEVBQ3ZCLEdBQUc7QUFDTDs7O0FDVkEsWUFBWUMsWUFBVztBQUN2QixJQUFNLGdCQUFnQixDQUFDO0FBVWhCLFNBQVMsZUFBZSxNQUFNLFNBQVM7QUFDNUMsUUFBTSxNQUFZLGNBQU8sYUFBYTtBQUN0QyxNQUFJLElBQUksWUFBWSxlQUFlO0FBQ2pDLFFBQUksVUFBVSxLQUFLLE9BQU87QUFBQSxFQUM1QjtBQUNBLFNBQU87QUFDVDs7O0FDZkEsSUFBTSxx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LFFBQVEsR0FBRyx3QkFBdUIsQ0FBRTtPQUFHOzs7Ozs7TUFNdkUsR0FBRyxDQUFDO1FBQUUsR0FBRyx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUtwQyxJQUFJLENBQUM7UUFBRSxJQUFJLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3RDLElBQUksQ0FBQztRQUFFLElBQUksd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLdEMsSUFBSSxDQUFDO1FBQUUsSUFBSSx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUt0QyxJQUFJLENBQUM7UUFBRSxJQUFJLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3RDLEtBQUssQ0FBQztRQUFFLEtBQUssd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLeEMsS0FBSyxDQUFDO1FBQUUsS0FBSyx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUt4QyxJQUFJLENBQUM7UUFBRSxJQUFJLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3RDLElBQUksQ0FBQztRQUFFLElBQUksd0JBQXVCO01BQUUsQ0FBRTs7Ozs7TUFLdEMsSUFBSSxDQUFDO1FBQUUsSUFBSSx3QkFBdUI7TUFBRSxDQUFFOzs7OztNQUt0QyxJQUFJLENBQUM7UUFBRSxJQUFJLHdCQUF1QjtNQUFFLENBQUU7Ozs7O01BS3RDLEdBQUcsQ0FBQztRQUFFLEdBQUcsWUFBVztNQUFFLENBQUU7Ozs7O01BS3hCLElBQUksQ0FBQztRQUFFLElBQUksWUFBVztNQUFFLENBQUU7Ozs7O01BSzFCLElBQUksQ0FBQztRQUFFLElBQUksWUFBVztNQUFFLENBQUU7Ozs7O01BSzFCLElBQUksQ0FBQztRQUFFLElBQUksWUFBVztNQUFFLENBQUU7Ozs7O01BSzFCLElBQUksQ0FBQztRQUFFLElBQUksWUFBVztNQUFFLENBQUU7Ozs7O01BSzFCLEtBQUssQ0FBQztRQUFFLEtBQUssWUFBVztNQUFFLENBQUU7Ozs7O01BSzVCLEtBQUssQ0FBQztRQUFFLEtBQUssWUFBVztNQUFFLENBQUU7Ozs7O01BSzVCLElBQUksQ0FBQztRQUFFLElBQUksWUFBVztNQUFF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WUFBWSxFQUFFLGNBQWMsd0JBQXdCLENBQUMsRUFDckQsTUFBTSxRQUFRO0FBQUEsSUFDbkI7QUFDQSxVQUFNLFNBQVMsVUFBVSxDQUFDO0FBQzFCLFVBQU0sSUFBSSxZQUFZO0FBQ3BCLFdBQU0sUUFBUTtBQUFBLElBQ2hCLENBQUM7QUFDRCxXQUFPO0FBQ1AsV0FBTyxNQUFNLE9BQU8sU0FBUyxJQUFJO0FBQUEsRUFDbkMsVUFBRTtBQUNBLFFBQUk7QUFDRixZQUFNLElBQUksWUFBWTtBQUNwQixhQUFNLFFBQVE7QUFBQSxNQUNoQixDQUFDO0FBQ0gsWUFBUTtBQUFBLEVBQ1Y7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogWyJ1c2VFZmZlY3QiLCAidXNlUmVmIiwgIlJlYWN0IiwgIlJlYWN0IiwgIlJlYWN0IiwgIlJlYWN0IiwgInJlc3VsdCIsICJmb3JtYXRFcnJvck1lc3NhZ2UiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiUmVhY3QiLCAiQnV0dG9uIiwgInBhcmFtIiwgImZvcndhcmRSZWYiLCAidXBkYXRlIiwgIkJ1dHRvbiIsICJmb3J3YXJkUmVmIiwgImRldmljZUxhbmd1YWdlIiwgImpzeCIsICJ1c2VSZWYiLCAidXNlRWZmZWN0IiwgIkJ1dHRvbiIsICJqc3giXQp9Cg==
