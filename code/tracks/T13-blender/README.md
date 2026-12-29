# Track 13 code: 3D graphics, animation and Blender

Code for [Track 13: 3D graphics, animation and Blender](../../../content/books/tracks/T13-3d-graphics-animation-and-blender.md).

The first four files need only Python 3 and NumPy. Files 05 to 09 are Blender scripts and need Blender (free from the Blender website; any recent version, tested against 5.0.1). The shaders need any OpenGL 3.3 program.

| File | What it shows | How to run |
|---|---|---|
| `01_vectors_matrices_quaternions.py` | Dot and cross products, 4x4 transforms, why order matters, quaternion rotation and slerp | `python3 01_vectors_matrices_quaternions.py` |
| `02_software_rasterizer.py` | The GPU pipeline in NumPy: MVP matrices, perspective divide, edge functions, back-face culling, z-buffer, flat shading | `python3 02_software_rasterizer.py cube.ppm` |
| `03_ray_tracer.py` | Ray-sphere and ray-plane hits, Lambert and Blinn-Phong shading, a shadow ray, gamma, PPM output | `python3 03_ray_tracer.py sphere.ppm` |
| `04_two_bone_ik.py` | Forward kinematics and exact two-bone inverse kinematics | `python3 04_two_bone_ik.py` |
| `05_bpy_grid_of_cubes.py` | Builds a 5 x 5 grid of cubes with Principled BSDF materials, a floor, a sun and an aimed camera | `blender -b -P 05_bpy_grid_of_cubes.py -- /tmp/grid.blend` |
| `06_bpy_spiral.py` | A rainbow spiral of 60 smooth-shaded spheres | `blender -b -P 06_bpy_spiral.py` (or open in Blender's Scripting tab and press Run) |
| `07_bpy_keyframes.py` | A cube that jumps, spins and grows over 48 keyframed frames with Bezier interpolation | `blender -b -P 07_bpy_keyframes.py -- /tmp/anim.blend` |
| `08_bpy_batch_render.py` | Command-line rendering with Cycles: samples, denoising, resolution, still or animation | `blender -b /tmp/grid.blend -P 08_bpy_batch_render.py -- /tmp/grid_ 64` (add `anim` as a third argument for every frame) |
| `09_bpy_export_for_engines.py` | Applies transforms and exports `.glb`, `.fbx`, `.obj` and `.usdc` | `blender -b /tmp/grid.blend -P 09_bpy_export_for_engines.py -- /tmp/export/grid` |
| `shaders/lambert.vert`, `shaders/lambert.frag` | A minimal GLSL vertex and fragment shader pair with Lambert lighting | Load in any OpenGL 3.3 core program or GLSL playground |
| `check_bpy_scripts.py` | Checks files 05 to 09 without Blender | `python3 check_bpy_scripts.py` |

The `.ppm` images are written where you run the scripts. Open them with GIMP, most image viewers, or convert with `python3 -c "from PIL import Image; Image.open('sphere.ppm').save('sphere.png')"` if you have Pillow.

## What was tested

**Run here (Python 3.13, NumPy 2.5):**

- `01`: all printed values checked by hand; asserts that the quaternion rotation equals the matrix rotation and that slerp at 0.5 gives exactly 45 degrees. Passed.
- `02`: output `triangles drawn=6 of 12, covered pixels=11741`. The image was opened and shows a cube with three correctly shaded faces. A separate check confirmed all 12 triangles have outward-facing normals.
- `03`: output `wrote sphere.ppm: 320x240, sphere pixels=6732, floor pixels=35034, centre pixel RGB=(174, 88, 88)`, in under 0.1 seconds. Header is `P6 320 240 255`. The image was opened and shows a red shiny sphere with a highlight, a checkered floor, a sky gradient and the sphere's shadow.
- `04`: the hand lands exactly on the reachable targets (4, 1), (0, 3.5) and (-2, -2) (asserted to within 1e-9); the unreachable target (10, 0) gives a straight arm reaching (5, 0).

**Blender scripts:** the Blender application is **not installed** here. Two checks were done instead:

1. `check_bpy_scripts.py` compiled each script (syntax check) and ran it against a fake `bpy` built with `unittest.mock`. All five passed. This catches Python mistakes only, not wrong Blender names. (Under the fake, script 05 prints "0 cubes" because the fake scene is empty; that is expected.)
2. For a real test, Blender's official `bpy` module (version 5.0.1, installed with pip into a temporary Python 3.11 environment outside this folder) ran every script:
   - `05` built 25 cubes and saved a `.blend`;
   - `06` built 60 spheres;
   - `07` saved an animation; reopening it gave height 3.0 and spin 90 degrees at frame 12, and an eased in-between height of 1.58 at frame 6;
   - `08` rendered the grid scene with Cycles at 1280 x 720, 16 samples, in about 8 seconds on CPU; the image was checked by eye;
   - `09` wrote `grid.glb`, `grid.fbx`, `grid.obj` (plus `grid.mtl`) and `grid.usdc`.
   The only message was a deprecation warning that `Material.use_nodes` will be removed in Blender 6.0 (in Blender 5 materials always use nodes; the line is still needed for Blender 2.8 to 4.x).

**Not tested:** the GLSL shaders were not compiled, because there is no GPU or GLSL compiler here. Rendering with Eevee and on a GPU was not tried. Importing the exported files into Godot or Unity was not tried here.
