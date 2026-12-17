import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {CinematicFinish} from "../graphics/CinematicFinish";
import {PbrMaterial, type PbrTextureSet} from "../graphics/PbrMaterial";
import {usePbrTextureSet} from "../graphics/usePbrTextureSet";

type BuildingProps = {x: number; z: number; width: number; height: number; depth: number; tint: string; seed: number; facade: PbrTextureSet; brick: PbrTextureSet; roof: PbrTextureSet};

const Building: React.FC<BuildingProps> = ({x, z, width, height, depth, tint, seed, facade, brick, roof}) => {
  const rows = Math.max(2, Math.floor(height / 1.25));
  const cols = Math.max(2, Math.floor(width / 0.9));
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <PbrMaterial maps={seed % 3 === 0 ? brick : facade} color={tint} roughness={0.86} />
      </mesh>
      <mesh position={[0, height + 0.12, 0]} castShadow>
        <boxGeometry args={[width + 0.12, 0.24, depth + 0.12]} />
        <PbrMaterial maps={roof} color="#d4d0c5" roughness={0.9} />
      </mesh>
      {Array.from({length: rows}, (_, row) =>
        Array.from({length: cols}, (_, col) => {
          const lit = (row * 7 + col * 3 + seed) % 11 === 0;
          return (
            <mesh key={row + "-" + col} position={[
              -width / 2 + ((col + 0.5) * width) / cols,
              0.9 + row * ((height - 1.4) / Math.max(1, rows - 1)),
              depth / 2 + 0.012,
            ]}>
              <boxGeometry args={[Math.min(0.48, width / cols * 0.56), 0.52, 0.025]} />
              <meshStandardMaterial color={lit ? "#e8d5a1" : "#527080"} roughness={0.28} metalness={0.12} emissive={lit ? "#8b6d37" : "#142b3a"} emissiveIntensity={lit ? 0.18 : 0.04} />
            </mesh>
          );
        }),
      )}
      <mesh position={[0, height + 0.42, 0]} castShadow>
        <boxGeometry args={[width * 0.32, 0.42, depth * 0.34]} />
        <meshStandardMaterial color="#8b9696" roughness={0.88} />
      </mesh>
    </group>
  );
};

const AutumnTree: React.FC<{x: number; z: number; scale: number; color: string; leaves: PbrTextureSet; bark: PbrTextureSet}> = ({x, z, scale, color, leaves, bark}) => (
  <group position={[x, 0, z]} scale={scale}>
    <mesh position={[0, 1.25, 0]} castShadow>
      <cylinderGeometry args={[0.14, 0.22, 2.5, 10]} />
      <PbrMaterial maps={bark} color="#8b7259" roughness={1} />
    </mesh>
    {[[0, 2.7, 0, 1.12], [-0.48, 2.35, 0.2, 0.72], [0.48, 2.42, -0.16, 0.76], [0.05, 3.35, 0.12, 0.68]].map((p, i) => (
      <mesh key={i} position={[p[0], p[1], p[2]]} castShadow>
        <icosahedronGeometry args={[p[3], 2]} />
        <PbrMaterial maps={leaves} color={color} roughness={0.96} />
      </mesh>
    ))}
  </group>
);

const StreetCar: React.FC<{x: number; z: number; color: string; frame: number; speed: number; direction: 1 | -1}> = ({x, z, color, frame, speed, direction}) => {
  const travel = ((z + frame * speed * direction + 52) % 104 + 104) % 104 - 52;
  return (
    <group position={[x, 0, travel]} rotation-y={direction === 1 ? 0 : Math.PI}>
      <mesh position={[0, 0.54, 0]} castShadow>
        <boxGeometry args={[1.25, 0.72, 2.45]} />
        <meshStandardMaterial color={color} roughness={0.34} metalness={0.18} />
      </mesh>
      <mesh position={[0, 0.98, -0.12]}>
        <boxGeometry args={[1.02, 0.36, 1.18]} />
        <meshPhysicalMaterial color="#8fa9b7" roughness={0.16} metalness={0.1} transparent opacity={0.9} />
      </mesh>
      {[-1, 1].map((side) => [-1, 1].map((end) => (
        <mesh key={side + ":" + end} position={[side * 0.65, 0.25, end * 0.76]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.22, 0.12, 16]} />
          <meshStandardMaterial color="#17191c" roughness={0.9} />
        </mesh>
      )))}
      {[-0.38, 0.38].map((offset) => (
        <mesh key={offset} position={[offset, 0.5, 1.24]}>
          <boxGeometry args={[0.2, 0.12, 0.025]} />
          <meshBasicMaterial color="#fff0c4" />
        </mesh>
      ))}
    </group>
  );
};

const Lamp: React.FC<{x: number; z: number}> = ({x, z}) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, 2.8, 0]} castShadow>
      <cylinderGeometry args={[0.055, 0.075, 5.6, 8]} />
      <meshStandardMaterial color="#343b40" metalness={0.72} roughness={0.34} />
    </mesh>
    <mesh position={[-0.38, 5.48, 0]}>
      <boxGeometry args={[0.82, 0.12, 0.2]} />
      <meshStandardMaterial color="#e4e0d0" emissive="#ffe4a8" emissiveIntensity={0.42} />
    </mesh>
  </group>
);

