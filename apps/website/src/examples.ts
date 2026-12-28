import source from './demos.tsx?raw'
import { buttonKinds, previewColor, type Config, type Entry } from './catalog'
import diagnostics from '../../playground/diagnostics.ts?raw'
import sceneSource from '../../playground/scene.ts?raw'
import stageCss from '../../playground/preview.css?raw'
import controlCss from '../../playground/controls.css?raw'

export const repo = 'https://github.com/liuwentao1314/zoooo-ui'
export const base = 'https://liuwentao1314.github.io/zoooo-ui/'
export const platforms = ['React', 'Unreal Engine', 'React Native', 'Flutter']
export const zhStates = ['等待中', '进行中', '我创建的', '收到邀请', '最近加入', '私密']
export const enStates = ['Waiting', 'Playing', 'Created', 'Invites', 'Recent', 'Private']
export const quote = (s: string) => JSON.stringify(s)
const colors = ['#6BF26E', '#FDC651', '#74C7FF', '#FFACD2', '#DEDEE0', '#536283']

import catalogText from './catalog.ts?raw'
const sceneFiles = import.meta.glob<string>('./scenes/*.{tsx,css}', {
  query: '?raw',
  import: 'default',
  eager: true
})
function sceneCode(item: Entry, p: Config) {
  const files = (name: string) => sceneFiles['./scenes/' + name] || ''
  const home = item.demo === 'Menu'
  const body =
    files(item.demo + '.tsx') +
    (home ? '\n' + files('Lobby.tsx').replace("import * as React from 'react'", '') : '')
  const dock = body.includes("from './Dock'")
  const helpers = dock ? files('Dock.tsx').replace("import * as React from 'react'", '') : ''
  const component = body.replace(/^import .*from ['"]\.\.?\/.*$/gm, '')
  const config = catalogText.match(/export type Config = \{[\s\S]*?\n\}/)![0]
  const settings = JSON.stringify(
    {
      ...p,
      art: base + 'art/',
      assets: {},
      paragraphs: [],
      scrollDemo: undefined,
      restartTimer: undefined,
      refreshAttempt: undefined
    },
    null,
    2
  )
  const color = previewColor(item, p)
  const draw = p.glass || color
  const css =
    stageCss +
    (dock ? files('Dock.css') : '') +
    files(item.demo + '.css') +
    (home ? files('Lobby.css') : '')
  const style = '@scope (.zui-example) { * {box-sizing:border-box} p{margin:0} ' + css + '}'
  const tag = '<' + item.demo + ' {...settings}/>'
  const content = p.glass ? '<LiquidGlassProvider source={scene}>' + tag + '</LiquidGlassProvider>' : tag
  return `import '@zoooo/react/styles.css'
${p.glass ? "import { LiquidGlassProvider } from '@zoooo/react'" : ''}
${component}
${helpers}
${config}
const settings:Config = ${settings}
export default function Demo() {
 ${
   draw
     ? `const scene = React.useRef<HTMLCanvasElement>(null)
 React.useLayoutEffect(()=>paintScene(scene.current!, ${color}, ${p.stripes}),[])`
     : ''
 }
 return <div className="zui-example">
   <style>{previewStyles}</style>
   <div className="demo original" data-zui-stage="" data-palette="${p.theme}" data-theme="light" style={{width:874,height:402,position:'relative'}}>
   ${draw ? '<canvas ref={scene} className="scene" width={1280} height={760} aria-hidden="true" />' : ''}
   ${content}
   </div>
 </div>
}
${draw ? sceneSource : ''}
const previewStyles=${quote(style)}`
}

export function reactCode(item: Entry, p: Config) {
  if (sceneFiles['./scenes/' + item.demo + '.tsx']) return sceneCode(item, p)
  const start = source.indexOf('export function ' + item.demo + '(')
  if (start === -1) throw new Error(item.id)
  const body = source.slice(source.indexOf('{', start) + 1, source.indexOf('\n}', start))
  const imports = Array.from(source.matchAll(/import \{([^}]+)\} from '([^']+)'/g), ([, list, from]) => {
    if (from.startsWith('.')) return ''
    const used = list
      .split(',')
      .filter((x) => x.trim())
      .map((x) => x.trim())
      .filter((x) => new RegExp('\\b' + x + '\\b').test(body))
    return used.length ? `import { ${used.join(', ')} } from '${from}'\n` : ''
  }).join('')
  // Fixture data never goes into a copyable example. A public example uses its
  // own artwork and can supply its own sprite URLs through the same slots.
  const props = Object.entries({ ...p, art: base + 'art/', assets: {}, paragraphs: [] })
    .filter(([key]) => new RegExp('\\bp\\.' + key + '\\b').test(body))
    .map(([key, val]) => {
      const cast =
        key === 'theme'
          ? " as 'light' | 'dark'"
          : key === 'login'
            ? ' as const'
            : key === 'assets'
              ? ' as Record<string, string>'
              : key === 'paragraphs'
                ? ' as string[]'
                : ''
      return `    ${key}: ${JSON.stringify(val)}${cast}`
    })
  const component = `{
  const p = {
${props.join(',\n')}
  }${body}
}`
  const header = imports + "import '@zoooo/react/styles.css'\n"

  const color = previewColor(item, p)
  const draw = color || p.glass || item.demo === 'Glass'
  const css = stageCss + (body.includes('demo-') || body.includes('control-samples') ? controlCss : '')
  const styles = '@scope (.zui-example) { * {box-sizing:border-box} p {margin:0} ' + css + '}'
  const canvas = draw
    ? '<canvas ref={scene} className="scene" width={1280} height={760} aria-hidden="true" />'
    : ''
  const content = p.glass
    ? '<LiquidGlassProvider source={scene}><Content /></LiquidGlassProvider>'
    : '<Content />'
  return `${header}${draw ? "import * as React from 'react'\n" : ''}${p.glass ? "import { LiquidGlassProvider } from '@zoooo/react'\n" : ''}
function Content() ${component}

export default function Demo() {${
    draw
      ? `
  const scene = React.useRef<HTMLCanvasElement>(null)
  React.useLayoutEffect(() => paintScene(scene.current!, ${color}, ${p.stripes}), [])`
      : ''
  }
  return (
    <div className="zui-example">
      <style>{previewStyles}</style>
      <div className="demo${item.demo === 'Glass' ? '' : ' original'}" data-zui-stage="" data-theme="light"
        data-palette="${p.theme}" style={{height:402}}>
        ${canvas}
        ${content}
      </div>
    </div>
  )
}
${draw ? '\n' + sceneSource.replace('export function paintScene', 'function paintScene') : ''}
${item.demo === 'Toggle' ? diagnostics.replaceAll('export function', 'function') : ''}
const previewStyles = ${quote(styles)}`
}

