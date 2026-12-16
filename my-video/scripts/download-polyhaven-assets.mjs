import {createHash} from "node:crypto";
import {mkdir, readFile, writeFile} from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const manifestPath = path.join(root, ".agents/skills/realistic-3d-environments/assets/asset-manifest.example.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const api = "https://api.polyhaven.com";
const userAgent = "MakeExplainVideoPipeline/1.0 (asset-downloader)";
const maxBytes = Number(process.env.MAX_ASSET_BYTES ?? 80 * 1024 * 1024);
const selected = process.argv.slice(2);
const assets = manifest.assets.filter((asset) => selected.length === 0 || selected.includes(asset.id));

if (assets.length === 0) {
  throw new Error("No manifest assets matched the requested IDs.");
}

const requestJson = async (url) => {
  const response = await fetch(url, {headers: {"User-Agent": userAgent}});
  if (!response.ok) throw new Error(`Poly Haven API ${response.status}: ${url}`);
  return response.json();
};

const findFiles = (node, trail = []) => {
  if (!node || typeof node !== "object") return [];
  if (typeof node.url === "string") return [{...node, trail}];
  return Object.entries(node).flatMap(([key, value]) => findFiles(value, [...trail, key]));
};

const chooseFiles = (asset, fileTree) => {
  const candidates = findFiles(fileTree);
  const resolution = asset.resolution ?? "2k";
  const matching = candidates.filter((file) => file.trail.includes(resolution));
  const preferred = matching.filter((file) => {
    const trail = file.trail.join("/").toLowerCase();
    if (asset.assetType === "texture") {
      return ["diff", "diffuse", "nor_gl", "rough", "ao", "disp"].some((map) => trail.includes(map));
    }
    return trail.includes("gltf") || trail.includes("blend");
  });
  return preferred.length ? preferred : matching;
};

const download = async (asset, file) => {
  if (!file.url.startsWith("https://dl.polyhaven.org/")) {
    throw new Error(`Refusing unexpected download host for ${asset.id}: ${file.url}`);
  }
  if (file.size && file.size > maxBytes) {
    throw new Error(`Asset file exceeds MAX_ASSET_BYTES (${file.size} bytes): ${asset.id}`);
  }
  const response = await fetch(file.url, {headers: {"User-Agent": userAgent}});
  if (!response.ok) throw new Error(`Download failed (${response.status}): ${file.url}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length > maxBytes) throw new Error(`Downloaded file exceeds size budget: ${asset.id}`);
  const name = path.basename(new URL(file.url).pathname);
  const directory = path.resolve(root, asset.localDirectory);
  await mkdir(directory, {recursive: true});
  const target = path.join(directory, name);
  await writeFile(target, bytes);
  return {path: path.relative(root, target).replaceAll(path.sep, "/"), bytes: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex"), sourceUrl: file.url};
};

const creditsPath = path.join(root, "public/assets/ASSET_CREDITS.json");
await mkdir(path.dirname(creditsPath), {recursive: true});
let credits = {poweredBy: ["Poly Haven"], assets: []};
try { credits = JSON.parse(await readFile(creditsPath, "utf8")); } catch {}

for (const asset of assets) {
  if (asset.license !== "CC0-1.0" || !asset.sourceUrl || !asset.sourceAssetId) {
    throw new Error(`Manifest license/source validation failed for ${asset.id}`);
  }
  const info = await requestJson(`${api}/info/${encodeURIComponent(asset.sourceAssetId)}`);
  const fileTree = await requestJson(`${api}/files/${encodeURIComponent(asset.sourceAssetId)}`);
  const files = chooseFiles(asset, fileTree);
  if (files.length === 0) throw new Error(`No ${asset.resolution} files found for ${asset.id}`);
  const downloaded = [];
  for (const file of files) downloaded.push(await download(asset, file));
  credits.assets = credits.assets.filter((item) => item.id !== asset.id);
  credits.assets.push({
    id: asset.id,
    name: info.name ?? asset.id,
    source: "Poly Haven",
    sourceAssetId: asset.sourceAssetId,
    sourceUrl: asset.sourceUrl,
    author: info.authors ?? null,
    license: asset.license,
    resolution: asset.resolution,
    downloaded,
  });
  console.log(`Downloaded ${asset.id}: ${downloaded.length} file(s)`);
}
await writeFile(creditsPath, JSON.stringify(credits, null, 2) + "\n");
console.log(`Wrote ${path.relative(root, creditsPath)}`);
