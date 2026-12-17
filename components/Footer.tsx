import { MAP, nav, wa } from "@/lib/data";

const PATH = {
  instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  facebook: "M9.1 23.7v-8H6.600v-3.700h2.500v-1.600c0-4.100 1.800-6 5.900-6 .800 0 2.100.150 2.600.300v3.300a15 15 0 0 0-1.400-.040c-2 0-2.700.750-2.700 2.700V12h3.900l-.670 3.700H13.500v8z",
  tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
};
const social = [["Instagram", "https://www.instagram.com/balifarmcooking", PATH.instagram], ["Facebook", "https://www.facebook.com/balifarmcooking/", PATH.facebook], ["TikTok", "https://www.tiktok.com/@balifarmcooking", PATH.tiktok], ["YouTube", "https://www.youtube.com/@tamandukuh", PATH.youtube]];
const about = ["#farm", "#guests", "#faq"];
const WAVE = "M0 56C48 57 92 57 135 59C260 64 340 72 420 84C500 97 600 101 720 101C900 101 1020 95 1180 91C1370 86 1520 62 1790 62C1960 62 2080 86 2172 112";

const Solid = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d} /></svg>;
const Line = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const Links = ({ title, items }: { title: string; items: readonly (readonly string[])[] }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>{items.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
  </nav>
);

export default function Footer() {
  return (
    <footer className="ftr">
      <svg className="ftr-wave" viewBox="0 0 2172 130" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="ftr-gold">
            <stop offset="0" stopColor="#b27a26" /><stop offset=".2" stopColor="#d99a35" /><stop offset=".34" stopColor="#fff3c9" /><stop offset=".52" stopColor="#b98231" /><stop offset=".7" stopColor="#f6d05e" /><stop offset=".86" stopColor="#c48a33" /><stop offset="1" stopColor="#e0a742" />
          </linearGradient>
        </defs>
        <path d={`${WAVE}V0H0Z`} fill="#e6eed9" />
        <path className="ftr-gold" d={WAVE} fill="none" stroke="url(#ftr-gold)" vectorEffect="non-scaling-stroke" pathLength={1} />
      </svg>
      <img className="ftr-art ftr-leaf" src="/img/ft-leaf.webp" width={284} height={384} alt="" loading="lazy" />
      <img className="ftr-art ftr-bloom" src="/img/ft-bloom.webp" width={604} height={460} alt="" loading="lazy" />
      <img className="ftr-art ftr-temple" src="/img/ft-temple.webp" width={484} height={1156} alt="" loading="lazy" />

      <div className="ftr-main">
        <div className="ftr-brand">
          <a href="#top"><img src="/brand/logo.webp" width={1016} height={300} alt="Taman Dukuh Cooking School, back to top" loading="lazy" /></a>
        </div>
        <Links title="Explore" items={nav.filter(([h]) => !about.includes(h))} />
        <Links title="About" items={nav.filter(([h]) => about.includes(h))} />
        <div className="ftr-contact">
          <h2>Contact</h2>
          <ul>
            <li><a href={wa("Hello Bali Farm Cooking School!! I'd like to know more about your classes.")} target="_blank" rel="noopener" aria-label="WhatsApp +62 852-1122-1669"><Solid d={PATH.whatsapp} /><span>+62&nbsp;852&#8209;1122&#8209;1669</span></a></li>
            <li><a href="mailto:info@tamandukuh.com"><Line d="M3 5.5h18v13H3zM3.5 6l8.500 7 8.500-7M3.500 18l6-6.300M20.500 18l-6-6.300" /><span>info@tamandukuh.com</span></a></li>
            <li><a href={MAP} target="_blank" rel="noopener"><Line d="M12 21.500s-6.800-6.600-6.800-11.800a6.800 6.800 0 0 1 13.600 0c0 5.200-6.800 11.800-6.800 11.800zM12 12.200a2.600 2.600 0 1 0 0-5.200 2.600 2.600 0 0 0 0 5.200z" /><span>Jl. Raya Banjar Jati, Taro, Tegallalang, Gianyar, Bali&nbsp;80561</span></a></li>
            <li><div><Line d="M12 21.500a9.500 9.500 0 1 0 0-19 9.500 9.500 0 0 0 0 19zM12 6.500V12l3.500 2.200" /><span>Open daily: 7:30&nbsp;am – 9:00&nbsp;pm</span></div></li>
          </ul>
        </div>
        <div className="ftr-act">
          <a href="#book" className="ftr-book"><Line d="M3.500 5.500h17v15h-17zM3.500 10h17M8 3v4.500M16 3v4.500" />Book a Class<Line d="M9 5l7 7-7 7" /></a>
          <ul>{social.map(([n, u, d]) => <li key={n}><a href={u} target="_blank" rel="noopener" aria-label={n}><Solid d={d} /></a></li>)}</ul>
        </div>
      </div>

      <div className="ftr-base">
        <p>© 2026 Taman Dukuh Bali Farm Cooking School</p>
        <ul>
          <li><a href="https://tamandukuh.com/privacy-policy/" target="_blank" rel="noopener">Privacy</a></li>
          <li><a href="https://tamandukuh.com/terms-conditions/" target="_blank" rel="noopener">Terms</a></li>
        </ul>
      </div>
    </footer>
  );
}
