# Track T13: 3D graphics, animation and Blender

**For:** anyone who wants to make 3D art, animation, VFX or game assets, or to know how triangles become pictures · **Before this:** [Lesson 6: C++ from scratch](../main-path/06-cpp-from-scratch.md), [Track 4: Game development](T04-game-development.md), [Track 12: GPU programming and CUDA](T12-gpu-programming-and-cuda.md) · **Time:** about 45 minutes to read, 8 to 12 weeks for the roadmap

## What you'll be able to build

- The 3D maths behind every engine (vectors, 4x4 matrices, quaternions), checked in NumPy
- A **software rasterizer** that draws a shaded cube the way a GPU does
- A **ray tracer** that renders a sphere with a shadow to an image file
- Blender Python scripts that build a scene by code, animate it, render it from the command line and export it for Godot or Unity

All code is in [code/tracks/T13-blender/](../../../code/tracks/T13-blender/README.md). The NumPy programs were run here and their images checked. The Blender app is not installed here, so the Blender scripts were syntax-checked and then run with Blender's official Python module (`bpy` 5.0.1 from pip). The GLSL shaders could not be compiled here.

---

## 1. How this field got here

| Year | Milestone | Why it matters |
|---|---|---|
| 1963 | **Sketchpad** (Ivan Sutherland, MIT) | Drawing on screen with a light pen: the start of interactive graphics |
| 1970s | **University of Utah** | Gouraud shading (1971), Ed Catmull's texture mapping and z-buffer (1974), Phong shading (1975) |
| 1975 | **The Utah teapot** | Martin Newell typed in a real teapot's curves. It became the "hello world" object of 3D |
| 1980 | **Whitted ray tracing** | Turner Whitted traced rays recursively for reflections, refraction and shadows. Beautiful but slow |
| 1986 | **Pixar**, **the rendering equation** | Pixar spun out of Lucasfilm. James Kajiya wrote the equation for bouncing light that path tracers solve |
| 1988 | **RenderMan** | Pixar's film renderer; it later moved to path tracing |
| 1992, 1995 | **OpenGL**, **DirectX** | Silicon Graphics' open graphics standard, then Microsoft's Windows game API (Direct3D followed in 1996) |
| 1995 | **Toy Story** | The first fully computer-animated feature film, by Pixar |
| 1990s | **3ds Max, Maya** | 3ds Max (1996, from 3D Studio) for games and architecture; Maya (1998) the film animation standard. Both now Autodesk |
| 1994 to 1998 | **Blender is born** | Ton Roosendaal built it as the in-house tool of NeoGeo, his Dutch animation studio; released as a free download in 1998 |
| 2002 | **Blender goes open source** | Its company went bust. The **"Free Blender" campaign** raised 100,000 euros from users to buy the code, released under the GNU GPL by the new Blender Foundation |
| 2011 | **Cycles** | Blender's physically based path tracer |
| 2018 | **Real-time ray tracing** | NVIDIA RTX and DirectX Raytracing reach games |
| 2019 | **Blender 2.8** | New interface and **Eevee**, a real-time renderer; Geometry Nodes followed in 2021 |
| 2019 | **Virtual production** | The Mandalorian was filmed in front of LED walls showing Unreal Engine scenes that move with the camera |
| 2025 | **Flow** | A Latvian film made in Blender and rendered in Eevee wins the Oscar for best animated feature |

Rendering split into two families: **offline** renderers (RenderMan, Cycles, Arnold) spend minutes per frame on physically correct light, for film; **real-time** engines (Unreal, Unity, Godot, Eevee) finish a frame in about 16 milliseconds, for games. The two keep converging.

## 2. How AI is changing it

- **AI denoising** is already everywhere: a network trained on noisy and clean pairs cleans up a path tracer's speckled low-sample image. Cycles ships Intel's **Open Image Denoise (OIDN)** (any CPU) and NVIDIA's **OptiX** (RTX GPUs). Games do it in real time, plus AI upscaling.
- **Text-to-3D and image-to-3D.** DreamFusion (Google, 2022) used a 2D image diffusion model to judge views of a 3D object until it looked right from every side. Newer tools give a textured mesh in minutes; fine for props, but the topology is messy, so artists clean it up.
- **Capturing reality.** NeRFs (2020) and **3D Gaussian splatting** (2023) rebuild a scene from photos or video.
- **AI texturing.** Seamless textures or whole PBR material sets from a prompt.
- **Motion capture from video.** Pose-estimation networks find a person's joints in ordinary video, giving rough character animation without a mocap suit.
- **What stays human:** taste, composition, lighting, clean topology, good rigs. AI tools work best for someone who knows the basics below.

