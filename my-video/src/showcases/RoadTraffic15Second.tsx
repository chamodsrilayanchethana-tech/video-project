import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {CinematicFinish} from "../graphics/CinematicFinish";
import {PbrMaterial} from "../graphics/PbrMaterial";
import {usePbrTextureSet} from "../graphics/usePbrTextureSet";

type TrafficCar = {
  id: string;
  lane: number;
  offset: number;
  speed: number;
  color: string;
  type?: "car" | "van";
};

const traffic: TrafficCar[] = [
  {id: "sedan-blue", lane: -2.9, offset: 0, speed: 0.105, color: "#315f8d"},
  {id: "car-white", lane: -1.0, offset: 13, speed: 0.12, color: "#e8e8df"},
  {id: "car-red", lane: 1.0, offset: 6, speed: 0.115, color: "#a83e35"},
  {id: "van-cream", lane: 2.9, offset: 22, speed: 0.09, color: "#c9b99b", type: "van"},
  {id: "car-green", lane: -2.9, offset: 28, speed: 0.11, color: "#52765e"},
  {id: "car-charcoal", lane: 1.0, offset: 31, speed: 0.12, color: "#454b52"},
  {id: "car-silver", lane: -1.0, offset: 38, speed: 0.1, color: "#9ba7ad"},
  {id: "car-yellow", lane: 2.9, offset: 11, speed: 0.105, color: "#c69a3c"},
];

const RoadCar: React.FC<{car: TrafficCar; frame: number; z: number; direction: 1 | -1}> = ({car, frame, z, direction}) => {
  const van = car.type === "van";
  const length = van ? 2.7 : 2.25;
  const wheelSpin = frame * car.speed * direction * 1.8;
  return (
    <group position={[car.lane, 0, z]} rotation-y={direction === 1 ? 0 : Math.PI}>
      <mesh position={[0, van ? 0.62 : 0.48, 0]} castShadow receiveShadow>
        <boxGeometry args={[van ? 1.18 : 1.22, van ? 1.0 : 0.72, length]} />
        <meshStandardMaterial color={car.color} roughness={0.48} metalness={0.12} />
      </mesh>
      {!van ? (
        <mesh position={[0, 0.91, -0.12]} castShadow>
          <boxGeometry args={[1.02, 0.42, 1.02]} />
          <meshPhysicalMaterial color="#8ca6b5" roughness={0.18} metalness={0.12} transparent opacity={0.88} />
        </mesh>
      ) : (
        <mesh position={[0, 0.77, -0.22]}>
          <boxGeometry args={[1.08, 0.56, 1.42]} />
          <meshPhysicalMaterial color="#9fb0b7" roughness={0.22} metalness={0.08} transparent opacity={0.82} />
        </mesh>
      )}
      {[-1, 1].map((side) => [-1, 1].map((end) => (
        <mesh key={side + ":" + end} position={[side * 0.63, 0.25, end * (length * 0.31)]} rotation={[wheelSpin, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.14, 18]} />
          <meshStandardMaterial color="#17191c" roughness={0.88} />
        </mesh>
      )))}
      {[-0.38, 0.38].map((x) => (
        <mesh key={x} position={[x, 0.48, length / 2 + 0.012]}>
          <boxGeometry args={[0.22, 0.13, 0.035]} />
          <meshBasicMaterial color="#fff0c6" />
        </mesh>
      ))}
      {[-0.4, 0.4].map((x) => (
        <mesh key={x} position={[x, 0.48, -length / 2 - 0.012]}>
          <boxGeometry args={[0.2, 0.12, 0.035]} />
          <meshBasicMaterial color="#b72f2b" />
        </mesh>
      ))}
    </group>
  );
};

const Tree: React.FC<{x: number; z: number; scale?: number}> = ({x, z, scale = 1}) => (
  <group position={[x, 0, z]} scale={scale}>
    <mesh position={[0, 1.05, 0]} castShadow>
      <cylinderGeometry args={[0.16, 0.23, 2.1, 10]} />
      <meshStandardMaterial color="#70513b" roughness={1} />
    </mesh>
    <mesh position={[0, 2.55, 0]} castShadow>
      <icosahedronGeometry args={[1.12, 2]} />
      <meshStandardMaterial color="#47714d" roughness={0.94} />
    </mesh>
    <mesh position={[-0.52, 2.25, 0.18]} scale={0.72} castShadow>
      <icosahedronGeometry args={[0.86, 1]} />
      <meshStandardMaterial color="#588158" roughness={0.95} />
    </mesh>
    <mesh position={[0.52, 2.28, -0.1]} scale={0.7} castShadow>
      <icosahedronGeometry args={[0.86, 1]} />
      <meshStandardMaterial color="#3d6847" roughness={0.95} />
    </mesh>
  </group>
);

