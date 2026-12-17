// The centre petal of the Taman Dukuh lotus, expressed as a 32 point polygon so it can
// morph point for point into a full rectangle (CSS keyframes and GSAP both interpolate it).
const N = 32;
const pt = (x: number, y: number) => `${x.toFixed(2)}% ${y.toFixed(2)}%`;

/** ratio = width / height of the element being masked */
export function petal(ratio = 1, size = 0.46) {
  const pts: string[] = [];
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const x = 0.74 * Math.sin(t) * Math.pow(Math.abs(Math.sin(t / 2)), 1.15);
    const y = -Math.cos(t);
    pts.push(pt(50 + (x * size * 100) / ratio, 50 + y * size * 100));
  }
  return `polygon(${pts.join(",")})`;
}

/** The same petal in real lengths: `d` is half its height, centred `up` above the middle. d = "0px" gives its seed. */
export function petalAt(d: string, up: string) {
  const pts: string[] = [];
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const x = 0.74 * Math.sin(t) * Math.pow(Math.abs(Math.sin(t / 2)), 1.15);
    pts.push(`calc(50% + ${x.toFixed(4)} * ${d}) calc(50% - ${up} + ${(-Math.cos(t)).toFixed(4)} * ${d})`);
  }
  return `polygon(${pts.join(",")})`;
}

export function full() {
  const pts: string[] = [];
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const sx = Math.sin(t), sy = -Math.cos(t);
    const k = 1 / Math.max(Math.abs(sx), Math.abs(sy));
    pts.push(pt(50 + sx * k * 50, 50 + sy * k * 50));
  }
  return `polygon(${pts.join(",")})`;
}
