import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";

const mat = {
  skin: "#c98962",
  skinLight: "#e3ad83",
  hair: "#211b1b",
  shirt: "#c59a45",
  shirtDark: "#80602e",
  trousers: "#39434a",
  leather: "#493326",
  wood: "#765039",
  stone: "#777b76",
};

const Character: React.FC<{ frame: number }> = ({ frame }) => {
  const gait = Math.sin(frame * 0.12);
  const bob = Math.abs(gait) * 0.035;
  const blink = frame % 97 < 5 ? 0.12 : 1;
  return (
    <group position={[0, 0.08 + bob, 0.18]}>
      {/* Legs, articulated at the hips with simple boots */}
      <group position={[-0.14, 0.02, 0]} rotation={[gait * 0.13, 0, 0]}>
        <mesh position={[0, -0.38, 0]} castShadow><capsuleGeometry args={[0.105, 0.48, 8, 16]} /><meshStandardMaterial color={mat.trousers} roughness={0.92} /></mesh>
        <mesh position={[0, -0.69, 0.075]} castShadow><boxGeometry args={[0.19, 0.12, 0.32]} /><meshStandardMaterial color={mat.leather} roughness={0.78} /></mesh>
      </group>
      <group position={[0.14, 0.02, 0]} rotation={[-gait * 0.13, 0, 0]}>
        <mesh position={[0, -0.38, 0]} castShadow><capsuleGeometry args={[0.105, 0.48, 8, 16]} /><meshStandardMaterial color={mat.trousers} roughness={0.92} /></mesh>
        <mesh position={[0, -0.69, 0.075]} castShadow><boxGeometry args={[0.19, 0.12, 0.32]} /><meshStandardMaterial color={mat.leather} roughness={0.78} /></mesh>
      </group>
      {/* Neck and torso */}
      <mesh position={[0, 0.66, 0]} castShadow><cylinderGeometry args={[0.105, 0.13, 0.28, 20]} /><meshStandardMaterial color={mat.skin} roughness={0.82} /></mesh>
      <mesh position={[0, 0.32, 0]} castShadow><capsuleGeometry args={[0.285, 0.48, 10, 24]} /><meshStandardMaterial color={mat.shirt} roughness={0.78} /></mesh>
      <mesh position={[0, 0.30, 0.255]}><boxGeometry args={[0.035, 0.47, 0.018]} /><meshStandardMaterial color={mat.shirtDark} roughness={0.85} /></mesh>
      {/* Arms with small shoulder volume and alternating swing */}
      <group position={[-0.29, 0.48, 0]} rotation={[gait * 0.18, 0, 0.13]}>
        <mesh position={[0, -0.20, 0]} rotation={[0, 0, 0.18]} castShadow><capsuleGeometry args={[0.105, 0.31, 8, 16]} /><meshStandardMaterial color={mat.shirt} roughness={0.82} /></mesh>
        <mesh position={[-0.04, -0.48, 0.015]} rotation={[0, 0, 0.08]} castShadow><capsuleGeometry args={[0.075, 0.27, 8, 16]} /><meshStandardMaterial color={mat.skinLight} roughness={0.8} /></mesh>
        <mesh position={[-0.04, -0.65, 0.02]} castShadow><sphereGeometry args={[0.085, 18, 14]} /><meshStandardMaterial color={mat.skin} roughness={0.82} /></mesh>
      </group>
      <group position={[0.29, 0.48, 0]} rotation={[-gait * 0.18, 0, -0.13]}>
        <mesh position={[0, -0.20, 0]} rotation={[0, 0, -0.18]} castShadow><capsuleGeometry args={[0.105, 0.31, 8, 16]} /><meshStandardMaterial color={mat.shirt} roughness={0.82} /></mesh>
        <mesh position={[0.04, -0.48, 0.015]} rotation={[0, 0, -0.08]} castShadow><capsuleGeometry args={[0.075, 0.27, 8, 16]} /><meshStandardMaterial color={mat.skinLight} roughness={0.8} /></mesh>
        <mesh position={[0.04, -0.65, 0.02]} castShadow><sphereGeometry args={[0.085, 18, 14]} /><meshStandardMaterial color={mat.skin} roughness={0.82} /></mesh>
      </group>
      {/* Head, ears, jaw, facial features */}
      <group position={[0, 0.98, 0.015]}>
        <mesh castShadow><sphereGeometry args={[0.295, 40, 32]} /><meshStandardMaterial color={mat.skinLight} roughness={0.74} /></mesh>
        <mesh position={[0, -0.12, 0.045]} scale={[0.84, 0.55, 0.9]}><sphereGeometry args={[0.27, 32, 24]} /><meshStandardMaterial color={mat.skinLight} roughness={0.78} /></mesh>
        {[-1, 1].map((s) => <mesh key={s} position={[s * 0.29, -0.015, 0]} castShadow><sphereGeometry args={[0.075, 18, 14]} /><meshStandardMaterial color={mat.skin} roughness={0.8} /></mesh>)}
        <mesh position={[0, 0.13, 0.012]} scale={[1.02, 0.63, 1]} castShadow><sphereGeometry args={[0.292, 32, 24]} /><meshStandardMaterial color={mat.hair} roughness={0.96} /></mesh>
        <mesh position={[0, 0.025, 0.27]} rotation={[0.18, 0, 0]}><sphereGeometry args={[0.058, 18, 14]} /><meshStandardMaterial color={mat.skin} roughness={0.72} /></mesh>
        {[-1, 1].map((s) => <group key={s} position={[s * 0.105, 0.015, 0.252]}>
          <mesh position={[0, 0.055, 0]}><boxGeometry args={[0.085, 0.022, 0.025]} /><meshStandardMaterial color={mat.hair} /></mesh>
          <mesh scale={[1, blink, 1]}><sphereGeometry args={[0.034, 16, 12]} /><meshStandardMaterial color="#fffdf4" roughness={0.35} /></mesh>
          <mesh position={[0, 0, 0.025]} scale={[0.52, 0.8, 0.55]}><sphereGeometry args={[0.027, 14, 12]} /><meshStandardMaterial color="#292421" roughness={0.3} /></mesh>
        </group>)}
        <mesh position={[0, -0.105, 0.255]} rotation={[0.1, 0, 0]}><boxGeometry args={[0.09, 0.012, 0.012]} /><meshStandardMaterial color="#80503f" /></mesh>
        {/* Hairline and side locks add a more designed silhouette */}
        <mesh position={[-0.22, -0.02, 0.13]} rotation={[0, 0, -0.35]}><sphereGeometry args={[0.075, 16, 12]} /><meshStandardMaterial color={mat.hair} roughness={1} /></mesh>
        <mesh position={[0.22, -0.02, 0.13]} rotation={[0, 0, 0.35]}><sphereGeometry args={[0.075, 16, 12]} /><meshStandardMaterial color={mat.hair} roughness={1} /></mesh>
      </group>
    </group>
  );
};

