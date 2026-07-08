"use client";

/**
 * SpiderHero3D — a procedural 3D Spider-Man emblem (the classic chest spider),
 * built in Three.js with no external model files. A vertical pointed body with
 * eight tapering legs in glossy near-black, lit by spidey-red key + ink-blue
 * fill + a white rim. It bobs gently, tracks the pointer for parallax, and sits
 * inside a slowly spun radial web. Respects prefers-reduced-motion and degrades
 * to a static SVG crest on small screens / no-WebGL.
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* ── geometry ───────────────────────────────────────────────────────── */

/** The spider body — a vertical almond, pointed head (top) + long abdomen (bottom). */
function bodyGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, 0.92); // head point
  s.quadraticCurveTo(0.24, 0.42, 0.17, 0); // upper-right bulge
  s.quadraticCurveTo(0.13, -0.55, 0, -1.12); // taper → abdomen point
  s.quadraticCurveTo(-0.13, -0.55, -0.17, 0); // lower-left
  s.quadraticCurveTo(-0.24, 0.42, 0, 0.92); // back to head
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.09,
    bevelSize: 0.07,
    bevelSegments: 5,
  });
  geo.center();
  return geo;
}

/** Eight legs as smooth tubes — four control points each, fanning upper→lower. */
const LEG_PATHS: [number, number][][] = [
  [[0.12, 0.46], [0.46, 0.64], [0.82, 0.62], [1.04, 0.4]],
  [[0.14, 0.27], [0.56, 0.4], [0.97, 0.3], [1.18, 0.0]],
  [[0.14, 0.07], [0.6, 0.12], [1.06, -0.06], [1.22, -0.42]],
  [[0.12, -0.14], [0.55, -0.22], [0.96, -0.48], [1.06, -0.9]],
];

function legGeometries() {
  return LEG_PATHS.map((pts) => {
    const curve = new THREE.CatmullRomCurve3(
      pts.map(([x, y]) => new THREE.Vector3(x, y, 0)),
    );
    return new THREE.TubeGeometry(curve, 56, 0.055, 12, false);
  });
}

/* ── radial web backdrop ────────────────────────────────────────────── */

/** A faint spun web sitting behind the emblem — radial spokes + spiral rings. */
function webGeometry(spokes = 14, rings = 6, radius = 3.2) {
  const positions: number[] = [];
  const cx = 0;
  const cy = 0;
  // radial spokes
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    positions.push(cx, cy, 0, cx + Math.cos(a) * radius, cy + Math.sin(a) * radius, 0);
  }
  // concentric (slightly irregular) rings, segment by segment
  for (let r = 1; r <= rings; r++) {
    const rr = (r / rings) * radius;
    const seg = spokes;
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2;
      const a1 = ((i + 1) / seg) * Math.PI * 2;
      const j0 = 1 + Math.sin(a0 * 3 + r) * 0.04;
      const j1 = 1 + Math.sin(a1 * 3 + r) * 0.04;
      positions.push(
        cx + Math.cos(a0) * rr * j0, cy + Math.sin(a0) * rr * j0, 0,
        cx + Math.cos(a1) * rr * j1, cy + Math.sin(a1) * rr * j1, 0,
      );
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return g;
}

function Web() {
  const ref = useRef<THREE.LineSegments>(null);
  const geo = useMemo(() => webGeometry(), []);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * 0.02;
  });
  return (
    <lineSegments ref={ref} position={[0, 0, -1.4]} geometry={geo}>
      <lineBasicMaterial color="#8a8276" transparent opacity={0.16} />
    </lineSegments>
  );
}

/* ── the emblem ─────────────────────────────────────────────────────── */