export const UrbanWorld: React.FC<{frame: number}> = ({frame}) => {
  const asphalt = usePbrTextureSet({
    baseColor: staticFile("assets/polyhaven/textures/asphalt_02/asphalt_02_diff_2k.jpg"),
    normal: staticFile("assets/polyhaven/textures/asphalt_02/asphalt_02_nor_gl_2k.jpg"),
    roughness: staticFile("assets/polyhaven/textures/asphalt_02/asphalt_02_rough_ao_2k.jpg"),
  }, [2, 24]);
  const pavement = usePbrTextureSet({
    baseColor: staticFile("assets/polyhaven/textures/concrete_pavement/concrete_pavement_diff_2k.jpg"),
    normal: staticFile("assets/polyhaven/textures/concrete_pavement/concrete_pavement_nor_gl_2k.jpg"),
    roughness: staticFile("assets/polyhaven/textures/concrete_pavement/concrete_pavement_rough_2k.jpg"),
    ambientOcclusion: staticFile("assets/polyhaven/textures/concrete_pavement/concrete_pavement_ao_2k.jpg"),
  }, [2, 24]);
  const grass = usePbrTextureSet({
    baseColor: staticFile("assets/polyhaven/textures/leafy_grass/leafy_grass_diff_2k.jpg"),
    normal: staticFile("assets/polyhaven/textures/leafy_grass/leafy_grass_nor_gl_2k.jpg"),
    roughness: staticFile("assets/polyhaven/textures/leafy_grass/leafy_grass_rough_2k.jpg"),
  }, [16, 30]);
  const facade = usePbrTextureSet({
    baseColor: staticFile("assets/polyhaven/textures/concrete_tile_facade/concrete_tile_facade_diff_2k.jpg"),
    normal: staticFile("assets/polyhaven/textures/concrete_tile_facade/concrete_tile_facade_nor_gl_2k.jpg"),
    roughness: staticFile("assets/polyhaven/textures/concrete_tile_facade/concrete_tile_facade_rough_2k.jpg"),
    ambientOcclusion: staticFile("assets/polyhaven/textures/concrete_tile_facade/concrete_tile_facade_ao_2k.jpg"),
    displacement: staticFile("assets/polyhaven/textures/concrete_tile_facade/concrete_tile_facade_disp_2k.jpg"),
  }, [2, 3]);
  const brick = usePbrTextureSet({
    baseColor: staticFile("assets/polyhaven/textures/brick_wall_02/brick_wall_02_diff_2k.jpg"),
    normal: staticFile("assets/polyhaven/textures/brick_wall_02/brick_wall_02_nor_gl_2k.jpg"),
    roughness: staticFile("assets/polyhaven/textures/brick_wall_02/brick_wall_02_rough_2k.jpg"),
    ambientOcclusion: staticFile("assets/polyhaven/textures/brick_wall_02/brick_wall_02_ao_2k.jpg"),
    displacement: staticFile("assets/polyhaven/textures/brick_wall_02/brick_wall_02_disp_2k.jpg"),
  }, [2, 3]);
  const roof = usePbrTextureSet({
    baseColor: staticFile("assets/polyhaven/textures/clay_roof_tiles_02/clay_roof_tiles_02_diff_2k.jpg"),
    normal: staticFile("assets/polyhaven/textures/clay_roof_tiles_02/clay_roof_tiles_02_nor_gl_2k.jpg"),
    roughness: staticFile("assets/polyhaven/textures/clay_roof_tiles_02/clay_roof_tiles_02_rough_2k.jpg"),
    ambientOcclusion: staticFile("assets/polyhaven/textures/clay_roof_tiles_02/clay_roof_tiles_02_ao_2k.jpg"),
  }, [2, 2]);
  const leaves = usePbrTextureSet({
    baseColor: staticFile("assets/polyhaven/textures/forest_leaves_02/forest_leaves_02_diffuse_2k.jpg"),
    normal: staticFile("assets/polyhaven/textures/forest_leaves_02/forest_leaves_02_nor_gl_2k.jpg"),
    roughness: staticFile("assets/polyhaven/textures/forest_leaves_02/forest_leaves_02_rough_2k.jpg"),
  }, [2, 2]);
  const bark = usePbrTextureSet({
    baseColor: staticFile("assets/polyhaven/textures/pine_bark/pine_bark_diff_2k.jpg"),
    normal: staticFile("assets/polyhaven/textures/pine_bark/pine_bark_nor_gl_2k.jpg"),
    roughness: staticFile("assets/polyhaven/textures/pine_bark/pine_bark_rough_2k.jpg"),
  }, [1, 2]);
  const foliage = ["#b65e3e", "#d18a3c", "#a94d43", "#bd9b42", "#738b4c"];
  const buildingTints = ["#d4d0c5", "#b9c5c5", "#c7b8a8", "#b8c2c9", "#d2c9b7"];
  return (
    <>
      <color attach="background" args={["#b7cbd7"]} />
      <fog attach="fog" args={["#b7cbd7", 54, 150]} />
      <ambientLight intensity={0.78} />
      <hemisphereLight args={["#e4f1ff", "#66734e", 1.05]} />
      <directionalLight position={[-28, 42, 20]} intensity={2.35} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-45} shadow-camera-right={45} shadow-camera-top={65} shadow-camera-bottom={-65} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.11, 0]} receiveShadow>
        <planeGeometry args={[150, 180]} />
        <PbrMaterial maps={grass} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.015, 0]} receiveShadow>
        <planeGeometry args={[12.2, 150]} />
        <PbrMaterial maps={asphalt} roughness={0.94} />
      </mesh>
      {[-7.3, 7.3].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0, 0]} receiveShadow>
          <planeGeometry args={[2.3, 150]} />
          <PbrMaterial maps={pavement} roughness={0.9} />
        </mesh>
      ))}
      {[-5.55, 5.55].map((x) => (
        <mesh key={x} position={[x, 0.035, 0]}>
          <boxGeometry args={[0.13, 0.05, 150]} />
          <meshStandardMaterial color="#e8e5dc" roughness={0.75} />
        </mesh>
      ))}
      <mesh position={[0, 0.035, 0]}>
        <boxGeometry args={[0.12, 0.05, 150]} />
        <meshStandardMaterial color="#e6c75e" roughness={0.68} />
      </mesh>
      <mesh position={[0.22, 0.036, 0]}>
        <boxGeometry args={[0.045, 0.05, 150]} />
        <meshStandardMaterial color="#e6c75e" roughness={0.68} />
      </mesh>
      {[-3.1, 3.1].map((x) => Array.from({length: 20}, (_, i) => (
        <mesh key={x + ":" + i} position={[x, 0.04, -70 + i * 7.2]}>
          <boxGeometry args={[0.075, 0.04, 3.5]} />
          <meshStandardMaterial color="#f0eee8" roughness={0.78} />
        </mesh>
      )))}
      {Array.from({length: 13}, (_, i) => (
        <React.Fragment key={i}>
          <AutumnTree x={-9.3} z={-66 + i * 10.8} scale={0.82 + (i % 3) * 0.12} color={foliage[i % foliage.length]} leaves={leaves} bark={bark} />
          <AutumnTree x={9.3} z={-61 + i * 10.8} scale={0.86 + (i % 2) * 0.14} color={foliage[(i + 2) % foliage.length]} leaves={leaves} bark={bark} />
          <Lamp x={-7.0} z={-62 + i * 11} />
          <Lamp x={7.0} z={-56 + i * 11} />
        </React.Fragment>
      ))}
      {Array.from({length: 7}, (_, i) => (
        <React.Fragment key={i}>
          <Building x={-16.5 - (i % 2) * 2.2} z={-59 + i * 18} width={7 + (i % 3)} height={8 + ((i * 7) % 19)} depth={8} tint={buildingTints[i % buildingTints.length]} seed={i + 1} facade={facade} brick={brick} roof={roof} />
          <Building x={16.5 + (i % 2) * 2.2} z={-50 + i * 18} width={7.5 + (i % 2)} height={10 + ((i * 5) % 21)} depth={8.5} tint={buildingTints[(i + 2) % buildingTints.length]} seed={i + 8} facade={facade} brick={brick} roof={roof} />
        </React.Fragment>
      ))}
      {Array.from({length: 12}, (_, i) => (
        <Building x={(i % 2 ? 1 : -1) * (25 + (i % 3) * 10)} z={-118 + i * 9} width={8 + (i % 4)} height={18 + ((i * 11) % 36)} depth={9} tint="#aab9bd" seed={i + 20} facade={facade} brick={brick} roof={roof} />
      ))}
      <StreetCar x={-2.1} z={22} color="#355c7e" frame={frame} speed={0.11} direction={-1} />
      <StreetCar x={2.1} z={-12} color="#b6b9b4" frame={frame} speed={0.13} direction={1} />
      <StreetCar x={-2.1} z={-35} color="#a64f3e" frame={frame} speed={0.1} direction={-1} />
      <StreetCar x={2.1} z={42} color="#4d6754" frame={frame} speed={0.12} direction={1} />
    </>
  );
};

export const UrbanAerialShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const drift = interpolate(frame, [0, 450], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const opacity = interpolate(frame, [0, 18], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{backgroundColor: "#b7cbd7"}}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{
          fov: 47,
          position: [0, 26 - drift * 1.4, 35 - drift * 3.2],
          rotation: [-0.67, 0, 0],
          near: 0.1,
          far: 220,
        }}
        shadows
        style={{width: "100%", height: "100%", opacity}}
      >
        <UrbanWorld frame={frame} />
      </ThreeCanvas>
      <CinematicFinish strength={0.28} letterbox={false} />
    </AbsoluteFill>
  );
};
