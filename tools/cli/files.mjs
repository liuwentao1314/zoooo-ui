// Only these files may travel with an installer. UE assets are built on the target Mac.
export const unreal = [
  'tools/unreal/install.py', 'tools/unreal/puerts.py', 'tools/unreal/plugin.py', 'tools/unreal/make_material.py',
  'examples/unreal-ts/main.ts', 'examples/unreal-ts/tsconfig.json',
  'packages/unreal/ZooooUI.uplugin', 'packages/unreal/TypeScript/ZUIHost.ts',
  'packages/unreal/TypeScript/tsconfig.json',
  ...['ZooooUIRuntime.Build.cs', 'Public/ZUIHostView.h', 'Public/ZUIControls.h',
    'Private/ZUIHostView.cpp', 'Private/ZUIControls.cpp'].map(name => 'packages/unreal/Source/ZooooUIRuntime/' + name),
  'packages/unreal-ts/ZooooUITs.uplugin', 'packages/unreal-ts/SDK/index.ts', 'packages/unreal-ts/SDK/tsconfig.json',
  ...['ZooooUITs.Build.cs', 'Private/ZUIScriptSubsystem.h', 'Private/ZUIScriptSubsystem.cpp',
    'Private/Tests/ZUIScriptSmoke.cpp'].map(name => 'packages/unreal-ts/Source/ZooooUITs/' + name)
]
export const shared = ['tools/cli/zoooo.mjs', 'tools/cli/release.json', 'tools/web/sdk.mjs']
export const react = [
  'tools/web/install.mjs',
  ...['.gitignore', 'index.html', 'package.json', 'tsconfig.json', 'src/main.tsx', 'src/Coast.tsx', 'src/app.css']
    .map(name => 'examples/react-vite/' + name)
]