function Emblem({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const body = useMemo(bodyGeometry, []);
  const legs = useMemo(legGeometries, []);
  const { pointer } = useThree();

  useFrame((state) => {
    if (!group.current) return;
    if (reduced) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
      return;
    }
    const ty = pointer.x * 0.5;
    const tx = -pointer.y * 0.3;
    group.current.rotation.y += (ty - group.current.rotation.y) * 0.06;
    group.current.rotation.x += (tx - group.current.rotation.x) * 0.06;
  });

  // Single shared material — glossy, dark, faintly red-hot in the recesses.
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0c0c10",
        roughness: 0.28,
        metalness: 0.72,
        emissive: new THREE.Color("#3a0a08"),
        emissiveIntensity: 0.3,
      }),
    [],
  );

  return (
    <group ref={group} scale={1.05}>
      <mesh geometry={body} material={material} />
      {[1, -1].map((side) => (
        <group key={side} scale={[side, 1, 1]}>
          {legs.map((g, i) => (
            <mesh key={i} geometry={g} material={material} />
          ))}
        </group>
      ))}
    </group>
  );
}

/* ── static fallback crest (SSR / no-WebGL / mobile) ────────────────── */

export function SpiderCrest({ className }: { className?: string }) {
  return (
    <svg viewBox="-130 -130 260 260" className={className} aria-hidden role="img">
      {/* web backdrop */}
      <g stroke="rgb(var(--fg) / 0.14)" strokeWidth="1" fill="none">
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * Math.PI * 2;
          return <line key={i} x1={0} y1={0} x2={Math.cos(a) * 118} y2={Math.sin(a) * 118} />;
        })}
        {[40, 64, 88, 112].map((r) => (
          <circle key={r} cx={0} cy={0} r={r} />
        ))}
      </g>
      {/* spider crest */}
      <g fill="rgb(var(--fg))">
        <path d="M0 -78 C 22 -34 16 0 14 4 C 12 40 6 72 0 96 C -6 72 -12 40 -14 4 C -16 0 -22 -34 0 -78 Z" />
        {[1, -1].map((s) =>
          [
            "M6 -40 C 38 -54 70 -52 90 -34",
            "M8 -22 C 46 -34 82 -26 100 0",
            "M8 -6 C 50 -10 90 5 104 36",
            "M6 12 C 46 18 82 40 90 76",
          ].map((d, i) => (
            <path
              key={`${s}-${i}`}
              d={d}
              transform={s === -1 ? "scale(-1,1)" : undefined}
              stroke="rgb(var(--fg))"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
            />
          )),
        )}
      </g>
    </svg>
  );
}

/* ── canvas ─────────────────────────────────────────────────────────── */

export default function SpiderHero3D({ className }: { className?: string }) {
  const [reduced, setReduced] = useState(false);
  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);

    // Only mount the WebGL canvas on capable, wide-enough viewports.
    const wide = window.matchMedia("(min-width: 768px)").matches;
    let webgl = false;
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }
    setCanRender(wide && webgl);

    return () => mq.removeEventListener("change", set);
  }, []);

  if (!canRender) {
    return (
      <div className={className}>
        <SpiderCrest className="h-full w-full opacity-90" />
      </div>
    );
  }

  return (
    <div className={className}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.6], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={reduced ? "demand" : "always"}
      >
        <ambientLight intensity={0.45} />
        {/* spidey-red key */}
        <pointLight position={[3.5, 2.5, 4]} intensity={70} color="#ff4b3e" distance={22} />
        {/* ink-blue fill */}
        <pointLight position={[-4, -1.5, 2.5]} intensity={48} color="#4f7bff" distance={22} />
        {/* white rim from behind for the metal edge */}
        <pointLight position={[0, 1.5, -4]} intensity={42} color="#ffffff" distance={22} />
        {/* warm under-glow to separate from the backdrop */}
        <pointLight position={[0, -3, 2]} intensity={18} color="#ffb199" distance={16} />

        <Web />
        <Float speed={reduced ? 0 : 1.6} rotationIntensity={reduced ? 0 : 0.3} floatIntensity={reduced ? 0 : 0.7}>
          <Emblem reduced={reduced} />
        </Float>
      </Canvas>
    </div>
  );
}
