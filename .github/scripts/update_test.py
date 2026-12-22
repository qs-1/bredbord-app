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
    fail(f"Waited {seconds} s for {what}")


def crashes():
    """What the app's crashes said, from the phone's log."""
    return adb("logcat", "-d", "-b", "crash", check=False).strip()


def fail(why):
    screen("failed")
    print(crashes()[-6000:])
    raise SystemExit(why)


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


def write(rows):
    read()
    with sqlite3.connect("store.db") as db:
        db.executemany("insert or replace into catalystLocalStorage values (?, ?)", rows.items())
    db.close()
    db = sqlite3.connect("store.db")
    # No room to spare: anything new has to make the file bigger.
    db.execute("vacuum")
    db.close()
    db = sqlite3.connect("store.db")
    db.execute("pragma wal_checkpoint(truncate)")
    db.close()
    adb("push", "store.db", "/data/local/tmp/store.db")
    # Into the file that's there, so it stays the app's own.
    shell(f"cat /data/local/tmp/store.db > {DB} && rm -f {DB}-wal {DB}-shm {DB}-journal")


def look():
    """What's on the screen, as Android describes it."""
    shell("uiautomator dump /sdcard/ui.xml", check=False)
    return shell("cat /sdcard/ui.xml", check=False)


def closed_by_google():
    """
    A new phone's Google Play services restart themselves in the first minutes, and Android closes every app
    that was using them. Only then is the app opened again: closed for any other reason, the test fails.
    """
    if shell(f"pidof {APP}", check=False).strip():
        return
    why = re.search(r"reason=.*", shell(f"dumpsys activity exit-info {APP} | grep -A1 'process={APP} '", check=False))
    if why and "DEPENDENCY DIED" in why.group():
        print("Google Play services restarted and took the app with them; opening it again")
        start()


def tap(text):
    def find():
        near = None
        for node in re.findall(r"<node [^>]*>", look()):
            said = re.findall(r'(?:text|content-desc)="([^"]*)"', node)
            box = re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', node)
            if not box or not any(text in s for s in said):
                continue
            x0, y0, x1, y1 = map(int, box.groups())
            near = near or ((x0 + x1) // 2, (y0 + y1) // 2)
            if text in said:
                return (x0 + x1) // 2, (y0 + y1) // 2
        return near

    x, y = until(f"“{text}” on the screen", lambda: closed_by_google() or find(), 90)
    shell(f"input tap {x} {y}")
    time.sleep(3)


doc = {"version": 1, "name": NAME, "boards": [{"id": "b1", "type": "bb830", "x": 0, "z": 0}],
       "wires": [{"id": "w1", "a": {"board": "b1", "hole": "a10"}, "b": {"board": "b1", "hole": "a20"}, "color": "red"}],
       "parts": [], "nextId": 3,
       # Big enough that the app's own copy of it only fits past the old limit.
       "spare": "x" * 1_000_000}
info = {"id": "kept", "name": NAME, "description": "", "tags": None, "visibility": "me", "remixOf": None,
        "remote": None, "parts": {}, "created": 1766400000000, "changed": 1766400000000, "picture": 0,
        "pictureCustom": False, "owner": None, "dirty": False, "rev": 1, "synced": None, "pictureUp": 0}
mine = {"circuits/list": json.dumps([info]), "circuits/doc/kept": json.dumps(doc)}
# Twice what Android's storage used to hold.
ballast = {f"ballast/{i}": "x" * 1_000_000 for i in range(12)}

adb("root")
adb("wait-for-device")
# The emulator's own apps can be slow enough on GitHub's machines to be called stuck, over ours.
shell("settings put global hide_error_dialogs 1")
print("Old version:", adb("install", "apk/old.apk").strip())
start()
until("the old version's storage", lambda: "No such" not in shell(f"ls {DB}", check=False), 90)
time.sleep(10)
stop()
if APP in crashes():
    fail("the old version crashes by itself")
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
write(ballast)
adb("logcat", "-c", check=False)
start()
time.sleep(15)
tap("My circuits")
screen("2-new")
assert shell(f"pidof {APP}", check=False).strip(), "the new version isn't running"
after = read()
for key in ("circuits/doc/kept",):
    assert json.loads(after[key]) == json.loads(mine[key]), f"{key} changed"
assert any(c["id"] == "kept" for c in json.loads(after["circuits/list"])), "it's gone from My circuits"

# A copy, made by the app: more than the old limit had room for.
tap(NAME)
tap("More")
tap("Duplicate")
until("the copy", lambda: sum(k.startswith("circuits/doc/") and len(v) > 1_000_000 for k, v in read().items()) == 2, 60)
stop()

# Open it, on the desk.
start()
time.sleep(12)
tap("My circuits")
tap(NAME)
tap("Edit")
time.sleep(25)
screen("3-desk")
if API >= 30:
    # Android 8's browser is too old for the desk, on an emulator that never updates it.
    until("the desk", lambda: "Power on" in look(), 60)
stop()
log = adb("logcat", "-d")
print("The desk said:", *re.findall(r"chromium.*CONSOLE.*", log)[:10], sep="\n  ")
if "database or disk is full" in log:
    fail("storage is still small")
if APP in crashes():
    fail("it crashed")
left = read()
assert all(k in left for k in ballast), "storage was cut short"
assert json.loads(left["circuits/doc/kept"]) == doc, "opening it changed it"

# From here on: a fake signed with the public key. Android 9 and later refuse it.
fake = adb("install", "-r", "apk/new-old-key.apk", check=False)
print("Signed with the old key only:", fake.strip()[:200])
if API >= 28:
    assert "INSTALL_FAILED_UPDATE_INCOMPATIBLE" in fake, "the old key alone was taken"
else:
    assert "Success" in fake, "a phone that goes by the old key refused it"
print("All kept.")
