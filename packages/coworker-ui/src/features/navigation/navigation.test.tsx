import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { Button } from "@rukh/design-system";
import { act, create, type ReactTestRenderer } from "react-test-renderer";
import {
  MemoryRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router";
import {
  AppLink,
  AppRouteOwner,
  COWORKER_APP_PATHS,
  WEB_APP_PATHS,
  WRITING_APP_PATHS,
} from "../../appNavigation";
import {
  bindCoworkerNavigate,
  isOwnedAppPath,
  publishCoworkerLocation,
} from "../../coworkerHistory";
import {
  getInitialConversationId,
  getInitialCoworkerView,
} from "../../navigation.mjs";
import { WorkspaceNavLink } from "./components/WorkspaceNavLink";
import WorkspaceNavigation from "./components/WorkspaceNavigation";
import {
  activeWorkspaceView,
  isModifiedNavigationClick,
  navigationHref,
} from "./utils/navigation-match";

test("query views stay distinct on the shared coworker pathname", () => {
  assert.equal(activeWorkspaceView("/coworker", ""), "conversations");
  assert.equal(activeWorkspaceView("/coworker", "?view=projects"), "projects");
  assert.equal(activeWorkspaceView("/coworker", "?view=agent"), "agent");
  assert.equal(activeWorkspaceView("/coworker", "?view=goals"), "goals");
  assert.equal(
    activeWorkspaceView("/coworker", "?view=automations"),
    "automations",
  );
  assert.equal(activeWorkspaceView("/coworker", "?view=actions"), "actions");
  assert.equal(activeWorkspaceView("/coworker", "?view=files"), "drafts");
  assert.equal(activeWorkspaceView("/coworker", "?view=approvals"), "actions");
  assert.equal(activeWorkspaceView("/coworker", "?view=home"), "conversations");
  assert.equal(
    activeWorkspaceView("/coworker", "?view=unknown"),
    "conversations",
  );
  assert.equal(activeWorkspaceView("/fly", "?view=projects"), "sandbox");
  assert.equal(activeWorkspaceView("/writing", ""), "writing");
  assert.equal(getInitialCoworkerView("?view=fly"), "sandbox");
});

test("conversation deep links keep the UUID check", () => {
  const id = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa";
  assert.equal(
    getInitialConversationId(`?conversation=${id}&view=projects`),
    id,
  );
  assert.equal(getInitialConversationId("?conversation=not-a-uuid"), null);
});

test("view hrefs do not copy unrelated query parameters", () => {
  assert.equal(navigationHref("projects"), "/coworker?view=projects");
  assert.equal(navigationHref("conversations"), "/coworker");
  assert.equal(navigationHref("sandbox"), "/fly");
  assert.equal(
    navigationHref("writing", "/writing?conversation=1"),
    "/writing?conversation=1",
  );
});

test("route ownership stays with the mounted application", () => {
  assert.equal(isOwnedAppPath("/coworker?view=goals", WEB_APP_PATHS), true);
  assert.equal(isOwnedAppPath("/writing", WRITING_APP_PATHS), true);
  assert.equal(isOwnedAppPath("/coworker", WRITING_APP_PATHS), false);
  assert.equal(isOwnedAppPath("/writing", COWORKER_APP_PATHS), false);
  assert.equal(isOwnedAppPath("/workspaces", WRITING_APP_PATHS), false);
});

test("more tools stays open when its destination is current", async () => {
  let renderer: ReactTestRenderer;
  await act(async () => {
    renderer = create(
      <WorkspaceNavigation active="agent" onNavigate={() => {}} />,
    );
  });
  const more = renderer!.root
    .findAllByType("details")
    .find((group) =>
      group
        .findAllByType("span")
        .some((span) => span.children.includes("More tools")),
    );
  assert.equal(more?.props.open, true);
  const agent = more!
    .findAllByType("a")
    .find((link) => link.children.includes("Agent activity"));
  assert.equal(agent?.props["aria-current"], "page");
});

test("a plain view activation is delegated once", async () => {
  let activations = 0;
  let renderer: ReactTestRenderer;
  await act(async () => {
    renderer = create(
      <MemoryRouter initialEntries={["/coworker"]}>
        <AppRouteOwner paths={WEB_APP_PATHS}>
          <WorkspaceNavLink
            href="/coworker?view=projects"
            label="Projects"
            active={false}
            onActivate={() => {
              activations += 1;
            }}
          />
        </AppRouteOwner>
      </MemoryRouter>,
    );
  });
  const link = renderer!.root.findByType("a");
  assert.equal(link.props["aria-current"], undefined);
  const event = {
    button: 0,
    defaultPrevented: false,
    preventDefault() {
      this.defaultPrevented = true;
    },
    metaKey: false,
    altKey: false,
    ctrlKey: false,
    shiftKey: false,
  };
  await act(async () => {
    link.props.onClick(event);
  });
  assert.equal(event.defaultPrevented, true);
  assert.equal(activations, 1);
  assert.equal(
    isModifiedNavigationClick({ ...event, metaKey: true, preventDefault() {} }),
    true,
  );
});

test("the active query destination exposes the current page", async () => {
  let renderer: ReactTestRenderer;
  await act(async () => {
    renderer = create(
      <MemoryRouter initialEntries={["/coworker?view=projects"]}>
        <AppRouteOwner paths={WEB_APP_PATHS}>
          <WorkspaceNavLink href="/coworker" label="Coworker" active={false} />
          <WorkspaceNavLink
            href="/coworker?view=projects"
            label="Projects"
            active
          />
        </AppRouteOwner>
      </MemoryRouter>,
    );
  });
  const links = renderer!.root.findAllByType("a");
  assert.equal(links[0].props["aria-current"], undefined);
  assert.equal(links[1].props["aria-current"], "page");
  assert.match(String(links[1].props.className), /is-active/);
});

test("an owned link stays inside the router and an unowned link does not", async () => {
  let renderer: ReactTestRenderer;
  await act(async () => {
    renderer = create(
      <MemoryRouter initialEntries={["/writing"]}>
        <AppRouteOwner paths={WRITING_APP_PATHS}>
          <AppLink href="/writing">Writing</AppLink>
          <AppLink href="/coworker">Coworker</AppLink>
        </AppRouteOwner>
      </MemoryRouter>,
    );
  });
  const [writing, coworker] = renderer!.root.findAllByType("a");
  assert.equal(typeof writing.props.onClick, "function");
  assert.equal(coworker.props.onClick, undefined);
});

function HistoryHarness() {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <>
      <Button type="button" onClick={() => navigate("/coworker?view=projects")}>
        Projects
      </Button>
      <Button type="button" onClick={() => navigate(-1)}>
        Back
      </Button>
      <Routes>
        <Route
          path="*"
          element={<span>{location.pathname + location.search}</span>}
        />
      </Routes>
    </>
  );
}

test("router history returns to the previous coworker view", async () => {
  let renderer: ReactTestRenderer;
  await act(async () => {
    renderer = create(
      <MemoryRouter initialEntries={["/coworker"]}>
        <HistoryHarness />
      </MemoryRouter>,
    );
  });
  const buttons = renderer!.root.findAllByType("button");
  await act(async () => {
    buttons[0].props.onClick();
  });
  assert.equal(
    renderer!.root.findByType("span").children.join(""),
    "/coworker?view=projects",
  );
  await act(async () => {
    buttons[1].props.onClick();
  });
  assert.equal(
    renderer!.root.findByType("span").children.join(""),
    "/coworker",
  );
});

test("a bound router records each publish once", () => {
  const calls: string[] = [];
  bindCoworkerNavigate((to) => {
    calls.push(to);
  });
  try {
    publishCoworkerLocation("/coworker?view=goals");
    publishCoworkerLocation("/fly", true);
    assert.deepEqual(calls, ["/coworker?view=goals", "/fly"]);
  } finally {
    bindCoworkerNavigate(null);
  }
});
