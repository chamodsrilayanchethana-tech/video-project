import test from "node:test";
import assert from "node:assert/strict";
import {parseFrameRate, validateProbe} from "./validate-render.mjs";

const validProbe = {
  format: {duration: "15.000"},
  streams: [
    {codec_type: "video", codec_name: "h264", width: 1280, height: 720, avg_frame_rate: "30/1", r_frame_rate: "30/1", pix_fmt: "yuv420p"},
    {codec_type: "audio", codec_name: "aac", sample_rate: "48000", channels: 2},
  ],
};

test("parses rational frame rates", () => {
  assert.equal(parseFrameRate("30000/1001"), 30000 / 1001);
  assert.equal(parseFrameRate("0/0"), 0);
  assert.equal(parseFrameRate(""), 0);
});

test("accepts a non-empty H.264 MP4 with video and audio metadata", () => {
  const result = validateProbe(validProbe, 4096, {requireAudio: true});
  assert.equal(result.video.codec, "h264");
  assert.equal(result.video.width, 1280);
  assert.equal(result.video.height, 720);
  assert.equal(result.durationSeconds, 15);
  assert.equal(result.audio.length, 1);
});

test("rejects an empty output", () => {
  assert.throws(() => validateProbe(validProbe, 0), /missing or empty/);
});

test("rejects a file without a video stream", () => {
  assert.throws(() => validateProbe({format: {duration: "2"}, streams: []}, 100), /no video stream/);
});

test("rejects invalid duration and dimensions", () => {
  assert.throws(() => validateProbe({...validProbe, format: {duration: "0"}}, 100), /duration/);
  const broken = structuredClone(validProbe);
  broken.streams[0].width = 0;
  assert.throws(() => validateProbe(broken, 100), /dimensions/);
});

test("enforces audio only when requested", () => {
  const silent = {...validProbe, streams: [validProbe.streams[0]]};
  assert.equal(validateProbe(silent, 100).audio.length, 0);
  assert.throws(() => validateProbe(silent, 100, {requireAudio: true}), /Audio was required/);
});
