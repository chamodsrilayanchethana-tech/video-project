
import bpy

bpy.ops.wm.read_factory_settings(use_empty=True)

prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "CUDA"
prefs.get_devices()

gpu_devices = []
for device in prefs.devices:
    print("DEVICE:", device.name, device.type)
    if device.type == "CUDA":
        device.use = True
        gpu_devices.append(device)
    else:
        device.use = False

if not gpu_devices:
    raise RuntimeError("CUDA GPU not detected by Blender")

bpy.ops.mesh.primitive_cube_add(size=2)
bpy.ops.mesh.primitive_plane_add(size=5, location=(0, 0, -1))

bpy.ops.object.camera_add(location=(4, -6, 4))
camera = bpy.context.object
camera.rotation_euler = (-camera.location).to_track_quat('-Z', 'Y').to_euler()
bpy.context.scene.camera = camera

bpy.ops.object.light_add(type='AREA', location=(2, -3, 5))
bpy.context.object.data.energy = 500

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "GPU"
scene.cycles.samples = 8
scene.cycles.use_denoising = False

scene.render.resolution_x = 128
scene.render.resolution_y = 128
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.filepath = "/content/blender_gpu_test.png"

print("STARTING GPU RENDER")
bpy.ops.render.render(write_still=True)
print("RENDER COMPLETED")
