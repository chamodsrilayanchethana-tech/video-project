import {createHash} from "node:crypto";
import {readFile, stat} from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const creditsPath = path.join(root, "public/assets/ASSET_CREDITS.json");
const credits = JSON.parse(await readFile(creditsPath, "utf8"));
if (!credits.poweredBy?.includes("Poly Haven")) throw new Error("Missing required Poly Haven credit.");
if (!Array.isArray(credits.assets) || credits.assets.length === 0) throw new Error("No downloaded assets in credits manifest.");

let verifiedFiles = 0;
let verifiedModels = 0;
for (const asset of credits.assets) {
  if (asset.license !== "CC0-1.0" || !asset.sourceUrl || !asset.sourceAssetId) {
    throw new Error(`Incomplete license/source record: ${asset.id}`);
  }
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
        const dependency = path.resolve(path.dirname(absolute), uri);
        if (!dependency.startsWith(path.resolve(path.dirname(absolute)) + path.sep) &&
            dependency !== path.resolve(path.dirname(absolute), uri)) {
          throw new Error(`Unsafe GLTF dependency: ${uri}`);
        }
        await stat(dependency);
      }
      verifiedModels++;
    }
  }
}
console.log(`Verified ${credits.assets.length} licensed asset records, ${verifiedFiles} files, and ${verifiedModels} GLTF models with all dependencies.`);
