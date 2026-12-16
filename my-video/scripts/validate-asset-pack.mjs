import {createHash} from "node:crypto";
import {readFile, stat} from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const manifestPath = path.join(root, ".agents/skills/realistic-3d-environments/assets/asset-manifest.example.json");
const creditsPath = path.join(root, "public/assets/ASSET_CREDITS.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const credits = JSON.parse(await readFile(creditsPath, "utf8"));
if (!credits.poweredBy?.includes("Poly Haven")) throw new Error("Missing required Poly Haven credit.");
if (!Array.isArray(credits.assets)) throw new Error("Credits manifest has no assets array.");

const downloadedById = new Map(credits.assets.map((asset) => [asset.id, asset]));
const missing = manifest.assets.filter((asset) => !downloadedById.has(asset.id));
if (missing.length) throw new Error(`Manifest assets were not downloaded: ${missing.map((asset) => asset.id).join(", ")}`);

let verifiedFiles = 0;
let verifiedModels = 0;
for (const expected of manifest.assets) {
  const asset = downloadedById.get(expected.id);
  if (asset.license !== expected.license || asset.license !== "CC0-1.0" ||
      asset.sourceUrl !== expected.sourceUrl || asset.sourceAssetId !== expected.sourceAssetId) {
    throw new Error(`License/source mismatch for ${expected.id}`);
  }
  if (asset.assetType !== expected.assetType) throw new Error(`Asset type mismatch for ${expected.id}`);
  if (!Array.isArray(asset.downloaded) || asset.downloaded.length === 0) {
    throw new Error(`No files recorded for asset: ${asset.id}`);
  }
  for (const file of asset.downloaded) {
    const absolute = path.resolve(root, file.path);
    if (!absolute.startsWith(root + path.sep)) throw new Error(`Asset path escapes project: ${file.path}`);
    const bytes = await readFile(absolute);
    const digest = createHash("sha256").update(bytes).digest("hex");
    if (digest !== file.sha256) throw new Error(`SHA-256 mismatch: ${file.path}`);
    if (bytes.length !== file.bytes) throw new Error(`Byte-size mismatch: ${file.path}`);
    verifiedFiles++;
    if (file.path.endsWith(".gltf")) {
      const doc = JSON.parse(bytes.toString("utf8"));
      const refs = [
        ...(doc.buffers ?? []).map((item) => item.uri),
        ...(doc.images ?? []).map((item) => item.uri),
      ].filter((uri) => typeof uri === "string" && !uri.startsWith("data:"));
      for (const uri of refs) {
        if (/^(?:[a-z]+:|\/)/i.test(uri) || uri.split(/[\\\\/]/).includes("..")) {
          throw new Error(`Unsafe GLTF dependency: ${uri}`);
        }
        const dependency = path.resolve(path.dirname(absolute), decodeURIComponent(uri));
        if (!dependency.startsWith(path.dirname(absolute) + path.sep)) {
          throw new Error(`GLTF dependency escaped model directory: ${uri}`);
        }
        await stat(dependency);
      }
      verifiedModels++;
    } else if (file.path.endsWith(".glb")) {
      const bytes = await readFile(absolute);
      if (bytes.length < 20 || bytes.readUInt32LE(0) !== 0x46546c67 ||
          bytes.readUInt32LE(4) !== 2 || bytes.readUInt32LE(8) !== bytes.length) {
        throw new Error(`Invalid GLB file: ${file.path}`);
      }
      verifiedModels++;
    }
  }
}
const expectedModels = manifest.assets.filter((asset) => asset.assetType === "model").length;
if (verifiedModels < expectedModels) {
  throw new Error(`Expected at least ${expectedModels} verified 3D models, found ${verifiedModels}.`);
}
console.log(`Verified all ${manifest.assets.length} licensed manifest assets, ${verifiedFiles} files, and ${verifiedModels} 3D model files with checksums and dependencies.`);