## 3. The tools today

Start with **Blender**: free, and it does everything. Studios also use **Maya** (animation), **Houdini** (procedural VFX), **ZBrush** (sculpting), **Substance Painter** (texturing) and the engines **Unreal, Unity and Godot** ([Track 4](T04-game-development.md)). The concepts carry over.

## 4. The 3D maths you actually need

**Vectors.** Three numbers `(x, y, z)`: a **point** (a place) or a **direction** (an arrow).

- **Dot product** `a · b = ax*bx + ay*by + az*bz`. For unit vectors it is the cosine of the angle between them: 1 same way, 0 at 90 degrees, negative facing away. Lighting is mostly dot products.
- **Cross product** `a × b` is perpendicular to both. It tells you which way a triangle faces.

**Matrices.** Move, rotate and scale are stored as one 4x4 matrix. Moving (translation) is impossible with a 3x3 matrix, so we add a fourth coordinate `w` (**homogeneous coordinates**). Points get `w = 1`; directions get `w = 0`, so moves don't affect them (an arrow pointing north still points north after you walk). **Order matters:** `T @ R @ S` scales, then rotates, then moves (read right to left).

**Coordinate spaces.** A vertex goes from **object** space through the **model** matrix to **world** space, the **view** matrix to **camera** space, the **projection** matrix to **clip** space, is divided by `w` into **NDC** (a cube from -1 to 1), then mapped to **screen** pixels. Engines combine the three matrices into one **MVP**.

**Quaternions, by intuition.** Three angles (Euler angles) are easy to read but suffer **gimbal lock**: at some poses two axes line up and you lose a direction of turning, and blending between poses wobbles. A **quaternion** stores a rotation as four numbers from an axis and angle: `w = cos(angle/2)`, `(x, y, z) = axis * sin(angle/2)`. No need to picture 4D: they have no gimbal lock, combine by multiplying, and blend smoothly with **slerp**. Hamilton invented them in 1843; Ken Shoemake brought them to animation in 1985.

From `01_vectors_matrices_quaternions.py`:

```python
model = translate(5, 0, 0) @ rotate_z(90) @ scale(2)
print(model @ np.array([1, 0, 0, 1]))   # point -> [5 2 0 1]: scaled, turned, moved
print(model @ np.array([1, 0, 0, 0]))   # direction -> [0 2 0 0]: not moved

q = quat_axis_angle([0, 0, 1], 90)
print(quat_rotate(q, [1, 0, 0]))        # [0 1 0], same as the matrix
```

**Tested:** the file asserts that quaternion and matrix agree and that slerp halfway gives exactly 45 degrees. Both passed.

## 5. Meshes: what a 3D model really is

A **mesh** is just lists of numbers: **vertices** (points), **edges** (lines between two vertices) and **faces** (polygons). GPUs draw only triangles, so four-sided faces (quads, which artists prefer) are split at export. Each face or vertex has a **normal**, a unit vector saying which way the surface faces; averaging normals across neighbours is **smooth shading**. Listing a triangle's corners counter-clockwise from the front (**winding order**) lets the renderer skip back faces (**back-face culling**). **UVs** are 2D coordinates per vertex saying which point of a flat texture image lands there; **UV unwrapping** is like cutting a box along its edges and flattening it.

A complete square in the plain-text **OBJ** format:

```
v 0 0 0
v 1 0 0
v 1 1 0
v 0 1 0
vt 0 0
vt 1 0
vt 1 1
vt 0 1
f 1/1 2/2 3/3
f 1/1 3/3 4/4
```

`v` lines are positions, `vt` UVs, and each `f` a triangle of vertex/UV indices counted from 1. **Topology** is how faces flow; clean quad loops deform well when a character moves.

## 6. Modelling

- **Box modelling:** start from a cube and extrude, inset, bevel and add edge loops. Props, buildings, game assets.
- **Subdivision surfaces:** a low-poly cage that the computer smooths by splitting faces. Products, characters.
- **Sculpting:** push millions of tiny polygons like clay, then **retopologise** (draw a clean low-poly mesh over it) and **bake** the detail into a **normal map** image so a light game model looks detailed.
- **Procedural:** Geometry Nodes or Houdini describe shapes as rules. Change a number and everything updates.

