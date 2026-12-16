import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {CinematicLighting, ShadowGround} from "../graphics/CinematicLighting";
import {CinematicFinish} from "../graphics/CinematicFinish";
import {ShaderOverlay} from "../graphics/ShaderOverlay";

type Vec3 = [number, number, number];
type Shot = {title: string; caption: string; camera: Vec3; target: Vec3; scene: number};

const shots: Shot[] = [
  {title: "BEFORE HOUSES", caption: "How did ancient humans find privacy?", camera: [5.2, 4.0, 10.5], target: [0, 1.1, 0], scene: 0},
  {title: "THE LANDSCAPE", caption: "They used caves, bushes and rock overhangs.", camera: [-6.4, 3.2, 8.4], target: [0, 1.0, 0], scene: 1},
  {title: "A NATURAL SHELTER", caption: "A quiet place behind a hill created distance.", camera: [5.0, 2.8, 7.2], target: [0, 1.2, -0.5], scene: 2},
  {title: "THE RIGHT MOMENT", caption: "While others gathered food, someone could move away.", camera: [-5.6, 3.1, 8.8], target: [0, 1.0, 0], scene: 3},
  {title: "OUT OF SIGHT", caption: "Darkness and body position offered a little privacy.", camera: [4.6, 2.5, 6.8], target: [0, 1.0, -0.8], scene: 4},
  {title: "PRIVACY BEGAN WITH DISTANCE", caption: "And respect when someone wanted to be alone.", camera: [-4.5, 3.2, 8.2], target: [0, 1.0, 0], scene: 5},
];

const Stone: React.FC<{position: Vec3; scale: Vec3; color?: string}> = ({position, scale, color = "#766b5b"}) => (
  <mesh position={position} scale={scale} castShadow receiveShadow>
    <dodecahedronGeometry args={[1, 2]} />
    <meshStandardMaterial color={color} roughness={0.96} flatShading />
  </mesh>
);

const Bush: React.FC<{position: Vec3; scale?: number; color?: string}> = ({position, scale = 1, color = "#687849"}) => (
  <group position={position}>
    {[[0,0,0],[0.36,0.12,0.04],[-0.32,0.1,-0.06],[0.12,0.32,-0.12]].map((point, index) => (
      <mesh key={index} position={point as Vec3} scale={scale * (0.48 - index * 0.035)} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={index % 2 ? color : "#a27b42"} roughness={0.9} flatShading />
      </mesh>
    ))}
  </group>
);

const Tree: React.FC<{position: Vec3; color: string; scale?: number}> = ({position, color, scale = 1}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 1.05, 0]} castShadow>
      <cylinderGeometry args={[0.12, 0.2, 2.1, 7]} />
      <meshStandardMaterial color="#584332" roughness={1} />
    </mesh>
    <mesh position={[0, 2.25, 0]} scale={[0.95, 1.1, 0.9]} castShadow>
      <icosahedronGeometry args={[1, 2]} />
      <meshStandardMaterial color={color} roughness={0.92} flatShading />
    </mesh>
    <mesh position={[0.42, 2.05, 0.18]} scale={0.58} castShadow>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial color="#c47a3e" roughness={0.9} flatShading />
    </mesh>
  </group>
);

