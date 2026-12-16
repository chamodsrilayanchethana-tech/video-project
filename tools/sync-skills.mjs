#!/usr/bin/env node
// Mirrors the curated, Remotion-relevant skills listed in skills.sync.json.
// The upstream pack repositories remain the source of truth.
import {execFileSync} from "node:child_process";
import {cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync} from "node:fs";
import {tmpdir} from "node:os";
import path from "node:path";
import {fileURLToPath} from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = path.join(root, "skills");
const config = JSON.parse(readFileSync(path.join(root, "skills.sync.json"), "utf8"));
const checkOnly = process.argv.includes("--check");

function skillName(file) {
  const frontmatter = readFileSync(file, "utf8").match(/^---\n([\s\S]*?)\n---/);
  return frontmatter?.[1].match(/^name:\s*["']?([^"'\n]+?)["']?\s*$/m)?.[1];
}

function sync() {
  const localRoot = process.env.SYNC_LOCAL_ROOT;
  const temp = mkdtempSync(path.join(tmpdir(), "motion-skills-"));
  const clones = new Map();
  const getPack = (repo) => {
    if (clones.has(repo)) return clones.get(repo);
    let folder;
    if (localRoot) {
      folder = path.resolve(localRoot, repo.split("/")[1]);
    } else {
      folder = path.join(temp, repo.replace("/", "__"));
      execFileSync("git", ["clone", "--quiet", "--depth", "1", `https://github.com/${repo}.git`, folder], {stdio: "inherit"});
    }
    clones.set(repo, folder);
    return folder;
  };

  try {
    rmSync(skillsDir, {recursive: true, force: true});
    for (const {repo, skill} of config.skills) {
      const source = path.join(getPack(repo), "skills", skill);
      if (!existsSync(path.join(source, "SKILL.md"))) throw new Error(`${repo}: skills/${skill}/SKILL.md not found`);
      const destination = path.join(skillsDir, skill);
      cpSync(source, destination, {recursive: true});
      const sharedScripts = path.join(getPack(repo), "scripts");
      if (existsSync(sharedScripts)) {
        cpSync(sharedScripts, path.join(destination, "scripts"), {recursive: true, force: false, errorOnExist: false});
      }
      console.log(`synced ${repo} → skills/${skill}`);
    }
  } finally {
    rmSync(temp, {recursive: true, force: true});
  }
}

function check() {
  const errors = [];
  const seen = new Map();
  const actual = [];
  for (const folder of readdirSync(skillsDir)) {
    const directory = path.join(skillsDir, folder);
    if (!statSync(directory).isDirectory()) continue;
    actual.push(folder);
    const file = path.join(directory, "SKILL.md");
    if (!existsSync(file)) { errors.push(`skills/${folder}: missing SKILL.md`); continue; }
    const name = skillName(file);
    if (!name) errors.push(`skills/${folder}/SKILL.md: missing frontmatter name`);
    else if (name !== folder) errors.push(`skills/${folder}: frontmatter name is "${name}"`);
    if (name && seen.has(name)) errors.push(`duplicate skill name: ${name}`);
    if (name) seen.set(name, folder);
    const source = readFileSync(file, "utf8");
    for (const [, kind, target] of source.matchAll(/(?<![\w./-])(?:\.\/)?(scripts|references)\/([\w.-]+(?:\/[\w.-]+)*)/g)) {
      if (!existsSync(path.join(directory, kind, target))) errors.push(`skills/${folder}/SKILL.md: missing ${kind}/${target}`);
    }
  }
  const expected = config.skills.map((item) => item.skill).sort();
  actual.sort();
  if (actual.join() !== expected.join()) errors.push("skills/ does not match skills.sync.json");
  if (errors.length) {
    console.error(errors.map((error) => `✗ ${error}`).join("\n"));
    process.exit(1);
  }
  console.log(`✓ ${actual.length} synced skills; names are unique and local references resolve`);
}

if (!checkOnly) sync();
check();
