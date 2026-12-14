import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
} from "react";
import type {
  BrowserCommand,
  BrowserFormField,
  BrowserSession,
  CoworkerClient,
} from "@rukh/coworker-client";

import {
  BrowserTakeoverControls,
  type FrameKey,
  type TakeoverReason,
} from "./features/browser/BrowserTakeoverControls";
import { useBrowserTakeoverFrame } from "./features/browser/useBrowserTakeoverFrame";
import { Button } from "@rukh/design-system";
import {
  cwAgentRunClass,
  cwComposeClass,
  cwEmptyClass,
  cwErrorClass,
  cwFieldLabelClass,
  cwFieldsetClass,
  cwFineprintClass,
  cwHistoryItemBtnClass,
  cwHistoryListClass,
  cwInputClass,
  cwLayoutClass,
  cwNoticeClass,
  cwPrimaryBtnClass,
  cwSecondaryBtnClass,
  cwTextBtnClass,
} from "./uiClasses";
const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Browser workspace action failed.";

export default function BrowserWorkspace({
  client,
}: {
  client: CoworkerClient;
}) {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [sessions, setSessions] = useState<BrowserSession[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [loadedSession, setSelected] = useState<BrowserSession | null>(null);
  const selected = loadedSession?.id === selectedId ? loadedSession : null;
  const [commands, setCommands] = useState<BrowserCommand[]>([]);
  const [purpose, setPurpose] = useState<"research" | "form_prepare">(
    "research",
  );
  const [startUrl, setStartUrl] = useState("");
  const [targetUrl, setTargetUrl] = useState("");
  const [fields, setFields] = useState<BrowserFormField[]>([
    { by: "label", field: "", value: "" },
  ]);
  const [takeoverReason, setTakeoverReason] = useState<TakeoverReason>("login");
  const [takeoverBy, setTakeoverBy] = useState<"label" | "name">("label");
  const [takeoverField, setTakeoverField] = useState("");
  const [takeoverValue, setTakeoverValue] = useState("");
  const [takeoverSubmit, setTakeoverSubmit] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const createKey = useRef("");
  const selection = useRef({ id: selectedId, client });
  if (
    selection.current.id !== selectedId ||
    selection.current.client !== client
  ) {
    selection.current = { id: selectedId, client };
  }
  const reportFrameError = useCallback(
    (error: unknown) => setError(errorMessage(error)),
    [],
  );
  const takeoverFrameUrl = useBrowserTakeoverFrame(
    client,
    selected,
    reportFrameError,
  );

  async function load(signal?: AbortSignal) {
    const result = await client.browserSessions(signal);
    if (signal?.aborted) return;
    setEnabled(result.enabled);
    setSessions(result.sessions);
    setSelectedId((current) =>
      current && result.sessions.some((item) => item.id === current)
        ? current
        : (result.sessions[0]?.id ?? ""),
    );
  }

  async function loadSelected(id: string, signal?: AbortSignal) {
    const scope = selection.current;
    if (scope.id !== id || scope.client !== client) return;
    const [session, history] = await Promise.all([
      client.browserSession(id, signal),
      client.browserCommands(id, signal),
    ]);
    if (signal?.aborted || scope !== selection.current || session.id !== id)
      return;
    setSelected(session);
    setCommands(history.commands);
    setTargetUrl(session.last_url || session.start_url);
  }

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal).catch((error) => {
      if (!controller.signal.aborted) setError(errorMessage(error));
    });
    return () => controller.abort();
  }, [client]);

  useEffect(() => {
    if (!selectedId) {
      setSelected(null);
      setCommands([]);
      return;
    }
    const controller = new AbortController();
    loadSelected(selectedId, controller.signal).catch((error) => {
      if (!controller.signal.aborted) setError(errorMessage(error));
    });
    return () => controller.abort();
  }, [client, selectedId]);

  useEffect(() => {
    if (
      !selectedId ||
      !selected ||
      !["queued", "running", "takeover"].includes(selected.state)
    )
      return;
    const controller = new AbortController();
    const timer = window.setInterval(() => {
      void loadSelected(selectedId, controller.signal).catch((error) => {
        if (!controller.signal.aborted) setError(errorMessage(error));
      });
    }, 2000);
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [client, selectedId, selected?.state]);

  async function createSession(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy("create");
    setError("");
    setNotice("");
    if (!createKey.current) createKey.current = crypto.randomUUID();
    try {
      const session = await client.createBrowserSession(
        purpose,
        startUrl,
        createKey.current,
      );
      createKey.current = "";
      setSessions((previous) => [
        session,
        ...previous.filter((item) => item.id !== session.id),
      ]);
      setSelectedId(session.id);
      setSelected(session);
      setTargetUrl(session.start_url);
      setNotice(
        "Supervised browser session prepared. No page action is consequential by itself.",
      );
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy("");
    }
  }

  async function act(
    label: string,
    operation: () => Promise<unknown>,
    message: string,
  ) {
    if (busy) return;
    setBusy(label);
    setError("");
    setNotice("");
    try {
      await operation();
      if (selectedId) await loadSelected(selectedId);
      await load();
      setNotice(message);
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy("");
    }
  }

  async function navigate(event: FormEvent) {
    event.preventDefault();
    if (!selected) return;
    await act(
      "navigate",
      () => client.navigateBrowser(selected.id, targetUrl),
      "Navigation command prepared for the isolated browser worker.",
    );
  }

  async function prepareForm(event: FormEvent) {
    event.preventDefault();
    if (!selected) return;
    const clean = fields.filter((item) => item.field.trim());
    if (!clean.length) {
      setError("Add at least one form field.");
      return;
    }
    await act(
      "form",
      () => client.prepareBrowserForm(selected.id, targetUrl, clean),
      "Form fields prepared without submitting the form.",
    );
  }

  async function startTakeover() {
    if (!selected) return;
    await act(
      "takeover",
      () => client.requestBrowserTakeover(selected.id, takeoverReason),
      "Browser execution paused for supervised user takeover.",
    );
    await act(
      "takeover-frame",
      () => client.requestBrowserTakeoverFrame(selected.id),
      "A read-only visual takeover frame is being prepared.",
    );
  }

  async function refreshTakeoverFrame() {
    if (!selected) return;
    await act(
      "takeover-frame",
      () => client.requestBrowserTakeoverFrame(selected.id),
      "A fresh read-only takeover frame is being prepared.",
    );
  }

  async function interactTakeoverClick(event: MouseEvent<HTMLButtonElement>) {
    if (
      !selected ||
      busy ||
      !takeoverFrameUrl ||
      !selected.execution.takeover_frame_available ||
      selected.execution.takeover_frame_version < 1
    )
      return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(
      0,
      Math.min(1, (event.clientX - rect.left) / rect.width),
    );
    const y = Math.max(
      0,
      Math.min(1, (event.clientY - rect.top) / rect.height),
    );
    await act(
      "takeover-interaction",
      () =>
        client.interactBrowserTakeover(selected.id, {
          frame_version: selected.execution.takeover_frame_version,
          kind: "click",
          x,
          y,
        }),
      "Human-only click queued against this exact visual frame. A fresh frame will replace it after the worker verifies the page is unchanged.",
    );
  }

  async function interactTakeoverKey(key: FrameKey) {
    if (
      !selected ||
      busy ||
      !takeoverFrameUrl ||
      !selected.execution.takeover_frame_available ||
      selected.execution.takeover_frame_version < 1
    )
      return;
    await act(
      "takeover-interaction",
      () =>
        client.interactBrowserTakeover(selected.id, {
          frame_version: selected.execution.takeover_frame_version,
          kind: "key",
          key,
        }),
      `Human-only ${key} key queued against this exact visual frame. A fresh frame will replace it after verification.`,
    );
  }

  async function submitTakeoverInput(event: FormEvent) {
    event.preventDefault();
    if (!selected || !takeoverField.trim() || !takeoverValue) return;
    if (busy) return;
    setBusy("takeover-input");
    setError("");
    setNotice("");
    try {
      await client.prepareBrowserTakeoverInput(selected.id, {
        by: takeoverBy,
        field: takeoverField.trim(),
        value: takeoverValue,
        submit: takeoverSubmit,
      });
      setTakeoverValue("");
      await loadSelected(selected.id);
      await load();
      setNotice(
        "Sensitive input was sealed for the isolated browser worker and is not stored in command history.",
      );
    } catch (error) {
      setError(errorMessage(error));
    } finally {
      setBusy("");
    }
  }

  function updateField(index: number, patch: Partial<BrowserFormField>) {
    setFields((previous) =>
      previous.map((field, current) =>
        current === index ? { ...field, ...patch } : field,
      ),
    );
  }

  return (
    <section
      className="cw-service-workspace gap-5 grid"
      aria-label="Supervised browser"
    >
      <div className="cw-card-title gap-3 flex items-start">
        <span className="cw-step-number size-7 font-bold inline-flex shrink-0 items-center justify-center rounded-lg bg-primary-soft font-mono text-[11px] text-primary">
          07
        </span>
        <div>
          <h2 className="m-0 font-semibold text-[18px] text-foreground">
            Supervised browser
          </h2>
          <p className="m-0 mt-0.5 text-[13px] text-muted-foreground">
            Navigate and prepare ordinary form fields inside the isolated
            browser boundary.
          </p>
        </div>
      </div>
      {error && (
        <p className={cwErrorClass} role="alert">
          {error}
        </p>
      )}
      {notice && (
        <p className={cwNoticeClass} role="status">
          {notice}
        </p>
      )}
      {enabled === false ? (
        <div className={`${cwAgentRunClass} gap-2 grid`}>
          <strong>Browser capability is disabled.</strong>
          <p className={cwFineprintClass}>
            The production-safe default remains off until controlled browser
            staging and recovery evidence are complete.
          </p>
        </div>
      ) : (
        <div className={cwLayoutClass}>
          <section className={`${cwComposeClass} gap-4 grid`}>
            <form className="gap-4 grid" onSubmit={createSession}>
              <label className={cwFieldLabelClass}>
                Purpose
                <select
                  className={cwInputClass}
                  value={purpose}
                  onChange={(event) => {
                    setPurpose(
                      event.target.value as "research" | "form_prepare",
                    );
                    createKey.current = "";
                  }}
                >
                  <option value="research">Research / navigation</option>
                  <option value="form_prepare">Form preparation</option>
                </select>
              </label>
              <label className={cwFieldLabelClass}>
                Start URL
                <input
                  className={cwInputClass}
                  type="url"
                  required
                  value={startUrl}
                  onChange={(event) => {
                    setStartUrl(event.target.value);
                    createKey.current = "";
                  }}
                />
              </label>
              <Button
                className={cwPrimaryBtnClass}
                type="submit"
                disabled={Boolean(busy)}
              >
                {busy === "create" ? "Preparing…" : "Start supervised session"}
                <span aria-hidden="true">↗</span>
              </Button>
              <p className={cwFineprintClass}>
                Only clean HTTPS targets are accepted. Internal addresses,
                direct IPs, arbitrary scripts, downloads, popups and new windows
                remain blocked.
              </p>
            </form>

            {selected && (
              <div
                className={`${cwAgentRunClass} gap-2.5 p-4 grid bg-surface-raised shadow-none`}
              >
                <strong className="text-[13px] text-foreground">
                  Selected session
                </strong>
                <div className="cw-agent-meta gap-x-3.5 gap-y-1 flex flex-wrap text-[11px] text-muted-foreground">
                  <span>{selected.state}</span>
                  <span>{selected.purpose}</span>
                  <span>
                    expires {new Date(selected.expires_at).toLocaleTimeString()}
                  </span>
                  <span>
                    {selected.execution.authenticated_state_available
                      ? "session continuity protected"
                      : "no authenticated state saved"}
                  </span>
                  {selected.takeover_required && (
                    <span>
                      {selected.execution.takeover_live_context_available
                        ? "live takeover context protected"
                        : "live takeover context unavailable"}
                    </span>
                  )}
                </div>
                <p className="m-0 text-[13px] text-foreground">
                  <bdi>
                    {selected.last_title ||
                      selected.last_url ||
                      selected.start_url}
                  </bdi>
                </p>
                <p className={cwFineprintClass}>
                  Browser cookies and local storage are kept server-side in
                  encrypted, owner-bound session state. They are never shown in
                  this workspace and are destroyed when the session is cancelled
                  or expires.
                </p>
                <p className={cwFineprintClass}>
                  Website text, titles and takeover images are untrusted page
                  data. They are not planner instructions, cannot grant
                  permission, and are not exposed to DeepSeek by this browser
                  workspace.
                </p>
                <BrowserTakeoverControls
                  selected={selected}
                  takeoverFrameUrl={takeoverFrameUrl}
                  takeoverReason={takeoverReason}
                  setTakeoverReason={setTakeoverReason}
                  busy={busy}
                  startTakeover={startTakeover}
                  refreshTakeoverFrame={refreshTakeoverFrame}
                  interactTakeoverClick={interactTakeoverClick}
                  interactTakeoverKey={interactTakeoverKey}
                  submitTakeoverInput={submitTakeoverInput}
                  resume={() =>
                    void act(
                      "resume",
                      () => client.resumeBrowser(selected.id),
                      "Session resumed without sending sensitive input.",
                    )
                  }
                  cancel={() =>
                    void act(
                      "cancel",
                      () => client.cancelBrowser(selected.id),
                      "Browser session cancelled.",
                    )
                  }
                  fields={{
                    takeoverBy,
                    setTakeoverBy,
                    takeoverField,
                    setTakeoverField,
                    takeoverValue,
                    setTakeoverValue,
                    takeoverSubmit,
                    setTakeoverSubmit,
                  }}
                />
              </div>
            )}

            {selected &&
              ![
                "cancelled",
                "completed",
                "expired",
                "failed",
                "takeover",
              ].includes(selected.state) && (
                <form
                  className="gap-3 pt-4 grid border-t border-border"
                  onSubmit={navigate}
                >
                  <label className={cwFieldLabelClass}>
                    Navigate within approved origin
                    <input
                      className={cwInputClass}
                      type="url"
                      required
                      value={targetUrl}
                      onChange={(event) => setTargetUrl(event.target.value)}
                    />
                  </label>
                  <Button
                    className={cwSecondaryBtnClass}
                    type="submit"
                    disabled={Boolean(busy)}
                  >
                    Prepare navigation
                  </Button>
                </form>
              )}

            {selected?.purpose === "form_prepare" &&
              ![
                "cancelled",
                "completed",
                "expired",
                "failed",
                "takeover",
              ].includes(selected.state) && (
                <form
                  className="gap-3 pt-4 grid border-t border-border"
                  onSubmit={prepareForm}
                >
                  <h3 className="m-0 font-semibold text-[14px] text-foreground">
                    Prepare fields
                  </h3>
                  <p className={cwFineprintClass}>
                    This fills ordinary text fields only. Passwords, OTPs,
                    payment fields and form submission require a separate
                    supervised/approval path.
                  </p>
                  {fields.map((field, index) => (
                    <fieldset className={cwFieldsetClass} key={index}>
                      <legend className="px-1 font-semibold text-foreground">
                        Field {index + 1}
                      </legend>
                      <label className={cwFieldLabelClass}>
                        Find by
                        <select
                          className={cwInputClass}
                          value={field.by}
                          onChange={(event) =>
                            updateField(index, {
                              by: event.target.value as "label" | "name",
                            })
                          }
                        >
                          <option value="label">Exact label</option>
                          <option value="name">Exact name attribute</option>
                        </select>
                      </label>
                      <label className={cwFieldLabelClass}>
                        Field identifier
                        <input
                          className={cwInputClass}
                          maxLength={160}
                          value={field.field}
                          onChange={(event) =>
                            updateField(index, { field: event.target.value })
                          }
                        />
                      </label>
                      <label className={cwFieldLabelClass}>
                        Value
                        <input
                          className={cwInputClass}
                          maxLength={1000}
                          value={field.value}
                          onChange={(event) =>
                            updateField(index, { value: event.target.value })
                          }
                        />
                      </label>
                      {fields.length > 1 && (
                        <Button
                          type="button"
                          className={cwTextBtnClass}
                          onClick={() =>
                            setFields((previous) =>
                              previous.filter(
                                (_, current) => current !== index,
                              ),
                            )
                          }
                        >
                          Remove field
                        </Button>
                      )}
                    </fieldset>
                  ))}
                  {fields.length < 10 && (
                    <Button
                      type="button"
                      className={cwTextBtnClass}
                      onClick={() =>
                        setFields((previous) => [
                          ...previous,
                          { by: "label", field: "", value: "" },
                        ])
                      }
                    >
                      Add field
                    </Button>
                  )}
                  <Button
                    className={cwSecondaryBtnClass}
                    type="submit"
                    disabled={Boolean(busy)}
                  >
                    Prepare form fields
                  </Button>
                </form>
              )}
          </section>

          <div className="cw-output-column min-w-0 gap-4 grid">
            <div className="cw-history-title gap-3 flex items-center justify-between">
              <h2 className="m-0 font-semibold text-[14px] text-foreground">
                Browser sessions
              </h2>
              <Button
                className={cwTextBtnClass}
                type="button"
                disabled={Boolean(busy)}
                onClick={() =>
                  void load().catch((error) => setError(errorMessage(error)))
                }
              >
                Refresh
              </Button>
            </div>
            {sessions.length === 0 ? (
              <section className={cwEmptyClass}>
                <h2 className="m-0 font-semibold text-[18px] text-foreground">
                  No browser session yet.
                </h2>
                <p className="m-0 mt-1.5 text-[13px] text-muted-foreground">
                  Create a supervised session to navigate or prepare a form.
                </p>
              </section>
            ) : (
              <div className="cw-history">
                <ul className={cwHistoryListClass}>
                  {sessions.map((item) => (
                    <li
                      className="border-b border-border last:border-b-0"
                      key={item.id}
                    >
                      <Button
                        className={cwHistoryItemBtnClass}
                        type="button"
                        aria-pressed={selectedId === item.id}
                        onClick={() => setSelectedId(item.id)}
                      >
                        <div className="min-w-0 gap-0.5 grid">
                          <strong className="truncate text-[13px] text-foreground">
                            {item.last_title || item.start_url}
                          </strong>
                          <small className="text-[11px] text-muted-foreground">
                            {item.purpose} · {item.state} ·{" "}
                            {new Date(item.created_at).toLocaleString()}
                          </small>
                        </div>
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selected && (
              <>
                <div className="cw-history-title gap-3 flex items-center justify-between">
                  <h2 className="m-0 font-semibold text-[14px] text-foreground">
                    Verified command history
                  </h2>
                </div>
                {commands.length === 0 ? (
                  <p className={cwFineprintClass}>
                    No commands recorded for this session.
                  </p>
                ) : (
                  <div className="cw-history">
                    <ul className={cwHistoryListClass}>
                      {commands.map((command) => (
                        <li
                          className="p-3 border-b border-border last:border-b-0"
                          key={command.id}
                        >
                          <div className="cw-agent-run gap-1.5 grid">
                            <strong className="text-[13px] text-foreground">
                              #{command.sequence} {command.kind}
                            </strong>
                            <div className="cw-agent-meta gap-x-3.5 gap-y-1 flex flex-wrap text-[11px] text-muted-foreground">
                              <span>{command.state}</span>
                              <span>attempts {command.attempts}</span>
                              {command.error_code && (
                                <span>{command.error_code}</span>
                              )}
                            </div>
                            <p className="m-0 text-[12px] text-foreground">
                              <bdi>
                                {command.result.title ||
                                  command.result.final_url ||
                                  command.target_url ||
                                  "No visible result yet"}
                              </bdi>
                            </p>
                            {command.result.prepared_fields?.length ? (
                              <p className={cwFineprintClass}>
                                Prepared fields:{" "}
                                {command.result.prepared_fields.join(", ")}
                              </p>
                            ) : null}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
