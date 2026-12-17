"use client";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useTexture } from "@react-three/drei";
import * as THREE from "three";

type P = { p: React.RefObject<number> };
const ss = THREE.MathUtils.smoothstep;
const lerp = THREE.MathUtils.lerp;
const STEP = 0.135; // each ingredient owns this much scroll
const GRIND = 0.68;

const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x: number, y: number) => {
  const xi = Math.floor(x), yi = Math.floor(y), u = ss(x - xi, 0, 1), v = ss(y - yi, 0, 1);
  return lerp(lerp(hash(xi, yi), hash(xi + 1, yi), u), lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), u), v);
};

/** Turns a photographed ingredient into a solid: the cut-out photo is inflated from its silhouette. */
export function usePhotoSolid(name: string, depth: number, photo = name, detail = 110) {
  const [map, hm] = useTexture([`/tex/${photo}.webp`, `/tex/${name}-h.png`]);
  return useMemo(() => {
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    const img = hm.image as HTMLImageElement;
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d", { willReadFrequently: true })!;
    g.drawImage(img, 0, 0, 256, 256);
    const d = g.getImageData(0, 0, 256, 256).data;
    const h = (u: number, v: number) => d[(Math.min(255, Math.round((1 - v) * 255)) * 256 + Math.min(255, Math.round(u * 255))) * 4] / 255;
    const make = (dir: number) => {
      const seg = Math.min(detail, innerWidth < 700 ? 64 : 110);
      const geo = new THREE.PlaneGeometry(1, 1, seg, seg);
      const pos = geo.attributes.position, uv = geo.attributes.uv;
      for (let i = 0; i < pos.count; i++) pos.setZ(i, dir * (h(uv.getX(i), uv.getY(i)) - 0.12) * depth);
      if (dir < 0) { const ix = geo.index!; for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, a); } }
      geo.computeVertexNormals();
      return geo;
    };
    const mat = new THREE.MeshPhysicalMaterial({ map, alphaTest: 0.5, alphaToCoverage: true, roughness: 0.52, clearcoat: 0.12, clearcoatRoughness: 0.5, envMapIntensity: 0.9 });
    return { front: make(1), back: make(-1), mat };
  }, [map, hm, depth, detail]);
}

type Item = { name: string; order: number; from: [number, number, number]; to: [number, number, number]; scale: number; rot: [number, number, number]; end: [number, number, number]; depth?: number };
const items: Item[] = [
  { name: "shallots", order: 1, from: [-1.4, 2.75, -0.8], to: [-0.45, 0.86, 0.3], scale: 1.75, rot: [-0.35, 0.25, 0.1], end: [-1.0, 0.2, 0.3] },
  { name: "garlic", order: 2, from: [0.1, 3.0, -1.2], to: [0.42, 0.9, 0.12], scale: 1.6, rot: [-0.3, -0.15, -0.08], end: [-0.9, -0.2, -0.5] },
  { name: "turmeric", order: 3, from: [1.6, 2.75, -0.9], to: [-0.1, 1.0, -0.4], scale: 1.55, rot: [-0.3, -0.3, 0.25], end: [-0.8, 0.2, 1.2] },
  { name: "ginger", order: 4, from: [-1.75, 1.72, -0.9], to: [0.5, 1.02, -0.3], scale: 1.35, rot: [-0.4, 0.4, -0.2], end: [-0.9, -0.3, 0.5] },
  { name: "galangal", order: 4, from: [2.3, 1.5, -0.5], to: [-0.5, 1.06, -0.1], scale: 1.45, rot: [-0.3, -0.35, 0.05], end: [-0.9, 0.3, -0.6] },
];

/** 0 while waiting, 1 once it has landed in the bowl */
const drop = (p: number, order: number, lag = 0) => ss(p, order * STEP + 0.01 + lag, order * STEP + STEP * 0.85 + lag);

