let captured = false;

export function isProviderCallbackPath(pathname: string) {
  return (
    pathname === "/oauth/google/callback" ||
    pathname === "/oauth/microsoft/callback" ||
    pathname === "/oauth/linkedin/callback"
  );
}

export function providerCallbackCaptured() {
  return captured;
}

export async function captureProviderCallback() {
  if (typeof window === "undefined") return false;
  const pathname = window.location.pathname;
  if (pathname === "/oauth/google/callback") await import("./googleCallback");
  else if (pathname === "/oauth/microsoft/callback") {
    await import("./microsoftCallback");
  } else if (pathname === "/oauth/linkedin/callback") {
    await import("./linkedinCallback");
  } else return false;
  captured = true;
  return true;
}