const Tree: React.FC<{ x: number; z: number; scale?: number; tint?: string }> = ({ x, z, scale = 1, tint = "#46664a" }) => (
  <group position={[x, 0, z]} scale={scale}>
    <mesh position={[0, 0.72, 0]} castShadow><cylinderGeometry args={[0.11, 0.19, 1.45, 9]} /><meshStandardMaterial color="#594333" roughness={1} /></mesh>
    <mesh position={[0, 1.55, 0]} castShadow><icosahedronGeometry args={[0.72, 2]} /><meshStandardMaterial color={tint} roughness={0.95} /></mesh>
    <mesh position={[-0.36, 1.35, 0.08]} scale={0.72} castShadow><icosahedronGeometry args={[0.58, 1]} /><meshStandardMaterial color={tint} roughness={0.98} /></mesh>
    <mesh position={[0.35, 1.38, -0.08]} scale={0.78} castShadow><icosahedronGeometry args={[0.58, 1]} /><meshStandardMaterial color={tint} roughness={0.98} /></mesh>
  </group>
);

const BridgeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = interpolate(frame, [0, fps * 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const cameraX = interpolate(frame, [0, fps * 8], [-0.72, 0.18], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
  const coinRotation = frame * 0.035;
  const waterShift = frame * 0.012;
  return (
    <ThreeCanvas width={1080} height={1920} camera={{ position: [cameraX, 2.7 - progress * 0.12, 7.6 - progress * 0.45], fov: 34 }} shadows>
      <color attach="background" args={["#a9c7d1"]} />
      <fog attach="fog" args={["#a9c7d1", 10, 27]} />
      <ambientLight intensity={0.48} />
      <hemisphereLight args={["#e7f2f2", "#52634b", 0.72]} />
      <directionalLight position={[-4, 9, 5]} intensity={2.25} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
      <pointLight position={[2, 4, -3]} intensity={0.45} color="#ffd69b" />
      <group position={[0, -0.72, 0]}>
        {/* River plane with layered ripples and reflective highlights */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, -1]} receiveShadow>
          <planeGeometry args={[34, 34, 1, 1]} />
          <meshStandardMaterial color="#397e91" roughness={0.2} metalness={0.28} />
        </mesh>
        {Array.from({ length: 34 }, (_, i) => <mesh key={i} position={[Math.sin(i * 2.4) * 2.8, -0.295 + Math.sin(frame * 0.07 + i) * 0.006, -5.6 + i * 0.31 + Math.sin(waterShift + i) * 0.06]} rotation={[-Math.PI / 2, 0, Math.sin(i) * 0.08]}><planeGeometry args={[0.55 + (i % 4) * 0.25, 0.025 + (i % 3) * 0.012]} /><meshBasicMaterial color={i % 3 === 0 ? "#b6d2c9" : "#6eabb1"} transparent opacity={0.28} /></mesh>)}
        {/* Distant banks, layered hills and forest */}
        {[-1, 1].map((s) => <group key={s}>
          <mesh position={[s * 4.1, -0.03, -3.2]} rotation={[-Math.PI / 2, 0, s * 0.12]} receiveShadow><planeGeometry args={[6.5, 12]} /><meshStandardMaterial color="#647f5b" roughness={1} /></mesh>
          <mesh position={[s * 4.4, 0.8, -8.2]} scale={[5.4, 1.7, 1.4]} castShadow><sphereGeometry args={[1, 24, 16]} /><meshStandardMaterial color="#6c8b75" roughness={1} /></mesh>
          {Array.from({ length: 5 }, (_, i) => <Tree key={i} x={s * (2.9 + (i % 2) * 1.15)} z={-5.8 - i * 1.2} scale={0.8 + (i % 3) * 0.18} tint={i % 2 ? "#486d50" : "#5a7858"} />)}
        </group>)}
        {/* Bridge structure: deck, individual planks, side beams, posts and iron bolts */}
        <mesh position={[0, -0.015, -0.15]} scale={[2.28, 0.18, 6.4]} castShadow receiveShadow><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#68462f" roughness={0.9} /></mesh>
        {Array.from({ length: 18 }, (_, i) => <group key={i} position={[0, 0.085, 2.85 - i * 0.34]}>
          <mesh scale={[2.25, 0.055, 0.31]} castShadow receiveShadow><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color={i % 2 ? "#926743" : "#805737"} roughness={0.86} /></mesh>
          {[-1, 1].map((s) => <mesh key={s} position={[s * 1.02, 0.034, 0.02]}><sphereGeometry args={[0.022, 10, 8]} /><meshStandardMaterial color="#3b332c" metalness={0.55} roughness={0.4} /></mesh>)}
        </group>)}
        {[-1, 1].map((s) => <group key={s}>
          <mesh position={[s * 1.04, 0.62, -0.15]} castShadow><boxGeometry args={[0.15, 0.14, 6.45]} /><meshStandardMaterial color="#563b2b" roughness={0.9} /></mesh>
          {Array.from({ length: 9 }, (_, i) => <group key={i} position={[s * 1.04, 0.14, 2.72 - i * 0.72]}>
            <mesh position={[0, 0.39, 0]} castShadow><cylinderGeometry args={[0.105, 0.14, 0.82, 12]} /><meshStandardMaterial color="#704a31" roughness={0.88} /></mesh>
            <mesh position={[0, 0.84, 0]}><sphereGeometry args={[0.12, 14, 10]} /><meshStandardMaterial color="#886044" roughness={0.86} /></mesh>
          </group>)}
          <mesh position={[s * 1.04, 1.03, -0.15]} castShadow><boxGeometry args={[0.16, 0.16, 6.5]} /><meshStandardMaterial color="#67452f" roughness={0.85} /></mesh>
        </group>)}
        {/* Mossy stones and grasses at the river edge */}
        {Array.from({ length: 16 }, (_, i) => <mesh key={i} position={[(i % 2 ? 1 : -1) * (2.1 + (i % 4) * 0.48), -0.04, -4.9 + i * 0.48]} scale={[0.22 + (i % 3) * 0.07, 0.12, 0.18 + (i % 2) * 0.08]} castShadow><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color={i % 2 ? "#777d6c" : "#596b58"} roughness={1} /></mesh>)}
        <Character frame={frame} />
        {/* Brass token, physically based metal */}
        <group position={[0.98, 1.8, -1.25]} rotation={[0.12, coinRotation, 0.1]}>
          <mesh castShadow><cylinderGeometry args={[0.36, 0.36, 0.12, 64]} /><meshStandardMaterial color="#c28a27" metalness={0.88} roughness={0.2} /></mesh>
          <mesh position={[0, 0, 0.067]}><torusGeometry args={[0.25, 0.018, 12, 48]} /><meshStandardMaterial color="#f8d98b" metalness={0.78} roughness={0.22} /></mesh>
          <mesh position={[0, 0, 0.068]}><sphereGeometry args={[0.075, 20, 16]} /><meshStandardMaterial color="#e7bd65" metalness={0.7} roughness={0.28} /></mesh>
        </group>
      </group>
    </ThreeCanvas>
  );
};

export const MakeExplainTest: React.FC = () => <BridgeScene />;
