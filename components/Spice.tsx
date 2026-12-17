"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { spices } from "@/lib/data";

const SpiceScene = dynamic(() => import("./SpiceScene"), { ssr: false });
const LAST = spices.length;

export default function Spice() {
  const root = useRef<HTMLElement>(null);
  const p = useRef(0);
  const [step, setStep] = useState(0);
  const [near, setNear] = useState(false);
  const [view, setView] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setStill(true); p.current = 1; setStep(LAST); }
    const a = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); a.disconnect(); } }, { rootMargin: "120% 0px" });
    const b = new IntersectionObserver(([e]) => setView(e.isIntersecting));
    b.observe(el);
    // The 3D bundle waits for the first sign of intent, so it never competes with the first paint.
    const wake = ["scroll", "pointerdown", "keydown"] as const;
    const start = () => { wake.forEach((n) => removeEventListener(n, start)); a.observe(el); };
    if (scrollY > 0) start(); else wake.forEach((n) => addEventListener(n, start, { passive: true }));
    return () => { wake.forEach((n) => removeEventListener(n, start)); a.disconnect(); b.disconnect(); };
  }, []);

  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hh = document.querySelector<HTMLElement>(".hdr")?.offsetHeight ?? 0;
    ScrollTrigger.create({
      trigger: root.current, start: () => `top ${hh}px`, end: "bottom bottom", invalidateOnRefresh: true,
      onUpdate: (s) => { p.current = s.progress; setStep(Math.min(LAST, Math.floor(s.progress / 0.135))); },
    });
  }, { scope: root });

  return (
    <section id="spice" ref={root} className={still ? "spice still" : "spice"} aria-labelledby="h-spice">
      <div className="sec spice-pin">
        <div className="spice-copy">
          <h2 id="h-spice">Grind Your Own Base&nbsp;Gede</h2>
          <p className="spice-lead">The spice paste behind Balinese food, pounded by hand.</p>
          <ol className="spice-list">
            {spices.map((s, n) => (
              <li key={s.name} className={n === step ? "on" : n < step ? "in" : ""}>
                <strong>{s.name}</strong><span lang="id">{s.local}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="spice-stage" role="img" aria-label="A basalt mortar on a teak table. Chillies, shallots, garlic, turmeric, ginger and galangal drop in as you scroll and are ground into a golden spice paste.">
          {near && <SpiceScene p={p} active={view} />}
        </div>
      </div>
    </section>
  );
}