/** Original stylized 3D actor: oversized readable face, simple robe and deterministic walk cycle. */
const AncientPerson: React.FC<{frame: number; position?: Vec3; scale?: number; robe?: string; walking?: boolean; turn?: number}> = ({
  frame, position = [0, 0, 0], scale = 1, robe = "#596b55", walking = false, turn = 0,
}) => {
  const phase = frame * 0.16;
  const stride = walking ? Math.sin(phase) * 0.38 : 0;
  const bob = walking ? Math.abs(Math.sin(phase * 2)) * 0.045 : Math.sin(frame * 0.04) * 0.012;
  return (
    <group position={[position[0], position[1] + bob, position[2]]} scale={scale} rotation-y={turn}>
      <mesh position={[0, 1.02, 0]} castShadow>
        <capsuleGeometry args={[0.29, 0.47, 6, 14]} />
        <meshStandardMaterial color={robe} roughness={0.86} flatShading />
      </mesh>
      <mesh position={[0, 0.73, 0.03]} castShadow>
        <boxGeometry args={[0.55, 0.18, 0.36]} />
        <meshStandardMaterial color="#b18a54" roughness={0.92} />
      </mesh>
      <mesh position={[0, 1.39, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.11, 0.2, 12]} />
        <meshStandardMaterial color="#d8b18c" roughness={0.82} />
      </mesh>
      <group position={[0, 1.78, 0.015]}>
        <mesh scale={[0.32, 0.36, 0.29]} castShadow>
          <sphereGeometry args={[1, 24, 18]} />
          <meshStandardMaterial color="#f0d5b4" roughness={0.72} flatShading />
        </mesh>
        <mesh position={[0, 0.245, -0.035]} scale={[0.33, 0.16, 0.3]} castShadow>
          <sphereGeometry args={[1, 20, 14]} />
          <meshStandardMaterial color="#2e2926" roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.1, 0.21]} scale={[0.16, 0.08, 0.07]}>
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial color="#2e2926" roughness={0.9} />
        </mesh>
        {([-1, 1] as const).map((side) => (
          <mesh key={side} position={[side * 0.105, 0.015, 0.267]} scale={[0.025, 0.032, 0.014]}>
            <sphereGeometry args={[1, 12, 10]} />
            <meshStandardMaterial color="#262321" roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, -0.105, 0.278]} scale={[0.045, 0.009, 0.008]}>
          <sphereGeometry args={[1, 12, 8]} />
          <meshStandardMaterial color="#653f35" roughness={0.8} />
        </mesh>
      </group>
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <mesh position={[side * 0.36, 1.16, 0]} rotation={[0, 0, side * -0.22 + stride * side * 0.45]} castShadow>
            <capsuleGeometry args={[0.09, 0.48, 5, 10]} />
            <meshStandardMaterial color={robe} roughness={0.86} flatShading />
          </mesh>
          <mesh position={[side * 0.12, 0.37, 0]} rotation={[0, 0, stride * side]} castShadow>
            <capsuleGeometry args={[0.105, 0.45, 5, 10]} />
            <meshStandardMaterial color="#594b40" roughness={0.9} flatShading />
          </mesh>
          <mesh position={[side * (0.12 + stride * 0.16), 0.08, 0.08]} castShadow>
            <boxGeometry args={[0.22, 0.12, 0.34]} />
            <meshStandardMaterial color="#403a32" roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const Campfire: React.FC<{frame: number}> = ({frame}) => {
  const flicker = 1 + Math.sin(frame * 0.28) * 0.1;
  return (
    <group position={[0, 0, -0.5]}>
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.08, 8, 24]} />
        <meshStandardMaterial color="#65513e" roughness={1} />
      </mesh>
      <mesh position={[0, 0.43, 0]} scale={[0.2 * flicker, 0.45 * flicker, 0.2 * flicker]}>
        <coneGeometry args={[1, 1.8, 7]} />
        <meshBasicMaterial color="#ff9b3d" />
      </mesh>
      <pointLight position={[0, 0.6, 0]} color="#ff9b42" intensity={2.4 * flicker} distance={6} />
    </group>
  );
};

