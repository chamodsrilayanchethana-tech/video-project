import React,{useEffect,useMemo,useRef} from "react";
import {AbsoluteFill,interpolate,useCurrentFrame} from "remotion";
import {Canvas,useFrame,useThree} from "@react-three/fiber";
import * as THREE from "three";
const FPS=30,TOTAL=1433,clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const sm=(a:number,b:number,t:number)=>{const x=THREE.MathUtils.clamp((t-a)/(b-a),0,1);return x*x*(3-2*x)};
const mat=(c:string,r=.8,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const m={wood:mat("#563723"),wood2:mat("#98613c"),plaster:mat("#d8b97e"),cream:mat("#f0dba9"),red:mat("#a6322b"),red2:mat("#6e2825"),roof:mat("#414a53",.72),roof2:mat("#26313a",.7),stone:mat("#9b9488",.28,.08),stone2:mat("#c0b7a7"),bamboo:mat("#718c3b",.55),bamboo2:mat("#b2c36a",.5),gold:mat("#d6a24a",.35,.45),leaf:mat("#d16a37"),leaf2:mat("#dca344"),steel:mat("#bac6ca",.22,.82),lantern:mat("#f6d58c",.3)};
function B({p,s,c,r=[0,0,0]}:{p:[number,number,number];s:[number,number,number];c:THREE.Material;r?:[number,number,number]}){return <mesh position={p} scale={s} rotation={r} material={c} castShadow receiveShadow><boxGeometry args={[1,1,1]}/></mesh>}
function C({p,rad,h,c,rot=[0,0,0],n=16}:{p:[number,number,number];rad:number;h:number;c:THREE.Material;rot?:[number,number,number];n?:number}){return <mesh position={p} rotation={rot} material={c} castShadow receiveShadow><cylinderGeometry args={[rad,rad,h,n]}/></mesh>}
function S({p,s,c}:{p:[number,number,number];s:[number,number,number];c:THREE.Material}){return <mesh position={p} scale={s} material={c} castShadow receiveShadow><sphereGeometry args={[1,18,14]}/></mesh>}
function Roof({w=6,d=3.4,y=3.5}:{w?:number;d?:number;y?:number}){
 return <group position={[0,y,0]}>
  <B p={[0,0,0]} s={[w,.2,d]} c={m.roof}/>
  <B p={[0,.14,0]} s={[w+.45,.12,d+.35]} c={m.roof2}/>
  {[-1,1].map(v=><group key={v} position={[v*w/2,.05,0]}>
   <B p={[v*.13,.1,0]} s={[.42,.2,d+.48]} c={m.roof}/>
   <B p={[v*.2,.22,0]} s={[.35,.12,d+.2]} c={m.roof2}/>
  </group>)}
  {Array.from({length:Math.max(3,Math.floor(d/.42))},(_,i)=>{
   const z=-d/2+.2+i*.42;
   return <group key={i}>
    <C p={[0,.19,z]} rad={.055} h={w-.2} c={i%2?m.roof2:m.roof} rot={[0,0,Math.PI/2]} n={10}/>
    {Array.from({length:Math.floor(w/.7)},(_,j)=><C key={j} p={[-w/2+.35+j*.7,.24,z]} rad={.075} h={.12} c={m.roof2} n={10}/>)}
   </group>
  })}
  {Array.from({length:Math.floor(w/.4)},(_,i)=><C key={"e"+i} p={[-w/2+.2+i*.4,.2,d/2+.02]} rad={.05} h={.12} c={m.roof} rot={[Math.PI/2,0,0]} n={10}/>)}
  <B p={[0,.28,0]} s={[.13,.25,.13]} c={m.gold}/>
 </group>
}
function House({x,z,w=6,red=false}:{x:number;z:number;w?:number;red?:boolean}){
 return <group position={[x,0,z]}>
  <B p={[0,1.6,0]} s={[w,3.2,2.7]} c={red?m.red:m.plaster}/>
  <B p={[0,.25,1.38]} s={[w+.2,.32,.2]} c={m.wood}/>
  <B p={[0,3,1.4]} s={[w+.2,.2,.2]} c={m.wood2}/>
  <B p={[0,.18,1.42]} s={[w,.36,.22]} c={m.stone}/>
  {Array.from({length:Math.floor(w/1.2)},(_,i)=>{
   const xx=-w/2+.6+i*1.2;
   return <group key={i}>
    <B p={[xx,1.6,1.4]} s={[.86,2.1,.08]} c={m.wood}/>
    <B p={[xx,1.6,1.45]} s={[.72,1.95,.025]} c={m.cream}/>
    {[-.28,0,.28].map(dx=><B key={dx} p={[xx+dx,1.6,1.48]} s={[.03,1.95,.025]} c={m.wood2}/>)}
    {[-.55,-.18,.18,.55].map(dy=><B key={dy} p={[xx,1.6+dy,1.48]} s={[.72,.03,.025]} c={m.wood2}/>)}
    <B p={[xx,2.72,1.5]} s={[.94,.12,.1]} c={m.wood2}/>
    <B p={[xx,0.48,1.5]} s={[.94,.12,.1]} c={m.wood2}/>
   </group>
  })}
  <B p={[0,1.18,1.47]} s={[.86,1.95,.12]} c={m.wood}/>
  <B p={[0,1.18,1.55]} s={[.68,1.78,.035]} c={m.red2}/>
  {[-.22,0,.22].map(dx=><B key={dx} p={[dx,1.18,1.58]} s={[.035,1.78,.025]} c={m.gold}/>)}
  <B p={[0,2.22,1.6]} s={[.9,.12,.12]} c={m.wood2}/>
  <B p={[0,.2,1.55]} s={[.95,.12,.12]} c={m.wood2}/>
  {[-w/2+.2,w/2-.2].map(v=><B key={v} p={[v,1.62,1.48]} s={[.16,3.05,.16]} c={m.wood2}/>)}
  <Roof w={w+.7} d={3.5}/>
 </group>
}
function Pagoda(){return <group position={[-6.8,0,-12]}><B p={[0,2,0]} s={[2.5,4,2.2]} c={m.red}/>{[1,2.3,3.6,4.9].map((y,i)=><group key={i} position={[0,y,0]}><B p={[0,0,0]} s={[4.8-i*.62,.18,3.8-i*.52]} c={m.roof}/><B p={[0,.13,0]} s={[5-i*.62,.1,4-i*.52]} c={m.roof2}/><B p={[0,.22,0]} s={[.15,.3,.15]} c={m.gold}/>{[-1,1].map(v=><B key={v} p={[v*(2.3-i*.3),.1,0]} s={[.13,.2,3.8-i*.5]} c={m.red2}/>)}</group>)}<C p={[0,6.1,0]} rad={.1} h={1.8} c={m.gold}/><S p={[0,7,0]} s={[.25,.25,.25]} c={m.gold}/></group>}
function Tree({x,z,s=1}:{x:number;z:number;s?:number}){return <group position={[x,0,z]} scale={s}><C p={[0,1.7,0]} rad={.23} h={3.4} c={m.wood}/>{[[0,3.1,0],[.7,3.4,0],[-.7,3.6,0],[.1,4.2,0],[.8,4.4,0],[-.8,4.5,0],[0,5,0]].map((p,i)=><S key={i} p={p as [number,number,number]} s={[1,.72,.9]} c={i%3?m.leaf:m.leaf2}/>)}</group>}
function Bamboo({x,z,s=1}:{x:number;z:number;s?:number}){return <group position={[x,0,z]} scale={s}>{[0,.9,1.8,2.7].map((y,i)=><group key={i} position={[0,y,0]}><C p={[0,.46,0]} rad={.15} h={.92} c={m.bamboo}/><C p={[0,.9,0]} rad={.17} h={.08} c={m.bamboo2}/><B p={[.04,.5,.145]} s={[.025,.6,.02]} c={m.bamboo2}/></group>)}</group>}
function Lantern({x,z}:{x:number;z:number}){return <group position={[x,0,z]}><C p={[0,1.35,0]} rad={.07} h={2.7} c={m.wood}/><B p={[0,2.55,0]} s={[.6,.1,.6]} c={m.wood}/><B p={[0,2.25,0]} s={[.46,.5,.46]} c={m.lantern}/><B p={[0,1.95,0]} s={[.6,.1,.6]} c={m.wood}/><B p={[0,2.85,0]} s={[.75,.12,.75]} c={m.roof}/></group>}
function Floor(){const tex=useMemo(()=>{const cv=document.createElement("canvas");cv.width=cv.height=1024;const g=cv.getContext("2d")!;let seed=7221;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};g.fillStyle="#999184";g.fillRect(0,0,1024,1024);for(let y=0;y<1024;y+=128)for(let x=0;x<1024;x+=128){const v=137+Math.floor(rnd()*25);g.fillStyle=`rgb(${v+7},${v+4},${v-4})`;g.fillRect(x+3,y+3,122,122);g.strokeStyle="rgba(45,40,35,.5)";g.lineWidth=5;g.strokeRect(x+2,y+2,124,124);g.strokeStyle="rgba(255,245,220,.25)";g.lineWidth=2;g.strokeRect(x+8,y+8,108,108)}for(let i=0;i<7000;i++){g.fillStyle=`rgba(35,30,25,${rnd()*.1})`;g.fillRect(rnd()*1024,rnd()*1024,1+rnd()*3,1+rnd()*2)}const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);return t},[]);return <group><mesh rotation={[-Math.PI/2,0,0]} position={[0,-.12,0]} receiveShadow><planeGeometry args={[46,46]}/><meshPhysicalMaterial map={tex} roughness={.72} metalness={.02} clearcoat={.04} clearcoatRoughness={.8}/></mesh></group>}
function paintChar(cv:HTMLCanvasElement,frame:number,id:number,hero:boolean){
 const g=cv.getContext("2d")!,t=frame/FPS,walk=Math.sin(t*7.5+id*1.2);
 const skin=["#f4c8a2","#e8b48e","#efcfad","#c78f68"][id%4],robe=hero?"#293b58":["#5c493b","#3c5550","#87473c","#4b5c6c","#75603f"][id%5],ink="#211923";
 const strike=hero?sm(12.8,13.35,t)*(1-sm(14.8,15.25,t)):0;
 const effort=hero?sm(12.7,13.25,t):0;
 const blink=(Math.sin(t*2.7+id*1.9)>.985)?1:0;
 const mood=hero?(t<12.8?"determined":t<14.5?"effort":"surprised"):(id%4===0?"curious":id%4===1?"neutral":id%4===2?"worried":"surprised");
 const browY=mood==="surprised"?157: mood==="worried"?151:146;
 g.clearRect(0,0,480,800);g.save();g.translate(240,0);g.lineCap="round";g.lineJoin="round";
 // Feet and legs: independently offset to create a planted, readable stance during the strike.
 const stride=strike?0:walk*30;
 g.lineWidth=21;g.strokeStyle=ink;g.beginPath();g.moveTo(-42,620);g.lineTo(-58+stride,748);g.moveTo(42,620);g.lineTo(58-stride,748);g.stroke();
 g.fillStyle="#33343a";g.lineWidth=12;g.beginPath();g.ellipse(-58+stride,758,42,18,-.1,0,Math.PI*2);g.ellipse(58-stride,758,42,18,.1,0,Math.PI*2);g.fill();g.stroke();
 // Layered garment silhouette, sash and hem.
 g.fillStyle=robe;g.lineWidth=22;g.beginPath();g.moveTo(-82,300);g.quadraticCurveTo(-125,420,-92,650);g.quadraticCurveTo(0,685,92,650);g.quadraticCurveTo(125,420,82,300);g.quadraticCurveTo(0,250,-82,300);g.fill();g.stroke();
 g.fillStyle=hero?"#96332d":"#b17b42";g.beginPath();g.moveTo(-22,300);g.lineTo(35,305);g.lineTo(68,640);g.lineTo(12,650);g.closePath();g.fill();
 g.fillStyle="#25242a";g.fillRect(-82,470,164,30);g.strokeRect(-82,470,164,30);
 // Shoulder and sleeves respond to the action instead of remaining static.
 g.fillStyle=robe;g.strokeStyle=ink;g.lineWidth=20;
 g.beginPath();g.moveTo(-70,320);g.quadraticCurveTo(-142,360,-126+strike*8,448);g.lineTo(-72,485);g.lineTo(-32,420);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(70,320);g.quadraticCurveTo(142,360,126+strike*18,448-strike*78);g.lineTo(72,485-strike*68);g.lineTo(32,420);g.closePath();g.fill();g.stroke();
 // Forearms and visible hands; the hero raises the acting arm on the strike beat.
 g.strokeStyle=skin;g.lineWidth=26;g.beginPath();
 g.moveTo(-118,454);g.lineTo(-105+walk*18,548);
 g.moveTo(118,454);g.lineTo(108+strike*8-walk*12,548-strike*142);
 g.stroke();
 g.fillStyle=skin;g.strokeStyle=ink;g.lineWidth=10;
 g.beginPath();g.ellipse(-105+walk*18,552,18,22,0,0,Math.PI*2);g.ellipse(108+strike*8-walk*12,548-strike*142,18,22,0,0,Math.PI*2);g.fill();g.stroke();
 // Head tilt and face performance.
 g.save();g.translate(0,166);g.rotate(hero?-.035+strike*.11:Math.sin(t*1.4+id)*.018);
 g.fillStyle=skin;g.strokeStyle=ink;g.lineWidth=16;g.beginPath();g.ellipse(0,0,94,112,0,0,Math.PI*2);g.fill();g.stroke();
 g.fillStyle="#1a191c";g.beginPath();g.moveTo(-94,-20);g.quadraticCurveTo(-115,-135,-18,-140);g.quadraticCurveTo(65,-165,98,-62);g.lineTo(88,-35);g.quadraticCurveTo(0,-88,-94,-20);g.fill();g.stroke();
 g.beginPath();g.ellipse(18,-151,27,38,-.4,0,Math.PI*2);g.fill();g.stroke();
 // Brows vary by emotion: determined inward slant, worried raised inner edge, surprised high arch.
 g.strokeStyle=ink;g.lineWidth=11;g.beginPath();
 if(mood==="determined"||mood==="effort"){g.moveTo(-55,-16);g.lineTo(-20,-28);g.moveTo(20,-28);g.lineTo(55,-16);}
 else if(mood==="worried"){g.moveTo(-55,-27);g.lineTo(-20,-14);g.moveTo(20,-14);g.lineTo(55,-27);}
 else {g.moveTo(-54,-browY+166);g.quadraticCurveTo(-36,-browY+155,-18,-browY+166);g.moveTo(18,-browY+166);g.quadraticCurveTo(36,-browY+155,54,-browY+166);}
 g.stroke();
 // Eyes, pupils and eyelid blink are independent readable marks.
 g.fillStyle="#fff";g.beginPath();g.ellipse(-34,13,16,blink?2:21,0,0,Math.PI*2);g.ellipse(34,13,16,blink?2:21,0,0,Math.PI*2);g.fill();
 if(!blink){g.fillStyle=ink;const gaze=hero?8:Math.sin(t+id)*3;g.beginPath();g.ellipse(-34+gaze,15,8,12,0,0,Math.PI*2);g.ellipse(34+gaze,15,8,12,0,0,Math.PI*2);g.fill();}
 // Mouth shape changes with emotional state and exertion.
 g.strokeStyle="#6b2730";g.lineWidth=8;g.beginPath();
 if(mood==="effort"||mood==="surprised"){g.fillStyle="#5d2027";g.ellipse(0,62,mood==="effort"?17:19,mood==="effort"?24:29,0,0,Math.PI*2);g.fill();g.stroke();}
 else if(mood==="determined"){g.moveTo(-20,61);g.lineTo(20,61);g.stroke();g.strokeStyle="#fff";g.lineWidth=3;g.beginPath();g.moveTo(-13,65);g.lineTo(13,65);g.stroke();}
 else if(mood==="worried"){g.moveTo(-18,68);g.quadraticCurveTo(0,48,18,68);g.stroke();}
 else {g.moveTo(-17,61);g.quadraticCurveTo(0,73,17,61);g.stroke();}
 g.restore();
 if(hero){g.strokeStyle="#d3ad68";g.lineWidth=15;g.beginPath();g.moveTo(-62,340);g.lineTo(62,435);g.stroke();}
 g.restore();
}
function Actor({x,z,s=1,id=0,hero=false,frame,offset=0}:{x:number;z:number;s?:number;id?:number;hero?:boolean;frame:number;offset?:number}){const a=useMemo(()=>{const cv=document.createElement("canvas");cv.width=480;cv.height=800;const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.minFilter=THREE.LinearFilter;return {cv,tex}},[]);const last=useRef(-1);if(last.current!==frame+offset){paintChar(a.cv,frame+offset,id,hero);a.tex.needsUpdate=true;last.current=frame+offset}const {camera}=useThree();const yaw=Math.atan2(camera.position.x-x,camera.position.z-z);useEffect(()=>()=>a.tex.dispose(),[a]);return <group position={[x,.02,z]} scale={s} rotation={[0,yaw,0]}><mesh position={[0,1.0,0]}><planeGeometry args={[1.45,2.45]}/><meshBasicMaterial map={a.tex} transparent alphaTest={.04} side={THREE.DoubleSide}/></mesh><mesh rotation={[-Math.PI/2,0,0]} position={[0,.005,0]}><circleGeometry args={[.48,24]}/><meshBasicMaterial color="#25201e" transparent opacity={.2}/></mesh></group>}
function Cam({frame}:{frame:number}){const {camera}=useThree();useFrame(()=>{const t=frame/FPS,k=[{t:0,p:[0,6.4,18],l:[0,1.5,-4],f:39},{t:4.5,p:[-3.4,4.7,12],l:[0,1.5,-1],f:37},{t:9,p:[-1.6,3.4,7.2],l:[0,1.5,-1],f:34},{t:13,p:[2.6,3.2,6.4],l:[0,1.5,-1],f:34},{t:18,p:[-2.2,3.1,6.2],l:[0,1.6,-1],f:35},{t:23,p:[.2,4.4,10],l:[0,1.6,-2],f:36},{t:28,p:[-3.5,3.2,7.2],l:[-.3,1.5,-1],f:34},{t:33,p:[2.8,2.8,4.5],l:[2.2,1.35,-.5],f:32},{t:38,p:[3.4,2.5,4.2],l:[3.2,1.3,-.4],f:31},{t:43,p:[-1.5,4.8,12],l:[0,1.6,-2],f:36},{t:47.8,p:[0,5.5,15],l:[0,1.6,-3],f:38}];let i=0;while(i<k.length-2&&t>k[i+1].t)i++;const a=k[i],b=k[i+1],u=sm(a.t,b.t,t),p=new THREE.Vector3(...(a.p as [number,number,number])).lerp(new THREE.Vector3(...(b.p as [number,number,number])),u),q=new THREE.Vector3(...(a.l as [number,number,number])).lerp(new THREE.Vector3(...(b.l as [number,number,number])),u);p.x+=Math.sin(t*.65)*.04;camera.position.copy(p);camera.lookAt(q);(camera as THREE.PerspectiveCamera).fov=a.f+(b.f-a.f)*u;(camera as THREE.PerspectiveCamera).updateProjectionMatrix()});return null}
function World({frame}:{frame:number}){const t=frame/FPS,hit=sm(13.2,14.1,t)*(1-sm(15.1,16,t)),hit2=sm(23.8,24.8,t)*(1-sm(26.1,27,t)),cut=sm(38.8,40.1,t);return <><color attach="background" args={["#a9c1c7"]}/><fog attach="fog" args={["#a9c1c7",24,58]}/><ambientLight intensity={.62}/><hemisphereLight args={["#dcecff","#5c4a3d",.88]}/><directionalLight castShadow position={[-9,15,8]} intensity={2.05} shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-24} shadow-camera-right={24} shadow-camera-top={24} shadow-camera-bottom={-24} shadow-bias={-.00025}/><directionalLight position={[8,7,-4]} intensity={.48} color="#f2cda1"/><pointLight position={[0,4,3]} intensity={.48} color="#ffd18a" distance={18}/><Floor/><House x={-.2} z={-10.5} w={8} red/><House x={8.3} z={-9.4} w={5.8}/><House x={-9.2} z={-8.8} w={5.6}/><Pagoda/><Tree x={-11.5} z={-3.5} s={1.25}/><Tree x={10.5} z={-4.3} s={1.25}/><Tree x={7.2} z={-9.2} s={.8}/><Bamboo x={-8.5} z={1.8} s={1.2}/><Bamboo x={4.3} z={-.4} s={1.1}/><Bamboo x={-6.9} z={-1.2} s={.82}/><Lantern x={-4.8} z={-2.8}/><Lantern x={5.8} z={-3.2}/>{[-1,1].map(v=><group key={v}><B p={[v*10,.45,-2.8]} s={[.18,.9,12]} c={m.wood}/>{Array.from({length:9},(_,i)=><B key={i} p={[v*10,.52,-8+i*1.3]} s={[.2,.72,.11]} c={m.wood2}/>)}</group>)}{Array.from({length:10},(_,i)=><Actor key={i} x={-7.4+(i%5)*3.2} z={-4.5+Math.floor(i/5)*1.3} s={.68} id={i} frame={0} offset={i*4}/>) }<Actor x={-.45+hit*.8+hit2*.5} z={2.45} s={1.18} hero frame={frame}/><Actor x={-2.9} z={2.2} s={.93} id={2} frame={frame} offset={7}/><Actor x={2.2} z={2.4} s={.9} id={3} frame={frame} offset={13}/><group position={[3.55,0,-.5]}><Bamboo x={0} z={0} s={1.12}/><group position={[0,1.4,0]} rotation={[0,0,-cut*1.12]}><C p={[0,.45,0]} rad={.16} h={.92} c={m.bamboo2}/></group></group><group position={[-.45,1.5,2.45]} rotation={[0,0,-.55*hit-.62*hit2]}><B p={[.72,.25,0]} s={[.09,1.8,.1]} c={m.steel}/><B p={[.72,-.78,0]} s={[.18,.26,.16]} c={m.wood}/></group><Cam frame={frame}/></>}
const captions:[number,number,string][]=[[0,2.1,"This samurai"],[2.1,4.1,"tried anything"],[4.1,6.1,"he could to make"],[6.1,8.1,"the village sure"],[8.1,10.2,"that sword was strong"],[10.2,12.1,"in the steel"],[12.1,14.2,"and again and again"],[14.2,16.2,"until it got stuck"],[16.2,18.2,"the blade"],[18.2,20.2,"it was heavier"],[20.2,22.2,"deeper — is it cursed?"],[22.2,24.2,"the smith said"],[24.2,26.3,"this time, not a standard"],[26.3,28.2,"With that, they laughed"],[28.2,30.2,"He swung —"],[30.2,32.2,"and it slid apart"],[32.2,34.1,"That's why a katana"],[34.1,36.1,"gets stuck"],[36.1,38.1,"But swing and pull"],[38.1,40.2,"at the same time"],[40.2,42.1,"the edge slides"],[42.1,44.1,"through the bamboo"],[44.1,46.1,"with less force"],[46.1,47.77,"than an ordinary blade"]];
export const ReferenceStyleRebuild:React.FC=()=>{const f=useCurrentFrame(),t=f/FPS,cap=captions.find(([a,b])=>t>=a&&t<b)?.[2]??"",fade=interpolate(f,[0,12,TOTAL-13,TOTAL],[0,1,1,0],clamp);return <AbsoluteFill style={{background:"#a9c1c7"}}><Canvas dpr={1} shadows gl={{antialias:true,alpha:false,powerPreference:"high-performance"}} camera={{position:[0,6.4,18],fov:39,near:.1,far:120}}><World frame={f}/></Canvas><AbsoluteFill style={{justifyContent:"flex-end",alignItems:"center",paddingBottom:112,pointerEvents:"none"}}><div style={{fontFamily:"Arial,sans-serif",fontSize:38,fontWeight:800,color:"#fff",textAlign:"center",maxWidth:"91%",lineHeight:1.12,letterSpacing:-.5,WebkitTextStroke:"1.5px #171717",paintOrder:"stroke fill",textShadow:"0 2px 4px #111",opacity:fade}}>{cap}</div></AbsoluteFill></AbsoluteFill>};


export const ReferenceStyleSample15:React.FC=()=>{const f=useCurrentFrame();return <AbsoluteFill style={{background:"#a9c1c7"}}><Canvas dpr={1} shadows gl={{antialias:true,alpha:false,powerPreference:"high-performance"}} camera={{position:[0,6.4,18],fov:39,near:.1,far:120}}><World frame={f}/></Canvas></AbsoluteFill>};
