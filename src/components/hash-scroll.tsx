"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";

function scrollToHash() {
  const hash = window.location.hash;
  if (!hash) {
    return;
  }

  document.querySelector(hash)?.scrollIntoView();
}

export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("js");
  }, []);

  useEffect(() => {
    scrollToHash();
  }, [pathname]);

  useEffect(() => {
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  return null;
}
