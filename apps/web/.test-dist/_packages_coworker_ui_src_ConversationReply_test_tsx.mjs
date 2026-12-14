var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../../packages/coworker-ui/src/ConversationReply.test.tsx
import assert from "node:assert/strict";
import test from "node:test";
import { act, create } from "react-test-renderer";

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
    function setCustomValidity(element2, message) {
      const displaced = element2.validity.customError ? element2.validationMessage : "";
      const ownedMessage = message.replace(/\r\n?/g, "\n");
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
          const message = "<Field.Label> expected a <label> element because the `nativeLabel` prop is true. Rendering a non-<label> disables native label association, so `htmlFor` will not work. Use a real <label> in the `render` prop, or set `nativeLabel` to `false`.";
          error(`${message}${ownerStackMessage}`);
        }
      } else if (isLabelTag) {
        const ownerStackMessage = SafeReact.captureOwnerStack?.() || "";
        const message = "<Field.Label> expected a non-<label> element because the `nativeLabel` prop is false. Rendering a <label> assumes native label behavior while Base UI treats it as non-native, which can cause unexpected pointer behavior. Use a non-<label> in the `render` prop, or set `nativeLabel` to `true`.";
        error(`${message}${ownerStackMessage}`);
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
  tick = (timestamp) => {
    this.isScheduled = false;
    const currentCallbacks = this.callbacks;
    const currentCallbacksCount = this.callbacksCount;
    this.callbacks = [];
    this.callbacksCount = 0;
    this.startId = this.nextId;
    if (currentCallbacksCount > 0) {
      for (let i = 0; i < currentCallbacks.length; i += 1) {
        currentCallbacks[i]?.(timestamp);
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
      children: error2.map((message) => /* @__PURE__ */ _jsx3("li", {
        children: message
      }, message))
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

// ../../packages/coworker-ui/src/ConversationReply.tsx
import { useState as useState7 } from "react";

// ../../packages/coworker-ui/src/MarkdownMessage.tsx
import React34 from "react";
import { jsx as jsx4, jsxs } from "react/jsx-runtime";
var codeMarker = String.fromCharCode(96);
var fenceMarker = codeMarker.repeat(3);
var inlinePattern = new RegExp(
  "(" + codeMarker + "[^" + codeMarker + "\\n]+" + codeMarker + `|\\*\\*[^*\\n]+\\*\\*|__[^_\\n]+__|~~[^~\\n]+~~|\\*[^*\\n]+\\*|_[^_\\n]+_|\\[([^\\]\\n]+)\\]\\(([^)\\s]+)(?:\\s+["']([^"']*)["'])?\\))`,
  "g"
);
var openingFencePattern = new RegExp(
  "^" + fenceMarker + "([A-Za-z0-9_+.-]{0,24})[^\\n]*$"
);
var closingFencePattern = new RegExp("^" + fenceMarker + "\\s*$");
function safeHref(value) {
  const candidate = value.trim();
  if (!candidate || candidate.length > 2048 || /[\s\\\u0000-\u001f\u007f]/.test(candidate))
    return null;
  try {
    const url = new URL(candidate);
    if (!["http:", "https:", "mailto:"].includes(url.protocol) || url.username || url.password)
      return null;
    return url.href;
  } catch {
    return null;
  }
}
function inlineNodes(value) {
  const nodes = [];
  let last = 0;
  let index = 0;
  for (const match of value.matchAll(inlinePattern)) {
    const token = match[0];
    const start = match.index ?? 0;
    if (start > last) nodes.push(value.slice(last, start));
    if (token.startsWith(codeMarker)) {
      nodes.push(/* @__PURE__ */ jsx4("code", { children: token.slice(1, -1) }, "code-" + index++));
    } else if (token.startsWith("**") || token.startsWith("__")) {
      nodes.push(
        /* @__PURE__ */ jsx4("strong", { children: inlineNodes(token.slice(2, -2)) }, "strong-" + index++)
      );
    } else if (token.startsWith("~~")) {
      nodes.push(
        /* @__PURE__ */ jsx4("del", { children: inlineNodes(token.slice(2, -2)) }, "del-" + index++)
      );
    } else if (token.startsWith("*") || token.startsWith("_")) {
      nodes.push(
        /* @__PURE__ */ jsx4("em", { children: inlineNodes(token.slice(1, -1)) }, "em-" + index++)
      );
    } else {
      const label = match[2] ?? token;
      const href = safeHref(match[3] ?? "");
      nodes.push(
        href ? /* @__PURE__ */ jsx4(
          "a",
          {
            href,
            target: href.startsWith("mailto:") ? void 0 : "_blank",
            rel: "noopener noreferrer",
            children: label
          },
          "link-" + index++
        ) : label
      );
    }
    last = start + token.length;
  }
  if (last < value.length) nodes.push(value.slice(last));
  return nodes;
}
function tableCells(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}
function isTableSeparator(line) {
  const cells = tableCells(line);
  return cells.length >= 2 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}
function isTableAt(lines, index) {
  return index + 1 < lines.length && lines[index].includes("|") && isTableSeparator(lines[index + 1]);
}
function isHorizontalRule(line) {
  return /^(?:-{3,}|_{3,}|\*{3,})\s*$/.test(line.trim());
}
function isListLine(line) {
  return /^\s*(?:[-*+]\s+|\d+[.)]\s+)/.test(line);
}
function startsBlock(lines, index) {
  const line = lines[index] ?? "";
  return line.startsWith(fenceMarker) || /^#{1,6}\s+/.test(line) || /^>\s?/.test(line) || isHorizontalRule(line) || isListLine(line) || isTableAt(lines, index);
}
function renderBlocks(source, prefix = "block") {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks = [];
  let index = 0;
  let blockIndex = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }
    const fence = line.match(openingFencePattern);
    if (fence) {
      const language = fence[1];
      const code = [];
      index += 1;
      while (index < lines.length && !closingFencePattern.test(lines[index])) {
        code.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      const className = language ? "language-" + language : void 0;
      blocks.push(
        /* @__PURE__ */ jsx4("pre", { children: /* @__PURE__ */ jsx4("code", { className, children: code.join("\n") }) }, prefix + "-code-" + blockIndex++)
      );
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (heading) {
      const tag = "h" + heading[1].length;
      blocks.push(
        React34.createElement(
          tag,
          { key: prefix + "-heading-" + blockIndex++ },
          inlineNodes(heading[2])
        )
      );
      index += 1;
      continue;
    }
    if (isHorizontalRule(line)) {
      blocks.push(/* @__PURE__ */ jsx4("hr", {}, prefix + "-hr-" + blockIndex++));
      index += 1;
      continue;
    }
    if (/^>\s?/.test(line)) {
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quote.push(lines[index].replace(/^>\s?/, ""));
        index += 1;
      }
      blocks.push(
        /* @__PURE__ */ jsx4("blockquote", { children: renderBlocks(quote.join("\n"), prefix + "-quote") }, prefix + "-quote-" + blockIndex++)
      );
      continue;
    }
    if (isListLine(line)) {
      const ordered = /^\s*\d+[.)]\s+/.test(line);
      const items = [];
      let start = 1;
      while (index < lines.length && isListLine(lines[index]) && /^\s*\d+[.)]\s+/.test(lines[index]) === ordered) {
        const current = lines[index];
        if (items.length === 0 && ordered)
          start = Number(current.match(/^\s*(\d+)/)?.[1] ?? 1);
        items.push(current.replace(/^\s*(?:[-*+]\s+|\d+[.)]\s+)/, ""));
        index += 1;
      }
      const children = items.map((item, itemIndex) => /* @__PURE__ */ jsx4("li", { children: inlineNodes(item) }, prefix + "-item-" + itemIndex));
      blocks.push(
        ordered ? /* @__PURE__ */ jsx4("ol", { start, children }, prefix + "-list-" + blockIndex++) : /* @__PURE__ */ jsx4("ul", { children }, prefix + "-list-" + blockIndex++)
      );
      continue;
    }
    if (isTableAt(lines, index)) {
      const headers = tableCells(lines[index]);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].trim() && lines[index].includes("|")) {
        rows.push(tableCells(lines[index]));
        index += 1;
      }
      blocks.push(
        /* @__PURE__ */ jsx4(
          "div",
          {
            className: "rukh-markdown-table-scroll",
            role: "region",
            "aria-label": "Scrollable table",
            tabIndex: 0,
            children: /* @__PURE__ */ jsxs("table", { children: [
              /* @__PURE__ */ jsx4("thead", { children: /* @__PURE__ */ jsx4("tr", { children: headers.map((cell, cellIndex) => /* @__PURE__ */ jsx4("th", { children: inlineNodes(cell) }, cellIndex)) }) }),
              /* @__PURE__ */ jsx4("tbody", { children: rows.map((row, rowIndex) => /* @__PURE__ */ jsx4("tr", { children: headers.map((_, cellIndex) => /* @__PURE__ */ jsx4("td", { children: inlineNodes(row[cellIndex] ?? "") }, cellIndex)) }, rowIndex)) })
            ] })
          },
          prefix + "-table-" + blockIndex++
        )
      );
      continue;
    }
    const paragraph = [line.trim()];
    index += 1;
    while (index < lines.length && lines[index].trim() && !startsBlock(lines, index)) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push(
      /* @__PURE__ */ jsx4("p", { children: inlineNodes(paragraph.join(" ")) }, prefix + "-paragraph-" + blockIndex++)
    );
  }
  return blocks;
}
function MarkdownMessage({ content }) {
  return /* @__PURE__ */ jsx4("div", { className: "rukh-markdown", dir: "auto", children: renderBlocks(content || "") });
}

// ../../packages/coworker-ui/src/ReadAloudButton.tsx
import { useEffect as useEffect6, useRef as useRef12, useState as useState6 } from "react";

// ../../packages/coworker-ui/src/speech.ts
function resolveSpeechLanguage(choice, deviceLanguage = "en-US") {
  if (choice !== "device") return choice;
  return deviceLanguage.trim() || "en-US";
}
function hasBrowserSpeechSynthesis(host) {
  return Boolean(host?.speechSynthesis && host.SpeechSynthesisUtterance);
}
function createSpeechUtterance(host, text, language) {
  if (!host?.speechSynthesis || !host.SpeechSynthesisUtterance || !text.trim())
    return null;
  host.speechSynthesis.cancel();
  const utterance = new host.SpeechSynthesisUtterance(text);
  utterance.lang = language;
  host.speechSynthesis.speak(utterance);
  return utterance;
}
function cancelSpeechSynthesis(host) {
  try {
    host?.speechSynthesis?.cancel();
  } catch {
  }
}

// ../../packages/coworker-ui/src/ReadAloudButton.tsx
import { Fragment as Fragment2, jsx as jsx5, jsxs as jsxs2 } from "react/jsx-runtime";
function browserSpeechHost() {
  if (typeof window === "undefined") return void 0;
  return window;
}
function SpeakerIcon({ speaking }) {
  return /* @__PURE__ */ jsxs2("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", fill: "none", children: [
    /* @__PURE__ */ jsx5(
      "path",
      {
        d: "M4 9v6h4l5 4V5L8 9H4Z",
        stroke: "currentColor",
        strokeWidth: "1.6",
        strokeLinejoin: "round"
      }
    ),
    speaking ? /* @__PURE__ */ jsx5(
      "path",
      {
        d: "m16 9 5 6m0-6-5 6",
        stroke: "currentColor",
        strokeWidth: "1.6",
        strokeLinecap: "round"
      }
    ) : /* @__PURE__ */ jsx5(Fragment2, { children: /* @__PURE__ */ jsx5(
      "path",
      {
        d: "M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11",
        stroke: "currentColor",
        strokeWidth: "1.6",
        strokeLinecap: "round"
      }
    ) })
  ] });
}
function ReadAloudButton({
  text,
  disabled: disabled2
}) {
  const [speaking, setSpeaking] = useState6(false);
  const [status, setStatus] = useState6("");
  const utteranceRef = useRef12(null);
  const host = browserSpeechHost();
  const supported = hasBrowserSpeechSynthesis(host);
  useEffect6(() => {
    setSpeaking(false);
    setStatus("");
    return () => {
      if (utteranceRef.current) {
        utteranceRef.current = null;
        cancelSpeechSynthesis(host);
      }
    };
  }, [text]);
  function toggle() {
    if (speaking) {
      utteranceRef.current = null;
      cancelSpeechSynthesis(host);
      setSpeaking(false);
      setStatus("Reading stopped.");
      return;
    }
    const deviceLocale = typeof navigator !== "undefined" ? navigator.language : "en-US";
    const containsBangla = Array.from(text).some((character) => {
      const codePoint = character.codePointAt(0) ?? 0;
      return codePoint >= 2432 && codePoint <= 2559;
    });
    const locale = containsBangla ? "bn-BD" : deviceLocale;
    let utterance;
    try {
      utterance = createSpeechUtterance(
        host,
        text,
        resolveSpeechLanguage("device", locale)
      );
    } catch {
      setStatus(
        "Could not start read aloud. Check your device speech settings and try again."
      );
      return;
    }
    if (!utterance) {
      setStatus("Read aloud is not supported in this browser.");
      return;
    }
    utterance.onend = () => {
      if (utteranceRef.current !== utterance) return;
      utteranceRef.current = null;
      setSpeaking(false);
      setStatus("Finished reading.");
    };
    utterance.onerror = () => {
      if (utteranceRef.current !== utterance) return;
      utteranceRef.current = null;
      setSpeaking(false);
      setStatus("Could not read this answer aloud. Try again.");
    };
    utteranceRef.current = utterance;
    setSpeaking(true);
    setStatus("Reading answer aloud.");
  }
  return /* @__PURE__ */ jsxs2("span", { className: "min-w-0 gap-2 flex flex-wrap items-center", children: [
    /* @__PURE__ */ jsxs2(
      Button3,
      {
        type: "button",
        className: "cw-text-button px-3 py-2 font-medium [&_svg]:size-4 inline-flex min-h-[44px] cursor-pointer items-center gap-[7px] rounded-full border border-border bg-card text-[12px] text-primary hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-55 [&_svg]:shrink-0",
        "aria-label": speaking ? "Stop reading aloud" : "Read AI reply aloud",
        "aria-pressed": speaking,
        disabled: disabled2 || !supported,
        title: supported ? speaking ? "Stop reading aloud" : "Read this answer aloud" : "Read aloud is not supported in this browser",
        onClick: toggle,
        children: [
          /* @__PURE__ */ jsx5(SpeakerIcon, { speaking }),
          /* @__PURE__ */ jsx5("span", { children: speaking ? "Stop reading" : "Read aloud" })
        ]
      }
    ),
    status && /* @__PURE__ */ jsx5(
      "span",
      {
        className: "min-w-0 flex-[1_0_100%] text-[11px] leading-[1.45] break-words text-muted-foreground",
        role: "status",
        "aria-live": "polite",
        children: status
      }
    ),
    !supported && /* @__PURE__ */ jsx5(
      "span",
      {
        className: "min-w-0 flex-[1_0_100%] text-[11px] leading-[1.45] break-words text-muted-foreground",
        role: "status",
        children: "Read aloud is not supported in this browser."
      }
    )
  ] });
}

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
var cwMutedClass = "rukh-muted m-0 text-[11px] leading-relaxed text-muted-foreground";
var cwTextareaClass = cn(inputClassName, "min-h-[80px] resize-y");

// ../../packages/coworker-ui/src/ConversationReply.tsx
import { Fragment as Fragment3, jsx as jsx6, jsxs as jsxs3 } from "react/jsx-runtime";
function ConversationReply({
  reply,
  pending,
  error: error2,
  retry,
  disabled: disabled2,
  retryDisabled = disabled2
}) {
  const [copyStatus, setCopyStatus] = useState7("");
  const complete = reply?.state === "completed";
  const generating = reply?.state === "generating";
  const hasPartialText = generating && Boolean(reply.text.trim());
  return /* @__PURE__ */ jsxs3(
    "section",
    {
      className: "rukh-chat-answer mt-5 px-1 pb-5 pt-1.5",
      "aria-label": "Rukh AI reply",
      "aria-busy": (pending || generating) && !error2,
      children: [
        /* @__PURE__ */ jsxs3("div", { className: "mb-3 flex items-center gap-[9px] text-[13px]", children: [
          /* @__PURE__ */ jsx6(
            "span",
            {
              className: "font-bold inline-grid size-[30px] place-items-center rounded-[10px] bg-primary-soft text-[14px] text-primary",
              "aria-hidden": "true",
              children: "R"
            }
          ),
          /* @__PURE__ */ jsx6("strong", { children: "Rukh AI" })
        ] }),
        complete ? /* @__PURE__ */ jsxs3(Fragment3, { children: [
          /* @__PURE__ */ jsx6("div", { className: "rukh-answer-text text-[14px] leading-[1.85] break-words whitespace-pre-wrap", children: /* @__PURE__ */ jsx6(MarkdownMessage, { content: reply.text }) }),
          reply.context_truncated && /* @__PURE__ */ jsx6("p", { className: `${cwMutedClass} mt-2`, children: "This answer used the most recent messages that fit in the conversation context." }),
          Boolean(reply.sources?.length) && /* @__PURE__ */ jsxs3(
            "div",
            {
              className: "mt-3 text-[12px] text-muted-foreground",
              "aria-label": "Answer sources",
              children: [
                /* @__PURE__ */ jsx6("strong", { className: "text-foreground", children: "Sources" }),
                /* @__PURE__ */ jsx6("ul", { className: "mt-1 mb-0 pl-4", children: reply.sources.map((source) => /* @__PURE__ */ jsxs3("li", { children: [
                  /* @__PURE__ */ jsx6("span", { children: source.label }),
                  " ",
                  /* @__PURE__ */ jsxs3("small", { children: [
                    "[",
                    source.source_id,
                    "]"
                  ] })
                ] }, source.source_id)) })
              ]
            }
          ),
          /* @__PURE__ */ jsxs3("div", { className: "mt-2 gap-2 flex flex-wrap items-center", children: [
            /* @__PURE__ */ jsx6(
              Button3,
              {
                type: "button",
                className: `${cwTextBtnClass} min-h-[44px]`,
                "aria-label": "Copy AI reply",
                onClick: async () => {
                  try {
                    await navigator.clipboard.writeText(reply.text);
                    setCopyStatus("Copied");
                  } catch {
                    setCopyStatus(
                      "Could not copy. Select the answer to copy it."
                    );
                  }
                },
                children: "Copy answer"
              }
            ),
            /* @__PURE__ */ jsx6(ReadAloudButton, { text: reply.text, disabled: disabled2 })
          ] }),
          /* @__PURE__ */ jsx6(
            "span",
            {
              className: "ml-2.5 text-[11px] text-muted-foreground",
              role: "status",
              children: copyStatus
            }
          )
        ] }) : error2 ? /* @__PURE__ */ jsxs3(Fragment3, { children: [
          hasPartialText && /* @__PURE__ */ jsx6("div", { className: "rukh-answer-text text-[14px] leading-[1.85] break-words whitespace-pre-wrap", children: /* @__PURE__ */ jsx6(MarkdownMessage, { content: reply.text }) }),
          /* @__PURE__ */ jsx6("p", { className: cwErrorClass, role: "alert", children: error2 }),
          /* @__PURE__ */ jsx6(
            Button3,
            {
              type: "button",
              className: `${cwTextBtnClass} min-h-[44px]`,
              "aria-label": "Retry AI reply",
              disabled: retryDisabled,
              onClick: retry,
              children: "Check reply again"
            }
          )
        ] }) : hasPartialText ? /* @__PURE__ */ jsxs3(Fragment3, { children: [
          /* @__PURE__ */ jsx6("div", { className: "rukh-answer-text text-[14px] leading-[1.85] break-words whitespace-pre-wrap", children: /* @__PURE__ */ jsx6(MarkdownMessage, { content: reply.text }) }),
          reply.context_truncated && /* @__PURE__ */ jsx6("p", { className: `${cwMutedClass} mt-2`, children: "This answer is using the most recent messages that fit in the conversation context." }),
          /* @__PURE__ */ jsxs3("p", { className: "m-0 mt-2 text-muted-foreground", role: "status", children: [
            /* @__PURE__ */ jsx6("span", { className: "tracking-[3px] text-primary", "aria-hidden": "true", children: "\u2022\u2022\u2022" }),
            " ",
            "Rukh is replying\u2026"
          ] })
        ] }) : pending || generating ? /* @__PURE__ */ jsxs3("p", { className: "m-0 text-muted-foreground", role: "status", children: [
          /* @__PURE__ */ jsx6("span", { className: "tracking-[3px] text-primary", "aria-hidden": "true", children: "\u2022\u2022\u2022" }),
          " ",
          "Rukh is replying\u2026"
        ] }) : /* @__PURE__ */ jsx6("p", { className: cwErrorClass, role: "alert", children: reply?.error ?? "This reply could not be completed. Send a new message to try again." })
      ]
    }
  );
}

// ../../packages/coworker-ui/src/ConversationReply.test.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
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
test("a completed reply can be read aloud and stopped with browser speech synthesis", async () => {
  const spoken = [];
  let cancelCount = 0;
  class FakeUtterance {
    constructor(text = "") {
      this.text = text;
    }
    lang = "";
    onend = null;
    onerror = null;
  }
  const restore = installWindow({
    SpeechSynthesisUtterance: FakeUtterance,
    speechSynthesis: {
      cancel() {
        cancelCount += 1;
      },
      speak(utterance) {
        spoken.push(utterance);
      }
    }
  });
  let tree;
  try {
    await act(async () => {
      tree = create(
        /* @__PURE__ */ jsx7(
          ConversationReply,
          {
            reply: {
              state: "completed",
              text: "\u09AC\u09BE\u0982\u09B2\u09BE\u09AF\u09BC \u0989\u09A4\u09CD\u09A4\u09B0",
              context_truncated: false
            },
            pending: false,
            retry: () => void 0,
            disabled: false
          }
        )
      );
    });
    await act(
      async () => tree.root.findByProps({ "aria-label": "Read AI reply aloud" }).props.onClick()
    );
    assert.equal(spoken.length, 1);
    assert.equal(spoken[0].text, "\u09AC\u09BE\u0982\u09B2\u09BE\u09AF\u09BC \u0989\u09A4\u09CD\u09A4\u09B0");
    assert.equal(spoken[0].lang, "bn-BD");
    await act(
      async () => tree.root.findByProps({ "aria-label": "Stop reading aloud" }).props.onClick()
    );
    assert.ok(cancelCount >= 2);
    assert.ok(
      tree.root.findAllByProps({ role: "status" }).some((node) => node.children.join("").includes("stopped"))
    );
  } finally {
    if (tree)
      await act(async () => {
        tree.unmount();
      });
    restore();
  }
});
test("unmounting a reply while reading cancels browser speech synthesis", async () => {
  let cancelCount = 0;
  const spoken = [];
  class FakeUtterance {
    constructor(text = "") {
      this.text = text;
    }
    lang = "";
    onend = null;
    onerror = null;
  }
  const restore = installWindow({
    SpeechSynthesisUtterance: FakeUtterance,
    speechSynthesis: {
      cancel() {
        cancelCount += 1;
      },
      speak(utterance) {
        spoken.push(utterance);
      }
    }
  });
  let tree;
  try {
    await act(async () => {
      tree = create(
        /* @__PURE__ */ jsx7(
          ConversationReply,
          {
            reply: {
              state: "completed",
              text: "Read this answer",
              context_truncated: false
            },
            pending: false,
            retry: () => void 0,
            disabled: false
          }
        )
      );
    });
    await act(
      async () => tree.root.findByProps({ "aria-label": "Read AI reply aloud" }).props.onClick()
    );
    assert.equal(spoken.length, 1);
    await act(async () => {
      tree.unmount();
    });
    tree = void 0;
    assert.ok(cancelCount >= 2);
  } finally {
    tree?.unmount();
    restore();
  }
});
test("a streaming reply renders partial Markdown without completion-only actions", async () => {
  const restore = installWindow({});
  let tree;
  try {
    await act(async () => {
      tree = create(
        /* @__PURE__ */ jsx7(
          ConversationReply,
          {
            reply: {
              state: "generating",
              text: "Partial **answer**",
              context_truncated: false
            },
            pending: true,
            retry: () => void 0,
            disabled: false
          }
        )
      );
    });
    assert.ok(
      tree.root.findAllByProps({ role: "status" }).some((node) => node.children.join("").includes("Rukh is replying"))
    );
    assert.ok(
      tree.root.findAllByType("strong").some((node) => node.children.join("") === "answer")
    );
    assert.equal(
      tree.root.findAllByProps({ "aria-label": "Copy AI reply" }).length,
      0
    );
    assert.equal(
      tree.root.findAllByProps({ "aria-label": "Read AI reply aloud" }).length,
      0
    );
  } finally {
    if (tree)
      await act(async () => {
        tree.unmount();
      });
    restore();
  }
});
test("a disconnected reply keeps visible partial text and offers recovery without a busy spinner", async () => {
  let tree;
  try {
    await act(async () => {
      tree = create(
        /* @__PURE__ */ jsx7(
          ConversationReply,
          {
            reply: {
              state: "generating",
              text: "Partial **answer**",
              context_truncated: false
            },
            pending: false,
            error: "Connection lost. Check the saved reply.",
            retry: () => void 0,
            disabled: false
          }
        )
      );
    });
    assert.ok(
      tree.root.findAllByType("strong").some((node) => node.children.join("") === "answer")
    );
    assert.equal(
      tree.root.findByProps({ "aria-label": "Rukh AI reply" }).props["aria-busy"],
      false
    );
    assert.equal(
      tree.root.findByProps({ "aria-label": "Retry AI reply" }).props.disabled,
      false
    );
  } finally {
    if (tree)
      await act(async () => {
        tree.unmount();
      });
  }
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL0NvbnZlcnNhdGlvblJlcGx5LnRlc3QudHN4IiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9idXR0b24vQnV0dG9uLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL3VzZS1idXR0b24vdXNlQnV0dG9uLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGZsb2F0aW5nLXVpL3V0aWxzL2Rpc3QvZmxvYXRpbmctdWkudXRpbHMuZG9tLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvc2FmZVJlYWN0Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvdXNlUmVmV2l0aEluaXQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy91c2VTdGFibGVDYWxsYmFjay5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL2NyZWF0ZUxvZ09uY2UubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy9lcnJvci5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL3VzZUlzb0xheW91dEVmZmVjdC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL21lcmdlT2JqZWN0cy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L21lcmdlLXByb3BzL21lcmdlUHJvcHMubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy9mb3JtYXRFcnJvck1lc3NhZ2UubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvY29tcG9zaXRlL3Jvb3QvQ29tcG9zaXRlUm9vdENvbnRleHQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC91dGlscy91c2VGb2N1c2FibGVXaGVuRGlzYWJsZWQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy9vd25lci5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L3V0aWxzL2Rpc3BhdGNoQ2xpY2tXaXRoTW9kaWZpZXJzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL3VzZVJlbmRlckVsZW1lbnQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy91c2VNZXJnZWRSZWZzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvZ2V0UmVhY3RFbGVtZW50UmVmLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvcmVhY3RWZXJzaW9uLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvd2Fybi5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL2VtcHR5Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2dldFN0YXRlQXR0cmlidXRlc1Byb3BzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvdXRpbHMvcmVzb2x2ZUNsYXNzTmFtZS5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L3V0aWxzL3Jlc29sdmVTdHlsZS5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2Nsc3gvZGlzdC9jbHN4Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvY2xhc3MtdmFyaWFuY2UtYXV0aG9yaXR5L2Rpc3QvaW5kZXgubWpzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Rlc2lnbi1zeXN0ZW0vc3JjL2NvbXBvbmVudHMvdWkvYnV0dG9uLnRzeCIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi91dGlscy50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9jbGFzcy1ncm91cC11dGlscy50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9scnUtY2FjaGUudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvcGFyc2UtY2xhc3MtbmFtZS50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9zb3J0LW1vZGlmaWVycy50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9jb25maWctdXRpbHMudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvbWVyZ2UtY2xhc3NsaXN0LnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL3R3LWpvaW4udHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvY3JlYXRlLXRhaWx3aW5kLW1lcmdlLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL2Zyb20tdGhlbWUudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3RhaWx3aW5kLW1lcmdlL3NyYy9saWIvdmFsaWRhdG9ycy50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9kZWZhdWx0LWNvbmZpZy50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi9tZXJnZS1jb25maWdzLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy90YWlsd2luZC1tZXJnZS9zcmMvbGliL2V4dGVuZC10YWlsd2luZC1tZXJnZS50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xpYi90dy1tZXJnZS50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9kZXNpZ24tc3lzdGVtL3NyYy91dGlscy9jbi50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW5wdXQvSW5wdXQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9maWVsZC9pbmRleC5wYXJ0cy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ZpZWxkL3Jvb3QvRmllbGRSb290Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2ZpZWxkLXJvb3QtY29udGV4dC9GaWVsZFJvb3RDb250ZXh0Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGQvY29udHJvbC9GaWVsZENvbnRyb2xEYXRhQXR0cmlidXRlcy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy9maWVsZC1jb25zdGFudHMvY29uc3RhbnRzLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGRzZXQvcm9vdC9GaWVsZHNldFJvb3RDb250ZXh0Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2Zvcm0tY29udGV4dC9Gb3JtQ29udGV4dC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy9sYWJlbGFibGUtcHJvdmlkZXIvTGFiZWxhYmxlUHJvdmlkZXIubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS91dGlscy91c2VJZC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL3VzZUZvcmNlZFJlcmVuZGVyaW5nLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL3VzZUJhc2VVaUlkLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci9MYWJlbGFibGVDb250ZXh0Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci91c2VMYWJlbGFibGVJZC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL3NoYWRvd0RvbS5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy9UcmFuc2l0aW9uU3RhdHVzRGF0YUF0dHJpYnV0ZXMubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvc3RhdGVBdHRyaWJ1dGVzTWFwcGluZy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L3V0aWxzL3VzZVJlZ2lzdGVyZWRMYWJlbElkLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci91c2VMYWJlbC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ZpZWxkL3Jvb3QvdXNlRmllbGRWYWxpZGF0aW9uLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvdXRpbHMvdXNlT25Nb3VudC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL3VzZVRpbWVvdXQubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9maWVsZC91dGlscy9nZXRDb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2ZpZWxkLXJlZ2lzdGVyLWNvbnRyb2wvdXNlRmllbGRDb250cm9sUmVnaXN0cmF0aW9uLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGQvbGFiZWwvRmllbGRMYWJlbC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ZpZWxkL2l0ZW0vRmllbGRJdGVtQ29udGV4dC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ZpZWxkL2Vycm9yL0ZpZWxkRXJyb3IubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvdXNlT3BlbkNoYW5nZUNvbXBsZXRlLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL3VzZUFuaW1hdGlvbnNGaW5pc2hlZC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3V0aWxzL3VzZUFuaW1hdGlvbkZyYW1lLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvdXRpbHMvcmVzb2x2ZVJlZi5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L3V0aWxzL2dldEZpbml0ZUFuaW1hdGlvbnMubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvdXNlVHJhbnNpdGlvblN0YXR1cy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ZpZWxkL2Rlc2NyaXB0aW9uL0ZpZWxkRGVzY3JpcHRpb24ubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9maWVsZC9jb250cm9sL0ZpZWxkQ29udHJvbC5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy9maWVsZC1yb290LWNvbnRleHQvdXNlU2V0RmllbGRGb2N1c2VkLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2ZpZWxkLXJlZ2lzdGVyLWNvbnRyb2wvdXNlUmVnaXN0ZXJGaWVsZENvbnRyb2wubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9pbnRlcm5hbHMvdXNlVmFsdWVDaGFuZ2VkLm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvaW50ZXJuYWxzL2NyZWF0ZUJhc2VVSUV2ZW50RGV0YWlscy5tanMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL0BiYXNlLXVpL3JlYWN0L2ludGVybmFscy9yZWFzb24tcGFydHMubWpzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AYmFzZS11aS9yZWFjdC9maWVsZC92YWxpZGl0eS9GaWVsZFZhbGlkaXR5Lm1qcyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvQGJhc2UtdWkvcmVhY3QvZmllbGQvaXRlbS9GaWVsZEl0ZW0ubWpzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Rlc2lnbi1zeXN0ZW0vc3JjL2NvbXBvbmVudHMvdWkvaW5wdXQudHN4IiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Rlc2lnbi1zeXN0ZW0vc3JjL2NvbXBvbmVudHMvY29tbW9uL0Vycm9yU3RhdGUudHN4IiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLXVpL3NyYy9Db252ZXJzYXRpb25SZXBseS50c3giLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL01hcmtkb3duTWVzc2FnZS50c3giLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL1JlYWRBbG91ZEJ1dHRvbi50c3giLCAiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL3NwZWVjaC50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci11aS9zcmMvdWlDbGFzc2VzLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgYXNzZXJ0IGZyb20gXCJub2RlOmFzc2VydC9zdHJpY3RcIjtcbmltcG9ydCB0ZXN0IGZyb20gXCJub2RlOnRlc3RcIjtcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IGFjdCwgY3JlYXRlLCB0eXBlIFJlYWN0VGVzdFJlbmRlcmVyIH0gZnJvbSBcInJlYWN0LXRlc3QtcmVuZGVyZXJcIjtcbmltcG9ydCBDb252ZXJzYXRpb25SZXBseSBmcm9tIFwiLi9Db252ZXJzYXRpb25SZXBseVwiO1xuXG5mdW5jdGlvbiBpbnN0YWxsV2luZG93KHZhbHVlOiB1bmtub3duKSB7XG4gIGNvbnN0IHByZXZpb3VzID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihnbG9iYWxUaGlzLCBcIndpbmRvd1wiKTtcbiAgT2JqZWN0LmRlZmluZVByb3BlcnR5KGdsb2JhbFRoaXMsIFwid2luZG93XCIsIHtcbiAgICBjb25maWd1cmFibGU6IHRydWUsXG4gICAgd3JpdGFibGU6IHRydWUsXG4gICAgdmFsdWUsXG4gIH0pO1xuICByZXR1cm4gKCkgPT4ge1xuICAgIGlmIChwcmV2aW91cykgT2JqZWN0LmRlZmluZVByb3BlcnR5KGdsb2JhbFRoaXMsIFwid2luZG93XCIsIHByZXZpb3VzKTtcbiAgICBlbHNlIFJlZmxlY3QuZGVsZXRlUHJvcGVydHkoZ2xvYmFsVGhpcywgXCJ3aW5kb3dcIik7XG4gIH07XG59XG5cbnRlc3QoXCJhIGNvbXBsZXRlZCByZXBseSBjYW4gYmUgcmVhZCBhbG91ZCBhbmQgc3RvcHBlZCB3aXRoIGJyb3dzZXIgc3BlZWNoIHN5bnRoZXNpc1wiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IHNwb2tlbjogeyB0ZXh0OiBzdHJpbmc7IGxhbmc6IHN0cmluZzsgb25lbmQ6ICgoKSA9PiB2b2lkKSB8IG51bGwgfVtdID1cbiAgICBbXTtcbiAgbGV0IGNhbmNlbENvdW50ID0gMDtcbiAgY2xhc3MgRmFrZVV0dGVyYW5jZSB7XG4gICAgbGFuZyA9IFwiXCI7XG4gICAgb25lbmQ6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuICAgIG9uZXJyb3I6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuICAgIGNvbnN0cnVjdG9yKHB1YmxpYyB0ZXh0ID0gXCJcIikge31cbiAgfVxuICBjb25zdCByZXN0b3JlID0gaW5zdGFsbFdpbmRvdyh7XG4gICAgU3BlZWNoU3ludGhlc2lzVXR0ZXJhbmNlOiBGYWtlVXR0ZXJhbmNlLFxuICAgIHNwZWVjaFN5bnRoZXNpczoge1xuICAgICAgY2FuY2VsKCkge1xuICAgICAgICBjYW5jZWxDb3VudCArPSAxO1xuICAgICAgfSxcbiAgICAgIHNwZWFrKHV0dGVyYW5jZTogRmFrZVV0dGVyYW5jZSkge1xuICAgICAgICBzcG9rZW4ucHVzaCh1dHRlcmFuY2UpO1xuICAgICAgfSxcbiAgICB9LFxuICB9KTtcbiAgbGV0IHRyZWU6IFJlYWN0VGVzdFJlbmRlcmVyIHwgdW5kZWZpbmVkO1xuICB0cnkge1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICB0cmVlID0gY3JlYXRlKFxuICAgICAgICA8Q29udmVyc2F0aW9uUmVwbHlcbiAgICAgICAgICByZXBseT17e1xuICAgICAgICAgICAgc3RhdGU6IFwiY29tcGxldGVkXCIsXG4gICAgICAgICAgICB0ZXh0OiBcIlx1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRVx1MDlBRlx1MDlCQyBcdTA5ODlcdTA5QTRcdTA5Q0RcdTA5QTRcdTA5QjBcIixcbiAgICAgICAgICAgIGNvbnRleHRfdHJ1bmNhdGVkOiBmYWxzZSxcbiAgICAgICAgICB9fVxuICAgICAgICAgIHBlbmRpbmc9e2ZhbHNlfVxuICAgICAgICAgIHJldHJ5PXsoKSA9PiB1bmRlZmluZWR9XG4gICAgICAgICAgZGlzYWJsZWQ9e2ZhbHNlfVxuICAgICAgICAvPixcbiAgICAgICk7XG4gICAgfSk7XG4gICAgYXdhaXQgYWN0KGFzeW5jICgpID0+XG4gICAgICB0cmVlIS5yb290XG4gICAgICAgIC5maW5kQnlQcm9wcyh7IFwiYXJpYS1sYWJlbFwiOiBcIlJlYWQgQUkgcmVwbHkgYWxvdWRcIiB9KVxuICAgICAgICAucHJvcHMub25DbGljaygpLFxuICAgICk7XG4gICAgYXNzZXJ0LmVxdWFsKHNwb2tlbi5sZW5ndGgsIDEpO1xuICAgIGFzc2VydC5lcXVhbChzcG9rZW5bMF0udGV4dCwgXCJcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkVcdTA5QUZcdTA5QkMgXHUwOTg5XHUwOUE0XHUwOUNEXHUwOUE0XHUwOUIwXCIpO1xuICAgIGFzc2VydC5lcXVhbChzcG9rZW5bMF0ubGFuZywgXCJibi1CRFwiKTtcblxuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PlxuICAgICAgdHJlZSEucm9vdFxuICAgICAgICAuZmluZEJ5UHJvcHMoeyBcImFyaWEtbGFiZWxcIjogXCJTdG9wIHJlYWRpbmcgYWxvdWRcIiB9KVxuICAgICAgICAucHJvcHMub25DbGljaygpLFxuICAgICk7XG4gICAgYXNzZXJ0Lm9rKGNhbmNlbENvdW50ID49IDIpO1xuICAgIGFzc2VydC5vayhcbiAgICAgIHRyZWUhLnJvb3RcbiAgICAgICAgLmZpbmRBbGxCeVByb3BzKHsgcm9sZTogXCJzdGF0dXNcIiB9KVxuICAgICAgICAuc29tZSgobm9kZSkgPT4gbm9kZS5jaGlsZHJlbi5qb2luKFwiXCIpLmluY2x1ZGVzKFwic3RvcHBlZFwiKSksXG4gICAgKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBpZiAodHJlZSlcbiAgICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICAgIHRyZWUhLnVubW91bnQoKTtcbiAgICAgIH0pO1xuICAgIHJlc3RvcmUoKTtcbiAgfVxufSk7XG5cbnRlc3QoXCJ1bm1vdW50aW5nIGEgcmVwbHkgd2hpbGUgcmVhZGluZyBjYW5jZWxzIGJyb3dzZXIgc3BlZWNoIHN5bnRoZXNpc1wiLCBhc3luYyAoKSA9PiB7XG4gIGxldCBjYW5jZWxDb3VudCA9IDA7XG4gIGNvbnN0IHNwb2tlbjogdW5rbm93bltdID0gW107XG4gIGNsYXNzIEZha2VVdHRlcmFuY2Uge1xuICAgIGxhbmcgPSBcIlwiO1xuICAgIG9uZW5kOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcbiAgICBvbmVycm9yOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcbiAgICBjb25zdHJ1Y3RvcihwdWJsaWMgdGV4dCA9IFwiXCIpIHt9XG4gIH1cbiAgY29uc3QgcmVzdG9yZSA9IGluc3RhbGxXaW5kb3coe1xuICAgIFNwZWVjaFN5bnRoZXNpc1V0dGVyYW5jZTogRmFrZVV0dGVyYW5jZSxcbiAgICBzcGVlY2hTeW50aGVzaXM6IHtcbiAgICAgIGNhbmNlbCgpIHtcbiAgICAgICAgY2FuY2VsQ291bnQgKz0gMTtcbiAgICAgIH0sXG4gICAgICBzcGVhayh1dHRlcmFuY2U6IEZha2VVdHRlcmFuY2UpIHtcbiAgICAgICAgc3Bva2VuLnB1c2godXR0ZXJhbmNlKTtcbiAgICAgIH0sXG4gICAgfSxcbiAgfSk7XG4gIGxldCB0cmVlOiBSZWFjdFRlc3RSZW5kZXJlciB8IHVuZGVmaW5lZDtcbiAgdHJ5IHtcbiAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJlZSA9IGNyZWF0ZShcbiAgICAgICAgPENvbnZlcnNhdGlvblJlcGx5XG4gICAgICAgICAgcmVwbHk9e3tcbiAgICAgICAgICAgIHN0YXRlOiBcImNvbXBsZXRlZFwiLFxuICAgICAgICAgICAgdGV4dDogXCJSZWFkIHRoaXMgYW5zd2VyXCIsXG4gICAgICAgICAgICBjb250ZXh0X3RydW5jYXRlZDogZmFsc2UsXG4gICAgICAgICAgfX1cbiAgICAgICAgICBwZW5kaW5nPXtmYWxzZX1cbiAgICAgICAgICByZXRyeT17KCkgPT4gdW5kZWZpbmVkfVxuICAgICAgICAgIGRpc2FibGVkPXtmYWxzZX1cbiAgICAgICAgLz4sXG4gICAgICApO1xuICAgIH0pO1xuICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PlxuICAgICAgdHJlZSEucm9vdFxuICAgICAgICAuZmluZEJ5UHJvcHMoeyBcImFyaWEtbGFiZWxcIjogXCJSZWFkIEFJIHJlcGx5IGFsb3VkXCIgfSlcbiAgICAgICAgLnByb3BzLm9uQ2xpY2soKSxcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChzcG9rZW4ubGVuZ3RoLCAxKTtcbiAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJlZSEudW5tb3VudCgpO1xuICAgIH0pO1xuICAgIHRyZWUgPSB1bmRlZmluZWQ7XG4gICAgYXNzZXJ0Lm9rKGNhbmNlbENvdW50ID49IDIpO1xuICB9IGZpbmFsbHkge1xuICAgIHRyZWU/LnVubW91bnQoKTtcbiAgICByZXN0b3JlKCk7XG4gIH1cbn0pO1xuXG50ZXN0KFwiYSBzdHJlYW1pbmcgcmVwbHkgcmVuZGVycyBwYXJ0aWFsIE1hcmtkb3duIHdpdGhvdXQgY29tcGxldGlvbi1vbmx5IGFjdGlvbnNcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCByZXN0b3JlID0gaW5zdGFsbFdpbmRvdyh7fSk7XG4gIGxldCB0cmVlOiBSZWFjdFRlc3RSZW5kZXJlciB8IHVuZGVmaW5lZDtcbiAgdHJ5IHtcbiAgICBhd2FpdCBhY3QoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJlZSA9IGNyZWF0ZShcbiAgICAgICAgPENvbnZlcnNhdGlvblJlcGx5XG4gICAgICAgICAgcmVwbHk9e3tcbiAgICAgICAgICAgIHN0YXRlOiBcImdlbmVyYXRpbmdcIixcbiAgICAgICAgICAgIHRleHQ6IFwiUGFydGlhbCAqKmFuc3dlcioqXCIsXG4gICAgICAgICAgICBjb250ZXh0X3RydW5jYXRlZDogZmFsc2UsXG4gICAgICAgICAgfX1cbiAgICAgICAgICBwZW5kaW5nPXt0cnVlfVxuICAgICAgICAgIHJldHJ5PXsoKSA9PiB1bmRlZmluZWR9XG4gICAgICAgICAgZGlzYWJsZWQ9e2ZhbHNlfVxuICAgICAgICAvPixcbiAgICAgICk7XG4gICAgfSk7XG4gICAgYXNzZXJ0Lm9rKFxuICAgICAgdHJlZSEucm9vdFxuICAgICAgICAuZmluZEFsbEJ5UHJvcHMoeyByb2xlOiBcInN0YXR1c1wiIH0pXG4gICAgICAgIC5zb21lKChub2RlKSA9PiBub2RlLmNoaWxkcmVuLmpvaW4oXCJcIikuaW5jbHVkZXMoXCJSdWtoIGlzIHJlcGx5aW5nXCIpKSxcbiAgICApO1xuICAgIGFzc2VydC5vayhcbiAgICAgIHRyZWUhLnJvb3RcbiAgICAgICAgLmZpbmRBbGxCeVR5cGUoXCJzdHJvbmdcIilcbiAgICAgICAgLnNvbWUoKG5vZGUpID0+IG5vZGUuY2hpbGRyZW4uam9pbihcIlwiKSA9PT0gXCJhbnN3ZXJcIiksXG4gICAgKTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICB0cmVlIS5yb290LmZpbmRBbGxCeVByb3BzKHsgXCJhcmlhLWxhYmVsXCI6IFwiQ29weSBBSSByZXBseVwiIH0pLmxlbmd0aCxcbiAgICAgIDAsXG4gICAgKTtcbiAgICBhc3NlcnQuZXF1YWwoXG4gICAgICB0cmVlIS5yb290LmZpbmRBbGxCeVByb3BzKHsgXCJhcmlhLWxhYmVsXCI6IFwiUmVhZCBBSSByZXBseSBhbG91ZFwiIH0pLmxlbmd0aCxcbiAgICAgIDAsXG4gICAgKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBpZiAodHJlZSlcbiAgICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICAgIHRyZWUhLnVubW91bnQoKTtcbiAgICAgIH0pO1xuICAgIHJlc3RvcmUoKTtcbiAgfVxufSk7XG5cbnRlc3QoXCJhIGRpc2Nvbm5lY3RlZCByZXBseSBrZWVwcyB2aXNpYmxlIHBhcnRpYWwgdGV4dCBhbmQgb2ZmZXJzIHJlY292ZXJ5IHdpdGhvdXQgYSBidXN5IHNwaW5uZXJcIiwgYXN5bmMgKCkgPT4ge1xuICBsZXQgdHJlZTogUmVhY3RUZXN0UmVuZGVyZXIgfCB1bmRlZmluZWQ7XG4gIHRyeSB7XG4gICAgYXdhaXQgYWN0KGFzeW5jICgpID0+IHtcbiAgICAgIHRyZWUgPSBjcmVhdGUoXG4gICAgICAgIDxDb252ZXJzYXRpb25SZXBseVxuICAgICAgICAgIHJlcGx5PXt7XG4gICAgICAgICAgICBzdGF0ZTogXCJnZW5lcmF0aW5nXCIsXG4gICAgICAgICAgICB0ZXh0OiBcIlBhcnRpYWwgKiphbnN3ZXIqKlwiLFxuICAgICAgICAgICAgY29udGV4dF90cnVuY2F0ZWQ6IGZhbHNlLFxuICAgICAgICAgIH19XG4gICAgICAgICAgcGVuZGluZz17ZmFsc2V9XG4gICAgICAgICAgZXJyb3I9XCJDb25uZWN0aW9uIGxvc3QuIENoZWNrIHRoZSBzYXZlZCByZXBseS5cIlxuICAgICAgICAgIHJldHJ5PXsoKSA9PiB1bmRlZmluZWR9XG4gICAgICAgICAgZGlzYWJsZWQ9e2ZhbHNlfVxuICAgICAgICAvPixcbiAgICAgICk7XG4gICAgfSk7XG4gICAgYXNzZXJ0Lm9rKFxuICAgICAgdHJlZSEucm9vdFxuICAgICAgICAuZmluZEFsbEJ5VHlwZShcInN0cm9uZ1wiKVxuICAgICAgICAuc29tZSgobm9kZSkgPT4gbm9kZS5jaGlsZHJlbi5qb2luKFwiXCIpID09PSBcImFuc3dlclwiKSxcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIHRyZWUhLnJvb3QuZmluZEJ5UHJvcHMoeyBcImFyaWEtbGFiZWxcIjogXCJSdWtoIEFJIHJlcGx5XCIgfSkucHJvcHNbXG4gICAgICAgIFwiYXJpYS1idXN5XCJcbiAgICAgIF0sXG4gICAgICBmYWxzZSxcbiAgICApO1xuICAgIGFzc2VydC5lcXVhbChcbiAgICAgIHRyZWUhLnJvb3QuZmluZEJ5UHJvcHMoeyBcImFyaWEtbGFiZWxcIjogXCJSZXRyeSBBSSByZXBseVwiIH0pLnByb3BzLmRpc2FibGVkLFxuICAgICAgZmFsc2UsXG4gICAgKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBpZiAodHJlZSlcbiAgICAgIGF3YWl0IGFjdChhc3luYyAoKSA9PiB7XG4gICAgICAgIHRyZWUhLnVubW91bnQoKTtcbiAgICAgIH0pO1xuICB9XG59KTtcbiIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZUJ1dHRvbiB9IGZyb20gXCIuLi9pbnRlcm5hbHMvdXNlLWJ1dHRvbi91c2VCdXR0b24ubWpzXCI7XG5pbXBvcnQgeyB1c2VSZW5kZXJFbGVtZW50IH0gZnJvbSBcIi4uL2ludGVybmFscy91c2VSZW5kZXJFbGVtZW50Lm1qc1wiO1xuLyoqXG4gKiBBIGJ1dHRvbiBjb21wb25lbnQgdGhhdCBjYW4gYmUgdXNlZCB0byB0cmlnZ2VyIGFjdGlvbnMuXG4gKiBSZW5kZXJzIGEgYDxidXR0b24+YCBlbGVtZW50LlxuICpcbiAqIERvY3VtZW50YXRpb246IFtCYXNlIFVJIEJ1dHRvbl0oaHR0cHM6Ly9iYXNlLXVpLmNvbS9yZWFjdC9jb21wb25lbnRzL2J1dHRvbilcbiAqL1xuZXhwb3J0IGNvbnN0IEJ1dHRvbiA9IC8qI19fUFVSRV9fKi9SZWFjdC5mb3J3YXJkUmVmKGZ1bmN0aW9uIEJ1dHRvbihjb21wb25lbnRQcm9wcywgZm9yd2FyZGVkUmVmKSB7XG4gIGNvbnN0IHtcbiAgICByZW5kZXIsXG4gICAgY2xhc3NOYW1lLFxuICAgIGRpc2FibGVkID0gZmFsc2UsXG4gICAgZm9jdXNhYmxlV2hlbkRpc2FibGVkID0gZmFsc2UsXG4gICAgbmF0aXZlQnV0dG9uID0gdHJ1ZSxcbiAgICBzdHlsZSxcbiAgICAuLi5lbGVtZW50UHJvcHNcbiAgfSA9IGNvbXBvbmVudFByb3BzO1xuICBjb25zdCB7XG4gICAgZ2V0QnV0dG9uUHJvcHMsXG4gICAgYnV0dG9uUmVmXG4gIH0gPSB1c2VCdXR0b24oe1xuICAgIGRpc2FibGVkLFxuICAgIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCxcbiAgICBuYXRpdmU6IG5hdGl2ZUJ1dHRvblxuICB9KTtcbiAgY29uc3Qgc3RhdGUgPSB7XG4gICAgZGlzYWJsZWRcbiAgfTtcbiAgcmV0dXJuIHVzZVJlbmRlckVsZW1lbnQoJ2J1dHRvbicsIGNvbXBvbmVudFByb3BzLCB7XG4gICAgc3RhdGUsXG4gICAgcmVmOiBbZm9yd2FyZGVkUmVmLCBidXR0b25SZWZdLFxuICAgIHByb3BzOiBbZWxlbWVudFByb3BzLCBnZXRCdXR0b25Qcm9wc11cbiAgfSk7XG59KTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIEJ1dHRvbi5kaXNwbGF5TmFtZSA9IFwiQnV0dG9uXCI7IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgaXNIVE1MRWxlbWVudCB9IGZyb20gJ0BmbG9hdGluZy11aS91dGlscy9kb20nO1xuaW1wb3J0IHsgdXNlU3RhYmxlQ2FsbGJhY2sgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VTdGFibGVDYWxsYmFjayc7XG5pbXBvcnQgeyBlcnJvciB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL2Vycm9yJztcbmltcG9ydCB7IFNhZmVSZWFjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3NhZmVSZWFjdCc7XG5pbXBvcnQgeyB1c2VJc29MYXlvdXRFZmZlY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VJc29MYXlvdXRFZmZlY3QnO1xuaW1wb3J0IHsgbWFrZUV2ZW50UHJldmVudGFibGUsIG1lcmdlUHJvcHMgfSBmcm9tIFwiLi4vLi4vbWVyZ2UtcHJvcHMvaW5kZXgubWpzXCI7XG5pbXBvcnQgeyB1c2VDb21wb3NpdGVSb290Q29udGV4dCB9IGZyb20gXCIuLi9jb21wb3NpdGUvcm9vdC9Db21wb3NpdGVSb290Q29udGV4dC5tanNcIjtcbmltcG9ydCB7IHVzZUZvY3VzYWJsZVdoZW5EaXNhYmxlZCB9IGZyb20gXCIuLi8uLi91dGlscy91c2VGb2N1c2FibGVXaGVuRGlzYWJsZWQubWpzXCI7XG5pbXBvcnQgeyBkaXNwYXRjaENsaWNrV2l0aE1vZGlmaWVycyB9IGZyb20gXCIuLi8uLi91dGlscy9kaXNwYXRjaENsaWNrV2l0aE1vZGlmaWVycy5tanNcIjtcbmV4cG9ydCBmdW5jdGlvbiB1c2VCdXR0b24ocGFyYW1ldGVycyA9IHt9KSB7XG4gIGNvbnN0IHtcbiAgICBkaXNhYmxlZCA9IGZhbHNlLFxuICAgIGZvY3VzYWJsZVdoZW5EaXNhYmxlZCxcbiAgICB0YWJJbmRleCA9IDAsXG4gICAgbmF0aXZlOiBpc05hdGl2ZUJ1dHRvbiA9IHRydWUsXG4gICAgY29tcG9zaXRlOiBjb21wb3NpdGVQcm9wXG4gIH0gPSBwYXJhbWV0ZXJzO1xuICBjb25zdCBlbGVtZW50UmVmID0gUmVhY3QudXNlUmVmKG51bGwpO1xuICBjb25zdCBjb21wb3NpdGVSb290Q29udGV4dCA9IHVzZUNvbXBvc2l0ZVJvb3RDb250ZXh0KHRydWUpO1xuICBjb25zdCBpc0NvbXBvc2l0ZUl0ZW0gPSBjb21wb3NpdGVQcm9wID8/IGNvbXBvc2l0ZVJvb3RDb250ZXh0ICE9PSB1bmRlZmluZWQ7XG4gIGNvbnN0IHtcbiAgICBwcm9wczogZm9jdXNhYmxlV2hlbkRpc2FibGVkUHJvcHNcbiAgfSA9IHVzZUZvY3VzYWJsZVdoZW5EaXNhYmxlZCh7XG4gICAgZm9jdXNhYmxlV2hlbkRpc2FibGVkLFxuICAgIGRpc2FibGVkLFxuICAgIGNvbXBvc2l0ZTogaXNDb21wb3NpdGVJdGVtLFxuICAgIHRhYkluZGV4LFxuICAgIGlzTmF0aXZlQnV0dG9uXG4gIH0pO1xuICBpZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09ICdwcm9kdWN0aW9uJykge1xuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSByZWFjdC1ob29rcy9ydWxlcy1vZi1ob29rc1xuICAgIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XG4gICAgICBpZiAoIWVsZW1lbnRSZWYuY3VycmVudCkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBpc0J1dHRvblRhZyA9IGlzQnV0dG9uRWxlbWVudChlbGVtZW50UmVmLmN1cnJlbnQpO1xuICAgICAgaWYgKGlzTmF0aXZlQnV0dG9uKSB7XG4gICAgICAgIGlmICghaXNCdXR0b25UYWcpIHtcbiAgICAgICAgICBjb25zdCBvd25lclN0YWNrTWVzc2FnZSA9IFNhZmVSZWFjdC5jYXB0dXJlT3duZXJTdGFjaz8uKCkgfHwgJyc7XG4gICAgICAgICAgY29uc3QgbWVzc2FnZSA9ICdBIGNvbXBvbmVudCB0aGF0IGFjdHMgYXMgYSBidXR0b24gZXhwZWN0ZWQgYSBuYXRpdmUgPGJ1dHRvbj4gYmVjYXVzZSB0aGUgJyArICdgbmF0aXZlQnV0dG9uYCBwcm9wIGlzIHRydWUuIFJlbmRlcmluZyBhIG5vbi08YnV0dG9uPiByZW1vdmVzIG5hdGl2ZSBidXR0b24gJyArICdzZW1hbnRpY3MsIHdoaWNoIGNhbiBpbXBhY3QgZm9ybXMgYW5kIGFjY2Vzc2liaWxpdHkuIFVzZSBhIHJlYWwgPGJ1dHRvbj4gaW4gdGhlICcgKyAnYHJlbmRlcmAgcHJvcCwgb3Igc2V0IGBuYXRpdmVCdXR0b25gIHRvIGBmYWxzZWAuJztcbiAgICAgICAgICBlcnJvcihgJHttZXNzYWdlfSR7b3duZXJTdGFja01lc3NhZ2V9YCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoaXNCdXR0b25UYWcpIHtcbiAgICAgICAgY29uc3Qgb3duZXJTdGFja01lc3NhZ2UgPSBTYWZlUmVhY3QuY2FwdHVyZU93bmVyU3RhY2s/LigpIHx8ICcnO1xuICAgICAgICBjb25zdCBtZXNzYWdlID0gJ0EgY29tcG9uZW50IHRoYXQgYWN0cyBhcyBhIGJ1dHRvbiBleHBlY3RlZCBhIG5vbi08YnV0dG9uPiBiZWNhdXNlIHRoZSBgbmF0aXZlQnV0dG9uYCAnICsgJ3Byb3AgaXMgZmFsc2UuIFJlbmRlcmluZyBhIDxidXR0b24+IGtlZXBzIG5hdGl2ZSBiZWhhdmlvciB3aGlsZSBCYXNlIFVJIGFwcGxpZXMgJyArICdub24tbmF0aXZlIGF0dHJpYnV0ZXMgYW5kIGhhbmRsZXJzLCB3aGljaCBjYW4gYWRkIHVuaW50ZW5kZWQgZXh0cmEgYXR0cmlidXRlcyAoc3VjaCAnICsgJ2FzIGByb2xlYCBvciBgYXJpYS1kaXNhYmxlZGApLiBVc2UgYSBub24tPGJ1dHRvbj4gaW4gdGhlIGByZW5kZXJgIHByb3AsIG9yIHNldCAnICsgJ2BuYXRpdmVCdXR0b25gIHRvIGB0cnVlYC4nO1xuICAgICAgICBlcnJvcihgJHttZXNzYWdlfSR7b3duZXJTdGFja01lc3NhZ2V9YCk7XG4gICAgICB9XG4gICAgfSwgW2lzTmF0aXZlQnV0dG9uXSk7XG4gIH1cblxuICAvLyBoYW5kbGVzIGEgZGlzYWJsZWQgY29tcG9zaXRlIGJ1dHRvbiByZW5kZXJpbmcgYW5vdGhlciBidXR0b24sIGUuZy5cbiAgLy8gPFRvb2xiYXIuQnV0dG9uIGRpc2FibGVkIHJlbmRlcj17PE1lbnUuVHJpZ2dlciAvPn0gLz5cbiAgLy8gdGhlIGBkaXNhYmxlZGAgcHJvcCBuZWVkcyB0byBwYXNzIHRocm91Z2ggMiBgdXNlQnV0dG9uYHMgdGhlbiBmaW5hbGx5XG4gIC8vIGRlbGV0ZSB0aGUgYGRpc2FibGVkYCBhdHRyaWJ1dGUgZnJvbSBET01cbiAgY29uc3QgdXBkYXRlRGlzYWJsZWQgPSBSZWFjdC51c2VDYWxsYmFjaygoKSA9PiB7XG4gICAgY29uc3QgZWxlbWVudCA9IGVsZW1lbnRSZWYuY3VycmVudDtcbiAgICBpZiAoIWlzQnV0dG9uRWxlbWVudChlbGVtZW50KSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoaXNDb21wb3NpdGVJdGVtICYmIGRpc2FibGVkICYmIGZvY3VzYWJsZVdoZW5EaXNhYmxlZFByb3BzLmRpc2FibGVkID09PSB1bmRlZmluZWQgJiYgZWxlbWVudC5kaXNhYmxlZCkge1xuICAgICAgZWxlbWVudC5kaXNhYmxlZCA9IGZhbHNlO1xuICAgIH1cbiAgfSwgW2Rpc2FibGVkLCBmb2N1c2FibGVXaGVuRGlzYWJsZWRQcm9wcy5kaXNhYmxlZCwgaXNDb21wb3NpdGVJdGVtXSk7XG4gIHVzZUlzb0xheW91dEVmZmVjdCh1cGRhdGVEaXNhYmxlZCwgW3VwZGF0ZURpc2FibGVkXSk7XG4gIGNvbnN0IGdldEJ1dHRvblByb3BzID0gUmVhY3QudXNlQ2FsbGJhY2soKGV4dGVybmFsUHJvcHMgPSB7fSkgPT4ge1xuICAgIGNvbnN0IHtcbiAgICAgIG9uQ2xpY2s6IGV4dGVybmFsT25DbGljayxcbiAgICAgIG9uTW91c2VEb3duOiBleHRlcm5hbE9uTW91c2VEb3duLFxuICAgICAgb25LZXlVcDogZXh0ZXJuYWxPbktleVVwLFxuICAgICAgb25LZXlEb3duOiBleHRlcm5hbE9uS2V5RG93bixcbiAgICAgIG9uUG9pbnRlckRvd246IGV4dGVybmFsT25Qb2ludGVyRG93bixcbiAgICAgIC4uLm90aGVyRXh0ZXJuYWxQcm9wc1xuICAgIH0gPSBleHRlcm5hbFByb3BzO1xuICAgIHJldHVybiBtZXJnZVByb3BzKHtcbiAgICAgIG9uQ2xpY2soZXZlbnQpIHtcbiAgICAgICAgaWYgKGRpc2FibGVkKSB7XG4gICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgZXh0ZXJuYWxPbkNsaWNrPy4oZXZlbnQpO1xuICAgICAgfSxcbiAgICAgIG9uTW91c2VEb3duKGV2ZW50KSB7XG4gICAgICAgIGlmICghZGlzYWJsZWQpIHtcbiAgICAgICAgICBleHRlcm5hbE9uTW91c2VEb3duPy4oZXZlbnQpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgb25LZXlEb3duKGV2ZW50KSB7XG4gICAgICAgIGlmIChkaXNhYmxlZCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBtYWtlRXZlbnRQcmV2ZW50YWJsZShldmVudCk7XG4gICAgICAgIGV4dGVybmFsT25LZXlEb3duPy4oZXZlbnQpO1xuICAgICAgICBpZiAoZXZlbnQuYmFzZVVJSGFuZGxlclByZXZlbnRlZCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBpc0N1cnJlbnRUYXJnZXQgPSBldmVudC50YXJnZXQgPT09IGV2ZW50LmN1cnJlbnRUYXJnZXQ7XG4gICAgICAgIGNvbnN0IGN1cnJlbnRUYXJnZXQgPSBldmVudC5jdXJyZW50VGFyZ2V0O1xuICAgICAgICBjb25zdCBpc0J1dHRvbiA9IGlzQnV0dG9uRWxlbWVudChjdXJyZW50VGFyZ2V0KTtcbiAgICAgICAgY29uc3QgaXNMaW5rID0gIWlzTmF0aXZlQnV0dG9uICYmIGlzVmFsaWRMaW5rRWxlbWVudChjdXJyZW50VGFyZ2V0KTtcbiAgICAgICAgY29uc3Qgc2hvdWxkQ2xpY2sgPSBpc0N1cnJlbnRUYXJnZXQgJiYgKGlzTmF0aXZlQnV0dG9uID8gaXNCdXR0b24gOiAhaXNMaW5rKTtcbiAgICAgICAgY29uc3QgaXNFbnRlcktleSA9IGV2ZW50LmtleSA9PT0gJ0VudGVyJztcbiAgICAgICAgY29uc3QgaXNTcGFjZUtleSA9IGV2ZW50LmtleSA9PT0gJyAnO1xuICAgICAgICBjb25zdCByb2xlID0gY3VycmVudFRhcmdldC5nZXRBdHRyaWJ1dGUoJ3JvbGUnKTtcbiAgICAgICAgY29uc3QgaXNUZXh0TmF2aWdhdGlvblJvbGUgPSByb2xlPy5zdGFydHNXaXRoKCdtZW51aXRlbScpIHx8IHJvbGUgPT09ICdvcHRpb24nIHx8IHJvbGUgPT09ICdncmlkY2VsbCc7XG4gICAgICAgIGlmIChpc0N1cnJlbnRUYXJnZXQgJiYgaXNDb21wb3NpdGVJdGVtICYmIGlzU3BhY2VLZXkpIHtcbiAgICAgICAgICBpZiAoZXZlbnQuZGVmYXVsdFByZXZlbnRlZCAmJiBpc1RleHROYXZpZ2F0aW9uUm9sZSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgICAgICAgLy8gT25seSBhIG5hdGl2ZS1tb2RlIGl0ZW0gdGhhdCBpc24ndCBhIHJlYWwgPGJ1dHRvbj4gaXMgZXhjbHVkZWQuXG4gICAgICAgICAgaWYgKCFpc05hdGl2ZUJ1dHRvbiB8fCBpc0J1dHRvbikge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudEJhc2VVSUhhbmRsZXIoKTtcbiAgICAgICAgICAgIGRpc3BhdGNoQ2xpY2tXaXRoTW9kaWZpZXJzKGN1cnJlbnRUYXJnZXQsIGV2ZW50KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gS2V5Ym9hcmQgYWNjZXNzaWJpbGl0eSBmb3IgbmF0aXZlIGFuZCBub24tbmF0aXZlIGVsZW1lbnRzLlxuICAgICAgICBpZiAoIXNob3VsZENsaWNrIHx8IGlzTmF0aXZlQnV0dG9uIHx8ICFpc1NwYWNlS2V5ICYmICFpc0VudGVyS2V5KSB7XG4gICAgICAgICAgLy8gU3BhY2UgYWN0aXZhdGVzIGxpbmtzIG9uIGtleXVwIChgcm9sZT1cImJ1dHRvblwiYCBzZW1hbnRpY3MsIG1hdGNoaW5nIHRoZVxuICAgICAgICAgIC8vIGNvbXBvc2l0ZSBwYXRoKTsgcHJldmVudCB0aGUgcGFnZSBzY3JvbGwgU3BhY2Ugd291bGQgb3RoZXJ3aXNlIHRyaWdnZXIuXG4gICAgICAgICAgLy8gRW50ZXIgaXMgbGVmdCB0byB0aGUgYnJvd3NlcidzIG5hdGl2ZSBsaW5rIGFjdGl2YXRpb24uXG4gICAgICAgICAgaWYgKGlzQ3VycmVudFRhcmdldCAmJiBpc0xpbmsgJiYgaXNTcGFjZUtleSkge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gTWF0Y2ggbmF0aXZlIGJ1dHRvbnM6IHByZXZlbnRpbmcgdGhlIGtleWRvd24ncyBkZWZhdWx0IGNhbmNlbHMgYWN0aXZhdGlvbi5cbiAgICAgICAgaWYgKGV2ZW50LmRlZmF1bHRQcmV2ZW50ZWQpIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgaWYgKGlzRW50ZXJLZXkpIHtcbiAgICAgICAgICBldmVudC5wcmV2ZW50QmFzZVVJSGFuZGxlcigpO1xuICAgICAgICAgIGRpc3BhdGNoQ2xpY2tXaXRoTW9kaWZpZXJzKGN1cnJlbnRUYXJnZXQsIGV2ZW50KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIG9uS2V5VXAoZXZlbnQpIHtcbiAgICAgICAgaWYgKGRpc2FibGVkKSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gY2FsbGluZyBwcmV2ZW50RGVmYXVsdCBpbiBrZXlVcCBvbiBhIDxidXR0b24+IHdpbGwgbm90IGRpc3BhdGNoIGEgY2xpY2sgZXZlbnQgaWYgU3BhY2UgaXMgcHJlc3NlZFxuICAgICAgICAvLyBodHRwczovL2NvZGVzYW5kYm94LmlvL3Avc2FuZGJveC9idXR0b24ta2V5dXAtcHJldmVudGRlZmF1bHQtZG43ZjBcbiAgICAgICAgbWFrZUV2ZW50UHJldmVudGFibGUoZXZlbnQpO1xuICAgICAgICBleHRlcm5hbE9uS2V5VXA/LihldmVudCk7XG4gICAgICAgIGlmIChldmVudC50YXJnZXQgPT09IGV2ZW50LmN1cnJlbnRUYXJnZXQgJiYgaXNOYXRpdmVCdXR0b24gJiYgaXNDb21wb3NpdGVJdGVtICYmIGlzQnV0dG9uRWxlbWVudChldmVudC5jdXJyZW50VGFyZ2V0KSAmJiBldmVudC5rZXkgPT09ICcgJykge1xuICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmIChldmVudC5iYXNlVUlIYW5kbGVyUHJldmVudGVkKSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gS2V5Ym9hcmQgYWNjZXNzaWJpbGl0eSBmb3Igbm9uIGludGVyYWN0aXZlIGVsZW1lbnRzLlxuICAgICAgICAvLyBNYXRjaCBuYXRpdmUgYnV0dG9uczogcHJldmVudGluZyB0aGUga2V5dXAncyBkZWZhdWx0IGNhbmNlbHMgU3BhY2UgYWN0aXZhdGlvbi5cbiAgICAgICAgLy8gTGltaXRhdGlvbjogdW5saWtlIGEgbmF0aXZlIDxidXR0b24+LCBhIHByZXZlbnRlZCAqa2V5ZG93biogY2Fubm90IGNhbmNlbCB0aGVcbiAgICAgICAgLy8gYWN0aXZhdGlvbiBcdTIwMTQgbm8gc3RhdGUgaXMga2VwdCBiZXR3ZWVuIGtleWRvd24gYW5kIGtleXVwLCBzbyB3ZSBjYW4ndCB0ZWxsXG4gICAgICAgIC8vIHdoZXRoZXIgdGhlIGtleWRvd24gd2FzIHByZXZlbnRlZCBvciBldmVuIGhhcHBlbmVkIG9uIHRoaXMgZWxlbWVudC5cbiAgICAgICAgaWYgKGV2ZW50LnRhcmdldCA9PT0gZXZlbnQuY3VycmVudFRhcmdldCAmJiAhaXNOYXRpdmVCdXR0b24gJiYgIWlzQ29tcG9zaXRlSXRlbSAmJiAhZXZlbnQuZGVmYXVsdFByZXZlbnRlZCAmJiBldmVudC5rZXkgPT09ICcgJykge1xuICAgICAgICAgIGV2ZW50LnByZXZlbnRCYXNlVUlIYW5kbGVyKCk7XG4gICAgICAgICAgZGlzcGF0Y2hDbGlja1dpdGhNb2RpZmllcnMoZXZlbnQuY3VycmVudFRhcmdldCwgZXZlbnQpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgb25Qb2ludGVyRG93bihldmVudCkge1xuICAgICAgICBpZiAoZGlzYWJsZWQpIHtcbiAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBleHRlcm5hbE9uUG9pbnRlckRvd24/LihldmVudCk7XG4gICAgICB9XG4gICAgfSwgaXNOYXRpdmVCdXR0b24gPyB7XG4gICAgICB0eXBlOiAnYnV0dG9uJ1xuICAgIH0gOiB7XG4gICAgICByb2xlOiAnYnV0dG9uJ1xuICAgIH0sIGZvY3VzYWJsZVdoZW5EaXNhYmxlZFByb3BzLCBvdGhlckV4dGVybmFsUHJvcHMpO1xuICB9LCBbZGlzYWJsZWQsIGZvY3VzYWJsZVdoZW5EaXNhYmxlZFByb3BzLCBpc0NvbXBvc2l0ZUl0ZW0sIGlzTmF0aXZlQnV0dG9uXSk7XG4gIGNvbnN0IGJ1dHRvblJlZiA9IHVzZVN0YWJsZUNhbGxiYWNrKGVsZW1lbnQgPT4ge1xuICAgIGVsZW1lbnRSZWYuY3VycmVudCA9IGVsZW1lbnQ7XG4gICAgdXBkYXRlRGlzYWJsZWQoKTtcbiAgfSk7XG4gIHJldHVybiB7XG4gICAgZ2V0QnV0dG9uUHJvcHMsXG4gICAgYnV0dG9uUmVmXG4gIH07XG59XG5mdW5jdGlvbiBpc0J1dHRvbkVsZW1lbnQoZWxlbSkge1xuICByZXR1cm4gaXNIVE1MRWxlbWVudChlbGVtKSAmJiBlbGVtLnRhZ05hbWUgPT09ICdCVVRUT04nO1xufVxuZnVuY3Rpb24gaXNWYWxpZExpbmtFbGVtZW50KGVsZW0pIHtcbiAgcmV0dXJuIGlzSFRNTEVsZW1lbnQoZWxlbSkgJiYgZWxlbS50YWdOYW1lID09PSAnQScgJiYgQm9vbGVhbihlbGVtLmhyZWYpO1xufSIsICJmdW5jdGlvbiBoYXNXaW5kb3coKSB7XG4gIHJldHVybiB0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJztcbn1cbmZ1bmN0aW9uIGdldE5vZGVOYW1lKG5vZGUpIHtcbiAgaWYgKGlzTm9kZShub2RlKSkge1xuICAgIHJldHVybiAobm9kZS5ub2RlTmFtZSB8fCAnJykudG9Mb3dlckNhc2UoKTtcbiAgfVxuICAvLyBNb2NrZWQgbm9kZXMgaW4gdGVzdGluZyBlbnZpcm9ubWVudHMgbWF5IG5vdCBiZSBpbnN0YW5jZXMgb2YgTm9kZS4gQnlcbiAgLy8gcmV0dXJuaW5nIGAjZG9jdW1lbnRgIGFuIGluZmluaXRlIGxvb3Agd29uJ3Qgb2NjdXIuXG4gIC8vIGh0dHBzOi8vZ2l0aHViLmNvbS9mbG9hdGluZy11aS9mbG9hdGluZy11aS9pc3N1ZXMvMjMxN1xuICByZXR1cm4gJyNkb2N1bWVudCc7XG59XG5mdW5jdGlvbiBnZXRXaW5kb3cobm9kZSkge1xuICB2YXIgX25vZGUkb3duZXJEb2N1bWVudDtcbiAgcmV0dXJuIChub2RlID09IG51bGwgfHwgKF9ub2RlJG93bmVyRG9jdW1lbnQgPSBub2RlLm93bmVyRG9jdW1lbnQpID09IG51bGwgPyB2b2lkIDAgOiBfbm9kZSRvd25lckRvY3VtZW50LmRlZmF1bHRWaWV3KSB8fCB3aW5kb3c7XG59XG5mdW5jdGlvbiBnZXREb2N1bWVudEVsZW1lbnQobm9kZSkge1xuICB2YXIgX3JlZjtcbiAgcmV0dXJuIChfcmVmID0gKGlzTm9kZShub2RlKSA/IG5vZGUub3duZXJEb2N1bWVudCA6IG5vZGUuZG9jdW1lbnQpIHx8IHdpbmRvdy5kb2N1bWVudCkgPT0gbnVsbCA/IHZvaWQgMCA6IF9yZWYuZG9jdW1lbnRFbGVtZW50O1xufVxuZnVuY3Rpb24gaXNOb2RlKHZhbHVlKSB7XG4gIGlmICghaGFzV2luZG93KCkpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcmV0dXJuIHZhbHVlIGluc3RhbmNlb2YgTm9kZSB8fCB2YWx1ZSBpbnN0YW5jZW9mIGdldFdpbmRvdyh2YWx1ZSkuTm9kZTtcbn1cbmZ1bmN0aW9uIGlzRWxlbWVudCh2YWx1ZSkge1xuICBpZiAoIWhhc1dpbmRvdygpKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIHJldHVybiB2YWx1ZSBpbnN0YW5jZW9mIEVsZW1lbnQgfHwgdmFsdWUgaW5zdGFuY2VvZiBnZXRXaW5kb3codmFsdWUpLkVsZW1lbnQ7XG59XG5mdW5jdGlvbiBpc0hUTUxFbGVtZW50KHZhbHVlKSB7XG4gIGlmICghaGFzV2luZG93KCkpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcmV0dXJuIHZhbHVlIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgfHwgdmFsdWUgaW5zdGFuY2VvZiBnZXRXaW5kb3codmFsdWUpLkhUTUxFbGVtZW50O1xufVxuZnVuY3Rpb24gaXNTaGFkb3dSb290KHZhbHVlKSB7XG4gIGlmICghaGFzV2luZG93KCkgfHwgdHlwZW9mIFNoYWRvd1Jvb3QgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIHJldHVybiB2YWx1ZSBpbnN0YW5jZW9mIFNoYWRvd1Jvb3QgfHwgdmFsdWUgaW5zdGFuY2VvZiBnZXRXaW5kb3codmFsdWUpLlNoYWRvd1Jvb3Q7XG59XG5mdW5jdGlvbiBpc092ZXJmbG93RWxlbWVudChlbGVtZW50KSB7XG4gIGNvbnN0IHtcbiAgICBvdmVyZmxvdyxcbiAgICBvdmVyZmxvd1gsXG4gICAgb3ZlcmZsb3dZLFxuICAgIGRpc3BsYXlcbiAgfSA9IGdldENvbXB1dGVkU3R5bGUoZWxlbWVudCk7XG4gIHJldHVybiAvYXV0b3xzY3JvbGx8b3ZlcmxheXxoaWRkZW58Y2xpcC8udGVzdChvdmVyZmxvdyArIG92ZXJmbG93WSArIG92ZXJmbG93WCkgJiYgZGlzcGxheSAhPT0gJ2lubGluZScgJiYgZGlzcGxheSAhPT0gJ2NvbnRlbnRzJztcbn1cbmZ1bmN0aW9uIGlzVGFibGVFbGVtZW50KGVsZW1lbnQpIHtcbiAgcmV0dXJuIC9eKHRhYmxlfHRkfHRoKSQvLnRlc3QoZ2V0Tm9kZU5hbWUoZWxlbWVudCkpO1xufVxuZnVuY3Rpb24gaXNUb3BMYXllcihlbGVtZW50KSB7XG4gIHRyeSB7XG4gICAgaWYgKGVsZW1lbnQubWF0Y2hlcygnOnBvcG92ZXItb3BlbicpKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH0gY2F0Y2ggKF9lKSB7XG4gICAgLy8gbm8tb3BcbiAgfVxuICB0cnkge1xuICAgIHJldHVybiBlbGVtZW50Lm1hdGNoZXMoJzptb2RhbCcpO1xuICB9IGNhdGNoIChfZSkge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxufVxuY29uc3Qgd2lsbENoYW5nZVJlID0gL3RyYW5zZm9ybXx0cmFuc2xhdGV8c2NhbGV8cm90YXRlfHBlcnNwZWN0aXZlfGZpbHRlci87XG5jb25zdCBjb250YWluUmUgPSAvcGFpbnR8bGF5b3V0fHN0cmljdHxjb250ZW50LztcbmNvbnN0IGlzTm90Tm9uZSA9IHZhbHVlID0+ICEhdmFsdWUgJiYgdmFsdWUgIT09ICdub25lJztcbmxldCBpc1dlYktpdFZhbHVlO1xuZnVuY3Rpb24gaXNDb250YWluaW5nQmxvY2soZWxlbWVudE9yQ3NzKSB7XG4gIGNvbnN0IGNzcyA9IGlzRWxlbWVudChlbGVtZW50T3JDc3MpID8gZ2V0Q29tcHV0ZWRTdHlsZShlbGVtZW50T3JDc3MpIDogZWxlbWVudE9yQ3NzO1xuXG4gIC8vIGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuLVVTL2RvY3MvV2ViL0NTUy9Db250YWluaW5nX2Jsb2NrI2lkZW50aWZ5aW5nX3RoZV9jb250YWluaW5nX2Jsb2NrXG4gIC8vIGh0dHBzOi8vZHJhZnRzLmNzc3dnLm9yZy9jc3MtdHJhbnNmb3Jtcy0yLyNpbmRpdmlkdWFsLXRyYW5zZm9ybXNcbiAgcmV0dXJuIGlzTm90Tm9uZShjc3MudHJhbnNmb3JtKSB8fCBpc05vdE5vbmUoY3NzLnRyYW5zbGF0ZSkgfHwgaXNOb3ROb25lKGNzcy5zY2FsZSkgfHwgaXNOb3ROb25lKGNzcy5yb3RhdGUpIHx8IGlzTm90Tm9uZShjc3MucGVyc3BlY3RpdmUpIHx8ICFpc1dlYktpdCgpICYmIChpc05vdE5vbmUoY3NzLmJhY2tkcm9wRmlsdGVyKSB8fCBpc05vdE5vbmUoY3NzLmZpbHRlcikpIHx8IHdpbGxDaGFuZ2VSZS50ZXN0KGNzcy53aWxsQ2hhbmdlIHx8ICcnKSB8fCBjb250YWluUmUudGVzdChjc3MuY29udGFpbiB8fCAnJyk7XG59XG5mdW5jdGlvbiBnZXRDb250YWluaW5nQmxvY2soZWxlbWVudCkge1xuICBsZXQgY3VycmVudE5vZGUgPSBnZXRQYXJlbnROb2RlKGVsZW1lbnQpO1xuICB3aGlsZSAoaXNIVE1MRWxlbWVudChjdXJyZW50Tm9kZSkgJiYgIWlzTGFzdFRyYXZlcnNhYmxlTm9kZShjdXJyZW50Tm9kZSkpIHtcbiAgICBpZiAoaXNDb250YWluaW5nQmxvY2soY3VycmVudE5vZGUpKSB7XG4gICAgICByZXR1cm4gY3VycmVudE5vZGU7XG4gICAgfSBlbHNlIGlmIChpc1RvcExheWVyKGN1cnJlbnROb2RlKSkge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICAgIGN1cnJlbnROb2RlID0gZ2V0UGFyZW50Tm9kZShjdXJyZW50Tm9kZSk7XG4gIH1cbiAgcmV0dXJuIG51bGw7XG59XG5mdW5jdGlvbiBpc1dlYktpdCgpIHtcbiAgaWYgKGlzV2ViS2l0VmFsdWUgPT0gbnVsbCkge1xuICAgIGlzV2ViS2l0VmFsdWUgPSB0eXBlb2YgQ1NTICE9PSAndW5kZWZpbmVkJyAmJiBDU1Muc3VwcG9ydHMgJiYgQ1NTLnN1cHBvcnRzKCctd2Via2l0LWJhY2tkcm9wLWZpbHRlcicsICdub25lJyk7XG4gIH1cbiAgcmV0dXJuIGlzV2ViS2l0VmFsdWU7XG59XG5mdW5jdGlvbiBpc0xhc3RUcmF2ZXJzYWJsZU5vZGUobm9kZSkge1xuICByZXR1cm4gL14oaHRtbHxib2R5fCNkb2N1bWVudCkkLy50ZXN0KGdldE5vZGVOYW1lKG5vZGUpKTtcbn1cbmZ1bmN0aW9uIGdldENvbXB1dGVkU3R5bGUoZWxlbWVudCkge1xuICByZXR1cm4gZ2V0V2luZG93KGVsZW1lbnQpLmdldENvbXB1dGVkU3R5bGUoZWxlbWVudCk7XG59XG5mdW5jdGlvbiBnZXROb2RlU2Nyb2xsKGVsZW1lbnQpIHtcbiAgaWYgKGlzRWxlbWVudChlbGVtZW50KSkge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JvbGxMZWZ0OiBlbGVtZW50LnNjcm9sbExlZnQsXG4gICAgICBzY3JvbGxUb3A6IGVsZW1lbnQuc2Nyb2xsVG9wXG4gICAgfTtcbiAgfVxuICByZXR1cm4ge1xuICAgIHNjcm9sbExlZnQ6IGVsZW1lbnQuc2Nyb2xsWCxcbiAgICBzY3JvbGxUb3A6IGVsZW1lbnQuc2Nyb2xsWVxuICB9O1xufVxuZnVuY3Rpb24gZ2V0UGFyZW50Tm9kZShub2RlKSB7XG4gIGlmIChnZXROb2RlTmFtZShub2RlKSA9PT0gJ2h0bWwnKSB7XG4gICAgcmV0dXJuIG5vZGU7XG4gIH1cbiAgY29uc3QgcmVzdWx0ID1cbiAgLy8gU3RlcCBpbnRvIHRoZSBzaGFkb3cgRE9NIG9mIHRoZSBwYXJlbnQgb2YgYSBzbG90dGVkIG5vZGUuXG4gIG5vZGUuYXNzaWduZWRTbG90IHx8XG4gIC8vIERPTSBFbGVtZW50IGRldGVjdGVkLlxuICBub2RlLnBhcmVudE5vZGUgfHxcbiAgLy8gU2hhZG93Um9vdCBkZXRlY3RlZC5cbiAgaXNTaGFkb3dSb290KG5vZGUpICYmIG5vZGUuaG9zdCB8fFxuICAvLyBGYWxsYmFjay5cbiAgZ2V0RG9jdW1lbnRFbGVtZW50KG5vZGUpO1xuICByZXR1cm4gaXNTaGFkb3dSb290KHJlc3VsdCkgPyByZXN1bHQuaG9zdCA6IHJlc3VsdDtcbn1cbmZ1bmN0aW9uIGdldE5lYXJlc3RPdmVyZmxvd0FuY2VzdG9yKG5vZGUpIHtcbiAgY29uc3QgcGFyZW50Tm9kZSA9IGdldFBhcmVudE5vZGUobm9kZSk7XG4gIGlmIChpc0xhc3RUcmF2ZXJzYWJsZU5vZGUocGFyZW50Tm9kZSkpIHtcbiAgICByZXR1cm4gKG5vZGUub3duZXJEb2N1bWVudCB8fCBub2RlKS5ib2R5O1xuICB9XG4gIGlmIChpc0hUTUxFbGVtZW50KHBhcmVudE5vZGUpICYmIGlzT3ZlcmZsb3dFbGVtZW50KHBhcmVudE5vZGUpKSB7XG4gICAgcmV0dXJuIHBhcmVudE5vZGU7XG4gIH1cbiAgcmV0dXJuIGdldE5lYXJlc3RPdmVyZmxvd0FuY2VzdG9yKHBhcmVudE5vZGUpO1xufVxuZnVuY3Rpb24gZ2V0T3ZlcmZsb3dBbmNlc3RvcnMobm9kZSwgbGlzdCwgdHJhdmVyc2VJZnJhbWVzKSB7XG4gIHZhciBfbm9kZSRvd25lckRvY3VtZW50MjtcbiAgaWYgKGxpc3QgPT09IHZvaWQgMCkge1xuICAgIGxpc3QgPSBbXTtcbiAgfVxuICBpZiAodHJhdmVyc2VJZnJhbWVzID09PSB2b2lkIDApIHtcbiAgICB0cmF2ZXJzZUlmcmFtZXMgPSB0cnVlO1xuICB9XG4gIGNvbnN0IHNjcm9sbGFibGVBbmNlc3RvciA9IGdldE5lYXJlc3RPdmVyZmxvd0FuY2VzdG9yKG5vZGUpO1xuICBjb25zdCBpc0JvZHkgPSBzY3JvbGxhYmxlQW5jZXN0b3IgPT09ICgoX25vZGUkb3duZXJEb2N1bWVudDIgPSBub2RlLm93bmVyRG9jdW1lbnQpID09IG51bGwgPyB2b2lkIDAgOiBfbm9kZSRvd25lckRvY3VtZW50Mi5ib2R5KTtcbiAgY29uc3Qgd2luID0gZ2V0V2luZG93KHNjcm9sbGFibGVBbmNlc3Rvcik7XG4gIGlmIChpc0JvZHkpIHtcbiAgICBjb25zdCBmcmFtZUVsZW1lbnQgPSBnZXRGcmFtZUVsZW1lbnQod2luKTtcbiAgICByZXR1cm4gbGlzdC5jb25jYXQod2luLCB3aW4udmlzdWFsVmlld3BvcnQgfHwgW10sIGlzT3ZlcmZsb3dFbGVtZW50KHNjcm9sbGFibGVBbmNlc3RvcikgPyBzY3JvbGxhYmxlQW5jZXN0b3IgOiBbXSwgZnJhbWVFbGVtZW50ICYmIHRyYXZlcnNlSWZyYW1lcyA/IGdldE92ZXJmbG93QW5jZXN0b3JzKGZyYW1lRWxlbWVudCkgOiBbXSk7XG4gIH0gZWxzZSB7XG4gICAgcmV0dXJuIGxpc3QuY29uY2F0KHNjcm9sbGFibGVBbmNlc3RvciwgZ2V0T3ZlcmZsb3dBbmNlc3RvcnMoc2Nyb2xsYWJsZUFuY2VzdG9yLCBbXSwgdHJhdmVyc2VJZnJhbWVzKSk7XG4gIH1cbn1cbmZ1bmN0aW9uIGdldEZyYW1lRWxlbWVudCh3aW4pIHtcbiAgcmV0dXJuIHdpbi5wYXJlbnQgJiYgT2JqZWN0LmdldFByb3RvdHlwZU9mKHdpbi5wYXJlbnQpID8gd2luLmZyYW1lRWxlbWVudCA6IG51bGw7XG59XG5cbmV4cG9ydCB7IGdldENvbXB1dGVkU3R5bGUsIGdldENvbnRhaW5pbmdCbG9jaywgZ2V0RG9jdW1lbnRFbGVtZW50LCBnZXRGcmFtZUVsZW1lbnQsIGdldE5lYXJlc3RPdmVyZmxvd0FuY2VzdG9yLCBnZXROb2RlTmFtZSwgZ2V0Tm9kZVNjcm9sbCwgZ2V0T3ZlcmZsb3dBbmNlc3RvcnMsIGdldFBhcmVudE5vZGUsIGdldFdpbmRvdywgaXNDb250YWluaW5nQmxvY2ssIGlzRWxlbWVudCwgaXNIVE1MRWxlbWVudCwgaXNMYXN0VHJhdmVyc2FibGVOb2RlLCBpc05vZGUsIGlzT3ZlcmZsb3dFbGVtZW50LCBpc1NoYWRvd1Jvb3QsIGlzVGFibGVFbGVtZW50LCBpc1RvcExheWVyLCBpc1dlYktpdCB9O1xuIiwgImltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcblxuLyoqXG4gKiBBIGNsb25lIG9mIHRoZSBSZWFjdCBuYW1lc3BhY2UgZm9yIHJlYWRpbmcgQVBJcyB0aGF0IG1heSBiZSBtaXNzaW5nIGluIG9sZGVyXG4gKiBzdXBwb3J0ZWQgUmVhY3QgdmVyc2lvbnMuIEJ1bmRsZXJzIGNhbiByZXdyaXRlIGRpcmVjdCBgUmVhY3Quc29tZU5ld0FwaWBcbiAqIHJlYWRzIGludG8gbmFtZWQgaW1wb3J0cywgd2hpY2ggYnJlYWtzIFJlYWN0IDE3LiBSZWFkaW5nIGZyb20gdGhpcyBjbG9uZWRcbiAqIG9iamVjdCBrZWVwcyB0aG9zZSBsb29rdXBzIG9wdGlvbmFsLlxuICpcbiAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL211aS9tYXRlcmlhbC11aS9pc3N1ZXMvNDExOTAjaXNzdWVjb21tZW50LTIwNDA4NzMzNzlcbiAqL1xuZXhwb3J0IGNvbnN0IFNhZmVSZWFjdCA9IHtcbiAgLi4uUmVhY3Rcbn07IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuY29uc3QgVU5JTklUSUFMSVpFRCA9IHt9O1xuXG4vKipcbiAqIEEgUmVhY3QudXNlUmVmKCkgdGhhdCBpcyBpbml0aWFsaXplZCB3aXRoIGEgZnVuY3Rpb24uIE5vdGUgdGhhdCBpdCBhY2NlcHRzIGFuIG9wdGlvbmFsXG4gKiBpbml0aWFsaXphdGlvbiBhcmd1bWVudCwgc28gdGhlIGluaXRpYWxpemF0aW9uIGZ1bmN0aW9uIGRvZXNuJ3QgbmVlZCB0byBiZSBhbiBpbmxpbmUgY2xvc3VyZS5cbiAqXG4gKiBAdXNhZ2VcbiAqICAgY29uc3QgcmVmID0gdXNlUmVmV2l0aEluaXQoc29ydENvbHVtbnMsIGNvbHVtbnMpXG4gKi9cblxuZXhwb3J0IGZ1bmN0aW9uIHVzZVJlZldpdGhJbml0KGluaXQsIGluaXRBcmcpIHtcbiAgY29uc3QgcmVmID0gUmVhY3QudXNlUmVmKFVOSU5JVElBTElaRUQpO1xuICBpZiAocmVmLmN1cnJlbnQgPT09IFVOSU5JVElBTElaRUQpIHtcbiAgICByZWYuY3VycmVudCA9IGluaXQoaW5pdEFyZyk7XG4gIH1cbiAgcmV0dXJuIHJlZjtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgeyBTYWZlUmVhY3QgfSBmcm9tIFwiLi9zYWZlUmVhY3QubWpzXCI7XG5pbXBvcnQgeyB1c2VSZWZXaXRoSW5pdCB9IGZyb20gXCIuL3VzZVJlZldpdGhJbml0Lm1qc1wiO1xuY29uc3QgdXNlSW5zZXJ0aW9uRWZmZWN0ID0gU2FmZVJlYWN0LnVzZUluc2VydGlvbkVmZmVjdDtcbmNvbnN0IHVzZVNhZmVJbnNlcnRpb25FZmZlY3QgPVxuLy8gUmVhY3QgMTcgZG9lc24ndCBoYXZlIHVzZUluc2VydGlvbkVmZmVjdC5cbnVzZUluc2VydGlvbkVmZmVjdCAmJlxuLy8gUHJlYWN0IHJlcGxhY2VzIHVzZUluc2VydGlvbkVmZmVjdCB3aXRoIHVzZUxheW91dEVmZmVjdCBhbmQgZmlyZXMgdG9vIGxhdGUuXG51c2VJbnNlcnRpb25FZmZlY3QgIT09IFNhZmVSZWFjdC51c2VMYXlvdXRFZmZlY3QgPyB1c2VJbnNlcnRpb25FZmZlY3QgOiBmbiA9PiBmbigpO1xuLyoqXG4gKiBTdGFiaWxpemVzIHRoZSBmdW5jdGlvbiBwYXNzZWQgc28gaXQncyBhbHdheXMgdGhlIHNhbWUgYmV0d2VlbiByZW5kZXJzLlxuICpcbiAqIFRoZSBmdW5jdGlvbiBiZWNvbWVzIG5vbi1yZWFjdGl2ZSB0byBhbnkgdmFsdWVzIGl0IGNhcHR1cmVzLlxuICogSXQgY2FuIHNhZmVseSBiZSBwYXNzZWQgYXMgYSBkZXBlbmRlbmN5IG9mIGBSZWFjdC51c2VNZW1vYCBhbmQgYFJlYWN0LnVzZUVmZmVjdGAgd2l0aG91dCByZS10cmlnZ2VyaW5nIHRoZW0gaWYgaXRzIGNhcHR1cmVkIHZhbHVlcyBjaGFuZ2UuXG4gKlxuICogVGhlIGZ1bmN0aW9uIG11c3Qgb25seSBiZSBjYWxsZWQgaW5zaWRlIGVmZmVjdHMgYW5kIGV2ZW50IGhhbmRsZXJzLCBuZXZlciBkdXJpbmcgcmVuZGVyICh3aGljaCB0aHJvd3MgYW4gZXJyb3IpLlxuICpcbiAqIFRoaXMgaG9vayBpcyBhIG1vcmUgcGVybWlzc2l2ZSB2ZXJzaW9uIG9mIFJlYWN0IDE5LjIncyBgUmVhY3QudXNlRWZmZWN0RXZlbnRgIGluIHRoYXQgaXQgY2FuIGJlIHBhc3NlZCB0aHJvdWdoIGNvbnRleHRzIGFuZCBjYWxsZWQgaW4gZXZlbnQgaGFuZGxlciBwcm9wcywgbm90IGp1c3QgZWZmZWN0cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZVN0YWJsZUNhbGxiYWNrKGNhbGxiYWNrKSB7XG4gIGNvbnN0IHN0YWJsZSA9IHVzZVJlZldpdGhJbml0KGNyZWF0ZVN0YWJsZUNhbGxiYWNrKS5jdXJyZW50O1xuICBzdGFibGUubmV4dCA9IGNhbGxiYWNrO1xuICB1c2VTYWZlSW5zZXJ0aW9uRWZmZWN0KHN0YWJsZS5lZmZlY3QpO1xuICByZXR1cm4gc3RhYmxlLnRyYW1wb2xpbmU7XG59XG5mdW5jdGlvbiBjcmVhdGVTdGFibGVDYWxsYmFjaygpIHtcbiAgY29uc3Qgc3RhYmxlID0ge1xuICAgIG5leHQ6IHVuZGVmaW5lZCxcbiAgICBjYWxsYmFjazogYXNzZXJ0Tm90Q2FsbGVkLFxuICAgIHRyYW1wb2xpbmU6ICguLi5hcmdzKSA9PiBzdGFibGUuY2FsbGJhY2s/LiguLi5hcmdzKSxcbiAgICBlZmZlY3Q6ICgpID0+IHtcbiAgICAgIHN0YWJsZS5jYWxsYmFjayA9IHN0YWJsZS5uZXh0O1xuICAgIH1cbiAgfTtcbiAgcmV0dXJuIHN0YWJsZTtcbn1cbmZ1bmN0aW9uIGFzc2VydE5vdENhbGxlZCgpIHtcbiAgaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSAncHJvZHVjdGlvbicpIHtcbiAgICAvLyBUT0RPOiBmaXggbXVpL25vLWd1YXJkZWQtdGhyb3dcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbXVpL25vLWd1YXJkZWQtdGhyb3dcbiAgICB0aHJvdyAvKiBtaW5pZnktZXJyb3ItZGlzYWJsZWQgKi9uZXcgRXJyb3IoJ0Jhc2UgVUk6IENhbm5vdCBjYWxsIGFuIGV2ZW50IGhhbmRsZXIgd2hpbGUgcmVuZGVyaW5nLicpO1xuICB9XG59IiwgImxldCBsb2dnZWRNZXNzYWdlcztcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gJ3Byb2R1Y3Rpb24nKSB7XG4gIGxvZ2dlZE1lc3NhZ2VzID0gbmV3IFNldCgpO1xufVxuXG4vKiogQ3JlYXRlcyBhIGRldi1vbmx5IGxvZ2dlciB0aGF0IHdyaXRlcyBlYWNoIHVuaXF1ZSBtZXNzYWdlIHRvIGBjb25zb2xlW3NldmVyaXR5XWAgb25jZS4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVMb2dPbmNlKHNldmVyaXR5LCBwcmVmaXgpIHtcbiAgcmV0dXJuIGZ1bmN0aW9uIGxvZ09uY2UoLi4ubWVzc2FnZXMpIHtcbiAgICBpZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09ICdwcm9kdWN0aW9uJykge1xuICAgICAgY29uc3QgbWVzc2FnZSA9IG1lc3NhZ2VzLmpvaW4oJyAnKTtcbiAgICAgIGNvbnN0IG91dHB1dCA9IHByZWZpeCA/IGAke3ByZWZpeH06ICR7bWVzc2FnZX1gIDogbWVzc2FnZTtcbiAgICAgIGNvbnN0IGtleSA9IGAke3NldmVyaXR5fToke291dHB1dH1gO1xuICAgICAgaWYgKCFsb2dnZWRNZXNzYWdlcy5oYXMoa2V5KSkge1xuICAgICAgICBsb2dnZWRNZXNzYWdlcy5hZGQoa2V5KTtcbiAgICAgICAgaWYgKHNldmVyaXR5ID09PSAnd2FybicpIHtcbiAgICAgICAgICBjb25zb2xlLndhcm4ob3V0cHV0KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zb2xlLmVycm9yKG91dHB1dCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH07XG59XG5leHBvcnQgZnVuY3Rpb24gcmVzZXQoKSB7XG4gIGxvZ2dlZE1lc3NhZ2VzPy5jbGVhcigpO1xufSIsICJpbXBvcnQgeyBjcmVhdGVMb2dPbmNlIH0gZnJvbSBcIi4vY3JlYXRlTG9nT25jZS5tanNcIjtcbmV4cG9ydCBjb25zdCBlcnJvciA9IGNyZWF0ZUxvZ09uY2UoJ2Vycm9yJywgJ0Jhc2UgVUknKTtcbmV4cG9ydCB7IHJlc2V0IH0gZnJvbSBcIi4vY3JlYXRlTG9nT25jZS5tanNcIjsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5jb25zdCBub29wID0gKCkgPT4ge307XG5leHBvcnQgY29uc3QgdXNlSXNvTGF5b3V0RWZmZWN0ID0gdHlwZW9mIGRvY3VtZW50ICE9PSAndW5kZWZpbmVkJyA/IFJlYWN0LnVzZUxheW91dEVmZmVjdCA6IG5vb3A7IiwgImV4cG9ydCBmdW5jdGlvbiBtZXJnZU9iamVjdHMoYSwgYikge1xuICBpZiAoYSAmJiAhYikge1xuICAgIHJldHVybiBhO1xuICB9XG4gIGlmICghYSAmJiBiKSB7XG4gICAgcmV0dXJuIGI7XG4gIH1cbiAgaWYgKGEgfHwgYikge1xuICAgIHJldHVybiB7XG4gICAgICAuLi5hLFxuICAgICAgLi4uYlxuICAgIH07XG4gIH1cbiAgcmV0dXJuIHVuZGVmaW5lZDtcbn0iLCAiaW1wb3J0IHsgbWVyZ2VPYmplY3RzIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvbWVyZ2VPYmplY3RzJztcbmNvbnN0IEVNUFRZX1BST1BTID0ge307XG5cbi8qIGVzbGludC1kaXNhYmxlIGlkLWRlbnlsaXN0ICovXG4vKipcbiAqIE1lcmdlcyBtdWx0aXBsZSBzZXRzIG9mIFJlYWN0IHByb3BzLiBJdCBmb2xsb3dzIHRoZSBPYmplY3QuYXNzaWduIHBhdHRlcm4gd2hlcmUgdGhlIHJpZ2h0bW9zdCBvYmplY3QncyBmaWVsZHMgb3ZlcndyaXRlXG4gKiB0aGUgY29uZmxpY3Rpbmcgb25lcyBmcm9tIG90aGVycy4gVGhpcyBkb2Vzbid0IGFwcGx5IHRvIGV2ZW50IGhhbmRsZXJzLCBgY2xhc3NOYW1lYCBhbmQgYHN0eWxlYCBwcm9wcy5cbiAqXG4gKiBFdmVudCBoYW5kbGVycyBhcmUgbWVyZ2VkIGFuZCBjYWxsZWQgaW4gcmlnaHQtdG8tbGVmdCBvcmRlciAocmlnaHRtb3N0IGhhbmRsZXIgZXhlY3V0ZXMgZmlyc3QsIGxlZnRtb3N0IGxhc3QpLlxuICogRm9yIFJlYWN0IHN5bnRoZXRpYyBldmVudHMsIHRoZSByaWdodG1vc3QgaGFuZGxlciBjYW4gcHJldmVudCBwcmlvciAobGVmdC1wb3NpdGlvbmVkKSBoYW5kbGVycyBmcm9tIGV4ZWN1dGluZ1xuICogYnkgY2FsbGluZyBgZXZlbnQucHJldmVudEJhc2VVSUhhbmRsZXIoKWAuIEZvciBub24tc3ludGhldGljIGV2ZW50cyAoY3VzdG9tIGV2ZW50cyB3aXRoIHByaW1pdGl2ZS9vYmplY3QgdmFsdWVzKSxcbiAqIGFsbCBoYW5kbGVycyBhbHdheXMgZXhlY3V0ZSB3aXRob3V0IHByZXZlbnRpb24gY2FwYWJpbGl0eS5cbiAqXG4gKiBUaGUgYGNsYXNzTmFtZWAgcHJvcCBpcyBtZXJnZWQgYnkgY29uY2F0ZW5hdGluZyBjbGFzc2VzIGluIHJpZ2h0LXRvLWxlZnQgb3JkZXIgKHJpZ2h0bW9zdCBjbGFzcyBhcHBlYXJzIGZpcnN0IGluIHRoZSBzdHJpbmcpLlxuICogVGhlIGBzdHlsZWAgcHJvcCBpcyBtZXJnZWQgd2l0aCByaWdodG1vc3Qgc3R5bGVzIG92ZXJ3cml0aW5nIHRoZSBwcmlvciBvbmVzLlxuICpcbiAqIFByb3BzIGNhbiBlaXRoZXIgYmUgcHJvdmlkZWQgYXMgb2JqZWN0cyBvciBhcyBmdW5jdGlvbnMgdGhhdCB0YWtlIHRoZSBwcmV2aW91cyBwcm9wcyBhcyBhbiBhcmd1bWVudC5cbiAqIFRoZSBmdW5jdGlvbiB3aWxsIHJlY2VpdmUgdGhlIG1lcmdlZCBwcm9wcyB1cCB0byB0aGF0IHBvaW50IChnb2luZyBmcm9tIGxlZnQgdG8gcmlnaHQpOlxuICogc28gaW4gdGhlIGNhc2Ugb2YgYChvYmoxLCBvYmoyLCBmbiwgb2JqMylgLCBgZm5gIHdpbGwgcmVjZWl2ZSB0aGUgbWVyZ2VkIHByb3BzIG9mIGBvYmoxYCBhbmQgYG9iajJgLlxuICogVGhlIGZ1bmN0aW9uIGlzIHJlc3BvbnNpYmxlIGZvciBjaGFpbmluZyBldmVudCBoYW5kbGVycyBpZiBuZWVkZWQgKHRoYXQgaXMsIHdlIGRvbid0IHJ1biB0aGUgbWVyZ2UgbG9naWMpLlxuICpcbiAqIEV2ZW50IGhhbmRsZXJzIHJldHVybmVkIGJ5IHRoZSBmdW5jdGlvbnMgYXJlIG5vdCBhdXRvbWF0aWNhbGx5IHByZXZlbnRlZCB3aGVuIGBwcmV2ZW50QmFzZVVJSGFuZGxlcmAgaXMgY2FsbGVkLlxuICogVGhleSBtdXN0IGNoZWNrIGBldmVudC5iYXNlVUlIYW5kbGVyUHJldmVudGVkYCB0aGVtc2VsdmVzIGFuZCBiYWlsIG91dCBpZiBpdCdzIHRydWUuXG4gKlxuICogQGltcG9ydGFudCAqKmByZWZgIGlzIG5vdCBtZXJnZWQuKipcbiAqIEBwYXJhbSBhIFByb3BzIG9iamVjdCB0byBtZXJnZS5cbiAqIEBwYXJhbSBiIFByb3BzIG9iamVjdCB0byBtZXJnZS4gVGhlIGZ1bmN0aW9uIHdpbGwgb3ZlcndyaXRlIGNvbmZsaWN0aW5nIHByb3BzIGZyb20gYGFgLlxuICogQHBhcmFtIGMgUHJvcHMgb2JqZWN0IHRvIG1lcmdlLiBUaGUgZnVuY3Rpb24gd2lsbCBvdmVyd3JpdGUgY29uZmxpY3RpbmcgcHJvcHMgZnJvbSBwcmV2aW91cyBwYXJhbWV0ZXJzLlxuICogQHBhcmFtIGQgUHJvcHMgb2JqZWN0IHRvIG1lcmdlLiBUaGUgZnVuY3Rpb24gd2lsbCBvdmVyd3JpdGUgY29uZmxpY3RpbmcgcHJvcHMgZnJvbSBwcmV2aW91cyBwYXJhbWV0ZXJzLlxuICogQHBhcmFtIGUgUHJvcHMgb2JqZWN0IHRvIG1lcmdlLiBUaGUgZnVuY3Rpb24gd2lsbCBvdmVyd3JpdGUgY29uZmxpY3RpbmcgcHJvcHMgZnJvbSBwcmV2aW91cyBwYXJhbWV0ZXJzLlxuICogQHJldHVybnMgVGhlIG1lcmdlZCBwcm9wcy5cbiAqIEBwdWJsaWNcbiAqL1xuXG5leHBvcnQgZnVuY3Rpb24gbWVyZ2VQcm9wcyhhLCBiLCBjLCBkLCBlKSB7XG4gIGlmICghYyAmJiAhZCAmJiAhZSAmJiAhYSkge1xuICAgIHJldHVybiBjcmVhdGVJbml0aWFsTWVyZ2VkUHJvcHMoYik7XG4gIH1cblxuICAvLyBXZSBuZWVkIHRvIG11dGFibHkgb3duIGBtZXJnZWRgLlxuICBsZXQgbWVyZ2VkID0gY3JlYXRlSW5pdGlhbE1lcmdlZFByb3BzKGEpO1xuICBpZiAoYikge1xuICAgIG1lcmdlZCA9IG1lcmdlSW50byhtZXJnZWQsIGIpO1xuICB9XG4gIGlmIChjKSB7XG4gICAgbWVyZ2VkID0gbWVyZ2VJbnRvKG1lcmdlZCwgYyk7XG4gIH1cbiAgaWYgKGQpIHtcbiAgICBtZXJnZWQgPSBtZXJnZUludG8obWVyZ2VkLCBkKTtcbiAgfVxuICBpZiAoZSkge1xuICAgIG1lcmdlZCA9IG1lcmdlSW50byhtZXJnZWQsIGUpO1xuICB9XG4gIHJldHVybiBtZXJnZWQ7XG59XG4vKiBlc2xpbnQtZW5hYmxlIGlkLWRlbnlsaXN0ICovXG5cbi8qKlxuICogTWVyZ2VzIGFuIGFyYml0cmFyeSBudW1iZXIgb2YgUmVhY3QgcHJvcHMgdXNpbmcgdGhlIHNhbWUgbG9naWMgYXMge0BsaW5rIG1lcmdlUHJvcHN9LlxuICogVGhpcyBmdW5jdGlvbiBhY2NlcHRzIGFuIGFycmF5IG9mIHByb3BzIGluc3RlYWQgb2YgaW5kaXZpZHVhbCBhcmd1bWVudHMuXG4gKlxuICogVGhpcyBoYXMgc2xpZ2h0bHkgbG93ZXIgcGVyZm9ybWFuY2UgdGhhbiB7QGxpbmsgbWVyZ2VQcm9wc30gZHVlIHRvIGFjY2VwdGluZyBhbiBhcnJheVxuICogaW5zdGVhZCBvZiBhIGZpeGVkIG51bWJlciBvZiBhcmd1bWVudHMuIFByZWZlciB7QGxpbmsgbWVyZ2VQcm9wc30gd2hlbiBtZXJnaW5nIDUgb3JcbiAqIGZld2VyIHByb3Agc2V0cyBmb3IgYmV0dGVyIHBlcmZvcm1hbmNlLlxuICpcbiAqIEBwYXJhbSBwcm9wcyBBcnJheSBvZiBwcm9wcyB0byBtZXJnZS5cbiAqIEByZXR1cm5zIFRoZSBtZXJnZWQgcHJvcHMuXG4gKiBAc2VlIG1lcmdlUHJvcHNcbiAqIEBwdWJsaWNcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG1lcmdlUHJvcHNOKHByb3BzKSB7XG4gIGlmIChwcm9wcy5sZW5ndGggPT09IDApIHtcbiAgICByZXR1cm4gRU1QVFlfUFJPUFM7XG4gIH1cbiAgaWYgKHByb3BzLmxlbmd0aCA9PT0gMSkge1xuICAgIHJldHVybiBjcmVhdGVJbml0aWFsTWVyZ2VkUHJvcHMocHJvcHNbMF0pO1xuICB9XG5cbiAgLy8gV2UgbmVlZCB0byBtdXRhYmx5IG93biBgbWVyZ2VkYC5cbiAgbGV0IG1lcmdlZCA9IGNyZWF0ZUluaXRpYWxNZXJnZWRQcm9wcyhwcm9wc1swXSk7XG4gIGZvciAobGV0IGkgPSAxOyBpIDwgcHJvcHMubGVuZ3RoOyBpICs9IDEpIHtcbiAgICBtZXJnZWQgPSBtZXJnZUludG8obWVyZ2VkLCBwcm9wc1tpXSk7XG4gIH1cbiAgcmV0dXJuIG1lcmdlZDtcbn1cbmZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxNZXJnZWRQcm9wcyhpbnB1dFByb3BzKSB7XG4gIGlmIChpc1Byb3BzR2V0dGVyKGlucHV0UHJvcHMpKSB7XG4gICAgLy8gR2V0dGVyLXJldHVybmVkIGhhbmRsZXJzIGludGVudGlvbmFsbHkga2VlcCB0aGVpciBleGlzdGluZyBzZW1hbnRpY3MuXG4gICAgcmV0dXJuIHtcbiAgICAgIC4uLmlucHV0UHJvcHMoRU1QVFlfUFJPUFMpXG4gICAgfTtcbiAgfVxuICByZXR1cm4gY29weUluaXRpYWxQcm9wcyhpbnB1dFByb3BzKTtcbn1cbmZ1bmN0aW9uIG1lcmdlSW50byhtZXJnZWQsIGlucHV0UHJvcHMpIHtcbiAgaWYgKGlzUHJvcHNHZXR0ZXIoaW5wdXRQcm9wcykpIHtcbiAgICByZXR1cm4gaW5wdXRQcm9wcyhtZXJnZWQpO1xuICB9XG4gIHJldHVybiBtdXRhYmx5TWVyZ2VJbnRvKG1lcmdlZCwgaW5wdXRQcm9wcyk7XG59XG5mdW5jdGlvbiBjb3B5SW5pdGlhbFByb3BzKGlucHV0UHJvcHMpIHtcbiAgY29uc3QgY29waWVkUHJvcHMgPSB7XG4gICAgLi4uaW5wdXRQcm9wc1xuICB9O1xuXG4gIC8vIGBjb3BpZWRQcm9wc2AgaXMgb3VyIGZyZXNoIG93bi1vYmplY3QgY29weSwgc28gaXRlcmF0aW5nIHdpdGggYGZvci4uLmluYCBpcyBzYWZlIGhlcmUuXG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBndWFyZC1mb3ItaW5cbiAgZm9yIChjb25zdCBwcm9wTmFtZSBpbiBjb3BpZWRQcm9wcykge1xuICAgIGNvbnN0IHByb3BWYWx1ZSA9IGNvcGllZFByb3BzW3Byb3BOYW1lXTtcbiAgICBpZiAoaXNFdmVudEhhbmRsZXIocHJvcE5hbWUsIHByb3BWYWx1ZSkpIHtcbiAgICAgIGNvcGllZFByb3BzW3Byb3BOYW1lXSA9IHdyYXBFdmVudEhhbmRsZXIocHJvcFZhbHVlKTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIGNvcGllZFByb3BzO1xufVxuXG4vKipcbiAqIE1lcmdlcyB0d28gc2V0cyBvZiBwcm9wcy4gSW4gY2FzZSBvZiBjb25mbGljdHMsIHRoZSBleHRlcm5hbCBwcm9wcyB0YWtlIHByZWNlZGVuY2UuXG4gKi9cbmZ1bmN0aW9uIG11dGFibHlNZXJnZUludG8obWVyZ2VkUHJvcHMsIGV4dGVybmFsUHJvcHMpIHtcbiAgaWYgKCFleHRlcm5hbFByb3BzKSB7XG4gICAgcmV0dXJuIG1lcmdlZFByb3BzO1xuICB9XG5cbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGd1YXJkLWZvci1pblxuICBmb3IgKGNvbnN0IHByb3BOYW1lIGluIGV4dGVybmFsUHJvcHMpIHtcbiAgICBjb25zdCBleHRlcm5hbFByb3BWYWx1ZSA9IGV4dGVybmFsUHJvcHNbcHJvcE5hbWVdO1xuICAgIHN3aXRjaCAocHJvcE5hbWUpIHtcbiAgICAgIGNhc2UgJ3N0eWxlJzpcbiAgICAgICAge1xuICAgICAgICAgIG1lcmdlZFByb3BzW3Byb3BOYW1lXSA9IG1lcmdlT2JqZWN0cyhtZXJnZWRQcm9wcy5zdHlsZSwgZXh0ZXJuYWxQcm9wVmFsdWUpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICBjYXNlICdjbGFzc05hbWUnOlxuICAgICAgICB7XG4gICAgICAgICAgbWVyZ2VkUHJvcHNbcHJvcE5hbWVdID0gbWVyZ2VDbGFzc05hbWVzKG1lcmdlZFByb3BzLmNsYXNzTmFtZSwgZXh0ZXJuYWxQcm9wVmFsdWUpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICBkZWZhdWx0OlxuICAgICAgICB7XG4gICAgICAgICAgaWYgKGlzRXZlbnRIYW5kbGVyKHByb3BOYW1lLCBleHRlcm5hbFByb3BWYWx1ZSkpIHtcbiAgICAgICAgICAgIG1lcmdlZFByb3BzW3Byb3BOYW1lXSA9IG1lcmdlRXZlbnRIYW5kbGVycyhtZXJnZWRQcm9wc1twcm9wTmFtZV0sIGV4dGVybmFsUHJvcFZhbHVlKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgbWVyZ2VkUHJvcHNbcHJvcE5hbWVdID0gZXh0ZXJuYWxQcm9wVmFsdWU7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuICB9XG4gIHJldHVybiBtZXJnZWRQcm9wcztcbn1cbmZ1bmN0aW9uIGlzRXZlbnRIYW5kbGVyKGtleSwgdmFsdWUpIHtcbiAgLy8gVGhpcyBhcHByb2FjaCBpcyBtb3JlIGVmZmljaWVudCB0aGFuIHVzaW5nIGEgcmVnZXguXG4gIGNvbnN0IGNvZGUwID0ga2V5LmNoYXJDb2RlQXQoMCk7XG4gIGNvbnN0IGNvZGUxID0ga2V5LmNoYXJDb2RlQXQoMSk7XG4gIGNvbnN0IGNvZGUyID0ga2V5LmNoYXJDb2RlQXQoMik7XG4gIHJldHVybiBjb2RlMCA9PT0gMTExIC8qIG8gKi8gJiYgY29kZTEgPT09IDExMCAvKiBuICovICYmIGNvZGUyID49IDY1IC8qIEEgKi8gJiYgY29kZTIgPD0gOTAgLyogWiAqLyAmJiAodHlwZW9mIHZhbHVlID09PSAnZnVuY3Rpb24nIHx8IHR5cGVvZiB2YWx1ZSA9PT0gJ3VuZGVmaW5lZCcpO1xufVxuZnVuY3Rpb24gaXNQcm9wc0dldHRlcihpbnB1dFByb3BzKSB7XG4gIHJldHVybiB0eXBlb2YgaW5wdXRQcm9wcyA9PT0gJ2Z1bmN0aW9uJztcbn1cbmZ1bmN0aW9uIG1lcmdlRXZlbnRIYW5kbGVycyhvdXJIYW5kbGVyLCB0aGVpckhhbmRsZXIpIHtcbiAgaWYgKCF0aGVpckhhbmRsZXIpIHtcbiAgICByZXR1cm4gb3VySGFuZGxlcjtcbiAgfVxuICBpZiAoIW91ckhhbmRsZXIpIHtcbiAgICByZXR1cm4gd3JhcEV2ZW50SGFuZGxlcih0aGVpckhhbmRsZXIpO1xuICB9XG4gIHJldHVybiAoLi4uYXJncykgPT4ge1xuICAgIGNvbnN0IGV2ZW50ID0gYXJnc1swXTtcbiAgICBpZiAoaXNTeW50aGV0aWNFdmVudChldmVudCkpIHtcbiAgICAgIGNvbnN0IGJhc2VVSUV2ZW50ID0gZXZlbnQ7XG4gICAgICBtYWtlRXZlbnRQcmV2ZW50YWJsZShiYXNlVUlFdmVudCk7XG4gICAgICBjb25zdCByZXN1bHQgPSB0aGVpckhhbmRsZXIoLi4uYXJncyk7XG4gICAgICBpZiAoIWJhc2VVSUV2ZW50LmJhc2VVSUhhbmRsZXJQcmV2ZW50ZWQpIHtcbiAgICAgICAgb3VySGFuZGxlcj8uKC4uLmFyZ3MpO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgICB9XG4gICAgY29uc3QgcmVzdWx0ID0gdGhlaXJIYW5kbGVyKC4uLmFyZ3MpO1xuICAgIG91ckhhbmRsZXI/LiguLi5hcmdzKTtcbiAgICByZXR1cm4gcmVzdWx0O1xuICB9O1xufVxuZnVuY3Rpb24gd3JhcEV2ZW50SGFuZGxlcihoYW5kbGVyKSB7XG4gIGlmICghaGFuZGxlcikge1xuICAgIHJldHVybiBoYW5kbGVyO1xuICB9XG4gIHJldHVybiAoLi4uYXJncykgPT4ge1xuICAgIGNvbnN0IGV2ZW50ID0gYXJnc1swXTtcbiAgICBpZiAoaXNTeW50aGV0aWNFdmVudChldmVudCkpIHtcbiAgICAgIG1ha2VFdmVudFByZXZlbnRhYmxlKGV2ZW50KTtcbiAgICB9XG4gICAgcmV0dXJuIGhhbmRsZXIoLi4uYXJncyk7XG4gIH07XG59XG5leHBvcnQgZnVuY3Rpb24gbWFrZUV2ZW50UHJldmVudGFibGUoZXZlbnQpIHtcbiAgZXZlbnQucHJldmVudEJhc2VVSUhhbmRsZXIgPSAoKSA9PiB7XG4gICAgZXZlbnQuYmFzZVVJSGFuZGxlclByZXZlbnRlZCA9IHRydWU7XG4gIH07XG4gIHJldHVybiBldmVudDtcbn1cbmV4cG9ydCBmdW5jdGlvbiBtZXJnZUNsYXNzTmFtZXMob3VyQ2xhc3NOYW1lLCB0aGVpckNsYXNzTmFtZSkge1xuICBpZiAodGhlaXJDbGFzc05hbWUpIHtcbiAgICBpZiAob3VyQ2xhc3NOYW1lKSB7XG4gICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcHJlZmVyLXRlbXBsYXRlXG4gICAgICByZXR1cm4gdGhlaXJDbGFzc05hbWUgKyAnICcgKyBvdXJDbGFzc05hbWU7XG4gICAgfVxuICAgIHJldHVybiB0aGVpckNsYXNzTmFtZTtcbiAgfVxuICByZXR1cm4gb3VyQ2xhc3NOYW1lO1xufVxuZnVuY3Rpb24gaXNTeW50aGV0aWNFdmVudChldmVudCkge1xuICByZXR1cm4gZXZlbnQgIT0gbnVsbCAmJiB0eXBlb2YgZXZlbnQgPT09ICdvYmplY3QnICYmICduYXRpdmVFdmVudCcgaW4gZXZlbnQ7XG59IiwgIi8qKlxuICogQ3JlYXRlcyBhIGZvcm1hdEVycm9yTWVzc2FnZSBmdW5jdGlvbiB3aXRoIGEgY3VzdG9tIFVSTCBhbmQgcHJlZml4LlxuICogQHBhcmFtIGJhc2VVcmwgLSBUaGUgYmFzZSBVUkwgZm9yIHRoZSBlcnJvciBwYWdlIChlLmcuLCAnaHR0cHM6Ly9iYXNlLXVpLmNvbS9wcm9kdWN0aW9uLWVycm9yJylcbiAqIEBwYXJhbSBwcmVmaXggLSBUaGUgcHJlZml4IGZvciB0aGUgZXJyb3IgbWVzc2FnZSAoZS5nLiwgJ0Jhc2UgVUknKVxuICogQHJldHVybnMgQSBmdW5jdGlvbiB0aGF0IGZvcm1hdHMgZXJyb3IgbWVzc2FnZXMgd2l0aCB0aGUgZ2l2ZW4gVVJMIGFuZCBwcmVmaXhcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUZvcm1hdEVycm9yTWVzc2FnZShiYXNlVXJsLCBwcmVmaXgpIHtcbiAgcmV0dXJuIGZ1bmN0aW9uIGZvcm1hdEVycm9yTWVzc2FnZShjb2RlLCAuLi5hcmdzKSB7XG4gICAgY29uc3QgdXJsID0gbmV3IFVSTChiYXNlVXJsKTtcbiAgICB1cmwuc2VhcmNoUGFyYW1zLnNldCgnY29kZScsIGNvZGUudG9TdHJpbmcoKSk7XG4gICAgYXJncy5mb3JFYWNoKGFyZyA9PiB1cmwuc2VhcmNoUGFyYW1zLmFwcGVuZCgnYXJnc1tdJywgYXJnKSk7XG4gICAgcmV0dXJuIGAke3ByZWZpeH0gZXJyb3IgIyR7Y29kZX07IHZpc2l0ICR7dXJsfSBmb3IgdGhlIGZ1bGwgbWVzc2FnZS5gO1xuICB9O1xufVxuXG4vKipcbiAqIFdBUk5JTkc6IERvbid0IGltcG9ydCB0aGlzIGRpcmVjdGx5LiBJdCdzIGltcG9ydGVkIGJ5IHRoZSBjb2RlIGdlbmVyYXRlZCBieVxuICogYEBtdWkvaW50ZXJuYWwtYmFiZWwtcGx1Z2luLW1pbmlmeS1lcnJvcnNgLiBNYWtlIHN1cmUgdG8gYWx3YXlzIHVzZSBzdHJpbmcgbGl0ZXJhbHMgaW4gYEVycm9yYFxuICogY29uc3RydWN0b3JzIHRvIGVuc3VyZSB0aGUgcGx1Z2luIHdvcmtzIGFzIGV4cGVjdGVkLiBTdXBwb3J0ZWQgcGF0dGVybnMgaW5jbHVkZTpcbiAqICAgdGhyb3cgbmV3IEVycm9yKCdNeSBtZXNzYWdlJyk7XG4gKiAgIHRocm93IG5ldyBFcnJvcihgTXkgbWVzc2FnZTogJHtmb299YCk7XG4gKiAgIHRocm93IG5ldyBFcnJvcihgTXkgbWVzc2FnZTogJHtmb299YCArICdhbm90aGVyIHN0cmluZycpO1xuICogICAuLi5cbiAqL1xuY29uc3QgZm9ybWF0RXJyb3JNZXNzYWdlID0gY3JlYXRlRm9ybWF0RXJyb3JNZXNzYWdlKCdodHRwczovL2Jhc2UtdWkuY29tL3Byb2R1Y3Rpb24tZXJyb3InLCAnQmFzZSBVSScpO1xuZXhwb3J0IGRlZmF1bHQgZm9ybWF0RXJyb3JNZXNzYWdlOyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCBfZm9ybWF0RXJyb3JNZXNzYWdlIGZyb20gXCJAYmFzZS11aS91dGlscy9mb3JtYXRFcnJvck1lc3NhZ2VcIjtcbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmV4cG9ydCBjb25zdCBDb21wb3NpdGVSb290Q29udGV4dCA9IC8qI19fUFVSRV9fKi9SZWFjdC5jcmVhdGVDb250ZXh0KHVuZGVmaW5lZCk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBDb21wb3NpdGVSb290Q29udGV4dC5kaXNwbGF5TmFtZSA9IFwiQ29tcG9zaXRlUm9vdENvbnRleHRcIjtcbmV4cG9ydCBmdW5jdGlvbiB1c2VDb21wb3NpdGVSb290Q29udGV4dChvcHRpb25hbCA9IGZhbHNlKSB7XG4gIGNvbnN0IGNvbnRleHQgPSBSZWFjdC51c2VDb250ZXh0KENvbXBvc2l0ZVJvb3RDb250ZXh0KTtcbiAgaWYgKGNvbnRleHQgPT09IHVuZGVmaW5lZCAmJiAhb3B0aW9uYWwpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiID8gJ0Jhc2UgVUk6IENvbXBvc2l0ZVJvb3RDb250ZXh0IGlzIG1pc3NpbmcuIENvbXBvc2l0ZSBwYXJ0cyBtdXN0IGJlIHBsYWNlZCB3aXRoaW4gPENvbXBvc2l0ZS5Sb290Pi4nIDogX2Zvcm1hdEVycm9yTWVzc2FnZSgxNikpO1xuICB9XG4gIHJldHVybiBjb250ZXh0O1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmV4cG9ydCBmdW5jdGlvbiB1c2VGb2N1c2FibGVXaGVuRGlzYWJsZWQocGFyYW1ldGVycykge1xuICBjb25zdCB7XG4gICAgZm9jdXNhYmxlV2hlbkRpc2FibGVkLFxuICAgIGRpc2FibGVkLFxuICAgIGNvbXBvc2l0ZSA9IGZhbHNlLFxuICAgIHRhYkluZGV4OiB0YWJJbmRleFByb3AgPSAwLFxuICAgIGlzTmF0aXZlQnV0dG9uXG4gIH0gPSBwYXJhbWV0ZXJzO1xuICBjb25zdCBpc0ZvY3VzYWJsZUNvbXBvc2l0ZSA9IGNvbXBvc2l0ZSAmJiBmb2N1c2FibGVXaGVuRGlzYWJsZWQgIT09IGZhbHNlO1xuICBjb25zdCBpc05vbkZvY3VzYWJsZUNvbXBvc2l0ZSA9IGNvbXBvc2l0ZSAmJiBmb2N1c2FibGVXaGVuRGlzYWJsZWQgPT09IGZhbHNlO1xuXG4gIC8vIHdlIGNhbid0IGV4cGxpY2l0bHkgYXNzaWduIGB1bmRlZmluZWRgIHRvIGFueSBvZiB0aGVzZSBwcm9wcyBiZWNhdXNlIGl0XG4gIC8vIHdvdWxkIG90aGVyd2lzZSBwcmV2ZW50IHN1YnNlcXVlbnRseSBtZXJnZWQgcHJvcHMgZnJvbSBzZXR0aW5nIHRoZW1cbiAgY29uc3QgcHJvcHMgPSBSZWFjdC51c2VNZW1vKCgpID0+IHtcbiAgICBjb25zdCBhZGRpdGlvbmFsUHJvcHMgPSB7XG4gICAgICAvLyBhbGxvdyBUYWJiaW5nIGF3YXkgZnJvbSBmb2N1c2FibGVXaGVuRGlzYWJsZWQgZWxlbWVudHNcbiAgICAgIG9uS2V5RG93bihldmVudCkge1xuICAgICAgICBpZiAoZGlzYWJsZWQgJiYgZm9jdXNhYmxlV2hlbkRpc2FibGVkICYmIGV2ZW50LmtleSAhPT0gJ1RhYicpIHtcbiAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfTtcbiAgICBpZiAoIWNvbXBvc2l0ZSkge1xuICAgICAgYWRkaXRpb25hbFByb3BzLnRhYkluZGV4ID0gdGFiSW5kZXhQcm9wO1xuICAgICAgaWYgKCFpc05hdGl2ZUJ1dHRvbiAmJiBkaXNhYmxlZCkge1xuICAgICAgICBhZGRpdGlvbmFsUHJvcHMudGFiSW5kZXggPSBmb2N1c2FibGVXaGVuRGlzYWJsZWQgPyB0YWJJbmRleFByb3AgOiAtMTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGlzTmF0aXZlQnV0dG9uICYmIChmb2N1c2FibGVXaGVuRGlzYWJsZWQgfHwgaXNGb2N1c2FibGVDb21wb3NpdGUpIHx8ICFpc05hdGl2ZUJ1dHRvbiAmJiBkaXNhYmxlZCkge1xuICAgICAgYWRkaXRpb25hbFByb3BzWydhcmlhLWRpc2FibGVkJ10gPSBkaXNhYmxlZDtcbiAgICB9XG4gICAgaWYgKGlzTmF0aXZlQnV0dG9uICYmICghZm9jdXNhYmxlV2hlbkRpc2FibGVkIHx8IGlzTm9uRm9jdXNhYmxlQ29tcG9zaXRlKSkge1xuICAgICAgYWRkaXRpb25hbFByb3BzLmRpc2FibGVkID0gZGlzYWJsZWQ7XG4gICAgfVxuICAgIHJldHVybiBhZGRpdGlvbmFsUHJvcHM7XG4gIH0sIFtjb21wb3NpdGUsIGRpc2FibGVkLCBmb2N1c2FibGVXaGVuRGlzYWJsZWQsIGlzRm9jdXNhYmxlQ29tcG9zaXRlLCBpc05vbkZvY3VzYWJsZUNvbXBvc2l0ZSwgaXNOYXRpdmVCdXR0b24sIHRhYkluZGV4UHJvcF0pO1xuICByZXR1cm4ge1xuICAgIHByb3BzXG4gIH07XG59IiwgImV4cG9ydCB7IGdldFdpbmRvdyBhcyBvd25lcldpbmRvdyB9IGZyb20gJ0BmbG9hdGluZy11aS91dGlscy9kb20nO1xuZXhwb3J0IGZ1bmN0aW9uIG93bmVyRG9jdW1lbnQobm9kZSkge1xuICByZXR1cm4gbm9kZT8ub3duZXJEb2N1bWVudCB8fCBkb2N1bWVudDtcbn0iLCAiaW1wb3J0IHsgb3duZXJXaW5kb3cgfSBmcm9tICdAYmFzZS11aS91dGlscy9vd25lcic7XG4vKipcbiAqIERpc3BhdGNoZXMgYSBjb25zdHJ1Y3RlZCBjbGljayBvbiB0aGUgdGFyZ2V0IHNvIGl0IGNhcnJpZXMgdGhlIHNvdXJjZSBldmVudCdzXG4gKiBtb2RpZmllciBzdGF0ZSwgd2hpY2ggYGNsaWNrKClgIGFsd2F5cyByZXBvcnRzIGFzIHVucHJlc3NlZC4gTGlrZSBgY2xpY2soKWAsXG4gKiB0aGUgdW50cnVzdGVkIGNsaWNrIHN0aWxsIHJ1bnMgbmF0aXZlIGFjdGl2YXRpb24gYmVoYXZpb3IgKGZvcm0gc3VibWlzc2lvbixcbiAqIGxpbmsgbmF2aWdhdGlvbikuXG4gKiBgZGV0YWlsYCBkZWZhdWx0cyB0byAwIGFuZCBgcG9pbnRlclR5cGVgIHRvIGAnJ2AgKHRoZSBuYXRpdmUgY29udmVudGlvbiBmb3JcbiAqIGtleWJvYXJkLWdlbmVyYXRlZCBjbGlja3MpLiBXaGVuIHRoZSBjbGljayByZXByZXNlbnRzIGEgbW91c2UgZ2VzdHVyZSwgcGFzc1xuICogYGRldGFpbDogMWAgYW5kIGBwb2ludGVyVHlwZTogJ21vdXNlJ2Agc28gY29uc3VtZXJzIGRvbid0IGNsYXNzaWZ5IGl0IGFzIGFcbiAqIGtleWJvYXJkIGFjdGl2YXRpb24uXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBkaXNwYXRjaENsaWNrV2l0aE1vZGlmaWVycyh0YXJnZXQsIHNvdXJjZUV2ZW50LCB7XG4gIGRldGFpbCA9IDAsXG4gIHBvaW50ZXJUeXBlID0gJydcbn0gPSB7fSkge1xuICB0YXJnZXQuZGlzcGF0Y2hFdmVudChuZXcgKG93bmVyV2luZG93KHRhcmdldCkuUG9pbnRlckV2ZW50KSgnY2xpY2snLCB7XG4gICAgYnViYmxlczogdHJ1ZSxcbiAgICBjYW5jZWxhYmxlOiB0cnVlLFxuICAgIGNvbXBvc2VkOiB0cnVlLFxuICAgIGRldGFpbCxcbiAgICBwb2ludGVyVHlwZSxcbiAgICBzaGlmdEtleTogc291cmNlRXZlbnQuc2hpZnRLZXksXG4gICAgY3RybEtleTogc291cmNlRXZlbnQuY3RybEtleSxcbiAgICBhbHRLZXk6IHNvdXJjZUV2ZW50LmFsdEtleSxcbiAgICBtZXRhS2V5OiBzb3VyY2VFdmVudC5tZXRhS2V5XG4gIH0pKTtcbn0iLCAiaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlTWVyZ2VkUmVmcywgdXNlTWVyZ2VkUmVmc04gfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VNZXJnZWRSZWZzJztcbmltcG9ydCB7IGdldFJlYWN0RWxlbWVudFJlZiB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL2dldFJlYWN0RWxlbWVudFJlZic7XG5pbXBvcnQgeyBtZXJnZU9iamVjdHMgfSBmcm9tICdAYmFzZS11aS91dGlscy9tZXJnZU9iamVjdHMnO1xuaW1wb3J0IHsgd2FybiB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3dhcm4nO1xuaW1wb3J0IHsgRU1QVFlfT0JKRUNUIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvZW1wdHknO1xuaW1wb3J0IHsgZ2V0U3RhdGVBdHRyaWJ1dGVzUHJvcHMgfSBmcm9tIFwiLi9nZXRTdGF0ZUF0dHJpYnV0ZXNQcm9wcy5tanNcIjtcbmltcG9ydCB7IHJlc29sdmVDbGFzc05hbWUgfSBmcm9tIFwiLi4vdXRpbHMvcmVzb2x2ZUNsYXNzTmFtZS5tanNcIjtcbmltcG9ydCB7IHJlc29sdmVTdHlsZSB9IGZyb20gXCIuLi91dGlscy9yZXNvbHZlU3R5bGUubWpzXCI7XG5pbXBvcnQgeyBtZXJnZVByb3BzLCBtZXJnZVByb3BzTiwgbWVyZ2VDbGFzc05hbWVzIH0gZnJvbSBcIi4uL21lcmdlLXByb3BzL2luZGV4Lm1qc1wiO1xuaW1wb3J0IHsgY3JlYXRlRWxlbWVudCBhcyBfY3JlYXRlRWxlbWVudCB9IGZyb20gXCJyZWFjdFwiO1xuLyoqXG4gKiBSZW5kZXJzIGEgQmFzZSBVSSBlbGVtZW50LlxuICpcbiAqIEBwYXJhbSBlbGVtZW50IFRoZSBkZWZhdWx0IEhUTUwgZWxlbWVudCB0byByZW5kZXIuIENhbiBiZSBvdmVycmlkZGVuIGJ5IHRoZSBgcmVuZGVyYCBwcm9wLlxuICogQHBhcmFtIGNvbXBvbmVudFByb3BzIEFuIG9iamVjdCBjb250YWluaW5nIHRoZSBgcmVuZGVyYCBhbmQgYGNsYXNzTmFtZWAgcHJvcHMgdG8gYmUgdXNlZCBmb3IgZWxlbWVudCBjdXN0b21pemF0aW9uLiBPdGhlciBwcm9wcyBhcmUgaWdub3JlZC5cbiAqIEBwYXJhbSBwYXJhbXMgQWRkaXRpb25hbCBwYXJhbWV0ZXJzIGZvciByZW5kZXJpbmcgdGhlIGVsZW1lbnQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VSZW5kZXJFbGVtZW50KGVsZW1lbnQsIGNvbXBvbmVudFByb3BzLCBwYXJhbXMgPSB7fSkge1xuICBsZXQgcmVuZGVyUHJvcCA9IGNvbXBvbmVudFByb3BzLnJlbmRlcjtcbiAgaWYgKHBhcmFtcy5lbmFibGVkICE9PSBmYWxzZSkge1xuICAgIC8vIEEgcGVuZGluZyBsYXp5IGVsZW1lbnQgc3VzcGVuZHMgd2hlbiB1bndyYXBwZWQsIHNvIGxlYXZlIGl0IHdyYXBwZWQgd2hpbGUgZGlzYWJsZWQuXG4gICAgcmVuZGVyUHJvcCA9IHVud3JhcExhenlSZW5kZXJQcm9wKHJlbmRlclByb3ApO1xuICB9XG4gIGNvbnN0IG91dFByb3BzID0gdXNlUmVuZGVyRWxlbWVudFByb3BzKGNvbXBvbmVudFByb3BzLCBwYXJhbXMsIHJlbmRlclByb3ApO1xuICBpZiAocGFyYW1zLmVuYWJsZWQgPT09IGZhbHNlKSB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbiAgY29uc3Qgc3RhdGUgPSBwYXJhbXMuc3RhdGUgPz8gRU1QVFlfT0JKRUNUO1xuICByZXR1cm4gZXZhbHVhdGVSZW5kZXJQcm9wKGVsZW1lbnQsIHJlbmRlclByb3AsIG91dFByb3BzLCBzdGF0ZSk7XG59XG5cbi8qKlxuICogQ29tcHV0ZXMgcmVuZGVyIGVsZW1lbnQgZmluYWwgcHJvcHMuXG4gKi9cbmZ1bmN0aW9uIHVzZVJlbmRlckVsZW1lbnRQcm9wcyhjb21wb25lbnRQcm9wcywgcGFyYW1zLCByZW5kZXJQcm9wKSB7XG4gIGNvbnN0IHtcbiAgICBjbGFzc05hbWU6IGNsYXNzTmFtZVByb3AsXG4gICAgc3R5bGU6IHN0eWxlUHJvcFxuICB9ID0gY29tcG9uZW50UHJvcHM7XG4gIGNvbnN0IHtcbiAgICBzdGF0ZSA9IEVNUFRZX09CSkVDVCxcbiAgICByZWYsXG4gICAgcHJvcHMsXG4gICAgc3RhdGVBdHRyaWJ1dGVzTWFwcGluZyxcbiAgICBlbmFibGVkID0gdHJ1ZVxuICB9ID0gcGFyYW1zO1xuICBjb25zdCBjbGFzc05hbWUgPSBlbmFibGVkID8gcmVzb2x2ZUNsYXNzTmFtZShjbGFzc05hbWVQcm9wLCBzdGF0ZSkgOiB1bmRlZmluZWQ7XG4gIGNvbnN0IHN0eWxlID0gZW5hYmxlZCA/IHJlc29sdmVTdHlsZShzdHlsZVByb3AsIHN0YXRlKSA6IHVuZGVmaW5lZDtcbiAgY29uc3Qgc3RhdGVQcm9wcyA9IGVuYWJsZWQgPyBnZXRTdGF0ZUF0dHJpYnV0ZXNQcm9wcyhzdGF0ZSwgc3RhdGVBdHRyaWJ1dGVzTWFwcGluZykgOiBFTVBUWV9PQkpFQ1Q7XG4gIGNvbnN0IHJlc29sdmVkUHJvcHMgPSBlbmFibGVkICYmIHByb3BzID8gcmVzb2x2ZVJlbmRlckZ1bmN0aW9uUHJvcHMocHJvcHMpIDogdW5kZWZpbmVkO1xuXG4gIC8vIEVuc3VyZSBvdXRQcm9wcyBpcyBhbHdheXMgYSBuZXcgbXV0YWJsZSBvYmplY3Qgd2hlbiBlbmFibGVkLCBuZXZlciBFTVBUWV9PQkpFQ1QuXG4gIC8vIFRoaXMgcHJldmVudHMgcG90ZW50aWFsIFR5cGVFcnJvciB3aGVuIHNldHRpbmcgcmVmLCBjbGFzc05hbWUsIG9yIHN0eWxlIHByb3BlcnRpZXMsXG4gIC8vIHNpbmNlIEVNUFRZX09CSkVDVCBpcyBmcm96ZW4gYW5kIG11dGF0aW9ucyB3b3VsZCBmYWlsIGluIHN0cmljdCBtb2RlLlxuICBjb25zdCBvdXRQcm9wcyA9IGVuYWJsZWQgPyBtZXJnZU9iamVjdHMoc3RhdGVQcm9wcywgcmVzb2x2ZWRQcm9wcykgPz8ge30gOiBFTVBUWV9PQkpFQ1Q7XG5cbiAgLy8gU0FGRVRZOiBUaGUgYHVzZU1lcmdlZFJlZnNgIGZ1bmN0aW9ucyB1c2UgYSBzaW5nbGUgaG9vayB0byBzdG9yZSB0aGUgc2FtZSB2YWx1ZSxcbiAgLy8gc3dpdGNoaW5nIGJldHdlZW4gdGhlbSBhdCBydW50aW1lIGlzIHNhZmUuIElmIHRoaXMgYXNzZXJ0aW9uIGZhaWxzLCBSZWFjdCB3aWxsXG4gIC8vIHRocm93IGF0IHJ1bnRpbWUgYW55d2F5LlxuICAvLyBUaGlzIGFsc28gc2tpcHMgdGhlIGB1c2VNZXJnZWRSZWZzYCBjYWxsIG9uIHRoZSBzZXJ2ZXIsIHdoaWNoIGlzIGZpbmUgYmVjYXVzZVxuICAvLyByZWZzIGFyZSBub3QgdXNlZCBvbiB0aGUgc2VydmVyIHNpZGUuXG4gIC8qIGVzbGludC1kaXNhYmxlIHJlYWN0LWhvb2tzL3J1bGVzLW9mLWhvb2tzICovXG4gIGlmICh0eXBlb2YgZG9jdW1lbnQgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgaWYgKCFlbmFibGVkKSB7XG4gICAgICAvLyBDYWxsZWQgb25seSB0byBrZWVwIHRoZSBob29rIG9yZGVyIHN0YWJsZSB3aGVuIGRpc2FibGVkOyB0aGUgbWVyZ2VkIHJlZiBpcyB1bnVzZWQuXG4gICAgICB2b2lkIHVzZU1lcmdlZFJlZnMobnVsbCwgbnVsbCk7XG4gICAgfSBlbHNlIGlmIChBcnJheS5pc0FycmF5KHJlZikpIHtcbiAgICAgIG91dFByb3BzLnJlZiA9IHVzZU1lcmdlZFJlZnNOKFtvdXRQcm9wcy5yZWYsIGdldFJlYWN0RWxlbWVudFJlZihyZW5kZXJQcm9wKSwgLi4ucmVmXSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIG91dFByb3BzLnJlZiA9IHVzZU1lcmdlZFJlZnMob3V0UHJvcHMucmVmLCBnZXRSZWFjdEVsZW1lbnRSZWYocmVuZGVyUHJvcCksIHJlZik7XG4gICAgfVxuICB9XG4gIGlmICghZW5hYmxlZCkge1xuICAgIHJldHVybiBFTVBUWV9PQkpFQ1Q7XG4gIH1cbiAgaWYgKGNsYXNzTmFtZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgb3V0UHJvcHMuY2xhc3NOYW1lID0gbWVyZ2VDbGFzc05hbWVzKG91dFByb3BzLmNsYXNzTmFtZSwgY2xhc3NOYW1lKTtcbiAgfVxuICBpZiAoc3R5bGUgIT09IHVuZGVmaW5lZCkge1xuICAgIG91dFByb3BzLnN0eWxlID0gbWVyZ2VPYmplY3RzKG91dFByb3BzLnN0eWxlLCBzdHlsZSk7XG4gIH1cbiAgcmV0dXJuIG91dFByb3BzO1xufVxuZnVuY3Rpb24gcmVzb2x2ZVJlbmRlckZ1bmN0aW9uUHJvcHMocHJvcHMpIHtcbiAgaWYgKEFycmF5LmlzQXJyYXkocHJvcHMpKSB7XG4gICAgcmV0dXJuIG1lcmdlUHJvcHNOKHByb3BzKTtcbiAgfVxuICByZXR1cm4gbWVyZ2VQcm9wcyh1bmRlZmluZWQsIHByb3BzKTtcbn1cblxuLy8gVGhlIHN5bWJvbCBSZWFjdCB1c2VzIGludGVybmFsbHkgZm9yIGxhenkgY29tcG9uZW50c1xuLy8gaHR0cHM6Ly9naXRodWIuY29tL3JlYWN0L3JlYWN0L2Jsb2IvYTA1NjYyNTBiMjEwNDk5YjRjNTY3N2Y1YWMyZWVkYmQ3MWQ1MWExYi9wYWNrYWdlcy9zaGFyZWQvUmVhY3RTeW1ib2xzLmpzI0wzMVxuLy9cbi8vIFRPRE8gZGVsZXRlIG9uY2UgaHR0cHM6Ly9naXRodWIuY29tL3JlYWN0L3JlYWN0L2lzc3Vlcy8zMjM5MiBpcyBmaXhlZFxuY29uc3QgUkVBQ1RfTEFaWV9UWVBFID0gU3ltYm9sLmZvcigncmVhY3QubGF6eScpO1xuY29uc3QgQ09NUE9ORU5UX0lERU5USUZJRVJfUEFUVEVSTiA9IC9eW0EtWl1bQS1aYS16MC05JF0qJC87XG5jb25zdCBMT1dFUkNBU0VfQ0hBUkFDVEVSX1BBVFRFUk4gPSAvW2Etel0vO1xuXG4vLyBXb3JrYXJvdW5kIGZvciBodHRwczovL2dpdGh1Yi5jb20vcmVhY3QvcmVhY3QvaXNzdWVzLzMyMzkyXG4vLyBUaGUgRmxpZ2h0IGNsaWVudCBoYW5kcyBvdmVyIGEgbGF6eSB3cmFwcGVyIGluIHBsYWNlIG9mIGEgcmVuZGVyIGVsZW1lbnQgY3JlYXRlZCBpbiBhXG4vLyBTZXJ2ZXIgQ29tcG9uZW50LiBUaGUgd3JhcHBlciBleHBvc2VzIG5vIGAucHJvcHNgIG9yIGAucmVmYCwgc28gaXQgbXVzdCBiZSB1bndyYXBwZWRcbi8vIGJlZm9yZSB0aG9zZSBhcmUgcmVhZC4gVGhpcyB3b3JrcyBiZWNhdXNlIHRoZSB0b0FycmF5KCkgbG9naWMgdW53cmFwcyB0aGUgbGF6eVxuLy8gZWxlbWVudCB0eXBlIGluXG4vLyBodHRwczovL2dpdGh1Yi5jb20vcmVhY3QvcmVhY3QvYmxvYi9hMDU2NjI1MGIyMTA0OTliNGM1Njc3ZjVhYzJlZWRiZDcxZDUxYTFiL3BhY2thZ2VzL3JlYWN0L3NyYy9SZWFjdENoaWxkcmVuLmpzI0wxODZcbmV4cG9ydCBmdW5jdGlvbiB1bndyYXBMYXp5UmVuZGVyUHJvcChyZW5kZXIpIHtcbiAgLy8gYCQkdHlwZW9mYCBpcyBhIFJlYWN0IGludGVybmFsLCBhYnNlbnQgZnJvbSB0aGUgcHVibGljIGVsZW1lbnQgdHlwZXMuXG4gIGlmIChyZW5kZXI/LiQkdHlwZW9mICE9PSBSRUFDVF9MQVpZX1RZUEUpIHtcbiAgICByZXR1cm4gcmVuZGVyO1xuICB9XG4gIC8vIEtlZXAgdGhlIHdyYXBwZXIgdW5sZXNzIGl0IHVud3JhcHMgdG8gYW4gZWxlbWVudCwgc28gYW4gaW52YWxpZCByZW5kZXIgcHJvcCBpcyBzdGlsbFxuICAvLyByZXBvcnRlZCBhcyBvbmUgaW5zdGVhZCBvZiBzaWxlbnRseSBmYWxsaW5nIGJhY2sgdG8gdGhlIGRlZmF1bHQgZWxlbWVudC5cbiAgY29uc3QgdW53cmFwcGVkID0gUmVhY3QuQ2hpbGRyZW4udG9BcnJheShyZW5kZXIpWzBdO1xuICByZXR1cm4gLyojX19QVVJFX18qL1JlYWN0LmlzVmFsaWRFbGVtZW50KHVud3JhcHBlZCkgPyB1bndyYXBwZWQgOiByZW5kZXI7XG59XG5mdW5jdGlvbiBldmFsdWF0ZVJlbmRlclByb3AoZWxlbWVudCwgcmVuZGVyLCBwcm9wcywgc3RhdGUpIHtcbiAgaWYgKHJlbmRlcikge1xuICAgIGlmICh0eXBlb2YgcmVuZGVyID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICBpZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09ICdwcm9kdWN0aW9uJykge1xuICAgICAgICB3YXJuSWZSZW5kZXJQcm9wTG9va3NMaWtlQ29tcG9uZW50KHJlbmRlcik7XG4gICAgICB9XG4gICAgICByZXR1cm4gcmVuZGVyKHByb3BzLCBzdGF0ZSk7XG4gICAgfVxuICAgIGNvbnN0IG1lcmdlZFByb3BzID0gbWVyZ2VQcm9wcyhwcm9wcywgcmVuZGVyLnByb3BzKTtcbiAgICBtZXJnZWRQcm9wcy5yZWYgPSBwcm9wcy5yZWY7XG5cbiAgICAvLyBUaGVyZSBpcyBhIGhpZ2ggbnVtYmVyIG9mIGluZGlyZWN0aW9ucywgdGhlIGVycm9yIG1lc3NhZ2UgdGhyb3duIGJ5IFJlYWN0LmNsb25lRWxlbWVudCgpIGlzXG4gICAgLy8gaGFyZCB0byB1c2UgZm9yIGRldmVsb3BlcnMsIHRoaXMgbG9naWMgcHJvdmlkZXMgYSBiZXR0ZXIgY29udGV4dC5cbiAgICAvL1xuICAgIC8vIE91ciBnZW5lcmFsIGd1aWRlbGluZSBpcyB0byBuZXZlciBjaGFuZ2UgdGhlIGNvbnRyb2wgZmxvdyBkZXBlbmRpbmcgb24gdGhlIGVudmlyb25tZW50LlxuICAgIC8vIEhvd2V2ZXIsIFJlYWN0LmNsb25lRWxlbWVudCgpIHRocm93cyBpZiBSZWFjdC5pc1ZhbGlkRWxlbWVudCgpIGlzIGZhbHNlLFxuICAgIC8vIHNvIHdlIGNhbiB0aHJvdyBiZWZvcmUgd2l0aCBjdXN0b20gbWVzc2FnZS5cbiAgICBpZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09ICdwcm9kdWN0aW9uJykge1xuICAgICAgaWYgKCEgLyojX19QVVJFX18qL1JlYWN0LmlzVmFsaWRFbGVtZW50KHJlbmRlcikpIHtcbiAgICAgICAgLy8gVE9ETzogZml4IG11aS9uby1ndWFyZGVkLXRocm93XG4gICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBtdWkvbm8tZ3VhcmRlZC10aHJvd1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoWydCYXNlIFVJOiBUaGUgYHJlbmRlcmAgcHJvcCB3YXMgcHJvdmlkZWQgYW4gaW52YWxpZCBSZWFjdCBlbGVtZW50IGFzIGBSZWFjdC5pc1ZhbGlkRWxlbWVudChyZW5kZXIpYCBpcyBgZmFsc2VgLicsICdBIHZhbGlkIFJlYWN0IGVsZW1lbnQgbXVzdCBiZSBwcm92aWRlZCB0byB0aGUgYHJlbmRlcmAgcHJvcCBiZWNhdXNlIGl0IGlzIGNsb25lZCB3aXRoIHByb3BzIHRvIHJlcGxhY2UgdGhlIGRlZmF1bHQgZWxlbWVudC4nLCAnaHR0cHM6Ly9iYXNlLXVpLmNvbS9yL2ludmFsaWQtcmVuZGVyLXByb3AnXS5qb2luKCdcXG4nKSk7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiAvKiNfX1BVUkVfXyovUmVhY3QuY2xvbmVFbGVtZW50KHJlbmRlciwgbWVyZ2VkUHJvcHMpO1xuICB9XG4gIC8vIGBlbGVtZW50YCBpcyBhbHdheXMgcHJvdmlkZWQgd2hlbiB0aGVyZSBpcyBubyBgcmVuZGVyYCBwcm9wLlxuICByZXR1cm4gcmVuZGVyVGFnKGVsZW1lbnQsIHByb3BzKTtcbn1cbmZ1bmN0aW9uIHdhcm5JZlJlbmRlclByb3BMb29rc0xpa2VDb21wb25lbnQocmVuZGVyRm4pIHtcbiAgY29uc3QgZnVuY3Rpb25OYW1lID0gcmVuZGVyRm4ubmFtZTtcbiAgaWYgKGZ1bmN0aW9uTmFtZS5sZW5ndGggPT09IDApIHtcbiAgICByZXR1cm47XG4gIH1cbiAgaWYgKCFDT01QT05FTlRfSURFTlRJRklFUl9QQVRURVJOLnRlc3QoZnVuY3Rpb25OYW1lKSkge1xuICAgIHJldHVybjtcbiAgfVxuICBpZiAoIUxPV0VSQ0FTRV9DSEFSQUNURVJfUEFUVEVSTi50ZXN0KGZ1bmN0aW9uTmFtZSkpIHtcbiAgICByZXR1cm47XG4gIH1cbiAgd2FybihgVGhlIFxcYHJlbmRlclxcYCBwcm9wIHJlY2VpdmVkIGEgZnVuY3Rpb24gbmFtZWQgXFxgJHtmdW5jdGlvbk5hbWV9XFxgIHRoYXQgc3RhcnRzIHdpdGggYW4gdXBwZXJjYXNlIGxldHRlci5gLCAnVGhpcyB1c3VhbGx5IG1lYW5zIGEgUmVhY3QgY29tcG9uZW50IHdhcyBwYXNzZWQgZGlyZWN0bHkgYXMgYHJlbmRlcj17Q29tcG9uZW50fWAuJywgJ0Jhc2UgVUkgY2FsbHMgYHJlbmRlcmAgYXMgYSBwbGFpbiBmdW5jdGlvbiwgd2hpY2ggY2FuIGJyZWFrIHRoZSBSdWxlcyBvZiBIb29rcyBkdXJpbmcgcmVjb25jaWxpYXRpb24uJywgJ0lmIHRoaXMgaXMgYW4gaW50ZW50aW9uYWwgcmVuZGVyIGNhbGxiYWNrLCByZW5hbWUgaXQgdG8gc3RhcnQgd2l0aCBhIGxvd2VyY2FzZSBsZXR0ZXIuJywgJ1VzZSBgcmVuZGVyPXs8Q29tcG9uZW50IC8+fWAgb3IgYHJlbmRlcj17KHByb3BzKSA9PiA8Q29tcG9uZW50IHsuLi5wcm9wc30gLz59YCBpbnN0ZWFkLicsICdodHRwczovL2Jhc2UtdWkuY29tL3IvaW52YWxpZC1yZW5kZXItcHJvcCcpO1xufVxuZnVuY3Rpb24gcmVuZGVyVGFnKFRhZywgcHJvcHMpIHtcbiAgaWYgKFRhZyA9PT0gJ2J1dHRvbicpIHtcbiAgICByZXR1cm4gLyojX19QVVJFX18qL19jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIsIHtcbiAgICAgIHR5cGU6IFwiYnV0dG9uXCIsXG4gICAgICAuLi5wcm9wcyxcbiAgICAgIGtleTogcHJvcHMua2V5XG4gICAgfSk7XG4gIH1cbiAgaWYgKFRhZyA9PT0gJ2ltZycpIHtcbiAgICByZXR1cm4gLyojX19QVVJFX18qL19jcmVhdGVFbGVtZW50KFwiaW1nXCIsIHtcbiAgICAgIGFsdDogXCJcIixcbiAgICAgIC4uLnByb3BzLFxuICAgICAga2V5OiBwcm9wcy5rZXlcbiAgICB9KTtcbiAgfVxuICByZXR1cm4gLyojX19QVVJFX18qL1JlYWN0LmNyZWF0ZUVsZW1lbnQoVGFnLCBwcm9wcyk7XG59IiwgImltcG9ydCB7IHVzZVJlZldpdGhJbml0IH0gZnJvbSBcIi4vdXNlUmVmV2l0aEluaXQubWpzXCI7XG5cbi8qKlxuICogTWVyZ2VzIHJlZnMgaW50byBhIHNpbmdsZSBtZW1vaXplZCBjYWxsYmFjayByZWYgb3IgYG51bGxgLlxuICogVGhpcyBtYWtlcyBzdXJlIG11bHRpcGxlIHJlZnMgYXJlIHVwZGF0ZWQgdG9nZXRoZXIgYW5kIGhhdmUgdGhlIHNhbWUgdmFsdWUuXG4gKlxuICogVGhpcyBmdW5jdGlvbiBhY2NlcHRzIHVwIHRvIGZvdXIgcmVmcy4gSWYgeW91IG5lZWQgdG8gbWVyZ2UgbW9yZSwgb3IgaGF2ZSBhbiB1bnNwZWNpZmllZCBudW1iZXIgb2YgcmVmcyB0byBtZXJnZSxcbiAqIHVzZSBgdXNlTWVyZ2VkUmVmc05gIGluc3RlYWQuXG4gKi9cblxuZXhwb3J0IGZ1bmN0aW9uIHVzZU1lcmdlZFJlZnMoYSwgYiwgYywgZCkge1xuICBjb25zdCBmb3JrUmVmID0gdXNlUmVmV2l0aEluaXQoY3JlYXRlRm9ya1JlZikuY3VycmVudDtcbiAgaWYgKGRpZENoYW5nZShmb3JrUmVmLCBhLCBiLCBjLCBkKSkge1xuICAgIHVwZGF0ZShmb3JrUmVmLCBbYSwgYiwgYywgZF0pO1xuICB9XG4gIHJldHVybiBmb3JrUmVmLmNhbGxiYWNrO1xufVxuXG4vKipcbiAqIE1lcmdlcyBhbiBhcnJheSBvZiByZWZzIGludG8gYSBzaW5nbGUgbWVtb2l6ZWQgY2FsbGJhY2sgcmVmIG9yIGBudWxsYC5cbiAqXG4gKiBJZiB5b3UgbmVlZCB0byBtZXJnZSBhIGZpeGVkIG51bWJlciAodXAgdG8gZm91cikgb2YgcmVmcywgdXNlIGB1c2VNZXJnZWRSZWZzYCBpbnN0ZWFkIGZvciBiZXR0ZXIgcGVyZm9ybWFuY2UuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VNZXJnZWRSZWZzTihyZWZzKSB7XG4gIGNvbnN0IGZvcmtSZWYgPSB1c2VSZWZXaXRoSW5pdChjcmVhdGVGb3JrUmVmKS5jdXJyZW50O1xuICBpZiAoZGlkQ2hhbmdlTihmb3JrUmVmLCByZWZzKSkge1xuICAgIHVwZGF0ZShmb3JrUmVmLCByZWZzKTtcbiAgfVxuICByZXR1cm4gZm9ya1JlZi5jYWxsYmFjaztcbn1cbmZ1bmN0aW9uIGNyZWF0ZUZvcmtSZWYoKSB7XG4gIHJldHVybiB7XG4gICAgY2FsbGJhY2s6IG51bGwsXG4gICAgY2xlYW51cDogbnVsbCxcbiAgICByZWZzOiBbXVxuICB9O1xufVxuZnVuY3Rpb24gZGlkQ2hhbmdlKGZvcmtSZWYsIGEsIGIsIGMsIGQpIHtcbiAgLy8gcHJldHRpZXItaWdub3JlXG4gIHJldHVybiBmb3JrUmVmLnJlZnNbMF0gIT09IGEgfHwgZm9ya1JlZi5yZWZzWzFdICE9PSBiIHx8IGZvcmtSZWYucmVmc1syXSAhPT0gYyB8fCBmb3JrUmVmLnJlZnNbM10gIT09IGQ7XG59XG5mdW5jdGlvbiBkaWRDaGFuZ2VOKGZvcmtSZWYsIG5ld1JlZnMpIHtcbiAgcmV0dXJuIGZvcmtSZWYucmVmcy5sZW5ndGggIT09IG5ld1JlZnMubGVuZ3RoIHx8IGZvcmtSZWYucmVmcy5zb21lKChyZWYsIGluZGV4KSA9PiByZWYgIT09IG5ld1JlZnNbaW5kZXhdKTtcbn1cbmZ1bmN0aW9uIHVwZGF0ZShmb3JrUmVmLCByZWZzKSB7XG4gIGZvcmtSZWYucmVmcyA9IHJlZnM7XG4gIGlmIChyZWZzLmV2ZXJ5KHJlZiA9PiByZWYgPT0gbnVsbCkpIHtcbiAgICBmb3JrUmVmLmNhbGxiYWNrID0gbnVsbDtcbiAgICByZXR1cm47XG4gIH1cbiAgZm9ya1JlZi5jYWxsYmFjayA9IGluc3RhbmNlID0+IHtcbiAgICBpZiAoZm9ya1JlZi5jbGVhbnVwKSB7XG4gICAgICBmb3JrUmVmLmNsZWFudXAoKTtcbiAgICAgIGZvcmtSZWYuY2xlYW51cCA9IG51bGw7XG4gICAgfVxuICAgIGlmIChpbnN0YW5jZSAhPSBudWxsKSB7XG4gICAgICBjb25zdCBjbGVhbnVwQ2FsbGJhY2tzID0gQXJyYXkocmVmcy5sZW5ndGgpLmZpbGwobnVsbCk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHJlZnMubGVuZ3RoOyBpICs9IDEpIHtcbiAgICAgICAgY29uc3QgcmVmID0gcmVmc1tpXTtcbiAgICAgICAgaWYgKHJlZiA9PSBudWxsKSB7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgc3dpdGNoICh0eXBlb2YgcmVmKSB7XG4gICAgICAgICAgY2FzZSAnZnVuY3Rpb24nOlxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBjb25zdCByZWZDbGVhbnVwID0gcmVmKGluc3RhbmNlKTtcbiAgICAgICAgICAgICAgaWYgKHR5cGVvZiByZWZDbGVhbnVwID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICAgICAgY2xlYW51cENhbGxiYWNrc1tpXSA9IHJlZkNsZWFudXA7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgY2FzZSAnb2JqZWN0JzpcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgcmVmLmN1cnJlbnQgPSBpbnN0YW5jZTtcbiAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgZm9ya1JlZi5jbGVhbnVwID0gKCkgPT4ge1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHJlZnMubGVuZ3RoOyBpICs9IDEpIHtcbiAgICAgICAgICBjb25zdCByZWYgPSByZWZzW2ldO1xuICAgICAgICAgIGlmIChyZWYgPT0gbnVsbCkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgfVxuICAgICAgICAgIHN3aXRjaCAodHlwZW9mIHJlZikge1xuICAgICAgICAgICAgY2FzZSAnZnVuY3Rpb24nOlxuICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgY29uc3QgY2xlYW51cENhbGxiYWNrID0gY2xlYW51cENhbGxiYWNrc1tpXTtcbiAgICAgICAgICAgICAgICBpZiAodHlwZW9mIGNsZWFudXBDYWxsYmFjayA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgICAgICAgY2xlYW51cENhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgIC8vIExlZ2FjeSByZWYgd2l0aCBubyBhdHRhY2gtdGltZSBjbGVhbnVwOiBkZXRhY2ggYnkgY2FsbGluZyBpdCB3aXRoIGBudWxsYC5cbiAgICAgICAgICAgICAgICAgIC8vIEl0IHJldHVybnMgbm90aGluZzsgUmVhY3QgMTkgY2xlYW51cHMgYXJlIGhhbmRsZWQgaW4gdGhlIGJyYW5jaCBhYm92ZS5cbiAgICAgICAgICAgICAgICAgIHZvaWQgcmVmKG51bGwpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSAnb2JqZWN0JzpcbiAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIHJlZi5jdXJyZW50ID0gbnVsbDtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgfVxuICB9O1xufSIsICJpbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBpc1JlYWN0VmVyc2lvbkF0TGVhc3QgfSBmcm9tIFwiLi9yZWFjdFZlcnNpb24ubWpzXCI7XG5cbi8qKlxuICogRXh0cmFjdHMgdGhlIGByZWZgIGZyb20gYSBSZWFjdCBlbGVtZW50LCBoYW5kbGluZyBkaWZmZXJlbnQgUmVhY3QgdmVyc2lvbnMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRSZWFjdEVsZW1lbnRSZWYoZWxlbWVudCkge1xuICBpZiAoISAvKiNfX1BVUkVfXyovUmVhY3QuaXNWYWxpZEVsZW1lbnQoZWxlbWVudCkpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuICBjb25zdCByZWFjdEVsZW1lbnQgPSBlbGVtZW50O1xuICBjb25zdCBwcm9wc1dpdGhSZWYgPSByZWFjdEVsZW1lbnQucHJvcHM7XG4gIHJldHVybiAoaXNSZWFjdFZlcnNpb25BdExlYXN0KDE5KSA/IHByb3BzV2l0aFJlZj8ucmVmIDogcmVhY3RFbGVtZW50LnJlZikgPz8gbnVsbDtcbn0iLCAiaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuY29uc3QgbWFqb3JWZXJzaW9uID0gcGFyc2VJbnQoUmVhY3QudmVyc2lvbiwgMTApO1xuZXhwb3J0IGZ1bmN0aW9uIGlzUmVhY3RWZXJzaW9uQXRMZWFzdChyZWFjdFZlcnNpb25Ub0NoZWNrKSB7XG4gIHJldHVybiBtYWpvclZlcnNpb24gPj0gcmVhY3RWZXJzaW9uVG9DaGVjaztcbn0iLCAiaW1wb3J0IHsgY3JlYXRlTG9nT25jZSB9IGZyb20gXCIuL2NyZWF0ZUxvZ09uY2UubWpzXCI7XG5leHBvcnQgY29uc3Qgd2FybiA9IGNyZWF0ZUxvZ09uY2UoJ3dhcm4nLCAnQmFzZSBVSScpO1xuZXhwb3J0IHsgcmVzZXQgfSBmcm9tIFwiLi9jcmVhdGVMb2dPbmNlLm1qc1wiOyIsICJleHBvcnQgZnVuY3Rpb24gTk9PUCgpIHt9XG5cbi8vIFR5cGVkIGFzIG11dGFibGUgYG5ldmVyW11gIHNvIGl0IGlzIGFzc2lnbmFibGUgdG8gYW55IGBUW11gIGZhbGxiYWNrIChmb3IgZXhhbXBsZVxuLy8gYGRlZmF1bHRWYWx1ZSA/PyBFTVBUWV9BUlJBWWAgaW4gYHVzZUNvbnRyb2xsZWRgIGNhbGxlcnMpIHdpdGhvdXQgd2lkZW5pbmcgYFRgLlxuLy8gRnJvemVuIHNvIGEgd3JpdGUgdGhyb3VnaCBhIHdpZGVuZWQgYWxpYXMgdGhyb3dzIGluc3RlYWQgb2YgbXV0YXRpbmcgdGhlIHNoYXJlZCBzaW5nbGV0b24uXG5leHBvcnQgY29uc3QgRU1QVFlfQVJSQVkgPSBPYmplY3QuZnJlZXplKFtdKTtcbmV4cG9ydCBjb25zdCBFTVBUWV9PQkpFQ1QgPSBPYmplY3QuZnJlZXplKHt9KTsiLCAiZXhwb3J0IGZ1bmN0aW9uIGdldFN0YXRlQXR0cmlidXRlc1Byb3BzKHN0YXRlLCBjdXN0b21NYXBwaW5nKSB7XG4gIGNvbnN0IHByb3BzID0ge307XG5cbiAgLyogZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGd1YXJkLWZvci1pbiAqL1xuICBmb3IgKGNvbnN0IGtleSBpbiBzdGF0ZSkge1xuICAgIGNvbnN0IHZhbHVlID0gc3RhdGVba2V5XTtcbiAgICBpZiAoY3VzdG9tTWFwcGluZz8uaGFzT3duUHJvcGVydHkoa2V5KSkge1xuICAgICAgY29uc3QgY3VzdG9tUHJvcHMgPSBjdXN0b21NYXBwaW5nW2tleV0odmFsdWUpO1xuICAgICAgaWYgKGN1c3RvbVByb3BzICE9IG51bGwpIHtcbiAgICAgICAgT2JqZWN0LmFzc2lnbihwcm9wcywgY3VzdG9tUHJvcHMpO1xuICAgICAgfVxuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGlmICh2YWx1ZSA9PT0gdHJ1ZSkge1xuICAgICAgcHJvcHNbYGRhdGEtJHtrZXkudG9Mb3dlckNhc2UoKX1gXSA9ICcnO1xuICAgIH0gZWxzZSBpZiAodmFsdWUpIHtcbiAgICAgIHByb3BzW2BkYXRhLSR7a2V5LnRvTG93ZXJDYXNlKCl9YF0gPSB2YWx1ZS50b1N0cmluZygpO1xuICAgIH1cbiAgfVxuICByZXR1cm4gcHJvcHM7XG59IiwgIi8qKlxuICogSWYgdGhlIHByb3ZpZGVkIGNsYXNzTmFtZSBpcyBhIHN0cmluZywgaXQgd2lsbCBiZSByZXR1cm5lZCBhcyBpcy5cbiAqIE90aGVyd2lzZSwgdGhlIGZ1bmN0aW9uIHdpbGwgY2FsbCB0aGUgY2xhc3NOYW1lIGZ1bmN0aW9uIHdpdGggdGhlIHN0YXRlIGFzIHRoZSBmaXJzdCBhcmd1bWVudC5cbiAqXG4gKiBAcGFyYW0gY2xhc3NOYW1lXG4gKiBAcGFyYW0gc3RhdGVcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVDbGFzc05hbWUoY2xhc3NOYW1lLCBzdGF0ZSkge1xuICByZXR1cm4gdHlwZW9mIGNsYXNzTmFtZSA9PT0gJ2Z1bmN0aW9uJyA/IGNsYXNzTmFtZShzdGF0ZSkgOiBjbGFzc05hbWU7XG59IiwgIi8qKlxuICogSWYgdGhlIHByb3ZpZGVkIHN0eWxlIGlzIGFuIG9iamVjdCwgaXQgd2lsbCBiZSByZXR1cm5lZCBhcyBpcy5cbiAqIE90aGVyd2lzZSwgdGhlIGZ1bmN0aW9uIHdpbGwgY2FsbCB0aGUgc3R5bGUgZnVuY3Rpb24gd2l0aCB0aGUgc3RhdGUgYXMgdGhlIGZpcnN0IGFyZ3VtZW50LlxuICpcbiAqIEBwYXJhbSBzdHlsZVxuICogQHBhcmFtIHN0YXRlXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZXNvbHZlU3R5bGUoc3R5bGUsIHN0YXRlKSB7XG4gIHJldHVybiB0eXBlb2Ygc3R5bGUgPT09ICdmdW5jdGlvbicgPyBzdHlsZShzdGF0ZSkgOiBzdHlsZTtcbn0iLCAiZnVuY3Rpb24gcihlKXt2YXIgdCxmLG49XCJcIjtpZihcInN0cmluZ1wiPT10eXBlb2YgZXx8XCJudW1iZXJcIj09dHlwZW9mIGUpbis9ZTtlbHNlIGlmKFwib2JqZWN0XCI9PXR5cGVvZiBlKWlmKEFycmF5LmlzQXJyYXkoZSkpe3ZhciBvPWUubGVuZ3RoO2Zvcih0PTA7dDxvO3QrKyllW3RdJiYoZj1yKGVbdF0pKSYmKG4mJihuKz1cIiBcIiksbis9Zil9ZWxzZSBmb3IoZiBpbiBlKWVbZl0mJihuJiYobis9XCIgXCIpLG4rPWYpO3JldHVybiBufWV4cG9ydCBmdW5jdGlvbiBjbHN4KCl7Zm9yKHZhciBlLHQsZj0wLG49XCJcIixvPWFyZ3VtZW50cy5sZW5ndGg7ZjxvO2YrKykoZT1hcmd1bWVudHNbZl0pJiYodD1yKGUpKSYmKG4mJihuKz1cIiBcIiksbis9dCk7cmV0dXJuIG59ZXhwb3J0IGRlZmF1bHQgY2xzeDsiLCAiLyoqXG4gKiBDb3B5cmlnaHQgMjAyMiBKb2UgQmVsbC4gQWxsIHJpZ2h0cyByZXNlcnZlZC5cbiAqXG4gKiBUaGlzIGZpbGUgaXMgbGljZW5zZWQgdG8geW91IHVuZGVyIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjBcbiAqICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5IG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlXG4gKiBMaWNlbnNlLiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZywgc29mdHdhcmVcbiAqIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVFxuICogV0FSUkFOVElFUyBPUiBSRVBSRVNFTlRBVElPTlMgT0YgQU5ZIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuIFNlZSB0aGVcbiAqIExpY2Vuc2UgZm9yIHRoZSBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zIHVuZGVyXG4gKiB0aGUgTGljZW5zZS5cbiAqLyBpbXBvcnQgeyBjbHN4IH0gZnJvbSBcImNsc3hcIjtcbmNvbnN0IGZhbHN5VG9TdHJpbmcgPSAodmFsdWUpPT50eXBlb2YgdmFsdWUgPT09IFwiYm9vbGVhblwiID8gYCR7dmFsdWV9YCA6IHZhbHVlID09PSAwID8gXCIwXCIgOiB2YWx1ZTtcbmV4cG9ydCBjb25zdCBjeCA9IGNsc3g7XG5leHBvcnQgY29uc3QgY3ZhID0gKGJhc2UsIGNvbmZpZyk9Pihwcm9wcyk9PntcbiAgICAgICAgdmFyIF9jb25maWdfY29tcG91bmRWYXJpYW50cztcbiAgICAgICAgaWYgKChjb25maWcgPT09IG51bGwgfHwgY29uZmlnID09PSB2b2lkIDAgPyB2b2lkIDAgOiBjb25maWcudmFyaWFudHMpID09IG51bGwpIHJldHVybiBjeChiYXNlLCBwcm9wcyA9PT0gbnVsbCB8fCBwcm9wcyA9PT0gdm9pZCAwID8gdm9pZCAwIDogcHJvcHMuY2xhc3MsIHByb3BzID09PSBudWxsIHx8IHByb3BzID09PSB2b2lkIDAgPyB2b2lkIDAgOiBwcm9wcy5jbGFzc05hbWUpO1xuICAgICAgICBjb25zdCB7IHZhcmlhbnRzLCBkZWZhdWx0VmFyaWFudHMgfSA9IGNvbmZpZztcbiAgICAgICAgY29uc3QgZ2V0VmFyaWFudENsYXNzTmFtZXMgPSBPYmplY3Qua2V5cyh2YXJpYW50cykubWFwKCh2YXJpYW50KT0+e1xuICAgICAgICAgICAgY29uc3QgdmFyaWFudFByb3AgPSBwcm9wcyA9PT0gbnVsbCB8fCBwcm9wcyA9PT0gdm9pZCAwID8gdm9pZCAwIDogcHJvcHNbdmFyaWFudF07XG4gICAgICAgICAgICBjb25zdCBkZWZhdWx0VmFyaWFudFByb3AgPSBkZWZhdWx0VmFyaWFudHMgPT09IG51bGwgfHwgZGVmYXVsdFZhcmlhbnRzID09PSB2b2lkIDAgPyB2b2lkIDAgOiBkZWZhdWx0VmFyaWFudHNbdmFyaWFudF07XG4gICAgICAgICAgICBpZiAodmFyaWFudFByb3AgPT09IG51bGwpIHJldHVybiBudWxsO1xuICAgICAgICAgICAgY29uc3QgdmFyaWFudEtleSA9IGZhbHN5VG9TdHJpbmcodmFyaWFudFByb3ApIHx8IGZhbHN5VG9TdHJpbmcoZGVmYXVsdFZhcmlhbnRQcm9wKTtcbiAgICAgICAgICAgIHJldHVybiB2YXJpYW50c1t2YXJpYW50XVt2YXJpYW50S2V5XTtcbiAgICAgICAgfSk7XG4gICAgICAgIGNvbnN0IHByb3BzV2l0aG91dFVuZGVmaW5lZCA9IHByb3BzICYmIE9iamVjdC5lbnRyaWVzKHByb3BzKS5yZWR1Y2UoKGFjYywgcGFyYW0pPT57XG4gICAgICAgICAgICBsZXQgW2tleSwgdmFsdWVdID0gcGFyYW07XG4gICAgICAgICAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgIHJldHVybiBhY2M7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBhY2Nba2V5XSA9IHZhbHVlO1xuICAgICAgICAgICAgcmV0dXJuIGFjYztcbiAgICAgICAgfSwge30pO1xuICAgICAgICBjb25zdCBnZXRDb21wb3VuZFZhcmlhbnRDbGFzc05hbWVzID0gY29uZmlnID09PSBudWxsIHx8IGNvbmZpZyA9PT0gdm9pZCAwID8gdm9pZCAwIDogKF9jb25maWdfY29tcG91bmRWYXJpYW50cyA9IGNvbmZpZy5jb21wb3VuZFZhcmlhbnRzKSA9PT0gbnVsbCB8fCBfY29uZmlnX2NvbXBvdW5kVmFyaWFudHMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IF9jb25maWdfY29tcG91bmRWYXJpYW50cy5yZWR1Y2UoKGFjYywgcGFyYW0pPT57XG4gICAgICAgICAgICBsZXQgeyBjbGFzczogY3ZDbGFzcywgY2xhc3NOYW1lOiBjdkNsYXNzTmFtZSwgLi4uY29tcG91bmRWYXJpYW50T3B0aW9ucyB9ID0gcGFyYW07XG4gICAgICAgICAgICByZXR1cm4gT2JqZWN0LmVudHJpZXMoY29tcG91bmRWYXJpYW50T3B0aW9ucykuZXZlcnkoKHBhcmFtKT0+e1xuICAgICAgICAgICAgICAgIGxldCBba2V5LCB2YWx1ZV0gPSBwYXJhbTtcbiAgICAgICAgICAgICAgICByZXR1cm4gQXJyYXkuaXNBcnJheSh2YWx1ZSkgPyB2YWx1ZS5pbmNsdWRlcyh7XG4gICAgICAgICAgICAgICAgICAgIC4uLmRlZmF1bHRWYXJpYW50cyxcbiAgICAgICAgICAgICAgICAgICAgLi4ucHJvcHNXaXRob3V0VW5kZWZpbmVkXG4gICAgICAgICAgICAgICAgfVtrZXldKSA6ICh7XG4gICAgICAgICAgICAgICAgICAgIC4uLmRlZmF1bHRWYXJpYW50cyxcbiAgICAgICAgICAgICAgICAgICAgLi4ucHJvcHNXaXRob3V0VW5kZWZpbmVkXG4gICAgICAgICAgICAgICAgfSlba2V5XSA9PT0gdmFsdWU7XG4gICAgICAgICAgICB9KSA/IFtcbiAgICAgICAgICAgICAgICAuLi5hY2MsXG4gICAgICAgICAgICAgICAgY3ZDbGFzcyxcbiAgICAgICAgICAgICAgICBjdkNsYXNzTmFtZVxuICAgICAgICAgICAgXSA6IGFjYztcbiAgICAgICAgfSwgW10pO1xuICAgICAgICByZXR1cm4gY3goYmFzZSwgZ2V0VmFyaWFudENsYXNzTmFtZXMsIGdldENvbXBvdW5kVmFyaWFudENsYXNzTmFtZXMsIHByb3BzID09PSBudWxsIHx8IHByb3BzID09PSB2b2lkIDAgPyB2b2lkIDAgOiBwcm9wcy5jbGFzcywgcHJvcHMgPT09IG51bGwgfHwgcHJvcHMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHByb3BzLmNsYXNzTmFtZSk7XG4gICAgfTtcblxuIiwgImltcG9ydCB7IEJ1dHRvbiBhcyBCdXR0b25QcmltaXRpdmUgfSBmcm9tIFwiQGJhc2UtdWkvcmVhY3QvYnV0dG9uXCI7XG5pbXBvcnQgeyBjdmEsIHR5cGUgVmFyaWFudFByb3BzIH0gZnJvbSBcImNsYXNzLXZhcmlhbmNlLWF1dGhvcml0eVwiO1xuaW1wb3J0IHsgZm9yd2FyZFJlZiB9IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHsgY24gfSBmcm9tIFwiLi4vLi4vdXRpbHMvY25cIjtcblxuY29uc3QgYnV0dG9uVmFyaWFudHMgPSBjdmEoXG4gIFwiZ2FwLTIgZm9udC1zZW1pYm9sZCBbJl9zdmc6bm90KFtjbGFzcyo9J3NpemUtJ10pXTpzaXplLTQgaW5saW5lLWZsZXggc2hyaW5rLTAgY3Vyc29yLXBvaW50ZXIgaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHJvdW5kZWQtY29udHJvbCBib3JkZXIgYm9yZGVyLXRyYW5zcGFyZW50IHdoaXRlc3BhY2Utbm93cmFwIHRyYW5zaXRpb24tY29sb3JzIGR1cmF0aW9uLTE1MCBvdXRsaW5lLW5vbmUgc2VsZWN0LW5vbmUgZm9jdXMtdmlzaWJsZTpib3JkZXItcmluZyBmb2N1cy12aXNpYmxlOnJpbmctMyBmb2N1cy12aXNpYmxlOnJpbmctcmluZy81MCBkaXNhYmxlZDpjdXJzb3Itbm90LWFsbG93ZWQgZGlzYWJsZWQ6b3BhY2l0eS01NSBbJl9zdmddOnBvaW50ZXItZXZlbnRzLW5vbmUgWyZfc3ZnXTpzaHJpbmstMFwiLFxuICB7XG4gICAgdmFyaWFudHM6IHtcbiAgICAgIHZhcmlhbnQ6IHtcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBcImJvcmRlci1wcmltYXJ5IGJnLXByaW1hcnkgdGV4dC1wcmltYXJ5LWZvcmVncm91bmQgaG92ZXI6Ym9yZGVyLXByaW1hcnktaG92ZXIgaG92ZXI6YmctcHJpbWFyeS1ob3ZlclwiLFxuICAgICAgICBwcmltYXJ5OlxuICAgICAgICAgIFwiYm9yZGVyLXByaW1hcnkgYmctcHJpbWFyeSB0ZXh0LXByaW1hcnktZm9yZWdyb3VuZCBob3Zlcjpib3JkZXItcHJpbWFyeS1ob3ZlciBob3ZlcjpiZy1wcmltYXJ5LWhvdmVyXCIsXG4gICAgICAgIHNlY29uZGFyeTpcbiAgICAgICAgICBcImJvcmRlci1ib3JkZXIgYmctY2FyZCB0ZXh0LWZvcmVncm91bmQgaG92ZXI6Ym9yZGVyLWJvcmRlci1zdHJvbmcgaG92ZXI6YmctbXV0ZWRcIixcbiAgICAgICAgb3V0bGluZTpcbiAgICAgICAgICBcImJvcmRlci1ib3JkZXIgYmctY2FyZCB0ZXh0LWZvcmVncm91bmQgaG92ZXI6Ym9yZGVyLWJvcmRlci1zdHJvbmcgaG92ZXI6YmctbXV0ZWRcIixcbiAgICAgICAgZ2hvc3Q6XG4gICAgICAgICAgXCJib3JkZXItdHJhbnNwYXJlbnQgYmctdHJhbnNwYXJlbnQgdGV4dC1wcmltYXJ5IGhvdmVyOmJnLXByaW1hcnktc29mdFwiLFxuICAgICAgICBkZXN0cnVjdGl2ZTpcbiAgICAgICAgICBcImJvcmRlci1kZXN0cnVjdGl2ZS1ib3JkZXIgYmctY2FyZCB0ZXh0LWRlc3RydWN0aXZlIGhvdmVyOmJnLWRlc3RydWN0aXZlLXNvZnRcIixcbiAgICAgICAgZGFuZ2VyOlxuICAgICAgICAgIFwiYm9yZGVyLWRlc3RydWN0aXZlLWJvcmRlciBiZy1jYXJkIHRleHQtZGVzdHJ1Y3RpdmUgaG92ZXI6YmctZGVzdHJ1Y3RpdmUtc29mdFwiLFxuICAgICAgICBsaW5rOiBcImJvcmRlci10cmFuc3BhcmVudCBiZy10cmFuc3BhcmVudCB0ZXh0LXByaW1hcnkgdW5kZXJsaW5lLW9mZnNldC00IGhvdmVyOnVuZGVybGluZVwiLFxuICAgICAgfSxcbiAgICAgIHNpemU6IHtcbiAgICAgICAgZGVmYXVsdDogXCJtaW4taC0xMSBweC00IHB5LTIgdGV4dC11aS1zbVwiLFxuICAgICAgICBzbTogXCJmb250LWJvbGQgbWluLWgtWzQycHhdIHB4LVsxNXB4XSB0ZXh0LXVpLXhzXCIsXG4gICAgICAgIGNvbXBhY3Q6IFwibWluLWgtMTAgcHgtMy41IHB5LTIgdGV4dC1bMTJweF1cIixcbiAgICAgICAgbGc6IFwibWluLWgtMTEgZ2FwLTMgcHgtNCBweS0zIHctZnVsbCBqdXN0aWZ5LWJldHdlZW4gdGV4dC11aS1zbVwiLFxuICAgICAgICBpY29uOiBcInNpemUtMTEgcC0wIHJvdW5kZWQtZnVsbFwiLFxuICAgICAgICBcImljb24tc21cIjogXCJzaXplLTggcC0wIHJvdW5kZWQtY29udHJvbFwiLFxuICAgICAgfSxcbiAgICB9LFxuICAgIGRlZmF1bHRWYXJpYW50czoge1xuICAgICAgdmFyaWFudDogXCJkZWZhdWx0XCIsXG4gICAgICBzaXplOiBcImRlZmF1bHRcIixcbiAgICB9LFxuICB9LFxuKTtcblxudHlwZSBCdXR0b25WYXJpYW50ID0gTm9uTnVsbGFibGU8XG4gIFZhcmlhbnRQcm9wczx0eXBlb2YgYnV0dG9uVmFyaWFudHM+W1widmFyaWFudFwiXVxuPjtcblxudHlwZSBCdXR0b25Qcm9wcyA9IEJ1dHRvblByaW1pdGl2ZS5Qcm9wcyAmXG4gIFZhcmlhbnRQcm9wczx0eXBlb2YgYnV0dG9uVmFyaWFudHM+ICYgeyBsb2FkaW5nPzogYm9vbGVhbiB9O1xuXG5jb25zdCBCdXR0b24gPSBmb3J3YXJkUmVmPEhUTUxCdXR0b25FbGVtZW50LCBCdXR0b25Qcm9wcz4oZnVuY3Rpb24gQnV0dG9uKFxuICB7XG4gICAgY2xhc3NOYW1lLFxuICAgIHZhcmlhbnQgPSBcImRlZmF1bHRcIixcbiAgICBzaXplID0gXCJkZWZhdWx0XCIsXG4gICAgdHlwZSA9IFwiYnV0dG9uXCIsXG4gICAgbG9hZGluZyA9IGZhbHNlLFxuICAgIGRpc2FibGVkLFxuICAgIC4uLnByb3BzXG4gIH0sXG4gIHJlZixcbikge1xuICByZXR1cm4gKFxuICAgIDxCdXR0b25QcmltaXRpdmVcbiAgICAgIHJlZj17cmVmfVxuICAgICAgZGF0YS1zbG90PVwiYnV0dG9uXCJcbiAgICAgIHR5cGU9e3R5cGV9XG4gICAgICBkaXNhYmxlZD17Qm9vbGVhbihkaXNhYmxlZCB8fCBsb2FkaW5nKX1cbiAgICAgIGFyaWEtYnVzeT17bG9hZGluZyB8fCB1bmRlZmluZWR9XG4gICAgICBjbGFzc05hbWU9eyhzdGF0ZSkgPT5cbiAgICAgICAgY24oXG4gICAgICAgICAgYnV0dG9uVmFyaWFudHMoeyB2YXJpYW50LCBzaXplIH0pLFxuICAgICAgICAgIHR5cGVvZiBjbGFzc05hbWUgPT09IFwiZnVuY3Rpb25cIiA/IGNsYXNzTmFtZShzdGF0ZSkgOiBjbGFzc05hbWUsXG4gICAgICAgIClcbiAgICAgIH1cbiAgICAgIHsuLi5wcm9wc31cbiAgICAvPlxuICApO1xufSk7XG5cbmV4cG9ydCB7IEJ1dHRvbiwgYnV0dG9uVmFyaWFudHMgfTtcbmV4cG9ydCB0eXBlIHsgQnV0dG9uVmFyaWFudCB9O1xuIiwgIi8qKlxuICogQ29uY2F0ZW5hdGVzIHR3byBhcnJheXMgZmFzdGVyIHRoYW4gdGhlIGFycmF5IHNwcmVhZCBvcGVyYXRvci5cbiAqL1xuZXhwb3J0IGNvbnN0IGNvbmNhdEFycmF5cyA9IDxULCBVPihcbiAgICBhcnJheTE6IHJlYWRvbmx5IFRbXSxcbiAgICBhcnJheTI6IHJlYWRvbmx5IFVbXSxcbik6IHJlYWRvbmx5IChUIHwgVSlbXSA9PiB7XG4gICAgLy8gUHJlLWFsbG9jYXRlIGZvciBiZXR0ZXIgVjggb3B0aW1pemF0aW9uXG4gICAgY29uc3QgY29tYmluZWRBcnJheTogKFQgfCBVKVtdID0gbmV3IEFycmF5KGFycmF5MS5sZW5ndGggKyBhcnJheTIubGVuZ3RoKVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYXJyYXkxLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbWJpbmVkQXJyYXlbaV0gPSBhcnJheTFbaV0hXG4gICAgfVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYXJyYXkyLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbWJpbmVkQXJyYXlbYXJyYXkxLmxlbmd0aCArIGldID0gYXJyYXkyW2ldIVxuICAgIH1cbiAgICByZXR1cm4gY29tYmluZWRBcnJheVxufVxuIiwgImltcG9ydCB7XG4gICAgQW55Q2xhc3NHcm91cElkcyxcbiAgICBBbnlDb25maWcsXG4gICAgQW55VGhlbWVHcm91cElkcyxcbiAgICBDbGFzc0dyb3VwLFxuICAgIENsYXNzVmFsaWRhdG9yLFxuICAgIENvbmZpZyxcbiAgICBUaGVtZUdldHRlcixcbiAgICBUaGVtZU9iamVjdCxcbn0gZnJvbSAnLi90eXBlcydcbmltcG9ydCB7IGNvbmNhdEFycmF5cyB9IGZyb20gJy4vdXRpbHMnXG5cbmV4cG9ydCBpbnRlcmZhY2UgQ2xhc3NQYXJ0T2JqZWN0IHtcbiAgICBuZXh0UGFydDogTWFwPHN0cmluZywgQ2xhc3NQYXJ0T2JqZWN0PlxuICAgIHZhbGlkYXRvcnM6IENsYXNzVmFsaWRhdG9yT2JqZWN0W10gfCBudWxsXG4gICAgY2xhc3NHcm91cElkOiBBbnlDbGFzc0dyb3VwSWRzIHwgdW5kZWZpbmVkIC8vIEFsd2F5cyBkZWZpbmUgb3B0aW9uYWwgcHJvcHMgZm9yIGNvbnNpc3RlbnQgc2hhcGVcbn1cblxuaW50ZXJmYWNlIENsYXNzVmFsaWRhdG9yT2JqZWN0IHtcbiAgICBjbGFzc0dyb3VwSWQ6IEFueUNsYXNzR3JvdXBJZHNcbiAgICB2YWxpZGF0b3I6IENsYXNzVmFsaWRhdG9yXG59XG5cbi8vIEZhY3RvcnkgZnVuY3Rpb24gZW5zdXJlcyBjb25zaXN0ZW50IG9iamVjdCBzaGFwZXNcbmNvbnN0IGNyZWF0ZUNsYXNzVmFsaWRhdG9yT2JqZWN0ID0gKFxuICAgIGNsYXNzR3JvdXBJZDogQW55Q2xhc3NHcm91cElkcyxcbiAgICB2YWxpZGF0b3I6IENsYXNzVmFsaWRhdG9yLFxuKTogQ2xhc3NWYWxpZGF0b3JPYmplY3QgPT4gKHtcbiAgICBjbGFzc0dyb3VwSWQsXG4gICAgdmFsaWRhdG9yLFxufSlcblxuLy8gRmFjdG9yeSBlbnN1cmVzIGNvbnNpc3RlbnQgQ2xhc3NQYXJ0T2JqZWN0IHNoYXBlXG5jb25zdCBjcmVhdGVDbGFzc1BhcnRPYmplY3QgPSAoXG4gICAgbmV4dFBhcnQ6IE1hcDxzdHJpbmcsIENsYXNzUGFydE9iamVjdD4gPSBuZXcgTWFwKCksXG4gICAgdmFsaWRhdG9yczogQ2xhc3NWYWxpZGF0b3JPYmplY3RbXSB8IG51bGwgPSBudWxsLFxuICAgIGNsYXNzR3JvdXBJZD86IEFueUNsYXNzR3JvdXBJZHMsXG4pOiBDbGFzc1BhcnRPYmplY3QgPT4gKHtcbiAgICBuZXh0UGFydCxcbiAgICB2YWxpZGF0b3JzLFxuICAgIGNsYXNzR3JvdXBJZCxcbn0pXG5cbmNvbnN0IENMQVNTX1BBUlRfU0VQQVJBVE9SID0gJy0nXG5cbmNvbnN0IEVNUFRZX0NPTkZMSUNUUzogcmVhZG9ubHkgQW55Q2xhc3NHcm91cElkc1tdID0gW11cbi8vIEkgdXNlIHR3byBkb3RzIGhlcmUgYmVjYXVzZSBvbmUgZG90IGlzIHVzZWQgYXMgcHJlZml4IGZvciBjbGFzcyBncm91cHMgaW4gcGx1Z2luc1xuY29uc3QgQVJCSVRSQVJZX1BST1BFUlRZX1BSRUZJWCA9ICdhcmJpdHJhcnkuLidcblxuZXhwb3J0IGNvbnN0IGNyZWF0ZUNsYXNzR3JvdXBVdGlscyA9IChjb25maWc6IEFueUNvbmZpZykgPT4ge1xuICAgIGNvbnN0IGNsYXNzTWFwID0gY3JlYXRlQ2xhc3NNYXAoY29uZmlnKVxuICAgIGNvbnN0IHsgY29uZmxpY3RpbmdDbGFzc0dyb3VwcywgY29uZmxpY3RpbmdDbGFzc0dyb3VwTW9kaWZpZXJzIH0gPSBjb25maWdcblxuICAgIGNvbnN0IGdldENsYXNzR3JvdXBJZCA9IChjbGFzc05hbWU6IHN0cmluZykgPT4ge1xuICAgICAgICBpZiAoY2xhc3NOYW1lLnN0YXJ0c1dpdGgoJ1snKSAmJiBjbGFzc05hbWUuZW5kc1dpdGgoJ10nKSkge1xuICAgICAgICAgICAgcmV0dXJuIGdldEdyb3VwSWRGb3JBcmJpdHJhcnlQcm9wZXJ0eShjbGFzc05hbWUpXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBjbGFzc1BhcnRzID0gY2xhc3NOYW1lLnNwbGl0KENMQVNTX1BBUlRfU0VQQVJBVE9SKVxuICAgICAgICAvLyBDbGFzc2VzIGxpa2UgYC1pbnNldC0xYCBwcm9kdWNlIGFuIGVtcHR5IHN0cmluZyBhcyBmaXJzdCBjbGFzc1BhcnQuIFdlIGFzc3VtZSB0aGF0IGNsYXNzZXMgZm9yIG5lZ2F0aXZlIHZhbHVlcyBhcmUgdXNlZCBjb3JyZWN0bHkgYW5kIHNraXAgaXQuXG4gICAgICAgIGNvbnN0IHN0YXJ0SW5kZXggPSBjbGFzc1BhcnRzWzBdID09PSAnJyAmJiBjbGFzc1BhcnRzLmxlbmd0aCA+IDEgPyAxIDogMFxuICAgICAgICByZXR1cm4gZ2V0R3JvdXBSZWN1cnNpdmUoY2xhc3NQYXJ0cywgc3RhcnRJbmRleCwgY2xhc3NNYXApXG4gICAgfVxuXG4gICAgY29uc3QgZ2V0Q29uZmxpY3RpbmdDbGFzc0dyb3VwSWRzID0gKFxuICAgICAgICBjbGFzc0dyb3VwSWQ6IEFueUNsYXNzR3JvdXBJZHMsXG4gICAgICAgIGhhc1Bvc3RmaXhNb2RpZmllcjogYm9vbGVhbixcbiAgICApOiByZWFkb25seSBBbnlDbGFzc0dyb3VwSWRzW10gPT4ge1xuICAgICAgICBpZiAoaGFzUG9zdGZpeE1vZGlmaWVyKSB7XG4gICAgICAgICAgICBjb25zdCBtb2RpZmllckNvbmZsaWN0cyA9IGNvbmZsaWN0aW5nQ2xhc3NHcm91cE1vZGlmaWVyc1tjbGFzc0dyb3VwSWRdXG4gICAgICAgICAgICBjb25zdCBiYXNlQ29uZmxpY3RzID0gY29uZmxpY3RpbmdDbGFzc0dyb3Vwc1tjbGFzc0dyb3VwSWRdXG5cbiAgICAgICAgICAgIGlmIChtb2RpZmllckNvbmZsaWN0cykge1xuICAgICAgICAgICAgICAgIGlmIChiYXNlQ29uZmxpY3RzKSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIE1lcmdlIGJhc2UgY29uZmxpY3RzIHdpdGggbW9kaWZpZXIgY29uZmxpY3RzXG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBjb25jYXRBcnJheXMoYmFzZUNvbmZsaWN0cywgbW9kaWZpZXJDb25mbGljdHMpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIC8vIE9ubHkgbW9kaWZpZXIgY29uZmxpY3RzXG4gICAgICAgICAgICAgICAgcmV0dXJuIG1vZGlmaWVyQ29uZmxpY3RzXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBGYWxsIGJhY2sgdG8gd2l0aG91dCBwb3N0Zml4IGlmIG5vIG1vZGlmaWVyIGNvbmZsaWN0c1xuICAgICAgICAgICAgcmV0dXJuIGJhc2VDb25mbGljdHMgfHwgRU1QVFlfQ09ORkxJQ1RTXG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gY29uZmxpY3RpbmdDbGFzc0dyb3Vwc1tjbGFzc0dyb3VwSWRdIHx8IEVNUFRZX0NPTkZMSUNUU1xuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICAgIGdldENsYXNzR3JvdXBJZCxcbiAgICAgICAgZ2V0Q29uZmxpY3RpbmdDbGFzc0dyb3VwSWRzLFxuICAgIH1cbn1cblxuY29uc3QgZ2V0R3JvdXBSZWN1cnNpdmUgPSAoXG4gICAgY2xhc3NQYXJ0czogc3RyaW5nW10sXG4gICAgc3RhcnRJbmRleDogbnVtYmVyLFxuICAgIGNsYXNzUGFydE9iamVjdDogQ2xhc3NQYXJ0T2JqZWN0LFxuKTogQW55Q2xhc3NHcm91cElkcyB8IHVuZGVmaW5lZCA9PiB7XG4gICAgY29uc3QgY2xhc3NQYXRoc0xlbmd0aCA9IGNsYXNzUGFydHMubGVuZ3RoIC0gc3RhcnRJbmRleFxuICAgIGlmIChjbGFzc1BhdGhzTGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHJldHVybiBjbGFzc1BhcnRPYmplY3QuY2xhc3NHcm91cElkXG4gICAgfVxuXG4gICAgY29uc3QgY3VycmVudENsYXNzUGFydCA9IGNsYXNzUGFydHNbc3RhcnRJbmRleF0hXG4gICAgY29uc3QgbmV4dENsYXNzUGFydE9iamVjdCA9IGNsYXNzUGFydE9iamVjdC5uZXh0UGFydC5nZXQoY3VycmVudENsYXNzUGFydClcblxuICAgIGlmIChuZXh0Q2xhc3NQYXJ0T2JqZWN0KSB7XG4gICAgICAgIGNvbnN0IHJlc3VsdCA9IGdldEdyb3VwUmVjdXJzaXZlKGNsYXNzUGFydHMsIHN0YXJ0SW5kZXggKyAxLCBuZXh0Q2xhc3NQYXJ0T2JqZWN0KVxuICAgICAgICBpZiAocmVzdWx0KSByZXR1cm4gcmVzdWx0XG4gICAgfVxuXG4gICAgY29uc3QgdmFsaWRhdG9ycyA9IGNsYXNzUGFydE9iamVjdC52YWxpZGF0b3JzXG4gICAgaWYgKHZhbGlkYXRvcnMgPT09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZFxuICAgIH1cblxuICAgIC8vIEJ1aWxkIGNsYXNzUmVzdCBzdHJpbmcgZWZmaWNpZW50bHkgYnkgam9pbmluZyBmcm9tIHN0YXJ0SW5kZXggb253YXJkc1xuICAgIGNvbnN0IGNsYXNzUmVzdCA9XG4gICAgICAgIHN0YXJ0SW5kZXggPT09IDBcbiAgICAgICAgICAgID8gY2xhc3NQYXJ0cy5qb2luKENMQVNTX1BBUlRfU0VQQVJBVE9SKVxuICAgICAgICAgICAgOiBjbGFzc1BhcnRzLnNsaWNlKHN0YXJ0SW5kZXgpLmpvaW4oQ0xBU1NfUEFSVF9TRVBBUkFUT1IpXG4gICAgY29uc3QgdmFsaWRhdG9yc0xlbmd0aCA9IHZhbGlkYXRvcnMubGVuZ3RoXG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHZhbGlkYXRvcnNMZW5ndGg7IGkrKykge1xuICAgICAgICBjb25zdCB2YWxpZGF0b3JPYmogPSB2YWxpZGF0b3JzW2ldIVxuICAgICAgICBpZiAodmFsaWRhdG9yT2JqLnZhbGlkYXRvcihjbGFzc1Jlc3QpKSB7XG4gICAgICAgICAgICByZXR1cm4gdmFsaWRhdG9yT2JqLmNsYXNzR3JvdXBJZFxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHVuZGVmaW5lZFxufVxuXG4vKipcbiAqIEdldCB0aGUgY2xhc3MgZ3JvdXAgSUQgZm9yIGFuIGFyYml0cmFyeSBwcm9wZXJ0eS5cbiAqXG4gKiBAcGFyYW0gY2xhc3NOYW1lIC0gVGhlIGNsYXNzIG5hbWUgdG8gZ2V0IHRoZSBncm91cCBJRCBmb3IuIElzIGV4cGVjdGVkIHRvIGJlIHN0cmluZyBzdGFydGluZyB3aXRoIGBbYCBhbmQgZW5kaW5nIHdpdGggYF1gLlxuICovXG5jb25zdCBnZXRHcm91cElkRm9yQXJiaXRyYXJ5UHJvcGVydHkgPSAoY2xhc3NOYW1lOiBzdHJpbmcpOiBBbnlDbGFzc0dyb3VwSWRzIHwgdW5kZWZpbmVkID0+XG4gICAgY2xhc3NOYW1lLnNsaWNlKDEsIC0xKS5pbmRleE9mKCc6JykgPT09IC0xXG4gICAgICAgID8gdW5kZWZpbmVkXG4gICAgICAgIDogKCgpID0+IHtcbiAgICAgICAgICAgICAgY29uc3QgY29udGVudCA9IGNsYXNzTmFtZS5zbGljZSgxLCAtMSlcbiAgICAgICAgICAgICAgY29uc3QgY29sb25JbmRleCA9IGNvbnRlbnQuaW5kZXhPZignOicpXG4gICAgICAgICAgICAgIGNvbnN0IHByb3BlcnR5ID0gY29udGVudC5zbGljZSgwLCBjb2xvbkluZGV4KVxuICAgICAgICAgICAgICByZXR1cm4gcHJvcGVydHkgPyBBUkJJVFJBUllfUFJPUEVSVFlfUFJFRklYICsgcHJvcGVydHkgOiB1bmRlZmluZWRcbiAgICAgICAgICB9KSgpXG5cbi8qKlxuICogRXhwb3J0ZWQgZm9yIHRlc3Rpbmcgb25seVxuICovXG5leHBvcnQgY29uc3QgY3JlYXRlQ2xhc3NNYXAgPSAoY29uZmlnOiBDb25maWc8QW55Q2xhc3NHcm91cElkcywgQW55VGhlbWVHcm91cElkcz4pID0+IHtcbiAgICBjb25zdCB7IHRoZW1lLCBjbGFzc0dyb3VwcyB9ID0gY29uZmlnXG4gICAgcmV0dXJuIHByb2Nlc3NDbGFzc0dyb3VwcyhjbGFzc0dyb3VwcywgdGhlbWUpXG59XG5cbi8vIFNwbGl0IGludG8gc2VwYXJhdGUgZnVuY3Rpb25zIHRvIG1haW50YWluIG1vbm9tb3JwaGljIGNhbGwgc2l0ZXNcbmNvbnN0IHByb2Nlc3NDbGFzc0dyb3VwcyA9IChcbiAgICBjbGFzc0dyb3VwczogUmVjb3JkPEFueUNsYXNzR3JvdXBJZHMsIENsYXNzR3JvdXA8QW55VGhlbWVHcm91cElkcz4+LFxuICAgIHRoZW1lOiBUaGVtZU9iamVjdDxBbnlUaGVtZUdyb3VwSWRzPixcbik6IENsYXNzUGFydE9iamVjdCA9PiB7XG4gICAgY29uc3QgY2xhc3NNYXAgPSBjcmVhdGVDbGFzc1BhcnRPYmplY3QoKVxuXG4gICAgZm9yIChjb25zdCBjbGFzc0dyb3VwSWQgaW4gY2xhc3NHcm91cHMpIHtcbiAgICAgICAgY29uc3QgZ3JvdXAgPSBjbGFzc0dyb3Vwc1tjbGFzc0dyb3VwSWRdIVxuICAgICAgICBwcm9jZXNzQ2xhc3Nlc1JlY3Vyc2l2ZWx5KGdyb3VwLCBjbGFzc01hcCwgY2xhc3NHcm91cElkLCB0aGVtZSlcbiAgICB9XG5cbiAgICByZXR1cm4gY2xhc3NNYXBcbn1cblxuY29uc3QgcHJvY2Vzc0NsYXNzZXNSZWN1cnNpdmVseSA9IChcbiAgICBjbGFzc0dyb3VwOiBDbGFzc0dyb3VwPEFueVRoZW1lR3JvdXBJZHM+LFxuICAgIGNsYXNzUGFydE9iamVjdDogQ2xhc3NQYXJ0T2JqZWN0LFxuICAgIGNsYXNzR3JvdXBJZDogQW55Q2xhc3NHcm91cElkcyxcbiAgICB0aGVtZTogVGhlbWVPYmplY3Q8QW55VGhlbWVHcm91cElkcz4sXG4pID0+IHtcbiAgICBjb25zdCBsZW4gPSBjbGFzc0dyb3VwLmxlbmd0aFxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgICAgY29uc3QgY2xhc3NEZWZpbml0aW9uID0gY2xhc3NHcm91cFtpXSFcbiAgICAgICAgcHJvY2Vzc0NsYXNzRGVmaW5pdGlvbihjbGFzc0RlZmluaXRpb24sIGNsYXNzUGFydE9iamVjdCwgY2xhc3NHcm91cElkLCB0aGVtZSlcbiAgICB9XG59XG5cbi8vIFNwbGl0IGludG8gc2VwYXJhdGUgZnVuY3Rpb25zIGZvciBlYWNoIHR5cGUgdG8gbWFpbnRhaW4gbW9ub21vcnBoaWMgY2FsbCBzaXRlc1xuY29uc3QgcHJvY2Vzc0NsYXNzRGVmaW5pdGlvbiA9IChcbiAgICBjbGFzc0RlZmluaXRpb246IENsYXNzR3JvdXA8QW55VGhlbWVHcm91cElkcz5bbnVtYmVyXSxcbiAgICBjbGFzc1BhcnRPYmplY3Q6IENsYXNzUGFydE9iamVjdCxcbiAgICBjbGFzc0dyb3VwSWQ6IEFueUNsYXNzR3JvdXBJZHMsXG4gICAgdGhlbWU6IFRoZW1lT2JqZWN0PEFueVRoZW1lR3JvdXBJZHM+LFxuKSA9PiB7XG4gICAgaWYgKHR5cGVvZiBjbGFzc0RlZmluaXRpb24gPT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHByb2Nlc3NTdHJpbmdEZWZpbml0aW9uKGNsYXNzRGVmaW5pdGlvbiwgY2xhc3NQYXJ0T2JqZWN0LCBjbGFzc0dyb3VwSWQpXG4gICAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGlmICh0eXBlb2YgY2xhc3NEZWZpbml0aW9uID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHByb2Nlc3NGdW5jdGlvbkRlZmluaXRpb24oY2xhc3NEZWZpbml0aW9uLCBjbGFzc1BhcnRPYmplY3QsIGNsYXNzR3JvdXBJZCwgdGhlbWUpXG4gICAgICAgIHJldHVyblxuICAgIH1cblxuICAgIHByb2Nlc3NPYmplY3REZWZpbml0aW9uKFxuICAgICAgICBjbGFzc0RlZmluaXRpb24gYXMgUmVjb3JkPHN0cmluZywgQ2xhc3NHcm91cDxBbnlUaGVtZUdyb3VwSWRzPj4sXG4gICAgICAgIGNsYXNzUGFydE9iamVjdCxcbiAgICAgICAgY2xhc3NHcm91cElkLFxuICAgICAgICB0aGVtZSxcbiAgICApXG59XG5cbmNvbnN0IHByb2Nlc3NTdHJpbmdEZWZpbml0aW9uID0gKFxuICAgIGNsYXNzRGVmaW5pdGlvbjogc3RyaW5nLFxuICAgIGNsYXNzUGFydE9iamVjdDogQ2xhc3NQYXJ0T2JqZWN0LFxuICAgIGNsYXNzR3JvdXBJZDogQW55Q2xhc3NHcm91cElkcyxcbikgPT4ge1xuICAgIGNvbnN0IGNsYXNzUGFydE9iamVjdFRvRWRpdCA9XG4gICAgICAgIGNsYXNzRGVmaW5pdGlvbiA9PT0gJycgPyBjbGFzc1BhcnRPYmplY3QgOiBnZXRQYXJ0KGNsYXNzUGFydE9iamVjdCwgY2xhc3NEZWZpbml0aW9uKVxuICAgIGNsYXNzUGFydE9iamVjdFRvRWRpdC5jbGFzc0dyb3VwSWQgPSBjbGFzc0dyb3VwSWRcbn1cblxuY29uc3QgcHJvY2Vzc0Z1bmN0aW9uRGVmaW5pdGlvbiA9IChcbiAgICBjbGFzc0RlZmluaXRpb246IEZ1bmN0aW9uLFxuICAgIGNsYXNzUGFydE9iamVjdDogQ2xhc3NQYXJ0T2JqZWN0LFxuICAgIGNsYXNzR3JvdXBJZDogQW55Q2xhc3NHcm91cElkcyxcbiAgICB0aGVtZTogVGhlbWVPYmplY3Q8QW55VGhlbWVHcm91cElkcz4sXG4pID0+IHtcbiAgICBpZiAoaXNUaGVtZUdldHRlcihjbGFzc0RlZmluaXRpb24pKSB7XG4gICAgICAgIHByb2Nlc3NDbGFzc2VzUmVjdXJzaXZlbHkoY2xhc3NEZWZpbml0aW9uKHRoZW1lKSwgY2xhc3NQYXJ0T2JqZWN0LCBjbGFzc0dyb3VwSWQsIHRoZW1lKVxuICAgICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBpZiAoY2xhc3NQYXJ0T2JqZWN0LnZhbGlkYXRvcnMgPT09IG51bGwpIHtcbiAgICAgICAgY2xhc3NQYXJ0T2JqZWN0LnZhbGlkYXRvcnMgPSBbXVxuICAgIH1cbiAgICBjbGFzc1BhcnRPYmplY3QudmFsaWRhdG9ycy5wdXNoKFxuICAgICAgICBjcmVhdGVDbGFzc1ZhbGlkYXRvck9iamVjdChjbGFzc0dyb3VwSWQsIGNsYXNzRGVmaW5pdGlvbiBhcyBDbGFzc1ZhbGlkYXRvciksXG4gICAgKVxufVxuXG5jb25zdCBwcm9jZXNzT2JqZWN0RGVmaW5pdGlvbiA9IChcbiAgICBjbGFzc0RlZmluaXRpb246IFJlY29yZDxzdHJpbmcsIENsYXNzR3JvdXA8QW55VGhlbWVHcm91cElkcz4+LFxuICAgIGNsYXNzUGFydE9iamVjdDogQ2xhc3NQYXJ0T2JqZWN0LFxuICAgIGNsYXNzR3JvdXBJZDogQW55Q2xhc3NHcm91cElkcyxcbiAgICB0aGVtZTogVGhlbWVPYmplY3Q8QW55VGhlbWVHcm91cElkcz4sXG4pID0+IHtcbiAgICBjb25zdCBlbnRyaWVzID0gT2JqZWN0LmVudHJpZXMoY2xhc3NEZWZpbml0aW9uKVxuICAgIGNvbnN0IGxlbiA9IGVudHJpZXMubGVuZ3RoXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW47IGkrKykge1xuICAgICAgICBjb25zdCBba2V5LCB2YWx1ZV0gPSBlbnRyaWVzW2ldIVxuICAgICAgICBwcm9jZXNzQ2xhc3Nlc1JlY3Vyc2l2ZWx5KHZhbHVlLCBnZXRQYXJ0KGNsYXNzUGFydE9iamVjdCwga2V5KSwgY2xhc3NHcm91cElkLCB0aGVtZSlcbiAgICB9XG59XG5cbmNvbnN0IGdldFBhcnQgPSAoY2xhc3NQYXJ0T2JqZWN0OiBDbGFzc1BhcnRPYmplY3QsIHBhdGg6IHN0cmluZyk6IENsYXNzUGFydE9iamVjdCA9PiB7XG4gICAgbGV0IGN1cnJlbnQgPSBjbGFzc1BhcnRPYmplY3RcbiAgICBjb25zdCBwYXJ0cyA9IHBhdGguc3BsaXQoQ0xBU1NfUEFSVF9TRVBBUkFUT1IpXG4gICAgY29uc3QgbGVuID0gcGFydHMubGVuZ3RoXG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHBhcnQgPSBwYXJ0c1tpXSFcblxuICAgICAgICBsZXQgbmV4dCA9IGN1cnJlbnQubmV4dFBhcnQuZ2V0KHBhcnQpXG4gICAgICAgIGlmICghbmV4dCkge1xuICAgICAgICAgICAgbmV4dCA9IGNyZWF0ZUNsYXNzUGFydE9iamVjdCgpXG4gICAgICAgICAgICBjdXJyZW50Lm5leHRQYXJ0LnNldChwYXJ0LCBuZXh0KVxuICAgICAgICB9XG4gICAgICAgIGN1cnJlbnQgPSBuZXh0XG4gICAgfVxuXG4gICAgcmV0dXJuIGN1cnJlbnRcbn1cblxuLy8gVHlwZSBndWFyZCBtYWludGFpbnMgbW9ub21vcnBoaWMgY2hlY2tcbmNvbnN0IGlzVGhlbWVHZXR0ZXIgPSAoZnVuYzogRnVuY3Rpb24pOiBmdW5jIGlzIFRoZW1lR2V0dGVyID0+XG4gICAgJ2lzVGhlbWVHZXR0ZXInIGluIGZ1bmMgJiYgKGZ1bmMgYXMgVGhlbWVHZXR0ZXIpLmlzVGhlbWVHZXR0ZXIgPT09IHRydWVcbiIsICIvLyBFeHBvcnQgaXMgbmVlZGVkIGJlY2F1c2UgVHlwZVNjcmlwdCBjb21wbGFpbnMgYWJvdXQgYW4gZXJyb3Igb3RoZXJ3aXNlOlxuLy8gRXJyb3I6IFx1MjAyNi90YWlsd2luZC1tZXJnZS9zcmMvY29uZmlnLXV0aWxzLnRzKDgsMTcpOiBzZW1hbnRpYyBlcnJvciBUUzQwNTg6IFJldHVybiB0eXBlIG9mIGV4cG9ydGVkIGZ1bmN0aW9uIGhhcyBvciBpcyB1c2luZyBuYW1lICdMcnVDYWNoZScgZnJvbSBleHRlcm5hbCBtb2R1bGUgXCJcdTIwMjYvdGFpbHdpbmQtbWVyZ2Uvc3JjL2xydS1jYWNoZVwiIGJ1dCBjYW5ub3QgYmUgbmFtZWQuXG5leHBvcnQgaW50ZXJmYWNlIExydUNhY2hlPEtleSBleHRlbmRzIHN0cmluZywgVmFsdWU+IHtcbiAgICBnZXQoa2V5OiBLZXkpOiBWYWx1ZSB8IHVuZGVmaW5lZFxuICAgIHNldChrZXk6IEtleSwgdmFsdWU6IFZhbHVlKTogdm9pZFxufVxuXG4vLyBMUlUgY2FjaGUgaW1wbGVtZW50YXRpb24gdXNpbmcgcGxhaW4gb2JqZWN0cyBmb3Igc2ltcGxpY2l0eVxuZXhwb3J0IGNvbnN0IGNyZWF0ZUxydUNhY2hlID0gPEtleSBleHRlbmRzIHN0cmluZywgVmFsdWU+KFxuICAgIG1heENhY2hlU2l6ZTogbnVtYmVyLFxuKTogTHJ1Q2FjaGU8S2V5LCBWYWx1ZT4gPT4ge1xuICAgIGlmIChtYXhDYWNoZVNpemUgPCAxKSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICBnZXQ6ICgpID0+IHVuZGVmaW5lZCxcbiAgICAgICAgICAgIHNldDogKCkgPT4ge30sXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBsZXQgY2FjaGVTaXplID0gMFxuICAgIGxldCBjYWNoZTogUmVjb3JkPEtleSwgVmFsdWU+ID0gT2JqZWN0LmNyZWF0ZShudWxsKVxuICAgIGxldCBwcmV2aW91c0NhY2hlOiBSZWNvcmQ8S2V5LCBWYWx1ZT4gPSBPYmplY3QuY3JlYXRlKG51bGwpXG5cbiAgICBjb25zdCB1cGRhdGUgPSAoa2V5OiBLZXksIHZhbHVlOiBWYWx1ZSkgPT4ge1xuICAgICAgICBjYWNoZVtrZXldID0gdmFsdWVcbiAgICAgICAgY2FjaGVTaXplKytcblxuICAgICAgICBpZiAoY2FjaGVTaXplID4gbWF4Q2FjaGVTaXplKSB7XG4gICAgICAgICAgICBjYWNoZVNpemUgPSAwXG4gICAgICAgICAgICBwcmV2aW91c0NhY2hlID0gY2FjaGVcbiAgICAgICAgICAgIGNhY2hlID0gT2JqZWN0LmNyZWF0ZShudWxsKVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgICAgZ2V0KGtleSkge1xuICAgICAgICAgICAgbGV0IHZhbHVlID0gY2FjaGVba2V5XVxuXG4gICAgICAgICAgICBpZiAodmFsdWUgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgIHJldHVybiB2YWx1ZVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKCh2YWx1ZSA9IHByZXZpb3VzQ2FjaGVba2V5XSkgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgIHVwZGF0ZShrZXksIHZhbHVlKVxuICAgICAgICAgICAgICAgIHJldHVybiB2YWx1ZVxuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICBzZXQoa2V5LCB2YWx1ZSkge1xuICAgICAgICAgICAgaWYgKGtleSBpbiBjYWNoZSkge1xuICAgICAgICAgICAgICAgIGNhY2hlW2tleV0gPSB2YWx1ZVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB1cGRhdGUoa2V5LCB2YWx1ZSlcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICB9XG59XG4iLCAiaW1wb3J0IHsgQW55Q29uZmlnLCBQYXJzZWRDbGFzc05hbWUgfSBmcm9tICcuL3R5cGVzJ1xuXG5leHBvcnQgY29uc3QgSU1QT1JUQU5UX01PRElGSUVSID0gJyEnXG5cbmNvbnN0IE1PRElGSUVSX1NFUEFSQVRPUiA9ICc6J1xuY29uc3QgRU1QVFlfTU9ESUZJRVJTOiBzdHJpbmdbXSA9IFtdXG5cbi8vIFByZS1hbGxvY2F0ZWQgcmVzdWx0IG9iamVjdCBzaGFwZSBmb3IgY29uc2lzdGVuY3lcbmNvbnN0IGNyZWF0ZVJlc3VsdE9iamVjdCA9IChcbiAgICBtb2RpZmllcnM6IHN0cmluZ1tdLFxuICAgIGhhc0ltcG9ydGFudE1vZGlmaWVyOiBib29sZWFuLFxuICAgIGJhc2VDbGFzc05hbWU6IHN0cmluZyxcbiAgICBtYXliZVBvc3RmaXhNb2RpZmllclBvc2l0aW9uPzogbnVtYmVyLFxuICAgIGlzRXh0ZXJuYWw/OiBib29sZWFuLFxuKTogUGFyc2VkQ2xhc3NOYW1lID0+ICh7XG4gICAgbW9kaWZpZXJzLFxuICAgIGhhc0ltcG9ydGFudE1vZGlmaWVyLFxuICAgIGJhc2VDbGFzc05hbWUsXG4gICAgbWF5YmVQb3N0Zml4TW9kaWZpZXJQb3NpdGlvbixcbiAgICBpc0V4dGVybmFsLFxufSlcblxuZXhwb3J0IGNvbnN0IGNyZWF0ZVBhcnNlQ2xhc3NOYW1lID0gKGNvbmZpZzogQW55Q29uZmlnKSA9PiB7XG4gICAgY29uc3QgeyBwcmVmaXgsIGV4cGVyaW1lbnRhbFBhcnNlQ2xhc3NOYW1lIH0gPSBjb25maWdcblxuICAgIC8qKlxuICAgICAqIFBhcnNlIGNsYXNzIG5hbWUgaW50byBwYXJ0cy5cbiAgICAgKlxuICAgICAqIEluc3BpcmVkIGJ5IGBzcGxpdEF0VG9wTGV2ZWxPbmx5YCB1c2VkIGluIFRhaWx3aW5kIENTU1xuICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9ibG9iL3YzLjIuMi9zcmMvdXRpbC9zcGxpdEF0VG9wTGV2ZWxPbmx5LmpzXG4gICAgICovXG4gICAgbGV0IHBhcnNlQ2xhc3NOYW1lID0gKGNsYXNzTmFtZTogc3RyaW5nKTogUGFyc2VkQ2xhc3NOYW1lID0+IHtcbiAgICAgICAgLy8gVXNlIHNpbXBsZSBhcnJheSB3aXRoIHB1c2ggZm9yIGJldHRlciBwZXJmb3JtYW5jZVxuICAgICAgICBjb25zdCBtb2RpZmllcnM6IHN0cmluZ1tdID0gW11cblxuICAgICAgICBsZXQgYnJhY2tldERlcHRoID0gMFxuICAgICAgICBsZXQgcGFyZW5EZXB0aCA9IDBcbiAgICAgICAgbGV0IG1vZGlmaWVyU3RhcnQgPSAwXG4gICAgICAgIGxldCBwb3N0Zml4TW9kaWZpZXJQb3NpdGlvbjogbnVtYmVyIHwgdW5kZWZpbmVkXG5cbiAgICAgICAgY29uc3QgbGVuID0gY2xhc3NOYW1lLmxlbmd0aFxuICAgICAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgbGVuOyBpbmRleCsrKSB7XG4gICAgICAgICAgICBjb25zdCBjdXJyZW50Q2hhcmFjdGVyID0gY2xhc3NOYW1lW2luZGV4XSFcblxuICAgICAgICAgICAgaWYgKGJyYWNrZXREZXB0aCA9PT0gMCAmJiBwYXJlbkRlcHRoID09PSAwKSB7XG4gICAgICAgICAgICAgICAgaWYgKGN1cnJlbnRDaGFyYWN0ZXIgPT09IE1PRElGSUVSX1NFUEFSQVRPUikge1xuICAgICAgICAgICAgICAgICAgICBtb2RpZmllcnMucHVzaChjbGFzc05hbWUuc2xpY2UobW9kaWZpZXJTdGFydCwgaW5kZXgpKVxuICAgICAgICAgICAgICAgICAgICBtb2RpZmllclN0YXJ0ID0gaW5kZXggKyAxXG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKGN1cnJlbnRDaGFyYWN0ZXIgPT09ICcvJykge1xuICAgICAgICAgICAgICAgICAgICBwb3N0Zml4TW9kaWZpZXJQb3NpdGlvbiA9IGluZGV4XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoY3VycmVudENoYXJhY3RlciA9PT0gJ1snKSBicmFja2V0RGVwdGgrK1xuICAgICAgICAgICAgZWxzZSBpZiAoY3VycmVudENoYXJhY3RlciA9PT0gJ10nKSBicmFja2V0RGVwdGgtLVxuICAgICAgICAgICAgZWxzZSBpZiAoY3VycmVudENoYXJhY3RlciA9PT0gJygnKSBwYXJlbkRlcHRoKytcbiAgICAgICAgICAgIGVsc2UgaWYgKGN1cnJlbnRDaGFyYWN0ZXIgPT09ICcpJykgcGFyZW5EZXB0aC0tXG4gICAgICAgICAgICBlbHNlIGlmIChjdXJyZW50Q2hhcmFjdGVyID09PSAnXFxcXCcpIGluZGV4KytcbiAgICAgICAgICAgIGVsc2UgaWYgKGN1cnJlbnRDaGFyYWN0ZXIgPT09ICdcIicgfHwgY3VycmVudENoYXJhY3RlciA9PT0gXCInXCIpIHtcbiAgICAgICAgICAgICAgICAvLyBRdW90ZWQgZGVsaW1pdGVycyBkbyBub3QgYWZmZWN0IG5lc3Rpbmcgb3Igc2VwYXJhdGUgbW9kaWZpZXJzLlxuICAgICAgICAgICAgICAgIHdoaWxlICgrK2luZGV4IDwgbGVuKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHF1b3RlZENoYXJhY3RlciA9IGNsYXNzTmFtZVtpbmRleF1cbiAgICAgICAgICAgICAgICAgICAgaWYgKHF1b3RlZENoYXJhY3RlciA9PT0gJ1xcXFwnKSBpbmRleCsrXG4gICAgICAgICAgICAgICAgICAgIGVsc2UgaWYgKHF1b3RlZENoYXJhY3RlciA9PT0gY3VycmVudENoYXJhY3RlcikgYnJlYWtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBiYXNlQ2xhc3NOYW1lV2l0aEltcG9ydGFudE1vZGlmaWVyID1cbiAgICAgICAgICAgIG1vZGlmaWVycy5sZW5ndGggPT09IDAgPyBjbGFzc05hbWUgOiBjbGFzc05hbWUuc2xpY2UobW9kaWZpZXJTdGFydClcblxuICAgICAgICAvLyBJbmxpbmUgaW1wb3J0YW50IG1vZGlmaWVyIGNoZWNrXG4gICAgICAgIGxldCBiYXNlQ2xhc3NOYW1lID0gYmFzZUNsYXNzTmFtZVdpdGhJbXBvcnRhbnRNb2RpZmllclxuICAgICAgICBsZXQgaGFzSW1wb3J0YW50TW9kaWZpZXIgPSBmYWxzZVxuXG4gICAgICAgIGlmIChiYXNlQ2xhc3NOYW1lV2l0aEltcG9ydGFudE1vZGlmaWVyLmVuZHNXaXRoKElNUE9SVEFOVF9NT0RJRklFUikpIHtcbiAgICAgICAgICAgIGJhc2VDbGFzc05hbWUgPSBiYXNlQ2xhc3NOYW1lV2l0aEltcG9ydGFudE1vZGlmaWVyLnNsaWNlKDAsIC0xKVxuICAgICAgICAgICAgaGFzSW1wb3J0YW50TW9kaWZpZXIgPSB0cnVlXG4gICAgICAgIH0gZWxzZSBpZiAoXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluIFRhaWx3aW5kIENTUyB2MyB0aGUgaW1wb3J0YW50IG1vZGlmaWVyIHdhcyBhdCB0aGUgc3RhcnQgb2YgdGhlIGJhc2UgY2xhc3MgbmFtZS4gVGhpcyBpcyBzdGlsbCBzdXBwb3J0ZWQgZm9yIGxlZ2FjeSByZWFzb25zLlxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vZGNhc3RpbC90YWlsd2luZC1tZXJnZS9pc3N1ZXMvNTEzI2lzc3VlY29tbWVudC0yNjE0MDI5ODY0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGJhc2VDbGFzc05hbWVXaXRoSW1wb3J0YW50TW9kaWZpZXIuc3RhcnRzV2l0aChJTVBPUlRBTlRfTU9ESUZJRVIpXG4gICAgICAgICkge1xuICAgICAgICAgICAgYmFzZUNsYXNzTmFtZSA9IGJhc2VDbGFzc05hbWVXaXRoSW1wb3J0YW50TW9kaWZpZXIuc2xpY2UoMSlcbiAgICAgICAgICAgIGhhc0ltcG9ydGFudE1vZGlmaWVyID0gdHJ1ZVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gYG1heWJlUG9zdGZpeE1vZGlmaWVyUG9zaXRpb25gIGlzIHJlbGF0aXZlIHRvIGBiYXNlQ2xhc3NOYW1lYCwgc28gaXQgbXVzdCBiZSBzaGlmdGVkIGJ5XG4gICAgICAgIC8vIGhvd2V2ZXIgbXVjaCB0aGUgaW1wb3J0YW50IG1vZGlmaWVyIHNob3J0ZW5lZCB0aGUgbmFtZS4gQSBsZWFkaW5nIGAhYCBpcyByZW1vdmVkIGZyb21cbiAgICAgICAgLy8gdGhlIGZyb250LCB3aGljaCBtb3ZlcyBldmVyeSBmb2xsb3dpbmcgaW5kZXggZG93biBieSBvbmU7IHRoZSBwb3NpdGlvbiB3YXMgbWVhc3VyZWRcbiAgICAgICAgLy8gYWdhaW5zdCBgYmFzZUNsYXNzTmFtZVdpdGhJbXBvcnRhbnRNb2RpZmllcmAsIHNvIHdpdGhvdXQgdGhpcyBjb3JyZWN0aW9uIGAhdGV4dC1sZy83YFxuICAgICAgICAvLyByZXBvcnRzIDggaW5zdGVhZCBvZiA3IGFuZCBjb25zdW1lcnMgc2xpY2UgYFwidGV4dC1sZy9cImAsIG1hdGNoaW5nIG5vIGNsYXNzIGdyb3VwLlxuICAgICAgICBjb25zdCBpbXBvcnRhbnRNb2RpZmllck9mZnNldCA9XG4gICAgICAgICAgICBoYXNJbXBvcnRhbnRNb2RpZmllciAmJlxuICAgICAgICAgICAgYmFzZUNsYXNzTmFtZVdpdGhJbXBvcnRhbnRNb2RpZmllci5zdGFydHNXaXRoKElNUE9SVEFOVF9NT0RJRklFUilcbiAgICAgICAgICAgICAgICA/IElNUE9SVEFOVF9NT0RJRklFUi5sZW5ndGhcbiAgICAgICAgICAgICAgICA6IDBcblxuICAgICAgICBjb25zdCBtYXliZVBvc3RmaXhNb2RpZmllclBvc2l0aW9uID1cbiAgICAgICAgICAgIHBvc3RmaXhNb2RpZmllclBvc2l0aW9uICYmIHBvc3RmaXhNb2RpZmllclBvc2l0aW9uID4gbW9kaWZpZXJTdGFydFxuICAgICAgICAgICAgICAgID8gcG9zdGZpeE1vZGlmaWVyUG9zaXRpb24gLSBtb2RpZmllclN0YXJ0IC0gaW1wb3J0YW50TW9kaWZpZXJPZmZzZXRcbiAgICAgICAgICAgICAgICA6IHVuZGVmaW5lZFxuXG4gICAgICAgIHJldHVybiBjcmVhdGVSZXN1bHRPYmplY3QoXG4gICAgICAgICAgICBtb2RpZmllcnMsXG4gICAgICAgICAgICBoYXNJbXBvcnRhbnRNb2RpZmllcixcbiAgICAgICAgICAgIGJhc2VDbGFzc05hbWUsXG4gICAgICAgICAgICBtYXliZVBvc3RmaXhNb2RpZmllclBvc2l0aW9uLFxuICAgICAgICApXG4gICAgfVxuXG4gICAgaWYgKHByZWZpeCkge1xuICAgICAgICBjb25zdCBmdWxsUHJlZml4ID0gcHJlZml4ICsgTU9ESUZJRVJfU0VQQVJBVE9SXG4gICAgICAgIGNvbnN0IHBhcnNlQ2xhc3NOYW1lT3JpZ2luYWwgPSBwYXJzZUNsYXNzTmFtZVxuICAgICAgICBwYXJzZUNsYXNzTmFtZSA9IChjbGFzc05hbWU6IHN0cmluZykgPT5cbiAgICAgICAgICAgIGNsYXNzTmFtZS5zdGFydHNXaXRoKGZ1bGxQcmVmaXgpXG4gICAgICAgICAgICAgICAgPyBwYXJzZUNsYXNzTmFtZU9yaWdpbmFsKGNsYXNzTmFtZS5zbGljZShmdWxsUHJlZml4Lmxlbmd0aCkpXG4gICAgICAgICAgICAgICAgOiBjcmVhdGVSZXN1bHRPYmplY3QoRU1QVFlfTU9ESUZJRVJTLCBmYWxzZSwgY2xhc3NOYW1lLCB1bmRlZmluZWQsIHRydWUpXG4gICAgfVxuXG4gICAgaWYgKGV4cGVyaW1lbnRhbFBhcnNlQ2xhc3NOYW1lKSB7XG4gICAgICAgIGNvbnN0IHBhcnNlQ2xhc3NOYW1lT3JpZ2luYWwgPSBwYXJzZUNsYXNzTmFtZVxuICAgICAgICBwYXJzZUNsYXNzTmFtZSA9IChjbGFzc05hbWU6IHN0cmluZykgPT5cbiAgICAgICAgICAgIGV4cGVyaW1lbnRhbFBhcnNlQ2xhc3NOYW1lKHsgY2xhc3NOYW1lLCBwYXJzZUNsYXNzTmFtZTogcGFyc2VDbGFzc05hbWVPcmlnaW5hbCB9KVxuICAgIH1cblxuICAgIHJldHVybiBwYXJzZUNsYXNzTmFtZVxufVxuIiwgImltcG9ydCB7IEFueUNvbmZpZyB9IGZyb20gJy4vdHlwZXMnXG5cbi8qKlxuICogU29ydHMgbW9kaWZpZXJzIGFjY29yZGluZyB0byBmb2xsb3dpbmcgc2NoZW1hOlxuICogLSBQcmVkZWZpbmVkIG1vZGlmaWVycyBhcmUgc29ydGVkIGFscGhhYmV0aWNhbGx5XG4gKiAtIFdoZW4gYW4gYXJiaXRyYXJ5IHZhcmlhbnQgYXBwZWFycywgaXQgbXVzdCBiZSBwcmVzZXJ2ZWQgd2hpY2ggbW9kaWZpZXJzIGFyZSBiZWZvcmUgYW5kIGFmdGVyIGl0XG4gKi9cbmV4cG9ydCBjb25zdCBjcmVhdGVTb3J0TW9kaWZpZXJzID0gKGNvbmZpZzogQW55Q29uZmlnKSA9PiB7XG4gICAgLy8gUHJlLWNvbXB1dGUgd2VpZ2h0cyBmb3IgYWxsIGtub3duIG1vZGlmaWVycyBmb3IgTygxKSBjb21wYXJpc29uXG4gICAgY29uc3QgbW9kaWZpZXJXZWlnaHRzID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKVxuXG4gICAgLy8gQXNzaWduIHdlaWdodHMgdG8gc2Vuc2l0aXZlIG1vZGlmaWVycyAoaGlnaGVzdCBwcmlvcml0eSwgYnV0IHByZXNlcnZlIG9yZGVyKVxuICAgIGNvbmZpZy5vcmRlclNlbnNpdGl2ZU1vZGlmaWVycy5mb3JFYWNoKChtb2QsIGluZGV4KSA9PiB7XG4gICAgICAgIG1vZGlmaWVyV2VpZ2h0cy5zZXQobW9kLCAxMDAwMDAwICsgaW5kZXgpIC8vIEhpZ2ggd2VpZ2h0cyBmb3Igc2Vuc2l0aXZlIG1vZHNcbiAgICB9KVxuXG4gICAgcmV0dXJuIChtb2RpZmllcnM6IHJlYWRvbmx5IHN0cmluZ1tdKTogc3RyaW5nW10gPT4ge1xuICAgICAgICBjb25zdCByZXN1bHQ6IHN0cmluZ1tdID0gW11cbiAgICAgICAgbGV0IGN1cnJlbnRTZWdtZW50OiBzdHJpbmdbXSA9IFtdXG5cbiAgICAgICAgLy8gUHJvY2VzcyBtb2RpZmllcnMgaW4gb25lIHBhc3NcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBtb2RpZmllcnMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGNvbnN0IG1vZGlmaWVyID0gbW9kaWZpZXJzW2ldIVxuXG4gICAgICAgICAgICAvLyBDaGVjayBpZiBtb2RpZmllciBpcyBzZW5zaXRpdmUgKHN0YXJ0cyB3aXRoICdbJyBvciBpbiBvcmRlclNlbnNpdGl2ZU1vZGlmaWVycylcbiAgICAgICAgICAgIGNvbnN0IGlzQXJiaXRyYXJ5ID0gbW9kaWZpZXJbMF0gPT09ICdbJ1xuICAgICAgICAgICAgY29uc3QgaXNPcmRlclNlbnNpdGl2ZSA9IG1vZGlmaWVyV2VpZ2h0cy5oYXMobW9kaWZpZXIpXG5cbiAgICAgICAgICAgIGlmIChpc0FyYml0cmFyeSB8fCBpc09yZGVyU2Vuc2l0aXZlKSB7XG4gICAgICAgICAgICAgICAgLy8gU29ydCBhbmQgZmx1c2ggY3VycmVudCBzZWdtZW50IGFscGhhYmV0aWNhbGx5XG4gICAgICAgICAgICAgICAgaWYgKGN1cnJlbnRTZWdtZW50Lmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgICAgICAgY3VycmVudFNlZ21lbnQuc29ydCgpXG4gICAgICAgICAgICAgICAgICAgIHJlc3VsdC5wdXNoKC4uLmN1cnJlbnRTZWdtZW50KVxuICAgICAgICAgICAgICAgICAgICBjdXJyZW50U2VnbWVudCA9IFtdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHJlc3VsdC5wdXNoKG1vZGlmaWVyKVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAvLyBSZWd1bGFyIG1vZGlmaWVyIC0gYWRkIHRvIGN1cnJlbnQgc2VnbWVudCBmb3IgYmF0Y2ggc29ydGluZ1xuICAgICAgICAgICAgICAgIGN1cnJlbnRTZWdtZW50LnB1c2gobW9kaWZpZXIpXG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTb3J0IGFuZCBhZGQgYW55IHJlbWFpbmluZyBzZWdtZW50IGl0ZW1zXG4gICAgICAgIGlmIChjdXJyZW50U2VnbWVudC5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICBjdXJyZW50U2VnbWVudC5zb3J0KClcbiAgICAgICAgICAgIHJlc3VsdC5wdXNoKC4uLmN1cnJlbnRTZWdtZW50KVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHJlc3VsdFxuICAgIH1cbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVDbGFzc0dyb3VwVXRpbHMgfSBmcm9tICcuL2NsYXNzLWdyb3VwLXV0aWxzJ1xuaW1wb3J0IHsgY3JlYXRlTHJ1Q2FjaGUgfSBmcm9tICcuL2xydS1jYWNoZSdcbmltcG9ydCB7IGNyZWF0ZVBhcnNlQ2xhc3NOYW1lIH0gZnJvbSAnLi9wYXJzZS1jbGFzcy1uYW1lJ1xuaW1wb3J0IHsgY3JlYXRlU29ydE1vZGlmaWVycyB9IGZyb20gJy4vc29ydC1tb2RpZmllcnMnXG5pbXBvcnQgeyBBbnlDbGFzc0dyb3VwSWRzLCBBbnlDb25maWcgfSBmcm9tICcuL3R5cGVzJ1xuXG5leHBvcnQgdHlwZSBDb25maWdVdGlscyA9IFJldHVyblR5cGU8dHlwZW9mIGNyZWF0ZUNvbmZpZ1V0aWxzPlxuXG5leHBvcnQgY29uc3QgY3JlYXRlQ29uZmlnVXRpbHMgPSAoY29uZmlnOiBBbnlDb25maWcpID0+ICh7XG4gICAgY2FjaGU6IGNyZWF0ZUxydUNhY2hlPHN0cmluZywgc3RyaW5nPihjb25maWcuY2FjaGVTaXplKSxcbiAgICBwYXJzZUNsYXNzTmFtZTogY3JlYXRlUGFyc2VDbGFzc05hbWUoY29uZmlnKSxcbiAgICBzb3J0TW9kaWZpZXJzOiBjcmVhdGVTb3J0TW9kaWZpZXJzKGNvbmZpZyksXG4gICAgcG9zdGZpeExvb2t1cENsYXNzR3JvdXBJZHM6IGNyZWF0ZVBvc3RmaXhMb29rdXBDbGFzc0dyb3VwSWRzKGNvbmZpZyksXG4gICAgLi4uY3JlYXRlQ2xhc3NHcm91cFV0aWxzKGNvbmZpZyksXG59KVxuXG5jb25zdCBjcmVhdGVQb3N0Zml4TG9va3VwQ2xhc3NHcm91cElkcyA9IChjb25maWc6IEFueUNvbmZpZykgPT4ge1xuICAgIGNvbnN0IGxvb2t1cDogUGFydGlhbDxSZWNvcmQ8QW55Q2xhc3NHcm91cElkcywgdHJ1ZT4+ID0gT2JqZWN0LmNyZWF0ZShudWxsKVxuICAgIGNvbnN0IGNsYXNzR3JvdXBJZHMgPSBjb25maWcucG9zdGZpeExvb2t1cENsYXNzR3JvdXBzXG5cbiAgICBpZiAoY2xhc3NHcm91cElkcykge1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNsYXNzR3JvdXBJZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGxvb2t1cFtjbGFzc0dyb3VwSWRzW2ldIV0gPSB0cnVlXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gbG9va3VwXG59XG4iLCAiaW1wb3J0IHsgQ29uZmlnVXRpbHMgfSBmcm9tICcuL2NvbmZpZy11dGlscydcbmltcG9ydCB7IElNUE9SVEFOVF9NT0RJRklFUiB9IGZyb20gJy4vcGFyc2UtY2xhc3MtbmFtZSdcblxuY29uc3QgU1BMSVRfQ0xBU1NFU19SRUdFWCA9IC9cXHMrL1xuXG5leHBvcnQgY29uc3QgbWVyZ2VDbGFzc0xpc3QgPSAoY2xhc3NMaXN0OiBzdHJpbmcsIGNvbmZpZ1V0aWxzOiBDb25maWdVdGlscykgPT4ge1xuICAgIGNvbnN0IHtcbiAgICAgICAgcGFyc2VDbGFzc05hbWUsXG4gICAgICAgIGdldENsYXNzR3JvdXBJZCxcbiAgICAgICAgZ2V0Q29uZmxpY3RpbmdDbGFzc0dyb3VwSWRzLFxuICAgICAgICBzb3J0TW9kaWZpZXJzLFxuICAgICAgICBwb3N0Zml4TG9va3VwQ2xhc3NHcm91cElkcyxcbiAgICB9ID0gY29uZmlnVXRpbHNcblxuICAgIC8qKlxuICAgICAqIFNldCBvZiBjbGFzc0dyb3VwSWRzIGluIGZvbGxvd2luZyBmb3JtYXQ6XG4gICAgICogYHtpbXBvcnRhbnRNb2RpZmllcn17dmFyaWFudE1vZGlmaWVyc317Y2xhc3NHcm91cElkfWBcbiAgICAgKiBAZXhhbXBsZSAnZmxvYXQnXG4gICAgICogQGV4YW1wbGUgJ2hvdmVyOmZvY3VzOmJnLWNvbG9yJ1xuICAgICAqIEBleGFtcGxlICdtZDohcHInXG4gICAgICovXG4gICAgY29uc3QgY2xhc3NHcm91cHNJbkNvbmZsaWN0OiBzdHJpbmdbXSA9IFtdXG4gICAgY29uc3QgY2xhc3NOYW1lcyA9IGNsYXNzTGlzdC50cmltKCkuc3BsaXQoU1BMSVRfQ0xBU1NFU19SRUdFWClcblxuICAgIGxldCByZXN1bHQgPSAnJ1xuXG4gICAgZm9yIChsZXQgaW5kZXggPSBjbGFzc05hbWVzLmxlbmd0aCAtIDE7IGluZGV4ID49IDA7IGluZGV4IC09IDEpIHtcbiAgICAgICAgY29uc3Qgb3JpZ2luYWxDbGFzc05hbWUgPSBjbGFzc05hbWVzW2luZGV4XSFcblxuICAgICAgICBjb25zdCB7XG4gICAgICAgICAgICBpc0V4dGVybmFsLFxuICAgICAgICAgICAgbW9kaWZpZXJzLFxuICAgICAgICAgICAgaGFzSW1wb3J0YW50TW9kaWZpZXIsXG4gICAgICAgICAgICBiYXNlQ2xhc3NOYW1lLFxuICAgICAgICAgICAgbWF5YmVQb3N0Zml4TW9kaWZpZXJQb3NpdGlvbixcbiAgICAgICAgfSA9IHBhcnNlQ2xhc3NOYW1lKG9yaWdpbmFsQ2xhc3NOYW1lKVxuXG4gICAgICAgIGlmIChpc0V4dGVybmFsKSB7XG4gICAgICAgICAgICByZXN1bHQgPSBvcmlnaW5hbENsYXNzTmFtZSArIChyZXN1bHQubGVuZ3RoID4gMCA/ICcgJyArIHJlc3VsdCA6IHJlc3VsdClcbiAgICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBsZXQgaGFzUG9zdGZpeE1vZGlmaWVyID0gISFtYXliZVBvc3RmaXhNb2RpZmllclBvc2l0aW9uXG4gICAgICAgIGxldCBjbGFzc0dyb3VwSWQ6IFJldHVyblR5cGU8dHlwZW9mIGdldENsYXNzR3JvdXBJZD5cblxuICAgICAgICBpZiAoaGFzUG9zdGZpeE1vZGlmaWVyKSB7XG4gICAgICAgICAgICBjb25zdCBiYXNlQ2xhc3NOYW1lV2l0aG91dFBvc3RmaXggPSBiYXNlQ2xhc3NOYW1lLnN1YnN0cmluZyhcbiAgICAgICAgICAgICAgICAwLFxuICAgICAgICAgICAgICAgIG1heWJlUG9zdGZpeE1vZGlmaWVyUG9zaXRpb24sXG4gICAgICAgICAgICApXG4gICAgICAgICAgICBjbGFzc0dyb3VwSWQgPSBnZXRDbGFzc0dyb3VwSWQoYmFzZUNsYXNzTmFtZVdpdGhvdXRQb3N0Zml4KVxuXG4gICAgICAgICAgICBjb25zdCBjbGFzc0dyb3VwSWRXaXRoUG9zdGZpeCA9XG4gICAgICAgICAgICAgICAgY2xhc3NHcm91cElkICYmIHBvc3RmaXhMb29rdXBDbGFzc0dyb3VwSWRzW2NsYXNzR3JvdXBJZF1cbiAgICAgICAgICAgICAgICAgICAgPyBnZXRDbGFzc0dyb3VwSWQoYmFzZUNsYXNzTmFtZSlcbiAgICAgICAgICAgICAgICAgICAgOiB1bmRlZmluZWRcbiAgICAgICAgICAgIGlmIChjbGFzc0dyb3VwSWRXaXRoUG9zdGZpeCAmJiBjbGFzc0dyb3VwSWRXaXRoUG9zdGZpeCAhPT0gY2xhc3NHcm91cElkKSB7XG4gICAgICAgICAgICAgICAgY2xhc3NHcm91cElkID0gY2xhc3NHcm91cElkV2l0aFBvc3RmaXhcbiAgICAgICAgICAgICAgICBoYXNQb3N0Zml4TW9kaWZpZXIgPSBmYWxzZVxuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY2xhc3NHcm91cElkID0gZ2V0Q2xhc3NHcm91cElkKGJhc2VDbGFzc05hbWUpXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWNsYXNzR3JvdXBJZCkge1xuICAgICAgICAgICAgaWYgKCFoYXNQb3N0Zml4TW9kaWZpZXIpIHtcbiAgICAgICAgICAgICAgICAvLyBOb3QgYSBUYWlsd2luZCBjbGFzc1xuICAgICAgICAgICAgICAgIHJlc3VsdCA9IG9yaWdpbmFsQ2xhc3NOYW1lICsgKHJlc3VsdC5sZW5ndGggPiAwID8gJyAnICsgcmVzdWx0IDogcmVzdWx0KVxuICAgICAgICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNsYXNzR3JvdXBJZCA9IGdldENsYXNzR3JvdXBJZChiYXNlQ2xhc3NOYW1lKVxuXG4gICAgICAgICAgICBpZiAoIWNsYXNzR3JvdXBJZCkge1xuICAgICAgICAgICAgICAgIC8vIE5vdCBhIFRhaWx3aW5kIGNsYXNzXG4gICAgICAgICAgICAgICAgcmVzdWx0ID0gb3JpZ2luYWxDbGFzc05hbWUgKyAocmVzdWx0Lmxlbmd0aCA+IDAgPyAnICcgKyByZXN1bHQgOiByZXN1bHQpXG4gICAgICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaGFzUG9zdGZpeE1vZGlmaWVyID0gZmFsc2VcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEZhc3QgcGF0aDogc2tpcCBzb3J0aW5nIGZvciBlbXB0eSBvciBzaW5nbGUgbW9kaWZpZXJcbiAgICAgICAgY29uc3QgdmFyaWFudE1vZGlmaWVyID1cbiAgICAgICAgICAgIG1vZGlmaWVycy5sZW5ndGggPT09IDBcbiAgICAgICAgICAgICAgICA/ICcnXG4gICAgICAgICAgICAgICAgOiBtb2RpZmllcnMubGVuZ3RoID09PSAxXG4gICAgICAgICAgICAgICAgICA/IG1vZGlmaWVyc1swXSFcbiAgICAgICAgICAgICAgICAgIDogc29ydE1vZGlmaWVycyhtb2RpZmllcnMpLmpvaW4oJzonKVxuXG4gICAgICAgIGNvbnN0IG1vZGlmaWVySWQgPSBoYXNJbXBvcnRhbnRNb2RpZmllclxuICAgICAgICAgICAgPyB2YXJpYW50TW9kaWZpZXIgKyBJTVBPUlRBTlRfTU9ESUZJRVJcbiAgICAgICAgICAgIDogdmFyaWFudE1vZGlmaWVyXG5cbiAgICAgICAgY29uc3QgY2xhc3NJZCA9IG1vZGlmaWVySWQgKyBjbGFzc0dyb3VwSWRcblxuICAgICAgICBpZiAoY2xhc3NHcm91cHNJbkNvbmZsaWN0LmluZGV4T2YoY2xhc3NJZCkgPiAtMSkge1xuICAgICAgICAgICAgLy8gVGFpbHdpbmQgY2xhc3Mgb21pdHRlZCBkdWUgdG8gY29uZmxpY3RcbiAgICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBjbGFzc0dyb3Vwc0luQ29uZmxpY3QucHVzaChjbGFzc0lkKVxuXG4gICAgICAgIGNvbnN0IGNvbmZsaWN0R3JvdXBzID0gZ2V0Q29uZmxpY3RpbmdDbGFzc0dyb3VwSWRzKGNsYXNzR3JvdXBJZCwgaGFzUG9zdGZpeE1vZGlmaWVyKVxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvbmZsaWN0R3JvdXBzLmxlbmd0aDsgKytpKSB7XG4gICAgICAgICAgICBjb25zdCBncm91cCA9IGNvbmZsaWN0R3JvdXBzW2ldIVxuICAgICAgICAgICAgY2xhc3NHcm91cHNJbkNvbmZsaWN0LnB1c2gobW9kaWZpZXJJZCArIGdyb3VwKVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gVGFpbHdpbmQgY2xhc3Mgbm90IGluIGNvbmZsaWN0XG4gICAgICAgIHJlc3VsdCA9IG9yaWdpbmFsQ2xhc3NOYW1lICsgKHJlc3VsdC5sZW5ndGggPiAwID8gJyAnICsgcmVzdWx0IDogcmVzdWx0KVxuICAgIH1cblxuICAgIHJldHVybiByZXN1bHRcbn1cbiIsICIvKipcbiAqIFRoZSBjb2RlIGluIHRoaXMgZmlsZSBpcyBjb3BpZWQgZnJvbSBodHRwczovL2dpdGh1Yi5jb20vbHVrZWVkL2Nsc3ggYW5kIG1vZGlmaWVkIHRvIHN1aXQgdGhlIG5lZWRzIG9mIHRhaWx3aW5kLW1lcmdlIGJldHRlci5cbiAqXG4gKiBTcGVjaWZpY2FsbHk6XG4gKiAtIFJ1bnRpbWUgY29kZSBmcm9tIGh0dHBzOi8vZ2l0aHViLmNvbS9sdWtlZWQvY2xzeC9ibG9iL3YxLjIuMS9zcmMvaW5kZXguanNcbiAqIC0gVHlwZVNjcmlwdCB0eXBlcyBmcm9tIGh0dHBzOi8vZ2l0aHViLmNvbS9sdWtlZWQvY2xzeC9ibG9iL3YxLjIuMS9jbHN4LmQudHNcbiAqXG4gKiBPcmlnaW5hbCBjb2RlIGhhcyBNSVQgbGljZW5zZTogQ29weXJpZ2h0IChjKSBMdWtlIEVkd2FyZHMgPGx1a2UuZWR3YXJkczA1QGdtYWlsLmNvbT4gKGx1a2VlZC5jb20pXG4gKi9cblxuZXhwb3J0IHR5cGUgQ2xhc3NOYW1lVmFsdWUgPSBDbGFzc05hbWVBcnJheSB8IHN0cmluZyB8IG51bGwgfCB1bmRlZmluZWQgfCAwIHwgMG4gfCBmYWxzZVxudHlwZSBDbGFzc05hbWVBcnJheSA9IHJlYWRvbmx5IENsYXNzTmFtZVZhbHVlW11cblxuZXhwb3J0IGNvbnN0IHR3Sm9pbiA9ICguLi5jbGFzc0xpc3RzOiBDbGFzc05hbWVWYWx1ZVtdKTogc3RyaW5nID0+IHtcbiAgICBsZXQgaW5kZXggPSAwXG4gICAgbGV0IGFyZ3VtZW50OiBDbGFzc05hbWVWYWx1ZVxuICAgIGxldCByZXNvbHZlZFZhbHVlOiBzdHJpbmdcbiAgICBsZXQgc3RyaW5nID0gJydcblxuICAgIHdoaWxlIChpbmRleCA8IGNsYXNzTGlzdHMubGVuZ3RoKSB7XG4gICAgICAgIGlmICgoYXJndW1lbnQgPSBjbGFzc0xpc3RzW2luZGV4KytdKSkge1xuICAgICAgICAgICAgaWYgKChyZXNvbHZlZFZhbHVlID0gdG9WYWx1ZShhcmd1bWVudCkpKSB7XG4gICAgICAgICAgICAgICAgc3RyaW5nICYmIChzdHJpbmcgKz0gJyAnKVxuICAgICAgICAgICAgICAgIHN0cmluZyArPSByZXNvbHZlZFZhbHVlXG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHN0cmluZ1xufVxuXG5jb25zdCB0b1ZhbHVlID0gKG1peDogQ2xhc3NOYW1lQXJyYXkgfCBzdHJpbmcpOiBzdHJpbmcgPT4ge1xuICAgIC8vIEZhc3QgcGF0aCBmb3Igc3RyaW5nc1xuICAgIGlmICh0eXBlb2YgbWl4ID09PSAnc3RyaW5nJykge1xuICAgICAgICByZXR1cm4gbWl4XG4gICAgfVxuXG4gICAgbGV0IHJlc29sdmVkVmFsdWU6IHN0cmluZ1xuICAgIGxldCBzdHJpbmcgPSAnJ1xuXG4gICAgZm9yIChsZXQgayA9IDA7IGsgPCBtaXgubGVuZ3RoOyBrKyspIHtcbiAgICAgICAgaWYgKG1peFtrXSkge1xuICAgICAgICAgICAgaWYgKChyZXNvbHZlZFZhbHVlID0gdG9WYWx1ZShtaXhba10gYXMgQ2xhc3NOYW1lQXJyYXkgfCBzdHJpbmcpKSkge1xuICAgICAgICAgICAgICAgIHN0cmluZyAmJiAoc3RyaW5nICs9ICcgJylcbiAgICAgICAgICAgICAgICBzdHJpbmcgKz0gcmVzb2x2ZWRWYWx1ZVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHN0cmluZ1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUNvbmZpZ1V0aWxzIH0gZnJvbSAnLi9jb25maWctdXRpbHMnXG5pbXBvcnQgeyBtZXJnZUNsYXNzTGlzdCB9IGZyb20gJy4vbWVyZ2UtY2xhc3NsaXN0J1xuaW1wb3J0IHsgQ2xhc3NOYW1lVmFsdWUsIHR3Sm9pbiB9IGZyb20gJy4vdHctam9pbidcbmltcG9ydCB7IEFueUNvbmZpZyB9IGZyb20gJy4vdHlwZXMnXG5cbnR5cGUgQ3JlYXRlQ29uZmlnRmlyc3QgPSAoKSA9PiBBbnlDb25maWdcbnR5cGUgQ3JlYXRlQ29uZmlnU3Vic2VxdWVudCA9IChjb25maWc6IEFueUNvbmZpZykgPT4gQW55Q29uZmlnXG50eXBlIFRhaWx3aW5kTWVyZ2UgPSAoLi4uY2xhc3NMaXN0czogQ2xhc3NOYW1lVmFsdWVbXSkgPT4gc3RyaW5nXG50eXBlIENvbmZpZ1V0aWxzID0gUmV0dXJuVHlwZTx0eXBlb2YgY3JlYXRlQ29uZmlnVXRpbHM+XG5cbmV4cG9ydCBjb25zdCBjcmVhdGVUYWlsd2luZE1lcmdlID0gKFxuICAgIGNyZWF0ZUNvbmZpZ0ZpcnN0OiBDcmVhdGVDb25maWdGaXJzdCxcbiAgICAuLi5jcmVhdGVDb25maWdSZXN0OiBDcmVhdGVDb25maWdTdWJzZXF1ZW50W11cbik6IFRhaWx3aW5kTWVyZ2UgPT4ge1xuICAgIGxldCBjb25maWdVdGlsczogQ29uZmlnVXRpbHNcbiAgICBsZXQgY2FjaGVHZXQ6IENvbmZpZ1V0aWxzWydjYWNoZSddWydnZXQnXVxuICAgIGxldCBjYWNoZVNldDogQ29uZmlnVXRpbHNbJ2NhY2hlJ11bJ3NldCddXG4gICAgbGV0IGZ1bmN0aW9uVG9DYWxsOiAoY2xhc3NMaXN0OiBzdHJpbmcpID0+IHN0cmluZ1xuXG4gICAgY29uc3QgaW5pdFRhaWx3aW5kTWVyZ2UgPSAoY2xhc3NMaXN0OiBzdHJpbmcpID0+IHtcbiAgICAgICAgY29uc3QgY29uZmlnID0gY3JlYXRlQ29uZmlnUmVzdC5yZWR1Y2UoXG4gICAgICAgICAgICAocHJldmlvdXNDb25maWcsIGNyZWF0ZUNvbmZpZ0N1cnJlbnQpID0+IGNyZWF0ZUNvbmZpZ0N1cnJlbnQocHJldmlvdXNDb25maWcpLFxuICAgICAgICAgICAgY3JlYXRlQ29uZmlnRmlyc3QoKSBhcyBBbnlDb25maWcsXG4gICAgICAgIClcblxuICAgICAgICBjb25maWdVdGlscyA9IGNyZWF0ZUNvbmZpZ1V0aWxzKGNvbmZpZylcbiAgICAgICAgY2FjaGVHZXQgPSBjb25maWdVdGlscy5jYWNoZS5nZXRcbiAgICAgICAgY2FjaGVTZXQgPSBjb25maWdVdGlscy5jYWNoZS5zZXRcbiAgICAgICAgZnVuY3Rpb25Ub0NhbGwgPSB0YWlsd2luZE1lcmdlXG5cbiAgICAgICAgcmV0dXJuIHRhaWx3aW5kTWVyZ2UoY2xhc3NMaXN0KVxuICAgIH1cblxuICAgIGNvbnN0IHRhaWx3aW5kTWVyZ2UgPSAoY2xhc3NMaXN0OiBzdHJpbmcpID0+IHtcbiAgICAgICAgY29uc3QgY2FjaGVkUmVzdWx0ID0gY2FjaGVHZXQoY2xhc3NMaXN0KVxuXG4gICAgICAgIGlmIChjYWNoZWRSZXN1bHQpIHtcbiAgICAgICAgICAgIHJldHVybiBjYWNoZWRSZXN1bHRcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHJlc3VsdCA9IG1lcmdlQ2xhc3NMaXN0KGNsYXNzTGlzdCwgY29uZmlnVXRpbHMpXG4gICAgICAgIGNhY2hlU2V0KGNsYXNzTGlzdCwgcmVzdWx0KVxuXG4gICAgICAgIHJldHVybiByZXN1bHRcbiAgICB9XG5cbiAgICBmdW5jdGlvblRvQ2FsbCA9IGluaXRUYWlsd2luZE1lcmdlXG5cbiAgICByZXR1cm4gKC4uLmFyZ3M6IENsYXNzTmFtZVZhbHVlW10pID0+IGZ1bmN0aW9uVG9DYWxsKHR3Sm9pbiguLi5hcmdzKSlcbn1cbiIsICJpbXBvcnQgeyBEZWZhdWx0VGhlbWVHcm91cElkcywgTm9JbmZlciwgVGhlbWVHZXR0ZXIsIFRoZW1lT2JqZWN0IH0gZnJvbSAnLi90eXBlcydcblxuY29uc3QgZmFsbGJhY2tUaGVtZUFycjogVGhlbWVPYmplY3Q8RGVmYXVsdFRoZW1lR3JvdXBJZHM+W0RlZmF1bHRUaGVtZUdyb3VwSWRzXSA9IFtdXG5cbmV4cG9ydCBjb25zdCBmcm9tVGhlbWUgPSA8XG4gICAgQWRkaXRpb25hbFRoZW1lR3JvdXBJZHMgZXh0ZW5kcyBzdHJpbmcgPSBuZXZlcixcbiAgICBEZWZhdWx0VGhlbWVHcm91cElkc0lubmVyIGV4dGVuZHMgc3RyaW5nID0gRGVmYXVsdFRoZW1lR3JvdXBJZHMsXG4+KFxuICAgIGtleTogTm9JbmZlcjxEZWZhdWx0VGhlbWVHcm91cElkc0lubmVyIHwgQWRkaXRpb25hbFRoZW1lR3JvdXBJZHM+LFxuKTogVGhlbWVHZXR0ZXIgPT4ge1xuICAgIGNvbnN0IHRoZW1lR2V0dGVyID0gKHRoZW1lOiBUaGVtZU9iamVjdDxEZWZhdWx0VGhlbWVHcm91cElkc0lubmVyIHwgQWRkaXRpb25hbFRoZW1lR3JvdXBJZHM+KSA9PlxuICAgICAgICB0aGVtZVtrZXldIHx8IGZhbGxiYWNrVGhlbWVBcnJcblxuICAgIHRoZW1lR2V0dGVyLmlzVGhlbWVHZXR0ZXIgPSB0cnVlIGFzIGNvbnN0XG4gICAgdGhlbWVHZXR0ZXIudGhlbWVLZXkgPSBrZXlcblxuICAgIHJldHVybiB0aGVtZUdldHRlclxufVxuIiwgImNvbnN0IGFyYml0cmFyeVZhbHVlUmVnZXggPSAvXlxcWyg/OihcXHdbXFx3LV0qKTopPyguKylcXF0kL2lcbmNvbnN0IGFyYml0cmFyeVZhcmlhYmxlUmVnZXggPSAvXlxcKCg/OihcXHdbXFx3LV0qKTopPyguKylcXCkkL2lcbmNvbnN0IGZyYWN0aW9uUmVnZXggPSAvXlxcZCsoPzpcXC5cXGQrKT9cXC9cXGQrKD86XFwuXFxkKyk/JC9cbmNvbnN0IHRzaGlydFVuaXRSZWdleCA9IC9eKFxcZCsoXFwuXFxkKyk/KT8oeHN8c218bWR8bGd8eGwpJC9cbi8vIEluY2x1ZGVzIFRhaWx3aW5kJ3MgYC0tc3BhY2luZygpYCBiZWNhdXNlIFRhaWx3aW5kIHJlc29sdmVzIGl0IHRvIGBjYWxjKHZhcigtLXNwYWNpbmcpICogbilgIGJlZm9yZSBkZXRlY3RpbmcgdGhlIHZhbHVlJ3MgdHlwZS4gT25seSBhIHZhbHVlIHN0YXJ0aW5nIHdpdGggaXQgY291bnRzOiBUYWlsd2luZCB0cmVhdHMgYW4gZXhwcmVzc2lvbiBsaWtlIGAtMSotLXNwYWNpbmcoNClgIG91dHNpZGUgb2YgYGNhbGMoKWAgYXMgYSBjb2xvci5cbmNvbnN0IGxlbmd0aFVuaXRSZWdleCA9XG4gICAgL1xcZCsoJXxweHxyP2VtfFtzZGxdP3YoW2h3aWJdfG1pbnxtYXgpfHB0fHBjfGlufGNtfG1tfFF8Y2FwfGNofGV4fHI/bGh8Y3Eod3xofGl8YnxtaW58bWF4KSl8XFxiKGNhbGN8bWlufG1heHxjbGFtcClcXCguK1xcKXxeLS1zcGFjaW5nXFwoLitcXCl8XjAkL1xuY29uc3QgZm9udFJlbGF0aXZlTGVuZ3RoUmVnZXggPSAvXlsrLV0/KD86XFxkKlxcLik/XFxkKyg/OltlRV1bKy1dP1xcZCspPyg/OnI/aWN8cig/OmNhcHxjaHxleCkpJC9cbi8vIENhc2UtaW5zZW5zaXRpdmUgYmVjYXVzZSBDU1MgZnVuY3Rpb24gbmFtZXMgYXJlLCBhbmQgaW5jbHVkZXMgVGFpbHdpbmQncyBgLS1hbHBoYSgpYCBiZWNhdXNlIGl0IHJlc29sdmVzIHRvIGEgY29sb3IuXG5jb25zdCBjb2xvckZ1bmN0aW9uUmVnZXggPVxuICAgIC9eKHJnYmE/fGhzbGE/fGh3Ynwob2spPyhsYWJ8bGNoKXxjb2xvci1taXh8Y29sb3J8bGlnaHQtZGFya3xjb250cmFzdC1jb2xvcnxkZXZpY2UtY215a3wtLWFscGhhKVxcKC4rXFwpJC9pXG5jb25zdCBtYXNrUG9zaXRpb25SZWdleCA9XG4gICAgL14oPzpfKlsrLV0/KD86XFxkfFxcLlxcZCl8W1xcdy1dK1xcKHxfKig/OmluaGVyaXR8aW5pdGlhbHxyZXZlcnQoPzotbGF5ZXIpP3x1bnNldClfKiQpL2lcbi8vIFNoYWRvdyBhbHdheXMgYmVnaW5zIHdpdGggeCBhbmQgeSBvZmZzZXQgc2VwYXJhdGVkIGJ5IHVuZGVyc2NvcmUgb3B0aW9uYWxseSBwcmVwZW5kZWQgYnkgaW5zZXRcbmNvbnN0IHNoYWRvd1JlZ2V4ID0gL14oaW5zZXRfKT8tPygoXFxkKyk/XFwuPyhcXGQrKVthLXpdK3wwKV8tPygoXFxkKyk/XFwuPyhcXGQrKVthLXpdK3wwKS9cbmNvbnN0IGltYWdlUmVnZXggPVxuICAgIC9eKHVybHxpbWFnZXxpbWFnZS1zZXR8Y3Jvc3MtZmFkZXxlbGVtZW50fChyZXBlYXRpbmctKT8obGluZWFyfHJhZGlhbHxjb25pYyktZ3JhZGllbnQpXFwoLitcXCkkL1xuXG5leHBvcnQgY29uc3QgaXNGcmFjdGlvbiA9ICh2YWx1ZTogc3RyaW5nKSA9PiBmcmFjdGlvblJlZ2V4LnRlc3QodmFsdWUpXG5cbmV4cG9ydCBjb25zdCBpc051bWJlciA9ICh2YWx1ZTogc3RyaW5nKSA9PiAhIXZhbHVlICYmICFOdW1iZXIuaXNOYU4oTnVtYmVyKHZhbHVlKSlcblxuZXhwb3J0IGNvbnN0IGlzSW50ZWdlciA9ICh2YWx1ZTogc3RyaW5nKSA9PiAhIXZhbHVlICYmIE51bWJlci5pc0ludGVnZXIoTnVtYmVyKHZhbHVlKSlcblxuZXhwb3J0IGNvbnN0IGlzUGVyY2VudCA9ICh2YWx1ZTogc3RyaW5nKSA9PiB2YWx1ZS5lbmRzV2l0aCgnJScpICYmIGlzTnVtYmVyKHZhbHVlLnNsaWNlKDAsIC0xKSlcblxuZXhwb3J0IGNvbnN0IGlzVHNoaXJ0U2l6ZSA9ICh2YWx1ZTogc3RyaW5nKSA9PiB0c2hpcnRVbml0UmVnZXgudGVzdCh2YWx1ZSlcblxuZXhwb3J0IGNvbnN0IGlzQW55ID0gKCkgPT4gdHJ1ZVxuXG5jb25zdCBpc0xlbmd0aE9ubHkgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICAvLyBgY29sb3JGdW5jdGlvblJlZ2V4YCBjaGVjayBpcyBuZWNlc3NhcnkgYmVjYXVzZSBjb2xvciBmdW5jdGlvbnMgY2FuIGhhdmUgcGVyY2VudGFnZXMgaW4gdGhlbSB3aGljaCB3aGljaCB3b3VsZCBiZSBpbmNvcnJlY3RseSBjbGFzc2lmaWVkIGFzIGxlbmd0aHMuXG4gICAgLy8gRm9yIGV4YW1wbGUsIGBoc2woMCAwJSAwJSlgIHdvdWxkIGJlIGNsYXNzaWZpZWQgYXMgYSBsZW5ndGggd2l0aG91dCB0aGlzIGNoZWNrLlxuICAgIC8vIEkgY291bGQgYWxzbyB1c2UgbG9va2JlaGluZCBhc3NlcnRpb24gaW4gYGxlbmd0aFVuaXRSZWdleGAgYnV0IHRoYXQgaXNuJ3Qgc3VwcG9ydGVkIHdpZGVseSBlbm91Z2guXG4gICAgKGxlbmd0aFVuaXRSZWdleC50ZXN0KHZhbHVlKSB8fCBmb250UmVsYXRpdmVMZW5ndGhSZWdleC50ZXN0KHZhbHVlKSkgJiZcbiAgICAhY29sb3JGdW5jdGlvblJlZ2V4LnRlc3QodmFsdWUpXG5cbmNvbnN0IGlzTWFza1Bvc2l0aW9uID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgLy8gTWFzayBzdG9wcyBkZWZhdWx0IHRvIHBvc2l0aW9ucyBmb3IgdmFyaWFibGVzIGFuZCBub24tY29sb3IgQ1NTIGZ1bmN0aW9ucywgaW5jbHVkaW5nIGFuZ2xlcywgc28gY29sb3IgZnVuY3Rpb25zIG5lZWQgdG8gYmUgZXhjbHVkZWQgZXhwbGljaXRseS5cbiAgICBtYXNrUG9zaXRpb25SZWdleC50ZXN0KHZhbHVlKSAmJiAhY29sb3JGdW5jdGlvblJlZ2V4LnRlc3QodmFsdWUpXG5cbmNvbnN0IGlzTmV2ZXIgPSAoKSA9PiBmYWxzZVxuXG5jb25zdCBpc1NoYWRvdyA9ICh2YWx1ZTogc3RyaW5nKSA9PiBzaGFkb3dSZWdleC50ZXN0KHZhbHVlKVxuXG5jb25zdCBpc0ltYWdlID0gKHZhbHVlOiBzdHJpbmcpID0+IGltYWdlUmVnZXgudGVzdCh2YWx1ZSlcblxuZXhwb3J0IGNvbnN0IGlzQW55Tm9uQXJiaXRyYXJ5ID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgIWlzQXJiaXRyYXJ5VmFsdWUodmFsdWUpICYmICFpc0FyYml0cmFyeVZhcmlhYmxlKHZhbHVlKVxuXG5leHBvcnQgY29uc3QgaXNOYW1lZENvbnRhaW5lclF1ZXJ5ID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgdmFsdWUuc3RhcnRzV2l0aCgnQGNvbnRhaW5lcicpICYmXG4gICAgKCh2YWx1ZVsxMF0gPT09ICcvJyAmJiB2YWx1ZVsxMV0gIT09IHVuZGVmaW5lZCkgfHxcbiAgICAgICAgKHZhbHVlWzExXSA9PT0gJ3MnICYmIHZhbHVlWzE2XSAhPT0gdW5kZWZpbmVkICYmIHZhbHVlLnN0YXJ0c1dpdGgoJy1zaXplLycsIDEwKSkgfHxcbiAgICAgICAgKHZhbHVlWzExXSA9PT0gJ24nICYmIHZhbHVlWzE4XSAhPT0gdW5kZWZpbmVkICYmIHZhbHVlLnN0YXJ0c1dpdGgoJy1ub3JtYWwvJywgMTApKSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5U2l6ZSA9ICh2YWx1ZTogc3RyaW5nKSA9PiBnZXRJc0FyYml0cmFyeVZhbHVlKHZhbHVlLCBpc0xhYmVsU2l6ZSwgaXNOZXZlcilcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5VmFsdWUgPSAodmFsdWU6IHN0cmluZykgPT4gYXJiaXRyYXJ5VmFsdWVSZWdleC50ZXN0KHZhbHVlKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlMZW5ndGggPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhbHVlKHZhbHVlLCBpc0xhYmVsTGVuZ3RoLCBpc0xlbmd0aE9ubHkpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeU1hc2tQb3NpdGlvbiA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFsdWUodmFsdWUsIGlzTGFiZWxNYXNrUG9zaXRpb24sIGlzTWFza1Bvc2l0aW9uKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlOdW1iZXIgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhbHVlKHZhbHVlLCBpc0xhYmVsTnVtYmVyLCBpc051bWJlcilcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5V2VpZ2h0ID0gKHZhbHVlOiBzdHJpbmcpID0+IGdldElzQXJiaXRyYXJ5VmFsdWUodmFsdWUsIGlzTGFiZWxXZWlnaHQsIGlzQW55KVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlGYW1pbHlOYW1lID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSwgaXNMYWJlbEZhbWlseU5hbWUsIGlzTmV2ZXIpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVBvc2l0aW9uID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYWx1ZSh2YWx1ZSwgaXNMYWJlbFBvc2l0aW9uLCBpc05ldmVyKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlJbWFnZSA9ICh2YWx1ZTogc3RyaW5nKSA9PiBnZXRJc0FyYml0cmFyeVZhbHVlKHZhbHVlLCBpc0xhYmVsSW1hZ2UsIGlzSW1hZ2UpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVNoYWRvdyA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFsdWUodmFsdWUsIGlzTGFiZWxTaGFkb3csIGlzU2hhZG93KVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYXJpYWJsZSA9ICh2YWx1ZTogc3RyaW5nKSA9PiBhcmJpdHJhcnlWYXJpYWJsZVJlZ2V4LnRlc3QodmFsdWUpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhcmlhYmxlTGVuZ3RoID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYXJpYWJsZSh2YWx1ZSwgaXNMYWJlbExlbmd0aClcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5VmFyaWFibGVNYXNrUG9zaXRpb24gPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhcmlhYmxlKHZhbHVlLCBpc0xhYmVsTWFza1Bvc2l0aW9uLCB0cnVlKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYXJpYWJsZUZhbWlseU5hbWUgPSAodmFsdWU6IHN0cmluZykgPT5cbiAgICBnZXRJc0FyYml0cmFyeVZhcmlhYmxlKHZhbHVlLCBpc0xhYmVsRmFtaWx5TmFtZSlcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5VmFyaWFibGVQb3NpdGlvbiA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFyaWFibGUodmFsdWUsIGlzTGFiZWxQb3NpdGlvbilcblxuZXhwb3J0IGNvbnN0IGlzQXJiaXRyYXJ5VmFyaWFibGVTaXplID0gKHZhbHVlOiBzdHJpbmcpID0+IGdldElzQXJiaXRyYXJ5VmFyaWFibGUodmFsdWUsIGlzTGFiZWxTaXplKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYXJpYWJsZUltYWdlID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYXJpYWJsZSh2YWx1ZSwgaXNMYWJlbEltYWdlKVxuXG5leHBvcnQgY29uc3QgaXNBcmJpdHJhcnlWYXJpYWJsZVNoYWRvdyA9ICh2YWx1ZTogc3RyaW5nKSA9PlxuICAgIGdldElzQXJiaXRyYXJ5VmFyaWFibGUodmFsdWUsIGlzTGFiZWxTaGFkb3csIHRydWUpXG5cbmV4cG9ydCBjb25zdCBpc0FyYml0cmFyeVZhcmlhYmxlV2VpZ2h0ID0gKHZhbHVlOiBzdHJpbmcpID0+XG4gICAgZ2V0SXNBcmJpdHJhcnlWYXJpYWJsZSh2YWx1ZSwgaXNMYWJlbFdlaWdodCwgdHJ1ZSlcblxuLy8gSGVscGVyc1xuXG5jb25zdCBnZXRJc0FyYml0cmFyeVZhbHVlID0gKFxuICAgIHZhbHVlOiBzdHJpbmcsXG4gICAgdGVzdExhYmVsOiAobGFiZWw6IHN0cmluZykgPT4gYm9vbGVhbixcbiAgICB0ZXN0VmFsdWU6ICh2YWx1ZTogc3RyaW5nKSA9PiBib29sZWFuLFxuKSA9PiB7XG4gICAgY29uc3QgcmVzdWx0ID0gYXJiaXRyYXJ5VmFsdWVSZWdleC5leGVjKHZhbHVlKVxuXG4gICAgaWYgKHJlc3VsdCkge1xuICAgICAgICBpZiAocmVzdWx0WzFdKSB7XG4gICAgICAgICAgICByZXR1cm4gdGVzdExhYmVsKHJlc3VsdFsxXSlcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiB0ZXN0VmFsdWUocmVzdWx0WzJdISlcbiAgICB9XG5cbiAgICByZXR1cm4gZmFsc2Vcbn1cblxuY29uc3QgZ2V0SXNBcmJpdHJhcnlWYXJpYWJsZSA9IChcbiAgICB2YWx1ZTogc3RyaW5nLFxuICAgIHRlc3RMYWJlbDogKGxhYmVsOiBzdHJpbmcpID0+IGJvb2xlYW4sXG4gICAgc2hvdWxkTWF0Y2hOb0xhYmVsID0gZmFsc2UsXG4pID0+IHtcbiAgICBjb25zdCByZXN1bHQgPSBhcmJpdHJhcnlWYXJpYWJsZVJlZ2V4LmV4ZWModmFsdWUpXG5cbiAgICBpZiAocmVzdWx0KSB7XG4gICAgICAgIGlmIChyZXN1bHRbMV0pIHtcbiAgICAgICAgICAgIHJldHVybiB0ZXN0TGFiZWwocmVzdWx0WzFdKVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiBzaG91bGRNYXRjaE5vTGFiZWxcbiAgICB9XG5cbiAgICByZXR1cm4gZmFsc2Vcbn1cblxuLy8gTGFiZWxzXG5cbmNvbnN0IGlzTGFiZWxQb3NpdGlvbiA9IChsYWJlbDogc3RyaW5nKSA9PiBsYWJlbCA9PT0gJ3Bvc2l0aW9uJyB8fCBsYWJlbCA9PT0gJ3BlcmNlbnRhZ2UnXG5cbmNvbnN0IGlzTGFiZWxJbWFnZSA9IChsYWJlbDogc3RyaW5nKSA9PiBsYWJlbCA9PT0gJ2ltYWdlJyB8fCBsYWJlbCA9PT0gJ3VybCdcblxuY29uc3QgaXNMYWJlbFNpemUgPSAobGFiZWw6IHN0cmluZykgPT4gbGFiZWwgPT09ICdsZW5ndGgnIHx8IGxhYmVsID09PSAnc2l6ZScgfHwgbGFiZWwgPT09ICdiZy1zaXplJ1xuXG5jb25zdCBpc0xhYmVsTGVuZ3RoID0gKGxhYmVsOiBzdHJpbmcpID0+IGxhYmVsID09PSAnbGVuZ3RoJ1xuXG5jb25zdCBpc0xhYmVsTWFza1Bvc2l0aW9uID0gKGxhYmVsOiBzdHJpbmcpID0+IGxhYmVsICE9PSAnY29sb3InXG5cbmNvbnN0IGlzTGFiZWxOdW1iZXIgPSAobGFiZWw6IHN0cmluZykgPT4gbGFiZWwgPT09ICdudW1iZXInXG5cbmNvbnN0IGlzTGFiZWxGYW1pbHlOYW1lID0gKGxhYmVsOiBzdHJpbmcpID0+IGxhYmVsID09PSAnZmFtaWx5LW5hbWUnXG5cbmNvbnN0IGlzTGFiZWxXZWlnaHQgPSAobGFiZWw6IHN0cmluZykgPT4gbGFiZWwgPT09ICdudW1iZXInIHx8IGxhYmVsID09PSAnd2VpZ2h0J1xuXG5jb25zdCBpc0xhYmVsU2hhZG93ID0gKGxhYmVsOiBzdHJpbmcpID0+IGxhYmVsID09PSAnc2hhZG93J1xuIiwgImltcG9ydCB7IGZyb21UaGVtZSB9IGZyb20gJy4vZnJvbS10aGVtZSdcbmltcG9ydCB7IENvbmZpZywgRGVmYXVsdENsYXNzR3JvdXBJZHMsIERlZmF1bHRUaGVtZUdyb3VwSWRzIH0gZnJvbSAnLi90eXBlcydcbmltcG9ydCB7XG4gICAgaXNBbnksXG4gICAgaXNBbnlOb25BcmJpdHJhcnksXG4gICAgaXNBcmJpdHJhcnlGYW1pbHlOYW1lLFxuICAgIGlzQXJiaXRyYXJ5SW1hZ2UsXG4gICAgaXNBcmJpdHJhcnlMZW5ndGgsXG4gICAgaXNBcmJpdHJhcnlNYXNrUG9zaXRpb24sXG4gICAgaXNBcmJpdHJhcnlOdW1iZXIsXG4gICAgaXNBcmJpdHJhcnlQb3NpdGlvbixcbiAgICBpc0FyYml0cmFyeVNoYWRvdyxcbiAgICBpc0FyYml0cmFyeVNpemUsXG4gICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVGYW1pbHlOYW1lLFxuICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVJbWFnZSxcbiAgICBpc0FyYml0cmFyeVZhcmlhYmxlTGVuZ3RoLFxuICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVNYXNrUG9zaXRpb24sXG4gICAgaXNBcmJpdHJhcnlWYXJpYWJsZVBvc2l0aW9uLFxuICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVTaGFkb3csXG4gICAgaXNBcmJpdHJhcnlWYXJpYWJsZVNpemUsXG4gICAgaXNBcmJpdHJhcnlWYXJpYWJsZVdlaWdodCxcbiAgICBpc0FyYml0cmFyeVdlaWdodCxcbiAgICBpc0ZyYWN0aW9uLFxuICAgIGlzSW50ZWdlcixcbiAgICBpc05hbWVkQ29udGFpbmVyUXVlcnksXG4gICAgaXNOdW1iZXIsXG4gICAgaXNQZXJjZW50LFxuICAgIGlzVHNoaXJ0U2l6ZSxcbn0gZnJvbSAnLi92YWxpZGF0b3JzJ1xuXG5leHBvcnQgY29uc3QgZ2V0RGVmYXVsdENvbmZpZyA9ICgpID0+IHtcbiAgICAvKipcbiAgICAgKiBUaGVtZSBnZXR0ZXJzIGZvciB0aGVtZSB2YXJpYWJsZSBuYW1lc3BhY2VzXG4gICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RoZW1lI3RoZW1lLXZhcmlhYmxlLW5hbWVzcGFjZXNcbiAgICAgKi9cbiAgICAvKioqL1xuXG4gICAgY29uc3QgdGhlbWVDb2xvciA9IGZyb21UaGVtZSgnY29sb3InKVxuICAgIGNvbnN0IHRoZW1lRm9udCA9IGZyb21UaGVtZSgnZm9udCcpXG4gICAgY29uc3QgdGhlbWVUZXh0ID0gZnJvbVRoZW1lKCd0ZXh0JylcbiAgICBjb25zdCB0aGVtZUZvbnRXZWlnaHQgPSBmcm9tVGhlbWUoJ2ZvbnQtd2VpZ2h0JylcbiAgICBjb25zdCB0aGVtZVRyYWNraW5nID0gZnJvbVRoZW1lKCd0cmFja2luZycpXG4gICAgY29uc3QgdGhlbWVMZWFkaW5nID0gZnJvbVRoZW1lKCdsZWFkaW5nJylcbiAgICBjb25zdCB0aGVtZUJyZWFrcG9pbnQgPSBmcm9tVGhlbWUoJ2JyZWFrcG9pbnQnKVxuICAgIGNvbnN0IHRoZW1lQ29udGFpbmVyID0gZnJvbVRoZW1lKCdjb250YWluZXInKVxuICAgIGNvbnN0IHRoZW1lU3BhY2luZyA9IGZyb21UaGVtZSgnc3BhY2luZycpXG4gICAgY29uc3QgdGhlbWVSYWRpdXMgPSBmcm9tVGhlbWUoJ3JhZGl1cycpXG4gICAgY29uc3QgdGhlbWVTaGFkb3cgPSBmcm9tVGhlbWUoJ3NoYWRvdycpXG4gICAgY29uc3QgdGhlbWVJbnNldFNoYWRvdyA9IGZyb21UaGVtZSgnaW5zZXQtc2hhZG93JylcbiAgICBjb25zdCB0aGVtZVRleHRTaGFkb3cgPSBmcm9tVGhlbWUoJ3RleHQtc2hhZG93JylcbiAgICBjb25zdCB0aGVtZURyb3BTaGFkb3cgPSBmcm9tVGhlbWUoJ2Ryb3Atc2hhZG93JylcbiAgICBjb25zdCB0aGVtZUJsdXIgPSBmcm9tVGhlbWUoJ2JsdXInKVxuICAgIGNvbnN0IHRoZW1lUGVyc3BlY3RpdmUgPSBmcm9tVGhlbWUoJ3BlcnNwZWN0aXZlJylcbiAgICBjb25zdCB0aGVtZUFzcGVjdCA9IGZyb21UaGVtZSgnYXNwZWN0JylcbiAgICBjb25zdCB0aGVtZUVhc2UgPSBmcm9tVGhlbWUoJ2Vhc2UnKVxuICAgIGNvbnN0IHRoZW1lQW5pbWF0ZSA9IGZyb21UaGVtZSgnYW5pbWF0ZScpXG5cbiAgICAvKipcbiAgICAgKiBIZWxwZXJzIHRvIGF2b2lkIHJlcGVhdGluZyB0aGUgc2FtZSBzY2FsZXNcbiAgICAgKlxuICAgICAqIFdlIHVzZSBmdW5jdGlvbnMgdGhhdCBjcmVhdGUgYSBuZXcgYXJyYXkgZXZlcnkgdGltZSB0aGV5J3JlIGNhbGxlZCBpbnN0ZWFkIG9mIHN0YXRpYyBhcnJheXMuXG4gICAgICogVGhpcyBlbnN1cmVzIHRoYXQgdXNlcnMgd2hvIG1vZGlmeSBhbnkgc2NhbGUgYnkgbXV0YXRpbmcgdGhlIGFycmF5IChlLmcuIHdpdGggYGFycmF5LnB1c2goZWxlbWVudClgKSBkb24ndCBhY2NpZGVudGFsbHkgbXV0YXRlIGFycmF5cyBpbiBvdGhlciBwYXJ0cyBvZiB0aGUgY29uZmlnLlxuICAgICAqL1xuICAgIC8qKiovXG5cbiAgICBjb25zdCBzY2FsZUJyZWFrID0gKCkgPT5cbiAgICAgICAgWydhdXRvJywgJ2F2b2lkJywgJ2FsbCcsICdhdm9pZC1wYWdlJywgJ3BhZ2UnLCAnbGVmdCcsICdyaWdodCcsICdjb2x1bW4nXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlUG9zaXRpb24gPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICAnY2VudGVyJyxcbiAgICAgICAgICAgICd0b3AnLFxuICAgICAgICAgICAgJ2JvdHRvbScsXG4gICAgICAgICAgICAnbGVmdCcsXG4gICAgICAgICAgICAncmlnaHQnLFxuICAgICAgICAgICAgJ3RvcC1sZWZ0JyxcbiAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjEuMCwgc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xNzM3OFxuICAgICAgICAgICAgJ2xlZnQtdG9wJyxcbiAgICAgICAgICAgICd0b3AtcmlnaHQnLFxuICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMS4wLCBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzE3Mzc4XG4gICAgICAgICAgICAncmlnaHQtdG9wJyxcbiAgICAgICAgICAgICdib3R0b20tcmlnaHQnLFxuICAgICAgICAgICAgLy8gRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMS4wLCBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzE3Mzc4XG4gICAgICAgICAgICAncmlnaHQtYm90dG9tJyxcbiAgICAgICAgICAgICdib3R0b20tbGVmdCcsXG4gICAgICAgICAgICAvLyBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4xLjAsIHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTczNzhcbiAgICAgICAgICAgICdsZWZ0LWJvdHRvbScsXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVBvc2l0aW9uV2l0aEFyYml0cmFyeSA9ICgpID0+XG4gICAgICAgIFsuLi5zY2FsZVBvc2l0aW9uKCksIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVPdmVyZmxvdyA9ICgpID0+IFsnYXV0bycsICdoaWRkZW4nLCAnY2xpcCcsICd2aXNpYmxlJywgJ3Njcm9sbCddIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVPdmVyc2Nyb2xsID0gKCkgPT4gWydhdXRvJywgJ2NvbnRhaW4nLCAnbm9uZSddIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVVbmFtYmlndW91c1NwYWNpbmcgPSAoKSA9PlxuICAgICAgICBbaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZSwgdGhlbWVTcGFjaW5nXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlSW5zZXQgPSAoKSA9PiBbaXNGcmFjdGlvbiwgJ2Z1bGwnLCAnYXV0bycsIC4uLnNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCldIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVHcmlkVGVtcGxhdGVDb2xzUm93cyA9ICgpID0+XG4gICAgICAgIFtpc0ludGVnZXIsICdub25lJywgJ3N1YmdyaWQnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlR3JpZENvbFJvd1N0YXJ0QW5kRW5kID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgJ2F1dG8nLFxuICAgICAgICAgICAgeyBzcGFuOiBbJ2Z1bGwnLCBpc0ludGVnZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBpc0ludGVnZXIsXG4gICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlR3JpZENvbFJvd1N0YXJ0T3JFbmQgPSAoKSA9PlxuICAgICAgICBbaXNJbnRlZ2VyLCAnYXV0bycsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVHcmlkQXV0b0NvbHNSb3dzID0gKCkgPT5cbiAgICAgICAgWydhdXRvJywgJ21pbicsICdtYXgnLCAnZnInLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUFsaWduUHJpbWFyeUF4aXMgPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICAnc3RhcnQnLFxuICAgICAgICAgICAgJ2VuZCcsXG4gICAgICAgICAgICAnY2VudGVyJyxcbiAgICAgICAgICAgICdiZXR3ZWVuJyxcbiAgICAgICAgICAgICdhcm91bmQnLFxuICAgICAgICAgICAgJ2V2ZW5seScsXG4gICAgICAgICAgICAnc3RyZXRjaCcsXG4gICAgICAgICAgICAnYmFzZWxpbmUnLFxuICAgICAgICAgICAgJ2NlbnRlci1zYWZlJyxcbiAgICAgICAgICAgICdlbmQtc2FmZScsXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUFsaWduU2Vjb25kYXJ5QXhpcyA9ICgpID0+XG4gICAgICAgIFsnc3RhcnQnLCAnZW5kJywgJ2NlbnRlcicsICdzdHJldGNoJywgJ2NlbnRlci1zYWZlJywgJ2VuZC1zYWZlJ10gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZU1hcmdpbiA9ICgpID0+IFsnYXV0bycsIC4uLnNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCldIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVTaXppbmcgPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICBpc0ZyYWN0aW9uLFxuICAgICAgICAgICAgJ2F1dG8nLFxuICAgICAgICAgICAgJ2Z1bGwnLFxuICAgICAgICAgICAgJ2R2dycsXG4gICAgICAgICAgICAnZHZoJyxcbiAgICAgICAgICAgICdsdncnLFxuICAgICAgICAgICAgJ2x2aCcsXG4gICAgICAgICAgICAnc3Z3JyxcbiAgICAgICAgICAgICdzdmgnLFxuICAgICAgICAgICAgJ21pbicsXG4gICAgICAgICAgICAnbWF4JyxcbiAgICAgICAgICAgICdmaXQnLFxuICAgICAgICAgICAgLi4uc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlU2l6aW5nSW5saW5lID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgdGhlbWVDb250YWluZXIsXG4gICAgICAgICAgICBpc0ZyYWN0aW9uLFxuICAgICAgICAgICAgJ3NjcmVlbicsXG4gICAgICAgICAgICAnZnVsbCcsXG4gICAgICAgICAgICAnZHZ3JyxcbiAgICAgICAgICAgICdsdncnLFxuICAgICAgICAgICAgJ3N2dycsXG4gICAgICAgICAgICAnbWluJyxcbiAgICAgICAgICAgICdtYXgnLFxuICAgICAgICAgICAgJ2ZpdCcsXG4gICAgICAgICAgICAuLi5zY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpLFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVTaXppbmdCbG9jayA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgIGlzRnJhY3Rpb24sXG4gICAgICAgICAgICAnc2NyZWVuJyxcbiAgICAgICAgICAgICdmdWxsJyxcbiAgICAgICAgICAgICdsaCcsXG4gICAgICAgICAgICAnZHZoJyxcbiAgICAgICAgICAgICdsdmgnLFxuICAgICAgICAgICAgJ3N2aCcsXG4gICAgICAgICAgICAnbWluJyxcbiAgICAgICAgICAgICdtYXgnLFxuICAgICAgICAgICAgJ2ZpdCcsXG4gICAgICAgICAgICAuLi5zY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpLFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVDb2xvciA9ICgpID0+IFt0aGVtZUNvbG9yLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlQmdQb3NpdGlvbiA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgIC4uLnNjYWxlUG9zaXRpb24oKSxcbiAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVQb3NpdGlvbixcbiAgICAgICAgICAgIGlzQXJiaXRyYXJ5UG9zaXRpb24sXG4gICAgICAgICAgICB7IHBvc2l0aW9uOiBbaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlQmdSZXBlYXQgPSAoKSA9PiBbJ25vLXJlcGVhdCcsIHsgcmVwZWF0OiBbJycsICd4JywgJ3knLCAnc3BhY2UnLCAncm91bmQnXSB9XSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlQmdTaXplID0gKCkgPT5cbiAgICAgICAgW1xuICAgICAgICAgICAgJ2F1dG8nLFxuICAgICAgICAgICAgJ2NvdmVyJyxcbiAgICAgICAgICAgICdjb250YWluJyxcbiAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVTaXplLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlTaXplLFxuICAgICAgICAgICAgeyBzaXplOiBbaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlR3JhZGllbnRTdG9wUG9zaXRpb24gPSAoKSA9PlxuICAgICAgICBbaXNQZXJjZW50LCBpc0FyYml0cmFyeVZhcmlhYmxlTGVuZ3RoLCBpc0FyYml0cmFyeUxlbmd0aF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVJhZGl1cyA9ICgpID0+XG4gICAgICAgIFtcbiAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMFxuICAgICAgICAgICAgJycsXG4gICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAnZnVsbCcsXG4gICAgICAgICAgICB0aGVtZVJhZGl1cyxcbiAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVCb3JkZXJXaWR0aCA9ICgpID0+XG4gICAgICAgIFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGVMZW5ndGgsIGlzQXJiaXRyYXJ5TGVuZ3RoXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlTGluZVN0eWxlID0gKCkgPT4gWydzb2xpZCcsICdkYXNoZWQnLCAnZG90dGVkJywgJ2RvdWJsZSddIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVCbGVuZE1vZGUgPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICAnbm9ybWFsJyxcbiAgICAgICAgICAgICdtdWx0aXBseScsXG4gICAgICAgICAgICAnc2NyZWVuJyxcbiAgICAgICAgICAgICdvdmVybGF5JyxcbiAgICAgICAgICAgICdkYXJrZW4nLFxuICAgICAgICAgICAgJ2xpZ2h0ZW4nLFxuICAgICAgICAgICAgJ2NvbG9yLWRvZGdlJyxcbiAgICAgICAgICAgICdjb2xvci1idXJuJyxcbiAgICAgICAgICAgICdoYXJkLWxpZ2h0JyxcbiAgICAgICAgICAgICdzb2Z0LWxpZ2h0JyxcbiAgICAgICAgICAgICdkaWZmZXJlbmNlJyxcbiAgICAgICAgICAgICdleGNsdXNpb24nLFxuICAgICAgICAgICAgJ2h1ZScsXG4gICAgICAgICAgICAnc2F0dXJhdGlvbicsXG4gICAgICAgICAgICAnY29sb3InLFxuICAgICAgICAgICAgJ2x1bWlub3NpdHknLFxuICAgICAgICBdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbiA9ICgpID0+XG4gICAgICAgIFtpc051bWJlciwgaXNQZXJjZW50LCBpc0FyYml0cmFyeVZhcmlhYmxlTWFza1Bvc2l0aW9uLCBpc0FyYml0cmFyeU1hc2tQb3NpdGlvbl0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZUJsdXIgPSAoKSA9PlxuICAgICAgICBbXG4gICAgICAgICAgICAvLyBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjBcbiAgICAgICAgICAgICcnLFxuICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgdGhlbWVCbHVyLFxuICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVJvdGF0ZSA9ICgpID0+IFsnbm9uZScsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSBhcyBjb25zdFxuICAgIGNvbnN0IHNjYWxlU2NhbGUgPSAoKSA9PiBbJ25vbmUnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gYXMgY29uc3RcbiAgICBjb25zdCBzY2FsZVNrZXcgPSAoKSA9PiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIGFzIGNvbnN0XG4gICAgY29uc3Qgc2NhbGVUcmFuc2xhdGUgPSAoKSA9PiBbaXNGcmFjdGlvbiwgJ2Z1bGwnLCAuLi5zY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpXSBhcyBjb25zdFxuXG4gICAgcmV0dXJuIHtcbiAgICAgICAgY2FjaGVTaXplOiA1MDAsXG4gICAgICAgIHRoZW1lOiB7XG4gICAgICAgICAgICBhbmltYXRlOiBbJ3NwaW4nLCAncGluZycsICdwdWxzZScsICdib3VuY2UnXSxcbiAgICAgICAgICAgIGFzcGVjdDogWyd2aWRlbyddLFxuICAgICAgICAgICAgYmx1cjogW2lzVHNoaXJ0U2l6ZV0sXG4gICAgICAgICAgICBicmVha3BvaW50OiBbaXNUc2hpcnRTaXplXSxcbiAgICAgICAgICAgIGNvbG9yOiBbaXNBbnldLFxuICAgICAgICAgICAgY29udGFpbmVyOiBbaXNUc2hpcnRTaXplXSxcbiAgICAgICAgICAgICdkcm9wLXNoYWRvdyc6IFtpc1RzaGlydFNpemVdLFxuICAgICAgICAgICAgZWFzZTogWydpbicsICdvdXQnLCAnaW4tb3V0J10sXG4gICAgICAgICAgICBmb250OiBbaXNBbnlOb25BcmJpdHJhcnldLFxuICAgICAgICAgICAgJ2ZvbnQtd2VpZ2h0JzogW1xuICAgICAgICAgICAgICAgICd0aGluJyxcbiAgICAgICAgICAgICAgICAnZXh0cmFsaWdodCcsXG4gICAgICAgICAgICAgICAgJ2xpZ2h0JyxcbiAgICAgICAgICAgICAgICAnbm9ybWFsJyxcbiAgICAgICAgICAgICAgICAnbWVkaXVtJyxcbiAgICAgICAgICAgICAgICAnc2VtaWJvbGQnLFxuICAgICAgICAgICAgICAgICdib2xkJyxcbiAgICAgICAgICAgICAgICAnZXh0cmFib2xkJyxcbiAgICAgICAgICAgICAgICAnYmxhY2snLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdpbnNldC1zaGFkb3cnOiBbaXNUc2hpcnRTaXplXSxcbiAgICAgICAgICAgIGxlYWRpbmc6IFsnbm9uZScsICd0aWdodCcsICdzbnVnJywgJ25vcm1hbCcsICdyZWxheGVkJywgJ2xvb3NlJ10sXG4gICAgICAgICAgICBwZXJzcGVjdGl2ZTogWydkcmFtYXRpYycsICduZWFyJywgJ25vcm1hbCcsICdtaWRyYW5nZScsICdkaXN0YW50JywgJ25vbmUnXSxcbiAgICAgICAgICAgIHJhZGl1czogW2lzVHNoaXJ0U2l6ZV0sXG4gICAgICAgICAgICBzaGFkb3c6IFtpc1RzaGlydFNpemVdLFxuICAgICAgICAgICAgc3BhY2luZzogWydweCcsIGlzTnVtYmVyXSxcbiAgICAgICAgICAgIHRleHQ6IFtpc1RzaGlydFNpemVdLFxuICAgICAgICAgICAgJ3RleHQtc2hhZG93JzogW2lzVHNoaXJ0U2l6ZV0sXG4gICAgICAgICAgICB0cmFja2luZzogWyd0aWdodGVyJywgJ3RpZ2h0JywgJ25vcm1hbCcsICd3aWRlJywgJ3dpZGVyJywgJ3dpZGVzdCddLFxuICAgICAgICB9LFxuICAgICAgICBjbGFzc0dyb3Vwczoge1xuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBMYXlvdXQgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEFzcGVjdCBSYXRpb1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2FzcGVjdC1yYXRpb1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBhc3BlY3Q6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGFzcGVjdDogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJ2F1dG8nLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3NxdWFyZScsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0ZyYWN0aW9uLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGVtZUFzcGVjdCxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udGFpbmVyXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvY29udGFpbmVyXG4gICAgICAgICAgICAgKiBAZGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGNvbnRhaW5lcjogWydjb250YWluZXInXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udGFpbmVyIFR5cGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9yZXNwb25zaXZlLWRlc2lnbiNjb250YWluZXItcXVlcmllc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29udGFpbmVyLXR5cGUnOiBbXG4gICAgICAgICAgICAgICAgeyAnQGNvbnRhaW5lcic6IFsnJywgJ25vcm1hbCcsICdzaXplJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbnRhaW5lciBOYW1lXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcmVzcG9uc2l2ZS1kZXNpZ24jbmFtZWQtY29udGFpbmVyc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29udGFpbmVyLW5hbWVkJzogW2lzTmFtZWRDb250YWluZXJRdWVyeV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbHVtbnNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9jb2x1bW5zXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGNvbHVtbnM6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGNvbHVtbnM6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzTnVtYmVyLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2F1dG8nLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGVtZUNvbnRhaW5lcixcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQnJlYWsgQWZ0ZXJcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9icmVhay1hZnRlclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYnJlYWstYWZ0ZXInOiBbeyAnYnJlYWstYWZ0ZXInOiBzY2FsZUJyZWFrKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJyZWFrIEJlZm9yZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JyZWFrLWJlZm9yZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYnJlYWstYmVmb3JlJzogW3sgJ2JyZWFrLWJlZm9yZSc6IHNjYWxlQnJlYWsoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQnJlYWsgSW5zaWRlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYnJlYWstaW5zaWRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdicmVhay1pbnNpZGUnOiBbeyAnYnJlYWstaW5zaWRlJzogWydhdXRvJywgJ2F2b2lkJywgJ2F2b2lkLXBhZ2UnLCAnYXZvaWQtY29sdW1uJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJveCBEZWNvcmF0aW9uIEJyZWFrXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LWRlY29yYXRpb24tYnJlYWtcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JveC1kZWNvcmF0aW9uJzogW3sgJ2JveC1kZWNvcmF0aW9uJzogWydzbGljZScsICdjbG9uZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3ggU2l6aW5nXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNpemluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBib3g6IFt7IGJveDogWydib3JkZXInLCAnY29udGVudCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBEaXNwbGF5XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZGlzcGxheVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBkaXNwbGF5OiBbXG4gICAgICAgICAgICAgICAgJ2Jsb2NrJyxcbiAgICAgICAgICAgICAgICAnaW5saW5lLWJsb2NrJyxcbiAgICAgICAgICAgICAgICAnaW5saW5lJyxcbiAgICAgICAgICAgICAgICAnZmxleCcsXG4gICAgICAgICAgICAgICAgJ2lubGluZS1mbGV4JyxcbiAgICAgICAgICAgICAgICAndGFibGUnLFxuICAgICAgICAgICAgICAgICdpbmxpbmUtdGFibGUnLFxuICAgICAgICAgICAgICAgICd0YWJsZS1jYXB0aW9uJyxcbiAgICAgICAgICAgICAgICAndGFibGUtY2VsbCcsXG4gICAgICAgICAgICAgICAgJ3RhYmxlLWNvbHVtbicsXG4gICAgICAgICAgICAgICAgJ3RhYmxlLWNvbHVtbi1ncm91cCcsXG4gICAgICAgICAgICAgICAgJ3RhYmxlLWZvb3Rlci1ncm91cCcsXG4gICAgICAgICAgICAgICAgJ3RhYmxlLWhlYWRlci1ncm91cCcsXG4gICAgICAgICAgICAgICAgJ3RhYmxlLXJvdy1ncm91cCcsXG4gICAgICAgICAgICAgICAgJ3RhYmxlLXJvdycsXG4gICAgICAgICAgICAgICAgJ2Zsb3ctcm9vdCcsXG4gICAgICAgICAgICAgICAgJ2dyaWQnLFxuICAgICAgICAgICAgICAgICdpbmxpbmUtZ3JpZCcsXG4gICAgICAgICAgICAgICAgJ2NvbnRlbnRzJyxcbiAgICAgICAgICAgICAgICAnbGlzdC1pdGVtJyxcbiAgICAgICAgICAgICAgICAnaGlkZGVuJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcmVlbiBSZWFkZXIgT25seVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2Rpc3BsYXkjc2NyZWVuLXJlYWRlci1vbmx5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHNyOiBbJ3NyLW9ubHknXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTm90IFNjcmVlbiBSZWFkZXIgT25seVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2Rpc3BsYXkjc2NyZWVuLXJlYWRlci1vbmx5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdub3Qtc3InOiBbJ25vdC1zci1vbmx5J10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZsb2F0c1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2Zsb2F0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGZsb2F0OiBbeyBmbG9hdDogWydyaWdodCcsICdsZWZ0JywgJ25vbmUnLCAnc3RhcnQnLCAnZW5kJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENsZWFyXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvY2xlYXJcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgY2xlYXI6IFt7IGNsZWFyOiBbJ2xlZnQnLCAncmlnaHQnLCAnYm90aCcsICdub25lJywgJ3N0YXJ0JywgJ2VuZCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJc29sYXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9pc29sYXRpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgaXNvbGF0aW9uOiBbJ2lzb2xhdGUnLCAnaXNvbGF0aW9uLWF1dG8nXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQ29udGFpblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTI5OTNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgY29udGFpbjogW1xuICAgICAgICAgICAgICAgIHsgY29udGFpbjogWydub25lJywgJ2NvbnRlbnQnLCAnc3RyaWN0JywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbnRhaW4gU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTI5OTNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2NvbnRhaW4tc2l6ZSc6IFt7IGNvbnRhaW46IFsnc2l6ZScsICdpbmxpbmUtc2l6ZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb250YWluIExheW91dFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTI5OTNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2NvbnRhaW4tbGF5b3V0JzogWydjb250YWluLWxheW91dCddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb250YWluIFBhaW50XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xMjk5M1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29udGFpbi1wYWludCc6IFsnY29udGFpbi1wYWludCddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb250YWluIFN0eWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xMjk5M1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29udGFpbi1zdHlsZSc6IFsnY29udGFpbi1zdHlsZSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPYmplY3QgRml0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb2JqZWN0LWZpdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnb2JqZWN0LWZpdCc6IFt7IG9iamVjdDogWydjb250YWluJywgJ2NvdmVyJywgJ2ZpbGwnLCAnbm9uZScsICdzY2FsZS1kb3duJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE9iamVjdCBQb3NpdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL29iamVjdC1wb3NpdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnb2JqZWN0LXBvc2l0aW9uJzogW3sgb2JqZWN0OiBzY2FsZVBvc2l0aW9uV2l0aEFyYml0cmFyeSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPdmVyZmxvd1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL292ZXJmbG93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG92ZXJmbG93OiBbeyBvdmVyZmxvdzogc2NhbGVPdmVyZmxvdygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPdmVyZmxvdyBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3ZlcmZsb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ292ZXJmbG93LXgnOiBbeyAnb3ZlcmZsb3cteCc6IHNjYWxlT3ZlcmZsb3coKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogT3ZlcmZsb3cgWVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL292ZXJmbG93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdvdmVyZmxvdy15JzogW3sgJ292ZXJmbG93LXknOiBzY2FsZU92ZXJmbG93KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE92ZXJzY3JvbGwgQmVoYXZpb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vdmVyc2Nyb2xsLWJlaGF2aW9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIG92ZXJzY3JvbGw6IFt7IG92ZXJzY3JvbGw6IHNjYWxlT3ZlcnNjcm9sbCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPdmVyc2Nyb2xsIEJlaGF2aW9yIFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vdmVyc2Nyb2xsLWJlaGF2aW9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdvdmVyc2Nyb2xsLXgnOiBbeyAnb3ZlcnNjcm9sbC14Jzogc2NhbGVPdmVyc2Nyb2xsKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE92ZXJzY3JvbGwgQmVoYXZpb3IgWVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL292ZXJzY3JvbGwtYmVoYXZpb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ292ZXJzY3JvbGwteSc6IFt7ICdvdmVyc2Nyb2xsLXknOiBzY2FsZU92ZXJzY3JvbGwoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUG9zaXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wb3NpdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwb3NpdGlvbjogWydzdGF0aWMnLCAnZml4ZWQnLCAnYWJzb2x1dGUnLCAncmVsYXRpdmUnLCAnc3RpY2t5J10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluc2V0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGluc2V0OiBbeyBpbnNldDogc2NhbGVJbnNldCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBJbmxpbmVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2luc2V0LXgnOiBbeyAnaW5zZXQteCc6IHNjYWxlSW5zZXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgQmxvY2tcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2luc2V0LXknOiBbeyAnaW5zZXQteSc6IHNjYWxlSW5zZXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgSW5saW5lIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKiBAdG9kbyBjbGFzcyBncm91cCB3aWxsIGJlIHJlbmFtZWQgdG8gYGluc2V0LXNgIGluIG5leHQgbWFqb3IgcmVsZWFzZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBzdGFydDogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ2luc2V0LXMnOiBzY2FsZUluc2V0KCksXG4gICAgICAgICAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICAgICAgICAgKiBAZGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMi4wIGluIGZhdm9yIG9mIGBpbnNldC1zLSpgIHV0aWxpdGllcy5cbiAgICAgICAgICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTk2MTNcbiAgICAgICAgICAgICAgICAgICAgICovXG4gICAgICAgICAgICAgICAgICAgIHN0YXJ0OiBzY2FsZUluc2V0KCksXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluc2V0IElubGluZSBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqIEB0b2RvIGNsYXNzIGdyb3VwIHdpbGwgYmUgcmVuYW1lZCB0byBgaW5zZXQtZWAgaW4gbmV4dCBtYWpvciByZWxlYXNlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGVuZDogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ2luc2V0LWUnOiBzY2FsZUluc2V0KCksXG4gICAgICAgICAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICAgICAgICAgKiBAZGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMi4wIGluIGZhdm9yIG9mIGBpbnNldC1lLSpgIHV0aWxpdGllcy5cbiAgICAgICAgICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL3B1bGwvMTk2MTNcbiAgICAgICAgICAgICAgICAgICAgICovXG4gICAgICAgICAgICAgICAgICAgIGVuZDogc2NhbGVJbnNldCgpLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnNldCBCbG9jayBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnaW5zZXQtYnMnOiBbeyAnaW5zZXQtYnMnOiBzY2FsZUluc2V0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluc2V0IEJsb2NrIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnaW5zZXQtYmUnOiBbeyAnaW5zZXQtYmUnOiBzY2FsZUluc2V0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRvcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB0b3A6IFt7IHRvcDogc2NhbGVJbnNldCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBSaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RvcC1yaWdodC1ib3R0b20tbGVmdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICByaWdodDogW3sgcmlnaHQ6IHNjYWxlSW5zZXQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm90dG9tXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG9wLXJpZ2h0LWJvdHRvbS1sZWZ0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGJvdHRvbTogW3sgYm90dG9tOiBzY2FsZUluc2V0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIExlZnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90b3AtcmlnaHQtYm90dG9tLWxlZnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgbGVmdDogW3sgbGVmdDogc2NhbGVJbnNldCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBWaXNpYmlsaXR5XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdmlzaWJpbGl0eVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB2aXNpYmlsaXR5OiBbJ3Zpc2libGUnLCAnaW52aXNpYmxlJywgJ2NvbGxhcHNlJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFotSW5kZXhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy96LWluZGV4XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHo6IFt7IHo6IFtpc0ludGVnZXIsICdhdXRvJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIEZsZXhib3ggYW5kIEdyaWQgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGbGV4IEJhc2lzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmxleC1iYXNpc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBiYXNpczogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgYmFzaXM6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzRnJhY3Rpb24sXG4gICAgICAgICAgICAgICAgICAgICAgICAnZnVsbCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnYXV0bycsXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGVtZUNvbnRhaW5lcixcbiAgICAgICAgICAgICAgICAgICAgICAgIC4uLnNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCksXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZsZXggRGlyZWN0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmxleC1kaXJlY3Rpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2ZsZXgtZGlyZWN0aW9uJzogW3sgZmxleDogWydyb3cnLCAncm93LXJldmVyc2UnLCAnY29sJywgJ2NvbC1yZXZlcnNlJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZsZXggV3JhcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZsZXgtd3JhcFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZmxleC13cmFwJzogW3sgZmxleDogWydub3dyYXAnLCAnd3JhcCcsICd3cmFwLXJldmVyc2UnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmxleFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZsZXhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZmxleDogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgZmxleDogW1xuICAgICAgICAgICAgICAgICAgICAgICAgaXNOdW1iZXIsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0ZyYWN0aW9uLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2F1dG8nLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2luaXRpYWwnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZsZXggR3Jvd1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZsZXgtZ3Jvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBncm93OiBbeyBncm93OiBbJycsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRmxleCBTaHJpbmtcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mbGV4LXNocmlua1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBzaHJpbms6IFt7IHNocmluazogWycnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE9yZGVyXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3JkZXJcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgb3JkZXI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIG9yZGVyOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0ludGVnZXIsXG4gICAgICAgICAgICAgICAgICAgICAgICAnZmlyc3QnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2xhc3QnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyaWQgVGVtcGxhdGUgQ29sdW1uc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtdGVtcGxhdGUtY29sdW1uc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ3JpZC1jb2xzJzogW3sgJ2dyaWQtY29scyc6IHNjYWxlR3JpZFRlbXBsYXRlQ29sc1Jvd3MoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JpZCBDb2x1bW4gU3RhcnQgLyBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmlkLWNvbHVtblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29sLXN0YXJ0LWVuZCc6IFt7IGNvbDogc2NhbGVHcmlkQ29sUm93U3RhcnRBbmRFbmQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JpZCBDb2x1bW4gU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmlkLWNvbHVtblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY29sLXN0YXJ0JzogW3sgJ2NvbC1zdGFydCc6IHNjYWxlR3JpZENvbFJvd1N0YXJ0T3JFbmQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JpZCBDb2x1bW4gRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC1jb2x1bW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2NvbC1lbmQnOiBbeyAnY29sLWVuZCc6IHNjYWxlR3JpZENvbFJvd1N0YXJ0T3JFbmQoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JpZCBUZW1wbGF0ZSBSb3dzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JpZC10ZW1wbGF0ZS1yb3dzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdncmlkLXJvd3MnOiBbeyAnZ3JpZC1yb3dzJzogc2NhbGVHcmlkVGVtcGxhdGVDb2xzUm93cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIFJvdyBTdGFydCAvIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtcm93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3ctc3RhcnQtZW5kJzogW3sgcm93OiBzY2FsZUdyaWRDb2xSb3dTdGFydEFuZEVuZCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIFJvdyBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtcm93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3ctc3RhcnQnOiBbeyAncm93LXN0YXJ0Jzogc2NhbGVHcmlkQ29sUm93U3RhcnRPckVuZCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIFJvdyBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmlkLXJvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm93LWVuZCc6IFt7ICdyb3ctZW5kJzogc2NhbGVHcmlkQ29sUm93U3RhcnRPckVuZCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIEF1dG8gRmxvd1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtYXV0by1mbG93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdncmlkLWZsb3cnOiBbeyAnZ3JpZC1mbG93JzogWydyb3cnLCAnY29sJywgJ2RlbnNlJywgJ3Jvdy1kZW5zZScsICdjb2wtZGVuc2UnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JpZCBBdXRvIENvbHVtbnNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmlkLWF1dG8tY29sdW1uc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYXV0by1jb2xzJzogW3sgJ2F1dG8tY29scyc6IHNjYWxlR3JpZEF1dG9Db2xzUm93cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmlkIEF1dG8gUm93c1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyaWQtYXV0by1yb3dzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdhdXRvLXJvd3MnOiBbeyAnYXV0by1yb3dzJzogc2NhbGVHcmlkQXV0b0NvbHNSb3dzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdhcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dhcFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBnYXA6IFt7IGdhcDogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR2FwIFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9nYXBcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dhcC14JzogW3sgJ2dhcC14Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR2FwIFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9nYXBcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dhcC15JzogW3sgJ2dhcC15Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSnVzdGlmeSBDb250ZW50XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvanVzdGlmeS1jb250ZW50XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdqdXN0aWZ5LWNvbnRlbnQnOiBbeyBqdXN0aWZ5OiBbLi4uc2NhbGVBbGlnblByaW1hcnlBeGlzKCksICdub3JtYWwnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSnVzdGlmeSBJdGVtc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2p1c3RpZnktaXRlbXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2p1c3RpZnktaXRlbXMnOiBbeyAnanVzdGlmeS1pdGVtcyc6IFsuLi5zY2FsZUFsaWduU2Vjb25kYXJ5QXhpcygpLCAnbm9ybWFsJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEp1c3RpZnkgU2VsZlxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2p1c3RpZnktc2VsZlxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnanVzdGlmeS1zZWxmJzogW3sgJ2p1c3RpZnktc2VsZic6IFsnYXV0bycsIC4uLnNjYWxlQWxpZ25TZWNvbmRhcnlBeGlzKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBBbGlnbiBDb250ZW50XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYWxpZ24tY29udGVudFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYWxpZ24tY29udGVudCc6IFt7IGNvbnRlbnQ6IFsnbm9ybWFsJywgLi4uc2NhbGVBbGlnblByaW1hcnlBeGlzKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBBbGlnbiBJdGVtc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2FsaWduLWl0ZW1zXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdhbGlnbi1pdGVtcyc6IFt7IGl0ZW1zOiBbLi4uc2NhbGVBbGlnblNlY29uZGFyeUF4aXMoKSwgeyBiYXNlbGluZTogWycnLCAnbGFzdCddIH1dIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBBbGlnbiBTZWxmXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYWxpZ24tc2VsZlxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYWxpZ24tc2VsZic6IFtcbiAgICAgICAgICAgICAgICB7IHNlbGY6IFsnYXV0bycsIC4uLnNjYWxlQWxpZ25TZWNvbmRhcnlBeGlzKCksIHsgYmFzZWxpbmU6IFsnJywgJ2xhc3QnXSB9XSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGxhY2UgQ29udGVudFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BsYWNlLWNvbnRlbnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3BsYWNlLWNvbnRlbnQnOiBbeyAncGxhY2UtY29udGVudCc6IHNjYWxlQWxpZ25QcmltYXJ5QXhpcygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQbGFjZSBJdGVtc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BsYWNlLWl0ZW1zXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdwbGFjZS1pdGVtcyc6IFt7ICdwbGFjZS1pdGVtcyc6IFsuLi5zY2FsZUFsaWduU2Vjb25kYXJ5QXhpcygpLCAnYmFzZWxpbmUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGxhY2UgU2VsZlxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BsYWNlLXNlbGZcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3BsYWNlLXNlbGYnOiBbeyAncGxhY2Utc2VsZic6IFsnYXV0bycsIC4uLnNjYWxlQWxpZ25TZWNvbmRhcnlBeGlzKCldIH1dLFxuICAgICAgICAgICAgLy8gU3BhY2luZ1xuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQYWRkaW5nXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwOiBbeyBwOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQYWRkaW5nIElubGluZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcHg6IFt7IHB4OiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQYWRkaW5nIEJsb2NrXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBweTogW3sgcHk6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgSW5saW5lIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwczogW3sgcHM6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgSW5saW5lIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcGU6IFt7IHBlOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQYWRkaW5nIEJsb2NrIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwYnM6IFt7IHBiczogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGFkZGluZyBCbG9jayBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHBiZTogW3sgcGJlOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQYWRkaW5nIFRvcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcHQ6IFt7IHB0OiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQYWRkaW5nIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwcjogW3sgcHI6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgQm90dG9tXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwYjogW3sgcGI6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFBhZGRpbmcgTGVmdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcGw6IFt7IHBsOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW5cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgbTogW3sgbTogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIElubGluZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBteDogW3sgbXg6IHNjYWxlTWFyZ2luKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpbiBCbG9ja1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBteTogW3sgbXk6IHNjYWxlTWFyZ2luKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpbiBJbmxpbmUgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgbXM6IFt7IG1zOiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW4gSW5saW5lIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBtZTogW3sgbWU6IHNjYWxlTWFyZ2luKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpbiBCbG9jayBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBtYnM6IFt7IG1iczogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIEJsb2NrIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBtYmU6IFt7IG1iZTogc2NhbGVNYXJnaW4oKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFyZ2luIFRvcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBtdDogW3sgbXQ6IHNjYWxlTWFyZ2luKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpbiBSaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBtcjogW3sgbXI6IHNjYWxlTWFyZ2luKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hcmdpbiBCb3R0b21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgbWI6IFt7IG1iOiBzY2FsZU1hcmdpbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXJnaW4gTGVmdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBtbDogW3sgbWw6IHNjYWxlTWFyZ2luKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNwYWNlIEJldHdlZW4gWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpbiNhZGRpbmctc3BhY2UtYmV0d2Vlbi1jaGlsZHJlblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc3BhY2UteCc6IFt7ICdzcGFjZS14Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU3BhY2UgQmV0d2VlbiBYIFJldmVyc2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW4jYWRkaW5nLXNwYWNlLWJldHdlZW4tY2hpbGRyZW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NwYWNlLXgtcmV2ZXJzZSc6IFsnc3BhY2UteC1yZXZlcnNlJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNwYWNlIEJldHdlZW4gWVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hcmdpbiNhZGRpbmctc3BhY2UtYmV0d2Vlbi1jaGlsZHJlblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc3BhY2UteSc6IFt7ICdzcGFjZS15Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU3BhY2UgQmV0d2VlbiBZIFJldmVyc2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXJnaW4jYWRkaW5nLXNwYWNlLWJldHdlZW4tY2hpbGRyZW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NwYWNlLXktcmV2ZXJzZSc6IFsnc3BhY2UteS1yZXZlcnNlJ10sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gU2l6aW5nIC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvd2lkdGgjc2V0dGluZy1ib3RoLXdpZHRoLWFuZC1oZWlnaHRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc2l6ZTogW3sgc2l6ZTogc2NhbGVTaXppbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5saW5lIFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9pbmxpbmUtc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnaW5saW5lLXNpemUnOiBbeyBpbmxpbmU6IFsnYXV0bycsIC4uLnNjYWxlU2l6aW5nSW5saW5lKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNaW4tSW5saW5lIFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9taW4taW5saW5lLXNpemVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21pbi1pbmxpbmUtc2l6ZSc6IFt7ICdtaW4taW5saW5lJzogWydhdXRvJywgLi4uc2NhbGVTaXppbmdJbmxpbmUoKV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1heC1JbmxpbmUgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21heC1pbmxpbmUtc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWF4LWlubGluZS1zaXplJzogW3sgJ21heC1pbmxpbmUnOiBbJ25vbmUnLCAuLi5zY2FsZVNpemluZ0lubGluZSgpXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmxvY2sgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2Jsb2NrLXNpemVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2Jsb2NrLXNpemUnOiBbeyBibG9jazogWydhdXRvJywgLi4uc2NhbGVTaXppbmdCbG9jaygpXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWluLUJsb2NrIFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9taW4tYmxvY2stc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWluLWJsb2NrLXNpemUnOiBbeyAnbWluLWJsb2NrJzogWydhdXRvJywgLi4uc2NhbGVTaXppbmdCbG9jaygpXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWF4LUJsb2NrIFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXgtYmxvY2stc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWF4LWJsb2NrLXNpemUnOiBbeyAnbWF4LWJsb2NrJzogWydub25lJywgLi4uc2NhbGVTaXppbmdCbG9jaygpXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogV2lkdGhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy93aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB3OiBbeyB3OiBbdGhlbWVDb250YWluZXIsICdzY3JlZW4nLCAuLi5zY2FsZVNpemluZygpXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWluLVdpZHRoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWluLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtaW4tdyc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICdtaW4tdyc6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lQ29udGFpbmVyLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3NjcmVlbicsXG4gICAgICAgICAgICAgICAgICAgICAgICAvKiogRGVwcmVjYXRlZC4gQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzLmNvbS9pc3N1ZXMvMjAyNyNpc3N1ZWNvbW1lbnQtMjYyMDE1Mjc1NyAqL1xuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgLi4uc2NhbGVTaXppbmcoKSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWF4LVdpZHRoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWF4LXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXgtdyc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICdtYXgtdyc6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lQ29udGFpbmVyLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3NjcmVlbicsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAvKiogRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wLiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MuY29tL2lzc3Vlcy8yMDI3I2lzc3VlY29tbWVudC0yNjIwMTUyNzU3ICovXG4gICAgICAgICAgICAgICAgICAgICAgICAncHJvc2UnLFxuICAgICAgICAgICAgICAgICAgICAgICAgLyoqIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMC4gQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzLmNvbS9pc3N1ZXMvMjAyNyNpc3N1ZWNvbW1lbnQtMjYyMDE1Mjc1NyAqL1xuICAgICAgICAgICAgICAgICAgICAgICAgeyBzY3JlZW46IFt0aGVtZUJyZWFrcG9pbnRdIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAuLi5zY2FsZVNpemluZygpLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBIZWlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9oZWlnaHRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgaDogW3sgaDogWydzY3JlZW4nLCAnbGgnLCAuLi5zY2FsZVNpemluZygpXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWluLUhlaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21pbi1oZWlnaHRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21pbi1oJzogW3sgJ21pbi1oJzogWydzY3JlZW4nLCAnbGgnLCAnbm9uZScsIC4uLnNjYWxlU2l6aW5nKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXgtSGVpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWF4LWhlaWdodFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWF4LWgnOiBbeyAnbWF4LWgnOiBbJ3NjcmVlbicsICdsaCcsICdub25lJywgLi4uc2NhbGVTaXppbmcoKV0gfV0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIFR5cG9ncmFwaHkgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXNpemVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2ZvbnQtc2l6ZSc6IFtcbiAgICAgICAgICAgICAgICB7IHRleHQ6IFsnYmFzZScsIHRoZW1lVGV4dCwgaXNBcmJpdHJhcnlWYXJpYWJsZUxlbmd0aCwgaXNBcmJpdHJhcnlMZW5ndGhdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IFNtb290aGluZ1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtc21vb3RoaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmb250LXNtb290aGluZyc6IFsnYW50aWFsaWFzZWQnLCAnc3VicGl4ZWwtYW50aWFsaWFzZWQnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBTdHlsZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtc3R5bGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2ZvbnQtc3R5bGUnOiBbJ2l0YWxpYycsICdub3QtaXRhbGljJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgV2VpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC13ZWlnaHRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2ZvbnQtd2VpZ2h0JzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgZm9udDogW3RoZW1lRm9udFdlaWdodCwgaXNBcmJpdHJhcnlWYXJpYWJsZVdlaWdodCwgaXNBcmJpdHJhcnlXZWlnaHRdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IFN0cmV0Y2hcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXN0cmV0Y2hcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2ZvbnQtc3RyZXRjaCc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICdmb250LXN0cmV0Y2gnOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAndWx0cmEtY29uZGVuc2VkJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdleHRyYS1jb25kZW5zZWQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2NvbmRlbnNlZCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc2VtaS1jb25kZW5zZWQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vcm1hbCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc2VtaS1leHBhbmRlZCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnZXhwYW5kZWQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2V4dHJhLWV4cGFuZGVkJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd1bHRyYS1leHBhbmRlZCcsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc1BlcmNlbnQsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBGYW1pbHlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LWZhbWlseVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZm9udC1mYW1pbHknOiBbXG4gICAgICAgICAgICAgICAgeyBmb250OiBbaXNBcmJpdHJhcnlWYXJpYWJsZUZhbWlseU5hbWUsIGlzQXJiaXRyYXJ5RmFtaWx5TmFtZSwgdGhlbWVGb250XSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBGZWF0dXJlIFNldHRpbmdzXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC1mZWF0dXJlLXNldHRpbmdzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmb250LWZlYXR1cmVzJzogW3sgJ2ZvbnQtZmVhdHVyZXMnOiBbaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgVmFyaWFudCBOdW1lcmljXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC12YXJpYW50LW51bWVyaWNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2Z2bi1ub3JtYWwnOiBbJ25vcm1hbC1udW1zJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgVmFyaWFudCBOdW1lcmljXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC12YXJpYW50LW51bWVyaWNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2Z2bi1vcmRpbmFsJzogWydvcmRpbmFsJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgVmFyaWFudCBOdW1lcmljXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC12YXJpYW50LW51bWVyaWNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2Z2bi1zbGFzaGVkLXplcm8nOiBbJ3NsYXNoZWQtemVybyddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb250IFZhcmlhbnQgTnVtZXJpY1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZvbnQtdmFyaWFudC1udW1lcmljXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdmdm4tZmlndXJlJzogWydsaW5pbmctbnVtcycsICdvbGRzdHlsZS1udW1zJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZvbnQgVmFyaWFudCBOdW1lcmljXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9udC12YXJpYW50LW51bWVyaWNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2Z2bi1zcGFjaW5nJzogWydwcm9wb3J0aW9uYWwtbnVtcycsICd0YWJ1bGFyLW51bXMnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRm9udCBWYXJpYW50IE51bWVyaWNcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9mb250LXZhcmlhbnQtbnVtZXJpY1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZnZuLWZyYWN0aW9uJzogWydkaWFnb25hbC1mcmFjdGlvbnMnLCAnc3RhY2tlZC1mcmFjdGlvbnMnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTGV0dGVyIFNwYWNpbmdcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9sZXR0ZXItc3BhY2luZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB0cmFja2luZzogW3sgdHJhY2tpbmc6IFt0aGVtZVRyYWNraW5nLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTGluZSBDbGFtcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2xpbmUtY2xhbXBcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2xpbmUtY2xhbXAnOiBbXG4gICAgICAgICAgICAgICAgeyAnbGluZS1jbGFtcCc6IFtpc051bWJlciwgJ25vbmUnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTGluZSBIZWlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9saW5lLWhlaWdodFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBsZWFkaW5nOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBsZWFkaW5nOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAvKiogRGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wLiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MuY29tL2lzc3Vlcy8yMDI3I2lzc3VlY29tbWVudC0yNjIwMTUyNzU3ICovXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGVtZUxlYWRpbmcsXG4gICAgICAgICAgICAgICAgICAgICAgICAuLi5zY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBMaXN0IFN0eWxlIEltYWdlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbGlzdC1zdHlsZS1pbWFnZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbGlzdC1pbWFnZSc6IFt7ICdsaXN0LWltYWdlJzogWydub25lJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIExpc3QgU3R5bGUgUG9zaXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9saXN0LXN0eWxlLXBvc2l0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdsaXN0LXN0eWxlLXBvc2l0aW9uJzogW3sgbGlzdDogWydpbnNpZGUnLCAnb3V0c2lkZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBMaXN0IFN0eWxlIFR5cGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9saXN0LXN0eWxlLXR5cGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2xpc3Qtc3R5bGUtdHlwZSc6IFtcbiAgICAgICAgICAgICAgICB7IGxpc3Q6IFsnZGlzYycsICdkZWNpbWFsJywgJ25vbmUnLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBBbGlnbm1lbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LWFsaWduXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0ZXh0LWFsaWdubWVudCc6IFt7IHRleHQ6IFsnbGVmdCcsICdjZW50ZXInLCAncmlnaHQnLCAnanVzdGlmeScsICdzdGFydCcsICdlbmQnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGxhY2Vob2xkZXIgQ29sb3JcbiAgICAgICAgICAgICAqIEBkZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2My4wLjBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly92My50YWlsd2luZGNzcy5jb20vZG9jcy9wbGFjZWhvbGRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncGxhY2Vob2xkZXItY29sb3InOiBbeyBwbGFjZWhvbGRlcjogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGV4dC1jb2xvcic6IFt7IHRleHQ6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBEZWNvcmF0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1kZWNvcmF0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0ZXh0LWRlY29yYXRpb24nOiBbJ3VuZGVybGluZScsICdvdmVybGluZScsICdsaW5lLXRocm91Z2gnLCAnbm8tdW5kZXJsaW5lJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgRGVjb3JhdGlvbiBTdHlsZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtZGVjb3JhdGlvbi1zdHlsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGV4dC1kZWNvcmF0aW9uLXN0eWxlJzogW3sgZGVjb3JhdGlvbjogWy4uLnNjYWxlTGluZVN0eWxlKCksICd3YXZ5J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgRGVjb3JhdGlvbiBUaGlja25lc3NcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LWRlY29yYXRpb24tdGhpY2tuZXNzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0ZXh0LWRlY29yYXRpb24tdGhpY2tuZXNzJzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgZGVjb3JhdGlvbjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgaXNOdW1iZXIsXG4gICAgICAgICAgICAgICAgICAgICAgICAnZnJvbS1mb250JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdhdXRvJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVMZW5ndGgsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlUG9zaXRpb24sXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeUxlbmd0aCxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBEZWNvcmF0aW9uIENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1kZWNvcmF0aW9uLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0ZXh0LWRlY29yYXRpb24tY29sb3InOiBbeyBkZWNvcmF0aW9uOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgVW5kZXJsaW5lIE9mZnNldFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtdW5kZXJsaW5lLW9mZnNldFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndW5kZXJsaW5lLW9mZnNldCc6IFtcbiAgICAgICAgICAgICAgICB7ICd1bmRlcmxpbmUtb2Zmc2V0JzogW2lzTnVtYmVyLCAnYXV0bycsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IFRyYW5zZm9ybVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtdHJhbnNmb3JtXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0ZXh0LXRyYW5zZm9ybSc6IFsndXBwZXJjYXNlJywgJ2xvd2VyY2FzZScsICdjYXBpdGFsaXplJywgJ25vcm1hbC1jYXNlJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgT3ZlcmZsb3dcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LW92ZXJmbG93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0ZXh0LW92ZXJmbG93JzogWyd0ZXh0LWVsbGlwc2lzJywgJ3RleHQtY2xpcCddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcnVuY2F0ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtb3ZlcmZsb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgdHJ1bmNhdGU6IFsndHJ1bmNhdGUnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBXcmFwXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC13cmFwXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0ZXh0LXdyYXAnOiBbeyB0ZXh0OiBbJ3dyYXAnLCAnbm93cmFwJywgJ2JhbGFuY2UnLCAncHJldHR5J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRleHQgSW5kZW50XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGV4dC1pbmRlbnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgaW5kZW50OiBbeyBpbmRlbnQ6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRhYiBTaXplXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdGFiLXNpemVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RhYi1zaXplJzogW3sgdGFiOiBbaXNJbnRlZ2VyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVmVydGljYWwgQWxpZ25tZW50XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdmVydGljYWwtYWxpZ25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3ZlcnRpY2FsLWFsaWduJzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgYWxpZ246IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICdiYXNlbGluZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAndG9wJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdtaWRkbGUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2JvdHRvbScsXG4gICAgICAgICAgICAgICAgICAgICAgICAndGV4dC10b3AnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3RleHQtYm90dG9tJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdzdWInLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3N1cGVyJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhbHVlLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBXaGl0ZXNwYWNlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvd2hpdGVzcGFjZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB3aGl0ZXNwYWNlOiBbXG4gICAgICAgICAgICAgICAgeyB3aGl0ZXNwYWNlOiBbJ25vcm1hbCcsICdub3dyYXAnLCAncHJlJywgJ3ByZS1saW5lJywgJ3ByZS13cmFwJywgJ2JyZWFrLXNwYWNlcyddIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBXb3JkIEJyZWFrXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvd29yZC1icmVha1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBicmVhazogW3sgYnJlYWs6IFsnbm9ybWFsJywgJ3dvcmRzJywgJ2FsbCcsICdrZWVwJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE92ZXJmbG93IFdyYXBcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vdmVyZmxvdy13cmFwXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHdyYXA6IFt7IHdyYXA6IFsnYnJlYWstd29yZCcsICdhbnl3aGVyZScsICdub3JtYWwnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSHlwaGVuc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2h5cGhlbnNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgaHlwaGVuczogW3sgaHlwaGVuczogWydub25lJywgJ21hbnVhbCcsICdhdXRvJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbnRlbnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9jb250ZW50XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGNvbnRlbnQ6IFt7IGNvbnRlbnQ6IFsnbm9uZScsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gQmFja2dyb3VuZHMgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2dyb3VuZCBBdHRhY2htZW50XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2dyb3VuZC1hdHRhY2htZW50XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1hdHRhY2htZW50JzogW3sgYmc6IFsnZml4ZWQnLCAnbG9jYWwnLCAnc2Nyb2xsJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tncm91bmQgQ2xpcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tncm91bmQtY2xpcFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmctY2xpcCc6IFt7ICdiZy1jbGlwJzogWydib3JkZXInLCAncGFkZGluZycsICdjb250ZW50JywgJ3RleHQnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2dyb3VuZCBPcmlnaW5cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZ3JvdW5kLW9yaWdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmctb3JpZ2luJzogW3sgJ2JnLW9yaWdpbic6IFsnYm9yZGVyJywgJ3BhZGRpbmcnLCAnY29udGVudCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZ3JvdW5kIFBvc2l0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2dyb3VuZC1wb3NpdGlvblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmctcG9zaXRpb24nOiBbeyBiZzogc2NhbGVCZ1Bvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tncm91bmQgUmVwZWF0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2dyb3VuZC1yZXBlYXRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JnLXJlcGVhdCc6IFt7IGJnOiBzY2FsZUJnUmVwZWF0KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tncm91bmQgU2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tncm91bmQtc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmctc2l6ZSc6IFt7IGJnOiBzY2FsZUJnU2l6ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZ3JvdW5kIEltYWdlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2dyb3VuZC1pbWFnZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmctaW1hZ2UnOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBiZzogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpbmVhcjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7IHRvOiBbJ3QnLCAndHInLCAncicsICdicicsICdiJywgJ2JsJywgJ2wnLCAndGwnXSB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc0ludGVnZXIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByYWRpYWw6IFsnJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uaWM6IFsnJywgaXNJbnRlZ2VyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSxcbiAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlSW1hZ2UsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeUltYWdlLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZ3JvdW5kIENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2dyb3VuZC1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmctY29sb3InOiBbeyBiZzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmFkaWVudCBDb2xvciBTdG9wcyBGcm9tIFBvc2l0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JhZGllbnQtY29sb3Itc3RvcHNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dyYWRpZW50LWZyb20tcG9zJzogW3sgZnJvbTogc2NhbGVHcmFkaWVudFN0b3BQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmFkaWVudCBDb2xvciBTdG9wcyBWaWEgUG9zaXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmFkaWVudC1jb2xvci1zdG9wc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ3JhZGllbnQtdmlhLXBvcyc6IFt7IHZpYTogc2NhbGVHcmFkaWVudFN0b3BQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmFkaWVudCBDb2xvciBTdG9wcyBUbyBQb3NpdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyYWRpZW50LWNvbG9yLXN0b3BzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdncmFkaWVudC10by1wb3MnOiBbeyB0bzogc2NhbGVHcmFkaWVudFN0b3BQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBHcmFkaWVudCBDb2xvciBTdG9wcyBGcm9tXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZ3JhZGllbnQtY29sb3Itc3RvcHNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2dyYWRpZW50LWZyb20nOiBbeyBmcm9tOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyYWRpZW50IENvbG9yIFN0b3BzIFZpYVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyYWRpZW50LWNvbG9yLXN0b3BzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdncmFkaWVudC12aWEnOiBbeyB2aWE6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogR3JhZGllbnQgQ29sb3IgU3RvcHMgVG9cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ncmFkaWVudC1jb2xvci1zdG9wc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZ3JhZGllbnQtdG8nOiBbeyB0bzogc2NhbGVDb2xvcigpIH1dLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBCb3JkZXJzIC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1c1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgcm91bmRlZDogW3sgcm91bmRlZDogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtcyc6IFt7ICdyb3VuZGVkLXMnOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtZSc6IFt7ICdyb3VuZGVkLWUnOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIFRvcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtdCc6IFt7ICdyb3VuZGVkLXQnOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1yJzogW3sgJ3JvdW5kZWQtcic6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgQm90dG9tXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1iJzogW3sgJ3JvdW5kZWQtYic6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgTGVmdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtbCc6IFt7ICdyb3VuZGVkLWwnOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIFN0YXJ0IFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1zcyc6IFt7ICdyb3VuZGVkLXNzJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBTdGFydCBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLXNlJzogW3sgJ3JvdW5kZWQtc2UnOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIEVuZCBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLWVlJzogW3sgJ3JvdW5kZWQtZWUnOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIEVuZCBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtZXMnOiBbeyAncm91bmRlZC1lcyc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgVG9wIExlZnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItcmFkaXVzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyb3VuZGVkLXRsJzogW3sgJ3JvdW5kZWQtdGwnOiBzY2FsZVJhZGl1cygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgUmFkaXVzIFRvcCBSaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtdHInOiBbeyAncm91bmRlZC10cic6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBSYWRpdXMgQm90dG9tIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXJhZGl1c1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm91bmRlZC1icic6IFt7ICdyb3VuZGVkLWJyJzogc2NhbGVSYWRpdXMoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFJhZGl1cyBCb3R0b20gTGVmdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1yYWRpdXNcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3JvdW5kZWQtYmwnOiBbeyAncm91bmRlZC1ibCc6IHNjYWxlUmFkaXVzKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXcnOiBbeyBib3JkZXI6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFdpZHRoIElubGluZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXcteCc6IFt7ICdib3JkZXIteCc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFdpZHRoIEJsb2NrXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy15JzogW3sgJ2JvcmRlci15Jzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggSW5saW5lIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy1zJzogW3sgJ2JvcmRlci1zJzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggSW5saW5lIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXctZSc6IFt7ICdib3JkZXItZSc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFdpZHRoIEJsb2NrIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy1icyc6IFt7ICdib3JkZXItYnMnOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBXaWR0aCBCbG9jayBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci13LWJlJzogW3sgJ2JvcmRlci1iZSc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFdpZHRoIFRvcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXctdCc6IFt7ICdib3JkZXItdCc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFdpZHRoIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy1yJzogW3sgJ2JvcmRlci1yJzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggQm90dG9tXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItdy1iJzogW3sgJ2JvcmRlci1iJzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgV2lkdGggTGVmdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXctbCc6IFt7ICdib3JkZXItbCc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRGl2aWRlIFdpZHRoIFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGgjYmV0d2Vlbi1jaGlsZHJlblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZGl2aWRlLXgnOiBbeyAnZGl2aWRlLXgnOiBzY2FsZUJvcmRlcldpZHRoKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIERpdmlkZSBXaWR0aCBYIFJldmVyc2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItd2lkdGgjYmV0d2Vlbi1jaGlsZHJlblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZGl2aWRlLXgtcmV2ZXJzZSc6IFsnZGl2aWRlLXgtcmV2ZXJzZSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBEaXZpZGUgV2lkdGggWVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aCNiZXR3ZWVuLWNoaWxkcmVuXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdkaXZpZGUteSc6IFt7ICdkaXZpZGUteSc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogRGl2aWRlIFdpZHRoIFkgUmV2ZXJzZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci13aWR0aCNiZXR3ZWVuLWNoaWxkcmVuXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdkaXZpZGUteS1yZXZlcnNlJzogWydkaXZpZGUteS1yZXZlcnNlJ10sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBTdHlsZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1zdHlsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLXN0eWxlJzogW3sgYm9yZGVyOiBbLi4uc2NhbGVMaW5lU3R5bGUoKSwgJ2hpZGRlbicsICdub25lJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIERpdmlkZSBTdHlsZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1zdHlsZSNzZXR0aW5nLXRoZS1kaXZpZGVyLXN0eWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdkaXZpZGUtc3R5bGUnOiBbeyBkaXZpZGU6IFsuLi5zY2FsZUxpbmVTdHlsZSgpLCAnaGlkZGVuJywgJ25vbmUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItY29sb3InOiBbeyBib3JkZXI6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIElubGluZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXgnOiBbeyAnYm9yZGVyLXgnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xvciBCbG9ja1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXknOiBbeyAnYm9yZGVyLXknOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xvciBJbmxpbmUgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1zJzogW3sgJ2JvcmRlci1zJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3IgSW5saW5lIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLWUnOiBbeyAnYm9yZGVyLWUnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xvciBCbG9jayBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLWJzJzogW3sgJ2JvcmRlci1icyc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIEJsb2NrIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLWJlJzogW3sgJ2JvcmRlci1iZSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIENvbG9yIFRvcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXQnOiBbeyAnYm9yZGVyLXQnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xvciBSaWdodFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXInOiBbeyAnYm9yZGVyLXInOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xvciBCb3R0b21cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3JkZXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1iJzogW3sgJ2JvcmRlci1iJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgQ29sb3IgTGVmdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbG9yLWwnOiBbeyAnYm9yZGVyLWwnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIERpdmlkZSBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2RpdmlkZS1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZGl2aWRlLWNvbG9yJzogW3sgZGl2aWRlOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE91dGxpbmUgU3R5bGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vdXRsaW5lLXN0eWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdvdXRsaW5lLXN0eWxlJzogW3sgb3V0bGluZTogWy4uLnNjYWxlTGluZVN0eWxlKCksICdub25lJywgJ2hpZGRlbiddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPdXRsaW5lIE9mZnNldFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL291dGxpbmUtb2Zmc2V0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdvdXRsaW5lLW9mZnNldCc6IFtcbiAgICAgICAgICAgICAgICB7ICdvdXRsaW5lLW9mZnNldCc6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE91dGxpbmUgV2lkdGhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vdXRsaW5lLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdvdXRsaW5lLXcnOiBbXG4gICAgICAgICAgICAgICAgeyBvdXRsaW5lOiBbJycsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlTGVuZ3RoLCBpc0FyYml0cmFyeUxlbmd0aF0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE91dGxpbmUgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9vdXRsaW5lLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdvdXRsaW5lLWNvbG9yJzogW3sgb3V0bGluZTogc2NhbGVDb2xvcigpIH1dLFxuXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBFZmZlY3RzIC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tXG5cbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm94IFNoYWRvd1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JveC1zaGFkb3dcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc2hhZG93OiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBzaGFkb3c6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMFxuICAgICAgICAgICAgICAgICAgICAgICAgJycsXG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2NC4wLjBcbiAgICAgICAgICAgICAgICAgICAgICAgICdpbm5lcicsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGVtZVNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm94IFNoYWRvdyBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JveC1zaGFkb3cjc2V0dGluZy10aGUtc2hhZG93LWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzaGFkb3ctY29sb3InOiBbeyBzaGFkb3c6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgQm94IFNoYWRvd1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JveC1zaGFkb3cjYWRkaW5nLWFuLWluc2V0LXNoYWRvd1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnaW5zZXQtc2hhZG93JzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgJ2luc2V0LXNoYWRvdyc6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lSW5zZXRTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlU2hhZG93LFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluc2V0IEJveCBTaGFkb3cgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3gtc2hhZG93I3NldHRpbmctdGhlLWluc2V0LXNoYWRvdy1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnaW5zZXQtc2hhZG93LWNvbG9yJzogW3sgJ2luc2V0LXNoYWRvdyc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUmluZyBXaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JveC1zaGFkb3cjYWRkaW5nLWEtcmluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncmluZy13JzogW3sgcmluZzogc2NhbGVCb3JkZXJXaWR0aCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBSaW5nIFdpZHRoIEluc2V0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdjMudGFpbHdpbmRjc3MuY29tL2RvY3MvcmluZy13aWR0aCNpbnNldC1yaW5nc1xuICAgICAgICAgICAgICogQGRlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL2dpdGh1Yi5jb20vdGFpbHdpbmRsYWJzL3RhaWx3aW5kY3NzL2Jsb2IvdjQuMC4wL3BhY2thZ2VzL3RhaWx3aW5kY3NzL3NyYy91dGlsaXRpZXMudHMjTDQxNThcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Jpbmctdy1pbnNldCc6IFsncmluZy1pbnNldCddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBSaW5nIENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm94LXNoYWRvdyNzZXR0aW5nLXRoZS1yaW5nLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdyaW5nLWNvbG9yJzogW3sgcmluZzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBSaW5nIE9mZnNldCBXaWR0aFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3YzLnRhaWx3aW5kY3NzLmNvbS9kb2NzL3Jpbmctb2Zmc2V0LXdpZHRoXG4gICAgICAgICAgICAgKiBAZGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvYmxvYi92NC4wLjAvcGFja2FnZXMvdGFpbHdpbmRjc3Mvc3JjL3V0aWxpdGllcy50cyNMNDE1OFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncmluZy1vZmZzZXQtdyc6IFt7ICdyaW5nLW9mZnNldCc6IFtpc051bWJlciwgaXNBcmJpdHJhcnlMZW5ndGhdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBSaW5nIE9mZnNldCBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3YzLnRhaWx3aW5kY3NzLmNvbS9kb2NzL3Jpbmctb2Zmc2V0LWNvbG9yXG4gICAgICAgICAgICAgKiBAZGVwcmVjYXRlZCBzaW5jZSBUYWlsd2luZCBDU1MgdjQuMC4wXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvYmxvYi92NC4wLjAvcGFja2FnZXMvdGFpbHdpbmRjc3Mvc3JjL3V0aWxpdGllcy50cyNMNDE1OFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncmluZy1vZmZzZXQtY29sb3InOiBbeyAncmluZy1vZmZzZXQnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEluc2V0IFJpbmcgV2lkdGhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9ib3gtc2hhZG93I2FkZGluZy1hbi1pbnNldC1yaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdpbnNldC1yaW5nLXcnOiBbeyAnaW5zZXQtcmluZyc6IHNjYWxlQm9yZGVyV2lkdGgoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogSW5zZXQgUmluZyBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JveC1zaGFkb3cjc2V0dGluZy10aGUtaW5zZXQtcmluZy1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnaW5zZXQtcmluZy1jb2xvcic6IFt7ICdpbnNldC1yaW5nJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUZXh0IFNoYWRvd1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RleHQtc2hhZG93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0ZXh0LXNoYWRvdyc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICd0ZXh0LXNoYWRvdyc6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoZW1lVGV4dFNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVNoYWRvdyxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVGV4dCBTaGFkb3cgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90ZXh0LXNoYWRvdyNzZXR0aW5nLXRoZS1zaGFkb3ctY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RleHQtc2hhZG93LWNvbG9yJzogW3sgJ3RleHQtc2hhZG93Jzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBPcGFjaXR5XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvb3BhY2l0eVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBvcGFjaXR5OiBbeyBvcGFjaXR5OiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNaXggQmxlbmQgTW9kZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21peC1ibGVuZC1tb2RlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtaXgtYmxlbmQnOiBbeyAnbWl4LWJsZW5kJzogWy4uLnNjYWxlQmxlbmRNb2RlKCksICdwbHVzLWRhcmtlcicsICdwbHVzLWxpZ2h0ZXInXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2dyb3VuZCBCbGVuZCBNb2RlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2dyb3VuZC1ibGVuZC1tb2RlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiZy1ibGVuZCc6IFt7ICdiZy1ibGVuZCc6IHNjYWxlQmxlbmRNb2RlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hc2sgQ2xpcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hc2stY2xpcFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay1jbGlwJzogW1xuICAgICAgICAgICAgICAgIHsgJ21hc2stY2xpcCc6IFsnYm9yZGVyJywgJ3BhZGRpbmcnLCAnY29udGVudCcsICdmaWxsJywgJ3N0cm9rZScsICd2aWV3J10gfSxcbiAgICAgICAgICAgICAgICAnbWFzay1uby1jbGlwJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hc2sgQ29tcG9zaXRlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay1jb21wb3NpdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2stY29tcG9zaXRlJzogW3sgbWFzazogWydhZGQnLCAnc3VidHJhY3QnLCAnaW50ZXJzZWN0JywgJ2V4Y2x1ZGUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBJbWFnZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hc2staW1hZ2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2staW1hZ2UtbGluZWFyLXBvcyc6IFtcbiAgICAgICAgICAgICAgICB7ICdtYXNrLWxpbmVhcic6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1saW5lYXItZnJvbS1wb3MnOiBbeyAnbWFzay1saW5lYXItZnJvbSc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWxpbmVhci10by1wb3MnOiBbeyAnbWFzay1saW5lYXItdG8nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1saW5lYXItZnJvbS1jb2xvcic6IFt7ICdtYXNrLWxpbmVhci1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtbGluZWFyLXRvLWNvbG9yJzogW3sgJ21hc2stbGluZWFyLXRvJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtdC1mcm9tLXBvcyc6IFt7ICdtYXNrLXQtZnJvbSc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXQtdG8tcG9zJzogW3sgJ21hc2stdC10byc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXQtZnJvbS1jb2xvcic6IFt7ICdtYXNrLXQtZnJvbSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXQtdG8tY29sb3InOiBbeyAnbWFzay10LXRvJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2Utci1mcm9tLXBvcyc6IFt7ICdtYXNrLXItZnJvbSc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXItdG8tcG9zJzogW3sgJ21hc2stci10byc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXItZnJvbS1jb2xvcic6IFt7ICdtYXNrLXItZnJvbSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXItdG8tY29sb3InOiBbeyAnbWFzay1yLXRvJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtYi1mcm9tLXBvcyc6IFt7ICdtYXNrLWItZnJvbSc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWItdG8tcG9zJzogW3sgJ21hc2stYi10byc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWItZnJvbS1jb2xvcic6IFt7ICdtYXNrLWItZnJvbSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWItdG8tY29sb3InOiBbeyAnbWFzay1iLXRvJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtbC1mcm9tLXBvcyc6IFt7ICdtYXNrLWwtZnJvbSc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWwtdG8tcG9zJzogW3sgJ21hc2stbC10byc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWwtZnJvbS1jb2xvcic6IFt7ICdtYXNrLWwtZnJvbSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWwtdG8tY29sb3InOiBbeyAnbWFzay1sLXRvJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteC1mcm9tLXBvcyc6IFt7ICdtYXNrLXgtZnJvbSc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXgtdG8tcG9zJzogW3sgJ21hc2steC10byc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXgtZnJvbS1jb2xvcic6IFt7ICdtYXNrLXgtZnJvbSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXgtdG8tY29sb3InOiBbeyAnbWFzay14LXRvJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteS1mcm9tLXBvcyc6IFt7ICdtYXNrLXktZnJvbSc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXktdG8tcG9zJzogW3sgJ21hc2steS10byc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXktZnJvbS1jb2xvcic6IFt7ICdtYXNrLXktZnJvbSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXktdG8tY29sb3InOiBbeyAnbWFzay15LXRvJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtcmFkaWFsJzogW3sgJ21hc2stcmFkaWFsJzogW2lzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtcmFkaWFsLWZyb20tcG9zJzogW3sgJ21hc2stcmFkaWFsLWZyb20nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1yYWRpYWwtdG8tcG9zJzogW3sgJ21hc2stcmFkaWFsLXRvJzogc2NhbGVNYXNrSW1hZ2VQb3NpdGlvbigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtcmFkaWFsLWZyb20tY29sb3InOiBbeyAnbWFzay1yYWRpYWwtZnJvbSc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXJhZGlhbC10by1jb2xvcic6IFt7ICdtYXNrLXJhZGlhbC10byc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXJhZGlhbC1zaGFwZSc6IFt7IG1hc2s6IFsnY2lyY2xlJywgJ2VsbGlwc2UnXSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLXJhZGlhbC1zaXplJzogW1xuICAgICAgICAgICAgICAgIHsgJ21hc2stcmFkaWFsJzogW3sgY2xvc2VzdDogWydzaWRlJywgJ2Nvcm5lciddLCBmYXJ0aGVzdDogWydzaWRlJywgJ2Nvcm5lciddIH1dIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtcmFkaWFsLXBvcyc6IFt7ICdtYXNrLXJhZGlhbC1hdCc6IHNjYWxlUG9zaXRpb25XaXRoQXJiaXRyYXJ5KCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1jb25pYy1wb3MnOiBbXG4gICAgICAgICAgICAgICAgeyAnbWFzay1jb25pYyc6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1jb25pYy1mcm9tLXBvcyc6IFt7ICdtYXNrLWNvbmljLWZyb20nOiBzY2FsZU1hc2tJbWFnZVBvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAnbWFzay1pbWFnZS1jb25pYy10by1wb3MnOiBbeyAnbWFzay1jb25pYy10byc6IHNjYWxlTWFza0ltYWdlUG9zaXRpb24oKSB9XSxcbiAgICAgICAgICAgICdtYXNrLWltYWdlLWNvbmljLWZyb20tY29sb3InOiBbeyAnbWFzay1jb25pYy1mcm9tJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UtY29uaWMtdG8tY29sb3InOiBbeyAnbWFzay1jb25pYy10byc6IHNjYWxlQ29sb3IoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogTWFzayBNb2RlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay1tb2RlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXNrLW1vZGUnOiBbeyBtYXNrOiBbJ2FscGhhJywgJ2x1bWluYW5jZScsICdtYXRjaCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXNrIE9yaWdpblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hc2stb3JpZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXNrLW9yaWdpbic6IFtcbiAgICAgICAgICAgICAgICB7ICdtYXNrLW9yaWdpbic6IFsnYm9yZGVyJywgJ3BhZGRpbmcnLCAnY29udGVudCcsICdmaWxsJywgJ3N0cm9rZScsICd2aWV3J10gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hc2sgUG9zaXRpb25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXNrLXBvc2l0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXNrLXBvc2l0aW9uJzogW3sgbWFzazogc2NhbGVCZ1Bvc2l0aW9uKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hc2sgUmVwZWF0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvbWFzay1yZXBlYXRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2stcmVwZWF0JzogW3sgbWFzazogc2NhbGVCZ1JlcGVhdCgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBNYXNrIFNpemVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXNrLXNpemVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ21hc2stc2l6ZSc6IFt7IG1hc2s6IHNjYWxlQmdTaXplKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hc2sgVHlwZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL21hc2stdHlwZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnbWFzay10eXBlJzogW3sgJ21hc2stdHlwZSc6IFsnYWxwaGEnLCAnbHVtaW5hbmNlJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIE1hc2sgSW1hZ2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9tYXNrLWltYWdlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdtYXNrLWltYWdlJzogW3sgbWFzazogWydub25lJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIEZpbHRlcnMgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGaWx0ZXJcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9maWx0ZXJcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZmlsdGVyOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBmaWx0ZXI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHYzLjAuMFxuICAgICAgICAgICAgICAgICAgICAgICAgJycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmx1clxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JsdXJcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgYmx1cjogW3sgYmx1cjogc2NhbGVCbHVyKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJyaWdodG5lc3NcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9icmlnaHRuZXNzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGJyaWdodG5lc3M6IFt7IGJyaWdodG5lc3M6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIENvbnRyYXN0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvY29udHJhc3RcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgY29udHJhc3Q6IFt7IGNvbnRyYXN0OiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBEcm9wIFNoYWRvd1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2Ryb3Atc2hhZG93XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdkcm9wLXNoYWRvdyc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICdkcm9wLXNoYWRvdyc6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIERlcHJlY2F0ZWQgc2luY2UgVGFpbHdpbmQgQ1NTIHY0LjAuMFxuICAgICAgICAgICAgICAgICAgICAgICAgJycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbm9uZScsXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGVtZURyb3BTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeVZhcmlhYmxlU2hhZG93LFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlTaGFkb3csXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIERyb3AgU2hhZG93IENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmlsdGVyLWRyb3Atc2hhZG93I3NldHRpbmctdGhlLXNoYWRvdy1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZHJvcC1zaGFkb3ctY29sb3InOiBbeyAnZHJvcC1zaGFkb3cnOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEdyYXlzY2FsZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2dyYXlzY2FsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBncmF5c2NhbGU6IFt7IGdyYXlzY2FsZTogWycnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEh1ZSBSb3RhdGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9odWUtcm90YXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdodWUtcm90YXRlJzogW3sgJ2h1ZS1yb3RhdGUnOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBJbnZlcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9pbnZlcnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgaW52ZXJ0OiBbeyBpbnZlcnQ6IFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTYXR1cmF0ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3NhdHVyYXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHNhdHVyYXRlOiBbeyBzYXR1cmF0ZTogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2VwaWFcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zZXBpYVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBzZXBpYTogW3sgc2VwaWE6IFsnJywgaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBGaWx0ZXJcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZHJvcC1maWx0ZXJcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JhY2tkcm9wLWZpbHRlcic6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICdiYWNrZHJvcC1maWx0ZXInOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBEZXByZWNhdGVkIHNpbmNlIFRhaWx3aW5kIENTUyB2My4wLjBcbiAgICAgICAgICAgICAgICAgICAgICAgICcnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tkcm9wIEJsdXJcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZHJvcC1ibHVyXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiYWNrZHJvcC1ibHVyJzogW3sgJ2JhY2tkcm9wLWJsdXInOiBzY2FsZUJsdXIoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgQnJpZ2h0bmVzc1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLWJyaWdodG5lc3NcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JhY2tkcm9wLWJyaWdodG5lc3MnOiBbXG4gICAgICAgICAgICAgICAgeyAnYmFja2Ryb3AtYnJpZ2h0bmVzcyc6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tkcm9wIENvbnRyYXN0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2Ryb3AtY29udHJhc3RcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JhY2tkcm9wLWNvbnRyYXN0JzogW1xuICAgICAgICAgICAgICAgIHsgJ2JhY2tkcm9wLWNvbnRyYXN0JzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgR3JheXNjYWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2Ryb3AtZ3JheXNjYWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiYWNrZHJvcC1ncmF5c2NhbGUnOiBbXG4gICAgICAgICAgICAgICAgeyAnYmFja2Ryb3AtZ3JheXNjYWxlJzogWycnLCBpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tkcm9wIEh1ZSBSb3RhdGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZHJvcC1odWUtcm90YXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdiYWNrZHJvcC1odWUtcm90YXRlJzogW1xuICAgICAgICAgICAgICAgIHsgJ2JhY2tkcm9wLWh1ZS1yb3RhdGUnOiBbaXNOdW1iZXIsIGlzQXJiaXRyYXJ5VmFyaWFibGUsIGlzQXJiaXRyYXJ5VmFsdWVdIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZHJvcCBJbnZlcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZHJvcC1pbnZlcnRcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JhY2tkcm9wLWludmVydCc6IFtcbiAgICAgICAgICAgICAgICB7ICdiYWNrZHJvcC1pbnZlcnQnOiBbJycsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgT3BhY2l0eVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JhY2tkcm9wLW9wYWNpdHlcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JhY2tkcm9wLW9wYWNpdHknOiBbXG4gICAgICAgICAgICAgICAgeyAnYmFja2Ryb3Atb3BhY2l0eSc6IFtpc051bWJlciwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJhY2tkcm9wIFNhdHVyYXRlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2Ryb3Atc2F0dXJhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JhY2tkcm9wLXNhdHVyYXRlJzogW1xuICAgICAgICAgICAgICAgIHsgJ2JhY2tkcm9wLXNhdHVyYXRlJzogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQmFja2Ryb3AgU2VwaWFcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9iYWNrZHJvcC1zZXBpYVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYmFja2Ryb3Atc2VwaWEnOiBbXG4gICAgICAgICAgICAgICAgeyAnYmFja2Ryb3Atc2VwaWEnOiBbJycsIGlzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS1cbiAgICAgICAgICAgIC8vIC0tLSBUYWJsZXMgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBDb2xsYXBzZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1jb2xsYXBzZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnYm9yZGVyLWNvbGxhcHNlJzogW3sgYm9yZGVyOiBbJ2NvbGxhcHNlJywgJ3NlcGFyYXRlJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEJvcmRlciBTcGFjaW5nXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXNwYWNpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1zcGFjaW5nJzogW3sgJ2JvcmRlci1zcGFjaW5nJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQm9yZGVyIFNwYWNpbmcgWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2JvcmRlci1zcGFjaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdib3JkZXItc3BhY2luZy14JzogW3sgJ2JvcmRlci1zcGFjaW5nLXgnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCb3JkZXIgU3BhY2luZyBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYm9yZGVyLXNwYWNpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2JvcmRlci1zcGFjaW5nLXknOiBbeyAnYm9yZGVyLXNwYWNpbmcteSc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRhYmxlIExheW91dFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RhYmxlLWxheW91dFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndGFibGUtbGF5b3V0JzogW3sgdGFibGU6IFsnYXV0bycsICdmaXhlZCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDYXB0aW9uIFNpZGVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9jYXB0aW9uLXNpZGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgY2FwdGlvbjogW3sgY2FwdGlvbjogWyd0b3AnLCAnYm90dG9tJ10gfV0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIFRyYW5zaXRpb25zIGFuZCBBbmltYXRpb24gLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2l0aW9uIFByb3BlcnR5XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNpdGlvbi1wcm9wZXJ0eVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB0cmFuc2l0aW9uOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAnJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdhbGwnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2NvbG9ycycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnb3BhY2l0eScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnc2hhZG93JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd0cmFuc2Zvcm0nLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vbmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zaXRpb24gQmVoYXZpb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2l0aW9uLWJlaGF2aW9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0cmFuc2l0aW9uLWJlaGF2aW9yJzogW3sgdHJhbnNpdGlvbjogWydub3JtYWwnLCAnZGlzY3JldGUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNpdGlvbiBEdXJhdGlvblxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zaXRpb24tZHVyYXRpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZHVyYXRpb246IFt7IGR1cmF0aW9uOiBbaXNOdW1iZXIsICdpbml0aWFsJywgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zaXRpb24gVGltaW5nIEZ1bmN0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb25cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgZWFzZTogW1xuICAgICAgICAgICAgICAgIHsgZWFzZTogWydsaW5lYXInLCAnaW5pdGlhbCcsIHRoZW1lRWFzZSwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zaXRpb24gRGVsYXlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2l0aW9uLWRlbGF5XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGRlbGF5OiBbeyBkZWxheTogW2lzTnVtYmVyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogQW5pbWF0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYW5pbWF0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIGFuaW1hdGU6IFt7IGFuaW1hdGU6IFsnbm9uZScsIHRoZW1lQW5pbWF0ZSwgaXNBcmJpdHJhcnlWYXJpYWJsZSwgaXNBcmJpdHJhcnlWYWx1ZV0gfV0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIFRyYW5zZm9ybXMgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBCYWNrZmFjZSBWaXNpYmlsaXR5XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYmFja2ZhY2UtdmlzaWJpbGl0eVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBiYWNrZmFjZTogW3sgYmFja2ZhY2U6IFsnaGlkZGVuJywgJ3Zpc2libGUnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGVyc3BlY3RpdmVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9wZXJzcGVjdGl2ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBwZXJzcGVjdGl2ZTogW1xuICAgICAgICAgICAgICAgIHsgcGVyc3BlY3RpdmU6IFt0aGVtZVBlcnNwZWN0aXZlLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUGVyc3BlY3RpdmUgT3JpZ2luXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvcGVyc3BlY3RpdmUtb3JpZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdwZXJzcGVjdGl2ZS1vcmlnaW4nOiBbeyAncGVyc3BlY3RpdmUtb3JpZ2luJzogc2NhbGVQb3NpdGlvbldpdGhBcmJpdHJhcnkoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogUm90YXRlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvcm90YXRlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHJvdGF0ZTogW3sgcm90YXRlOiBzY2FsZVJvdGF0ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBSb3RhdGUgWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3JvdGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm90YXRlLXgnOiBbeyAncm90YXRlLXgnOiBzY2FsZVJvdGF0ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBSb3RhdGUgWVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3JvdGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm90YXRlLXknOiBbeyAncm90YXRlLXknOiBzY2FsZVJvdGF0ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBSb3RhdGUgWlxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3JvdGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAncm90YXRlLXonOiBbeyAncm90YXRlLXonOiBzY2FsZVJvdGF0ZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY2FsZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3NjYWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHNjYWxlOiBbeyBzY2FsZTogc2NhbGVTY2FsZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY2FsZSBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2NhbGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NjYWxlLXgnOiBbeyAnc2NhbGUteCc6IHNjYWxlU2NhbGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2NhbGUgWVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3NjYWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY2FsZS15JzogW3sgJ3NjYWxlLXknOiBzY2FsZVNjYWxlKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjYWxlIFpcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY2FsZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2NhbGUteic6IFt7ICdzY2FsZS16Jzogc2NhbGVTY2FsZSgpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY2FsZSAzRFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3NjYWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY2FsZS0zZCc6IFsnc2NhbGUtM2QnXSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2tld1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3NrZXdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc2tldzogW3sgc2tldzogc2NhbGVTa2V3KCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNrZXcgWFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3NrZXdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NrZXcteCc6IFt7ICdza2V3LXgnOiBzY2FsZVNrZXcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2tldyBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2tld1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2tldy15JzogW3sgJ3NrZXcteSc6IHNjYWxlU2tldygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2Zvcm1cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2Zvcm1cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgdHJhbnNmb3JtOiBbXG4gICAgICAgICAgICAgICAgeyB0cmFuc2Zvcm06IFtpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlLCAnJywgJ25vbmUnLCAnZ3B1JywgJ2NwdSddIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2Zvcm0gT3JpZ2luXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNmb3JtLW9yaWdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndHJhbnNmb3JtLW9yaWdpbic6IFt7IG9yaWdpbjogc2NhbGVQb3NpdGlvbldpdGhBcmJpdHJhcnkoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNmb3JtIFN0eWxlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdHJhbnNmb3JtLXN0eWxlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0cmFuc2Zvcm0tc3R5bGUnOiBbeyB0cmFuc2Zvcm06IFsnM2QnLCAnZmxhdCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2Zvcm0gQm94XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS90YWlsd2luZGxhYnMvdGFpbHdpbmRjc3MvcHVsbC8xMzI0OFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAndHJhbnNmb3JtLWJveCc6IFt7IHRyYW5zZm9ybTogWydjb250ZW50JywgJ2JvcmRlcicsICdmaWxsJywgJ3N0cm9rZScsICd2aWV3J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRyYW5zbGF0ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3RyYW5zbGF0ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB0cmFuc2xhdGU6IFt7IHRyYW5zbGF0ZTogc2NhbGVUcmFuc2xhdGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNsYXRlIFhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2xhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RyYW5zbGF0ZS14JzogW3sgJ3RyYW5zbGF0ZS14Jzogc2NhbGVUcmFuc2xhdGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNsYXRlIFlcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2xhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RyYW5zbGF0ZS15JzogW3sgJ3RyYW5zbGF0ZS15Jzogc2NhbGVUcmFuc2xhdGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNsYXRlIFpcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2xhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RyYW5zbGF0ZS16JzogW3sgJ3RyYW5zbGF0ZS16Jzogc2NhbGVUcmFuc2xhdGUoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVHJhbnNsYXRlIE5vbmVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy90cmFuc2xhdGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3RyYW5zbGF0ZS1ub25lJzogWyd0cmFuc2xhdGUtbm9uZSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBUcmFuc2xhdGUgM0RcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly9naXRodWIuY29tL3RhaWx3aW5kbGFicy90YWlsd2luZGNzcy9wdWxsLzEzMjQ4XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0cmFuc2xhdGUtM2QnOiBbJ3RyYW5zbGF0ZS0zZCddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBab29tXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvem9vbVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICB6b29tOiBbeyB6b29tOiBbaXNJbnRlZ2VyLCBpc0FyYml0cmFyeVZhcmlhYmxlLCBpc0FyYml0cmFyeVZhbHVlXSB9XSxcblxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gSW50ZXJhY3Rpdml0eSAtLS1cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEFjY2VudCBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2FjY2VudC1jb2xvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBhY2NlbnQ6IFt7IGFjY2VudDogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBBcHBlYXJhbmNlXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvYXBwZWFyYW5jZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBhcHBlYXJhbmNlOiBbeyBhcHBlYXJhbmNlOiBbJ25vbmUnLCAnYXV0byddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDYXJldCBDb2xvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2p1c3QtaW4tdGltZS1tb2RlI2NhcmV0LWNvbG9yLXV0aWxpdGllc1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnY2FyZXQtY29sb3InOiBbeyBjYXJldDogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBDb2xvciBTY2hlbWVcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9jb2xvci1zY2hlbWVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ2NvbG9yLXNjaGVtZSc6IFtcbiAgICAgICAgICAgICAgICB7IHNjaGVtZTogWydub3JtYWwnLCAnZGFyaycsICdsaWdodCcsICdsaWdodC1kYXJrJywgJ29ubHktZGFyaycsICdvbmx5LWxpZ2h0J10gfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEN1cnNvclxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2N1cnNvclxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBjdXJzb3I6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIGN1cnNvcjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJ2F1dG8nLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2RlZmF1bHQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3BvaW50ZXInLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3dhaXQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3RleHQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ21vdmUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2hlbHAnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25vdC1hbGxvd2VkJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdub25lJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdjb250ZXh0LW1lbnUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3Byb2dyZXNzJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdjZWxsJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdjcm9zc2hhaXInLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3ZlcnRpY2FsLXRleHQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2FsaWFzJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdjb3B5JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICduby1kcm9wJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdncmFiJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdncmFiYmluZycsXG4gICAgICAgICAgICAgICAgICAgICAgICAnYWxsLXNjcm9sbCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAnY29sLXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAncm93LXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbi1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2UtcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdzLXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAndy1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25lLXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbnctcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdzZS1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3N3LXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnZXctcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICducy1yZXNpemUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ25lc3ctcmVzaXplJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdud3NlLXJlc2l6ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAnem9vbS1pbicsXG4gICAgICAgICAgICAgICAgICAgICAgICAnem9vbS1vdXQnLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIEZpZWxkIFNpemluZ1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL2ZpZWxkLXNpemluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZmllbGQtc2l6aW5nJzogW3sgJ2ZpZWxkLXNpemluZyc6IFsnZml4ZWQnLCAnY29udGVudCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBQb2ludGVyIEV2ZW50c1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3BvaW50ZXItZXZlbnRzXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdwb2ludGVyLWV2ZW50cyc6IFt7ICdwb2ludGVyLWV2ZW50cyc6IFsnYXV0bycsICdub25lJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFJlc2l6ZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Jlc2l6ZVxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICByZXNpemU6IFt7IHJlc2l6ZTogWydub25lJywgJycsICd5JywgJ3gnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIEJlaGF2aW9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLWJlaGF2aW9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtYmVoYXZpb3InOiBbeyBzY3JvbGw6IFsnYXV0bycsICdzbW9vdGgnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsYmFyIFRodW1iIENvbG9yXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsYmFyLWNvbG9yXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGxiYXItdGh1bWItY29sb3InOiBbeyAnc2Nyb2xsYmFyLXRodW1iJzogc2NhbGVDb2xvcigpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGxiYXIgVHJhY2sgQ29sb3JcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGxiYXItY29sb3JcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbGJhci10cmFjay1jb2xvcic6IFt7ICdzY3JvbGxiYXItdHJhY2snOiBzY2FsZUNvbG9yKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbGJhciBHdXR0ZXJcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGxiYXItZ3V0dGVyXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGxiYXItZ3V0dGVyJzogW3sgJ3Njcm9sbGJhci1ndXR0ZXInOiBbJ2F1dG8nLCAnc3RhYmxlJywgJ2JvdGgnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsYmFyIFdpZHRoXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsYmFyLXdpZHRoXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGxiYXItdyc6IFt7IHNjcm9sbGJhcjogWydhdXRvJywgJ3RoaW4nLCAnbm9uZSddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgTWFyZ2luXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW0nOiBbeyAnc2Nyb2xsLW0nOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgTWFyZ2luIElubGluZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1teCc6IFt7ICdzY3JvbGwtbXgnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgTWFyZ2luIEJsb2NrXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW15JzogW3sgJ3Njcm9sbC1teSc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gSW5saW5lIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW1zJzogW3sgJ3Njcm9sbC1tcyc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gSW5saW5lIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1tZSc6IFt7ICdzY3JvbGwtbWUnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgTWFyZ2luIEJsb2NrIFN0YXJ0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW1icyc6IFt7ICdzY3JvbGwtbWJzJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIE1hcmdpbiBCbG9jayBFbmRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtbWFyZ2luXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtbWJlJzogW3sgJ3Njcm9sbC1tYmUnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgTWFyZ2luIFRvcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1tdCc6IFt7ICdzY3JvbGwtbXQnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgTWFyZ2luIFJpZ2h0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW1yJzogW3sgJ3Njcm9sbC1tcic6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gQm90dG9tXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLW1hcmdpblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLW1iJzogW3sgJ3Njcm9sbC1tYic6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBNYXJnaW4gTGVmdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1tYXJnaW5cbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1tbCc6IFt7ICdzY3JvbGwtbWwnOiBzY2FsZVVuYW1iaWd1b3VzU3BhY2luZygpIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgUGFkZGluZ1xuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcCc6IFt7ICdzY3JvbGwtcCc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBQYWRkaW5nIElubGluZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcHgnOiBbeyAnc2Nyb2xsLXB4Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgQmxvY2tcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLXB5JzogW3sgJ3Njcm9sbC1weSc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBQYWRkaW5nIElubGluZSBTdGFydFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcHMnOiBbeyAnc2Nyb2xsLXBzJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgSW5saW5lIEVuZFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcGUnOiBbeyAnc2Nyb2xsLXBlJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgQmxvY2sgU3RhcnRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLXBicyc6IFt7ICdzY3JvbGwtcGJzJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgQmxvY2sgRW5kXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3Mvc2Nyb2xsLXBhZGRpbmdcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3Njcm9sbC1wYmUnOiBbeyAnc2Nyb2xsLXBiZSc6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBQYWRkaW5nIFRvcFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcHQnOiBbeyAnc2Nyb2xsLXB0Jzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgUmlnaHRcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtcGFkZGluZ1xuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc2Nyb2xsLXByJzogW3sgJ3Njcm9sbC1wcic6IHNjYWxlVW5hbWJpZ3VvdXNTcGFjaW5nKCkgfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBQYWRkaW5nIEJvdHRvbVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcGInOiBbeyAnc2Nyb2xsLXBiJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFBhZGRpbmcgTGVmdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1wYWRkaW5nXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzY3JvbGwtcGwnOiBbeyAnc2Nyb2xsLXBsJzogc2NhbGVVbmFtYmlndW91c1NwYWNpbmcoKSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFNuYXAgQWxpZ25cbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtc25hcC1hbGlnblxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnc25hcC1hbGlnbic6IFt7IHNuYXA6IFsnc3RhcnQnLCAnZW5kJywgJ2NlbnRlcicsICdhbGlnbi1ub25lJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFNjcm9sbCBTbmFwIFN0b3BcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtc25hcC1zdG9wXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzbmFwLXN0b3AnOiBbeyBzbmFwOiBbJ25vcm1hbCcsICdhbHdheXMnXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogU2Nyb2xsIFNuYXAgVHlwZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3Njcm9sbC1zbmFwLXR5cGVcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3NuYXAtdHlwZSc6IFt7IHNuYXA6IFsnbm9uZScsICd4JywgJ3knLCAnYm90aCddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTY3JvbGwgU25hcCBUeXBlIFN0cmljdG5lc3NcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zY3JvbGwtc25hcC10eXBlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICdzbmFwLXN0cmljdG5lc3MnOiBbeyBzbmFwOiBbJ21hbmRhdG9yeScsICdwcm94aW1pdHknXSB9XSxcbiAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICogVG91Y2ggQWN0aW9uXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG91Y2gtYWN0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHRvdWNoOiBbeyB0b3VjaDogWydhdXRvJywgJ25vbmUnLCAnbWFuaXB1bGF0aW9uJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRvdWNoIEFjdGlvbiBYXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG91Y2gtYWN0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0b3VjaC14JzogW3sgJ3RvdWNoLXBhbic6IFsneCcsICdsZWZ0JywgJ3JpZ2h0J10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRvdWNoIEFjdGlvbiBZXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG91Y2gtYWN0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0b3VjaC15JzogW3sgJ3RvdWNoLXBhbic6IFsneScsICd1cCcsICdkb3duJ10gfV0sXG4gICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAqIFRvdWNoIEFjdGlvbiBQaW5jaCBab29tXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvdG91Y2gtYWN0aW9uXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd0b3VjaC1weic6IFsndG91Y2gtcGluY2gtem9vbSddLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBVc2VyIFNlbGVjdFxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3VzZXItc2VsZWN0XG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgIHNlbGVjdDogW3sgc2VsZWN0OiBbJ25vbmUnLCAndGV4dCcsICdhbGwnLCAnYXV0byddIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBXaWxsIENoYW5nZVxuICAgICAgICAgICAgICogQHNlZSBodHRwczovL3RhaWx3aW5kY3NzLmNvbS9kb2NzL3dpbGwtY2hhbmdlXG4gICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICd3aWxsLWNoYW5nZSc6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICd3aWxsLWNoYW5nZSc6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICdhdXRvJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICdzY3JvbGwnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2NvbnRlbnRzJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd0cmFuc2Zvcm0nLFxuICAgICAgICAgICAgICAgICAgICAgICAgaXNBcmJpdHJhcnlWYXJpYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFsdWUsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tXG4gICAgICAgICAgICAvLyAtLS0gU1ZHIC0tLVxuICAgICAgICAgICAgLy8gLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGaWxsXG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZmlsbFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICBmaWxsOiBbeyBmaWxsOiBbJ25vbmUnLCAuLi5zY2FsZUNvbG9yKCldIH1dLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTdHJva2UgV2lkdGhcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zdHJva2Utd2lkdGhcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgJ3N0cm9rZS13JzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgc3Ryb2tlOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBpc051bWJlcixcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5VmFyaWFibGVMZW5ndGgsXG4gICAgICAgICAgICAgICAgICAgICAgICBpc0FyYml0cmFyeUxlbmd0aCxcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzQXJiaXRyYXJ5TnVtYmVyLFxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBTdHJva2VcbiAgICAgICAgICAgICAqIEBzZWUgaHR0cHM6Ly90YWlsd2luZGNzcy5jb20vZG9jcy9zdHJva2VcbiAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgc3Ryb2tlOiBbeyBzdHJva2U6IFsnbm9uZScsIC4uLnNjYWxlQ29sb3IoKV0gfV0sXG5cbiAgICAgICAgICAgIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgICAgICAgICAgLy8gLS0tIEFjY2Vzc2liaWxpdHkgLS0tXG4gICAgICAgICAgICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgKiBGb3JjZWQgQ29sb3IgQWRqdXN0XG4gICAgICAgICAgICAgKiBAc2VlIGh0dHBzOi8vdGFpbHdpbmRjc3MuY29tL2RvY3MvZm9yY2VkLWNvbG9yLWFkanVzdFxuICAgICAgICAgICAgICovXG4gICAgICAgICAgICAnZm9yY2VkLWNvbG9yLWFkanVzdCc6IFt7ICdmb3JjZWQtY29sb3ItYWRqdXN0JzogWydhdXRvJywgJ25vbmUnXSB9XSxcbiAgICAgICAgfSxcbiAgICAgICAgY29uZmxpY3RpbmdDbGFzc0dyb3Vwczoge1xuICAgICAgICAgICAgJ2NvbnRhaW5lci1uYW1lZCc6IFsnY29udGFpbmVyLXR5cGUnXSxcbiAgICAgICAgICAgIG92ZXJmbG93OiBbJ292ZXJmbG93LXgnLCAnb3ZlcmZsb3cteSddLFxuICAgICAgICAgICAgb3ZlcnNjcm9sbDogWydvdmVyc2Nyb2xsLXgnLCAnb3ZlcnNjcm9sbC15J10sXG4gICAgICAgICAgICBpbnNldDogW1xuICAgICAgICAgICAgICAgICdpbnNldC14JyxcbiAgICAgICAgICAgICAgICAnaW5zZXQteScsXG4gICAgICAgICAgICAgICAgJ2luc2V0LWJzJyxcbiAgICAgICAgICAgICAgICAnaW5zZXQtYmUnLFxuICAgICAgICAgICAgICAgICdzdGFydCcsXG4gICAgICAgICAgICAgICAgJ2VuZCcsXG4gICAgICAgICAgICAgICAgJ3RvcCcsXG4gICAgICAgICAgICAgICAgJ3JpZ2h0JyxcbiAgICAgICAgICAgICAgICAnYm90dG9tJyxcbiAgICAgICAgICAgICAgICAnbGVmdCcsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ2luc2V0LXgnOiBbJ3N0YXJ0JywgJ2VuZCcsICdyaWdodCcsICdsZWZ0J10sXG4gICAgICAgICAgICAnaW5zZXQteSc6IFsnaW5zZXQtYnMnLCAnaW5zZXQtYmUnLCAndG9wJywgJ2JvdHRvbSddLFxuICAgICAgICAgICAgZmxleDogWydiYXNpcycsICdncm93JywgJ3NocmluayddLFxuICAgICAgICAgICAgZ2FwOiBbJ2dhcC14JywgJ2dhcC15J10sXG4gICAgICAgICAgICAncGxhY2UtY29udGVudCc6IFsnYWxpZ24tY29udGVudCcsICdqdXN0aWZ5LWNvbnRlbnQnXSxcbiAgICAgICAgICAgICdwbGFjZS1pdGVtcyc6IFsnYWxpZ24taXRlbXMnLCAnanVzdGlmeS1pdGVtcyddLFxuICAgICAgICAgICAgJ3BsYWNlLXNlbGYnOiBbJ2FsaWduLXNlbGYnLCAnanVzdGlmeS1zZWxmJ10sXG4gICAgICAgICAgICBwOiBbJ3B4JywgJ3B5JywgJ3BzJywgJ3BlJywgJ3BicycsICdwYmUnLCAncHQnLCAncHInLCAncGInLCAncGwnXSxcbiAgICAgICAgICAgIHB4OiBbJ3BzJywgJ3BlJywgJ3ByJywgJ3BsJ10sXG4gICAgICAgICAgICBweTogWydwYnMnLCAncGJlJywgJ3B0JywgJ3BiJ10sXG4gICAgICAgICAgICBtOiBbJ214JywgJ215JywgJ21zJywgJ21lJywgJ21icycsICdtYmUnLCAnbXQnLCAnbXInLCAnbWInLCAnbWwnXSxcbiAgICAgICAgICAgIG14OiBbJ21zJywgJ21lJywgJ21yJywgJ21sJ10sXG4gICAgICAgICAgICBteTogWydtYnMnLCAnbWJlJywgJ210JywgJ21iJ10sXG4gICAgICAgICAgICBzaXplOiBbJ3cnLCAnaCddLFxuICAgICAgICAgICAgLy8gS2VwdCBmb3IgY29tcGF0aWJpbGl0eSBhbHRob3VnaCBUYWlsd2luZCBDU1MgdjQgZG9lc24ndCBuZWVkIGl0OiBmb250IHNpemVzIHdpdGhvdXQgYSBsaW5lLWhlaWdodCBtb2RpZmllciBkb24ndCBvdmVycmlkZSBhbiBlYXJsaWVyIGBsZWFkaW5nLSpgIGNsYXNzIChzZWUgYGNvbmZsaWN0aW5nQ2xhc3NHcm91cE1vZGlmaWVyc2AgYmVsb3cpLiBSZW1vdmluZyBpdCBpbiB2My43LjEgY2hhbmdlZCBtZXJnZSByZXN1bHRzIHRoYXQgcHJvamVjdHMgcmVsaWVkIG9uLCBzbyBpdCB3YXMgcmVzdG9yZWQgYW5kIHN0YXlzIHVudGlsIHRoZSBuZXh0IG1ham9yIHZlcnNpb24uIE92ZXJyaWRpbmcgaXQgd2l0aCBhbiBlbXB0eSBhcnJheSBvcHRzIGludG8gdGhlIFRhaWx3aW5kIENTUyB2NCBiZWhhdmlvciwgc2VlIHRoZSBjb25maWd1cmF0aW9uIGRvY3MuXG4gICAgICAgICAgICAnZm9udC1zaXplJzogWydsZWFkaW5nJ10sXG4gICAgICAgICAgICAnZnZuLW5vcm1hbCc6IFtcbiAgICAgICAgICAgICAgICAnZnZuLW9yZGluYWwnLFxuICAgICAgICAgICAgICAgICdmdm4tc2xhc2hlZC16ZXJvJyxcbiAgICAgICAgICAgICAgICAnZnZuLWZpZ3VyZScsXG4gICAgICAgICAgICAgICAgJ2Z2bi1zcGFjaW5nJyxcbiAgICAgICAgICAgICAgICAnZnZuLWZyYWN0aW9uJyxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAnZnZuLW9yZGluYWwnOiBbJ2Z2bi1ub3JtYWwnXSxcbiAgICAgICAgICAgICdmdm4tc2xhc2hlZC16ZXJvJzogWydmdm4tbm9ybWFsJ10sXG4gICAgICAgICAgICAnZnZuLWZpZ3VyZSc6IFsnZnZuLW5vcm1hbCddLFxuICAgICAgICAgICAgJ2Z2bi1zcGFjaW5nJzogWydmdm4tbm9ybWFsJ10sXG4gICAgICAgICAgICAnZnZuLWZyYWN0aW9uJzogWydmdm4tbm9ybWFsJ10sXG4gICAgICAgICAgICAnbGluZS1jbGFtcCc6IFsnZGlzcGxheScsICdvdmVyZmxvdyddLFxuICAgICAgICAgICAgLy8gVGFpbHdpbmQgZW1pdHMgYHRydW5jYXRlYCBiZWZvcmUgdGhlIGBvdmVyZmxvd2AsIGB0ZXh0LW92ZXJmbG93YCBhbmQgYHdoaXRlc3BhY2VgIHV0aWxpdGllcywgc28ga2VlcGluZyBhbiBlYXJsaWVyIGBvdmVyZmxvdy14LWF1dG9gIG9yIGB3aGl0ZXNwYWNlLW5vcm1hbGAgdW5kb2VzIHBhcnQgb2YgaXQuIEEgbGF0ZXIgb25lIGlzIG1lYW50IHRvIG92ZXJyaWRlIGp1c3QgaXRzIG93biBwcm9wZXJ0eS5cbiAgICAgICAgICAgIHRydW5jYXRlOiBbJ3RleHQtb3ZlcmZsb3cnLCAnb3ZlcmZsb3cnLCAnb3ZlcmZsb3cteCcsICdvdmVyZmxvdy15JywgJ3doaXRlc3BhY2UnXSxcbiAgICAgICAgICAgIC8vIFRhaWx3aW5kIGVtaXRzIHRoZXNlIHV0aWxpdGllcyBhZnRlciBgc3Itb25seWAsIHNvIGtlZXBpbmcgYW4gZWFybGllciBgcmVsYXRpdmVgIG9yIGBwLTRgIHVuZG9lcyB0aGUgaGlkZS4gUmVtb3ZpbmcgdGhlbSBpcyBzYWZlIGJlY2F1c2UgYG5vdC1zci1vbmx5YCByZXNldHMgdGhlIHNhbWUgcHJvcGVydGllcyB3aGVuIHRoZSBlbGVtZW50IGlzIHJldmVhbGVkLlxuICAgICAgICAgICAgLy8gQm9yZGVyIHdpZHRoIGFuZCBtaW4vbWF4IHNpemVzIHN0YXkgaW5kZXBlbmRlbnQgYmVjYXVzZSBgbm90LXNyLW9ubHlgIGRvZXNuJ3QgcmVzZXQgdGhlbSwgc28gdGhleSBzdGlsbCBhcHBseSBvbmNlIHRoZSBlbGVtZW50IGlzIHJldmVhbGVkLiBXaGlsZSBoaWRkZW4gdGhleSBkb24ndCB1bmRvIHRoZSBoaWRlOiB0aGUgZWxlbWVudCBpcyBhYnNvbHV0ZWx5IHBvc2l0aW9uZWQgYW5kIGNsaXBwZWQgYXdheS5cbiAgICAgICAgICAgIC8vIGBub3Qtc3Itb25seWAgb25seSBjb25mbGljdHMgd2l0aCBgc3Itb25seWA6IFRhaWx3aW5kIGVtaXRzIHRoZXNlIHV0aWxpdGllcyBhZnRlciBpdCB0b28sIHNvIGFuIGVhcmxpZXIgYHJlbGF0aXZlYCBvciBgcC00YCBpcyBtZWFudCB0byBhcHBseSBvbmNlIHRoZSBlbGVtZW50IGlzIHZpc2libGUuXG4gICAgICAgICAgICBzcjogW1xuICAgICAgICAgICAgICAgICdub3Qtc3InLFxuICAgICAgICAgICAgICAgICdwb3NpdGlvbicsXG4gICAgICAgICAgICAgICAgJ3NpemUnLFxuICAgICAgICAgICAgICAgICd3JyxcbiAgICAgICAgICAgICAgICAnaCcsXG4gICAgICAgICAgICAgICAgJ3AnLFxuICAgICAgICAgICAgICAgICdweCcsXG4gICAgICAgICAgICAgICAgJ3B5JyxcbiAgICAgICAgICAgICAgICAncHMnLFxuICAgICAgICAgICAgICAgICdwZScsXG4gICAgICAgICAgICAgICAgJ3BicycsXG4gICAgICAgICAgICAgICAgJ3BiZScsXG4gICAgICAgICAgICAgICAgJ3B0JyxcbiAgICAgICAgICAgICAgICAncHInLFxuICAgICAgICAgICAgICAgICdwYicsXG4gICAgICAgICAgICAgICAgJ3BsJyxcbiAgICAgICAgICAgICAgICAnbScsXG4gICAgICAgICAgICAgICAgJ214JyxcbiAgICAgICAgICAgICAgICAnbXknLFxuICAgICAgICAgICAgICAgICdtcycsXG4gICAgICAgICAgICAgICAgJ21lJyxcbiAgICAgICAgICAgICAgICAnbWJzJyxcbiAgICAgICAgICAgICAgICAnbWJlJyxcbiAgICAgICAgICAgICAgICAnbXQnLFxuICAgICAgICAgICAgICAgICdtcicsXG4gICAgICAgICAgICAgICAgJ21iJyxcbiAgICAgICAgICAgICAgICAnbWwnLFxuICAgICAgICAgICAgICAgICdvdmVyZmxvdycsXG4gICAgICAgICAgICAgICAgJ292ZXJmbG93LXgnLFxuICAgICAgICAgICAgICAgICdvdmVyZmxvdy15JyxcbiAgICAgICAgICAgICAgICAnd2hpdGVzcGFjZScsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ25vdC1zcic6IFsnc3InXSxcbiAgICAgICAgICAgIHJvdW5kZWQ6IFtcbiAgICAgICAgICAgICAgICAncm91bmRlZC1zJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC1lJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC10JyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC1yJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC1iJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC1sJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC1zcycsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtc2UnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLWVlJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC1lcycsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtdGwnLFxuICAgICAgICAgICAgICAgICdyb3VuZGVkLXRyJyxcbiAgICAgICAgICAgICAgICAncm91bmRlZC1icicsXG4gICAgICAgICAgICAgICAgJ3JvdW5kZWQtYmwnLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdyb3VuZGVkLXMnOiBbJ3JvdW5kZWQtc3MnLCAncm91bmRlZC1lcyddLFxuICAgICAgICAgICAgJ3JvdW5kZWQtZSc6IFsncm91bmRlZC1zZScsICdyb3VuZGVkLWVlJ10sXG4gICAgICAgICAgICAncm91bmRlZC10JzogWydyb3VuZGVkLXRsJywgJ3JvdW5kZWQtdHInXSxcbiAgICAgICAgICAgICdyb3VuZGVkLXInOiBbJ3JvdW5kZWQtdHInLCAncm91bmRlZC1iciddLFxuICAgICAgICAgICAgJ3JvdW5kZWQtYic6IFsncm91bmRlZC1icicsICdyb3VuZGVkLWJsJ10sXG4gICAgICAgICAgICAncm91bmRlZC1sJzogWydyb3VuZGVkLXRsJywgJ3JvdW5kZWQtYmwnXSxcbiAgICAgICAgICAgICdib3JkZXItc3BhY2luZyc6IFsnYm9yZGVyLXNwYWNpbmcteCcsICdib3JkZXItc3BhY2luZy15J10sXG4gICAgICAgICAgICAnYm9yZGVyLXcnOiBbXG4gICAgICAgICAgICAgICAgJ2JvcmRlci13LXgnLFxuICAgICAgICAgICAgICAgICdib3JkZXItdy15JyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXctcycsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci13LWUnLFxuICAgICAgICAgICAgICAgICdib3JkZXItdy1icycsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci13LWJlJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXctdCcsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci13LXInLFxuICAgICAgICAgICAgICAgICdib3JkZXItdy1iJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLXctbCcsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ2JvcmRlci13LXgnOiBbJ2JvcmRlci13LXMnLCAnYm9yZGVyLXctZScsICdib3JkZXItdy1yJywgJ2JvcmRlci13LWwnXSxcbiAgICAgICAgICAgICdib3JkZXItdy15JzogWydib3JkZXItdy1icycsICdib3JkZXItdy1iZScsICdib3JkZXItdy10JywgJ2JvcmRlci13LWInXSxcbiAgICAgICAgICAgICdib3JkZXItY29sb3InOiBbXG4gICAgICAgICAgICAgICAgJ2JvcmRlci1jb2xvci14JyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXknLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3ItcycsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1lJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLWNvbG9yLWJzJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLWNvbG9yLWJlJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLWNvbG9yLXQnLFxuICAgICAgICAgICAgICAgICdib3JkZXItY29sb3ItcicsXG4gICAgICAgICAgICAgICAgJ2JvcmRlci1jb2xvci1iJyxcbiAgICAgICAgICAgICAgICAnYm9yZGVyLWNvbG9yLWwnLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICdib3JkZXItY29sb3IteCc6IFsnYm9yZGVyLWNvbG9yLXMnLCAnYm9yZGVyLWNvbG9yLWUnLCAnYm9yZGVyLWNvbG9yLXInLCAnYm9yZGVyLWNvbG9yLWwnXSxcbiAgICAgICAgICAgICdib3JkZXItY29sb3IteSc6IFsnYm9yZGVyLWNvbG9yLWJzJywgJ2JvcmRlci1jb2xvci1iZScsICdib3JkZXItY29sb3ItdCcsICdib3JkZXItY29sb3ItYiddLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteC1mcm9tLXBvcyc6IFsnbWFzay1pbWFnZS1yLWZyb20tcG9zJywgJ21hc2staW1hZ2UtbC1mcm9tLXBvcyddLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteC10by1wb3MnOiBbJ21hc2staW1hZ2Utci10by1wb3MnLCAnbWFzay1pbWFnZS1sLXRvLXBvcyddLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteC1mcm9tLWNvbG9yJzogWydtYXNrLWltYWdlLXItZnJvbS1jb2xvcicsICdtYXNrLWltYWdlLWwtZnJvbS1jb2xvciddLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteC10by1jb2xvcic6IFsnbWFzay1pbWFnZS1yLXRvLWNvbG9yJywgJ21hc2staW1hZ2UtbC10by1jb2xvciddLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteS1mcm9tLXBvcyc6IFsnbWFzay1pbWFnZS10LWZyb20tcG9zJywgJ21hc2staW1hZ2UtYi1mcm9tLXBvcyddLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteS10by1wb3MnOiBbJ21hc2staW1hZ2UtdC10by1wb3MnLCAnbWFzay1pbWFnZS1iLXRvLXBvcyddLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteS1mcm9tLWNvbG9yJzogWydtYXNrLWltYWdlLXQtZnJvbS1jb2xvcicsICdtYXNrLWltYWdlLWItZnJvbS1jb2xvciddLFxuICAgICAgICAgICAgJ21hc2staW1hZ2UteS10by1jb2xvcic6IFsnbWFzay1pbWFnZS10LXRvLWNvbG9yJywgJ21hc2staW1hZ2UtYi10by1jb2xvciddLFxuICAgICAgICAgICAgdHJhbnNsYXRlOiBbJ3RyYW5zbGF0ZS14JywgJ3RyYW5zbGF0ZS15JywgJ3RyYW5zbGF0ZS1ub25lJ10sXG4gICAgICAgICAgICAndHJhbnNsYXRlLW5vbmUnOiBbXG4gICAgICAgICAgICAgICAgJ3RyYW5zbGF0ZScsXG4gICAgICAgICAgICAgICAgJ3RyYW5zbGF0ZS14JyxcbiAgICAgICAgICAgICAgICAndHJhbnNsYXRlLXknLFxuICAgICAgICAgICAgICAgICd0cmFuc2xhdGUteicsXG4gICAgICAgICAgICAgICAgJ3RyYW5zbGF0ZS0zZCcsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ3RyYW5zbGF0ZS14JzogWyd0cmFuc2xhdGUtbm9uZSddLFxuICAgICAgICAgICAgJ3RyYW5zbGF0ZS15JzogWyd0cmFuc2xhdGUtbm9uZSddLFxuICAgICAgICAgICAgJ3RyYW5zbGF0ZS16JzogWyd0cmFuc2xhdGUtbm9uZSddLFxuICAgICAgICAgICAgLy8gYHRyYW5zbGF0ZS0zZGAgb25seSBzd2l0Y2hlcyB0aGUgYHRyYW5zbGF0ZWAgcHJvcGVydHkgdG8gYWxsIHRocmVlIGF4aXMgdmFyaWFibGVzLCBzbyBpdCBjb21wb3NlcyB3aXRoIHRoZSBheGlzIHV0aWxpdGllcyBsaWtlIGBzY2FsZS0zZGAgZG9lcyB3aXRoIHRoZSBzY2FsZSBvbmVzLiBPbmx5IGB0cmFuc2xhdGUtbm9uZWAgc2V0cyB0aGUgcHJvcGVydHkgdG8gc29tZXRoaW5nIGVsc2UuXG4gICAgICAgICAgICAndHJhbnNsYXRlLTNkJzogWyd0cmFuc2xhdGUtbm9uZSddLFxuICAgICAgICAgICAgJ3Njcm9sbC1tJzogW1xuICAgICAgICAgICAgICAgICdzY3JvbGwtbXgnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtbXknLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtbXMnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtbWUnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtbWJzJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLW1iZScsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1tdCcsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1tcicsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1tYicsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1tbCcsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ3Njcm9sbC1teCc6IFsnc2Nyb2xsLW1zJywgJ3Njcm9sbC1tZScsICdzY3JvbGwtbXInLCAnc2Nyb2xsLW1sJ10sXG4gICAgICAgICAgICAnc2Nyb2xsLW15JzogWydzY3JvbGwtbWJzJywgJ3Njcm9sbC1tYmUnLCAnc2Nyb2xsLW10JywgJ3Njcm9sbC1tYiddLFxuICAgICAgICAgICAgJ3Njcm9sbC1wJzogW1xuICAgICAgICAgICAgICAgICdzY3JvbGwtcHgnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtcHknLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtcHMnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtcGUnLFxuICAgICAgICAgICAgICAgICdzY3JvbGwtcGJzJyxcbiAgICAgICAgICAgICAgICAnc2Nyb2xsLXBiZScsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1wdCcsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1wcicsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1wYicsXG4gICAgICAgICAgICAgICAgJ3Njcm9sbC1wbCcsXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgJ3Njcm9sbC1weCc6IFsnc2Nyb2xsLXBzJywgJ3Njcm9sbC1wZScsICdzY3JvbGwtcHInLCAnc2Nyb2xsLXBsJ10sXG4gICAgICAgICAgICAnc2Nyb2xsLXB5JzogWydzY3JvbGwtcGJzJywgJ3Njcm9sbC1wYmUnLCAnc2Nyb2xsLXB0JywgJ3Njcm9sbC1wYiddLFxuICAgICAgICAgICAgY29udGFpbjogWydjb250YWluLXNpemUnLCAnY29udGFpbi1sYXlvdXQnLCAnY29udGFpbi1wYWludCcsICdjb250YWluLXN0eWxlJ10sXG4gICAgICAgICAgICAnY29udGFpbi1zaXplJzogWydjb250YWluJ10sXG4gICAgICAgICAgICAnY29udGFpbi1sYXlvdXQnOiBbJ2NvbnRhaW4nXSxcbiAgICAgICAgICAgICdjb250YWluLXBhaW50JzogWydjb250YWluJ10sXG4gICAgICAgICAgICAnY29udGFpbi1zdHlsZSc6IFsnY29udGFpbiddLFxuICAgICAgICAgICAgdG91Y2g6IFsndG91Y2gteCcsICd0b3VjaC15JywgJ3RvdWNoLXB6J10sXG4gICAgICAgICAgICAndG91Y2gteCc6IFsndG91Y2gnXSxcbiAgICAgICAgICAgICd0b3VjaC15JzogWyd0b3VjaCddLFxuICAgICAgICAgICAgJ3RvdWNoLXB6JzogWyd0b3VjaCddLFxuICAgICAgICB9LFxuICAgICAgICBjb25mbGljdGluZ0NsYXNzR3JvdXBNb2RpZmllcnM6IHtcbiAgICAgICAgICAgIC8vIE9ubHkgYSBmb250IHNpemUgd2l0aCBhIGxpbmUtaGVpZ2h0IG1vZGlmaWVyIGxpa2UgYHRleHQtbGcvN2Agc2V0cyBgbGluZS1oZWlnaHRgIGRpcmVjdGx5LiBXaXRob3V0IGEgbW9kaWZpZXIsIGZvbnQgc2l6ZXMgZG9uJ3QgY29uZmxpY3Qgd2l0aCBgbGVhZGluZy0qYCBpbiBUYWlsd2luZCBDU1MgdjQ6IGFyYml0cmFyeSBvbmVzIG9ubHkgc2V0IGBmb250LXNpemVgLCBhbmQgdGhlIHRoZW1lIG9uZXMgc2V0IGBsaW5lLWhlaWdodDogdmFyKC0tdHctbGVhZGluZywgXHUyMDI2KWAsIHNvIGFuIGVhcmxpZXIgYGxlYWRpbmctKmAga2VlcHMgYXBwbHlpbmcuIFRoaXMgZW50cnkgaXMgd2hhdCdzIGxlZnQgd2hlbiB0aGUgYGZvbnQtc2l6ZWAgY29uZmxpY3QgaW4gYGNvbmZsaWN0aW5nQ2xhc3NHcm91cHNgIGlzIHJlbW92ZWQuXG4gICAgICAgICAgICAnZm9udC1zaXplJzogWydsZWFkaW5nJ10sXG4gICAgICAgIH0sXG4gICAgICAgIHBvc3RmaXhMb29rdXBDbGFzc0dyb3VwczogWydjb250YWluZXItdHlwZSddLFxuICAgICAgICBvcmRlclNlbnNpdGl2ZU1vZGlmaWVyczogW1xuICAgICAgICAgICAgJyonLFxuICAgICAgICAgICAgJyoqJyxcbiAgICAgICAgICAgICdhZnRlcicsXG4gICAgICAgICAgICAnYmFja2Ryb3AnLFxuICAgICAgICAgICAgJ2JlZm9yZScsXG4gICAgICAgICAgICAnZGV0YWlscy1jb250ZW50JyxcbiAgICAgICAgICAgICdmaWxlJyxcbiAgICAgICAgICAgICdmaXJzdC1sZXR0ZXInLFxuICAgICAgICAgICAgJ2ZpcnN0LWxpbmUnLFxuICAgICAgICAgICAgJ21hcmtlcicsXG4gICAgICAgICAgICAncGxhY2Vob2xkZXInLFxuICAgICAgICAgICAgJ3NlbGVjdGlvbicsXG4gICAgICAgIF0sXG4gICAgfSBhcyBjb25zdCBzYXRpc2ZpZXMgQ29uZmlnPERlZmF1bHRDbGFzc0dyb3VwSWRzLCBEZWZhdWx0VGhlbWVHcm91cElkcz5cbn1cbiIsICJpbXBvcnQgeyBBbnlDb25maWcsIENvbmZpZ0V4dGVuc2lvbiwgTm9JbmZlciB9IGZyb20gJy4vdHlwZXMnXG5cbi8qKlxuICogQHBhcmFtIGJhc2VDb25maWcgQ29uZmlnIHdoZXJlIG90aGVyIGNvbmZpZyB3aWxsIGJlIG1lcmdlZCBpbnRvLiBUaGlzIG9iamVjdCB3aWxsIGJlIG11dGF0ZWQuXG4gKiBAcGFyYW0gY29uZmlnRXh0ZW5zaW9uIFBhcnRpYWwgY29uZmlnIHRvIG1lcmdlIGludG8gdGhlIGBiYXNlQ29uZmlnYC5cbiAqL1xuZXhwb3J0IGNvbnN0IG1lcmdlQ29uZmlncyA9IDxDbGFzc0dyb3VwSWRzIGV4dGVuZHMgc3RyaW5nLCBUaGVtZUdyb3VwSWRzIGV4dGVuZHMgc3RyaW5nID0gbmV2ZXI+KFxuICAgIGJhc2VDb25maWc6IEFueUNvbmZpZyxcbiAgICB7XG4gICAgICAgIGNhY2hlU2l6ZSxcbiAgICAgICAgcHJlZml4LFxuICAgICAgICBleHBlcmltZW50YWxQYXJzZUNsYXNzTmFtZSxcbiAgICAgICAgZXh0ZW5kID0ge30sXG4gICAgICAgIG92ZXJyaWRlID0ge30sXG4gICAgfTogQ29uZmlnRXh0ZW5zaW9uPENsYXNzR3JvdXBJZHMsIFRoZW1lR3JvdXBJZHM+LFxuKSA9PiB7XG4gICAgb3ZlcnJpZGVQcm9wZXJ0eShiYXNlQ29uZmlnLCAnY2FjaGVTaXplJywgY2FjaGVTaXplKVxuICAgIG92ZXJyaWRlUHJvcGVydHkoYmFzZUNvbmZpZywgJ3ByZWZpeCcsIHByZWZpeClcbiAgICBvdmVycmlkZVByb3BlcnR5KGJhc2VDb25maWcsICdleHBlcmltZW50YWxQYXJzZUNsYXNzTmFtZScsIGV4cGVyaW1lbnRhbFBhcnNlQ2xhc3NOYW1lKVxuXG4gICAgb3ZlcnJpZGVDb25maWdQcm9wZXJ0aWVzKGJhc2VDb25maWcudGhlbWUsIG92ZXJyaWRlLnRoZW1lKVxuICAgIG92ZXJyaWRlQ29uZmlnUHJvcGVydGllcyhiYXNlQ29uZmlnLmNsYXNzR3JvdXBzLCBvdmVycmlkZS5jbGFzc0dyb3VwcylcbiAgICBvdmVycmlkZUNvbmZpZ1Byb3BlcnRpZXMoYmFzZUNvbmZpZy5jb25mbGljdGluZ0NsYXNzR3JvdXBzLCBvdmVycmlkZS5jb25mbGljdGluZ0NsYXNzR3JvdXBzKVxuICAgIG92ZXJyaWRlQ29uZmlnUHJvcGVydGllcyhcbiAgICAgICAgYmFzZUNvbmZpZy5jb25mbGljdGluZ0NsYXNzR3JvdXBNb2RpZmllcnMsXG4gICAgICAgIG92ZXJyaWRlLmNvbmZsaWN0aW5nQ2xhc3NHcm91cE1vZGlmaWVycyxcbiAgICApXG4gICAgb3ZlcnJpZGVQcm9wZXJ0eShiYXNlQ29uZmlnLCAncG9zdGZpeExvb2t1cENsYXNzR3JvdXBzJywgb3ZlcnJpZGUucG9zdGZpeExvb2t1cENsYXNzR3JvdXBzKVxuICAgIG92ZXJyaWRlUHJvcGVydHkoYmFzZUNvbmZpZywgJ29yZGVyU2Vuc2l0aXZlTW9kaWZpZXJzJywgb3ZlcnJpZGUub3JkZXJTZW5zaXRpdmVNb2RpZmllcnMpXG5cbiAgICBtZXJnZUNvbmZpZ1Byb3BlcnRpZXMoYmFzZUNvbmZpZy50aGVtZSwgZXh0ZW5kLnRoZW1lKVxuICAgIG1lcmdlQ29uZmlnUHJvcGVydGllcyhiYXNlQ29uZmlnLmNsYXNzR3JvdXBzLCBleHRlbmQuY2xhc3NHcm91cHMpXG4gICAgbWVyZ2VDb25maWdQcm9wZXJ0aWVzKGJhc2VDb25maWcuY29uZmxpY3RpbmdDbGFzc0dyb3VwcywgZXh0ZW5kLmNvbmZsaWN0aW5nQ2xhc3NHcm91cHMpXG4gICAgbWVyZ2VDb25maWdQcm9wZXJ0aWVzKFxuICAgICAgICBiYXNlQ29uZmlnLmNvbmZsaWN0aW5nQ2xhc3NHcm91cE1vZGlmaWVycyxcbiAgICAgICAgZXh0ZW5kLmNvbmZsaWN0aW5nQ2xhc3NHcm91cE1vZGlmaWVycyxcbiAgICApXG4gICAgbWVyZ2VBcnJheVByb3BlcnRpZXMoYmFzZUNvbmZpZywgZXh0ZW5kLCAncG9zdGZpeExvb2t1cENsYXNzR3JvdXBzJylcbiAgICBtZXJnZUFycmF5UHJvcGVydGllcyhiYXNlQ29uZmlnLCBleHRlbmQsICdvcmRlclNlbnNpdGl2ZU1vZGlmaWVycycpXG5cbiAgICByZXR1cm4gYmFzZUNvbmZpZ1xufVxuXG5jb25zdCBvdmVycmlkZVByb3BlcnR5ID0gPFQgZXh0ZW5kcyBvYmplY3QsIEsgZXh0ZW5kcyBrZXlvZiBUPihcbiAgICBiYXNlT2JqZWN0OiBULFxuICAgIG92ZXJyaWRlS2V5OiBLLFxuICAgIG92ZXJyaWRlVmFsdWU6IFRbS10gfCB1bmRlZmluZWQsXG4pID0+IHtcbiAgICBpZiAob3ZlcnJpZGVWYWx1ZSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIGJhc2VPYmplY3Rbb3ZlcnJpZGVLZXldID0gb3ZlcnJpZGVWYWx1ZVxuICAgIH1cbn1cblxuY29uc3Qgb3ZlcnJpZGVDb25maWdQcm9wZXJ0aWVzID0gKFxuICAgIGJhc2VPYmplY3Q6IFBhcnRpYWw8UmVjb3JkPHN0cmluZywgcmVhZG9ubHkgdW5rbm93bltdPj4sXG4gICAgb3ZlcnJpZGVPYmplY3Q6IFBhcnRpYWw8UmVjb3JkPHN0cmluZywgcmVhZG9ubHkgdW5rbm93bltdPj4gfCB1bmRlZmluZWQsXG4pID0+IHtcbiAgICBpZiAob3ZlcnJpZGVPYmplY3QpIHtcbiAgICAgICAgZm9yIChjb25zdCBrZXkgaW4gb3ZlcnJpZGVPYmplY3QpIHtcbiAgICAgICAgICAgIG92ZXJyaWRlUHJvcGVydHkoYmFzZU9iamVjdCwga2V5LCBvdmVycmlkZU9iamVjdFtrZXldKVxuICAgICAgICB9XG4gICAgfVxufVxuXG5jb25zdCBtZXJnZUNvbmZpZ1Byb3BlcnRpZXMgPSAoXG4gICAgYmFzZU9iamVjdDogUGFydGlhbDxSZWNvcmQ8c3RyaW5nLCByZWFkb25seSB1bmtub3duW10+PixcbiAgICBtZXJnZU9iamVjdDogUGFydGlhbDxSZWNvcmQ8c3RyaW5nLCByZWFkb25seSB1bmtub3duW10+PiB8IHVuZGVmaW5lZCxcbikgPT4ge1xuICAgIGlmIChtZXJnZU9iamVjdCkge1xuICAgICAgICBmb3IgKGNvbnN0IGtleSBpbiBtZXJnZU9iamVjdCkge1xuICAgICAgICAgICAgbWVyZ2VBcnJheVByb3BlcnRpZXMoYmFzZU9iamVjdCwgbWVyZ2VPYmplY3QsIGtleSlcbiAgICAgICAgfVxuICAgIH1cbn1cblxuY29uc3QgbWVyZ2VBcnJheVByb3BlcnRpZXMgPSA8S2V5IGV4dGVuZHMgc3RyaW5nPihcbiAgICBiYXNlT2JqZWN0OiBQYXJ0aWFsPFJlY29yZDxOb0luZmVyPEtleT4sIHJlYWRvbmx5IHVua25vd25bXT4+LFxuICAgIG1lcmdlT2JqZWN0OiBQYXJ0aWFsPFJlY29yZDxOb0luZmVyPEtleT4sIHJlYWRvbmx5IHVua25vd25bXT4+LFxuICAgIGtleTogS2V5LFxuKSA9PiB7XG4gICAgY29uc3QgbWVyZ2VWYWx1ZSA9IG1lcmdlT2JqZWN0W2tleV1cblxuICAgIGlmIChtZXJnZVZhbHVlICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgYmFzZU9iamVjdFtrZXldID0gYmFzZU9iamVjdFtrZXldID8gYmFzZU9iamVjdFtrZXldLmNvbmNhdChtZXJnZVZhbHVlKSA6IG1lcmdlVmFsdWVcbiAgICB9XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlVGFpbHdpbmRNZXJnZSB9IGZyb20gJy4vY3JlYXRlLXRhaWx3aW5kLW1lcmdlJ1xuaW1wb3J0IHsgZ2V0RGVmYXVsdENvbmZpZyB9IGZyb20gJy4vZGVmYXVsdC1jb25maWcnXG5pbXBvcnQgeyBtZXJnZUNvbmZpZ3MgfSBmcm9tICcuL21lcmdlLWNvbmZpZ3MnXG5pbXBvcnQgeyBBbnlDb25maWcsIENvbmZpZ0V4dGVuc2lvbiwgRGVmYXVsdENsYXNzR3JvdXBJZHMsIERlZmF1bHRUaGVtZUdyb3VwSWRzIH0gZnJvbSAnLi90eXBlcydcblxudHlwZSBDcmVhdGVDb25maWdTdWJzZXF1ZW50ID0gKGNvbmZpZzogQW55Q29uZmlnKSA9PiBBbnlDb25maWdcblxuZXhwb3J0IGNvbnN0IGV4dGVuZFRhaWx3aW5kTWVyZ2UgPSA8XG4gICAgQWRkaXRpb25hbENsYXNzR3JvdXBJZHMgZXh0ZW5kcyBzdHJpbmcgPSBuZXZlcixcbiAgICBBZGRpdGlvbmFsVGhlbWVHcm91cElkcyBleHRlbmRzIHN0cmluZyA9IG5ldmVyLFxuPihcbiAgICBjb25maWdFeHRlbnNpb246XG4gICAgICAgIHwgQ29uZmlnRXh0ZW5zaW9uPFxuICAgICAgICAgICAgICBEZWZhdWx0Q2xhc3NHcm91cElkcyB8IEFkZGl0aW9uYWxDbGFzc0dyb3VwSWRzLFxuICAgICAgICAgICAgICBEZWZhdWx0VGhlbWVHcm91cElkcyB8IEFkZGl0aW9uYWxUaGVtZUdyb3VwSWRzXG4gICAgICAgICAgPlxuICAgICAgICB8IENyZWF0ZUNvbmZpZ1N1YnNlcXVlbnQsXG4gICAgLi4uY3JlYXRlQ29uZmlnOiBDcmVhdGVDb25maWdTdWJzZXF1ZW50W11cbikgPT5cbiAgICB0eXBlb2YgY29uZmlnRXh0ZW5zaW9uID09PSAnZnVuY3Rpb24nXG4gICAgICAgID8gY3JlYXRlVGFpbHdpbmRNZXJnZShnZXREZWZhdWx0Q29uZmlnLCBjb25maWdFeHRlbnNpb24sIC4uLmNyZWF0ZUNvbmZpZylcbiAgICAgICAgOiBjcmVhdGVUYWlsd2luZE1lcmdlKFxuICAgICAgICAgICAgICAoKSA9PiBtZXJnZUNvbmZpZ3MoZ2V0RGVmYXVsdENvbmZpZygpLCBjb25maWdFeHRlbnNpb24pLFxuICAgICAgICAgICAgICAuLi5jcmVhdGVDb25maWcsXG4gICAgICAgICAgKVxuIiwgImltcG9ydCB7IGNyZWF0ZVRhaWx3aW5kTWVyZ2UgfSBmcm9tICcuL2NyZWF0ZS10YWlsd2luZC1tZXJnZSdcbmltcG9ydCB7IGdldERlZmF1bHRDb25maWcgfSBmcm9tICcuL2RlZmF1bHQtY29uZmlnJ1xuXG5leHBvcnQgY29uc3QgdHdNZXJnZSA9IGNyZWF0ZVRhaWx3aW5kTWVyZ2UoZ2V0RGVmYXVsdENvbmZpZylcbiIsICJpbXBvcnQgeyB0eXBlIENsYXNzVmFsdWUsIGNsc3ggfSBmcm9tIFwiY2xzeFwiO1xuaW1wb3J0IHsgZXh0ZW5kVGFpbHdpbmRNZXJnZSB9IGZyb20gXCJ0YWlsd2luZC1tZXJnZVwiO1xuXG5jb25zdCB0d01lcmdlID0gZXh0ZW5kVGFpbHdpbmRNZXJnZSh7XG4gIGV4dGVuZDoge1xuICAgIHRoZW1lOiB7XG4gICAgICByYWRpdXM6IFtcImNvbnRyb2xcIl0sXG4gICAgICB0ZXh0OiBbXCJ1aS1zbVwiLCBcInVpLXhzXCJdLFxuICAgIH0sXG4gIH0sXG59KTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNuKC4uLmlucHV0czogQ2xhc3NWYWx1ZVtdKSB7XG4gIHJldHVybiB0d01lcmdlKGNsc3goaW5wdXRzKSk7XG59XG5cbnR5cGUgQ2xhc3NOYW1lUHJvcDxTdGF0ZT4gPVxuICBzdHJpbmcgfCAoKHN0YXRlOiBTdGF0ZSkgPT4gc3RyaW5nIHwgdW5kZWZpbmVkKSB8IHVuZGVmaW5lZDtcblxuZXhwb3J0IGZ1bmN0aW9uIHdpdGhDbGFzc05hbWU8U3RhdGU+KFxuICBjbGFzc05hbWU6IENsYXNzTmFtZVByb3A8U3RhdGU+LFxuICAuLi5iYXNlOiBDbGFzc1ZhbHVlW11cbik6IHN0cmluZyB8ICgoc3RhdGU6IFN0YXRlKSA9PiBzdHJpbmcpIHtcbiAgaWYgKHR5cGVvZiBjbGFzc05hbWUgPT09IFwiZnVuY3Rpb25cIikge1xuICAgIHJldHVybiAoc3RhdGU6IFN0YXRlKSA9PiBjbiguLi5iYXNlLCBjbGFzc05hbWUoc3RhdGUpKTtcbiAgfVxuICByZXR1cm4gY24oLi4uYmFzZSwgY2xhc3NOYW1lKTtcbn1cbiIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IEZpZWxkIH0gZnJvbSBcIi4uL2ZpZWxkL2luZGV4Lm1qc1wiO1xuaW1wb3J0IHsganN4IGFzIF9qc3ggfSBmcm9tIFwicmVhY3QvanN4LXJ1bnRpbWVcIjtcbi8qKlxuICogQSBuYXRpdmUgaW5wdXQgZWxlbWVudCB0aGF0IGF1dG9tYXRpY2FsbHkgd29ya3Mgd2l0aCBbRmllbGRdKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9maWVsZCkuXG4gKiBSZW5kZXJzIGFuIGA8aW5wdXQ+YCBlbGVtZW50LlxuICpcbiAqIERvY3VtZW50YXRpb246IFtCYXNlIFVJIElucHV0XShodHRwczovL2Jhc2UtdWkuY29tL3JlYWN0L2NvbXBvbmVudHMvaW5wdXQpXG4gKi9cbmV4cG9ydCBjb25zdCBJbnB1dCA9IC8qI19fUFVSRV9fKi9SZWFjdC5mb3J3YXJkUmVmKGZ1bmN0aW9uIElucHV0KHByb3BzLCBmb3J3YXJkZWRSZWYpIHtcbiAgcmV0dXJuIC8qI19fUFVSRV9fKi9fanN4KEZpZWxkLkNvbnRyb2wsIHtcbiAgICByZWY6IGZvcndhcmRlZFJlZixcbiAgICAuLi5wcm9wc1xuICB9KTtcbn0pO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgSW5wdXQuZGlzcGxheU5hbWUgPSBcIklucHV0XCI7IiwgImV4cG9ydCB7IEZpZWxkUm9vdCBhcyBSb290IH0gZnJvbSBcIi4vcm9vdC9GaWVsZFJvb3QubWpzXCI7XG5leHBvcnQgeyBGaWVsZExhYmVsIGFzIExhYmVsIH0gZnJvbSBcIi4vbGFiZWwvRmllbGRMYWJlbC5tanNcIjtcbmV4cG9ydCB7IEZpZWxkRXJyb3IgYXMgRXJyb3IgfSBmcm9tIFwiLi9lcnJvci9GaWVsZEVycm9yLm1qc1wiO1xuZXhwb3J0IHsgRmllbGREZXNjcmlwdGlvbiBhcyBEZXNjcmlwdGlvbiB9IGZyb20gXCIuL2Rlc2NyaXB0aW9uL0ZpZWxkRGVzY3JpcHRpb24ubWpzXCI7XG5leHBvcnQgeyBGaWVsZENvbnRyb2wgYXMgQ29udHJvbCB9IGZyb20gXCIuL2NvbnRyb2wvRmllbGRDb250cm9sLm1qc1wiO1xuZXhwb3J0IHsgRmllbGRWYWxpZGl0eSBhcyBWYWxpZGl0eSB9IGZyb20gXCIuL3ZhbGlkaXR5L0ZpZWxkVmFsaWRpdHkubWpzXCI7XG5leHBvcnQgeyBGaWVsZEl0ZW0gYXMgSXRlbSB9IGZyb20gXCIuL2l0ZW0vRmllbGRJdGVtLm1qc1wiOyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZUlzb0xheW91dEVmZmVjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUlzb0xheW91dEVmZmVjdCc7XG5pbXBvcnQgeyB1c2VTdGFibGVDYWxsYmFjayB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrJztcbmltcG9ydCB7IEZpZWxkUm9vdENvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLXJvb3QtY29udGV4dC9GaWVsZFJvb3RDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgREVGQVVMVF9WQUxJRElUWV9TVEFURSwgZmllbGRWYWxpZGl0eU1hcHBpbmcgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLWNvbnN0YW50cy9jb25zdGFudHMubWpzXCI7XG5pbXBvcnQgeyB1c2VGaWVsZHNldFJvb3RDb250ZXh0IH0gZnJvbSBcIi4uLy4uL2ZpZWxkc2V0L3Jvb3QvRmllbGRzZXRSb290Q29udGV4dC5tanNcIjtcbmltcG9ydCB7IHVzZUZvcm1Db250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9mb3JtLWNvbnRleHQvRm9ybUNvbnRleHQubWpzXCI7XG5pbXBvcnQgeyBMYWJlbGFibGVQcm92aWRlciB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL2luZGV4Lm1qc1wiO1xuaW1wb3J0IHsgdXNlUmVuZGVyRWxlbWVudCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvdXNlUmVuZGVyRWxlbWVudC5tanNcIjtcbmltcG9ydCB7IHVzZUZpZWxkVmFsaWRhdGlvbiB9IGZyb20gXCIuL3VzZUZpZWxkVmFsaWRhdGlvbi5tanNcIjtcbmltcG9ydCB7IHVzZUZpZWxkQ29udHJvbFJlZ2lzdHJhdGlvbiB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtcmVnaXN0ZXItY29udHJvbC91c2VGaWVsZENvbnRyb2xSZWdpc3RyYXRpb24ubWpzXCI7XG5cbi8qKlxuICogQGludGVybmFsXG4gKi9cbmltcG9ydCB7IGpzeCBhcyBfanN4IH0gZnJvbSBcInJlYWN0L2pzeC1ydW50aW1lXCI7XG5jb25zdCBGaWVsZFJvb3RJbm5lciA9IC8qI19fUFVSRV9fKi9SZWFjdC5mb3J3YXJkUmVmKGZ1bmN0aW9uIEZpZWxkUm9vdElubmVyKGNvbXBvbmVudFByb3BzLCBmb3J3YXJkZWRSZWYpIHtcbiAgY29uc3Qge1xuICAgIGVycm9ycyxcbiAgICB2YWxpZGF0aW9uTW9kZTogZm9ybVZhbGlkYXRpb25Nb2RlLFxuICAgIHN1Ym1pdENvdW50UmVmXG4gIH0gPSB1c2VGb3JtQ29udGV4dCgpO1xuICBjb25zdCB7XG4gICAgcmVuZGVyLFxuICAgIGNsYXNzTmFtZSxcbiAgICB2YWxpZGF0ZTogdmFsaWRhdGVQcm9wLFxuICAgIHZhbGlkYXRpb25EZWJvdW5jZVRpbWUgPSAwLFxuICAgIHZhbGlkYXRpb25Nb2RlID0gZm9ybVZhbGlkYXRpb25Nb2RlLFxuICAgIG5hbWUsXG4gICAgZGlzYWJsZWQ6IGRpc2FibGVkUHJvcCA9IGZhbHNlLFxuICAgIGludmFsaWQ6IGludmFsaWRQcm9wLFxuICAgIGRpcnR5OiBkaXJ0eVByb3AsXG4gICAgdG91Y2hlZDogdG91Y2hlZFByb3AsXG4gICAgYWN0aW9uc1JlZixcbiAgICBzdHlsZSxcbiAgICAuLi5lbGVtZW50UHJvcHNcbiAgfSA9IGNvbXBvbmVudFByb3BzO1xuICBjb25zdCBkaXNhYmxlZEZpZWxkc2V0ID0gdXNlRmllbGRzZXRSb290Q29udGV4dCh0cnVlKT8uZGlzYWJsZWQ7XG4gIGNvbnN0IHZhbGlkYXRlID0gdXNlU3RhYmxlQ2FsbGJhY2sodmFsaWRhdGVQcm9wIHx8ICgoKSA9PiBudWxsKSk7XG4gIGNvbnN0IGRpc2FibGVkID0gZGlzYWJsZWRGaWVsZHNldCB8fCBkaXNhYmxlZFByb3A7XG4gIGNvbnN0IFt0b3VjaGVkU3RhdGUsIHNldFRvdWNoZWRVbndyYXBwZWRdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBbZGlydHlTdGF0ZSwgc2V0RGlydHlVbndyYXBwZWRdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBbZmlsbGVkLCBzZXRGaWxsZWRdID0gUmVhY3QudXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBbZm9jdXNlZCwgc2V0Rm9jdXNlZF0gPSBSZWFjdC51c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IGZvY3VzT3duZXJSZWYgPSBSZWFjdC51c2VSZWYodW5kZWZpbmVkKTtcbiAgY29uc3QgZGlydHkgPSBkaXJ0eVByb3AgPz8gZGlydHlTdGF0ZTtcbiAgY29uc3QgdG91Y2hlZCA9IHRvdWNoZWRQcm9wID8/IHRvdWNoZWRTdGF0ZTtcbiAgY29uc3QgbWFya2VkRGlydHlSZWYgPSBSZWFjdC51c2VSZWYoZGlydHkpO1xuICBjb25zdCByZWdpc3RlcmVkRmllbGRJZFJlZiA9IFJlYWN0LnVzZVJlZih1bmRlZmluZWQpO1xuICBjb25zdCBbcmVnaXN0ZXJlZEZpZWxkTmFtZSwgc2V0UmVnaXN0ZXJlZEZpZWxkTmFtZV0gPSBSZWFjdC51c2VTdGF0ZSgpO1xuICBjb25zdCBlZmZlY3RpdmVOYW1lID0gbmFtZSA/PyByZWdpc3RlcmVkRmllbGROYW1lO1xuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGlmIChkaXJ0eVByb3AgIT09IHVuZGVmaW5lZCkge1xuICAgICAgbWFya2VkRGlydHlSZWYuY3VycmVudCA9IGRpcnR5UHJvcDtcbiAgICB9XG4gIH0sIFtkaXJ0eVByb3BdKTtcbiAgY29uc3Qgc2V0RGlydHkgPSB1c2VTdGFibGVDYWxsYmFjayh2YWx1ZSA9PiB7XG4gICAgaWYgKGRpcnR5UHJvcCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh2YWx1ZSkge1xuICAgICAgbWFya2VkRGlydHlSZWYuY3VycmVudCA9IHRydWU7XG4gICAgfVxuICAgIHNldERpcnR5VW53cmFwcGVkKHZhbHVlKTtcbiAgfSk7XG4gIGNvbnN0IHNldFRvdWNoZWQgPSB1c2VTdGFibGVDYWxsYmFjayh2YWx1ZSA9PiB7XG4gICAgaWYgKHRvdWNoZWRQcm9wICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc2V0VG91Y2hlZFVud3JhcHBlZCh2YWx1ZSk7XG4gIH0pO1xuICBjb25zdCBzaG91bGRWYWxpZGF0ZU9uQ2hhbmdlID0gdXNlU3RhYmxlQ2FsbGJhY2soKCkgPT4gdmFsaWRhdGlvbk1vZGUgPT09ICdvbkNoYW5nZScgfHwgdmFsaWRhdGlvbk1vZGUgPT09ICdvblN1Ym1pdCcgJiYgc3VibWl0Q291bnRSZWYuY3VycmVudCA+IDApO1xuICBjb25zdCBmb3JtRXJyb3IgPSBlZmZlY3RpdmVOYW1lICYmIE9iamVjdC5oYXNPd24oZXJyb3JzLCBlZmZlY3RpdmVOYW1lKSA/IGVycm9yc1tlZmZlY3RpdmVOYW1lXSA6IG51bGw7XG4gIGNvbnN0IGhhc0Zvcm1FcnJvciA9ICEhKEFycmF5LmlzQXJyYXkoZm9ybUVycm9yKSA/IGZvcm1FcnJvci5sZW5ndGggOiBmb3JtRXJyb3IpO1xuICBjb25zdCBpbnZhbGlkID0gaW52YWxpZFByb3AgPT09IHRydWUgfHwgaGFzRm9ybUVycm9yO1xuICBjb25zdCBbdmFsaWRpdHlEYXRhLCBzZXRWYWxpZGl0eURhdGFdID0gUmVhY3QudXNlU3RhdGUoe1xuICAgIHN0YXRlOiBERUZBVUxUX1ZBTElESVRZX1NUQVRFLFxuICAgIGVycm9yOiAnJyxcbiAgICBlcnJvcnM6IFtdLFxuICAgIHZhbHVlOiBudWxsLFxuICAgIGluaXRpYWxWYWx1ZTogbnVsbFxuICB9KTtcblxuICAvLyBBcHAtY29udHJvbGxlZCBpbnZhbGlkaXR5ICh0aGUgYGludmFsaWRgIHByb3AgYW5kIGA8Rm9ybT5gIGVycm9ycykga2VlcHMgdGhlIGZpZWxkIG1hcmtlZFxuICAvLyBpbnZhbGlkIGV2ZW4gd2hpbGUgZGlzYWJsZWQuIE9ubHkgY29tcHV0ZWQgdmFsaWRpdHkgKG5hdGl2ZSBjb25zdHJhaW50cyBhbmQgYHZhbGlkYXRlYClcbiAgLy8gaXMgc3VwcHJlc3NlZCB3aGVuIGRpc2FibGVkLCBtYXRjaGluZyBgOmRpc2FibGVkYCBub3QgcGFydGljaXBhdGluZyBpbiBjb25zdHJhaW50IHZhbGlkYXRpb24uXG4gIGNvbnN0IHZhbGlkID0gIWludmFsaWQgJiYgKGRpc2FibGVkID8gbnVsbCA6IHZhbGlkaXR5RGF0YS5zdGF0ZS52YWxpZCk7XG4gIGNvbnN0IHN0YXRlID0gUmVhY3QudXNlTWVtbygoKSA9PiAoe1xuICAgIGRpc2FibGVkLFxuICAgIHRvdWNoZWQsXG4gICAgZGlydHksXG4gICAgdmFsaWQsXG4gICAgZmlsbGVkLFxuICAgIGZvY3VzZWRcbiAgfSksIFtkaXNhYmxlZCwgdG91Y2hlZCwgZGlydHksIHZhbGlkLCBmaWxsZWQsIGZvY3VzZWRdKTtcbiAgY29uc3QgdmFsaWRhdGlvbiA9IHVzZUZpZWxkVmFsaWRhdGlvbih7XG4gICAgc2V0VmFsaWRpdHlEYXRhLFxuICAgIHZhbGlkYXRlLFxuICAgIHZhbGlkaXR5RGF0YSxcbiAgICB2YWxpZGF0aW9uRGVib3VuY2VUaW1lLFxuICAgIGludmFsaWQsXG4gICAgbWFya2VkRGlydHlSZWYsXG4gICAgc3RhdGUsXG4gICAgc2hvdWxkVmFsaWRhdGVPbkNoYW5nZSxcbiAgICB2YWxpZGF0aW9uTW9kZSxcbiAgICByZWdpc3RlcmVkRmllbGRJZFJlZlxuICB9KTtcbiAgY29uc3QgW3ZhbGlkYXRlRmllbGRDb250cm9sLCByZWdpc3RlckZpZWxkQ29udHJvbF0gPSB1c2VGaWVsZENvbnRyb2xSZWdpc3RyYXRpb24oe1xuICAgIGNoYW5nZTogdmFsaWRhdGlvbi5jaGFuZ2UsXG4gICAgY29tbWl0OiB2YWxpZGF0aW9uLmNvbW1pdCxcbiAgICBpbnZhbGlkLFxuICAgIG1hcmtlZERpcnR5UmVmLFxuICAgIG5hbWUsXG4gICAgc2V0UmVnaXN0ZXJlZEZpZWxkTmFtZSxcbiAgICByZWdpc3RlcmVkRmllbGRJZFJlZixcbiAgICBzZXRWYWxpZGl0eURhdGEsXG4gICAgdmFsaWRpdHlEYXRhXG4gIH0pO1xuICBSZWFjdC51c2VJbXBlcmF0aXZlSGFuZGxlKGFjdGlvbnNSZWYsICgpID0+ICh7XG4gICAgdmFsaWRhdGU6IHZhbGlkYXRlRmllbGRDb250cm9sXG4gIH0pLCBbdmFsaWRhdGVGaWVsZENvbnRyb2xdKTtcbiAgY29uc3QgY29udGV4dFZhbHVlID0gUmVhY3QudXNlTWVtbygoKSA9PiAoe1xuICAgIGludmFsaWQsXG4gICAgbmFtZTogZWZmZWN0aXZlTmFtZSxcbiAgICB2YWxpZGl0eURhdGEsXG4gICAgc2V0VmFsaWRpdHlEYXRhLFxuICAgIGRpc2FibGVkLFxuICAgIHNldFRvdWNoZWQsXG4gICAgc2V0RGlydHksXG4gICAgc2V0RmlsbGVkLFxuICAgIHNldEZvY3VzZWQsXG4gICAgZm9jdXNPd25lclJlZixcbiAgICB2YWxpZGF0aW9uTW9kZSxcbiAgICBzaG91bGRWYWxpZGF0ZU9uQ2hhbmdlLFxuICAgIHN0YXRlLFxuICAgIHJlZ2lzdGVyRmllbGRDb250cm9sLFxuICAgIHZhbGlkYXRpb25cbiAgfSksIFtpbnZhbGlkLCBlZmZlY3RpdmVOYW1lLCB2YWxpZGl0eURhdGEsIGRpc2FibGVkLCBzZXRUb3VjaGVkLCBzZXREaXJ0eSwgc2V0RmlsbGVkLCBzZXRGb2N1c2VkLCB2YWxpZGF0aW9uTW9kZSwgc2hvdWxkVmFsaWRhdGVPbkNoYW5nZSwgc3RhdGUsIHJlZ2lzdGVyRmllbGRDb250cm9sLCB2YWxpZGF0aW9uXSk7XG4gIGNvbnN0IGVsZW1lbnQgPSB1c2VSZW5kZXJFbGVtZW50KCdkaXYnLCBjb21wb25lbnRQcm9wcywge1xuICAgIHJlZjogZm9yd2FyZGVkUmVmLFxuICAgIHN0YXRlLFxuICAgIHByb3BzOiBlbGVtZW50UHJvcHMsXG4gICAgc3RhdGVBdHRyaWJ1dGVzTWFwcGluZzogZmllbGRWYWxpZGl0eU1hcHBpbmdcbiAgfSk7XG4gIHJldHVybiAvKiNfX1BVUkVfXyovX2pzeChGaWVsZFJvb3RDb250ZXh0LlByb3ZpZGVyLCB7XG4gICAgdmFsdWU6IGNvbnRleHRWYWx1ZSxcbiAgICBjaGlsZHJlbjogZWxlbWVudFxuICB9KTtcbn0pO1xuXG4vKipcbiAqIEdyb3VwcyBhbGwgcGFydHMgb2YgdGhlIGZpZWxkLlxuICogUmVuZGVycyBhIGA8ZGl2PmAgZWxlbWVudC5cbiAqXG4gKiBEb2N1bWVudGF0aW9uOiBbQmFzZSBVSSBGaWVsZF0oaHR0cHM6Ly9iYXNlLXVpLmNvbS9yZWFjdC9jb21wb25lbnRzL2ZpZWxkKVxuICovXG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBGaWVsZFJvb3RJbm5lci5kaXNwbGF5TmFtZSA9IFwiRmllbGRSb290SW5uZXJcIjtcbmV4cG9ydCBjb25zdCBGaWVsZFJvb3QgPSAvKiNfX1BVUkVfXyovUmVhY3QuZm9yd2FyZFJlZihmdW5jdGlvbiBGaWVsZFJvb3QoY29tcG9uZW50UHJvcHMsIGZvcndhcmRlZFJlZikge1xuICByZXR1cm4gLyojX19QVVJFX18qL19qc3goTGFiZWxhYmxlUHJvdmlkZXIsIHtcbiAgICBjaGlsZHJlbjogLyojX19QVVJFX18qL19qc3goRmllbGRSb290SW5uZXIsIHtcbiAgICAgIC4uLmNvbXBvbmVudFByb3BzLFxuICAgICAgcmVmOiBmb3J3YXJkZWRSZWZcbiAgICB9KVxuICB9KTtcbn0pO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgRmllbGRSb290LmRpc3BsYXlOYW1lID0gXCJGaWVsZFJvb3RcIjsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgX2Zvcm1hdEVycm9yTWVzc2FnZSBmcm9tIFwiQGJhc2UtdWkvdXRpbHMvZm9ybWF0RXJyb3JNZXNzYWdlXCI7XG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBFTVBUWV9PQkpFQ1QgfSBmcm9tICdAYmFzZS11aS91dGlscy9lbXB0eSc7XG5pbXBvcnQgeyBOT09QIH0gZnJvbSBcIi4uL25vb3AubWpzXCI7XG5pbXBvcnQgeyBERUZBVUxUX0ZJRUxEX1JPT1RfU1RBVEUsIERFRkFVTFRfVkFMSURJVFlfU1RBVEUgfSBmcm9tIFwiLi4vZmllbGQtY29uc3RhbnRzL2NvbnN0YW50cy5tanNcIjtcbmV4cG9ydCBjb25zdCBERUZBVUxUX0ZJRUxEX1JPT1RfQ09OVEVYVCA9IHtcbiAgaW52YWxpZDogdW5kZWZpbmVkLFxuICBuYW1lOiB1bmRlZmluZWQsXG4gIHZhbGlkaXR5RGF0YToge1xuICAgIHN0YXRlOiBERUZBVUxUX1ZBTElESVRZX1NUQVRFLFxuICAgIGVycm9yczogW10sXG4gICAgZXJyb3I6ICcnLFxuICAgIHZhbHVlOiAnJyxcbiAgICBpbml0aWFsVmFsdWU6IG51bGxcbiAgfSxcbiAgc2V0VmFsaWRpdHlEYXRhOiBOT09QLFxuICBkaXNhYmxlZDogdW5kZWZpbmVkLFxuICBzZXRUb3VjaGVkOiBOT09QLFxuICBzZXREaXJ0eTogTk9PUCxcbiAgc2V0RmlsbGVkOiBOT09QLFxuICBzZXRGb2N1c2VkOiBOT09QLFxuICBmb2N1c093bmVyUmVmOiB7XG4gICAgY3VycmVudDogdW5kZWZpbmVkXG4gIH0sXG4gIHZhbGlkYXRpb25Nb2RlOiAnb25TdWJtaXQnLFxuICBzaG91bGRWYWxpZGF0ZU9uQ2hhbmdlOiAoKSA9PiBmYWxzZSxcbiAgc3RhdGU6IERFRkFVTFRfRklFTERfUk9PVF9TVEFURSxcbiAgcmVnaXN0ZXJGaWVsZENvbnRyb2w6IE5PT1AsXG4gIHZhbGlkYXRpb246IHtcbiAgICBnZXRWYWxpZGF0aW9uUHJvcHM6IChfZGlzYWJsZWQsIHByb3BzID0gRU1QVFlfT0JKRUNUKSA9PiBwcm9wcyxcbiAgICBpbnB1dFJlZjoge1xuICAgICAgY3VycmVudDogbnVsbFxuICAgIH0sXG4gICAgcmVnaXN0ZXJlZElucHV0czogbmV3IE1hcCgpLFxuICAgIHJlZ2lzdGVySW5wdXQ6IE5PT1AsXG4gICAgZ2V0SW5wdXRDb250cm9sOiAoKSA9PiBudWxsLFxuICAgIGNvbW1pdDogYXN5bmMgKCkgPT4ge30sXG4gICAgY2hhbmdlOiBOT09QXG4gIH1cbn07XG5leHBvcnQgY29uc3QgRmllbGRSb290Q29udGV4dCA9IC8qI19fUFVSRV9fKi9SZWFjdC5jcmVhdGVDb250ZXh0KERFRkFVTFRfRklFTERfUk9PVF9DT05URVhUKTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIEZpZWxkUm9vdENvbnRleHQuZGlzcGxheU5hbWUgPSBcIkZpZWxkUm9vdENvbnRleHRcIjtcbmV4cG9ydCBmdW5jdGlvbiB1c2VGaWVsZFJvb3RDb250ZXh0KG9wdGlvbmFsID0gdHJ1ZSkge1xuICBjb25zdCBjb250ZXh0ID0gUmVhY3QudXNlQ29udGV4dChGaWVsZFJvb3RDb250ZXh0KTtcbiAgaWYgKGNvbnRleHQuc2V0VmFsaWRpdHlEYXRhID09PSBOT09QICYmICFvcHRpb25hbCkge1xuICAgIHRocm93IG5ldyBFcnJvcihwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIgPyAnQmFzZSBVSTogRmllbGRSb290Q29udGV4dCBpcyBtaXNzaW5nLiBGaWVsZCBwYXJ0cyBtdXN0IGJlIHBsYWNlZCB3aXRoaW4gPEZpZWxkLlJvb3Q+LicgOiBfZm9ybWF0RXJyb3JNZXNzYWdlKDI4KSk7XG4gIH1cbiAgcmV0dXJuIGNvbnRleHQ7XG59IiwgIi8qKlxuICogUHJlc2VudCB3aGVuIHRoZSBmaWVsZCBpcyBkaXNhYmxlZC5cbiAqL1xuZXhwb3J0IGNvbnN0IGRpc2FibGVkID0gJ2RhdGEtZGlzYWJsZWQnO1xuLyoqXG4gKiBQcmVzZW50IHdoZW4gdGhlIGZpZWxkIGlzIGluIGEgdmFsaWQgc3RhdGUuXG4gKi9cbmV4cG9ydCBjb25zdCB2YWxpZCA9ICdkYXRhLXZhbGlkJztcbi8qKlxuICogUHJlc2VudCB3aGVuIHRoZSBmaWVsZCBpcyBpbiBhbiBpbnZhbGlkIHN0YXRlLlxuICovXG5leHBvcnQgY29uc3QgaW52YWxpZCA9ICdkYXRhLWludmFsaWQnO1xuLyoqXG4gKiBQcmVzZW50IHdoZW4gdGhlIGZpZWxkIGhhcyBiZWVuIHRvdWNoZWQuXG4gKi9cbmV4cG9ydCBjb25zdCB0b3VjaGVkID0gJ2RhdGEtdG91Y2hlZCc7XG4vKipcbiAqIFByZXNlbnQgd2hlbiB0aGUgZmllbGQncyB2YWx1ZSBoYXMgY2hhbmdlZC5cbiAqL1xuZXhwb3J0IGNvbnN0IGRpcnR5ID0gJ2RhdGEtZGlydHknO1xuLyoqXG4gKiBQcmVzZW50IHdoZW4gdGhlIGZpZWxkIGlzIGZpbGxlZC5cbiAqL1xuZXhwb3J0IGNvbnN0IGZpbGxlZCA9ICdkYXRhLWZpbGxlZCc7XG4vKipcbiAqIFByZXNlbnQgd2hlbiB0aGUgZmllbGQgY29udHJvbCBpcyBmb2N1c2VkLlxuICovXG5leHBvcnQgY29uc3QgZm9jdXNlZCA9ICdkYXRhLWZvY3VzZWQnOyIsICJpbXBvcnQgKiBhcyBGaWVsZENvbnRyb2xEYXRhQXR0cmlidXRlcyBmcm9tIFwiLi4vLi4vZmllbGQvY29udHJvbC9GaWVsZENvbnRyb2xEYXRhQXR0cmlidXRlcy5tanNcIjtcbmV4cG9ydCBjb25zdCBERUZBVUxUX1ZBTElESVRZX1NUQVRFID0ge1xuICBiYWRJbnB1dDogZmFsc2UsXG4gIGN1c3RvbUVycm9yOiBmYWxzZSxcbiAgcGF0dGVybk1pc21hdGNoOiBmYWxzZSxcbiAgcmFuZ2VPdmVyZmxvdzogZmFsc2UsXG4gIHJhbmdlVW5kZXJmbG93OiBmYWxzZSxcbiAgc3RlcE1pc21hdGNoOiBmYWxzZSxcbiAgdG9vTG9uZzogZmFsc2UsXG4gIHRvb1Nob3J0OiBmYWxzZSxcbiAgdHlwZU1pc21hdGNoOiBmYWxzZSxcbiAgdmFsaWQ6IG51bGwsXG4gIHZhbHVlTWlzc2luZzogZmFsc2Vcbn07XG5leHBvcnQgY29uc3QgREVGQVVMVF9GSUVMRF9TVEFURV9BVFRSSUJVVEVTID0ge1xuICB2YWxpZDogbnVsbCxcbiAgdG91Y2hlZDogZmFsc2UsXG4gIGRpcnR5OiBmYWxzZSxcbiAgZmlsbGVkOiBmYWxzZSxcbiAgZm9jdXNlZDogZmFsc2Vcbn07XG5leHBvcnQgY29uc3QgREVGQVVMVF9GSUVMRF9ST09UX1NUQVRFID0ge1xuICBkaXNhYmxlZDogZmFsc2UsXG4gIC4uLkRFRkFVTFRfRklFTERfU1RBVEVfQVRUUklCVVRFU1xufTtcbmV4cG9ydCBjb25zdCBmaWVsZFZhbGlkaXR5TWFwcGluZyA9IHtcbiAgdmFsaWQodmFsdWUpIHtcbiAgICBpZiAodmFsdWUgPT09IG51bGwpIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICBpZiAodmFsdWUpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIFtGaWVsZENvbnRyb2xEYXRhQXR0cmlidXRlcy52YWxpZF06ICcnXG4gICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgW0ZpZWxkQ29udHJvbERhdGFBdHRyaWJ1dGVzLmludmFsaWRdOiAnJ1xuICAgIH07XG4gIH1cbn07IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0IF9mb3JtYXRFcnJvck1lc3NhZ2UgZnJvbSBcIkBiYXNlLXVpL3V0aWxzL2Zvcm1hdEVycm9yTWVzc2FnZVwiO1xuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuZXhwb3J0IGNvbnN0IEZpZWxkc2V0Um9vdENvbnRleHQgPSAvKiNfX1BVUkVfXyovUmVhY3QuY3JlYXRlQ29udGV4dCh1bmRlZmluZWQpO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgRmllbGRzZXRSb290Q29udGV4dC5kaXNwbGF5TmFtZSA9IFwiRmllbGRzZXRSb290Q29udGV4dFwiO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUZpZWxkc2V0Um9vdENvbnRleHQob3B0aW9uYWwgPSBmYWxzZSkge1xuICBjb25zdCBjb250ZXh0ID0gUmVhY3QudXNlQ29udGV4dChGaWVsZHNldFJvb3RDb250ZXh0KTtcbiAgaWYgKCFjb250ZXh0ICYmICFvcHRpb25hbCkge1xuICAgIHRocm93IG5ldyBFcnJvcihwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIgPyAnQmFzZSBVSTogRmllbGRzZXRSb290Q29udGV4dCBpcyBtaXNzaW5nLiBGaWVsZHNldCBwYXJ0cyBtdXN0IGJlIHBsYWNlZCB3aXRoaW4gPEZpZWxkc2V0LlJvb3Q+LicgOiBfZm9ybWF0RXJyb3JNZXNzYWdlKDg2KSk7XG4gIH1cbiAgcmV0dXJuIGNvbnRleHQ7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgTk9PUCB9IGZyb20gXCIuLi9ub29wLm1qc1wiO1xuZXhwb3J0IGNvbnN0IEZvcm1Db250ZXh0ID0gLyojX19QVVJFX18qL1JlYWN0LmNyZWF0ZUNvbnRleHQoe1xuICBlbGVtZW50UmVmOiB7XG4gICAgY3VycmVudDogbnVsbFxuICB9LFxuICBmb3JtUmVmOiB7XG4gICAgY3VycmVudDoge1xuICAgICAgZmllbGRzOiBuZXcgTWFwKClcbiAgICB9XG4gIH0sXG4gIGVycm9yczoge30sXG4gIGNsZWFyRXJyb3JzOiBOT09QLFxuICB2YWxpZGF0aW9uTW9kZTogJ29uU3VibWl0JyxcbiAgc3VibWl0Q291bnRSZWY6IHtcbiAgICBjdXJyZW50OiAwXG4gIH1cbn0pO1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgRm9ybUNvbnRleHQuZGlzcGxheU5hbWUgPSBcIkZvcm1Db250ZXh0XCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlRm9ybUNvbnRleHQoKSB7XG4gIHJldHVybiBSZWFjdC51c2VDb250ZXh0KEZvcm1Db250ZXh0KTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VTdGFibGVDYWxsYmFjayB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrJztcbmltcG9ydCB7IHVzZVJlZldpdGhJbml0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlUmVmV2l0aEluaXQnO1xuaW1wb3J0IHsgdXNlQmFzZVVpSWQgfSBmcm9tIFwiLi4vdXNlQmFzZVVpSWQubWpzXCI7XG5pbXBvcnQgeyBMYWJlbGFibGVDb250ZXh0LCB1c2VMYWJlbGFibGVDb250ZXh0IH0gZnJvbSBcIi4vTGFiZWxhYmxlQ29udGV4dC5tanNcIjtcbmltcG9ydCB7IGpzeCBhcyBfanN4IH0gZnJvbSBcInJlYWN0L2pzeC1ydW50aW1lXCI7XG5leHBvcnQgY29uc3QgTGFiZWxhYmxlUHJvdmlkZXIgPSBmdW5jdGlvbiBMYWJlbGFibGVQcm92aWRlcihwcm9wcykge1xuICBjb25zdCBkZWZhdWx0SWQgPSB1c2VCYXNlVWlJZCgpO1xuICBjb25zdCBbY29udHJvbElkU3RhdGUsIHNldENvbnRyb2xJZFN0YXRlXSA9IFJlYWN0LnVzZVN0YXRlKGRlZmF1bHRJZCk7XG4gIGNvbnN0IFtsYWJlbElkLCBzZXRMYWJlbElkXSA9IFJlYWN0LnVzZVN0YXRlKCk7XG4gIGNvbnN0IFttZXNzYWdlSWRzLCBzZXRNZXNzYWdlSWRzXSA9IFJlYWN0LnVzZVN0YXRlKFtdKTtcblxuICAvLyBgdW5kZWZpbmVkYCBvbmx5IHN1cnZpdmVzIHVudGlsIHRoZSBSZWFjdCAxNyBmYWxsYmFjayBpZCBpcyBhc3NpZ25lZC4gRG8gbm90IHVzZSBgPz9gOlxuICAvLyBgbnVsbGAgZGVsaWJlcmF0ZWx5IHN1cHByZXNzZXMgYGh0bWxGb3JgLlxuICBjb25zdCBjb250cm9sSWQgPSBjb250cm9sSWRTdGF0ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdElkIDogY29udHJvbElkU3RhdGU7XG4gIGNvbnN0IHJlZ2lzdHJhdGlvbnNSZWYgPSB1c2VSZWZXaXRoSW5pdCgoKSA9PiBuZXcgTWFwKCkpO1xuICBjb25zdCB7XG4gICAgbWVzc2FnZUlkczogcGFyZW50TWVzc2FnZUlkc1xuICB9ID0gdXNlTGFiZWxhYmxlQ29udGV4dCgpO1xuICBjb25zdCByZWdpc3RlckNvbnRyb2xJZCA9IHVzZVN0YWJsZUNhbGxiYWNrKChzb3VyY2UsIG5leHRJZCkgPT4ge1xuICAgIGNvbnN0IHJlZ2lzdHJhdGlvbnMgPSByZWdpc3RyYXRpb25zUmVmLmN1cnJlbnQ7XG4gICAgaWYgKG5leHRJZCA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICByZWdpc3RyYXRpb25zLmRlbGV0ZShzb3VyY2UpO1xuICAgIH0gZWxzZSB7XG4gICAgICByZWdpc3RyYXRpb25zLnNldChzb3VyY2UsIG5leHRJZCk7XG4gICAgfVxuICAgIHNldENvbnRyb2xJZFN0YXRlKHByZXYgPT4ge1xuICAgICAgaWYgKHJlZ2lzdHJhdGlvbnMuc2l6ZSA9PT0gMCkge1xuICAgICAgICAvLyBBIGhpZGRlbiBzdWJ0cmVlIChSZWFjdCBBY3Rpdml0eSwgYSByZS1zdXNwZW5kaW5nIFN1c3BlbnNlKSBkZXN0cm95cyBlZmZlY3RzIGJ1dCBrZWVwc1xuICAgICAgICAvLyBpdHMgRE9NLCBzbyBwcmVzZXJ2ZSBpdHMgc2VsZWN0ZWQgY29udHJvbC5cbiAgICAgICAgcmV0dXJuIHByZXY7XG4gICAgICB9XG4gICAgICBsZXQgbmV4dENvbnRyb2xJZDtcbiAgICAgIGZvciAoY29uc3QgaWQgb2YgcmVnaXN0cmF0aW9ucy52YWx1ZXMoKSkge1xuICAgICAgICAvLyBLZWVwIHRoZSBjdXJyZW50IHNlbGVjdGlvbiB3aGlsZSBpdCBpcyBzdGlsbCByZWdpc3RlcmVkLCBzbyByYXBpZCB1bm1vdW50L3JlbW91bnRcbiAgICAgICAgLy8gY3ljbGVzIGRvbid0IGNodXJuIGl0LlxuICAgICAgICBpZiAoaWQgPT09IHByZXYpIHtcbiAgICAgICAgICByZXR1cm4gcHJldjtcbiAgICAgICAgfVxuICAgICAgICBpZiAobmV4dENvbnRyb2xJZCA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgbmV4dENvbnRyb2xJZCA9IGlkO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm4gbmV4dENvbnRyb2xJZDtcbiAgICB9KTtcbiAgfSk7XG4gIGNvbnN0IHJlc2V0Q29udHJvbElkID0gdXNlU3RhYmxlQ2FsbGJhY2soKCkgPT4ge1xuICAgIGlmIChyZWdpc3RyYXRpb25zUmVmLmN1cnJlbnQuc2l6ZSA9PT0gMCkge1xuICAgICAgc2V0Q29udHJvbElkU3RhdGUoZGVmYXVsdElkKTtcbiAgICB9XG4gIH0pO1xuICBjb25zdCBnZXREZXNjcmlwdGlvblByb3BzID0gUmVhY3QudXNlQ2FsbGJhY2soZXh0ZXJuYWxQcm9wcyA9PiB7XG4gICAgY29uc3QgaWRzID0gZXh0ZXJuYWxQcm9wc1snYXJpYS1kZXNjcmliZWRieSddID8gZXh0ZXJuYWxQcm9wc1snYXJpYS1kZXNjcmliZWRieSddLnNwbGl0KCcgJykgOiBbXTtcbiAgICBpZHMucHVzaCguLi5wYXJlbnRNZXNzYWdlSWRzLCAuLi5tZXNzYWdlSWRzKTtcbiAgICByZXR1cm4ge1xuICAgICAgLi4uZXh0ZXJuYWxQcm9wcyxcbiAgICAgICdhcmlhLWRlc2NyaWJlZGJ5JzogQXJyYXkuZnJvbShuZXcgU2V0KGlkcykpLmpvaW4oJyAnKSB8fCB1bmRlZmluZWRcbiAgICB9O1xuICB9LCBbcGFyZW50TWVzc2FnZUlkcywgbWVzc2FnZUlkc10pO1xuICBjb25zdCBjb250ZXh0VmFsdWUgPSBSZWFjdC51c2VNZW1vKCgpID0+ICh7XG4gICAgY29udHJvbElkLFxuICAgIHJlZ2lzdGVyQ29udHJvbElkLFxuICAgIHJlc2V0Q29udHJvbElkLFxuICAgIGxhYmVsSWQsXG4gICAgc2V0TGFiZWxJZCxcbiAgICBtZXNzYWdlSWRzLFxuICAgIHNldE1lc3NhZ2VJZHMsXG4gICAgZ2V0RGVzY3JpcHRpb25Qcm9wc1xuICB9KSwgW2NvbnRyb2xJZCwgcmVnaXN0ZXJDb250cm9sSWQsIHJlc2V0Q29udHJvbElkLCBsYWJlbElkLCBzZXRMYWJlbElkLCBtZXNzYWdlSWRzLCBzZXRNZXNzYWdlSWRzLCBnZXREZXNjcmlwdGlvblByb3BzXSk7XG4gIHJldHVybiAvKiNfX1BVUkVfXyovX2pzeChMYWJlbGFibGVDb250ZXh0LlByb3ZpZGVyLCB7XG4gICAgdmFsdWU6IGNvbnRleHRWYWx1ZSxcbiAgICBjaGlsZHJlbjogcHJvcHMuY2hpbGRyZW5cbiAgfSk7XG59O1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgTGFiZWxhYmxlUHJvdmlkZXIuZGlzcGxheU5hbWUgPSBcIkxhYmVsYWJsZVByb3ZpZGVyXCI7IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgU2FmZVJlYWN0IH0gZnJvbSBcIi4vc2FmZVJlYWN0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlRm9yY2VkUmVyZW5kZXJpbmcgfSBmcm9tIFwiLi91c2VGb3JjZWRSZXJlbmRlcmluZy5tanNcIjtcbmxldCBnbG9iYWxJZCA9IDA7XG5cbi8vIFRPRE8gUmVhY3QgMTc6IFJlbW92ZSBgdXNlR2xvYmFsSWRgIG9uY2UgUmVhY3QgMTcgc3VwcG9ydCBpcyByZW1vdmVkXG5mdW5jdGlvbiB1c2VHbG9iYWxJZChpZE92ZXJyaWRlLCBwcmVmaXggPSAnbXVpJykge1xuICBjb25zdCBkZWZhdWx0SWQgPSBSZWFjdC51c2VSZWYodW5kZWZpbmVkKTtcbiAgY29uc3QgZm9yY2VSZXJlbmRlciA9IHVzZUZvcmNlZFJlcmVuZGVyaW5nKCk7XG4gIGNvbnN0IGlkID0gaWRPdmVycmlkZSA/PyBkZWZhdWx0SWQuY3VycmVudDtcbiAgUmVhY3QudXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoZGVmYXVsdElkLmN1cnJlbnQgPT0gbnVsbCkge1xuICAgICAgLy8gRmFsbGJhY2sgdG8gdGhpcyBkZWZhdWx0IGlkIHdoZW4gcG9zc2libGUuXG4gICAgICAvLyBVc2UgdGhlIGluY3JlbWVudGluZyB2YWx1ZSBmb3IgY2xpZW50LXNpZGUgcmVuZGVyaW5nIG9ubHkuXG4gICAgICAvLyBXZSBjYW4ndCB1c2UgaXQgc2VydmVyLXNpZGUuXG4gICAgICAvLyBJZiB5b3Ugd2FudCB0byB1c2UgcmFuZG9tIHZhbHVlcyBwbGVhc2UgY29uc2lkZXIgdGhlIEJpcnRoZGF5IFByb2JsZW06IGh0dHBzOi8vZW4ud2lraXBlZGlhLm9yZy93aWtpL0JpcnRoZGF5X3Byb2JsZW1cbiAgICAgIGdsb2JhbElkICs9IDE7XG4gICAgICBkZWZhdWx0SWQuY3VycmVudCA9IGAke3ByZWZpeH0tJHtnbG9iYWxJZH1gO1xuICAgICAgLy8gR2VuZXJhdGUgdGhlIGZhbGxiYWNrIGV2ZW4gd2hpbGUgYGlkT3ZlcnJpZGVgIGlzIHNldC5cbiAgICAgIC8vIFJlbW92aW5nIHRoZSBvdmVycmlkZSB0aGVuIHN3YXBzIGluIHRoZSBleGlzdGluZyBpZCB3aXRoaW4gdGhlIHNhbWUgY29tbWl0LlxuICAgICAgLy8gRGVmZXJyaW5nIGdlbmVyYXRpb24gd291bGQgbGVhdmUgb25lIGNvbW1pdCB3aXRoIG5vIGlkLCBicmVha2luZyBgaHRtbEZvcmAgYW5kIGBhcmlhLWxhYmVsbGVkYnlgIGxpbmtzLlxuICAgICAgLy8gT25seSByZXJlbmRlciB3aGVuIHRoZSBmYWxsYmFjayBpcyB0aGUgdmFsdWUgYmVpbmcgcmVuZGVyZWQuXG4gICAgICBpZiAoaWRPdmVycmlkZSA9PSBudWxsKSB7XG4gICAgICAgIGZvcmNlUmVyZW5kZXIoKTtcbiAgICAgIH1cbiAgICB9XG4gIH0sIFtpZE92ZXJyaWRlLCBwcmVmaXgsIGZvcmNlUmVyZW5kZXJdKTtcbiAgcmV0dXJuIGlkO1xufVxuY29uc3QgbWF5YmVSZWFjdFVzZUlkID0gU2FmZVJlYWN0LnVzZUlkO1xuXG4vKipcbiAqXG4gKiBAZXhhbXBsZSA8ZGl2IGlkPXt1c2VJZCgpfSAvPlxuICogQHBhcmFtIHtzdHJpbmcgfCB1bmRlZmluZWR9IGlkT3ZlcnJpZGUgb3ZlcnJpZGVzIHRoZSBnZW5lcmF0ZWQgaWQgd2hlbiBwcm92aWRlZFxuICogQHBhcmFtIHtzdHJpbmcgfCB1bmRlZmluZWR9IHByZWZpeCBwcmVmaXhlcyB0aGUgZ2VuZXJhdGVkIGlkIHdoZW4gcHJvdmlkZWRcbiAqIEByZXR1cm5zIHtzdHJpbmcgfCB1bmRlZmluZWR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VJZChpZE92ZXJyaWRlLCBwcmVmaXgpIHtcbiAgLy8gUmVhY3QudXNlSWQoKSBpcyBvbmx5IGF2YWlsYWJsZSBmcm9tIFJlYWN0IDE4LjAuMC5cbiAgaWYgKG1heWJlUmVhY3RVc2VJZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgY29uc3QgcmVhY3RJZCA9IG1heWJlUmVhY3RVc2VJZCgpO1xuICAgIHJldHVybiBpZE92ZXJyaWRlID8/IChwcmVmaXggPyBgJHtwcmVmaXh9LSR7cmVhY3RJZH1gIDogcmVhY3RJZCk7XG4gIH1cblxuICAvLyBUT0RPOiB1bmNvbW1lbnQgb25jZSB3ZSBlbmFibGUgZXNsaW50LXBsdWdpbi1yZWFjdC1jb21waWxlciAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcmVhY3QtY29tcGlsZXIvcmVhY3QtY29tcGlsZXJcbiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIHJlYWN0LWhvb2tzL3J1bGVzLW9mLWhvb2tzIC0tIGBSZWFjdC51c2VJZGAgaXMgaW52YXJpYW50IGF0IHJ1bnRpbWUuXG4gIHJldHVybiB1c2VHbG9iYWxJZChpZE92ZXJyaWRlLCBwcmVmaXgpO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcblxuLyoqXG4gKiBSZXR1cm5zIGEgZnVuY3Rpb24gdGhhdCBmb3JjZXMgYSByZXJlbmRlci5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUZvcmNlZFJlcmVuZGVyaW5nKCkge1xuICBjb25zdCBbLCBzZXRTdGF0ZV0gPSBSZWFjdC51c2VTdGF0ZSh7fSk7XG4gIHJldHVybiBSZWFjdC51c2VDYWxsYmFjaygoKSA9PiB7XG4gICAgc2V0U3RhdGUoe30pO1xuICB9LCBbXSk7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0IHsgdXNlSWQgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VJZCc7XG5cbi8qKlxuICogV3JhcHMgYHVzZUlkYCBhbmQgcHJlZml4ZXMgZ2VuZXJhdGVkIGBpZGBzIHdpdGggYGJhc2UtdWktYFxuICogQHBhcmFtIHtzdHJpbmcgfCB1bmRlZmluZWR9IGlkT3ZlcnJpZGUgb3ZlcnJpZGVzIHRoZSBnZW5lcmF0ZWQgaWQgd2hlbiBwcm92aWRlZFxuICogQHJldHVybnMge3N0cmluZyB8IHVuZGVmaW5lZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUJhc2VVaUlkKGlkT3ZlcnJpZGUpIHtcbiAgcmV0dXJuIHVzZUlkKGlkT3ZlcnJpZGUsICdiYXNlLXVpJyk7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgTk9PUCB9IGZyb20gXCIuLi9ub29wLm1qc1wiO1xuLyoqXG4gKiBBIGNvbnRleHQgZm9yIHByb3ZpZGluZyBbbGFiZWxhYmxlIGVsZW1lbnRzXShodHRwczovL2h0bWwuc3BlYy53aGF0d2cub3JnL211bHRpcGFnZS9mb3Jtcy5odG1sI2NhdGVnb3J5LWxhYmVsKVxcXG4gKiB3aXRoIGFuIGFjY2Vzc2libGUgbmFtZSAobGFiZWwpIGFuZCBkZXNjcmlwdGlvbi5cbiAqL1xuZXhwb3J0IGNvbnN0IExhYmVsYWJsZUNvbnRleHQgPSAvKiNfX1BVUkVfXyovUmVhY3QuY3JlYXRlQ29udGV4dCh7XG4gIGNvbnRyb2xJZDogdW5kZWZpbmVkLFxuICByZWdpc3RlckNvbnRyb2xJZDogTk9PUCxcbiAgcmVzZXRDb250cm9sSWQ6IE5PT1AsXG4gIGxhYmVsSWQ6IHVuZGVmaW5lZCxcbiAgc2V0TGFiZWxJZDogTk9PUCxcbiAgbWVzc2FnZUlkczogW10sXG4gIHNldE1lc3NhZ2VJZHM6IE5PT1AsXG4gIGdldERlc2NyaXB0aW9uUHJvcHM6IGV4dGVybmFsUHJvcHMgPT4gZXh0ZXJuYWxQcm9wc1xufSk7XG5pZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09IFwicHJvZHVjdGlvblwiKSBMYWJlbGFibGVDb250ZXh0LmRpc3BsYXlOYW1lID0gXCJMYWJlbGFibGVDb250ZXh0XCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlTGFiZWxhYmxlQ29udGV4dCgpIHtcbiAgcmV0dXJuIFJlYWN0LnVzZUNvbnRleHQoTGFiZWxhYmxlQ29udGV4dCk7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlSXNvTGF5b3V0RWZmZWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0JztcbmltcG9ydCB7IHVzZVN0YWJsZUNhbGxiYWNrIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlU3RhYmxlQ2FsbGJhY2snO1xuaW1wb3J0IHsgdXNlUmVmV2l0aEluaXQgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VSZWZXaXRoSW5pdCc7XG5pbXBvcnQgeyBOT09QIH0gZnJvbSBcIi4uL25vb3AubWpzXCI7XG5pbXBvcnQgeyB1c2VCYXNlVWlJZCB9IGZyb20gXCIuLi91c2VCYXNlVWlJZC5tanNcIjtcbmltcG9ydCB7IHVzZUxhYmVsYWJsZUNvbnRleHQgfSBmcm9tIFwiLi9MYWJlbGFibGVDb250ZXh0Lm1qc1wiO1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUxhYmVsYWJsZUlkKHBhcmFtcyA9IHt9KSB7XG4gIGNvbnN0IHtcbiAgICBpZCxcbiAgICBlbmFibGVkID0gdHJ1ZVxuICB9ID0gcGFyYW1zO1xuICBjb25zdCB7XG4gICAgY29udHJvbElkLFxuICAgIHJlZ2lzdGVyQ29udHJvbElkLFxuICAgIHJlc2V0Q29udHJvbElkXG4gIH0gPSB1c2VMYWJlbGFibGVDb250ZXh0KCk7XG5cbiAgLy8gRGVsaWJlcmF0ZWx5IG5vdCBzZWVkZWQgd2l0aCBgaWRgOiBvbiBSZWFjdCAxNyB0aGUgc2VlZCB3b3VsZCBzdGljayBhcm91bmQgYWZ0ZXIgdGhlXG4gIC8vIGBpZGAgcHJvcCBpcyByZW1vdmVkLCBsZWF2aW5nIHRoZSBjb250cm9sIG9uIGEgc3RhbGUgaWQgZm9yZXZlci5cbiAgY29uc3QgZGVmYXVsdElkID0gdXNlQmFzZVVpSWQoKTtcbiAgY29uc3QgY29udHJvbFNvdXJjZVJlZiA9IHVzZVJlZldpdGhJbml0KCgpID0+IFN5bWJvbCgpKTtcbiAgY29uc3QgaGFzUmVnaXN0ZXJlZFJlZiA9IFJlYWN0LnVzZVJlZihmYWxzZSk7XG4gIGNvbnN0IGhhZEV4cGxpY2l0SWRSZWYgPSBSZWFjdC51c2VSZWYoZmFsc2UpO1xuICBjb25zdCB1bnJlZ2lzdGVyQ29udHJvbElkID0gdXNlU3RhYmxlQ2FsbGJhY2soKCkgPT4ge1xuICAgIGlmICghaGFzUmVnaXN0ZXJlZFJlZi5jdXJyZW50IHx8IHJlZ2lzdGVyQ29udHJvbElkID09PSBOT09QKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGhhc1JlZ2lzdGVyZWRSZWYuY3VycmVudCA9IGZhbHNlO1xuICAgIHJlZ2lzdGVyQ29udHJvbElkKGNvbnRyb2xTb3VyY2VSZWYuY3VycmVudCwgdW5kZWZpbmVkKTtcbiAgfSk7XG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKCFlbmFibGVkIHx8IHJlZ2lzdGVyQ29udHJvbElkID09PSBOT09QKSB7XG4gICAgICB1bnJlZ2lzdGVyQ29udHJvbElkKCk7XG4gICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBsZXQgbmV4dElkO1xuICAgIGlmIChpZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBoYWRFeHBsaWNpdElkUmVmLmN1cnJlbnQgPSB0cnVlO1xuICAgICAgbmV4dElkID0gaWQ7XG4gICAgfSBlbHNlIGlmIChoYWRFeHBsaWNpdElkUmVmLmN1cnJlbnQpIHtcbiAgICAgIG5leHRJZCA9IGRlZmF1bHRJZDtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gQW4gaWQtbGVzcyByZXBsYWNlbWVudCBtdXN0IGNsYWltIHRoZSBwcm92aWRlcidzIGZhbGxiYWNrIHNvIGEgcHJldmlvdXNseSByZWdpc3RlcmVkXG4gICAgICAvLyBleHBsaWNpdCBpZCBpcyBub3QgcmV0YWluZWQgYWZ0ZXIgaXRzIGNvbnRyb2wgdW5tb3VudHMuXG4gICAgICByZXNldENvbnRyb2xJZCgpO1xuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG5cbiAgICAvLyBFaXRoZXIgdGhlIGNvbnRyb2wgbmV2ZXIgaGFkIGFuIGV4cGxpY2l0IGBpZGAsIG9yIFJlYWN0IDE3IGhhcyBub3QgYXNzaWduZWQgdGhlXG4gICAgLy8gZmFsbGJhY2sgaWQgeWV0LiBOZWl0aGVyIGlzIHdvcnRoIHJlZ2lzdGVyaW5nLlxuICAgIGlmIChuZXh0SWQgPT09IHVuZGVmaW5lZCkge1xuICAgICAgdW5yZWdpc3RlckNvbnRyb2xJZCgpO1xuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG4gICAgaGFzUmVnaXN0ZXJlZFJlZi5jdXJyZW50ID0gdHJ1ZTtcbiAgICByZWdpc3RlckNvbnRyb2xJZChjb250cm9sU291cmNlUmVmLmN1cnJlbnQsIG5leHRJZCk7XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfSwgW2lkLCBlbmFibGVkLCByZWdpc3RlckNvbnRyb2xJZCwgcmVzZXRDb250cm9sSWQsIGRlZmF1bHRJZCwgY29udHJvbFNvdXJjZVJlZiwgdW5yZWdpc3RlckNvbnRyb2xJZF0pO1xuXG4gIC8vIFVucmVnaXN0ZXJpbmcgaW4gdGhlIGxheW91dCBwaGFzZSwgbm90IGEgcGFzc2l2ZSBlZmZlY3Q6IGEgcmVwbGFjZW1lbnQgY29udHJvbCdzIGxheW91dFxuICAvLyBlZmZlY3Qgd291bGQgb3RoZXJ3aXNlIHJ1biBmaXJzdCBhbmQgc3RpbGwgc2VlIHRoZSBvdXRnb2luZyBjb250cm9sJ3MgcmVnaXN0cmF0aW9uLlxuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIHJldHVybiB1bnJlZ2lzdGVyQ29udHJvbElkO1xuICB9LCBbdW5yZWdpc3RlckNvbnRyb2xJZF0pO1xuXG4gIC8vIFRoZSBwcm92aWRlcidzIGlkIHdpbnMgdW50aWwgcmVnaXN0cmF0aW9uIHJ1bnM6IHRoZSBsYWJlbCByZW5kZXJzIGBodG1sRm9yYCBmcm9tIHRoZVxuICAvLyBwcm92aWRlcidzIHByZS1yZWdpc3RyYXRpb24gc3RhdGUsIHNvIHByZWVtcHRpbmcgaXQgd2l0aCBhbiBleHBsaWNpdCBgaWRgIGhlcmUgd291bGRcbiAgLy8gbGVhdmUgdGhlIHBhaXIgdW5hc3NvY2lhdGVkIGluIHNlcnZlci1yZW5kZXJlZCBtYXJrdXAuXG4gIHJldHVybiAoZW5hYmxlZCA/IGNvbnRyb2xJZCA6IHVuZGVmaW5lZCkgPz8gaWQgPz8gZGVmYXVsdElkO1xufSIsICJpbXBvcnQgeyBpc0VsZW1lbnQsIGlzU2hhZG93Um9vdCB9IGZyb20gJ0BmbG9hdGluZy11aS91dGlscy9kb20nO1xuZXhwb3J0IGZ1bmN0aW9uIGFjdGl2ZUVsZW1lbnQoZG9jKSB7XG4gIGxldCBlbGVtZW50ID0gZG9jLmFjdGl2ZUVsZW1lbnQ7XG4gIHdoaWxlIChlbGVtZW50Py5zaGFkb3dSb290Py5hY3RpdmVFbGVtZW50ICE9IG51bGwpIHtcbiAgICBlbGVtZW50ID0gZWxlbWVudC5zaGFkb3dSb290LmFjdGl2ZUVsZW1lbnQ7XG4gIH1cbiAgcmV0dXJuIGVsZW1lbnQ7XG59XG5leHBvcnQgZnVuY3Rpb24gY29udGFpbnMocGFyZW50LCBjaGlsZCkge1xuICBpZiAoIXBhcmVudCB8fCAhY2hpbGQpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgY29uc3Qgcm9vdE5vZGUgPSBjaGlsZC5nZXRSb290Tm9kZT8uKCk7XG5cbiAgLy8gRmlyc3QsIGF0dGVtcHQgd2l0aCB0aGUgZmFzdGVyIG5hdGl2ZSBtZXRob2QuXG4gIGlmIChwYXJlbnQuY29udGFpbnMoY2hpbGQpKSB7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICAvLyBUaGVuIGZhbGwgYmFjayB0byB0cmF2ZXJzaW5nIG91dCBvZiBzaGFkb3cgcm9vdHMgd2hlbiBuZWVkZWQuXG4gIGlmIChyb290Tm9kZSAmJiBpc1NoYWRvd1Jvb3Qocm9vdE5vZGUpKSB7XG4gICAgbGV0IG5leHQgPSBjaGlsZDtcbiAgICB3aGlsZSAobmV4dCkge1xuICAgICAgaWYgKHBhcmVudCA9PT0gbmV4dCkge1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIG5leHQgPSBuZXh0LnBhcmVudE5vZGUgfHwgbmV4dC5ob3N0O1xuICAgIH1cbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG5cbi8qKlxuICogRmluZHMgdGhlIGNsb3Nlc3QgbWF0Y2hpbmcgZWxlbWVudCBpbiB0aGUgY29tcG9zZWQgdHJlZSwgY3Jvc3Npbmcgc2xvdHMgYW5kIHNoYWRvdyByb290cy5cbiAqIGA6c2NvcGVgIGlzIG5vdCBzdXBwb3J0ZWQuXG4gKi9cblxuZXhwb3J0IGZ1bmN0aW9uIGNsb3Nlc3Qobm9kZSwgc2VsZWN0b3IpIHtcbiAgbGV0IGN1cnJlbnQgPSBub2RlO1xuICB3aGlsZSAoY3VycmVudCkge1xuICAgIGlmIChpc0VsZW1lbnQoY3VycmVudCkgJiYgY3VycmVudC5tYXRjaGVzKHNlbGVjdG9yKSkge1xuICAgICAgcmV0dXJuIGN1cnJlbnQ7XG4gICAgfVxuICAgIGN1cnJlbnQgPSBjdXJyZW50LmFzc2lnbmVkU2xvdCA/PyBjdXJyZW50LnBhcmVudE5vZGUgPz8gKGlzU2hhZG93Um9vdChjdXJyZW50KSA/IGN1cnJlbnQuaG9zdCA6IG51bGwpO1xuICB9XG4gIHJldHVybiBudWxsO1xufVxuZXhwb3J0IGZ1bmN0aW9uIGdldFRhcmdldChldmVudCkge1xuICBpZiAoJ2NvbXBvc2VkUGF0aCcgaW4gZXZlbnQpIHtcbiAgICAvLyBUaGUgY29tcG9zZWQgcGF0aCBpcyBlbXB0eSBvbmNlIHRoZSBldmVudCBpcyBubyBsb25nZXIgYmVpbmcgZGlzcGF0Y2hlZCxcbiAgICAvLyBzbyBmYWxsIGJhY2sgdG8gYHRhcmdldGAgZm9yIGhhbmRsZXJzIHJ1bm5pbmcgYWZ0ZXIgZGlzcGF0Y2ggY29tcGxldGVzLlxuICAgIHJldHVybiBldmVudC5jb21wb3NlZFBhdGgoKVswXSA/PyBldmVudC50YXJnZXQ7XG4gIH1cblxuICAvLyBUUyBhc3N1bWVzIGBjb21wb3NlZFBhdGgoKWAgYWx3YXlzIGV4aXN0cywgYnV0IG9sZGVyIGJyb3dzZXJzIHdpdGhvdXRcbiAgLy8gc2hhZG93IERPTSBzdXBwb3J0IHN0aWxsIGZhbGwgYmFjayB0byBgdGFyZ2V0YC5cbiAgcmV0dXJuIGV2ZW50LnRhcmdldDtcbn0iLCAiLyoqXG4gKiBQcmVzZW50IHdoZW4gdGhlIGNvbXBvbmVudCBiZWdpbnMgYW5pbWF0aW5nIGluLlxuICovXG5leHBvcnQgY29uc3Qgc3RhcnRpbmdTdHlsZSA9ICdkYXRhLXN0YXJ0aW5nLXN0eWxlJztcblxuLyoqXG4gKiBQcmVzZW50IHdoZW4gdGhlIGNvbXBvbmVudCBpcyBhbmltYXRpbmcgb3V0LlxuICovXG5leHBvcnQgY29uc3QgZW5kaW5nU3R5bGUgPSAnZGF0YS1lbmRpbmctc3R5bGUnOyIsICJpbXBvcnQgKiBhcyBUcmFuc2l0aW9uU3RhdHVzRGF0YUF0dHJpYnV0ZXMgZnJvbSBcIi4vVHJhbnNpdGlvblN0YXR1c0RhdGFBdHRyaWJ1dGVzLm1qc1wiO1xuZXhwb3J0IHsgVHJhbnNpdGlvblN0YXR1c0RhdGFBdHRyaWJ1dGVzIH07XG5jb25zdCBTVEFSVElOR19IT09LID0ge1xuICBbVHJhbnNpdGlvblN0YXR1c0RhdGFBdHRyaWJ1dGVzLnN0YXJ0aW5nU3R5bGVdOiAnJ1xufTtcbmNvbnN0IEVORElOR19IT09LID0ge1xuICBbVHJhbnNpdGlvblN0YXR1c0RhdGFBdHRyaWJ1dGVzLmVuZGluZ1N0eWxlXTogJydcbn07XG5leHBvcnQgY29uc3QgdHJhbnNpdGlvblN0YXR1c01hcHBpbmcgPSB7XG4gIHRyYW5zaXRpb25TdGF0dXModmFsdWUpIHtcbiAgICBpZiAodmFsdWUgPT09ICdzdGFydGluZycpIHtcbiAgICAgIHJldHVybiBTVEFSVElOR19IT09LO1xuICAgIH1cbiAgICBpZiAodmFsdWUgPT09ICdlbmRpbmcnKSB7XG4gICAgICByZXR1cm4gRU5ESU5HX0hPT0s7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG59OyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCB7IHVzZUlzb0xheW91dEVmZmVjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUlzb0xheW91dEVmZmVjdCc7XG5pbXBvcnQgeyB1c2VCYXNlVWlJZCB9IGZyb20gXCIuLi9pbnRlcm5hbHMvdXNlQmFzZVVpSWQubWpzXCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlUmVnaXN0ZXJlZExhYmVsSWQoaWRQcm9wLCBzZXRMYWJlbElkKSB7XG4gIGNvbnN0IGlkID0gdXNlQmFzZVVpSWQoaWRQcm9wKTtcbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBzZXRMYWJlbElkKGlkKTtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgc2V0TGFiZWxJZChjdXJyZW50SWQgPT4gY3VycmVudElkID09PSBpZCA/IHVuZGVmaW5lZCA6IGN1cnJlbnRJZCk7XG4gICAgfTtcbiAgfSwgW2lkLCBzZXRMYWJlbElkXSk7XG4gIHJldHVybiBpZDtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgeyBpc0hUTUxFbGVtZW50LCBpc1NoYWRvd1Jvb3QgfSBmcm9tICdAZmxvYXRpbmctdWkvdXRpbHMvZG9tJztcbmltcG9ydCB7IG93bmVyRG9jdW1lbnQgfSBmcm9tICdAYmFzZS11aS91dGlscy9vd25lcic7XG5pbXBvcnQgeyB1c2VTdGFibGVDYWxsYmFjayB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrJztcbmltcG9ydCB7IGNsb3Nlc3QsIGdldFRhcmdldCB9IGZyb20gXCIuLi8uLi9mbG9hdGluZy11aS1yZWFjdC91dGlscy5tanNcIjtcbmltcG9ydCB7IHVzZVJlZ2lzdGVyZWRMYWJlbElkIH0gZnJvbSBcIi4uLy4uL3V0aWxzL3VzZVJlZ2lzdGVyZWRMYWJlbElkLm1qc1wiO1xuaW1wb3J0IHsgdXNlTGFiZWxhYmxlQ29udGV4dCB9IGZyb20gXCIuL0xhYmVsYWJsZUNvbnRleHQubWpzXCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlTGFiZWwocGFyYW1zID0ge30pIHtcbiAgY29uc3Qge1xuICAgIGlkOiBpZFByb3AsXG4gICAgZmFsbGJhY2tDb250cm9sSWQsXG4gICAgbmF0aXZlID0gZmFsc2UsXG4gICAgc2V0TGFiZWxJZDogc2V0TGFiZWxJZFByb3AsXG4gICAgZm9jdXNDb250cm9sOiBmb2N1c0NvbnRyb2xQcm9wXG4gIH0gPSBwYXJhbXM7XG4gIGNvbnN0IHtcbiAgICBjb250cm9sSWQ6IGNvbnRleHRDb250cm9sSWQsXG4gICAgc2V0TGFiZWxJZDogc2V0Q29udGV4dExhYmVsSWRcbiAgfSA9IHVzZUxhYmVsYWJsZUNvbnRleHQoKTtcbiAgY29uc3Qgc3luY0xhYmVsSWQgPSB1c2VTdGFibGVDYWxsYmFjayhuZXh0TGFiZWxJZCA9PiB7XG4gICAgc2V0Q29udGV4dExhYmVsSWQobmV4dExhYmVsSWQpO1xuICAgIHNldExhYmVsSWRQcm9wPy4obmV4dExhYmVsSWQpO1xuICB9KTtcbiAgY29uc3QgaWQgPSB1c2VSZWdpc3RlcmVkTGFiZWxJZChpZFByb3AsIHN5bmNMYWJlbElkKTtcbiAgY29uc3QgcmVzb2x2ZWRDb250cm9sSWQgPSBjb250ZXh0Q29udHJvbElkID8/IGZhbGxiYWNrQ29udHJvbElkO1xuICBmdW5jdGlvbiBmb2N1c0NvbnRyb2woZXZlbnQpIHtcbiAgICBpZiAoZm9jdXNDb250cm9sUHJvcCkge1xuICAgICAgZm9jdXNDb250cm9sUHJvcChldmVudCwgcmVzb2x2ZWRDb250cm9sSWQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoIXJlc29sdmVkQ29udHJvbElkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IGNvbnRyb2xFbGVtZW50ID0gZ2V0Q29udHJvbEJ5SWQoZXZlbnQuY3VycmVudFRhcmdldCwgcmVzb2x2ZWRDb250cm9sSWQpO1xuICAgIGlmIChpc0hUTUxFbGVtZW50KGNvbnRyb2xFbGVtZW50KSkge1xuICAgICAgZm9jdXNFbGVtZW50V2l0aFZpc2libGUoY29udHJvbEVsZW1lbnQpO1xuICAgIH1cbiAgfVxuICBmdW5jdGlvbiBoYW5kbGVJbnRlcmFjdGlvbihldmVudCkge1xuICAgIGNvbnN0IHRhcmdldCA9IGdldFRhcmdldChldmVudC5uYXRpdmVFdmVudCk7XG4gICAgaWYgKGNsb3Nlc3QodGFyZ2V0LCAnYnV0dG9uLGlucHV0LHNlbGVjdCx0ZXh0YXJlYScpKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gUHJldmVudCB0ZXh0IHNlbGVjdGlvbiB3aGVuIGRvdWJsZSBjbGlja2luZyBsYWJlbC5cbiAgICBpZiAoIWV2ZW50LmRlZmF1bHRQcmV2ZW50ZWQgJiYgZXZlbnQuZGV0YWlsID4gMSkge1xuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICB9XG4gICAgaWYgKG5hdGl2ZSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBmb2N1c0NvbnRyb2woZXZlbnQpO1xuICB9XG4gIHJldHVybiBuYXRpdmUgPyB7XG4gICAgaWQsXG4gICAgaHRtbEZvcjogcmVzb2x2ZWRDb250cm9sSWQsXG4gICAgb25Nb3VzZURvd246IGhhbmRsZUludGVyYWN0aW9uXG4gIH0gOiB7XG4gICAgaWQsXG4gICAgb25DbGljazogaGFuZGxlSW50ZXJhY3Rpb24sXG4gICAgb25Qb2ludGVyRG93bihldmVudCkge1xuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICB9XG4gIH07XG59XG5leHBvcnQgZnVuY3Rpb24gZ2V0Q29udHJvbEJ5SWQobGFiZWwsIGlkKSB7XG4gIGxldCByb290ID0gbGFiZWwuZ2V0Um9vdE5vZGUoKTtcbiAgd2hpbGUgKGlzU2hhZG93Um9vdChyb290KSkge1xuICAgIGNvbnN0IGVsZW1lbnQgPSByb290LmdldEVsZW1lbnRCeUlkKGlkKTtcbiAgICBpZiAoZWxlbWVudCkge1xuICAgICAgcmV0dXJuIGVsZW1lbnQ7XG4gICAgfVxuICAgIHJvb3QgPSByb290Lmhvc3QuZ2V0Um9vdE5vZGUoKTtcbiAgfVxuICByZXR1cm4gb3duZXJEb2N1bWVudChsYWJlbCkuZ2V0RWxlbWVudEJ5SWQoaWQpO1xufVxuZXhwb3J0IGZ1bmN0aW9uIGZvY3VzRWxlbWVudFdpdGhWaXNpYmxlKGVsZW1lbnQpIHtcbiAgZWxlbWVudC5mb2N1cyh7XG4gICAgLy8gQXZhaWxhYmxlIGZyb20gQ2hyb21lIDE0NCsgKEphbnVhcnkgMjAyNikuXG4gICAgLy8gU2FmYXJpIGFuZCBGaXJlZm94IGFscmVhZHkgc3VwcG9ydCBpdC5cbiAgICBmb2N1c1Zpc2libGU6IHRydWVcbiAgfSk7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgRU1QVFlfT0JKRUNUIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvZW1wdHknO1xuaW1wb3J0IHsgdXNlVGltZW91dCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVRpbWVvdXQnO1xuaW1wb3J0IHsgdXNlU3RhYmxlQ2FsbGJhY2sgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VTdGFibGVDYWxsYmFjayc7XG5pbXBvcnQgeyB1c2VSZWZXaXRoSW5pdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVJlZldpdGhJbml0JztcbmltcG9ydCB7IHVzZUxhYmVsYWJsZUNvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci9MYWJlbGFibGVDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgbWVyZ2VQcm9wcyB9IGZyb20gXCIuLi8uLi9tZXJnZS1wcm9wcy9pbmRleC5tanNcIjtcbmltcG9ydCB7IERFRkFVTFRfVkFMSURJVFlfU1RBVEUgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLWNvbnN0YW50cy9jb25zdGFudHMubWpzXCI7XG5pbXBvcnQgeyB1c2VGb3JtQ29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZm9ybS1jb250ZXh0L0Zvcm1Db250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgZ2V0Q29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YSB9IGZyb20gXCIuLi91dGlscy9nZXRDb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhLm1qc1wiO1xuY29uc3QgdmFsaWRpdHlLZXlzID0gT2JqZWN0LmtleXMoREVGQVVMVF9WQUxJRElUWV9TVEFURSk7XG4vKipcbiAqIFdoZXRoZXIgYW4gaW5wdXQgcGFydGljaXBhdGVzIGluIHRoZSBzdXJyb3VuZGluZyBCYXNlIFVJIEZvcm0uIElucHV0cyB0aGF0IGFyZSBlZmZlY3RpdmVseVxuICogZGlzYWJsZWQsIG9yIHdob3NlIGBmb3JtYCBhdHRyaWJ1dGUgZXhwbGljaXRseSBhc3NvY2lhdGVzIHRoZW0gd2l0aCBhbm90aGVyIGZvcm0sIGFyZSBleGNsdWRlZC5cbiAqIERPTSBwb3NpdGlvbiBvbmx5IG1hdHRlcnMgd2hlbiBpdCBhc3NvY2lhdGVzIHRoZSBpbnB1dCB3aXRoIGEgZGlmZmVyZW50IGZvcm0uIE90aGVyd2lzZSwgZmllbGRcbiAqIHJlZ2lzdHJhdGlvbiBpcyBjb250ZXh0LWRyaXZlbiwgc28gcG9ydGFsZWQgaW5wdXRzIChmb3IgZXhhbXBsZSBpbnNpZGUgYSBkaWFsb2cpIHN0aWxsIGJlbG9uZyB0b1xuICogdGhlIGZvcm0gZm9yIGJvdGggdmFsaWRhdGlvbiBhbmQgdmFsdWVzIHByb2plY3RlZCBpbnRvIGBvbkZvcm1TdWJtaXRgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gaXNFbGlnaWJsZUlucHV0KGlucHV0LCBmb3JtRWxlbWVudCkge1xuICBpZiAoaW5wdXQubWF0Y2hlcygnOmRpc2FibGVkJykpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgaWYgKCFmb3JtRWxlbWVudCB8fCBpbnB1dC5mb3JtID09PSBmb3JtRWxlbWVudCkge1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgLy8gUmVhY3QgY29udGV4dCBjcm9zc2VzIHBvcnRhbCBib3VuZGFyaWVzLiBBbiB1bmFzc29jaWF0ZWQgcG9ydGFsZWQgaW5wdXQgc3RpbGwgcGFydGljaXBhdGVzIGluXG4gIC8vIGNvbnRleHR1YWwgdmFsaWRhdGlvbiwgdW5sZXNzIGFuIGV4cGxpY2l0IGBmb3JtYCBhdHRyaWJ1dGUgb3B0cyBpdCBvdXQgb2YgdGhlIHN1cnJvdW5kaW5nIEZvcm0uXG4gIHJldHVybiBpbnB1dC5mb3JtID09PSBudWxsICYmICFpbnB1dC5oYXNBdHRyaWJ1dGUoJ2Zvcm0nKTtcbn1cblxuLyoqXG4gKiBQaWNrcyB0aGUgaW5wdXQgd2hvc2UgbmF0aXZlIHZhbGlkaXR5IHNob3VsZCByZXByZXNlbnQgYSBmaWVsZCB0aGF0IG93bnMgc2V2ZXJhbCBpbnB1dHMgKHN1Y2ggYXMgYVxuICogY2hlY2tib3ggb3IgcmFkaW8gZ3JvdXApLiBQcmVmZXJzIHRoZSBmaXJzdCBlbGlnaWJsZSBjdXJyZW50bHktaW52YWxpZCBpbnB1dCwgd2hlcmUgXCJmaXJzdFwiIGZvbGxvd3NcbiAqIHJlZ2lzdHJhdGlvbiBvcmRlciAobW91bnQgb3JkZXIpLCBhbmQgb3RoZXJ3aXNlIHJldHVybnMgdGhlIGZpcnN0IGVsaWdpYmxlIGlucHV0LlxuICovXG5mdW5jdGlvbiBmaW5kUmVwcmVzZW50YXRpdmVJbnB1dChpbnB1dHMsIGZvcm1FbGVtZW50KSB7XG4gIGxldCBmYWxsYmFjayA9IG51bGw7XG4gIGZvciAoY29uc3QgaW5wdXQgb2YgaW5wdXRzLmtleXMoKSkge1xuICAgIGlmICghaXNFbGlnaWJsZUlucHV0KGlucHV0LCBmb3JtRWxlbWVudCkpIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICBpZiAoIWlucHV0LnZhbGlkaXR5LnZhbGlkKSB7XG4gICAgICByZXR1cm4gaW5wdXQ7XG4gICAgfVxuICAgIGZhbGxiYWNrID8/PSBpbnB1dDtcbiAgfVxuICByZXR1cm4gZmFsbGJhY2s7XG59XG5mdW5jdGlvbiBtYWtlU3RhdGUoY3VzdG9tRXJyb3IpIHtcbiAgcmV0dXJuIHtcbiAgICAuLi5ERUZBVUxUX1ZBTElESVRZX1NUQVRFLFxuICAgIHZhbGlkOiAhY3VzdG9tRXJyb3IsXG4gICAgY3VzdG9tRXJyb3JcbiAgfTtcbn1cbmZ1bmN0aW9uIGdldE5hdGl2ZUVycm9ycyhlbGVtZW50KSB7XG4gIHJldHVybiBlbGVtZW50ICYmIGVsZW1lbnQudmFsaWRhdGlvbk1lc3NhZ2UgPyBbZWxlbWVudC52YWxpZGF0aW9uTWVzc2FnZV0gOiBbXTtcbn1cbmV4cG9ydCBmdW5jdGlvbiB1c2VGaWVsZFZhbGlkYXRpb24ocGFyYW1zKSB7XG4gIGNvbnN0IHtcbiAgICBlbGVtZW50UmVmLFxuICAgIGZvcm1SZWZcbiAgfSA9IHVzZUZvcm1Db250ZXh0KCk7XG4gIGNvbnN0IHtcbiAgICBzZXRWYWxpZGl0eURhdGEsXG4gICAgdmFsaWRhdGUsXG4gICAgdmFsaWRpdHlEYXRhLFxuICAgIHZhbGlkYXRpb25EZWJvdW5jZVRpbWUsXG4gICAgaW52YWxpZCxcbiAgICBtYXJrZWREaXJ0eVJlZixcbiAgICBzdGF0ZSxcbiAgICBzaG91bGRWYWxpZGF0ZU9uQ2hhbmdlLFxuICAgIHZhbGlkYXRpb25Nb2RlLFxuICAgIHJlZ2lzdGVyZWRGaWVsZElkUmVmXG4gIH0gPSBwYXJhbXM7XG4gIGNvbnN0IHtcbiAgICBjb250cm9sSWQsXG4gICAgZ2V0RGVzY3JpcHRpb25Qcm9wc1xuICB9ID0gdXNlTGFiZWxhYmxlQ29udGV4dCgpO1xuICBjb25zdCB0aW1lb3V0ID0gdXNlVGltZW91dCgpO1xuICBjb25zdCBpbnB1dFJlZiA9IFJlYWN0LnVzZVJlZihudWxsKTtcbiAgY29uc3QgcmVnaXN0ZXJlZElucHV0cyA9IHVzZVJlZldpdGhJbml0KCgpID0+IG5ldyBNYXAoKSkuY3VycmVudDtcbiAgY29uc3QgdmFsaWRhdGlvbkNvbW1pdElkUmVmID0gUmVhY3QudXNlUmVmKDApO1xuICAvLyBUcmFja3MgdGhlIG1lc3NhZ2UgaW5zdGFsbGVkIGJ5IEJhc2UgVUkgYW5kIHRoZSBjdXN0b20gbWVzc2FnZSBpdCBkaXNwbGFjZWQuXG4gIGNvbnN0IGN1c3RvbVZhbGlkaXR5UmVmID0gUmVhY3QudXNlUmVmKG51bGwpO1xuXG4gIC8vIEdyb3VwcyByZWdpc3RlciBzZXZlcmFsIGlucHV0cyBhZ2FpbnN0IGEgc2luZ2xlIGZpZWxkIHNvIGZvY3VzLCB2YWxpZGF0aW9uLCBhbmQgZm9ybS12YWx1ZVxuICAvLyBwcm9qZWN0aW9uIGNhbiB1c2UgdGhlIHNhbWUgbGl2ZSBjb250cm9scy4gVGhpcyBhbHNvIGVuc3VyZXMgYSBgcmVxdWlyZWRgIGNoZWNrYm94IGNhbid0IGJlXG4gIC8vIHNhdGlzZmllZCBieSBhbm90aGVyIGlucHV0IGluIHRoZSBncm91cCwgbWF0Y2hpbmcgbmF0aXZlIHBlci1jaGVja2JveCBiZWhhdmlvci5cbiAgY29uc3QgcmVnaXN0ZXJJbnB1dCA9IFJlYWN0LnVzZUNhbGxiYWNrKChlbGVtZW50LCByZWdpc3RyYXRpb24pID0+IHtcbiAgICByZWdpc3RlcmVkSW5wdXRzLnNldChlbGVtZW50LCByZWdpc3RyYXRpb24pO1xuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICByZWdpc3RlcmVkSW5wdXRzLmRlbGV0ZShlbGVtZW50KTtcbiAgICB9O1xuICB9LCBbcmVnaXN0ZXJlZElucHV0c10pO1xuICBjb25zdCBnZXRJbnB1dENvbnRyb2wgPSB1c2VTdGFibGVDYWxsYmFjaygoKSA9PiB7XG4gICAgY29uc3QgZWxlbWVudCA9IGZpbmRSZXByZXNlbnRhdGl2ZUlucHV0KHJlZ2lzdGVyZWRJbnB1dHMsIGVsZW1lbnRSZWYuY3VycmVudCk7XG4gICAgcmV0dXJuIGVsZW1lbnQgJiYgcmVnaXN0ZXJlZElucHV0cy5nZXQoZWxlbWVudCk/LmNvbnRyb2xSZWYuY3VycmVudCB8fCBudWxsO1xuICB9KTtcbiAgY29uc3QgY29tbWl0ID0gdXNlU3RhYmxlQ2FsbGJhY2soYXN5bmMgKHZhbHVlLCByZXZhbGlkYXRlID0gZmFsc2UpID0+IHtcbiAgICB2YWxpZGF0aW9uQ29tbWl0SWRSZWYuY3VycmVudCArPSAxO1xuICAgIGNvbnN0IHZhbGlkYXRpb25Db21taXRJZCA9IHZhbGlkYXRpb25Db21taXRJZFJlZi5jdXJyZW50O1xuICAgIGZ1bmN0aW9uIHVwZGF0ZVJlZ2lzdGVyZWRGaWVsZFZhbGlkaXR5KG5leHRWYWxpZGl0eURhdGEsIGV4dGVybmFsSW52YWxpZCA9IGludmFsaWQpIHtcbiAgICAgIGNvbnN0IGZpZWxkSWQgPSByZWdpc3RlcmVkRmllbGRJZFJlZi5jdXJyZW50ID8/IGNvbnRyb2xJZDtcbiAgICAgIGlmIChmaWVsZElkID09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgY3VycmVudEZpZWxkRGF0YSA9IGZvcm1SZWYuY3VycmVudC5maWVsZHMuZ2V0KGZpZWxkSWQpO1xuICAgICAgaWYgKCFjdXJyZW50RmllbGREYXRhKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHZhbGlkaXR5RGF0YVdpdGhGb3JtRXJyb3JzID0gZ2V0Q29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YShuZXh0VmFsaWRpdHlEYXRhLCBleHRlcm5hbEludmFsaWQpO1xuICAgICAgZm9ybVJlZi5jdXJyZW50LmZpZWxkcy5zZXQoZmllbGRJZCwge1xuICAgICAgICAuLi5jdXJyZW50RmllbGREYXRhLFxuICAgICAgICB2YWxpZGl0eURhdGE6IHZhbGlkaXR5RGF0YVdpdGhGb3JtRXJyb3JzXG4gICAgICB9KTtcbiAgICB9XG4gICAgZnVuY3Rpb24gbWFrZVZhbGlkaXR5RGF0YSh2YWxpZGl0eVN0YXRlLCBlcnJvck1lc3NhZ2VzKSB7XG4gICAgICAvLyBgdmFsdWVNaXNzaW5nYCBtYXkgYmUgc3VwcHJlc3NlZCB3aGlsZSB0aGUgbmF0aXZlIG1lc3NhZ2UgcmVtYWlucyBub24tZW1wdHkuXG4gICAgICBjb25zdCBlcnJvcnMgPSB2YWxpZGl0eVN0YXRlLnZhbGlkID09PSBmYWxzZSA/IGVycm9yTWVzc2FnZXMgOiBbXTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHZhbHVlLFxuICAgICAgICBzdGF0ZTogdmFsaWRpdHlTdGF0ZSxcbiAgICAgICAgZXJyb3I6IGVycm9yc1swXSA/PyAnJyxcbiAgICAgICAgZXJyb3JzLFxuICAgICAgICBpbml0aWFsVmFsdWU6IHZhbGlkaXR5RGF0YS5pbml0aWFsVmFsdWVcbiAgICAgIH07XG4gICAgfVxuICAgIGZ1bmN0aW9uIHNldEN1c3RvbVZhbGlkaXR5KGVsZW1lbnQsIG1lc3NhZ2UpIHtcbiAgICAgIC8vIE5ldmVyIHJlaW5zdGFsbCBhIG5hdGl2ZSBjb25zdHJhaW50IG1lc3NhZ2UgYXMgY3VzdG9tIHZhbGlkaXR5LlxuICAgICAgY29uc3QgZGlzcGxhY2VkID0gZWxlbWVudC52YWxpZGl0eS5jdXN0b21FcnJvciA/IGVsZW1lbnQudmFsaWRhdGlvbk1lc3NhZ2UgOiAnJztcbiAgICAgIGNvbnN0IG93bmVkTWVzc2FnZSA9IG1lc3NhZ2UucmVwbGFjZSgvXFxyXFxuPy9nLCAnXFxuJyk7XG4gICAgICBlbGVtZW50LnNldEN1c3RvbVZhbGlkaXR5KG93bmVkTWVzc2FnZSk7XG4gICAgICBjdXN0b21WYWxpZGl0eVJlZi5jdXJyZW50ID0gW2VsZW1lbnQsIG93bmVkTWVzc2FnZSwgZGlzcGxhY2VkXTtcbiAgICB9XG4gICAgZnVuY3Rpb24gY2xlYXJDdXN0b21WYWxpZGl0eSgpIHtcbiAgICAgIGNvbnN0IHJlY29yZCA9IGN1c3RvbVZhbGlkaXR5UmVmLmN1cnJlbnQ7XG4gICAgICBjdXN0b21WYWxpZGl0eVJlZi5jdXJyZW50ID0gbnVsbDtcbiAgICAgIC8vIFJlcGxhY2VtZW50IHRyYW5zZmVycyBvd25lcnNoaXA7IGJhcnJlZCBjb250cm9scyBoaWRlIGB2YWxpZGF0aW9uTWVzc2FnZWAuXG4gICAgICBpZiAocmVjb3JkICYmICghcmVjb3JkWzBdLndpbGxWYWxpZGF0ZSB8fCByZWNvcmRbMF0udmFsaWRhdGlvbk1lc3NhZ2UgPT09IHJlY29yZFsxXSkpIHtcbiAgICAgICAgcmVjb3JkWzBdLnNldEN1c3RvbVZhbGlkaXR5KHJlY29yZFsyXSk7XG4gICAgICB9XG4gICAgfVxuICAgIGZ1bmN0aW9uIHB1Ymxpc2godmFsaWRpdHlTdGF0ZSwgZXJyb3JNZXNzYWdlcywgZXh0ZXJuYWxJbnZhbGlkKSB7XG4gICAgICBjb25zdCBuZXh0VmFsaWRpdHlEYXRhID0gbWFrZVZhbGlkaXR5RGF0YSh2YWxpZGl0eVN0YXRlLCBlcnJvck1lc3NhZ2VzKTtcbiAgICAgIHVwZGF0ZVJlZ2lzdGVyZWRGaWVsZFZhbGlkaXR5KG5leHRWYWxpZGl0eURhdGEsIGV4dGVybmFsSW52YWxpZCk7XG4gICAgICBzZXRWYWxpZGl0eURhdGEobmV4dFZhbGlkaXR5RGF0YSk7XG4gICAgfVxuICAgIGZ1bmN0aW9uIGdldFN0YXRlKGVsKSB7XG4gICAgICBjb25zdCBjb21wdXRlZFN0YXRlID0gdmFsaWRpdHlLZXlzLnJlZHVjZSgoYWNjLCBrZXkpID0+IHtcbiAgICAgICAgYWNjW2tleV0gPSBlbC52YWxpZGl0eVtrZXldO1xuICAgICAgICByZXR1cm4gYWNjO1xuICAgICAgfSwge30pO1xuICAgICAgbGV0IGhhc09ubHlWYWx1ZU1pc3NpbmdFcnJvciA9IGZhbHNlO1xuICAgICAgZm9yIChjb25zdCBrZXkgb2YgdmFsaWRpdHlLZXlzKSB7XG4gICAgICAgIGlmIChrZXkgPT09ICd2YWxpZCcpIHtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoa2V5ID09PSAndmFsdWVNaXNzaW5nJyAmJiBjb21wdXRlZFN0YXRlW2tleV0pIHtcbiAgICAgICAgICBoYXNPbmx5VmFsdWVNaXNzaW5nRXJyb3IgPSB0cnVlO1xuICAgICAgICB9IGVsc2UgaWYgKGNvbXB1dGVkU3RhdGVba2V5XSkge1xuICAgICAgICAgIHJldHVybiBjb21wdXRlZFN0YXRlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIE9ubHkgbWFrZSBgdmFsdWVNaXNzaW5nYCBtYXJrIHRoZSBmaWVsZCBpbnZhbGlkIGlmIGl0J3MgYmVlbiBjaGFuZ2VkXG4gICAgICAvLyB0byByZWR1Y2UgZXJyb3Igbm9pc2UuXG4gICAgICBpZiAoaGFzT25seVZhbHVlTWlzc2luZ0Vycm9yICYmICFtYXJrZWREaXJ0eVJlZi5jdXJyZW50KSB7XG4gICAgICAgIGNvbXB1dGVkU3RhdGUudmFsaWQgPSB0cnVlO1xuICAgICAgICBjb21wdXRlZFN0YXRlLnZhbHVlTWlzc2luZyA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgcmV0dXJuIGNvbXB1dGVkU3RhdGU7XG4gICAgfVxuXG4gICAgLy8gQSBmaWVsZCBjYW4gb3duIHNldmVyYWwgaW5wdXRzIChzdWNoIGFzIGEgY2hlY2tib3ggb3IgcmFkaW8gZ3JvdXApLCBidXQgb25seSB0aGUgbGFzdC1tb3VudGVkXG4gICAgLy8gb25lIHdpbnMgdGhlIHNoYXJlZCBgaW5wdXRSZWZgLiBWYWxpZGF0ZSBhZ2FpbnN0IHRoZSByZWdpc3RyeSBpbnN0ZWFkIHNvIGV2ZXJ5IGlucHV0IGNvdW50cztcbiAgICAvLyBgaW5wdXRSZWZgIGlzIHRoZSBmYWxsYmFjayBvbmx5IHdoZW4gbm8gaW5wdXRzIGFyZSByZWdpc3RlcmVkLlxuICAgIGZ1bmN0aW9uIHJlc29sdmVSZXByZXNlbnRhdGl2ZUlucHV0KCkge1xuICAgICAgcmV0dXJuIHJlZ2lzdGVyZWRJbnB1dHMuc2l6ZSA+IDAgPyBmaW5kUmVwcmVzZW50YXRpdmVJbnB1dChyZWdpc3RlcmVkSW5wdXRzLCBlbGVtZW50UmVmLmN1cnJlbnQpIDogaW5wdXRSZWYuY3VycmVudDtcbiAgICB9XG5cbiAgICAvLyBBIGZpZWxkIHdpdGggbm8gZWxpZ2libGUgaW5wdXQgaGFzIG5vIG5hdGl2ZSBjb25zdHJhaW50LCBidXQgaXRzIGN1c3RvbSB2YWxpZGF0b3Igc3RpbGxcbiAgICAvLyBhcHBsaWVzIHRvIHRoZSBsb2dpY2FsIHZhbHVlIGF0IHRoZSBjb25maWd1cmVkIHZhbGlkYXRpb24gYm91bmRhcnkuXG4gICAgbGV0IGVsZW1lbnQgPSByZXNvbHZlUmVwcmVzZW50YXRpdmVJbnB1dCgpO1xuICAgIGZ1bmN0aW9uIHJlZnJlc2hTdGF0ZSgpIHtcbiAgICAgIGVsZW1lbnQgPSByZXNvbHZlUmVwcmVzZW50YXRpdmVJbnB1dCgpO1xuICAgICAgLy8gQmFycmVkIGNvbnRyb2xzIGV4cG9zZSBubyB1c2FibGUgbmF0aXZlIGNvbnN0cmFpbnQgc3RhdGUuXG4gICAgICByZXR1cm4gZWxlbWVudD8ud2lsbFZhbGlkYXRlID8gZ2V0U3RhdGUoZWxlbWVudCkgOiBtYWtlU3RhdGUoZmFsc2UpO1xuICAgIH1cbiAgICBpZiAocmV2YWxpZGF0ZSkge1xuICAgICAgaWYgKHN0YXRlLnZhbGlkICE9PSBmYWxzZSB8fCAhZWxlbWVudCkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoIWVsZW1lbnQudmFsaWRpdHkudmFsdWVNaXNzaW5nKSB7XG4gICAgICAgIC8vIFRoZSAndmFsdWVNaXNzaW5nJyAocmVxdWlyZWQpIGNvbmRpdGlvbiBoYXMgYmVlbiByZXNvbHZlZCBieSB0aGUgdXNlciB0eXBpbmcuXG4gICAgICAgIC8vIFRlbXBvcmFyaWx5IG1hcmsgdGhlIGZpZWxkIGFzIHZhbGlkIGZvciB0aGlzIG9uQ2hhbmdlIGV2ZW50LlxuICAgICAgICAvLyBPdGhlciBuYXRpdmUgZXJyb3JzIChlLmcuLCB0eXBlTWlzbWF0Y2gpIHdpbGwgYmUgY2F1Z2h0IGJ5IGZ1bGwgdmFsaWRhdGlvbiBvbiBibHVyIG9yIHN1Ym1pdC5cbiAgICAgICAgLy8gVGhlIHJlcXVpcmVkIHZhbHVlIGlzIG5vdyBwcmVzZW50OyBpZ25vcmUgc3RhbGUgZXh0ZXJuYWwgaW52YWxpZCBzdGF0ZSBmb3IgdGhpcyBwYXNzLlxuICAgICAgICBjbGVhckN1c3RvbVZhbGlkaXR5KCk7XG4gICAgICAgIC8vIENsZWFyaW5nIGNhbiBtYWtlIGFub3RoZXIgcmVnaXN0ZXJlZCBpbnB1dCB3aXRoIGEgY3VzdG9tIGVycm9yIHJlcHJlc2VudGF0aXZlLlxuICAgICAgICBjb25zdCBjdXJyZW50RWxlbWVudCA9IHJlc29sdmVSZXByZXNlbnRhdGl2ZUlucHV0KCk7XG4gICAgICAgIGNvbnN0IGZvcmVpZ24gPSBjdXJyZW50RWxlbWVudD8udmFsaWRpdHkuY3VzdG9tRXJyb3IgPyBnZXROYXRpdmVFcnJvcnMoY3VycmVudEVsZW1lbnQpIDogW107XG4gICAgICAgIHB1Ymxpc2gobWFrZVN0YXRlKGZvcmVpZ24ubGVuZ3RoID4gMCksIGZvcmVpZ24sIGZhbHNlKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBBIHN0YWxlIGN1c3RvbSBlcnJvciBjYW4gY29leGlzdCB3aXRoIHZhbHVlTWlzc2luZywgYnV0IGRlZmVyIGFueSBvdGhlciBuYXRpdmUgZXJyb3JzLlxuICAgICAgZm9yIChjb25zdCBrZXkgb2YgdmFsaWRpdHlLZXlzKSB7XG4gICAgICAgIGlmIChrZXkgIT09ICd2YWxpZCcgJiYga2V5ICE9PSAndmFsdWVNaXNzaW5nJyAmJiBrZXkgIT09ICdjdXN0b21FcnJvcicgJiYgZWxlbWVudC52YWxpZGl0eVtrZXldKSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFZhbHVlIGlzIHN0aWxsIG1pc3Npbmc6IHB1Ymxpc2ggdGhlIGN1cnJlbnQgbmF0aXZlIHN0YXRlIHNvIHZhbHVlTWlzc2luZyBhbmQgdGhlIGNoYW5nZWRcbiAgICAgIC8vIHZhbHVlIGFyZSBvYnNlcnZhYmxlIGltbWVkaWF0ZWx5LiBGdWxsIGN1c3RvbSB2YWxpZGF0aW9uIHN0aWxsIHdhaXRzIGZvciBpdHMgYm91bmRhcnkuXG4gICAgfVxuICAgIHRpbWVvdXQuY2xlYXIoKTtcblxuICAgIC8vIERvIG5vdCByZWFkIEJhc2UgVUkncyBwcmV2aW91cyBtZXNzYWdlIGJhY2sgYXMgYSBuYXRpdmUgY29uc3RyYWludC5cbiAgICBjbGVhckN1c3RvbVZhbGlkaXR5KCk7XG4gICAgbGV0IG5leHRTdGF0ZSA9IHJlZnJlc2hTdGF0ZSgpO1xuICAgIGxldCB2YWxpZGF0aW9uRXJyb3JzID0gZ2V0TmF0aXZlRXJyb3JzKGVsZW1lbnQpO1xuICAgIGNvbnN0IGlzVmFsaWRhdGluZ09uQ2hhbmdlID0gc2hvdWxkVmFsaWRhdGVPbkNoYW5nZSgpO1xuXG4gICAgLy8gTmF0aXZlIG9yIGV4dGVybmFsbHkgc2V0IGVycm9ycyB0YWtlIHByZWNlZGVuY2Ugb3V0c2lkZSBvbkNoYW5nZSB2YWxpZGF0aW9uLlxuICAgIGlmICh2YWxpZGF0aW9uRXJyb3JzLmxlbmd0aCA9PT0gMCB8fCBpc1ZhbGlkYXRpbmdPbkNoYW5nZSkge1xuICAgICAgLy8gY2FsbCB0aGUgdmFsaWRhdGUgZnVuY3Rpb24gYmVjYXVzZSBlaXRoZXJcbiAgICAgIC8vIC0gdmFsaWRhdGluZyBvbiBjaGFuZ2UsIG9yXG4gICAgICAvLyAtIG5hdGl2ZSBjb25zdHJhaW50IHZhbGlkYXRpb25zIHBhc3NlZCwgY3VzdG9tIHZhbGlkaXR5IGNoZWNrIGlzIG5leHRcbiAgICAgIGNvbnN0IGZvcm1WYWx1ZXMgPSBBcnJheS5mcm9tKGZvcm1SZWYuY3VycmVudC5maWVsZHMudmFsdWVzKCkpLnJlZHVjZSgoYWNjLCBmaWVsZCkgPT4ge1xuICAgICAgICBpZiAoZmllbGQubmFtZSkge1xuICAgICAgICAgIGFjY1tmaWVsZC5uYW1lXSA9IGZpZWxkLmdldFZhbHVlKCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGFjYztcbiAgICAgIH0sIHt9KTtcbiAgICAgIGNvbnN0IHJlc3VsdE9yUHJvbWlzZSA9IHZhbGlkYXRlKHZhbHVlLCBmb3JtVmFsdWVzKTtcbiAgICAgIGxldCByZXN1bHQ7XG4gICAgICBpZiAodHlwZW9mIHJlc3VsdE9yUHJvbWlzZSA9PT0gJ29iamVjdCcgJiYgcmVzdWx0T3JQcm9taXNlICE9PSBudWxsICYmICd0aGVuJyBpbiByZXN1bHRPclByb21pc2UpIHtcbiAgICAgICAgLy8gVmFsaWRpdHkgaXMgdW5rbm93biB3aGlsZSB0aGUgdmFsaWRhdG9yIHJ1bnMsIHNvIGdvIG5ldXRyYWwsIGJ1dCBrZWVwIHdoYXQgbXVzdCBibG9ja1xuICAgICAgICAvLyBzdWJtaXNzaW9uIHN5bmNocm9ub3VzbHk6IG5hdGl2ZSBmYWlsdXJlcywgYW5kIGEgcHJldmlvdXMgY3VzdG9tIGVycm9yIG91dHNpZGUgb25TdWJtaXRcbiAgICAgICAgLy8gbW9kZS4gQSBwcmV2aW91cyBuYXRpdmUgZXJyb3IgaXMgbmV2ZXIga2VwdCwgc2luY2UgYG5leHRTdGF0ZWAgYWxyZWFkeSBjYXJyaWVzIHRoZSBmcmVzaFxuICAgICAgICAvLyBuYXRpdmUgdmVyZGljdC5cbiAgICAgICAgaWYgKG5leHRTdGF0ZS52YWxpZCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICBwdWJsaXNoKG5leHRTdGF0ZSwgdmFsaWRhdGlvbkVycm9ycyk7XG4gICAgICAgIH0gZWxzZSBpZiAodmFsaWRhdGlvbk1vZGUgPT09ICdvblN1Ym1pdCcgfHwgIXZhbGlkaXR5RGF0YS5zdGF0ZS5jdXN0b21FcnJvcikge1xuICAgICAgICAgIG5leHRTdGF0ZS52YWxpZCA9IG51bGw7XG4gICAgICAgICAgcHVibGlzaChuZXh0U3RhdGUsIHZhbGlkYXRpb25FcnJvcnMpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gQSByZWplY3RlZCB2YWxpZGF0b3Iga2VlcHMgdGhlIHByZXZpb3VzbHkgcHVibGlzaGVkIHN0YXRlLCBzbyBhIHRyYW5zaWVudFxuICAgICAgICAvLyBmYWlsdXJlIGNhbid0IHJldGlyZSBhbiBlcnJvciBhbmQgdW5ibG9jayBzdWJtaXNzaW9uLlxuICAgICAgICByZXN1bHQgPSBhd2FpdCByZXN1bHRPclByb21pc2U7XG4gICAgICAgIGlmICh2YWxpZGF0aW9uQ29tbWl0SWQgIT09IHZhbGlkYXRpb25Db21taXRJZFJlZi5jdXJyZW50KSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIG5leHRTdGF0ZSA9IHJlZnJlc2hTdGF0ZSgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmVzdWx0ID0gcmVzdWx0T3JQcm9taXNlO1xuICAgICAgfVxuXG4gICAgICAvLyBFbXB0eSByZXN1bHRzIGFuZCBlbXB0eSBhcnJheSBlbnRyaWVzIGFyZSB2YWxpZC5cbiAgICAgIHZhbGlkYXRpb25FcnJvcnMgPSByZXN1bHQgPyBbXS5jb25jYXQocmVzdWx0KS5maWx0ZXIoQm9vbGVhbikgOiBbXTtcbiAgICAgIGlmICh2YWxpZGF0aW9uRXJyb3JzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgbmV4dFN0YXRlLnZhbGlkID0gZmFsc2U7XG4gICAgICAgIG5leHRTdGF0ZS5jdXN0b21FcnJvciA9IHRydWU7XG4gICAgICAgIC8vIEtlZXAgY3VzdG9tIGVycm9ycyBmb3IgYmFycmVkIGNvbnRyb2xzIGluIGZpZWxkIHN0YXRlIG9ubHkuXG4gICAgICAgIGlmIChlbGVtZW50Py53aWxsVmFsaWRhdGUpIHtcbiAgICAgICAgICBzZXRDdXN0b21WYWxpZGl0eShlbGVtZW50LCB2YWxpZGF0aW9uRXJyb3JzLmpvaW4oJ1xcbicpKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmFsaWRhdGlvbkVycm9ycyA9IGdldE5hdGl2ZUVycm9ycyhlbGVtZW50KTtcbiAgICAgIH1cbiAgICB9XG4gICAgcHVibGlzaChuZXh0U3RhdGUsIHZhbGlkYXRpb25FcnJvcnMpO1xuICB9KTtcbiAgY29uc3QgY2hhbmdlID0gdXNlU3RhYmxlQ2FsbGJhY2soKHZhbHVlLCBjYW5jZWxQZW5kaW5nID0gZmFsc2UpID0+IHtcbiAgICB0aW1lb3V0LmNsZWFyKCk7XG4gICAgdmFsaWRhdGlvbkNvbW1pdElkUmVmLmN1cnJlbnQgKz0gMTtcbiAgICBpZiAoY2FuY2VsUGVuZGluZykge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCB2YWxpZGF0ZU9uQ2hhbmdlID0gc2hvdWxkVmFsaWRhdGVPbkNoYW5nZSgpO1xuICAgIGlmICh2YWxpZGF0ZU9uQ2hhbmdlICYmIHZhbHVlICE9PSAnJyAmJiB2YWxpZGF0aW9uRGVib3VuY2VUaW1lKSB7XG4gICAgICB0aW1lb3V0LnN0YXJ0KHZhbGlkYXRpb25EZWJvdW5jZVRpbWUsICgpID0+IHtcbiAgICAgICAgY29tbWl0KHZhbHVlKTtcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb21taXQodmFsdWUsICF2YWxpZGF0ZU9uQ2hhbmdlKTtcbiAgICB9XG4gIH0pO1xuICBjb25zdCBnZXRWYWxpZGF0aW9uUHJvcHMgPSBSZWFjdC51c2VDYWxsYmFjaygoZGlzYWJsZWQsIGV4dGVybmFsUHJvcHMgPSB7fSkgPT4gbWVyZ2VQcm9wcyhnZXREZXNjcmlwdGlvblByb3BzKGV4dGVybmFsUHJvcHMpLCBzdGF0ZS52YWxpZCA9PT0gZmFsc2UgJiYgIXN0YXRlLmRpc2FibGVkICYmICFkaXNhYmxlZCA/IHtcbiAgICAnYXJpYS1pbnZhbGlkJzogdHJ1ZVxuICB9IDogRU1QVFlfT0JKRUNUKSwgW2dldERlc2NyaXB0aW9uUHJvcHMsIHN0YXRlLmRpc2FibGVkLCBzdGF0ZS52YWxpZF0pO1xuICByZXR1cm4gUmVhY3QudXNlTWVtbygoKSA9PiAoe1xuICAgIGdldFZhbGlkYXRpb25Qcm9wcyxcbiAgICBpbnB1dFJlZixcbiAgICByZWdpc3RlcmVkSW5wdXRzLFxuICAgIHJlZ2lzdGVySW5wdXQsXG4gICAgZ2V0SW5wdXRDb250cm9sLFxuICAgIGNvbW1pdCxcbiAgICBjaGFuZ2VcbiAgfSksIFtnZXRWYWxpZGF0aW9uUHJvcHMsIHJlZ2lzdGVyZWRJbnB1dHMsIHJlZ2lzdGVySW5wdXQsIGdldElucHV0Q29udHJvbCwgY29tbWl0LCBjaGFuZ2VdKTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBFTVBUWV9BUlJBWSB9IGZyb20gXCIuL2VtcHR5Lm1qc1wiO1xuXG4vKipcbiAqIEEgUmVhY3QudXNlRWZmZWN0IGVxdWl2YWxlbnQgdGhhdCBydW5zIG9uY2UsIHdoZW4gdGhlIGNvbXBvbmVudCBpcyBtb3VudGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlT25Nb3VudChmbikge1xuICAvLyBUT0RPOiB1bmNvbW1lbnQgb25jZSB3ZSBlbmFibGUgZXNsaW50LXBsdWdpbi1yZWFjdC1jb21waWxlciAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcmVhY3QtY29tcGlsZXIvcmVhY3QtY29tcGlsZXIgLS0gbm8gbmVlZCB0byBwdXQgYGZuYCBpbiB0aGUgZGVwZW5kZW5jeSBhcnJheVxuICAvKiBlc2xpbnQtZGlzYWJsZSByZWFjdC1ob29rcy9leGhhdXN0aXZlLWRlcHMgKi9cbiAgUmVhY3QudXNlRWZmZWN0KGZuLCBFTVBUWV9BUlJBWSk7XG4gIC8qIGVzbGludC1lbmFibGUgcmVhY3QtaG9va3MvZXhoYXVzdGl2ZS1kZXBzICovXG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0IHsgdXNlUmVmV2l0aEluaXQgfSBmcm9tIFwiLi91c2VSZWZXaXRoSW5pdC5tanNcIjtcbmltcG9ydCB7IHVzZU9uTW91bnQgfSBmcm9tIFwiLi91c2VPbk1vdW50Lm1qc1wiO1xuY29uc3QgRU1QVFkgPSAwO1xuZXhwb3J0IGNsYXNzIFRpbWVvdXQge1xuICBzdGF0aWMgY3JlYXRlKCkge1xuICAgIHJldHVybiBuZXcgVGltZW91dCgpO1xuICB9XG4gIGN1cnJlbnRJZCA9IEVNUFRZO1xuXG4gIC8qKlxuICAgKiBFeGVjdXRlcyBgZm5gIGFmdGVyIGBkZWxheWAsIGNsZWFyaW5nIGFueSBwcmV2aW91c2x5IHNjaGVkdWxlZCBjYWxsLlxuICAgKi9cbiAgc3RhcnQoZGVsYXksIGZuKSB7XG4gICAgdGhpcy5jbGVhcigpO1xuICAgIHRoaXMuY3VycmVudElkID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLmN1cnJlbnRJZCA9IEVNUFRZO1xuICAgICAgZm4oKTtcbiAgICB9LCBkZWxheSk7IC8qIE5vZGUuanMgdHlwZXMgYXJlIGVuYWJsZWQgaW4gZGV2ZWxvcG1lbnQgKi9cbiAgfVxuICBpc1N0YXJ0ZWQoKSB7XG4gICAgcmV0dXJuIHRoaXMuY3VycmVudElkICE9PSBFTVBUWTtcbiAgfVxuICBjbGVhciA9ICgpID0+IHtcbiAgICBpZiAodGhpcy5jdXJyZW50SWQgIT09IEVNUFRZKSB7XG4gICAgICBjbGVhclRpbWVvdXQodGhpcy5jdXJyZW50SWQpO1xuICAgICAgdGhpcy5jdXJyZW50SWQgPSBFTVBUWTtcbiAgICB9XG4gIH07XG4gIGRpc3Bvc2VFZmZlY3QgPSAoKSA9PiB7XG4gICAgcmV0dXJuIHRoaXMuY2xlYXI7XG4gIH07XG59XG5cbi8qKlxuICogQSBgc2V0VGltZW91dGAgd2l0aCBhdXRvbWF0aWMgY2xlYW51cCBhbmQgZ3VhcmQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VUaW1lb3V0KCkge1xuICBjb25zdCB0aW1lb3V0ID0gdXNlUmVmV2l0aEluaXQoVGltZW91dC5jcmVhdGUpLmN1cnJlbnQ7XG4gIHVzZU9uTW91bnQodGltZW91dC5kaXNwb3NlRWZmZWN0KTtcbiAgcmV0dXJuIHRpbWVvdXQ7XG59IiwgIi8qKlxuICogQ29tYmluZXMgdGhlIGZpZWxkJ3MgY2xpZW50LXNpZGUsIHN0YXRlZnVsIHZhbGlkaXR5IGRhdGEgd2l0aCB0aGUgZXh0ZXJuYWwgaW52YWxpZCBzdGF0ZSB0b1xuICogZGV0ZXJtaW5lIHRoZSBmaWVsZCdzIHRydWUgdmFsaWRpdHkuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRDb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhKHZhbGlkaXR5RGF0YSwgaW52YWxpZCkge1xuICByZXR1cm4ge1xuICAgIC4uLnZhbGlkaXR5RGF0YSxcbiAgICBzdGF0ZToge1xuICAgICAgLi4udmFsaWRpdHlEYXRhLnN0YXRlLFxuICAgICAgdmFsaWQ6ICFpbnZhbGlkICYmIHZhbGlkaXR5RGF0YS5zdGF0ZS52YWxpZFxuICAgIH1cbiAgfTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VJc29MYXlvdXRFZmZlY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VJc29MYXlvdXRFZmZlY3QnO1xuaW1wb3J0IHsgdXNlU3RhYmxlQ2FsbGJhY2sgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VTdGFibGVDYWxsYmFjayc7XG5pbXBvcnQgeyBnZXRDb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhIH0gZnJvbSBcIi4uLy4uL2ZpZWxkL3V0aWxzL2dldENvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEubWpzXCI7XG5pbXBvcnQgeyB1c2VGb3JtQ29udGV4dCB9IGZyb20gXCIuLi9mb3JtLWNvbnRleHQvRm9ybUNvbnRleHQubWpzXCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlRmllbGRDb250cm9sUmVnaXN0cmF0aW9uKHBhcmFtcykge1xuICBjb25zdCB7XG4gICAgY2hhbmdlLFxuICAgIGNvbW1pdCxcbiAgICBpbnZhbGlkLFxuICAgIG1hcmtlZERpcnR5UmVmLFxuICAgIG5hbWUsXG4gICAgc2V0UmVnaXN0ZXJlZEZpZWxkTmFtZSxcbiAgICByZWdpc3RlcmVkRmllbGRJZFJlZixcbiAgICBzZXRWYWxpZGl0eURhdGEsXG4gICAgdmFsaWRpdHlEYXRhXG4gIH0gPSBwYXJhbXM7XG4gIGNvbnN0IHtcbiAgICBmb3JtUmVmXG4gIH0gPSB1c2VGb3JtQ29udGV4dCgpO1xuICBjb25zdCBhY3RpdmVGaWVsZENvbnRyb2xTb3VyY2VSZWYgPSBSZWFjdC51c2VSZWYobnVsbCk7XG4gIGNvbnN0IHJlZ2lzdHJhdGlvblJlZiA9IFJlYWN0LnVzZVJlZihudWxsKTtcbiAgY29uc3QgaW5pdGlhbFZhbHVlQ2FwdHVyZWRSZWYgPSBSZWFjdC51c2VSZWYoZmFsc2UpO1xuICBjb25zdCBnZXRWYWx1ZUZvckZvcm0gPSB1c2VTdGFibGVDYWxsYmFjaygoKSA9PiB7XG4gICAgY29uc3QgcmVnaXN0cmF0aW9uID0gcmVnaXN0cmF0aW9uUmVmLmN1cnJlbnQ7XG4gICAgaWYgKCFyZWdpc3RyYXRpb24pIHtcbiAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGlmIChyZWdpc3RyYXRpb24uZ2V0VmFsdWUpIHtcbiAgICAgIHJldHVybiByZWdpc3RyYXRpb24uZ2V0VmFsdWUoKTtcbiAgICB9XG4gICAgcmV0dXJuIHJlZ2lzdHJhdGlvbi52YWx1ZTtcbiAgfSk7XG4gIGZ1bmN0aW9uIGdldFJlZ2lzdHJhdGlvblZhbHVlKHJlZ2lzdHJhdGlvbikge1xuICAgIHJldHVybiByZWdpc3RyYXRpb24udmFsdWUgPT09IHVuZGVmaW5lZCA/IGdldFZhbHVlRm9yRm9ybSgpIDogcmVnaXN0cmF0aW9uLnZhbHVlO1xuICB9XG4gIGNvbnN0IHZhbGlkYXRlID0gdXNlU3RhYmxlQ2FsbGJhY2soKCkgPT4ge1xuICAgIGNvbnN0IHJlZ2lzdHJhdGlvbiA9IHJlZ2lzdHJhdGlvblJlZi5jdXJyZW50O1xuICAgIG1hcmtlZERpcnR5UmVmLmN1cnJlbnQgPSB0cnVlO1xuICAgIGlmICghcmVnaXN0cmF0aW9uKSB7XG4gICAgICBjb21taXQodmFsaWRpdHlEYXRhLnZhbHVlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29tbWl0KGdldFJlZ2lzdHJhdGlvblZhbHVlKHJlZ2lzdHJhdGlvbikpO1xuICB9KTtcbiAgZnVuY3Rpb24gcmVmcmVzaFJlZ2lzdHJhdGlvbigpIHtcbiAgICBjb25zdCByZWdpc3RyYXRpb24gPSByZWdpc3RyYXRpb25SZWYuY3VycmVudDtcbiAgICBpZiAoIXJlZ2lzdHJhdGlvbiB8fCAhcmVnaXN0cmF0aW9uLmlkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGZvcm1SZWYuY3VycmVudC5maWVsZHMuc2V0KHJlZ2lzdHJhdGlvbi5pZCwge1xuICAgICAgZ2V0VmFsdWU6IGdldFZhbHVlRm9yRm9ybSxcbiAgICAgIG5hbWU6IG5hbWUgPz8gcmVnaXN0cmF0aW9uLm5hbWUsXG4gICAgICBjb250cm9sUmVmOiByZWdpc3RyYXRpb24uY29udHJvbFJlZixcbiAgICAgIHZhbGlkaXR5RGF0YTogZ2V0Q29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YSh2YWxpZGl0eURhdGEsIGludmFsaWQpLFxuICAgICAgdmFsaWRhdGVcbiAgICB9KTtcbiAgfVxuICBmdW5jdGlvbiBkZWxldGVSZWdpc3RyYXRpb24oaWQgPSByZWdpc3RyYXRpb25SZWYuY3VycmVudD8uaWQpIHtcbiAgICBpZiAoaWQpIHtcbiAgICAgIGZvcm1SZWYuY3VycmVudC5maWVsZHMuZGVsZXRlKGlkKTtcbiAgICB9XG4gIH1cblxuICAvLyBUaGUgYmFzZWxpbmUgYmVsb25ncyB0byB0aGUgZmllbGQsIG5vdCB0byBhIGNvbnRyb2wgaW5zdGFuY2U6IHJlZ2lzdHJhdGlvbiByZS1ydW5zIG9uIGV2ZXJ5XG4gIC8vIHZhbHVlIGNoYW5nZSwgYW5kIGEgY29udHJvbCB0aGF0IHVubW91bnRzIGFuZCByZW1vdW50cyAob3IgaXMgc3dhcHBlZCBmb3IgYW5vdGhlciBvbmUpIGNvbWVzXG4gIC8vIGJhY2sgYXMgYSBicmFuZCBuZXcgcmVnaXN0cmF0aW9uLiBDYXB0dXJpbmcgbW9yZSB0aGFuIG9uY2Ugd291bGQgdHVybiB3aGljaGV2ZXIgdmFsdWUgdGhlXG4gIC8vIGNvbnRyb2wgaGFwcGVucyB0byBob2xkIGF0IHRoYXQgcG9pbnQgaW50byB0aGUgaW5pdGlhbCB2YWx1ZSwgc28gYSBtb2RpZmllZCBmaWVsZCB3b3VsZCByZWFkXG4gIC8vIHByaXN0aW5lIGFuZCBpdHMgcmVhbCBpbml0aWFsIHZhbHVlIHdvdWxkIHJlYWQgZGlydHkuIENvbnN1bWVycyB0aGF0IHdhbnQgYSBmcmVzaCBiYXNlbGluZVxuICAvLyByZW1vdW50IG9yIGtleSBgPEZpZWxkLlJvb3Q+YCBpdHNlbGYuXG4gIGZ1bmN0aW9uIGNhcHR1cmVJbml0aWFsVmFsdWUocmVnaXN0cmF0aW9uKSB7XG4gICAgaWYgKGluaXRpYWxWYWx1ZUNhcHR1cmVkUmVmLmN1cnJlbnQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaW5pdGlhbFZhbHVlQ2FwdHVyZWRSZWYuY3VycmVudCA9IHRydWU7XG4gICAgY29uc3QgaW5pdGlhbFZhbHVlID0gZ2V0UmVnaXN0cmF0aW9uVmFsdWUocmVnaXN0cmF0aW9uKTtcbiAgICBzZXRWYWxpZGl0eURhdGEocHJldiA9PiBwcmV2LmluaXRpYWxWYWx1ZSA9PT0gaW5pdGlhbFZhbHVlID8gcHJldiA6IHtcbiAgICAgIC4uLnByZXYsXG4gICAgICBpbml0aWFsVmFsdWVcbiAgICB9KTtcbiAgfVxuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IHJlZ2lzdHJhdGlvbiA9IHJlZ2lzdHJhdGlvblJlZi5jdXJyZW50O1xuICAgIGlmICghcmVnaXN0cmF0aW9uIHx8ICFyZWdpc3RyYXRpb24uaWQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc2V0UmVnaXN0ZXJlZEZpZWxkTmFtZShuYW1lID8gdW5kZWZpbmVkIDogcmVnaXN0cmF0aW9uLm5hbWUpO1xuICAgIGZvcm1SZWYuY3VycmVudC5maWVsZHMuc2V0KHJlZ2lzdHJhdGlvbi5pZCwge1xuICAgICAgZ2V0VmFsdWU6IGdldFZhbHVlRm9yRm9ybSxcbiAgICAgIG5hbWU6IG5hbWUgPz8gcmVnaXN0cmF0aW9uLm5hbWUsXG4gICAgICBjb250cm9sUmVmOiByZWdpc3RyYXRpb24uY29udHJvbFJlZixcbiAgICAgIHZhbGlkaXR5RGF0YTogZ2V0Q29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YSh2YWxpZGl0eURhdGEsIGludmFsaWQpLFxuICAgICAgdmFsaWRhdGVcbiAgICB9KTtcbiAgfSwgW2Zvcm1SZWYsIGdldFZhbHVlRm9yRm9ybSwgaW52YWxpZCwgbmFtZSwgc2V0UmVnaXN0ZXJlZEZpZWxkTmFtZSwgdmFsaWRhdGUsIHZhbGlkaXR5RGF0YV0pO1xuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IGZpZWxkcyA9IGZvcm1SZWYuY3VycmVudC5maWVsZHM7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGNvbnN0IGlkID0gcmVnaXN0cmF0aW9uUmVmLmN1cnJlbnQ/LmlkO1xuICAgICAgaWYgKGlkKSB7XG4gICAgICAgIGZpZWxkcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH07XG4gIH0sIFtmb3JtUmVmXSk7XG4gIGNvbnN0IHJlZ2lzdGVyID0gdXNlU3RhYmxlQ2FsbGJhY2soKHNvdXJjZSwgcmVnaXN0cmF0aW9uKSA9PiB7XG4gICAgaWYgKCFyZWdpc3RyYXRpb24pIHtcbiAgICAgIGlmIChhY3RpdmVGaWVsZENvbnRyb2xTb3VyY2VSZWYuY3VycmVudCA9PT0gc291cmNlKSB7XG4gICAgICAgIGFjdGl2ZUZpZWxkQ29udHJvbFNvdXJjZVJlZi5jdXJyZW50ID0gbnVsbDtcbiAgICAgICAgY2hhbmdlKHVuZGVmaW5lZCwgdHJ1ZSk7XG4gICAgICAgIGRlbGV0ZVJlZ2lzdHJhdGlvbigpO1xuICAgICAgICByZWdpc3RyYXRpb25SZWYuY3VycmVudCA9IG51bGw7XG4gICAgICAgIHNldFJlZ2lzdGVyZWRGaWVsZE5hbWUodW5kZWZpbmVkKTtcbiAgICAgICAgcmVnaXN0ZXJlZEZpZWxkSWRSZWYuY3VycmVudCA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgcHJldmlvdXNJZCA9IHJlZ2lzdHJhdGlvblJlZi5jdXJyZW50Py5pZDtcbiAgICBjb25zdCBwcmV2aW91c1NvdXJjZSA9IGFjdGl2ZUZpZWxkQ29udHJvbFNvdXJjZVJlZi5jdXJyZW50O1xuXG4gICAgLy8gRHJvcCB3b3JrIG93bmVkIGJ5IGEgcmVwbGFjZWQgY29udHJvbCwgYnV0IG5vdCBvbiBmaXJzdCByZWdpc3RyYXRpb24uXG4gICAgaWYgKHByZXZpb3VzU291cmNlICYmIHByZXZpb3VzU291cmNlICE9PSBzb3VyY2UpIHtcbiAgICAgIGNoYW5nZSh1bmRlZmluZWQsIHRydWUpO1xuICAgIH1cbiAgICBhY3RpdmVGaWVsZENvbnRyb2xTb3VyY2VSZWYuY3VycmVudCA9IHNvdXJjZTtcbiAgICByZWdpc3RyYXRpb25SZWYuY3VycmVudCA9IHJlZ2lzdHJhdGlvbjtcbiAgICBpZiAoIW5hbWUpIHtcbiAgICAgIHNldFJlZ2lzdGVyZWRGaWVsZE5hbWUocmVnaXN0cmF0aW9uLm5hbWUpO1xuICAgIH1cbiAgICByZWdpc3RlcmVkRmllbGRJZFJlZi5jdXJyZW50ID0gcmVnaXN0cmF0aW9uLmlkO1xuICAgIGlmIChwcmV2aW91c0lkICYmIHByZXZpb3VzSWQgIT09IHJlZ2lzdHJhdGlvbi5pZCkge1xuICAgICAgZGVsZXRlUmVnaXN0cmF0aW9uKHByZXZpb3VzSWQpO1xuICAgIH1cbiAgICBjYXB0dXJlSW5pdGlhbFZhbHVlKHJlZ2lzdHJhdGlvbik7XG4gICAgcmVmcmVzaFJlZ2lzdHJhdGlvbigpO1xuICB9KTtcbiAgcmV0dXJuIFt2YWxpZGF0ZSwgcmVnaXN0ZXJdO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IGVycm9yIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvZXJyb3InO1xuaW1wb3J0IHsgU2FmZVJlYWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvc2FmZVJlYWN0JztcbmltcG9ydCB7IHVzZUZpZWxkUm9vdENvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLXJvb3QtY29udGV4dC9GaWVsZFJvb3RDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgZmllbGRWYWxpZGl0eU1hcHBpbmcgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLWNvbnN0YW50cy9jb25zdGFudHMubWpzXCI7XG5pbXBvcnQgeyB1c2VSZW5kZXJFbGVtZW50IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy91c2VSZW5kZXJFbGVtZW50Lm1qc1wiO1xuaW1wb3J0IHsgdXNlTGFiZWxhYmxlQ29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL0xhYmVsYWJsZUNvbnRleHQubWpzXCI7XG5pbXBvcnQgeyB1c2VMYWJlbCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL3VzZUxhYmVsLm1qc1wiO1xuaW1wb3J0IHsgdXNlRmllbGRJdGVtQ29udGV4dCB9IGZyb20gXCIuLi9pdGVtL0ZpZWxkSXRlbUNvbnRleHQubWpzXCI7XG5cbi8qKlxuICogQW4gYWNjZXNzaWJsZSBsYWJlbCB0aGF0IGlzIGF1dG9tYXRpY2FsbHkgYXNzb2NpYXRlZCB3aXRoIHRoZSBmaWVsZCBjb250cm9sLlxuICogUmVuZGVycyBhIGA8bGFiZWw+YCBlbGVtZW50LlxuICpcbiAqIERvY3VtZW50YXRpb246IFtCYXNlIFVJIEZpZWxkXShodHRwczovL2Jhc2UtdWkuY29tL3JlYWN0L2NvbXBvbmVudHMvZmllbGQpXG4gKi9cbmV4cG9ydCBjb25zdCBGaWVsZExhYmVsID0gLyojX19QVVJFX18qL1JlYWN0LmZvcndhcmRSZWYoZnVuY3Rpb24gRmllbGRMYWJlbChjb21wb25lbnRQcm9wcywgZm9yd2FyZGVkUmVmKSB7XG4gIGNvbnN0IHtcbiAgICByZW5kZXIsXG4gICAgY2xhc3NOYW1lLFxuICAgIHN0eWxlLFxuICAgIGlkOiBpZFByb3AsXG4gICAgbmF0aXZlTGFiZWwgPSB0cnVlLFxuICAgIC4uLmVsZW1lbnRQcm9wc1xuICB9ID0gY29tcG9uZW50UHJvcHM7XG4gIGNvbnN0IGZpZWxkUm9vdENvbnRleHQgPSB1c2VGaWVsZFJvb3RDb250ZXh0KGZhbHNlKTtcbiAgY29uc3QgZmllbGRJdGVtQ29udGV4dCA9IHVzZUZpZWxkSXRlbUNvbnRleHQoKTtcbiAgY29uc3Qge1xuICAgIGxhYmVsSWRcbiAgfSA9IHVzZUxhYmVsYWJsZUNvbnRleHQoKTtcbiAgY29uc3Qgc3RhdGUgPSB7XG4gICAgLi4uZmllbGRSb290Q29udGV4dC5zdGF0ZSxcbiAgICBkaXNhYmxlZDogZmllbGRSb290Q29udGV4dC5kaXNhYmxlZCB8fCBmaWVsZEl0ZW1Db250ZXh0LmRpc2FibGVkXG4gIH07XG4gIGNvbnN0IGxhYmVsUmVmID0gUmVhY3QudXNlUmVmKG51bGwpO1xuICBjb25zdCBsYWJlbFByb3BzID0gdXNlTGFiZWwoe1xuICAgIGlkOiBsYWJlbElkID8/IGlkUHJvcCxcbiAgICBuYXRpdmU6IG5hdGl2ZUxhYmVsXG4gIH0pO1xuICBpZiAocHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09ICdwcm9kdWN0aW9uJykge1xuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSByZWFjdC1ob29rcy9ydWxlcy1vZi1ob29rc1xuICAgIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XG4gICAgICBpZiAoIWxhYmVsUmVmLmN1cnJlbnQpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgaXNMYWJlbFRhZyA9IGxhYmVsUmVmLmN1cnJlbnQudGFnTmFtZSA9PT0gJ0xBQkVMJztcbiAgICAgIGlmIChuYXRpdmVMYWJlbCkge1xuICAgICAgICBpZiAoIWlzTGFiZWxUYWcpIHtcbiAgICAgICAgICBjb25zdCBvd25lclN0YWNrTWVzc2FnZSA9IFNhZmVSZWFjdC5jYXB0dXJlT3duZXJTdGFjaz8uKCkgfHwgJyc7XG4gICAgICAgICAgY29uc3QgbWVzc2FnZSA9ICc8RmllbGQuTGFiZWw+IGV4cGVjdGVkIGEgPGxhYmVsPiBlbGVtZW50IGJlY2F1c2UgdGhlIGBuYXRpdmVMYWJlbGAgcHJvcCBpcyB0cnVlLiAnICsgJ1JlbmRlcmluZyBhIG5vbi08bGFiZWw+IGRpc2FibGVzIG5hdGl2ZSBsYWJlbCBhc3NvY2lhdGlvbiwgc28gYGh0bWxGb3JgIHdpbGwgbm90ICcgKyAnd29yay4gVXNlIGEgcmVhbCA8bGFiZWw+IGluIHRoZSBgcmVuZGVyYCBwcm9wLCBvciBzZXQgYG5hdGl2ZUxhYmVsYCB0byBgZmFsc2VgLic7XG4gICAgICAgICAgZXJyb3IoYCR7bWVzc2FnZX0ke293bmVyU3RhY2tNZXNzYWdlfWApO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGlzTGFiZWxUYWcpIHtcbiAgICAgICAgY29uc3Qgb3duZXJTdGFja01lc3NhZ2UgPSBTYWZlUmVhY3QuY2FwdHVyZU93bmVyU3RhY2s/LigpIHx8ICcnO1xuICAgICAgICBjb25zdCBtZXNzYWdlID0gJzxGaWVsZC5MYWJlbD4gZXhwZWN0ZWQgYSBub24tPGxhYmVsPiBlbGVtZW50IGJlY2F1c2UgdGhlIGBuYXRpdmVMYWJlbGAgcHJvcCBpcyBmYWxzZS4gJyArICdSZW5kZXJpbmcgYSA8bGFiZWw+IGFzc3VtZXMgbmF0aXZlIGxhYmVsIGJlaGF2aW9yIHdoaWxlIEJhc2UgVUkgdHJlYXRzIGl0IGFzICcgKyAnbm9uLW5hdGl2ZSwgd2hpY2ggY2FuIGNhdXNlIHVuZXhwZWN0ZWQgcG9pbnRlciBiZWhhdmlvci4gVXNlIGEgbm9uLTxsYWJlbD4gaW4gdGhlICcgKyAnYHJlbmRlcmAgcHJvcCwgb3Igc2V0IGBuYXRpdmVMYWJlbGAgdG8gYHRydWVgLic7XG4gICAgICAgIGVycm9yKGAke21lc3NhZ2V9JHtvd25lclN0YWNrTWVzc2FnZX1gKTtcbiAgICAgIH1cbiAgICB9LCBbbmF0aXZlTGFiZWxdKTtcbiAgfVxuICBjb25zdCBlbGVtZW50ID0gdXNlUmVuZGVyRWxlbWVudCgnbGFiZWwnLCBjb21wb25lbnRQcm9wcywge1xuICAgIHJlZjogW2ZvcndhcmRlZFJlZiwgbGFiZWxSZWZdLFxuICAgIHN0YXRlLFxuICAgIHByb3BzOiBbbGFiZWxQcm9wcywgZWxlbWVudFByb3BzXSxcbiAgICBzdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nOiBmaWVsZFZhbGlkaXR5TWFwcGluZ1xuICB9KTtcbiAgcmV0dXJuIGVsZW1lbnQ7XG59KTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIEZpZWxkTGFiZWwuZGlzcGxheU5hbWUgPSBcIkZpZWxkTGFiZWxcIjsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5leHBvcnQgY29uc3QgRmllbGRJdGVtQ29udGV4dCA9IC8qI19fUFVSRV9fKi9SZWFjdC5jcmVhdGVDb250ZXh0KHtcbiAgZGlzYWJsZWQ6IGZhbHNlXG59KTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIEZpZWxkSXRlbUNvbnRleHQuZGlzcGxheU5hbWUgPSBcIkZpZWxkSXRlbUNvbnRleHRcIjtcbmV4cG9ydCBmdW5jdGlvbiB1c2VGaWVsZEl0ZW1Db250ZXh0KCkge1xuICBjb25zdCBjb250ZXh0ID0gUmVhY3QudXNlQ29udGV4dChGaWVsZEl0ZW1Db250ZXh0KTtcbiAgcmV0dXJuIGNvbnRleHQ7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlSXNvTGF5b3V0RWZmZWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0JztcbmltcG9ydCB7IHVzZUZpZWxkUm9vdENvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLXJvb3QtY29udGV4dC9GaWVsZFJvb3RDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlTGFiZWxhYmxlQ29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL0xhYmVsYWJsZUNvbnRleHQubWpzXCI7XG5pbXBvcnQgeyBmaWVsZFZhbGlkaXR5TWFwcGluZyB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtY29uc3RhbnRzL2NvbnN0YW50cy5tanNcIjtcbmltcG9ydCB7IHVzZUZvcm1Db250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9mb3JtLWNvbnRleHQvRm9ybUNvbnRleHQubWpzXCI7XG5pbXBvcnQgeyB1c2VSZW5kZXJFbGVtZW50IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy91c2VSZW5kZXJFbGVtZW50Lm1qc1wiO1xuaW1wb3J0IHsgdXNlQmFzZVVpSWQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3VzZUJhc2VVaUlkLm1qc1wiO1xuaW1wb3J0IHsgdXNlT3BlbkNoYW5nZUNvbXBsZXRlIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy91c2VPcGVuQ2hhbmdlQ29tcGxldGUubWpzXCI7XG5pbXBvcnQgeyB0cmFuc2l0aW9uU3RhdHVzTWFwcGluZyB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvc3RhdGVBdHRyaWJ1dGVzTWFwcGluZy5tanNcIjtcbmltcG9ydCB7IHVzZVRyYW5zaXRpb25TdGF0dXMgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3VzZVRyYW5zaXRpb25TdGF0dXMubWpzXCI7XG5pbXBvcnQgeyBqc3ggYXMgX2pzeCB9IGZyb20gXCJyZWFjdC9qc3gtcnVudGltZVwiO1xuY29uc3Qgc3RhdGVBdHRyaWJ1dGVzTWFwcGluZyA9IHtcbiAgLi4uZmllbGRWYWxpZGl0eU1hcHBpbmcsXG4gIC4uLnRyYW5zaXRpb25TdGF0dXNNYXBwaW5nXG59O1xuXG4vKipcbiAqIEFuIGVycm9yIG1lc3NhZ2UgZGlzcGxheWVkIGlmIHRoZSBmaWVsZCBjb250cm9sIGZhaWxzIHZhbGlkYXRpb24uXG4gKiBSZW5kZXJzIGEgYDxkaXY+YCBlbGVtZW50LlxuICpcbiAqIERvY3VtZW50YXRpb246IFtCYXNlIFVJIEZpZWxkXShodHRwczovL2Jhc2UtdWkuY29tL3JlYWN0L2NvbXBvbmVudHMvZmllbGQpXG4gKi9cbmV4cG9ydCBjb25zdCBGaWVsZEVycm9yID0gLyojX19QVVJFX18qL1JlYWN0LmZvcndhcmRSZWYoZnVuY3Rpb24gRmllbGRFcnJvcihjb21wb25lbnRQcm9wcywgZm9yd2FyZGVkUmVmKSB7XG4gIGNvbnN0IHtcbiAgICByZW5kZXIsXG4gICAgaWQ6IGlkUHJvcCxcbiAgICBjbGFzc05hbWUsXG4gICAgbWF0Y2gsXG4gICAgc3R5bGUsXG4gICAgLi4uZWxlbWVudFByb3BzXG4gIH0gPSBjb21wb25lbnRQcm9wcztcbiAgY29uc3QgaWQgPSB1c2VCYXNlVWlJZChpZFByb3ApO1xuICBjb25zdCB7XG4gICAgdmFsaWRpdHlEYXRhLFxuICAgIHN0YXRlOiBmaWVsZFN0YXRlLFxuICAgIG5hbWVcbiAgfSA9IHVzZUZpZWxkUm9vdENvbnRleHQoZmFsc2UpO1xuICBjb25zdCB7XG4gICAgc2V0TWVzc2FnZUlkc1xuICB9ID0gdXNlTGFiZWxhYmxlQ29udGV4dCgpO1xuICBjb25zdCB7XG4gICAgZXJyb3JzXG4gIH0gPSB1c2VGb3JtQ29udGV4dCgpO1xuICBjb25zdCBmb3JtRXJyb3IgPSBuYW1lICYmIE9iamVjdC5oYXNPd24oZXJyb3JzLCBuYW1lKSA/IGVycm9yc1tuYW1lXSA6IG51bGw7XG4gIGNvbnN0IGhhc0Zvcm1FcnJvciA9ICEhKEFycmF5LmlzQXJyYXkoZm9ybUVycm9yKSA/IGZvcm1FcnJvci5sZW5ndGggOiBmb3JtRXJyb3IpO1xuICBjb25zdCBoYXNTcGVjaWZpY01hdGNoID0gdHlwZW9mIG1hdGNoID09PSAnc3RyaW5nJztcbiAgbGV0IHJlbmRlcmVkID0gZmFsc2U7XG4gIGlmIChtYXRjaCA9PT0gdHJ1ZSkge1xuICAgIHJlbmRlcmVkID0gdHJ1ZTtcbiAgfSBlbHNlIGlmIChmaWVsZFN0YXRlLmRpc2FibGVkKSB7XG4gICAgcmVuZGVyZWQgPSBmYWxzZTtcbiAgfSBlbHNlIGlmIChoYXNTcGVjaWZpY01hdGNoKSB7XG4gICAgcmVuZGVyZWQgPSBCb29sZWFuKHZhbGlkaXR5RGF0YS5zdGF0ZVttYXRjaF0pO1xuICB9IGVsc2Uge1xuICAgIHJlbmRlcmVkID0gaGFzRm9ybUVycm9yIHx8IHZhbGlkaXR5RGF0YS5zdGF0ZS52YWxpZCA9PT0gZmFsc2U7XG4gIH1cbiAgY29uc3Qge1xuICAgIG1vdW50ZWQsXG4gICAgdHJhbnNpdGlvblN0YXR1cyxcbiAgICBzZXRNb3VudGVkXG4gIH0gPSB1c2VUcmFuc2l0aW9uU3RhdHVzKHJlbmRlcmVkKTtcbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIXJlbmRlcmVkIHx8ICFpZCkge1xuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG4gICAgc2V0TWVzc2FnZUlkcyh2ID0+IHYuY29uY2F0KGlkKSk7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIHNldE1lc3NhZ2VJZHModiA9PiB2LmZpbHRlcihpdGVtID0+IGl0ZW0gIT09IGlkKSk7XG4gICAgfTtcbiAgfSwgW3JlbmRlcmVkLCBpZCwgc2V0TWVzc2FnZUlkc10pO1xuICBjb25zdCBlcnJvclJlZiA9IFJlYWN0LnVzZVJlZihudWxsKTtcbiAgY29uc3QgW2xhc3RSZW5kZXJlZE1lc3NhZ2UsIHNldExhc3RSZW5kZXJlZE1lc3NhZ2VdID0gUmVhY3QudXNlU3RhdGUobnVsbCk7XG4gIGNvbnN0IFtsYXN0UmVuZGVyZWRNZXNzYWdlS2V5LCBzZXRMYXN0UmVuZGVyZWRNZXNzYWdlS2V5XSA9IFJlYWN0LnVzZVN0YXRlKG51bGwpO1xuICBsZXQgZXJyb3IgPSB2YWxpZGl0eURhdGEuZXJyb3I7XG4gIGlmICghaGFzU3BlY2lmaWNNYXRjaCAmJiBoYXNGb3JtRXJyb3IpIHtcbiAgICBlcnJvciA9IGZvcm1FcnJvcjtcbiAgfSBlbHNlIGlmICh2YWxpZGl0eURhdGEuZXJyb3JzLmxlbmd0aCA+IDEpIHtcbiAgICBlcnJvciA9IHZhbGlkaXR5RGF0YS5lcnJvcnM7XG4gIH1cbiAgbGV0IGVycm9yTWVzc2FnZSA9IGVycm9yO1xuICBpZiAoQXJyYXkuaXNBcnJheShlcnJvcikpIHtcbiAgICBlcnJvck1lc3NhZ2UgPSBlcnJvci5sZW5ndGggPiAxID8gLyojX19QVVJFX18qL19qc3goXCJ1bFwiLCB7XG4gICAgICBjaGlsZHJlbjogZXJyb3IubWFwKG1lc3NhZ2UgPT4gLyojX19QVVJFX18qL19qc3goXCJsaVwiLCB7XG4gICAgICAgIGNoaWxkcmVuOiBtZXNzYWdlXG4gICAgICB9LCBtZXNzYWdlKSlcbiAgICB9KSA6IGVycm9yWzBdO1xuICB9XG4gIGNvbnN0IGVycm9yS2V5ID0gQXJyYXkuaXNBcnJheShlcnJvcikgPyBKU09OLnN0cmluZ2lmeShlcnJvcikgOiBlcnJvcjtcbiAgaWYgKHJlbmRlcmVkICYmIGVycm9yS2V5ICE9PSBsYXN0UmVuZGVyZWRNZXNzYWdlS2V5KSB7XG4gICAgc2V0TGFzdFJlbmRlcmVkTWVzc2FnZUtleShlcnJvcktleSk7XG4gICAgc2V0TGFzdFJlbmRlcmVkTWVzc2FnZShlcnJvck1lc3NhZ2UpO1xuICB9XG4gIHVzZU9wZW5DaGFuZ2VDb21wbGV0ZSh7XG4gICAgb3BlbjogcmVuZGVyZWQsXG4gICAgcmVmOiBlcnJvclJlZixcbiAgICBvbkNvbXBsZXRlKCkge1xuICAgICAgaWYgKCFyZW5kZXJlZCkge1xuICAgICAgICBzZXRNb3VudGVkKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9XG4gIH0pO1xuICBjb25zdCBzdGF0ZSA9IHtcbiAgICAuLi5maWVsZFN0YXRlLFxuICAgIHRyYW5zaXRpb25TdGF0dXNcbiAgfTtcbiAgY29uc3QgZWxlbWVudCA9IHVzZVJlbmRlckVsZW1lbnQoJ2RpdicsIGNvbXBvbmVudFByb3BzLCB7XG4gICAgcmVmOiBbZm9yd2FyZGVkUmVmLCBlcnJvclJlZl0sXG4gICAgc3RhdGUsXG4gICAgcHJvcHM6IFt7XG4gICAgICBpZCxcbiAgICAgIGNoaWxkcmVuOiByZW5kZXJlZCA/IGVycm9yTWVzc2FnZSA6IGxhc3RSZW5kZXJlZE1lc3NhZ2VcbiAgICB9LCBlbGVtZW50UHJvcHNdLFxuICAgIHN0YXRlQXR0cmlidXRlc01hcHBpbmcsXG4gICAgZW5hYmxlZDogbW91bnRlZFxuICB9KTtcbiAgaWYgKCFtb3VudGVkKSB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbiAgcmV0dXJuIGVsZW1lbnQ7XG59KTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIEZpZWxkRXJyb3IuZGlzcGxheU5hbWUgPSBcIkZpZWxkRXJyb3JcIjsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VTdGFibGVDYWxsYmFjayB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrJztcbmltcG9ydCB7IHVzZUFuaW1hdGlvbnNGaW5pc2hlZCB9IGZyb20gXCIuL3VzZUFuaW1hdGlvbnNGaW5pc2hlZC5tanNcIjtcblxuLyoqXG4gKiBDYWxscyB0aGUgcHJvdmlkZWQgZnVuY3Rpb24gd2hlbiB0aGUgQ1NTIG9wZW4vY2xvc2UgYW5pbWF0aW9uIG9yIHRyYW5zaXRpb24gY29tcGxldGVzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlT3BlbkNoYW5nZUNvbXBsZXRlKHBhcmFtZXRlcnMpIHtcbiAgY29uc3Qge1xuICAgIGVuYWJsZWQgPSB0cnVlLFxuICAgIG9wZW4sXG4gICAgcmVmLFxuICAgIGJhdGNoID0gZmFsc2UsXG4gICAgb25Db21wbGV0ZTogb25Db21wbGV0ZVBhcmFtXG4gIH0gPSBwYXJhbWV0ZXJzO1xuICBjb25zdCBvbkNvbXBsZXRlID0gdXNlU3RhYmxlQ2FsbGJhY2sob25Db21wbGV0ZVBhcmFtKTtcbiAgY29uc3QgcnVuT25jZUFuaW1hdGlvbnNGaW5pc2ggPSB1c2VBbmltYXRpb25zRmluaXNoZWQocmVmLCBvcGVuLCBiYXRjaCk7XG4gIFJlYWN0LnVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKCFlbmFibGVkKSB7XG4gICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBjb25zdCBhYm9ydENvbnRyb2xsZXIgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gICAgcnVuT25jZUFuaW1hdGlvbnNGaW5pc2gob25Db21wbGV0ZSwgYWJvcnRDb250cm9sbGVyLnNpZ25hbCk7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGFib3J0Q29udHJvbGxlci5hYm9ydCgpO1xuICAgIH07XG4gIH0sIFtlbmFibGVkLCBvcGVuLCBvbkNvbXBsZXRlLCBydW5PbmNlQW5pbWF0aW9uc0ZpbmlzaF0pO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0RE9NIGZyb20gJ3JlYWN0LWRvbSc7XG5pbXBvcnQgeyB1c2VBbmltYXRpb25GcmFtZSB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUFuaW1hdGlvbkZyYW1lJztcbmltcG9ydCB7IHVzZVN0YWJsZUNhbGxiYWNrIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlU3RhYmxlQ2FsbGJhY2snO1xuaW1wb3J0IHsgTk9PUCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL2VtcHR5JztcbmltcG9ydCB7IHJlc29sdmVSZWYgfSBmcm9tIFwiLi4vdXRpbHMvcmVzb2x2ZVJlZi5tanNcIjtcbmltcG9ydCB7IGdldEZpbml0ZUFuaW1hdGlvbnMgfSBmcm9tIFwiLi4vdXRpbHMvZ2V0RmluaXRlQW5pbWF0aW9ucy5tanNcIjtcbmltcG9ydCAqIGFzIFRyYW5zaXRpb25TdGF0dXNEYXRhQXR0cmlidXRlcyBmcm9tIFwiLi9UcmFuc2l0aW9uU3RhdHVzRGF0YUF0dHJpYnV0ZXMubWpzXCI7XG5sZXQgcGVuZGluZ0NhbGxiYWNrcyA9IG51bGw7XG5cbi8qKlxuICogUnVucyB0aGUgY2FsbGJhY2sgaW4gYSBzeW5jaHJvbm91cyBmbHVzaCBiZWZvcmUgdGhlIGJyb3dzZXIgcGFpbnRzLCBzbyB0aGF0IHRoZVxuICogYnJvd3NlciBkb2Vzbid0IHBhaW50IGFuIGludGVybWVkaWF0ZSBmcmFtZTogaHR0cHM6Ly9naXRodWIuY29tL211aS9iYXNlLXVpL2lzc3Vlcy85NzlcbiAqIENhbGxiYWNrcyB0aGF0IGJlY29tZSByZWFkeSB3aXRoaW4gdGhlIHNhbWUgbWljcm90YXNrIGNoZWNrcG9pbnQgKGUuZy4gbXVsdGlwbGUgZWxlbWVudHNcbiAqIHdob3NlIGFuaW1hdGlvbnMgZmluaXNoIHRvZ2V0aGVyKSBhcmUgYmF0Y2hlZCBpbnRvIGEgc2luZ2xlIGNvbW1pdDpcbiAqIGh0dHBzOi8vZ2l0aHViLmNvbS9tdWkvYmFzZS11aS9pc3N1ZXMvNTQ4MVxuICovXG5mdW5jdGlvbiBmbHVzaEJlZm9yZVBhaW50KGZuKSB7XG4gIGlmICghcGVuZGluZ0NhbGxiYWNrcykge1xuICAgIGNvbnN0IGNhbGxiYWNrcyA9IFtdO1xuICAgIHBlbmRpbmdDYWxsYmFja3MgPSBjYWxsYmFja3M7XG4gICAgcXVldWVNaWNyb3Rhc2soKCkgPT4ge1xuICAgICAgcGVuZGluZ0NhbGxiYWNrcyA9IG51bGw7XG4gICAgICBSZWFjdERPTS5mbHVzaFN5bmMoKCkgPT4ge1xuICAgICAgICBmb3IgKGNvbnN0IGNhbGxiYWNrIG9mIGNhbGxiYWNrcykge1xuICAgICAgICAgIGNhbGxiYWNrKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG4gIHBlbmRpbmdDYWxsYmFja3MucHVzaChmbik7XG59XG5cbi8qKlxuICogRXhlY3V0ZXMgYSBmdW5jdGlvbiBvbmNlIGFsbCBhbmltYXRpb25zIGhhdmUgZmluaXNoZWQgb24gdGhlIHByb3ZpZGVkIGVsZW1lbnQuXG4gKiBJZiBhbiBhbmltYXRpb24gaXMgY2FuY2VsZWQsIHdhaXRzIGZvciBhbnkgcmVwbGFjZW1lbnQgYW5pbWF0aW9ucyBiZWZvcmUgZXhlY3V0aW5nLlxuICogQHBhcmFtIGVsZW1lbnRPclJlZiAtIFRoZSBlbGVtZW50IHRvIHdhdGNoIGZvciBhbmltYXRpb25zLlxuICogQHBhcmFtIHdhaXRGb3JTdGFydGluZ1N0eWxlUmVtb3ZlZCAtIFdoZXRoZXIgdG8gd2FpdCBmb3IgW2RhdGEtc3RhcnRpbmctc3R5bGVdIHRvIGJlIHJlbW92ZWQgYmVmb3JlIGNoZWNraW5nIGZvciBhbmltYXRpb25zLlxuICogQHBhcmFtIGJhdGNoIC0gV2hldGhlciBjb21wbGV0aW9ucyByZWFkeSBpbiB0aGUgc2FtZSBtaWNyb3Rhc2sgbWF5IGJlIGNvYWxlc2NlZCBpbnRvIGEgc2luZ2xlXG4gKiBjb21taXQuIEEgYmF0Y2hlZCBjYWxsYmFjayBydW5zIGJlZm9yZSBlYXJsaWVyIGNhbGxiYWNrcycgUmVhY3QgdXBkYXRlcyBoYXZlIGNvbW1pdHRlZCwgc28gb25seVxuICogb3B0IGluIHdoZW4gdGhlIGNhbGxiYWNrIGRvZXNuJ3QgcmVhZCBzdGF0ZSB0aGF0IGFub3RoZXIgY29tcGxldGlvbiBjYW4gY2hhbmdlLlxuICogQHJldHVybnMgQSBmdW5jdGlvbiB0aGF0IHRha2VzIGEgY2FsbGJhY2sgdG8gZXhlY3V0ZSBvbmNlIGFsbCBhbmltYXRpb25zIGhhdmUgZmluaXNoZWQsIGFuZCBhbiBvcHRpb25hbCBBYm9ydFNpZ25hbCB0byBhYm9ydCB0aGUgY2FsbGJhY2tcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUFuaW1hdGlvbnNGaW5pc2hlZChlbGVtZW50T3JSZWYsIHdhaXRGb3JTdGFydGluZ1N0eWxlUmVtb3ZlZCA9IGZhbHNlLCBiYXRjaCA9IGZhbHNlKSB7XG4gIGNvbnN0IGZyYW1lID0gdXNlQW5pbWF0aW9uRnJhbWUoKTtcbiAgcmV0dXJuIHVzZVN0YWJsZUNhbGxiYWNrKChmblRvRXhlY3V0ZSxcbiAgLyoqXG4gICAqIEFuIG9wdGlvbmFsIFtBYm9ydFNpZ25hbF0oaHR0cHM6Ly9kZXZlbG9wZXIubW96aWxsYS5vcmcvZW4tVVMvZG9jcy9XZWIvQVBJL0Fib3J0U2lnbmFsKSB0aGF0XG4gICAqIGNhbiBiZSB1c2VkIHRvIGFib3J0IGBmblRvRXhlY3V0ZWAgYmVmb3JlIGFsbCB0aGUgYW5pbWF0aW9ucyBoYXZlIGZpbmlzaGVkLlxuICAgKiBAZGVmYXVsdCBudWxsXG4gICAqL1xuICBzaWduYWwgPSBudWxsKSA9PiB7XG4gICAgZnJhbWUuY2FuY2VsKCk7XG4gICAgY29uc3QgZWxlbWVudCA9IHJlc29sdmVSZWYoZWxlbWVudE9yUmVmKTtcbiAgICBpZiAoZWxlbWVudCA9PSBudWxsKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHJlc29sdmVkRWxlbWVudCA9IGVsZW1lbnQ7XG4gICAgY29uc3QgZG9uZSA9ICgpID0+IHtcbiAgICAgIGlmICghYmF0Y2gpIHtcbiAgICAgICAgLy8gU3luY2hyb25vdXNseSBmbHVzaCB0aGUgdW5tb3VudGluZyBvZiB0aGUgY29tcG9uZW50IHNvIHRoYXQgdGhlIGJyb3dzZXIgZG9lc24ndFxuICAgICAgICAvLyBwYWludDogaHR0cHM6Ly9naXRodWIuY29tL211aS9iYXNlLXVpL2lzc3Vlcy85NzlcbiAgICAgICAgLy8gRWFjaCBjYWxsYmFjayBnZXRzIGl0cyBvd24gY29tbWl0IHNvIHRoYXQgbGF0ZXIgY29tcGxldGlvbnMgb2JzZXJ2ZSB0aGUgUmVhY3RcbiAgICAgICAgLy8gdXBkYXRlcyBjYXVzZWQgYnkgZWFybGllciBvbmVzLlxuICAgICAgICBSZWFjdERPTS5mbHVzaFN5bmMoZm5Ub0V4ZWN1dGUpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBmbHVzaEJlZm9yZVBhaW50KCgpID0+IHtcbiAgICAgICAgLy8gUmUtY2hlY2sgYXQgZmx1c2ggdGltZTogdGhlIHNpZ25hbCBtYXkgYWJvcnQgYmV0d2VlbiBxdWV1ZWluZyBhbmQgdGhlIGZsdXNoLlxuICAgICAgICBpZiAoIXNpZ25hbD8uYWJvcnRlZCkge1xuICAgICAgICAgIGZuVG9FeGVjdXRlKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH07XG4gICAgaWYgKHR5cGVvZiByZXNvbHZlZEVsZW1lbnQuZ2V0QW5pbWF0aW9ucyAhPT0gJ2Z1bmN0aW9uJyB8fCBnbG9iYWxUaGlzLkJBU0VfVUlfQU5JTUFUSU9OU19ESVNBQkxFRCkge1xuICAgICAgZm5Ub0V4ZWN1dGUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgZnVuY3Rpb24gZXhlYygpIHtcbiAgICAgIC8vIERpc2NhcmQgZnVsZmlsbGVkIEFuaW1hdGlvbiB2YWx1ZXMgc28gdW5maW5pc2hlZCBhbmltYXRpb25zIGNhbm5vdCByZXRhaW4gdGhlaXIgdGFyZ2V0cy5cbiAgICAgIFByb21pc2UuYWxsKGdldEZpbml0ZUFuaW1hdGlvbnMocmVzb2x2ZWRFbGVtZW50KS5tYXAoYW5pbWF0aW9uID0+IGFuaW1hdGlvbi5maW5pc2hlZC50aGVuKE5PT1ApKSkudGhlbigoKSA9PiB7XG4gICAgICAgIGlmICghc2lnbmFsPy5hYm9ydGVkKSB7XG4gICAgICAgICAgZG9uZSgpO1xuICAgICAgICB9XG4gICAgICB9LCAoKSA9PiB7XG4gICAgICAgIGlmIChzaWduYWw/LmFib3J0ZWQpIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgY3VycmVudEFuaW1hdGlvbnMgPSBnZXRGaW5pdGVBbmltYXRpb25zKHJlc29sdmVkRWxlbWVudCk7XG4gICAgICAgIGlmIChjdXJyZW50QW5pbWF0aW9ucy5zb21lKGFuaW1hdGlvbiA9PiBhbmltYXRpb24ucGVuZGluZyB8fCBhbmltYXRpb24ucGxheVN0YXRlICE9PSAnZmluaXNoZWQnKSkge1xuICAgICAgICAgIC8vIFNvbWV0aW1lcyBhbmltYXRpb25zIGNhbiBiZSBhYm9ydGVkIGJlY2F1c2UgYSBwcm9wZXJ0eSB0aGV5IGRlcGVuZCBvbiBjaGFuZ2VzIHdoaWxlIHRoZSBhbmltYXRpb24gcGxheXMuXG4gICAgICAgICAgLy8gSW4gc3VjaCBjYXNlcywgd2UgbmVlZCB0byByZS1jaGVjayBpZiBhbnkgbmV3IGFuaW1hdGlvbnMgaGF2ZSBzdGFydGVkLlxuICAgICAgICAgIGV4ZWMoKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgZG9uZSgpO1xuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICh3YWl0Rm9yU3RhcnRpbmdTdHlsZVJlbW92ZWQpIHtcbiAgICAgIGNvbnN0IHN0YXJ0aW5nU3R5bGVBdHRyaWJ1dGUgPSBUcmFuc2l0aW9uU3RhdHVzRGF0YUF0dHJpYnV0ZXMuc3RhcnRpbmdTdHlsZTtcblxuICAgICAgLy8gSWYgYFtkYXRhLXN0YXJ0aW5nLXN0eWxlXWAgaXNuJ3QgcHJlc2VudCwgZmFsbCBiYWNrIHRvIHdhaXRpbmcgb25lIG1vcmUgZnJhbWVcbiAgICAgIC8vIHRvIGdpdmUgXCJvcGVuXCIgYW5pbWF0aW9ucyBhIGNoYW5jZSB0byBiZSByZWdpc3RlcmVkLlxuICAgICAgaWYgKCFyZXNvbHZlZEVsZW1lbnQuaGFzQXR0cmlidXRlKHN0YXJ0aW5nU3R5bGVBdHRyaWJ1dGUpKSB7XG4gICAgICAgIGZyYW1lLnJlcXVlc3QoZXhlYyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgLy8gV2FpdCBmb3IgYFtkYXRhLXN0YXJ0aW5nLXN0eWxlXWAgdG8gaGF2ZSBiZWVuIHJlbW92ZWQuXG4gICAgICBjb25zdCBhdHRyaWJ1dGVPYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKCgpID0+IHtcbiAgICAgICAgaWYgKCFyZXNvbHZlZEVsZW1lbnQuaGFzQXR0cmlidXRlKHN0YXJ0aW5nU3R5bGVBdHRyaWJ1dGUpKSB7XG4gICAgICAgICAgYXR0cmlidXRlT2JzZXJ2ZXIuZGlzY29ubmVjdCgpO1xuICAgICAgICAgIGV4ZWMoKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBhdHRyaWJ1dGVPYnNlcnZlci5vYnNlcnZlKHJlc29sdmVkRWxlbWVudCwge1xuICAgICAgICBhdHRyaWJ1dGVzOiB0cnVlLFxuICAgICAgICBhdHRyaWJ1dGVGaWx0ZXI6IFtzdGFydGluZ1N0eWxlQXR0cmlidXRlXVxuICAgICAgfSk7XG4gICAgICBzaWduYWw/LmFkZEV2ZW50TGlzdGVuZXIoJ2Fib3J0JywgKCkgPT4gYXR0cmlidXRlT2JzZXJ2ZXIuZGlzY29ubmVjdCgpLCB7XG4gICAgICAgIG9uY2U6IHRydWVcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBmcmFtZS5yZXF1ZXN0KGV4ZWMpO1xuICB9KTtcbn0iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgeyB1c2VSZWZXaXRoSW5pdCB9IGZyb20gXCIuL3VzZVJlZldpdGhJbml0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlT25Nb3VudCB9IGZyb20gXCIuL3VzZU9uTW91bnQubWpzXCI7XG4vKiogVW5saWtlIGBzZXRUaW1lb3V0YCwgckFGIGRvZXNuJ3QgZ3VhcmFudGVlIGEgcG9zaXRpdmUgaW50ZWdlciByZXR1cm4gdmFsdWUsIHNvIHdlIGNhbid0IGhhdmVcbiAqIGEgbW9ub21vcnBoaWMgYHVpbnRgIHR5cGUgd2l0aCBgMGAgbWVhbmluZyBlbXB0eS5cbiAqIFNlZSB3YXJuaW5nIG5vdGUgYXQ6XG4gKiBodHRwczovL2RldmVsb3Blci5tb3ppbGxhLm9yZy9lbi1VUy9kb2NzL1dlYi9BUEkvV2luZG93L3JlcXVlc3RBbmltYXRpb25GcmFtZSNyZXR1cm5fdmFsdWUgKi9cbmNvbnN0IEVNUFRZID0gbnVsbDtcbmxldCBMQVNUX1JBRiA9IGdsb2JhbFRoaXMucmVxdWVzdEFuaW1hdGlvbkZyYW1lO1xuY2xhc3MgU2NoZWR1bGVyIHtcbiAgLyogVGhpcyBpbXBsZW1lbnRhdGlvbiB1c2VzIGFuIGFycmF5IGFzIGEgYmFja2luZyBkYXRhLXN0cnVjdHVyZSBmb3IgZnJhbWUgY2FsbGJhY2tzLlxuICAgKiBJdCBhbGxvd3MgYE8oMSlgIGNhbGxiYWNrIGNhbmNlbGxpbmcgYnkgaW5zZXJ0aW5nIGEgYG51bGxgIGluIHRoZSBhcnJheSwgdGhvdWdoIGl0XG4gICAqIG5ldmVyIGNhbGxzIHRoZSBuYXRpdmUgYGNhbmNlbEFuaW1hdGlvbkZyYW1lYCBpZiB0aGVyZSBhcmUgbm8gZnJhbWVzIGxlZnQuIFRoaXMgY2FuXG4gICAqIGJlIG11Y2ggbW9yZSBlZmZpY2llbnQgaWYgdGhlcmUgaXMgYSBjYWxsIHBhdHRlcm4gdGhhdCBhbHRlcm5zIGFzXG4gICAqIFwicmVxdWVzdC1jYW5jZWwtcmVxdWVzdC1jYW5jZWwtXHUyMDI2XCIuXG4gICAqIEJ1dCBpbiB0aGUgY2FzZSBvZiBcInJlcXVlc3QtcmVxdWVzdC1cdTIwMjYtY2FuY2VsLWNhbmNlbC1cdTIwMjZcIiwgaXQgbGVhdmVzIHRoZSBmaW5hbCBhbmltYXRpb25cbiAgICogZnJhbWUgdG8gcnVuIGFueXdheS4gV2UgdHVybiB0aGF0IGZyYW1lIGludG8gYSBgTygxKWAgbm8tb3AgdmlhIGBjYWxsYmFja3NDb3VudGAuICovXG5cbiAgY2FsbGJhY2tzID0gW107XG4gIGNhbGxiYWNrc0NvdW50ID0gMDtcbiAgbmV4dElkID0gMTtcbiAgc3RhcnRJZCA9IDE7XG4gIGlzU2NoZWR1bGVkID0gZmFsc2U7XG4gIHRpY2sgPSB0aW1lc3RhbXAgPT4ge1xuICAgIHRoaXMuaXNTY2hlZHVsZWQgPSBmYWxzZTtcbiAgICBjb25zdCBjdXJyZW50Q2FsbGJhY2tzID0gdGhpcy5jYWxsYmFja3M7XG4gICAgY29uc3QgY3VycmVudENhbGxiYWNrc0NvdW50ID0gdGhpcy5jYWxsYmFja3NDb3VudDtcblxuICAgIC8vIFVwZGF0ZSB0aGVzZSBiZWZvcmUgaXRlcmF0aW5nLCBjYWxsYmFja3MgY291bGQgY2FsbCBgcmVxdWVzdEFuaW1hdGlvbkZyYW1lYCBhZ2Fpbi5cbiAgICB0aGlzLmNhbGxiYWNrcyA9IFtdO1xuICAgIHRoaXMuY2FsbGJhY2tzQ291bnQgPSAwO1xuICAgIHRoaXMuc3RhcnRJZCA9IHRoaXMubmV4dElkO1xuICAgIGlmIChjdXJyZW50Q2FsbGJhY2tzQ291bnQgPiAwKSB7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGN1cnJlbnRDYWxsYmFja3MubGVuZ3RoOyBpICs9IDEpIHtcbiAgICAgICAgY3VycmVudENhbGxiYWNrc1tpXT8uKHRpbWVzdGFtcCk7XG4gICAgICB9XG4gICAgfVxuICB9O1xuICByZXF1ZXN0KGZuKSB7XG4gICAgY29uc3QgaWQgPSB0aGlzLm5leHRJZDtcbiAgICB0aGlzLm5leHRJZCArPSAxO1xuICAgIHRoaXMuY2FsbGJhY2tzLnB1c2goZm4pO1xuICAgIHRoaXMuY2FsbGJhY2tzQ291bnQgKz0gMTtcblxuICAgIC8qIEluIGEgdGVzdCBlbnZpcm9ubWVudCB3aXRoIGZha2UgdGltZXJzLCBhIGZha2UgYHJlcXVlc3RBbmltYXRpb25GcmFtZWAgY2FuIGJlIGNhbGxlZFxuICAgICAqIGJ1dCB0aGVyZSdzIG5vIGd1YXJhbnRlZSB0aGF0IHRoZSBhbmltYXRpb24gZnJhbWUgd2lsbCBhY3R1YWxseSBydW4gYmVmb3JlIHRoZSBmYWtlXG4gICAgICogdGltZXJzIGFyZSB0ZWFyZWQsIHdoaWNoIGxlYXZlcyBgaXNTY2hlZHVsZWRgIHNldCwgYnV0IHdvbid0IHJ1biBvdXIgYHRpY2soKWAuICovXG4gICAgY29uc3QgZGlkUkFGQ2hhbmdlID0gcHJvY2Vzcy5lbnYuTk9ERV9FTlYgIT09ICdwcm9kdWN0aW9uJyAmJiBMQVNUX1JBRiAhPT0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lICYmIChMQVNUX1JBRiA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSwgdHJ1ZSk7XG4gICAgaWYgKCF0aGlzLmlzU2NoZWR1bGVkIHx8IGRpZFJBRkNoYW5nZSkge1xuICAgICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRoaXMudGljayk7XG4gICAgICB0aGlzLmlzU2NoZWR1bGVkID0gdHJ1ZTtcbiAgICB9XG4gICAgcmV0dXJuIGlkO1xuICB9XG4gIGNhbmNlbChpZCkge1xuICAgIGNvbnN0IGluZGV4ID0gaWQgLSB0aGlzLnN0YXJ0SWQ7XG4gICAgaWYgKGluZGV4IDwgMCB8fCBpbmRleCA+PSB0aGlzLmNhbGxiYWNrcy5sZW5ndGgpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuY2FsbGJhY2tzW2luZGV4XSA9PT0gbnVsbCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmNhbGxiYWNrc1tpbmRleF0gPSBudWxsO1xuICAgIHRoaXMuY2FsbGJhY2tzQ291bnQgLT0gMTtcbiAgfVxufVxubGV0IHNjaGVkdWxlciA9IG5ldyBTY2hlZHVsZXIoKTtcblxuLyoqXG4gKiBSZXBsYWNlcyB0aGUgc2hhcmVkIHNjaGVkdWxlciBhbmQgZHJvcHMgYWxsIHBlbmRpbmcgYW5pbWF0aW9uIGZyYW1lIGNhbGxiYWNrcy5cbiAqXG4gKiBGb3IgdGVzdCBlbnZpcm9ubWVudHMgb25seS4gVGhlIHNjaGVkdWxlciBpcyBwcm9jZXNzLWdsb2JhbCwgc28gYSBjYWxsYmFjayBzY2hlZHVsZWQgaW4gb25lIHRlc3RcbiAqIGJ1dCBuZXZlciBydW4gKGUuZy4gcmVxdWVzdGVkIHVuZGVyIGZha2UgdGltZXJzIHRoYXQgd2VyZSB0b3JuIGRvd24gYmVmb3JlIHRoZSBmcmFtZSBmaXJlZCkgd291bGRcbiAqIG90aGVyd2lzZSBzdXJ2aXZlIGludG8gYSBsYXRlciB0ZXN0IGFuZCBydW4gdGhlcmUgYWdhaW5zdCBzdGFsZSBzdGF0ZS4gQ2FsbCBiZXR3ZWVuIHRlc3RzIHRvIGRyb3BcbiAqIHN1Y2ggbGVmdG92ZXJzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVzZXRBbmltYXRpb25GcmFtZVNjaGVkdWxlcigpIHtcbiAgY29uc3QgcHJldmlvdXMgPSBzY2hlZHVsZXI7XG4gIHNjaGVkdWxlciA9IG5ldyBTY2hlZHVsZXIoKTtcbiAgLy8gQ29udGludWUgdGhlIGlkIHNlcXVlbmNlIHNvIGBjYW5jZWwoKWAgY2FsbHMgZnJvbSBgQW5pbWF0aW9uRnJhbWVgIGluc3RhbmNlcyBjcmVhdGVkIGJlZm9yZSB0aGVcbiAgLy8gcmVzZXQgY2Fubm90IGNhbmNlbCBjYWxsYmFja3Mgc2NoZWR1bGVkIGFmdGVyIGl0LlxuICBzY2hlZHVsZXIubmV4dElkID0gcHJldmlvdXMubmV4dElkO1xuICBzY2hlZHVsZXIuc3RhcnRJZCA9IHByZXZpb3VzLm5leHRJZDtcbiAgLy8gQSBmcmFtZSByZXF1ZXN0ZWQgYmVmb3JlIHRoZSByZXNldCBtYXkgc3RpbGwgYmUgcGVuZGluZyBhbmQgaG9sZHMgdGhlIHByZXZpb3VzIHNjaGVkdWxlcidzXG4gIC8vIGB0aWNrYDsgZW1wdHkgaXRzIHF1ZXVlIGluIHBsYWNlIHNvIHRoYXQgZnJhbWUgcnVucyBub3RoaW5nIHdoZW4gaXQgZXZlbnR1YWxseSBmaXJlcy5cbiAgcHJldmlvdXMuY2FsbGJhY2tzID0gW107XG4gIHByZXZpb3VzLmNhbGxiYWNrc0NvdW50ID0gMDtcbn1cbmV4cG9ydCBjbGFzcyBBbmltYXRpb25GcmFtZSB7XG4gIHN0YXRpYyBjcmVhdGUoKSB7XG4gICAgcmV0dXJuIG5ldyBBbmltYXRpb25GcmFtZSgpO1xuICB9XG4gIHN0YXRpYyByZXF1ZXN0KGZuKSB7XG4gICAgcmV0dXJuIHNjaGVkdWxlci5yZXF1ZXN0KGZuKTtcbiAgfVxuICBzdGF0aWMgY2FuY2VsKGlkKSB7XG4gICAgcmV0dXJuIHNjaGVkdWxlci5jYW5jZWwoaWQpO1xuICB9XG4gIGN1cnJlbnRJZCA9IEVNUFRZO1xuXG4gIC8qKlxuICAgKiBFeGVjdXRlcyBgZm5gIGFmdGVyIGBkZWxheWAsIGNsZWFyaW5nIGFueSBwcmV2aW91c2x5IHNjaGVkdWxlZCBjYWxsLlxuICAgKi9cbiAgcmVxdWVzdChmbikge1xuICAgIHRoaXMuY2FuY2VsKCk7XG4gICAgdGhpcy5jdXJyZW50SWQgPSBzY2hlZHVsZXIucmVxdWVzdCgoKSA9PiB7XG4gICAgICB0aGlzLmN1cnJlbnRJZCA9IEVNUFRZO1xuICAgICAgZm4oKTtcbiAgICB9KTtcbiAgfVxuICBjYW5jZWwgPSAoKSA9PiB7XG4gICAgaWYgKHRoaXMuY3VycmVudElkICE9PSBFTVBUWSkge1xuICAgICAgc2NoZWR1bGVyLmNhbmNlbCh0aGlzLmN1cnJlbnRJZCk7XG4gICAgICB0aGlzLmN1cnJlbnRJZCA9IEVNUFRZO1xuICAgIH1cbiAgfTtcbiAgZGlzcG9zZUVmZmVjdCA9ICgpID0+IHtcbiAgICByZXR1cm4gdGhpcy5jYW5jZWw7XG4gIH07XG59XG5cbi8qKlxuICogQSBgcmVxdWVzdEFuaW1hdGlvbkZyYW1lYCB3aXRoIGF1dG9tYXRpYyBjbGVhbnVwIGFuZCBndWFyZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUFuaW1hdGlvbkZyYW1lKCkge1xuICBjb25zdCB0aW1lb3V0ID0gdXNlUmVmV2l0aEluaXQoQW5pbWF0aW9uRnJhbWUuY3JlYXRlKS5jdXJyZW50O1xuICB1c2VPbk1vdW50KHRpbWVvdXQuZGlzcG9zZUVmZmVjdCk7XG4gIHJldHVybiB0aW1lb3V0O1xufSIsICIvKipcbiAqIElmIHRoZSBwcm92aWRlZCBhcmd1bWVudCBpcyBhIHJlZiBvYmplY3QsIHJldHVybnMgaXRzIGBjdXJyZW50YCB2YWx1ZS5cbiAqIE90aGVyd2lzZSwgcmV0dXJucyB0aGUgYXJndW1lbnQgaXRzZWxmLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVzb2x2ZVJlZihtYXliZVJlZikge1xuICBpZiAobWF5YmVSZWYgPT0gbnVsbCkge1xuICAgIHJldHVybiBtYXliZVJlZjtcbiAgfVxuICByZXR1cm4gJ2N1cnJlbnQnIGluIG1heWJlUmVmID8gbWF5YmVSZWYuY3VycmVudCA6IG1heWJlUmVmO1xufSIsICIvKipcbiAqIEV4Y2x1ZGVzIGluZmluaXRlIGFuaW1hdGlvbnMsIHdob3NlIGZpbmlzaGVkIHByb21pc2VzIG5ldmVyIHJlc29sdmUgd2hpbGUgdGhleSBydW4uXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRGaW5pdGVBbmltYXRpb25zKGVsZW1lbnQsIG9wdGlvbnMpIHtcbiAgcmV0dXJuIGVsZW1lbnQuZ2V0QW5pbWF0aW9ucyhvcHRpb25zKS5maWx0ZXIoYW5pbWF0aW9uID0+IHtcbiAgICBjb25zdCB0aW1pbmcgPSBhbmltYXRpb24uZWZmZWN0Py5nZXRUaW1pbmcoKTtcbiAgICByZXR1cm4gdGltaW5nPy5kdXJhdGlvbiAhPT0gSW5maW5pdHkgJiYgdGltaW5nPy5pdGVyYXRpb25zICE9PSBJbmZpbml0eTtcbiAgfSk7XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlSXNvTGF5b3V0RWZmZWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0JztcbmltcG9ydCB7IEFuaW1hdGlvbkZyYW1lIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlQW5pbWF0aW9uRnJhbWUnO1xuLyoqXG4gKiBQcm92aWRlcyBhIHN0YXR1cyBzdHJpbmcgZm9yIENTUyBhbmltYXRpb25zLlxuICogQHBhcmFtIG9wZW4gLSBhIGJvb2xlYW4gdGhhdCBkZXRlcm1pbmVzIGlmIHRoZSBlbGVtZW50IGlzIG9wZW4uXG4gKiBAcGFyYW0gZW5hYmxlSWRsZVN0YXRlIC0gYSBib29sZWFuIHRoYXQgZW5hYmxlcyB0aGUgYCdpZGxlJ2Agc3RhdGUgYmV0d2VlbiBgJ3N0YXJ0aW5nJ2AgYW5kIGAnZW5kaW5nJ2BcbiAqIEBwYXJhbSBkZWZlckVuZGluZ1N0YXRlIC0gYSBib29sZWFuIHRoYXQgZGVsYXlzIHRoZSBgJ2VuZGluZydgIHN0YXRlIGJ5IGEgZnJhbWVcbiAqIEBwYXJhbSBhbmltYXRlSW5pdGlhbE9wZW4gLSBhIGJvb2xlYW4gdGhhdCBtYWtlcyBhbiBlbGVtZW50IHdoaWNoIG1vdW50cyBhbHJlYWR5IG9wZW4gc3RpbGwgZ29cbiAqICAgdGhyb3VnaCBgJ3N0YXJ0aW5nJ2AuIE9mZiBieSBkZWZhdWx0IHNvIGNvbnRlbnQgdGhhdCB3YXMgb3BlbiBvbiB0aGUgZmlyc3QgcmVuZGVyIChhXG4gKiAgIGBkZWZhdWx0T3BlbmAgcG9wdXAgb24gcGFnZSBsb2FkLCBTU1InZCBtYXJrdXApIGRvZXNuJ3QgYW5pbWF0ZSBpbi5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZVRyYW5zaXRpb25TdGF0dXMob3BlbiwgZW5hYmxlSWRsZVN0YXRlID0gZmFsc2UsIGRlZmVyRW5kaW5nU3RhdGUgPSBmYWxzZSwgYW5pbWF0ZUluaXRpYWxPcGVuID0gZmFsc2UpIHtcbiAgY29uc3QgW3RyYW5zaXRpb25TdGF0dXMsIHNldFRyYW5zaXRpb25TdGF0dXNdID0gUmVhY3QudXNlU3RhdGUob3BlbiAmJiBlbmFibGVJZGxlU3RhdGUgPyAnaWRsZScgOiB1bmRlZmluZWQpO1xuICAvLyBTdGFydGluZyBhdCBgZmFsc2VgIHdoaWxlIG9wZW4gbGV0cyB0aGUgYG9wZW4gJiYgIW1vdW50ZWRgIGJyYW5jaCBiZWxvdyBydW4gb24gdGhlIGZpcnN0XG4gIC8vIHJlbmRlciwgd2hpY2ggaXMgd2hhdCBwcm9kdWNlcyB0aGUgYCdzdGFydGluZydgIHBoYXNlLiBSZWFjdCByZS1yZW5kZXJzIGJlZm9yZSBjb21taXR0aW5nLCBzb1xuICAvLyB0aGUgZWxlbWVudCBpcyBzdGlsbCBtb3VudGVkIGluIHRoZSBzYW1lIHBhc3MuXG4gIGNvbnN0IFttb3VudGVkLCBzZXRNb3VudGVkXSA9IFJlYWN0LnVzZVN0YXRlKG9wZW4gJiYgIWFuaW1hdGVJbml0aWFsT3Blbik7XG4gIGlmIChvcGVuICYmICFtb3VudGVkKSB7XG4gICAgc2V0TW91bnRlZCh0cnVlKTtcbiAgICBzZXRUcmFuc2l0aW9uU3RhdHVzKCdzdGFydGluZycpO1xuICB9XG4gIGlmICghb3BlbiAmJiBtb3VudGVkICYmIHRyYW5zaXRpb25TdGF0dXMgIT09ICdlbmRpbmcnICYmICFkZWZlckVuZGluZ1N0YXRlKSB7XG4gICAgc2V0VHJhbnNpdGlvblN0YXR1cygnZW5kaW5nJyk7XG4gIH1cbiAgaWYgKCFvcGVuICYmICFtb3VudGVkICYmIHRyYW5zaXRpb25TdGF0dXMgPT09ICdlbmRpbmcnKSB7XG4gICAgc2V0VHJhbnNpdGlvblN0YXR1cyh1bmRlZmluZWQpO1xuICB9XG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKCFvcGVuICYmIG1vdW50ZWQgJiYgdHJhbnNpdGlvblN0YXR1cyAhPT0gJ2VuZGluZycgJiYgZGVmZXJFbmRpbmdTdGF0ZSkge1xuICAgICAgY29uc3QgZnJhbWUgPSBBbmltYXRpb25GcmFtZS5yZXF1ZXN0KCgpID0+IHtcbiAgICAgICAgc2V0VHJhbnNpdGlvblN0YXR1cygnZW5kaW5nJyk7XG4gICAgICB9KTtcbiAgICAgIHJldHVybiAoKSA9PiB7XG4gICAgICAgIEFuaW1hdGlvbkZyYW1lLmNhbmNlbChmcmFtZSk7XG4gICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gdW5kZWZpbmVkO1xuICB9LCBbb3BlbiwgbW91bnRlZCwgdHJhbnNpdGlvblN0YXR1cywgZGVmZXJFbmRpbmdTdGF0ZV0pO1xuICB1c2VJc29MYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIC8vIE5vdGhpbmcgdG8gY2xlYXIgd2hlbiB0aGUgZWxlbWVudCBtb3VudGVkIG9wZW4gb3IgcmVvcGVuZWQgYWZ0ZXIgaXRzIGV4aXQgc2V0dGxlZC5cbiAgICBpZiAoIW9wZW4gfHwgZW5hYmxlSWRsZVN0YXRlIHx8IHRyYW5zaXRpb25TdGF0dXMgPT09IHVuZGVmaW5lZCkge1xuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG4gICAgY29uc3QgZnJhbWUgPSBBbmltYXRpb25GcmFtZS5yZXF1ZXN0KCgpID0+IHtcbiAgICAgIC8vIEF2b2lkIGBmbHVzaFN5bmNgIGhlcmUgZHVlIHRvIEZpcmVmb3guXG4gICAgICAvLyBTZWUgaHR0cHM6Ly9naXRodWIuY29tL211aS9iYXNlLXVpL3B1bGwvMzQyNFxuICAgICAgc2V0VHJhbnNpdGlvblN0YXR1cyh1bmRlZmluZWQpO1xuICAgIH0pO1xuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBBbmltYXRpb25GcmFtZS5jYW5jZWwoZnJhbWUpO1xuICAgIH07XG4gIH0sIFtlbmFibGVJZGxlU3RhdGUsIG9wZW4sIHRyYW5zaXRpb25TdGF0dXNdKTtcbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBpZiAoIW9wZW4gfHwgIWVuYWJsZUlkbGVTdGF0ZSkge1xuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG4gICAgaWYgKG9wZW4gJiYgbW91bnRlZCAmJiB0cmFuc2l0aW9uU3RhdHVzICE9PSAnaWRsZScpIHtcbiAgICAgIHNldFRyYW5zaXRpb25TdGF0dXMoJ3N0YXJ0aW5nJyk7XG4gICAgfVxuICAgIGNvbnN0IGZyYW1lID0gQW5pbWF0aW9uRnJhbWUucmVxdWVzdCgoKSA9PiB7XG4gICAgICBzZXRUcmFuc2l0aW9uU3RhdHVzKCdpZGxlJyk7XG4gICAgfSk7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIEFuaW1hdGlvbkZyYW1lLmNhbmNlbChmcmFtZSk7XG4gICAgfTtcbiAgfSwgW2VuYWJsZUlkbGVTdGF0ZSwgb3BlbiwgbW91bnRlZCwgdHJhbnNpdGlvblN0YXR1c10pO1xuICByZXR1cm4ge1xuICAgIG1vdW50ZWQsXG4gICAgc2V0TW91bnRlZCxcbiAgICB0cmFuc2l0aW9uU3RhdHVzXG4gIH07XG59IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlSXNvTGF5b3V0RWZmZWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0JztcbmltcG9ydCB7IHVzZUZpZWxkUm9vdENvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLXJvb3QtY29udGV4dC9GaWVsZFJvb3RDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlTGFiZWxhYmxlQ29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL0xhYmVsYWJsZUNvbnRleHQubWpzXCI7XG5pbXBvcnQgeyBmaWVsZFZhbGlkaXR5TWFwcGluZyB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtY29uc3RhbnRzL2NvbnN0YW50cy5tanNcIjtcbmltcG9ydCB7IHVzZUJhc2VVaUlkIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy91c2VCYXNlVWlJZC5tanNcIjtcbmltcG9ydCB7IHVzZVJlbmRlckVsZW1lbnQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL3VzZVJlbmRlckVsZW1lbnQubWpzXCI7XG5pbXBvcnQgeyB1c2VGaWVsZEl0ZW1Db250ZXh0IH0gZnJvbSBcIi4uL2l0ZW0vRmllbGRJdGVtQ29udGV4dC5tanNcIjtcblxuLyoqXG4gKiBBIHBhcmFncmFwaCB3aXRoIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gYWJvdXQgdGhlIGZpZWxkLlxuICogUmVuZGVycyBhIGA8cD5gIGVsZW1lbnQuXG4gKlxuICogRG9jdW1lbnRhdGlvbjogW0Jhc2UgVUkgRmllbGRdKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9maWVsZClcbiAqL1xuZXhwb3J0IGNvbnN0IEZpZWxkRGVzY3JpcHRpb24gPSAvKiNfX1BVUkVfXyovUmVhY3QuZm9yd2FyZFJlZihmdW5jdGlvbiBGaWVsZERlc2NyaXB0aW9uKGNvbXBvbmVudFByb3BzLCBmb3J3YXJkZWRSZWYpIHtcbiAgY29uc3Qge1xuICAgIHJlbmRlcixcbiAgICBpZDogaWRQcm9wLFxuICAgIGNsYXNzTmFtZSxcbiAgICBzdHlsZSxcbiAgICAuLi5lbGVtZW50UHJvcHNcbiAgfSA9IGNvbXBvbmVudFByb3BzO1xuICBjb25zdCBpZCA9IHVzZUJhc2VVaUlkKGlkUHJvcCk7XG4gIGNvbnN0IGZpZWxkUm9vdENvbnRleHQgPSB1c2VGaWVsZFJvb3RDb250ZXh0KGZhbHNlKTtcbiAgY29uc3QgZmllbGRJdGVtQ29udGV4dCA9IHVzZUZpZWxkSXRlbUNvbnRleHQoKTtcbiAgY29uc3Qge1xuICAgIHNldE1lc3NhZ2VJZHNcbiAgfSA9IHVzZUxhYmVsYWJsZUNvbnRleHQoKTtcbiAgY29uc3Qgc3RhdGUgPSB7XG4gICAgLi4uZmllbGRSb290Q29udGV4dC5zdGF0ZSxcbiAgICBkaXNhYmxlZDogZmllbGRSb290Q29udGV4dC5kaXNhYmxlZCB8fCBmaWVsZEl0ZW1Db250ZXh0LmRpc2FibGVkXG4gIH07XG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKCFpZCkge1xuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICB9XG4gICAgc2V0TWVzc2FnZUlkcyh2ID0+IHYuY29uY2F0KGlkKSk7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIHNldE1lc3NhZ2VJZHModiA9PiB2LmZpbHRlcihpdGVtID0+IGl0ZW0gIT09IGlkKSk7XG4gICAgfTtcbiAgfSwgW2lkLCBzZXRNZXNzYWdlSWRzXSk7XG4gIGNvbnN0IGVsZW1lbnQgPSB1c2VSZW5kZXJFbGVtZW50KCdwJywgY29tcG9uZW50UHJvcHMsIHtcbiAgICByZWY6IGZvcndhcmRlZFJlZixcbiAgICBzdGF0ZSxcbiAgICBwcm9wczogW3tcbiAgICAgIGlkXG4gICAgfSwgZWxlbWVudFByb3BzXSxcbiAgICBzdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nOiBmaWVsZFZhbGlkaXR5TWFwcGluZ1xuICB9KTtcbiAgcmV0dXJuIGVsZW1lbnQ7XG59KTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIEZpZWxkRGVzY3JpcHRpb24uZGlzcGxheU5hbWUgPSBcIkZpZWxkRGVzY3JpcHRpb25cIjsiLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyB1c2VJc29MYXlvdXRFZmZlY3QgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VJc29MYXlvdXRFZmZlY3QnO1xuaW1wb3J0IHsgdXNlU3RhYmxlQ2FsbGJhY2sgfSBmcm9tICdAYmFzZS11aS91dGlscy91c2VTdGFibGVDYWxsYmFjayc7XG5pbXBvcnQgeyB1c2VUaW1lb3V0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlVGltZW91dCc7XG5pbXBvcnQgeyB1c2VGaWVsZFJvb3RDb250ZXh0IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1yb290LWNvbnRleHQvRmllbGRSb290Q29udGV4dC5tanNcIjtcbmltcG9ydCB7IHVzZVNldEZpZWxkRm9jdXNlZCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtcm9vdC1jb250ZXh0L3VzZVNldEZpZWxkRm9jdXNlZC5tanNcIjtcbmltcG9ydCB7IHVzZVJlZ2lzdGVyRmllbGRDb250cm9sIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1yZWdpc3Rlci1jb250cm9sL3VzZVJlZ2lzdGVyRmllbGRDb250cm9sLm1qc1wiO1xuaW1wb3J0IHsgdXNlRm9ybUNvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2Zvcm0tY29udGV4dC9Gb3JtQ29udGV4dC5tanNcIjtcbmltcG9ydCB7IHVzZUxhYmVsYWJsZUNvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci9MYWJlbGFibGVDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgdXNlTGFiZWxhYmxlSWQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2xhYmVsYWJsZS1wcm92aWRlci91c2VMYWJlbGFibGVJZC5tanNcIjtcbmltcG9ydCB7IGZpZWxkVmFsaWRpdHlNYXBwaW5nIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9maWVsZC1jb25zdGFudHMvY29uc3RhbnRzLm1qc1wiO1xuaW1wb3J0IHsgdXNlUmVuZGVyRWxlbWVudCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvdXNlUmVuZGVyRWxlbWVudC5tanNcIjtcbmltcG9ydCB7IHVzZVZhbHVlQ2hhbmdlZCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvdXNlVmFsdWVDaGFuZ2VkLm1qc1wiO1xuaW1wb3J0IHsgY3JlYXRlQ2hhbmdlRXZlbnREZXRhaWxzIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9jcmVhdGVCYXNlVUlFdmVudERldGFpbHMubWpzXCI7XG5pbXBvcnQgeyBSRUFTT05TIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy9yZWFzb25zLm1qc1wiO1xuLyoqXG4gKiBUaGUgZm9ybSBjb250cm9sIHRvIGxhYmVsIGFuZCB2YWxpZGF0ZS5cbiAqIFJlbmRlcnMgYW4gYDxpbnB1dD5gIGVsZW1lbnQuXG4gKlxuICogWW91IGNhbiBvbWl0IHRoaXMgcGFydCBhbmQgdXNlIGFueSBCYXNlIFVJIGlucHV0IGNvbXBvbmVudCBpbnN0ZWFkLiBGb3IgZXhhbXBsZSxcbiAqIFtJbnB1dF0oaHR0cHM6Ly9iYXNlLXVpLmNvbS9yZWFjdC9jb21wb25lbnRzL2lucHV0KSwgW0NoZWNrYm94XShodHRwczovL2Jhc2UtdWkuY29tL3JlYWN0L2NvbXBvbmVudHMvY2hlY2tib3gpLFxuICogb3IgW1NlbGVjdF0oaHR0cHM6Ly9iYXNlLXVpLmNvbS9yZWFjdC9jb21wb25lbnRzL3NlbGVjdCksIGFtb25nIG90aGVycywgd2lsbCB3b3JrIHdpdGggRmllbGQgb3V0IG9mIHRoZSBib3guXG4gKlxuICogRG9jdW1lbnRhdGlvbjogW0Jhc2UgVUkgRmllbGRdKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9maWVsZClcbiAqL1xuZXhwb3J0IGNvbnN0IEZpZWxkQ29udHJvbCA9IC8qI19fUFVSRV9fKi9SZWFjdC5mb3J3YXJkUmVmKGZ1bmN0aW9uIEZpZWxkQ29udHJvbChjb21wb25lbnRQcm9wcywgZm9yd2FyZGVkUmVmKSB7XG4gIGNvbnN0IHtcbiAgICByZW5kZXIsXG4gICAgY2xhc3NOYW1lLFxuICAgIGlkOiBpZFByb3AsXG4gICAgbmFtZTogbmFtZVByb3AsXG4gICAgdmFsdWUsXG4gICAgZGlzYWJsZWQ6IGRpc2FibGVkUHJvcCA9IGZhbHNlLFxuICAgIG9uVmFsdWVDaGFuZ2UsXG4gICAgZGVmYXVsdFZhbHVlLFxuICAgIGF1dG9Gb2N1cyA9IGZhbHNlLFxuICAgIHN0eWxlLFxuICAgIC4uLmVsZW1lbnRQcm9wc1xuICB9ID0gY29tcG9uZW50UHJvcHM7XG4gIGNvbnN0IHtcbiAgICBzdGF0ZTogZmllbGRTdGF0ZSxcbiAgICBuYW1lOiBmaWVsZE5hbWUsXG4gICAgZGlzYWJsZWQ6IGZpZWxkRGlzYWJsZWQsXG4gICAgc2V0VG91Y2hlZCxcbiAgICBzZXREaXJ0eSxcbiAgICB2YWxpZGl0eURhdGEsXG4gICAgc2V0RmlsbGVkLFxuICAgIHZhbGlkYXRpb25Nb2RlLFxuICAgIHZhbGlkYXRpb25cbiAgfSA9IHVzZUZpZWxkUm9vdENvbnRleHQoKTtcbiAgY29uc3Qge1xuICAgIGNsZWFyRXJyb3JzLFxuICAgIGVsZW1lbnRSZWY6IGZvcm1FbGVtZW50UmVmLFxuICAgIHN1Ym1pdENvdW50UmVmXG4gIH0gPSB1c2VGb3JtQ29udGV4dCgpO1xuICBjb25zdCBkaXNhYmxlZCA9IGZpZWxkRGlzYWJsZWQgfHwgZGlzYWJsZWRQcm9wO1xuICBjb25zdCBuYW1lID0gZmllbGROYW1lID8/IG5hbWVQcm9wO1xuICBjb25zdCBzdGF0ZSA9IHtcbiAgICAuLi5maWVsZFN0YXRlLFxuICAgIGRpc2FibGVkXG4gIH07XG4gIGNvbnN0IHtcbiAgICBsYWJlbElkXG4gIH0gPSB1c2VMYWJlbGFibGVDb250ZXh0KCk7XG4gIGNvbnN0IGlkID0gdXNlTGFiZWxhYmxlSWQoe1xuICAgIGlkOiBpZFByb3BcbiAgfSk7XG4gIGNvbnN0IGlzQ29udHJvbGxlZCA9IHZhbHVlICE9PSB1bmRlZmluZWQ7XG4gIC8vIFRoZSBET00gdmFsdWUgaXMgYWx3YXlzIGEgc3RyaW5nLCBzbyBkaXJ0eSBjb21wYXJpc29ucyBtdXN0IHNlcmlhbGl6ZSB0aGUgY29udHJvbGxlZCB2YWx1ZS5cbiAgY29uc3Qgc2VyaWFsaXplZFZhbHVlID0gdmFsdWUgPT0gbnVsbCA/IHVuZGVmaW5lZCA6IFN0cmluZyh2YWx1ZSk7XG4gIGNvbnN0IGdldFZhbHVlRnJvbUlucHV0ID0gdXNlU3RhYmxlQ2FsbGJhY2soKCkgPT4gdmFsaWRhdGlvbi5pbnB1dFJlZi5jdXJyZW50Py52YWx1ZSk7XG4gIHVzZVJlZ2lzdGVyRmllbGRDb250cm9sKHZhbGlkYXRpb24uaW5wdXRSZWYsIGlkLCBzZXJpYWxpemVkVmFsdWUsIGdldFZhbHVlRnJvbUlucHV0LCAhZGlzYWJsZWQsIG5hbWVQcm9wKTtcbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBjdXJyZW50VmFsdWUgPSBzZXJpYWxpemVkVmFsdWUgPz8gdmFsaWRhdGlvbi5pbnB1dFJlZi5jdXJyZW50Py52YWx1ZTtcbiAgICBpZiAoY3VycmVudFZhbHVlICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIHNldEZpbGxlZChjdXJyZW50VmFsdWUgIT09ICcnKTtcbiAgICB9XG4gIH0sIFtzZXJpYWxpemVkVmFsdWUsIGRlZmF1bHRWYWx1ZSwgdmFsaWRhdGlvbi5pbnB1dFJlZiwgc2V0RmlsbGVkXSk7XG4gIHVzZVZhbHVlQ2hhbmdlZChzZXJpYWxpemVkVmFsdWUsICgpID0+IHtcbiAgICBpZiAoc2VyaWFsaXplZFZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY2xlYXJFcnJvcnMobmFtZSk7XG4gICAgc2V0RGlydHkoc2VyaWFsaXplZFZhbHVlICE9PSAodmFsaWRpdHlEYXRhLmluaXRpYWxWYWx1ZSA/PyAnJykpO1xuICAgIHZhbGlkYXRpb24uY2hhbmdlKHNlcmlhbGl6ZWRWYWx1ZSk7XG4gIH0pO1xuICBjb25zdCBpbnB1dFJlZiA9IFJlYWN0LnVzZVJlZihudWxsKTtcbiAgY29uc3Qgc2V0Rm9jdXNlZCA9IHVzZVNldEZpZWxkRm9jdXNlZChkaXNhYmxlZCwgaW5wdXRSZWYpO1xuICBjb25zdCBlbnRlclZhbGlkYXRpb25UaW1lb3V0ID0gdXNlVGltZW91dCgpO1xuICBjb25zdCBlbGVtZW50ID0gdXNlUmVuZGVyRWxlbWVudCgnaW5wdXQnLCBjb21wb25lbnRQcm9wcywge1xuICAgIHJlZjogW2ZvcndhcmRlZFJlZiwgaW5wdXRSZWZdLFxuICAgIHN0YXRlLFxuICAgIHByb3BzOiBbe1xuICAgICAgaWQsXG4gICAgICBkaXNhYmxlZCxcbiAgICAgIG5hbWUsXG4gICAgICByZWY6IHZhbGlkYXRpb24uaW5wdXRSZWYsXG4gICAgICAnYXJpYS1sYWJlbGxlZGJ5JzogbGFiZWxJZCxcbiAgICAgIGF1dG9Gb2N1cyxcbiAgICAgIC4uLihpc0NvbnRyb2xsZWQgPyB7XG4gICAgICAgIHZhbHVlXG4gICAgICB9IDoge1xuICAgICAgICBkZWZhdWx0VmFsdWVcbiAgICAgIH0pLFxuICAgICAgb25DaGFuZ2UoZXZlbnQpIHtcbiAgICAgICAgY29uc3QgaW5wdXRWYWx1ZSA9IGV2ZW50LmN1cnJlbnRUYXJnZXQudmFsdWU7XG4gICAgICAgIGNvbnN0IGRldGFpbHMgPSBjcmVhdGVDaGFuZ2VFdmVudERldGFpbHMoUkVBU09OUy5ub25lLCBldmVudC5uYXRpdmVFdmVudCk7XG4gICAgICAgIG9uVmFsdWVDaGFuZ2U/LihpbnB1dFZhbHVlLCBkZXRhaWxzKTtcblxuICAgICAgICAvLyBDb250cm9sbGVkIHZhbHVlcyBzeW5jIGZyb20gdGhlIGB2YWx1ZWAgcHJvcCBpbnN0ZWFkLCBzbyB0aGF0IGEgdmFsdWUgdGhlIGNvbnN1bWVyXG4gICAgICAgIC8vIHJlamVjdHMgb3IgcmV3cml0ZXMgbmV2ZXIgcmVhY2hlcyB0aGUgZmllbGQgc3RhdGUuXG4gICAgICAgIGlmIChpc0NvbnRyb2xsZWQpIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICAvLyBgdmFsaWRhdGlvbi5jaGFuZ2VgIHJlYWRzIGBtYXJrZWREaXJ0eVJlZmAsIHNvIHVwZGF0ZSBkaXJ0eSBiZWZvcmUgdmFsaWRhdGluZy5cbiAgICAgICAgc2V0RGlydHkoaW5wdXRWYWx1ZSAhPT0gKHZhbGlkaXR5RGF0YS5pbml0aWFsVmFsdWUgPz8gJycpKTtcbiAgICAgICAgc2V0RmlsbGVkKGlucHV0VmFsdWUgIT09ICcnKTtcblxuICAgICAgICAvLyBXb3JrYXJvdW5kIGZvciBodHRwczovL2dpdGh1Yi5jb20vcmVhY3QvcmVhY3QvaXNzdWVzLzkwMjNcbiAgICAgICAgaWYgKCFldmVudC5uYXRpdmVFdmVudC5kZWZhdWx0UHJldmVudGVkICYmICFkZXRhaWxzLmlzQ2FuY2VsZWQpIHtcbiAgICAgICAgICBjbGVhckVycm9ycyhuYW1lKTtcbiAgICAgICAgICB2YWxpZGF0aW9uLmNoYW5nZShpbnB1dFZhbHVlKTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIG9uRm9jdXMoKSB7XG4gICAgICAgIHNldEZvY3VzZWQodHJ1ZSk7XG4gICAgICB9LFxuICAgICAgb25CbHVyKGV2ZW50KSB7XG4gICAgICAgIHNldFRvdWNoZWQodHJ1ZSk7XG4gICAgICAgIHNldEZvY3VzZWQoZmFsc2UpO1xuICAgICAgICBpZiAodmFsaWRhdGlvbk1vZGUgPT09ICdvbkJsdXInKSB7XG4gICAgICAgICAgY29uc3QgaW5wdXRWYWx1ZSA9IGV2ZW50LmN1cnJlbnRUYXJnZXQudmFsdWU7XG4gICAgICAgICAgdmFsaWRhdGlvbi5jb21taXQoaW5wdXRWYWx1ZSk7XG4gICAgICAgICAgaWYgKGlzQ29udHJvbGxlZCkge1xuICAgICAgICAgICAgLy8gQ29udHJvbGxlZCBibHVyIGhhbmRsZXJzIGNhbiBub3JtYWxpemUgdGhlIHZhbHVlIGJlZm9yZSB0aGlzIG1pY3JvdGFzayBydW5zLlxuICAgICAgICAgICAgLy8gQSByZXdyaXRlIGJhY2sgdG8gdGhlIGluaXRpYWwgdmFsdWUgaXMgYSBwcm9ncmFtbWF0aWMgcmVzZXQ6IHRoZSBmaWVsZCBsb29rc1xuICAgICAgICAgICAgLy8gcHJpc3RpbmUsIHNvIGNvbW1pdHRpbmcgaXQgd291bGQgb25seSBzdXJmYWNlIGB2YWx1ZU1pc3NpbmdgIG5vaXNlLlxuICAgICAgICAgICAgcXVldWVNaWNyb3Rhc2soKCkgPT4ge1xuICAgICAgICAgICAgICBjb25zdCBuZXh0VmFsdWUgPSB2YWxpZGF0aW9uLmlucHV0UmVmLmN1cnJlbnQ/LnZhbHVlO1xuICAgICAgICAgICAgICBpZiAobmV4dFZhbHVlICE9PSB1bmRlZmluZWQgJiYgbmV4dFZhbHVlICE9PSBpbnB1dFZhbHVlICYmIG5leHRWYWx1ZSAhPT0gKHZhbGlkaXR5RGF0YS5pbml0aWFsVmFsdWUgPz8gJycpKSB7XG4gICAgICAgICAgICAgICAgdmFsaWRhdGlvbi5jb21taXQobmV4dFZhbHVlKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgb25LZXlEb3duKGV2ZW50KSB7XG4gICAgICAgIGlmIChldmVudC5jdXJyZW50VGFyZ2V0LnRhZ05hbWUgPT09ICdJTlBVVCcgJiYgZXZlbnQua2V5ID09PSAnRW50ZXInKSB7XG4gICAgICAgICAgc2V0VG91Y2hlZCh0cnVlKTtcbiAgICAgICAgICBjb25zdCB2YWx1ZSA9IGV2ZW50LmN1cnJlbnRUYXJnZXQudmFsdWU7XG4gICAgICAgICAgY29uc3QgZm9ybSA9IGV2ZW50LmN1cnJlbnRUYXJnZXQuZm9ybTtcbiAgICAgICAgICBpZiAoZm9ybSAmJiBmb3JtID09PSBmb3JtRWxlbWVudFJlZi5jdXJyZW50ICYmICFldmVudC5kZWZhdWx0UHJldmVudGVkKSB7XG4gICAgICAgICAgICBjb25zdCBpbnB1dCA9IGV2ZW50LmN1cnJlbnRUYXJnZXQ7XG4gICAgICAgICAgICBjb25zdCBzdWJtaXRDb3VudCA9IHN1Ym1pdENvdW50UmVmLmN1cnJlbnQ7XG5cbiAgICAgICAgICAgIC8vIEltcGxpY2l0IHN1Ym1pc3Npb24gcnVucyBhZnRlciBrZXlkb3duLiBGYWxsIGJhY2sgdW5sZXNzIEZvcm0gaGFuZGxlcyBpdCBmaXJzdC5cbiAgICAgICAgICAgIGVudGVyVmFsaWRhdGlvblRpbWVvdXQuc3RhcnQoMCwgKCkgPT4ge1xuICAgICAgICAgICAgICBpZiAoc3VibWl0Q291bnRSZWYuY3VycmVudCA9PT0gc3VibWl0Q291bnQpIHtcbiAgICAgICAgICAgICAgICB2YWxpZGF0aW9uLmNvbW1pdChpbnB1dC52YWx1ZSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB2YWxpZGF0aW9uLmNvbW1pdCh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSwgZWxlbWVudFByb3BzLCBwcm9wcyA9PiB2YWxpZGF0aW9uLmdldFZhbGlkYXRpb25Qcm9wcyhkaXNhYmxlZCwgcHJvcHMpXSxcbiAgICBzdGF0ZUF0dHJpYnV0ZXNNYXBwaW5nOiBmaWVsZFZhbGlkaXR5TWFwcGluZ1xuICB9KTtcbiAgcmV0dXJuIGVsZW1lbnQ7XG59KTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIEZpZWxkQ29udHJvbC5kaXNwbGF5TmFtZSA9IFwiRmllbGRDb250cm9sXCI7IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0IHsgdXNlSXNvTGF5b3V0RWZmZWN0IH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlSXNvTGF5b3V0RWZmZWN0JztcbmltcG9ydCB7IHVzZVN0YWJsZUNhbGxiYWNrIH0gZnJvbSAnQGJhc2UtdWkvdXRpbHMvdXNlU3RhYmxlQ2FsbGJhY2snO1xuaW1wb3J0IHsgdXNlRmllbGRSb290Q29udGV4dCB9IGZyb20gXCIuL0ZpZWxkUm9vdENvbnRleHQubWpzXCI7XG5cbi8qKlxuICogUmV0dXJucyB0aGUgZmllbGQncyBgc2V0Rm9jdXNlZGAsIHJlY29yZGluZyB3aGljaCBjb250cm9sIHRoZSBmb2N1c2VkIHN0YXRlIGJlbG9uZ3MgdG8uXG4gKlxuICogRGlzYWJsaW5nIG9yIHVubW91bnRpbmcgYSBmb2N1c2VkIGNvbnRyb2wgbW92ZXMgZm9jdXMgYXdheSB3aXRob3V0IGZpcmluZyBgYmx1cmAsIHNvIHRoZSBmb2N1c2VkXG4gKiBzdGF0ZSB3b3VsZCBvdGhlcndpc2Ugc3RheSBsYXRjaGVkLiBBIGZpZWxkIGNhbiBoYXZlIHNldmVyYWwgZm9jdXMgdGFyZ2V0cywgc28gYSBjb250cm9sIG9ubHlcbiAqIGNsZWFycyB0aGUgc2hhcmVkIHN0YXRlIHdoZW4gZm9jdXMgbGFzdCBsYW5kZWQgb24gaXRzZWxmLiBUaGUgc3RhYmxlIGNhbGxiYWNrIGRvdWJsZXMgYXMgdGhhdFxuICogaWRlbnRpdHkuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VTZXRGaWVsZEZvY3VzZWQoZGlzYWJsZWQsIGZvY3VzVGFyZ2V0UmVmLCBvbkZvY3VzZWRDaGFuZ2UpIHtcbiAgY29uc3Qge1xuICAgIHNldEZvY3VzZWQsXG4gICAgZm9jdXNPd25lclJlZlxuICB9ID0gdXNlRmllbGRSb290Q29udGV4dCgpO1xuICBjb25zdCBzZXRGaWVsZEZvY3VzZWQgPSB1c2VTdGFibGVDYWxsYmFjayhmb2N1c2VkID0+IHtcbiAgICAvLyBBIGRpc2FibGVkIHRhcmdldCBjYW4gc3RpbGwgYmUgZm9jdXNlZCAoYGFyaWEtZGlzYWJsZWRgIGVsZW1lbnRzIHN0YXkgcHJvZ3JhbW1hdGljYWxseVxuICAgIC8vIGZvY3VzYWJsZSksIGJ1dCBtdXN0IG5vdCBwdWJsaXNoIHRoZSBmaWVsZCdzIGZvY3VzZWQgc3R5bGluZy5cbiAgICBpZiAoZm9jdXNlZCA/ICFkaXNhYmxlZCA6IGZvY3VzT3duZXJSZWYuY3VycmVudCA9PT0gc2V0RmllbGRGb2N1c2VkKSB7XG4gICAgICBmb2N1c093bmVyUmVmLmN1cnJlbnQgPSBmb2N1c2VkICYmIHNldEZpZWxkRm9jdXNlZDtcbiAgICAgIG9uRm9jdXNlZENoYW5nZT8uKGZvY3VzZWQpO1xuICAgICAgc2V0Rm9jdXNlZChmb2N1c2VkKTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIFJlLXJ1biB3aGVuIGBkaXNhYmxlZGAgY2hhbmdlcyBzbyBhIGZvY3VzZWQgY29udHJvbCByZWxlYXNlcyB0aGUgZmllbGQgZXZlbiB3aGVuIHRoZSBicm93c2VyXG4gIC8vIGRvZXMgbm90IGZpcmUgYGJsdXJgLiBUaGUgc2V0dXAgcmVjbGFpbXMgZm9jdXMgdGhhdCBubyBmb2N1cyBldmVudCByZXBvcnRlZDogU3RyaWN0TW9kZVxuICAvLyByZS1ydW5uaW5nIGVmZmVjdHMgYWZ0ZXIgYSBtb3VudC10aW1lIGZvY3VzLCBhIGNvbnRyb2wgZm9jdXNlZCBiZWZvcmUgaHlkcmF0aW9uLCBvciBhblxuICAvLyBgYXJpYS1kaXNhYmxlZGAgY29udHJvbCByZS1lbmFibGVkIHdoaWxlIGl0IGtlcHQgZm9jdXMuXG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgZWwgPSBmb2N1c1RhcmdldFJlZi5jdXJyZW50O1xuICAgIGNvbnN0IHJvb3QgPSBlbD8uZ2V0Um9vdE5vZGUoKTtcbiAgICBpZiAocm9vdD8uYWN0aXZlRWxlbWVudCA9PT0gZWwpIHtcbiAgICAgIHNldEZpZWxkRm9jdXNlZCh0cnVlKTtcbiAgICB9XG4gICAgcmV0dXJuICgpID0+IHNldEZpZWxkRm9jdXNlZChmYWxzZSk7XG4gIH0sIFtkaXNhYmxlZCwgZm9jdXNUYXJnZXRSZWYsIHNldEZpZWxkRm9jdXNlZF0pO1xuICByZXR1cm4gc2V0RmllbGRGb2N1c2VkO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCB7IHVzZUlzb0xheW91dEVmZmVjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUlzb0xheW91dEVmZmVjdCc7XG5pbXBvcnQgeyB1c2VSZWZXaXRoSW5pdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVJlZldpdGhJbml0JztcbmltcG9ydCB7IHVzZUZpZWxkUm9vdENvbnRleHQgfSBmcm9tIFwiLi4vZmllbGQtcm9vdC1jb250ZXh0L0ZpZWxkUm9vdENvbnRleHQubWpzXCI7XG5leHBvcnQgZnVuY3Rpb24gdXNlUmVnaXN0ZXJGaWVsZENvbnRyb2woY29udHJvbFJlZiwgaWQsIHZhbHVlLCBnZXRGb3JtVmFsdWVPdmVycmlkZSwgZW5hYmxlZCA9IHRydWUsIG5hbWUpIHtcbiAgY29uc3Qge1xuICAgIHJlZ2lzdGVyRmllbGRDb250cm9sXG4gIH0gPSB1c2VGaWVsZFJvb3RDb250ZXh0KCk7XG4gIGNvbnN0IHNvdXJjZVJlZiA9IHVzZVJlZldpdGhJbml0KCgpID0+IFN5bWJvbCgpKTtcblxuICAvLyBSZS1yZWdpc3RlciB3aXRob3V0IHVucmVnaXN0ZXJpbmcgZmlyc3Q6IHJlLXJlZ2lzdHJhdGlvbiB3aXRoIHRoZSBzYW1lIGlkIHVwZGF0ZXMgdGhlXG4gIC8vIGZvcm0ncyBmaWVsZHMgTWFwIGVudHJ5IGluIHBsYWNlLCB3aGlsZSBhIGRlbGV0ZSArIHJlLWFkZCB3b3VsZCBtb3ZlIHRoZSBmaWVsZCB0byB0aGVcbiAgLy8gZW5kIG9mIHRoZSBNYXAgZXZlcnkgdGltZSBpdHMgdmFsdWUgY2hhbmdlcy5cbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBzb3VyY2UgPSBzb3VyY2VSZWYuY3VycmVudDtcbiAgICBpZiAoIWVuYWJsZWQpIHtcbiAgICAgIHJlZ2lzdGVyRmllbGRDb250cm9sKHNvdXJjZSwgdW5kZWZpbmVkKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgcmVnaXN0cmF0aW9uID0ge1xuICAgICAgY29udHJvbFJlZixcbiAgICAgIGdldFZhbHVlOiBnZXRGb3JtVmFsdWVPdmVycmlkZSxcbiAgICAgIGlkLFxuICAgICAgbmFtZSxcbiAgICAgIHZhbHVlXG4gICAgfTtcbiAgICByZWdpc3RlckZpZWxkQ29udHJvbChzb3VyY2UsIHJlZ2lzdHJhdGlvbik7XG4gIH0sIFtjb250cm9sUmVmLCBlbmFibGVkLCBnZXRGb3JtVmFsdWVPdmVycmlkZSwgaWQsIG5hbWUsIHJlZ2lzdGVyRmllbGRDb250cm9sLCBzb3VyY2VSZWYsIHZhbHVlXSk7XG4gIHVzZUlzb0xheW91dEVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3Qgc291cmNlID0gc291cmNlUmVmLmN1cnJlbnQ7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIHJlZ2lzdGVyRmllbGRDb250cm9sKHNvdXJjZSwgdW5kZWZpbmVkKTtcbiAgICB9O1xuICB9LCBbcmVnaXN0ZXJGaWVsZENvbnRyb2wsIHNvdXJjZVJlZl0pO1xufSIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZUlzb0xheW91dEVmZmVjdCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZUlzb0xheW91dEVmZmVjdCc7XG5pbXBvcnQgeyB1c2VTdGFibGVDYWxsYmFjayB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL3VzZVN0YWJsZUNhbGxiYWNrJztcbmV4cG9ydCBmdW5jdGlvbiB1c2VWYWx1ZUNoYW5nZWQodmFsdWUsIG9uQ2hhbmdlKSB7XG4gIGNvbnN0IHZhbHVlUmVmID0gUmVhY3QudXNlUmVmKHZhbHVlKTtcbiAgY29uc3Qgb25DaGFuZ2VDYWxsYmFjayA9IHVzZVN0YWJsZUNhbGxiYWNrKG9uQ2hhbmdlKTtcbiAgdXNlSXNvTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBpZiAodmFsdWVSZWYuY3VycmVudCAhPT0gdmFsdWUpIHtcbiAgICAgIG9uQ2hhbmdlQ2FsbGJhY2sodmFsdWVSZWYuY3VycmVudCk7XG4gICAgfVxuICAgIHZhbHVlUmVmLmN1cnJlbnQgPSB2YWx1ZTtcbiAgfSwgW3ZhbHVlLCBvbkNoYW5nZUNhbGxiYWNrXSk7XG59IiwgImltcG9ydCB7IEVNUFRZX09CSkVDVCB9IGZyb20gJ0BiYXNlLXVpL3V0aWxzL2VtcHR5JztcblxuLyoqXG4gKiBNYXBzIGEgY2hhbmdlIGByZWFzb25gIHN0cmluZyB0byB0aGUgY29ycmVzcG9uZGluZyBuYXRpdmUgZXZlbnQgdHlwZS5cbiAqL1xuXG4vKipcbiAqIERldGFpbHMgb2YgY3VzdG9tIGNoYW5nZSBldmVudHMgZW1pdHRlZCBieSBCYXNlIFVJIGNvbXBvbmVudHMuXG4gKi9cblxuLyoqXG4gKiBEZXRhaWxzIG9mIGN1c3RvbSBnZW5lcmljIGV2ZW50cyBlbWl0dGVkIGJ5IEJhc2UgVUkgY29tcG9uZW50cy5cbiAqL1xuXG4vKiogSGlnaGxpZ2h0IG5hdmlnYXRpb24gdXNlcyBtb3VzZSBldmVudHMgZm9yIGhvdmVyIGFuZCBwb2ludGVyIGV2ZW50cyBmb3IgbGVhdmluZyBhbiBpdGVtLiAqL1xuXG4vKipcbiAqIENyZWF0ZXMgYSBCYXNlIFVJIGV2ZW50IGRldGFpbHMgb2JqZWN0IHdpdGggdGhlIGdpdmVuIHJlYXNvbiBhbmQgdXRpbGl0aWVzXG4gKiBmb3IgcHJldmVudGluZyBCYXNlIFVJJ3MgaW50ZXJuYWwgZXZlbnQgaGFuZGxpbmcuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVDaGFuZ2VFdmVudERldGFpbHMocmVhc29uLCBldmVudCwgdHJpZ2dlciwgY3VzdG9tUHJvcGVydGllcykge1xuICBsZXQgY2FuY2VsZWQgPSBmYWxzZTtcbiAgbGV0IGFsbG93UHJvcGFnYXRpb24gPSBmYWxzZTtcbiAgY29uc3QgY3VzdG9tID0gY3VzdG9tUHJvcGVydGllcyA/PyBFTVBUWV9PQkpFQ1Q7XG4gIGNvbnN0IGRldGFpbHMgPSB7XG4gICAgcmVhc29uLFxuICAgIGV2ZW50OiBldmVudCA/PyBuZXcgRXZlbnQoJ2Jhc2UtdWknKSxcbiAgICBjYW5jZWwoKSB7XG4gICAgICBjYW5jZWxlZCA9IHRydWU7XG4gICAgfSxcbiAgICBhbGxvd1Byb3BhZ2F0aW9uKCkge1xuICAgICAgYWxsb3dQcm9wYWdhdGlvbiA9IHRydWU7XG4gICAgfSxcbiAgICBnZXQgaXNDYW5jZWxlZCgpIHtcbiAgICAgIHJldHVybiBjYW5jZWxlZDtcbiAgICB9LFxuICAgIGdldCBpc1Byb3BhZ2F0aW9uQWxsb3dlZCgpIHtcbiAgICAgIHJldHVybiBhbGxvd1Byb3BhZ2F0aW9uO1xuICAgIH0sXG4gICAgdHJpZ2dlcixcbiAgICAuLi5jdXN0b21cbiAgfTtcbiAgcmV0dXJuIGRldGFpbHM7XG59XG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlR2VuZXJpY0V2ZW50RGV0YWlscyhyZWFzb24sIGV2ZW50LCBjdXN0b21Qcm9wZXJ0aWVzKSB7XG4gIGNvbnN0IGN1c3RvbSA9IGN1c3RvbVByb3BlcnRpZXMgPz8gRU1QVFlfT0JKRUNUO1xuICBjb25zdCBkZXRhaWxzID0ge1xuICAgIHJlYXNvbixcbiAgICBldmVudDogZXZlbnQgPz8gbmV3IEV2ZW50KCdiYXNlLXVpJyksXG4gICAgLi4uY3VzdG9tXG4gIH07XG4gIHJldHVybiBkZXRhaWxzO1xufSIsICJleHBvcnQgY29uc3Qgbm9uZSA9ICdub25lJztcbmV4cG9ydCBjb25zdCB0cmlnZ2VyUHJlc3MgPSAndHJpZ2dlci1wcmVzcyc7XG5leHBvcnQgY29uc3QgdHJpZ2dlckhvdmVyID0gJ3RyaWdnZXItaG92ZXInO1xuZXhwb3J0IGNvbnN0IHRyaWdnZXJGb2N1cyA9ICd0cmlnZ2VyLWZvY3VzJztcbmV4cG9ydCBjb25zdCBvdXRzaWRlUHJlc3MgPSAnb3V0c2lkZS1wcmVzcyc7XG5leHBvcnQgY29uc3QgaXRlbVByZXNzID0gJ2l0ZW0tcHJlc3MnO1xuZXhwb3J0IGNvbnN0IGNsb3NlUHJlc3MgPSAnY2xvc2UtcHJlc3MnO1xuZXhwb3J0IGNvbnN0IGxpbmtQcmVzcyA9ICdsaW5rLXByZXNzJztcbmV4cG9ydCBjb25zdCBjbGVhclByZXNzID0gJ2NsZWFyLXByZXNzJztcbmV4cG9ydCBjb25zdCBjaGlwUmVtb3ZlUHJlc3MgPSAnY2hpcC1yZW1vdmUtcHJlc3MnO1xuZXhwb3J0IGNvbnN0IHRyYWNrUHJlc3MgPSAndHJhY2stcHJlc3MnO1xuZXhwb3J0IGNvbnN0IGluY3JlbWVudFByZXNzID0gJ2luY3JlbWVudC1wcmVzcyc7XG5leHBvcnQgY29uc3QgZGVjcmVtZW50UHJlc3MgPSAnZGVjcmVtZW50LXByZXNzJztcbmV4cG9ydCBjb25zdCBpbnB1dENoYW5nZSA9ICdpbnB1dC1jaGFuZ2UnO1xuZXhwb3J0IGNvbnN0IGlucHV0Q2xlYXIgPSAnaW5wdXQtY2xlYXInO1xuZXhwb3J0IGNvbnN0IGlucHV0Qmx1ciA9ICdpbnB1dC1ibHVyJztcbmV4cG9ydCBjb25zdCBpbnB1dFBhc3RlID0gJ2lucHV0LXBhc3RlJztcbmV4cG9ydCBjb25zdCBpbnB1dFByZXNzID0gJ2lucHV0LXByZXNzJztcbmV4cG9ydCBjb25zdCBmb2N1c091dCA9ICdmb2N1cy1vdXQnO1xuZXhwb3J0IGNvbnN0IGVzY2FwZUtleSA9ICdlc2NhcGUta2V5JztcbmV4cG9ydCBjb25zdCBjbG9zZVdhdGNoZXIgPSAnY2xvc2Utd2F0Y2hlcic7XG5leHBvcnQgY29uc3QgbGlzdE5hdmlnYXRpb24gPSAnbGlzdC1uYXZpZ2F0aW9uJztcbmV4cG9ydCBjb25zdCBrZXlib2FyZCA9ICdrZXlib2FyZCc7XG5leHBvcnQgY29uc3QgcG9pbnRlciA9ICdwb2ludGVyJztcbmV4cG9ydCBjb25zdCBkcmFnID0gJ2RyYWcnO1xuZXhwb3J0IGNvbnN0IHdoZWVsID0gJ3doZWVsJztcbmV4cG9ydCBjb25zdCBzY3J1YiA9ICdzY3J1Yic7XG5leHBvcnQgY29uc3QgcG9wdXBDbG9zZSA9ICdwb3B1cC1jbG9zZSc7XG5leHBvcnQgY29uc3QgY2FuY2VsT3BlbiA9ICdjYW5jZWwtb3Blbic7XG5leHBvcnQgY29uc3Qgc2libGluZ09wZW4gPSAnc2libGluZy1vcGVuJztcbmV4cG9ydCBjb25zdCBkaXNhYmxlZCA9ICdkaXNhYmxlZCc7XG5leHBvcnQgY29uc3QgbWlzc2luZyA9ICdtaXNzaW5nJztcbmV4cG9ydCBjb25zdCBpbml0aWFsID0gJ2luaXRpYWwnO1xuZXhwb3J0IGNvbnN0IGltcGVyYXRpdmVBY3Rpb24gPSAnaW1wZXJhdGl2ZS1hY3Rpb24nO1xuZXhwb3J0IGNvbnN0IHN3aXBlID0gJ3N3aXBlJztcbmV4cG9ydCBjb25zdCB3aW5kb3dSZXNpemUgPSAnd2luZG93LXJlc2l6ZSc7IiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0ICogYXMgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlRmllbGRSb290Q29udGV4dCB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvZmllbGQtcm9vdC1jb250ZXh0L0ZpZWxkUm9vdENvbnRleHQubWpzXCI7XG5pbXBvcnQgeyBnZXRDb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhIH0gZnJvbSBcIi4uL3V0aWxzL2dldENvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEubWpzXCI7XG5pbXBvcnQgeyB1c2VUcmFuc2l0aW9uU3RhdHVzIH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy91c2VUcmFuc2l0aW9uU3RhdHVzLm1qc1wiO1xuaW1wb3J0IHsganN4IGFzIF9qc3ggfSBmcm9tIFwicmVhY3QvanN4LXJ1bnRpbWVcIjtcbi8qKlxuICogVXNlZCB0byBkaXNwbGF5IGEgY3VzdG9tIG1lc3NhZ2UgYmFzZWQgb24gdGhlIGZpZWxkJ3MgdmFsaWRpdHkuXG4gKiBSZXF1aXJlcyBgY2hpbGRyZW5gIHRvIGJlIGEgZnVuY3Rpb24gdGhhdCBhY2NlcHRzIGZpZWxkIHZhbGlkaXR5IHN0YXRlIGFzIGFuIGFyZ3VtZW50LlxuICpcbiAqIERvY3VtZW50YXRpb246IFtCYXNlIFVJIEZpZWxkXShodHRwczovL2Jhc2UtdWkuY29tL3JlYWN0L2NvbXBvbmVudHMvZmllbGQpXG4gKi9cbmV4cG9ydCBjb25zdCBGaWVsZFZhbGlkaXR5ID0gZnVuY3Rpb24gRmllbGRWYWxpZGl0eShwcm9wcykge1xuICBjb25zdCB7XG4gICAgY2hpbGRyZW5cbiAgfSA9IHByb3BzO1xuICBjb25zdCB7XG4gICAgdmFsaWRpdHlEYXRhLFxuICAgIGludmFsaWRcbiAgfSA9IHVzZUZpZWxkUm9vdENvbnRleHQoZmFsc2UpO1xuICBjb25zdCBjb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhID0gUmVhY3QudXNlTWVtbygoKSA9PiBnZXRDb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhKHZhbGlkaXR5RGF0YSwgaW52YWxpZCksIFt2YWxpZGl0eURhdGEsIGludmFsaWRdKTtcbiAgY29uc3QgaXNJbnZhbGlkID0gY29tYmluZWRGaWVsZFZhbGlkaXR5RGF0YS5zdGF0ZS52YWxpZCA9PT0gZmFsc2U7XG4gIGNvbnN0IHtcbiAgICB0cmFuc2l0aW9uU3RhdHVzXG4gIH0gPSB1c2VUcmFuc2l0aW9uU3RhdHVzKGlzSW52YWxpZCk7XG5cbiAgLy8gYGZpZWxkVmFsaWRpdHlTdGF0ZWAgaXMgaGFuZGVkIHN0cmFpZ2h0IHRvIGEgcHVibGljIHJlbmRlciBwcm9wLCBzbyBpdHMgaWRlbnRpdHkgaXMgb2JzZXJ2YWJsZTpcbiAgLy8gY29uc3VtZXJzIGNhbiBwYXNzIGl0IHRvIGEgbWVtb2l6ZWQgY2hpbGQuIEtlZXAgaXQgc3RhYmxlIGFjcm9zcyB1bnJlbGF0ZWQgZmllbGQtc3RhdGUgY2hhbmdlc1xuICAvLyAoZm9jdXMsIGRpcnR5LCBmaWxsZWQpIHNvIHRob3NlIGNoaWxkcmVuIGRvbid0IHJlcmVuZGVyIHdoZW4gdGhlIHZhbGlkaXR5IGl0c2VsZiBpcyB1bmNoYW5nZWQuXG4gIGNvbnN0IGZpZWxkVmFsaWRpdHlTdGF0ZSA9IFJlYWN0LnVzZU1lbW8oKCkgPT4ge1xuICAgIHJldHVybiB7XG4gICAgICAuLi5jb21iaW5lZEZpZWxkVmFsaWRpdHlEYXRhLFxuICAgICAgdmFsaWRpdHk6IGNvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEuc3RhdGUsXG4gICAgICB0cmFuc2l0aW9uU3RhdHVzXG4gICAgfTtcbiAgfSwgW2NvbWJpbmVkRmllbGRWYWxpZGl0eURhdGEsIHRyYW5zaXRpb25TdGF0dXNdKTtcbiAgcmV0dXJuIC8qI19fUFVSRV9fKi9fanN4KFJlYWN0LkZyYWdtZW50LCB7XG4gICAgY2hpbGRyZW46IGNoaWxkcmVuKGZpZWxkVmFsaWRpdHlTdGF0ZSlcbiAgfSk7XG59O1xuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSBcInByb2R1Y3Rpb25cIikgRmllbGRWYWxpZGl0eS5kaXNwbGF5TmFtZSA9IFwiRmllbGRWYWxpZGl0eVwiOyIsICIndXNlIGNsaWVudCc7XG5cbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IHVzZUZpZWxkUm9vdENvbnRleHQgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLXJvb3QtY29udGV4dC9GaWVsZFJvb3RDb250ZXh0Lm1qc1wiO1xuaW1wb3J0IHsgZmllbGRWYWxpZGl0eU1hcHBpbmcgfSBmcm9tIFwiLi4vLi4vaW50ZXJuYWxzL2ZpZWxkLWNvbnN0YW50cy9jb25zdGFudHMubWpzXCI7XG5pbXBvcnQgeyB1c2VSZW5kZXJFbGVtZW50IH0gZnJvbSBcIi4uLy4uL2ludGVybmFscy91c2VSZW5kZXJFbGVtZW50Lm1qc1wiO1xuaW1wb3J0IHsgRmllbGRJdGVtQ29udGV4dCB9IGZyb20gXCIuL0ZpZWxkSXRlbUNvbnRleHQubWpzXCI7XG5pbXBvcnQgeyBMYWJlbGFibGVQcm92aWRlciB9IGZyb20gXCIuLi8uLi9pbnRlcm5hbHMvbGFiZWxhYmxlLXByb3ZpZGVyL2luZGV4Lm1qc1wiO1xuXG4vKipcbiAqIEdyb3VwcyBpbmRpdmlkdWFsIGl0ZW1zIGluIGEgY2hlY2tib3ggZ3JvdXAgb3IgcmFkaW8gZ3JvdXAgd2l0aCBhIGxhYmVsIGFuZCBkZXNjcmlwdGlvbi5cbiAqIFJlbmRlcnMgYSBgPGRpdj5gIGVsZW1lbnQuXG4gKlxuICogRG9jdW1lbnRhdGlvbjogW0Jhc2UgVUkgRmllbGRdKGh0dHBzOi8vYmFzZS11aS5jb20vcmVhY3QvY29tcG9uZW50cy9maWVsZClcbiAqL1xuaW1wb3J0IHsganN4IGFzIF9qc3ggfSBmcm9tIFwicmVhY3QvanN4LXJ1bnRpbWVcIjtcbmV4cG9ydCBjb25zdCBGaWVsZEl0ZW0gPSAvKiNfX1BVUkVfXyovUmVhY3QuZm9yd2FyZFJlZihmdW5jdGlvbiBGaWVsZEl0ZW0oY29tcG9uZW50UHJvcHMsIGZvcndhcmRlZFJlZikge1xuICBjb25zdCB7XG4gICAgcmVuZGVyLFxuICAgIGNsYXNzTmFtZSxcbiAgICBzdHlsZSxcbiAgICBkaXNhYmxlZDogZGlzYWJsZWRQcm9wID0gZmFsc2UsXG4gICAgLi4uZWxlbWVudFByb3BzXG4gIH0gPSBjb21wb25lbnRQcm9wcztcbiAgY29uc3Qge1xuICAgIHN0YXRlOiBmaWVsZFN0YXRlLFxuICAgIGRpc2FibGVkOiByb290RGlzYWJsZWRcbiAgfSA9IHVzZUZpZWxkUm9vdENvbnRleHQoZmFsc2UpO1xuICBjb25zdCBkaXNhYmxlZCA9IHJvb3REaXNhYmxlZCB8fCBkaXNhYmxlZFByb3A7XG4gIGNvbnN0IHN0YXRlID0ge1xuICAgIC4uLmZpZWxkU3RhdGUsXG4gICAgZGlzYWJsZWRcbiAgfTtcbiAgY29uc3QgZmllbGRJdGVtQ29udGV4dCA9IFJlYWN0LnVzZU1lbW8oKCkgPT4gKHtcbiAgICBkaXNhYmxlZFxuICB9KSwgW2Rpc2FibGVkXSk7XG4gIGNvbnN0IGVsZW1lbnQgPSB1c2VSZW5kZXJFbGVtZW50KCdkaXYnLCBjb21wb25lbnRQcm9wcywge1xuICAgIHJlZjogZm9yd2FyZGVkUmVmLFxuICAgIHN0YXRlLFxuICAgIHByb3BzOiBlbGVtZW50UHJvcHMsXG4gICAgc3RhdGVBdHRyaWJ1dGVzTWFwcGluZzogZmllbGRWYWxpZGl0eU1hcHBpbmdcbiAgfSk7XG4gIHJldHVybiAvKiNfX1BVUkVfXyovX2pzeChMYWJlbGFibGVQcm92aWRlciwge1xuICAgIGNoaWxkcmVuOiAvKiNfX1BVUkVfXyovX2pzeChGaWVsZEl0ZW1Db250ZXh0LlByb3ZpZGVyLCB7XG4gICAgICB2YWx1ZTogZmllbGRJdGVtQ29udGV4dCxcbiAgICAgIGNoaWxkcmVuOiBlbGVtZW50XG4gICAgfSlcbiAgfSk7XG59KTtcbmlmIChwcm9jZXNzLmVudi5OT0RFX0VOViAhPT0gXCJwcm9kdWN0aW9uXCIpIEZpZWxkSXRlbS5kaXNwbGF5TmFtZSA9IFwiRmllbGRJdGVtXCI7IiwgImltcG9ydCB7IElucHV0IGFzIElucHV0UHJpbWl0aXZlIH0gZnJvbSBcIkBiYXNlLXVpL3JlYWN0L2lucHV0XCI7XG5pbXBvcnQgeyBmb3J3YXJkUmVmIH0gZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgeyBjbiB9IGZyb20gXCIuLi8uLi91dGlscy9jblwiO1xuXG5jb25zdCBpbnB1dENsYXNzTmFtZSA9XG4gIFwidy1mdWxsIG1pbi13LTAgbWluLWgtWzQycHhdIHJvdW5kZWQtc20gYm9yZGVyIGJvcmRlci1pbnB1dCBiZy1zdXJmYWNlLXJhaXNlZCBweC0zIHB5LTIgdGV4dC11aS1zbSBsZWFkaW5nLXJlbGF4ZWQgZm9udC1ub3JtYWwgdGV4dC1mb3JlZ3JvdW5kIG91dGxpbmUtbm9uZSBwbGFjZWhvbGRlcjp0ZXh0LW11dGVkLWZvcmVncm91bmQgZm9jdXMtdmlzaWJsZTpib3JkZXItcHJpbWFyeSBkaXNhYmxlZDpjdXJzb3Itbm90LWFsbG93ZWQgZGlzYWJsZWQ6b3BhY2l0eS01NSBtYXgtWzkwMHB4XTp0ZXh0LVsxNnB4XVwiO1xuXG5jb25zdCBJbnB1dCA9IGZvcndhcmRSZWY8SFRNTElucHV0RWxlbWVudCwgSW5wdXRQcmltaXRpdmUuUHJvcHM+KGZ1bmN0aW9uIElucHV0KFxuICB7IGNsYXNzTmFtZSwgdHlwZSwgLi4ucHJvcHMgfSxcbiAgcmVmLFxuKSB7XG4gIHJldHVybiAoXG4gICAgPElucHV0UHJpbWl0aXZlXG4gICAgICByZWY9e3JlZn1cbiAgICAgIHR5cGU9e3R5cGV9XG4gICAgICBkYXRhLXNsb3Q9XCJpbnB1dFwiXG4gICAgICBjbGFzc05hbWU9eyhzdGF0ZSkgPT5cbiAgICAgICAgY24oXG4gICAgICAgICAgaW5wdXRDbGFzc05hbWUsXG4gICAgICAgICAgdHlwZW9mIGNsYXNzTmFtZSA9PT0gXCJmdW5jdGlvblwiID8gY2xhc3NOYW1lKHN0YXRlKSA6IGNsYXNzTmFtZSxcbiAgICAgICAgKVxuICAgICAgfVxuICAgICAgey4uLnByb3BzfVxuICAgIC8+XG4gICk7XG59KTtcblxuZXhwb3J0IHsgSW5wdXQsIGlucHV0Q2xhc3NOYW1lIH07XG4iLCAiaW1wb3J0IHR5cGUgeyBSZWFjdE5vZGUgfSBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IGNuIH0gZnJvbSBcIi4uLy4uL3V0aWxzL2NuXCI7XG5cbmV4cG9ydCBjb25zdCBlcnJvclN0YXRlQ2xhc3NOYW1lID1cbiAgXCJyb3VuZGVkLXNtIGJvcmRlciBib3JkZXItZGVzdHJ1Y3RpdmUtYm9yZGVyIGJnLWRlc3RydWN0aXZlLXNvZnQgcHgtMy41IHB5LTMgdGV4dC1bMTJweF0gbGVhZGluZy1yZWxheGVkIHRleHQtZGVzdHJ1Y3RpdmVcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIEVycm9yU3RhdGUoe1xuICBjaGlsZHJlbixcbiAgY2xhc3NOYW1lLFxufToge1xuICBjaGlsZHJlbjogUmVhY3ROb2RlO1xuICBjbGFzc05hbWU/OiBzdHJpbmc7XG59KSB7XG4gIHJldHVybiAoXG4gICAgPGRpdiByb2xlPVwiYWxlcnRcIiBjbGFzc05hbWU9e2NuKGVycm9yU3RhdGVDbGFzc05hbWUsIGNsYXNzTmFtZSl9PlxuICAgICAge2NoaWxkcmVufVxuICAgIDwvZGl2PlxuICApO1xufVxuIiwgImltcG9ydCB7IEJ1dHRvbiB9IGZyb20gXCJAcnVraC9kZXNpZ24tc3lzdGVtXCI7XG5pbXBvcnQgeyB1c2VTdGF0ZSB9IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHR5cGUgeyBBc3Npc3RhbnRSZXBseSB9IGZyb20gXCJAcnVraC9jb3dvcmtlci1jbGllbnRcIjtcbmltcG9ydCBNYXJrZG93bk1lc3NhZ2UgZnJvbSBcIi4vTWFya2Rvd25NZXNzYWdlXCI7XG5pbXBvcnQgUmVhZEFsb3VkQnV0dG9uIGZyb20gXCIuL1JlYWRBbG91ZEJ1dHRvblwiO1xuaW1wb3J0IHsgY3dFcnJvckNsYXNzLCBjd011dGVkQ2xhc3MsIGN3VGV4dEJ0bkNsYXNzIH0gZnJvbSBcIi4vdWlDbGFzc2VzXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIENvbnZlcnNhdGlvblJlcGx5KHtcbiAgcmVwbHksXG4gIHBlbmRpbmcsXG4gIGVycm9yLFxuICByZXRyeSxcbiAgZGlzYWJsZWQsXG4gIHJldHJ5RGlzYWJsZWQgPSBkaXNhYmxlZCxcbn06IHtcbiAgcmVwbHk/OiBBc3Npc3RhbnRSZXBseSB8IG51bGw7XG4gIHBlbmRpbmc6IGJvb2xlYW47XG4gIGVycm9yPzogc3RyaW5nO1xuICByZXRyeTogKCkgPT4gdm9pZDtcbiAgZGlzYWJsZWQ6IGJvb2xlYW47XG4gIHJldHJ5RGlzYWJsZWQ/OiBib29sZWFuO1xufSkge1xuICBjb25zdCBbY29weVN0YXR1cywgc2V0Q29weVN0YXR1c10gPSB1c2VTdGF0ZShcIlwiKTtcbiAgY29uc3QgY29tcGxldGUgPSByZXBseT8uc3RhdGUgPT09IFwiY29tcGxldGVkXCI7XG4gIGNvbnN0IGdlbmVyYXRpbmcgPSByZXBseT8uc3RhdGUgPT09IFwiZ2VuZXJhdGluZ1wiO1xuICBjb25zdCBoYXNQYXJ0aWFsVGV4dCA9IGdlbmVyYXRpbmcgJiYgQm9vbGVhbihyZXBseS50ZXh0LnRyaW0oKSk7XG4gIHJldHVybiAoXG4gICAgPHNlY3Rpb25cbiAgICAgIGNsYXNzTmFtZT1cInJ1a2gtY2hhdC1hbnN3ZXIgbXQtNSBweC0xIHBiLTUgcHQtMS41XCJcbiAgICAgIGFyaWEtbGFiZWw9XCJSdWtoIEFJIHJlcGx5XCJcbiAgICAgIGFyaWEtYnVzeT17KHBlbmRpbmcgfHwgZ2VuZXJhdGluZykgJiYgIWVycm9yfVxuICAgID5cbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwibWItMyBmbGV4IGl0ZW1zLWNlbnRlciBnYXAtWzlweF0gdGV4dC1bMTNweF1cIj5cbiAgICAgICAgPHNwYW5cbiAgICAgICAgICBjbGFzc05hbWU9XCJmb250LWJvbGQgaW5saW5lLWdyaWQgc2l6ZS1bMzBweF0gcGxhY2UtaXRlbXMtY2VudGVyIHJvdW5kZWQtWzEwcHhdIGJnLXByaW1hcnktc29mdCB0ZXh0LVsxNHB4XSB0ZXh0LXByaW1hcnlcIlxuICAgICAgICAgIGFyaWEtaGlkZGVuPVwidHJ1ZVwiXG4gICAgICAgID5cbiAgICAgICAgICBSXG4gICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPHN0cm9uZz5SdWtoIEFJPC9zdHJvbmc+XG4gICAgICA8L2Rpdj5cbiAgICAgIHtjb21wbGV0ZSA/IChcbiAgICAgICAgPD5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInJ1a2gtYW5zd2VyLXRleHQgdGV4dC1bMTRweF0gbGVhZGluZy1bMS44NV0gYnJlYWstd29yZHMgd2hpdGVzcGFjZS1wcmUtd3JhcFwiPlxuICAgICAgICAgICAgPE1hcmtkb3duTWVzc2FnZSBjb250ZW50PXtyZXBseS50ZXh0fSAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIHtyZXBseS5jb250ZXh0X3RydW5jYXRlZCAmJiAoXG4gICAgICAgICAgICA8cCBjbGFzc05hbWU9e2Ake2N3TXV0ZWRDbGFzc30gbXQtMmB9PlxuICAgICAgICAgICAgICBUaGlzIGFuc3dlciB1c2VkIHRoZSBtb3N0IHJlY2VudCBtZXNzYWdlcyB0aGF0IGZpdCBpbiB0aGVcbiAgICAgICAgICAgICAgY29udmVyc2F0aW9uIGNvbnRleHQuXG4gICAgICAgICAgICA8L3A+XG4gICAgICAgICAgKX1cbiAgICAgICAgICB7Qm9vbGVhbihyZXBseS5zb3VyY2VzPy5sZW5ndGgpICYmIChcbiAgICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgICAgY2xhc3NOYW1lPVwibXQtMyB0ZXh0LVsxMnB4XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIlxuICAgICAgICAgICAgICBhcmlhLWxhYmVsPVwiQW5zd2VyIHNvdXJjZXNcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICA8c3Ryb25nIGNsYXNzTmFtZT1cInRleHQtZm9yZWdyb3VuZFwiPlNvdXJjZXM8L3N0cm9uZz5cbiAgICAgICAgICAgICAgPHVsIGNsYXNzTmFtZT1cIm10LTEgbWItMCBwbC00XCI+XG4gICAgICAgICAgICAgICAge3JlcGx5LnNvdXJjZXMhLm1hcCgoc291cmNlKSA9PiAoXG4gICAgICAgICAgICAgICAgICA8bGkga2V5PXtzb3VyY2Uuc291cmNlX2lkfT5cbiAgICAgICAgICAgICAgICAgICAgPHNwYW4+e3NvdXJjZS5sYWJlbH08L3NwYW4+e1wiIFwifVxuICAgICAgICAgICAgICAgICAgICA8c21hbGw+W3tzb3VyY2Uuc291cmNlX2lkfV08L3NtYWxsPlxuICAgICAgICAgICAgICAgICAgPC9saT5cbiAgICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgICAgPC91bD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICl9XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIm10LTIgZ2FwLTIgZmxleCBmbGV4LXdyYXAgaXRlbXMtY2VudGVyXCI+XG4gICAgICAgICAgICA8QnV0dG9uXG4gICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICBjbGFzc05hbWU9e2Ake2N3VGV4dEJ0bkNsYXNzfSBtaW4taC1bNDRweF1gfVxuICAgICAgICAgICAgICBhcmlhLWxhYmVsPVwiQ29weSBBSSByZXBseVwiXG4gICAgICAgICAgICAgIG9uQ2xpY2s9e2FzeW5jICgpID0+IHtcbiAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgYXdhaXQgbmF2aWdhdG9yLmNsaXBib2FyZC53cml0ZVRleHQocmVwbHkudGV4dCk7XG4gICAgICAgICAgICAgICAgICBzZXRDb3B5U3RhdHVzKFwiQ29waWVkXCIpO1xuICAgICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgICAgc2V0Q29weVN0YXR1cyhcbiAgICAgICAgICAgICAgICAgICAgXCJDb3VsZCBub3QgY29weS4gU2VsZWN0IHRoZSBhbnN3ZXIgdG8gY29weSBpdC5cIixcbiAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICBDb3B5IGFuc3dlclxuICAgICAgICAgICAgPC9CdXR0b24+XG4gICAgICAgICAgICA8UmVhZEFsb3VkQnV0dG9uIHRleHQ9e3JlcGx5LnRleHR9IGRpc2FibGVkPXtkaXNhYmxlZH0gLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgY2xhc3NOYW1lPVwibWwtMi41IHRleHQtWzExcHhdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiXG4gICAgICAgICAgICByb2xlPVwic3RhdHVzXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICB7Y29weVN0YXR1c31cbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgIDwvPlxuICAgICAgKSA6IGVycm9yID8gKFxuICAgICAgICA8PlxuICAgICAgICAgIHtoYXNQYXJ0aWFsVGV4dCAmJiAoXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInJ1a2gtYW5zd2VyLXRleHQgdGV4dC1bMTRweF0gbGVhZGluZy1bMS44NV0gYnJlYWstd29yZHMgd2hpdGVzcGFjZS1wcmUtd3JhcFwiPlxuICAgICAgICAgICAgICA8TWFya2Rvd25NZXNzYWdlIGNvbnRlbnQ9e3JlcGx5LnRleHR9IC8+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICApfVxuICAgICAgICAgIDxwIGNsYXNzTmFtZT17Y3dFcnJvckNsYXNzfSByb2xlPVwiYWxlcnRcIj5cbiAgICAgICAgICAgIHtlcnJvcn1cbiAgICAgICAgICA8L3A+XG4gICAgICAgICAgPEJ1dHRvblxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICBjbGFzc05hbWU9e2Ake2N3VGV4dEJ0bkNsYXNzfSBtaW4taC1bNDRweF1gfVxuICAgICAgICAgICAgYXJpYS1sYWJlbD1cIlJldHJ5IEFJIHJlcGx5XCJcbiAgICAgICAgICAgIGRpc2FibGVkPXtyZXRyeURpc2FibGVkfVxuICAgICAgICAgICAgb25DbGljaz17cmV0cnl9XG4gICAgICAgICAgPlxuICAgICAgICAgICAgQ2hlY2sgcmVwbHkgYWdhaW5cbiAgICAgICAgICA8L0J1dHRvbj5cbiAgICAgICAgPC8+XG4gICAgICApIDogaGFzUGFydGlhbFRleHQgPyAoXG4gICAgICAgIDw+XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJydWtoLWFuc3dlci10ZXh0IHRleHQtWzE0cHhdIGxlYWRpbmctWzEuODVdIGJyZWFrLXdvcmRzIHdoaXRlc3BhY2UtcHJlLXdyYXBcIj5cbiAgICAgICAgICAgIDxNYXJrZG93bk1lc3NhZ2UgY29udGVudD17cmVwbHkudGV4dH0gLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICB7cmVwbHkuY29udGV4dF90cnVuY2F0ZWQgJiYgKFxuICAgICAgICAgICAgPHAgY2xhc3NOYW1lPXtgJHtjd011dGVkQ2xhc3N9IG10LTJgfT5cbiAgICAgICAgICAgICAgVGhpcyBhbnN3ZXIgaXMgdXNpbmcgdGhlIG1vc3QgcmVjZW50IG1lc3NhZ2VzIHRoYXQgZml0IGluIHRoZVxuICAgICAgICAgICAgICBjb252ZXJzYXRpb24gY29udGV4dC5cbiAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICApfVxuICAgICAgICAgIDxwIGNsYXNzTmFtZT1cIm0tMCBtdC0yIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiIHJvbGU9XCJzdGF0dXNcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cInRyYWNraW5nLVszcHhdIHRleHQtcHJpbWFyeVwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxuICAgICAgICAgICAgICBcdTIwMjJcdTIwMjJcdTIwMjJcbiAgICAgICAgICAgIDwvc3Bhbj57XCIgXCJ9XG4gICAgICAgICAgICBSdWtoIGlzIHJlcGx5aW5nXHUyMDI2XG4gICAgICAgICAgPC9wPlxuICAgICAgICA8Lz5cbiAgICAgICkgOiBwZW5kaW5nIHx8IGdlbmVyYXRpbmcgPyAoXG4gICAgICAgIDxwIGNsYXNzTmFtZT1cIm0tMCB0ZXh0LW11dGVkLWZvcmVncm91bmRcIiByb2xlPVwic3RhdHVzXCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwidHJhY2tpbmctWzNweF0gdGV4dC1wcmltYXJ5XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XG4gICAgICAgICAgICBcdTIwMjJcdTIwMjJcdTIwMjJcbiAgICAgICAgICA8L3NwYW4+e1wiIFwifVxuICAgICAgICAgIFJ1a2ggaXMgcmVwbHlpbmdcdTIwMjZcbiAgICAgICAgPC9wPlxuICAgICAgKSA6IChcbiAgICAgICAgPHAgY2xhc3NOYW1lPXtjd0Vycm9yQ2xhc3N9IHJvbGU9XCJhbGVydFwiPlxuICAgICAgICAgIHtyZXBseT8uZXJyb3IgPz9cbiAgICAgICAgICAgIFwiVGhpcyByZXBseSBjb3VsZCBub3QgYmUgY29tcGxldGVkLiBTZW5kIGEgbmV3IG1lc3NhZ2UgdG8gdHJ5IGFnYWluLlwifVxuICAgICAgICA8L3A+XG4gICAgICApfVxuICAgIDwvc2VjdGlvbj5cbiAgKTtcbn1cbiIsICJpbXBvcnQgUmVhY3QsIHsgdHlwZSBSZWFjdE5vZGUgfSBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCBcIi4vbWFya2Rvd24tbWVzc2FnZS5jc3NcIjtcblxuY29uc3QgY29kZU1hcmtlciA9IFN0cmluZy5mcm9tQ2hhckNvZGUoOTYpO1xuY29uc3QgZmVuY2VNYXJrZXIgPSBjb2RlTWFya2VyLnJlcGVhdCgzKTtcbmNvbnN0IGlubGluZVBhdHRlcm4gPSBuZXcgUmVnRXhwKFxuICBcIihcIiArXG4gICAgY29kZU1hcmtlciArXG4gICAgXCJbXlwiICtcbiAgICBjb2RlTWFya2VyICtcbiAgICBcIlxcXFxuXStcIiArXG4gICAgY29kZU1hcmtlciArXG4gICAgXCJ8XFxcXCpcXFxcKlteKlxcXFxuXStcXFxcKlxcXFwqfF9fW15fXFxcXG5dK19ffH5+W15+XFxcXG5dK35+fFxcXFwqW14qXFxcXG5dK1xcXFwqfF9bXl9cXFxcbl0rX1wiICtcbiAgICBcInxcXFxcWyhbXlxcXFxdXFxcXG5dKylcXFxcXVxcXFwoKFteKVxcXFxzXSspKD86XFxcXHMrW1xcXCInXShbXlxcXCInXSopW1xcXCInXSk/XFxcXCkpXCIsXG4gIFwiZ1wiLFxuKTtcbmNvbnN0IG9wZW5pbmdGZW5jZVBhdHRlcm4gPSBuZXcgUmVnRXhwKFxuICBcIl5cIiArIGZlbmNlTWFya2VyICsgXCIoW0EtWmEtejAtOV8rLi1dezAsMjR9KVteXFxcXG5dKiRcIixcbik7XG5jb25zdCBjbG9zaW5nRmVuY2VQYXR0ZXJuID0gbmV3IFJlZ0V4cChcIl5cIiArIGZlbmNlTWFya2VyICsgXCJcXFxccyokXCIpO1xuXG5mdW5jdGlvbiBzYWZlSHJlZih2YWx1ZTogc3RyaW5nKTogc3RyaW5nIHwgbnVsbCB7XG4gIGNvbnN0IGNhbmRpZGF0ZSA9IHZhbHVlLnRyaW0oKTtcbiAgaWYgKFxuICAgICFjYW5kaWRhdGUgfHxcbiAgICBjYW5kaWRhdGUubGVuZ3RoID4gMjA0OCB8fFxuICAgIC9bXFxzXFxcXFxcdTAwMDAtXFx1MDAxZlxcdTAwN2ZdLy50ZXN0KGNhbmRpZGF0ZSlcbiAgKVxuICAgIHJldHVybiBudWxsO1xuICB0cnkge1xuICAgIGNvbnN0IHVybCA9IG5ldyBVUkwoY2FuZGlkYXRlKTtcbiAgICBpZiAoXG4gICAgICAhW1wiaHR0cDpcIiwgXCJodHRwczpcIiwgXCJtYWlsdG86XCJdLmluY2x1ZGVzKHVybC5wcm90b2NvbCkgfHxcbiAgICAgIHVybC51c2VybmFtZSB8fFxuICAgICAgdXJsLnBhc3N3b3JkXG4gICAgKVxuICAgICAgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIHVybC5ocmVmO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxufVxuXG5mdW5jdGlvbiBpbmxpbmVOb2Rlcyh2YWx1ZTogc3RyaW5nKTogUmVhY3ROb2RlW10ge1xuICBjb25zdCBub2RlczogUmVhY3ROb2RlW10gPSBbXTtcbiAgbGV0IGxhc3QgPSAwO1xuICBsZXQgaW5kZXggPSAwO1xuXG4gIGZvciAoY29uc3QgbWF0Y2ggb2YgdmFsdWUubWF0Y2hBbGwoaW5saW5lUGF0dGVybikpIHtcbiAgICBjb25zdCB0b2tlbiA9IG1hdGNoWzBdO1xuICAgIGNvbnN0IHN0YXJ0ID0gbWF0Y2guaW5kZXggPz8gMDtcbiAgICBpZiAoc3RhcnQgPiBsYXN0KSBub2Rlcy5wdXNoKHZhbHVlLnNsaWNlKGxhc3QsIHN0YXJ0KSk7XG5cbiAgICBpZiAodG9rZW4uc3RhcnRzV2l0aChjb2RlTWFya2VyKSkge1xuICAgICAgbm9kZXMucHVzaCg8Y29kZSBrZXk9e1wiY29kZS1cIiArIGluZGV4Kyt9Pnt0b2tlbi5zbGljZSgxLCAtMSl9PC9jb2RlPik7XG4gICAgfSBlbHNlIGlmICh0b2tlbi5zdGFydHNXaXRoKFwiKipcIikgfHwgdG9rZW4uc3RhcnRzV2l0aChcIl9fXCIpKSB7XG4gICAgICBub2Rlcy5wdXNoKFxuICAgICAgICA8c3Ryb25nIGtleT17XCJzdHJvbmctXCIgKyBpbmRleCsrfT5cbiAgICAgICAgICB7aW5saW5lTm9kZXModG9rZW4uc2xpY2UoMiwgLTIpKX1cbiAgICAgICAgPC9zdHJvbmc+LFxuICAgICAgKTtcbiAgICB9IGVsc2UgaWYgKHRva2VuLnN0YXJ0c1dpdGgoXCJ+flwiKSkge1xuICAgICAgbm9kZXMucHVzaChcbiAgICAgICAgPGRlbCBrZXk9e1wiZGVsLVwiICsgaW5kZXgrK30+e2lubGluZU5vZGVzKHRva2VuLnNsaWNlKDIsIC0yKSl9PC9kZWw+LFxuICAgICAgKTtcbiAgICB9IGVsc2UgaWYgKHRva2VuLnN0YXJ0c1dpdGgoXCIqXCIpIHx8IHRva2VuLnN0YXJ0c1dpdGgoXCJfXCIpKSB7XG4gICAgICBub2Rlcy5wdXNoKFxuICAgICAgICA8ZW0ga2V5PXtcImVtLVwiICsgaW5kZXgrK30+e2lubGluZU5vZGVzKHRva2VuLnNsaWNlKDEsIC0xKSl9PC9lbT4sXG4gICAgICApO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBsYWJlbCA9IG1hdGNoWzJdID8/IHRva2VuO1xuICAgICAgY29uc3QgaHJlZiA9IHNhZmVIcmVmKG1hdGNoWzNdID8/IFwiXCIpO1xuICAgICAgbm9kZXMucHVzaChcbiAgICAgICAgaHJlZiA/IChcbiAgICAgICAgICA8YVxuICAgICAgICAgICAga2V5PXtcImxpbmstXCIgKyBpbmRleCsrfVxuICAgICAgICAgICAgaHJlZj17aHJlZn1cbiAgICAgICAgICAgIHRhcmdldD17aHJlZi5zdGFydHNXaXRoKFwibWFpbHRvOlwiKSA/IHVuZGVmaW5lZCA6IFwiX2JsYW5rXCJ9XG4gICAgICAgICAgICByZWw9XCJub29wZW5lciBub3JlZmVycmVyXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICB7bGFiZWx9XG4gICAgICAgICAgPC9hPlxuICAgICAgICApIDogKFxuICAgICAgICAgIGxhYmVsXG4gICAgICAgICksXG4gICAgICApO1xuICAgIH1cbiAgICBsYXN0ID0gc3RhcnQgKyB0b2tlbi5sZW5ndGg7XG4gIH1cblxuICBpZiAobGFzdCA8IHZhbHVlLmxlbmd0aCkgbm9kZXMucHVzaCh2YWx1ZS5zbGljZShsYXN0KSk7XG4gIHJldHVybiBub2Rlcztcbn1cblxuZnVuY3Rpb24gdGFibGVDZWxscyhsaW5lOiBzdHJpbmcpOiBzdHJpbmdbXSB7XG4gIHJldHVybiBsaW5lXG4gICAgLnRyaW0oKVxuICAgIC5yZXBsYWNlKC9eXFx8LywgXCJcIilcbiAgICAucmVwbGFjZSgvXFx8JC8sIFwiXCIpXG4gICAgLnNwbGl0KFwifFwiKVxuICAgIC5tYXAoKGNlbGwpID0+IGNlbGwudHJpbSgpKTtcbn1cblxuZnVuY3Rpb24gaXNUYWJsZVNlcGFyYXRvcihsaW5lOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgY29uc3QgY2VsbHMgPSB0YWJsZUNlbGxzKGxpbmUpO1xuICByZXR1cm4gY2VsbHMubGVuZ3RoID49IDIgJiYgY2VsbHMuZXZlcnkoKGNlbGwpID0+IC9eOj8tezMsfTo/JC8udGVzdChjZWxsKSk7XG59XG5cbmZ1bmN0aW9uIGlzVGFibGVBdChsaW5lczogc3RyaW5nW10sIGluZGV4OiBudW1iZXIpOiBib29sZWFuIHtcbiAgcmV0dXJuIChcbiAgICBpbmRleCArIDEgPCBsaW5lcy5sZW5ndGggJiZcbiAgICBsaW5lc1tpbmRleF0uaW5jbHVkZXMoXCJ8XCIpICYmXG4gICAgaXNUYWJsZVNlcGFyYXRvcihsaW5lc1tpbmRleCArIDFdKVxuICApO1xufVxuXG5mdW5jdGlvbiBpc0hvcml6b250YWxSdWxlKGxpbmU6IHN0cmluZyk6IGJvb2xlYW4ge1xuICByZXR1cm4gL14oPzotezMsfXxfezMsfXxcXCp7Myx9KVxccyokLy50ZXN0KGxpbmUudHJpbSgpKTtcbn1cblxuZnVuY3Rpb24gaXNMaXN0TGluZShsaW5lOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgcmV0dXJuIC9eXFxzKig/OlstKitdXFxzK3xcXGQrWy4pXVxccyspLy50ZXN0KGxpbmUpO1xufVxuXG5mdW5jdGlvbiBzdGFydHNCbG9jayhsaW5lczogc3RyaW5nW10sIGluZGV4OiBudW1iZXIpOiBib29sZWFuIHtcbiAgY29uc3QgbGluZSA9IGxpbmVzW2luZGV4XSA/PyBcIlwiO1xuICByZXR1cm4gKFxuICAgIGxpbmUuc3RhcnRzV2l0aChmZW5jZU1hcmtlcikgfHxcbiAgICAvXiN7MSw2fVxccysvLnRlc3QobGluZSkgfHxcbiAgICAvXj5cXHM/Ly50ZXN0KGxpbmUpIHx8XG4gICAgaXNIb3Jpem9udGFsUnVsZShsaW5lKSB8fFxuICAgIGlzTGlzdExpbmUobGluZSkgfHxcbiAgICBpc1RhYmxlQXQobGluZXMsIGluZGV4KVxuICApO1xufVxuXG5mdW5jdGlvbiByZW5kZXJCbG9ja3Moc291cmNlOiBzdHJpbmcsIHByZWZpeCA9IFwiYmxvY2tcIik6IFJlYWN0Tm9kZVtdIHtcbiAgY29uc3QgbGluZXMgPSBzb3VyY2UucmVwbGFjZSgvXFxyXFxuPy9nLCBcIlxcblwiKS5zcGxpdChcIlxcblwiKTtcbiAgY29uc3QgYmxvY2tzOiBSZWFjdE5vZGVbXSA9IFtdO1xuICBsZXQgaW5kZXggPSAwO1xuICBsZXQgYmxvY2tJbmRleCA9IDA7XG5cbiAgd2hpbGUgKGluZGV4IDwgbGluZXMubGVuZ3RoKSB7XG4gICAgY29uc3QgbGluZSA9IGxpbmVzW2luZGV4XTtcbiAgICBpZiAoIWxpbmUudHJpbSgpKSB7XG4gICAgICBpbmRleCArPSAxO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgY29uc3QgZmVuY2UgPSBsaW5lLm1hdGNoKG9wZW5pbmdGZW5jZVBhdHRlcm4pO1xuICAgIGlmIChmZW5jZSkge1xuICAgICAgY29uc3QgbGFuZ3VhZ2UgPSBmZW5jZVsxXTtcbiAgICAgIGNvbnN0IGNvZGU6IHN0cmluZ1tdID0gW107XG4gICAgICBpbmRleCArPSAxO1xuICAgICAgd2hpbGUgKGluZGV4IDwgbGluZXMubGVuZ3RoICYmICFjbG9zaW5nRmVuY2VQYXR0ZXJuLnRlc3QobGluZXNbaW5kZXhdKSkge1xuICAgICAgICBjb2RlLnB1c2gobGluZXNbaW5kZXhdKTtcbiAgICAgICAgaW5kZXggKz0gMTtcbiAgICAgIH1cbiAgICAgIGlmIChpbmRleCA8IGxpbmVzLmxlbmd0aCkgaW5kZXggKz0gMTtcbiAgICAgIGNvbnN0IGNsYXNzTmFtZSA9IGxhbmd1YWdlID8gXCJsYW5ndWFnZS1cIiArIGxhbmd1YWdlIDogdW5kZWZpbmVkO1xuICAgICAgYmxvY2tzLnB1c2goXG4gICAgICAgIDxwcmUga2V5PXtwcmVmaXggKyBcIi1jb2RlLVwiICsgYmxvY2tJbmRleCsrfT5cbiAgICAgICAgICA8Y29kZSBjbGFzc05hbWU9e2NsYXNzTmFtZX0+e2NvZGUuam9pbihcIlxcblwiKX08L2NvZGU+XG4gICAgICAgIDwvcHJlPixcbiAgICAgICk7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG5cbiAgICBjb25zdCBoZWFkaW5nID0gbGluZS5tYXRjaCgvXigjezEsNn0pXFxzKyguKz8pXFxzKiMqXFxzKiQvKTtcbiAgICBpZiAoaGVhZGluZykge1xuICAgICAgY29uc3QgdGFnID0gKFwiaFwiICsgaGVhZGluZ1sxXS5sZW5ndGgpIGFzXG4gICAgICAgIFwiaDFcIiB8IFwiaDJcIiB8IFwiaDNcIiB8IFwiaDRcIiB8IFwiaDVcIiB8IFwiaDZcIjtcbiAgICAgIGJsb2Nrcy5wdXNoKFxuICAgICAgICBSZWFjdC5jcmVhdGVFbGVtZW50KFxuICAgICAgICAgIHRhZyxcbiAgICAgICAgICB7IGtleTogcHJlZml4ICsgXCItaGVhZGluZy1cIiArIGJsb2NrSW5kZXgrKyB9LFxuICAgICAgICAgIGlubGluZU5vZGVzKGhlYWRpbmdbMl0pLFxuICAgICAgICApLFxuICAgICAgKTtcbiAgICAgIGluZGV4ICs9IDE7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG5cbiAgICBpZiAoaXNIb3Jpem9udGFsUnVsZShsaW5lKSkge1xuICAgICAgYmxvY2tzLnB1c2goPGhyIGtleT17cHJlZml4ICsgXCItaHItXCIgKyBibG9ja0luZGV4Kyt9IC8+KTtcbiAgICAgIGluZGV4ICs9IDE7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG5cbiAgICBpZiAoL14+XFxzPy8udGVzdChsaW5lKSkge1xuICAgICAgY29uc3QgcXVvdGU6IHN0cmluZ1tdID0gW107XG4gICAgICB3aGlsZSAoaW5kZXggPCBsaW5lcy5sZW5ndGggJiYgL14+XFxzPy8udGVzdChsaW5lc1tpbmRleF0pKSB7XG4gICAgICAgIHF1b3RlLnB1c2gobGluZXNbaW5kZXhdLnJlcGxhY2UoL14+XFxzPy8sIFwiXCIpKTtcbiAgICAgICAgaW5kZXggKz0gMTtcbiAgICAgIH1cbiAgICAgIGJsb2Nrcy5wdXNoKFxuICAgICAgICA8YmxvY2txdW90ZSBrZXk9e3ByZWZpeCArIFwiLXF1b3RlLVwiICsgYmxvY2tJbmRleCsrfT5cbiAgICAgICAgICB7cmVuZGVyQmxvY2tzKHF1b3RlLmpvaW4oXCJcXG5cIiksIHByZWZpeCArIFwiLXF1b3RlXCIpfVxuICAgICAgICA8L2Jsb2NrcXVvdGU+LFxuICAgICAgKTtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cblxuICAgIGlmIChpc0xpc3RMaW5lKGxpbmUpKSB7XG4gICAgICBjb25zdCBvcmRlcmVkID0gL15cXHMqXFxkK1suKV1cXHMrLy50ZXN0KGxpbmUpO1xuICAgICAgY29uc3QgaXRlbXM6IHN0cmluZ1tdID0gW107XG4gICAgICBsZXQgc3RhcnQgPSAxO1xuICAgICAgd2hpbGUgKFxuICAgICAgICBpbmRleCA8IGxpbmVzLmxlbmd0aCAmJlxuICAgICAgICBpc0xpc3RMaW5lKGxpbmVzW2luZGV4XSkgJiZcbiAgICAgICAgL15cXHMqXFxkK1suKV1cXHMrLy50ZXN0KGxpbmVzW2luZGV4XSkgPT09IG9yZGVyZWRcbiAgICAgICkge1xuICAgICAgICBjb25zdCBjdXJyZW50ID0gbGluZXNbaW5kZXhdO1xuICAgICAgICBpZiAoaXRlbXMubGVuZ3RoID09PSAwICYmIG9yZGVyZWQpXG4gICAgICAgICAgc3RhcnQgPSBOdW1iZXIoY3VycmVudC5tYXRjaCgvXlxccyooXFxkKykvKT8uWzFdID8/IDEpO1xuICAgICAgICBpdGVtcy5wdXNoKGN1cnJlbnQucmVwbGFjZSgvXlxccyooPzpbLSorXVxccyt8XFxkK1suKV1cXHMrKS8sIFwiXCIpKTtcbiAgICAgICAgaW5kZXggKz0gMTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGNoaWxkcmVuID0gaXRlbXMubWFwKChpdGVtLCBpdGVtSW5kZXgpID0+IChcbiAgICAgICAgPGxpIGtleT17cHJlZml4ICsgXCItaXRlbS1cIiArIGl0ZW1JbmRleH0+e2lubGluZU5vZGVzKGl0ZW0pfTwvbGk+XG4gICAgICApKTtcbiAgICAgIGJsb2Nrcy5wdXNoKFxuICAgICAgICBvcmRlcmVkID8gKFxuICAgICAgICAgIDxvbCBrZXk9e3ByZWZpeCArIFwiLWxpc3QtXCIgKyBibG9ja0luZGV4Kyt9IHN0YXJ0PXtzdGFydH0+XG4gICAgICAgICAgICB7Y2hpbGRyZW59XG4gICAgICAgICAgPC9vbD5cbiAgICAgICAgKSA6IChcbiAgICAgICAgICA8dWwga2V5PXtwcmVmaXggKyBcIi1saXN0LVwiICsgYmxvY2tJbmRleCsrfT57Y2hpbGRyZW59PC91bD5cbiAgICAgICAgKSxcbiAgICAgICk7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG5cbiAgICBpZiAoaXNUYWJsZUF0KGxpbmVzLCBpbmRleCkpIHtcbiAgICAgIGNvbnN0IGhlYWRlcnMgPSB0YWJsZUNlbGxzKGxpbmVzW2luZGV4XSk7XG4gICAgICBpbmRleCArPSAyO1xuICAgICAgY29uc3Qgcm93czogc3RyaW5nW11bXSA9IFtdO1xuICAgICAgd2hpbGUgKFxuICAgICAgICBpbmRleCA8IGxpbmVzLmxlbmd0aCAmJlxuICAgICAgICBsaW5lc1tpbmRleF0udHJpbSgpICYmXG4gICAgICAgIGxpbmVzW2luZGV4XS5pbmNsdWRlcyhcInxcIilcbiAgICAgICkge1xuICAgICAgICByb3dzLnB1c2godGFibGVDZWxscyhsaW5lc1tpbmRleF0pKTtcbiAgICAgICAgaW5kZXggKz0gMTtcbiAgICAgIH1cbiAgICAgIGJsb2Nrcy5wdXNoKFxuICAgICAgICA8ZGl2XG4gICAgICAgICAgY2xhc3NOYW1lPVwicnVraC1tYXJrZG93bi10YWJsZS1zY3JvbGxcIlxuICAgICAgICAgIHJvbGU9XCJyZWdpb25cIlxuICAgICAgICAgIGFyaWEtbGFiZWw9XCJTY3JvbGxhYmxlIHRhYmxlXCJcbiAgICAgICAgICB0YWJJbmRleD17MH1cbiAgICAgICAgICBrZXk9e3ByZWZpeCArIFwiLXRhYmxlLVwiICsgYmxvY2tJbmRleCsrfVxuICAgICAgICA+XG4gICAgICAgICAgPHRhYmxlPlxuICAgICAgICAgICAgPHRoZWFkPlxuICAgICAgICAgICAgICA8dHI+XG4gICAgICAgICAgICAgICAge2hlYWRlcnMubWFwKChjZWxsLCBjZWxsSW5kZXgpID0+IChcbiAgICAgICAgICAgICAgICAgIDx0aCBrZXk9e2NlbGxJbmRleH0+e2lubGluZU5vZGVzKGNlbGwpfTwvdGg+XG4gICAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICAgIDwvdHI+XG4gICAgICAgICAgICA8L3RoZWFkPlxuICAgICAgICAgICAgPHRib2R5PlxuICAgICAgICAgICAgICB7cm93cy5tYXAoKHJvdywgcm93SW5kZXgpID0+IChcbiAgICAgICAgICAgICAgICA8dHIga2V5PXtyb3dJbmRleH0+XG4gICAgICAgICAgICAgICAgICB7aGVhZGVycy5tYXAoKF8sIGNlbGxJbmRleCkgPT4gKFxuICAgICAgICAgICAgICAgICAgICA8dGQga2V5PXtjZWxsSW5kZXh9PntpbmxpbmVOb2Rlcyhyb3dbY2VsbEluZGV4XSA/PyBcIlwiKX08L3RkPlxuICAgICAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICAgICAgPC90cj5cbiAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICA8L3Rib2R5PlxuICAgICAgICAgIDwvdGFibGU+XG4gICAgICAgIDwvZGl2PixcbiAgICAgICk7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG5cbiAgICBjb25zdCBwYXJhZ3JhcGggPSBbbGluZS50cmltKCldO1xuICAgIGluZGV4ICs9IDE7XG4gICAgd2hpbGUgKFxuICAgICAgaW5kZXggPCBsaW5lcy5sZW5ndGggJiZcbiAgICAgIGxpbmVzW2luZGV4XS50cmltKCkgJiZcbiAgICAgICFzdGFydHNCbG9jayhsaW5lcywgaW5kZXgpXG4gICAgKSB7XG4gICAgICBwYXJhZ3JhcGgucHVzaChsaW5lc1tpbmRleF0udHJpbSgpKTtcbiAgICAgIGluZGV4ICs9IDE7XG4gICAgfVxuICAgIGJsb2Nrcy5wdXNoKFxuICAgICAgPHAga2V5PXtwcmVmaXggKyBcIi1wYXJhZ3JhcGgtXCIgKyBibG9ja0luZGV4Kyt9PlxuICAgICAgICB7aW5saW5lTm9kZXMocGFyYWdyYXBoLmpvaW4oXCIgXCIpKX1cbiAgICAgIDwvcD4sXG4gICAgKTtcbiAgfVxuXG4gIHJldHVybiBibG9ja3M7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIE1hcmtkb3duTWVzc2FnZSh7IGNvbnRlbnQgfTogeyBjb250ZW50OiBzdHJpbmcgfSkge1xuICByZXR1cm4gKFxuICAgIDxkaXYgY2xhc3NOYW1lPVwicnVraC1tYXJrZG93blwiIGRpcj1cImF1dG9cIj5cbiAgICAgIHtyZW5kZXJCbG9ja3MoY29udGVudCB8fCBcIlwiKX1cbiAgICA8L2Rpdj5cbiAgKTtcbn1cbiIsICJpbXBvcnQgeyBCdXR0b24gfSBmcm9tIFwiQHJ1a2gvZGVzaWduLXN5c3RlbVwiO1xuaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQge1xuICBjYW5jZWxTcGVlY2hTeW50aGVzaXMsXG4gIGNyZWF0ZVNwZWVjaFV0dGVyYW5jZSxcbiAgaGFzQnJvd3NlclNwZWVjaFN5bnRoZXNpcyxcbiAgcmVzb2x2ZVNwZWVjaExhbmd1YWdlLFxuICB0eXBlIFNwZWVjaFN5bnRoZXNpc0hvc3QsXG59IGZyb20gXCIuL3NwZWVjaFwiO1xuXG5mdW5jdGlvbiBicm93c2VyU3BlZWNoSG9zdCgpOiBTcGVlY2hTeW50aGVzaXNIb3N0IHwgdW5kZWZpbmVkIHtcbiAgaWYgKHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybiB1bmRlZmluZWQ7XG4gIHJldHVybiB3aW5kb3cgYXMgdW5rbm93biBhcyBTcGVlY2hTeW50aGVzaXNIb3N0O1xufVxuXG5mdW5jdGlvbiBTcGVha2VySWNvbih7IHNwZWFraW5nIH06IHsgc3BlYWtpbmc6IGJvb2xlYW4gfSkge1xuICByZXR1cm4gKFxuICAgIDxzdmcgYXJpYS1oaWRkZW49XCJ0cnVlXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCI+XG4gICAgICA8cGF0aFxuICAgICAgICBkPVwiTTQgOXY2aDRsNSA0VjVMOCA5SDRaXCJcbiAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgc3Ryb2tlV2lkdGg9XCIxLjZcIlxuICAgICAgICBzdHJva2VMaW5lam9pbj1cInJvdW5kXCJcbiAgICAgIC8+XG4gICAgICB7c3BlYWtpbmcgPyAoXG4gICAgICAgIDxwYXRoXG4gICAgICAgICAgZD1cIm0xNiA5IDUgNm0wLTYtNSA2XCJcbiAgICAgICAgICBzdHJva2U9XCJjdXJyZW50Q29sb3JcIlxuICAgICAgICAgIHN0cm9rZVdpZHRoPVwiMS42XCJcbiAgICAgICAgICBzdHJva2VMaW5lY2FwPVwicm91bmRcIlxuICAgICAgICAvPlxuICAgICAgKSA6IChcbiAgICAgICAgPD5cbiAgICAgICAgICA8cGF0aFxuICAgICAgICAgICAgZD1cIk0xNiA5YTQgNCAwIDAgMSAwIDZNMTguNSA2LjVhNy41IDcuNSAwIDAgMSAwIDExXCJcbiAgICAgICAgICAgIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiXG4gICAgICAgICAgICBzdHJva2VXaWR0aD1cIjEuNlwiXG4gICAgICAgICAgICBzdHJva2VMaW5lY2FwPVwicm91bmRcIlxuICAgICAgICAgIC8+XG4gICAgICAgIDwvPlxuICAgICAgKX1cbiAgICA8L3N2Zz5cbiAgKTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gUmVhZEFsb3VkQnV0dG9uKHtcbiAgdGV4dCxcbiAgZGlzYWJsZWQsXG59OiB7XG4gIHRleHQ6IHN0cmluZztcbiAgZGlzYWJsZWQ6IGJvb2xlYW47XG59KSB7XG4gIGNvbnN0IFtzcGVha2luZywgc2V0U3BlYWtpbmddID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBbc3RhdHVzLCBzZXRTdGF0dXNdID0gdXNlU3RhdGUoXCJcIik7XG4gIGNvbnN0IHV0dGVyYW5jZVJlZiA9IHVzZVJlZjxTcGVlY2hTeW50aGVzaXNVdHRlcmFuY2UgfCBudWxsPihudWxsKTtcbiAgY29uc3QgaG9zdCA9IGJyb3dzZXJTcGVlY2hIb3N0KCk7XG4gIGNvbnN0IHN1cHBvcnRlZCA9IGhhc0Jyb3dzZXJTcGVlY2hTeW50aGVzaXMoaG9zdCk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBzZXRTcGVha2luZyhmYWxzZSk7XG4gICAgc2V0U3RhdHVzKFwiXCIpO1xuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBpZiAodXR0ZXJhbmNlUmVmLmN1cnJlbnQpIHtcbiAgICAgICAgdXR0ZXJhbmNlUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgICBjYW5jZWxTcGVlY2hTeW50aGVzaXMoaG9zdCk7XG4gICAgICB9XG4gICAgfTtcbiAgfSwgW3RleHRdKTtcblxuICBmdW5jdGlvbiB0b2dnbGUoKSB7XG4gICAgaWYgKHNwZWFraW5nKSB7XG4gICAgICB1dHRlcmFuY2VSZWYuY3VycmVudCA9IG51bGw7XG4gICAgICBjYW5jZWxTcGVlY2hTeW50aGVzaXMoaG9zdCk7XG4gICAgICBzZXRTcGVha2luZyhmYWxzZSk7XG4gICAgICBzZXRTdGF0dXMoXCJSZWFkaW5nIHN0b3BwZWQuXCIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBkZXZpY2VMb2NhbGUgPVxuICAgICAgdHlwZW9mIG5hdmlnYXRvciAhPT0gXCJ1bmRlZmluZWRcIiA/IG5hdmlnYXRvci5sYW5ndWFnZSA6IFwiZW4tVVNcIjtcbiAgICBjb25zdCBjb250YWluc0JhbmdsYSA9IEFycmF5LmZyb20odGV4dCkuc29tZSgoY2hhcmFjdGVyKSA9PiB7XG4gICAgICBjb25zdCBjb2RlUG9pbnQgPSBjaGFyYWN0ZXIuY29kZVBvaW50QXQoMCkgPz8gMDtcbiAgICAgIHJldHVybiBjb2RlUG9pbnQgPj0gMHgwOTgwICYmIGNvZGVQb2ludCA8PSAweDA5ZmY7XG4gICAgfSk7XG4gICAgY29uc3QgbG9jYWxlID0gY29udGFpbnNCYW5nbGEgPyBcImJuLUJEXCIgOiBkZXZpY2VMb2NhbGU7XG4gICAgbGV0IHV0dGVyYW5jZTogU3BlZWNoU3ludGhlc2lzVXR0ZXJhbmNlIHwgbnVsbDtcbiAgICB0cnkge1xuICAgICAgdXR0ZXJhbmNlID0gY3JlYXRlU3BlZWNoVXR0ZXJhbmNlKFxuICAgICAgICBob3N0LFxuICAgICAgICB0ZXh0LFxuICAgICAgICByZXNvbHZlU3BlZWNoTGFuZ3VhZ2UoXCJkZXZpY2VcIiwgbG9jYWxlKSxcbiAgICAgICk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBzZXRTdGF0dXMoXG4gICAgICAgIFwiQ291bGQgbm90IHN0YXJ0IHJlYWQgYWxvdWQuIENoZWNrIHlvdXIgZGV2aWNlIHNwZWVjaCBzZXR0aW5ncyBhbmQgdHJ5IGFnYWluLlwiLFxuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKCF1dHRlcmFuY2UpIHtcbiAgICAgIHNldFN0YXR1cyhcIlJlYWQgYWxvdWQgaXMgbm90IHN1cHBvcnRlZCBpbiB0aGlzIGJyb3dzZXIuXCIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB1dHRlcmFuY2Uub25lbmQgPSAoKSA9PiB7XG4gICAgICBpZiAodXR0ZXJhbmNlUmVmLmN1cnJlbnQgIT09IHV0dGVyYW5jZSkgcmV0dXJuO1xuICAgICAgdXR0ZXJhbmNlUmVmLmN1cnJlbnQgPSBudWxsO1xuICAgICAgc2V0U3BlYWtpbmcoZmFsc2UpO1xuICAgICAgc2V0U3RhdHVzKFwiRmluaXNoZWQgcmVhZGluZy5cIik7XG4gICAgfTtcbiAgICB1dHRlcmFuY2Uub25lcnJvciA9ICgpID0+IHtcbiAgICAgIGlmICh1dHRlcmFuY2VSZWYuY3VycmVudCAhPT0gdXR0ZXJhbmNlKSByZXR1cm47XG4gICAgICB1dHRlcmFuY2VSZWYuY3VycmVudCA9IG51bGw7XG4gICAgICBzZXRTcGVha2luZyhmYWxzZSk7XG4gICAgICBzZXRTdGF0dXMoXCJDb3VsZCBub3QgcmVhZCB0aGlzIGFuc3dlciBhbG91ZC4gVHJ5IGFnYWluLlwiKTtcbiAgICB9O1xuICAgIHV0dGVyYW5jZVJlZi5jdXJyZW50ID0gdXR0ZXJhbmNlO1xuICAgIHNldFNwZWFraW5nKHRydWUpO1xuICAgIHNldFN0YXR1cyhcIlJlYWRpbmcgYW5zd2VyIGFsb3VkLlwiKTtcbiAgfVxuXG4gIHJldHVybiAoXG4gICAgPHNwYW4gY2xhc3NOYW1lPVwibWluLXctMCBnYXAtMiBmbGV4IGZsZXgtd3JhcCBpdGVtcy1jZW50ZXJcIj5cbiAgICAgIDxCdXR0b25cbiAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgIGNsYXNzTmFtZT1cImN3LXRleHQtYnV0dG9uIHB4LTMgcHktMiBmb250LW1lZGl1bSBbJl9zdmddOnNpemUtNCBpbmxpbmUtZmxleCBtaW4taC1bNDRweF0gY3Vyc29yLXBvaW50ZXIgaXRlbXMtY2VudGVyIGdhcC1bN3B4XSByb3VuZGVkLWZ1bGwgYm9yZGVyIGJvcmRlci1ib3JkZXIgYmctY2FyZCB0ZXh0LVsxMnB4XSB0ZXh0LXByaW1hcnkgaG92ZXI6YmctcHJpbWFyeS1zb2Z0IGRpc2FibGVkOmN1cnNvci1ub3QtYWxsb3dlZCBkaXNhYmxlZDpvcGFjaXR5LTU1IFsmX3N2Z106c2hyaW5rLTBcIlxuICAgICAgICBhcmlhLWxhYmVsPXtzcGVha2luZyA/IFwiU3RvcCByZWFkaW5nIGFsb3VkXCIgOiBcIlJlYWQgQUkgcmVwbHkgYWxvdWRcIn1cbiAgICAgICAgYXJpYS1wcmVzc2VkPXtzcGVha2luZ31cbiAgICAgICAgZGlzYWJsZWQ9e2Rpc2FibGVkIHx8ICFzdXBwb3J0ZWR9XG4gICAgICAgIHRpdGxlPXtcbiAgICAgICAgICBzdXBwb3J0ZWRcbiAgICAgICAgICAgID8gc3BlYWtpbmdcbiAgICAgICAgICAgICAgPyBcIlN0b3AgcmVhZGluZyBhbG91ZFwiXG4gICAgICAgICAgICAgIDogXCJSZWFkIHRoaXMgYW5zd2VyIGFsb3VkXCJcbiAgICAgICAgICAgIDogXCJSZWFkIGFsb3VkIGlzIG5vdCBzdXBwb3J0ZWQgaW4gdGhpcyBicm93c2VyXCJcbiAgICAgICAgfVxuICAgICAgICBvbkNsaWNrPXt0b2dnbGV9XG4gICAgICA+XG4gICAgICAgIDxTcGVha2VySWNvbiBzcGVha2luZz17c3BlYWtpbmd9IC8+XG4gICAgICAgIDxzcGFuPntzcGVha2luZyA/IFwiU3RvcCByZWFkaW5nXCIgOiBcIlJlYWQgYWxvdWRcIn08L3NwYW4+XG4gICAgICA8L0J1dHRvbj5cbiAgICAgIHtzdGF0dXMgJiYgKFxuICAgICAgICA8c3BhblxuICAgICAgICAgIGNsYXNzTmFtZT1cIm1pbi13LTAgZmxleC1bMV8wXzEwMCVdIHRleHQtWzExcHhdIGxlYWRpbmctWzEuNDVdIGJyZWFrLXdvcmRzIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiXG4gICAgICAgICAgcm9sZT1cInN0YXR1c1wiXG4gICAgICAgICAgYXJpYS1saXZlPVwicG9saXRlXCJcbiAgICAgICAgPlxuICAgICAgICAgIHtzdGF0dXN9XG4gICAgICAgIDwvc3Bhbj5cbiAgICAgICl9XG4gICAgICB7IXN1cHBvcnRlZCAmJiAoXG4gICAgICAgIDxzcGFuXG4gICAgICAgICAgY2xhc3NOYW1lPVwibWluLXctMCBmbGV4LVsxXzBfMTAwJV0gdGV4dC1bMTFweF0gbGVhZGluZy1bMS40NV0gYnJlYWstd29yZHMgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCJcbiAgICAgICAgICByb2xlPVwic3RhdHVzXCJcbiAgICAgICAgPlxuICAgICAgICAgIFJlYWQgYWxvdWQgaXMgbm90IHN1cHBvcnRlZCBpbiB0aGlzIGJyb3dzZXIuXG4gICAgICAgIDwvc3Bhbj5cbiAgICAgICl9XG4gICAgPC9zcGFuPlxuICApO1xufVxuIiwgIi8qKiBCcm93c2VyLW5hdGl2ZSB2b2ljZSBoZWxwZXJzLiBSdWtoIGRvZXMgbm90IHVwbG9hZCBvciBwZXJzaXN0IHJhdyBhdWRpbzsgYnJvd3NlciBzcGVlY2ggc2VydmljZXMgbWF5IHByb2Nlc3MgaXQgdW5kZXIgdGhlaXIgb3duIHBvbGljeS4gKi9cbmV4cG9ydCB0eXBlIFNwZWVjaExhbmd1YWdlQ2hvaWNlID0gXCJkZXZpY2VcIiB8IFwiYm4tQkRcIiB8IFwiZW4tVVNcIjtcbmV4cG9ydCB0eXBlIFNwZWVjaFJlY29nbml0aW9uUmVzdWx0ID0ge1xuICBpc0ZpbmFsOiBib29sZWFuO1xuICAwPzogeyB0cmFuc2NyaXB0Pzogc3RyaW5nIH07XG59O1xuZXhwb3J0IHR5cGUgU3BlZWNoUmVjb2duaXRpb25SZXN1bHRFdmVudCA9IHtcbiAgcmVzdWx0SW5kZXg6IG51bWJlcjtcbiAgcmVzdWx0czogQXJyYXlMaWtlPFNwZWVjaFJlY29nbml0aW9uUmVzdWx0Pjtcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgQnJvd3NlclNwZWVjaFJlY29nbml0aW9uIHtcbiAgbGFuZzogc3RyaW5nO1xuICBjb250aW51b3VzOiBib29sZWFuO1xuICBpbnRlcmltUmVzdWx0czogYm9vbGVhbjtcbiAgbWF4QWx0ZXJuYXRpdmVzOiBudW1iZXI7XG4gIG9ucmVzdWx0OiAoKGV2ZW50OiBTcGVlY2hSZWNvZ25pdGlvblJlc3VsdEV2ZW50KSA9PiB2b2lkKSB8IG51bGw7XG4gIG9uZXJyb3I6ICgoZXZlbnQ6IHsgZXJyb3I/OiBzdHJpbmcgfSkgPT4gdm9pZCkgfCBudWxsO1xuICBvbmVuZDogKCgpID0+IHZvaWQpIHwgbnVsbDtcbiAgc3RhcnQoKTogdm9pZDtcbiAgc3RvcCgpOiB2b2lkO1xuICBhYm9ydCgpOiB2b2lkO1xufVxuXG5leHBvcnQgdHlwZSBTcGVlY2hSZWNvZ25pdGlvbkhvc3QgPSB7XG4gIFNwZWVjaFJlY29nbml0aW9uPzogbmV3ICgpID0+IEJyb3dzZXJTcGVlY2hSZWNvZ25pdGlvbjtcbiAgd2Via2l0U3BlZWNoUmVjb2duaXRpb24/OiBuZXcgKCkgPT4gQnJvd3NlclNwZWVjaFJlY29nbml0aW9uO1xufTtcblxuZXhwb3J0IHR5cGUgU3BlZWNoUmVjb2duaXRpb25IYW5kbGVycyA9IHtcbiAgb25UcmFuc2NyaXB0KHZhbHVlOiBzdHJpbmcpOiB2b2lkO1xuICBvbkVycm9yKG1lc3NhZ2U6IHN0cmluZyk6IHZvaWQ7XG4gIG9uRW5kKCk6IHZvaWQ7XG59O1xuXG5leHBvcnQgdHlwZSBTcGVlY2hTeW50aGVzaXNIb3N0ID0ge1xuICBzcGVlY2hTeW50aGVzaXM/OiBQaWNrPFNwZWVjaFN5bnRoZXNpcywgXCJzcGVha1wiIHwgXCJjYW5jZWxcIj47XG4gIFNwZWVjaFN5bnRoZXNpc1V0dGVyYW5jZT86IG5ldyAodGV4dD86IHN0cmluZykgPT4gU3BlZWNoU3ludGhlc2lzVXR0ZXJhbmNlO1xufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGhhc0Jyb3dzZXJTcGVlY2hSZWNvZ25pdGlvbihcbiAgaG9zdD86IFNwZWVjaFJlY29nbml0aW9uSG9zdCxcbik6IGJvb2xlYW4ge1xuICByZXR1cm4gQm9vbGVhbihob3N0Py5TcGVlY2hSZWNvZ25pdGlvbiA/PyBob3N0Py53ZWJraXRTcGVlY2hSZWNvZ25pdGlvbik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVCcm93c2VyU3BlZWNoUmVjb2duaXRpb24oXG4gIGhvc3Q6IFNwZWVjaFJlY29nbml0aW9uSG9zdCB8IHVuZGVmaW5lZCxcbiAgbGFuZ3VhZ2U6IHN0cmluZyxcbiAgaGFuZGxlcnM6IFNwZWVjaFJlY29nbml0aW9uSGFuZGxlcnMsXG4pOiBCcm93c2VyU3BlZWNoUmVjb2duaXRpb24gfCBudWxsIHtcbiAgY29uc3QgUmVjb2duaXRpb24gPSBob3N0Py5TcGVlY2hSZWNvZ25pdGlvbiA/PyBob3N0Py53ZWJraXRTcGVlY2hSZWNvZ25pdGlvbjtcbiAgaWYgKCFSZWNvZ25pdGlvbikgcmV0dXJuIG51bGw7XG5cbiAgY29uc3QgcmVjb2duaXRpb24gPSBuZXcgUmVjb2duaXRpb24oKTtcbiAgcmVjb2duaXRpb24ubGFuZyA9IGxhbmd1YWdlO1xuICByZWNvZ25pdGlvbi5jb250aW51b3VzID0gdHJ1ZTtcbiAgcmVjb2duaXRpb24uaW50ZXJpbVJlc3VsdHMgPSB0cnVlO1xuICByZWNvZ25pdGlvbi5tYXhBbHRlcm5hdGl2ZXMgPSAxO1xuXG4gIC8vIEEgcmVzdWx0IGxpc3QgY29udGFpbnMgZWFybGllciBmaW5hbCBzZWdtZW50cyBhcyB3ZWxsIGFzIHRoZSBjaGFuZ2VkXG4gIC8vIHNlZ21lbnQuIFRyYWNrIGZpbmFsIGluZGV4ZXMgc28gYnJvd3NlciByZS1lbWlzc2lvbnMgY2Fubm90IGR1cGxpY2F0ZSB0ZXh0LlxuICBjb25zdCBkZWxpdmVyZWQgPSBuZXcgTWFwPG51bWJlciwgc3RyaW5nPigpO1xuICByZWNvZ25pdGlvbi5vbnJlc3VsdCA9IChldmVudCkgPT4ge1xuICAgIGNvbnN0IHN0YXJ0ID0gTWF0aC5tYXgoXG4gICAgICAwLFxuICAgICAgTWF0aC5taW4oZXZlbnQucmVzdWx0SW5kZXgsIGV2ZW50LnJlc3VsdHMubGVuZ3RoKSxcbiAgICApO1xuICAgIGZvciAobGV0IGluZGV4ID0gc3RhcnQ7IGluZGV4IDwgZXZlbnQucmVzdWx0cy5sZW5ndGg7IGluZGV4ICs9IDEpIHtcbiAgICAgIGNvbnN0IHJlc3VsdCA9IGV2ZW50LnJlc3VsdHNbaW5kZXhdO1xuICAgICAgaWYgKCFyZXN1bHQ/LmlzRmluYWwpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdHJhbnNjcmlwdCA9IHJlc3VsdFswXT8udHJhbnNjcmlwdD8udHJpbSgpO1xuICAgICAgaWYgKCF0cmFuc2NyaXB0IHx8IGRlbGl2ZXJlZC5nZXQoaW5kZXgpID09PSB0cmFuc2NyaXB0KSBjb250aW51ZTtcbiAgICAgIGRlbGl2ZXJlZC5zZXQoaW5kZXgsIHRyYW5zY3JpcHQpO1xuICAgICAgaGFuZGxlcnMub25UcmFuc2NyaXB0KHRyYW5zY3JpcHQpO1xuICAgIH1cbiAgfTtcbiAgcmVjb2duaXRpb24ub25lcnJvciA9IChldmVudCkgPT5cbiAgICBoYW5kbGVycy5vbkVycm9yKHNwZWVjaFJlY29nbml0aW9uRXJyb3JNZXNzYWdlKGV2ZW50LmVycm9yKSk7XG4gIHJlY29nbml0aW9uLm9uZW5kID0gaGFuZGxlcnMub25FbmQ7XG4gIHJldHVybiByZWNvZ25pdGlvbjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNwZWVjaFJlY29nbml0aW9uRXJyb3JNZXNzYWdlKGNvZGU/OiBzdHJpbmcpOiBzdHJpbmcge1xuICBzd2l0Y2ggKGNvZGUpIHtcbiAgICBjYXNlIFwibm90LWFsbG93ZWRcIjpcbiAgICBjYXNlIFwic2VydmljZS1ub3QtYWxsb3dlZFwiOlxuICAgICAgcmV0dXJuIFwiTWljcm9waG9uZSBwZXJtaXNzaW9uIHdhcyBkZW5pZWQgb3IgYmxvY2tlZC4gQWxsb3cgbWljcm9waG9uZSBhY2Nlc3MgaW4geW91ciBicm93c2VyIGFuZCB0cnkgYWdhaW4uXCI7XG4gICAgY2FzZSBcImF1ZGlvLWNhcHR1cmVcIjpcbiAgICAgIHJldHVybiBcIk5vIG1pY3JvcGhvbmUgd2FzIGZvdW5kLiBDb25uZWN0IG9yIGVuYWJsZSBhIG1pY3JvcGhvbmUgYW5kIHRyeSBhZ2Fpbi5cIjtcbiAgICBjYXNlIFwibm8tc3BlZWNoXCI6XG4gICAgICByZXR1cm4gXCJObyBzcGVlY2ggd2FzIGRldGVjdGVkLiBTcGVhayBjbG9zZXIgdG8gdGhlIG1pY3JvcGhvbmUgYW5kIHRyeSBhZ2Fpbi5cIjtcbiAgICBjYXNlIFwibmV0d29ya1wiOlxuICAgICAgcmV0dXJuIFwiU3BlZWNoIHJlY29nbml0aW9uIG5lZWRzIGEgbmV0d29yayBjb25uZWN0aW9uIGluIHRoaXMgYnJvd3Nlci4gQ2hlY2sgeW91ciBjb25uZWN0aW9uIGFuZCB0cnkgYWdhaW4uXCI7XG4gICAgY2FzZSBcImFib3J0ZWRcIjpcbiAgICAgIHJldHVybiBcIkRpY3RhdGlvbiB3YXMgc3RvcHBlZC5cIjtcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIFwiVm9pY2UgZGljdGF0aW9uIHN0b3BwZWQgdW5leHBlY3RlZGx5LiBZb3UgY2FuIGNvbnRpbnVlIHR5cGluZyBvciB0cnkgYWdhaW4uXCI7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVTcGVlY2hMYW5ndWFnZShcbiAgY2hvaWNlOiBTcGVlY2hMYW5ndWFnZUNob2ljZSxcbiAgZGV2aWNlTGFuZ3VhZ2UgPSBcImVuLVVTXCIsXG4pOiBzdHJpbmcge1xuICBpZiAoY2hvaWNlICE9PSBcImRldmljZVwiKSByZXR1cm4gY2hvaWNlO1xuICByZXR1cm4gZGV2aWNlTGFuZ3VhZ2UudHJpbSgpIHx8IFwiZW4tVVNcIjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhhc0Jyb3dzZXJTcGVlY2hTeW50aGVzaXMoaG9zdD86IFNwZWVjaFN5bnRoZXNpc0hvc3QpOiBib29sZWFuIHtcbiAgcmV0dXJuIEJvb2xlYW4oaG9zdD8uc3BlZWNoU3ludGhlc2lzICYmIGhvc3QuU3BlZWNoU3ludGhlc2lzVXR0ZXJhbmNlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVNwZWVjaFV0dGVyYW5jZShcbiAgaG9zdDogU3BlZWNoU3ludGhlc2lzSG9zdCB8IHVuZGVmaW5lZCxcbiAgdGV4dDogc3RyaW5nLFxuICBsYW5ndWFnZTogc3RyaW5nLFxuKTogU3BlZWNoU3ludGhlc2lzVXR0ZXJhbmNlIHwgbnVsbCB7XG4gIGlmICghaG9zdD8uc3BlZWNoU3ludGhlc2lzIHx8ICFob3N0LlNwZWVjaFN5bnRoZXNpc1V0dGVyYW5jZSB8fCAhdGV4dC50cmltKCkpXG4gICAgcmV0dXJuIG51bGw7XG4gIGhvc3Quc3BlZWNoU3ludGhlc2lzLmNhbmNlbCgpO1xuICBjb25zdCB1dHRlcmFuY2UgPSBuZXcgaG9zdC5TcGVlY2hTeW50aGVzaXNVdHRlcmFuY2UodGV4dCk7XG4gIHV0dGVyYW5jZS5sYW5nID0gbGFuZ3VhZ2U7XG4gIGhvc3Quc3BlZWNoU3ludGhlc2lzLnNwZWFrKHV0dGVyYW5jZSk7XG4gIHJldHVybiB1dHRlcmFuY2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYW5jZWxTcGVlY2hTeW50aGVzaXMoaG9zdD86IFNwZWVjaFN5bnRoZXNpc0hvc3QpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBob3N0Py5zcGVlY2hTeW50aGVzaXM/LmNhbmNlbCgpO1xuICB9IGNhdGNoIHtcbiAgICAvKiBBIGJyb3dzZXIgbWF5IGFscmVhZHkgaGF2ZSB0b3JuIGRvd24gaXRzIHNwZWVjaCBzZXJ2aWNlLiAqL1xuICB9XG59XG4iLCAiaW1wb3J0IHtcbiAgYnV0dG9uVmFyaWFudHMsXG4gIGNuLFxuICBlcnJvclN0YXRlQ2xhc3NOYW1lLFxuICBpbnB1dENsYXNzTmFtZSxcbiAgc3RhdHVzQmFkZ2VDbGFzcyxcbn0gZnJvbSBcIkBydWtoL2Rlc2lnbi1zeXN0ZW1cIjtcblxuZXhwb3J0IGNvbnN0IGN3RXllYnJvd0NsYXNzID1cbiAgXCJjdy1leWVicm93IGJsb2NrIHRleHQtcHJpbWFyeSB1cHBlcmNhc2UgdHJhY2tpbmctWzAuMTRlbV0gdGV4dC1bMTBweF0gZm9udC1ib2xkXCI7XG5cbmV4cG9ydCBjb25zdCBjd1ByaW1hcnlCdG5DbGFzcyA9IGNuKFxuICBidXR0b25WYXJpYW50cyh7IHZhcmlhbnQ6IFwiZGVmYXVsdFwiLCBzaXplOiBcImxnXCIgfSksXG4gIFwiY3ctcHJpbWFyeSBib3JkZXItMCBuby11bmRlcmxpbmVcIixcbik7XG5cbmV4cG9ydCBjb25zdCBjd1ByaW1hcnlDb21wYWN0Q2xhc3MgPSBjbihcbiAgYnV0dG9uVmFyaWFudHMoeyB2YXJpYW50OiBcImRlZmF1bHRcIiwgc2l6ZTogXCJkZWZhdWx0XCIgfSksXG4gIFwiY3ctcHJpbWFyeSBtaW4taC1bNDJweF0gdy1hdXRvIHNocmluay0wIG5vLXVuZGVybGluZVwiLFxuKTtcblxuZXhwb3J0IGNvbnN0IGN3U2Vjb25kYXJ5QnRuQ2xhc3MgPSBjbihcbiAgYnV0dG9uVmFyaWFudHMoeyB2YXJpYW50OiBcInNlY29uZGFyeVwiLCBzaXplOiBcImNvbXBhY3RcIiB9KSxcbiAgXCJjdy1zZWNvbmRhcnkgdy1hdXRvIHNocmluay0wIHJvdW5kZWQtc20gYm9yZGVyLWJvcmRlci1zdHJvbmcgdGV4dC1wcmltYXJ5IG5vLXVuZGVybGluZSBob3ZlcjpiZy1wcmltYXJ5LXNvZnRcIixcbik7XG5cbmV4cG9ydCBjb25zdCBjd1RleHRCdG5DbGFzcyA9IGNuKFxuICBidXR0b25WYXJpYW50cyh7IHZhcmlhbnQ6IFwibGlua1wiLCBzaXplOiBcImRlZmF1bHRcIiB9KSxcbiAgXCJjdy10ZXh0LWJ1dHRvbiBtaW4taC0wIHB4LTAgcHktMSBmb250LW1lZGl1bSBoLWF1dG8ganVzdGlmeS1zdGFydCB0ZXh0LWxlZnQgdGV4dC1bMTJweF1cIixcbik7XG5cbmV4cG9ydCBjb25zdCBjd0Vycm9yQ2xhc3MgPSBjbihcImN3LWVycm9yIG0tMFwiLCBlcnJvclN0YXRlQ2xhc3NOYW1lKTtcblxuZXhwb3J0IGNvbnN0IGN3Tm90aWNlQ2xhc3MgPVxuICBcImN3LW5vdGljZSBtLTAgcm91bmRlZC1bOXB4XSBiZy1wcmltYXJ5LXNvZnQgcHgtMy41IHB5LTMgdGV4dC1bMTJweF0gbGVhZGluZy1yZWxheGVkIHRleHQtcHJpbWFyeVwiO1xuXG5leHBvcnQgY29uc3QgY3dGaW5lcHJpbnRDbGFzcyA9XG4gIFwiY3ctZmluZXByaW50IG0tMCB0ZXh0LVsxMXB4XSBsZWFkaW5nLXJlbGF4ZWQgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI7XG5cbmV4cG9ydCBjb25zdCBjd011dGVkQ2xhc3MgPVxuICBcInJ1a2gtbXV0ZWQgbS0wIHRleHQtWzExcHhdIGxlYWRpbmctcmVsYXhlZCB0ZXh0LW11dGVkLWZvcmVncm91bmRcIjtcblxuZXhwb3J0IGNvbnN0IGN3RmllbGRMYWJlbENsYXNzID1cbiAgXCJncmlkIGdhcC0yIHRleHQtWzEycHhdIGZvbnQtc2VtaWJvbGQgdGV4dC1mb3JlZ3JvdW5kXCI7XG5cbmV4cG9ydCBjb25zdCBjd0lucHV0Q2xhc3MgPSBpbnB1dENsYXNzTmFtZTtcblxuZXhwb3J0IGNvbnN0IGN3VGV4dGFyZWFDbGFzcyA9IGNuKGlucHV0Q2xhc3NOYW1lLCBcIm1pbi1oLVs4MHB4XSByZXNpemUteVwiKTtcblxuZXhwb3J0IGNvbnN0IGN3Q2FyZENsYXNzID1cbiAgXCJjdy1jYXJkIHJvdW5kZWQtMnhsIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcC02IHRleHQtZm9yZWdyb3VuZCBzaGFkb3ctc20gbWF4LVs5MDBweF06cC01XCI7XG5cbmV4cG9ydCBjb25zdCBjd0NvbXBvc2VDbGFzcyA9XG4gIFwiY3ctY29tcG9zZSBtaW4tdy0wIHJvdW5kZWQtMnhsIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcC02IHRleHQtZm9yZWdyb3VuZCBzaGFkb3ctc20gbWF4LVs5MDBweF06cC01XCI7XG5cbmV4cG9ydCBjb25zdCBjd0FnZW50UnVuQ2xhc3MgPVxuICBcImN3LWFnZW50LXJ1biByb3VuZGVkLVsxNHB4XSBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1jYXJkIHAtNSB0ZXh0LWZvcmVncm91bmQgc2hhZG93LXNtIG1heC1bNjgwcHhdOnAtNFwiO1xuXG5leHBvcnQgY29uc3QgY3dFbXB0eUNsYXNzID1cbiAgXCJjdy1lbXB0eSBmbGV4IG1pbi1oLVszNDBweF0gZmxleC1jb2wgaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHJvdW5kZWQtMnhsIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcC04IHRleHQtY2VudGVyIG1heC1bNjgwcHhdOm1pbi1oLVsyNjBweF0gbWF4LVs2ODBweF06cC02XCI7XG5cbmV4cG9ydCBjb25zdCBjd0xheW91dENsYXNzID1cbiAgXCJjdy1sYXlvdXQgZ3JpZCBncmlkLWNvbHMtW21pbm1heCgyODBweCwuOWZyKV9taW5tYXgoMCwxLjI1ZnIpXSBpdGVtcy1zdGFydCBnYXAtNSBtYXgtWzY4MHB4XTpncmlkLWNvbHMtMVwiO1xuXG5leHBvcnQgY29uc3QgY3dGaWVsZHNldENsYXNzID1cbiAgXCJjdy1hZ2VudC1maWxlcyBtLTAgZ3JpZCBnYXAtMiByb3VuZGVkLVsxMHB4XSBib3JkZXIgYm9yZGVyLWJvcmRlciBwLTMgdGV4dC1bMTJweF0gdGV4dC1mb3JlZ3JvdW5kXCI7XG5cbmV4cG9ydCBjb25zdCBjd0FjdGlvbkRldGFpbHNDbGFzcyA9XG4gIFwiY3ctYWN0aW9uLWRldGFpbHMgbS0wIGdyaWQgZ3JpZC1jb2xzLVs5NXB4X21pbm1heCgwLDFmcildIGdhcC14LTQgZ2FwLXktMi41IHRleHQtWzEycHhdIGxlYWRpbmctcmVsYXhlZCBtYXgtWzY4MHB4XTpncmlkLWNvbHMtWzc1cHhfbWlubWF4KDAsMWZyKV1cIjtcblxuZXhwb3J0IGNvbnN0IGN3RGVzaWduZWRQYWdlQ2xhc3MgPVxuICBcInJ1a2gtZGVzaWduZWQtcGFnZSBteC1hdXRvIHctZnVsbCBtYXgtdy1bMTI0MHB4XSBweC1bNTBweF0gcHktWzQycHhdIHRleHQtZm9yZWdyb3VuZCBtYXgtWzkwMHB4XTpweC01IG1heC1bOTAwcHhdOnB5LTZcIjtcblxuZXhwb3J0IGNvbnN0IGN3UGFnZUhlYWRpbmdDbGFzcyA9XG4gIFwicnVraC1wYWdlLWhlYWRpbmcgbWItOCBmbGV4IGl0ZW1zLXN0YXJ0IGp1c3RpZnktYmV0d2VlbiBnYXAtNSBtYXgtWzkwMHB4XTptYi02IG1heC1bOTAwcHhdOmZsZXgtY29sIG1heC1bOTAwcHhdOmdhcC00XCI7XG5cbmV4cG9ydCBjb25zdCBjd1Byb2plY3RDYXJkQ2xhc3MgPVxuICBcInJ1a2gtcHJvamVjdC1jYXJkIGZsZXggbWluLXctMCBtaW4taC1bMTMycHhdIGZsZXgtY29sIGl0ZW1zLXN0YXJ0IHJvdW5kZWQtWzE0cHhdIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcC00IHRleHQtbGVmdCB0ZXh0LWZvcmVncm91bmQgY3Vyc29yLXBvaW50ZXIgdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMTUwIGhvdmVyOi10cmFuc2xhdGUteS0wLjUgaG92ZXI6Ym9yZGVyLWJvcmRlci1zdHJvbmcgaG92ZXI6Ymctc3VyZmFjZS1yYWlzZWRcIjtcblxuZXhwb3J0IGNvbnN0IGN3SGlzdG9yeUxpc3RDbGFzcyA9XG4gIFwibS0wIGxpc3Qtbm9uZSBvdmVyZmxvdy1oaWRkZW4gcm91bmRlZC1bMTBweF0gYm9yZGVyIGJvcmRlci1ib3JkZXIgcC0wXCI7XG5cbmV4cG9ydCBjb25zdCBjd0hpc3RvcnlJdGVtQnRuQ2xhc3MgPVxuICBcImZsZXggdy1mdWxsIGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gZ2FwLTUgYm9yZGVyLTAgYmctc3VyZmFjZS1yYWlzZWQgcC00IHRleHQtbGVmdCBjdXJzb3ItcG9pbnRlciBob3ZlcjpiZy1tdXRlZCBhcmlhLVtwcmVzc2VkPXRydWVdOmJnLXByaW1hcnktc29mdFwiO1xuXG5leHBvcnQgZnVuY3Rpb24gY3dTdGF0dXNDbGFzcyhzdGF0ZT86IHN0cmluZyk6IHN0cmluZyB7XG4gIHJldHVybiBjbihcImN3LXN0YXR1c1wiLCBzdGF0dXNCYWRnZUNsYXNzKHN0YXRlKSk7XG59XG5cbmV4cG9ydCBjb25zdCBmbHlDb2RlQnRuQ2xhc3MgPVxuICBcImlubGluZS1mbGV4IG1pbi1oLVszMHB4XSBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgcm91bmRlZC1sZyBib3JkZXIgYm9yZGVyLWNvZGUtYm9yZGVyIGJnLWNvZGUtcGFuZWwgcHgtMi41IHB5LTEuNSB0ZXh0LVsxMXB4XSBmb250LXNlbWlib2xkIHRleHQtY29kZS10ZXh0IGN1cnNvci1wb2ludGVyIHRyYW5zaXRpb24tY29sb3JzIGhvdmVyOmJnLWNvZGUtc3VyZmFjZSBkaXNhYmxlZDpvcGFjaXR5LTQ1IGRpc2FibGVkOmN1cnNvci1ub3QtYWxsb3dlZFwiO1xuXG5leHBvcnQgY29uc3QgZmx5VG9wQnRuQ2xhc3MgPVxuICBcImlubGluZS1mbGV4IG1pbi1oLVszMnB4XSBzaHJpbmstMCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgcm91bmRlZC1sZyBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1jYXJkIHB4LTIuNSB0ZXh0LVsxMHB4XSBmb250LXNlbWlib2xkIHRleHQtZm9yZWdyb3VuZCBjdXJzb3ItcG9pbnRlciB0cmFuc2l0aW9uLWNvbG9ycyBob3ZlcjpiZy1tdXRlZCBkaXNhYmxlZDpvcGFjaXR5LTQ1IGRpc2FibGVkOmN1cnNvci1ub3QtYWxsb3dlZFwiO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7OztBQUFBLE9BQU8sWUFBWTtBQUNuQixPQUFPLFVBQVU7QUFFakIsU0FBUyxLQUFLLGNBQXNDOzs7QUNEcEQsWUFBWUEsYUFBVzs7O0FDQXZCLFlBQVlDLFlBQVc7OztBQ0Z2QixTQUFTLFlBQVk7QUFDbkIsU0FBTyxPQUFPLFdBQVc7QUFDM0I7QUFVQSxTQUFTLFVBQVUsTUFBTTtBQUN2QixNQUFJO0FBQ0osVUFBUSxRQUFRLFNBQVMsc0JBQXNCLEtBQUssa0JBQWtCLE9BQU8sU0FBUyxvQkFBb0IsZ0JBQWdCO0FBQzVIO0FBV0EsU0FBUyxVQUFVLE9BQU87QUFDeEIsTUFBSSxDQUFDLFVBQVUsR0FBRztBQUNoQixXQUFPO0FBQUEsRUFDVDtBQUNBLFNBQU8saUJBQWlCLFdBQVcsaUJBQWlCLFVBQVUsS0FBSyxFQUFFO0FBQ3ZFO0FBQ0EsU0FBUyxjQUFjLE9BQU87QUFDNUIsTUFBSSxDQUFDLFVBQVUsR0FBRztBQUNoQixXQUFPO0FBQUEsRUFDVDtBQUNBLFNBQU8saUJBQWlCLGVBQWUsaUJBQWlCLFVBQVUsS0FBSyxFQUFFO0FBQzNFO0FBQ0EsU0FBUyxhQUFhLE9BQU87QUFDM0IsTUFBSSxDQUFDLFVBQVUsS0FBSyxPQUFPLGVBQWUsYUFBYTtBQUNyRCxXQUFPO0FBQUEsRUFDVDtBQUNBLFNBQU8saUJBQWlCLGNBQWMsaUJBQWlCLFVBQVUsS0FBSyxFQUFFO0FBQzFFOzs7QUMzQ0EsWUFBWSxXQUFXO0FBVWhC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Im5hbWVzIjogWyJSZWFjdCIsICJSZWFjdCIsICJSZWFjdCIsICJSZWFjdCIsICJyZXN1bHQiLCAiZm9ybWF0RXJyb3JNZXNzYWdlIiwgIlJlYWN0IiwgIlJlYWN0IiwgImRpc2FibGVkIiwgImRpc2FibGVkIiwgIlJlYWN0IiwgIlJlYWN0IiwgIlJlYWN0IiwgInN0YXRlQXR0cmlidXRlc01hcHBpbmciLCAiQnV0dG9uIiwgImRpc2FibGVkIiwgInBhcmFtIiwgImZvcndhcmRSZWYiLCAidXBkYXRlIiwgIkJ1dHRvbiIsICJmb3J3YXJkUmVmIiwgImRpc2FibGVkIiwgIlJlYWN0IiwgIlJlYWN0IiwgIlJlYWN0IiwgIlJlYWN0IiwgIlJlYWN0IiwgIlJlYWN0IiwgIlJlYWN0IiwgIlJlYWN0IiwgIlJlYWN0IiwgIkxhYmVsYWJsZVByb3ZpZGVyIiwgIlJlYWN0IiwgIlJlYWN0IiwgIlJlYWN0IiwgImludmFsaWQiLCAiaW52YWxpZCIsICJlbGVtZW50IiwgImRpc2FibGVkIiwgIlJlYWN0IiwgImludmFsaWQiLCAiX2pzeCIsICJGaWVsZFJvb3RJbm5lciIsICJkaXNhYmxlZCIsICJpbnZhbGlkIiwgInZhbGlkIiwgIkZpZWxkUm9vdCIsICJSZWFjdCIsICJSZWFjdCIsICJGaWVsZExhYmVsIiwgIlJlYWN0IiwgIlJlYWN0IiwgIkVNUFRZIiwgIkVNUFRZIiwgIlJlYWN0IiwgIl9qc3giLCAiRmllbGRFcnJvciIsICJlcnJvciIsICJSZWFjdCIsICJGaWVsZERlc2NyaXB0aW9uIiwgIlJlYWN0IiwgImRpc2FibGVkIiwgIlJlYWN0IiwgIkZpZWxkQ29udHJvbCIsICJkaXNhYmxlZCIsICJ2YWx1ZSIsICJSZWFjdCIsICJfanN4IiwgIkZpZWxkVmFsaWRpdHkiLCAiaW52YWxpZCIsICJSZWFjdCIsICJfanN4IiwgIkZpZWxkSXRlbSIsICJkaXNhYmxlZCIsICJfanN4IiwgIklucHV0IiwgImZvcndhcmRSZWYiLCAianN4IiwgIklucHV0IiwgImZvcndhcmRSZWYiLCAianN4IiwgInVzZVN0YXRlIiwgIlJlYWN0IiwgImpzeCIsICJSZWFjdCIsICJ1c2VFZmZlY3QiLCAidXNlUmVmIiwgInVzZVN0YXRlIiwgIkZyYWdtZW50IiwgImpzeCIsICJqc3hzIiwgImRpc2FibGVkIiwgInVzZVN0YXRlIiwgInVzZVJlZiIsICJ1c2VFZmZlY3QiLCAiQnV0dG9uIiwgIkZyYWdtZW50IiwgImpzeCIsICJqc3hzIiwgImVycm9yIiwgImRpc2FibGVkIiwgInVzZVN0YXRlIiwgIkJ1dHRvbiIsICJqc3giXQp9Cg==
