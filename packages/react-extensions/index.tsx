import { type ReactNode } from 'react'

export { LiquidGlassProvider, LiquidGlassPanel, SwitchCard, type PanelProps, type Backdrop, type LiquidGlassPanelProps } from './lens.js'
export { SegmentedTabs, type SegmentedTabsProps } from './tabs.js'
export { LiquidGlassSwitch, type LensStatus, type LiquidGlassSwitchProps } from './switch.js'
export { SettingsSidebar, type SettingsSidebarProps, MemberSidebar, type Member, type MemberSidebarProps } from './members.js'

export {
  LoginDialog, type LoginDialogProps, type LoginState, ProcessButton, ProviderButton,
  ProcessInput, CodeField, AgreementCheckbox
} from './login.js'

export { Button, type ButtonProps } from './button.js'
export { ProfileCard, ProfileAvatar, PhoneEntry, type ProfileCardProps, type PhoneArt } from './profile.js'
export { CloseButton, HomePrimaryButton, SidebarIconButton, StatusArtwork, MemberAvatar, SelectionRing, PhotoThumbnail } from './controls.js'
export { PartyTabs, PartyAction, PartyBadge, RoomCapacity, SignalStrength, PartyRoomCard } from './party.js'

export { AlbumAddButton, LoadingScene, type LoadingSceneProps } from './media.js'
export { Toast, type Notice } from './toast.js'

export function CompactSidebar({side,title,children,footer}:{
  side:'left'|'right',title:string,children:ReactNode,footer:ReactNode
}){
  return <aside className="zx-side" data-side={side} aria-label={title}>
    <header>{title}</header><div className="zx-scroll">{children}</div><footer>{footer}</footer>
  </aside>
}
export function Members({items,grid,onMember}:{
  items:readonly {id:string,name:string}[],grid?:boolean,onMember:(id:string)=>void
}) {
  return <div className={grid?'zx-grid':'zx-members'}>{items.map(({id,name})=>
    <button type="button" key={id} title={name} aria-label={name} onClick={()=>onMember(id)}>
      <b aria-hidden="true">{Array.from(name)[0]}</b><span>{name}</span>{!grid&&<i aria-hidden="true">•••</i>}
    </button>)}</div>
}
