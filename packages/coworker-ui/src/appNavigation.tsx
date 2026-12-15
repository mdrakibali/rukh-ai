import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useNavigationType,
} from "react-router";
import {
  bindCoworkerNavigate,
  bindOwnedPaths,
  followAppHref,
  isOwnedAppPath,
  notifyCoworkerLocation,
  publishCoworkerLocation,
} from "./coworkerHistory";

export { followAppHref, publishCoworkerLocation };

export const COWORKER_APP_PATHS = [
  "/",
  "/coworker/*",
  "/fly",
  "/oauth/google/callback",
  "/oauth/microsoft/callback",
  "/oauth/linkedin/callback",
] as const;

export const WEB_APP_PATHS = [
  ...COWORKER_APP_PATHS,
  "/workspaces/*",
  "/writing",
] as const;

export const WRITING_APP_PATHS = ["/", "/writing"] as const;

const OwnedPathsContext = createContext<readonly string[] | null>(null);

export function AppRouteOwner({
  paths,
  children,
}: {
  paths: readonly string[];
  children: ReactNode;
}) {
  useLayoutEffect(() => {
    bindOwnedPaths(paths);
    return () => bindOwnedPaths(null);
  }, [paths]);
  return (
    <OwnedPathsContext.Provider value={paths}>
      {children}
    </OwnedPathsContext.Provider>
  );
}

export function CoworkerHistoryBridge() {
  const navigate = useNavigate();
  const location = useLocation();
  const navigationType = useNavigationType();
  const first = useRef(true);
  useLayoutEffect(() => {
    bindCoworkerNavigate((to, options) => navigate(to, options));
    return () => bindCoworkerNavigate(null);
  }, [navigate]);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    notifyCoworkerLocation(navigationType === "POP");
  }, [location.key, navigationType]);
  return null;
}

export function AlignRouterWithWindow() {
  const location = useLocation();
  const navigate = useNavigate();
  useLayoutEffect(() => {
    const actual =
      window.location.pathname + window.location.search + window.location.hash;
    const shown = location.pathname + location.search + location.hash;
    if (actual !== shown) navigate(actual, { replace: true });
  }, [location.hash, location.pathname, location.search, navigate]);
  return null;
}

export function AppLink({
  href,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  disabled?: boolean;
}) {
  const owned = useContext(OwnedPathsContext);
  const external =
    typeof window !== "undefined" &&
    (() => {
      try {
        return (
          new URL(href, window.location.origin).origin !==
          window.location.origin
        );
      } catch {
        return true;
      }
    })();
  if (owned && !external && isOwnedAppPath(href, owned)) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
