#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
const root=process.cwd(), tmp=fs.mkdtempSync(path.join(os.tmpdir(),"make-explain-"));
const compiler=path.join(root,"production/engine/script-to-blueprint.mjs"), validator=path.join(root,"production/engine/validate-blueprint.mjs");
const run=(cmd,args,cwd=root)=>spawnSync(cmd,args,{cwd,encoding:"utf8"});
const assert=(ok,msg)=>{if(!ok)throw new Error(msg);};
try{
 const input=path.join(tmp,"script.md");
 fs.writeFileSync(input,"# Why Do We Dream?\n\nScientists study the brain, neurons, biology and neural activity during sleep.\n\nDreams involve memory, emotion and neural activity.");
 let r=run(process.execPath,[compiler,input,"--out",path.join(tmp,"blueprint.json")]);
 assert(r.status===0,"compiler failed: "+r.stderr);
 const b=JSON.parse(fs.readFileSync(path.join(tmp,"blueprint.json"),"utf8"));
 assert(b.project.theme==="science"&&b.shots.length>=2&&b.project.width===1080&&b.visual_direction.characters.includes("fully 3D"),"compiler contract failed");
 console.log("PASS: compiler smoke test");
 const pkg=path.join(tmp,"package");fs.mkdirSync(path.join(pkg,"production/output"),{recursive:true});
 const bp=path.join(pkg,"blueprint.json");fs.writeFileSync(bp,JSON.stringify(b));
 r=run(process.execPath,[validator,bp],pkg);
 assert(r.status!==0&&/asset-manifest.json is missing/.test(r.stderr),"accepted missing manifest");
 console.log("PASS: missing manifest is blocking");
 b.shots.forEach(s=>{s.environment="A detailed original 3D environment.";s.characters="Fully 3D animated characters with consistent identity.";s.camera="A motivated 35mm tracking shot.";s.action="The character performs the narration-specific action.";s.lighting="Soft key, fill and rim lighting with contact shadows.";s.transition="A motivated match cut.";});
 fs.writeFileSync(bp,JSON.stringify(b));
 const mp=path.join(pkg,"production/output/asset-manifest.json");
 fs.writeFileSync(mp,JSON.stringify({schema_version:"1.0.0",assets:[{id:"missing",path:"assets/not-here.glb",type:"model",license_or_origin:"Original test fixture"}]}));
 r=run(process.execPath,[validator,bp],pkg);
 assert(r.status!==0&&/Missing asset file/.test(r.stderr),"accepted missing asset");
 console.log("PASS: missing local asset is blocking");
 fs.mkdirSync(path.join(pkg,"assets"),{recursive:true});fs.writeFileSync(path.join(pkg,"assets/model.glb"),"fixture");
 const m=JSON.parse(fs.readFileSync(mp,"utf8"));m.assets[0].path="assets/model.glb";fs.writeFileSync(mp,JSON.stringify(m));
 r=run(process.execPath,[validator,bp],pkg);
 assert(r.status===0,"rejected complete package: "+r.stderr);
 console.log("PASS: complete manifest and resolved asset accepted");
 b.shots[0].action="TODO: still needs work";fs.writeFileSync(bp,JSON.stringify(b));
 r=run(process.execPath,[validator,bp],pkg);
 assert(r.status!==0&&/Unresolved TODO/.test(r.stderr),"accepted TODO placeholder");
 console.log("PASS: TODO placeholder is blocking");
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
