import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Canvas, useFrame, useThree} from "@react-three/fiber";
import * as THREE from "three";

const D = 30;
const clamp = {extrapolateLeft:"clamp" as const, extrapolateRight:"clamp" as const};
const smooth = (a:number,b:number,t:number) => {
  const x = THREE.MathUtils.clamp((t-a)/(b-a),0,1);
  return x*x*(3-2*x);
};
const mat = (color:string, roughness=0.82, metalness=0) => new THREE.MeshStandardMaterial({color,roughness,metalness});
const wood = mat("#68402c"), woodLight = mat("#a66c3f"), roof = mat("#343d48"), roofEdge = mat("#202a34");
const cream = mat("#e8d8b9"), plaster = mat("#d7c5a2"), red = mat("#9d342b"), gold = mat("#c99b4d",0.4,0.45);
const stone = mat("#9b9587"), stoneDark = mat("#696b68"), leafRed = mat("#c65b32"), leafGold = mat("#d79a35");
const steel = mat("#c7d0d3",0.22,0.85), black = mat("#1c2024");
const bambooGreen = mat("#7e9d45",0.65), bambooRim = mat("#b4c46a"), bambooDark = mat("#526e37"), bambooStripe = mat("#c7d17c"), bambooCut = mat("#8da84e");

function Box({p,s,m, r}:{p:[number,number,number];s:[number,number,number];m:THREE.Material;r?:[number,number,number]}) {
  return <mesh position={p} rotation={r}  material={m}><boxGeometry args={s}/></mesh>;
}
function Sphere({p,s,m}:{p:[number,number,number];s:[number,number,number];m:THREE.Material}) {
  return <mesh position={p} scale={s} castShadow receiveShadow material={m}><sphereGeometry args={[1,18,14]}/></mesh>;
}
function Cylinder({p,r,h,m,rot}:{p:[number,number,number];r:number;h:number;m:THREE.Material;rot?:[number,number,number]}) {
  return <mesh position={p} rotation={rot} castShadow receiveShadow material={m}><cylinderGeometry args={[r,r,h,12]}/></mesh>;
}
function Roof({x,z,w=5,y=3.4}:{x:number;z:number;w?:number;y?:number}) {
  return <group position={[x,y,z]}>
    <Box p={[0,0,0]} s={[w,0.18,2.5]} m={roof}/>
    <Box p={[0,0.12,0]} s={[w+0.35,0.12,2.8]} m={roofEdge}/>
    {[-1,1].map((side)=><group key={side} position={[side*w/2,0.05,0]}>
      <Box p={[side*0.12,0.08,0]} s={[0.42,0.16,2.9]} m={roof}/>
      <Box p={[side*0.2,0.2,-0.12]} s={[0.5,0.1,2.5]} m={roofEdge}/>
    </group>)}
    <Box p={[0,0.23,0]} s={[0.12,0.2,0.2]} m={gold}/>
  </group>;
}
function Building({x,z,w=5}:{x:number;z:number;w?:number}) {
  return <group position={[x,0,z]}>
    <Box p={[0,1.55,0]} s={[w,3.1,2.5]} m={plaster}/>
    {[-w/2+0.18,w/2-0.18].map((xx,i)=><React.Fragment key={i}>
      <Box p={[xx,1.55,1.27]} s={[0.18,3.1,0.18]} m={wood}/>
      <Box p={[xx,3.05,1.39]} s={[0.25,0.18,0.18]} m={red}/>
    </React.Fragment>)}
    <Box p={[0,2.98,1.28]} s={[w,0.2,0.22]} m={wood}/>
    <Box p={[0,0.22,1.28]} s={[w,0.3,0.22]} m={wood}/>
    {Array.from({length:Math.floor(w/0.9)},(_,i)=>{
      const xx=-w/2+0.55+i*0.9;
      return <group key={i}>
        <Box p={[xx,1.55,1.34]} s={[0.65,1.85,0.06]} m={woodLight}/>
        <Box p={[xx,1.55,1.39]} s={[0.48,1.65,0.04]} m={cream}/>
      </group>;
    })}
    <Roof x={0} z={0} w={w+0.6} y={3.25}/>
  </group>;
}
function Pagoda() {
  return <group position={[-5,0,-9]}>
    <Box p={[0,1.7,0]} s={[2.3,3.4,2.1]} m={red}/>
    {[1.2,2.5,3.8,5.1].map((y,i)=><group key={i} position={[0,y,0]}>
      <Box p={[0,0,0]} s={[3.7-i*0.35,0.18,3.1-i*0.3]} m={roof}/>
      <Box p={[0,0.13,0]} s={[3.9-i*0.35,0.1,3.3-i*0.3]} m={roofEdge}/>
      <Box p={[0,0.2,0]} s={[0.16,0.35,0.16]} m={gold}/>
    </group>)}
    <Cylinder p={[0,6.1,0]} r={0.12} h={1.7} m={gold}/>
    <Sphere p={[0,7,0]} s={[0.3,0.3,0.3]} m={gold}/>
  </group>;
}
function Tree({x,z,color}:{x:number;z:number;color:THREE.Material}) {
  return <group position={[x,0,z]}>
    <Cylinder p={[0,1.5,0]} r={0.22} h={3} m={wood}/>
    {[[0,3,0],[0.65,3.2,0.1],[-0.55,3.45,0.1],[0.1,4,0.05],[0.65,4,0]].map((v,i)=><Sphere key={i} p={v as [number,number,number]} s={[1.0,0.72,0.85]} m={i%2?color:leafGold}/>)}
  </group>;
}
function Lantern({x,z}:{x:number;z:number}) {
  return <group position={[x,0,z]}>
    <Cylinder p={[0,1.4,0]} r={0.08} h={2.8} m={wood}/>
    <Box p={[0,2.95,0]} s={[0.58,0.1,0.58]} m={wood}/>
    <Box p={[0,2.65,0]} s={[0.48,0.5,0.48]} m={mat("#e8bd69",0.55)}/>
    <Box p={[0,2.36,0]} s={[0.58,0.1,0.58]} m={wood}/>
    <Box p={[0,3.22,0]} s={[0.75,0.12,0.75]} m={roof}/>
  </group>;
}
function Bamboo({x=3.4,z=-0.4,scale=1}:{x?:number;z?:number;scale?:number}) {
  return <group position={[x,0,z]} scale={scale}>
    {[0,0.9,1.8].map((v,i)=><group key={i} position={[0,v,0]}>
      <Cylinder p={[0,0.46,0]} r={0.16} h={0.92} m={bambooGreen}/>
      <Cylinder p={[0,0.91,0]} r={0.18} h={0.08} m={bambooRim}/>
      <Cylinder p={[0,0.05,0]} r={0.18} h={0.07} m={bambooDark}/>
      <Box p={[0.04,0.5,0.145]} s={[0.025,0.62,0.012]} m={bambooStripe}/>
    </group>)}
  </group>;
}
const MemoBamboo = React.memo(Bamboo);

