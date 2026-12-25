using UnrealBuildTool;

public class ZooooUITs : ModuleRules
{
    public ZooooUITs(ReadOnlyTargetRules target) : base(target)
    {
        PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
        PrivateDependencyModuleNames.AddRange(new[] {
            "Core", "CoreUObject", "Engine", "Slate", "SlateCore", "InputCore",
            "JsEnv", "Projects", "ZooooUIRuntime"
        });
        RuntimeDependencies.Add("$(PluginDir)/Content/JavaScript/index.js", StagedFileType.UFS);
    }
}
