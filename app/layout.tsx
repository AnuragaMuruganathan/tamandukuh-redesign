import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({ src: "./fonts/playfair.woff2", weight: "400 800", variable: "--f-display", display: "swap" });
const body = localFont({
  src: [
    { path: "./fonts/lato-400.woff2", weight: "400" },
    { path: "./fonts/lato-700.woff2", weight: "700" },
  ],
  variable: "--f-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://tamandukuh.com"),
  title: "Ubud Cooking Classes | Organic Farm & Culinary School | Taman Dukuh",
  description: "Book a farm-to-table Balinese cooking class in Taro Village, north of Ubud. Harvest organic ingredients, grind your own Base Gede and cook a 6-course feast with local chefs. Free Ubud shuttle.",
  openGraph: { title: "Taman Dukuh Bali Farm Cooking School", description: "Learn to cook Balinese food at its source, on our organic farm north of Ubud.", images: ["/img/class.webp"], type: "website" },
};
export const viewport: Viewport = { themeColor: "#062e00", width: "device-width", initialScale: 1 };

// Marks the page for the intro before the first paint and plays it. Large screens wait for React to start (1.2s at
// most) so start-up work cannot make it stutter; phones begin at once to show the photo sooner. Any input speeds it up, a scroll ends it, and without
// JavaScript, with reduced motion or on a link to a section there is no intro at all.
const intro = `(function(){var h=document.documentElement,E=["wheel","touchstart","pointerdown","keydown"];
if(location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
h.dataset.intro=matchMedia("(max-width: 999px)").matches?"go":"wait";
function go(){if(h.dataset.intro==="wait")requestAnimationFrame(function(){setTimeout(function(){if(h.dataset.intro==="wait")h.dataset.intro="go"},0)})}
addEventListener("page-ready",go);setTimeout(go,1200);
function end(){if(!("intro" in h.dataset))return;delete h.dataset.intro;clearTimeout(t);E.forEach(function(e){removeEventListener(e,fast)});removeEventListener("scroll",jump);document.removeEventListener("animationend",last);dispatchEvent(new Event("intro-end"))}
function fast(){if(h.dataset.intro==="wait")h.dataset.intro="go";document.getAnimations().forEach(function(a){if(/^in-/.test(a.animationName))a.updatePlaybackRate(4)})}
function jump(){if(scrollY>4)end()}
function last(e){if(e.animationName==="in-strip")end()}
var t=setTimeout(end,7000);
E.forEach(function(e){addEventListener(e,fast,{passive:true})});addEventListener("scroll",jump,{passive:true});document.addEventListener("animationend",last)})()`;

const ld = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Taman Dukuh Bali Farm Cooking School",
  url: "https://tamandukuh.com",
  telephone: "+6285211221669",
  email: "info@tamandukuh.com",
  openingHours: "Mo-Su 07:30-21:00",
  priceRange: "Rp 450,000 - Rp 480,000",
  address: { "@type": "PostalAddress", streetAddress: "Jl. Raya Banjar Jati, Taro", addressLocality: "Tegallalang, Gianyar", addressRegion: "Bali", postalCode: "80561", addressCountry: "ID" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: intro }} />
        <a className="skip" href="#main">Skip to Content</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
