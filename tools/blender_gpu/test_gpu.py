import os

import bpy


bpy.ops.wm.read_factory_settings(use_empty=True)

# CUDA is the production default. CPU mode exists for deterministic CI smoke tests
# on standard GitHub-hosted runners, which do not provide a CUDA GPU.
backend = os.environ.get("BLENDER_DEVICE", "CUDA").strip().upper()
if backend not in {"CUDA", "CPU"}:
    raise ValueError("BLENDER_DEVICE must be CUDA or CPU")

prefs = bpy.context.preferences.addons["cycles"].preferences
gpu_devices = []

if backend == "CUDA":
    prefs.compute_device_type = "CUDA"
    prefs.get_devices()
    for device in prefs.devices:
        print("DEVICE:", device.name, device.type)
        if device.type == "CUDA":
            device.use = True
            gpu_devices.append(device)
        else:
            device.use = False

    if not gpu_devices:
        raise RuntimeError("CUDA GPU not detected by Blender")
else:
    for device in prefs.devices:
        device.use = False
    print("DEVICE: CPU render selected for CI smoke test")

bpy.ops.mesh.primitive_cube_add(size=2)
bpy.ops.mesh.primitive_plane_add(size=5, location=(0, 0, -1))

bpy.ops.object.camera_add(location=(4, -6, 4))
camera = bpy.context.object
camera.rotation_euler = (-camera.location).to_track_quat("-Z", "Y").to_euler()
bpy.context.scene.camera = camera

bpy.ops.object.light_add(type="AREA", location=(2, -3, 5))
bpy.context.object.data.energy = 500

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = backend
scene.cycles.samples = 8
scene.cycles.use_denoising = False

scene.render.resolution_x = 128
scene.render.resolution_y = 128
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"

output_path = os.environ.get("BLENDER_OUTPUT", "/content/blender_gpu_test.png")
os.makedirs(os.path.dirname(os.path.abspath(output_path)), exist_ok=True)
scene.render.filepath = output_path

print("RENDER_BACKEND:", backend)
print("STARTING GPU RENDER" if backend == "CUDA" else "STARTING CPU CI RENDER")
bpy.ops.render.render(write_still=True)

if not os.path.isfile(output_path) or os.path.getsize(output_path) == 0:
    raise RuntimeError("Render did not produce a non-empty PNG: " + output_path)

print("RENDER COMPLETED")
print("RENDER SUCCESS")
print("OUTPUT:", output_path)
