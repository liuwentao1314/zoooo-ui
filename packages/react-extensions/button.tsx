import type {ComponentProps} from 'react'
import {ActionPair} from '@zoooo/react'
import {CloseButton,HomePrimaryButton,SidebarIconButton} from './controls.js'
import {AlbumAddButton} from './media.js'
import {PartyAction} from './party.js'
import {ProcessButton,ProviderButton} from './login.js'

type SidebarProps=ComponentProps<typeof SidebarIconButton>

// Keep each control's required props and events. Only the sidebar's existing
// inner discriminator needs a different name at the shared entry point.
export type ButtonProps =
  | {kind:'pair'} & ComponentProps<typeof ActionPair>
  | {kind:'album-add'} & ComponentProps<typeof AlbumAddButton>
  | {kind:'party'} & ComponentProps<typeof PartyAction>
  | {kind:'sidebar';action:SidebarProps['kind']} & Omit<SidebarProps,'kind'>
  | {kind:'home'} & ComponentProps<typeof HomePrimaryButton>
  | {kind:'close'} & ComponentProps<typeof CloseButton>
  | {kind:'process'} & ComponentProps<typeof ProcessButton>
  | {kind:'provider'} & ComponentProps<typeof ProviderButton>

export function Button(props:ButtonProps){
  switch(props.kind){
    case 'pair': return <ActionPair {...props}/>
    case 'album-add': return <AlbumAddButton {...props}/>
    case 'party': return <PartyAction {...props}/>
    case 'sidebar': return <SidebarIconButton {...props} kind={props.action}/>
    case 'home': return <HomePrimaryButton {...props}/>
    case 'close': return <CloseButton {...props}/>
    case 'process': return <ProcessButton {...props}/>
    case 'provider': return <ProviderButton {...props}/>
  }
}