function Person({x,z,scale=1,main=false,variant=0,turn=0}:{x:number;z:number;scale?:number;main?:boolean;variant?:number;turn?:number}) {
  // Flat, ink-outlined storybook characters placed inside the 3D set.
  const tunic=main?"#283b58":["#5d5a50","#78503a","#405b55","#6e3f39"][variant%4];
  const trouser=main?"#383b40":"#4b4b4b";
  const ink="#17191d";
  const flat=(p:[number,number,number],s:[number,number,number],color:string)=>
    <Box p={p} s={s} m={mat(color,1,0)}/>;
  return <group position={[x,0,z]} scale={scale} rotation={[0,turn,0]}>
    {/* silhouette / ink outline */}
    <group>
      {flat([0,1.72,-0.055],[0.91,1.02,0.16],ink)}
      {flat([0,1.22,-0.055],[0.88,0.92,0.16],ink)}
      {flat([-0.2,0.43,-0.055],[0.28,0.82,0.15],ink)}
      {flat([0.2,0.43,-0.055],[0.28,0.82,0.15],ink)}
      {flat([-0.49,1.27,-0.055],[0.25,0.83,0.15],ink)}
      {flat([0.49,1.27,-0.055],[0.25,0.83,0.15],ink)}
    </group>
    {/* head, hair and face */}
    <Sphere p={[0,1.78,0.06]} s={[0.39,0.46,0.12]} m={mat("#f0c7a1",1,0)}/>
    <Sphere p={[0,2.04,0.045]} s={[0.42,0.19,0.13]} m={black}/>
    {flat([-0.16,1.8,0.19],[0.055,0.075,0.025],ink)}
    {flat([0.16,1.8,0.19],[0.055,0.075,0.025],ink)}
    {flat([0,1.65,0.2],[0.13,0.025,0.025],ink)}
    {/* robe */}
    {flat([0,1.22,0.045],[0.78,0.84,0.09],tunic)}
    {flat([0,0.83,0.1],[0.8,0.13,0.08],main?"#9d342b":"#a66c3f")}
    {/* sleeves and hands */}
    {flat([-0.48,1.25,0.08],[0.19,0.68,0.08],tunic)}
    {flat([0.48,1.25,0.08],[0.19,0.68,0.08],tunic)}
    {flat([-0.49,0.88,0.12],[0.13,0.14,0.06],"#f0c7a1")}
    {flat([0.49,0.88,0.12],[0.13,0.14,0.06],"#f0c7a1")}
    {/* trousers and simple sandals */}
    {flat([-0.2,0.43,0.06],[0.22,0.72,0.08],trouser)}
    {flat([0.2,0.43,0.06],[0.22,0.72,0.08],trouser)}
    {flat([-0.2,0.07,0.13],[0.31,0.12,0.19],ink)}
    {flat([0.2,0.07,0.13],[0.31,0.12,0.19],ink)}
  </group>;
}
const MemoPerson = React.memo(Person);

