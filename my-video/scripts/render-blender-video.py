import os
import sys

import bpy


def main():
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(args) != 1:
        raise RuntimeError("Usage: blender --background scene.blend --python render-blender-video.py -- output.mp4")

    output_path = os.path.abspath(args[0])
    os.makedirs(os.path.dirname(output_path), exist_ok=True)

    scene = bpy.context.scene
    if scene.frame_end <= scene.frame_start:
        raise RuntimeError("Blender scene has an invalid frame range.")
    if scene.render.fps <= 0:
        raise RuntimeError("Blender scene has an invalid frame rate.")

    if scene.render.engine == "CYCLES":
        scene.cycles.device = "CPU"

    resolution_percentage = int(os.environ.get("BLENDER_RESOLUTION_PERCENTAGE", "100"))
    if resolution_percentage not in (25, 50, 75, 100):
        raise RuntimeError("BLENDER_RESOLUTION_PERCENTAGE must be 25, 50, 75, or 100.")

    scene.render.resolution_percentage = resolution_percentage
    scene.render.image_settings.file_format = "FFMPEG"
    scene.render.ffmpeg.format = "MPEG4"
    scene.render.ffmpeg.codec = "H264"
    scene.render.ffmpeg.constant_rate_factor = "HIGH"
    scene.render.ffmpeg.ffmpeg_preset = "GOOD"
    scene.render.filepath = output_path

    print("BLENDER_ENGINE:", scene.render.engine)
    print("BLENDER_DEVICE:", scene.cycles.device if scene.render.engine == "CYCLES" else "ENGINE_DEFAULT")
    print("BLENDER_FPS:", scene.render.fps / scene.render.fps_base)
    print("BLENDER_RESOLUTION:", scene.render.resolution_x, "x", scene.render.resolution_y)
    print("BLENDER_FRAME_RANGE:", scene.frame_start, scene.frame_end)
    print("BLENDER_OUTPUT:", output_path)

    bpy.ops.render.render(animation=True)

    if not os.path.isfile(output_path) or os.path.getsize(output_path) == 0:
        raise RuntimeError("Blender did not produce a non-empty MP4: " + output_path)

    print("BLENDER_RENDER_SUCCESS")


if __name__ == "__main__":
    main()
