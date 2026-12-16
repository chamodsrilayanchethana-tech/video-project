#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
const root=process.cwd(), tmp=fs.mkdtempSync(path.join(os.tmpdir(),"make-explain-"));
try{
 const script=path.join(tmp,"script.md");
 fs.writeFileSync(script,"# Why Do We Dream?\n\nScientists study the brain, neurons, biology and neural activity during sleep.\n\nDreams involve memory, emotion and neural activity.");
 const run=spawnSync(process.execPath,[path.join(root,"production/engine/script-to-blueprint.mjs"),script,"--out",path.join(tmp,"blueprint.json")],{encoding:"utf8"});
 if(run.status!==0)throw new Error(run.stderr||"compiler exited non-zero");
 const b=JSON.parse(fs.readFileSync(path.join(tmp,"blueprint.json"),"utf8"));
 if(b.project.theme!=="science"||b.shots.length<2||b.project.width!==1080||b.visual_direction.characters.indexOf("flat 2D illustrated")<0||!b.shots[0].performance||!b.shots[0].environment_depth||!b.shots[0].material_detail)throw new Error("compiler output did not satisfy expected hybrid 3D-world/2D-character contract: "+JSON.stringify({theme:b.project.theme,shots:b.shots.length,width:b.project.width,characters:b.visual_direction.characters}));
 console.log("PASS: compiler smoke test; theme="+b.project.theme+", beats="+b.shots.length);
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
