"use client";
import { useEffect, useState } from "react";
import { groups, sessions, wa } from "@/lib/data";

const fmt = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
type Err = Partial<Record<"date" | "guests" | "name", string>>;

export default function Book() {
  const [cls, setCls] = useState(sessions[0].id);
  const [min, setMin] = useState<string>();
  const [err, setErr] = useState<Err>({});
  const [sent, setSent] = useState("");
  useEffect(() => {
    const d = new Date();
    setMin(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
    const f = (e: Event) => setCls((e as CustomEvent<string>).detail);
    window.addEventListener("pick-class", f);
    return () => window.removeEventListener("pick-class", f);
  }, []);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, f = new FormData(form), v = (k: string) => String(f.get(k) ?? "").trim();
    const x: Err = {};
    if (!v("date")) x.date = "Choose a date.";
    else if (min && v("date") < min) x.date = "Choose today or later.";
    if (!(Number(v("guests")) >= 1)) x.guests = "Enter at least 1 guest.";
    if (!v("name")) x.name = "Enter your name.";
    setErr(x);
    const first = Object.keys(x)[0];
    if (first) { (form.elements.namedItem(first) as HTMLElement).focus(); return; }
    const msg = ["Hello Taman Dukuh! I would like to book a class.", `Class: ${v("class")}`, `Date: ${fmt.format(new Date(v("date") + "T12:00"))}`, `Guests: ${v("guests")}`, `Name: ${v("name")}`].join("\n");
    const url = wa(msg);
    window.open(url, "_blank", "noopener");
    setSent(url);
  };
  return (
    <section id="book" className="sec book" aria-labelledby="h-book">
      <div className="book-photo"><img src="/img/private.webp" width={1100} height={619} loading="lazy" alt="Guests leaning in as their chef explains the next step" /></div>
      <h2 id="h-book">Book a Class</h2>
      <form className="form" onSubmit={submit} noValidate>
        <label className="f-wide">Class
          <select name="class" value={cls} onChange={(e) => setCls(e.target.value)}>
            <optgroup label="Daily classes">{sessions.map((s) => <option key={s.id} value={s.id}>{`${s.id}, ${s.time.split("–")[0].trim()}`}</option>)}</optgroup>
            <optgroup label="More classes">{groups.flatMap((g) => g.classes).map((c) => <option key={c} value={c}>{c}</option>)}</optgroup>
          </select>
        </label>
        <label>Date
          <input name="date" type="date" min={min} autoComplete="off" aria-invalid={!!err.date} aria-describedby="e-date" />
          <span className="err" id="e-date" aria-live="polite">{err.date}</span>
        </label>
        <label>Guests
          <input name="guests" type="number" inputMode="numeric" min={1} max={90} defaultValue={2} autoComplete="off" aria-invalid={!!err.guests} aria-describedby="e-guests" />
          <span className="err" id="e-guests" aria-live="polite">{err.guests}</span>
        </label>
        <label className="f-wide">Your name
          <input name="name" type="text" autoComplete="name" aria-invalid={!!err.name} aria-describedby="e-name" />
          <span className="err" id="e-name" aria-live="polite">{err.name}</span>
        </label>
        <button className="btn btn-gold f-wide" type="submit">Request on WhatsApp</button>
        <p className="f-note f-wide" aria-live="polite">{sent && <>WhatsApp didn’t open? <a href={sent} target="_blank" rel="noopener">Open it here</a>.</>}</p>
      </form>
    </section>
  );
}
