import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import {DoubleSide} from "three";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {PremiumCharacter} from "../graphics/PremiumCharacter";

/**
 * SamuraiVillageRemake
 * Code-authored Three.js environment for the 47.77s portrait reference.
 * All geometry and motion are deterministic from the Remotion frame.
 * Replace procedural hero actors with approved custom GLB assets as they become available.
 */

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};
const smooth = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});

const Wood = ({color = "#68402a"}: {color?: string}) => (
  <meshStandardMaterial color={color} roughness={0.86} />
);

const Roof: React.FC<{width: number; depth: number; y: number; color?: string; tiers?: number}> = ({
  width, depth, y, color = "#343b43", tiers = 1,
}) => (
  <group position={[0, y, 0]}>
    {Array.from({length: tiers}, (_, i) => {
      const scale = 1 - i * 0.18;
      const h = 0.2 + i * 0.035;
      return (
        <group key={i} position={[0, i * 0.46, 0]} scale={[scale, 1, scale]}>
          <mesh position={[0, 0, 0]} rotation={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[width, h, depth]} />
            <meshStandardMaterial color={color} roughness={0.74} metalness={0.08} />
          </mesh>
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * width * 0.48, 0.11, 0]} rotation={[0, 0, side * -0.18]} castShadow>
              <boxGeometry args={[0.24, 0.13, depth + 0.18]} />
              <meshStandardMaterial color={color} roughness={0.7} />
            </mesh>
          ))}
          {Array.from({length: Math.max(8, Math.round(width * 2))}, (_, j) => (
            <mesh key={j} position={[-width * 0.46 + (j / Math.max(7, Math.round(width * 2) - 1)) * width * 0.92, 0.13, depth * 0.5 + 0.012]}>
              <boxGeometry args={[0.045, 0.07, 0.035]} />
              <meshStandardMaterial color="#697078" roughness={0.62} />
            </mesh>
          ))}
        </group>
      );
    })}
  </group>
);

const TimberHouse: React.FC<{position: [number, number, number]; scale?: number; wall?: string}> = ({
  position, scale = 1, wall = "#b78a5c",
}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
      <boxGeometry args={[5.8, 3, 4.4]} />
      <meshStandardMaterial color={wall} roughness={0.92} />
    </mesh>
    <mesh position={[0, 0.36, 2.22]} castShadow>
      <boxGeometry args={[5.7, 0.16, 0.12]} />
      <Wood color="#39291f" />
    </mesh>
    {[-2.5, -1.28, 0, 1.28, 2.5].map((x) => (
      <mesh key={x} position={[x, 1.5, 2.26]} castShadow>
        <boxGeometry args={[0.16, 3.05, 0.16]} />
        <Wood color="#493020" />
      </mesh>
    ))}
    {[0.8, 1.9, 2.8].map((y) => (
      <mesh key={y} position={[0, y, 2.28]}>
        <boxGeometry args={[5.65, 0.12, 0.12]} />
        <Wood color="#493020" />
      </mesh>
    ))}
    {[-1.65, 1.65].map((x) => (
      <group key={x} position={[x, 1.35, 2.34]}>
        <mesh>
          <boxGeometry args={[1.05, 1.25, 0.035]} />
          <meshStandardMaterial color="#e2cba2" roughness={0.96} />
        </mesh>
        {[-0.33, 0, 0.33].map((dx) => (
          <mesh key={dx} position={[dx, 0, 0.025]}>
            <boxGeometry args={[0.035, 1.2, 0.02]} />
            <Wood color="#4b3021" />
          </mesh>
        ))}
      </group>
    ))}
    <Roof width={6.8} depth={5.25} y={3.08} color="#303a42" />
    <mesh position={[0, 0.09, 0]} castShadow>
      <boxGeometry args={[6.4, 0.18, 5.0]} />
      <Wood color="#4b3528" />
    </mesh>
  </group>
);