const House: React.FC<{x: number; z: number; color: string; roof: string}> = ({x, z, color, roof}) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
      <boxGeometry args={[3.4, 3.1, 3.2]} />
      <meshStandardMaterial color={color} roughness={0.92} />
    </mesh>
    <mesh position={[0, 3.35, 0]} rotation-y={Math.PI / 4} castShadow>
      <coneGeometry args={[2.55, 1.35, 4]} />
      <meshStandardMaterial color={roof} roughness={0.9} />
    </mesh>
    {[-0.9, 0.9].map((wx) => (
      <mesh key={wx} position={[wx, 1.9, 1.62]}>
        <boxGeometry args={[0.62, 0.82, 0.06]} />
        <meshStandardMaterial color="#8db4c4" roughness={0.25} metalness={0.08} />
      </mesh>
    ))}
    <mesh position={[0, 0.75, 1.64]}>
      <boxGeometry args={[0.78, 1.5, 0.08]} />
      <meshStandardMaterial color="#644c3c" roughness={0.8} />
    </mesh>
  </group>
);

const StreetScene: React.FC<{frame: number}> = ({frame}) => {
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
  }, [18, 28]);
  const houseColors = ["#d6c5a9", "#c4d0c8", "#d8b8a1", "#b9c7d0"];
  return (
    <>
      <color attach="background" args={["#a9c9dc"]} />
      <fog attach="fog" args={["#a9c9dc", 38, 82]} />
      <ambientLight intensity={0.72} />
      <hemisphereLight args={["#d9edff", "#65734d", 1.05]} />
      <directionalLight position={[-9, 15, 8]} intensity={2.25} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-22} shadow-camera-right={22} shadow-camera-top={32} shadow-camera-bottom={-32} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
        <planeGeometry args={[70, 110]} />
        <PbrMaterial maps={grass} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.015, 0]} receiveShadow>
        <planeGeometry args={[9.2, 100]} />
        <PbrMaterial maps={asphalt} roughness={0.96} />
      </mesh>
      {[-4.9, 4.9].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.005, 0]} receiveShadow>
          <planeGeometry args={[1.0, 100]} />
          <PbrMaterial maps={pavement} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 0.018, 0]} receiveShadow>
        <boxGeometry args={[0.11, 0.018, 100]} />
        <meshStandardMaterial color="#e7c45d" roughness={0.7} />
      </mesh>
      <mesh position={[0.22, 0.02, 0]} receiveShadow>
        <boxGeometry args={[0.045, 0.02, 100]} />
        <meshStandardMaterial color="#e7c45d" roughness={0.7} />
      </mesh>
      {[-2, 2].map((x) => Array.from({length: 14}, (_, i) => (
        <mesh key={x + ":" + i} position={[x, 0.022, -48 + i * 7.2]}>
          <boxGeometry args={[0.075, 0.025, 3.5]} />
          <meshStandardMaterial color="#e8e7df" roughness={0.8} />
        </mesh>
      )))}
      {Array.from({length: 9}, (_, i) => (
        <React.Fragment key={i}>
          <Tree x={-6.5} z={-34 + i * 8.5} scale={0.9 + (i % 3) * 0.12} />
          <Tree x={6.5} z={-30 + i * 8.5} scale={0.88 + (i % 2) * 0.15} />
        </React.Fragment>
      ))}
      {Array.from({length: 5}, (_, i) => (
        <React.Fragment key={i}>
          <House x={-10.2} z={-31 + i * 16} color={houseColors[i % 4]} roof="#66534a" />
          <House x={10.2} z={-23 + i * 16} color={houseColors[(i + 2) % 4]} roof="#76594d" />
        </React.Fragment>
      ))}
      {traffic.map((car) => {
        const direction: 1 | -1 = car.lane < 0 ? 1 : -1;
        const distance = 44;
        const z = ((car.offset + frame * car.speed * direction + distance / 2) % distance + distance) % distance - distance / 2;
        return <RoadCar key={car.id} car={car} frame={frame} z={z} direction={direction} />;
      })}
      <mesh position={[0, 5.5, -38]} rotation={[0, 0, 0]}>
        <boxGeometry args={[90, 0.1, 0.1]} />
        <meshBasicMaterial color="#b4cbd6" transparent opacity={0.18} />
      </mesh>
    </>
  );
};

export const RoadTraffic15Second: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const intro = interpolate(frame, [0, 24], [0.18, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{backgroundColor: "#a9c9dc"}}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{fov: 48, position: [0, 15.5, 22], rotation: [-0.58, 0, 0], near: 0.1, far: 140}}
        shadows
        style={{width: "100%", height: "100%", opacity: intro}}
      >
        <StreetScene frame={frame} />
      </ThreeCanvas>
      <CinematicFinish strength={0.42} letterbox={false} />
    </AbsoluteFill>
  );
};
