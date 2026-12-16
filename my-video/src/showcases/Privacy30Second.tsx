import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {CinematicLighting, ShadowGround} from "../graphics/CinematicLighting";
import {PremiumCharacter} from "../graphics/PremiumCharacter";
import {WorkshopPhysicalMaterial} from "../graphics/WorkshopPhysicalMaterial";
import {WorkshopTerrain} from "../graphics/WorkshopTerrain";
import {ShaderOverlay} from "../graphics/ShaderOverlay";
import {CinematicFinish} from "../graphics/CinematicFinish";

type Shot = {title: string; subtitle: string; camera: [number, number, number]; target: [number, number, number]};
const shots: Shot[] = [
  {title: "BEFORE WALLS", subtitle: "How did ancient humans find privacy?", camera: [5.8, 3.1, 8.2], target: [0, 1.1, 0]},
  {title: "THE LANDSCAPE", subtitle: "They used caves, bushes and rock overhangs.", camera: [-6.2, 2.8, 7.2], target: [0, 1, 0]},
  {title: "NATURAL SHELTER", subtitle: "A quiet place behind a hill created distance.", camera: [5.4, 2.6, 6.4], target: [0, 1, 0]},
  {title: "THE RIGHT MOMENT", subtitle: "People moved away while the camp was busy.", camera: [-5.5, 2.7, 7.8], target: [0, 1, 0]},
  {title: "OUT OF SIGHT", subtitle: "Darkness and body position offered privacy.", camera: [5.1, 2.5, 7.1], target: [0, 1, 0]},
  {title: "PRIVACY BEGAN WITH DISTANCE", subtitle: "And respect when someone wanted to be alone.", camera: [-4.8, 2.7, 7.4], target: [0, 1, 0]},
];

const Rock: React.FC<{position: [number, number, number]; scale: [number, number, number]; color?: string}> = ({position, scale, color = "#62594d"}) => (
  <mesh position={position} scale={scale} castShadow receiveShadow>
    <dodecahedronGeometry args={[1, 2]} />
    <WorkshopPhysicalMaterial color={color} roughness={0.96} detailScale={3.2} detailStrength={0.16} />
  </mesh>
);

const Bush: React.FC<{x: number; z: number; size?: number}> = ({x, z, size = 1}) => (
  <group position={[x, 0, z]}>
    {[[0,0,0],[0.34,0.18,0.08],[-0.3,0.14,-0.08],[0.1,0.31,-0.18]].map((p, i) => (
      <mesh key={i} position={p as [number, number, number]} scale={size * (0.43 - i * 0.025)} castShadow>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial color={i % 2 ? "#435a38" : "#526b40"} roughness={0.92} />
      </mesh>
    ))}
  </group>
);

const Campfire: React.FC<{frame: number}> = ({frame}) => {
  const flicker = 1 + Math.sin(frame * 0.31) * 0.08;
  return (
    <group position={[0, 0, -0.45]}>
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.08, 10, 28]} />
        <meshStandardMaterial color="#6d6255" roughness={1} />
      </mesh>
      <mesh position={[0, 0.43, 0]} scale={[0.19 * flicker, 0.48 * flicker, 0.19 * flicker]}>
        <coneGeometry args={[1, 1.8, 8]} />
        <meshBasicMaterial color="#ff9a3d" />
      </mesh>
      <pointLight position={[0, 0.55, 0]} color="#ff9b42" intensity={2.1 * flicker} distance={5} />
    </group>
  );
};

