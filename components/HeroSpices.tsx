"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

const Scene = dynamic(() => import("./HeroScene"), { ssr: false });

/** True when a real graphics card can draw the scene; software rendering would make the page stutter. */
function fastGraphics() {
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return !!gl;
}

const TOUCH = ["touchstart", "pointerdown", "scroll"] as const;

/** The 3D waits until the page has loaded and the browser is idle, so the photo and text always come first.
    Small screens start with a still picture of the same group and turn live after the first touch, once the page is quiet.
    Reduced motion and devices without fast graphics keep the picture. */
export default function HeroSpices() {
  const box = useRef<HTMLDivElement>(null);
  const seen = useRef(true);
  const [pic, setPic] = useState(false);
  const [live, setLive] = useState(false);
  const [view, setView] = useState(true);
  const swap = useCallback(() => setPic(false), []);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { seen.current = e.isIntersecting; setView(e.isIntersecting); });
    io.observe(box.current!);
    const small = matchMedia("(max-width: 999px)").matches;
    let t = 0;
    const go = () => { if (fastGraphics()) setLive(true); else setPic(true); };
    const idle = (f: () => void) => ("requestIdleCallback" in window ? requestIdleCallback(f, { timeout: 1500 }) : f());
    const quiet = () => {
      clearTimeout(t);
      t = window.setTimeout(() => { if (!seen.current) return; stop(); idle(go); }, 700);
    };
    const stop = () => TOUCH.forEach((e) => removeEventListener(e, quiet));
    const start = () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPic(true);
      else if (small) { setPic(true); TOUCH.forEach((e) => addEventListener(e, quiet, { passive: true })); }
      else t = window.setTimeout(() => idle(go), 150);
    };
    // during the intro the 3D waits, so the opening stays smooth and the spices arrive last
    const loaded = () => ("intro" in document.documentElement.dataset ? addEventListener("intro-end", start, { once: true }) : start());
    if (document.readyState === "complete") loaded(); else addEventListener("load", loaded, { once: true });
    return () => { io.disconnect(); clearTimeout(t); stop(); removeEventListener("load", loaded); removeEventListener("intro-end", start); };
  }, []);
  return (
    <div ref={box} className="hero-3d" aria-hidden="true">
      {live && <Scene active={view} settled={pic} onReady={swap} />}
      {pic && (
        <picture>
          <source media="(max-width: 999px)" srcSet="/tex/hero-tall.webp" />
          <img src="/tex/hero-wide.webp" alt="" />
        </picture>
      )}
    </div>
  );
}
