"""Offline SDK tests. The separate verify-ts command exercises real UE and Slate."""
from pathlib import Path
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools/unreal"))
import install
import verify_ts


class InstallTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.tmp = Path(temp.name)
        self.root = self.tmp / "New Game"
        self.project = self.root / "NewGame.uproject"
        install.blank(self.project)

    def test_blank_game_has_no_scripting_or_sdk_dependencies(self):
        self.assertNotIn("Plugins", json.loads(self.project.read_text()))
        sources = "".join(p.read_text() for p in (self.root / "Source").rglob("*") if p.is_file())
        for token in ("Puerts", "ZooooUI", "Slate"):
            self.assertNotIn(token, sources)
        with self.assertRaises(RuntimeError):
            install.blank(self.project)

    def test_merge_preserves_existing_project_settings(self):
        data = json.loads(self.project.read_text())
        original = {"Name": "CustomPlugin", "Enabled": True, "Other": [1, 2]}
        data["Plugins"] = [original, {"Name": "Puerts", "Enabled": True}]
        updated = install.descriptor(install.descriptor(data))
        self.assertEqual(updated["Plugins"][0], original)
        self.assertEqual(len(updated["Plugins"]), 4)
        ini = "[Other]\r\n+Keep=1\r\n" + install.SECTION + "\r\nX=2\r\n[After]\r\nY=3"
        output = install.settings(ini)
        self.assertTrue(output.endswith("[After]\r\nY=3"))
        self.assertEqual(install.settings(output), output)
        self.assertIn("X=2\r\n+Directories", output)
        self.assertIn("+Keep=1", output)

    def test_conflicts_stop_before_writing(self):
        content = self.project.read_bytes()
        (self.root / install.SCRIPT).mkdir(parents=True)
        with self.assertRaisesRegex(RuntimeError, "overwrite"):
            install.install(self.project, None, self.tmp)
        self.assertEqual(self.project.read_bytes(), content)
        data = json.loads(content)
        data["Plugins"] = [{"Name": "Puerts", "Enabled": False}]
        with self.assertRaisesRegex(RuntimeError, "disabled"):
            install.descriptor(data)
        with self.assertRaisesRegex(RuntimeError, "different"):
            install.descriptor({"EngineAssociation": "5.7"})

    def test_symlink_and_parent_rejected(self):
        (self.root / "Plugins").symlink_to(self.tmp)
        with self.assertRaisesRegex(RuntimeError, "symlink"):
            install.install(self.project, None, self.tmp)
        with self.assertRaisesRegex(RuntimeError, "Unsafe"):
            install.guard(self.root, ["../somewhere"])

    def test_failed_commit_restores_existing_files(self):
        stage = self.tmp / "stage"
        stage.mkdir()
        for name in ("sdk", "settings.ini", "project"):
            (stage / name).write_text("new")
        (self.root / "settings.ini").write_text("old")
        (self.root / "project").write_text("changed concurrently")
        with self.assertRaisesRegex(RuntimeError, "changed"):
            install.commit(self.root, stage, ["sdk"], {"settings.ini": b"old", "project": b"old"})
        self.assertEqual((self.root / "settings.ini").read_text(), "old")
        self.assertFalse((self.root / "sdk").exists())
        self.assertEqual((self.root / "project").read_text(), "changed concurrently")

    def test_npx_package_scope_does_not_turn_the_bridge_into_esm(self):
        package = self.tmp / "node_modules/@zoooo/cli"
        plugin = package / "packages/unreal-ts"
        shutil.copytree(install.PLUGIN, plugin)
        (package / "package.json").write_text('{"type":"module"}')
        stage = self.tmp / "npx-stage"
        with patch.object(install, "PLUGIN", plugin):
            install.stage_sdk(stage, self.tmp)
        js = stage / install.SDK / "Content/JavaScript/index.js"
        subprocess.run(["node", install.ROOT / "tests/unreal_sdk.mjs", js], check=True)

    def test_compile_import_and_preserve_edits(self):
        def fake_puerts(cache, dest):
            scripts = dest / install.PUERTS_JS
            scripts.mkdir(parents=True)
            (scripts / "argv.js").write_text("fixture")

        def fake_core(engine, out, plugins):
            plugin = plugins / "ZooooUI"
            plugin.mkdir()
            (plugin / "ZooooUI.uplugin").write_text("{}")
            return {"version": "test"}

        with patch.object(install.puerts, "install", fake_puerts), patch.object(install, "install_core", fake_core):
            install.install(self.project, None, self.tmp)
        self.assertIn('require("@zoooo/ue")', (self.root / install.RUNTIME / "main.js").read_text())
        entry = self.root / install.SCRIPT / "main.ts"
        entry.write_text("""import { Button, Dialog } from '@zoooo/ue'
Button.show({text: 'Edited by game'})
// @ts-expect-error a button always has text
Button.show({focus: true})
// @ts-expect-error the current SDK requires exactly two actions
Dialog.show({title:'Check', actions:[{text:'one'}]})
""")
        saved = entry.read_bytes()
        out = self.tmp / "second"
        out.mkdir()
        install.install(self.project, None, out, refresh=True)
        self.assertEqual(entry.read_bytes(), saved)
        self.assertIn("Edited by game", (self.root / install.RUNTIME / "main.js").read_text())
        sdk = self.root / install.SDK / "Content/JavaScript/index.js"
        subprocess.run(["node", install.ROOT / "tests/unreal_sdk.mjs", sdk], check=True)

        def next_core(engine, out, plugins):
            descriptor = plugins / "ZooooUI/ZooooUI.uplugin"
            descriptor.parent.mkdir()
            descriptor.write_text('{"Version": 2}')
            return {"version": "next"}

        core = self.root / "Plugins/ZooooUI/ZooooUI.uplugin"
        lock = self.root / install.LOCK
        with patch.object(install, "install_core", next_core):
            before = lock.read_bytes()
            entry.write_text("const bad: number = 'text'")
            broken = self.tmp / "broken"
            broken.mkdir()
            with self.assertRaisesRegex(RuntimeError, "consumer.log"):
                install.install(self.project, "test-engine", broken, update=True)
            self.assertEqual(core.read_text(), "{}")
            self.assertEqual(lock.read_bytes(), before)
            self.assertEqual(entry.read_text(), "const bad: number = 'text'")
            entry.write_bytes(saved)
            success = self.tmp / "success"
            success.mkdir()
            install.install(self.project, "test-engine", success, update=True)
            self.assertEqual(json.loads(core.read_text())["Version"], 2)
            self.assertEqual(json.loads(lock.read_text())["version"], "next")
            self.assertEqual(entry.read_bytes(), saved)
        sdk.write_text("user changes")
        with self.assertRaisesRegex(RuntimeError, "changed"):
            install.install(self.project, None, out, refresh=True)
        self.assertEqual(sdk.read_text(), "user changes")

    def test_verification_rejects_partial_logs(self):
        with self.assertRaisesRegex(RuntimeError, "Unexpected Slate"):
            verify_ts.validate("ZUI_TS loaded @zoooo/ue entry=main.js\nZUI_TS_STEP 0 PASS", self.root)


if __name__ == "__main__":
    unittest.main()
