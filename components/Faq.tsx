"use client";
import { useRef } from "react";
import { faqs } from "@/lib/data";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

/* one vine, drawn across on desktop and down on smaller screens */
const wave = (t: number) => 50 + 26 * Math.sin(t / 8.6 + 0.4);
const at = (a: number, b: number, down: boolean) => (down ? `${b.toFixed(1)} ${a}` : `${a} ${b.toFixed(1)}`);
const vine = (down: boolean) => Array.from({ length: down ? 51 : 65 }, (_, i) => (down ? 0 : -14) + i * 2).map((t, i) => `${i ? "L" : "M"}${at(t, wave(t), down)}`).join("");
const buds = [[4, 1], [18, 1], [31, 0], [44, 1], [57, 1], [69, 0], [83, 1], [96, 1]];

export default function Faq() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add({ wide: `${MOTION} and (min-width: 1000px)`, tall: `${MOTION} and (max-width: 999px)` }, (c) => {
      const wide = c.conditions!.wide;
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 72%", end: "top 8%", scrub: 0.6 } })
        .fromTo(wide ? ".vine-x" : ".vine-y", { clipPath: wide ? "inset(-20% 112% -20% -12%)" : "inset(-12% -50% 112% -50%)" }, { clipPath: wide ? "inset(-20% -12% -20% -12%)" : "inset(-12% -50% -12% -50%)", ease: "none", duration: 1 }, 0)
        .fromTo(".bud", { scale: 0 }, { scale: 1, ease: "back.out(2)", duration: 0.25, stagger: 0.09 }, 0.1)
        .fromTo(".leaf", { scale: 0.25, rotate: 14 }, { scale: 1, rotate: 0, ease: "power2.out", duration: 0.5, stagger: 0.11 }, 0.05);
    });
  }, { scope: root });
  return (
    <section id="faq" ref={root} className="sec faq" aria-labelledby="h-faq">
      <h2 id="h-faq">Good to Know</h2>
      <div className="vine vine-x" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={vine(false)} />
        </svg>
        {buds.map(([x, up]) => <i key={x} className={up ? "bud up" : "bud"} style={{ left: `${x}%`, top: `${wave(x)}%` }} />)}
      </div>
      <div className="q-wrap">
        <svg className="vine vine-y" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={vine(true)} /></svg>
      <dl className="qa">
        {faqs.map((f, i) => (
          <div key={f.q} className={`q q${i}`}>
            <dt>{f.q}</dt>
            <dd>{f.a}</dd>
            <dd className="leaf"><img src={`/img/${f.img}.webp`} width={900} height={600} loading="lazy" alt={f.alt} style={{ objectPosition: f.pos }} /></dd>
          </div>
        ))}
      </dl>
      </div>
    </section>
  );
}
