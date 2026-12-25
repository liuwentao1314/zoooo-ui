"""Install the local Zoooo UI TypeScript SDK in a Mac UE 5.8 C++ project."""
import argparse
import json
import os
from pathlib import Path
import platform
import re
import shutil
import subprocess
import sys
import tempfile

from plugin import LOCAL, ROOT, TSC, check, install_core, run, write_json
import puerts

PLUGIN = ROOT / "packages/unreal-ts"
EXAMPLE = ROOT / "examples/unreal-ts"
PLUGINS = ("Puerts", "ZooooUI", "ZooooUITs")
SDK = "Plugins/ZooooUITs"
SCRIPT = "TypeScript/ZooooUI"
RUNTIME = "Content/JavaScript/ZooooUI"
PUERTS_JS = "Content/JavaScript/puerts"
LOCK = "zoooo-ui.json"
CONFIG = "Config/DefaultGame.ini"
SECTION = "[/Script/UnrealEd.ProjectPackagingSettings]"
SETTINGS = (
    '+DirectoriesToAlwaysCook=(Path="/ZooooUI/Materials")',
    '+DirectoriesToAlwaysStageAsUFS=(Path="JavaScript/puerts")',
    '+DirectoriesToAlwaysStageAsUFS=(Path="JavaScript/ZooooUI")',
)


def engine_path(path):
    engine = Path(path).expanduser().resolve() / "Engine"
    version = json.loads((engine / "Build/Build.version").read_text())
    check((version["MajorVersion"], version["MinorVersion"]) == (5, 8), "Requires UE 5.8")
    check((platform.system(), platform.machine()) == ("Darwin", "arm64"), "Requires Apple Silicon macOS")
    return engine


def blank(project):
    """Create a game module with no UI, scripting, custom controller or plugin references."""
    name = project.stem
    check(re.fullmatch(r"[A-Za-z][A-Za-z0-9_]{0,19}", name), "Use a simple UE project name (1-20 characters)")
    root = project.parent
    check(not root.exists(), "--new requires a new directory, refusing to replace " + str(root))
    root.mkdir(parents=True)
    (root / "Content").mkdir()
    write_json(project, {"FileVersion": 3, "EngineAssociation": "5.8",
                         "Modules": [{"Name": name, "Type": "Runtime", "LoadingPhase": "Default"}]})
    module = root / "Source" / name
    module.mkdir(parents=True)
    (module / (name + ".cpp")).write_text(
        '#include "CoreMinimal.h"\n#include "Modules/ModuleManager.h"\n\n'
        f'IMPLEMENT_PRIMARY_GAME_MODULE(FDefaultGameModuleImpl, {name}, "{name}");\n')
    (module / (name + ".Build.cs")).write_text(f"""using UnrealBuildTool;

public class {name} : ModuleRules
{{
    public {name}(ReadOnlyTargetRules target) : base(target)
    {{
        PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
        PublicDependencyModuleNames.AddRange(new[] {{ "Core", "CoreUObject", "Engine" }});
    }}
}}
""")
    for suffix, kind in (("", "Game"), ("Editor", "Editor")):
        target = name + suffix
        (root / "Source" / (target + ".Target.cs")).write_text(f"""using UnrealBuildTool;

public class {target}Target : TargetRules
{{
    public {target}Target(TargetInfo target) : base(target)
    {{
        Type = TargetType.{kind};
        DefaultBuildSettings = BuildSettingsVersion.V7;
        IncludeOrderVersion = EngineIncludeOrderVersion.Unreal5_8;
        ExtraModuleNames.Add("{name}");
    }}
}}
""")
    (root / "Config").mkdir()
    (root / "Config/DefaultEngine.ini").write_text(
        "[/Script/EngineSettings.GameMapsSettings]\nGameDefaultMap=/Engine/Maps/Entry\n"
        "EditorStartupMap=/Engine/Maps/Entry\n\n[/Script/Engine.UserInterfaceSettings]\n"
        "UIScaleRule=ScaleToFit\nDesignScreenSize=(X=874,Y=402)\n\n[/Script/MacTargetPlatform.XcodeProjectSettings]\n"
        "bUseAutomaticCodeSigning=False\nbMacSignToRunLocally=True\n")
    print("Created blank project:", project, flush=True)


def settings(text):
    newline = "\r\n" if "\r\n" in text else "\n"
    lines = text.splitlines(keepends=True)
    start = next((i for i, line in enumerate(lines) if line.strip().lower() == SECTION.lower()), None)
    if start is None:
        text += (newline if text and not text.endswith("\n") else "") + SECTION + newline
        return text + "".join(line + newline for line in SETTINGS)
    end = next((i for i in range(start + 1, len(lines)) if lines[i].lstrip().startswith("[")), len(lines))
    existing = {line.strip() for line in lines[start:end]}
    missing = [item for item in SETTINGS if item not in existing]
    if not missing:
        return text
    before = "".join(lines[:end])
    if not before.endswith("\n"):
        before += newline
    return before + "".join(line + newline for line in missing) + "".join(lines[end:])


