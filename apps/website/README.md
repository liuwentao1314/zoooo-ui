# Zoooo UI 组件官网

[官网](https://liuwentao1314.github.io/zoooo-ui/) · [组件总览](https://liuwentao1314.github.io/zoooo-ui/#components) · [按钮](https://liuwentao1314.github.io/zoooo-ui/#action-button) · [登录弹窗](https://liuwentao1314.github.io/zoooo-ui/#process-login-entry) · [玻璃面板](https://liuwentao1314.github.io/zoooo-ui/#glass) · [快速开始](https://liuwentao1314.github.io/zoooo-ui/#start) · [快速开始](https://liuwentao1314.github.io/zoooo-ui/#start)

组件目录提供 32 个入口，包含 85 个可直接打开的示例。按 ⌘ K 或 Ctrl K 搜索组件名、示例 ID 或按钮类型。切换参数后，可复制当前平台的示例代码。复制链接可分享当前示例，自定义输入只保留在当前页面。

## 使用示例

- 「按钮」通过 `PlaygroundButton` 的 `kind` 切换 8 种样式，包括确认与取消、侧边栏图标和第三方登录。
- 「登录弹窗」可以从登录入口、邮箱或验证码开始，后两步可选择初始状态。按钮和登录弹窗的 React 示例提供基础用法和完整代码。
- 「玻璃面板」可以切换液态与磨砂效果。打开背景采样和折射检查背景，观察面板边缘的条纹变化。
- 在「个人名片」「相册」「照片墙」「派对大厅」等页面，通过参数栏切换场景。

## 平台与示例

| 平台 | 内容 | 验证范围 |
| --- | --- | --- |
| React | 使用 `@zoooo/react` 0.1.0 和 React 19.2 的 TSX 示例 | 浏览器实时预览和 TypeScript 检查 |
| Unreal Engine | `@zoooo/ue` 的按钮、面板、双操作对话框，以及其他界面的 Slate C++ 布局参考 | SDK 调用经过 TypeScript 检查。Slate 需要接入项目资源、回调和构建模块 |
| React Native | 原生控件的 TSX 示例 | TSX 语法检查 |
| Flutter | Material 控件的 Dart 示例 | 供原生开发参考，未做设备验证 |

在线画面由 React 渲染。登录、相册、侧边栏、派对等交互使用本地演示数据。在登录示例中输入 `654321` 通过本地验证，输入 `123456` 查看错误提示。官网使用 Playground 的头像、插图、照片、字体和图标。客厅采用 1748 × 804 的静态图，头像、Teddy 状态轮盘、派对和手机入口可操作，访客不会下载角色、客厅模型或动作文件。照片墙和相框保留独立的交互。复制的示例仍使用可替换的轻量插图。原生参考展示主要元素和部分参数，未覆盖所有动效及业务流程。

## 本地开发

在仓库根目录运行以下命令。需要 Node.js 22.12+、npm 和 GitHub Releases 网络访问。自动检查使用系统已安装的 Google Chrome。

```sh
cd apps/website
npm ci --registry=https://registry.npmjs.org/
npm run dev -- --port 4180
```

官网素材仅存放在 `gh-pages` 的 `art/demo/` 和 `art/preview.json`。它们供官网演示使用，不随 SDK 分发。第三方声明见 `art/demo/notices.txt` 和站点的 `licenses.txt`。

在 GitHub 仓库中先执行 `git fetch origin gh-pages:refs/remotes/origin/gh-pages` 获取发布分支。也可以用 `ZUI_PAGES_ART` 指向已审核的素材目录，其中应有 `demo/` 和 `preview.json`。发布构建优先使用指定目录或仓库下的 `.local/website-pages-art/`，否则读取发布分支。它会校验文件、内容指纹和模型禁用规则，校验失败时停止。更新素材时先复核使用范围、文件差异和署名，再更新 `pages-art.mjs` 中的校验值。

```sh
npm run build:pages
ZUI_PUBLIC_ONLY=1 ZUI_REQUIRE_POSTER=1 npm test
ZUI_PUBLIC_ONLY=1 npm run preview -- --port 4180
```

单独运行 `npm run build` 可生成使用内置插图的便携版。发布官网请使用 `npm run build:pages`。

`npm test` 默认临时启动构建产物，验证路由、分组搜索、参数切换、登录状态、液态玻璃、场景交互、复制、快捷键、全屏、窄屏布局及代码生成。可通过 `SITE_URL=https://liuwentao1314.github.io/zoooo-ui/ npm test` 指向已部署的同一版本。

## 维护组件

- `src/catalog.ts` 保存 ID、分组、文案和参数范围。保持已有 ID 稳定，以免破坏外部链接。
- `src/demos.tsx` 提供 SDK 示例，`src/scenes/` 维护组合场景和交互。
- `src/Preview.tsx` 和 `src/examples.ts` 引用 `apps/playground/` 中的场景绘制、透镜检查和样式文件。从仓库检出时请保留这个目录。
- `src/examples.ts` 从实际演示源码生成 React 片段，并单独生成其他平台的代码。新增条目时检查四个平台的覆盖范围并更新测试数量。
- `src/Lab.tsx` 管理参数、预览容器、导航和平台切换。`src/Copy.tsx` 负责代码高亮及剪贴板操作。
- `public/art/` 存放公开示例素材。构建时会把版权和第三方许可写入 `dist/licenses.txt`。

## 发布

网站使用相对路径与哈希路由。主分支维护源文件，GitHub Pages 从 `gh-pages` 分支根目录发布 `dist/` 的内容，包括 `.nojekyll`。更新时在独立检出目录同步产物，检查差异后正常提交并推送，保留部署历史。不要上传依赖目录、开发配置或其他项目文件。
