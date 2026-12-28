export type Entry = {
  id: string
  title: string
  name: string
  demo: string
  group: string
  section: string
  text: string
  en: string
  intro: string
  range?: string
  flag?: string
  pick?: string
}
export const entries: Entry[] = []
export const sections = ['通用组件', '业务演示']
const add = (section: number, group: string, rows: string) => {
  for (const line of rows.trim().split('\n')) {
    const [id, title, name, demo, text, en, intro, flag, range, pick] = line.split('|')
    entries.push({
      id,
      title,
      name,
      demo,
      text: text.replaceAll('\\n', '\n'),
      en: en.replaceAll('\\n', '\n'),
      intro,
      group,
      section: sections[section],
      flag,
      range,
      pick
    })
  }
}
add(
  0,
  '基础组件',
  `
action-button|按钮|Button|Action|确认|Confirm|默认并排显示取消和确认操作。|禁用按钮||默认,按下,禁用,长文案,热区标注,四态对照,次要,危险
album-add-button|添加照片按钮|AlbumAddButton|AlbumAdd|添加照片|Add photo|点击收纳态按钮展开，再点击选择照片。只显示数量，文件留在本机。|收纳状态
party-lobby-actions|大厅操作按钮|PartyAction|LobbyActions|创建|Create|返回、浏览历史或创建新派对。|禁用按钮
sidebar-icon-button|侧边栏图标按钮|SidebarIconButton|SideButton|更多操作|More Options|对照侧边栏的返回、更多操作和移除成员按钮。|禁用按钮||全部,更多,返回,移除,关闭
home-primary-button|首页主功能按钮|HomePrimaryButton|Home|离开|Leave|用图标和文字标记首页的主要入口。|禁用按钮
close-button|关闭按钮|CloseButton|Close|关闭|Close|收起当前浮层，保留下方页面的操作上下文。|禁用按钮
process-pill|流程操作按钮|ProcessButton|Pill|继续|Continue|用于继续登录、注册等分步流程，可切换禁用状态。|禁用按钮
process-provider|第三方登录按钮|ProviderButton|Provider|使用 Apple 登录|Sign in with Apple|对照 Apple 与 Google 登录按钮，点击仅在当前页面反馈。|禁用按钮
glass|玻璃面板|LiquidGlassPanel|Glass|山色入窗|Through the hills|切换玻璃材质，观察光线在边缘的折射与色散。关闭液态玻璃可对照磨砂效果。|背景采样
`
)
add(
  0,
  '反馈与弹窗',
  `
confirmation|确认弹窗|Dialog|Confirm|确认执行此操作？|Confirm action|需要用户在继续和取消之间作出选择时使用。
confirmation-three|三按钮确认|ThreeActionDialog|Confirm|离开当前游戏？|Leave the game?|在继续、返回首页和退出登录之间做选择。
confirmation-two-line|双行标题|Dialog|Confirm|确定将“Chick Rick”移出这场派对吗？|Remove “Chick Rick” from the party?|用较长的标题检查自动换行与两行间距。
confirmation-single-line-body|标题与单行正文|Dialog|Confirm|退出登录？|Log Out?|用简短正文说明操作的后果。
confirmation-multiline-body|标题与多行正文|Dialog|Confirm|删除账号前|Before You Delete？|预览包含多行补充说明的确认弹窗。
confirmation-connection-lost|连接中断|Dialog|Confirm|连接中断|Connection Lost|展示连接异常，用户可选择退出或重试。
confirmation-retry|退出派对与重试|Dialog|Confirm|退出派对？|Leave the party?|第一次离开会模拟失败，再次点击可重试。
status-artwork|状态插图|StatusArtwork|Artwork|警示|Warning|用图形补充状态提示，文字同时提供可读信息。||插图尺寸
toast-text|文字提示|Toast|Notice|+50 金币|+50 Coins|在操作后短暂展示反馈，不打断用户当前流程。
toast-icon|图标提示|Toast|Notice|+50 金币|+50 Coins|在提示前附加图标，强调操作结果。
toast-undo|撤销提示|Toast|Notice|+50 金币|+50 Coins|在短暂提示中提供一次反向操作。
toast-friend-request|好友申请|Toast|Notice|向你发来了好友申请。|sent you a friend request.|可直接回应的轻量好友申请。
toast-friend-request-media|带媒体的好友申请|Toast|Notice|向你发来了好友申请。|sent you a friend request.|在通知内预览图片并处理邀请。|||空白配图,填充示例配图
toast-room-invitation|房间邀请|Toast|Notice|邀请你加入房间。|invited you to join the room.|在通知内接受或忽略房间邀请。
loading-one-line|单行加载提示|LoadingScene|Loading|Glo 喜欢叫别人「亲爱的」。|Glo loves calling people “darling.”|用单行提示配合加载进度。|加载失败|进度|自动播放,手动进度,模拟超时
loading-two-lines|双行加载提示|LoadingScene|Loading|未知之海偶尔会在退潮时\\n留下一首只写了一半的诗。|The Unknown Sea sometimes leaves\\nhalf a poem at low tide.|在进度条旁增加一行补充说明。|加载失败|进度|自动播放,手动进度,模拟超时
loading-no-copy|无文案加载|LoadingScene|Loading|加载|Loading|仅保留进度和插图，查看最简加载样式。|加载失败|进度|自动播放,手动进度,模拟超时
`
)
add(
  0,
  '切换与选择',
  `
liquid-glass-switch|液态玻璃开关|LiquidGlassSwitch|Toggle|显示网络延迟|Show Network Latency|点击切换，按住滑块拖动可观察动态透镜。液态玻璃控制外层面板。|初始开启
segmented-tabs|分段标签|SegmentedTabs|Tabs|使用条款|Terms of Use|按住标签并左右拖动，观察文字折射。松手切换文档。
selection-ring|容器选中态|SelectionRing|Select|选择风景|Select view|通过外圈标识选中项，试试键盘左右方向键。||初始选中
`
)
add(
  0,
  '侧边栏',
  `
member-avatar|成员头像|MemberAvatar|Avatar|Chick Rick|Chick Rick|在列表和卡片里展示成员的形象。|大尺寸||尺寸对照,小熊,白猫,狐狸,小狗
compact-sidebar-member-list|成员列表|MemberSidebar|Members|首页成员|Home members|查看成员、打开更多操作或左滑移除。|||右侧,左侧
compact-sidebar-member-grid|成员网格|MemberSidebar|Members|首页成员|Home members|使用网格排列头像，提高可见成员数量。|||右侧,左侧
compact-sidebar-settings|设置侧边栏|SettingsSidebar|Settings|面板标题|Panel Title|将开关和二级导航按功能分组。|||右侧,左侧
`
)
add(
  0,
  '登录与注册',
  `
process-input|输入框|ProcessInput|Input|||输入邮箱地址，点击发送图标或回车提交。示例不会发送邮件。|提交中
process-code-field|验证码输入格|CodeField|Code|||点击数字格进入输入状态，支持输入和粘贴。|错误状态
process-consent|协议勾选框|AgreementCheckbox|Consent|Pookie|Pookie|在登录前展示协议及独立的确认选项。|初始勾选
`
)
add(
  0,
  '派对',
  `
party-lobby-tabs|大厅标签|PartyTabs|PartyTabsDemo|大厅|Lobby|在大厅和我的派对之间切换。
party-room-badges|状态标签|PartyBadge|Badges|等待中|Waiting|用颜色和短文本区分派对房状态，适用于大厅卡片和历史列表。|||全部状态,等待中,进行中,我创建的,收到邀请,最近加入,私密
party-room-indicators|房间指标|RoomCapacity|Indicators|房间人数|Capacity|用容量与信号强度快速传达房间状况。|弱信号|在线人数
`
)
add(
  0,
  '照片与媒体',
  `
photo-thumbnail|照片缩略图|PhotoThumbnail|Thumbnail|照片|Photo|点击照片切换选中边框。|初始选中||照片组,晴空,落日,森林,夜色
photo-print|可翻面照片|PhotoPrint|Print|露营自拍|Camp Selfie|点击照片翻转，查看拍摄地点和日期。|开启动画||露营,晴空,落日,森林,夜色
photo-frame-wheel|相框样式滚轮|PhotoFrameWheel|Wheel|相框|Frame|上下滚动、拖动或点选相框。也可使用方向键切换。|开启动画
`
)
add(
  1,
  '首页与交互',
  `
home-layout-profile|个人资料入口|ProfileCard|Account|Robert.|Robert.|编辑昵称、复制 ID 或制作形象。关闭后可从头像重新打开。||形象编号
home-layout-shortcuts|快捷功能|Shortcuts|Menu|快捷功能|Shortcuts|衣橱、音乐、相册、设置和更多功能。|收起功能
home-layout-primary|主功能|HomeActions|Menu|派对|Party|公寓和派对的主入口。|收起功能
home-layout-utilities|辅助功能|Utilities|Menu|辅助功能|Utilities|拍照和管理首页成员。|收起功能
home-layout-phone|手机|PhoneEntry|Phone|手机|Phone|查看手机边框、时钟和壁纸，点击手机触发入口事件。
feature-menu-trigger|四点入口|MenuTrigger|Menu|更多功能|More|点击四点入口，查看展开和收起状态。
feature-shortcut-tile|功能图标|ShortcutTile|Menu|音乐|Music|点击音乐图标切换选中状态。
home-layout|首页功能布局|HomeLayout|Menu|派对|Party|拖动旋转客厅。点击头像查看名片，点击角色名称选择状态。|收起功能||客厅场景,只看界面
feature-menu|四点功能菜单|FeatureMenu|Menu|功能菜单|Feature menu|长按 350 ms 拖动排序，或按 Shift + Enter 跨组移动。按 Esc 可取消拖动或收起菜单。
nearby-interactions|附近交互选项|NearbyActions|Menu|查看|View|附近可用的操作依次出现。|收起选项||全部,查看,坐下,进入,放烟花,吃零食,躺下
status-picker-motion|状态二级选择|StatusPicker|Menu|选择状态|Status|点击 Teddy 的名字，按住轮盘预览，松手后确认状态。
user-card-portrait|名片肖像|Portrait|Pass|Robert.|Robert.|查看肖像在名片中的裁切和圆角。
user-card-name|昵称|Nickname|Pass|Robert.|Robert.|点击铅笔编辑昵称，最多 18 个字符。回车保存，Esc 取消。
user-card-id|名片 ID|Identity|Pass|6EEKBNNJW4|6EEKBNNJW4|点击复制图标复制名片编号。
user-card-avatar-action|形象操作|AvatarAction|Pass|制作形象|Create avatar|对照本人的制作形象和访客的添加好友操作。
user-card|我的名片|ProfileCard|Pass|Robert.|Robert.|编辑自己的名片、复制 ID 或制作形象。
user-card-edit|编辑昵称|ProfileCard|Pass|Robert.|Robert.|在名片上编辑昵称。回车保存，Esc 取消。
user-card-visitor|访客视角|VisitorCard|Pass|Robertbbbbbbbbbb|Robertbbbbbbbbbb|查看访客名片，发送好友申请或打开更多操作。
user-card-visitor-more|访客操作|VisitorMenu|Pass|Robert.|Robert.|举报需要选择原因，屏蔽可以直接确认。操作仅在本地演示。
`
)
add(
  1,
  '相册与照片墙',
  `
album-viewer-flow|从房间打开相册|AlbumViewer|Wall|相册|Album|从房间右上角打开相册，选择照片并翻面查看详情。
photo-wall-flow|照片墙流程|PhotoWall|Wall|照片墙|Photo wall|在房间里选择照片，裁剪、装框并挂上墙。
photo-wall-crop|裁剪与选框|PhotoCrop|Wall|裁剪与选框|Crop and frame|拖动照片调整位置，缩放画面并滚动选择相框。
photo-wall-edit|编辑墙上照片|WallEditor|Wall|编辑照片|Edit photo|移动、缩放或取下墙上的照片。
album-add-scroll|相册|Album|Album|相册|Album|首张照片自动展开。纵向滚动会收起添加按钮，回到顶部仍保持收起。点击按钮可展开。
album-details|相册与照片详情|PhotoDetails|Album|相册|Album|在照片下方翻面、删除或保存原片。|模拟保存失败
vertical-scrollbar|液态玻璃滚动条|Scrollbar|Album|相册|Album|在相册中滚动或拖动滑块。列表边缘的渐隐提示剩余内容。
`
)
const login = [
  ['entry', '登录入口'],
  ['email', '邮箱 · 空白'],
  ['email-focus', '邮箱 · 唤起键盘'],
  ['email-typing', '邮箱 · 输入中'],
  ['email-ready', '邮箱 · 可继续'],
  ['code', '验证码 · 空白'],
  ['code-focus', '验证码 · 唤起键盘'],
  ['code-typing', '验证码 · 输入中'],
  ['code-error', '验证码 · 验证错误']
]
add(
  1,
  '登录与注册',
  login
    .map(
      ([id, title]) =>
        `process-login-${id}|${title}|LoginDialog|Login|Pookie|Pookie|可体验完整登录流程，也可直接预览邮箱和验证码步骤。输入 654321 通过验证，123456 可查看错误。演示不会发送邮件。`
    )
    .join('\n')
)
add(
  1,
  '派对与历史',
  `
party-room-card|派对房卡片|PartyRoomCard|Room|草坪派对|Lawn Party|将封面、房主、状态和人数聚合成可点击的房间入口。||在线人数|等待中,进行中,私密
party-lobby|派对大厅|Lobby|Lobby|大厅|Lobby|浏览房间，长按标题栏可将面板拖到另一侧。
party-lobby-refresh|下拉刷新|PullToRefresh|Lobby|大厅|Lobby|在大厅顶部向下拉动至少 36 px，松开刷新。可模拟失败并重试。
party-my-parties|我的派对|MyParties|Lobby|我的派对|My parties|查看个人派对、私密标记和房间容量。|显示倒计时
party-lobby-countdown|解散倒计时|Countdown|Lobby|我的派对|My parties|空房间的倒计时从 5:00 开始，归零后停止。|显示倒计时|剩余秒数
party-history|历史派对|PartyHistory|Lobby|全部|All|按参与方式筛选。返回后保留原来的标签和滚动位置。
party-history-created|我创建的|CreatedParties|Lobby|我创建的|Created|筛选自己创建的房间。
party-history-invites|收到邀请|Invitations|Lobby|收到邀请|Invited|筛选通过邀请加入的房间。
`
)
export const findEntry = (id: string) => entries.find((x) => x.id === id)
export type Config = {
  id: string
  text: string
  en: boolean
  theme: 'dark' | 'light'
  flag: boolean
  value: number
  pick: number
  art: string
  assets: Record<string, string>
  paragraphs: string[]
  glass: boolean
  inspect: boolean
  stripes: boolean
  color?: boolean
  login?: {
    step: 'email' | 'code'
    email?: string
    consent?: boolean
    code?: string
    invalid?: boolean
    editing?: boolean
  }
  refreshAttempt?: { distance: number; fail?: boolean }
  restartTimer?: number
  scrollDemo?: number
}
export const ranges: Record<string, number[]> = {
  在线人数: [1, 30, 3],
  形象编号: [1, 4, 1],
  字号: [14, 44, 24],
  进度: [0, 100, 64],
  初始选中: [1, 3, 1],
  插图尺寸: [32, 98, 46],
  列表长度: [5, 24, 10],
  图标尺寸: [24, 50, 38],
  照片数量: [4, 16, 8],
  剩余秒数: [0, 300, 300],
  间距: [4, 32, 12, 4],
  热区: [24, 62, 44],
  时长: [100, 1400, 420, 20],
  色相: [0, 360, 225]
}
function loginInitial(id: string): Config['login'] {
  const code = id.startsWith('process-login-code')
  const typing = id.endsWith('-typing')
  const ready = id.endsWith('-ready')
  const error = id.endsWith('-error')
  return {
    step: code ? 'code' : 'email',
    email: code || ready ? '1234567890@123.com' : typing ? '12345678@123.com' : undefined,
    consent: ready || code || undefined,
    code: error || (code && typing) ? '123456' : undefined,
    invalid: error || undefined,
    editing: typing || id.endsWith('-focus') || undefined
  }
}

