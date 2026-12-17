"use client";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { chilliGeometry, usePhotoSolid } from "./SpiceScene";

type V = [number, number, number];
type Kind = "turmeric" | "garlic" | "shallots" | "chilli";
/** `foot` is where the object touches the counter, `w` how wide its shadow is. */
type Spot = { kind: Kind; x: number; z: number; rot: V; size: number; bend?: number };
const FOOT: Record<Kind, [foot: number, w: number]> = { turmeric: [0.44, 0.8], garlic: [0.28, 0.95], shallots: [0.22, 0.95], chilli: [0.07, 1.15] };
const GROUND = -1.3;
const wide: Spot[] = [
  { kind: "turmeric", x: 0.9, z: -0.4, rot: [-0.08, -0.22, 0.06], size: 2.65 },
  { kind: "garlic", x: -0.45, z: 0, rot: [-0.08, 0.12, -0.04], size: 2.5 },
  { kind: "shallots", x: -1.35, z: 0.55, rot: [-0.1, 0.25, 0.05], size: 1.75 },
  { kind: "chilli", x: 0.95, z: 0.85, rot: [0.15, -0.2, 0.12], size: 1.45, bend: 1 },
];
const tall: Spot[] = [
  { kind: "turmeric", x: 0.3, z: -0.5, rot: [-0.08, -0.2, 0.06], size: 2.7 },
  { kind: "garlic", x: -0.35, z: 0.1, rot: [-0.08, 0.12, -0.04], size: 2 },
  { kind: "shallots", x: 0.5, z: 0.6, rot: [-0.1, -0.2, 0.05], size: 1.5 },
];

let soft: THREE.CanvasTexture | undefined;
function softShadow() {
  if (soft) return soft;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!, f = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  f.addColorStop(0, "rgba(30,24,10,1)"); f.addColorStop(0.45, "rgba(30,24,10,.55)"); f.addColorStop(1, "rgba(30,24,10,0)");
  g.fillStyle = f; g.fillRect(0, 0, 128, 128);
  return (soft = new THREE.CanvasTexture(c));
}

/** Drops in, hovers, leans towards the pointer and turns with the scroll. */
function Float({ spot, n, still, children }: { spot: Spot; n: number; still: boolean; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const shade = useRef<THREE.Mesh>(null);
  const [foot, w] = FOOT[spot.kind];
  const base = GROUND - spot.z * 0.16 + foot * spot.size;
  const born = useRef(0);
  const lean = useRef({ x: 0, y: 0 });
  useFrame(({ clock }, dt) => {
    const o = ref.current;
    if (!o) return;
    const t = clock.elapsedTime;
    born.current ||= t;
    const k = still ? 1 : THREE.MathUtils.clamp((t - born.current - n * 0.13) / 1.1, 0, 1);
    const inn = 1 - Math.pow(1 - k, 3), over = Math.sin(inn * Math.PI) * 0.16;
    const s = Math.min(1, scrollY / (innerHeight * 0.75));
    const e = 1 - Math.exp(-dt * 4);
    lean.current.x += (mouse.x - lean.current.x) * e;
    lean.current.y += (mouse.y - lean.current.y) * e;
    const hover = (1 + Math.sin(t * 0.9 + n * 1.9)) * 0.025;
    o.position.set(
      spot.x + lean.current.x * (0.04 + n * 0.02),
      base + (1 - inn) * 2.6 + over + hover,
      spot.z
    );
    o.rotation.set(
      spot.rot[0] + lean.current.y * 0.28 + s * 0.25,
      spot.rot[1] + lean.current.x * 0.5 + Math.sin(t * 0.55 + n) * 0.16 + s * (n % 2 ? -0.7 : 0.8),
      spot.rot[2] + (1 - inn) * (n % 2 ? 1.6 : -1.6) + s * (n % 2 ? 0.16 : -0.16)
    );
    o.scale.setScalar(spot.size * Math.max(0.001, Math.min(1, k * 4)));
    const m = shade.current!;
    m.position.x = o.position.x + 0.06;
    (m.material as THREE.MeshBasicMaterial).opacity = 0.62 * inn * inn * inn * (1 - hover * 4);
  });
  return (
    <>
      <mesh ref={shade} position={[spot.x, GROUND - spot.z * 0.16 + 0.02, spot.z - 0.3]} scale={[spot.size * w, spot.size * 0.2, 1]} renderOrder={-1}>
        <planeGeometry />
        <meshBasicMaterial map={softShadow()} transparent depthWrite={false} opacity={0} toneMapped={false} />
      </mesh>
      <group ref={ref}>{children}</group>
    </>
  );
}

const mouse = { x: 0, y: 0 };
function usePointer() {
  useEffect(() => {
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1; } };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
}

function Photo({ name }: { name: string }) {
  const { front, back, mat: rich } = usePhotoSolid(name, 0.22, `${name}-cut`, 64);
  // A plain material compiles far faster; premultiplied alpha keeps the cut edge clean on a light page.
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: rich.map, alphaTest: 0.5, alphaToCoverage: true, roughness: 0.6, premultipliedAlpha: true }), [rich]);
  useEffect(() => () => { front.dispose(); back.dispose(); mat.dispose(); }, [front, back, mat]);
  return (
    <>
      <mesh geometry={front} material={mat} />
      <mesh geometry={back} material={mat} />
    </>
  );
}

