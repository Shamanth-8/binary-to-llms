"""Track 13, file 06 (Blender): a rainbow spiral of spheres.

Run headless: blender -b -P 06_bpy_spiral.py
"""
import colorsys
import math
import bpy

for obj in list(bpy.data.objects):
    bpy.data.objects.remove(obj, do_unlink=True)

COUNT, TURNS, HEIGHT = 60, 3, 6.0
for i in range(COUNT):
    t = i / (COUNT - 1)                      # 0 -> 1 along the spiral
    angle = t * TURNS * 2 * math.pi
    radius = 1 + 3 * t                       # widens as it climbs
    loc = (radius * math.cos(angle), radius * math.sin(angle), t * HEIGHT)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.15 + 0.25 * t, location=loc,
                                         segments=24, ring_count=12)
    sphere = bpy.context.active_object
    bpy.ops.object.shade_smooth()            # average normals: no faceted look
    mat = bpy.data.materials.new(f"Spiral_{i}")
    mat.use_nodes = True                 # see file 05: harmless warning in Blender 5
    r, g, b = colorsys.hsv_to_rgb(t, 0.8, 1.0)
    mat.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (r, g, b, 1)
    sphere.data.materials.append(mat)

print("spiral built with", COUNT, "spheres")
