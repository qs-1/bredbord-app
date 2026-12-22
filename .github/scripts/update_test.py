"""Updates the app on an emulated phone and checks nothing in it is lost (see update-test.yml)."""

import json
import re
import sqlite3
import subprocess
import sys
import time
from pathlib import Path

API = int(sys.argv[1])
APP = "app.bredbord.proto"
DB = f"/data/data/{APP}/databases/RKStorage"
NAME = "Kept through an update"
SCREENS = Path("screens")
SCREENS.mkdir(exist_ok=True)


def adb(*args, check=True, binary=False):
    r = subprocess.run(["adb", *args], capture_output=True, timeout=240)
    if check and r.returncode:
        raise SystemExit(f"adb {' '.join(args)} failed: {r.stdout.decode()} {r.stderr.decode()}")
    return r.stdout if binary else (r.stdout + r.stderr).decode(errors="replace")


def shell(command, **kw):
    return adb("shell", command, **kw)


def until(what, test, seconds):
    end = time.time() + seconds
    while time.time() < end:
        if got := test():
            return got
        time.sleep(2)
    screen("stuck")
    raise SystemExit(f"Waited {seconds} s for {what}")


def screen(name):
    (SCREENS / f"{name}.png").write_bytes(adb("exec-out", "screencap", "-p", binary=True))


def start():
    shell(f"monkey -p {APP} -c android.intent.category.LAUNCHER 1")


def stop():
    shell(f"am force-stop {APP}")
    time.sleep(2)


def read():
    """The app's storage, as a dict."""
    for f in Path(".").glob("store.db*"):
        f.unlink()
    adb("pull", DB, "store.db")
    for more in ("-wal", "-journal"):
        adb("pull", DB + more, "store.db" + more, check=False)
    with sqlite3.connect("store.db") as db:
        return dict(db.execute("select key, value from catalystLocalStorage"))


def write(rows, without=()):
    read()
    with sqlite3.connect("store.db") as db:
        db.executemany("insert or replace into catalystLocalStorage values (?, ?)", rows.items())
        db.executemany("delete from catalystLocalStorage where key = ?", [(k,) for k in without])
    db.close()
    db = sqlite3.connect("store.db")
    db.execute("pragma wal_checkpoint(truncate)")
    db.close()
    adb("push", "store.db", "/data/local/tmp/store.db")
    # Into the file that's there, so it stays the app's own.
    shell(f"cat /data/local/tmp/store.db > {DB} && rm -f {DB}-wal {DB}-shm {DB}-journal")


def tap(text):
    def find():
        shell("uiautomator dump /sdcard/ui.xml", check=False)
        ui = shell("cat /sdcard/ui.xml", check=False)
        for node in re.findall(r"<node [^>]*>", ui):
            said = re.findall(r'(?:text|content-desc)="([^"]*)"', node)
            box = re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', node)
            if box and any(text in s for s in said):
                x0, y0, x1, y1 = map(int, box.groups())
                return (x0 + x1) // 2, (y0 + y1) // 2
        return None

    x, y = until(f"“{text}” on the screen", find, 90)
    shell(f"input tap {x} {y}")
    time.sleep(3)


doc = {"version": 1, "name": NAME, "boards": [{"id": "b1", "type": "bb830", "x": 0, "z": 0}],
       "wires": [{"id": "w1", "a": {"board": "b1", "hole": "a10"}, "b": {"board": "b1", "hole": "a20"}, "color": "red"}],
       "parts": [], "nextId": 3}
info = {"id": "kept", "name": NAME, "description": "", "tags": None, "visibility": "me", "remixOf": None,
        "remote": None, "parts": {}, "created": 1766400000000, "changed": 1766400000000, "picture": 0,
        "pictureCustom": False, "owner": None, "dirty": False, "rev": 1, "synced": None, "pictureUp": 0}
mine = {"circuits/list": json.dumps([info]), "circuits/doc/kept": json.dumps(doc)}
# Twice what Android's storage used to hold.
ballast = {f"ballast/{i}": "x" * 1_000_000 for i in range(12)}

adb("root")
adb("wait-for-device")
print("Old version:", adb("install", "apk/old.apk").strip())
start()
until("the old version's storage", lambda: "No such" not in shell(f"ls {DB}", check=False), 90)
time.sleep(10)
stop()
write(mine)
start()
time.sleep(12)
tap("My circuits")
screen("1-old")
stop()
assert read()["circuits/doc/kept"] == mine["circuits/doc/kept"], "the old version lost it by itself"

print("Update:", adb("install", "-r", "apk/new.apk").strip())
version = shell(f"dumpsys package {APP}")
print(re.search(r"versionName=\S+", version).group(), re.findall(r"signatures.*", version)[:2])
write(ballast, without=["update"])
adb("logcat", "-c")
start()
time.sleep(15)
tap("My circuits")
screen("2-new")
assert shell(f"pidof {APP}", check=False).strip(), "the new version isn't running"
after = read()
for key in ("circuits/doc/kept",):
    assert json.loads(after[key]) == json.loads(mine[key]), f"{key} changed"
assert any(c["id"] == "kept" for c in json.loads(after["circuits/list"])), "it's gone from My circuits"

# Open it, on the desk, with storage past the old limit.
tap(NAME)
time.sleep(20)
screen("3-desk")
log = adb("logcat", "-d")
stop()
assert "database or disk is full" not in log, "storage is still small"
assert not re.search(r"FATAL EXCEPTION.*\n.*" + re.escape(APP), log), "it crashed"
left = read()
assert all(k in left for k in ballast), "storage was cut short"

# From here on: a fake signed with the public key. Android 9 and later refuse it.
fake = adb("install", "-r", "apk/new-old-key.apk", check=False)
print("Signed with the old key only:", fake.strip()[:200])
assert ("Success" not in fake) == (API >= 28), "the wrong answer to the old key"
print("All kept.")
