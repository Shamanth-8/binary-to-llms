"""Track 13, file 04: two-bone inverse kinematics (an arm or a leg).

Forward kinematics: given joint angles, where does the hand end up?
Inverse kinematics: given where the hand must be, what are the angles?
For two bones there is an exact answer from the law of cosines.
Run: python3 04_two_bone_ik.py
"""
import math

L1, L2 = 3.0, 2.0          # upper arm and forearm lengths

def forward(shoulder, elbow):
    """Angles in radians -> (elbow position, hand position)."""
    ex, ey = L1 * math.cos(shoulder), L1 * math.sin(shoulder)
    hx = ex + L2 * math.cos(shoulder + elbow)
    hy = ey + L2 * math.sin(shoulder + elbow)
    return (ex, ey), (hx, hy)

def inverse(tx, ty):
    """Target (x, y) -> (shoulder, elbow) angles. Clamps unreachable targets."""
    d = math.hypot(tx, ty)
    d = max(abs(L1 - L2) + 1e-9, min(d, L1 + L2 - 1e-9))   # stay reachable
    # Law of cosines: d^2 = L1^2 + L2^2 - 2 L1 L2 cos(pi - elbow)
    cos_elbow = (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2)
    elbow = math.acos(max(-1.0, min(1.0, cos_elbow)))      # bend one way
    # Shoulder = angle to target minus the angle the bent arm adds
    shoulder = math.atan2(ty, tx) - math.atan2(L2 * math.sin(elbow),
                                               L1 + L2 * math.cos(elbow))
    return shoulder, elbow

for target in [(4.0, 1.0), (0.0, 3.5), (-2.0, -2.0), (10.0, 0.0)]:
    s, e = inverse(*target)
    _, hand = forward(s, e)
    print(f"target {target} -> shoulder {math.degrees(s):7.2f} deg, "
          f"elbow {math.degrees(e):6.2f} deg, hand lands at ({hand[0]:.3f}, {hand[1]:.3f})")

s, e = inverse(4.0, 1.0)
assert math.dist(forward(s, e)[1], (4.0, 1.0)) < 1e-9
print("reachable target hit exactly; (10, 0) is out of reach, so the arm stretches straight")