const Pagoda: React.FC = () => (
  <group position={[0, 0, -8]}>
    <mesh position={[0, 0.45, 0]} castShadow>
      <boxGeometry args={[7.6, 0.9, 7.2]} />
      <meshStandardMaterial color="#776b5c" roughness={0.88} />
    </mesh>
    {[0, 1, 2].map((level) => {
      const y = 1.05 + level * 2.15;
      const s = 1 - level * 0.17;
      return (
        <group key={level}>
          <mesh position={[0, y + 0.72, 0]} castShadow>
            <boxGeometry args={[4.4 * s, 1.45, 4.2 * s]} />
            <meshStandardMaterial color={level === 0 ? "#9b4937" : "#a64e39"} roughness={0.82} />
          </mesh>
          {[-1, 1].map((x) => [-1, 1].map((z) => (
            <mesh key={x + ":" + z} position={[x * 1.92 * s, y + 0.72, z * 1.82 * s]} castShadow>
              <boxGeometry args={[0.24, 1.55, 0.24]} />
              <Wood color="#4d2b23" />
            </mesh>
          )))}
          <Roof width={6.1 * s} depth={5.8 * s} y={y + 1.48} color="#303943" />
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 2.78 * s, y + 1.62, 0]} rotation={[0, 0, side * -0.28]} castShadow>
              <cylinderGeometry args={[0.045, 0.07, 1.3, 8]} />
              <Wood color="#573329" />
            </mesh>
          ))}
        </group>
      );
    })}
    <mesh position={[0, 9.2, 0]}>
      <cylinderGeometry args={[0.045, 0.09, 3.0, 8]} />
      <meshStandardMaterial color="#b28b54" metalness={0.62} roughness={0.34} />
    </mesh>
  </group>
);

const Bamboo: React.FC<{x: number; z: number; seed: number}> = ({x, z, seed}) => (
  <group position={[x, 0, z]}>
    {Array.from({length: 7}, (_, i) => {
      const dx = (i - 3) * 0.32;
      const height = 4.4 + ((i * 7 + seed) % 5) * 0.42;
      return (
        <group key={i} position={[dx, 0, (i % 2) * 0.2]}>
          <mesh position={[0, height / 2, 0]} castShadow>
            <cylinderGeometry args={[0.055, 0.078, height, 10, 1]} />
            <meshStandardMaterial color={i % 2 ? "#557348" : "#718a4d"} roughness={0.78} />
          </mesh>
          {Array.from({length: 5}, (_, n) => (
            <mesh key={n} position={[0, 0.4 + n * 0.78, 0]}>
              <torusGeometry args={[0.065, 0.012, 5, 12]} />
              <meshStandardMaterial color="#a9a16a" roughness={0.75} />
            </mesh>
          ))}
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.3, height * (0.48 + (i % 3) * 0.08), 0]} rotation={[0, 0, side * 0.7]}>
              <planeGeometry args={[0.72, 0.2]} />
              <meshStandardMaterial color="#557849" side={DoubleSide} roughness={0.9} />
            </mesh>
          ))}
        </group>
      );
    })}
  </group>
);

const AutumnTree: React.FC<{x: number; z: number; color: string}> = ({x, z, color}) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, 1.45, 0]} castShadow>
      <cylinderGeometry args={[0.16, 0.25, 2.9, 10]} />
      <Wood color="#59402d" />
    </mesh>
    {[[0, 2.7, 0, 1.05], [-0.55, 2.35, 0.1, 0.7], [0.52, 2.42, -0.1, 0.72], [0.08, 3.35, 0, 0.68]].map((p, i) => (
      <mesh key={i} position={[p[0], p[1], p[2]]} castShadow>
        <icosahedronGeometry args={[p[3], 2]} />
        <meshStandardMaterial color={color} roughness={0.95} />
      </mesh>
    ))}
  </group>
);