function Courtyard() {
  return <group>
    <Box p={[0,-0.22,-1]} s={[24,0.4,23]} m={stone}/>
    {Array.from({length:11},(_,i)=>Array.from({length:9},(_,j)=><Box key={i+"-"+j} p={[-10+i*2,-0.005,-10+j*2]} s={[1.92,0.025,1.92]} m={(i+j)%3===0?stoneDark:stone}/>))}
    <Building x={0} z={-9} w={7}/>
    <Building x={7.8} z={-8.7} w={5}/>
    <Pagoda/>
    <Tree x={-9} z={-3} color={leafRed}/>
    <Tree x={8.5} z={-3.4} color={leafRed}/>
    <Tree x={-7.4} z={-7} color={leafGold}/>
    <MemoBamboo x={-8.2} z={1.2} scale={1.3}/>
    <MemoBamboo x={3.3} z={-0.6} scale={1.15}/>
    <Lantern x={-4.7} z={-2.5}/><Lantern x={5.3} z={-2.7}/>
    {Array.from({length:10},(_,i)=><MemoPerson key={i} x={-6.2+(i%5)*2.9} z={-4.4+Math.floor(i/5)*1.2} scale={0.72} variant={i}/>)}
    <Box p={[-3,0.55,-1.4]} s={[1.8,1.1,0.9]} m={wood}/>
    <Box p={[4,0.55,-1.8]} s={[1.8,1.1,0.9]} m={wood}/>
  </group>;
}
const MemoCourtyard = React.memo(Courtyard);

