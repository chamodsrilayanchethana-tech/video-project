import "@remotion/three";
import React from "react";
import {CinematicColorManagement} from "./CinematicColorManagement";

export type LightingMood = "warm" | "cool" | "neutral" | "dramatic";

/**
 * Reusable cinematic three-point lighting rig for @react-three/fiber scenes.
 * Mount inside ThreeCanvas and enable shadows on the canvas.
 */
export const CinematicLighting: React.FC<{
  mood?: LightingMood;
  intensity?: number;
}> = ({mood = "warm", intensity = 1}) => {
  const keyColor = mood === "cool" ? "#c8dcff" : mood === "dramatic" ? "#ffd2a1" : "#ffe0bd";
  const fillColor = mood === "warm" ? "#8fa9d8" : "#9ab8e8";
  const rimColor = mood === "warm" ? "#ffbd83" : mood === "cool" ? "#86baff" : "#c4d7ff";

  return (
    <>
      <CinematicColorManagement />
      <hemisphereLight args={["#dce8ff", "#342b2b", 0.82 * intensity]} />
      <ambientLight intensity={0.3 * intensity} color="#d5ddff" />
      <directionalLight
        castShadow
        position={[-5, 8, 5]}
        intensity={2.75 * intensity}
        color={keyColor}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.1}
        shadow-camera-far={35}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.00012}
        shadow-normalBias={0.025}
      />
      <pointLight position={[4, 3, 3]} intensity={1.05 * intensity} distance={14} color={fillColor} />
      <spotLight
        castShadow
        position={[1.5, 6, -4]}
        angle={0.72}
        penumbra={0.82}
        intensity={1.8 * intensity}
        distance={22}
        color={rimColor}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0002}
      />
    </>
  );
};

/** A physically shaded ground plane that receives the scene's shadow maps. */
export const ShadowGround: React.FC<{
  size?: number;
  color?: string;
  y?: number;
}> = ({size = 40, color = "#353943", y = 0}) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow>
    <planeGeometry args={[size, size]} />
    <meshStandardMaterial color={color} roughness={0.92} metalness={0.02} />
  </mesh>
);
