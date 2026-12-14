import { useEffect, useRef, useState } from "react";

export function useConversationPanels() {
  const [mobilePanel, setMobilePanel] = useState<
    "conversations" | "context" | null
  >(null);
  const [contextOpen, setContextOpen] = useState(false);
  const mobilePanelTriggerRef = useRef<HTMLButtonElement | null>(null);
  const mobilePanelCloseRef = useRef<HTMLButtonElement | null>(null);
  const conversationPanelRef = useRef<HTMLElement | null>(null);
  const contextPanelRef = useRef<HTMLElement | null>(null);

  function openMobilePanel(
    panel: "conversations" | "context",
    trigger: HTMLButtonElement,
  ) {
    mobilePanelTriggerRef.current = trigger;
    setMobilePanel(panel);
  }

  function closeMobilePanel() {
    setMobilePanel(null);
  }

  function toggleContext(event: { currentTarget: HTMLButtonElement }) {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 900px)").matches
    ) {
      openMobilePanel("context", event.currentTarget);
    } else {
      setContextOpen((value) => !value);
    }
  }

  useEffect(() => {
    if (
      !mobilePanel ||
      typeof window === "undefined" ||
      typeof document === "undefined"
    )
      return;
    const panel =
      mobilePanel === "conversations"
        ? conversationPanelRef.current
        : contextPanelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = () =>
      panel?.querySelectorAll<HTMLElement>(
        "a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex='-1'])",
      ) ?? [];
    const frame = window.requestAnimationFrame(() => {
      (mobilePanelCloseRef.current ?? focusable()[0])?.focus();
    });
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobilePanel(null);
        return;
      }
      if (event.key !== "Tab") return;
      const items = Array.from(focusable());
      if (!items.length) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.requestAnimationFrame(() =>
        mobilePanelTriggerRef.current?.focus(),
      );
    };
  }, [mobilePanel]);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    )
      return;
    const media = window.matchMedia("(min-width: 901px)");
    const closeOnDesktop = () => {
      if (media.matches) {
        setMobilePanel(null);
        setContextOpen(false);
      }
    };
    closeOnDesktop();
    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", closeOnDesktop);
      return () => media.removeEventListener("change", closeOnDesktop);
    }
    media.addListener?.(closeOnDesktop);
    return () => media.removeListener?.(closeOnDesktop);
  }, []);
  return {
    mobilePanel,
    contextOpen,
    mobilePanelCloseRef,
    conversationPanelRef,
    contextPanelRef,
    openMobilePanel,
    closeMobilePanel,
    toggleContext,
  };
}
