"use client";
import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { ExtrudeGeometry, MathUtils, Shape, type Group } from "three";
import { pointer } from "@/lib/pointer";

type V3 = [number, number, number];
type BallProps = { r: number; at: V3; c: string; s?: V3; rough?: number };

export const Ball = ({ r, at, c, s = [1, 1, 1], rough = 0.85 }: BallProps) => (
  <mesh position={at} scale={s}>
    <sphereGeometry args={[r, 32, 24]} />
    <meshStandardMaterial color={c} roughness={rough} />
  </mesh>
);
const Limb = ({ r, l, at, turn, c }: { r: number; l: number; at: V3; turn: V3; c: string }) => (
  <mesh position={at} rotation={turn}>
    <capsuleGeometry args={[r, l, 10, 24]} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
const both = [-1, 1];
const FUR = "#d9965a";
const CREAM = "#ffe6c4";
const PINK = "#ff9db6";
const DARK = "#38285a";

export function Teddy() {
  const head = useRef<Group>(null);
  const eyes = useRef<Group>(null);
  const arm = useRef<Group>(null);
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    if (head.current) {
      head.current.rotation.y = MathUtils.damp(head.current.rotation.y, pointer.x * 0.55, 4, dt);
      head.current.rotation.x = MathUtils.damp(head.current.rotation.x, -pointer.y * 0.28, 4, dt);
      head.current.rotation.z = Math.sin(t * 0.9) * 0.04;
    }
    if (eyes.current) eyes.current.scale.y = t % 4 > 3.88 ? 0.1 : 1;
    if (arm.current) arm.current.rotation.z = Math.sin(t * 2.4) * 0.16;
  });
  return (
    <group>
      <Ball r={1} at={[0, 1.1, 0]} s={[1.05, 1.1, 0.95]} c={FUR} />
      <Ball r={0.74} at={[0, 1.05, 0.4]} s={[1, 1.05, 0.8]} c={CREAM} />
      <group ref={head} position={[0, 2.65, 0]}>
        <Ball r={0.94} at={[0, 0, 0]} s={[1.1, 0.98, 0.95]} c={FUR} />
        <Ball r={0.42} at={[0, -0.22, 0.7]} s={[1.12, 0.82, 0.75]} c={CREAM} />
        <Ball r={0.13} at={[0, -0.06, 1.01]} s={[1.35, 0.95, 0.8]} c={DARK} rough={0.25} />
        <mesh position={[0, -0.24, 1]} rotation={[0.25, 0, Math.PI]}>
          <torusGeometry args={[0.11, 0.022, 8, 20, Math.PI]} />
          <meshStandardMaterial color={DARK} />
        </mesh>
        <group ref={eyes} position={[0, 0.16, 0]}>
          {both.map((x) => <group key={x}><Ball r={0.105} at={[x * 0.34, 0, 0.83]} c={DARK} rough={0.15} /><Ball r={0.035} at={[x * 0.34 + 0.04, 0.045, 0.92]} c="#ffffff" /></group>)}
        </group>
        {both.map((x) => (
          <group key={x}>
            <Ball r={0.35} at={[x * 0.74, 0.7, -0.05]} c={FUR} />
            <Ball r={0.22} at={[x * 0.75, 0.71, 0.17]} s={[1, 1, 0.6]} c={PINK} />
            <Ball r={0.15} at={[x * 0.6, -0.14, 0.66]} s={[1, 0.8, 0.4]} c={PINK} />
          </group>
        ))}
      </group>
      <Limb r={0.29} l={0.6} at={[-1.05, 1.25, 0.32]} turn={[-0.5, 0, -0.55]} c={FUR} />
      <group ref={arm} position={[0.85, 1.6, 0.2]}><Limb r={0.29} l={0.65} at={[0.42, 0.38, 0.05]} turn={[0, 0, -0.85]} c={FUR} /></group>
      {both.map((x) => (
        <group key={x}>
          <Limb r={0.37} l={0.45} at={[x * 0.64, 0.38, 0.85]} turn={[Math.PI / 2, 0, x * -0.15]} c={FUR} />
          <Ball r={0.26} at={[x * 0.68, 0.4, 1.4]} s={[1, 1, 0.3]} c={CREAM} />
          <Ball r={0.25} at={[x * 0.27, 1.88, 0.86]} s={[1.15, 0.8, 0.5]} c="#e8487c" />
        </group>
      ))}
      <Ball r={0.13} at={[0, 1.88, 0.95]} c="#ffbe2e" />
    </group>
  );
}

const Box = ({ size, at, c, turn = 0 }: { size: V3; at: V3; c: string; turn?: number }) => (
  <RoundedBox args={size} position={at} rotation={[0, turn, 0]} radius={Math.min(...size) * 0.16} smoothness={4}>
    <meshStandardMaterial color={c} roughness={0.55} />
  </RoundedBox>
);

