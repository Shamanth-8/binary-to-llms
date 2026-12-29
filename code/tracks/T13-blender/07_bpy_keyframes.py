"""Track 13, file 07 (Blender): animate a cube with keyframes.

The cube jumps, spins and grows over 2 seconds (48 frames at 24 fps).
Run headless and save: blender -b -P 07_bpy_keyframes.py -- /tmp/anim.blend
"""
import math
import sys
import bpy

for obj in list(bpy.data.objects):
    bpy.data.objects.remove(obj, do_unlink=True)

scene = bpy.context.scene
scene.render.fps = 24
scene.frame_start, scene.frame_end = 1, 48

bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0.5))
cube = bpy.context.active_object

# Pick how Blender fills the gaps between keys: 'BEZIER' (ease in and out,
# the default), 'LINEAR' (constant speed) or 'CONSTANT' (jumps, no in-between).
prefs = bpy.context.preferences.edit
old = prefs.keyframe_new_interpolation_type
prefs.keyframe_new_interpolation_type = 'BEZIER'

# (frame, height, spin in degrees, size)
keys = [(1, 0.5, 0, 1.0), (12, 3.0, 90, 1.2), (24, 0.5, 180, 1.0),
        (36, 2.0, 270, 1.5), (48, 0.5, 360, 1.0)]
for frame, z, spin, size in keys:
    cube.location.z = z
    cube.rotation_euler.z = math.radians(spin)
    cube.scale = (size, size, size)
    for path in ("location", "rotation_euler", "scale"):
        cube.keyframe_insert(data_path=path, frame=frame)

prefs.keyframe_new_interpolation_type = old    # leave the user's setting as it was

bpy.ops.object.light_add(type='SUN', location=(3, -3, 8))
bpy.ops.object.camera_add(location=(8, -8, 4), rotation=(math.radians(80), 0, math.radians(45)))
scene.camera = bpy.context.active_object

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
if argv:
    bpy.ops.wm.save_as_mainfile(filepath=argv[0])
print("animation keyed on frames", [k[0] for k in keys])
