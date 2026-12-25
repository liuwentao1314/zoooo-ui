# Zoooo UI

[组件官网](https://liuwentao1314.github.io/zoooo-ui/) · [在线预览](https://liuwentao1314.github.io/zoooo-ui/#party-room-badges) · [全部组件](https://liuwentao1314.github.io/zoooo-ui/#components) · [网站源码与开发说明](apps/website/README.md)

用 TypeScript 在 React 和 Unreal Engine 中使用 Zoooo UI。统一 CLI 能识别当前项目，安装组件和示例，后续更新时保留应用代码。

[发行包与校验值](https://github.com/liuwentao1314/zoooo-ui/releases) · [React 示例](examples/react-vite/src/main.tsx) · [UE 示例](examples/unreal-ts/main.ts) · [MIT](LICENSE)

## 快速开始

需要 Node.js 22.12+ 和 npm。命令直接从 GitHub Releases 获取安装工具。无需配置专用 npm 源，也无需运行组件库服务。首次使用需要联网。工具会在目标项目中安装依赖，开始前请保存已有修改。

在 **已有项目根目录** 中运行一条命令。项目同时包含 React 和 UE 时请用显式的 `install react` 或 `install unreal`。

```sh
npx --yes --package=https://github.com/liuwentao1314/zoooo-ui/releases/latest/download/zoooo-cli.tgz -- zoooo-ui init
```

**更新**时使用以下命令。工具将当前发行包中的 SDK 应用到已安装的项目。为了让构建可复现，可以将 `releases/latest/download` 换成 `releases/download/v0.1.0` 锁定版本。

```sh
npx --yes --prefer-online --package=https://github.com/liuwentao1314/zoooo-ui/releases/latest/download/zoooo-cli.tgz -- zoooo-ui update
```

## React

支持 React 和 React DOM 19.2.x，目标项目使用单独的 npm 或 pnpm 锁文件。新建 React + Vite + TypeScript 项目时，目标目录不能已存在。

```sh
npx --yes --package=https://github.com/liuwentao1314/zoooo-ui/releases/latest/download/zoooo-cli.tgz -- zoooo-ui install react ./MyWebsite --new
cd MyWebsite
npm run dev
```

已有应用可把 `./MyWebsite` 换成实际路径并去掉 `--new`。CLI 识别 `src/main.tsx`、`src/main.jsx`、`src/index.tsx`、`src/index.jsx`。可以传 `--entry src/bootstrap.tsx` 或用 `--no-style` 手动引入样式。项目内 `vendor/zoooo-ui/` 中的安装包要与锁文件一起保存。

如果只想手动添加 React 依赖，也可以直接下载 React 包。这样安装时请手动引入样式，后续用相同的 npm 命令升级。

```sh
npm install https://github.com/liuwentao1314/zoooo-ui/releases/download/v0.1.0/zoooo-react.tgz
```

```tsx
import { useState } from 'react'
import { Button, Switch } from '@zoooo/react'
import '@zoooo/react/styles.css' // 在应用入口引入一次

export function Preferences() {
  const [enabled, setEnabled] = useState(true)
  return <>
    <Switch label="接收提醒" checked={enabled} onChange={setEnabled} />
    <Button label="恢复默认" onPress={() => setEnabled(true)} />
  </>
}
```

`Dialog` 和 `ThreeActionDialog` 分别提供双操作和三操作弹窗。`Button` 是通用按钮，`PlaygroundButton` 按 `kind` 选择专用按钮。参考 [公共导出](packages/react/sdk/public.ts) 和 [扩展控件](packages/react-extensions/index.tsx)。项目自行提供图片、纹理及字体。液态玻璃开关使用动态加载的渲染模块，示例构建会提示该模块超过 500 kB。

## Unreal Engine

当前已适配 Apple Silicon Mac、UE 5.8、Xcode、Metal、Python 3.11+ 和 curl。通过 `UE_ROOT` 或 `--engine` 指定包含 Engine 目录的引擎根目录。已有项目需包含同名 C++ Editor Target，安装前先关闭该项目的 UE 编辑器。

```sh
npx --yes --package=https://github.com/liuwentao1314/zoooo-ui/releases/latest/download/zoooo-cli.tgz -- zoooo-ui install unreal ./MyGame --new
```

传入游戏目录或 `.uproject` 路径并去掉 `--new` 即可接入已有项目。`zoooo-ue.tgz` 是仅包含 UE 适配器的另一个安装入口，可替换上述 URL 中的 `zoooo-cli.tgz`。初次安装从 GitHub 下载有固定摘要的 PuerTS 和 V8，生成材质，安装插件，更新项目插件与打包设置，编译 TypeScript 及 Editor。加 `--no-build` 仅跳过最后的 C++ 编译。

点击 Play 后会自动展示示例。请将 `TypeScript/ZooooUI/main.ts` 替换为业务入口。修改 TS 后，可重新运行 `init` 编译。当前支持按钮、面板及双操作弹窗，玻璃使用背景模糊。该适配器没有覆盖 React 的全部组件。

```ts
import { Button, Dialog, UI } from '@zoooo/ue'

UI.setCursorVisible(true)
Button.show({
  text: 'Leave',
  onPress: () => Dialog.show({
    title: 'Leave this room?',
    material: 'glass',
    actions: [{ text: 'Stay' }, { text: 'Leave', type: 'destructive' }]
  })
})
```

`update` 校验 `zoooo-ui.json` 中的文件摘要并更新核心插件和 TS 桥接。手动改过的受管文件、有冲突的 PuerTS 及不兼容的文件布局会让工具停止。用户 TS 保留。TS 编译失败会回滚受管插件。原生编译失败会保留安装结果和日志供排查。默认日志与下载缓存放在 `~/.cache/zoooo-ui/unreal/`，可用 `ZOOOO_UI_HOME` 指定缓存根目录。

## 从源码构建

```sh
npm ci --ignore-scripts
npm test
npm run cli:pack
```

输出目录为 `.local/cli/build-*/release/`。在其中运行 `shasum -a 256 -c SHA256SUMS` 核对三个压缩包。也可以将 `.tgz` 下载到其他电脑后用 `npx --yes --package=./zoooo-cli.tgz -- zoooo-ui init` 安装。CLI 内置编译器，React 应用仍需能获取公共依赖，UE 需要本地引擎及 PuerTS 下载地址可用。Chrome 模拟触控和 Mac Editor 测试不代表移动设备或其他操作系统已验收。

## 许可

Zoooo UI 自有代码使用 [MIT](LICENSE)，署名 Zoooo UI contributors。[第三方声明](THIRD_PARTY_NOTICES.md) 列出了随包组件和独立依赖。