export const initial = (item: Entry): Config => ({
  id: item.id,
  login: item.demo === 'Login' ? loginInitial(item.id) : undefined,
  text: item.text,
  en: false,
  theme: 'light',
  flag:
    item.id === 'party-lobby-countdown' ||
    item.demo === 'Confirm' ||
    ['初始选中', '背景采样'].includes(item.flag ?? ''),
  glass: item.demo === 'Glass',
  stripes: true,
  inspect: false,
  assets: {},
  paragraphs: [],
  value: ranges[item.range ?? '']?.[2] ?? 1,
  pick: 0,
  art: './art/'
})
export const buttonKinds: Record<string, string> = {
  'action-button': 'pair',
  'album-add-button': 'album-add',
  'party-lobby-actions': 'party',
  'sidebar-icon-button': 'sidebar',
  'home-primary-button': 'home',
  'close-button': 'close',
  'process-pill': 'process',
  'process-provider': 'provider'
}
// Group initial states of the same flow without breaking deep links.
const variants = (demo: string) => entries.filter((x) => x.demo === demo).map((x) => x.id)
const families = [
  ['按钮', ...Object.keys(buttonKinds)],
  ['确认弹窗', ...variants('Confirm')],
  ['轻提示', ...variants('Notice')],
  ['加载页', ...variants('Loading')],
  ['成员侧边栏', ...variants('Members')],
  ['登录弹窗', ...variants('Login')],
  [
    '首页布局',
    'home-layout',
    'status-picker-motion',
    'home-layout-shortcuts',
    'home-layout-primary',
    'home-layout-utilities'
  ],
  ['功能菜单', 'feature-menu', 'feature-menu-trigger', 'feature-shortcut-tile'],
  [
    '个人名片',
    'home-layout-profile',
    'user-card',
    'user-card-edit',
    'user-card-visitor',
    'user-card-visitor-more',
    'user-card-portrait',
    'user-card-name',
    'user-card-id',
    'user-card-avatar-action'
  ],
  ['相册', 'album-add-scroll', 'album-details', 'vertical-scrollbar', 'album-viewer-flow'],
  ['照片墙', 'photo-wall-flow', 'photo-wall-crop', 'photo-wall-edit'],
  ['派对大厅', 'party-lobby', 'party-lobby-refresh', 'party-my-parties', 'party-lobby-countdown'],
  ['历史派对', 'party-history', 'party-history-created', 'party-history-invites']
]
const familiesById = new Map(
  families.flatMap(([title, ...ids]) => {
    const members = ids.map((id) => findEntry(id)!)
    return ids.map((id) => [id, { title, members }] as const)
  })
)
export const family = (item: Entry) => familiesById.get(item.id)
export const mainEntry = (item: Entry) => family(item)?.members[0] ?? item
export const displayTitle = (item: Entry) => family(item)?.title ?? item.title
export const resultTitle = (item: Entry) => (item === mainEntry(item) ? displayTitle(item) : item.title)

