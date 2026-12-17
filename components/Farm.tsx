"use client";
import { useRef } from "react";
import { chefs } from "@/lib/data";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

export default function Farm() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const scrollTrigger = { trigger: root.current, start: "top 90%", end: "top 8%", scrub: 0.5 };
      gsap.fromTo(".farm-photo img", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger });
      gsap.from(".crew li", { yPercent: (i) => 20 + i * 14, ease: "none", scrollTrigger });
    });
  }, { scope: root });
  return (
    <section id="farm" ref={root} className="sec farm" aria-labelledby="h-farm">
      <div className="farm-photo"><img src="/img/aerial.webp" width={1600} height={900} loading="lazy" alt="The farm from above, with curved planting beds ringed by coconut palms" /></div>
      <div className="farm-copy">
        <h2 id="h-farm">Our Farm and&nbsp;Chefs</h2>
        <p>Family land in Taro village, 35&nbsp;minutes from&nbsp;Ubud.</p>
      </div>
      <ul className="crew">
        {chefs.map((c) => (
          <li key={c.img}>
            <div><img src={`/img/chef-${c.img}.webp`} width={640} height={807} loading="lazy" alt="" /></div>
            <p>{c.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
