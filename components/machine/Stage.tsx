"use client";

import { Chassis } from "@/components/machine/Chassis";
import { ContactShadows } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useState } from "react";

function Dolly({ reduced }: { reduced: boolean }) {
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    if (reduced) return;
    camera.position.set(0, 0.6, 11);
    gsap.to(camera.position, { z: 6.2, y: 0.35, duration: 1.8, ease: "power3.out" });
  }, [camera, reduced]);
  return null;
}

export function Stage({ explode, ready }: { explode: number; ready: boolean }) {
  const [reduced, setReduced] = useState(false);
  const [low, setLow] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.matchMedia("(max-width: 860px)").matches;
    setReduced(motion);
    setLow(narrow || motion);
  }, []);

  if (!ready) return <div className="skeleton" aria-hidden />;

  return (
    <Canvas
      dpr={low ? [1, 1.2] : [1, 1.6]}
      camera={{ position: [0, 0.35, 6.2], fov: 36 }}
      gl={{ antialias: !low, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <Dolly reduced={reduced} />
      <ambientLight intensity={0.22} />
      <spotLight position={[5, 7, 4]} intensity={70} color="#f3ead0" angle={0.45} penumbra={0.6} />
      <spotLight position={[-5, 2, -3]} intensity={28} color="#4e8f78" angle={0.5} penumbra={0.8} />
      <pointLight position={[0, -2, 3]} intensity={8} color="#c4a35a" />
      <Chassis explode={explode} reduced={reduced} />
      {!low ? <ContactShadows position={[0, -2.15, 0]} opacity={0.35} scale={12} blur={2.4} far={6} /> : null}
    </Canvas>
  );
}
