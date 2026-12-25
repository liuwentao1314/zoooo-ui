"""Install a pinned, project-local PuerTS for the Mac test host."""
import hashlib
from pathlib import Path, PurePosixPath
import shutil
import subprocess
import tarfile
import tempfile

REV = "299216e15b7935a47fcf2a97128e1901ff48312d"
SOURCE = ("puerts-source.tar.gz", f"https://codeload.github.com/Tencent/puerts/tar.gz/{REV}",
          "d64fc5ae80b045e42f83bfd3b47127258268ae087040e172e3bd10dc9d0a21d1")
RUNTIME = ("puerts-v8.tgz", "https://github.com/Tencent/puerts/releases/download/Unreal_v1.0.9/puerts_v8_94.tgz",
           "0ab80673f6bf59cf7f3f80ff17f254975f811813c4637ba2d85d6455fd1e4e24")


def digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def archive(directory, pin):
    filename, url, expected = pin
    path = directory / filename
    if not path.exists():
        directory.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(dir=directory) as work:
            original = Path(work) / filename
            subprocess.run(["curl", "--fail", "--location", "--proto", "=https", "--silent", "--show-error",
                            "--retry", "2", "--connect-timeout", "30", "-o", original, url], check=True)
            if digest(original) != expected:
                raise ValueError("Downloaded archive hash mismatch: " + filename)
            original.replace(path)
    elif path.is_symlink() or digest(path) != expected:
        raise ValueError("Invalid cached archive: " + filename)
    return path


def extract(archive_path, destination, prefix, include):
    with tarfile.open(archive_path, "r|gz") as source:
        for member in source:
            if not member.name.startswith(prefix) or not member.isfile():
                continue
            name = member.name[len(prefix):]
            if not name or name.startswith("/") or ".." in PurePosixPath(name).parts:
                raise ValueError("Invalid member path")
            if not include(name):
                continue
            target = destination / name
            target.parent.mkdir(parents=True, exist_ok=True)
            with source.extractfile(member) as data, target.open("wb") as output:
                shutil.copyfileobj(data, output)


def replace_once(file, old, new):
    text = file.read_text()
    if text.count(old) != 1:
        raise ValueError("Unexpected PuerTS source in " + file.name)
    file.write_text(text.replace(old, new))


def install(cache, dest):
    src = archive(cache, SOURCE)
    runtime = archive(cache, RUNTIME)
    dest.mkdir(parents=True)
    root = f"puerts-{REV}/"
    extract(src, dest, root, lambda path: path == "LICENSE")
    extract(src, dest, root + "unreal/Puerts/", lambda path: True)
    # Only V8 headers + Mac arm64 Editor and Game libraries are needed here.
    extract(runtime, dest, "Puerts/", lambda path: path.startswith((
        "ThirdParty/Include/", "ThirdParty/v8_9.4.146.24/Inc/",
        "ThirdParty/v8_9.4.146.24/Lib/macOS_arm64/", "ThirdParty/v8_9.4.146.24/Lib/macOSdylib_arm64/")))
    # Respect the framework inherited from UnrealEngine.csproj.props and use the UE 5.5+ UHT API.
    metas = dest / "Source/CSharpParamDefaultValueMetas"
    replace_once(metas / "DotNetTarget.csproj.props", """Condition="'$(UbtFrameworkRaw)' == ''">net8.0""",
                 """Condition="'$(TargetFramework)' == ''">net8.0""")
    project = metas / "CSharpParamDefaultValueMetas.ubtplugin.csproj"
    replace_once(project, """<PropertyGroup Condition=" $(EngineDir.Contains('UE_5.7')) ">""", "<PropertyGroup>")
    # .NET 10 already supplies Microsoft.CSharp. A duplicate PackageReference fails NU1510.
    replace_once(project, '<PackageReference Include="Microsoft.CSharp" Version="4.7.0" />', "")