function place(o: THREE.Object3D, k: number, p: number, t: number, i: { from: number[]; to: number[]; rot: number[]; end: number[]; scale: number }, seed: number) {
  const sink = ss(p, GRIND, GRIND + 0.2);
  const fall = k * k * (3 - 2 * k);
  const bob = (1 - k) * Math.sin(t * 0.8 + seed * 2.1) * 0.06;
  const s = i.scale * lerp(1, 0.62, fall) * (1 - sink * 0.92);
  o.position.set(
    lerp(i.from[0], i.to[0], fall),
    lerp(i.from[1], i.to[1], fall * fall) + Math.sin(fall * Math.PI) * 0.75 + bob - sink * 0.42,
    lerp(i.from[2], i.to[2], fall)
  );
  o.rotation.set(lerp(i.rot[0], i.end[0], fall), lerp(i.rot[1] + Math.sin(t * 0.5 + seed) * 0.16, i.end[1], fall), lerp(i.rot[2], i.end[2], fall) + sink * 1.4);
  o.scale.setScalar(Math.max(0.001, s));
  o.visible = sink < 0.98;
}

function Ingredient({ it, p, seed }: P & { it: Item; seed: number }) {
  const { front, back, mat } = usePhotoSolid(it.name, it.depth ?? 0.2);
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => ref.current && place(ref.current, drop(p.current, it.order), p.current, clock.elapsedTime, it, seed));
  useEffect(() => () => { front.dispose(); back.dispose(); mat.dispose(); }, [front, back, mat]);
  return (
    <group ref={ref}>
      <mesh geometry={front} material={mat} castShadow receiveShadow />
      <mesh geometry={back} material={mat} castShadow />
    </group>
  );
}

export function chilliGeometry(bend: number) {
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.5, 0.02, 0), new THREE.Vector3(-0.2, 0.05 * bend, 0.02), new THREE.Vector3(0.15, 0.02, 0), new THREE.Vector3(0.55, -0.16 * bend, 0.03)]);
  const seg = 60, rad = 18;
  const g = new THREE.TubeGeometry(curve, seg, 0.075, rad, false);
  const pos = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, c = curve.getPointAt(t);
    const r = Math.pow(Math.min(1, t * 14), 0.5) * Math.pow(1 - t, 0.62) * (1 + 0.1 * noise(t * 9, bend * 7)) + 0.012;
    for (let j = 0; j <= rad; j++) {
      const k = i * (rad + 1) + j;
      v.fromBufferAttribute(pos, k).sub(c).multiplyScalar(r * (1 + 0.05 * Math.sin((j / rad) * Math.PI * 6 + t * 5))).add(c);
      pos.setXYZ(k, v.x, v.y, v.z);
    }
  }
  g.computeVertexNormals();
  return g;
}

function Chillies({ p }: P) {
  const geos = useMemo(() => [chilliGeometry(1), chilliGeometry(-0.8), chilliGeometry(1.6)], []);
  const stem = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.47, 0.02, 0), new THREE.Vector3(-0.6, 0.05, 0), new THREE.Vector3(-0.72, 0.13, 0.02)]), 14, 0.02, 8), []);
  const cap = useMemo(() => new THREE.SphereGeometry(0.062, 18, 12), []);
  const red = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#b00d06", roughness: 0.28, clearcoat: 0.9, clearcoatRoughness: 0.16 }), []);
  const green = useMemo(() => new THREE.MeshStandardMaterial({ color: "#49661d", roughness: 0.6 }), []);
  const refs = useRef<(THREE.Group | null)[]>([]);
  const set = useMemo(() => [0, 1, 2, 3, 4].map((i) => ({
    from: [-0.75 + i * 0.38, 1.95 + (i % 2) * 0.34 + (i === 2 ? 0.16 : 0), 0.35 + (i % 3) * 0.18],
    to: [-0.5 + i * 0.26, 0.74 + (i % 2) * 0.08, 0.55 - Math.abs(i - 2) * 0.14],
    rot: [0.2, 0.4 - i * 0.2, 0.9 - i * 0.42], end: [0.1 * i, 0.6 * i, 0.15 - 0.1 * i], scale: 0.95 + (i % 2) * 0.14,
  })), []);
  useFrame(({ clock }) => set.forEach((s, i) => refs.current[i] && place(refs.current[i]!, drop(p.current, 0, i * 0.006 - 0.004), p.current, clock.elapsedTime, s, i * 1.7)));
  return (
    <>
      {set.map((_, i) => (
        <group key={i} ref={(n) => { refs.current[i] = n; }}>
          <mesh geometry={geos[i % 3]} material={red} castShadow receiveShadow />
          <mesh geometry={stem} material={green} castShadow />
          <mesh geometry={cap} material={green} position={[-0.485, 0.02, 0]} scale={[0.55, 1, 1]} />
        </group>
      ))}
    </>
  );
}