function Chilli({ bend }: { bend: number }) {
  const g = useMemo(() => ({
    body: chilliGeometry(bend),
    stem: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.47, 0.02, 0), new THREE.Vector3(-0.6, 0.05, 0), new THREE.Vector3(-0.72, 0.13, 0.02)]), 14, 0.02, 8),
    cap: new THREE.SphereGeometry(0.062, 18, 12),
  }), [bend]);
  useEffect(() => () => Object.values(g).forEach((x) => x.dispose()), [g]);
  return (
    <>
      <mesh geometry={g.body}><meshStandardMaterial color="#c2120a" roughness={0.3} /></mesh>
      <mesh geometry={g.stem}><meshStandardMaterial color="#49661d" roughness={0.6} /></mesh>
      <mesh geometry={g.cap} position={[-0.485, 0.02, 0]} scale={[0.55, 1, 1]}><meshStandardMaterial color="#49661d" roughness={0.6} /></mesh>
    </>
  );
}

function Spread({ still }: { still: boolean }) {
  usePointer();
  const { viewport, size } = useThree();
  const narrow = size.width / size.height < 1.12;
  const spots = narrow ? tall : wide;
  return (
    <group scale={Math.min(viewport.width / (narrow ? 2.85 : 5), viewport.height / (narrow ? 3.2 : 3.45))} position={[narrow ? 0 : viewport.width * 0.02, viewport.height * 0.055, 0]}>
      {spots.map((p, n) => (
        <Float key={`${p.kind}${narrow}`} spot={p} n={n} still={still}>
          {p.kind === "chilli" ? <Chilli bend={p.bend!} /> : <Photo name={p.kind} />}
        </Float>
      ))}
    </group>
  );
}

/** Compiles the shaders off the main thread, then lets the spices drop in. */
function Warm({ onReady }: { onReady: () => void }) {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    let live = true;
    gl.compileAsync(scene, camera).then(() => live && onReady());
    return () => { live = false; };
  }, [gl, scene, camera, onReady]);
  return null;
}

export default function HeroScene({ active, settled, onReady }: { active: boolean; settled: boolean; onReady: () => void }) {
  const [warm, setWarm] = useState(false);
  const [still] = useState(settled); // replacing the picture: start in place instead of dropping in
  const ready = useCallback(() => { setWarm(true); requestAnimationFrame(() => requestAnimationFrame(onReady)); }, [onReady]);
  return (
    <Canvas dpr={[1, 1.75]} frameloop={active && warm ? "always" : "never"} camera={{ position: [0, 0, 9], fov: 24 }} gl={{ antialias: true, alpha: true }} onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15; }}>
      <hemisphereLight args={["#fffaf0", "#b9b596", 1.9]} />
      <directionalLight position={[-3, 5, 7]} intensity={3.1} color="#fff0d8" />
      <directionalLight position={[5, 2, 5]} intensity={0.7} />
      <Suspense fallback={null}><Spread still={still} /><Warm onReady={ready} /></Suspense>
    </Canvas>
  );
}
