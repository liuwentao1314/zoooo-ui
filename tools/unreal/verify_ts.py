"""Recompile the consumer TS and check the unmodified demo in an isolated UE game process."""
import argparse
import os
from pathlib import Path
import re
import subprocess
import sys
from uuid import uuid4

from plugin import COMMON, ROOT, check, run, write_json
from install import SDK, SCRIPT, RUNTIME, TSC, engine_path
from puerts import digest


def validate(log, out):
    steps = re.findall(r"ZUI_TS_STEP (\d+) (\w+)", log)
    check(steps == [(str(i), "PASS") for i in range(9)], "Unexpected Slate states: " + str(steps))
    events = re.findall(r"ZUI_TS_EVENT (\w+)", log)
    check(events == ["press", "cancel", "closed", "press", "confirm", "closed", "press"],
          "Unexpected native events: " + str(events))
    check(log.count("ZUI_TS loaded @zoooo/ue entry=") == 1 and log.count("ZUI_TS stopped") == 1,
          "Missing SDK load or world shutdown")
    check(not re.search(r"Fatal error:|Ensure condition failed:|Puerts: Error:|ZUI_TS missing|ZUI_TS main.js", log),
          "UE or script error")
    shots = {}
    for name in ("button.png", "dialog.png", "panel.png"):
        image = out / name
        check(image.read_bytes()[:8] == b"\x89PNG\r\n\x1a\n", "Missing screenshot: " + name)
        shots[name] = digest(image)
    check(len(set(shots.values())) == 3, "Expected three different UI states")
    return shots


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project", type=Path)
    parser.add_argument("--engine", default=os.environ.get("UE_ROOT") or "/Users/Shared/Epic Games/UE_5.8")
    args = parser.parse_args()
    project = args.project.expanduser().resolve(strict=True)
    engine = engine_path(args.engine)
    root = project.parent
    entry = root / SCRIPT / "main.ts"
    check(entry.is_file() and project.suffix == ".uproject", "Install the TypeScript example first")
    token = uuid4().hex
    out = root / "Saved/ZooooUI" / token
    out.mkdir(parents=True)
    print("Verification:", out, flush=True)
    run(out / "tsc.log", ["node", TSC, "-p", root / SCRIPT], ROOT)
    js = root / RUNTIME / "main.js"
    check('require("@zoooo/ue")' in js.read_text(), "Example must import the SDK at runtime")
    executable = engine / "Binaries/Mac/UnrealEditor.app/Contents/MacOS/UnrealEditor"
    log = run(out / "game.log", [executable, project, "/Engine/Maps/Entry", "-game", *COMMON,
              "-RenderOffScreen", "-windowed", "-ResX=874", "-ResY=402", "-culture=en",
              "-NoRestoreOpenAssetTabs", "-LogCmds=LogZooooUITs Verbose", "-ZUIVerifyTS=" + token], out, timeout=150)
    shots = validate(log, out)
    write_json(out / "report.json", {"project": project.name, "target": "Mac Editor -game",
        "entryTS": digest(entry), "entryJS": digest(js), "sdkJS": digest(root / SDK / "Content/JavaScript/index.js"),
        "steps": 9, "screenshots": shots})
    print("PASS: TypeScript import, real Slate clicks, cancel, reopen, confirm, reset and shutdown")


if __name__ == "__main__":
    try:
        main()
    except (OSError, RuntimeError, ValueError, subprocess.SubprocessError) as exc:
        sys.exit(str(exc))
