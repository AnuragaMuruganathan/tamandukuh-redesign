"use client";
import { useRef } from "react";
import { sessions } from "@/lib/data";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

export default function Sessions() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(`${MOTION} and (min-width: 641px)`, () => {
      gsap.fromTo(".ses-img", { clipPath: "inset(100% 0% 0% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", ease: "none", stagger: 0.25,
        scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 12%", scrub: 0.5 },
      });
    });
  }, { scope: root });
  return (
    <section id="classes" ref={root} className="sec ses" aria-labelledby="h-ses">
      <h2 id="h-ses">Daily Classes</h2>
      <ul className="ses-list">
        {sessions.map((s) => (
          <li key={s.id}>
            <div className="ses-img"><img src={`/img/${s.img}.webp`} width={1024} height={680} loading="lazy" alt={s.alt} style={{ objectPosition: s.pos }} /></div>
            <div className="ses-text">
              <h3>{s.name}</h3>
              <p>{s.time}</p>
              <p>{s.price}</p>
            </div>
            <a className="btn btn-green" href="#book" data-class={s.id} aria-label={`Book the ${s.id}`}>Book</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