const Forge: React.FC = () => (
  <group position={[-4.1, 0, 1.2]}>
    <mesh position={[0, 0.75, 0]} castShadow>
      <boxGeometry args={[2.8, 1.5, 2.2]} />
      <meshStandardMaterial color="#49352b" roughness={0.96} />
    </mesh>
    <mesh position={[0, 1.55, 0.1]}>
      <boxGeometry args={[1.6, 0.6, 1.25]} />
      <meshStandardMaterial color="#17191b" roughness={0.95} />
    </mesh>
    <mesh position={[0, 1.62, 0.1]}>
      <sphereGeometry args={[0.43, 18, 12]} />
      <meshBasicMaterial color="#ff7a28" />
    </mesh>
    <pointLight position={[0, 1.9, 0.4]} color="#ff6a24" intensity={5} distance={7} />
    <mesh position={[1.45, 0.58, 0]} castShadow>
      <boxGeometry args={[0.7, 1.15, 0.75]} />
      <meshStandardMaterial color="#37393a" metalness={0.78} roughness={0.35} />
    </mesh>
    <mesh position={[1.45, 1.22, 0]}>
      <boxGeometry args={[1.1, 0.18, 0.85]} />
      <meshStandardMaterial color="#777b7b" metalness={0.84} roughness={0.26} />
    </mesh>
  </group>
);

const Sword: React.FC<{progress: number}> = ({progress}) => (
  <group position={[0.3, 1.15, 0.1]} rotation={[0.08, 0, -0.25 + progress * 1.4]}>
    <mesh position={[0, 1.0, 0]} rotation={[0, 0, 0.02]} castShadow>
      <boxGeometry args={[0.065, 2.05, 0.035]} />
      <meshStandardMaterial color="#c8d1d5" metalness={0.92} roughness={0.18} />
    </mesh>
    <mesh position={[0, -0.12, 0]}>
      <cylinderGeometry args={[0.055, 0.055, 0.52, 12]} />
      <meshStandardMaterial color="#2a211d" roughness={0.78} />
    </mesh>
    <mesh position={[0, 0.16, 0]}>
      <boxGeometry args={[0.36, 0.055, 0.09]} />
      <meshStandardMaterial color="#b48a4f" metalness={0.74} roughness={0.3} />
    </mesh>
  </group>
);

const Environment: React.FC<{frame: number}> = ({frame}) => {
  const wind = Math.sin(frame * 0.045) * 0.025;
  return (
    <>
      <color attach="background" args={["#b8d1e0"]} />
      <fog attach="fog" args={["#b8d1e0", 26, 75]} />
      <hemisphereLight args={["#dcecff", "#756047", 1.15]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[-12, 18, 10]} intensity={2.25} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-24} shadow-camera-right={24} shadow-camera-top={24} shadow-camera-bottom={-24} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial color="#827d6b" roughness={0.96} />
      </mesh>
      {Array.from({length: 12}, (_, i) => (
        <mesh key={i} position={[-9 + i * 1.65, -0.015, 4 + (i % 3) * 0.65]} rotation={[0, 0, wind]}>
          <boxGeometry args={[1.58, 0.07, 0.62]} />
          <meshStandardMaterial color={i % 2 ? "#a39b88" : "#b6ad98"} roughness={0.86} />
        </mesh>
      ))}
      <Pagoda />
      <TimberHouse position={[-8, 0, -4]} scale={1.15} />
      <TimberHouse position={[8, 0, -2]} scale={0.9} wall="#9c7657" />
      <AutumnTree x={-12} z={-6} color="#bd673d" />
      <AutumnTree x={12} z={-8} color="#d39a3d" />
      <AutumnTree x={-10} z={6} color="#a84f3c" />
      <Bamboo x={10.2} z={5.2} seed={3} />
      <Bamboo x={12.4} z={7.0} seed={8} />
      <Forge />
      <group position={[0, 0, 0]}>
        <PremiumCharacter frame={frame} motion="idle" emotion="concerned" skinColor="#c68f6c" hairColor="#241c19" outfitColor="#3d4854" accentColor="#a54b35" scale={1.12} />
      </group>
      <group position={[2.5, 0, -1.5]} rotation-y={-0.22}>
        <PremiumCharacter frame={frame + 17} motion="idle" emotion="neutral" skinColor="#d0a17b" hairColor="#1e1b19" outfitColor="#b7a58c" accentColor="#4b3630" scale={0.98} />
      </group>
    </>
  );
};

