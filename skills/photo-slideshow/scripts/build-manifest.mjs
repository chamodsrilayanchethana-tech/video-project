#!/usr/bin/env node
// Build a deterministic photo manifest for the photo-slideshow skill.
// Uses Node.js built-ins for JPEG, PNG and WebP; HEIC requires optional sharp.
import {readdir, readFile} from "node:fs/promises";
import {basename, extname, join, resolve} from "node:path";

const inputDir = process.argv[2];
if (!inputDir || inputDir === "--help" || inputDir === "-h") {
  process.stderr.write("Usage: node scripts/build-manifest.mjs <photo-folder>\n");
  process.exit(inputDir ? 0 : 2);
}

const directory = resolve(inputDir);
const supported = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic"]);
const naturalCompare = (a, b) => a.localeCompare(b, undefined, {numeric: true, sensitivity: "base"});

function readExifDate(buffer) {
  if (buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 4 < buffer.length) {
    if (buffer[offset] !== 0xff) break;
    const marker = buffer[offset + 1];
    offset += 2;
    if (marker === 0xd9 || marker === 0xda) break;
    const length = buffer.readUInt16BE(offset);
    if (length < 2 || offset + length > buffer.length) break;
    const start = offset + 2;
    if (marker === 0xe1 && buffer.toString("ascii", start, start + 6) === "Exif\0\0") {
      const tiff = start + 6;
      const little = buffer.toString("ascii", tiff, tiff + 2) === "II";
      const u16 = (p) => little ? buffer.readUInt16LE(p) : buffer.readUInt16BE(p);
      const u32 = (p) => little ? buffer.readUInt32LE(p) : buffer.readUInt32BE(p);
      const firstIfd = tiff + u32(tiff + 4);
      const readTag = (ifd, wanted) => {
        if (ifd < tiff || ifd + 2 > buffer.length) return null;
        const count = u16(ifd);
        for (let i = 0; i < count; i++) {
          const entry = ifd + 2 + i * 12;
          if (entry + 12 > buffer.length) break;
          if (u16(entry) !== wanted) continue;
          const type = u16(entry + 2);
          const amount = u32(entry + 4);
          if (type !== 2 || amount < 1 || amount > 128) return null;
          const valueAt = amount <= 4 ? entry + 8 : tiff + u32(entry + 8);
          return buffer.toString("ascii", valueAt, valueAt + amount).replace(/\0.*$/, "").trim();
        }
        return null;
      };
      const exifPointer = (() => {
        const count = u16(firstIfd);
        for (let i = 0; i < count; i++) {
          const entry = firstIfd + 2 + i * 12;
          if (entry + 12 > buffer.length) break;
          if (u16(entry) === 0x8769) return tiff + u32(entry + 8);
        }
        return null;
      })();
      const raw = (exifPointer && readTag(exifPointer, 0x9003)) || readTag(firstIfd, 0x0132);
      const match = raw?.match(/^(\d{4}):(\d{2}):(\d{2})[ T](\d{2}):(\d{2}):(\d{2})$/);
      if (match) {
        const [, y, m, d, hh, mm, ss] = match;
        return new Date(Date.UTC(+y, +m - 1, +d, +hh, +mm, +ss)).toISOString();
      }
      return null;
    }
    offset += length;
  }
  return null;
}

function jpegDimensions(buffer) {
  if (buffer[0] !== 0xff || buffer[1] !== 0xd8) return {};
  let offset = 2;
  while (offset + 4 < buffer.length) {
    if (buffer[offset] !== 0xff) break;
    const marker = buffer[offset + 1];
    offset += 2;
    if (marker === 0xd9 || marker === 0xda) break;
    const length = buffer.readUInt16BE(offset);
    if (length < 2 || offset + length > buffer.length) break;
    if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
      return {height: buffer.readUInt16BE(offset + 3), width: buffer.readUInt16BE(offset + 5)};
    }
    offset += length;
  }
  return {};
}

function imageDimensions(buffer, extension) {
  if (extension === ".png" && buffer.toString("ascii", 1, 4) === "PNG") {
    return {width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20)};
  }
  if (extension === ".jpg" || extension === ".jpeg") return jpegDimensions(buffer);
  if (extension === ".webp" && buffer.toString("ascii", 8, 12) === "WEBP") {
    const kind = buffer.toString("ascii", 12, 16);
    if (kind === "VP8X" && buffer.length >= 30) {
      return {width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3)};
    }
    if (kind === "VP8 " && buffer.length >= 30) {
      return {width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff};
    }
    if (kind === "VP8L" && buffer.length >= 25) {
      const b1 = buffer[21], b2 = buffer[22], b3 = buffer[23], b4 = buffer[24];
      return {
        width: 1 + (((b2 & 0x3f) << 8) | b1),
        height: 1 + (((b4 & 0x0f) << 10) | (b3 << 2) | ((b2 & 0xc0) >> 6)),
      };
    }
  }
  return {};
}

const entries = (await readdir(directory, {withFileTypes: true}))
  .filter((entry) => entry.isFile() && supported.has(extname(entry.name).toLowerCase()))
  .map((entry) => entry.name)
  .sort(naturalCompare);

if (entries.length === 0) throw new Error("No supported photos found in " + directory + " (JPG, PNG, WebP or HEIC).");

const photos = [];
for (const filename of entries) {
  const filePath = join(directory, filename);
  const extension = extname(filename).toLowerCase();
  const buffer = await readFile(filePath);
  let dimensions = imageDimensions(buffer, extension);
  const date = extension === ".jpg" || extension === ".jpeg" ? readExifDate(buffer) : null;

  if (extension === ".heic" || !dimensions.width || !dimensions.height) {
    try {
      const sharpModule = await import("sharp");
      const sharp = sharpModule.default ?? sharpModule;
      const metadata = await sharp(filePath).metadata();
      dimensions = {width: metadata.width, height: metadata.height};
    } catch {
      if (extension === ".heic") {
        throw new Error("Cannot read HEIC metadata for " + filename + ". Install sharp in the project with: npm install sharp");
      }
    }
  }

  const caption = basename(filename, extension).replace(/^[\d\-_ ]+/, "").trim() || null;
  photos.push({src: filePath, width: dimensions.width ?? null, height: dimensions.height ?? null, caption, date});
}

photos.sort((a, b) => {
  if (a.date && b.date) return a.date.localeCompare(b.date);
  if (a.date) return -1;
  if (b.date) return 1;
  return naturalCompare(basename(a.src), basename(b.src));
});

process.stdout.write(JSON.stringify({photos}, null, 2) + "\n");
