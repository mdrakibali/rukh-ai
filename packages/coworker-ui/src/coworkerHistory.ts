type NavigateFn = (to: string, options?: { replace?: boolean }) => void;

let navigateFn: NavigateFn | null = null;
let ownedPaths: readonly string[] | null = null;
const listeners = new Set<(fromPop: boolean) => void>();

export function bindCoworkerNavigate(fn: NavigateFn | null) {
  navigateFn = fn;
}

export function bindOwnedPaths(paths: readonly string[] | null) {
  ownedPaths = paths;
}

export function notifyCoworkerLocation(fromPop = false) {
  for (const listener of listeners) listener(fromPop);
}

export function isOwnedAppPath(href: string, owned: readonly string[]) {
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

function sameOrigin(href: string) {
  if (typeof window === "undefined") return href.startsWith("/");
  try {
    return (
      new URL(href, window.location.origin).origin === window.location.origin
    );
  } catch {
    return false;
  }
}

export function appPath(href: string) {
  const url = new URL(href, window.location.origin);
  return url.pathname + url.search + url.hash;
}

export function publishCoworkerLocation(url: string, replace = false) {
  if (navigateFn) {
    navigateFn(url, { replace });
    return;
  }
  // Unit tests mount the workspace without a router. Production entries bind
  // navigateFn from CoworkerHistoryBridge, so this history fallback does not
  // run beside the router.
  const history = window.history;
  if (replace) history.replaceState({}, "", url);
  else history.pushState({ rukhView: true }, "", url);
}

export function followAppHref(href: string) {
  if (
    navigateFn &&
    ownedPaths &&
    sameOrigin(href) &&
    isOwnedAppPath(href, ownedPaths)
  ) {
    navigateFn(appPath(href));
    return;
  }
  window.location.assign(new URL(href, window.location.origin).toString());
}

export function subscribeCoworkerLocation(
  onChange: (fromPop: boolean) => void,
) {
  if (navigateFn) {
    listeners.add(onChange);
    return () => listeners.delete(onChange);
  }
  if (typeof window.addEventListener !== "function") return () => {};
  const onPop = () => onChange(true);
  window.addEventListener("popstate", onPop);
  return () => window.removeEventListener("popstate", onPop);
}
