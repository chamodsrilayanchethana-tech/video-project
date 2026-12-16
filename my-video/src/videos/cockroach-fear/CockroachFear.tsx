import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import * as THREE from "three";

const SHOTS = [
  {start:0,end:95,cam:[5,4,10],look:[0,1,0],roach:[-1.4,.16,1.4]},
  {start:95,end:190,cam:[3,2.4,5],look:[0,.6,0],roach:[-.8,.16,.5]},
  {start:190,end:285,cam:[0,.55,4.8],look:[0,.2,0],roach:[1.2,.16,-1.1]},
  {start:285,end:430,cam:[2.5,2.4,5.5],look:[0,1.1,0],roach:[1,.16,-1]},
  {start:430,end:660,cam:[.2,.8,3.1],look:[0,.2,0],roach:[0,.16,0]},
  {start:660,end:858,cam:[5,3,8],look:[0,1,0],roach:[-1,.16,1]},
  {start:858,end:1075,cam:[4,2.5,6],look:[0,1,0],roach:[-1,.16,1]},
  {start:1075,end:1319,cam:[4,2.2,7],look:[0,1,0],roach:[1,.16,-1]},
  {start:1319,end:1491,cam:[0,.55,4],look:[0,.2,0],roach:[0,.16,-2.5]},
  {start:1491,end:1773,cam:[2,2.1,5],look:[0,1,0],roach:[0,.16,0]},
  {start:1773,end:2003,cam:[5,3,9],look:[0,1,0],roach:[-1,.16,1]},
] as const;

const captions = [
  [8,95,"Why are so many people afraid of cockroaches?"],
  [115,169,"It’s not only because they look creepy."],
  [189,278,"Cockroaches move quickly, suddenly, and unpredictably."],
  [293,431,"Your brain is designed to notice fast movements because they could signal danger."],
  [446,660,"Their long legs, twitching antennae, and ability to appear from dark places can trigger a powerful disgust response."],
  [678,858,"This reaction may have developed because insects and dirty environments were sometimes linked to disease and contamination."],
  [873,1075,"But fear is not always instinctive. Many people learn it by watching parents, friends, or other people panic around cockroaches."],
  [1091,1319,"One unexpected fact is that cockroaches are not trying to attack you."],
  [1330,1491,"When they run toward you, they are usually searching for darkness or trying to escape."],
  [1502,1773,"For some people, the fear becomes so intense that it turns into a phobia called katsaridaphobia."],
  [1797,1992,"So the next time you see a cockroach, your brain may not be saying, “That insect is dangerous.” It may simply be saying, “That thing moved fast, came from the dark, and I don’t know where it went.”"],
] as const;

const smooth=(t:number)=>Easing.bezier(.22,.8,.24,1)(t);

const Roach:React.FC<{x:number;z:number;frame:number}> = ({x,z,frame}) => {
  const wiggle=Math.sin(frame*.28)*.08;
  return <group position={[x,.2,z]} rotation={[0,Math.PI*.16+Math.sin(frame*.04)*.12,0]}>
    <mesh scale={[.32,.13,.48]} castShadow><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#34251f" roughness={.65}/></mesh>
    <mesh position={[0,.035,-.38]} scale={[.17,.12,.17]} castShadow><sphereGeometry args={[1,20,12]}/><meshStandardMaterial color="#513528" roughness={.6}/></mesh>
    <mesh position={[0,.03,.32]} scale={[.24,.07,.22]}><sphereGeometry args={[1,20,12]}/><meshStandardMaterial color="#6b432a" roughness={.7}/></mesh>
    {Array.from({length:3}).map((_,i)=>[-1,1].map((side)=>(
      <group key={i+"-"+side} position={[side*.19,-.035,(i-1)*.2]}>
        <mesh rotation={[0,0,side*(.35+wiggle)]} position={[side*.17,-.08,0]}><cylinderGeometry args={[.025,.018,.34,8]}/><meshStandardMaterial color="#251c19"/></mesh>
        <mesh rotation={[0,0,-side*.42]} position={[side*.3,-.19,.03]}><cylinderGeometry args={[.018,.012,.24,7]}/><meshStandardMaterial color="#251c19"/></mesh>
      </group>
    )))}
    {[ -1,1 ].map(side=><mesh key={side} position={[side*.08,.12,-.56]} rotation={[side*.18,0,side*.22]}><cylinderGeometry args={[.012,.008,.62,6]}/><meshStandardMaterial color="#261c17"/></mesh>)}
  </group>;
};

