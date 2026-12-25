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
export const sections = ['通用组件', '业务演示', '设计规范']
const add = (section: number, group: string, rows: string) => {
  for (const line of rows.trim().split('\n')) {
    const [id, title, name, demo, text, en, intro, flag, range, pick] = line.split('|')
    entries.push({
      id,
      title,
      name,
      demo,
      text,
      en,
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
  '按钮与操作',
  `
action-button|操作按钮|Button|Action|确认|Confirm|用一组主次分明的按钮，让用户确认或取消当前操作。|禁用按钮||主要,次要,危险
process-pill|流程操作按钮|ProcessButton|Pill|继续|Continue|用于继续登录、注册等分步流程，可切换禁用状态。|禁用按钮
home-primary-button|首页主功能按钮|HomePrimaryButton|Home|派对|Party|用图标和文字标记首页的主要入口。|禁用按钮
close-button|关闭按钮|CloseButton|Close|关闭|Close|收起当前浮层，保留下方页面的操作上下文。|禁用按钮
sidebar-icon-button|侧边栏图标按钮|SidebarIconButton|SideButton|更多|More|在紧凑的侧边栏中提供单个操作。|禁用按钮||更多,返回,移除,关闭
`
)
add(
  0,
  '反馈与弹窗',
  `
confirmation|确认弹窗|Dialog|Confirm|确定要离开派对吗？|Leave the party?|需要用户在继续和取消之间作出选择时使用。|玻璃材质
confirmation-three|三按钮确认|ThreeActionDialog|Confirm|如何处理更改？|Save changes?|在取消和保存之外增加一个明确的危险操作。|玻璃材质
confirmation-two-line|双行标题|Dialog|Confirm|离开后将断开连接，\\n确定要继续吗？|Disconnect now?\\nYour session will end.|在语义停顿处主动换行，检查较长标题的视觉层级。|玻璃材质
confirmation-single-line-body|标题与单行正文|Dialog|Confirm|删除这张照片？|Delete this photo?|用简短正文说明操作的后果。|玻璃材质
confirmation-multiline-body|标题与多行正文|Dialog|Confirm|结束派对？|End the party?|预览包含多行补充说明的确认弹窗。|玻璃材质
confirmation-connection-lost|连接中断|Dialog|Confirm|连接已中断|Connection lost|展示连接异常，用户可选择退出或重试。|玻璃材质
status-artwork|状态插图|StatusArtwork|Artwork|请注意|Attention|用图形补充状态提示，文字同时提供可读信息。||插图尺寸
toast-text|文字提示|Toast|Notice|保存成功|Saved|在操作后短暂展示反馈，不打断用户当前流程。|玻璃材质
toast-icon|图标提示|Toast|Notice|已加入收藏|Added to favorites|在提示前附加图标，强调操作结果。|玻璃材质
toast-undo|撤销提示|Toast|Notice|照片已移除|Photo removed|在短暂提示中提供一次反向操作。|玻璃材质
`
)
add(
  0,
  '切换与选择',
  `
liquid-glass-switch|液态玻璃开关|LiquidGlassSwitch|Toggle|显示网络延迟|Show latency|点击或拖动滑块，在两种状态间切换。|初始开启||液态玻璃,基础样式
segmented-tabs|分段标签|SegmentedTabs|Tabs|使用条款|Terms of use|在两块相关内容间切换，支持方向键导航。|玻璃材质
selection-ring|容器选中态|SelectionRing|Select|选择风景|Select view|通过外圈标识选中项，试试键盘左右方向键。||初始选中
vertical-scrollbar|液态玻璃滚动条|Scrollbar|Scroll|播放列表|Playlist|拖动或滚动列表，跟踪内容在视口中的位置。||列表长度
party-lobby-refresh|下拉刷新|PullToRefresh|Scroll|派对列表|Party list|在列表顶部下拉后松开，查看刷新、更新和复位状态。||列表长度
`
)
add(
  0,
  '侧边栏',
  `
member-avatar|成员头像|MemberAvatar|Avatar|成员|Member|在列表和卡片里展示成员的形象。|大尺寸||小熊,白猫,狐狸,小狗
compact-sidebar-member-list|成员列表|MemberSidebar|Members|家庭成员|Members|查看成员、打开更多操作或左滑移除。|玻璃材质||右侧,左侧
compact-sidebar-member-grid|成员网格|MemberSidebar|Members|派对成员|Party members|使用网格排列头像，提高可见成员数量。|玻璃材质||右侧,左侧
compact-sidebar-settings|设置侧边栏|SettingsSidebar|Settings|设置|Settings|将开关和二级导航按功能分组。|玻璃材质||右侧,左侧
`
)
add(
  0,
  '登录控件',
  `
process-provider|第三方登录按钮|ProviderButton|Provider|使用邮箱登录|Use email|显示登录方式，点击仅在当前页面反馈。|禁用按钮
process-input|带发送按钮的输入框|ProcessInput|Input|hello@example.com|hello@example.com|输入邮箱地址并回车提交。示例不会发送邮件。|提交中
process-code-field|验证码输入格|CodeField|Code|2408|2408|点击数字格进入输入状态，支持输入和粘贴。|错误状态
process-consent|协议勾选框|AgreementCheckbox|Consent|Zoooo|Zoooo|在登录前展示协议及独立的确认选项。|初始勾选
`
)
add(
  0,
  '派对',
  `
party-lobby-tabs|大厅标签|PartyTabs|PartyTabsDemo|大厅|Lobby|在公开大厅、已加入和历史记录之间切换。
party-room-badges|状态标签|PartyBadge|Badges|等待中|Waiting|用颜色和短文本区分派对房状态，适用于大厅卡片和历史列表。|||全部状态,等待中,进行中,我创建的,收到邀请,最近加入,私密
party-room-indicators|房间指标|RoomCapacity|Indicators|房间人数|Capacity|用容量与信号强度快速传达房间状况。|弱信号|在线人数
party-lobby-actions|大厅操作按钮|PartyAction|LobbyActions|创建|Create|返回、浏览历史或创建新派对。|禁用按钮
`
)
add(
  0,
  '照片与媒体',
  `
album-add-button|添加照片按钮|AlbumAddButton|AlbumAdd|添加照片|Add photo|点击收纳态按钮展开，再点击模拟添加照片。|收纳状态
photo-thumbnail|照片缩略图|PhotoThumbnail|Thumbnail|海岸|Coast|点击照片切换选中边框。|初始选中||晴空,落日,森林,夜色
photo-print|可翻面照片|PhotoPrint|Print|蔚蓝海岸|Azure coast|点击照片翻转，查看拍摄地点和日期。|开启动画||晴空,落日,森林,夜色
photo-frame-wheel|相框样式滚轮|PhotoFrameWheel|Wheel|相框|Frame|拖动滚轮或点击两侧相框，查看不同装裱效果。|开启动画
`
)
add(
  0,
  '加载与通知',
  `
loading-one-line|单行加载提示|LoadingScene|Loading|正在准备派对…|Getting ready…|用单行提示配合加载进度。|加载失败|进度
loading-two-lines|双行加载提示|LoadingScene|Loading|正在准备派对…|Getting ready…|在进度条旁增加一行补充说明。|加载失败|进度
loading-no-copy|无文案加载|LoadingScene|Loading|加载|Loading|仅保留进度和插图，查看最简加载样式。|加载失败|进度
toast-friend-request|好友申请|Toast|Notice|想添加你为好友|Sent a friend request|可直接回应的轻量好友申请。|玻璃材质
toast-friend-request-media|带媒体的好友申请|Toast|Notice|向你发送了一张照片|Shared a photo|在通知内预览图片并处理邀请。|玻璃材质
toast-room-invitation|房间邀请|Toast|Notice|邀请你加入海岸派对|Invited you to a party|在通知内接受或忽略房间邀请。|玻璃材质
`
)
add(
  1,
  '首页与交互',
  `
home-layout-profile|个人资料|ProfileAvatar|Account|Momo|Momo|点击头像，在当前画面中展开个人名片。||形象编号
home-layout-shortcuts|快捷功能|Shortcuts|Menu|相册|Album|一组固定在首页边缘的快捷操作入口。||图标尺寸
home-layout-primary|主功能|HomeActions|Menu|派对|Party|将首页与派对入口并排放置。||图标尺寸
home-layout-utilities|辅助功能|Utilities|Menu|拍照|Camera|独立触发拍照和表情操作。||图标尺寸
home-layout-phone|手机|PhoneEntry|Phone|手机|Phone|点击悬浮手机展开或收起快捷操作。
feature-menu-trigger|四点入口|MenuTrigger|Menu|更多|More|点击四点图标打开功能菜单。||图标尺寸
feature-shortcut-tile|功能图标|ShortcutTile|Menu|好友|Friends|带有文字的独立功能入口。||图标尺寸
home-layout|首页功能布局|HomeLayout|Menu|派对|Party|组合头像、快捷功能、拍照和派对操作。||图标尺寸
feature-menu|四点功能菜单|FeatureMenu|Menu|更多|More|展开与收起分组排列的功能菜单。||图标尺寸
nearby-interactions|附近交互选项|NearbyActions|Menu|打招呼|Say hello|点选当前可用的附近互动操作。||图标尺寸
status-picker-motion|状态二级选择|StatusPicker|Menu|选择状态|Choose status|打开二级选择，点击状态并返回。||图标尺寸
`
)
add(
  1,
  '个人名片',
  `
user-card-portrait|名片肖像|Portrait|ProfilePiece|Momo|Momo|切换头像查看肖像区域的裁切。||形象编号
user-card-name|昵称|Nickname|ProfilePiece|Momo|Momo|在名片区域预览并编辑昵称。||字号
user-card-id|名片 ID|Identity|ProfilePiece|ZOO123456|ZOO123456|点击编号复制当前 ID。
user-card-avatar-action|形象操作|AvatarAction|ProfilePiece|更换形象|Change avatar|点击切换到下一种形象。||形象编号
user-card|我的名片|ProfileCard|Account|Momo|Momo|编辑昵称、复制编号或切换形象。||形象编号
user-card-edit|编辑昵称|ProfileCard|Account|Momo|Momo|在名片内编辑昵称，按回车保存。||形象编号
user-card-visitor|访客视角|VisitorCard|Visitor|Momo|Momo|以访客身份浏览公开资料，模拟好友申请。||形象编号
user-card-visitor-more|访客操作|VisitorMenu|Visitor|Momo|Momo|展开访客菜单，选择对好友的操作。||形象编号
`
)
add(
  1,
  '相册与照片墙',
  `
album-viewer-flow|打开相册查看照片|AlbumViewer|Photos|相册|Album|打开相册并选择照片，点击大图切换详情。||照片数量
photo-wall-flow|照片墙流程|PhotoWall|Photos|照片墙|Photo wall|选择照片、设置相框，再将作品挂上照片墙。||照片数量
photo-wall-crop|裁剪与选框|PhotoCrop|Photos|裁剪与选框|Crop & frame|拖动滑块缩放照片，点击色块更换相框。||照片数量
photo-wall-edit|编辑墙上照片|WallEditor|Photos|编辑照片墙|Edit photo wall|移动、缩放和移除照片，所有变更仅保留在预览中。||照片数量
album-add-scroll|相册|Album|Photos|我的相册|My album|在照片网格中滚动、选择或添加一张示例照片。||照片数量
album-details|相册与照片详情|PhotoDetails|Photos|照片详情|Photo details|切换缩略图并查看当前照片的详情。||照片数量
`
)
const login = [
  ['entry', '登录入口', 'Sign in'],
  ['email', '邮箱 · 空白', 'Email'],
  ['email-focus', '邮箱 · 唤起键盘', 'Email focus'],
  ['email-typing', '邮箱 · 输入中', 'Typing email'],
  ['email-ready', '邮箱 · 可继续', 'Email ready'],
  ['code', '验证码 · 空白', 'Verification code'],
  ['code-focus', '验证码 · 唤起键盘', 'Code focus'],
  ['code-typing', '验证码 · 输入中', 'Typing code'],
  ['code-error', '验证码 · 验证错误', 'Invalid code']
]
add(
  1,
  '登录流程',
  login
    .map(
      ([id, title]) =>
        'process-login-' +
        id +
        '|' +
        title +
        '|LoginDialog|Login|Zoooo|Zoooo|演示邮箱登录和验证码流程。使用 123456 通过验证，数据仅在本地处理。|玻璃材质'
    )
    .join('\n')
)
add(
  1,
  '派对与历史',
  `
party-room-card|派对房卡片|PartyRoomCard|Room|海岸派对|Coastal party|将封面、房主、状态和人数聚合成可点击的房间入口。||在线人数|等待中,进行中,私密
party-lobby|派对大厅|Lobby|Lobby|大厅|Lobby|在公开大厅与个人派对之间切换，选择房间查看详情。||在线人数
party-my-parties|我的派对|MyParties|Lobby|我的派对|My parties|快速回到自己创建或加入的派对。||在线人数
party-lobby-countdown|解散倒计时|Countdown|Lobby|空房间倒计时|Closing in|预览空房间解散前的倒计时。||剩余秒数
party-history|历史派对|PartyHistory|Lobby|历史派对|History|切换历史记录分组，浏览近期的派对房间。||在线人数
party-history-created|我创建的|CreatedParties|Lobby|我创建的|Created|查看由当前用户发起的派对记录。||在线人数
party-history-invites|收到邀请|Invitations|Lobby|收到邀请|Invited|浏览并点选过去收到的房间邀请。||在线人数
`
)
add(
  2,
  '设计规范',
  `
colors|色彩规范|Colors|Guide|品牌蓝|Primary|检查主色与反馈色在不同主题中的搭配。||色相
typography|字体规范|Typography|Guide|清晰的文字层级|Type hierarchy|对照标题、正文和注释的字号与字重。||字号
layout|布局与间距|Spacing|Guide|容器间距|Spacing|以 4 像素为单位组织相邻元素间距。||间距
control-sizing|控件尺寸与热区|Sizing|Guide|点击区域|Hit area|分开查看图形尺寸和触控范围。||热区
motion|动效规范|Motion|Guide|重播动效|Replay|调节持续时间，观察控件的位移和回弹。||时长
glass|玻璃材质|GlassPanel|Glass|山色入窗|Through glass|对比带背景采样的毛玻璃与不透明面板。|背景采样
acceptance|验收规范|Checklist|Guide|交互检查|Checklist|逐项核对键盘操作、焦点、点击反馈和主题可读性。||间距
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
}
export const ranges: Record<string, number[]> = {
  在线人数: [1, 10, 6],
  形象编号: [1, 4, 1],
  字号: [14, 44, 24],
  进度: [0, 100, 64],
  初始选中: [1, 3, 2],
  插图尺寸: [32, 98, 66],
  列表长度: [5, 24, 10],
  图标尺寸: [24, 50, 38],
  照片数量: [4, 16, 8],
  剩余秒数: [5, 300, 84],
  间距: [4, 32, 12, 4],
  热区: [24, 62, 44],
  时长: [100, 1400, 420, 20],
  色相: [0, 360, 225]
}
export const initial = (item: Entry): Config => ({
  id: item.id,
  text: item.text,
  en: false,
  theme: 'light',
  flag: ['初始开启', '开启动画', '初始选中', '背景采样', '初始勾选'].includes(item.flag ?? ''),
  value: ranges[item.range ?? '']?.[2] ?? 1,
  pick: 0,
  art: new URL('./art/', document.baseURI).href
})
export const matches = (item: Entry, q: string) =>
  (item.title + item.name + item.group + item.id + item.section + item.intro)
    .toLowerCase()
    .includes(q.trim().toLowerCase())
