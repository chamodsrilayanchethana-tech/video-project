import React from "react";

type ArchitecturalFacadeProps = {
  width: number;
  height: number;
  depth: number;
  rows: number;
  cols: number;
  seed: number;
};

/**
 * Lightweight procedural facade kit: recessed glazing, frames, sills,
 * periodic balconies, floor bands, corner pilasters and rooftop equipment.
 * Geometry is deterministic and requires no runtime network requests.
 */
export const ArchitecturalFacade: React.FC<ArchitecturalFacadeProps> = ({
  width, height, depth, rows, cols, seed,
}) => {
  const frontZ = depth / 2 + 0.035;
  const usableHeight = Math.max(1, height - 1.8);
  const floorStep = usableHeight / Math.max(1, rows - 1);
  const windowWidth = Math.min(0.5, (width / cols) * 0.58);
  const windowHeight = Math.min(0.68, Math.max(0.38, floorStep * 0.48));
  const frameColor = seed % 2 === 0 ? "#d8d4c9" : "#aeb9bc";

  return (
    <group>
      {Array.from({length: rows}, (_, row) => (
        <React.Fragment key={`floor-${row}`}>
          {Array.from({length: cols}, (_, col) => {
            const x = -width / 2 + ((col + 0.5) * width) / cols;
            const y = 0.92 + row * floorStep;
            const balcony = row > 0 && (row + col + seed) % 5 === 0 && width > 6.5;
            return (
              <group key={`window-${row}-${col}`} position={[x, y, frontZ]}>
                <mesh castShadow>
                  <boxGeometry args={[windowWidth + 0.13, windowHeight + 0.13, 0.09]} />
                  <meshStandardMaterial color={frameColor} roughness={0.72} />
                </mesh>
                <mesh position={[0, 0, 0.052]}>
                  <boxGeometry args={[windowWidth, windowHeight, 0.018]} />
                  <meshPhysicalMaterial color={row % 3 === 0 ? "#8da9b7" : "#547486"} roughness={0.16} metalness={0.22} clearcoat={0.8} clearcoatRoughness={0.12} />
                </mesh>
                <mesh position={[0, 0, 0.066]}>
                  <boxGeometry args={[0.035, windowHeight, 0.018]} />
                  <meshStandardMaterial color="#d7dedc" metalness={0.48} roughness={0.3} />
                </mesh>
                <mesh position={[0, -windowHeight / 2 - 0.075, 0.095]} castShadow>
                  <boxGeometry args={[windowWidth + 0.2, 0.12, 0.2]} />
                  <meshStandardMaterial color="#c6c1b5" roughness={0.84} />
                </mesh>
                {balcony && (
                  <group position={[0, -windowHeight / 2 - 0.04, 0.18]}>
                    <mesh position={[0, -0.09, 0.2]} castShadow>
                      <boxGeometry args={[windowWidth + 0.5, 0.12, 0.62]} />
                      <meshStandardMaterial color="#aaa99f" roughness={0.9} />
                    </mesh>
                    <mesh position={[0, 0.34, 0.48]}>
                      <boxGeometry args={[windowWidth + 0.48, 0.045, 0.045]} />
                      <meshStandardMaterial color="#50595d" metalness={0.72} roughness={0.3} />
                    </mesh>
                    {Array.from({length: 5}, (_, rail) => (
                      <mesh key={rail} position={[-(windowWidth + 0.36) / 2 + rail * (windowWidth + 0.36) / 4, 0.12, 0.48]}>
                        <boxGeometry args={[0.035, 0.42, 0.035]} />
                        <meshStandardMaterial color="#626c70" metalness={0.68} roughness={0.34} />
                      </mesh>
                    ))}
                  </group>
                )}
              </group>
            );
          })}
          {row > 0 && (
            <mesh position={[0, 0.42 + row * floorStep, depth / 2 + 0.055]} castShadow>
              <boxGeometry args={[width + 0.16, 0.075, 0.16]} />
              <meshStandardMaterial color="#c8c3b8" roughness={0.88} />
            </mesh>
          )}
        </React.Fragment>
      ))}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * (width / 2 - 0.12), height / 2, depth / 2 + 0.045]} castShadow>
          <boxGeometry args={[0.22, height, 0.14]} />
          <meshStandardMaterial color="#c4c0b5" roughness={0.86} />
        </mesh>
      ))}
      <mesh position={[0, 0.62, depth / 2 + 0.09]} castShadow>
        <boxGeometry args={[width + 0.22, 0.2, 0.22]} />
        <meshStandardMaterial color="#aaa69b" roughness={0.9} />
      </mesh>
      <group position={[width * 0.2, height + 0.34, 0]}>
        <mesh castShadow>
          <boxGeometry args={[width * 0.2, 0.58, depth * 0.28]} />
          <meshStandardMaterial color="#7c8585" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.31, 0]}>
          <boxGeometry args={[width * 0.22, 0.06, depth * 0.3]} />
          <meshStandardMaterial color="#555f62" metalness={0.38} roughness={0.6} />
        </mesh>
      </group>
      <group position={[-width * 0.22, height + 0.22, depth * 0.12]}>
        <mesh castShadow>
          <boxGeometry args={[0.72, 0.38, 0.58]} />
          <meshStandardMaterial color="#a4aaa7" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <boxGeometry args={[0.78, 0.04, 0.64]} />
          <meshStandardMaterial color="#626d70" metalness={0.35} roughness={0.58} />
        </mesh>
      </group>
    </group>
  );
};