const CameraRig = ({frame}: {frame: number}) => {
  const shots = [
    {a: 0, b: 150, from: [13, 8, 17] as [number, number, number], to: [8, 5, 11] as [number, number, number], look: [0, 2.8, -4] as [number, number, number]},
    {a: 150, b: 360, from: [-7, 4.5, 8] as [number, number, number], to: [-3.8, 3.0, 3.7] as [number, number, number], look: [-3.5, 1.4, 0] as [number, number, number]},
    {a: 360, b: 600, from: [7.8, 3.8, 8] as [number, number, number], to: [5.2, 2.8, 5.4] as [number, number, number], look: [8.5, 1.9, 5.5] as [number, number, number]},
    {a: 600, b: 840, from: [1.2, 2.7, 5.5] as [number, number, number], to: [0.4, 1.8, 3.5] as [number, number, number], look: [0, 1.3, 0] as [number, number, number]},
    {a: 840, b: 1050, from: [4.8, 3.2, 6.2] as [number, number, number], to: [2.6, 2.6, 4.3] as [number, number, number], look: [1.5, 1.1, -0.2] as [number, number, number]},
    {a: 1050, b: 1200, from: [11, 6, 14] as [number, number, number], to: [7.2, 4.2, 9] as [number, number, number], look: [0, 2.5, -3] as [number, number, number]},
    {a: 1200, b: 1433, from: [3.5, 3.4, 7.2] as [number, number, number], to: [6, 4.2, 10] as [number, number, number], look: [0, 1.8, 0] as [number, number, number]},
  ];
  const shot = shots.find((s) => frame >= s.a && frame < s.b) ?? shots[shots.length - 1];
  const p = smooth(frame, shot.a, shot.b);
  const pos: [number, number, number] = [
    interpolate(p, [0, 1], [shot.from[0], shot.to[0]]),
    interpolate(p, [0, 1], [shot.from[1], shot.to[1]]),
    interpolate(p, [0, 1], [shot.from[2], shot.to[2]]),
  ];
  return {position: pos, lookAt: shot.look};
};

const CameraController: React.FC<{position: [number, number, number]; lookAt: [number, number, number]}> = ({position, lookAt}) => {
  const {camera} = useThree();
  camera.position.set(...position);
  camera.lookAt(...lookAt);
  camera.updateProjectionMatrix();
  return null;
};

export const SamuraiVillageRemake: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const camera = CameraRig({frame});
  const bambooBeat = smooth(frame, 930, 1110);
  const swordBeat = smooth(frame, 650, 780);
  return (
    <AbsoluteFill style={{backgroundColor: "#b8d1e0"}}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{position: camera.position, fov: 42, near: 0.1, far: 120}}
        shadows
style={{width: "100%", height: "100%"}}
      >
        <CameraController position={camera.position} lookAt={camera.lookAt} />
        <Environment frame={frame} />
        <group position={[0.8, 0.05, 0.2]}>
          <Sword progress={swordBeat} />
        </group>
        <group position={[9.6, 0, 5.8]} rotation-y={-0.35}>
          <mesh position={[0, 1.9, 0]} rotation={[0, 0, -0.12 * bambooBeat]}>
            <cylinderGeometry args={[0.055, 0.065, 3.8, 10]} />
            <meshStandardMaterial color="#6d9150" roughness={0.78} />
          </mesh>
        </group>
      </ThreeCanvas>
      <AbsoluteFill style={{pointerEvents: "none", background: "linear-gradient(180deg, rgba(12,17,20,.04), transparent 24%, transparent 76%, rgba(10,13,15,.2))"}} />
    </AbsoluteFill>
  );
};