Blender's **modifiers** (Mirror, Array, Bevel, Boolean) are non-destructive until applied.

## 7. Materials and PBR

**Physically based rendering (PBR)** uses parameters with physical meaning, so a material looks right under any light. Disney published its "principled" model in 2012; Blender's main shader is called **Principled BSDF** (a BSDF describes how light scatters off a surface).

| Input | Meaning |
|---|---|
| **Base Color** | Surface colour (for metals, the colour of reflections) |
| **Metallic** | 0 for plastic, wood, skin; 1 for metal. Rarely in between |
| **Roughness** | 0 is a mirror, 1 is chalk: how blurry reflections are |
| **Normal** | A normal map fakes small bumps without extra geometry |

Each input takes a value or a texture. Rule one is **energy conservation**: no surface reflects more light than it gets.

## 8. Lighting

Lights are point, sun, spot and area (soft shadows). Try **three-point lighting** (key, fill, rim) first, or an **HDRI** (a 360 degree photo) for real-world light. **Global illumination** adds light bounced off walls, which is what makes renders look real. Renderers compute in linear light and a view transform (Blender's **AgX** since 4.0) maps it to your screen; that is why our programs raise colours to the power `1/2.2` (**gamma correction**) before saving.

## 9. Rendering: rasterization vs ray and path tracing

| | **Rasterization** | **Ray / path tracing** |
|---|---|---|
| Question | "Which pixels does each triangle cover?" | "What does a ray through each pixel hit?" |
| Hidden surfaces | Depth buffer (z-buffer) keeps the nearest | First hit along the ray |
| Shadows, reflections | Tricks: shadow maps, screen-space reflections | Natural: fire another ray |
| Speed | Very fast; what GPUs are built for | Slower; many rays per pixel plus denoising |
| Used by | Games, Eevee, viewports | Film, Cycles, RenderMan, RTX effects |

**Path tracing** bounces each ray randomly by the material, many samples per pixel, and averages: a Monte Carlo solution of the rendering equation, noisy until enough samples (or a denoiser) arrive. In Blender, **Eevee** rasterizes and **Cycles** path traces.

## 10. Build along: a software rasterizer

`02_software_rasterizer.py` draws a rotated cube (8 vertices, 12 triangles) with no graphics library. The **vertex stage** multiplies every corner by `proj @ view @ model`, divides by `w` (so far things shrink) and maps NDC to pixels.

The **fragment stage** tests each pixel in a triangle's bounding box with three **edge functions**, which are the **barycentric weights** (how close the pixel is to each corner). All three at least 0 means inside. The same weights blend the corners' depths, and the **depth test** keeps the nearest:

```python
w0 = ((x2 - x1) * (gy - y1) - (y2 - y1) * (gx - x1)) / area
w1 = ((x0 - x2) * (gy - y2) - (y0 - y2) * (gx - x2)) / area
w2 = 1 - w0 - w1
inside = (w0 >= 0) & (w1 >= 0) & (w2 >= 0)
z = w0 * sz[i] + w1 * sz[j] + w2 * sz[k]
win = inside & (z < region)               # the depth test
```

**Tested:** it draws 6 of 12 triangles (the 3 visible faces), covers 11,741 pixels, and the image shows a correctly shaded cube; all 12 normals were checked to point outward.

## 11. Build along: a ray tracer that renders a sphere

`03_ray_tracer.py` fires one ray per pixel. A point on a ray is `o + t*d`; it lies on the sphere when its distance to the centre equals the radius. Squaring gives a quadratic in `t`, and a negative discriminant means a miss:

```python
def hit_sphere(o, d):
    """Solve |o + t d - c|^2 = r^2 for t (a quadratic). Return t or inf."""
    oc = o - CENTER
    b = np.sum(d * oc, axis=-1)
    c = np.sum(oc * oc, axis=-1) - RADIUS ** 2
    disc = b * b - c                          # d is unit length, so a = 1
    t = -b - np.sqrt(np.maximum(disc, 0))
    return np.where((disc > 0) & (t > 1e-4), t, np.inf)

N = normalize(P - CENTER)                     # sphere normal
diffuse = np.clip(np.sum(N * LIGHT_DIR, axis=-1), 0, 1)[:, None]    # Lambert
half = normalize(LIGHT_DIR - dirs[m])         # halfway between light and eye
spec = np.clip(np.sum(N * half, axis=-1), 0, 1)[:, None] ** 64     # Blinn-Phong
img[m] = base * (0.1 + diffuse) + spec

shadow_t = hit_sphere(P, np.broadcast_to(LIGHT_DIR, P.shape))      # shadow ray
lit = np.where(np.isfinite(shadow_t), 0.3, 1.0)[:, None]
```

Floor points fire a **shadow ray** towards the light; if it hits the sphere, the point is darkened. The output is **PPM**, the simplest image format: a header `P6 320 240 255` then raw RGB bytes (GIMP opens it).

**Tested here:** `python3 03_ray_tracer.py sphere.ppm` runs in under 0.1 seconds (all 76,800 rays at once), reports 6,732 sphere pixels and 35,034 floor pixels, writes a correct header, and the image shows a shiny red sphere with a highlight, a checkered floor, a sky gradient and a shadow. Add reflection rays and you have Whitted's renderer; add random bounces and many samples and you have a path tracer.

## 12. The GPU pipeline and shaders

A GPU runs that rasterizer in hardware ([Track 12](T12-gpu-programming-and-cuda.md)). You program two stages as **shaders**: the **vertex shader** (once per vertex, outputs a clip-space position) and, after fixed hardware rasterizes, the **fragment shader** (once per covered pixel, outputs a colour). A pair in **GLSL**, OpenGL's shading language (`shaders/`):

```glsl
#version 330 core                         // lambert.vert: once per VERTEX
layout(location = 0) in vec3 aPosition;   // from the mesh
layout(location = 1) in vec3 aNormal;
uniform mat4 uModel;                      // same for the whole draw call
uniform mat4 uViewProj;
out vec3 vNormal;                         // interpolated across the triangle
void main() {
    vNormal = mat3(uModel) * aNormal;
    gl_Position = uViewProj * uModel * vec4(aPosition, 1.0);
}
```

```glsl
#version 330 core                         // lambert.frag: once per PIXEL
in vec3 vNormal;
uniform vec3 uLightDir;                   // towards the light, normalised
uniform vec3 uColor;
out vec4 fragColor;
void main() {
    float diffuse = max(dot(normalize(vNormal), uLightDir), 0.0);   // Lambert
    fragColor = vec4(uColor * (0.1 + 0.9 * diffuse), 1.0);
}
```

`in` comes from the previous stage, `uniform` is set once per draw by your engine code, `out` goes onward; `vNormal` arrives blended by barycentric weights, like `z` in our rasterizer. HLSL, Metal, WGSL, Godot shaders and Blender's shader nodes share this shape. **Not tested:** no GPU or GLSL compiler here; try them in a Godot shader or an online GLSL playground.

## 13. Rigging and animation

**Keyframes and interpolation.** Set a value at a few frames and the computer fills the frames between. The **interpolation** decides how: **constant** (jumps), **linear** (steady, robotic) or **Bezier** (eases in and out; Blender's default). Each animated value is a curve in Blender's **Graph Editor**. Film runs at 24 frames per second.

**Armatures.** A **rig** is a hierarchy of **bones**; move the upper arm and the forearm follows. Each vertex has **weights** for how much each bone pulls it (**skinning**), so elbows bend instead of tearing. Riggers add **controls** and **shape keys** (stored face shapes).

**FK vs IK.** **Forward kinematics**: rotate each joint, the hand lands somewhere. **Inverse kinematics**: place the hand or foot, the computer finds the angles, which keeps feet planted. For two bones the law of cosines gives the exact answer (`04_two_bone_ik.py`):

```python
d = math.hypot(tx, ty)                        # shoulder to target
cos_elbow = (d*d - L1*L1 - L2*L2) / (2 * L1 * L2)
elbow = math.acos(max(-1.0, min(1.0, cos_elbow)))
shoulder = math.atan2(ty, tx) - math.atan2(L2 * math.sin(elbow), L1 + L2 * math.cos(elbow))
```

**Tested:** for targets (4, 1), (0, 3.5) and (-2, -2) the angles fed back through FK land exactly on target; an unreachable (10, 0) stretches the arm straight. Disney's twelve **principles of animation** (squash and stretch, timing and the rest) matter more than any software.

## 14. Simulation

Blender can let physics animate: **rigid bodies**, **cloth and soft bodies**, **fluids** (Mantaflow: liquid, smoke, fire on a voxel grid), **particles and hair**, and **simulation nodes**. Results are **cached** per frame so playback doesn't redo the maths (integrating forces over small time steps, as in a game physics engine).

## 15. Build along: Blender's Python API (bpy)

Every Blender button calls Python (hover to see its name), and the **Scripting** workspace has a console and editor. You use `bpy.data` (everything in the file), `bpy.context` (what is active) and `bpy.ops` (operators, same as menu items). Uses: repetitive jobs, procedural art, pipeline tools and labelled ML training images.

**A grid of cubes with materials** (`05_bpy_grid_of_cubes.py`, main part):

```python
def make_material(name, rgb, roughness=0.5, metallic=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True     # needed up to Blender 4.x; 5.0 always uses nodes and only warns
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*rgb, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    return mat

N, GAP = 5, 2.5
for ix in range(N):
    for iy in range(N):
        x, y = (ix - (N - 1) / 2) * GAP, (iy - (N - 1) / 2) * GAP
        height = 0.5 + 0.4 * ((ix + iy) % 3)
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, height / 2))
        cube = bpy.context.active_object
        cube.scale.z = height
        cube.data.materials.append(make_material(f"Mat_{ix}_{iy}",
            (ix / (N - 1), 0.3, 1 - ix / (N - 1)),
            roughness=iy / (N - 1), metallic=1.0 if iy == 0 else 0.0))
```

Colour changes along x, roughness along y, the front row is metal. The full file first empties the scene, then adds a floor, a sun and a camera aimed with `to_track_quat` (a quaternion turned into Euler angles).

**A spiral** (`06_bpy_spiral.py`) places 60 rainbow-coloured spheres with `cos` and `sin` as radius and height grow.

**Keyframes** (`07_bpy_keyframes.py`) make a cube jump, spin and grow over 48 frames:

```python
prefs.keyframe_new_interpolation_type = 'BEZIER'   # or 'LINEAR', 'CONSTANT'
keys = [(1, 0.5, 0, 1.0), (12, 3.0, 90, 1.2), (24, 0.5, 180, 1.0),
        (36, 2.0, 270, 1.5), (48, 0.5, 360, 1.0)]  # frame, height, spin, size
for frame, z, spin, size in keys:
    cube.location.z = z
    cube.rotation_euler.z = math.radians(spin)
    cube.scale = (size, size, size)
    for path in ("location", "rotation_euler", "scale"):
        cube.keyframe_insert(data_path=path, frame=frame)
```

**Batch rendering** (`08_bpy_batch_render.py`) sets Cycles, samples, denoising, resolution and output path, then renders a still or the whole animation. `-b` runs Blender without a window, `-P` runs a Python file, and arguments after `--` go to your script:

```bash
blender -b -P 05_bpy_grid_of_cubes.py -- /tmp/grid.blend         # build and save
blender -b /tmp/grid.blend -P 08_bpy_batch_render.py -- /tmp/grid_ 64
blender -b /tmp/anim.blend -P 08_bpy_batch_render.py -- /tmp/f_ 32 anim
```

**What was tested.** `check_bpy_scripts.py` compiles each script and runs it on a fake `bpy`. Then the real `bpy` 5.0.1 module ran them all: 25 cubes and 60 spheres built; the animation gave height 3.0 and spin 90 degrees at frame 12 and an eased 1.58 at frame 6; Cycles rendered the grid at 1280 by 720 in about 8 seconds; the export wrote all four formats below. The only message was a `use_nodes` deprecation warning.

## 16. Export formats and getting assets into Godot or Unity

| Format | Origin | Use it for |
|---|---|---|
| **OBJ** | Wavefront, 1980s | Static meshes anywhere; plain text, no animation |
| **FBX** | Kaydara, now Autodesk | Rigged, animated characters for Unity and Unreal; closed format |
| **glTF / GLB** | Khronos, 2.0 in 2017 | **Godot** and the web; open, compact, PBR built in, "the JPEG of 3D" |
| **USD** | Pixar, open-sourced 2016 | Film pipelines: whole scenes in layers that teams edit together |

`09_bpy_export_for_engines.py` applies rotation and scale, then calls:

```python
bpy.ops.export_scene.gltf(filepath=base + ".glb", export_format='GLB')
bpy.ops.export_scene.fbx(filepath=base + ".fbx", apply_unit_scale=True)
bpy.ops.wm.obj_export(filepath=base + ".obj")
bpy.ops.wm.usd_export(filepath=base + ".usdc")
```

**Before exporting:** apply scale and rotation (`Ctrl+A`) and set the pivot origin. Blender is **Z-up**, Godot and Unity **Y-up**; exporters convert.

**Into Godot:** copy the `.glb` into the project folder; Godot imports it as a scene you can drag into a level. **Into Unity:** drag the `.fbx` into the Assets panel, pick the rig type (Humanoid for people) and split animations into clips.

## 17. Roadmap

| Weeks | Focus | Done when you can |
|---|---|---|
| 1 to 2 | Box modelling, modifiers | Model a chair and a room |
| 3 to 4 | UVs, PBR, lighting, rendering | Light the room for day and night |
| 5 | Sculpting, retopology, baking | Make a sculpted rock game-ready |
| 6 to 7 | Rigging, IK, animation | A bouncing ball, then a walk cycle |
| 8 to 9 | Simulation, Geometry Nodes, bpy | Build and render a scene by script |
| 10 to 12 | Portfolio piece in an engine | An animation and a game-ready asset |

## 18. Jobs in India

India has a large animation, VFX and games industry serving domestic and international work. Role types:

- **3D generalist**: models, textures, lights and renders; small studios and ads.
- **Technical artist**: bridges art and code: shaders, Python tools for Blender or Maya, engine performance. Your coding is an edge.
- **VFX roles**: compositor, lighting artist, FX and simulation artist, matchmove, roto and paint, look development, pipeline TD.
- **Game artist**: environment, character and prop artist, plus rigger and animator.
- **Nearby engineering**: graphics programmer, rendering engineer, AR and VR developer.

Show a reel under two minutes with breakdowns, and for technical roles a GitHub with a bpy tool and a shader.

---

## Build along

Sections 4, 10, 11, 13 and 15 are the build-alongs: run `01` to `04` with `python3 <file>`, the `05` to `09` bpy scripts with `blender -b -P <file> -- <args>`, and `check_bpy_scripts.py` to check them without Blender. The code README lists every file and test result.

## Key terms

- **Homogeneous coordinates, MVP, NDC, gimbal lock, quaternion, slerp**
- **Normal, winding order, UV, topology, normal map, PBR, roughness**
- **Rasterization, z-buffer, barycentric weights, path tracing, denoising**
- **Vertex / fragment shader, GLSL, uniform**
- **Keyframe, interpolation, armature, skinning, FK, IK**
- **OBJ, FBX, glTF, USD, Eevee, Cycles, bpy**

## Check yourself

1. Why do 3D programs use 4x4 matrices for 3D points, and why does a direction get `w = 0`?
2. What is gimbal lock, and why do animators' tools use quaternions?
3. Describe rasterization and path tracing in one sentence each. Which does Eevee use, and which Cycles?
4. Which format would you use for an animated character going to Godot, and what do you apply in Blender first?

## Try this next

1. **Add a mirror.** Give `03_ray_tracer.py` a second sphere and a reflection ray `r = d - 2 (d · n) n`, mixing in half of what it sees. That is Whitted's 1980 idea.
2. **Smooth the cube.** In `02_software_rasterizer.py`, give each vertex a colour and blend them with the barycentric weights (Gouraud shading).
3. **Render a dataset.** Write a bpy script that randomises an object, camera and lights and renders 50 labelled images: synthetic training data for a vision model.

## Go deeper (MTech / PhD level)

- **Physically Based Rendering: From Theory to Implementation**, Matt Pharr, Wenzel Jakob and Greg Humphreys (free at https://pbr-book.org/): a full path tracer explained line by line.
- **Real-Time Rendering**, Tomas Akenine-Moller, Eric Haines, Naty Hoffman and others: how games render, from shadow maps to PBR.
- **Fundamentals of Computer Graphics**, Steve Marschner and Peter Shirley: the standard textbook on transforms, rasterization and ray tracing.
- **The Rendering Equation**, James Kajiya (SIGGRAPH 1986): the equation every path tracer solves.
- **Animating Rotation with Quaternion Curves**, Ken Shoemake (SIGGRAPH 1985): quaternions and slerp for animation.
- **3D Gaussian Splatting for Real-Time Radiance Field Rendering**, Bernhard Kerbl and others (SIGGRAPH 2023): the method behind today's photo-to-3D tools.

**Back to:** [README](../../reference/contents.md)
