"use client";

import { pods } from "@/lib/content";
import { useFrame } from "@react-three/fiber";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

type PodSpec = {
  slug: string;
  rest: [number, number, number];
  burst: [number, number, number];
  kind: "mill" | "gate" | "bench" | "tray";
  brass: string;
};

const SPECS: PodSpec[] = [
  { slug: "neuroread", rest: [0.55, 1.35, 0.2], burst: [2.4, 2.1, 0.6], kind: "mill", brass: "#c4a35a" },
  { slug: "contextmind", rest: [-0.45, 0.45, 0.35], burst: [-2.5, 0.8, 1.1], kind: "gate", brass: "#4e8f78" },
  { slug: "dataforge", rest: [0.35, -0.35, -0.15], burst: [2.2, -1.3, -0.8], kind: "bench", brass: "#b57a3c" },
  { slug: "flora", rest: [-0.2, -1.25, 0.1], burst: [-1.8, -2.2, 0.9], kind: "tray", brass: "#8b3a2a" },
];

function metal(color: string, hover: boolean) {
  return (
    <meshStandardMaterial
      color={hover ? "#e8d9a8" : color}
      metalness={0.88}
      roughness={hover ? 0.18 : 0.32}
      emissive={hover ? color : "#000000"}
      emissiveIntensity={hover ? 0.22 : 0}
    />
  );
}

function Mill({ color, hover }: { color: string; hover: boolean }) {
  return (
    <group>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, i * 0.18 - 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.28 - i * 0.04, 0.32 - i * 0.04, 0.12, 6]} />
          {metal(color, hover)}
        </mesh>
      ))}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.22, 0.03, 8, 16]} />
        {metal("#2a322c", hover)}
      </mesh>
    </group>
  );
}

function Gate({ color, hover }: { color: string; hover: boolean }) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[0.7, 0.55, 0.18]} />
        {metal(color, hover)}
      </mesh>
      <mesh position={[0, 0, 0.12]}>
        <boxGeometry args={[0.42, 0.32, 0.04]} />
        {metal("#0b0e0c", hover)}
      </mesh>
      <mesh position={[0.28, 0.22, 0.05]} rotation={[0, 0, Math.PI / 5]}>
        <boxGeometry args={[0.22, 0.04, 0.04]} />
        {metal("#c4a35a", hover)}
      </mesh>
    </group>
  );
}

function Bench({ color, hover }: { color: string; hover: boolean }) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[0.62, 0.08, 0.62]} />
        {metal(color, hover)}
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <octahedronGeometry args={[0.22, 0]} />
        {metal("#d8c48a", hover)}
      </mesh>
      <mesh position={[-0.22, 0.12, 0.22]}>
        <boxGeometry args={[0.08, 0.28, 0.08]} />
        {metal("#2a322c", hover)}
      </mesh>
    </group>
  );
}

function Tray({ color, hover }: { color: string; hover: boolean }) {
  return (
    <group>
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.06, 24]} />
        {metal(color, hover)}
      </mesh>
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2.4, 0, 0]}>
        <ringGeometry args={[0.12, 0.22, 20]} />
        {metal("#c4a35a", hover)}
      </mesh>
    </group>
  );
}

function PodBody({ kind, color, hover }: { kind: PodSpec["kind"]; color: string; hover: boolean }) {
  if (kind === "mill") return <Mill color={color} hover={hover} />;
  if (kind === "gate") return <Gate color={color} hover={hover} />;
  if (kind === "bench") return <Bench color={color} hover={hover} />;
  return <Tray color={color} hover={hover} />;
}

export function Chassis({
  explode,
  reduced,
}: {
  explode: number;
  reduced: boolean;
}) {
  const router = useRouter();
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Group>(null);
  const [hot, setHot] = useState<string | null>(null);
  const pointer = useMemo(() => new THREE.Vector2(), []);

  useFrame((state, dt) => {
    if (reduced) return;
    pointer.x = state.pointer.x;
    pointer.y = state.pointer.y;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(
        group.current.rotation.y,
        pointer.x * 0.35,
        4,
        dt,
      );
      group.current.rotation.x = THREE.MathUtils.damp(
        group.current.rotation.x,
        -pointer.y * 0.18,
        4,
        dt,
      );
    }
    if (core.current) core.current.rotation.y += dt * 0.35;
  });

  return (
    <group ref={group} rotation={[0.18, -0.4, 0.08]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.05, 0]}>
        <circleGeometry args={[3.4, 48]} />
        <meshStandardMaterial color="#0f1310" metalness={0.2} roughness={0.9} />
      </mesh>
      <group ref={core}>
        <mesh>
          <cylinderGeometry args={[0.18, 0.22, 3.4, 6]} />
          <meshStandardMaterial color="#3a4038" metalness={0.7} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.72, 0]}>
          <cylinderGeometry args={[0.28, 0.18, 0.16, 6]} />
          <meshStandardMaterial color="#c4a35a" metalness={0.9} roughness={0.22} />
        </mesh>
        <mesh position={[0, -1.72, 0]}>
          <cylinderGeometry args={[0.3, 0.26, 0.18, 6]} />
          <meshStandardMaterial color="#4e8f78" metalness={0.55} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <torusGeometry args={[0.42, 0.035, 8, 6]} />
          <meshStandardMaterial color="#c4a35a" metalness={0.85} roughness={0.3} />
        </mesh>
      </group>

      {SPECS.map((spec) => {
        const t = explode;
        const x = spec.rest[0] + (spec.burst[0] - spec.rest[0]) * t;
        const y = spec.rest[1] + (spec.burst[1] - spec.rest[1]) * t;
        const z = spec.rest[2] + (spec.burst[2] - spec.rest[2]) * t;
        const hover = hot === spec.slug;
        const meta = pods.find((p) => p.slug === spec.slug);
        return (
          <group key={spec.slug} position={[x, y, z]}>
            <mesh
              position={[
                -spec.rest[0] * (1 - t) * 0.2,
                -spec.rest[1] * (1 - t) * 0.05,
                0,
              ]}
            >
              <cylinderGeometry args={[0.02, 0.02, 0.9 + t * 1.1, 6]} />
              <meshStandardMaterial color="#2a322c" metalness={0.6} roughness={0.5} />
            </mesh>
            <group
              onPointerOver={(e) => {
                e.stopPropagation();
                setHot(spec.slug);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHot(null);
                document.body.style.cursor = "auto";
              }}
              onClick={(e) => {
                e.stopPropagation();
                router.push(`/systems/${spec.slug}`);
              }}
            >
              <PodBody kind={spec.kind} color={spec.brass} hover={hover} />
            </group>
            {t > 0.35 && meta ? (
              <group position={[0.15, 0.42, 0]}>
                {/* labels are DOM in HUD; keep a brass pin */}
                <mesh>
                  <sphereGeometry args={[0.035, 8, 8]} />
                  <meshStandardMaterial color="#c4a35a" />
                </mesh>
              </group>
            ) : null}
          </group>
        );
      })}
    </group>
  );
}
