"""Check the Blender scripts WITHOUT Blender.

1. Compiles each bpy script (catches syntax errors).
2. Runs each one against a fake 'bpy' and 'mathutils' made with unittest.mock,
   which catches Python mistakes (typos in variable names, bad loops, wrong
   argument handling) and lists which Blender operators each script calls.
It can NOT prove the Blender API names are right: the fake accepts anything.
For that, run the scripts in real Blender.
Run: python3 check_bpy_scripts.py
"""
import glob
import os
import py_compile
import runpy
import sys
import tempfile
from unittest import mock

here = os.path.dirname(os.path.abspath(__file__))
scripts = sorted(glob.glob(os.path.join(here, "[0-9][0-9]_bpy_*.py")))
tmp = tempfile.mkdtemp()
ok = True
for path in scripts:
    name = os.path.basename(path)
    try:
        py_compile.compile(path, doraise=True)
    except py_compile.PyCompileError as err:
        print(f"[FAIL] {name}: syntax error\n{err}")
        ok = False
        continue
    fake_bpy = mock.MagicMock(name="bpy")
    fake_bpy.data.objects = []                      # iterated by the clean-up loop
    fake_bpy.context.scene.objects = []
    fake_mathutils = mock.MagicMock(name="mathutils")
    with mock.patch.dict(sys.modules, {"bpy": fake_bpy, "mathutils": fake_mathutils}):
        old_argv = sys.argv
        sys.argv = ["blender", "-b", "-P", name, "--", os.path.join(tmp, "out")]
        try:
            runpy.run_path(path, run_name="__main__")
        except Exception as err:                   # noqa: BLE001
            print(f"[FAIL] {name}: {type(err).__name__}: {err}")
            ok = False
            continue
        finally:
            sys.argv = old_argv
    ops = sorted({str(c[0]).split("(")[0] for c in fake_bpy.method_calls
                  if str(c[0]).startswith("ops.")})
    print(f"[ok]   {name}: compiles and runs on the fake bpy; operators used: {', '.join(ops)}")
print("ALL OK" if ok else "SOME FAILED")
sys.exit(0 if ok else 1)
