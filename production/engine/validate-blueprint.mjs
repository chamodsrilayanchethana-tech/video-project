#!/usr/bin/env node
/** Strict pre-render validation for a complete Make Explain production package. */
import fs from "node:fs";
import path from "node:path";
const root=process.cwd(), file=process.argv[2]||"production/output/video-blueprint.json";
const errors=[];
const fail=(m)=>errors.push(m);
if(!fs.existsSync(file)){console.error("FAIL: blueprint not found: "+file);process.exit(1);}
let b;try{b=JSON.parse(fs.readFileSync(file,"utf8"));}catch(e){console.error("FAIL: invalid blueprint JSON: "+e.message);process.exit(1);}
const need=(ok,msg)=>{if(!ok)fail(msg);};
need(b.schema_version==="1.0.0","Unsupported schema_version.");
need(typeof b.project?.title==="string"&&b.project.title.trim().length>0,"project.title is required.");
need(b.project?.width===1080&&b.project?.height===1920,"Output must be 1080x1920.");
need(b.project?.fps===30,"Output must be 30fps.");
need(Array.isArray(b.shots)&&b.shots.length>0,"At least one shot is required.");
need(typeof b.visual_direction?.target==="string"&&/3D/i.test(b.visual_direction.target),"Visual target must require 3D.");
need(typeof b.visual_direction?.characters==="string"&&/fully 3D/i.test(b.visual_direction.characters),"Characters must be fully 3D.");
need(typeof b.visual_direction?.overlays==="string"&&/NO watermark/i.test(b.visual_direction.overlays),"No-watermark rule missing.");
need(b.qa_gates?.missing_assets_are_fatal===true,"Missing assets must be fatal.");
need(b.qa_gates?.silent_asset_fallbacks_forbidden===true,"Silent asset fallback must be forbidden.");
const ids=new Set();
for(const [i,s] of (Array.isArray(b.shots)?b.shots:[]).entries()){
 const label=s?.shot_id||String(i+1);
 need(typeof s?.shot_id==="string"&&s.shot_id.trim().length>0,"Shot "+label+": shot_id missing.");
 if(s?.shot_id){need(!ids.has(s.shot_id),"Duplicate shot_id: "+s.shot_id);ids.add(s.shot_id);}
 for(const k of ["narration","environment","characters","camera","action","lighting","transition"])need(typeof s?.[k]==="string"&&s[k].trim().length>0,"Shot "+label+": "+k+" is empty.");
}
const scan=(v,where="blueprint")=>{if(typeof v==="string"&&/\bTODO\s*:/i.test(v))fail("Unresolved TODO placeholder at "+where+".");else if(Array.isArray(v))v.forEach((x,i)=>scan(x,where+"["+i+"]"));else if(v&&typeof v==="object")for(const [k,x] of Object.entries(v))scan(x,where+"."+k);};
scan(b);
const manifest=path.resolve(root,"production/output/asset-manifest.json");
if(!fs.existsSync(manifest))fail("asset-manifest.json is missing; render package is incomplete.");
else{
 let m;try{m=JSON.parse(fs.readFileSync(manifest,"utf8"));}catch(e){fail("Invalid asset manifest JSON: "+e.message);}
 if(m){
  need(m.schema_version==="1.0.0","Asset manifest schema_version must be 1.0.0.");
  need(Array.isArray(m.assets)&&m.assets.length>0,"Asset manifest must contain at least one asset.");
  const assetIds=new Set();
  for(const [i,a] of (Array.isArray(m.assets)?m.assets:[]).entries()){
   const label=a?.id||"entry "+(i+1);
   need(typeof a?.id==="string"&&a.id.trim().length>0,"Asset "+label+": id is required.");
   if(a?.id){need(!assetIds.has(a.id),"Duplicate asset id: "+a.id);assetIds.add(a.id);}
   need(typeof a?.path==="string"&&a.path.trim().length>0,"Asset "+label+": path is required.");
   need(typeof a?.type==="string"&&a.type.trim().length>0,"Asset "+label+": type is required.");
   need(typeof a?.license_or_origin==="string"&&a.license_or_origin.trim().length>0,"Asset "+label+": license_or_origin is required.");
   if(typeof a?.path==="string"&&!/^https:\/\//i.test(a.path)){const resolved=path.resolve(root,a.path);need(resolved.startsWith(root+path.sep)||resolved===root,"Asset path escapes repository: "+a.path);if(resolved.startsWith(root+path.sep)||resolved===root)need(fs.existsSync(resolved),"Missing asset file: "+a.path);}
  }
 }
}
if(errors.length){console.error("VALIDATION FAILED ("+errors.length+" errors):");errors.forEach(x=>console.error(" - "+x));process.exit(1);}
console.log("VALIDATION PASSED: "+b.shots.length+" shots and complete asset manifest.");
console.log("Note: structural validation only; visual, license and audio reviews remain separate gates.");
