import {spawnSync} from "node:child_process";
import {stat, writeFile} from "node:fs/promises";
import path from "node:path";
import {pathToFileURL} from "node:url";

export function parseFrameRate(value) {
  if (typeof value !== "string" || !value.trim()) return 0;
  const parts = value.split("/");
  const numerator = Number(parts[0]);
  const denominator = parts.length === 2 ? Number(parts[1]) : 1;
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator <= 0) return 0;
  const rate = numerator / denominator;
  return Number.isFinite(rate) && rate > 0 ? rate : 0;
}

export function validateProbe(probe, fileSize, {requireAudio = false} = {}) {
  if (!Number.isFinite(fileSize) || fileSize <= 0) throw new Error("Render file is missing or empty.");
  const duration = Number(probe?.format?.duration);
  if (!Number.isFinite(duration) || duration <= 0) throw new Error("MP4 duration must be greater than zero.");

  const streams = Array.isArray(probe?.streams) ? probe.streams : [];
  const video = streams.find((stream) => stream.codec_type === "video");
  if (!video) throw new Error("MP4 has no video stream.");
  const width = Number(video.width);
  const height = Number(video.height);
  if (!Number.isInteger(width) || width <= 0 || !Number.isInteger(height) || height <= 0) {
    throw new Error("Video stream has invalid dimensions.");
  }
  const fps = parseFrameRate(video.avg_frame_rate) || parseFrameRate(video.r_frame_rate);
  if (!fps) throw new Error("Video stream has no valid frame rate.");

  const audioStreams = streams.filter((stream) => stream.codec_type === "audio");
  if (requireAudio && audioStreams.length === 0) throw new Error("Audio was required but no audio stream was found.");

  return {
    fileSizeBytes: fileSize,
    durationSeconds: Number(duration.toFixed(3)),
    video: {
      codec: video.codec_name ?? "unknown",
      width,
      height,
      frameRate: Number(fps.toFixed(3)),
      pixelFormat: video.pix_fmt ?? null,
    },
    audio: audioStreams.map((stream) => ({
      codec: stream.codec_name ?? "unknown",
      sampleRate: stream.sample_rate ? Number(stream.sample_rate) : null,
      channels: stream.channels ?? null,
    })),
  };
}

async function main() {
  const args = process.argv.slice(2);
  const input = args.find((arg) => !arg.startsWith("--"));
  if (!input) throw new Error("Usage: node scripts/validate-render.mjs <video.mp4> [--require-audio] [--report=path]");

  const requireAudio = args.includes("--require-audio");
  const reportArg = args.find((arg) => arg.startsWith("--report="));
  const reportPath = reportArg ? reportArg.slice("--report=".length) : null;
  const absolutePath = path.resolve(process.cwd(), input);
  const fileInfo = await stat(absolutePath);
  const result = spawnSync("ffprobe", [
    "-v", "error",
    "-show_entries", "format=duration:stream=codec_type,codec_name,width,height,avg_frame_rate,r_frame_rate,pix_fmt,sample_rate,channels",
    "-of", "json",
    absolutePath,
  ], {encoding: "utf8"});

  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(result.stderr || "ffprobe failed.");
  const probe = JSON.parse(result.stdout);
  const report = {
    file: path.relative(process.cwd(), absolutePath),
    ...validateProbe(probe, fileInfo.size, {requireAudio}),
  };
  const json = JSON.stringify(report, null, 2);
  if (reportPath) await writeFile(path.resolve(process.cwd(), reportPath), json + "\n", "utf8");
  process.stdout.write(json + "\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
}
