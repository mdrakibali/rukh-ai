import { useEffect, useState } from "react";

export function useMobileLibrary() {
  const [mobileLibraryOpen, setMobileLibraryOpen] = useState(false);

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
  };
}
