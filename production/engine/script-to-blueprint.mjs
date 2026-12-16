#!/usr/bin/env node
/**
 * Make Explain script-to-blueprint compiler.
 * Dependency-free Node 20+ utility. It creates a structured brief; Claude's
 * cartoon-3d-short skill expands it into bespoke 3D assets, shots and scenes.
 */
import fs from "node:fs";
import path from "node:path";
const args=process.argv.slice(2);
const input=args.find(a=>!a.startsWith("--"));
const oi=args.indexOf("--out");
const output=oi>=0?args[oi+1]:"production/output/video-blueprint.json";
if(!input||!fs.existsSync(input)){console.error("Usage: node production/engine/script-to-blueprint.mjs <script.md|txt> [--out output.json]");process.exit(2);}
const source = fs.readFileSync(input, "utf8").replaceAll("\\r\\n", "\\n").trim();
if(source.length<80){console.error("Script is too short; provide the complete narration (at least 80 characters).");process.exit(2);}
const plain=source.replace(/^#{1,6}\s+.+$/gm,"").replace(/^\s*(?:[-*]|\d+[.)])\s+/gm,"").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1");
const paras=plain.split(/
{2,}/).map(p=>p.trim()).filter(Boolean);
const lines=paras.length>1?paras:plain.split(/(?<=[.!?])\s+/).map(p=>p.trim()).filter(Boolean);
const themes=[
["space",/\b(space|planet|star|galaxy|universe|astronaut|black hole|mars|moon)\b/gi],
["history",/\b(history|ancient|empire|king|queen|samurai|warrior|civilization|century|historical)\b/gi],
["science",/\b(science|brain|cell|atom|physics|biology|dream|neuron|evolution|human body)\b/gi],
["technology",/\b(technology|computer|internet|robot|artificial intelligence|phone|machine|chip)\b/gi],
["psychology",/\b(psychology|behavior|emotion|memory|habit|fear|decision|mind|thought)\b/gi],
["nature",/\b(ocean|forest|animal|wildlife|earth|volcano|weather|mountain|plant|nature)\b/gi],
["mystery",/\b(mystery|mysterious|secret|unknown|strange|unexplained|disappear)\b/gi]];
const scores=themes.map(([name,re])=>[name,(plain.match(re)||[]).length]).sort((a,b)=>b[1]-a[1]);
const theme=scores[0]?.[1]>0?scores[0][0]:"general";
const title=(source.match(/^#\s+(.+)$/m)?.[1]||path.basename(input).replace(/\.[^.]+$/,"").replace(/[_-]+/g," ")).trim();
const shots=lines.map((narration,i)=>({
shot_id:String(i+1).padStart(3,"0"),narration,
visual_intent:"Claude: interpret this exact narration beat; do not illustrate information revealed later.",
environment:"TODO: design a concrete 3D location appropriate to this narration.",
characters:"TODO: specify flat 2D illustrated characters, locked identity, expressive face states, articulated limbs and continuity.",
performance:"TODO: specify emotional intention, facial expression change, gaze, head/torso pose, hand gesture, weight shift, anticipation, action, follow-through, settle and prop contact.",
environment_depth:"TODO: specify foreground, midground, background, parallax layers and camera-visible 3D depth.",
material_detail:"TODO: specify designed geometry, material-specific textures, roughness variation, bevels, wear, lighting and contact shadows.",
props:[],camera:"TODO: choose a motivated cinematic shot and lens.",
action:"TODO: specify visible action synchronized to narration.",
lighting:"TODO: define motivated key/fill/rim light, shadows and atmosphere.",
transition:"TODO: define a continuity-safe transition."
}));
const blueprint={
schema_version:"1.0.0",
project:{title,source_script:path.basename(input),theme,language:"detect-from-script",aspect_ratio:"9:16",width:1080,height:1920,fps:30},
visual_direction:{
target:"premium cinematic hybrid animation: richly detailed 3D environments with flat 2D illustrated characters",
reference_usage:"Transfer visual grammar only; never copy the reference's Japanese setting unless the script requires it.",
characters:"flat 2D illustrated characters with independently animated brows, eyelids, pupils, mouth shapes, head turns, articulated limbs, expressive poses and prop interactions; composited in a fully 3D world with perspective scaling, occlusion and contact shadows",
world:"fully 3D script-specific environment with designed architecture/set dressing, foreground, midground, background, material-specific textures, parallax, motivated lighting and dimensional camera blocking",
rendering:["PBR materials","soft global-illumination look","ambient occlusion","contact shadows","motivated depth of field","atmospheric depth","cinematic color grade","physically motivated reflections"],
camera_language:["establishing wides","character tracking","motivated push-ins","close-up emotion beats","macro inserts","parallax through layered 3D space"],
overlays:"NO watermark, logo, creator mark, platform mark, fake signature or unwanted text. Captions only when explicitly requested.",
avoid:["flat vector backgrounds","primitive-only blockouts","static slideshow","frozen neutral faces","loop-only character movement","unmotivated random camera moves","reused setting unrelated to script","placeholder or missing assets","unlicensed third-party assets"]},
story_world:{era:"derive from script",geography:"derive from script",architecture_and_nature:"derive from script",palette:"derive from mood, era and subject",atmosphere:"derive from narrative beat",continuity_rules:["lock character identity and wardrobe","track prop state","preserve screen direction","continuous shots start from prior ending state"]},
audio:{narration:"Use supplied approved voice track; do not invent or replace narration.",word_timing:"Use supplied word timings or align timings to approved voice track.",music:"Original or properly licensed music only; duck under narration.",sfx:"Scene-specific synchronized effects; music is not a substitute for SFX.",loudness:"normalize final mix and prevent clipping"},
shots,
required_deliverables:["world bible","character bible","asset manifest with origin/license","all 3D models, textures and rigs or documented procedural replacements","narration-aligned shot plan","Remotion composition and scene modules","voice timing and audio mix","rendered MP4","technical and visual QA report"],
qa_gates:{missing_assets_are_fatal:true,silent_asset_fallbacks_forbidden:true,watermark_scan_required:true,visual_review_required:true,audio_sync_required:true,output:"1080x1920, 30fps, H.264 MP4"}};
fs.mkdirSync(path.dirname(output),{recursive:true});
fs.writeFileSync(output,JSON.stringify(blueprint,null,2)+"
");
console.log("Blueprint created at "+output);
console.log("Theme hint: "+theme+"; narration beats: "+shots.length);
console.log("Claude must replace every TODO with concrete script-specific decisions before render.");
