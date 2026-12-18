import React from "react";
import { useCurrentFrame } from "remotion";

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

/** Stylized ink-outline village character matching the supplied reference's 2D-on-3D look. */
export const InkSamurai: React.FC<Props> = ({
  position=[0,0,0], scale=1, robe="#657b3d", sash="#4a3327",
  headband="#e8d8ad", beard=false, expression="worried", phase=0,
}) => {
  const f=useCurrentFrame()+phase;
  const bob=Math.sin(f*0.075)*0.025;
  const blink=(Math.sin(f*0.17)>0.985)?0.12:1;
  const ink="#171313";
  return <group position={position} scale={scale}>
    {/* thin legs and sandals */}
    {[-0.22,0.22].map((x,i)=><group key={i} position={[x,0,0]}>
      <mesh position={[0,0.55,0]}><cylinderGeometry args={[0.045,0.055,0.95,8]}/><meshStandardMaterial color={ink}/></mesh>
      <mesh position={[0.015,0.09,0.09]} rotation={[0.08,0,0]}><boxGeometry args={[0.27,0.09,0.38]}/><meshStandardMaterial color="#e9dfc9"/></mesh>
      <mesh position={[0.015,0.145,0.09]}><boxGeometry args={[0.28,0.035,0.39]}/><meshStandardMaterial color={ink}/></mesh>
    </group>)}
    {/* kimono body */}
    <mesh position={[0,1.45,0]} rotation={[0,0,0]}><cylinderGeometry args={[0.42,0.34,1.15,5]}/><meshStandardMaterial color={ink}/></mesh>
    <mesh position={[0,1.47,0.015]}><cylinderGeometry args={[0.39,0.32,1.1,5]}/><meshStandardMaterial color={robe}/></mesh>
    <mesh position={[0,1.43,0.23]} rotation={[0,0,0.16]}><boxGeometry args={[0.15,1.08,0.035]}/><meshStandardMaterial color="#d9c9a7"/></mesh>
    {/* sleeves */}
    {[-1,1].map(s=><group key={s} position={[s*0.43,1.72,0]} rotation={[0,0,s*0.25]}>
      <mesh><cylinderGeometry args={[0.18,0.22,0.65,5]}/><meshStandardMaterial color={ink}/></mesh>
      <mesh position={[0,0,0.018]}><cylinderGeometry args={[0.155,0.195,0.62,5]}/><meshStandardMaterial color={robe}/></mesh>
      <mesh position={[s*0.03,-0.31,0.05]}><sphereGeometry args={[0.12,12,10]}/><meshStandardMaterial color="#f3eee4"/></mesh>
    </group>)}
    {/* belt */}
    <mesh position={[0,1.08,0.02]}><boxGeometry args={[0.69,0.13,0.43]}/><meshStandardMaterial color={sash}/></mesh>
    <mesh position={[0,0.98,0.25]}><boxGeometry args={[0.22,0.24,0.035]}/><meshStandardMaterial color="#8d6a43"/></mesh>
    {/* neck and oversized expressive face */}
    <mesh position={[0,2.08,0]}><cylinderGeometry args={[0.12,0.13,0.24,10]}/><meshStandardMaterial color="#f1e9dc"/></mesh>
    <group position={[0,2.56+bob,0.015]}>
      <mesh scale={[1.03,1.04,0.8]}><sphereGeometry args={[0.52,24,20]}/><meshStandardMaterial color={ink}/></mesh>
      <mesh position={[0,0,0.045]} scale={[0.98,1,0.8]}><sphereGeometry args={[0.49,24,20]}/><meshStandardMaterial color="#f4eee2"/></mesh>
      {/* headband and tied knot */}
      <mesh position={[0,0.31,0.37]} rotation={[0,0,0.02]}><boxGeometry args={[0.92,0.15,0.055]}/><meshStandardMaterial color={ink}/></mesh>
      <mesh position={[0,0.32,0.405]}><boxGeometry args={[0.88,0.105,0.025]}/><meshStandardMaterial color={headband}/></mesh>
      <mesh position={[0.49,0.31,0.12]}><sphereGeometry args={[0.13,10,8]}/><meshStandardMaterial color={ink}/></mesh>
      {/* huge eyes */}
      {[-0.19,0.19].map((x,i)=><group key={i} position={[x,0.03,0.405]} scale={[1,blink,1]}>
        <mesh><sphereGeometry args={[0.135,16,14]}/><meshStandardMaterial color={ink}/></mesh>
        <mesh position={[0,0,0.018]}><sphereGeometry args={[0.112,16,14]}/><meshStandardMaterial color="white"/></mesh>
        <mesh position={[0.015,-0.005,0.12]}><sphereGeometry args={[0.044,12,10]}/><meshStandardMaterial color="#171313"/></mesh>
      </group>)}
      {expression==="angry" ? [-1,1].map(s=><mesh key={s} position={[s*0.19,0.19,0.52]} rotation={[0,0,s*0.22]}><boxGeometry args={[0.23,0.045,0.035]}/><meshStandardMaterial color={ink}/></mesh>) :
       [-1,1].map(s=><mesh key={s} position={[s*0.19,0.18,0.51]} rotation={[0,0,-s*0.1]}><boxGeometry args={[0.2,0.035,0.03]}/><meshStandardMaterial color={ink}/></mesh>)}
      {/* mouth */}
      <mesh position={[0,-0.22,0.43]}><boxGeometry args={[0.22,expression==="neutral"?0.045:0.105,0.045]}/><meshStandardMaterial color={ink}/></mesh>
      {expression!=="neutral" && <mesh position={[0,-0.205,0.46]}><boxGeometry args={[0.16,0.035,0.018]}/><meshStandardMaterial color="#fffaf0"/></mesh>}
      {beard && <mesh position={[0,-0.39,0.36]}><coneGeometry args={[0.22,0.28,7]}/><meshStandardMaterial color="#ddd6c8"/></mesh>}
    </group>
  </group>;
};