function CameraRig({frame}:{frame:number}) {
  const {camera}=useThree();
  useFrame(()=>{
    const t=frame/D;
    const cuts=[
      {s:0,e:5,p:[0,7,17],look:[0,1.7,-2]},
      {s:5,e:12,p:[-3,4.8,10],look:[0,1.4,-1]},
      {s:12,e:18,p:[2,3.5,7],look:[1,1.5,-1]},
      {s:18,e:25,p:[-2,3.8,8],look:[0,1.6,-1]},
      {s:25,e:33,p:[0,3.5,9],look:[0,1.5,-1]},
      {s:33,e:42,p:[3.3,2.4,3.7],look:[3.3,1.1,-0.5]},
      {s:42,e:47.8,p:[0,5.4,13],look:[0,1.5,-1]}
    ];
    let idx=cuts.findIndex(c=>t>=c.s&&t<c.e); if(idx<0)idx=cuts.length-1;
    const c=cuts[idx],n=cuts[Math.min(idx+1,cuts.length-1)];
    const blend=idx===cuts.length-1?0:smooth(c.e-0.45,c.e+0.3,t);
    const pos=new THREE.Vector3(...(c.p as [number,number,number])).lerp(new THREE.Vector3(...(n.p as [number,number,number])),blend);
    const target=new THREE.Vector3(...(c.look as [number,number,number])).lerp(new THREE.Vector3(...(n.look as [number,number,number])),blend);
    pos.x+=Math.sin(t*0.7)*0.12;
    pos.z+=Math.sin(t*0.35)*0.08;
    camera.position.copy(pos); camera.lookAt(target);
  });
  return null;
}
function Action({frame}:{frame:number}) {
  const t=frame/D;
  const swing=smooth(13,14.1,t)*(1-smooth(15.2,16.1,t));
  const second=smooth(24,25.2,t)*(1-smooth(26.3,27.1,t));
  const cut=smooth(39.2,40.4,t);
  return <group>
    <group position={[0,0.035*Math.sin(t*4),0]} rotation={[0,0,0.12*Math.sin(t*1.8)+0.10*swing+0.08*second]}>
      <MemoPerson x={-0.5} z={2.5} scale={1.2} main/>
    </group>
    <group position={[0,0,0]}>
      <MemoBamboo x={3.3} z={-0.5} scale={1.1}/>
      <group position={[3.3,1.25,-0.5]} rotation={[0,0,-cut*0.9]} scale={[cut,cut,cut]}>
        <Cylinder p={[0,0.46,0]} r={0.16} h={0.92} m={bambooCut}/>
      </group>
    </group>
    <group position={[-0.5,1.2,2.5]} rotation={[0,0,-0.7*swing-0.55*second]}>
      <Box p={[0.72,0.38,0]} s={[0.08,1.9,0.08]} m={steel}/>
      <Box p={[0.72,-0.65,0]} s={[0.17,0.28,0.15]} m={wood}/>
    </group>
    {Array.from({length:5},(_,i)=><Sphere key={i} p={[3.3+Math.sin(i*2)*0.25,1.8+i*0.2,-0.5+Math.cos(i)*0.2]} s={[0.035,0.035,0.035]} m={gold}/>)}
  </group>;
}
const captions=[
  [0,2.1,"This samurai"],[2.1,4.1,"tried anything"],[4.1,6.1,"he could to make"],[6.1,8.1,"the village sure"],
  [8.1,10.2,"that sword was strong"],[10.2,12.1,"in the steel"],[12.1,14.2,"and again and again"],[14.2,16.2,"until it got stuck"],
  [16.2,18.2,"the blade"],[18.2,20.2,"it was heavier"],[20.2,22.2,"deeper — is it cursed?"],[22.2,24.2,"the smith said"],
  [24.2,26.3,"this time, not a standard"],[26.3,28.2,"With that, they laughed"],[28.2,30.2,"He swung —"],[30.2,32.2,"and it slid apart"],
  [32.2,34.1,"That's why a katana"],[34.1,36.1,"gets stuck"],[36.1,38.1,"But swing and pull"],[38.1,40.2,"at the same time"],
  [40.2,42.1,"the edge slides"],[42.1,44.1,"through the bamboo"],[44.1,46.1,"with less force"],[46.1,47.77,"than an ordinary blade"]
] as const;

export const ReferenceSamuraiRecreation:React.FC=()=>{
  const frame=useCurrentFrame();
  const t=frame/D;
  const caption=captions.find(c=>t>=c[0]&&t<c[1])?.[2]??"";
  const fade=interpolate(frame,[0,12,1420,1433],[0,1,1,0],clamp);
  return <AbsoluteFill style={{background:"#202832"}}>
    <Canvas dpr={1} shadows gl={{antialias:true,alpha:false,powerPreference:"high-performance"}} camera={{position:[0,7,17],fov:34}}>
      <color attach="background" args={["#b8c5c5"]}/>
      <fog attach="fog" args={["#b8c5c5",17,34]}/>
      <ambientLight intensity={0.72}/>
      <hemisphereLight args={["#e8f1ff","#76604a",0.9]}/>
      <directionalLight castShadow position={[-8,12,7]} intensity={2.1} shadow-mapSize-width={1024} shadow-mapSize-height={1024}/>
      <pointLight position={[0,5,1]} intensity={0.85} color="#ffc879"/>
      <MemoCourtyard/>
      <Action frame={frame}/>
      <CameraRig frame={frame}/>
    </Canvas>
    <AbsoluteFill style={{justifyContent:"flex-end",alignItems:"center",paddingBottom:125,pointerEvents:"none"}}>
      <div style={{fontFamily:"Arial, sans-serif",fontSize:38,fontWeight:800,color:"#fff",textAlign:"center",maxWidth:"90%",lineHeight:1.12,letterSpacing:-0.6,WebkitTextStroke:"1.4px #171717",paintOrder:"stroke fill",textShadow:"0 2px 4px #111",opacity:fade}}>
        {caption}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
