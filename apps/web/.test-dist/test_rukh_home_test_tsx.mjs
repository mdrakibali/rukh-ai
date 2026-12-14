// test/rukh-home.test.tsx
import assert from "node:assert/strict";
import test from "node:test";
import { renderToString } from "react-dom/server.browser";

// ../../node_modules/lucide-react/dist/esm/createLucideIcon.mjs
import { forwardRef as forwardRef2, createElement as createElement3 } from "react";

// ../../node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
var toKebabCase = (value) => (value.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();

// ../../node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function toLucideIconData(iconName, iconNode, aliases = []) {
  if (iconNode == null) {
    throw new Error("[lucide]: iconNode is required when icon name is used");
  }
  return {
    name: toKebabCase(iconName),
    size: 24,
    node: iconNode,
    ...aliases.length > 0 ? { aliases } : {}
  };
}

// ../../node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var toCamelCase = (string) => {
  let out = "";
  let upperNext = false;
  for (const ch of string) {
    if (ch === "-" || ch === "_" || ch <= " ") {
      upperNext = out.length > 0;
      continue;
    }
    if (out.length === 0) {
      out += ch.toLowerCase();
    } else {
      out += upperNext ? ch.toUpperCase() : ch;
    }
    upperNext = false;
  }
  return out;
};

// ../../node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
var toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};

// ../../node_modules/lucide-react/dist/esm/Icon.mjs
import { forwardRef, createElement as createElement2 } from "react";

// ../../node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
var mergeClasses = (...classes) => {
  const tokens = /* @__PURE__ */ new Set();
  for (const cls of classes) {
    if (typeof cls !== "string") continue;
    for (const token of cls.split(/\s+/)) {
      if (token) tokens.add(token);
    }
  }
  return [...tokens].join(" ");
};

// ../../node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};

// ../../node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function isDefined(value) {
  return value !== null && value !== void 0;
}
function buildLucideIconNode(icon, params = {}) {
  const attributeNames = params.attributeNames ?? {};
  const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
  const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
  const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
  const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
  const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
  const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
  const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
  let calculatedStrokeWidth = params.strokeWidth ?? defaultAttributes["stroke-width"];
  if (params.absoluteStrokeWidth) {
    const scaled = Number(calculatedStrokeWidth) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]);
    if (Number.isFinite(scaled)) calculatedStrokeWidth = scaled;
  }
  const attributes = {
    ...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => {
      attrs[getAttributeName(attrName)] = value;
      return attrs;
    }, {}),
    ..."color" in params && params.color && {
      [getAttributeName("stroke")]: params.color
    },
    ..."size" in params && isDefined(params.size) && {
      [getAttributeName("width")]: params.size,
      [getAttributeName("height")]: params.size
    },
    ..."width" in params && isDefined(params.width) && {
      [getAttributeName("width")]: params.width
    },
    ..."height" in params && isDefined(params.height) && {
      [getAttributeName("height")]: params.height
    },
    [getAttributeName("stroke-width")]: calculatedStrokeWidth,
    ...className && {
      [getAttributeName("class")]: className
    },
    [getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
    ...params.hasA11yProp === false ? {
      [getAttributeName("aria-hidden")]: "true"
    } : {},
    ..."attributes" in params && params.attributes
  };
  return [
    "svg",
    attributes,
    icon.node.map((child) => {
      const [name, attrs, children] = child;
      const nextAttrs = params.nonScalingStroke ? { [getAttributeName("vector-effect")]: "non-scaling-stroke", ...attrs } : attrs;
      return children ? [name, nextAttrs, children] : [name, nextAttrs];
    })
  ];
}

// ../../node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function buildLucideIconForReact(icon, params = {}) {
  return buildLucideIconNode(icon, {
    ...params,
    attributeNames: {
      ...params.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}

// ../../node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var hasA11yProp = (props) => {
  if (props == null || typeof props !== "object") {
    return false;
  }
  for (const prop in props) {
    if (Object.prototype.hasOwnProperty.call(props, prop) && (prop.startsWith("aria-") || prop === "role" || prop === "title") && props[prop] != null) {
      return true;
    }
  }
  return false;
};

// ../../node_modules/lucide-react/dist/esm/context.mjs
import { createContext, useContext, useMemo, createElement } from "react";
var LucideContext = createContext({});
var useLucideContext = () => useContext(LucideContext);

// ../../node_modules/lucide-react/dist/esm/Icon.mjs
var Icon = forwardRef(
  ({
    color,
    size,
    width,
    height,
    strokeWidth,
    absoluteStrokeWidth,
    nonScalingStroke,
    className = "",
    children,
    iconNode = [],
    icon = {
      node: iconNode,
      aliases: [],
      size: 24
    },
    ...rest
  }, ref) => {
    const {
      size: contextSize = 24,
      strokeWidth: contextStrokeWidth = 2,
      absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
      nonScalingStroke: contextNonScalingStroke = false,
      color: contextColor = "currentColor",
      className: contextClass = ""
    } = useLucideContext() ?? {};
    const hasAccessibleProp = hasA11yProp(rest);
    const [name, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
      color: color ?? contextColor,
      width: width ?? size ?? contextSize,
      height: height ?? size ?? contextSize,
      strokeWidth: strokeWidth ?? contextStrokeWidth,
      absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
      nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
      className: mergeClasses(contextClass, className),
      hasA11yProp: hasAccessibleProp,
      attributes: rest
    });
    return createElement2(
      name,
      {
        ref,
        ...svgAttributes
      },
      [
        ...builtIconNode.map(([tag, attrs]) => createElement2(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    );
  }
);

// ../../node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
  const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
  const Component = forwardRef2(
    ({ className, ...props }, ref) => createElement3(Icon, {
      ref,
      icon: iconData,
      className,
      ...props
    })
  );
  if (iconData.name) {
    Component.displayName = toPascalCase(iconData.name);
  }
  return Component;
}

// ../../node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
var __iconData = {
  name: "arrow-up-right",
  size: 24,
  node: [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }]
  ]
};
__iconData.node;
var ArrowUpRight = createLucideIcon(__iconData);

// ../../node_modules/lucide-react/dist/esm/icons/moon.mjs
var __iconData2 = {
  name: "moon",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
        key: "kfwtm"
      }
    ]
  ]
};
__iconData2.node;
var Moon = createLucideIcon(__iconData2);

// ../../node_modules/lucide-react/dist/esm/icons/sun.mjs
var __iconData3 = {
  name: "sun",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
    ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
    ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
  ]
};
__iconData3.node;
var Sun = createLucideIcon(__iconData3);

// ../../packages/design-system/src/ThemeToggle.tsx
import { useState } from "react";

// ../../packages/design-system/src/theme.ts
var STORAGE_KEY = "rukh-ai-theme:v1";
function storedTheme() {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}
function systemTheme() {
  if (typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-color-scheme: dark)").matches)
    return "dark";
  return "light";
}
function applyRukhTheme(theme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.rukhTheme = theme;
  root.style.colorScheme = theme;
  const meta = document.querySelector(
    'meta[name="theme-color"]'
  );
  if (meta) meta.content = theme === "dark" ? "#171916" : "#F7F7F5";
}
function readRukhTheme() {
  if (typeof document !== "undefined") {
    const current = document.documentElement.dataset.rukhTheme;
    if (current === "light" || current === "dark") return current;
  }
  return storedTheme() ?? systemTheme();
}
function saveRukhTheme(theme) {
  applyRukhTheme(theme);
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
  }
}

// ../../packages/design-system/src/ThemeToggle.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ThemeToggle({
  compact = false,
  className = ""
}) {
  const [theme, setTheme] = useState(() => readRukhTheme());
  const nextTheme = theme === "dark" ? "light" : "dark";
  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  const sizeClasses = compact ? "min-w-[34px] size-[34px] p-2 border-0 bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground" : "min-w-[44px] min-h-[44px] px-3 border border-border bg-card text-muted-foreground hover:border-border-strong hover:bg-muted hover:text-foreground max-[560px]:w-[44px] max-[560px]:px-0";
  return /* @__PURE__ */ jsxs(
    "button",
    {
      className: `rukh-theme-toggle gap-2 font-semibold inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full text-[11px] transition-colors duration-150 focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-none ${sizeClasses}${className ? ` ${className}` : ""}`,
      type: "button",
      "aria-label": label,
      "aria-pressed": theme === "dark",
      title: label,
      onClick: () => {
        saveRukhTheme(nextTheme);
        setTheme(nextTheme);
      },
      children: [
        theme === "dark" ? /* @__PURE__ */ jsx(Sun, { className: "size-4 shrink-0", "aria-hidden": "true" }) : /* @__PURE__ */ jsx(Moon, { className: "size-4 shrink-0", "aria-hidden": "true" }),
        /* @__PURE__ */ jsx(
          "span",
          {
            className: compact ? "hidden" : "rukh-theme-toggle-label max-[560px]:hidden",
            children: theme === "dark" ? "Dark" : "Light"
          }
        )
      ]
    }
  );
}

// ../../packages/coworker-ui/src/appNavigation.tsx
import {
  createContext as createContext2,
  useContext as useContext2,
  useEffect,
  useLayoutEffect,
  useRef
} from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useNavigationType
} from "react-router";

