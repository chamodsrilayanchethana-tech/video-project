import React, {useMemo} from "react";
import {BufferAttribute, BufferGeometry} from "three";
import {WorkshopPhysicalMaterial} from "./WorkshopPhysicalMaterial";

/** Deterministic layered value field for lightweight procedural terrain. */
const heightAt = (x: number, z: number, seed: number): number => {
  const broad = Math.sin((x + seed * 3.1) * 0.19) * Math.cos((z - seed * 2.4) * 0.16);
  const medium = Math.sin((x * 0.47 + seed) * 0.73) * Math.cos((z * 0.39 - seed) * 0.61);
  const fine = Math.sin((x * 1.7 + z * 0.8 + seed) * 1.9) * 0.035;
  return broad * 0.72 + medium * 0.19 + fine;
};

export const createWorkshopTerrainGeometry = (
  size = 28,
  segments = 96,
  seed = 1,
): BufferGeometry => {
  const geometry = new BufferGeometry();
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let z = 0; z <= segments; z++) {
    for (let x = 0; x <= segments; x++) {
      const u = x / segments;
      const v = z / segments;
      const worldX = (u - 0.5) * size;
      const worldZ = (v - 0.5) * size;
      positions.push(worldX, heightAt(worldX, worldZ, seed), worldZ);
      uvs.push(u, v);
    }
  }

  for (let z = 0; z < segments; z++) {
    for (let x = 0; x < segments; x++) {
      const a = z * (segments + 1) + x;
      const b = a + segments + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }

  geometry.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
  geometry.setAttribute("uv", new BufferAttribute(new Float32Array(uvs), 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
};

export const WorkshopTerrain: React.FC<{
  size?: number;
  segments?: number;
  seed?: number;
  color?: string;
  detailScale?: number;
}> = ({
  size = 28,
  segments = 96,
  seed = 1,
  color = "#66775a",
  detailScale = 1.8,
}) => {
  const geometry = useMemo(
    () => createWorkshopTerrainGeometry(size, segments, seed),
    [size, segments, seed],
  );

  return (
    <mesh geometry={geometry} receiveShadow castShadow>
      <WorkshopPhysicalMaterial
        color={color}
        roughness={0.94}
        metalness={0}
        detailScale={detailScale}
        detailStrength={0.18}
      />
    </mesh>
  );
};
