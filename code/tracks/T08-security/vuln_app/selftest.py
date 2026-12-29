"""
Run the SQL injection demo with no web server and no Flask:
    python3 selftest.py
It shows the vulnerable functions being fooled and the fixed ones holding.
"""
import os
import tempfile

import db

path = os.path.join(tempfile.mkdtemp(), "lab.db")
db.reset_db(path)
conn = db.connect(path)

print("Login as admin with a wrong password:")
print("  vulnerable:", db.login_vulnerable(conn, "admin", "wrong"))
print("  fixed:     ", db.login_fixed(conn, "admin", "wrong"))

print("\nLogin with username  admin' --  and a wrong password:")
print("  vulnerable:", db.login_vulnerable(conn, "admin' --", "wrong"), " <- logged in without the password!")
print("  fixed:     ", db.login_fixed(conn, "admin' --", "wrong"))

print("\nLogin with the real password, fixed version:")
print("  fixed:     ", db.login_fixed(conn, "admin", "S3cure!Lab#2026"))

print("\nSearch for  ' OR '1'='1 :")
print("  vulnerable:", db.search_vulnerable(conn, "' OR '1'='1"), " <- every user's note leaked")
print("  fixed:     ", db.search_fixed(conn, "' OR '1'='1"))
conn.close()
