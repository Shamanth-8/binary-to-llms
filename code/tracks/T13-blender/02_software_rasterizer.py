"""Track 13, file 02: a software rasterizer, the way a GPU draws.

A cube made of 12 triangles goes through the real pipeline:
model -> world -> view (camera) -> clip (perspective) -> screen,
then each triangle is filled pixel by pixel with a depth (z) buffer.
Run: python3 02_software_rasterizer.py [out.ppm]
"""
import math
import sys
import numpy as np

W, H = 320, 240
OUT = sys.argv[1] if len(sys.argv) > 1 else "cube.ppm"

# --- The mesh: 8 vertices, 12 triangles (2 per face), counter-clockwise ---
V = np.array([[x, y, z] for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)], float)
F = np.array([[0, 1, 3], [0, 3, 2], [4, 6, 7], [4, 7, 5],   # -x, +x
              [0, 4, 5], [0, 5, 1], [2, 3, 7], [2, 7, 6],   # -y, +y
              [0, 2, 6], [0, 6, 4], [1, 5, 7], [1, 7, 3]])  # -z, +z
COLOURS = np.repeat(np.array([[.9, .3, .3], [.3, .9, .3], [.3, .3, .9],
                              [.9, .9, .3], [.9, .3, .9], [.3, .9, .9]]), 2, axis=0)

def rot_y(deg):
    t = math.radians(deg); c, s = math.cos(t), math.sin(t)
    return np.array([[c, 0, s, 0], [0, 1, 0, 0], [-s, 0, c, 0], [0, 0, 0, 1]])

def rot_x(deg):
    t = math.radians(deg); c, s = math.cos(t), math.sin(t)
    return np.array([[1, 0, 0, 0], [0, c, -s, 0], [0, s, c, 0], [0, 0, 0, 1]])

def look_at(eye, target, up=(0, 1, 0)):
    eye, target, up = map(np.asarray, (eye, target, up))
    f = target - eye; f = f / np.linalg.norm(f)          # forward
    r = np.cross(f, up); r = r / np.linalg.norm(r)       # right
    u = np.cross(r, f)                                   # true up
    m = np.eye(4)
    m[0, :3], m[1, :3], m[2, :3] = r, u, -f
    m[:3, 3] = -m[:3, :3] @ eye
    return m

def perspective(fov_deg, aspect, near, far):
    f = 1 / math.tan(math.radians(fov_deg) / 2)
    return np.array([[f / aspect, 0, 0, 0], [0, f, 0, 0],
                     [0, 0, (far + near) / (near - far), 2 * far * near / (near - far)],
                     [0, 0, -1, 0]])

model = rot_y(35) @ rot_x(25)
view = look_at(eye=(0, 0, 5), target=(0, 0, 0))
proj = perspective(60, W / H, 0.1, 100)
mvp = proj @ view @ model                          # one matrix does it all

# --- Vertex stage: transform every vertex once ---
Vh = np.c_[V, np.ones(len(V))]                     # (8, 4) homogeneous
clip = Vh @ mvp.T
ndc = clip[:, :3] / clip[:, 3:4]                   # perspective divide
sx = (ndc[:, 0] + 1) * 0.5 * W                     # viewport transform
sy = (1 - ndc[:, 1]) * 0.5 * H
sz = ndc[:, 2]
world = (Vh @ model.T)[:, :3]

# --- Fragment stage: fill triangles with a depth buffer ---
img = np.full((H, W, 3), 0.1)
zbuf = np.full((H, W), np.inf)
light = np.array([0.4, 0.8, 0.6]); light /= np.linalg.norm(light)
drawn = 0
for (i, j, k), col in zip(F, COLOURS):
    n = np.cross(world[j] - world[i], world[k] - world[i]); n /= np.linalg.norm(n)
    x0, y0, x1, y1, x2, y2 = sx[i], sy[i], sx[j], sy[j], sx[k], sy[k]
    area = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0)
    if area >= 0:            # screen y points down, so front faces have area < 0
        continue             # back-face culling
    drawn += 1
    xmin, xmax = int(max(min(x0, x1, x2), 0)), int(min(max(x0, x1, x2) + 1, W))
    ymin, ymax = int(max(min(y0, y1, y2), 0)), int(min(max(y0, y1, y2) + 1, H))
    gx, gy = np.meshgrid(np.arange(xmin, xmax) + 0.5, np.arange(ymin, ymax) + 0.5)
    # Edge functions = barycentric weights. Inside if all have the same sign.
    w0 = ((x2 - x1) * (gy - y1) - (y2 - y1) * (gx - x1)) / area
    w1 = ((x0 - x2) * (gy - y2) - (y0 - y2) * (gx - x2)) / area
    w2 = 1 - w0 - w1
    inside = (w0 >= 0) & (w1 >= 0) & (w2 >= 0)
    z = w0 * sz[i] + w1 * sz[j] + w2 * sz[k]
    region = zbuf[ymin:ymax, xmin:xmax]
    win = inside & (z < region)                    # the depth test
    region[win] = z[win]
    shade = 0.15 + 0.85 * max(np.dot(n, light), 0)  # flat Lambert shading
    img[ymin:ymax, xmin:xmax][win] = col * shade

data = (np.clip(img, 0, 1) ** (1 / 2.2) * 255 + 0.5).astype(np.uint8)
with open(OUT, "wb") as fh:
    fh.write(f"P6 {W} {H} 255\n".encode())
    fh.write(data.tobytes())
print(f"wrote {OUT}: triangles drawn={drawn} of {len(F)}, "
      f"covered pixels={int(np.isfinite(zbuf).sum())}")