export const Blocks = () => (
  <group>
    <Box size={[0.9, 0.9, 0.9]} at={[-0.5, 0.45, 0]} c="#4fa9dc" turn={0.1} />
    <Box size={[0.9, 0.9, 0.9]} at={[0.52, 0.45, 0.05]} c="#e8487c" turn={-0.15} />
    <Box size={[0.9, 0.9, 0.9]} at={[0, 1.36, 0]} c="#ffbe2e" turn={0.35} />
    <mesh position={[0, 2.13, 0]}><coneGeometry args={[0.5, 0.65, 32]} /><meshStandardMaterial color="#58b98a" roughness={0.55} /></mesh>
  </group>
);

export function Car() {
  const wheels = useRef<Group>(null);
  useFrame((_, dt) => wheels.current?.children.forEach((w) => (w.rotation.z -= dt * 2.5)));
  return (
    <group>
      <Box size={[2.1, 0.55, 1.1]} at={[0, 0.58, 0]} c="#e8487c" />
      <Box size={[1.1, 0.55, 0.95]} at={[-0.12, 1.05, 0]} c="#dff4fd" />
      <Box size={[1.16, 0.12, 1]} at={[-0.12, 1.34, 0]} c="#e8487c" />
      {both.map((z) => <Ball key={z} r={0.12} at={[1.02, 0.64, z * 0.33]} c="#ffe89a" />)}
      <mesh position={[-0.85, 1.25, 0.3]}><cylinderGeometry args={[0.02, 0.02, 0.9]} /><meshStandardMaterial color={DARK} /></mesh>
      <Ball r={0.09} at={[-0.85, 1.72, 0.3]} c="#ffbe2e" />
      <group ref={wheels}>
        {[[-0.65, 0.55], [0.65, 0.55], [-0.65, -0.55], [0.65, -0.55]].map(([x, z]) => (
          <group key={`${x}${z}`} position={[x, 0.33, z]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.33, 0.33, 0.24, 28]} /><meshStandardMaterial color={DARK} roughness={0.7} /></mesh>
            <Box size={[0.34, 0.12, 0.3]} at={[0, 0, 0]} c="#ffbe2e" />
          </group>
        ))}
      </group>
    </group>
  );
}

const starShape = new Shape();
for (let i = 0; i < 10; i++) {
  const r = i % 2 ? 0.24 : 0.5;
  const a = (i * Math.PI) / 5 + Math.PI / 2;
  starShape[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r);
}
const starGeometry = new ExtrudeGeometry(starShape, { depth: 0.12, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 4 }).center();

export const Star = ({ c = "#ffbe2e" }: { c?: string }) => (
  <mesh geometry={starGeometry}><meshStandardMaterial color={c} roughness={0.4} /></mesh>
);

export const Balloon = ({ c = "#e8487c" }: { c?: string }) => (
  <group>
    <Ball r={0.5} at={[0, 0, 0]} s={[1, 1.18, 1]} c={c} rough={0.2} />
    <mesh position={[0, -0.63, 0]}><coneGeometry args={[0.09, 0.13, 16]} /><meshStandardMaterial color={c} /></mesh>
    <mesh position={[0, -1.3, 0]}><cylinderGeometry args={[0.012, 0.012, 1.3]} /><meshStandardMaterial color="#8a7aa5" /></mesh>
  </group>
);

export const Cloud = () => (
  <group>
    <Ball r={0.5} at={[0, 0.1, 0]} c="#ffffff" /><Ball r={0.36} at={[-0.5, -0.05, 0]} c="#ffffff" />
    <Ball r={0.4} at={[0.5, -0.03, 0]} c="#ffffff" /><Ball r={0.26} at={[0.92, -0.12, 0]} c="#ffffff" />
  </group>
);

export const Bubble = ({ c = "#d9c5ff" }: { c?: string }) => (
  <group>
    <mesh><sphereGeometry args={[0.3, 28, 20]} /><meshStandardMaterial color={c} transparent opacity={0.42} roughness={0.05} depthWrite={false} /></mesh>
    <Ball r={0.05} at={[-0.12, 0.13, 0.2]} c="#ffffff" />
  </group>
);

export const Rainbow = () => (
  <group>
    {["#ff9db6", "#ffd766", "#8ed8ab", "#8ccdf0", "#c3a6ff"].map((c, i) => (
      <mesh key={c} position={[0, 0, 0]}><torusGeometry args={[2.9 - i * 0.3, 0.155, 14, 64, Math.PI]} /><meshStandardMaterial color={c} roughness={0.7} /></mesh>
    ))}
  </group>
);

export const Lights = () => (
  <>
    <hemisphereLight args={["#fffaff", "#ffd9b8", 1.75]} />
    <directionalLight position={[4, 7, 6]} intensity={1.6} />
  </>
);
