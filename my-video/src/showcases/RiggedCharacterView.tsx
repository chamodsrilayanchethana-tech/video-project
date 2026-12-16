import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {AbsoluteFill} from "remotion";
import {RiggedGLBCharacter} from "../graphics/RiggedGLBCharacter";
import {CinematicColorManagement} from "../graphics/CinematicColorManagement";
import {CinematicFinish} from "../graphics/CinematicFinish";

export type CharacterView = "front" | "side" | "three-quarter" | "close-up";

const views: Record<CharacterView, {camera: [number, number, number]; scale: number; rotation: [number, number, number]}> = {
  front: {camera: [0, 1.0, 4.2], scale: 1, rotation: [0, 0, 0]},
  side: {camera: [4.2, 1.0, 0], scale: 1, rotation: [0, Math.PI / 2, 0]},
  "three-quarter": {camera: [3.0, 1.0, 3.0], scale: 1, rotation: [0, 0, 0]},
  "close-up": {camera: [0, 1.35, 2.35], scale: 1.55, rotation: [0, 0, 0]},
};

export const RiggedCharacterView: React.FC<{view: CharacterView}> = ({view}) => {
  const config = views[view];
  return (
    <AbsoluteFill style={{background: "linear-gradient(145deg, #101a27 0%, #26384a 55%, #111923 100%)"}}>
      <ThreeCanvas
        width={1280}
        height={720}
        camera={{position: config.camera, fov: view === "close-up" ? 32 : 38}}
        shadows
        style={{width: "100%", height: "100%"}}
      >
        <CinematicColorManagement exposure={1.08} />
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 7, 5]} intensity={2.2} castShadow />
        <directionalLight position={[-4, 3, -3]} intensity={1.1} color="#9bb8d6" />
        <spotLight position={[0, 5, 2]} intensity={1.4} angle={0.55} penumbra={0.7} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.025, 0]} receiveShadow>
          <planeGeometry args={[30, 30]} />
          <meshStandardMaterial color="#273441" roughness={0.82} />
        </mesh>
        <group position={[0, -0.88, 0]} scale={config.scale}>
          <RiggedGLBCharacter
            position={[0, 0, 0]}
            rotation={config.rotation}
            scale={1}
            animationIndex={0}
          />
        </group>
      </ThreeCanvas>
      <CinematicFinish strength={0.72} />
      <div style={{position: "absolute", left: 36, bottom: 28, color: "#eef4fa", fontFamily: "Arial, sans-serif", fontSize: 18, letterSpacing: 3, fontWeight: 700}}>
        {view.toUpperCase().replace("-", " ")} VIEW
      </div>
    </AbsoluteFill>
  );
};
