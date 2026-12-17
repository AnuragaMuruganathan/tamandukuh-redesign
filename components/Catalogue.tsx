"use client";
import { useState } from "react";
import { groups } from "@/lib/data";
import { full, petal } from "@/lib/petal";

export default function Catalogue() {
  const [at, setAt] = useState(0);
  const [was, setWas] = useState(0);
  const pick = (n: number) => { if (n !== at) { setWas(at); setAt(n); } };
  return (
    <section id="catalogue" className="sec cat" aria-labelledby="h-cat">
      <div className="cat-photo" style={{ "--petal": petal(0.9, 0.34), "--full": full() } as React.CSSProperties}>
        {groups.map((g, i) => <img key={g.img} className={i === at ? "on" : i === was ? "was" : undefined} src={`/img/${g.img}.webp`} width={900} height={1000} loading="lazy" alt={i === at ? g.alt : ""} aria-hidden={i !== at} style={{ objectPosition: g.pos }} />)}
      </div>
      <div className="cat-copy">
        <h2 id="h-cat">More Classes</h2>
        <ul className="cat-list">
          {groups.map((g, i) => (
            <li key={g.name} className={i === at ? "on" : undefined}>
              <h3><button type="button" id={`cat-${i}`} aria-expanded={i === at} aria-controls={`cat-p${i}`} onClick={() => pick(i)}>{g.name}</button></h3>
              <div id={`cat-p${i}`} role="region" aria-labelledby={`cat-${i}`} inert={i !== at} className="cat-panel">
                <ul>{g.classes.map((c) => <li key={c}><a href="#book" data-class={c}>{c}</a></li>)}</ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
