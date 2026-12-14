import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { act, create, type ReactTestRenderer } from "react-test-renderer";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";
import {
  AppLink,
  AppRouteOwner,
  WEB_APP_PATHS,
  WRITING_APP_PATHS,
} from "./appNavigation";
import { isOwnedAppPath } from "./coworkerHistory";
import {
  captureProviderCallback,
  isProviderCallbackPath,
} from "./oauthCallbacks";

test("a web callback is stripped before the router reads it", async () => {
  const location = {
    pathname: "/oauth/google/callback",
    search: "?code=one-time&state=abc",
    hash: "",
    origin: "http://127.0.0.1",
    href: "http://127.0.0.1/oauth/google/callback?code=one-time&state=abc",
  };
  const previous = globalThis.window;
  Object.assign(globalThis, {
    window: {
      location,
      history: {
        replaceState(_state: unknown, _title: string, url: string) {
          const next = new URL(url, location.origin);
          location.pathname = next.pathname;
          location.search = next.search;
          location.hash = next.hash;
          location.href = next.toString();
        },
      },
    },
  });
  try {
    assert.equal(isProviderCallbackPath(location.pathname), true);
    assert.equal(await captureProviderCallback(), true);
    assert.equal(location.pathname, "/");
    assert.equal(location.search, "");
    const { hasPendingGoogleCallback } = await import("./googleCallback");
    assert.equal(hasPendingGoogleCallback(), true);
  } finally {
    Object.assign(globalThis, { window: previous });
  }
});

test("each application owns only its own routes", () => {
  assert.equal(isOwnedAppPath("/coworker?view=projects", WEB_APP_PATHS), true);
  assert.equal(isOwnedAppPath("/workspaces/team", WEB_APP_PATHS), true);
  assert.equal(isOwnedAppPath("/editor", WEB_APP_PATHS), false);
  assert.equal(isOwnedAppPath("/oauth/google/callback", WEB_APP_PATHS), true);
  assert.equal(isOwnedAppPath("/coworker", WRITING_APP_PATHS), false);
  assert.equal(isOwnedAppPath("/writing", WRITING_APP_PATHS), true);
});

function LocationProbe() {
  const location = useLocation();
  return <span>{location.pathname + location.search}</span>;
}

test("an owned link changes history without assigning the document", async () => {
  let renderer: ReactTestRenderer;
  await act(async () => {
    renderer = create(
      <MemoryRouter initialEntries={["/workspaces"]}>
        <AppRouteOwner paths={WEB_APP_PATHS}>
          <AppLink href="/writing">Writing</AppLink>
          <Routes>
            <Route path="*" element={<LocationProbe />} />
          </Routes>
        </AppRouteOwner>
      </MemoryRouter>,
    );
  });
  const link = renderer!.root.findByType("a");
  assert.equal(typeof link.props.onClick, "function");
  await act(async () => {
    link.props.onClick({
      button: 0,
      defaultPrevented: false,
      preventDefault() {
        this.defaultPrevented = true;
      },
      metaKey: false,
      altKey: false,
      ctrlKey: false,
      shiftKey: false,
    });
  });
  assert.equal(renderer!.root.findByType("span").children.join(""), "/writing");
});
