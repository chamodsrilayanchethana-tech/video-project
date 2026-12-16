#!/usr/bin/env node
/** Strict pre-render validation. Placeholder plans and missing assets are blocking errors. */
import fs from "node:fs";
import path from "node:path";

const root=process.cwd();
const file=process.argv[2]||"production/output/video-blueprint.json";
const errors=[];
const fail=(condition,message)=>{if(!condition)errors.push(message);};
const exists=(p)=>fs.existsSync(path.resolve(root,p));
const isText=(v)=>typeof v==="string"&&v.trim().length>0;
const hasPlaceholder=(v)=>typeof v==="string"&&/(TODO:|\bTODO\b|PLACEHOLDER|TBD|Claude:)/i.test(v);

if(!fs.existsSync(file)){console.error("FAIL: blueprint not found: "+file);process.exit(1);}
let b;
try{b=JSON.parse(fs.readFileSync(file,"utf8"));}catch(e){console.error("FAIL: invalid JSON: "+e.message);process.exit(1);}

fail(b.schema_version==="1.0.0","Unsupported schema_version.");
fail(isText(b.project?.title),"project.title is required.");
fail(b.project?.width===1080&&b.project?.height===1920,"Output must be 1080x1920.");
fail(b.project?.fps===30,"Output must be 30fps.");
fail(Array.isArray(b.shots)&&b.shots.length>0,"At least one shot is required.");
fail(b.visual_direction?.target?.toLowerCase().includes("3d"),"Visual target must require a 3D world.");
fail(b.visual_direction?.world?.includes("fully 3D"),"World must be fully 3D.");
fail(b.visual_direction?.characters?.includes("flat 2D illustrated"),"Characters must be flat 2D illustrated animation.");
fail(b.visual_direction?.overlays?.includes("NO watermark"),"No-watermark rule missing.");
fail(b.qa_gates?.missing_assets_are_fatal===true,"Missing assets must be fatal.");
fail(b.qa_gates?.silent_asset_fallbacks_forbidden===true,"Silent asset fallback must be forbidden.");

const ids=new Set();
for(const [i,s] of (b.shots||[]).entries()){
 const id=isText(s.shot_id)?s.shot_id:String(i+1);
 fail(isText(s.shot_id),"Shot "+id+": shot_id missing.");
 fail(!ids.has(s.shot_id),"Duplicate shot_id: "+id);ids.add(s.shot_id);
 for(const k of ["narration","environment","characters","performance","environment_depth","material_detail","camera","action","lighting","transition"]){
  fail(isText(s[k]),"Shot "+id+": "+k+" is empty.");
  fail(!hasPlaceholder(s[k]),"Shot "+id+": "+k+" still contains a placeholder.");
 }
 fail(Array.isArray(s.props),"Shot "+id+": props must be an array (use [] when no prop is needed).");
 for(const [k,v] of Object.entries(s)){
  if(hasPlaceholder(v))errors.push("Shot "+id+": placeholder detected in "+k+".");
 }
}

const manifestPath="production/output/asset-manifest.json";
fail(exists(manifestPath),"asset-manifest.json is required; render package is incomplete.");
if(exists(manifestPath)){
 let manifest;
 try{manifest=JSON.parse(fs.readFileSync(manifestPath,"utf8"));}catch(e){errors.push("Invalid asset-manifest.json: "+e.message);}
 if(manifest){
  fail(Array.isArray(manifest.assets)&&manifest.assets.length>0,"Asset manifest must contain at least one verified asset.");
  const assetIds=new Set();
  for(const a of manifest.assets||[]){
   fail(isText(a.id)&&isText(a.path)&&isText(a.type)&&isText(a.license_or_origin),"Incomplete asset manifest entry: "+(a.id||"unknown"));
   fail(!assetIds.has(a.id),"Duplicate asset id: "+a.id);assetIds.add(a.id);
   if(isText(a.path)&&!a.path.startsWith("https://")&&!exists(a.path))errors.push("Missing asset file: "+a.path);
   if(isText(a.path)&&a.path.startsWith("https://")&&!isText(a.license_or_origin))errors.push("External asset lacks provenance: "+a.path);
  }
 }
}

if(errors.length){
 console.error("VALIDATION FAILED — do not render:");
 errors.forEach(e=>console.error(" - "+e));
 process.exit(1);
}
console.log("Blueprint and asset manifest validated. "+b.shots.length+" complete shots; all listed local assets exist.");
