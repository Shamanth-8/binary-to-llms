"""Track 13, file 03: a tiny ray tracer in NumPy.

Renders a shaded sphere on a checkered floor, with a hard shadow,
to a PPM image. One ray per pixel, all pixels at once (vectorised).
Run: python3 03_ray_tracer.py [out.ppm]
"""
import sys
import numpy as np

W, H = 320, 240
OUT = sys.argv[1] if len(sys.argv) > 1 else "sphere.ppm"

def normalize(v):
    return v / np.linalg.norm(v, axis=-1, keepdims=True)

# 1. Camera: at the origin, looking down -z. One ray through each pixel.
aspect = W / H
xs = np.linspace(-aspect, aspect, W)
ys = np.linspace(1, -1, H)                  # top row is +y
px, py = np.meshgrid(xs, ys)
dirs = normalize(np.stack([px, py, -1.5 * np.ones_like(px)], axis=-1))  # (H, W, 3)
origin = np.zeros(3)

CENTER, RADIUS = np.array([0.0, 0.0, -4.0]), 1.0
FLOOR_Y = -1.0
LIGHT_DIR = normalize(np.array([-1.0, 1.0, 0.6]))   # direction TOWARDS the light

def hit_sphere(o, d):
    """Solve |o + t d - c|^2 = r^2 for t (a quadratic). Return t or inf."""
    oc = o - CENTER
    b = np.sum(d * oc, axis=-1)
    c = np.sum(oc * oc, axis=-1) - RADIUS ** 2
    disc = b * b - c                         # d is unit length, so a = 1
    t = -b - np.sqrt(np.maximum(disc, 0))
    return np.where((disc > 0) & (t > 1e-4), t, np.inf)

def hit_floor(o, d):
    t = (FLOOR_Y - o[..., 1]) / np.where(d[..., 1] == 0, 1e-9, d[..., 1])
    return np.where(t > 1e-4, t, np.inf)

# 2. Find the nearest hit for every pixel.
t_s = hit_sphere(origin, dirs)
t_f = hit_floor(origin, dirs)
img = np.zeros((H, W, 3))
sky = 0.5 * (dirs[..., 1:2] + 1)             # simple gradient sky
img[:] = (1 - sky) * np.array([1.0, 1.0, 1.0]) + sky * np.array([0.5, 0.7, 1.0])

# 3. Shade the sphere: Lambert diffuse + Blinn-Phong highlight.
m = np.isfinite(t_s) & (t_s < t_f)
P = origin + dirs[m] * t_s[m][:, None]
N = normalize(P - CENTER)
diffuse = np.clip(np.sum(N * LIGHT_DIR, axis=-1), 0, 1)[:, None]
half = normalize(LIGHT_DIR - dirs[m])
spec = np.clip(np.sum(N * half, axis=-1), 0, 1)[:, None] ** 64
base = np.array([0.9, 0.2, 0.2])
img[m] = base * (0.1 + diffuse) + spec

# 4. Shade the floor: checkerboard, darkened where the sphere blocks the light.
f = np.isfinite(t_f) & ~m
P = origin + dirs[f] * t_f[f][:, None]
check = ((np.floor(P[:, 0]) + np.floor(P[:, 2])) % 2)[:, None]
colour = np.where(check == 0, 0.85, 0.25) * np.ones(3)
shadow_t = hit_sphere(P, np.broadcast_to(LIGHT_DIR, P.shape))   # shadow ray
lit = np.where(np.isfinite(shadow_t), 0.3, 1.0)[:, None]
img[f] = colour * lit * np.clip(LIGHT_DIR[1], 0, 1)

# 5. Gamma-correct and write a binary PPM (P6): header, then raw RGB bytes.
img = np.clip(img, 0, 1) ** (1 / 2.2)
data = (img * 255 + 0.5).astype(np.uint8)
with open(OUT, "wb") as fh:
    fh.write(f"P6 {W} {H} 255\n".encode())
    fh.write(data.tobytes())
print(f"wrote {OUT}: {W}x{H}, sphere pixels={int(m.sum())}, "
      f"floor pixels={int(f.sum())}, centre pixel RGB={tuple(data[H // 2, W // 2].tolist())}")
