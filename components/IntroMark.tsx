// The lotus from the logo, drawn line by line. The strokes are only a mask:
// what appears is the original logo artwork, so the mark keeps its exact shape.
const half = [
  ["M95 690C230 680 380 740 478 845C330 860 180 800 95 690", 0.2],
  ["M318 665C250 620 180 605 105 612C60 560 25 480 25 390C25 240 130 110 290 85C210 130 170 210 170 310C170 430 250 540 365 580Z", 0.32],
  ["M440 595L390 690L430 730L482 645Z", 0.12],
] as const;
const middle = [
  ["M520 872L468 762L520 692L575 762Z", 0],
  ["M520 618L476 560L520 503L566 560Z", 0.22],
  ["M520 465C430 465 365 410 365 320C365 235 470 110 520 30C570 110 677 235 677 320C677 410 610 465 520 465", 0.42],
  ["M372 330C372 250 450 207 520 207C590 207 670 250 670 330", 0.62],
  ["M520 412L545 445C575 448 600 425 600 390C600 350 560 328 520 328C480 328 442 350 442 390C442 420 470 455 520 455", 0.68],
] as const;
const line = ([d, delay]: readonly [string, number]) => <path key={d} d={d} pathLength={1} style={{ animationDelay: `${delay}s` }} />;

export default function IntroMark() {
  return (
    <svg className="intro-mark" viewBox="-46.7 0 440 440" aria-hidden="true">
      <mask id="intro-draw" maskUnits="userSpaceOnUse" x="-5" y="-5" width="360" height="310">
        <g transform="scale(.33333)" fill="none" stroke="#fff" strokeWidth="38" strokeMiterlimit="6">
          {middle.map(line)}
          {half.map(line)}
          <g transform="translate(1040) scale(-1 1)">{half.map(line)}</g>
        </g>
        <rect className="intro-whole" x="-5" y="-5" width="360" height="310" fill="#fff" />
      </mask>
      <g mask="url(#intro-draw)">
        <svg x="0" y="0" width="346" height="300" viewBox="0 0 346 300"><image href="/brand/logo.webp" width="1016" height="300" /></svg>
      </g>
      <svg className="intro-word" x="-16.7" y="316" width="380" height="124" viewBox="397 50 622 203"><image href="/brand/logo.webp" width="1016" height="300" /></svg>
    </svg>
  );
}
