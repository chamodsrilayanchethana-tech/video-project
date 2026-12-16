import {createHash} from "node:crypto";
import {mkdir, readFile, writeFile} from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const manifestPath = path.join(root, ".agents/skills/realistic-3d-environments/assets/asset-manifest.example.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const api = "https://api.polyhaven.com";
const userAgent = "MakeExplainVideoPipeline/1.0 (asset-downloader)";
const maxBytes = Number(process.env.MAX_ASSET_BYTES ?? 160 * 1024 * 1024);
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

const readModelDocument = (bytes, sourceUrl) => {
  const pathname = new URL(sourceUrl).pathname.toLowerCase();
  if (pathname.endsWith(".gltf")) return JSON.parse(bytes.toString("utf8"));
  if (!pathname.endsWith(".glb")) throw new Error(`Unsupported model format: ${sourceUrl}`);
  if (bytes.length < 20 || bytes.readUInt32LE(0) !== 0x46546c67) {
    throw new Error("Invalid GLB header.");
  }
  const version = bytes.readUInt32LE(4);
  const declaredLength = bytes.readUInt32LE(8);
  if (version !== 2 || declaredLength !== bytes.length) {
    throw new Error("Unsupported or truncated GLB file.");
  }
  let offset = 12;
  while (offset + 8 <= bytes.length) {
    const chunkLength = bytes.readUInt32LE(offset);
    const chunkType = bytes.readUInt32LE(offset + 4);
    const start = offset + 8;
    const end = start + chunkLength;
    if (end > bytes.length) throw new Error("GLB chunk exceeds file bounds.");
    if (chunkType === 0x4e4f534a) {
      return JSON.parse(bytes.subarray(start, end).toString("utf8").replace(/[\u0000\s]+$/u, ""));
    }
    offset = end;
  }
  throw new Error("GLB JSON chunk was not found.");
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
    const format = (asset.format ?? "gltf").toLowerCase();
    return candidates.filter((file) => {
      const filename = path.basename(new URL(file.url).pathname).toLowerCase();
      const formatFolder = file.trail.some((part) => part.toLowerCase() === format);
      return formatFolder && (filename.endsWith(`_${resolution}.gltf`) || filename.endsWith(`_${resolution}.glb`));
    });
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

const download = async (asset, file, relativePath) => {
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
  const safeRelative = relativePath ?? name;
  if (path.isAbsolute(safeRelative) || safeRelative.split(/[\\/]/).includes("..")) {
    throw new Error(`Unsafe model dependency path for ${asset.id}: ${safeRelative}`);
  }
  const target = path.resolve(directory, safeRelative);
  if (!target.startsWith(directory + path.sep)) throw new Error(`Model dependency escaped asset directory: ${safeRelative}`);
  await mkdir(path.dirname(target), {recursive: true});
  await writeFile(target, bytes);
  return {path: path.relative(root, target).replaceAll(path.sep, "/"), bytes: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex"), sourceUrl: file.url};
};

const downloadModel = async (asset, modelFile, candidates) => {
  const response = await fetch(modelFile.url, {headers: {"User-Agent": userAgent}});
  if (!response.ok) throw new Error(`Model manifest download failed (${response.status}): ${modelFile.url}`);
  const modelBytes = Buffer.from(await response.arrayBuffer());
  if (modelBytes.length > maxBytes) throw new Error(`Model file exceeds size budget: ${asset.id}`);
  const modelDocument = readModelDocument(modelBytes, modelFile.url);
  const dependencies = [
    ...(modelDocument.buffers ?? []).map((entry) => entry.uri),
    ...(modelDocument.images ?? []).map((entry) => entry.uri),
  ].filter((uri) => typeof uri === "string" && !uri.startsWith("data:"));
  const modelName = path.basename(new URL(modelFile.url).pathname);
  const results = [await download(asset, modelFile, modelName)];
  for (const uri of dependencies) {
    const dependencyName = path.basename(uri);
    const match = candidates.find((candidate) =>
      path.basename(new URL(candidate.url).pathname) === dependencyName,
    );
    // Poly Haven's API file tree can omit sidecar .bin/.jpg entries even
    // though the GLTF references them. Resolve relative to the selected GLTF.
    const resolvedUrl = new URL(uri, modelFile.url);
    if (resolvedUrl.protocol !== "https:" || resolvedUrl.hostname !== "dl.polyhaven.org") {
      throw new Error(`Refusing unexpected GLTF dependency host for ${asset.id}: ${resolvedUrl.href}`);
    }
    const dependencyFile = match ?? {url: resolvedUrl.href};
    results.push(await download(asset, dependencyFile, uri));
  }
  return results;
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
  if (asset.assetType === "model") {
    const allCandidates = findFiles(fileTree);
    for (const file of files) downloaded.push(...await downloadModel(asset, file, allCandidates));
  } else {
    for (const file of files) downloaded.push(await download(asset, file));
  }
  credits.assets = credits.assets.filter((item) => item.id !== asset.id);
  credits.assets.push({
    id: asset.id,
    name: info.name ?? asset.id,
    source: "Poly Haven",
    sourceAssetId: asset.sourceAssetId,
    sourceUrl: asset.sourceUrl,
    author: info.authors ?? null,
    license: asset.license,
    assetType: asset.assetType,
    format: asset.format ?? null,
    tags: asset.tags ?? [],
    resolution: asset.resolution,
    downloaded,
  });
  console.log(`Downloaded ${asset.id}: ${downloaded.length} file(s)`);
}
await writeFile(creditsPath, JSON.stringify(credits, null, 2) + "\n");
console.log(`Wrote ${path.relative(root, creditsPath)}`);
