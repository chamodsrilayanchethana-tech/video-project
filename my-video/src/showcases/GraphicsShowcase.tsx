import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {CinematicLighting, ShadowGround} from "../graphics/CinematicLighting";
import {PremiumCharacter} from "../graphics/PremiumCharacter";
import {WorkshopPhysicalMaterial} from "../graphics/WorkshopPhysicalMaterial";
import {WorkshopTerrain} from "../graphics/WorkshopTerrain";
import {ShaderOverlay} from "../graphics/ShaderOverlay";
import {CinematicFinish} from "../graphics/CinematicFinish";

const HeroStage: React.FC = () => {
  const frame = useCurrentFrame();
  const turn = interpolate(frame, [0, 180], [-0.18, 0.18]);
  const pulse = 1 + Math.sin(frame / 18) * 0.025;

  return (
    <>
      <color attach="background" args={["#182636"]} />
      <fog attach="fog" args={["#182636", 8, 20]} />
      <CinematicLighting mood="warm" intensity={1.2} />
      <group position={[0, -0.11, 0]}>
        <ShadowGround size={52} color="#343b46" y={0} />
      </group>
      <group position={[0, -0.72, -9]}>
        <WorkshopTerrain size={30} segments={88} seed={7} color="#2d4143" detailScale={1.8} />
      </group>

      {/* Character turn and breathing are deterministic from the Remotion frame. */}
      <group position={[0.85, -0.48, 0]} rotation-y={turn} scale={pulse * 1.55}>
        <PremiumCharacter
          frame={frame}
          motion="idle"
          emotion="concerned"
          skinColor="#b97854"
          hairColor="#211b1a"
          outfitColor="#536f8b"
          accentColor="#c28b54"
          scale={1}
        />
      </group>

      {/* A few physically shaded hero props make the material response visible. */}
      <mesh position={[-1.55, 0.48, -0.35]} rotation={[0.18, 0.3, 0.2]} castShadow>
        <torusGeometry args={[0.34, 0.085, 20, 56]} />
        <WorkshopPhysicalMaterial color="#b97842" roughness={0.28} metalness={0.68} clearcoat={0.42} detailScale={5} detailStrength={0.08} />
      </mesh>
      <mesh position={[2.0, 0.36, -0.55]} rotation={[0.2, -0.3, 0]} castShadow>
        <dodecahedronGeometry args={[0.36, 1]} />
        <WorkshopPhysicalMaterial color="#607c91" roughness={0.34} metalness={0.32} clearcoat={0.25} detailScale={4} detailStrength={0.12} />
      </mesh>
      <mesh position={[0.85, -0.02, -1.05]} castShadow receiveShadow>
        <cylinderGeometry args={[0.92, 1.02, 0.16, 64]} />
        <meshPhysicalMaterial color="#303b49" roughness={0.4} metalness={0.36} clearcoat={0.24} />
      </mesh>
      <ShaderOverlay preset="cinematic" intensity={0.7} />
    </>
  );
};

export const GraphicsShowcase: React.FC = () => {
  const {width, height} = useVideoConfig();
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [8, 28, 145, 170], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: "#111a27"}}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{fov: 34, position: [0.15, 2.55, 7.1], rotation: [-0.18, 0, 0]}}
        shadows
        style={{width: "100%", height: "100%"}}
      >
        <HeroStage />
      </ThreeCanvas>
      <CinematicFinish strength={0.82} />
      <AbsoluteFill
        style={{
          justifyContent: "flex-start",
          alignItems: "flex-start",
          padding: "42px 64px",
          pointerEvents: "none",
          opacity: titleOpacity,
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{color: "#e7edf5", fontSize: 17, letterSpacing: 5, fontWeight: 700}}>
          MAKE EXPLAIN  /  REAL-TIME 3D PIPELINE
        </div>
        <div style={{color: "#ffffff", fontSize: 44, fontWeight: 800, marginTop: 16}}>
          CINEMATIC 3D SHOWCASE
        </div>
        <div style={{color: "#b7c6d8", fontSize: 18, marginTop: 10}}>
          Procedural surface • Physical materials • Three-point lighting • Real shadows
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
