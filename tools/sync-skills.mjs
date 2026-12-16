#!/usr/bin/env node
// Mirrors every installable skill folder from all official iart-ai motion skill packs.
// The upstream pack repositories remain the source of truth.
import {execFileSync} from "node:child_process";
import {cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync} from "node:fs";
import {tmpdir} from "node:os";
import path from "node:path";
import {fileURLToPath} from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = path.join(root, "skills");
const config = JSON.parse(readFileSync(path.join(root, "skills.sync.json"), "utf8"));
const checkOnly = process.argv.includes("--check");

function frontmatterName(file) {
  const frontmatter = readFileSync(file, "utf8").match(/^---\n([\s\S]*?)\n---/);
  return frontmatter?.[1].match(/^name:\s*["']?([^"'\n]+?)["']?\s*$/m)?.[1];
}

function* localSupportReferences(source) {
  const pattern = /(?<![\w./-])(?:\.\/)?(scripts|references)\/([\w.-]+(?:\/[\w.-]+)*)/g;
  for (const match of source.matchAll(pattern)) {
    // Markdown prose often places a full stop directly after a filename.
    const target = match[2].replace(/[.,;:!?]+$/, "");
    if (target) yield [match[1], target];
  }
}

function sync() {
  const localRoot = process.env.SYNC_LOCAL_ROOT;
  const temp = mkdtempSync(path.join(tmpdir(), "motion-skills-"));
  const cloned = new Map();
  const getPack = (name) => {
    if (cloned.has(name)) return cloned.get(name);
    let folder;
    if (localRoot) {
      folder = path.resolve(localRoot, name);
    } else {
      folder = path.join(temp, name);
      execFileSync("git", ["clone", "--quiet", "--depth", "1", `https://github.com/iart-ai/${name}.git`, folder], {stdio: "inherit"});
    }
    cloned.set(name, folder);
    return folder;
  };

  try {
    rmSync(skillsDir, {recursive: true, force: true});
    for (const packName of config.packs) {
      const sourceRoot = path.join(getPack(packName), "skills");
      if (!existsSync(sourceRoot)) throw new Error(`iart-ai/${packName}: missing skills/ directory`);
      let copied = 0;
      for (const entry of readdirSync(sourceRoot, {withFileTypes: true})) {
        if (!entry.isDirectory()) continue;
        const source = path.join(sourceRoot, entry.name);
        if (!existsSync(path.join(source, "SKILL.md"))) continue;
        const destination = path.join(skillsDir, entry.name);
        if (existsSync(destination)) {
          // Several official packs intentionally ship the same shared skill (for example lower-thirds).
          // Keep the first copy deterministically rather than failing or overwriting it.
          console.log(`shared skill ${entry.name} already synced; keeping first upstream copy`);
          continue;
        }
        cpSync(source, destination, {recursive: true});
        const packRoot = getPack(packName);
        const sharedReferences = path.join(packRoot, "references");
        if (existsSync(sharedReferences)) {
          cpSync(sharedReferences, path.join(destination, "references"), {recursive: true, force: false, errorOnExist: false});
        }
        const sharedScripts = path.join(packRoot, "scripts");
        if (existsSync(sharedScripts)) {
          cpSync(sharedScripts, path.join(destination, "scripts"), {recursive: true, force: false, errorOnExist: false});
        }
        copied += 1;
      }
      // A pack may contain only a skill already mirrored from an earlier pack.
      // The final minimum-skill and metadata checks below still fail for genuinely empty/incomplete syncs.
      console.log(`synced ${copied} new skills from iart-ai/${packName}`);
    }
    // Resolve every local support-file reference against the complete upstream
    // pack trees. Some packs keep support files beside a skill, while others
    // place them in a pack-level or sibling-skill directory. Copy only the
    // referenced file, preserving its relative scripts/ or references/ path.
    const walkFiles = (directory) => {
      if (!existsSync(directory)) return [];
      const found = [];
      for (const entry of readdirSync(directory, {withFileTypes: true})) {
        const full = path.join(directory, entry.name);
        if (entry.isDirectory()) found.push(...walkFiles(full));
        else if (entry.isFile()) found.push(full);
      }
      return found;
    };
    const upstreamFiles = [...cloned.values()].flatMap((packRoot) => walkFiles(packRoot));
    for (const folder of readdirSync(skillsDir, {withFileTypes: true}).filter((entry) => entry.isDirectory()).map((entry) => entry.name)) {
      const destination = path.join(skillsDir, folder);
      const skillFile = path.join(destination, "SKILL.md");
      const source = readFileSync(skillFile, "utf8");
    for (const [kind, target] of localSupportReferences(source)) {
        const targetPath = path.join(destination, kind, target);
        if (existsSync(targetPath)) continue;
        const suffix = path.join(kind, target);
        const matches = upstreamFiles.filter((file) => file.endsWith(path.sep + suffix));
        if (matches.length === 0) continue;
        const exactSkillMatch = matches.find((file) => file.includes(path.join("skills", folder, suffix)));
        const selected = exactSkillMatch ?? matches[0];
        const resolved = path.resolve(targetPath);
        if (!resolved.startsWith(path.resolve(destination) + path.sep)) throw new Error(`Unsafe support-file path: ${folder}/${suffix}`);
        mkdirSync(path.dirname(resolved), {recursive: true});
        cpSync(selected, resolved, {recursive: true});
      }
    }
    // Apply repository-owned compatibility helpers for upstream skills that
    // reference a helper file which the upstream pack does not actually ship.
    const localSupport = path.join(root, "tools", "skill-support");
    if (existsSync(localSupport)) {
      cpSync(localSupport, skillsDir, {recursive: true, force: true});
      console.log("applied local motion-skill compatibility helpers");
    }
  } finally {
    rmSync(temp, {recursive: true, force: true});
  }
}

function check() {
  const errors = [];
  const names = new Map();
  const folders = [];
  for (const entry of readdirSync(skillsDir, {withFileTypes: true})) {
    if (!entry.isDirectory()) continue;
    const folder = entry.name;
    folders.push(folder);
    const directory = path.join(skillsDir, folder);
    const file = path.join(directory, "SKILL.md");
    if (!existsSync(file)) { errors.push(`skills/${folder}: missing SKILL.md`); continue; }
    const name = frontmatterName(file);
    if (!name) errors.push(`skills/${folder}/SKILL.md: missing frontmatter name`);
    else if (name !== folder) errors.push(`skills/${folder}: frontmatter name is "${name}"`);
    if (name && names.has(name)) errors.push(`duplicate skill name "${name}" in ${names.get(name)} and ${folder}`);
    if (name) names.set(name, folder);
    const source = readFileSync(file, "utf8");
    for (const [kind, target] of localSupportReferences(source)) {
      if (!existsSync(path.join(directory, kind, target))) errors.push(`skills/${folder}/SKILL.md: missing ${kind}/${target}`);
    }
  }
  if (folders.length < config.minimumSkills) {
    errors.push(`expected at least ${config.minimumSkills} skills from ${config.packs.length} packs, found ${folders.length}`);
  }
  if (errors.length) {
    console.error(errors.map((error) => `✗ ${error}`).join("\n"));
    process.exit(1);
  }
  console.log(`✓ ${folders.length} skills from ${config.packs.length} official packs; names are unique and every local reference resolves`);
}

if (!checkOnly) sync();
check();
