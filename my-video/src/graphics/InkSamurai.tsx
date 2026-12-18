import React from "react";
import {useCurrentFrame} from "remotion";

type Props = {
  position?: [number, number, number];
  scale?: number;
  robe?: string;
  sash?: string;
  headband?: string;
  beard?: boolean;
  expression?: "worried" | "angry" | "neutral";
  phase?: number;
};

/** Flat, high-contrast cartoon samurai designed to read clearly against the 3D village. */
export const InkSamurai: React.FC<Props> = ({
  position=[0,0,0], scale=1, robe="#718d45", sash="#593a2a",
  headband="#e8d8ad", beard=false, expression="worried", phase=0,
}) => {
  const f=useCurrentFrame()+phase;
  const bob=Math.sin(f*0.075)*0.025;
  const blink=Math.sin(f*0.17)>0.985 ? 0.08 : 1;
  const ink="#171313";
  return <group position={position} scale={scale}>
    {/* long simple legs and straw sandals */}
    {[-0.22,0.22].map((x,i)=><group key={i} position={[x,0,0.04]}>
      <mesh position={[0,0.55,0]}><cylinderGeometry args={[0.045,0.055,0.98,8]}/><meshBasicMaterial color={ink}/></mesh>
      <mesh position={[0.01,0.10,0.12]}><boxGeometry args={[0.30,0.09,0.38]}/><meshBasicMaterial color="#f0e5cc"/></mesh>
      <mesh position={[0.01,0.15,0.12]}><boxGeometry args={[0.31,0.035,0.39]}/><meshBasicMaterial color={ink}/></mesh>
    </group>)}
    {/* kimono silhouette + clearly visible colored front */}
    <mesh position={[0,1.48,-0.08]}><cylinderGeometry args={[0.44,0.36,1.22,5]}/><meshBasicMaterial color={ink}/></mesh>
    <mesh position={[0,1.49,0.13]}><cylinderGeometry args={[0.40,0.32,1.16,5]}/><meshBasicMaterial color={robe} /></mesh>
    <mesh position={[0,1.46,0.36]} rotation={[0,0,0.16]}><boxGeometry args={[0.14,1.12,0.025]}/><meshBasicMaterial color="#e8dcc2"/></mesh>
    {/* wide sleeves with ink outline */}
    {[-1,1].map(s=><group key={s} position={[s*0.46,1.73,0.02]} rotation={[0,0,s*0.24]}>
      <mesh position={[0,0,-0.06]}><cylinderGeometry args={[0.205,0.245,0.68,5]}/><meshBasicMaterial color={ink}/></mesh>
      <mesh position={[0,0,0.09]}><cylinderGeometry args={[0.18,0.215,0.63,5]}/><meshBasicMaterial color={robe}/></mesh>
      <mesh position={[s*0.025,-0.31,0.22]}><sphereGeometry args={[0.12,12,10]}/><meshBasicMaterial color="#f5eee2"/></mesh>
    </group>)}
    {/* belt, knot and hanging sword scabbard */}
    <mesh position={[0,1.08,0.17]}><boxGeometry args={[0.72,0.14,0.48]}/><meshBasicMaterial color={sash}/></mesh>
    <mesh position={[0,0.98,0.43]}><boxGeometry args={[0.20,0.22,0.04]}/><meshBasicMaterial color="#b18a4e"/></mesh>
    <group position={[0.38,1.02,-0.04]} rotation={[0,0,-0.34]}>
      <mesh><boxGeometry args={[0.12,1.15,0.13]}/><meshBasicMaterial color="#29221e"/></mesh>
      <mesh position={[0,0.53,0]}><boxGeometry args={[0.19,0.08,0.17]}/><meshBasicMaterial color="#b18a4e"/></mesh>
    </group>
    {/* neck and large white cartoon face */}
    <mesh position={[0,2.12,0.04]}><cylinderGeometry args={[0.12,0.13,0.22,10]}/><meshBasicMaterial color="#f1e9dc"/></mesh>
    <group position={[0,2.60+bob,0.04]}>
      <mesh scale={[1.04,1.04,0.78]}><sphereGeometry args={[0.53,24,20]}/><meshBasicMaterial color={ink}/></mesh>
      <mesh position={[0,0,0.09]} scale={[0.98,1,0.78]}><sphereGeometry args={[0.49,24,20]}/><meshBasicMaterial color="#fffaf0"/></mesh>
      {/* cloth headband and tied side knot */}
      <mesh position={[0,0.32,0.43]}><boxGeometry args={[0.96,0.16,0.045]}/><meshBasicMaterial color={ink}/></mesh>
      <mesh position={[0,0.33,0.46]}><boxGeometry args={[0.91,0.105,0.025]}/><meshBasicMaterial color={headband}/></mesh>
      <mesh position={[0.49,0.32,0.18]}><sphereGeometry args={[0.13,10,8]}/><meshBasicMaterial color={ink}/></mesh>
      <mesh position={[0.57,0.39,0.13]} rotation={[0,0,-0.35]}><coneGeometry args={[0.12,0.48,5]}/><meshBasicMaterial color={headband}/></mesh>
      {/* round eyes, small pupils, expressive brows */}
      {[-0.19,0.19].map((x,i)=><group key={i} position={[x,0.015,0.47]} scale={[1,blink,1]}>
        <mesh><sphereGeometry args={[0.105,16,14]}/><meshBasicMaterial color="#fff"/></mesh>
        <mesh position={[0.012,-0.005,0.065]}><sphereGeometry args={[0.043,12,10]}/><meshBasicMaterial color={ink}/></mesh>
      </group>)}
      {[-1,1].map(s=><mesh key={s} position={[s*0.19,0.17,0.49]} rotation={[0,0,expression==="angry" ? s*0.27 : -s*0.08]}><boxGeometry args={[0.19,0.035,0.025]}/><meshBasicMaterial color={ink}/></mesh>)}
      <mesh position={[0,-0.22,0.49]}><boxGeometry args={[0.22,expression==="neutral"?0.045:0.10,0.035]}/><meshBasicMaterial color={ink}/></mesh>
      {expression!=="neutral" && <mesh position={[0,-0.205,0.515]}><boxGeometry args={[0.15,0.028,0.012]}/><meshBasicMaterial color="#fffaf0"/></mesh>}
      {beard && <mesh position={[0,-0.39,0.39]}><coneGeometry args={[0.22,0.28,7]}/><meshBasicMaterial color="#e5dfd2"/></mesh>}
    </group>
  </group>;
};
