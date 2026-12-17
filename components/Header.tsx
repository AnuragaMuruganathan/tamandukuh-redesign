"use client";
import { useEffect, useState } from "react";
import { nav } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-50% 0px -49% 0px" }
    );
    document.querySelectorAll("main > [id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  return (
    <header className="hdr">
      <a href="#top" className="hdr-logo" onClick={() => setOpen(false)}>
        <img src="/brand/logo.webp" width={1016} height={300} alt="Taman Dukuh Cooking School" fetchPriority="high" />
      </a>
      <nav id="site-nav" className={open ? "hdr-nav open" : "hdr-nav"} aria-label="Main">
        {nav.map(([href, label]) => (
          <a key={href} href={href} aria-current={active === href ? "true" : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <a href="#book" className="btn btn-gold hdr-cta" onClick={() => setOpen(false)}>Book a Class</a>
      <button className="hdr-btn" aria-expanded={open} aria-controls="site-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d={open ? "M5 5l14 14M19 5L5 19" : "M3 7h18M3 12h18M3 17h18"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
    </header>
  );
}