export function displayName(item: Entry) {
  return buttonKinds[item.id] ? 'PlaygroundButton' : item.name
}

export const directory = entries.filter((item) => mainEntry(item) === item)
export const usesPlayground = (item: Entry) =>
  !['Menu', 'Pass', 'Album', 'Wall', 'Lobby'].includes(item.demo)
export const previewColor = (item: Entry, p: Config) =>
  !p.inspect && (p.color ?? (item.demo === 'Glass' || (p.glass && item.demo !== 'Wall')))
export const hasLiquid = (item: Entry) =>
  [
    'Album',
    'Wall',
    'Glass',
    'Toggle',
    'Tabs',
    'Confirm',
    'Notice',
    'Settings',
    'Members',
    'Login'
  ].includes(item.demo)
// Search by public component or exact preset before falling back to descriptive text.
const aliases: Record<string, string> = {
  'process-login-entry': '登录流程',
  'process-input': '带发送按钮的输入框',
  glass: '玻璃材质',
  'album-viewer-flow': '打开相册查看照片'
}
const terms = new Map(
  entries.map((item) => {
    const names = [item.id, item.title, item.name, buttonKinds[item.id], aliases[item.id]]
    if (mainEntry(item) === item) names.push(displayTitle(item), displayName(item))
    return [item, names.filter(Boolean).map((term) => term.toLowerCase())]
  })
)

export function directoryResults(items: Entry[], q: string) {
  const query = q.trim().toLowerCase().replace(/^#/, '')
  if (!query) return items
  const exact: Entry[] = [],
    prefix: Entry[] = [],
    partial: Entry[] = [],
    related: Entry[] = []
  for (const item of items) {
    const members = family(item)?.members ?? [item]
    const byName = members.find((x) => terms.get(x)!.includes(query))
    if (byName) {
      exact.push(byName)
      continue
    }
    const start = members.find((x) => terms.get(x)!.some((term) => term.startsWith(query)))
    if (start) {
      prefix.push(start)
      continue
    }
    const part = members.find((x) => terms.get(x)!.some((term) => term.includes(query)))
    if (part) {
      partial.push(part)
      continue
    }
    const context = members.find((x) =>
      [x.group, x.section, x.intro].some((term) => term.toLowerCase().includes(query))
    )
    if (context) related.push(context)
  }
  if (exact.length) return exact
  return prefix.length || partial.length ? [...prefix, ...partial] : related
}
