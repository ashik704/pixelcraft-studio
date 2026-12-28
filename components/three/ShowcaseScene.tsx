"use client";
import { ContactShadows } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { MathUtils, type Group } from "three";
import type { ArtKind } from "@/components/Art";
import { pointer } from "@/lib/pointer";
import type { SceneProps } from "./Stage";
import { Blocks, Car, Lights, Star, Teddy } from "./Toys";

function Toy({ kind, x, i, size, awake }: { kind: ArtKind; x: number; i: number; size: number; awake: boolean }) {
  const ref = useRef<Group>(null);
  const spin = useRef(0);
  useFrame(({ clock, gl }, dt) => {
    const g = ref.current;
    if (!g) return;
    const box = gl.domElement.getBoundingClientRect();
    // 0 when the stage enters at the bottom of the window, 1 when it leaves at the top
    const seen = MathUtils.clamp((window.innerHeight - box.top) / (window.innerHeight + box.height), 0, 1);
    const t = clock.elapsedTime;
    spin.current = awake ? spin.current + dt * 2.6 : MathUtils.damp(spin.current, Math.round(spin.current / (Math.PI * 2)) * Math.PI * 2, 4, dt);
    g.rotation.y = MathUtils.damp(g.rotation.y, (0.5 - seen) * 2.4 + pointer.x * 0.7 + spin.current, 6, dt);
    g.rotation.x = MathUtils.damp(g.rotation.x, -pointer.y * 0.12, 4, dt);
    g.position.x = MathUtils.damp(g.position.x, x + pointer.x * 0.2, 4, dt);
    g.position.y = awake ? Math.abs(Math.sin(t * 5)) * 0.55 : MathUtils.damp(g.position.y, Math.max(0, Math.sin(t * 1.3 + i * 2)) * 0.1, 6, dt);
  });
  return (
    <group ref={ref} position={[x, 0, 0]} scale={size}>
      {kind === "teddy" ? <group scale={0.72}><Teddy /></group> : kind === "blocks" ? <Blocks /> : kind === "car" ? <Car /> : <group position={[0, 1.2, 0]} scale={1.900}><Star /></group>}
    </group>
  );
}

function Row({ kinds, active, light }: { kinds: ArtKind[]; active: number; light: boolean }) {
  const width = useThree((s) => s.viewport.width);
  const step = Math.min(width, 12) / kinds.length;
  return (
    <>
      <Lights />
      <group position={[0, -1.35, 0]}>
        {kinds.map((kind, i) => <Toy key={i} kind={kind} i={i} x={(i - (kinds.length - 1) / 2) * step} size={Math.min(1, step / 2.9)} awake={active === i} />)}
        {!light && <ContactShadows position={[0, -0.02, 0]} scale={14} far={3} blur={2.2} opacity={0.35} color="#5a3f8f" resolution={256} />}
      </group>
    </>
  );
}

export default function ShowcaseScene({ light, moving, onReady, kinds = [], active = -1 }: SceneProps) {
  return (
    <Canvas flat dpr={[1, 2]} frameloop={moving ? "always" : "demand"} camera={{ position: [0, 0.9, 8], fov: 34 }} gl={{ antialias: !light, alpha: true }} onCreated={onReady}>
      <Row kinds={kinds} active={active} light={light} />
    </Canvas>
  );
}
