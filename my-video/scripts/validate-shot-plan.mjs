import {readFile} from "node:fs/promises";
import path from "node:path";

const input = process.argv[2];
if (!input) {
  console.error("Usage: node scripts/validate-shot-plan.mjs <SHOT_PLAN.json>");
  process.exit(2);
}
const file = path.resolve(process.cwd(), input);
const plan = JSON.parse(await readFile(file, "utf8"));
const errors = [];
const required = (value, key, where) => {
  if (value === undefined || value === null || value === "") errors.push(`${where}: missing ${key}`);
};
for (const key of ["schemaVersion", "scriptTitle", "visualStyle", "shots"]) required(plan, key, "plan");
if (plan.schemaVersion !== 1) errors.push("plan: schemaVersion must be 1");
if (!Array.isArray(plan.shots) || plan.shots.length === 0) errors.push("plan: shots must be a non-empty array");

const seen = new Set();
let previousStart = -1;
for (const [index, shot] of (plan.shots ?? []).entries()) {
  const where = `shots[${index}]`;
  for (const key of ["id", "narration", "visualIntent", "sceneType", "layers", "assets", "materials", "lighting", "camera", "motion", "continuity", "qa"]) required(shot, key, where);
  if (shot.id && seen.has(shot.id)) errors.push(`${where}: duplicate shot id ${shot.id}`);
  if (shot.id) seen.add(shot.id);
  required(shot.narration, "lineId", `${where}.narration`);
  required(shot.narration, "text", `${where}.narration`);
  if (shot.narration?.startFrame !== undefined && shot.narration?.endFrame !== undefined) {
    if (shot.narration.startFrame < 0 || shot.narration.endFrame <= shot.narration.startFrame) errors.push(`${where}: invalid frame range`);
    if (shot.narration.startFrame < previousStart) errors.push(`${where}: shots are not in narration/frame order`);
    previousStart = shot.narration.startFrame;
  }
  for (const [assetIndex, asset] of (shot.assets ?? []).entries()) {
    required(asset, "role", `${where}.assets[${assetIndex}]`);
    required(asset, "query", `${where}.assets[${assetIndex}]`);
    required(asset, "status", `${where}.assets[${assetIndex}]`);
    if (asset.hero && ["missing", "required"].includes(asset.status)) errors.push(`${where}: hero asset "${asset.role}" is not ready (${asset.status})`);
  }
}
if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exit(1);
}
console.log(`Validated ${plan.shots.length} ordered shots in ${path.relative(process.cwd(), file)}.`);
