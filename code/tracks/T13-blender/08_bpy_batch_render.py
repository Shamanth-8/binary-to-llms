"""Track 13, file 08 (Blender): render without opening the window.

Usage (any scene file, or none for the default scene):
  blender -b scene.blend -P 08_bpy_batch_render.py -- /tmp/out/frame_ 64
  blender -b scene.blend -P 08_bpy_batch_render.py -- /tmp/out/frame_ 64 anim
-b = background (no UI), -P = run this Python file, args after "--" are ours.
"""
import sys
import bpy

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
out_path = argv[0] if len(argv) > 0 else "/tmp/render_"
samples = int(argv[1]) if len(argv) > 1 else 64
animation = len(argv) > 2 and argv[2] == "anim"

scene = bpy.context.scene
scene.render.engine = 'CYCLES'               # the path tracer
scene.cycles.device = 'CPU'                  # 'GPU' after enabling CUDA/OptiX in Preferences
scene.cycles.samples = samples               # rays per pixel: more = less noise, slower
scene.cycles.use_denoising = True            # AI denoiser cleans up the leftover noise
scene.render.resolution_x, scene.render.resolution_y = 1280, 720
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.filepath = out_path

if animation:
    bpy.ops.render.render(animation=True)    # writes out_path0001.png, 0002, ...
else:
    bpy.ops.render.render(write_still=True)  # writes one image
print("rendered to", out_path, "with", samples, "samples")
