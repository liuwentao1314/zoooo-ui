"""Run only in the temporary UE asset project. No project assets are imported."""
import unreal as ue

package = "/ZooooUI/Materials"
name = "M_ZUIHost"
asset = ue.AssetToolsHelpers.get_asset_tools().create_asset(name, package, ue.Material, ue.MaterialFactoryNew())
if not asset:
    raise RuntimeError("Cannot create the host material in a fresh plugin")
asset.set_editor_property("material_domain", ue.MaterialDomain.MD_UI)
edit = ue.MaterialEditingLibrary
color = edit.create_material_expression(asset, ue.MaterialExpressionVectorParameter, -280, 0)
color.set_editor_property("parameter_name", "Accent")
color.set_editor_property("default_value", ue.LinearColor(0.08, 0.12, 0.8, 1))
if not edit.connect_material_property(color, "", ue.MaterialProperty.MP_EMISSIVE_COLOR):
    raise RuntimeError("Cannot connect the UI color")
edit.recompile_material(asset)
if not ue.EditorAssetLibrary.save_loaded_asset(asset, False):
    raise RuntimeError("Cannot save the host material")
ue.log("ZUI_ASSET_OK " + asset.get_path_name())
