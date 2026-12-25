using UnrealBuildTool;

public class ZooooUIRuntime : ModuleRules
{
    public ZooooUIRuntime(ReadOnlyTargetRules target) : base(target)
    {
        PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
        PublicDependencyModuleNames.AddRange(new[] { "Core", "CoreUObject", "Engine", "Slate", "SlateCore", "InputCore" });
        PrivateDependencyModuleNames.AddRange(new[] { "Projects", "JsEnv" });
        RuntimeDependencies.Add("$(PluginDir)/Content/JavaScript/ZUIHost.js", StagedFileType.UFS);
    }
}