const Kitchen:React.FC<{frame:number}> = ({frame}) => {
  const shot=SHOTS.find(s=>frame>=s.start&&frame<s.end)??SHOTS[SHOTS.length-1];
  const local=interpolate(frame,[shot.start,shot.end],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp",easing:smooth});
  const cameraPos=new THREE.Vector3(...shot.cam).lerp(new THREE.Vector3(shot.cam[0]+.35,shot.cam[1]+.12,shot.cam[2]-.35),local);
  const look=new THREE.Vector3(...shot.look);
  const direction=look.clone().sub(cameraPos).normalize();
  const cameraRotation:[number,number,number]=[-Math.asin(direction.y),Math.atan2(direction.x,direction.z),0];
  const roachX=interpolate(frame,[shot.start,shot.end],[shot.roach[0]-.2,shot.roach[0]+.2],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  return <>
    <color attach="background" args={["#17202d"]}/>
    <fog attach="fog" args={["#17202d",8,22]}/>
    <ambientLight intensity={.75}/>
    <directionalLight position={[-4,8,5]} intensity={2.2} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/>
    <pointLight position={[0,3,-3]} intensity={32} distance={12} color="#ffb56f"/>
    <pointLight position={[4,2,2]} intensity={8} distance={10} color="#627dff"/>
    <perspectiveCamera makeDefault position={cameraPos.toArray()} rotation={cameraRotation} fov={42}/>
    <group>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.05,0]} receiveShadow><planeGeometry args={[18,18]}/><meshStandardMaterial color="#766b5c" roughness={.85}/></mesh>
      {Array.from({length:9}).map((_,i)=><mesh key={i} position={[-7+i*1.75,.005,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[.025,18]}/><meshStandardMaterial color="#a69780" roughness={1}/></mesh>)}
      <mesh position={[0,1.8,-5]} castShadow><boxGeometry args={[10,3.6,.35]}/><meshStandardMaterial color="#4c3d34" roughness={.9}/></mesh>
      <mesh position={[-2.9,1.25,-4.7]} castShadow><boxGeometry args={[3.7,1.7,.5]}/><meshStandardMaterial color="#b17a4e" roughness={.72}/></mesh>
      <mesh position={[2.5,1.1,-4.7]} castShadow><boxGeometry args={[4.2,1.5,.55]}/><meshStandardMaterial color="#9a6745" roughness={.7}/></mesh>
      <mesh position={[4.2,1.8,-4.75]}><boxGeometry args={[1.5,3.5,.25]}/><meshStandardMaterial color="#080d17" roughness={1}/></mesh>
      <mesh position={[4.2,1.8,-4.6]}><boxGeometry args={[1.62,3.65,.12]}/><meshStandardMaterial color="#6e4d3b" roughness={.85}/></mesh>
      <mesh position={[-4.5,2.4,-3.8]}><boxGeometry args={[.15,4.8,.2]}/><meshStandardMaterial color="#d39a62" roughness={.8}/></mesh>
      <mesh position={[0,3.55,-3.8]}><boxGeometry args={[9,.15,.2]}/><meshStandardMaterial color="#d39a62" roughness={.8}/></mesh>
      <mesh position={[0,2.9,-3.3]}><boxGeometry args={[2.2,.08,.08]}/><meshStandardMaterial color="#e2b77b" emissive="#7a3e18" emissiveIntensity={.35}/></mesh>
      <Roach x={roachX} z={shot.roach[2]} frame={frame}/>
      <group position={[-1.5,0,1.4]}>
        <mesh position={[0,1.45,0]} scale={[.34,.39,.18]}><sphereGeometry args={[1,24,18]}/><meshStandardMaterial color="#fffaf0" roughness={.95}/></mesh>
        <mesh position={[0,1.45,.17]}><sphereGeometry args={[.035,10,8]}/><meshStandardMaterial color="#151515"/></mesh>
        <mesh position={[.1,1.45,.17]}><sphereGeometry args={[.035,10,8]}/><meshStandardMaterial color="#151515"/></mesh>
        <mesh position={[0,.82,0]}><cylinderGeometry args={[.045,.055,.78,8]}/><meshStandardMaterial color="#242c3a"/></mesh>
        {[-1,1].map(side=><group key={side}><mesh position={[side*.27,.85,0]} rotation={[0,0,side*.3]}><cylinderGeometry args={[.035,.03,.65,8]}/><meshStandardMaterial color="#242c3a"/></mesh><mesh position={[side*.12,.25,0]} rotation={[0,0,side*.1]}><cylinderGeometry args={[.035,.03,.48,8]}/><meshStandardMaterial color="#242c3a"/></mesh></group>)}
        <mesh position={[0,1.05,.04]}><boxGeometry args={[.42,.46,.16]}/><meshStandardMaterial color="#d7a34e" roughness={.9}/></mesh>
      </group>
    </group>
  </>;
};

export const CockroachFearPictureOnly:React.FC=()=>{
  const frame=useCurrentFrame();
  const {width,height}=useVideoConfig();
  const active=captions.find(c=>frame>=c[0]&&frame<=c[1]);
  const fade=active?interpolate(frame,[active[0],active[0]+8,active[1]-6,active[1]],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"}):0;
  return <AbsoluteFill style={{backgroundColor:"#17202d"}}>
    <ThreeCanvas width={width} height={height}>
      <Kitchen frame={frame}/>
    </ThreeCanvas>
    <AbsoluteFill style={{justifyContent:"flex-end",alignItems:"center",padding:"0 70px 170px",pointerEvents:"none"}}>
      {active&&<div style={{maxWidth:920,textAlign:"center",fontFamily:"Arial, sans-serif",fontWeight:800,fontSize:46,lineHeight:1.2,color:"#fff",textShadow:"0 3px 12px #000",opacity:fade,background:"rgba(12,17,26,.42)",padding:"16px 22px",borderRadius:18}}>{active[2]}</div>}
    </AbsoluteFill>
    <AbsoluteFill style={{justifyContent:"flex-start",alignItems:"center",paddingTop:35,pointerEvents:"none"}}>
      <div style={{fontFamily:"Arial,sans-serif",fontSize:18,letterSpacing:3,color:"rgba(255,255,255,.62)"}}>PICTURE-ONLY PREVIEW • ORIGINAL VO NOT ATTACHED</div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
