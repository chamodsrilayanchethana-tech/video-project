import React from "react";

/**
 * Reusable street-level infrastructure for aerial and oblique city scenes.
 * All geometry is procedural and deterministic; no runtime asset requests.
 */
export const UrbanRoadInfrastructure: React.FC<{
  roadWidth?: number;
  roadLength?: number;
  crossings?: number[];
}> = ({roadWidth = 12.2, roadLength = 150, crossings = [-42, 0, 42]}) => {
  const halfRoad = roadWidth / 2;
  const signalPositions = crossings.flatMap((z) => [
    {x: -halfRoad - 0.72, z},
    {x: halfRoad + 0.72, z},
  ]);

  return (
    <group>
      {/* Raised kerbs create a clear physical boundary between road and pavement. */}
      {[-1, 1].map((side) => (
        <mesh key={`kerb-${side}`} position={[side * (halfRoad + 0.035), 0.12, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.18, 0.24, roadLength]} />
          <meshStandardMaterial color="#b8b5ac" roughness={0.92} />
        </mesh>
      ))}

      {crossings.map((z) => (
        <group key={`crossing-${z}`} position={[0, 0.075, z]}>
          {Array.from({length: 9}, (_, index) => (
            <mesh key={index} position={[-halfRoad + 0.82 + index * ((roadWidth - 1.64) / 8), 0, 0]}>
              <boxGeometry args={[0.58, 0.035, 2.35]} />
              <meshStandardMaterial color="#e8e8e3" roughness={0.82} />
            </mesh>
          ))}
          {/* Stop bars sit just before each pedestrian crossing. */}
          {[-1, 1].map((side) => (
            <mesh key={side} position={[0, 0.012, side * 1.55]}>
              <boxGeometry args={[roadWidth - 0.8, 0.025, 0.16]} />
              <meshStandardMaterial color="#e6e5df" roughness={0.86} />
            </mesh>
          ))}
        </group>
      ))}

      {signalPositions.map(({x, z}, index) => (
        <group key={`signal-${index}`} position={[x, 0, z]}>
          <mesh position={[0, 2.0, 0]} castShadow>
            <cylinderGeometry args={[0.065, 0.09, 4, 10]} />
            <meshStandardMaterial color="#343a3d" metalness={0.68} roughness={0.38} />
          </mesh>
          <mesh position={[0, 4.08, 0]} castShadow>
            <boxGeometry args={[0.34, 1.05, 0.28]} />
            <meshStandardMaterial color="#252b2e" roughness={0.5} metalness={0.18} />
          </mesh>
          {[
            {y: 4.39, color: "#d94b43", emissive: "#6b1712"},
            {y: 4.08, color: "#e6b84d", emissive: "#62440d"},
            {y: 3.77, color: "#4c9b62", emissive: "#174b29"},
          ].map((light) => (
            <mesh key={light.y} position={[0, light.y, 0.151]}>
              <circleGeometry args={[0.095, 16]} />
              <meshStandardMaterial color={light.color} emissive={light.emissive} emissiveIntensity={0.28} roughness={0.32} />
            </mesh>
          ))}
          <mesh position={[0, 4.67, 0]}>
            <boxGeometry args={[0.48, 0.08, 0.42]} />
            <meshStandardMaterial color="#343a3d" metalness={0.48} roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
