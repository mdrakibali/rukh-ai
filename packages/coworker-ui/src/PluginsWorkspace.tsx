import { useEffect, useRef, useState, type ReactNode } from "react";
import type { CoworkerClient } from "@rukh/coworker-client";
import { type ConnectedAccount } from "@rukh/coworker-client";
import NavigationIcon from "./WorkspaceNavigationIcon";
import { hasPendingGoogleCallback } from "./googleCallback";
import { hasPendingMicrosoftCallback } from "./microsoftCallback";
import { hasPendingLinkedInCallback } from "./linkedinCallback";
import { Button } from "@rukh/design-system";
import {
  cwDesignedPageClass,
  cwErrorClass,
  cwPageHeadingClass,
  cwProjectCardClass,
  cwTextBtnClass,
} from "./uiClasses";
const catalog = [
  {
    name: "Google Drive",
    provider: "google",
    capability: "drive",
    icon: "folder",
    description: "Find and work with your documents.",
    supported: true,
    featured: true,
  },
  {
    name: "GitHub",
    provider: "github",
    capability: "code",
    icon: "terminal",
    description: "Bring repositories into your work.",
    supported: false,
    featured: true,
  },
  {
    name: "Google Calendar",
    provider: "google",
    capability: "calendar",
    icon: "calendar",
    description: "Make room for what matters.",
    supported: true,
    featured: true,
  },
  {
    name: "Gmail",
    provider: "google",
    capability: "email",
    icon: "file-text",
    description: "Draft and review your messages.",
    supported: true,
    featured: true,
  },
  {
    name: "Notion",
    provider: "notion",
    capability: "knowledge",
    icon: "file-text",
    description: "Keep knowledge close to the work.",
    supported: false,
    featured: true,
  },
  {
    name: "Slack",
    provider: "slack",
    capability: "messaging",
    icon: "chat",
    description: "Turn team updates into next steps.",
    supported: false,
    featured: true,
  },
  {
    name: "Microsoft 365",
    provider: "microsoft",
    capability: "email",
    icon: "grid",
    description: "Connect supported Outlook and calendar actions.",
    supported: true,
    featured: false,
  },
  {
    name: "LinkedIn",
    provider: "linkedin",
    capability: "social",
    icon: "globe",
    description: "Prepare posts for explicit approval.",
    supported: true,
    featured: false,
  },
];
export default function PluginsWorkspace({
  client,
  children,
  openForReview = false,
}: {
  client: CoworkerClient;
  openForReview?: boolean;
  children: (
    onConnectionsChanged: (value: ConnectedAccount[]) => void,
  ) => ReactNode;
}) {
  const [connections, setConnections] = useState<ConnectedAccount[]>([]);
  const [enabled, setEnabled] = useState(false);
  const [socialEnabled, setSocialEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("");
  const management = useRef<HTMLDetailsElement>(null);
  const [showManagementOnMount] = useState(
    () =>
      openForReview ||
      hasPendingGoogleCallback() ||
      hasPendingMicrosoftCallback() ||
      hasPendingLinkedInCallback(),
  );
  useEffect(() => {
    // Full-page OAuth returns and explicit action reviews must expose their
    // controls; ordinary Plugins visits remain collapsed by default. Set the
    // native disclosure once so the user can still close it manually.
    if (showManagementOnMount && management.current)
      management.current.open = true;
  }, [showManagementOnMount]);
  useEffect(() => {
    const controller = new AbortController();
    client
      .connections(controller.signal)
      .then((value) => {
        if (!controller.signal.aborted) {
          setConnections(value.connections);
          setEnabled(value.enabled);
          setSocialEnabled(value.social_publishing_enabled);
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setError(
            error instanceof Error
              ? error.message
              : "Connections could not be loaded.",
          );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [client]);
  return (
    <section className={cwDesignedPageClass} aria-label="Plugins">
      <header className={cwPageHeadingClass}>
        <div>
          <h1 className="m-0 mb-3 font-semibold text-[28px] tracking-[-0.5px] max-[900px]:text-[25px]">
            Plugins
          </h1>
          <p className="m-0 max-w-[630px] text-[14px] leading-[1.7] whitespace-pre-wrap text-muted-foreground">
            Connect the tools you already use. You stay in control.
          </p>
        </div>
      </header>
      {error && (
        <p className={cwErrorClass} role="alert">
          {error}
        </p>
      )}
      <label className="mb-6 gap-3 px-3.5 py-2.5 flex max-w-[360px] items-center rounded-[10px] border border-border bg-card [&_svg]:size-[18px] [&_svg]:text-muted-foreground">
        <NavigationIcon name="search" />
        <input
          className="min-w-0 p-0 w-full border-0 bg-transparent text-[14px] text-foreground placeholder:text-muted-foreground focus-visible:outline-none max-[900px]:text-[16px]"
          type="search"
          aria-label="Search plugins"
          placeholder="Search plugins…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>
      {loading && <p role="status">Loading connections…</p>}
      {(() => {
        const filtered = catalog.filter((item) =>
          item.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()),
        );
        const primary = search
          ? filtered
          : filtered.filter((item) => item.featured);
        const additional = search
          ? []
          : filtered.filter((item) => !item.featured);
        const card = (item: (typeof catalog)[number]) => {
          const connected = connections.some(
            (value) =>
              value.provider === item.provider &&
              value.capability === item.capability &&
              value.active,
          );
          const available =
            item.supported &&
            enabled &&
            (item.provider !== "microsoft" ||
              import.meta.env.VITE_MICROSOFT_ACTIONS_ENABLED === "true") &&
            (item.provider !== "linkedin" || socialEnabled);
          const status = !item.supported
            ? "Coming soon"
            : loading
              ? "Checking…"
              : error
                ? "Status unavailable"
                : connected
                  ? "Connected"
                  : available
                    ? "Not connected"
                    : "Unavailable in this workspace";
          return (
            <Button
              type="button"
              key={item.name}
              className={`${cwProjectCardClass} p-[22px]`}
              onClick={() => setSelected(item.name)}
            >
              <span className="[&_svg]:size-5 mb-[15px] grid size-[34px] place-items-center rounded-[9px] bg-muted text-primary">
                <NavigationIcon name={item.icon} />
              </span>
              <strong className="text-[16px] text-foreground">
                {item.name}
              </strong>
              <p className="my-2 text-[13px] leading-[1.6] break-words whitespace-pre-wrap text-muted-foreground">
                {item.description}
              </p>
              <small className="mt-auto text-[11px] text-muted-foreground">
                {status}
              </small>
            </Button>
          );
        };
        return (
          <>
            <div className="grid grid-cols-3 gap-[18px] max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
              {primary.map(card)}
            </div>
            {additional.length > 0 && (
              <details className="pt-4 mt-[26px] border-t border-border">
                <summary className="py-2 font-semibold w-fit cursor-pointer text-[12px] text-muted-foreground">
                  More integrations
                </summary>
                <div className="mt-4 grid grid-cols-3 gap-[18px] max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
                  {additional.map(card)}
                </div>
              </details>
            )}
          </>
        );
      })()}
      {selected && (
        <section className="p-5 mt-[22px] rounded-[14px] border border-border bg-card">
          <h2 className="m-0 mb-5 font-semibold text-[18px] text-foreground">
            {selected}
          </h2>
          <p className="max-w-[680px] text-[13px] leading-[1.65] text-muted-foreground">
            {catalog.find((item) => item.name === selected)?.supported
              ? "Use the connection controls below to review permissions and connect or disconnect your account. A connection alone does not approve external actions."
              : "This connector is shown in the approved design but is not currently enabled by a provider integration. No account access is granted."}
          </p>
          <Button
            className={cwTextBtnClass}
            type="button"
            onClick={() => setSelected("")}
          >
            Close details
          </Button>
        </section>
      )}
      <details
        ref={management}
        className="rukh-plugin-management py-4 [&[open]>summary]:mb-4 mt-[26px] rounded-xl border border-border bg-card px-[18px]"
      >
        <summary className="font-semibold cursor-pointer text-[13px] text-foreground">
          Connections, permissions &amp; approvals
        </summary>
        {children(setConnections)}
      </details>
    </section>
  );
}
