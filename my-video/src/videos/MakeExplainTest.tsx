import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";

const Wood = "#8b5a35";

const Character: React.FC<{ frame: number }> = ({ frame }) => {
  const swing = Math.sin(frame * 0.12) * 0.35;
  const bob = Math.abs(Math.sin(frame * 0.12)) * 0.06;
  return (
    <group position={[0, 0.95 + bob, 0.15]}>
      <mesh position={[0, 0.78, 0]} castShadow>
        <sphereGeometry args={[0.32, 32, 24]} />
        <meshStandardMaterial color="#edc29e" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.0, -0.025]} scale={[1, 0.42, 0.95]} castShadow>
        <sphereGeometry args={[0.3, 24, 16]} />
        <meshStandardMaterial color="#292321" roughness={0.95} />
      </mesh>
      {[-0.12, 0.12].map((x) => (
        <mesh key={x} position={[x, 0.81, 0.285]}>
          <sphereGeometry args={[0.035, 16, 12]} />
          <meshStandardMaterial color="#171717" />
        </mesh>
      ))}
      <mesh position={[0, 0.22, 0]} castShadow>
        <capsuleGeometry args={[0.24, 0.48, 8, 16]} />
        <meshStandardMaterial color="#f1c542" roughness={0.82} />
      </mesh>
      <mesh position={[-0.32, 0.27, 0]} rotation={[0, 0, 0.48 + swing * 0.25]} castShadow>
        <capsuleGeometry args={[0.07, 0.46, 6, 12]} />
        <meshStandardMaterial color="#edc29e" />
      </mesh>
      <mesh position={[0.32, 0.27, 0]} rotation={[0, 0, -0.48 - swing * 0.25]} castShadow>
        <capsuleGeometry args={[0.07, 0.46, 6, 12]} />
        <meshStandardMaterial color="#edc29e" />
      </mesh>
      <mesh position={[-0.13, -0.38, 0]} rotation={[swing, 0, 0]} castShadow>
        <capsuleGeometry args={[0.08, 0.52, 6, 12]} />
        <meshStandardMaterial color="#69737b" />
      </mesh>
      <mesh position={[0.13, -0.38, 0]} rotation={[-swing, 0, 0]} castShadow>
        <capsuleGeometry args={[0.08, 0.52, 6, 12]} />
        <meshStandardMaterial color="#69737b" />
      </mesh>
    </group>
  );
};

const BridgeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cameraX = interpolate(frame, [0, fps * 8], [-0.55, 0.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const coinRotation = frame * 0.035;
  return (
    <ThreeCanvas width={1080} height={1920} camera={{ position: [cameraX, 3.0, 7.0], fov: 37 }} shadows>
      <color attach="background" args={["#b9d9e8"]} />
      <fog attach="fog" args={["#b9d9e8", 11, 24]} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 9, 5]} intensity={2.0} castShadow />
      <group position={[0, -0.65, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.28, -1]} receiveShadow>
          <planeGeometry args={[30, 30]} />
          <meshStandardMaterial color="#4b9fbd" roughness={0.25} metalness={0.12} />
        </mesh>
        {Array.from({ length: 10 }, (_, i) => (
          <mesh key={i} position={[0, 0, 2.45 - i * 0.55]} scale={[2.15, 0.16, 0.51]} castShadow receiveShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={Wood} roughness={0.85} />
          </mesh>
        ))}
        {[-1, 1].map((x) => (
          <group key={x}>
            <mesh position={[x * 0.98, 0.62, 0]} castShadow>
              <boxGeometry args={[0.12, 0.12, 5.3]} />
              <meshStandardMaterial color="#70472d" roughness={0.9} />
            </mesh>
            {Array.from({ length: 8 }, (_, i) => (
              <mesh key={i} position={[x * 0.98, 0.08, 2.25 - i * 0.64]} castShadow>
                <cylinderGeometry args={[0.11, 0.15, 1.3, 12]} />
                <meshStandardMaterial color="#70472d" roughness={0.9} />
              </mesh>
            ))}
          </group>
        ))}
        <Character frame={frame} />
        <group position={[0.95, 1.85, -1.2]} rotation={[0.12, coinRotation, 0.1]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.38, 0.38, 0.13, 48]} />
            <meshStandardMaterial color="#e6ad25" metalness={0.72} roughness={0.24} />
          </mesh>
          <mesh position={[0, 0, 0.075]}>
            <torusGeometry args={[0.27, 0.018, 10, 48]} />
            <meshStandardMaterial color="#fff0ad" metalness={0.55} roughness={0.25} />
          </mesh>
        </group>
        {[-1, 1].map((x) => (
          <mesh key={x} position={[x * 2.0, -0.02, -0.9]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[2.8, 7]} />
            <meshStandardMaterial color="#79a66a" roughness={1} />
          </mesh>
        ))}
      </group>
    </ThreeCanvas>
  );
};

export const MakeExplainTest: React.FC = () => <BridgeScene />;
