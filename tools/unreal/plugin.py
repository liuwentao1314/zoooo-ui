"""Shared UE source plugin builder for the CLI and verification host."""
import json
import os
from pathlib import Path
import subprocess
from zipfile import ZipFile, ZIP_DEFLATED

from puerts import digest

ROOT = Path(__file__).resolve().parents[2]
PLUGIN = ROOT / "packages/unreal"
LOCAL = Path(os.environ.get("ZOOOO_UI_HOME", ROOT / ".local")).expanduser().resolve() / "unreal"
TSC = Path(os.environ.get("ZOOOO_UI_TSC", ROOT / "node_modules/typescript/bin/tsc"))
SCRIPT = "Content/JavaScript/ZUIHost.js"
MATERIAL = "Content/Materials/M_ZUIHost.uasset"
COMMON = ["-unattended", "-nosound", "-nosplash", "-nop4", "-NoLiveCoding", "-NoAnalytics",
          "-stdout", "-FullStdOutLogOutput"]


def check(condition, message):
    if not condition:
        raise RuntimeError(message)


def write_json(file, data):
    file.parent.mkdir(parents=True, exist_ok=True)
    file.write_text(json.dumps(data, indent=2) + "\n")


def run(log, args, cwd, timeout=1200):
    print("Running", log.name, flush=True)
    with log.open("xb") as output:
        result = subprocess.run(args, cwd=cwd, stdout=output, stderr=subprocess.STDOUT, timeout=timeout)
    if result.returncode:
        raise RuntimeError(f"{log.name} exited {result.returncode}. See {log}")
    return log.read_text(errors="replace")


def bundle(destination, js, material):
    """Build a source plugin with an explicit file list. Never copy the example or dependencies."""
    files = {name: PLUGIN / name for name in (
        "ZooooUI.uplugin", "Source/ZooooUIRuntime/ZooooUIRuntime.Build.cs",
        "Source/ZooooUIRuntime/Public/ZUIHostView.h", "Source/ZooooUIRuntime/Private/ZUIHostView.cpp",
        "Source/ZooooUIRuntime/Public/ZUIControls.h", "Source/ZooooUIRuntime/Private/ZUIControls.cpp"
    )}
    files.update({MATERIAL: material, SCRIPT: js / "ZUIHost.js", "Typing/ZUIHost.d.ts": js / "ZUIHost.d.ts"})
    with ZipFile(destination, "x", compression=ZIP_DEFLATED) as archive:
        for name, path in files.items():
            check(path.is_file() and not path.is_symlink() and path.stat().st_size, "Missing file: " + name)
            archive.write(path, "ZooooUI/" + name)
    return {name: digest(path) for name, path in files.items()}


def restore(archive, plugins, expected):
    target = plugins / "ZooooUI"
    check(not target.exists() and not target.is_symlink(), "Install into a clean host")
    with ZipFile(archive) as package:
        check(sorted(package.namelist()) == sorted("ZooooUI/" + k for k in expected), "Wrong ZIP contents")
        for name, fingerprint in expected.items():
            path = Path(name)
            check(not path.is_absolute() and ".." not in path.parts, "Unsafe ZIP entry")
            dest = target / path
            dest.parent.mkdir(parents=True, exist_ok=True)
            with dest.open("xb") as output:
                output.write(package.read("ZooooUI/" + name))
            check(digest(dest) == fingerprint, "Installed file mismatch: " + name)


def install_core(engine, out, plugins):
    """Build and restore the core independently of the example project and preset."""
    dev = out / "Dev"
    dev.mkdir(parents=True, exist_ok=True)
    compiled = dev / "Compiled"
    run(out / "tsc.log", ["node", TSC, "-p",
                           PLUGIN / "TypeScript", "--outDir", compiled], dev)
    # Generate an original UI-domain material with a separate, content-only editor project.
    builder = dev / "AssetBuilder"
    assets = builder / "Plugins/ZooooUI"
    (assets / "Content").mkdir(parents=True)
    (builder / "Content").mkdir()
    project = builder / "AssetBuilder.uproject"
    write_json(project, {"FileVersion": 3, "EngineAssociation": "5.8", "Plugins": [
        {"Name": name, "Enabled": True} for name in ("PythonScriptPlugin", "EditorScriptingUtilities", "ZooooUI")
    ]})
    descriptor = json.loads((PLUGIN / "ZooooUI.uplugin").read_text())
    write_json(assets / "ZooooUI.uplugin", {key: descriptor[key] for key in (
        "FileVersion", "Version", "VersionName", "FriendlyName", "CanContainContent")})
    generator = Path(__file__).with_name("make_material.py").resolve()
    log = run(out / "material.log", [engine / "Binaries/Mac/UnrealEditor-Cmd", project,
              "-run=pythonscript", f"-script={generator}", "-nullrhi", "-NoLoadStartupPackages", *COMMON], builder)
    check("ZUI_ASSET_OK /ZooooUI/Materials/M_ZUIHost.M_ZUIHost" in log, "Material generation failed")
    package = out / "ZooooUI.zip"
    files = bundle(package, compiled, assets / MATERIAL)
    restore(package, plugins, files)
    return {"version": descriptor["VersionName"], "sha256": digest(package), "files": files}
