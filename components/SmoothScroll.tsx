"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** One scroll engine for wheel, keyboard and every in-page link. */
export default function SmoothScroll() {
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = still ? null : new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    const go = (hash: string, instant = false) => {
      const el = document.querySelector<HTMLElement>(hash);
      if (!el) return;
      const hh = document.querySelector<HTMLElement>(".hdr")?.offsetHeight ?? 0;
      const y = hash === "#top" ? 0 : Math.round(el.getBoundingClientRect().top + window.scrollY - hh);
      if (lenis && !instant) lenis.scrollTo(y, { duration: 1.15, lock: true, force: true });
      else window.scrollTo(0, y);
    };
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href")!;
      if (!document.querySelector(hash)) return;
      e.preventDefault();
      if (a.dataset.class) window.dispatchEvent(new CustomEvent("pick-class", { detail: a.dataset.class }));
      history.pushState(null, "", hash);
      go(hash);
      const t = document.querySelector<HTMLElement>(hash);
      t?.setAttribute("tabindex", "-1");
      t?.focus({ preventScroll: true });
    };
    const onPop = () => go(location.hash || "#top", true);
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);
    if (location.hash) requestAnimationFrame(() => go(location.hash, true));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.dispatchEvent(new Event("page-ready")); // the intro starts here
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);
  return null;
}
