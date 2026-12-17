"use client";
import { useRef, useState } from "react";
import { reviews } from "@/lib/data";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

// One photo, one quote. Choosing a guest changes the quote.
export default function Guests() {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 10%", scrub: 0.6 } })
        .fromTo(".g-photo img", { scale: 1.18 }, { scale: 1, duration: 1 }, 0)
        .fromTo(".g-arc", { "--cut": "100%" }, { "--cut": "0%", duration: 0.8 }, 0.2);
    });
  }, { scope: root });
  return (
    <section id="guests" ref={root} className="sec guests" aria-labelledby="h-guests">
      <div className="g-photo"><img src="/img/making.webp" width={680} height={1024} loading="lazy" alt="Two smiling guests holding the sate lilit they shaped by hand" /></div>
      <span className="g-arc" aria-hidden="true" />
      <h2 id="h-guests">Guest Reviews</h2>
      <div className="g-quotes" aria-live="polite">
        {reviews.map((r, i) => <blockquote key={r.by} className={i === on ? "on" : undefined} aria-hidden={i !== on}><p>“{r.q}”</p></blockquote>)}
      </div>
      <ul className="g-names">
        {reviews.map((r, i) => (
          <li key={r.by}>
            <button type="button" aria-pressed={i === on} onClick={() => setOn(i)} onFocus={() => setOn(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
              <strong>{r.by}</strong>{r.via && <span>{r.via}</span>}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