// A copyable SDK call without the preview canvas or the surrounding gallery.
export function usageCode(item: Entry, p: Config) {
  const language = p.en ? 'en-US' : 'zh-CN'
  const text = '{' + quote(p.text) + '}'
  if (p.login) {
    // The material preview also needs the backdrop canvas. Keep it in the full example.
    if (p.glass) return
    const preset = Object.entries(p.login)
      .filter(([, v]) => v !== undefined)
      .map(([name, v]) => name + ': ' + JSON.stringify(v))
      .join(',\n          ')
    return `import { LoginDialog, type LoginDialogProps } from '@zoooo/react'
import '@zoooo/react/styles.css'

type Actions = Pick<LoginDialogProps,
  'onRequestCode' | 'verify' | 'onVerified' | 'onDismiss' | 'onDocument'>

export default function Demo(actions: Actions) {
  return (
    <div style={{ position: 'relative', height: 402 }}>
      <LoginDialog
        {...actions}
        brand=${text}
        language="${language}"
        theme="${p.theme}"
        initial={{
          ${preset}
        }}
      />
    </div>
  )
}`
  }
  const kind = buttonKinds[item.id]
  if (!kind) return
  const props = [`kind="${kind}"`, `theme="${p.theme}"`]
  if ((p.flag && kind !== 'album-add' && kind !== 'provider') || (kind === 'pair' && p.pick === 2))
    props.push('disabled')
  const click = 'onClick={() => console.log("click")}'
  let setup = ''
  switch (kind) {
    case 'pair':
      // The comparison grid and the standalone secondary / destructive actions use different markup.
      if (p.pick >= 5) return
      if (p.pick === 1) props.push('pressed')
      if (p.pick === 4) props.push('hit')
      props.push(
        `cancel="${p.en ? 'Cancel' : '取消'}"`,
        'confirm=' + text,
        'onCancel={() => console.log("cancel")}',
        'onConfirm={() => console.log("confirm")}'
      )
      break
    case 'album-add':
      setup = `  const [compact, setCompact] = useState(${p.flag})\n`
      props.push(
        `language="${language}"`,
        'compact={compact}',
        'onExpand={() => setCompact(false)}',
        'onAdd={() => console.log("add")}'
      )
      break
    case 'sidebar':
      props.push(
        `action="${['more', 'more', 'back', 'remove', 'close'][p.pick]}"`,
        'label=' + text,
        `icon="${['…', '…', '‹', '−', '×'][p.pick]}"`,
        click
      )
      break
    case 'party':
      props.push('action="create"', 'label=' + text, click)
      break
    case 'process':
      props.push('children=' + text, click)
      break
    case 'provider':
      if (p.flag) return
      props.push('label=' + text, 'icon="A"', click)
      break
    case 'home':
      props.push('label=' + text, 'icon="◧"', click)
      break
    case 'close':
      props.push('label=' + text, click)
      break
  }
  return `${setup ? "import { useState } from 'react'\n" : ''}import { PlaygroundButton } from '@zoooo/react'
import '@zoooo/react/styles.css'

export default function Demo() {
${setup}  return (
    <PlaygroundButton
      ${props.join('\n      ')}
    />
  )
}`
}

