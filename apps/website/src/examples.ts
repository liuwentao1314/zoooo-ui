import source from './demos.tsx?raw'
import type { Config, Entry } from './catalog'

export const repo = 'https://github.com/liuwentao1314/zoooo-ui'
export const base = 'https://liuwentao1314.github.io/zoooo-ui/'
export const platforms = ['React', 'Unreal Engine', 'React Native', 'Flutter']
export const zhStates = ['等待中', '进行中', '我创建的', '收到邀请', '最近加入', '私密']
export const enStates = ['Waiting', 'Live', 'Created', 'Invited', 'Recent', 'Private']
export const quote = (s: string) => JSON.stringify(s)
const colors = ['#6BF26E', '#FDC651', '#74C7FF', '#FFACD2', '#DEDEE0', '#536283']

export function reactCode(item: Entry, p: Config) {
  const start = source.indexOf('export function ' + item.demo + '(')
  if (start === -1) throw new Error(item.id)
  const body = source.slice(source.indexOf('{', start) + 1, source.indexOf('\n}', start))
  const imports = Array.from(source.matchAll(/import \{([^}]+)\} from '([^']+)'/g), ([, list, from]) => {
    const used = list
      .split(',')
      .filter((x) => x.trim())
      .map((x) => x.trim())
      .filter((x) => new RegExp('\\b' + x + '\\b').test(body))
    return used.length ? `import { ${used.join(', ')} } from '${from}'\n` : ''
  }).join('')
  const props = Object.entries({ ...p, art: base + 'art/' })
    .filter(([key]) => new RegExp('\\bp\\.' + key + '\\b').test(body))
    .map(
      ([key, val]) =>
        `    ${key}: ${JSON.stringify(val)}${key === 'theme' ? " as 'light' | 'dark'" : ''}`
    )
  return `${imports}import '@zoooo/react/styles.css'

export default function Demo() {
  const p = {
${props.join(',\n')}
  }${body}
}`
}

// Only publish calls to SDK methods present in the tagged release.
export function unrealCode(item: Entry, p: Config) {
  const title = quote(p.text)
  const material = p.flag ? 'glass' : 'solid'
  if (item.demo === 'Action' && !p.flag)
    return `import { Button, UI } from '@zoooo/ue'

UI.setCursorVisible(true)
Button.show({
  text: ${title},
  type: '${['primary', 'secondary', 'destructive'][p.pick]}',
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
  const picture = [
    'Thumbnail',
    'Avatar',
    'Print',
    'Account',
    'Photos',
    'Select',
    'Visitor',
    'Room'
  ].includes(d)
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
    d === 'Scroll' ||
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
        : d === 'Scroll'
          ? Array.from({ length: p.value }, (_, i) => p.text + ' ' + (i + 1))
          : d === 'Tabs'
            ? [p.en ? 'Privacy' : '隐私政策']
            : d === 'Menu'
              ? p.en
                ? ['Friends', 'Album', 'Settings']
                : ['好友', '相册', '设置']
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
    (['Avatar', 'Account', 'Visitor'].includes(d) ? 'pal' : 'bay') +
    ((item.range === '形象编号' ? p.value - 1 : p.pick) % 4) +
    '.png'
  const text = d === 'Indicators' ? p.text + ' ' + p.value + '/10' : p.text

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
