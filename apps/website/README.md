# Zoooo UI 组件官网

[官网](https://liuwentao1314.github.io/zoooo-ui/) · [组件总览](https://liuwentao1314.github.io/zoooo-ui/#components) · [状态标签](https://liuwentao1314.github.io/zoooo-ui/#party-room-badges) · [快速开始](https://liuwentao1314.github.io/zoooo-ui/#start)

网站收录 89 个 Playground 条目和一个三按钮确认弹窗，包含基础控件、组合演示与设计规范。使用搜索框或 ⌘ K / Ctrl K 定位条目。切换主题、语言、状态等参数后，选择目标平台并复制代码。链接保留组件 ID，输入的文案留在本次预览中。

## 平台与示例

| 平台 | 内容 | 验证范围 |
| --- | --- | --- |
| React | 使用 `@zoooo/react` 0.1.0 和 React 19.2 的 TSX 示例 | 浏览器实时预览和 TypeScript 检查 |
| Unreal Engine | `@zoooo/ue` 的按钮、面板、双操作对话框，以及其他界面的 Slate C++ 布局参考 | SDK 调用经过 TypeScript 检查。Slate 需要接入项目资源、回调和构建模块 |
| React Native | 原生控件的 TSX 示例 | TSX 语法检查 |
| Flutter | Material 控件的 Dart 示例 | 供原生开发参考，未做设备验证 |

在线画面由 React 渲染。登录、相册、侧边栏、派对等交互使用本地演示数据。验证码为 `123456`。公开演示使用独立的插画，复制的示例可引用站点的 `art/` 目录，也可以替换为自己的资源。原生参考展示主要元素和部分参数，未覆盖所有动效及业务流程。

## 本地开发

在仓库根目录运行以下命令。需要 Node.js 22.12+、npm 和 GitHub Releases 网络访问。自动检查使用系统已安装的 Google Chrome。

```sh
cd apps/website
npm ci --registry=https://registry.npmjs.org/
npm run dev -- --port 4180
```

生成与验证发布版时运行以下命令。

```sh
npm run build
npm test
npm run preview -- --port 4180
```

`npm test` 默认临时启动构建产物，验证路由、参数、复制、快捷键、全屏、窄屏布局及代码生成。可通过 `SITE_URL=https://liuwentao1314.github.io/zoooo-ui/ npm test` 指向已部署的同一版本。

## 维护组件

- `src/catalog.ts` 保存 ID、分组、文案和参数范围。保持已有 ID 稳定，以免破坏外部链接。
- `src/demos.tsx` 中每个命名导出都是独立示例。仅依赖传入配置与直接导入的 React、SDK 符号，方便提取可复制的代码。
- `src/examples.ts` 从实际演示源码生成 React 片段，并单独生成其他平台的代码。新增条目时检查四个平台的覆盖范围并更新测试数量。
- `src/Lab.tsx` 管理参数、预览容器、导航和平台切换。`src/Copy.tsx` 负责代码高亮及剪贴板操作。
- `public/art/` 存放公开示例素材。构建时会把版权和第三方许可写入 `dist/licenses.txt`。

## 发布

网站使用相对路径与哈希路由。主分支维护源文件，GitHub Pages 从 `gh-pages` 分支根目录发布 `dist/` 的内容，包括 `.nojekyll`。更新时在独立检出目录同步产物，检查差异后正常提交并推送，保留部署历史。不要上传依赖目录、开发配置或其他项目文件。
