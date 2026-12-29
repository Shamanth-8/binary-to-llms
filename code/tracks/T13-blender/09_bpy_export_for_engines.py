"""Track 13, file 09 (Blender): export the open scene for game engines.

  blender -b scene.blend -P 09_bpy_export_for_engines.py -- /tmp/export/mymodel
writes mymodel.glb (Godot, web, Unity with a plug-in), mymodel.fbx (Unity, Unreal),
mymodel.obj (static meshes anywhere) and mymodel.usdc (film and USD pipelines).
"""
import os
import sys
import bpy

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
base = argv[0] if argv else "/tmp/export/scene"
os.makedirs(os.path.dirname(base) or ".", exist_ok=True)

# Apply rotation and scale first so engines see scale 1 and no hidden offsets.
bpy.ops.object.select_all(action='DESELECT')
meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
for obj in meshes:
    obj.select_set(True)
if meshes:
    bpy.context.view_layer.objects.active = meshes[0]
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)

bpy.ops.export_scene.gltf(filepath=base + ".glb", export_format='GLB')   # one binary file
bpy.ops.export_scene.fbx(filepath=base + ".fbx", apply_unit_scale=True)
bpy.ops.wm.obj_export(filepath=base + ".obj")          # Blender 3.2+ exporter
bpy.ops.wm.usd_export(filepath=base + ".usdc")
print("exported", [base + ext for ext in (".glb", ".fbx", ".obj", ".usdc")])
