import "@remotion/three";
import React from "react";
export type CharacterEmotion = "neutral" | "concerned" | "happy" | "surprised";
export type CharacterMotion = "idle" | "walk" | "run";

/**
 * Reusable volumetric 3D actor base.
 * This is a modular starting rig, not a substitute for a custom hero GLB on close-up shots.
 * Face points toward +Z. All motion is deterministic from the supplied Remotion frame.
 */
export const PremiumCharacter: React.FC<{
  frame?: number;
  motion?: CharacterMotion;
  emotion?: CharacterEmotion;
  skinColor?: string;
  hairColor?: string;
  outfitColor?: string;
  accentColor?: string;
  scale?: number;
}> = ({
  frame = 0,
  motion = "idle",
  emotion = "neutral",
  skinColor = "#b97854",
  hairColor = "#2b211f",
  outfitColor = "#263b52",
  accentColor = "#b88b52",
  scale = 1,
}) => {
  const phase = frame * (motion === "run" ? 0.24 : motion === "walk" ? 0.13 : 0.035);
  const stride = motion === "idle" ? 0 : Math.sin(phase) * (motion === "run" ? 0.62 : 0.34);
  const bob = motion === "idle" ? Math.sin(phase) * 0.012 : Math.abs(Math.sin(phase * 2)) * 0.055;
  const browTilt = emotion === "concerned" ? 0.16 : emotion === "surprised" ? -0.08 : 0;
  const eyeScale = emotion === "surprised" ? 1.1 : 1;
  const mouthScaleY = emotion === "happy" ? 0.55 : emotion === "surprised" ? 1.45 : 0.22;

  const limb = (side: -1 | 1, lower: number, material: string) => (
    <group position={[side * 0.205, 1.34, 0]} rotation={[0, 0, side * -0.12 + stride * side * 0.55]}>
      <mesh position={[0, -0.19, 0]} castShadow>
        <capsuleGeometry args={[0.075, 0.29, 5, 12]} />
        <meshStandardMaterial color={material} roughness={0.72} />
      </mesh>
      <mesh position={[0, -0.39, 0.012]} castShadow>
        <sphereGeometry args={[0.078, 18, 14]} />
        <meshStandardMaterial color={skinColor} roughness={0.68} />
      </mesh>
      <group position={[0, -0.42, 0]} rotation={[0, 0, lower * side]}>
        <mesh position={[0, -0.18, 0]} castShadow>
          <capsuleGeometry args={[0.061, 0.29, 5, 12]} />
          <meshStandardMaterial color={material} roughness={0.74} />
        </mesh>
        <mesh position={[0, -0.37, 0.025]} castShadow>
          <sphereGeometry args={[0.065, 16, 12]} />
          <meshStandardMaterial color={skinColor} roughness={0.7} />
        </mesh>
      </group>
    </group>
  );

  return (
    <group scale={scale} position-y={bob}>
      {/* Torso and pelvis: layered volume, not a flat cut-out. */}
      <mesh position={[0, 1.04, 0]} castShadow>
        <capsuleGeometry args={[0.235, 0.42, 7, 18]} />
        <meshPhysicalMaterial color={outfitColor} roughness={0.78} metalness={0.02} clearcoat={0.08} />
      </mesh>
      <mesh position={[0, 0.73, 0]} castShadow>
        <capsuleGeometry args={[0.19, 0.19, 5, 16]} />
        <meshStandardMaterial color={accentColor} roughness={0.82} />
      </mesh>
      {/* Neck and head with a jaw transition. */}
      <mesh position={[0, 1.39, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.09, 0.19, 16]} />
        <meshStandardMaterial color={skinColor} roughness={0.72} />
      </mesh>
      <group position={[0, 1.72, 0]}>
        <mesh scale={[0.19, 0.245, 0.185]} castShadow>
          <sphereGeometry args={[1, 32, 24]} />
          <meshPhysicalMaterial color={skinColor} roughness={0.68} clearcoat={0.04} />
        </mesh>
        {/* Jaw/chin plane */}
        <mesh position={[0, -0.135, 0.028]} scale={[0.13, 0.075, 0.13]} castShadow>
          <sphereGeometry args={[1, 24, 16]} />
          <meshStandardMaterial color={skinColor} roughness={0.72} />
        </mesh>
        {/* Ears */}
        {([-1, 1] as const).map((side) => (
          <mesh key={side} position={[side * 0.19, -0.012, -0.005]} scale={[0.038, 0.06, 0.032]} castShadow>
            <sphereGeometry args={[1, 18, 14]} />
            <meshStandardMaterial color={skinColor} roughness={0.75} />
          </mesh>
        ))}
        {/* Hair cap and swept-back volume */}
        <mesh position={[0, 0.155, -0.018]} scale={[0.195, 0.105, 0.19]} castShadow>
          <sphereGeometry args={[1, 28, 18]} />
          <meshStandardMaterial color={hairColor} roughness={0.82} />
        </mesh>
        <mesh position={[-0.085, 0.105, 0.125]} rotation={[0.08, 0, -0.22]} scale={[0.105, 0.065, 0.065]} castShadow>
          <sphereGeometry args={[1, 20, 14]} />
          <meshStandardMaterial color={hairColor} roughness={0.8} />
        </mesh>
        {/* Eye sockets, eyeballs and brows */}
        {([-1, 1] as const).map((side) => (
          <group key={side} position={[side * 0.068, 0.012, 0.158]}>
            <mesh scale={[0.036, 0.028 * eyeScale, 0.014]}>
              <sphereGeometry args={[1, 20, 14]} />
              <meshStandardMaterial color="#d8d2c8" roughness={0.42} />
            </mesh>
            <mesh position={[0, 0, 0.013]} scale={[0.013, 0.019 * eyeScale, 0.008]}>
              <sphereGeometry args={[1, 16, 12]} />
              <meshStandardMaterial color="#3a2923" roughness={0.34} />
            </mesh>
            <mesh position={[0, 0.052, 0.002]} rotation={[0, 0, side * browTilt]} castShadow>
              <capsuleGeometry args={[0.008, 0.052, 3, 8]} />
              <meshStandardMaterial color={hairColor} roughness={0.82} />
            </mesh>
          </group>
        ))}
        {/* Nose bridge and tip */}
        <mesh position={[0, -0.035, 0.181]} rotation={[0.18, 0, 0]} scale={[0.025, 0.052, 0.03]} castShadow>
          <sphereGeometry args={[1, 18, 14]} />
          <meshStandardMaterial color={skinColor} roughness={0.7} />
        </mesh>
        {/* Mouth */}
        <mesh position={[0, -0.105, 0.16]} scale={[0.031, 0.006 * mouthScaleY, 0.005]}>
          <sphereGeometry args={[1, 18, 12]} />
          <meshStandardMaterial color="#512d2b" roughness={0.8} />
        </mesh>
      </group>
      {/* Shoulder masses and articulated arms */}
      {limb(-1, 0.12, outfitColor)}
      {limb(1, 0.12, outfitColor)}
      {/* Legs with separate upper/lower segments and grounded shoes */}
      {([-1, 1] as const).map((side) => (
        <group key={side} position={[side * 0.105, 0.62, 0]} rotation={[0, 0, stride * side]}>
          <mesh position={[0, -0.19, 0]} castShadow>
            <capsuleGeometry args={[0.082, 0.31, 5, 12]} />
            <meshStandardMaterial color={outfitColor} roughness={0.8} />
          </mesh>
          <group position={[0, -0.39, 0]} rotation={[0, 0, Math.max(0, -stride * side) * 0.45]}>
            <mesh position={[0, -0.16, 0]} castShadow>
              <capsuleGeometry args={[0.064, 0.27, 5, 12]} />
              <meshStandardMaterial color={outfitColor} roughness={0.82} />
            </mesh>
            <mesh position={[0, -0.32, 0.075]} castShadow>
              <capsuleGeometry args={[0.07, 0.15, 5, 12]} />
              <meshPhysicalMaterial color="#262a30" roughness={0.56} clearcoat={0.12} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
};