def descriptor(data):
    association = data.get("EngineAssociation", "")
    if re.match(r"^\d+\.\d+", association):
        check(association == "5.8" or association.startswith("5.8."), "Project uses a different UE version")
    check(data.get("Modules"), "Create a UE C++ module before installing the source plugins")
    refs = data.setdefault("Plugins", [])
    for name in PLUGINS:
        old = [ref for ref in refs if ref["Name"].lower() == name.lower()]
        check(len(old) <= 1, "Duplicate plugin entry: " + name)
        if old:
            check(old[0].get("Enabled") is not False, "Plugin explicitly disabled: " + name)
            old[0]["Enabled"] = True
        else:
            refs.append({"Name": name, "Enabled": True})
    return data


def guard(root, paths):
    for path in paths:
        current = root
        check(not Path(path).is_absolute() and ".." not in Path(path).parts, "Unsafe destination")
        for part in Path(path).parts:
            current /= part
            check(not current.is_symlink(), "Refusing symlink: " + str(current))


def stage_sdk(stage, out):
    sdk = stage / SDK
    sdk.mkdir(parents=True)
    shutil.copyfile(PLUGIN / "ZooooUITs.uplugin", sdk / "ZooooUITs.uplugin")
    # UBT compares source mtimes with the consumer's object files, including on SDK refresh.
    shutil.copytree(PLUGIN / "Source", sdk / "Source", copy_function=shutil.copyfile)
    # Under npx, TypeScript sees the CLI's node_modules package scope and may preserve ESM
    # even with module=CommonJS. Compile in an isolated CommonJS package for PuerTS.
    source = stage / "SdkInput"
    source.mkdir()
    write_json(source / "package.json", {"type": "commonjs", "private": True})
    for name in ("tsconfig.json", "index.ts"):
        shutil.copyfile(PLUGIN / "SDK" / name, source / name)
    run(out / "sdk.log", ["node", TSC, "-p", source, "--outDir", sdk / "Content/JavaScript",
                          "--declarationDir", sdk / "Typing"], ROOT)
    runtime = (sdk / "Content/JavaScript/index.js").read_text()
    check("exports.Button" in runtime and not re.search(r"^export\s", runtime, re.MULTILINE),
          "Expected a CommonJS @zoooo/ue module for PuerTS")
    shutil.copytree(EXAMPLE, stage / SCRIPT)
    run(out / "entry.log", ["node", TSC, "-p", stage / SCRIPT], ROOT)
    check((stage / RUNTIME / "main.js").is_file(), "Missing compiled entry")


def commit(root, stage, new, updates, verify=None):
    """Restore the managed files if a move or the consumer type check fails."""
    moved = []
    originals = {}
    try:
        for path in new:
            target = root / path
            target.parent.mkdir(parents=True, exist_ok=True)
            check(not target.exists() and not target.is_symlink(), "Destination exists: " + str(target))
            (stage / path).rename(target)
            moved.append(path)
        for path, original in updates.items():
            target = root / path
            target.parent.mkdir(parents=True, exist_ok=True)
            check((target.read_bytes() if target.exists() else None) == original,
                  "Project changed during install: " + str(target))
            if original is not None:
                shutil.copymode(target, stage / path)
            (stage / path).replace(target)
            originals[path] = original
        if verify is not None:
            verify()
    except BaseException:
        for path, original in originals.items():
            if original is None:
                (root / path).unlink()
            else:
                (root / path).write_bytes(original)
        for path in reversed(moved):
            (root / path).rename(stage / path)
        raise


def refresh_sdk(root, out, lock, engine=None):
    """Refresh the bridge and optionally the core, preserving user TS and the pinned PuerTS."""
    original_lock = (root / LOCK).read_bytes()
    check(json.loads(original_lock) == lock, "SDK lock changed during update")
    with tempfile.TemporaryDirectory(prefix=".zui-refresh-", dir=root) as temp:
        stage = Path(temp)
        stage_sdk(stage, out)
        managed = [SDK]
        if engine is not None:
            core = install_core(engine, out, stage / "Plugins")
            lock["version"] = core["version"]
            managed.append("Plugins/ZooooUI")
        files = {str(p.relative_to(stage)): puerts.digest(p) for prefix in managed
                 for p in (stage / prefix).rglob("*") if p.is_file()}
        old = {name for name in lock["files"] if any(name.startswith(prefix + "/") for prefix in managed)}
        check(old <= files.keys(), "SDK layout changed, a clean install is required")
        guard(root, files)
        updates = {name: (root / name).read_bytes() for name in old if lock["files"][name] != files[name]}
        for name in updates:
            check(puerts.digest(root / name) == lock["files"][name], "Changed SDK file: " + name)
        updates[LOCK] = original_lock
        lock["files"].update(files)
        write_json(stage / LOCK, lock)
        def compile_consumer():
            run(out / "consumer.log", ["node", TSC, "-p", root / SCRIPT, "--noEmitOnError"], ROOT)

        commit(root, stage, sorted(files.keys() - old), updates, compile_consumer)