function roughen(g: THREE.BufferGeometry, amp: number, f: number) {
  const pos = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const d = (noise(x * f + z * 3.1, y * f + z * f) - 0.5) * amp + (noise(x * f * 3, (y + z) * f * 3) - 0.5) * amp * 0.45;
    pos.setXYZ(i, x + n.getX(i) * d, y + n.getY(i) * d, z + n.getZ(i) * d);
  }
  g.computeVertexNormals();
  return g;
}

function Stoneware({ p }: P) {
  const [map, bump, paste] = useTexture(["/tex/stone.webp", "/tex/stone-h.png", "/tex/paste.webp"]);
  const pestle = useRef<THREE.Group>(null);
  const pasteRef = useRef<THREE.Mesh>(null);
  const { bowl, stick, blob, stone, pasteMat } = useMemo(() => {
    for (const t of [map, bump]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7, 3); t.anisotropy = 8; }
    map.colorSpace = paste.colorSpace = THREE.SRGBColorSpace;
    const prof = new THREE.CatmullRomCurve3([[0, 0], [0.92, 0], [1.02, 0.05], [1.2, 0.26], [1.52, 0.55], [1.76, 0.8], [1.8, 0.9], [1.72, 0.95], [1.58, 0.9], [1.32, 0.65], [0.95, 0.44], [0.5, 0.34], [0.001, 0.32]].map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "catmullrom", 0.35)
      .getPoints(110).map((v) => new THREE.Vector2(Math.max(0, v.x), v.y));
    const bowl = roughen(new THREE.LatheGeometry(prof, 180), 0.02, 4);
    const sp = new THREE.CatmullRomCurve3([[0.001, -0.02], [0.2, 0.02], [0.3, 0.16], [0.3, 0.34], [0.22, 0.62], [0.165, 1.0], [0.165, 1.5], [0.19, 1.78], [0.13, 1.92], [0.001, 1.95]].map(([x, y]) => new THREE.Vector3(x, y, 0))).getPoints(70).map((v) => new THREE.Vector2(Math.max(0, v.x), v.y));
    const stick = roughen(new THREE.LatheGeometry(sp, 48), 0.014, 5);
    const ring = new THREE.RingGeometry(0.0001, 1, 110, 40).rotateX(-Math.PI / 2);
    const q = ring.attributes.position;
    for (let i = 0; i < q.count; i++) {
      const x = q.getX(i), z = q.getZ(i), r = Math.hypot(x, z);
      const edge = 1 + (noise(Math.atan2(z, x) * 2.4 + 9, 3) - 0.5) * 0.16 * r;
      q.setXYZ(i, x * edge, 0.13 * (1 - r * r * r) + (noise(x * 7, z * 7) - 0.5) * 0.09 * (1 - r * 0.4) + (noise(x * 17, z * 17) - 0.5) * 0.06 + (noise(x * 38, z * 38) - 0.5) * 0.03, z * edge);
    }
    ring.computeVertexNormals();
    const stone = new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 1.1, roughness: 0.82, color: "#f1ece3", envMapIntensity: 1.25 });
    paste.wrapS = paste.wrapT = THREE.MirroredRepeatWrapping; paste.repeat.set(2.2, 2.2); paste.anisotropy = 8;
    const pasteMat = new THREE.MeshPhysicalMaterial({ map: paste, bumpMap: paste, bumpScale: 2.2, color: "#e2b274", roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.35, envMapIntensity: 0.8 });
    return { bowl, stick, blob: ring, stone, pasteMat };
  }, [map, bump, paste]);
  useEffect(() => () => [bowl, stick, blob, stone, pasteMat].forEach((x) => x.dispose()), [bowl, stick, blob, stone, pasteMat]);
  useFrame(({ clock }) => {
    const v = p.current, lift = ss(v, GRIND - 0.06, GRIND + 0.03), g = ss(v, GRIND, 0.93);
    if (pestle.current) {
      const a = clock.elapsedTime * 1.9 + v * 34, swirl = lift * (1 - ss(v, 0.95, 1) * 0.75);
      const up = Math.sin(lift * Math.PI) * 1.1;
      pestle.current.position.set(lerp(2.25, Math.cos(a) * 0.42 * swirl + 0.25, lift), lerp(0.27, 0.46, lift) + up, lerp(1.25, Math.sin(a) * 0.34 * swirl + 0.1, lift));
      pestle.current.rotation.set(lerp(-1.5, 0.12 * Math.sin(a), lift), 0, lerp(0.75, -0.42 + 0.1 * Math.cos(a), lift));
    }
    if (pasteRef.current) {
      pasteRef.current.visible = g > 0.01;
      const r = lerp(0.35, 1.3, g);
      pasteRef.current.scale.set(r, 1, r);
      pasteRef.current.position.y = lerp(0.3, 0.62, g);
      pasteRef.current.rotation.y = v * 5;
    }
  });
  return (
    <>
      <mesh geometry={bowl} material={stone} castShadow receiveShadow />
      <mesh ref={pasteRef} geometry={blob} material={pasteMat} receiveShadow visible={false} />
      <group ref={pestle}><mesh geometry={stick} material={stone} castShadow receiveShadow /></group>
    </>
  );
}

