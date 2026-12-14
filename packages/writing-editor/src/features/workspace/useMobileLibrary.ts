import { useEffect, useRef, useState } from "react";

export function useMobileLibrary() {
  const [mobileLibraryOpen, setMobileLibraryOpen] = useState(false);
  const mobileLibraryTriggerRef = useRef<HTMLButtonElement | null>(null);
  const mobileLibraryCloseRef = useRef<HTMLButtonElement | null>(null);
  const mobileLibraryPanelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (
      !mobileLibraryOpen ||
      typeof window === "undefined" ||
      typeof document === "undefined"
    )
      return;
    const panel = mobileLibraryPanelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = () =>
      panel?.querySelectorAll<HTMLElement>(
        "a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex='-1'])",
      ) ?? [];
    const frame = window.requestAnimationFrame(() => {
      (mobileLibraryCloseRef.current ?? focusable()[0])?.focus();
    });
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileLibraryOpen(false);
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
        mobileLibraryTriggerRef.current?.focus(),
      );
    };
  }, [mobileLibraryOpen]);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    )
      return;
    const media = window.matchMedia("(min-width: 901px)");
    const closeOnDesktop = () => {
      if (media.matches) setMobileLibraryOpen(false);
    };
    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", closeOnDesktop);
      return () => media.removeEventListener("change", closeOnDesktop);
    }
    media.addListener?.(closeOnDesktop);
    return () => media.removeListener?.(closeOnDesktop);
  }, []);

  return {
    mobileLibraryOpen,
    setMobileLibraryOpen,
    mobileLibraryTriggerRef,
    mobileLibraryCloseRef,
    mobileLibraryPanelRef,
  };
}
