"""Track 13, file 05 (Blender): build a 5 x 5 grid of cubes with materials.

Run inside Blender:  Scripting tab > Open > Run Script
or headless:         blender -b -P 05_bpy_grid_of_cubes.py -- /tmp/grid.blend
"""
import sys
import bpy
from mathutils import Vector

# 1. Start from an empty scene (removes the default cube, camera and light).
for obj in list(bpy.data.objects):
    bpy.data.objects.remove(obj, do_unlink=True)

def make_material(name, rgb, roughness=0.5, metallic=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True     # needed up to Blender 4.x; 5.0 always uses nodes and only warns
    bsdf = mat.node_tree.nodes["Principled BSDF"]    # created with the material
    bsdf.inputs["Base Color"].default_value = (*rgb, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    return mat

# 2. The grid: colour changes along x, shininess changes along y.
N, GAP = 5, 2.5
for ix in range(N):
    for iy in range(N):
        x, y = (ix - (N - 1) / 2) * GAP, (iy - (N - 1) / 2) * GAP
        height = 0.5 + 0.4 * ((ix + iy) % 3)
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, height / 2))
        cube = bpy.context.active_object
        cube.name = f"Cube_{ix}_{iy}"
        cube.scale.z = height
        mat = make_material(f"Mat_{ix}_{iy}", (ix / (N - 1), 0.3, 1 - ix / (N - 1)),
                            roughness=iy / (N - 1), metallic=1.0 if iy == 0 else 0.0)
        cube.data.materials.append(mat)

# 3. A floor, a sun light and a camera aimed at the middle.
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, 0))
bpy.context.active_object.data.materials.append(make_material("Floor", (0.8, 0.8, 0.8)))
bpy.ops.object.light_add(type='SUN', location=(5, -5, 10))
bpy.context.active_object.data.energy = 3.0
bpy.ops.object.camera_add(location=(15, -15, 13))
cam = bpy.context.active_object
cam.data.lens = 35                                   # wider lens (mm)
direction = Vector((0, 0, 0)) - cam.location
cam.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()   # a quaternion!
bpy.context.scene.camera = cam

# 4. Optionally save the .blend file (path given after "--").
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
if argv:
    bpy.ops.wm.save_as_mainfile(filepath=argv[0])
print("grid built:", len([o for o in bpy.data.objects if o.name.startswith("Cube_")]), "cubes")