function Table() {
  const teak = useTexture("/tex/teak.webp");
  const fade = useMemo(() => {
    teak.colorSpace = THREE.SRGBColorSpace;
    teak.wrapS = teak.wrapT = THREE.MirroredRepeatWrapping;
    teak.repeat.set(1.5, 2.2);
    teak.anisotropy = 8;
    const c = document.createElement("canvas"); c.width = c.height = 512;
    const g = c.getContext("2d")!, r = g.createRadialGradient(256, 256, 60, 256, 256, 252);
    r.addColorStop(0, "#fff"); r.addColorStop(0.3, "#b5b5b5"); r.addColorStop(0.6, "#333"); r.addColorStop(1, "#000");
    g.fillStyle = r; g.fillRect(0, 0, 512, 512);
    return new THREE.CanvasTexture(c);
  }, [teak]);
  return (
    <mesh rotation-x={-Math.PI / 2} position-y={-0.01} receiveShadow>
      <planeGeometry args={[12, 12]} />
      <meshStandardMaterial map={teak} alphaMap={fade} transparent roughness={0.5} envMapIntensity={0.5} />
    </mesh>
  );
}

function Rig({ p }: P) {
  const { camera, size } = useThree();
  useFrame(({ pointer }, dt) => {
    const asp = size.width / size.height;
    const far = asp < 1.15 ? 1 + (1.15 - asp) * 0.95 : 1;
    const g = ss(p.current, 0.6, 0.95);
    const a = lerp(-0.1, 0.2, p.current) + pointer.x * 0.05;
    const dist = lerp(8.4, 6.9, g) * far, h = lerp(3.7, 5.0, g) * far;
    const k = 1 - Math.exp(-dt * 5);
    camera.position.lerp(new THREE.Vector3(Math.sin(a) * dist, h - pointer.y * 0.15, Math.cos(a) * dist), k);
    camera.lookAt(0, lerp(1.35, 0.62, g), 0);
  });
  return null;
}

export default function SpiceScene({ p, active }: P & { active: boolean }) {
  return (
    <Canvas shadows="percentage" dpr={[1, 1.6]} frameloop={active ? "always" : "never"} camera={{ position: [-0.8, 3.7, 8.4], fov: 33 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.08; }} style={{ touchAction: "pan-y" }}>
      <Rig p={p} />
      <directionalLight position={[-4.5, 7.5, 4]} intensity={3.5} color="#ffeccd" castShadow shadow-mapSize={[1536, 1536]} shadow-camera-left={-4.5} shadow-camera-right={4.5} shadow-camera-top={4.5} shadow-camera-bottom={-4.5} shadow-bias={-0.0006} shadow-normalBias={0.03} shadow-radius={5} />
      <directionalLight position={[5, 3, -4]} intensity={0.9} color="#cfe6c4" />
      <Environment resolution={128} frames={1}>
        <color attach="background" args={["#1d2415"]} />
        <Lightformer form="rect" intensity={3.2} color="#fff1da" position={[-4, 5, 3]} scale={[5, 4, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.3} color="#dcebd0" position={[5, 3, -2]} scale={[3, 5, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={0.7} color="#ffd9a0" position={[0, 2, 6]} scale={[7, 2, 1]} target={[0, 0, 0]} />
      </Environment>
      <Suspense fallback={null}>
        <Table />
        <Stoneware p={p} />
        <Chillies p={p} />
        {items.map((it, i) => <Ingredient key={it.name} it={it} p={p} seed={i + 1} />)}
      </Suspense>
    </Canvas>
  );
}
