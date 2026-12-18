import os
import shutil
import subprocess
import sys

import bpy


def main():
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(args) != 1:
        raise RuntimeError("Usage: blender --background scene.blend --python render-blender-video.py -- output.mp4")

    output_path = os.path.abspath(args[0])
    output_dir = os.path.dirname(output_path)
    os.makedirs(output_dir, exist_ok=True)

    scene = bpy.context.scene
    if scene.frame_end < scene.frame_start:
        raise RuntimeError("Blender scene has an invalid frame range.")
    if scene.render.fps <= 0 or scene.render.fps_base <= 0:
        raise RuntimeError("Blender scene has an invalid frame rate.")

    if scene.render.engine == "CYCLES":
        scene.cycles.device = "CPU"

    resolution_percentage = int(os.environ.get("BLENDER_RESOLUTION_PERCENTAGE", "100"))
    if resolution_percentage not in (25, 50, 75, 100):
        raise RuntimeError("BLENDER_RESOLUTION_PERCENTAGE must be 25, 50, 75, or 100.")

    scene.render.resolution_percentage = resolution_percentage
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"

    frame_dir = output_path + ".frames"
    if os.path.isdir(frame_dir):
        shutil.rmtree(frame_dir)
    os.makedirs(frame_dir, exist_ok=True)
    scene.render.filepath = os.path.join(frame_dir, "frame_")

    fps = scene.render.fps / scene.render.fps_base
    frame_count = scene.frame_end - scene.frame_start + 1

    print("BLENDER_ENGINE:", scene.render.engine)
    print("BLENDER_DEVICE:", scene.cycles.device if scene.render.engine == "CYCLES" else "ENGINE_DEFAULT")
    print("BLENDER_FPS:", fps)
    print("BLENDER_RESOLUTION:", scene.render.resolution_x, "x", scene.render.resolution_y)
    print("BLENDER_FRAME_RANGE:", scene.frame_start, scene.frame_end)
    print("BLENDER_FRAME_COUNT:", frame_count)
    print("BLENDER_FRAME_DIRECTORY:", frame_dir)

    bpy.ops.render.render(animation=True)

    first_frame = os.path.join(frame_dir, "frame_{:04d}.png".format(scene.frame_start))
    last_frame = os.path.join(frame_dir, "frame_{:04d}.png".format(scene.frame_end))
    if not os.path.isfile(first_frame) or os.path.getsize(first_frame) == 0:
        raise RuntimeError("Blender did not produce the first expected PNG frame.")
    if not os.path.isfile(last_frame) or os.path.getsize(last_frame) == 0:
        raise RuntimeError("Blender did not produce the last expected PNG frame.")

    ffmpeg_command = [
        "ffmpeg", "-hide_banner", "-y",
        "-framerate", "{:.8f}".format(fps),
        "-start_number", str(scene.frame_start),
        "-i", os.path.join(frame_dir, "frame_%04d.png"),
        "-frames:v", str(frame_count),
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-crf", "18",
        "-preset", "medium",
        "-movflags", "+faststart",
        output_path,
    ]
    print("ENCODING_MP4_WITH_FFMPEG")
    subprocess.run(ffmpeg_command, check=True)

    if not os.path.isfile(output_path) or os.path.getsize(output_path) == 0:
        raise RuntimeError("FFmpeg did not produce a non-empty MP4: " + output_path)

    shutil.rmtree(frame_dir)
    print("BLENDER_RENDER_SUCCESS")
    print("BLENDER_OUTPUT:", output_path)


if __name__ == "__main__":
    main()