const PrehistoricWorld: React.FC<{frame: number; scene: number}> = ({frame, scene}) => (
  <>
    <color attach="background" args={["#9e9b83"]} />
    <fog attach="fog" args={["#9e9b83", 12, 28]} />
    <CinematicLighting mood="warm" intensity={1.08} />
    <ShaderOverlay preset="cinematic" intensity={0.3} />
    <ShadowGround size={55} color="#88785c" y={-0.03} />
    <Tree position={[-6, 0, -7]} color="#a65e35"} scale={1.4} />
    <Tree position={[5.8, 0, -8]} color="#b8793d"} scale={1.55} />
    <Tree position={[7, 0, 0]} color="#75804c"} scale={1.05} />
    <Tree position={[-7, 0, 1]} color="#78814d"} scale={1.1} />
    <Stone position={[-4.3, 0.75, -3.3]} scale={[1.8, 1.1, 1.45]} />
    <Stone position={[4.2, 0.85, -3.7]} scale={[2.0, 1.25, 1.6]} color="#847665" />
    {scene === 0 && (
      <>
        <Bush position={[-2.9, 0, -1.3]} scale={1.2} />
        <Bush position={[3.1, 0, -1.8]} scale={1.3} />
        <AncientPerson frame={frame} position={[0, 0, 0.7]} scale={1.12} robe="#536b62" />
        <AncientPerson frame={frame + 20} position={[-2.1, 0, 1.2]} scale={0.78} robe="#8a6248" />
        <AncientPerson frame={frame + 40} position={[2.1, 0, 1.1]} scale={0.78} robe="#6c7050" />
      </>
    )}
    {scene === 1 && (
      <>
        <Bush position={[-1.7, 0, -1.1]} scale={1.5} color="#637b42" />
        <Bush position={[1.8, 0, -1.8]} scale={1.4} color="#6e7b46" />
        <Bush position={[3.3, 0, 0.8]} scale={1.0} />
        <AncientPerson frame={frame} position={[0.7, 0, 0.6]} scale={0.95} robe="#536b62" walking />
      </>
    )}
    {scene === 2 && (
      <>
        <Stone position={[-0.2, 2.05, -2.0]} scale={[3.5, 0.48, 2.3]} color="#655c50" />
        <Stone position={[-2.8, 0.8, -2.0]} scale={[0.8, 1.15, 0.9]} />
        <Stone position={[2.4, 0.85, -2.0]} scale={[0.9, 1.1, 0.95]} />
        <Bush position={[3.1, 0, 1.0]} />
        <AncientPerson frame={frame} position={[0, 0, 0.6]} scale={1.02} robe="#536b62" walking />
      </>
    )}
    {scene === 3 && (
      <>
        <Campfire frame={frame} />
        <AncientPerson frame={frame} position={[0, 0, 0.55]} scale={0.85} robe="#536b62" />
        <AncientPerson frame={frame + 18} position={[-1.8, 0, 0.1]} scale={0.78} robe="#8b6347" />
        <AncientPerson frame={frame + 35} position={[1.75, 0, 0.05]} scale={0.78} robe="#6b754e" />
        <AncientPerson frame={frame + 55} position={[3.0, 0, 1.2]} scale={0.72} robe="#7d5944" walking />
      </>
    )}
    {scene === 4 && (
      <>
        <Stone position={[0, 1.5, -2.6]} scale={[3.2, 2.0, 0.5]} color="#514b42" />
        <mesh position={[0, 0.95, -2.22]} scale={[1.15, 0.9, 0.08]}>
          <sphereGeometry args={[1, 24, 16]} />
          <meshBasicMaterial color="#171a1a" />
        </mesh>
        <Bush position={[-3.1, 0, 0.4]} />
        <Bush position={[3.0, 0, 0.5]} />
        <AncientPerson frame={frame} position={[0, 0, 0.8]} scale={0.88} robe="#536b62" />
      </>
    )}
    {scene === 5 && (
      <>
        <Bush position={[-3.3, 0, -0.8]} scale={1.15} />
        <Bush position={[3.2, 0, -0.9]} scale={1.15} />
        <Stone position={[0, 0.4, -4.0]} scale={[4.5, 0.55, 1.7]} color="#a08360" />
        <AncientPerson frame={frame} position={[0, 0, 0.6]} scale={1.12} robe="#536b62" walking />
      </>
    )}
  </>
);

export const PrivacyReference30Second: React.FC = () => {
  const frame = useCurrentFrame();
  const shotIndex = Math.min(5, Math.floor(frame / 150));
  const localFrame = frame - shotIndex * 150;
  const shot = shots[shotIndex];
  const drift = Math.sin((localFrame / 149) * Math.PI) * 0.22;
  const fade = interpolate(localFrame, [0, 9, 140, 149], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const cameraPosition: Vec3 = [shot.camera[0] + drift, shot.camera[1], shot.camera[2] - drift * 0.5];

  return (
    <AbsoluteFill style={{backgroundColor: "#9e9b83"}}>
      <ThreeCanvas
        width={720}
        height={1280}
        camera={{fov: 39, position: cameraPosition, near: 0.1, far: 80}}
        shadows
        style={{width: "100%", height: "100%"}}
      >
        <PrehistoricWorld frame={frame} scene={shot.scene} />
      </ThreeCanvas>
      <CinematicFinish strength={0.78} letterbox={false} />
      <AbsoluteFill style={{
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "0 42px 176px",
        opacity: fade,
        pointerEvents: "none",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
      }}>
        <div style={{
          color: "#f5c982",
          fontSize: 19,
          fontWeight: 900,
          letterSpacing: 3.5,
          marginBottom: 12,
          textShadow: "0 2px 8px rgba(0,0,0,.9)",
        }}>MAKE EXPLAIN</div>
        <div style={{
          color: "#fffaf0",
          fontSize: 42,
          fontWeight: 900,
          lineHeight: 1.08,
          maxWidth: 650,
          marginBottom: 12,
          WebkitTextStroke: "1.4px rgba(20,18,16,.9)",
          paintOrder: "stroke fill",
          textShadow: "0 3px 10px rgba(0,0,0,.9)",
        }}>{shot.title}</div>
        <div style={{
          color: "#ffffff",
          fontSize: 30,
          fontWeight: 800,
          lineHeight: 1.16,
          maxWidth: 640,
          WebkitTextStroke: "1.2px rgba(20,18,16,.9)",
          paintOrder: "stroke fill",
          textShadow: "0 3px 9px rgba(0,0,0,.95)",
        }}>{shot.caption}</div>
      </AbsoluteFill>
      <AbsoluteFill style={{
        background: "linear-gradient(180deg, rgba(0,0,0,.08), transparent 35%, transparent 57%, rgba(0,0,0,.35))",
        pointerEvents: "none",
      }} />
    </AbsoluteFill>
  );
};
