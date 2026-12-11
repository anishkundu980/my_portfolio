"use client";

import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function smoothScrollTo(target: string | number) {
  if (typeof window === "undefined") return;

  if (window.__lenis) {
    window.__lenis.scrollTo(target, {
      duration: 1.35,
      offset: target === "#home" || target === 0 ? 0 : -16,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
    return;
  }

  const el = document.querySelector(target);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