const AncientWorld: React.FC<{frame: number; shot: number}> = ({frame, shot}) => {
  const groupTurn = interpolate(frame % 150, [0, 149], [-0.12, 0.12]);
  return (
    <>
      <color attach="background" args={["#9b9a83"]} />
      <fog attach="fog" args={["#9b9a83", 10, 25]} />
      <CinematicLighting mood="warm" intensity={1.05} />
      <ShaderOverlay preset="cinematic" intensity={0.38} />
      <ShadowGround size={50} color="#746b55" y={-0.025} />
      <group position={[0, -0.72, -8]}>
        <WorkshopTerrain size={32} segments={72} seed={shot + 11} color="#77775a" detailScale={1.6} />
      </group>
      <Rock position={[-4.2, 1.2, -2.4]} scale={[2.3, 2.6, 1.5]} color="#655d51" />
      <Rock position={[-2.3, 1.45, -3.2]} scale={[2.1, 2.2, 1.4]} color="#756b5b" />
      <Rock position={[4.3, 1.05, -3.1]} scale={[2.8, 2.0, 1.8]} color="#746a58" />
      {shot === 0 && (
        <>
          <mesh position={[-3.05, 1.05, -1.7]} scale={[1.05, 1.15, 0.12]}>
            <sphereGeometry args={[1, 32, 24]} />
            <meshBasicMaterial color="#171b1c" />
          </mesh>
          <Rock position={[-3.05, 2.1, -1.7]} scale={[1.5, 0.38, 1.1]} />
          <Bush x={3.1} z={-1.2} size={1.15} />
          <PremiumCharacter frame={frame} motion="idle" emotion="surprised" scale={1.05} />
        </>
      )}
      {shot === 1 && (
        <>
          <Bush x={-1.8} z={-1.2} size={1.35} />
          <Bush x={2.1} z={-1.8} size={1.4} />
          <Bush x={3.5} z={0.5} size={0.9} />
          <Rock position={[-2.8, 1.7, -2.3]} scale={[2.1, 0.45, 1.8]} />
          <group position={[0.7, 0, 0.4]} rotation-y={groupTurn}>
            <PremiumCharacter frame={frame} motion="walk" scale={0.88} />
          </group>
        </>
      )}
      {shot === 2 && (
        <>
          <Rock position={[-0.4, 2.1, -1.9]} scale={[3.3, 0.5, 2.2]} color="#5b554c" />
          <Rock position={[-2.8, 0.9, -2.1]} scale={[0.75, 1.2, 0.8]} />
          <Rock position={[2.2, 0.85, -2.0]} scale={[0.85, 1.15, 0.9]} />
          <PremiumCharacter frame={frame} motion="walk" scale={0.95} />
          <Bush x={3.2} z={1.2} />
        </>
      )}
      {shot === 3 && (
        <>
          <Campfire frame={frame} />
          <PremiumCharacter frame={frame} motion="idle" scale={0.8} />
          <group position={[-1.8, 0, -0.3]} rotation-y={0.55}><PremiumCharacter frame={frame + 20} motion="idle" scale={0.72} outfitColor="#80634b" /></group>
          <group position={[1.75, 0, -0.2]} rotation-y={-0.55}><PremiumCharacter frame={frame + 40} motion="idle" scale={0.72} outfitColor="#596b52" /></group>
          <group position={[3.3, 0, 1.0]} rotation-y={-0.35}><PremiumCharacter frame={frame + 55} motion="walk" scale={0.72} outfitColor="#80634b" /></group>
        </>
      )}
      {shot === 4 && (
        <>
          <mesh position={[0, 1.45, -2.4]} scale={[3.1, 1.9, 0.4]}>
            <sphereGeometry args={[1, 32, 24]} />
            <meshStandardMaterial color="#403d35" roughness={1} />
          </mesh>
          <mesh position={[0, 0.9, -1.98]} scale={[1.1, 0.9, 0.08]}>
            <sphereGeometry args={[1, 32, 24]} />
            <meshBasicMaterial color="#15191b" />
          </mesh>
          <PremiumCharacter frame={frame} motion="idle" scale={0.86} />
          <Bush x={-3.1} z={0.3} />
          <Bush x={3.0} z={0.2} />
        </>
      )}
      {shot === 5 && (
        <>
          <Bush x={-3.3} z={-1.0} size={1.1} />
          <Bush x={3.3} z={-1.1} size={1.1} />
          <PremiumCharacter frame={frame} motion="walk" scale={1.02} />
          <mesh position={[0, 0.03, -4.5]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[3.5, 48]} />
            <meshBasicMaterial color="#d7a56c" transparent opacity={0.16} />
          </mesh>
        </>
      )}
    </>
  );
};

export const Privacy30Second: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const shot = Math.min(5, Math.floor(frame / (5 * fps)));
  const localFrame = frame % (5 * fps);
  const current = shots[shot];
  const cameraX = current.camera[0] + Math.sin(localFrame / 150 * Math.PI) * 0.38;
  const headline = interpolate(localFrame, [0, 12, 135, 149], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{backgroundColor: "#171d20"}}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{fov: 38, position: [cameraX, current.camera[1], current.camera[2]], near: 0.1, far: 80}}
        shadows
        style={{width: "100%", height: "100%"}}
      >
        <AncientWorld frame={frame} shot={shot} />
      </ThreeCanvas>
      <CinematicFinish strength={0.82} />
      <AbsoluteFill style={{justifyContent: "flex-end", padding: "0 76px 72px", opacity: headline, fontFamily: "Arial, sans-serif", pointerEvents: "none"}}>
        <div style={{color: "#f0c58f", fontSize: 17, fontWeight: 800, letterSpacing: 5, marginBottom: 13}}>MAKE EXPLAIN  /  ANCIENT HUMAN LIFE</div>
        <div style={{color: "#fff8ed", fontSize: 43, fontWeight: 800, lineHeight: 1.08, maxWidth: 1040, textShadow: "0 3px 18px rgba(0,0,0,.7)"}}>{current.title}</div>
        <div style={{color: "#f0e5d3", fontSize: 22, fontWeight: 500, marginTop: 12, maxWidth: 940, textShadow: "0 2px 12px rgba(0,0,0,.8)"}}>{current.subtitle}</div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: "linear-gradient(180deg, rgba(0,0,0,.12), transparent 28%, transparent 60%, rgba(0,0,0,.38))", pointerEvents: "none"}} />
    </AbsoluteFill>
  );
};
