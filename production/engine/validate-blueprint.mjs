#!/usr/bin/env node
/** Strict pre-render structural validation for a Make Explain production package. */
import fs from "node:fs";
import path from "node:path";
const root=process.cwd(), file=process.argv[2]||"production/output/video-blueprint.json";
const errors=[],warnings=[];
if(!fs.existsSync(file)){console.error("FAIL: blueprint not found: "+file);process.exit(1);}
let b;try{b=JSON.parse(fs.readFileSync(file,"utf8"));}catch(e){console.error("FAIL: invalid JSON: "+e.message);process.exit(1);}
const need=(ok,msg)=>{if(!ok)errors.push(msg);};
need(b.schema_version==="1.0.0","Unsupported schema_version.");
need(Boolean(b.project?.title),"project.title is required.");
need(b.project?.width===1080&&b.project?.height===1920,"Output must be 1080x1920.");
need(b.project?.fps===30,"Output must be 30fps.");
need(Array.isArray(b.shots)&&b.shots.length>0,"At least one shot is required.");
need(b.visual_direction?.target?.includes("3D"),"Visual target must require 3D.");
need(b.visual_direction?.characters?.includes("fully 3D"),"Characters must be fully 3D.");
need(b.visual_direction?.overlays?.includes("NO watermark"),"No-watermark rule missing.");
need(b.qa_gates?.missing_assets_are_fatal===true,"Missing assets must be fatal.");
need(b.qa_gates?.silent_asset_fallbacks_forbidden===true,"Silent asset fallback must be forbidden.");
const ids=new Set();
for(const [i,s] of (b.shots||[]).entries()){
 need(Boolean(s.shot_id),"Shot "+(i+1)+": shot_id missing.");
 need(!ids.has(s.shot_id),"Duplicate shot_id: "+s.shot_id);ids.add(s.shot_id);
 for(const k of ["narration","environment","characters","camera","action","lighting","transition"])
  need(typeof s[k]==="string"&&s[k].trim().length>0,"Shot "+(s.shot_id||i+1)+": "+k+" is empty.");
 if(Object.values(s).some(v=>typeof v==="string"&&v.startsWith("TODO:")))warnings.push("Shot "+s.shot_id+" still has generic TODO placeholders.");
}
const manifest="production/output/asset-manifest.json";
if(fs.existsSync(manifest)){
 const m=JSON.parse(fs.readFileSync(manifest,"utf8"));
 for(const a of m.assets||[]){
  need(Boolean(a.id&&a.path&&a.type&&a.license_or_origin),"Incomplete asset manifest entry: "+(a.id||"unknown"));
  if(a.path&&!a.path.startsWith("https://")&&!fs.existsSync(path.resolve(root,a.path)))errors.push("Missing asset file: "+a.path);
 }
}else warnings.push("asset-manifest.json not present; package is not render-ready.");
if(warnings.length){console.log("WARNINGS:");warnings.forEach(x=>console.log(" - "+x));}
if(errors.length){console.error("VALIDATION FAILED:");errors.forEach(x=>console.error(" - "+x));process.exit(1);}
console.log("Blueprint structure valid ("+b.shots.length+" shots).");
if(warnings.length)console.log("NOT RENDER-READY: resolve warnings before render.");else console.log("Structural checks passed.");
