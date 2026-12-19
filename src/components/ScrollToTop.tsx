import { useEffect, useLayoutEffect as useClientLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const useLayoutEffect = typeof window === "undefined" ? useEffect : useClientLayoutEffect;

const HEADER_OFFSET = 80;
const STORE_KEY = "scroll-positions";

const positions: Record<string, number> = (() => {
  try {
    return JSON.parse(sessionStorage.getItem(STORE_KEY) || "{}");
  } catch {
    return {};
  }
})();

function sectionTop(id: string): number | null {
  const el = document.getElementById(id);
  if (!el) return null;
  const anchor = el.querySelector<HTMLElement>("[data-scroll-center]");
  if (!anchor) return el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET + 1;
  const r = anchor.getBoundingClientRect();
  const free = window.innerHeight - HEADER_OFFSET;
  const offset = r.height < free ? HEADER_OFFSET + (free - r.height) / 2 : HEADER_OFFSET + 12;
  return r.top + window.scrollY - offset;
}

/** Sections can mark a child with `data-scroll-center`; jumps then centre that block in the viewport. */
export function scrollToSection(id: string, behavior: ScrollBehavior = "smooth"): boolean {
  const top = sectionTop(id);
  if (top === null) return false;
  window.scrollTo({ top: Math.max(0, top), behavior });
  return true;
}

/** Where the reader is, in terms both languages share: the Nth heading/section and its distance from the viewport top. */
export type ReadingAnchor = { index: number; offset: number };

const ANCHOR_SELECTOR = "#root section, #root h1, #root h2, #root h3";

export function captureAnchor(): ReadingAnchor | null {
  if (window.scrollY < 4) return null;
  const nodes = document.querySelectorAll<HTMLElement>(ANCHOR_SELECTOR);
  for (let i = 0; i < nodes.length; i++) {
    const r = nodes[i].getBoundingClientRect();
    if (r.height > 0 && r.top >= HEADER_OFFSET - 4 && r.top < window.innerHeight) {
      return { index: i, offset: r.top };
    }
  }
  return { index: -1, offset: window.scrollY };
}

function restoreAnchor(a: ReadingAnchor): boolean {
  if (a.index < 0) {
    window.scrollTo({ top: a.offset, behavior: "instant" });
    return true;
  }
  const el = document.querySelectorAll<HTMLElement>(ANCHOR_SELECTOR)[a.index];
  if (!el) return false;
  window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - a.offset), behavior: "instant" });
  return true;
}

export function ScrollToTop() {
  const { key: routerKey, hash, pathname, search, state } = useLocation();
  const langAnchor = (state as { langAnchor?: ReadingAnchor | null } | null)?.langAnchor;
  const navType = useNavigationType();
  // Every fresh page load starts on the "default" entry, so scope that one by URL.
  const key = routerKey === "default" ? `default:${pathname}${search}` : routerKey;

  const currentKey = useRef(key);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const save = () => {
      positions[currentKey.current] = window.scrollY;
    };
    const persist = () => sessionStorage.setItem(STORE_KEY, JSON.stringify(positions));
    window.addEventListener("scroll", save, { passive: true });
    window.addEventListener("pagehide", persist);
    return () => {
      window.removeEventListener("scroll", save);
      window.removeEventListener("pagehide", persist);
    };
  }, []);

  useLayoutEffect(() => {
    // Switch ownership before any scrolling below, so the clamp/reset scroll isn't recorded against the page we just left.
    currentKey.current = key;
    let cancelled = false;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(() => !cancelled && fn(), ms));
    const stop = () => (cancelled = true);
    ["wheel", "touchstart", "keydown"].forEach((e) => window.addEventListener(e, stop, { once: true, passive: true }));

    const saved = positions[key];
    if (langAnchor && navType !== "POP") {
      // Language switch: same page, other language — stay on the same block.
      let tries = 0;
      const go = () => {
        if (!restoreAnchor(langAnchor) && tries++ < 30) later(go, 50);
      };
      go();
      later(go, 120);
      later(go, 400);
    } else if (navType === "POP" && saved !== undefined) {
      // Lazy sections may not have their final height yet; keep nudging until the page is tall enough.
      let tries = 0;
      const restore = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo({ top: Math.min(saved, max), behavior: "instant" });
        if (max < saved && tries++ < 30) later(restore, 50);
      };
      restore();
      later(restore, 300);
    } else if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      let tries = 0;
      const go = () => {
        if (!scrollToSection(id, "instant")) {
          if (tries++ < 30) later(go, 50);
          return;
        }
        // Re-align once images and fonts above the section have settled.
        later(() => scrollToSection(id, "instant"), 350);
        later(() => scrollToSection(id, "smooth"), 900);
      };
      go();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      ["wheel", "touchstart", "keydown"].forEach((e) => window.removeEventListener(e, stop));
    };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}
