import HeroSpices from "./HeroSpices";
import IntroMark from "./IntroMark";
import { full, petalAt } from "@/lib/petal";

export default function Hero() {
  return (
    <section id="top" className="sec hero" aria-labelledby="h-hero">
      <IntroMark />
      <div className="hero-photo" style={{ "--seed": petalAt("0px", "1.815 * var(--d)"), "--petal": petalAt("var(--d)", "1.815 * var(--d)"), "--grown": petalAt("var(--g)", "0.3 * var(--d)"), "--full": full() } as React.CSSProperties}>
        <picture>
          <source media="(max-width: 720px)" srcSet="/img/class-m.webp" width={860} height={576} />
          <img src="/img/class.webp" width={1920} height={1080} alt="Guests in green aprons lined up along the teak counter, cooking with a Taman Dukuh chef" fetchPriority="high" />
        </picture>
      </div>
      <div className="hero-copy">
        <HeroSpices />
        <h1 id="h-hero">Balinese Cooking on Our Farm near&nbsp;Ubud</h1>
        <a className="btn btn-green" href="#classes">See Class Times</a>
      </div>
    </section>
  );
}
