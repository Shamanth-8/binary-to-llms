"""Track 13, file 01: the 3D maths every graphics program uses.

Vectors, dot and cross products, 4x4 transform matrices, and quaternions.
Run: python3 01_vectors_matrices_quaternions.py
"""
import math
import numpy as np

# ---- Vectors -------------------------------------------------------------
a = np.array([1.0, 0.0, 0.0])
b = np.array([0.0, 1.0, 0.0])
print("dot(a, b)   =", np.dot(a, b))        # 0 -> they are at 90 degrees
print("cross(a, b) =", np.cross(a, b))      # [0 0 1] -> perpendicular to both
v = np.array([3.0, 4.0, 0.0])
print("length(v)   =", np.linalg.norm(v), " normalised =", v / np.linalg.norm(v))

# ---- 4x4 transform matrices ---------------------------------------------
def translate(tx, ty, tz):
    m = np.eye(4)
    m[:3, 3] = [tx, ty, tz]
    return m

def scale(s):
    m = np.eye(4)
    m[0, 0] = m[1, 1] = m[2, 2] = s
    return m

def rotate_z(deg):
    t = math.radians(deg)
    c, s = math.cos(t), math.sin(t)
    m = np.eye(4)
    m[:2, :2] = [[c, -s], [s, c]]
    return m

p = np.array([1.0, 0.0, 0.0, 1.0])          # a point: w = 1
d = np.array([1.0, 0.0, 0.0, 0.0])          # a direction: w = 0 (ignores moves)
model = translate(5, 0, 0) @ rotate_z(90) @ scale(2)   # read right to left
print("point  ->", np.round(model @ p, 6)[:3])   # scale, rotate, then move: [5 2 0]
print("dir    ->", np.round(model @ d, 6)[:3])   # no translation:          [0 2 0]
other = scale(2) @ rotate_z(90) @ translate(5, 0, 0)
print("order matters ->", np.round(other @ p, 6)[:3])  # [0 12 0]

# ---- Quaternions -----------------------------------------------------------
def quat_axis_angle(axis, deg):
    axis = np.asarray(axis, float) / np.linalg.norm(axis)
    h = math.radians(deg) / 2
    return np.array([math.cos(h), *(math.sin(h) * axis)])   # (w, x, y, z)

def quat_mul(q, r):
    w1, x1, y1, z1 = q
    w2, x2, y2, z2 = r
    return np.array([
        w1*w2 - x1*x2 - y1*y2 - z1*z2,
        w1*x2 + x1*w2 + y1*z2 - z1*y2,
        w1*y2 - x1*z2 + y1*w2 + z1*x2,
        w1*z2 + x1*y2 - y1*x2 + z1*w2])

def quat_rotate(q, vec):
    conj = q * np.array([1, -1, -1, -1])
    return quat_mul(quat_mul(q, np.array([0, *vec])), conj)[1:]

def slerp(q0, q1, t):
    dot = np.dot(q0, q1)
    if dot < 0:                    # take the short way round
        q1, dot = -q1, -dot
    theta = math.acos(min(dot, 1.0))
    if theta < 1e-6:
        return q0
    return (math.sin((1 - t) * theta) * q0 + math.sin(t * theta) * q1) / math.sin(theta)

q = quat_axis_angle([0, 0, 1], 90)
print("quat rotate [1,0,0] by 90 about z ->", np.round(quat_rotate(q, [1, 0, 0]), 6))
mat_result = (rotate_z(90) @ p)[:3]
assert np.allclose(quat_rotate(q, [1, 0, 0]), mat_result), "quaternion and matrix disagree"
half = slerp(quat_axis_angle([0, 0, 1], 0), q, 0.5)
print("slerp halfway ->", np.round(quat_rotate(half, [1, 0, 0]), 6), "(45 degrees)")
assert np.allclose(quat_rotate(half, [1, 0, 0]), [math.sqrt(0.5), math.sqrt(0.5), 0])
print("all checks passed")
