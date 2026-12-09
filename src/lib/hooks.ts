"use client";

import { useState, useEffect, useRef, useCallback, type RefObject } from "react";

// ===== useScrollspy =====
// Tracks which section is currently in the viewport

export function useScrollspy(
  sectionIds: string[],
  options: { offset?: number; rootMargin?: string } = {}
): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const { offset = 100 } = options;

    const handleScroll = () => {
      let currentId: string | null = null;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= offset && rect.bottom > offset) {
            currentId = id;
          }
        }
      }

      // If no section is active, check if we're at the top
      if (!currentId && window.scrollY < offset) {
        currentId = sectionIds[0] ?? null;
      }

      // If we're at the bottom of the page, activate the last section
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 50
      ) {
        currentId = sectionIds[sectionIds.length - 1] ?? null;
      }

      setActiveId(currentId);
    };

    handleScroll(); // initial check
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionIds, options]);

  return activeId;
}

// ===== useMediaQuery =====
// Returns true when the given media query matches

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);
    const updateMatch = () => setMatches(mediaQueryList.matches);

    updateMatch();
    mediaQueryList.addEventListener("change", updateMatch);
    return () => mediaQueryList.removeEventListener("change", updateMatch);
  }, [query]);

  return matches;
}

// ===== useInView =====
// Tracks whether a DOM element is in the viewport using IntersectionObserver

interface UseInViewOptions {
  threshold?: number | number[];
  rootMargin?: string;
  triggerOnce?: boolean;
}

interface UseInViewReturn {
  ref: RefObject<HTMLElement | null>;
  inView: boolean;
}

export function useInView(options: UseInViewOptions = {}): UseInViewReturn {
  const { threshold = 0.1, rootMargin = "0px", triggerOnce = false } = options;
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const hasTriggered = useRef(false);

  const callbackRef = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (!entry) return;

      if (triggerOnce) {
        if (entry.isIntersecting && !hasTriggered.current) {
          setInView(true);
          hasTriggered.current = true;
        }
      } else {
        setInView(entry.isIntersecting);
      }
    },
    [triggerOnce]
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(callbackRef, {
      threshold,
      rootMargin,
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [callbackRef, threshold, rootMargin]);

  return { ref, inView };
}