def install(project, engine, out, refresh=False, update=False):
    root = project.parent
    new = [f"Plugins/{name}" for name in PLUGINS] + [PUERTS_JS, SCRIPT, RUNTIME, LOCK]
    guard(root, [*new, project.name, CONFIG])
    original = project.read_bytes()
    data = descriptor(json.loads(original.decode("utf-8-sig")))
    before = (root / CONFIG).read_bytes() if (root / CONFIG).exists() else None
    ini = settings((before or b"").decode("utf-8"))
    if (root / LOCK).exists():
        lock = json.loads((root / LOCK).read_text())
        check(lock.get("project") == project.name and lock.get("puerts") == puerts.REV and lock.get("files"),
              "Unrecognized SDK lock, refusing to overwrite it")
        guard(root, lock["files"])
        for name, digest in lock["files"].items():
            check((root / name).is_file() and puerts.digest(root / name) == digest, "Installed file changed: " + name)
        check(data == json.loads(original.decode("utf-8-sig")) and ini.encode() == before, "SDK settings changed")
        if refresh or update:
            refresh_sdk(root, out, lock, engine if update else None)
        else:
            print("SDK already installed, keeping project sources and plugin files", flush=True)
            run(out / "consumer.log", ["node", TSC, "-p", root / SCRIPT], ROOT)
        return
    check(not update, "No managed Zoooo UI installation. Run install first.")
    for name in new:
        if name not in ("Plugins/Puerts", PUERTS_JS):
            check(not (root / name).exists(), "Refusing to overwrite " + name)
    with tempfile.TemporaryDirectory(prefix=".zui-install-", dir=root) as temp:
        stage = Path(temp)
        stage_sdk(stage, out)
        puerts.install(LOCAL / "cache", stage / "Plugins/Puerts")
        shutil.copytree(stage / "Plugins/Puerts" / PUERTS_JS, stage / PUERTS_JS)
        # Reuse an existing PuerTS only if its pinned source and runtime match.
        for path in ("Plugins/Puerts", PUERTS_JS):
            if (root / path).exists():
                for file in (stage / path).rglob("*"):
                    if file.is_file():
                        dest = root / file.relative_to(stage)
                        check(dest.is_file() and puerts.digest(dest) == puerts.digest(file),
                              "Existing PuerTS differs; nothing replaced: " + str(dest))
                new.remove(path)
        core = install_core(engine, out, stage / "Plugins")
        files = {str(p.relative_to(stage)): puerts.digest(p) for prefix in
                 ["Plugins/ZooooUI", SDK, "Plugins/Puerts", PUERTS_JS]
                 for p in (stage / prefix).rglob("*") if p.is_file()}
        write_json(stage / LOCK, {"project": project.name, "version": core["version"],
                   "puerts": puerts.REV, "files": files})
        write_json(stage / project.name, data)
        (stage / "Config").mkdir()
        (stage / CONFIG).write_bytes(ini.encode())
        guard(root, [*new, project.name, CONFIG])
        commit(root, stage, new, {CONFIG: before, project.name: original})


def editor_build(project, engine, out):
    run(out / "editor-build.log", [engine / "Build/BatchFiles/Mac/Build.sh", project.stem + "Editor",
        "Mac", "Development", f"-Project={project}", "-WaitMutex", "-NoHotReloadFromIDE",
        "-architecture=arm64", "-MaxParallelActions=5", "-NoUBA"], out)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project", type=Path, help="Path to a .uproject")
    parser.add_argument("--engine", default=os.environ.get("UE_ROOT") or "/Users/Shared/Epic Games/UE_5.8")
    parser.add_argument("--new", action="store_true", help="Create an empty UE C++ project in a new directory")
    parser.add_argument("--no-build", action="store_true", help="Skip the editor build")
    parser.add_argument("--refresh-sdk", action="store_true", help="Refresh managed TS bridge files, preserve user TS")
    parser.add_argument("--update", action="store_true", help="Upgrade the managed core and TS bridge together")
    args = parser.parse_args()
    check(not (args.update and (args.new or args.refresh_sdk)), "Use --update on an existing installation")
    project = Path(os.path.abspath(args.project.expanduser()))
    check(project.suffix == ".uproject", "Specify a .uproject file")
    check(TSC.is_file(), "Run pnpm install --frozen-lockfile --ignore-scripts first")
    engine = engine_path(args.engine)
    if args.new:
        blank(project)
    check(project.is_file() and (project.parent / "Source" / (project.stem + "Editor.Target.cs")).is_file(),
          "Expected an existing UE C++ project with a matching Editor target")
    LOCAL.mkdir(parents=True, exist_ok=True)
    out = Path(tempfile.mkdtemp(prefix="install-", dir=LOCAL))
    print("Installation log:", out, flush=True)
    install(project, engine, out, args.refresh_sdk, args.update)
    if not args.no_build:
        editor_build(project, engine, out)
    print("Updated @zoooo/ue:" if args.update else "Installed @zoooo/ue:", project)
    print("Edit:", project.parent / SCRIPT / "main.ts")


if __name__ == "__main__":
    try:
        main()
    except (OSError, RuntimeError, ValueError, subprocess.SubprocessError) as exc:
        sys.exit(str(exc))
