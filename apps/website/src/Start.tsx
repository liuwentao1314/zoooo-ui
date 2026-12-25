import { useState } from 'react'
import { ArrowUpRight, ChevronRight, Package, Terminal } from 'lucide-react'
import { CopyButton, Source } from './Copy'
import { repo } from './examples'

export default function Start() {
  const [ue, switchTo] = useState(false)
  const [mode, set] = useState(0)
  const cmd =
    'npx --yes ' +
    (mode === 2 ? '--prefer-online ' : '') +
    '--package=' +
    repo +
    '/releases/latest/download/zoooo-cli.tgz -- zoooo-ui '
  const text =
    cmd +
    [
      'init',
      ue
        ? 'install unreal ./MyGame --new'
        : 'install react ./MyWebsite --new\ncd MyWebsite\nnpm run dev',
      'update'
    ][mode]
  const example = ue
    ? `import { Button, UI } from '@zoooo/ue'

UI.setCursorVisible(true)
Button.show({ text: 'Hello Zoooo UI', onPress: () => Button.hide() })`
    : `import { Button } from '@zoooo/react'
import '@zoooo/react/styles.css'

export default function App() {
  return <Button label="Hello Zoooo UI" onPress={() => alert('Hello!')} />
}`
  const panel = (text: string, lang: string, title: string) => (
    <div className="box">
      <div className="bar">
        <strong>
          {lang === 'shell' ? <Terminal size={16} /> : <Package size={16} />}
          {title}
        </strong>
        <CopyButton text={text} />
      </div>
      <Source text={text} lang={lang} />
    </div>
  )
  return (
    <article className="start wrap">
      <div className="crumb">
        <a href="#home">首页</a>
        <ChevronRight size={14} />
        快速开始
      </div>
      <h1>快速开始</h1>
      <p>通过 GitHub Releases 安装 Zoooo UI。准备好 Node.js 22.12+ 和 npm，首次安装需要联网。</p>
      <div className="filters">
        {['React', 'Unreal Engine'].map((s, i) => (
          <button key={s} aria-pressed={ue === !!i} onClick={() => switchTo(!!i)}>
            {s}
          </button>
        ))}
      </div>
      <h2>1. 安装组件库</h2>
      <p>
        {ue
          ? '当前支持 Apple Silicon Mac、UE 5.8、Xcode、Metal 与 Python 3.11+。设置 UE_ROOT 指向引擎根目录，接入已有 C++ 工程前请关闭该工程的编辑器。'
          : '适用于 React 和 React DOM 19.2.x。CLI 自动识别常用应用入口，项目使用单独的 npm 或 pnpm 锁文件。'}
      </p>
      <div className="switcher">
        {['已有项目', '新建项目', '更新版本'].map((m, i) => (
          <button key={m} onClick={() => set(i)} aria-pressed={mode === i}>
            {m}
          </button>
        ))}
      </div>
      {panel(text, 'shell', mode === 1 ? '在目标父目录运行' : '在项目根目录运行')}
      <p>
        {mode === 1
          ? '命令会创建新目录，请使用尚未被占用的项目名称。'
          : '运行前请保存当前编辑。安装工具会更新项目配置和依赖。'}
      </p>
      <h2>2. 使用第一个组件</h2>
      <p>
        {ue
          ? '在插件提供的 TypeScript 入口中调用 Button。'
          : '将以下代码放入 App.tsx。如果应用入口已加载样式，可省略 CSS 导入。'}
      </p>
      {panel(example, ue ? 'typescript' : 'tsx', ue ? 'TypeScript' : 'App.tsx')}
      <h2>3. 试试其他组件</h2>
      <p>
        前往<a href="#action-button">操作按钮</a>调整参数，再切换代码平台。UE SDK 当前提供 Button、Panel
        和双操作 Dialog。其余 UE、React Native 和 Flutter 示例供原生界面开发参考。
      </p>
      <a href={repo + '#readme'} target="_blank" rel="noreferrer" className="jump">
        查看完整安装文档 <ArrowUpRight size={16} />
      </a>
    </article>
  )
}
