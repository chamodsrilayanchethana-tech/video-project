import os
import sys

import bpy
from mathutils import Vector


def main():
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(args) != 1:
        raise RuntimeError("Usage: blender --background --python create-blender-smoke-scene.py -- output.blend")

    output_path = os.path.abspath(args[0])
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)

    bpy.ops.mesh.primitive_cube_add(size=2, location=(0, 0, 0))
    cube = bpy.context.object
    cube.name = "SmokeTestCube"
    material = bpy.data.materials.new("SmokeTestMaterial")
    material.diffuse_color = (0.12, 0.42, 0.78, 1)
    cube.data.materials.append(material)

    bpy.ops.mesh.primitive_plane_add(size=6, location=(0, 0, -1.05))
    bpy.ops.object.camera_add(location=(4, -6, 4))
    camera = bpy.context.object
    camera.rotation_euler = (Vector((0, 0, 0)) - camera.location).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = camera

    bpy.ops.object.light_add(type="AREA", location=(2, -3, 5))
    bpy.context.object.data.energy = 500

    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 1
    scene.render.resolution_x = 320
    scene.render.resolution_y = 180
    scene.render.resolution_percentage = 100
    scene.render.fps = 24
    scene.render.fps_base = 1
    scene.frame_start = 1
    scene.frame_end = 24

    bpy.ops.wm.save_as_mainfile(filepath=output_path)
    print("BLENDER_SMOKE_SCENE_CREATED:", output_path)


if __name__ == "__main__":
    main()