// ../../packages/coworker-ui/src/coworkerHistory.ts
function isOwnedAppPath(href, owned) {
  let pathname = href;
  try {
    const url = new URL(href, "http://rukh.local");
    pathname = url.pathname;
  } catch {
    pathname = href.split(/[?#]/, 1)[0] ?? "/";
  }
  const path = pathname.replace(/\/+$/, "") || "/";
  return owned.some((item) => {
    if (item.endsWith("/*")) {
      const base = item.slice(0, -2) || "/";
      return path === base || path.startsWith(`${base}/`);
    }
    return path === item;
  });
}

// ../../packages/coworker-ui/src/appNavigation.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
var COWORKER_APP_PATHS = [
  "/",
  "/coworker/*",
  "/fly",
  "/oauth/google/callback",
  "/oauth/microsoft/callback",
  "/oauth/linkedin/callback"
];
var WEB_APP_PATHS = [
  ...COWORKER_APP_PATHS,
  "/workspaces/*",
  "/writing"
];
var OwnedPathsContext = createContext2(null);
function AppLink({
  href,
  ...props
}) {
  const owned = useContext2(OwnedPathsContext);
  const external = typeof window !== "undefined" && (() => {
    try {
      return new URL(href, window.location.origin).origin !== window.location.origin;
    } catch {
      return true;
    }
  })();
  if (owned && !external && isOwnedAppPath(href, owned)) {
    return /* @__PURE__ */ jsx2(Link, { to: href, ...props });
  }
  return /* @__PURE__ */ jsx2("a", { href, ...props });
}

// src/RukhHome.tsx
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
function CoworkerIcon() {
  return /* @__PURE__ */ jsxs2(
    "svg",
    {
      className: "size-[23px]",
      "aria-hidden": "true",
      viewBox: "0 0 24 24",
      fill: "none",
      children: [
        /* @__PURE__ */ jsx3(
          "path",
          {
            d: "M8.2 10.1a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z",
            stroke: "currentColor",
            strokeWidth: "1.5"
          }
        ),
        /* @__PURE__ */ jsx3(
          "path",
          {
            d: "M2.8 19.1c.4-3.2 2.2-4.8 5.4-4.8 1.3 0 2.4.3 3.2.9M15.7 10.1a2.7 2.7 0 1 0 0-5.4M14.7 14.5c3.8-.7 6.1.9 6.5 4.6h-5.6",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ jsx3(
          "path",
          {
            d: "m13.4 12.2 1.5 1.5 3-3.1",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ]
    }
  );
}
function EditorIcon() {
  return /* @__PURE__ */ jsxs2(
    "svg",
    {
      className: "size-[23px]",
      "aria-hidden": "true",
      viewBox: "0 0 24 24",
      fill: "none",
      children: [
        /* @__PURE__ */ jsx3(
          "path",
          {
            d: "M6 3.8h8l4 4v12.4H6V3.8Z",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinejoin: "round"
          }
        ),
        /* @__PURE__ */ jsx3(
          "path",
          {
            d: "M14 3.8v4.4h4M9 12h6M9 15.5h6",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round"
          }
        )
      ]
    }
  );
}
function CodeIcon() {
  return /* @__PURE__ */ jsx3(
    "svg",
    {
      className: "size-[23px]",
      "aria-hidden": "true",
      viewBox: "0 0 24 24",
      fill: "none",
      children: /* @__PURE__ */ jsx3(
        "path",
        {
          d: "m8.5 7-5 5 5 5M15.5 7l5 5-5 5M14 4l-4 16",
          stroke: "currentColor",
          strokeWidth: "1.7",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }
      )
    }
  );
}
function WritingIcon() {
  return /* @__PURE__ */ jsxs2(
    "svg",
    {
      className: "size-[23px]",
      "aria-hidden": "true",
      viewBox: "0 0 24 24",
      fill: "none",
      children: [
        /* @__PURE__ */ jsx3(
          "path",
          {
            d: "M4 20h4L19.2 8.8a2.8 2.8 0 0 0-4-4L4 16v4Z",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinejoin: "round"
          }
        ),
        /* @__PURE__ */ jsx3(
          "path",
          {
            d: "m13.8 6.2 4 4M4 20l5-1",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round"
          }
        )
      ]
    }
  );
}
function FlowDocumentIcon() {
  return /* @__PURE__ */ jsxs2(
    "svg",
    {
      className: "size-[18px]",
      "aria-hidden": "true",
      viewBox: "0 0 20 20",
      fill: "none",
      children: [
        /* @__PURE__ */ jsx3(
          "path",
          {
            d: "M5 2.8h6.5L15 6.3v10.9H5V2.8Z",
            stroke: "currentColor",
            strokeWidth: "1.35",
            strokeLinejoin: "round"
          }
        ),
        /* @__PURE__ */ jsx3(
          "path",
          {
            d: "M11.5 2.8v3.5H15M7.5 9.5h5M7.5 12.2h5",
            stroke: "currentColor",
            strokeWidth: "1.35",
            strokeLinecap: "round"
          }
        )
      ]
    }
  );
}
function StepArrowIcon() {
  return /* @__PURE__ */ jsx3(
    "svg",
    {
      className: "block size-[18px]",
      "aria-hidden": "true",
      viewBox: "0 0 20 20",
      fill: "none",
      children: /* @__PURE__ */ jsx3(
        "path",
        {
          d: "M4 10h11M11 6l4 4-4 4",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }
      )
    }
  );
}
var ACTION_LINK_CLASSES = "inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-primary bg-primary px-[15px] text-[11px] font-bold text-primary-foreground no-underline whitespace-nowrap transition-[background-color,border-color,box-shadow] duration-[180ms] ease-in-out hover:border-primary-hover hover:bg-primary-hover hover:shadow-[0_5px_14px_rgba(23,107,91,0.12)] focus-visible:outline-[3px] focus-visible:outline-transparent focus-visible:outline-offset-[3px] focus-visible:shadow-[var(--rukh-focus)] motion-reduce:transition-none max-[380px]:min-h-[42px] max-[380px]:px-[13px]";
function RukhHome({ coworkerEnabled }) {
  return /* @__PURE__ */ jsxs2("div", { className: "rukh-home h-dvh min-h-dvh [scrollbar-width:thin] [scrollbar-color:var(--rukh-border-strong)_transparent] overflow-x-hidden overflow-y-auto bg-background font-sans text-foreground selection:bg-primary-soft selection:text-foreground", children: [
    /* @__PURE__ */ jsxs2("header", { className: "rukh-home-header sticky top-0 z-20 flex min-h-[74px] items-center gap-3 border-b border-border bg-card px-[clamp(20px,4.5vw,68px)] max-[980px]:flex-wrap max-[980px]:gap-[10px] max-[620px]:min-h-0 max-[620px]:px-4 max-[620px]:pt-3 max-[620px]:pb-0 max-[380px]:gap-[9px]", children: [
      /* @__PURE__ */ jsxs2(
        AppLink,
        {
          className: "rukh-home-brand inline-flex w-fit items-center gap-[11px] text-inherit no-underline focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-transparent max-[380px]:gap-2",
          href: "/",
          "aria-label": "Rukh AI workspace home",
          children: [
            /* @__PURE__ */ jsx3(
              "span",
              {
                className: "rukh-home-mark grid size-9 place-items-center rounded-xl bg-primary text-[24px] leading-none font-extrabold tracking-[-0.09em] text-primary-foreground max-[380px]:size-8",
                "aria-hidden": "true",
                children: "r"
              }
            ),
            /* @__PURE__ */ jsxs2("span", { className: "rukh-home-brand-copy", children: [
              /* @__PURE__ */ jsx3("strong", { className: "block text-[14px] font-bold tracking-[-0.045em] max-[380px]:text-[13px]", children: "Rukh AI" }),
              /* @__PURE__ */ jsx3("small", { className: "mt-0.5 block text-[10px] text-muted-foreground", children: "Workspace" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxs2(
        "nav",
        {
          className: "rukh-home-nav ml-auto flex min-w-0 items-center justify-center gap-[clamp(16px,2.5vw,34px)] max-[980px]:order-4 max-[980px]:ml-0 max-[980px]:w-full max-[980px]:max-w-full max-[980px]:flex-[0_0_100%] max-[980px]:justify-start max-[980px]:overflow-x-auto max-[980px]:pt-0 max-[980px]:pr-0 max-[980px]:pb-3 max-[980px]:pl-[47px] max-[620px]:[scrollbar-width:none] max-[620px]:gap-[18px] max-[620px]:pb-[11px] max-[620px]:pl-0 max-[380px]:gap-[13px] max-[620px]:[&::-webkit-scrollbar]:hidden",
          "aria-label": "Workspace navigation",
          children: [
            /* @__PURE__ */ jsx3(
              AppLink,
              {
                className: "inline-flex min-h-[44px] items-center gap-[7px] text-[12px] font-semibold whitespace-nowrap text-muted-foreground no-underline hover:text-foreground focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-transparent max-[380px]:text-[11px]",
                href: "/coworker",
                children: "AI Coworker"
              }
            ),
            /* @__PURE__ */ jsx3(
              AppLink,
              {
                className: "inline-flex min-h-[44px] items-center gap-[7px] text-[12px] font-semibold whitespace-nowrap text-muted-foreground no-underline hover:text-foreground focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-transparent max-[380px]:text-[11px]",
                href: "/fly",
                children: "Fly"
              }
            ),
            /* @__PURE__ */ jsx3(
              AppLink,
              {
                className: "inline-flex min-h-[44px] items-center gap-[7px] text-[12px] font-semibold whitespace-nowrap text-muted-foreground no-underline hover:text-foreground focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-transparent max-[380px]:text-[11px]",
                href: "/writing",
                children: "Writing Assistant"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsx3(ThemeToggle, { className: "max-[980px]:order-2" }),
      /* @__PURE__ */ jsxs2(
        AppLink,
        {
          className: "rukh-home-header-action inline-flex min-h-[44px] items-center justify-center gap-[9px] rounded-full border border-primary bg-primary px-4 text-[11px] font-bold whitespace-nowrap text-primary-foreground no-underline transition-[background-color,border-color,box-shadow] duration-[180ms] ease-in-out hover:border-primary-hover hover:bg-primary-hover hover:shadow-[0_5px_14px_rgba(23,107,91,0.12)] focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-transparent motion-reduce:transition-none max-[980px]:order-3 max-[620px]:min-h-[40px] max-[620px]:px-[11px] max-[620px]:text-[10px] max-[380px]:min-h-[38px] max-[380px]:px-[9px]",
          href: "/coworker",
          children: [
            "Open AI Coworker",
            " ",
            /* @__PURE__ */ jsx3(ArrowUpRight, { className: "size-4 shrink-0", "aria-hidden": "true" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs2("main", { className: "rukh-home-main mx-auto w-[min(100%,1440px)] px-[clamp(20px,4.5vw,68px)] pt-[clamp(36px,5vw,68px)] pb-7 max-[620px]:px-4 max-[620px]:pt-[34px] max-[620px]:pb-5", children: [
      /* @__PURE__ */ jsxs2(
        "section",
        {
          className: "rukh-home-intro mb-[clamp(34px,4.5vw,58px)] grid grid-cols-[minmax(0,1fr)_minmax(180px,250px)] items-end gap-[clamp(30px,6vw,92px)] max-[980px]:grid-cols-[minmax(0,1fr)_190px] max-[620px]:mb-7 max-[620px]:grid-cols-1 max-[620px]:gap-[22px]",
          "aria-labelledby": "rukh-home-title",
          children: [
            /* @__PURE__ */ jsxs2("div", { className: "rukh-home-intro-copy min-w-0", children: [
              /* @__PURE__ */ jsx3(
                "h1",
                {
                  id: "rukh-home-title",
                  className: "m-0 max-w-[13ch] font-display text-[clamp(42px,5.2vw,72px)] leading-[1.02] font-semibold tracking-[-0.065em] text-balance text-foreground max-[620px]:max-w-[12ch] max-[620px]:text-[clamp(39px,11vw,56px)]",
                  children: "Think clearly. Move work forward."
                }
              ),
              /* @__PURE__ */ jsx3("p", { className: "mt-[21px] mb-0 max-w-[62ch] text-[16px] leading-[1.75] text-muted-foreground max-[620px]:mt-[15px] max-[620px]:text-[15px]", children: "Rukh brings thoughtful writing and hands-on work into one place. Choose the workspace that fits what you need to do next." })
            ] }),
            /* @__PURE__ */ jsxs2(
              "aside",
              {
                className: "rukh-home-intro-note border-t border-border-strong pt-[15px] max-[620px]:max-w-[260px] dark:border-border dark:bg-card",
                "aria-label": "Rukh AI approach",
                children: [
                  /* @__PURE__ */ jsxs2("p", { className: "m-0 text-[19px] leading-[1.4] font-medium tracking-[-0.035em] text-foreground max-[620px]:text-[17px]", children: [
                    "Writing and execution,",
                    /* @__PURE__ */ jsx3("br", {}),
                    "connected."
                  ] }),
                  /* @__PURE__ */ jsx3("span", { className: "mt-[17px] block text-[9px] font-bold tracking-[0.14em] text-muted-foreground", children: "RUKH AI / WORKSPACE" })
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxs2(
        "section",
        {
          className: "rukh-home-products grid grid-cols-3 items-stretch gap-[17px] max-[980px]:grid-cols-1 max-[620px]:gap-3",
          "aria-label": "Choose a workspace",
          children: [
            /* @__PURE__ */ jsxs2("article", { className: "rukh-home-product rukh-home-product--coworkers flex min-h-[490px] min-w-0 flex-col rounded-[16px] border border-border bg-card p-[clamp(23px,3vw,36px)] shadow-[0_10px_30px_rgba(25,30,24,0.045)] max-[980px]:min-h-[450px] max-[620px]:min-h-0 max-[620px]:rounded-[19px] max-[620px]:px-[19px] max-[620px]:py-[22px]", children: [
              /* @__PURE__ */ jsxs2("div", { className: "rukh-home-product-top flex items-center justify-between gap-4", children: [
                /* @__PURE__ */ jsx3("span", { className: "rukh-home-product-icon grid size-[44px] shrink-0 place-items-center rounded-[14px] border border-border bg-card text-primary", children: /* @__PURE__ */ jsx3(CoworkerIcon, {}) }),
                /* @__PURE__ */ jsx3(
                  "span",
                  {
                    className: coworkerEnabled ? "rukh-home-product-status text-[10px] font-bold tracking-[0.025em] text-success" : "rukh-home-product-status text-[10px] font-bold tracking-[0.025em] text-primary",
                    children: coworkerEnabled ? "Available" : "Account required"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs2("div", { className: "rukh-home-product-copy mt-[25px] max-[620px]:mt-5", children: [
                /* @__PURE__ */ jsx3("h2", { className: "m-0 text-[clamp(25px,2.4vw,32px)] leading-[1.1] font-semibold tracking-[-0.055em] text-foreground max-[620px]:text-[27px]", children: "AI Coworker" }),
                /* @__PURE__ */ jsx3("p", { className: "mt-[11px] mb-0 max-w-[56ch] text-[14px] leading-[1.75] text-muted-foreground", children: "Delegate multi-step work to an AI teammate that keeps the brief, source files and conversation together. Review each result before deciding what happens next." })
              ] }),
              /* @__PURE__ */ jsxs2("div", { className: "rukh-home-flow mt-auto pt-6 max-[620px]:pt-[19px]", children: [
                /* @__PURE__ */ jsx3("p", { className: "rukh-home-flow-title mt-0 mb-[7px] text-[12px] font-bold tracking-[-0.01em] text-foreground", children: "From brief to review" }),
                /* @__PURE__ */ jsxs2(
                  "ol",
                  {
                    className: "rukh-home-flow-list m-0 list-none p-0",
                    "aria-label": "Illustrative AI Coworker workflow",
                    children: [
                      /* @__PURE__ */ jsxs2("li", { className: "rukh-home-flow-step grid min-h-[65px] grid-cols-[34px_minmax(0,1fr)_20px] items-center gap-3 border-t border-border py-[10px] dark:bg-surface-raised", children: [
                        /* @__PURE__ */ jsx3("span", { className: "rukh-home-flow-symbol grid size-8 place-items-center rounded-[10px] bg-muted text-primary", children: /* @__PURE__ */ jsx3(FlowDocumentIcon, {}) }),
                        /* @__PURE__ */ jsxs2("span", { className: "rukh-home-flow-copy grid min-w-0 gap-1", children: [
                          /* @__PURE__ */ jsx3("strong", { className: "text-[12px] font-bold text-foreground", children: "Understand the brief" }),
                          /* @__PURE__ */ jsx3("small", { className: "text-[11px] leading-[1.45] text-muted-foreground", children: "Keep context and source material together" })
                        ] }),
                        /* @__PURE__ */ jsx3("span", { className: "rukh-home-flow-state text-muted-foreground", children: /* @__PURE__ */ jsx3(StepArrowIcon, {}) })
                      ] }),
                      /* @__PURE__ */ jsxs2("li", { className: "rukh-home-flow-step grid min-h-[65px] grid-cols-[34px_minmax(0,1fr)_20px] items-center gap-3 border-t border-border py-[10px] dark:bg-surface-raised", children: [
                        /* @__PURE__ */ jsx3("span", { className: "rukh-home-flow-symbol grid size-8 place-items-center rounded-[10px] bg-muted text-primary", children: /* @__PURE__ */ jsx3(CoworkerIcon, {}) }),
                        /* @__PURE__ */ jsxs2("span", { className: "rukh-home-flow-copy grid min-w-0 gap-1", children: [
                          /* @__PURE__ */ jsx3("strong", { className: "text-[12px] font-bold text-foreground", children: "Prepare the work" }),
                          /* @__PURE__ */ jsx3("small", { className: "text-[11px] leading-[1.45] text-muted-foreground", children: "Organize, research and draft" })
                        ] }),
                        /* @__PURE__ */ jsx3("span", { className: "rukh-home-flow-state text-muted-foreground", children: /* @__PURE__ */ jsx3(StepArrowIcon, {}) })
                      ] }),
                      /* @__PURE__ */ jsxs2("li", { className: "rukh-home-flow-step grid min-h-[65px] grid-cols-[34px_minmax(0,1fr)_20px] items-center gap-3 border-t border-border py-[10px] dark:bg-surface-raised", children: [
                        /* @__PURE__ */ jsx3("span", { className: "rukh-home-flow-symbol grid size-8 place-items-center rounded-[10px] bg-muted text-primary", children: /* @__PURE__ */ jsx3(EditorIcon, {}) }),
                        /* @__PURE__ */ jsxs2("span", { className: "rukh-home-flow-copy grid min-w-0 gap-1", children: [
                          /* @__PURE__ */ jsx3("strong", { className: "text-[12px] font-bold text-foreground", children: "Bring it back for review" }),
                          /* @__PURE__ */ jsx3("small", { className: "text-[11px] leading-[1.45] text-muted-foreground", children: "You decide what happens next" })
                        ] }),
                        /* @__PURE__ */ jsx3("span", { className: "rukh-home-flow-state text-muted-foreground", children: /* @__PURE__ */ jsx3(StepArrowIcon, {}) })
                      ] })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs2("div", { className: "rukh-home-product-footer mt-[15px] flex items-center justify-between gap-[14px] border-t border-border pt-[17px] max-[620px]:flex-col max-[620px]:items-start max-[620px]:gap-3 max-[380px]:gap-[10px]", children: [
                /* @__PURE__ */ jsx3("p", { className: "m-0 max-w-[34ch] text-[12px] leading-[1.55] text-muted-foreground max-[620px]:max-w-[42ch]", children: "Sign in to access your conversations and available workspace services." }),
                /* @__PURE__ */ jsxs2(
                  AppLink,
                  {
                    className: `rukh-home-action ${ACTION_LINK_CLASSES}`,
                    href: "/coworker",
                    children: [
                      "Open AI Coworker",
                      " ",
                      /* @__PURE__ */ jsx3(ArrowUpRight, { className: "size-4 shrink-0", "aria-hidden": "true" })
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs2("article", { className: "rukh-home-product rukh-home-product--fly flex min-h-[490px] min-w-0 flex-col rounded-[16px] border border-border bg-card p-[clamp(23px,3vw,36px)] shadow-[0_10px_30px_rgba(25,30,24,0.045)] max-[980px]:min-h-[450px] max-[620px]:min-h-0 max-[620px]:rounded-[19px] max-[620px]:px-[19px] max-[620px]:py-[22px]", children: [
              /* @__PURE__ */ jsxs2("div", { className: "rukh-home-product-top flex items-center justify-between gap-4", children: [
                /* @__PURE__ */ jsx3("span", { className: "rukh-home-product-icon grid size-[44px] shrink-0 place-items-center rounded-[14px] border border-border bg-card text-primary", children: /* @__PURE__ */ jsx3(CodeIcon, {}) }),
                /* @__PURE__ */ jsx3("span", { className: "rukh-home-product-status text-[10px] font-bold tracking-[0.025em] text-success", children: "Workspace available" })
              ] }),
              /* @__PURE__ */ jsxs2("div", { className: "rukh-home-product-copy mt-[25px] max-[620px]:mt-5", children: [
                /* @__PURE__ */ jsx3("h2", { className: "m-0 text-[clamp(25px,2.4vw,32px)] leading-[1.1] font-semibold tracking-[-0.055em] text-foreground max-[620px]:text-[27px]", children: "Fly" }),
                /* @__PURE__ */ jsx3("p", { className: "mt-[11px] mb-0 max-w-[56ch] text-[14px] leading-[1.75] text-muted-foreground", children: "A dedicated coding workspace for multi-file source drafts, private file saving, isolated HTML previews and Rukh code review. Python 3.11 execution is available only when the isolated sandbox is enabled; other language runtimes and Git repository access are not connected yet." })
              ] }),
              /* @__PURE__ */ jsxs2(
                "div",
                {
                  className: "rukh-home-code-preview mt-auto flex flex-col gap-[10px] rounded-[13px] border border-white/10 bg-code-panel p-[18px] text-code-text max-[620px]:mt-7",
                  "aria-label": "Fly code workspace preview",
                  children: [
                    /* @__PURE__ */ jsxs2("div", { className: "flex justify-between gap-3 text-[11px] text-code-text", children: [
                      /* @__PURE__ */ jsx3("span", { children: "main.py" }),
                      /* @__PURE__ */ jsx3("small", { className: "text-[9px] font-bold tracking-[0.12em] text-code-muted", children: "PYTHON SOURCE" })
                    ] }),
                    /* @__PURE__ */ jsx3("pre", { className: "m-0 overflow-auto font-mono text-[12px] leading-[1.75] text-code-text", children: /* @__PURE__ */ jsxs2("code", { children: [
                      "def main():",
                      "\n",
                      ' print("Hello from Fly")',
                      "\n",
                      "\n",
                      "main()"
                    ] }) }),
                    /* @__PURE__ */ jsx3("small", { className: "text-[9px] font-bold tracking-[0.12em] text-code-muted", children: "EDIT \xB7 RUN \xB7 REVIEW" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxs2("div", { className: "rukh-home-product-footer mt-[15px] flex items-center justify-between gap-[14px] border-t border-border pt-[17px] max-[620px]:flex-col max-[620px]:items-start max-[620px]:gap-3 max-[380px]:gap-[10px]", children: [
                /* @__PURE__ */ jsx3("p", { className: "m-0 max-w-[34ch] text-[12px] leading-[1.55] text-muted-foreground max-[620px]:max-w-[42ch]", children: "Local drafts remain in this browser tab until saved to Rukh Files." }),
                /* @__PURE__ */ jsxs2(
                  AppLink,
                  {
                    className: `rukh-home-action ${ACTION_LINK_CLASSES}`,
                    href: "/fly",
                    children: [
                      "Open Fly",
                      " ",
                      /* @__PURE__ */ jsx3(ArrowUpRight, { className: "size-4 shrink-0", "aria-hidden": "true" })
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs2("article", { className: "rukh-home-product rukh-home-product--writing flex min-h-[490px] min-w-0 flex-col rounded-[16px] border border-border bg-muted p-[clamp(23px,3vw,36px)] shadow-[0_10px_30px_rgba(25,30,24,0.045)] max-[980px]:min-h-[450px] max-[620px]:min-h-0 max-[620px]:rounded-[19px] max-[620px]:px-[19px] max-[620px]:py-[22px] dark:bg-card", children: [
              /* @__PURE__ */ jsxs2("div", { className: "rukh-home-product-top flex items-center justify-between gap-4", children: [
                /* @__PURE__ */ jsx3("span", { className: "rukh-home-product-icon grid size-[44px] shrink-0 place-items-center rounded-[14px] border border-border bg-card text-primary", children: /* @__PURE__ */ jsx3(WritingIcon, {}) }),
                /* @__PURE__ */ jsx3("span", { className: "rukh-home-product-status text-[10px] font-bold tracking-[0.025em] text-success", children: "Available" })
              ] }),
              /* @__PURE__ */ jsxs2("div", { className: "rukh-home-product-copy mt-[25px] max-[620px]:mt-5", children: [
                /* @__PURE__ */ jsx3("h2", { className: "m-0 text-[clamp(25px,2.4vw,32px)] leading-[1.1] font-semibold tracking-[-0.055em] text-foreground max-[620px]:text-[27px]", children: "Writing Assistant" }),
                /* @__PURE__ */ jsx3("p", { className: "mt-[11px] mb-0 max-w-[56ch] text-[14px] leading-[1.75] text-muted-foreground", children: "Refine multilingual writing with spelling, grammar, punctuation, clarity and contextual AI suggestions. Review, apply or dismiss changes while preserving the original meaning and tone." })
              ] }),
              /* @__PURE__ */ jsxs2("div", { className: "rukh-home-editor-preview mt-auto border-t border-border-strong pt-[25px] max-[620px]:mt-7 max-[620px]:pt-5 dark:border-border dark:bg-card", children: [
                /* @__PURE__ */ jsxs2("div", { className: "rukh-home-editor-preview-heading flex justify-between gap-3 text-[9px] font-bold tracking-[0.12em] text-muted-foreground", children: [
                  /* @__PURE__ */ jsx3("span", { children: "WRITING STUDIO" }),
                  /* @__PURE__ */ jsx3("span", { children: "REVIEW" })
                ] }),
                /* @__PURE__ */ jsx3("h3", { className: "mt-[22px] mb-[9px] max-w-[15ch] text-[clamp(22px,2.1vw,28px)] leading-[1.12] font-semibold tracking-[-0.055em] text-foreground max-[620px]:mt-[17px]", children: "A thought, made clear." }),
                /* @__PURE__ */ jsx3("p", { className: "m-0 max-w-[39ch] text-[13px] leading-[1.8] text-muted-foreground", children: "Improve the sentence without losing the original meaning or tone." }),
                /* @__PURE__ */ jsx3("div", { className: "rukh-home-editor-preview-checks mt-[23px] flex flex-wrap gap-x-[18px] gap-y-2 text-[10px] font-semibold text-foreground", children: ["Spelling", "Grammar", "Clarity"].map((item) => /* @__PURE__ */ jsxs2(
                  "span",
                  {
                    className: "inline-flex items-center gap-[7px] dark:rounded-full dark:bg-primary-soft dark:px-2 dark:py-0.5 dark:text-primary",
                    children: [
                      /* @__PURE__ */ jsx3(
                        "span",
                        {
                          className: "size-[5px] rounded-full bg-primary",
                          "aria-hidden": "true"
                        }
                      ),
                      item
                    ]
                  },
                  item
                )) })
              ] }),
              /* @__PURE__ */ jsxs2("div", { className: "rukh-home-product-footer mt-[15px] flex items-center justify-between gap-[14px] border-t border-border pt-[17px] max-[620px]:flex-col max-[620px]:items-start max-[620px]:gap-3 max-[380px]:gap-[10px]", children: [
                /* @__PURE__ */ jsx3("p", { className: "m-0 max-w-[34ch] text-[12px] leading-[1.55] text-muted-foreground max-[620px]:max-w-[42ch]", children: "Keep the words, tone and final edit in your hands." }),
                /* @__PURE__ */ jsxs2(
                  AppLink,
                  {
                    className: `rukh-home-action ${ACTION_LINK_CLASSES}`,
                    href: "/writing",
                    children: [
                      "Open Writing Assistant",
                      " ",
                      /* @__PURE__ */ jsx3(ArrowUpRight, { className: "size-4 shrink-0", "aria-hidden": "true" })
                    ]
                  }
                )
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxs2("footer", { className: "rukh-home-footer mt-[34px] grid grid-cols-3 items-center gap-4 border-t border-border pt-[19px] max-[620px]:mt-6 max-[620px]:grid-cols-2 max-[620px]:gap-[9px]", children: [
        /* @__PURE__ */ jsx3("span", { className: "rukh-home-footer-brand text-[12px] font-bold tracking-[-0.035em] text-foreground", children: "Rukh AI" }),
        /* @__PURE__ */ jsx3("p", { className: "m-0 text-center text-[10px] leading-[1.5] text-muted-foreground max-[620px]:col-span-2 max-[620px]:row-start-2 max-[620px]:text-left", children: "Thoughtful writing. Work that moves forward." }),
        /* @__PURE__ */ jsx3("span", { className: "rukh-home-footer-note text-right text-[10px] leading-[1.5] text-muted-foreground", children: "A workspace built around your next step." })
      ] })
    ] })
  ] });
}

// test/rukh-home.test.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
test("Rukh home presents Coworker, Fly and Writing Assistant as distinct workspaces", () => {
  const html = renderToString(/* @__PURE__ */ jsx4(RukhHome, { coworkerEnabled: false }));
  assert.match(html, /Rukh AI/);
  assert.match(html, /AI Coworker/);
  assert.match(html, /Fly/);
  assert.doesNotMatch(html, /Web Editor/);
  assert.match(html, /Writing Assistant/);
  assert.match(html, /Open AI Coworker/);
  assert.doesNotMatch(html, /href="\/editor"/);
  assert.match(html, /href="\/fly"/);
  assert.match(html, /href="\/writing"/);
  assert.match(html, /href="\/coworker"/);
  assert.match(html, /Account required/);
});
test("Rukh home exposes AI Coworker only when its release flag is enabled", () => {
  const html = renderToString(/* @__PURE__ */ jsx4(RukhHome, { coworkerEnabled: true }));
  assert.match(html, /href="\/coworker"/);
  assert.match(html, /Open AI Coworker/);
  assert.doesNotMatch(html, /Private preview/);
});
/*! Bundled license information:

lucide-react/dist/esm/Icon.mjs:
  (**
   * @license lucide-react v1.91.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vdGVzdC9ydWtoLWhvbWUudGVzdC50c3giLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3NoYXJlZC9zcmMvdXRpbHMvdG9LZWJhYkNhc2UudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3NoYXJlZC9zcmMvdXRpbHMvdG9MdWNpZGVJY29uRGF0YS50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvc2hhcmVkL3NyYy91dGlscy90b0NhbWVsQ2FzZS50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvc2hhcmVkL3NyYy91dGlscy90b1Bhc2NhbENhc2UudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3NoYXJlZC9zcmMvdXRpbHMvbWVyZ2VDbGFzc2VzLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9zaGFyZWQvc3JjL2J1aWxkL2RlZmF1bHRBdHRyaWJ1dGVzLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9zaGFyZWQvc3JjL2J1aWxkL2J1aWxkTHVjaWRlSWNvbk5vZGUudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3NoYXJlZC9zcmMvYnVpbGQvYnVpbGRMdWNpZGVJY29uRm9yUmVhY3QudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3NoYXJlZC9zcmMvdXRpbHMvaGFzQTExeVByb3AudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2x1Y2lkZS1yZWFjdC9zcmMvY29udGV4dC50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvbHVjaWRlLXJlYWN0L3NyYy9JY29uLnRzIiwgIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9sdWNpZGUtcmVhY3Qvc3JjL2NyZWF0ZUx1Y2lkZUljb24udHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2x1Y2lkZS1yZWFjdC9zcmMvaWNvbnMvYXJyb3ctdXAtcmlnaHQudHMiLCAiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2x1Y2lkZS1yZWFjdC9zcmMvaWNvbnMvbW9vbi50cyIsICIuLi8uLi8uLi9ub2RlX21vZHVsZXMvbHVjaWRlLXJlYWN0L3NyYy9pY29ucy9zdW4udHMiLCAiLi4vLi4vLi4vcGFja2FnZXMvZGVzaWduLXN5c3RlbS9zcmMvVGhlbWVUb2dnbGUudHN4IiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Rlc2lnbi1zeXN0ZW0vc3JjL3RoZW1lLnRzIiwgIi4uLy4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLXVpL3NyYy9hcHBOYXZpZ2F0aW9uLnRzeCIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci11aS9zcmMvY293b3JrZXJIaXN0b3J5LnRzIiwgIi4uL3NyYy9SdWtoSG9tZS50c3giXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCBhc3NlcnQgZnJvbSBcIm5vZGU6YXNzZXJ0L3N0cmljdFwiO1xuaW1wb3J0IHRlc3QgZnJvbSBcIm5vZGU6dGVzdFwiO1xuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHsgcmVuZGVyVG9TdHJpbmcgfSBmcm9tIFwicmVhY3QtZG9tL3NlcnZlci5icm93c2VyXCI7XG5pbXBvcnQgUnVraEhvbWUgZnJvbSBcIi4uL3NyYy9SdWtoSG9tZVwiO1xuXG50ZXN0KFwiUnVraCBob21lIHByZXNlbnRzIENvd29ya2VyLCBGbHkgYW5kIFdyaXRpbmcgQXNzaXN0YW50IGFzIGRpc3RpbmN0IHdvcmtzcGFjZXNcIiwgKCkgPT4ge1xuICBjb25zdCBodG1sID0gcmVuZGVyVG9TdHJpbmcoPFJ1a2hIb21lIGNvd29ya2VyRW5hYmxlZD17ZmFsc2V9IC8+KTtcblxuICBhc3NlcnQubWF0Y2goaHRtbCwgL1J1a2ggQUkvKTtcbiAgYXNzZXJ0Lm1hdGNoKGh0bWwsIC9BSSBDb3dvcmtlci8pO1xuICBhc3NlcnQubWF0Y2goaHRtbCwgL0ZseS8pO1xuICBhc3NlcnQuZG9lc05vdE1hdGNoKGh0bWwsIC9XZWIgRWRpdG9yLyk7XG4gIGFzc2VydC5tYXRjaChodG1sLCAvV3JpdGluZyBBc3Npc3RhbnQvKTtcbiAgYXNzZXJ0Lm1hdGNoKGh0bWwsIC9PcGVuIEFJIENvd29ya2VyLyk7XG4gIGFzc2VydC5kb2VzTm90TWF0Y2goaHRtbCwgL2hyZWY9XCJcXC9lZGl0b3JcIi8pO1xuICBhc3NlcnQubWF0Y2goaHRtbCwgL2hyZWY9XCJcXC9mbHlcIi8pO1xuICBhc3NlcnQubWF0Y2goaHRtbCwgL2hyZWY9XCJcXC93cml0aW5nXCIvKTtcbiAgYXNzZXJ0Lm1hdGNoKGh0bWwsIC9ocmVmPVwiXFwvY293b3JrZXJcIi8pO1xuICBhc3NlcnQubWF0Y2goaHRtbCwgL0FjY291bnQgcmVxdWlyZWQvKTtcbn0pO1xuXG50ZXN0KFwiUnVraCBob21lIGV4cG9zZXMgQUkgQ293b3JrZXIgb25seSB3aGVuIGl0cyByZWxlYXNlIGZsYWcgaXMgZW5hYmxlZFwiLCAoKSA9PiB7XG4gIGNvbnN0IGh0bWwgPSByZW5kZXJUb1N0cmluZyg8UnVraEhvbWUgY293b3JrZXJFbmFibGVkPXt0cnVlfSAvPik7XG5cbiAgYXNzZXJ0Lm1hdGNoKGh0bWwsIC9ocmVmPVwiXFwvY293b3JrZXJcIi8pO1xuICBhc3NlcnQubWF0Y2goaHRtbCwgL09wZW4gQUkgQ293b3JrZXIvKTtcbiAgYXNzZXJ0LmRvZXNOb3RNYXRjaChodG1sLCAvUHJpdmF0ZSBwcmV2aWV3Lyk7XG59KTtcbiIsICIvKipcbiAqIENvbnZlcnRzIHN0cmluZyB0byBrZWJhYiBjYXNlXG4gKlxuICogQHBhcmFtIHtzdHJpbmd9IHZhbHVlXG4gKiBAcmV0dXJucyB7c3RyaW5nfSBBIGtlYmFiaXplZCBzdHJpbmdcbiAqL1xuZXhwb3J0IGNvbnN0IHRvS2ViYWJDYXNlID0gKHZhbHVlOiBzdHJpbmcpOiBzdHJpbmcgPT5cbiAgKHZhbHVlLm1hdGNoKC9cXGQrW3hYXVxcZCt8W0EtWl0/W2Etel0rfFtBLVpdfFxcZCsvZykgPz8gW10pLmpvaW4oJy0nKS50b0xvd2VyQ2FzZSgpO1xuIiwgImltcG9ydCB7IHRvS2ViYWJDYXNlIH0gZnJvbSAnLi90b0tlYmFiQ2FzZSc7XG5pbXBvcnQgdHlwZSB7IEx1Y2lkZUljb25EYXRhLCBMdWNpZGVJY29uTm9kZSB9IGZyb20gJy4uL2J1aWxkL3R5cGVzJztcblxuLyoqXG4gKiBDb252ZXJ0cyBsZWdhY3kgYChuYW1lLCBpY29uTm9kZSwgYWxpYXNlcz8pYCBpY29uIGFyZ3VtZW50cyBpbnRvIGljb24gZGF0YSBvYmplY3QgZm9ybWF0LlxuICovXG5leHBvcnQgZnVuY3Rpb24gdG9MdWNpZGVJY29uRGF0YShcbiAgaWNvbk5hbWU6IHN0cmluZyxcbiAgaWNvbk5vZGU6IEx1Y2lkZUljb25Ob2RlW10sXG4gIGFsaWFzZXM6IHN0cmluZ1tdID0gW10sXG4pOiBMdWNpZGVJY29uRGF0YSB7XG4gIGlmIChpY29uTm9kZSA9PSBudWxsKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKCdbbHVjaWRlXTogaWNvbk5vZGUgaXMgcmVxdWlyZWQgd2hlbiBpY29uIG5hbWUgaXMgdXNlZCcpO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBuYW1lOiB0b0tlYmFiQ2FzZShpY29uTmFtZSksXG4gICAgc2l6ZTogMjQsXG4gICAgbm9kZTogaWNvbk5vZGUsXG4gICAgLi4uKGFsaWFzZXMubGVuZ3RoID4gMCA/IHsgYWxpYXNlcyB9IDoge30pLFxuICB9O1xufVxuIiwgIi8qKlxuICogQ29udmVydHMgc3RyaW5nIHRvIGNhbWVsIGNhc2VcbiAqXG4gKiBAcGFyYW0ge3N0cmluZ30gc3RyaW5nXG4gKiBAcmV0dXJucyB7c3RyaW5nfSBBIGNhbWVsaXplZCBzdHJpbmdcbiAqL1xuZXhwb3J0IGNvbnN0IHRvQ2FtZWxDYXNlID0gPFQgZXh0ZW5kcyBzdHJpbmc+KHN0cmluZzogVCkgPT4ge1xuICBsZXQgb3V0ID0gJyc7XG4gIGxldCB1cHBlck5leHQgPSBmYWxzZTtcblxuICBmb3IgKGNvbnN0IGNoIG9mIHN0cmluZykge1xuICAgIGlmIChjaCA9PT0gJy0nIHx8IGNoID09PSAnXycgfHwgY2ggPD0gJyAnKSB7XG4gICAgICB1cHBlck5leHQgPSBvdXQubGVuZ3RoID4gMDtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cblxuICAgIGlmIChvdXQubGVuZ3RoID09PSAwKSB7XG4gICAgICBvdXQgKz0gY2gudG9Mb3dlckNhc2UoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgb3V0ICs9IHVwcGVyTmV4dCA/IGNoLnRvVXBwZXJDYXNlKCkgOiBjaDtcbiAgICB9XG5cbiAgICB1cHBlck5leHQgPSBmYWxzZTtcbiAgfVxuXG4gIHJldHVybiBvdXQgYXMgc3RyaW5nO1xufTtcbiIsICJpbXBvcnQgeyBDYW1lbFRvUGFzY2FsIH0gZnJvbSAnLi4vdXRpbGl0eS10eXBlcyc7XG5pbXBvcnQgeyB0b0NhbWVsQ2FzZSB9IGZyb20gJy4vdG9DYW1lbENhc2UnO1xuXG4vKipcbiAqIENvbnZlcnRzIHN0cmluZyB0byBwYXNjYWwgY2FzZVxuICpcbiAqIEBwYXJhbSB7c3RyaW5nfSBzdHJpbmdcbiAqIEByZXR1cm5zIHtzdHJpbmd9IEEgcGFzY2FsaXplZCBzdHJpbmdcbiAqL1xuZXhwb3J0IGNvbnN0IHRvUGFzY2FsQ2FzZSA9IDxUIGV4dGVuZHMgc3RyaW5nPihzdHJpbmc6IFQpOiBDYW1lbFRvUGFzY2FsPFQ+ID0+IHtcbiAgY29uc3QgY2FtZWxDYXNlID0gdG9DYW1lbENhc2Uoc3RyaW5nKTtcblxuICByZXR1cm4gKGNhbWVsQ2FzZS5jaGFyQXQoMCkudG9VcHBlckNhc2UoKSArIGNhbWVsQ2FzZS5zbGljZSgxKSkgYXMgQ2FtZWxUb1Bhc2NhbDxUPjtcbn07XG4iLCAiLyoqXG4gKiBNZXJnZXMgY2xhc3NlcyBpbnRvIGEgc2luZ2xlIHN0cmluZ1xuICpcbiAqIEBwYXJhbSB7YXJyYXl9IGNsYXNzZXNcbiAqIEByZXR1cm5zIHtzdHJpbmd9IEEgc3RyaW5nIG9mIGNsYXNzZXNcbiAqL1xuZXhwb3J0IGNvbnN0IG1lcmdlQ2xhc3NlcyA9ICguLi5jbGFzc2VzOiAoc3RyaW5nIHwgdW5kZWZpbmVkIHwgbnVsbClbXSkgPT4ge1xuICBjb25zdCB0b2tlbnMgPSBuZXcgU2V0PHN0cmluZz4oKTtcblxuICBmb3IgKGNvbnN0IGNscyBvZiBjbGFzc2VzKSB7XG4gICAgaWYgKHR5cGVvZiBjbHMgIT09ICdzdHJpbmcnKSBjb250aW51ZTtcbiAgICBmb3IgKGNvbnN0IHRva2VuIG9mIGNscy5zcGxpdCgvXFxzKy8pKSB7XG4gICAgICBpZiAodG9rZW4pIHRva2Vucy5hZGQodG9rZW4pO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBbLi4udG9rZW5zXS5qb2luKCcgJyk7XG59O1xuIiwgImNvbnN0IGRlZmF1bHRBdHRyaWJ1dGVzID0ge1xuICB4bWxuczogJ2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyxcbiAgd2lkdGg6IDI0LFxuICBoZWlnaHQ6IDI0LFxuICB2aWV3Qm94OiAnMCAwIDI0IDI0JyxcbiAgZmlsbDogJ25vbmUnLFxuICBzdHJva2U6ICdjdXJyZW50Q29sb3InLFxuICAnc3Ryb2tlLXdpZHRoJzogMixcbiAgJ3N0cm9rZS1saW5lY2FwJzogJ3JvdW5kJyxcbiAgJ3N0cm9rZS1saW5lam9pbic6ICdyb3VuZCcsXG59IGFzIGNvbnN0O1xuXG5leHBvcnQgZGVmYXVsdCBkZWZhdWx0QXR0cmlidXRlcztcbiIsICJpbXBvcnQgdHlwZSB7IEx1Y2lkZUJ1aWxkUGFyYW1zLCBMdWNpZGVJY29uRGF0YSwgTHVjaWRlSWNvbk5vZGUsIFNWR1Byb3BzIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgZGVmYXVsdEF0dHJpYnV0ZXMgZnJvbSAnLi9kZWZhdWx0QXR0cmlidXRlcyc7XG5pbXBvcnQgeyBtZXJnZUNsYXNzZXMgfSBmcm9tICcuLi91dGlscy9tZXJnZUNsYXNzZXMnO1xuXG5mdW5jdGlvbiBpc0RlZmluZWQ8VD4odmFsdWU6IFQgfCBudWxsIHwgdW5kZWZpbmVkKTogdmFsdWUgaXMgVCB7XG4gIHJldHVybiB2YWx1ZSAhPT0gbnVsbCAmJiB2YWx1ZSAhPT0gdW5kZWZpbmVkO1xufVxuXG4vKipcbiAqIENyZWF0ZXMgYSBMdWNpZGUgaWNvbiBub2RlIChhbiBzdmdzb24tbGlrZSBmb3JtYXQpIGZyb20gYSBMdWNpZGUgaWNvbiBvYmplY3QuXG4gKlxuICogQHBhcmFtIGljb24gVGhlIGljb24gdG8gYnVpbGQuXG4gKiBAcGFyYW0gcGFyYW1zIEFkZGl0aW9uYWwgYnVpbGQgcGFyYW1ldGVycy5cbiAqL1xuZnVuY3Rpb24gYnVpbGRMdWNpZGVJY29uTm9kZShpY29uOiBMdWNpZGVJY29uRGF0YSwgcGFyYW1zOiBMdWNpZGVCdWlsZFBhcmFtcyA9IHt9KTogTHVjaWRlSWNvbk5vZGUge1xuICBjb25zdCBhdHRyaWJ1dGVOYW1lcyA9IHBhcmFtcy5hdHRyaWJ1dGVOYW1lcyA/PyB7fTtcbiAgY29uc3QgZ2V0QXR0cmlidXRlTmFtZSA9IChhdHRyaWJ1dGVOYW1lOiBzdHJpbmcpID0+XG4gICAgYXR0cmlidXRlTmFtZXNbYXR0cmlidXRlTmFtZV0gPz8gYXR0cmlidXRlTmFtZTtcblxuICBjb25zdCB2aWV3Qm94V2lkdGggPSBpY29uLnNpemUgPz8gaWNvbi53aWR0aCA/PyBkZWZhdWx0QXR0cmlidXRlc1snd2lkdGgnXTtcbiAgY29uc3Qgdmlld0JveEhlaWdodCA9IGljb24uc2l6ZSA/PyBpY29uLmhlaWdodCA/PyBkZWZhdWx0QXR0cmlidXRlc1snaGVpZ2h0J107XG4gIGNvbnN0IGFsaWFzQ2xhc3NOYW1lcyA9XG4gICAgaWNvbi5hbGlhc2VzXG4gICAgICA/LmZpbHRlcigoYWxpYXM6IHN0cmluZyk6IGFsaWFzIGlzIHN0cmluZyA9PiB0eXBlb2YgYWxpYXMgPT09ICdzdHJpbmcnICYmIGFsaWFzLnRyaW0oKSAhPT0gJycpXG4gICAgICAubWFwKChhbGlhczogc3RyaW5nKSA9PiBgbHVjaWRlLSR7YWxpYXN9YCkgPz8gW107XG4gIGNvbnN0IGljb25DbGFzc05hbWVzID0gWy4uLihpY29uLm5hbWUgPyBbYGx1Y2lkZS0ke2ljb24ubmFtZX1gXSA6IFtdKSwgLi4uYWxpYXNDbGFzc05hbWVzXTtcbiAgY29uc3QgY2xhc3NOYW1lc0Zyb21DbGFzc05hbWUgPSBwYXJhbXMuY2xhc3NOYW1lPy5zcGxpdCgnICcpLmZpbHRlcihCb29sZWFuKSA/PyBbXTtcbiAgY29uc3QgY2xhc3NOYW1lID1cbiAgICBwYXJhbXMuaW5jbHVkZURlZmF1bHRDbGFzc2VzID09PSBmYWxzZVxuICAgICAgPyBtZXJnZUNsYXNzZXMoLi4uY2xhc3NOYW1lc0Zyb21DbGFzc05hbWUpXG4gICAgICA6IG1lcmdlQ2xhc3NlcygnbHVjaWRlJywgLi4uaWNvbkNsYXNzTmFtZXMsIC4uLmNsYXNzTmFtZXNGcm9tQ2xhc3NOYW1lKTtcblxuICBsZXQgY2FsY3VsYXRlZFN0cm9rZVdpZHRoID0gcGFyYW1zLnN0cm9rZVdpZHRoID8/IGRlZmF1bHRBdHRyaWJ1dGVzWydzdHJva2Utd2lkdGgnXTtcblxuICBpZiAocGFyYW1zLmFic29sdXRlU3Ryb2tlV2lkdGgpIHtcbiAgICBjb25zdCBzY2FsZWQgPVxuICAgICAgKE51bWJlcihjYWxjdWxhdGVkU3Ryb2tlV2lkdGgpICpcbiAgICAgICAgTnVtYmVyKGljb24uc2l6ZSA/PyBpY29uLndpZHRoID8/IGRlZmF1bHRBdHRyaWJ1dGVzWyd3aWR0aCddKSkgL1xuICAgICAgTnVtYmVyKHBhcmFtcy5zaXplID8/IHBhcmFtcy53aWR0aCA/PyBkZWZhdWx0QXR0cmlidXRlc1snd2lkdGgnXSk7XG5cbiAgICAvLyBPbmx5IG51bWVyaWMgbGVuZ3RocyBjYW4gYmUgc2NhbGVkOyBhIENTUyB1bml0IHN1Y2ggYXMgYDFlbWAsIG9yIGEgc2l6ZSBvZiBgMGAsIG1ha2VzIHRoZVxuICAgIC8vIGNvbnZlcnNpb24gbm9uLWZpbml0ZSwgc28gdGhlIHVuc2NhbGVkIHdpZHRoIHN0YW5kcyByYXRoZXIgdGhhbiBlbWl0dGluZyBgTmFOYC5cbiAgICBpZiAoTnVtYmVyLmlzRmluaXRlKHNjYWxlZCkpIGNhbGN1bGF0ZWRTdHJva2VXaWR0aCA9IHNjYWxlZDtcbiAgfVxuXG4gIGNvbnN0IGF0dHJpYnV0ZXMgPSB7XG4gICAgLi4uT2JqZWN0LmVudHJpZXMoZGVmYXVsdEF0dHJpYnV0ZXMpLnJlZHVjZSgoYXR0cnMsIFthdHRyTmFtZSwgdmFsdWVdKSA9PiB7XG4gICAgICBhdHRyc1tnZXRBdHRyaWJ1dGVOYW1lKGF0dHJOYW1lKV0gPSB2YWx1ZTtcbiAgICAgIHJldHVybiBhdHRycztcbiAgICB9LCB7fSBhcyBTVkdQcm9wcyksXG4gICAgLi4uKCdjb2xvcicgaW4gcGFyYW1zICYmXG4gICAgICBwYXJhbXMuY29sb3IgJiYge1xuICAgICAgICBbZ2V0QXR0cmlidXRlTmFtZSgnc3Ryb2tlJyldOiBwYXJhbXMuY29sb3IsXG4gICAgICB9KSxcbiAgICAuLi4oJ3NpemUnIGluIHBhcmFtcyAmJlxuICAgICAgaXNEZWZpbmVkKHBhcmFtcy5zaXplKSAmJiB7XG4gICAgICAgIFtnZXRBdHRyaWJ1dGVOYW1lKCd3aWR0aCcpXTogcGFyYW1zLnNpemUsXG4gICAgICAgIFtnZXRBdHRyaWJ1dGVOYW1lKCdoZWlnaHQnKV06IHBhcmFtcy5zaXplLFxuICAgICAgfSksXG4gICAgLi4uKCd3aWR0aCcgaW4gcGFyYW1zICYmXG4gICAgICBpc0RlZmluZWQocGFyYW1zLndpZHRoKSAmJiB7XG4gICAgICAgIFtnZXRBdHRyaWJ1dGVOYW1lKCd3aWR0aCcpXTogcGFyYW1zLndpZHRoLFxuICAgICAgfSksXG4gICAgLi4uKCdoZWlnaHQnIGluIHBhcmFtcyAmJlxuICAgICAgaXNEZWZpbmVkKHBhcmFtcy5oZWlnaHQpICYmIHtcbiAgICAgICAgW2dldEF0dHJpYnV0ZU5hbWUoJ2hlaWdodCcpXTogcGFyYW1zLmhlaWdodCxcbiAgICAgIH0pLFxuICAgIFtnZXRBdHRyaWJ1dGVOYW1lKCdzdHJva2Utd2lkdGgnKV06IGNhbGN1bGF0ZWRTdHJva2VXaWR0aCxcbiAgICAuLi4oY2xhc3NOYW1lICYmIHtcbiAgICAgIFtnZXRBdHRyaWJ1dGVOYW1lKCdjbGFzcycpXTogY2xhc3NOYW1lLFxuICAgIH0pLFxuICAgIFtnZXRBdHRyaWJ1dGVOYW1lKCd2aWV3Qm94JyldOiBgMCAwICR7dmlld0JveFdpZHRofSAke3ZpZXdCb3hIZWlnaHR9YCxcbiAgICAuLi4ocGFyYW1zLmhhc0ExMXlQcm9wID09PSBmYWxzZVxuICAgICAgPyB7XG4gICAgICAgICAgW2dldEF0dHJpYnV0ZU5hbWUoJ2FyaWEtaGlkZGVuJyldOiAndHJ1ZScsXG4gICAgICAgIH1cbiAgICAgIDoge30pLFxuICAgIC4uLignYXR0cmlidXRlcycgaW4gcGFyYW1zICYmIHBhcmFtcy5hdHRyaWJ1dGVzKSxcbiAgfTtcblxuICByZXR1cm4gW1xuICAgICdzdmcnLFxuICAgIGF0dHJpYnV0ZXMsXG4gICAgaWNvbi5ub2RlLm1hcCgoY2hpbGQpOiBMdWNpZGVJY29uTm9kZSA9PiB7XG4gICAgICBjb25zdCBbbmFtZSwgYXR0cnMsIGNoaWxkcmVuXSA9IGNoaWxkO1xuICAgICAgY29uc3QgbmV4dEF0dHJzID0gcGFyYW1zLm5vblNjYWxpbmdTdHJva2VcbiAgICAgICAgPyB7IFtnZXRBdHRyaWJ1dGVOYW1lKCd2ZWN0b3ItZWZmZWN0JyldOiAnbm9uLXNjYWxpbmctc3Ryb2tlJywgLi4uYXR0cnMgfVxuICAgICAgICA6IGF0dHJzO1xuXG4gICAgICByZXR1cm4gY2hpbGRyZW4gPyBbbmFtZSwgbmV4dEF0dHJzLCBjaGlsZHJlbl0gOiBbbmFtZSwgbmV4dEF0dHJzXTtcbiAgICB9KSxcbiAgXTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgYnVpbGRMdWNpZGVJY29uTm9kZTtcbiIsICJpbXBvcnQgYnVpbGRMdWNpZGVJY29uTm9kZSBmcm9tICcuL2J1aWxkTHVjaWRlSWNvbk5vZGUnO1xuaW1wb3J0IHR5cGUgeyBMdWNpZGVCdWlsZFBhcmFtcywgTHVjaWRlSWNvbkRhdGEsIEx1Y2lkZUljb25Ob2RlIH0gZnJvbSAnLi90eXBlcyc7XG5cbi8qKlxuICogQ3JlYXRlcyBhIFJlYWN0LWNvbXBhdGlibGUgTHVjaWRlIGljb24gbm9kZSAoYW4gc3Znc29uLWxpa2UgZm9ybWF0KSBmcm9tIGEgTHVjaWRlIGljb24gb2JqZWN0LlxuICpcbiAqIEBwYXJhbSBpY29uIFRoZSBpY29uIHRvIGJ1aWxkLlxuICogQHBhcmFtIHBhcmFtcyBBZGRpdGlvbmFsIGJ1aWxkIHBhcmFtZXRlcnMuXG4gKi9cbmZ1bmN0aW9uIGJ1aWxkTHVjaWRlSWNvbkZvclJlYWN0KFxuICBpY29uOiBMdWNpZGVJY29uRGF0YSxcbiAgcGFyYW1zOiBMdWNpZGVCdWlsZFBhcmFtcyA9IHt9LFxuKTogTHVjaWRlSWNvbk5vZGUge1xuICByZXR1cm4gYnVpbGRMdWNpZGVJY29uTm9kZShpY29uLCB7XG4gICAgLi4ucGFyYW1zLFxuICAgIGF0dHJpYnV0ZU5hbWVzOiB7XG4gICAgICAuLi5wYXJhbXMuYXR0cmlidXRlTmFtZXMsXG4gICAgICBjbGFzczogJ2NsYXNzTmFtZScsXG4gICAgICAnc3Ryb2tlLXdpZHRoJzogJ3N0cm9rZVdpZHRoJyxcbiAgICAgICdzdHJva2UtbGluZWNhcCc6ICdzdHJva2VMaW5lY2FwJyxcbiAgICAgICdzdHJva2UtbGluZWpvaW4nOiAnc3Ryb2tlTGluZWpvaW4nLFxuICAgICAgJ3ZlY3Rvci1lZmZlY3QnOiAndmVjdG9yRWZmZWN0JyxcbiAgICB9LFxuICB9KTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgYnVpbGRMdWNpZGVJY29uRm9yUmVhY3Q7XG4iLCAiLyoqXG4gKiBDaGVjayBpZiBhIGNvbXBvbmVudCBoYXMgYW4gYWNjZXNzaWJpbGl0eSBwcm9wXG4gKlxuICogQHBhcmFtIHtvYmplY3R9IFtwcm9wc11cbiAqIEByZXR1cm5zIHtib29sZWFufSBXaGV0aGVyIHRoZSBjb21wb25lbnQgaGFzIGFuIGFjY2Vzc2liaWxpdHkgcHJvcFxuICovXG5leHBvcnQgY29uc3QgaGFzQTExeVByb3AgPSAocHJvcHM/OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IG51bGwpOiBib29sZWFuID0+IHtcbiAgaWYgKHByb3BzID09IG51bGwgfHwgdHlwZW9mIHByb3BzICE9PSAnb2JqZWN0Jykge1xuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIGZvciAoY29uc3QgcHJvcCBpbiBwcm9wcykge1xuICAgIGlmIChcbiAgICAgIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChwcm9wcywgcHJvcCkgJiZcbiAgICAgIChwcm9wLnN0YXJ0c1dpdGgoJ2FyaWEtJykgfHwgcHJvcCA9PT0gJ3JvbGUnIHx8IHByb3AgPT09ICd0aXRsZScpICYmXG4gICAgICBwcm9wc1twcm9wXSAhPSBudWxsXG4gICAgKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gZmFsc2U7XG59O1xuIiwgIid1c2UgY2xpZW50JztcblxuaW1wb3J0IHsgY3JlYXRlQ29udGV4dCwgY3JlYXRlRWxlbWVudCwgdHlwZSBSZWFjdE5vZGUsIHVzZUNvbnRleHQsIHVzZU1lbW8gfSBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBMdWNpZGVQcm9wcyB9IGZyb20gJy4vdHlwZXMnO1xuXG50eXBlIEx1Y2lkZUNvbmZpZyA9IHtcbiAgc2l6ZTogbnVtYmVyIHwgc3RyaW5nO1xuICBjb2xvcjogc3RyaW5nO1xuICBzdHJva2VXaWR0aDogbnVtYmVyIHwgc3RyaW5nO1xuICAvKipcbiAgICogQGRlcHJlY2F0ZWQgVXNlIGBub25TY2FsaW5nU3Ryb2tlYCBpbnN0ZWFkLlxuICAgKi9cbiAgYWJzb2x1dGVTdHJva2VXaWR0aDogYm9vbGVhbjtcbiAgbm9uU2NhbGluZ1N0cm9rZTogYm9vbGVhbjtcbiAgY2xhc3NOYW1lOiBzdHJpbmc7XG59O1xuXG5jb25zdCBMdWNpZGVDb250ZXh0ID0gY3JlYXRlQ29udGV4dDxMdWNpZGVQcm9wcz4oe30pO1xuXG50eXBlIEx1Y2lkZVByb3ZpZGVyUHJvcHMgPSB7XG4gIGNoaWxkcmVuOiBSZWFjdE5vZGU7XG59ICYgUGFydGlhbDxMdWNpZGVDb25maWc+O1xuXG5leHBvcnQgZnVuY3Rpb24gTHVjaWRlUHJvdmlkZXIoe1xuICBjaGlsZHJlbixcbiAgc2l6ZSxcbiAgY29sb3IsXG4gIHN0cm9rZVdpZHRoLFxuICBhYnNvbHV0ZVN0cm9rZVdpZHRoLFxuICBub25TY2FsaW5nU3Ryb2tlLFxuICBjbGFzc05hbWUsXG59OiBMdWNpZGVQcm92aWRlclByb3BzKSB7XG4gIGNvbnN0IHZhbHVlID0gdXNlTWVtbyhcbiAgICAoKSA9PiAoe1xuICAgICAgc2l6ZSxcbiAgICAgIGNvbG9yLFxuICAgICAgc3Ryb2tlV2lkdGgsXG4gICAgICBhYnNvbHV0ZVN0cm9rZVdpZHRoLFxuICAgICAgbm9uU2NhbGluZ1N0cm9rZSxcbiAgICAgIGNsYXNzTmFtZSxcbiAgICB9KSxcbiAgICBbc2l6ZSwgY29sb3IsIHN0cm9rZVdpZHRoLCBhYnNvbHV0ZVN0cm9rZVdpZHRoLCBub25TY2FsaW5nU3Ryb2tlLCBjbGFzc05hbWVdLFxuICApO1xuXG4gIHJldHVybiBjcmVhdGVFbGVtZW50KEx1Y2lkZUNvbnRleHQuUHJvdmlkZXIsIHsgdmFsdWUgfSwgY2hpbGRyZW4pO1xufVxuXG5leHBvcnQgY29uc3QgdXNlTHVjaWRlQ29udGV4dCA9ICgpID0+IHVzZUNvbnRleHQoTHVjaWRlQ29udGV4dCk7XG4iLCAiJ3VzZSBjbGllbnQnO1xuXG5pbXBvcnQgeyBjcmVhdGVFbGVtZW50LCBmb3J3YXJkUmVmIH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgYnVpbGRMdWNpZGVJY29uRm9yUmVhY3QsIGhhc0ExMXlQcm9wLCBtZXJnZUNsYXNzZXMgfSBmcm9tICdAbHVjaWRlL3NoYXJlZCc7XG5pbXBvcnQgeyBMdWNpZGVJY29uRGF0YSwgTHVjaWRlSWNvbk5vZGUsIEx1Y2lkZVByb3BzIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyB1c2VMdWNpZGVDb250ZXh0IH0gZnJvbSAnLi9jb250ZXh0JztcblxudHlwZSBJY29uQ29tcG9uZW50UHJvcHMgPSBMdWNpZGVQcm9wcyAmXG4gIChcbiAgICB8IHtcbiAgICAgICAgaWNvbk5vZGU6IEx1Y2lkZUljb25Ob2RlW107XG4gICAgICAgIGljb24/OiBuZXZlcjtcbiAgICAgIH1cbiAgICB8IHtcbiAgICAgICAgaWNvbjogTHVjaWRlSWNvbkRhdGE7XG4gICAgICAgIGljb25Ob2RlPzogbmV2ZXI7XG4gICAgICB9XG4gICk7XG5cbi8qKlxuICogTHVjaWRlIGljb24gY29tcG9uZW50XG4gKlxuICogQGNvbXBvbmVudCBJY29uXG4gKiBAcGFyYW0ge29iamVjdH0gcHJvcHNcbiAqIEBwYXJhbSB7c3RyaW5nfSBwcm9wcy5jb2xvciAtIFRoZSBjb2xvciBvZiB0aGUgaWNvblxuICogQHBhcmFtIHtudW1iZXJ9IHByb3BzLnNpemUgLSBUaGUgc2l6ZSBvZiB0aGUgaWNvblxuICogQHBhcmFtIHtudW1iZXJ9IHByb3BzLnN0cm9rZVdpZHRoIC0gVGhlIHN0cm9rZSB3aWR0aCBvZiB0aGUgaWNvblxuICogQHBhcmFtIHtib29sZWFufSBwcm9wcy5hYnNvbHV0ZVN0cm9rZVdpZHRoIC0gV2hldGhlciB0byB1c2UgYWJzb2x1dGUgc3Ryb2tlIHdpZHRoXG4gKiBAcGFyYW0ge2Jvb2xlYW59IHByb3BzLm5vblNjYWxpbmdTdHJva2UgLSBXaGV0aGVyIHRvIHVzZSBub24gc2NhbGluZyBzdHJva2VzXG4gKiBAcGFyYW0ge3N0cmluZ30gcHJvcHMuY2xhc3NOYW1lIC0gVGhlIGNsYXNzIG5hbWUgb2YgdGhlIGljb25cbiAqIEBwYXJhbSB7THVjaWRlSWNvbk5vZGVbXX0gcHJvcHMuY2hpbGRyZW4gLSBUaGUgY2hpbGRyZW4gb2YgdGhlIGljb25cbiAqIEBwYXJhbSB7THVjaWRlSWNvbk5vZGVbXX0gcHJvcHMuaWNvbk5vZGUgLSBUaGUgaWNvbiBub2RlIG9mIHRoZSBpY29uXG4gKlxuICogQHJldHVybnMge0ZvcndhcmRSZWZFeG90aWNDb21wb25lbnR9IEx1Y2lkZUljb25cbiAqL1xuY29uc3QgSWNvbiA9IGZvcndhcmRSZWY8U1ZHU1ZHRWxlbWVudCwgSWNvbkNvbXBvbmVudFByb3BzPihcbiAgKFxuICAgIHtcbiAgICAgIGNvbG9yLFxuICAgICAgc2l6ZSxcbiAgICAgIHdpZHRoLFxuICAgICAgaGVpZ2h0LFxuICAgICAgc3Ryb2tlV2lkdGgsXG4gICAgICBhYnNvbHV0ZVN0cm9rZVdpZHRoLFxuICAgICAgbm9uU2NhbGluZ1N0cm9rZSxcbiAgICAgIGNsYXNzTmFtZSA9ICcnLFxuICAgICAgY2hpbGRyZW4sXG4gICAgICBpY29uTm9kZSA9IFtdLFxuICAgICAgaWNvbiA9IHtcbiAgICAgICAgbm9kZTogaWNvbk5vZGUsXG4gICAgICAgIGFsaWFzZXM6IFtdLFxuICAgICAgICBzaXplOiAyNCxcbiAgICAgIH0sXG4gICAgICAuLi5yZXN0XG4gICAgfSxcbiAgICByZWYsXG4gICkgPT4ge1xuICAgIGNvbnN0IHtcbiAgICAgIHNpemU6IGNvbnRleHRTaXplID0gMjQsXG4gICAgICBzdHJva2VXaWR0aDogY29udGV4dFN0cm9rZVdpZHRoID0gMixcbiAgICAgIGFic29sdXRlU3Ryb2tlV2lkdGg6IGNvbnRleHRBYnNvbHV0ZVN0cm9rZVdpZHRoID0gZmFsc2UsXG4gICAgICBub25TY2FsaW5nU3Ryb2tlOiBjb250ZXh0Tm9uU2NhbGluZ1N0cm9rZSA9IGZhbHNlLFxuICAgICAgY29sb3I6IGNvbnRleHRDb2xvciA9ICdjdXJyZW50Q29sb3InLFxuICAgICAgY2xhc3NOYW1lOiBjb250ZXh0Q2xhc3MgPSAnJyxcbiAgICB9ID0gdXNlTHVjaWRlQ29udGV4dCgpID8/IHt9O1xuXG4gICAgY29uc3QgaGFzQWNjZXNzaWJsZVByb3AgPSBoYXNBMTF5UHJvcChyZXN0KTtcblxuICAgIGNvbnN0IFtuYW1lLCBzdmdBdHRyaWJ1dGVzLCBidWlsdEljb25Ob2RlID0gW11dID0gYnVpbGRMdWNpZGVJY29uRm9yUmVhY3QoaWNvbiwge1xuICAgICAgY29sb3I6IGNvbG9yID8/IGNvbnRleHRDb2xvcixcbiAgICAgIHdpZHRoOiB3aWR0aCA/PyBzaXplID8/IGNvbnRleHRTaXplLFxuICAgICAgaGVpZ2h0OiBoZWlnaHQgPz8gc2l6ZSA/PyBjb250ZXh0U2l6ZSxcbiAgICAgIHN0cm9rZVdpZHRoOiBzdHJva2VXaWR0aCA/PyBjb250ZXh0U3Ryb2tlV2lkdGgsXG4gICAgICBhYnNvbHV0ZVN0cm9rZVdpZHRoOiBhYnNvbHV0ZVN0cm9rZVdpZHRoID8/IGNvbnRleHRBYnNvbHV0ZVN0cm9rZVdpZHRoLFxuICAgICAgbm9uU2NhbGluZ1N0cm9rZTogbm9uU2NhbGluZ1N0cm9rZSA/PyBjb250ZXh0Tm9uU2NhbGluZ1N0cm9rZSxcbiAgICAgIGNsYXNzTmFtZTogbWVyZ2VDbGFzc2VzKGNvbnRleHRDbGFzcywgY2xhc3NOYW1lKSxcbiAgICAgIGhhc0ExMXlQcm9wOiBoYXNBY2Nlc3NpYmxlUHJvcCxcbiAgICAgIGF0dHJpYnV0ZXM6IHJlc3QsXG4gICAgfSk7XG5cbiAgICByZXR1cm4gY3JlYXRlRWxlbWVudChcbiAgICAgIG5hbWUsXG4gICAgICB7XG4gICAgICAgIHJlZixcbiAgICAgICAgLi4uc3ZnQXR0cmlidXRlcyxcbiAgICAgIH0sXG4gICAgICBbXG4gICAgICAgIC4uLmJ1aWx0SWNvbk5vZGUubWFwKChbdGFnLCBhdHRyc10pID0+IGNyZWF0ZUVsZW1lbnQodGFnLCBhdHRycykpLFxuICAgICAgICAuLi4oQXJyYXkuaXNBcnJheShjaGlsZHJlbikgPyBjaGlsZHJlbiA6IFtjaGlsZHJlbl0pLFxuICAgICAgXSxcbiAgICApO1xuICB9LFxuKTtcblxuZXhwb3J0IGRlZmF1bHQgSWNvbjtcbiIsICJpbXBvcnQgeyBjcmVhdGVFbGVtZW50LCBmb3J3YXJkUmVmIH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdG9MdWNpZGVJY29uRGF0YSwgdG9QYXNjYWxDYXNlIH0gZnJvbSAnQGx1Y2lkZS9zaGFyZWQnO1xuaW1wb3J0IHsgTHVjaWRlSWNvbiwgTHVjaWRlSWNvbkRhdGEsIEx1Y2lkZUljb25Ob2RlLCBMdWNpZGVQcm9wcyB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IEljb24gZnJvbSAnLi9JY29uJztcblxuLyoqXG4gKiBDcmVhdGVzIGEgTHVjaWRlIGljb24gY29tcG9uZW50IGZyb20gaWNvbiBkYXRhLlxuICpcbiAqIEBwYXJhbSBpY29uIEljb24gZGF0YSBvYmplY3QuXG4gKiBAcmV0dXJucyBMdWNpZGUgaWNvbiBjb21wb25lbnQuXG4gKi9cbmZ1bmN0aW9uIGNyZWF0ZUx1Y2lkZUljb24oaWNvbjogTHVjaWRlSWNvbkRhdGEpOiBMdWNpZGVJY29uO1xuXG4vKipcbiAqIENyZWF0ZXMgYSBMdWNpZGUgaWNvbiBjb21wb25lbnQgZnJvbSB0aGUgbGVnYWN5IGljb24gYXJndW1lbnRzLlxuICpcbiAqIEBwYXJhbSBpY29uTmFtZSBJY29uIG5hbWUuXG4gKiBAcGFyYW0gaWNvbk5vZGUgSWNvbiBub2RlLlxuICogQHBhcmFtIGFsaWFzZXMgT3B0aW9uYWwgaWNvbiBhbGlhc2VzLlxuICogQHJldHVybnMgTHVjaWRlIGljb24gY29tcG9uZW50LlxuICovXG5mdW5jdGlvbiBjcmVhdGVMdWNpZGVJY29uKFxuICBpY29uTmFtZTogc3RyaW5nLFxuICBpY29uTm9kZTogTHVjaWRlSWNvbk5vZGVbXSxcbiAgYWxpYXNlcz86IHN0cmluZ1tdLFxuKTogTHVjaWRlSWNvbjtcblxuZnVuY3Rpb24gY3JlYXRlTHVjaWRlSWNvbihcbiAgaWNvbkRhdGFPck5hbWU6IEx1Y2lkZUljb25EYXRhIHwgc3RyaW5nLFxuICBpY29uTm9kZTogTHVjaWRlSWNvbk5vZGVbXSA9IFtdLFxuICBhbGlhc2VzOiBzdHJpbmdbXSA9IFtdLFxuKTogTHVjaWRlSWNvbiB7XG4gIGNvbnN0IGljb25EYXRhID1cbiAgICB0eXBlb2YgaWNvbkRhdGFPck5hbWUgPT09ICdzdHJpbmcnXG4gICAgICA/IHRvTHVjaWRlSWNvbkRhdGEoaWNvbkRhdGFPck5hbWUsIGljb25Ob2RlLCBhbGlhc2VzKVxuICAgICAgOiBpY29uRGF0YU9yTmFtZTtcblxuICBjb25zdCBDb21wb25lbnQgPSBmb3J3YXJkUmVmPFNWR1NWR0VsZW1lbnQsIEx1Y2lkZVByb3BzPigoeyBjbGFzc05hbWUsIC4uLnByb3BzIH0sIHJlZikgPT5cbiAgICBjcmVhdGVFbGVtZW50KEljb24sIHtcbiAgICAgIHJlZixcbiAgICAgIGljb246IGljb25EYXRhLFxuICAgICAgY2xhc3NOYW1lLFxuICAgICAgLi4ucHJvcHMsXG4gICAgfSksXG4gICk7XG5cbiAgaWYgKGljb25EYXRhLm5hbWUpIHtcbiAgICBDb21wb25lbnQuZGlzcGxheU5hbWUgPSB0b1Bhc2NhbENhc2UoaWNvbkRhdGEubmFtZSk7XG4gIH1cblxuICByZXR1cm4gQ29tcG9uZW50O1xufVxuXG5leHBvcnQgZGVmYXVsdCBjcmVhdGVMdWNpZGVJY29uO1xuIiwgImltcG9ydCBjcmVhdGVMdWNpZGVJY29uIGZyb20gJy4uL2NyZWF0ZUx1Y2lkZUljb24nO1xuaW1wb3J0IHR5cGUgeyBMdWNpZGVJY29uTm9kZSwgTHVjaWRlSWNvbkRhdGEgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBfX2ljb25EYXRhOiBMdWNpZGVJY29uRGF0YSA9IHtcbiAgbmFtZTogJ2Fycm93LXVwLXJpZ2h0JyxcbiAgc2l6ZTogMjQsXG4gIG5vZGU6IFtcbiAgICBbJ3BhdGgnLCB7IGQ6ICdNNyA3aDEwdjEwJywga2V5OiAnMXRpdm45JyB9XSxcbiAgICBbJ3BhdGgnLCB7IGQ6ICdNNyAxNyAxNyA3Jywga2V5OiAnMXZraXphJyB9XSxcbiAgXSxcbn07XG5cbi8qKlxuICogQGRlcHJlY2F0ZWQgQWNjZXNzIGBfX2ljb25EYXRhYCBpbnN0ZWFkLlxuICovXG5leHBvcnQgY29uc3QgX19pY29uTm9kZTogTHVjaWRlSWNvbk5vZGVbXSA9IF9faWNvbkRhdGEubm9kZTtcblxuLyoqXG4gKiBAY29tcG9uZW50IEBuYW1lIEFycm93VXBSaWdodFxuICogQGRlc2NyaXB0aW9uIEx1Y2lkZSBTVkcgaWNvbiBjb21wb25lbnQsIHJlbmRlcnMgU1ZHIEVsZW1lbnQgd2l0aCBjaGlsZHJlbi5cbiAqXG4gKiBAcHJldmlldyAhW2ltZ10oZGF0YTppbWFnZS9zdmcreG1sO2Jhc2U2NCxQSE4yWnlBZ2VHMXNibk05SW1oMGRIQTZMeTkzZDNjdWR6TXViM0puTHpJd01EQXZjM1puSWlBZ2QybGtkR2c5SWpJMElpQWdhR1ZwWjJoMFBTSXlOQ0lnSUhacFpYZENiM2c5SWpBZ01DQXlOQ0F5TkNJZ0lHWnBiR3c5SW01dmJtVWlJQ0J6ZEhKdmEyVTlJaU13TURBaUlITjBlV3hsUFNKaVlXTnJaM0p2ZFc1a0xXTnZiRzl5T2lBalptWm1PeUJpYjNKa1pYSXRjbUZrYVhWek9pQXljSGdpSUNCemRISnZhMlV0ZDJsa2RHZzlJaklpSUNCemRISnZhMlV0YkdsdVpXTmhjRDBpY205MWJtUWlJQ0J6ZEhKdmEyVXRiR2x1WldwdmFXNDlJbkp2ZFc1a0lqNGdJRHh3WVhSb0lHUTlJazAzSURkb01UQjJNVEFpSUM4K0lDQThjR0YwYUNCa1BTSk5OeUF4TnlBeE55QTNJaUF2UGp3dmMzWm5QZz09KSAtIGh0dHBzOi8vbHVjaWRlLmRldi9pY29ucy9hcnJvdy11cC1yaWdodFxuICogQHNlZSBodHRwczovL2x1Y2lkZS5kZXYvZ3VpZGUvcGFja2FnZXMvbHVjaWRlLXJlYWN0IC0gRG9jdW1lbnRhdGlvblxuICpcbiAqIEBwYXJhbSB7T2JqZWN0fSBwcm9wcyAtIEx1Y2lkZSBpY29ucyBwcm9wcyBhbmQgYW55IHZhbGlkIFNWRyBhdHRyaWJ1dGVcbiAqIEByZXR1cm5zIHtKU1guRWxlbWVudH0gSlNYIEVsZW1lbnRcbiAqXG4gKi9cbmNvbnN0IEFycm93VXBSaWdodCA9IGNyZWF0ZUx1Y2lkZUljb24oX19pY29uRGF0YSk7XG5cbmV4cG9ydCBkZWZhdWx0IEFycm93VXBSaWdodDtcbiIsICJpbXBvcnQgY3JlYXRlTHVjaWRlSWNvbiBmcm9tICcuLi9jcmVhdGVMdWNpZGVJY29uJztcbmltcG9ydCB0eXBlIHsgTHVjaWRlSWNvbk5vZGUsIEx1Y2lkZUljb25EYXRhIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgX19pY29uRGF0YTogTHVjaWRlSWNvbkRhdGEgPSB7XG4gIG5hbWU6ICdtb29uJyxcbiAgc2l6ZTogMjQsXG4gIG5vZGU6IFtcbiAgICBbXG4gICAgICAncGF0aCcsXG4gICAgICB7XG4gICAgICAgIGQ6ICdNMjAuOTg1IDEyLjQ4NmE5IDkgMCAxIDEtOS40NzMtOS40NzJjLjQwNS0uMDIyLjYxNy40Ni40MDIuODAzYTYgNiAwIDAgMCA4LjI2OCA4LjI2OGMuMzQ0LS4yMTUuODI1LS4wMDQuODAzLjQwMScsXG4gICAgICAgIGtleTogJ2tmd3RtJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgXSxcbn07XG5cbi8qKlxuICogQGRlcHJlY2F0ZWQgQWNjZXNzIGBfX2ljb25EYXRhYCBpbnN0ZWFkLlxuICovXG5leHBvcnQgY29uc3QgX19pY29uTm9kZTogTHVjaWRlSWNvbk5vZGVbXSA9IF9faWNvbkRhdGEubm9kZTtcblxuLyoqXG4gKiBAY29tcG9uZW50IEBuYW1lIE1vb25cbiAqIEBkZXNjcmlwdGlvbiBMdWNpZGUgU1ZHIGljb24gY29tcG9uZW50LCByZW5kZXJzIFNWRyBFbGVtZW50IHdpdGggY2hpbGRyZW4uXG4gKlxuICogQHByZXZpZXcgIVtpbWddKGRhdGE6aW1hZ2Uvc3ZnK3htbDtiYXNlNjQsUEhOMlp5QWdlRzFzYm5NOUltaDBkSEE2THk5M2QzY3Vkek11YjNKbkx6SXdNREF2YzNabklpQWdkMmxrZEdnOUlqSTBJaUFnYUdWcFoyaDBQU0l5TkNJZ0lIWnBaWGRDYjNnOUlqQWdNQ0F5TkNBeU5DSWdJR1pwYkd3OUltNXZibVVpSUNCemRISnZhMlU5SWlNd01EQWlJSE4wZVd4bFBTSmlZV05yWjNKdmRXNWtMV052Ykc5eU9pQWpabVptT3lCaWIzSmtaWEl0Y21Ga2FYVnpPaUF5Y0hnaUlDQnpkSEp2YTJVdGQybGtkR2c5SWpJaUlDQnpkSEp2YTJVdGJHbHVaV05oY0QwaWNtOTFibVFpSUNCemRISnZhMlV0YkdsdVpXcHZhVzQ5SW5KdmRXNWtJajRnSUR4d1lYUm9JR1E5SWsweU1DNDVPRFVnTVRJdU5EZzJZVGtnT1NBd0lERWdNUzA1TGpRM015MDVMalEzTW1NdU5EQTFMUzR3TWpJdU5qRTNMalEyTGpRd01pNDRNRE5oTmlBMklEQWdNQ0F3SURndU1qWTRJRGd1TWpZNFl5NHpORFF0TGpJeE5TNDRNalV0TGpBd05DNDRNRE11TkRBeElpQXZQand2YzNablBnPT0pIC0gaHR0cHM6Ly9sdWNpZGUuZGV2L2ljb25zL21vb25cbiAqIEBzZWUgaHR0cHM6Ly9sdWNpZGUuZGV2L2d1aWRlL3BhY2thZ2VzL2x1Y2lkZS1yZWFjdCAtIERvY3VtZW50YXRpb25cbiAqXG4gKiBAcGFyYW0ge09iamVjdH0gcHJvcHMgLSBMdWNpZGUgaWNvbnMgcHJvcHMgYW5kIGFueSB2YWxpZCBTVkcgYXR0cmlidXRlXG4gKiBAcmV0dXJucyB7SlNYLkVsZW1lbnR9IEpTWCBFbGVtZW50XG4gKlxuICovXG5jb25zdCBNb29uID0gY3JlYXRlTHVjaWRlSWNvbihfX2ljb25EYXRhKTtcblxuZXhwb3J0IGRlZmF1bHQgTW9vbjtcbiIsICJpbXBvcnQgY3JlYXRlTHVjaWRlSWNvbiBmcm9tICcuLi9jcmVhdGVMdWNpZGVJY29uJztcbmltcG9ydCB0eXBlIHsgTHVjaWRlSWNvbk5vZGUsIEx1Y2lkZUljb25EYXRhIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgX19pY29uRGF0YTogTHVjaWRlSWNvbkRhdGEgPSB7XG4gIG5hbWU6ICdzdW4nLFxuICBzaXplOiAyNCxcbiAgbm9kZTogW1xuICAgIFsnY2lyY2xlJywgeyBjeDogJzEyJywgY3k6ICcxMicsIHI6ICc0Jywga2V5OiAnNGV4aXAyJyB9XSxcbiAgICBbJ3BhdGgnLCB7IGQ6ICdNMTIgMnYyJywga2V5OiAndHVzMDNtJyB9XSxcbiAgICBbJ3BhdGgnLCB7IGQ6ICdNMTIgMjB2MicsIGtleTogJzFsaDFrZycgfV0sXG4gICAgWydwYXRoJywgeyBkOiAnbTQuOTMgNC45MyAxLjQxIDEuNDEnLCBrZXk6ICcxNDl0NmonIH1dLFxuICAgIFsncGF0aCcsIHsgZDogJ20xNy42NiAxNy42NiAxLjQxIDEuNDEnLCBrZXk6ICdwdGJndXYnIH1dLFxuICAgIFsncGF0aCcsIHsgZDogJ00yIDEyaDInLCBrZXk6ICcxdDhmOG4nIH1dLFxuICAgIFsncGF0aCcsIHsgZDogJ00yMCAxMmgyJywga2V5OiAnMXE4bWp3JyB9XSxcbiAgICBbJ3BhdGgnLCB7IGQ6ICdtNi4zNCAxNy42Ni0xLjQxIDEuNDEnLCBrZXk6ICcxbTh6ejUnIH1dLFxuICAgIFsncGF0aCcsIHsgZDogJ20xOS4wNyA0LjkzLTEuNDEgMS40MScsIGtleTogJzFzaGxjcycgfV0sXG4gIF0sXG59O1xuXG4vKipcbiAqIEBkZXByZWNhdGVkIEFjY2VzcyBgX19pY29uRGF0YWAgaW5zdGVhZC5cbiAqL1xuZXhwb3J0IGNvbnN0IF9faWNvbk5vZGU6IEx1Y2lkZUljb25Ob2RlW10gPSBfX2ljb25EYXRhLm5vZGU7XG5cbi8qKlxuICogQGNvbXBvbmVudCBAbmFtZSBTdW5cbiAqIEBkZXNjcmlwdGlvbiBMdWNpZGUgU1ZHIGljb24gY29tcG9uZW50LCByZW5kZXJzIFNWRyBFbGVtZW50IHdpdGggY2hpbGRyZW4uXG4gKlxuICogQHByZXZpZXcgIVtpbWddKGRhdGE6aW1hZ2Uvc3ZnK3htbDtiYXNlNjQsUEhOMlp5QWdlRzFzYm5NOUltaDBkSEE2THk5M2QzY3Vkek11YjNKbkx6SXdNREF2YzNabklpQWdkMmxrZEdnOUlqSTBJaUFnYUdWcFoyaDBQU0l5TkNJZ0lIWnBaWGRDYjNnOUlqQWdNQ0F5TkNBeU5DSWdJR1pwYkd3OUltNXZibVVpSUNCemRISnZhMlU5SWlNd01EQWlJSE4wZVd4bFBTSmlZV05yWjNKdmRXNWtMV052Ykc5eU9pQWpabVptT3lCaWIzSmtaWEl0Y21Ga2FYVnpPaUF5Y0hnaUlDQnpkSEp2YTJVdGQybGtkR2c5SWpJaUlDQnpkSEp2YTJVdGJHbHVaV05oY0QwaWNtOTFibVFpSUNCemRISnZhMlV0YkdsdVpXcHZhVzQ5SW5KdmRXNWtJajRnSUR4amFYSmpiR1VnWTNnOUlqRXlJaUJqZVQwaU1USWlJSEk5SWpRaUlDOCtJQ0E4Y0dGMGFDQmtQU0pOTVRJZ01uWXlJaUF2UGlBZ1BIQmhkR2dnWkQwaVRURXlJREl3ZGpJaUlDOCtJQ0E4Y0dGMGFDQmtQU0p0TkM0NU15QTBMamt6SURFdU5ERWdNUzQwTVNJZ0x6NGdJRHh3WVhSb0lHUTlJbTB4Tnk0Mk5pQXhOeTQyTmlBeExqUXhJREV1TkRFaUlDOCtJQ0E4Y0dGMGFDQmtQU0pOTWlBeE1tZ3lJaUF2UGlBZ1BIQmhkR2dnWkQwaVRUSXdJREV5YURJaUlDOCtJQ0E4Y0dGMGFDQmtQU0p0Tmk0ek5DQXhOeTQyTmkweExqUXhJREV1TkRFaUlDOCtJQ0E4Y0dGMGFDQmtQU0p0TVRrdU1EY2dOQzQ1TXkweExqUXhJREV1TkRFaUlDOCtQQzl6ZG1jKykgLSBodHRwczovL2x1Y2lkZS5kZXYvaWNvbnMvc3VuXG4gKiBAc2VlIGh0dHBzOi8vbHVjaWRlLmRldi9ndWlkZS9wYWNrYWdlcy9sdWNpZGUtcmVhY3QgLSBEb2N1bWVudGF0aW9uXG4gKlxuICogQHBhcmFtIHtPYmplY3R9IHByb3BzIC0gTHVjaWRlIGljb25zIHByb3BzIGFuZCBhbnkgdmFsaWQgU1ZHIGF0dHJpYnV0ZVxuICogQHJldHVybnMge0pTWC5FbGVtZW50fSBKU1ggRWxlbWVudFxuICpcbiAqL1xuY29uc3QgU3VuID0gY3JlYXRlTHVjaWRlSWNvbihfX2ljb25EYXRhKTtcblxuZXhwb3J0IGRlZmF1bHQgU3VuO1xuIiwgImltcG9ydCB7IE1vb24sIFN1biB9IGZyb20gXCJsdWNpZGUtcmVhY3RcIjtcbmltcG9ydCB7IHVzZVN0YXRlIH0gZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgeyByZWFkUnVraFRoZW1lLCBzYXZlUnVraFRoZW1lLCB0eXBlIFJ1a2hUaGVtZSB9IGZyb20gXCIuL3RoZW1lXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFRoZW1lVG9nZ2xlKHtcbiAgY29tcGFjdCA9IGZhbHNlLFxuICBjbGFzc05hbWUgPSBcIlwiLFxufToge1xuICBjb21wYWN0PzogYm9vbGVhbjtcbiAgY2xhc3NOYW1lPzogc3RyaW5nO1xufSkge1xuICBjb25zdCBbdGhlbWUsIHNldFRoZW1lXSA9IHVzZVN0YXRlPFJ1a2hUaGVtZT4oKCkgPT4gcmVhZFJ1a2hUaGVtZSgpKTtcbiAgY29uc3QgbmV4dFRoZW1lOiBSdWtoVGhlbWUgPSB0aGVtZSA9PT0gXCJkYXJrXCIgPyBcImxpZ2h0XCIgOiBcImRhcmtcIjtcbiAgY29uc3QgbGFiZWwgPVxuICAgIHRoZW1lID09PSBcImRhcmtcIiA/IFwiU3dpdGNoIHRvIGxpZ2h0IHRoZW1lXCIgOiBcIlN3aXRjaCB0byBkYXJrIHRoZW1lXCI7XG4gIGNvbnN0IHNpemVDbGFzc2VzID0gY29tcGFjdFxuICAgID8gXCJtaW4tdy1bMzRweF0gc2l6ZS1bMzRweF0gcC0yIGJvcmRlci0wIGJnLXRyYW5zcGFyZW50IHRleHQtbXV0ZWQtZm9yZWdyb3VuZCBob3ZlcjpiZy1tdXRlZCBob3Zlcjp0ZXh0LWZvcmVncm91bmRcIlxuICAgIDogXCJtaW4tdy1bNDRweF0gbWluLWgtWzQ0cHhdIHB4LTMgYm9yZGVyIGJvcmRlci1ib3JkZXIgYmctY2FyZCB0ZXh0LW11dGVkLWZvcmVncm91bmQgaG92ZXI6Ym9yZGVyLWJvcmRlci1zdHJvbmcgaG92ZXI6YmctbXV0ZWQgaG92ZXI6dGV4dC1mb3JlZ3JvdW5kIG1heC1bNTYwcHhdOnctWzQ0cHhdIG1heC1bNTYwcHhdOnB4LTBcIjtcblxuICByZXR1cm4gKFxuICAgIDxidXR0b25cbiAgICAgIGNsYXNzTmFtZT17YHJ1a2gtdGhlbWUtdG9nZ2xlIGdhcC0yIGZvbnQtc2VtaWJvbGQgaW5saW5lLWZsZXggc2hyaW5rLTAgY3Vyc29yLXBvaW50ZXIgaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHJvdW5kZWQtZnVsbCB0ZXh0LVsxMXB4XSB0cmFuc2l0aW9uLWNvbG9ycyBkdXJhdGlvbi0xNTAgZm9jdXMtdmlzaWJsZTpzaGFkb3ctW3ZhcigtLXJ1a2gtZm9jdXMpXSBmb2N1cy12aXNpYmxlOm91dGxpbmUtbm9uZSAke3NpemVDbGFzc2VzfSR7Y2xhc3NOYW1lID8gYCAke2NsYXNzTmFtZX1gIDogXCJcIn1gfVxuICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICBhcmlhLWxhYmVsPXtsYWJlbH1cbiAgICAgIGFyaWEtcHJlc3NlZD17dGhlbWUgPT09IFwiZGFya1wifVxuICAgICAgdGl0bGU9e2xhYmVsfVxuICAgICAgb25DbGljaz17KCkgPT4ge1xuICAgICAgICBzYXZlUnVraFRoZW1lKG5leHRUaGVtZSk7XG4gICAgICAgIHNldFRoZW1lKG5leHRUaGVtZSk7XG4gICAgICB9fVxuICAgID5cbiAgICAgIHt0aGVtZSA9PT0gXCJkYXJrXCIgPyAoXG4gICAgICAgIDxTdW4gY2xhc3NOYW1lPVwic2l6ZS00IHNocmluay0wXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCIgLz5cbiAgICAgICkgOiAoXG4gICAgICAgIDxNb29uIGNsYXNzTmFtZT1cInNpemUtNCBzaHJpbmstMFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiIC8+XG4gICAgICApfVxuICAgICAgPHNwYW5cbiAgICAgICAgY2xhc3NOYW1lPXtcbiAgICAgICAgICBjb21wYWN0ID8gXCJoaWRkZW5cIiA6IFwicnVraC10aGVtZS10b2dnbGUtbGFiZWwgbWF4LVs1NjBweF06aGlkZGVuXCJcbiAgICAgICAgfVxuICAgICAgPlxuICAgICAgICB7dGhlbWUgPT09IFwiZGFya1wiID8gXCJEYXJrXCIgOiBcIkxpZ2h0XCJ9XG4gICAgICA8L3NwYW4+XG4gICAgPC9idXR0b24+XG4gICk7XG59XG4iLCAiZXhwb3J0IHR5cGUgUnVraFRoZW1lID0gXCJsaWdodFwiIHwgXCJkYXJrXCI7XG5cbmNvbnN0IFNUT1JBR0VfS0VZID0gXCJydWtoLWFpLXRoZW1lOnYxXCI7XG5cbmZ1bmN0aW9uIHN0b3JlZFRoZW1lKCk6IFJ1a2hUaGVtZSB8IG51bGwge1xuICBpZiAodHlwZW9mIHdpbmRvdyA9PT0gXCJ1bmRlZmluZWRcIikgcmV0dXJuIG51bGw7XG4gIHRyeSB7XG4gICAgY29uc3QgdmFsdWUgPSB3aW5kb3cubG9jYWxTdG9yYWdlLmdldEl0ZW0oU1RPUkFHRV9LRVkpO1xuICAgIHJldHVybiB2YWx1ZSA9PT0gXCJsaWdodFwiIHx8IHZhbHVlID09PSBcImRhcmtcIiA/IHZhbHVlIDogbnVsbDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbn1cblxuZnVuY3Rpb24gc3lzdGVtVGhlbWUoKTogUnVraFRoZW1lIHtcbiAgaWYgKFxuICAgIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiZcbiAgICB0eXBlb2Ygd2luZG93Lm1hdGNoTWVkaWEgPT09IFwiZnVuY3Rpb25cIiAmJlxuICAgIHdpbmRvdy5tYXRjaE1lZGlhKFwiKHByZWZlcnMtY29sb3Itc2NoZW1lOiBkYXJrKVwiKS5tYXRjaGVzXG4gIClcbiAgICByZXR1cm4gXCJkYXJrXCI7XG4gIHJldHVybiBcImxpZ2h0XCI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhcHBseVJ1a2hUaGVtZSh0aGVtZTogUnVraFRoZW1lKTogdm9pZCB7XG4gIGlmICh0eXBlb2YgZG9jdW1lbnQgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybjtcbiAgY29uc3Qgcm9vdCA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudDtcbiAgcm9vdC5kYXRhc2V0LnJ1a2hUaGVtZSA9IHRoZW1lO1xuICByb290LnN0eWxlLmNvbG9yU2NoZW1lID0gdGhlbWU7XG4gIGNvbnN0IG1ldGEgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yPEhUTUxNZXRhRWxlbWVudD4oXG4gICAgJ21ldGFbbmFtZT1cInRoZW1lLWNvbG9yXCJdJyxcbiAgKTtcbiAgaWYgKG1ldGEpIG1ldGEuY29udGVudCA9IHRoZW1lID09PSBcImRhcmtcIiA/IFwiIzE3MTkxNlwiIDogXCIjRjdGN0Y1XCI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWFkUnVraFRoZW1lKCk6IFJ1a2hUaGVtZSB7XG4gIGlmICh0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICBjb25zdCBjdXJyZW50ID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmRhdGFzZXQucnVraFRoZW1lO1xuICAgIGlmIChjdXJyZW50ID09PSBcImxpZ2h0XCIgfHwgY3VycmVudCA9PT0gXCJkYXJrXCIpIHJldHVybiBjdXJyZW50O1xuICB9XG4gIHJldHVybiBzdG9yZWRUaGVtZSgpID8/IHN5c3RlbVRoZW1lKCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpbml0aWFsaXplUnVraFRoZW1lKCk6IFJ1a2hUaGVtZSB7XG4gIGNvbnN0IHRoZW1lID0gc3RvcmVkVGhlbWUoKSA/PyBzeXN0ZW1UaGVtZSgpO1xuICBhcHBseVJ1a2hUaGVtZSh0aGVtZSk7XG4gIHJldHVybiB0aGVtZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhdmVSdWtoVGhlbWUodGhlbWU6IFJ1a2hUaGVtZSk6IHZvaWQge1xuICBhcHBseVJ1a2hUaGVtZSh0aGVtZSk7XG4gIGlmICh0eXBlb2Ygd2luZG93ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm47XG4gIHRyeSB7XG4gICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKFNUT1JBR0VfS0VZLCB0aGVtZSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIFRoZW1lIHN0aWxsIGFwcGxpZXMgZm9yIHRoaXMgc2Vzc2lvbiB3aGVuIHN0b3JhZ2UgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBjcmVhdGVDb250ZXh0LFxuICB1c2VDb250ZXh0LFxuICB1c2VFZmZlY3QsXG4gIHVzZUxheW91dEVmZmVjdCxcbiAgdXNlUmVmLFxuICB0eXBlIEFuY2hvckhUTUxBdHRyaWJ1dGVzLFxuICB0eXBlIFJlYWN0Tm9kZSxcbn0gZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQge1xuICBMaW5rLFxuICB1c2VMb2NhdGlvbixcbiAgdXNlTmF2aWdhdGUsXG4gIHVzZU5hdmlnYXRpb25UeXBlLFxufSBmcm9tIFwicmVhY3Qtcm91dGVyXCI7XG5pbXBvcnQge1xuICBiaW5kQ293b3JrZXJOYXZpZ2F0ZSxcbiAgYmluZE93bmVkUGF0aHMsXG4gIGZvbGxvd0FwcEhyZWYsXG4gIGlzT3duZWRBcHBQYXRoLFxuICBub3RpZnlDb3dvcmtlckxvY2F0aW9uLFxuICBwdWJsaXNoQ293b3JrZXJMb2NhdGlvbixcbn0gZnJvbSBcIi4vY293b3JrZXJIaXN0b3J5XCI7XG5cbmV4cG9ydCB7IGZvbGxvd0FwcEhyZWYsIHB1Ymxpc2hDb3dvcmtlckxvY2F0aW9uIH07XG5cbmV4cG9ydCBjb25zdCBDT1dPUktFUl9BUFBfUEFUSFMgPSBbXG4gIFwiL1wiLFxuICBcIi9jb3dvcmtlci8qXCIsXG4gIFwiL2ZseVwiLFxuICBcIi9vYXV0aC9nb29nbGUvY2FsbGJhY2tcIixcbiAgXCIvb2F1dGgvbWljcm9zb2Z0L2NhbGxiYWNrXCIsXG4gIFwiL29hdXRoL2xpbmtlZGluL2NhbGxiYWNrXCIsXG5dIGFzIGNvbnN0O1xuXG5leHBvcnQgY29uc3QgV0VCX0FQUF9QQVRIUyA9IFtcbiAgLi4uQ09XT1JLRVJfQVBQX1BBVEhTLFxuICBcIi93b3Jrc3BhY2VzLypcIixcbiAgXCIvd3JpdGluZ1wiLFxuXSBhcyBjb25zdDtcblxuZXhwb3J0IGNvbnN0IFdSSVRJTkdfQVBQX1BBVEhTID0gW1wiL1wiLCBcIi93cml0aW5nXCJdIGFzIGNvbnN0O1xuXG5jb25zdCBPd25lZFBhdGhzQ29udGV4dCA9IGNyZWF0ZUNvbnRleHQ8cmVhZG9ubHkgc3RyaW5nW10gfCBudWxsPihudWxsKTtcblxuZXhwb3J0IGZ1bmN0aW9uIEFwcFJvdXRlT3duZXIoe1xuICBwYXRocyxcbiAgY2hpbGRyZW4sXG59OiB7XG4gIHBhdGhzOiByZWFkb25seSBzdHJpbmdbXTtcbiAgY2hpbGRyZW46IFJlYWN0Tm9kZTtcbn0pIHtcbiAgdXNlTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBiaW5kT3duZWRQYXRocyhwYXRocyk7XG4gICAgcmV0dXJuICgpID0+IGJpbmRPd25lZFBhdGhzKG51bGwpO1xuICB9LCBbcGF0aHNdKTtcbiAgcmV0dXJuIChcbiAgICA8T3duZWRQYXRoc0NvbnRleHQuUHJvdmlkZXIgdmFsdWU9e3BhdGhzfT5cbiAgICAgIHtjaGlsZHJlbn1cbiAgICA8L093bmVkUGF0aHNDb250ZXh0LlByb3ZpZGVyPlxuICApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gQ293b3JrZXJIaXN0b3J5QnJpZGdlKCkge1xuICBjb25zdCBuYXZpZ2F0ZSA9IHVzZU5hdmlnYXRlKCk7XG4gIGNvbnN0IGxvY2F0aW9uID0gdXNlTG9jYXRpb24oKTtcbiAgY29uc3QgbmF2aWdhdGlvblR5cGUgPSB1c2VOYXZpZ2F0aW9uVHlwZSgpO1xuICBjb25zdCBmaXJzdCA9IHVzZVJlZih0cnVlKTtcbiAgdXNlTGF5b3V0RWZmZWN0KCgpID0+IHtcbiAgICBiaW5kQ293b3JrZXJOYXZpZ2F0ZSgodG8sIG9wdGlvbnMpID0+IG5hdmlnYXRlKHRvLCBvcHRpb25zKSk7XG4gICAgcmV0dXJuICgpID0+IGJpbmRDb3dvcmtlck5hdmlnYXRlKG51bGwpO1xuICB9LCBbbmF2aWdhdGVdKTtcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoZmlyc3QuY3VycmVudCkge1xuICAgICAgZmlyc3QuY3VycmVudCA9IGZhbHNlO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBub3RpZnlDb3dvcmtlckxvY2F0aW9uKG5hdmlnYXRpb25UeXBlID09PSBcIlBPUFwiKTtcbiAgfSwgW2xvY2F0aW9uLmtleSwgbmF2aWdhdGlvblR5cGVdKTtcbiAgcmV0dXJuIG51bGw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBBbGlnblJvdXRlcldpdGhXaW5kb3coKSB7XG4gIGNvbnN0IGxvY2F0aW9uID0gdXNlTG9jYXRpb24oKTtcbiAgY29uc3QgbmF2aWdhdGUgPSB1c2VOYXZpZ2F0ZSgpO1xuICB1c2VMYXlvdXRFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IGFjdHVhbCA9XG4gICAgICB3aW5kb3cubG9jYXRpb24ucGF0aG5hbWUgKyB3aW5kb3cubG9jYXRpb24uc2VhcmNoICsgd2luZG93LmxvY2F0aW9uLmhhc2g7XG4gICAgY29uc3Qgc2hvd24gPSBsb2NhdGlvbi5wYXRobmFtZSArIGxvY2F0aW9uLnNlYXJjaCArIGxvY2F0aW9uLmhhc2g7XG4gICAgaWYgKGFjdHVhbCAhPT0gc2hvd24pIG5hdmlnYXRlKGFjdHVhbCwgeyByZXBsYWNlOiB0cnVlIH0pO1xuICB9LCBbbG9jYXRpb24uaGFzaCwgbG9jYXRpb24ucGF0aG5hbWUsIGxvY2F0aW9uLnNlYXJjaCwgbmF2aWdhdGVdKTtcbiAgcmV0dXJuIG51bGw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBBcHBMaW5rKHtcbiAgaHJlZixcbiAgLi4ucHJvcHNcbn06IEFuY2hvckhUTUxBdHRyaWJ1dGVzPEhUTUxBbmNob3JFbGVtZW50PiAmIHsgaHJlZjogc3RyaW5nIH0pIHtcbiAgY29uc3Qgb3duZWQgPSB1c2VDb250ZXh0KE93bmVkUGF0aHNDb250ZXh0KTtcbiAgY29uc3QgZXh0ZXJuYWwgPVxuICAgIHR5cGVvZiB3aW5kb3cgIT09IFwidW5kZWZpbmVkXCIgJiZcbiAgICAoKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICBuZXcgVVJMKGhyZWYsIHdpbmRvdy5sb2NhdGlvbi5vcmlnaW4pLm9yaWdpbiAhPT1cbiAgICAgICAgICB3aW5kb3cubG9jYXRpb24ub3JpZ2luXG4gICAgICAgICk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgaWYgKG93bmVkICYmICFleHRlcm5hbCAmJiBpc093bmVkQXBwUGF0aChocmVmLCBvd25lZCkpIHtcbiAgICByZXR1cm4gPExpbmsgdG89e2hyZWZ9IHsuLi5wcm9wc30gLz47XG4gIH1cbiAgcmV0dXJuIDxhIGhyZWY9e2hyZWZ9IHsuLi5wcm9wc30gLz47XG59XG4iLCAidHlwZSBOYXZpZ2F0ZUZuID0gKHRvOiBzdHJpbmcsIG9wdGlvbnM/OiB7IHJlcGxhY2U/OiBib29sZWFuIH0pID0+IHZvaWQ7XG5cbmxldCBuYXZpZ2F0ZUZuOiBOYXZpZ2F0ZUZuIHwgbnVsbCA9IG51bGw7XG5sZXQgb3duZWRQYXRoczogcmVhZG9ubHkgc3RyaW5nW10gfCBudWxsID0gbnVsbDtcbmNvbnN0IGxpc3RlbmVycyA9IG5ldyBTZXQ8KGZyb21Qb3A6IGJvb2xlYW4pID0+IHZvaWQ+KCk7XG5cbmV4cG9ydCBmdW5jdGlvbiBiaW5kQ293b3JrZXJOYXZpZ2F0ZShmbjogTmF2aWdhdGVGbiB8IG51bGwpIHtcbiAgbmF2aWdhdGVGbiA9IGZuO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYmluZE93bmVkUGF0aHMocGF0aHM6IHJlYWRvbmx5IHN0cmluZ1tdIHwgbnVsbCkge1xuICBvd25lZFBhdGhzID0gcGF0aHM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBub3RpZnlDb3dvcmtlckxvY2F0aW9uKGZyb21Qb3AgPSBmYWxzZSkge1xuICBmb3IgKGNvbnN0IGxpc3RlbmVyIG9mIGxpc3RlbmVycykgbGlzdGVuZXIoZnJvbVBvcCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc093bmVkQXBwUGF0aChocmVmOiBzdHJpbmcsIG93bmVkOiByZWFkb25seSBzdHJpbmdbXSkge1xuICBsZXQgcGF0aG5hbWUgPSBocmVmO1xuICB0cnkge1xuICAgIGNvbnN0IHVybCA9IG5ldyBVUkwoaHJlZiwgXCJodHRwOi8vcnVraC5sb2NhbFwiKTtcbiAgICBwYXRobmFtZSA9IHVybC5wYXRobmFtZTtcbiAgfSBjYXRjaCB7XG4gICAgcGF0aG5hbWUgPSBocmVmLnNwbGl0KC9bPyNdLywgMSlbMF0gPz8gXCIvXCI7XG4gIH1cbiAgY29uc3QgcGF0aCA9IHBhdGhuYW1lLnJlcGxhY2UoL1xcLyskLywgXCJcIikgfHwgXCIvXCI7XG4gIHJldHVybiBvd25lZC5zb21lKChpdGVtKSA9PiB7XG4gICAgaWYgKGl0ZW0uZW5kc1dpdGgoXCIvKlwiKSkge1xuICAgICAgY29uc3QgYmFzZSA9IGl0ZW0uc2xpY2UoMCwgLTIpIHx8IFwiL1wiO1xuICAgICAgcmV0dXJuIHBhdGggPT09IGJhc2UgfHwgcGF0aC5zdGFydHNXaXRoKGAke2Jhc2V9L2ApO1xuICAgIH1cbiAgICByZXR1cm4gcGF0aCA9PT0gaXRlbTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHNhbWVPcmlnaW4oaHJlZjogc3RyaW5nKSB7XG4gIGlmICh0eXBlb2Ygd2luZG93ID09PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gaHJlZi5zdGFydHNXaXRoKFwiL1wiKTtcbiAgdHJ5IHtcbiAgICByZXR1cm4gKFxuICAgICAgbmV3IFVSTChocmVmLCB3aW5kb3cubG9jYXRpb24ub3JpZ2luKS5vcmlnaW4gPT09IHdpbmRvdy5sb2NhdGlvbi5vcmlnaW5cbiAgICApO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFwcFBhdGgoaHJlZjogc3RyaW5nKSB7XG4gIGNvbnN0IHVybCA9IG5ldyBVUkwoaHJlZiwgd2luZG93LmxvY2F0aW9uLm9yaWdpbik7XG4gIHJldHVybiB1cmwucGF0aG5hbWUgKyB1cmwuc2VhcmNoICsgdXJsLmhhc2g7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwdWJsaXNoQ293b3JrZXJMb2NhdGlvbih1cmw6IHN0cmluZywgcmVwbGFjZSA9IGZhbHNlKSB7XG4gIGlmIChuYXZpZ2F0ZUZuKSB7XG4gICAgbmF2aWdhdGVGbih1cmwsIHsgcmVwbGFjZSB9KTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgaGlzdG9yeSA9IHdpbmRvdy5oaXN0b3J5O1xuICBpZiAocmVwbGFjZSkgaGlzdG9yeS5yZXBsYWNlU3RhdGUoe30sIFwiXCIsIHVybCk7XG4gIGVsc2UgaGlzdG9yeS5wdXNoU3RhdGUoeyBydWtoVmlldzogdHJ1ZSB9LCBcIlwiLCB1cmwpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZm9sbG93QXBwSHJlZihocmVmOiBzdHJpbmcpIHtcbiAgaWYgKFxuICAgIG5hdmlnYXRlRm4gJiZcbiAgICBvd25lZFBhdGhzICYmXG4gICAgc2FtZU9yaWdpbihocmVmKSAmJlxuICAgIGlzT3duZWRBcHBQYXRoKGhyZWYsIG93bmVkUGF0aHMpXG4gICkge1xuICAgIG5hdmlnYXRlRm4oYXBwUGF0aChocmVmKSk7XG4gICAgcmV0dXJuO1xuICB9XG4gIHdpbmRvdy5sb2NhdGlvbi5hc3NpZ24obmV3IFVSTChocmVmLCB3aW5kb3cubG9jYXRpb24ub3JpZ2luKS50b1N0cmluZygpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHN1YnNjcmliZUNvd29ya2VyTG9jYXRpb24oXG4gIG9uQ2hhbmdlOiAoZnJvbVBvcDogYm9vbGVhbikgPT4gdm9pZCxcbikge1xuICBpZiAobmF2aWdhdGVGbikge1xuICAgIGxpc3RlbmVycy5hZGQob25DaGFuZ2UpO1xuICAgIHJldHVybiAoKSA9PiBsaXN0ZW5lcnMuZGVsZXRlKG9uQ2hhbmdlKTtcbiAgfVxuICBjb25zdCBvblBvcCA9ICgpID0+IG9uQ2hhbmdlKHRydWUpO1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcInBvcHN0YXRlXCIsIG9uUG9wKTtcbiAgcmV0dXJuICgpID0+IHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKFwicG9wc3RhdGVcIiwgb25Qb3ApO1xufVxuIiwgImltcG9ydCB7IEFycm93VXBSaWdodCB9IGZyb20gXCJsdWNpZGUtcmVhY3RcIjtcbmltcG9ydCB7IFRoZW1lVG9nZ2xlIH0gZnJvbSBcIkBydWtoL2Rlc2lnbi1zeXN0ZW1cIjtcbmltcG9ydCB7IEFwcExpbmsgfSBmcm9tIFwiQHJ1a2gvY293b3JrZXItdWkvcm91dGVyXCI7XG5cbnR5cGUgUnVraEhvbWVQcm9wcyA9IHsgY293b3JrZXJFbmFibGVkOiBib29sZWFuIH07XG5cbmZ1bmN0aW9uIENvd29ya2VySWNvbigpIHtcbiAgcmV0dXJuIChcbiAgICA8c3ZnXG4gICAgICBjbGFzc05hbWU9XCJzaXplLVsyM3B4XVwiXG4gICAgICBhcmlhLWhpZGRlbj1cInRydWVcIlxuICAgICAgdmlld0JveD1cIjAgMCAyNCAyNFwiXG4gICAgICBmaWxsPVwibm9uZVwiXG4gICAgPlxuICAgICAgPHBhdGhcbiAgICAgICAgZD1cIk04LjIgMTAuMWEzLjIgMy4yIDAgMSAwIDAtNi40IDMuMiAzLjIgMCAwIDAgMCA2LjRaXCJcbiAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgc3Ryb2tlV2lkdGg9XCIxLjVcIlxuICAgICAgLz5cbiAgICAgIDxwYXRoXG4gICAgICAgIGQ9XCJNMi44IDE5LjFjLjQtMy4yIDIuMi00LjggNS40LTQuOCAxLjMgMCAyLjQuMyAzLjIuOU0xNS43IDEwLjFhMi43IDIuNyAwIDEgMCAwLTUuNE0xNC43IDE0LjVjMy44LS43IDYuMS45IDYuNSA0LjZoLTUuNlwiXG4gICAgICAgIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiXG4gICAgICAgIHN0cm9rZVdpZHRoPVwiMS41XCJcbiAgICAgICAgc3Ryb2tlTGluZWNhcD1cInJvdW5kXCJcbiAgICAgIC8+XG4gICAgICA8cGF0aFxuICAgICAgICBkPVwibTEzLjQgMTIuMiAxLjUgMS41IDMtMy4xXCJcbiAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgc3Ryb2tlV2lkdGg9XCIxLjVcIlxuICAgICAgICBzdHJva2VMaW5lY2FwPVwicm91bmRcIlxuICAgICAgICBzdHJva2VMaW5lam9pbj1cInJvdW5kXCJcbiAgICAgIC8+XG4gICAgPC9zdmc+XG4gICk7XG59XG5mdW5jdGlvbiBFZGl0b3JJY29uKCkge1xuICByZXR1cm4gKFxuICAgIDxzdmdcbiAgICAgIGNsYXNzTmFtZT1cInNpemUtWzIzcHhdXCJcbiAgICAgIGFyaWEtaGlkZGVuPVwidHJ1ZVwiXG4gICAgICB2aWV3Qm94PVwiMCAwIDI0IDI0XCJcbiAgICAgIGZpbGw9XCJub25lXCJcbiAgICA+XG4gICAgICA8cGF0aFxuICAgICAgICBkPVwiTTYgMy44aDhsNCA0djEyLjRINlYzLjhaXCJcbiAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgc3Ryb2tlV2lkdGg9XCIxLjVcIlxuICAgICAgICBzdHJva2VMaW5lam9pbj1cInJvdW5kXCJcbiAgICAgIC8+XG4gICAgICA8cGF0aFxuICAgICAgICBkPVwiTTE0IDMuOHY0LjRoNE05IDEyaDZNOSAxNS41aDZcIlxuICAgICAgICBzdHJva2U9XCJjdXJyZW50Q29sb3JcIlxuICAgICAgICBzdHJva2VXaWR0aD1cIjEuNVwiXG4gICAgICAgIHN0cm9rZUxpbmVjYXA9XCJyb3VuZFwiXG4gICAgICAvPlxuICAgIDwvc3ZnPlxuICApO1xufVxuZnVuY3Rpb24gQ29kZUljb24oKSB7XG4gIHJldHVybiAoXG4gICAgPHN2Z1xuICAgICAgY2xhc3NOYW1lPVwic2l6ZS1bMjNweF1cIlxuICAgICAgYXJpYS1oaWRkZW49XCJ0cnVlXCJcbiAgICAgIHZpZXdCb3g9XCIwIDAgMjQgMjRcIlxuICAgICAgZmlsbD1cIm5vbmVcIlxuICAgID5cbiAgICAgIDxwYXRoXG4gICAgICAgIGQ9XCJtOC41IDctNSA1IDUgNU0xNS41IDdsNSA1LTUgNU0xNCA0bC00IDE2XCJcbiAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgc3Ryb2tlV2lkdGg9XCIxLjdcIlxuICAgICAgICBzdHJva2VMaW5lY2FwPVwicm91bmRcIlxuICAgICAgICBzdHJva2VMaW5lam9pbj1cInJvdW5kXCJcbiAgICAgIC8+XG4gICAgPC9zdmc+XG4gICk7XG59XG5mdW5jdGlvbiBXcml0aW5nSWNvbigpIHtcbiAgcmV0dXJuIChcbiAgICA8c3ZnXG4gICAgICBjbGFzc05hbWU9XCJzaXplLVsyM3B4XVwiXG4gICAgICBhcmlhLWhpZGRlbj1cInRydWVcIlxuICAgICAgdmlld0JveD1cIjAgMCAyNCAyNFwiXG4gICAgICBmaWxsPVwibm9uZVwiXG4gICAgPlxuICAgICAgPHBhdGhcbiAgICAgICAgZD1cIk00IDIwaDRMMTkuMiA4LjhhMi44IDIuOCAwIDAgMC00LTRMNCAxNnY0WlwiXG4gICAgICAgIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiXG4gICAgICAgIHN0cm9rZVdpZHRoPVwiMS41XCJcbiAgICAgICAgc3Ryb2tlTGluZWpvaW49XCJyb3VuZFwiXG4gICAgICAvPlxuICAgICAgPHBhdGhcbiAgICAgICAgZD1cIm0xMy44IDYuMiA0IDRNNCAyMGw1LTFcIlxuICAgICAgICBzdHJva2U9XCJjdXJyZW50Q29sb3JcIlxuICAgICAgICBzdHJva2VXaWR0aD1cIjEuNVwiXG4gICAgICAgIHN0cm9rZUxpbmVjYXA9XCJyb3VuZFwiXG4gICAgICAvPlxuICAgIDwvc3ZnPlxuICApO1xufVxuZnVuY3Rpb24gRmxvd0RvY3VtZW50SWNvbigpIHtcbiAgcmV0dXJuIChcbiAgICA8c3ZnXG4gICAgICBjbGFzc05hbWU9XCJzaXplLVsxOHB4XVwiXG4gICAgICBhcmlhLWhpZGRlbj1cInRydWVcIlxuICAgICAgdmlld0JveD1cIjAgMCAyMCAyMFwiXG4gICAgICBmaWxsPVwibm9uZVwiXG4gICAgPlxuICAgICAgPHBhdGhcbiAgICAgICAgZD1cIk01IDIuOGg2LjVMMTUgNi4zdjEwLjlINVYyLjhaXCJcbiAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgc3Ryb2tlV2lkdGg9XCIxLjM1XCJcbiAgICAgICAgc3Ryb2tlTGluZWpvaW49XCJyb3VuZFwiXG4gICAgICAvPlxuICAgICAgPHBhdGhcbiAgICAgICAgZD1cIk0xMS41IDIuOHYzLjVIMTVNNy41IDkuNWg1TTcuNSAxMi4yaDVcIlxuICAgICAgICBzdHJva2U9XCJjdXJyZW50Q29sb3JcIlxuICAgICAgICBzdHJva2VXaWR0aD1cIjEuMzVcIlxuICAgICAgICBzdHJva2VMaW5lY2FwPVwicm91bmRcIlxuICAgICAgLz5cbiAgICA8L3N2Zz5cbiAgKTtcbn1cbmZ1bmN0aW9uIFN0ZXBBcnJvd0ljb24oKSB7XG4gIHJldHVybiAoXG4gICAgPHN2Z1xuICAgICAgY2xhc3NOYW1lPVwiYmxvY2sgc2l6ZS1bMThweF1cIlxuICAgICAgYXJpYS1oaWRkZW49XCJ0cnVlXCJcbiAgICAgIHZpZXdCb3g9XCIwIDAgMjAgMjBcIlxuICAgICAgZmlsbD1cIm5vbmVcIlxuICAgID5cbiAgICAgIDxwYXRoXG4gICAgICAgIGQ9XCJNNCAxMGgxMU0xMSA2bDQgNC00IDRcIlxuICAgICAgICBzdHJva2U9XCJjdXJyZW50Q29sb3JcIlxuICAgICAgICBzdHJva2VXaWR0aD1cIjEuNVwiXG4gICAgICAgIHN0cm9rZUxpbmVjYXA9XCJyb3VuZFwiXG4gICAgICAgIHN0cm9rZUxpbmVqb2luPVwicm91bmRcIlxuICAgICAgLz5cbiAgICA8L3N2Zz5cbiAgKTtcbn1cblxuY29uc3QgQUNUSU9OX0xJTktfQ0xBU1NFUyA9XG4gIFwiaW5saW5lLWZsZXggbWluLWgtWzQ0cHhdIHNocmluay0wIGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBnYXAtMiByb3VuZGVkLWZ1bGwgYm9yZGVyIGJvcmRlci1wcmltYXJ5IGJnLXByaW1hcnkgcHgtWzE1cHhdIHRleHQtWzExcHhdIGZvbnQtYm9sZCB0ZXh0LXByaW1hcnktZm9yZWdyb3VuZCBuby11bmRlcmxpbmUgd2hpdGVzcGFjZS1ub3dyYXAgdHJhbnNpdGlvbi1bYmFja2dyb3VuZC1jb2xvcixib3JkZXItY29sb3IsYm94LXNoYWRvd10gZHVyYXRpb24tWzE4MG1zXSBlYXNlLWluLW91dCBob3Zlcjpib3JkZXItcHJpbWFyeS1ob3ZlciBob3ZlcjpiZy1wcmltYXJ5LWhvdmVyIGhvdmVyOnNoYWRvdy1bMF81cHhfMTRweF9yZ2JhKDIzLDEwNyw5MSwwLjEyKV0gZm9jdXMtdmlzaWJsZTpvdXRsaW5lLVszcHhdIGZvY3VzLXZpc2libGU6b3V0bGluZS10cmFuc3BhcmVudCBmb2N1cy12aXNpYmxlOm91dGxpbmUtb2Zmc2V0LVszcHhdIGZvY3VzLXZpc2libGU6c2hhZG93LVt2YXIoLS1ydWtoLWZvY3VzKV0gbW90aW9uLXJlZHVjZTp0cmFuc2l0aW9uLW5vbmUgbWF4LVszODBweF06bWluLWgtWzQycHhdIG1heC1bMzgwcHhdOnB4LVsxM3B4XVwiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBSdWtoSG9tZSh7IGNvd29ya2VyRW5hYmxlZCB9OiBSdWtoSG9tZVByb3BzKSB7XG4gIHJldHVybiAoXG4gICAgPGRpdiBjbGFzc05hbWU9XCJydWtoLWhvbWUgaC1kdmggbWluLWgtZHZoIFtzY3JvbGxiYXItd2lkdGg6dGhpbl0gW3Njcm9sbGJhci1jb2xvcjp2YXIoLS1ydWtoLWJvcmRlci1zdHJvbmcpX3RyYW5zcGFyZW50XSBvdmVyZmxvdy14LWhpZGRlbiBvdmVyZmxvdy15LWF1dG8gYmctYmFja2dyb3VuZCBmb250LXNhbnMgdGV4dC1mb3JlZ3JvdW5kIHNlbGVjdGlvbjpiZy1wcmltYXJ5LXNvZnQgc2VsZWN0aW9uOnRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgPGhlYWRlciBjbGFzc05hbWU9XCJydWtoLWhvbWUtaGVhZGVyIHN0aWNreSB0b3AtMCB6LTIwIGZsZXggbWluLWgtWzc0cHhdIGl0ZW1zLWNlbnRlciBnYXAtMyBib3JkZXItYiBib3JkZXItYm9yZGVyIGJnLWNhcmQgcHgtW2NsYW1wKDIwcHgsNC41dncsNjhweCldIG1heC1bOTgwcHhdOmZsZXgtd3JhcCBtYXgtWzk4MHB4XTpnYXAtWzEwcHhdIG1heC1bNjIwcHhdOm1pbi1oLTAgbWF4LVs2MjBweF06cHgtNCBtYXgtWzYyMHB4XTpwdC0zIG1heC1bNjIwcHhdOnBiLTAgbWF4LVszODBweF06Z2FwLVs5cHhdXCI+XG4gICAgICAgIDxBcHBMaW5rXG4gICAgICAgICAgY2xhc3NOYW1lPVwicnVraC1ob21lLWJyYW5kIGlubGluZS1mbGV4IHctZml0IGl0ZW1zLWNlbnRlciBnYXAtWzExcHhdIHRleHQtaW5oZXJpdCBuby11bmRlcmxpbmUgZm9jdXMtdmlzaWJsZTpzaGFkb3ctW3ZhcigtLXJ1a2gtZm9jdXMpXSBmb2N1cy12aXNpYmxlOm91dGxpbmUtWzNweF0gZm9jdXMtdmlzaWJsZTpvdXRsaW5lLW9mZnNldC1bM3B4XSBmb2N1cy12aXNpYmxlOm91dGxpbmUtdHJhbnNwYXJlbnQgbWF4LVszODBweF06Z2FwLTJcIlxuICAgICAgICAgIGhyZWY9XCIvXCJcbiAgICAgICAgICBhcmlhLWxhYmVsPVwiUnVraCBBSSB3b3Jrc3BhY2UgaG9tZVwiXG4gICAgICAgID5cbiAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgY2xhc3NOYW1lPVwicnVraC1ob21lLW1hcmsgZ3JpZCBzaXplLTkgcGxhY2UtaXRlbXMtY2VudGVyIHJvdW5kZWQteGwgYmctcHJpbWFyeSB0ZXh0LVsyNHB4XSBsZWFkaW5nLW5vbmUgZm9udC1leHRyYWJvbGQgdHJhY2tpbmctWy0wLjA5ZW1dIHRleHQtcHJpbWFyeS1mb3JlZ3JvdW5kIG1heC1bMzgwcHhdOnNpemUtOFwiXG4gICAgICAgICAgICBhcmlhLWhpZGRlbj1cInRydWVcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIHJcbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwicnVraC1ob21lLWJyYW5kLWNvcHlcIj5cbiAgICAgICAgICAgIDxzdHJvbmcgY2xhc3NOYW1lPVwiYmxvY2sgdGV4dC1bMTRweF0gZm9udC1ib2xkIHRyYWNraW5nLVstMC4wNDVlbV0gbWF4LVszODBweF06dGV4dC1bMTNweF1cIj5cbiAgICAgICAgICAgICAgUnVraCBBSVxuICAgICAgICAgICAgPC9zdHJvbmc+XG4gICAgICAgICAgICA8c21hbGwgY2xhc3NOYW1lPVwibXQtMC41IGJsb2NrIHRleHQtWzEwcHhdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICBXb3Jrc3BhY2VcbiAgICAgICAgICAgIDwvc21hbGw+XG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICA8L0FwcExpbms+XG4gICAgICAgIDxuYXZcbiAgICAgICAgICBjbGFzc05hbWU9XCJydWtoLWhvbWUtbmF2IG1sLWF1dG8gZmxleCBtaW4tdy0wIGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBnYXAtW2NsYW1wKDE2cHgsMi41dncsMzRweCldIG1heC1bOTgwcHhdOm9yZGVyLTQgbWF4LVs5ODBweF06bWwtMCBtYXgtWzk4MHB4XTp3LWZ1bGwgbWF4LVs5ODBweF06bWF4LXctZnVsbCBtYXgtWzk4MHB4XTpmbGV4LVswXzBfMTAwJV0gbWF4LVs5ODBweF06anVzdGlmeS1zdGFydCBtYXgtWzk4MHB4XTpvdmVyZmxvdy14LWF1dG8gbWF4LVs5ODBweF06cHQtMCBtYXgtWzk4MHB4XTpwci0wIG1heC1bOTgwcHhdOnBiLTMgbWF4LVs5ODBweF06cGwtWzQ3cHhdIG1heC1bNjIwcHhdOltzY3JvbGxiYXItd2lkdGg6bm9uZV0gbWF4LVs2MjBweF06Z2FwLVsxOHB4XSBtYXgtWzYyMHB4XTpwYi1bMTFweF0gbWF4LVs2MjBweF06cGwtMCBtYXgtWzM4MHB4XTpnYXAtWzEzcHhdIG1heC1bNjIwcHhdOlsmOjotd2Via2l0LXNjcm9sbGJhcl06aGlkZGVuXCJcbiAgICAgICAgICBhcmlhLWxhYmVsPVwiV29ya3NwYWNlIG5hdmlnYXRpb25cIlxuICAgICAgICA+XG4gICAgICAgICAgPEFwcExpbmtcbiAgICAgICAgICAgIGNsYXNzTmFtZT1cImlubGluZS1mbGV4IG1pbi1oLVs0NHB4XSBpdGVtcy1jZW50ZXIgZ2FwLVs3cHhdIHRleHQtWzEycHhdIGZvbnQtc2VtaWJvbGQgd2hpdGVzcGFjZS1ub3dyYXAgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kIG5vLXVuZGVybGluZSBob3Zlcjp0ZXh0LWZvcmVncm91bmQgZm9jdXMtdmlzaWJsZTpzaGFkb3ctW3ZhcigtLXJ1a2gtZm9jdXMpXSBmb2N1cy12aXNpYmxlOm91dGxpbmUtWzNweF0gZm9jdXMtdmlzaWJsZTpvdXRsaW5lLW9mZnNldC1bM3B4XSBmb2N1cy12aXNpYmxlOm91dGxpbmUtdHJhbnNwYXJlbnQgbWF4LVszODBweF06dGV4dC1bMTFweF1cIlxuICAgICAgICAgICAgaHJlZj1cIi9jb3dvcmtlclwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgQUkgQ293b3JrZXJcbiAgICAgICAgICA8L0FwcExpbms+XG4gICAgICAgICAgPEFwcExpbmtcbiAgICAgICAgICAgIGNsYXNzTmFtZT1cImlubGluZS1mbGV4IG1pbi1oLVs0NHB4XSBpdGVtcy1jZW50ZXIgZ2FwLVs3cHhdIHRleHQtWzEycHhdIGZvbnQtc2VtaWJvbGQgd2hpdGVzcGFjZS1ub3dyYXAgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kIG5vLXVuZGVybGluZSBob3Zlcjp0ZXh0LWZvcmVncm91bmQgZm9jdXMtdmlzaWJsZTpzaGFkb3ctW3ZhcigtLXJ1a2gtZm9jdXMpXSBmb2N1cy12aXNpYmxlOm91dGxpbmUtWzNweF0gZm9jdXMtdmlzaWJsZTpvdXRsaW5lLW9mZnNldC1bM3B4XSBmb2N1cy12aXNpYmxlOm91dGxpbmUtdHJhbnNwYXJlbnQgbWF4LVszODBweF06dGV4dC1bMTFweF1cIlxuICAgICAgICAgICAgaHJlZj1cIi9mbHlcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIEZseVxuICAgICAgICAgIDwvQXBwTGluaz5cbiAgICAgICAgICA8QXBwTGlua1xuICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW5saW5lLWZsZXggbWluLWgtWzQ0cHhdIGl0ZW1zLWNlbnRlciBnYXAtWzdweF0gdGV4dC1bMTJweF0gZm9udC1zZW1pYm9sZCB3aGl0ZXNwYWNlLW5vd3JhcCB0ZXh0LW11dGVkLWZvcmVncm91bmQgbm8tdW5kZXJsaW5lIGhvdmVyOnRleHQtZm9yZWdyb3VuZCBmb2N1cy12aXNpYmxlOnNoYWRvdy1bdmFyKC0tcnVraC1mb2N1cyldIGZvY3VzLXZpc2libGU6b3V0bGluZS1bM3B4XSBmb2N1cy12aXNpYmxlOm91dGxpbmUtb2Zmc2V0LVszcHhdIGZvY3VzLXZpc2libGU6b3V0bGluZS10cmFuc3BhcmVudCBtYXgtWzM4MHB4XTp0ZXh0LVsxMXB4XVwiXG4gICAgICAgICAgICBocmVmPVwiL3dyaXRpbmdcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIFdyaXRpbmcgQXNzaXN0YW50XG4gICAgICAgICAgPC9BcHBMaW5rPlxuICAgICAgICA8L25hdj5cbiAgICAgICAgPFRoZW1lVG9nZ2xlIGNsYXNzTmFtZT1cIm1heC1bOTgwcHhdOm9yZGVyLTJcIiAvPlxuICAgICAgICA8QXBwTGlua1xuICAgICAgICAgIGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1oZWFkZXItYWN0aW9uIGlubGluZS1mbGV4IG1pbi1oLVs0NHB4XSBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgZ2FwLVs5cHhdIHJvdW5kZWQtZnVsbCBib3JkZXIgYm9yZGVyLXByaW1hcnkgYmctcHJpbWFyeSBweC00IHRleHQtWzExcHhdIGZvbnQtYm9sZCB3aGl0ZXNwYWNlLW5vd3JhcCB0ZXh0LXByaW1hcnktZm9yZWdyb3VuZCBuby11bmRlcmxpbmUgdHJhbnNpdGlvbi1bYmFja2dyb3VuZC1jb2xvcixib3JkZXItY29sb3IsYm94LXNoYWRvd10gZHVyYXRpb24tWzE4MG1zXSBlYXNlLWluLW91dCBob3Zlcjpib3JkZXItcHJpbWFyeS1ob3ZlciBob3ZlcjpiZy1wcmltYXJ5LWhvdmVyIGhvdmVyOnNoYWRvdy1bMF81cHhfMTRweF9yZ2JhKDIzLDEwNyw5MSwwLjEyKV0gZm9jdXMtdmlzaWJsZTpzaGFkb3ctW3ZhcigtLXJ1a2gtZm9jdXMpXSBmb2N1cy12aXNpYmxlOm91dGxpbmUtWzNweF0gZm9jdXMtdmlzaWJsZTpvdXRsaW5lLW9mZnNldC1bM3B4XSBmb2N1cy12aXNpYmxlOm91dGxpbmUtdHJhbnNwYXJlbnQgbW90aW9uLXJlZHVjZTp0cmFuc2l0aW9uLW5vbmUgbWF4LVs5ODBweF06b3JkZXItMyBtYXgtWzYyMHB4XTptaW4taC1bNDBweF0gbWF4LVs2MjBweF06cHgtWzExcHhdIG1heC1bNjIwcHhdOnRleHQtWzEwcHhdIG1heC1bMzgwcHhdOm1pbi1oLVszOHB4XSBtYXgtWzM4MHB4XTpweC1bOXB4XVwiXG4gICAgICAgICAgaHJlZj1cIi9jb3dvcmtlclwiXG4gICAgICAgID5cbiAgICAgICAgICBPcGVuIEFJIENvd29ya2Vye1wiIFwifVxuICAgICAgICAgIDxBcnJvd1VwUmlnaHQgY2xhc3NOYW1lPVwic2l6ZS00IHNocmluay0wXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCIgLz5cbiAgICAgICAgPC9BcHBMaW5rPlxuICAgICAgPC9oZWFkZXI+XG5cbiAgICAgIDxtYWluIGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1tYWluIG14LWF1dG8gdy1bbWluKDEwMCUsMTQ0MHB4KV0gcHgtW2NsYW1wKDIwcHgsNC41dncsNjhweCldIHB0LVtjbGFtcCgzNnB4LDV2dyw2OHB4KV0gcGItNyBtYXgtWzYyMHB4XTpweC00IG1heC1bNjIwcHhdOnB0LVszNHB4XSBtYXgtWzYyMHB4XTpwYi01XCI+XG4gICAgICAgIDxzZWN0aW9uXG4gICAgICAgICAgY2xhc3NOYW1lPVwicnVraC1ob21lLWludHJvIG1iLVtjbGFtcCgzNHB4LDQuNXZ3LDU4cHgpXSBncmlkIGdyaWQtY29scy1bbWlubWF4KDAsMWZyKV9taW5tYXgoMTgwcHgsMjUwcHgpXSBpdGVtcy1lbmQgZ2FwLVtjbGFtcCgzMHB4LDZ2dyw5MnB4KV0gbWF4LVs5ODBweF06Z3JpZC1jb2xzLVttaW5tYXgoMCwxZnIpXzE5MHB4XSBtYXgtWzYyMHB4XTptYi03IG1heC1bNjIwcHhdOmdyaWQtY29scy0xIG1heC1bNjIwcHhdOmdhcC1bMjJweF1cIlxuICAgICAgICAgIGFyaWEtbGFiZWxsZWRieT1cInJ1a2gtaG9tZS10aXRsZVwiXG4gICAgICAgID5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1pbnRyby1jb3B5IG1pbi13LTBcIj5cbiAgICAgICAgICAgIDxoMVxuICAgICAgICAgICAgICBpZD1cInJ1a2gtaG9tZS10aXRsZVwiXG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cIm0tMCBtYXgtdy1bMTNjaF0gZm9udC1kaXNwbGF5IHRleHQtW2NsYW1wKDQycHgsNS4ydncsNzJweCldIGxlYWRpbmctWzEuMDJdIGZvbnQtc2VtaWJvbGQgdHJhY2tpbmctWy0wLjA2NWVtXSB0ZXh0LWJhbGFuY2UgdGV4dC1mb3JlZ3JvdW5kIG1heC1bNjIwcHhdOm1heC13LVsxMmNoXSBtYXgtWzYyMHB4XTp0ZXh0LVtjbGFtcCgzOXB4LDExdncsNTZweCldXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgVGhpbmsgY2xlYXJseS4gTW92ZSB3b3JrIGZvcndhcmQuXG4gICAgICAgICAgICA8L2gxPlxuICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwibXQtWzIxcHhdIG1iLTAgbWF4LXctWzYyY2hdIHRleHQtWzE2cHhdIGxlYWRpbmctWzEuNzVdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZCBtYXgtWzYyMHB4XTptdC1bMTVweF0gbWF4LVs2MjBweF06dGV4dC1bMTVweF1cIj5cbiAgICAgICAgICAgICAgUnVraCBicmluZ3MgdGhvdWdodGZ1bCB3cml0aW5nIGFuZCBoYW5kcy1vbiB3b3JrIGludG8gb25lIHBsYWNlLlxuICAgICAgICAgICAgICBDaG9vc2UgdGhlIHdvcmtzcGFjZSB0aGF0IGZpdHMgd2hhdCB5b3UgbmVlZCB0byBkbyBuZXh0LlxuICAgICAgICAgICAgPC9wPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxhc2lkZVxuICAgICAgICAgICAgY2xhc3NOYW1lPVwicnVraC1ob21lLWludHJvLW5vdGUgYm9yZGVyLXQgYm9yZGVyLWJvcmRlci1zdHJvbmcgcHQtWzE1cHhdIG1heC1bNjIwcHhdOm1heC13LVsyNjBweF0gZGFyazpib3JkZXItYm9yZGVyIGRhcms6YmctY2FyZFwiXG4gICAgICAgICAgICBhcmlhLWxhYmVsPVwiUnVraCBBSSBhcHByb2FjaFwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwibS0wIHRleHQtWzE5cHhdIGxlYWRpbmctWzEuNF0gZm9udC1tZWRpdW0gdHJhY2tpbmctWy0wLjAzNWVtXSB0ZXh0LWZvcmVncm91bmQgbWF4LVs2MjBweF06dGV4dC1bMTdweF1cIj5cbiAgICAgICAgICAgICAgV3JpdGluZyBhbmQgZXhlY3V0aW9uLFxuICAgICAgICAgICAgICA8YnIgLz5cbiAgICAgICAgICAgICAgY29ubmVjdGVkLlxuICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwibXQtWzE3cHhdIGJsb2NrIHRleHQtWzlweF0gZm9udC1ib2xkIHRyYWNraW5nLVswLjE0ZW1dIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICBSVUtIIEFJIC8gV09SS1NQQUNFXG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPC9hc2lkZT5cbiAgICAgICAgPC9zZWN0aW9uPlxuXG4gICAgICAgIDxzZWN0aW9uXG4gICAgICAgICAgY2xhc3NOYW1lPVwicnVraC1ob21lLXByb2R1Y3RzIGdyaWQgZ3JpZC1jb2xzLTMgaXRlbXMtc3RyZXRjaCBnYXAtWzE3cHhdIG1heC1bOTgwcHhdOmdyaWQtY29scy0xIG1heC1bNjIwcHhdOmdhcC0zXCJcbiAgICAgICAgICBhcmlhLWxhYmVsPVwiQ2hvb3NlIGEgd29ya3NwYWNlXCJcbiAgICAgICAgPlxuICAgICAgICAgIDxhcnRpY2xlIGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1wcm9kdWN0IHJ1a2gtaG9tZS1wcm9kdWN0LS1jb3dvcmtlcnMgZmxleCBtaW4taC1bNDkwcHhdIG1pbi13LTAgZmxleC1jb2wgcm91bmRlZC1bMTZweF0gYm9yZGVyIGJvcmRlci1ib3JkZXIgYmctY2FyZCBwLVtjbGFtcCgyM3B4LDN2dywzNnB4KV0gc2hhZG93LVswXzEwcHhfMzBweF9yZ2JhKDI1LDMwLDI0LDAuMDQ1KV0gbWF4LVs5ODBweF06bWluLWgtWzQ1MHB4XSBtYXgtWzYyMHB4XTptaW4taC0wIG1heC1bNjIwcHhdOnJvdW5kZWQtWzE5cHhdIG1heC1bNjIwcHhdOnB4LVsxOXB4XSBtYXgtWzYyMHB4XTpweS1bMjJweF1cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwicnVraC1ob21lLXByb2R1Y3QtdG9wIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBnYXAtNFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJydWtoLWhvbWUtcHJvZHVjdC1pY29uIGdyaWQgc2l6ZS1bNDRweF0gc2hyaW5rLTAgcGxhY2UtaXRlbXMtY2VudGVyIHJvdW5kZWQtWzE0cHhdIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgdGV4dC1wcmltYXJ5XCI+XG4gICAgICAgICAgICAgICAgPENvd29ya2VySWNvbiAvPlxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtcbiAgICAgICAgICAgICAgICAgIGNvd29ya2VyRW5hYmxlZFxuICAgICAgICAgICAgICAgICAgICA/IFwicnVraC1ob21lLXByb2R1Y3Qtc3RhdHVzIHRleHQtWzEwcHhdIGZvbnQtYm9sZCB0cmFja2luZy1bMC4wMjVlbV0gdGV4dC1zdWNjZXNzXCJcbiAgICAgICAgICAgICAgICAgICAgOiBcInJ1a2gtaG9tZS1wcm9kdWN0LXN0YXR1cyB0ZXh0LVsxMHB4XSBmb250LWJvbGQgdHJhY2tpbmctWzAuMDI1ZW1dIHRleHQtcHJpbWFyeVwiXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAge2Nvd29ya2VyRW5hYmxlZCA/IFwiQXZhaWxhYmxlXCIgOiBcIkFjY291bnQgcmVxdWlyZWRcIn1cbiAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1wcm9kdWN0LWNvcHkgbXQtWzI1cHhdIG1heC1bNjIwcHhdOm10LTVcIj5cbiAgICAgICAgICAgICAgPGgyIGNsYXNzTmFtZT1cIm0tMCB0ZXh0LVtjbGFtcCgyNXB4LDIuNHZ3LDMycHgpXSBsZWFkaW5nLVsxLjFdIGZvbnQtc2VtaWJvbGQgdHJhY2tpbmctWy0wLjA1NWVtXSB0ZXh0LWZvcmVncm91bmQgbWF4LVs2MjBweF06dGV4dC1bMjdweF1cIj5cbiAgICAgICAgICAgICAgICBBSSBDb3dvcmtlclxuICAgICAgICAgICAgICA8L2gyPlxuICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJtdC1bMTFweF0gbWItMCBtYXgtdy1bNTZjaF0gdGV4dC1bMTRweF0gbGVhZGluZy1bMS43NV0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgRGVsZWdhdGUgbXVsdGktc3RlcCB3b3JrIHRvIGFuIEFJIHRlYW1tYXRlIHRoYXQga2VlcHMgdGhlIGJyaWVmLFxuICAgICAgICAgICAgICAgIHNvdXJjZSBmaWxlcyBhbmQgY29udmVyc2F0aW9uIHRvZ2V0aGVyLiBSZXZpZXcgZWFjaCByZXN1bHRcbiAgICAgICAgICAgICAgICBiZWZvcmUgZGVjaWRpbmcgd2hhdCBoYXBwZW5zIG5leHQuXG4gICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJydWtoLWhvbWUtZmxvdyBtdC1hdXRvIHB0LTYgbWF4LVs2MjBweF06cHQtWzE5cHhdXCI+XG4gICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1mbG93LXRpdGxlIG10LTAgbWItWzdweF0gdGV4dC1bMTJweF0gZm9udC1ib2xkIHRyYWNraW5nLVstMC4wMWVtXSB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICBGcm9tIGJyaWVmIHRvIHJldmlld1xuICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgIDxvbFxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1mbG93LWxpc3QgbS0wIGxpc3Qtbm9uZSBwLTBcIlxuICAgICAgICAgICAgICAgIGFyaWEtbGFiZWw9XCJJbGx1c3RyYXRpdmUgQUkgQ293b3JrZXIgd29ya2Zsb3dcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPGxpIGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1mbG93LXN0ZXAgZ3JpZCBtaW4taC1bNjVweF0gZ3JpZC1jb2xzLVszNHB4X21pbm1heCgwLDFmcilfMjBweF0gaXRlbXMtY2VudGVyIGdhcC0zIGJvcmRlci10IGJvcmRlci1ib3JkZXIgcHktWzEwcHhdIGRhcms6Ymctc3VyZmFjZS1yYWlzZWRcIj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1mbG93LXN5bWJvbCBncmlkIHNpemUtOCBwbGFjZS1pdGVtcy1jZW50ZXIgcm91bmRlZC1bMTBweF0gYmctbXV0ZWQgdGV4dC1wcmltYXJ5XCI+XG4gICAgICAgICAgICAgICAgICAgIDxGbG93RG9jdW1lbnRJY29uIC8+XG4gICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJydWtoLWhvbWUtZmxvdy1jb3B5IGdyaWQgbWluLXctMCBnYXAtMVwiPlxuICAgICAgICAgICAgICAgICAgICA8c3Ryb25nIGNsYXNzTmFtZT1cInRleHQtWzEycHhdIGZvbnQtYm9sZCB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAgICBVbmRlcnN0YW5kIHRoZSBicmllZlxuICAgICAgICAgICAgICAgICAgICA8L3N0cm9uZz5cbiAgICAgICAgICAgICAgICAgICAgPHNtYWxsIGNsYXNzTmFtZT1cInRleHQtWzExcHhdIGxlYWRpbmctWzEuNDVdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICAgIEtlZXAgY29udGV4dCBhbmQgc291cmNlIG1hdGVyaWFsIHRvZ2V0aGVyXG4gICAgICAgICAgICAgICAgICAgIDwvc21hbGw+XG4gICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJydWtoLWhvbWUtZmxvdy1zdGF0ZSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAgPFN0ZXBBcnJvd0ljb24gLz5cbiAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2xpPlxuICAgICAgICAgICAgICAgIDxsaSBjbGFzc05hbWU9XCJydWtoLWhvbWUtZmxvdy1zdGVwIGdyaWQgbWluLWgtWzY1cHhdIGdyaWQtY29scy1bMzRweF9taW5tYXgoMCwxZnIpXzIwcHhdIGl0ZW1zLWNlbnRlciBnYXAtMyBib3JkZXItdCBib3JkZXItYm9yZGVyIHB5LVsxMHB4XSBkYXJrOmJnLXN1cmZhY2UtcmFpc2VkXCI+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJydWtoLWhvbWUtZmxvdy1zeW1ib2wgZ3JpZCBzaXplLTggcGxhY2UtaXRlbXMtY2VudGVyIHJvdW5kZWQtWzEwcHhdIGJnLW11dGVkIHRleHQtcHJpbWFyeVwiPlxuICAgICAgICAgICAgICAgICAgICA8Q293b3JrZXJJY29uIC8+XG4gICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJydWtoLWhvbWUtZmxvdy1jb3B5IGdyaWQgbWluLXctMCBnYXAtMVwiPlxuICAgICAgICAgICAgICAgICAgICA8c3Ryb25nIGNsYXNzTmFtZT1cInRleHQtWzEycHhdIGZvbnQtYm9sZCB0ZXh0LWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICAgICAgICBQcmVwYXJlIHRoZSB3b3JrXG4gICAgICAgICAgICAgICAgICAgIDwvc3Ryb25nPlxuICAgICAgICAgICAgICAgICAgICA8c21hbGwgY2xhc3NOYW1lPVwidGV4dC1bMTFweF0gbGVhZGluZy1bMS40NV0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICAgICAgT3JnYW5pemUsIHJlc2VhcmNoIGFuZCBkcmFmdFxuICAgICAgICAgICAgICAgICAgICA8L3NtYWxsPlxuICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwicnVraC1ob21lLWZsb3ctc3RhdGUgdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgICAgIDxTdGVwQXJyb3dJY29uIC8+XG4gICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9saT5cbiAgICAgICAgICAgICAgICA8bGkgY2xhc3NOYW1lPVwicnVraC1ob21lLWZsb3ctc3RlcCBncmlkIG1pbi1oLVs2NXB4XSBncmlkLWNvbHMtWzM0cHhfbWlubWF4KDAsMWZyKV8yMHB4XSBpdGVtcy1jZW50ZXIgZ2FwLTMgYm9yZGVyLXQgYm9yZGVyLWJvcmRlciBweS1bMTBweF0gZGFyazpiZy1zdXJmYWNlLXJhaXNlZFwiPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwicnVraC1ob21lLWZsb3ctc3ltYm9sIGdyaWQgc2l6ZS04IHBsYWNlLWl0ZW1zLWNlbnRlciByb3VuZGVkLVsxMHB4XSBiZy1tdXRlZCB0ZXh0LXByaW1hcnlcIj5cbiAgICAgICAgICAgICAgICAgICAgPEVkaXRvckljb24gLz5cbiAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1mbG93LWNvcHkgZ3JpZCBtaW4tdy0wIGdhcC0xXCI+XG4gICAgICAgICAgICAgICAgICAgIDxzdHJvbmcgY2xhc3NOYW1lPVwidGV4dC1bMTJweF0gZm9udC1ib2xkIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICAgIEJyaW5nIGl0IGJhY2sgZm9yIHJldmlld1xuICAgICAgICAgICAgICAgICAgICA8L3N0cm9uZz5cbiAgICAgICAgICAgICAgICAgICAgPHNtYWxsIGNsYXNzTmFtZT1cInRleHQtWzExcHhdIGxlYWRpbmctWzEuNDVdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICAgIFlvdSBkZWNpZGUgd2hhdCBoYXBwZW5zIG5leHRcbiAgICAgICAgICAgICAgICAgICAgPC9zbWFsbD5cbiAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1mbG93LXN0YXRlIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgICAgICA8U3RlcEFycm93SWNvbiAvPlxuICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvbGk+XG4gICAgICAgICAgICAgIDwvb2w+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwicnVraC1ob21lLXByb2R1Y3QtZm9vdGVyIG10LVsxNXB4XSBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gZ2FwLVsxNHB4XSBib3JkZXItdCBib3JkZXItYm9yZGVyIHB0LVsxN3B4XSBtYXgtWzYyMHB4XTpmbGV4LWNvbCBtYXgtWzYyMHB4XTppdGVtcy1zdGFydCBtYXgtWzYyMHB4XTpnYXAtMyBtYXgtWzM4MHB4XTpnYXAtWzEwcHhdXCI+XG4gICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cIm0tMCBtYXgtdy1bMzRjaF0gdGV4dC1bMTJweF0gbGVhZGluZy1bMS41NV0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kIG1heC1bNjIwcHhdOm1heC13LVs0MmNoXVwiPlxuICAgICAgICAgICAgICAgIFNpZ24gaW4gdG8gYWNjZXNzIHlvdXIgY29udmVyc2F0aW9ucyBhbmQgYXZhaWxhYmxlIHdvcmtzcGFjZVxuICAgICAgICAgICAgICAgIHNlcnZpY2VzLlxuICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgIDxBcHBMaW5rXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtgcnVraC1ob21lLWFjdGlvbiAke0FDVElPTl9MSU5LX0NMQVNTRVN9YH1cbiAgICAgICAgICAgICAgICBocmVmPVwiL2Nvd29ya2VyXCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIE9wZW4gQUkgQ293b3JrZXJ7XCIgXCJ9XG4gICAgICAgICAgICAgICAgPEFycm93VXBSaWdodCBjbGFzc05hbWU9XCJzaXplLTQgc2hyaW5rLTBcIiBhcmlhLWhpZGRlbj1cInRydWVcIiAvPlxuICAgICAgICAgICAgICA8L0FwcExpbms+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2FydGljbGU+XG5cbiAgICAgICAgICA8YXJ0aWNsZSBjbGFzc05hbWU9XCJydWtoLWhvbWUtcHJvZHVjdCBydWtoLWhvbWUtcHJvZHVjdC0tZmx5IGZsZXggbWluLWgtWzQ5MHB4XSBtaW4tdy0wIGZsZXgtY29sIHJvdW5kZWQtWzE2cHhdIGJvcmRlciBib3JkZXItYm9yZGVyIGJnLWNhcmQgcC1bY2xhbXAoMjNweCwzdncsMzZweCldIHNoYWRvdy1bMF8xMHB4XzMwcHhfcmdiYSgyNSwzMCwyNCwwLjA0NSldIG1heC1bOTgwcHhdOm1pbi1oLVs0NTBweF0gbWF4LVs2MjBweF06bWluLWgtMCBtYXgtWzYyMHB4XTpyb3VuZGVkLVsxOXB4XSBtYXgtWzYyMHB4XTpweC1bMTlweF0gbWF4LVs2MjBweF06cHktWzIycHhdXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1wcm9kdWN0LXRvcCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gZ2FwLTRcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwicnVraC1ob21lLXByb2R1Y3QtaWNvbiBncmlkIHNpemUtWzQ0cHhdIHNocmluay0wIHBsYWNlLWl0ZW1zLWNlbnRlciByb3VuZGVkLVsxNHB4XSBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1jYXJkIHRleHQtcHJpbWFyeVwiPlxuICAgICAgICAgICAgICAgIDxDb2RlSWNvbiAvPlxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1wcm9kdWN0LXN0YXR1cyB0ZXh0LVsxMHB4XSBmb250LWJvbGQgdHJhY2tpbmctWzAuMDI1ZW1dIHRleHQtc3VjY2Vzc1wiPlxuICAgICAgICAgICAgICAgIFdvcmtzcGFjZSBhdmFpbGFibGVcbiAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1wcm9kdWN0LWNvcHkgbXQtWzI1cHhdIG1heC1bNjIwcHhdOm10LTVcIj5cbiAgICAgICAgICAgICAgPGgyIGNsYXNzTmFtZT1cIm0tMCB0ZXh0LVtjbGFtcCgyNXB4LDIuNHZ3LDMycHgpXSBsZWFkaW5nLVsxLjFdIGZvbnQtc2VtaWJvbGQgdHJhY2tpbmctWy0wLjA1NWVtXSB0ZXh0LWZvcmVncm91bmQgbWF4LVs2MjBweF06dGV4dC1bMjdweF1cIj5cbiAgICAgICAgICAgICAgICBGbHlcbiAgICAgICAgICAgICAgPC9oMj5cbiAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwibXQtWzExcHhdIG1iLTAgbWF4LXctWzU2Y2hdIHRleHQtWzE0cHhdIGxlYWRpbmctWzEuNzVdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgIEEgZGVkaWNhdGVkIGNvZGluZyB3b3Jrc3BhY2UgZm9yIG11bHRpLWZpbGUgc291cmNlIGRyYWZ0cyxcbiAgICAgICAgICAgICAgICBwcml2YXRlIGZpbGUgc2F2aW5nLCBpc29sYXRlZCBIVE1MIHByZXZpZXdzIGFuZCBSdWtoIGNvZGVcbiAgICAgICAgICAgICAgICByZXZpZXcuIFB5dGhvbiAzLjExIGV4ZWN1dGlvbiBpcyBhdmFpbGFibGUgb25seSB3aGVuIHRoZVxuICAgICAgICAgICAgICAgIGlzb2xhdGVkIHNhbmRib3ggaXMgZW5hYmxlZDsgb3RoZXIgbGFuZ3VhZ2UgcnVudGltZXMgYW5kIEdpdFxuICAgICAgICAgICAgICAgIHJlcG9zaXRvcnkgYWNjZXNzIGFyZSBub3QgY29ubmVjdGVkIHlldC5cbiAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1jb2RlLXByZXZpZXcgbXQtYXV0byBmbGV4IGZsZXgtY29sIGdhcC1bMTBweF0gcm91bmRlZC1bMTNweF0gYm9yZGVyIGJvcmRlci13aGl0ZS8xMCBiZy1jb2RlLXBhbmVsIHAtWzE4cHhdIHRleHQtY29kZS10ZXh0IG1heC1bNjIwcHhdOm10LTdcIlxuICAgICAgICAgICAgICBhcmlhLWxhYmVsPVwiRmx5IGNvZGUgd29ya3NwYWNlIHByZXZpZXdcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXgganVzdGlmeS1iZXR3ZWVuIGdhcC0zIHRleHQtWzExcHhdIHRleHQtY29kZS10ZXh0XCI+XG4gICAgICAgICAgICAgICAgPHNwYW4+bWFpbi5weTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c21hbGwgY2xhc3NOYW1lPVwidGV4dC1bOXB4XSBmb250LWJvbGQgdHJhY2tpbmctWzAuMTJlbV0gdGV4dC1jb2RlLW11dGVkXCI+XG4gICAgICAgICAgICAgICAgICBQWVRIT04gU09VUkNFXG4gICAgICAgICAgICAgICAgPC9zbWFsbD5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxwcmUgY2xhc3NOYW1lPVwibS0wIG92ZXJmbG93LWF1dG8gZm9udC1tb25vIHRleHQtWzEycHhdIGxlYWRpbmctWzEuNzVdIHRleHQtY29kZS10ZXh0XCI+XG4gICAgICAgICAgICAgICAgPGNvZGU+XG4gICAgICAgICAgICAgICAgICBkZWYgbWFpbigpOntcIlxcblwifSBwcmludChcIkhlbGxvIGZyb20gRmx5XCIpe1wiXFxuXCJ9XG4gICAgICAgICAgICAgICAgICB7XCJcXG5cIn1tYWluKClcbiAgICAgICAgICAgICAgICA8L2NvZGU+XG4gICAgICAgICAgICAgIDwvcHJlPlxuICAgICAgICAgICAgICA8c21hbGwgY2xhc3NOYW1lPVwidGV4dC1bOXB4XSBmb250LWJvbGQgdHJhY2tpbmctWzAuMTJlbV0gdGV4dC1jb2RlLW11dGVkXCI+XG4gICAgICAgICAgICAgICAgRURJVCBcdTAwQjcgUlVOIFx1MDBCNyBSRVZJRVdcbiAgICAgICAgICAgICAgPC9zbWFsbD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJydWtoLWhvbWUtcHJvZHVjdC1mb290ZXIgbXQtWzE1cHhdIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBnYXAtWzE0cHhdIGJvcmRlci10IGJvcmRlci1ib3JkZXIgcHQtWzE3cHhdIG1heC1bNjIwcHhdOmZsZXgtY29sIG1heC1bNjIwcHhdOml0ZW1zLXN0YXJ0IG1heC1bNjIwcHhdOmdhcC0zIG1heC1bMzgwcHhdOmdhcC1bMTBweF1cIj5cbiAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwibS0wIG1heC13LVszNGNoXSB0ZXh0LVsxMnB4XSBsZWFkaW5nLVsxLjU1XSB0ZXh0LW11dGVkLWZvcmVncm91bmQgbWF4LVs2MjBweF06bWF4LXctWzQyY2hdXCI+XG4gICAgICAgICAgICAgICAgTG9jYWwgZHJhZnRzIHJlbWFpbiBpbiB0aGlzIGJyb3dzZXIgdGFiIHVudGlsIHNhdmVkIHRvIFJ1a2hcbiAgICAgICAgICAgICAgICBGaWxlcy5cbiAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgICA8QXBwTGlua1xuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YHJ1a2gtaG9tZS1hY3Rpb24gJHtBQ1RJT05fTElOS19DTEFTU0VTfWB9XG4gICAgICAgICAgICAgICAgaHJlZj1cIi9mbHlcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgT3BlbiBGbHl7XCIgXCJ9XG4gICAgICAgICAgICAgICAgPEFycm93VXBSaWdodCBjbGFzc05hbWU9XCJzaXplLTQgc2hyaW5rLTBcIiBhcmlhLWhpZGRlbj1cInRydWVcIiAvPlxuICAgICAgICAgICAgICA8L0FwcExpbms+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2FydGljbGU+XG5cbiAgICAgICAgICA8YXJ0aWNsZSBjbGFzc05hbWU9XCJydWtoLWhvbWUtcHJvZHVjdCBydWtoLWhvbWUtcHJvZHVjdC0td3JpdGluZyBmbGV4IG1pbi1oLVs0OTBweF0gbWluLXctMCBmbGV4LWNvbCByb3VuZGVkLVsxNnB4XSBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1tdXRlZCBwLVtjbGFtcCgyM3B4LDN2dywzNnB4KV0gc2hhZG93LVswXzEwcHhfMzBweF9yZ2JhKDI1LDMwLDI0LDAuMDQ1KV0gbWF4LVs5ODBweF06bWluLWgtWzQ1MHB4XSBtYXgtWzYyMHB4XTptaW4taC0wIG1heC1bNjIwcHhdOnJvdW5kZWQtWzE5cHhdIG1heC1bNjIwcHhdOnB4LVsxOXB4XSBtYXgtWzYyMHB4XTpweS1bMjJweF0gZGFyazpiZy1jYXJkXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1wcm9kdWN0LXRvcCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gZ2FwLTRcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwicnVraC1ob21lLXByb2R1Y3QtaWNvbiBncmlkIHNpemUtWzQ0cHhdIHNocmluay0wIHBsYWNlLWl0ZW1zLWNlbnRlciByb3VuZGVkLVsxNHB4XSBib3JkZXIgYm9yZGVyLWJvcmRlciBiZy1jYXJkIHRleHQtcHJpbWFyeVwiPlxuICAgICAgICAgICAgICAgIDxXcml0aW5nSWNvbiAvPlxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1wcm9kdWN0LXN0YXR1cyB0ZXh0LVsxMHB4XSBmb250LWJvbGQgdHJhY2tpbmctWzAuMDI1ZW1dIHRleHQtc3VjY2Vzc1wiPlxuICAgICAgICAgICAgICAgIEF2YWlsYWJsZVxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwicnVraC1ob21lLXByb2R1Y3QtY29weSBtdC1bMjVweF0gbWF4LVs2MjBweF06bXQtNVwiPlxuICAgICAgICAgICAgICA8aDIgY2xhc3NOYW1lPVwibS0wIHRleHQtW2NsYW1wKDI1cHgsMi40dncsMzJweCldIGxlYWRpbmctWzEuMV0gZm9udC1zZW1pYm9sZCB0cmFja2luZy1bLTAuMDU1ZW1dIHRleHQtZm9yZWdyb3VuZCBtYXgtWzYyMHB4XTp0ZXh0LVsyN3B4XVwiPlxuICAgICAgICAgICAgICAgIFdyaXRpbmcgQXNzaXN0YW50XG4gICAgICAgICAgICAgIDwvaDI+XG4gICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cIm10LVsxMXB4XSBtYi0wIG1heC13LVs1NmNoXSB0ZXh0LVsxNHB4XSBsZWFkaW5nLVsxLjc1XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICBSZWZpbmUgbXVsdGlsaW5ndWFsIHdyaXRpbmcgd2l0aCBzcGVsbGluZywgZ3JhbW1hciwgcHVuY3R1YXRpb24sXG4gICAgICAgICAgICAgICAgY2xhcml0eSBhbmQgY29udGV4dHVhbCBBSSBzdWdnZXN0aW9ucy4gUmV2aWV3LCBhcHBseSBvciBkaXNtaXNzXG4gICAgICAgICAgICAgICAgY2hhbmdlcyB3aGlsZSBwcmVzZXJ2aW5nIHRoZSBvcmlnaW5hbCBtZWFuaW5nIGFuZCB0b25lLlxuICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwicnVraC1ob21lLWVkaXRvci1wcmV2aWV3IG10LWF1dG8gYm9yZGVyLXQgYm9yZGVyLWJvcmRlci1zdHJvbmcgcHQtWzI1cHhdIG1heC1bNjIwcHhdOm10LTcgbWF4LVs2MjBweF06cHQtNSBkYXJrOmJvcmRlci1ib3JkZXIgZGFyazpiZy1jYXJkXCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwicnVraC1ob21lLWVkaXRvci1wcmV2aWV3LWhlYWRpbmcgZmxleCBqdXN0aWZ5LWJldHdlZW4gZ2FwLTMgdGV4dC1bOXB4XSBmb250LWJvbGQgdHJhY2tpbmctWzAuMTJlbV0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICAgICAgPHNwYW4+V1JJVElORyBTVFVESU88L3NwYW4+XG4gICAgICAgICAgICAgICAgPHNwYW4+UkVWSUVXPC9zcGFuPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGgzIGNsYXNzTmFtZT1cIm10LVsyMnB4XSBtYi1bOXB4XSBtYXgtdy1bMTVjaF0gdGV4dC1bY2xhbXAoMjJweCwyLjF2dywyOHB4KV0gbGVhZGluZy1bMS4xMl0gZm9udC1zZW1pYm9sZCB0cmFja2luZy1bLTAuMDU1ZW1dIHRleHQtZm9yZWdyb3VuZCBtYXgtWzYyMHB4XTptdC1bMTdweF1cIj5cbiAgICAgICAgICAgICAgICBBIHRob3VnaHQsIG1hZGUgY2xlYXIuXG4gICAgICAgICAgICAgIDwvaDM+XG4gICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cIm0tMCBtYXgtdy1bMzljaF0gdGV4dC1bMTNweF0gbGVhZGluZy1bMS44XSB0ZXh0LW11dGVkLWZvcmVncm91bmRcIj5cbiAgICAgICAgICAgICAgICBJbXByb3ZlIHRoZSBzZW50ZW5jZSB3aXRob3V0IGxvc2luZyB0aGUgb3JpZ2luYWwgbWVhbmluZyBvclxuICAgICAgICAgICAgICAgIHRvbmUuXG4gICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJydWtoLWhvbWUtZWRpdG9yLXByZXZpZXctY2hlY2tzIG10LVsyM3B4XSBmbGV4IGZsZXgtd3JhcCBnYXAteC1bMThweF0gZ2FwLXktMiB0ZXh0LVsxMHB4XSBmb250LXNlbWlib2xkIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgICAgIHtbXCJTcGVsbGluZ1wiLCBcIkdyYW1tYXJcIiwgXCJDbGFyaXR5XCJdLm1hcCgoaXRlbSkgPT4gKFxuICAgICAgICAgICAgICAgICAgPHNwYW5cbiAgICAgICAgICAgICAgICAgICAga2V5PXtpdGVtfVxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbmxpbmUtZmxleCBpdGVtcy1jZW50ZXIgZ2FwLVs3cHhdIGRhcms6cm91bmRlZC1mdWxsIGRhcms6YmctcHJpbWFyeS1zb2Z0IGRhcms6cHgtMiBkYXJrOnB5LTAuNSBkYXJrOnRleHQtcHJpbWFyeVwiXG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwic2l6ZS1bNXB4XSByb3VuZGVkLWZ1bGwgYmctcHJpbWFyeVwiXG4gICAgICAgICAgICAgICAgICAgICAgYXJpYS1oaWRkZW49XCJ0cnVlXCJcbiAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgICAge2l0ZW19XG4gICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1wcm9kdWN0LWZvb3RlciBtdC1bMTVweF0gZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIGdhcC1bMTRweF0gYm9yZGVyLXQgYm9yZGVyLWJvcmRlciBwdC1bMTdweF0gbWF4LVs2MjBweF06ZmxleC1jb2wgbWF4LVs2MjBweF06aXRlbXMtc3RhcnQgbWF4LVs2MjBweF06Z2FwLTMgbWF4LVszODBweF06Z2FwLVsxMHB4XVwiPlxuICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJtLTAgbWF4LXctWzM0Y2hdIHRleHQtWzEycHhdIGxlYWRpbmctWzEuNTVdIHRleHQtbXV0ZWQtZm9yZWdyb3VuZCBtYXgtWzYyMHB4XTptYXgtdy1bNDJjaF1cIj5cbiAgICAgICAgICAgICAgICBLZWVwIHRoZSB3b3JkcywgdG9uZSBhbmQgZmluYWwgZWRpdCBpbiB5b3VyIGhhbmRzLlxuICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgIDxBcHBMaW5rXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtgcnVraC1ob21lLWFjdGlvbiAke0FDVElPTl9MSU5LX0NMQVNTRVN9YH1cbiAgICAgICAgICAgICAgICBocmVmPVwiL3dyaXRpbmdcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgT3BlbiBXcml0aW5nIEFzc2lzdGFudHtcIiBcIn1cbiAgICAgICAgICAgICAgICA8QXJyb3dVcFJpZ2h0IGNsYXNzTmFtZT1cInNpemUtNCBzaHJpbmstMFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiIC8+XG4gICAgICAgICAgICAgIDwvQXBwTGluaz5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvYXJ0aWNsZT5cbiAgICAgICAgPC9zZWN0aW9uPlxuXG4gICAgICAgIDxmb290ZXIgY2xhc3NOYW1lPVwicnVraC1ob21lLWZvb3RlciBtdC1bMzRweF0gZ3JpZCBncmlkLWNvbHMtMyBpdGVtcy1jZW50ZXIgZ2FwLTQgYm9yZGVyLXQgYm9yZGVyLWJvcmRlciBwdC1bMTlweF0gbWF4LVs2MjBweF06bXQtNiBtYXgtWzYyMHB4XTpncmlkLWNvbHMtMiBtYXgtWzYyMHB4XTpnYXAtWzlweF1cIj5cbiAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJydWtoLWhvbWUtZm9vdGVyLWJyYW5kIHRleHQtWzEycHhdIGZvbnQtYm9sZCB0cmFja2luZy1bLTAuMDM1ZW1dIHRleHQtZm9yZWdyb3VuZFwiPlxuICAgICAgICAgICAgUnVraCBBSVxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICA8cCBjbGFzc05hbWU9XCJtLTAgdGV4dC1jZW50ZXIgdGV4dC1bMTBweF0gbGVhZGluZy1bMS41XSB0ZXh0LW11dGVkLWZvcmVncm91bmQgbWF4LVs2MjBweF06Y29sLXNwYW4tMiBtYXgtWzYyMHB4XTpyb3ctc3RhcnQtMiBtYXgtWzYyMHB4XTp0ZXh0LWxlZnRcIj5cbiAgICAgICAgICAgIFRob3VnaHRmdWwgd3JpdGluZy4gV29yayB0aGF0IG1vdmVzIGZvcndhcmQuXG4gICAgICAgICAgPC9wPlxuICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cInJ1a2gtaG9tZS1mb290ZXItbm90ZSB0ZXh0LXJpZ2h0IHRleHQtWzEwcHhdIGxlYWRpbmctWzEuNV0gdGV4dC1tdXRlZC1mb3JlZ3JvdW5kXCI+XG4gICAgICAgICAgICBBIHdvcmtzcGFjZSBidWlsdCBhcm91bmQgeW91ciBuZXh0IHN0ZXAuXG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICA8L2Zvb3Rlcj5cbiAgICAgIDwvbWFpbj5cbiAgICA8L2Rpdj5cbiAgKTtcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxPQUFPLFlBQVk7QUFDbkIsT0FBTyxVQUFVO0FBRWpCLFNBQVMsc0JBQXNCO0E7Ozs7O0FDR3hCLElBQU0sY0FBYyxDQUFDLFdBQ3pCLE1BQU0sTUFBTSxvQ0FBb0MsS0FBSyxDQUFBLEdBQUksS0FBSyxHQUFHLEVBQUUsWUFBQTs7O0FDRC9ELFNBQVMsaUJBQ2QsVUFDQSxVQUNBLFVBQW9CLENBQUEsR0FDSjtBQUNoQixNQUFJLFlBQVksTUFBTTtBQUNwQixVQUFNLElBQUksTUFBTSx1REFBdUQ7RUFDekU7QUFFQSxTQUFPO0lBQ0wsTUFBTSxZQUFZLFFBQVE7SUFDMUIsTUFBTTtJQUNOLE1BQU07SUFDTixHQUFJLFFBQVEsU0FBUyxJQUFJLEVBQUUsUUFBQSxJQUFZLENBQUE7RUFBQztBQUU1Qzs7O0FDZk8sSUFBTSxjQUFjLENBQW1CLFdBQWM7QUFDMUQsTUFBSSxNQUFNO0FBQ1YsTUFBSSxZQUFZO0FBRWhCLGFBQVcsTUFBTSxRQUFRO0FBQ3ZCLFFBQUksT0FBTyxPQUFPLE9BQU8sT0FBTyxNQUFNLEtBQUs7QUFDekMsa0JBQVksSUFBSSxTQUFTO0FBQ3pCO0lBQ0Y7QUFFQSxRQUFJLElBQUksV0FBVyxHQUFHO0FBQ3BCLGFBQU8sR0FBRyxZQUFBO0lBQ1osT0FBTztBQUNMLGFBQU8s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QUFPLENBQUU7QUFFaEUsU0FBTyxNQUFNLE1BQU0sU0FBUztBQUM1QixTQUFPLE1BQU0sTUFBTSxhQUFhO0FBQ2hDLFNBQU8sTUFBTSxNQUFNLEtBQUs7QUFDeEIsU0FBTyxhQUFhLE1BQU0sWUFBWTtBQUN0QyxTQUFPLE1BQU0sTUFBTSxtQkFBbUI7QUFDdEMsU0FBTyxNQUFNLE1BQU0sa0JBQWtCO0FBQ3JDLFNBQU8sYUFBYSxNQUFNLGlCQUFpQjtBQUMzQyxTQUFPLE1BQU0sTUFBTSxjQUFjO0FBQ2pDLFNBQU8sTUFBTSxNQUFNLGtCQUFrQjtBQUNyQyxTQUFPLE1BQU0sTUFBTSxtQkFBbUI7QUFDdEMsU0FBTyxNQUFNLE1BQU0sa0JBQWtCO0FBQ3ZDLENBQUM7QUFFRCxLQUFLLHVFQUF1RSxNQUFNO0FBQ2hGLFFBQU0sT0FBTyxlQUFlLGdCQUFBQSxLQUFDLFlBQVMsaUJBQWlCLE1BQU0sQ0FBRTtBQUUvRCxTQUFPLE1BQU0sTUFBTSxtQkFBbUI7QUFDdEMsU0FBTyxNQUFNLE1BQU0sa0JBQWtCO0FBQ3JDLFNBQU8sYUFBYSxNQUFNLGlCQUFpQjtBQUM3QyxDQUFDOyIsCiAgIm5hbWVzIjogWyJjcmVhdGVFbGVtZW50IiwgImZvcndhcmRSZWYiLCAiY3JlYXRlRWxlbWVudCIsICJfX2ljb25EYXRhIiwgIl9faWNvbkRhdGEiLCAiY3JlYXRlQ29udGV4dCIsICJ1c2VDb250ZXh0IiwgImpzeCIsICJjcmVhdGVDb250ZXh0IiwgInVzZUNvbnRleHQiLCAianN4IiwgImpzeCIsICJqc3hzIiwgImpzeCJdCn0K