// Only publish calls to SDK methods present in the tagged release.
export function unrealCode(item: Entry, p: Config) {
  const title = quote(p.text)
  const material = p.glass ? 'glass' : 'solid'
  if (item.demo === 'Action' && !p.flag)
    return `import { Button, UI } from '@zoooo/ue'

UI.setCursorVisible(true)
Button.show({
  text: ${title},
  type: '${p.pick === 6 ? 'secondary' : p.pick === 7 ? 'destructive' : 'primary'}',
  onPress: () => Button.hide()
})`
  if (item.demo === 'Confirm' && p.id !== 'confirmation-three')
    return `import { Dialog, UI } from '@zoooo/ue'

UI.setCursorVisible(true)
Dialog.show({
  title: ${title},
  material: '${material}',
  actions: [
    { text: '${p.en ? 'Cancel' : '取消'}' },
    { text: '${p.en ? 'Confirm' : '确认'}', type: 'primary' }
  ]
})`
  if (item.demo === 'Glass')
    return `import { Panel } from '@zoooo/ue'

Panel.show({ title: ${title}, material: '${material}' })`
}

export function samples(item: Entry, p: Config, platform: number) {
  if (!platform) return { lang: 'tsx', kind: 'React · TSX', text: reactCode(item, p) }
  const sdk = platform === 1 && unrealCode(item, p)
  if (sdk) return { lang: 'typescript', kind: 'UE SDK · TypeScript', text: sdk }
  const d = item.demo
  const btn = [
    'Action',
    'Pill',
    'Provider',
    'Close',
    'Home',
    'SideButton',
    'LobbyActions',
    'AlbumAdd',
    'Phone'
  ].includes(d)
  const toggle = ['Toggle', 'Consent'].includes(d)
  const field = ['Input', 'Code', 'Login'].includes(d) || p.id === 'user-card-name'
  const picture = ['Thumbnail', 'Avatar', 'Print', 'Account', 'Wall', 'Select', 'Pass', 'Room'].includes(
    d
  )
  const labels = [...(p.en ? enStates : zhStates)]
  labels[Math.max(p.pick - 1, 0)] = p.text
  const tags = labels
    .map((label, i) => ({ label, bg: colors[i], fg: i === 5 ? '#FFFFFF' : '#121421' }))
    .filter((_, i) => !p.pick || i === p.pick - 1)
  const actions = p.en ? ['Cancel', 'Confirm', 'Discard'] : ['取消', '确认', '放弃']
  const dialog = d === 'Confirm'
  if (p.id !== 'confirmation-three') actions.pop()
  const many =
    d === 'Members' ||
    d === 'Settings' ||
    d === 'Album' ||
    d === 'Lobby' ||
    d === 'Tabs' ||
    d === 'PartyTabsDemo' ||
    d === 'Menu'
  const options =
    d === 'Members'
      ? ['Momo', 'Robin', 'Timo', 'Charlie']
      : d === 'Settings'
        ? p.en
          ? ['Music', 'Notifications']
          : ['背景音乐', '消息提醒']
        : d === 'Album'
          ? Array.from({ length: 9 }, (_, i) => p.text + ' ' + (i + 1))
          : d === 'Tabs'
            ? [p.en ? 'Privacy' : '隐私政策']
            : d === 'Menu'
              ? p.en
                ? ['Wardrobe', 'Music', 'Album', 'Settings']
                : ['衣橱', '音乐', '相册', '设置']
              : p.en
                ? ['My parties', 'History']
                : ['我的派对', '历史派对']
  const dark = p.theme === 'dark'
  const fg = dark ? '#F6F7FE' : '#1B1D24'
  const bg = dark ? '#303448' : '#EDF1F8'
  const disabled = p.flag && item.flag?.includes('禁用') === true
  const image =
    base +
    'art/' +
    (['Avatar', 'Account', 'Pass'].includes(d) ? 'pal' : 'bay') +
    ((item.range === '形象编号' ? p.value - 1 : p.pick) % 4) +
    '.png'
  const text = d === 'Indicators' ? p.text + ' ' + p.value + '/30' : p.text

  if (platform === 1) {
    const label = (v: string) => `FText::FromString(TEXT(${quote(v)}))`
    const row = (s: string) => `SNew(STextBlock).Text(${label(s)})`
    const action = (s: string) => `SNew(SButton).Text(${label(s)}).IsEnabled(${!disabled})`
    const group = (nodes: string[]) =>
      'SNew(SVerticalBox)\n' +
      nodes.map((n) => `    + SVerticalBox::Slot().AutoHeight().Padding(4) [ ${n} ]`).join('\n')
    const paint = (color: string) =>
      `FLinearColor::FromSRGBColor(FColor::FromHex(TEXT("${color.slice(1)}")))`
    const badge = (tag: (typeof tags)[number]) => `SNew(SBorder)
        .BorderImage(FCoreStyle::Get().GetBrush("WhiteBrush"))
        .BorderBackgroundColor(${paint(tag.bg)})
        .Padding(FMargin(8,4))
        [ ${row(tag.label)}.ColorAndOpacity(${paint(tag.fg)}) ]`
    const expr =
      d === 'Badges'
        ? group(tags.map(badge))
        : dialog
          ? group([row(text), ...actions.map(action)])
          : btn
            ? action(text)
            : toggle
              ? `SNew(SCheckBox).IsChecked(ECheckBoxState::${p.flag ? 'Checked' : 'Unchecked'}) [ ${row(text)} ]`
              : field
                ? `SNew(SEditableTextBox).Text(${label(text)})`
                : d === 'Loading'
                  ? group([
                      row(text),
                      `SNew(SProgressBar).Percent(TOptional<float>(${(p.value / 100).toFixed(2)}f))`
                    ])
                  : many
                    ? group([row(text), ...options.map(action)])
                    : picture
                      ? group(['SNew(SImage).Image(ImageBrush)', row(text)])
                      : `SNew(SBorder).Padding(12).BorderBackgroundColor(${paint(bg)}) [ ${row(text)}.ColorAndOpacity(${paint(fg)}) ]`
    const headers = {
      SBorder: 'Widgets/Layout/SBorder.h',
      SButton: 'Widgets/Input/SButton.h',
      SCheckBox: 'Widgets/Input/SCheckBox.h',
      SEditableTextBox: 'Widgets/Input/SEditableTextBox.h',
      SImage: 'Widgets/Images/SImage.h',
      SProgressBar: 'Widgets/Notifications/SProgressBar.h',
      STextBlock: 'Widgets/Text/STextBlock.h',
      SVerticalBox: 'Widgets/SBoxPanel.h',
      FCoreStyle: 'Styling/CoreStyle.h'
    }
    const inc = Object.entries(headers)
      .filter(([name]) => expr.includes(name))
      .map(([, file]) => file)
    return {
      lang: 'cpp',
      kind: 'Slate · C++',
      text: `${inc.map((header) => '#include "' + header + '"').join('\n')}

TSharedRef<SWidget> Make${item.name}(${picture ? 'const FSlateBrush* ImageBrush' : ''})
{
    return ${expr};
}`
    }
  }

  if (platform === 2) {
    const button = (
      label: string
    ) => `<Pressable disabled={${disabled}} onPress={() => setValue(${quote(label)})}
        style={{ padding: 12, borderRadius: 24, backgroundColor: '#365CFF', opacity: ${disabled ? 0.5 : 1} }}>
        <Text style={{color:'white'}}>{${quote(label)}}</Text>
      </Pressable>`
    const title = `<Text style={{color:'${fg}', fontSize:${item.range === '字号' ? p.value : 16}}}>{${quote(text)}}</Text>`
    const content =
      d === 'Badges'
        ? tags
            .map(
              (tag) => `<Text style={{color:'${tag.fg}',backgroundColor:'${tag.bg}',
        borderRadius:11, paddingVertical:4, paddingHorizontal:8, overflow:'hidden'}}>
        {${quote(tag.label)}}
      </Text>`
            )
            .join('\n      ')
        : toggle
          ? `${title}
      <Switch value={checked} onValueChange={setChecked}/>`
          : field
            ? `<TextInput defaultValue={${quote(text)}} style={{padding:12,color:'${fg}',backgroundColor:'${bg}'}}
        keyboardType="${d === 'Code' ? 'number-pad' : 'default'}"/>`
            : btn
              ? button(text)
              : dialog
                ? `${title}\n      ${actions.map(button).join('\n      ')}`
                : many
                  ? `${title}\n      <ScrollView style={{maxHeight:240}}>
        ${options.map(button).join('\n        ')}
      </ScrollView>`
                  : picture
                    ? `<Image source={{uri:'${image}'}} style={{width:160,height:120,borderRadius:18}}/>
      ${title}`
                    : d === 'Loading'
                      ? `${title}
      <View style={{width:180,height:5,backgroundColor:'#dde1ee'}}>
        <View style={{width:'${p.value}%',height:5,backgroundColor:'#345dff'}}/>
      </View>`
                      : title
    const controls = ['View', 'Text', 'Switch', 'TextInput', 'Image', 'Pressable', 'ScrollView'].filter(
      (name) => name === 'View' || new RegExp('<' + name + '\\b').test(content)
    )
    const state = toggle
      ? '  const [checked, setChecked] = useState(' + p.flag + ')\n'
      : btn || dialog || many
        ? "  const [value, setValue] = useState('')\n"
        : ''
    return {
      lang: 'tsx',
      kind: 'React Native · TSX',
      text: `import React${state ? ', { useState }' : ''} from 'react'
import { ${controls.join(', ')} } from 'react-native'

export default function Demo() {
${state}  return (
    <View style={{gap:12, alignItems:'center', padding:18, borderRadius:22,
      backgroundColor:'${bg}'${d === 'Badges' ? ", flexDirection:'row', flexWrap:'wrap'" : ''}}}>
      ${content}${btn || dialog || many ? `\n      <Text style={{color:'${fg}'}}>{value}</Text>` : ''}
    </View>
  )
}`
    }
  }
  const dart = (s: string) => quote(s).replaceAll('$', '\\$')
  const label = (s: string) => 'Text(' + dart(s) + ')'
  const button = (s: string) =>
    `TextButton(onPressed: ${disabled ? 'null' : '() => debugPrint(' + dart(s) + ')'}, child: ${label(s)})`
  const children = (nodes: string[]) => nodes.join(',\n        ')
  const widget =
    d === 'Badges'
      ? `Wrap(spacing: 12, runSpacing: 8, children: [
        ${children(tags.map((t) => `Chip(backgroundColor: Color(0xFF${t.bg.slice(1)}), label: Text(${dart(t.label)}, style: TextStyle(color: Color(0xFF${t.fg.slice(1)}))))`))}
      ])`
      : toggle
        ? `SwitchListTile(title: ${label(text)}, value: checked,
        onChanged: (v) => setState(() => checked = v))`
        : btn
          ? button(text)
          : dialog
            ? `AlertDialog(title: ${label(text)}, actions: [
        ${children(actions.map(button))}
      ])`
            : field
              ? `TextFormField(initialValue: ${dart(text)}, keyboardType: TextInputType.${d === 'Code' ? 'number' : 'text'})`
              : many
                ? `ListView(shrinkWrap: true, children: [
        ${children([label(text), ...options.map(button)])}
      ])`
                : picture
                  ? `Column(mainAxisSize: MainAxisSize.min, children: [
        Image.network('${image}', width: 160, height: 120),
        ${label(text)}
      ])`
                  : d === 'Loading'
                    ? `Column(mainAxisSize: MainAxisSize.min, children: [
        ${label(text)}, LinearProgressIndicator(value: ${p.value / 100})
      ])`
                    : `Card(color: Color(0xFF${bg.slice(1)}), child: Padding(
        padding: const EdgeInsets.all(16),
        child: Text(${dart(text)}, style: TextStyle(color: Color(0xFF${fg.slice(1)}), fontSize: ${item.range === '字号' ? p.value : 16})),
      ))`
  return {
    lang: 'dart',
    kind: 'Flutter · Dart',
    text: `import 'package:flutter/material.dart';

${
  toggle
    ? `class Demo extends StatefulWidget {
  const Demo({super.key});
  @override
  State<Demo> createState() => _DemoState();
}

class _DemoState extends State<Demo> {
  bool checked = ${p.flag};`
    : `class Demo extends StatelessWidget {
  const Demo({super.key});`
}

  @override
  Widget build(BuildContext context) {
    return ${widget};
  }
}`
  }
}
