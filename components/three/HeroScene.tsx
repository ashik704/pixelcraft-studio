"use client";
import { ContactShadows } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, type ReactNode } from "react";
import { MathUtils, type Group } from "three";
import { pointer } from "@/lib/pointer";
import type { SceneProps } from "./Stage";
import { Ball, Balloon, Blocks, Bubble, Car, Cloud, Lights, Rainbow, Star, Teddy } from "./Toys";

// Thing, x and y as part of the screen (-1 to 1), depth, size. Phones show every second one.
const floating: [ReactNode, number, number, number, number][] = [
  [<Cloud key="0" />, -0.8, 0.86, -3, 0.9],
  [<Star key="1" />, -0.12, 0.78, -1, 0.6],
  [<Balloon key="2" />, 0.86, 0.62, -1, 0.95],
  [<Balloon key="3" c="#8d6be0" />, 0.7, 0.8, -2, 0.85],
  [<Star key="4" c="#ff86a6" />, 0.94, -0.05, 0.5, 0.45],
  [<Bubble key="5" c="#ffb6c8" />, 0.03, 0.3, 1, 0.8],
  [<Bubble key="6" />, -0.88, -0.62, 1, 1.1],
  [<Cloud key="7" />, 0.35, 0.95, -4, 1.1],
  [<Balloon key="8" c="#ffbe2e" />, 0.12, 0.66, -2, 0.75],
  [<Star key="9" />, -0.55, -0.82, 0, 0.55],
  [<Bubble key="10" c="#ffe89a" />, 0.55, 0.88, 1, 0.6],
  [<Bubble key="11" c="#ffffff" />, -0.3, -0.75, 1, 0.9],
];

function Floaty({ children, x, y, z, size, i }: { children: ReactNode; x: number; y: number; z: number; size: number; i: number }) {
  const ref = useRef<Group>(null);
  const width = useThree((s) => s.viewport.width);
  const spread = 1 - z * 0.11;
  const base = [(x * width * spread) / 2, 1.9 + y * 3 * spread];
  useFrame(({ clock }, dt) => {
    const g = ref.current;
    if (!g) return;
    const t = clock.elapsedTime + i * 1.7;
    const reach = 0.45 + (z + 4) * 0.12;
    g.position.x = MathUtils.damp(g.position.x, base[0] + pointer.x * reach, 2.5, dt);
    g.position.y = MathUtils.damp(g.position.y, base[1] + pointer.y * reach * 0.6 + Math.sin(t * 0.8) * 0.16 + (window.scrollY / window.innerHeight) * reach * 2.5, 2.5, dt);
    g.rotation.z = Math.sin(t * 0.6) * 0.14;
    g.rotation.y = Math.sin(t * 0.5) * 0.4;
  });
  return <group ref={ref} position={[base[0], base[1], z]} scale={size}>{children}</group>;
}

function World({ light }: { light: boolean }) {
  const { viewport, size } = useThree();
  const wide = size.width > 860;
  const world = useRef<Group>(null);
  const scale = wide ? Math.min(1.02, viewport.width / 10.5) : 0.66;
  useFrame(({ camera }, dt) => {
    camera.position.x = MathUtils.damp(camera.position.x, pointer.x * 0.6, 3, dt);
    camera.position.y = MathUtils.damp(camera.position.y, 2.3 + pointer.y * 0.3, 3, dt);
    camera.lookAt(0, 1.9, 0);
    if (world.current) world.current.rotation.y = MathUtils.damp(world.current.rotation.y, -0.12 + pointer.x * 0.12 + (window.scrollY / window.innerHeight) * 0.6, 3, dt);
  });
  return (
    <>
      <Lights />
      <Ball r={6} at={[-6, -2.4, -7]} s={[1.6, 0.42, 1]} c="#d3f1dd" />
      <Ball r={6} at={[7, -2.4, -8]} s={[1.6, 0.5, 1]} c="#c6ecd3" />
      <group ref={world} position={[wide ? viewport.width * 0.235 : 0, wide ? -0.55 : -0.95, 0]} rotation={[0, -0.12, 0]} scale={scale}>
        <Ball r={4.3} at={[0, -0.8, 0]} s={[1, 0.185, 0.8]} c="#a5dfb9" />
        <group position={[0, -0.1, -1.5]}><Rainbow /></group>
        <Teddy />
        <group position={[-2.15, -0.12, 0.5]} scale={0.62} rotation={[0, 0.4, 0]}><Blocks /></group>
        <group position={[2.15, -0.1, 0.9]} scale={0.6} rotation={[0, -0.6, 0]}><Car /></group>
        <Ball r={0.34} at={[-1.25, 0.25, 1.9]} c="#8d6be0" rough={0.3} />
        {!light && <ContactShadows position={[0, 0.03, 0.3]} scale={7} far={2.5} blur={2.4} opacity={0.4} color="#3f6b52" frames={1} resolution={256} />}
      </group>
      {floating.map(([thing, x, y, z, s], i) => (light && i % 2 ? null : <Floaty key={i} i={i} x={x} y={y} z={z} size={light ? s * 0.6 : s}>{thing}</Floaty>))}
    </>
  );
}

export default function HeroScene({ light, moving, onReady }: SceneProps) {
  return (
    <Canvas flat dpr={[1, 2]} frameloop={moving ? "always" : "demand"} camera={{ position: [0, 2.3, 9], fov: 38 }} gl={{ antialias: !light, alpha: true }} onCreated={onReady}>
      <World light={light} />
    </Canvas>
  );
}
