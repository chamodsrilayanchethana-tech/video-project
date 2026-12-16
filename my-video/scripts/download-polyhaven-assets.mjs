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
  if (asset.assetType === "hdri") {
    const matches = candidates.filter((file) =>
      file.trail.includes(resolution) &&
      (file.url.toLowerCase().endsWith(".hdr") || file.url.toLowerCase().endsWith(".exr")),
    );
    const preferred = matches.find((file) => file.url.toLowerCase().endsWith(".hdr")) ?? matches[0];
    return preferred ? [preferred] : [];
  }
  if (asset.assetType === "model") {
    const matches = candidates.filter((file) => {
      const extension = path.extname(new URL(file.url).pathname).toLowerCase();
      const formatFolder = file.trail.some((part) => part.toLowerCase() === (asset.format ?? "gltf"));
      const resolutionMatch = file.trail.includes(resolution) || !file.trail.some((part) => /^\\d+k$/i.test(part));
      return formatFolder && resolutionMatch &&
        [".gltf", ".glb", ".bin", ".jpg", ".jpeg", ".png", ".webp"].includes(extension);
    });
    return matches;
  }
  const aliases = {
    diffuse: ["diff", "diffuse"],
    normal: ["nor_gl", "nor_dx", "normal"],
    nor_gl: ["nor_gl"],
    roughness: ["rough"],
    rough: ["rough"],
    ambientOcclusion: ["ao"],
    ao: ["ao"],
    displacement: ["disp", "height"],
    disp: ["disp", "height"],
  };
  const requested = asset.maps ?? [];
  const selected = [];
  for (const map of requested) {
    const tokens = aliases[map] ?? [map.toLowerCase()];
    const matches = candidates.filter((file) => {
      const filePath = [...file.trail, path.basename(file.url)].join("/").toLowerCase();
      return filePath.includes(resolution.toLowerCase()) &&
        tokens.some((token) => new RegExp(`(?:^|[_/])${token}(?:[_./]|$)`).test(filePath));
    });
    const preferred = matches.find((file) => file.url.toLowerCase().endsWith(".jpg")) ??
      matches.find((file) => file.url.toLowerCase().endsWith(".png")) ??
      matches.find((file) => file.url.toLowerCase().endsWith(".exr"));
    if (preferred) selected.push(preferred);
  }
  return [...new Map(selected.map((file) => [file.url, file])).values()];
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
  let relativeDirectory = [];
  if (asset.assetType === "model") {
    const formatIndex = file.trail.findIndex((part) => part.toLowerCase() === (asset.format ?? "gltf"));
    relativeDirectory = file.trail.slice(formatIndex + 1).filter((part) => part !== asset.resolution);
  }
  const targetDirectory = path.join(directory, ...relativeDirectory);
  await mkdir(targetDirectory, {recursive: true});
  const target = path.join(targetDirectory, name);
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
