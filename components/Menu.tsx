"use client";
import { useRef, useState } from "react";
import { menus } from "@/lib/data";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

type Key = keyof typeof menus;

// A lotus petal seen from its base: narrow at the heart, full past the middle, pointed at the tip.
const leaf = (() => {
  const L: string[] = [], R: string[] = [];
  for (let k = 0; k <= 22; k++) {
    const u = k / 22, w = 50 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(u, 1.1))), 1.3), y = (100 - u * 100).toFixed(2);
    L.push(`${(50 - w).toFixed(2)}% ${y}%`); R.unshift(`${(50 + w).toFixed(2)}% ${y}%`);
  }
  return `polygon(${[...L, ...R].join(",")})`;
})();

export default function Menu() {
  const root = useRef<HTMLElement>(null);
  const [m, setM] = useState<Key>("Regular");
  const [at, setAt] = useState(0);
  const [turn, setTurn] = useState(0);
  // Turn the lotus the short way round so the chosen dish comes to the front.
  const pick = (n: number) => {
    if (n === at) return;
    const d = ((n - at + 9) % 6) - 3;
    setAt(n); setTurn((t) => t - d * 60);
  };
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.fromTo(".lotus-spin", { scale: 0.45, rotate: -50 }, { scale: 1, rotate: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 12%", scrub: 0.5 } });
    });
  }, { scope: root });
  const dishes = menus[m];
  return (
    <section id="menu" ref={root} className="sec menu" aria-labelledby="h-menu">
      <div className="menu-copy">
        <h2 id="h-menu">Six-Course Menu</h2>
        <div className="toggle" role="group" aria-label="Choose a menu">
          {(Object.keys(menus) as Key[]).map((k) => (
            <button key={k} type="button" aria-pressed={m === k} onClick={() => setM(k)}>{k}</button>
          ))}
        </div>
        <ul className="dish-list">
          {dishes.map(([img, name, text], i) => (
            <li key={img}>
              <button type="button" aria-pressed={i === at} onClick={() => pick(i)} onFocus={() => pick(i)} onPointerEnter={(e) => { if (e.pointerType === "mouse") pick(i); }}>
                <strong lang="id">{name}</strong><span>{text}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="lotus">
        <div className="lotus-spin">
          <div className="lotus-ring" style={{ "--turn": `${turn}deg`, "--leaf-clip": leaf } as React.CSSProperties}>
            {dishes.map(([img, name, text], i) => (
              <div key={m + img} className={i === at ? "ptl on" : "ptl"} style={{ "--a": `${i * 60}deg`, "--i": i } as React.CSSProperties} onClick={() => pick(i)}>
                <div className="ptl-in"><img src={`/img/${img}.webp`} width={900} height={409} loading="lazy" alt={`${name}, ${text.toLowerCase()}`} style={img === "d-pisang" ? { objectPosition: "0% 50%" } : undefined} /></div>
              </div>
            ))}
          </div>
          <span className="lotus-heart"><img src="/brand/emblem.webp" width={315} height={274} alt="" loading="lazy" /></span>
        </div>
      </div>
    </section>
  );
}
