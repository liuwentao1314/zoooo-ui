/** Per-world API. The UE loader maps @zoooo/ue to this compiled module. */
interface Bridge {
  Events: { Add(listener: (event: string) => void): void }
  Present(title: string, glass: boolean, text: string, role: string, focus: boolean): boolean
  HideSurface(): void
  OpenDialog(title: string, glass: boolean, cancel: string, confirm: string, danger: boolean): boolean
  CloseDialog(): void
  SetPending(value: boolean): void
  SetCursorVisible(value: boolean): void
}
declare function require(name: 'puerts'): { argv: { getByName(name: 'zooooUI'): Bridge | undefined } }

const bridge = require('puerts').argv.getByName('zooooUI')
if (!bridge) throw new Error('@zoooo/ue requires the ZooooUITs runtime')
const host: Bridge = bridge

export type Material = 'solid' | 'glass'
export interface ButtonOptions {
  text: string
  type?: 'primary' | 'secondary' | 'destructive'
  focus?: boolean
  onPress?: () => void
}
export interface PanelOptions {
  title: string
  material?: Material
  button?: ButtonOptions
}
export type DismissReason = 'escape' | 'back' | 'closeButton'
export interface DialogOptions {
  title: string
  material?: Material
  /** Cancel first, confirm second. A missing handler closes the dialog. */
  actions: readonly [
    { text: string, type?: 'secondary', onPress?: () => void },
    { text: string, type?: 'primary' | 'destructive', onPress?: () => void }
  ]
  onDismiss?: (reason: DismissReason) => void
  afterClose?: () => void
}

let press: ButtonOptions['onPress']
let dialog: DialogOptions | undefined

function label(text: string) {
  if (typeof text !== 'string' || !text.trim()) throw new TypeError('Expected a non-empty label')
  return text
}
function glass(material: Material = 'solid') {
  if (material !== 'solid' && material !== 'glass') throw new TypeError('Unsupported panel material')
  return material === 'glass'
}
function show(title: string, material: Material | undefined, button?: ButtonOptions) {
  const role = button?.type ?? 'primary'
  if (!['primary', 'secondary', 'destructive'].includes(role)) throw new TypeError('Invalid button type')
  if (!host.Present(title, glass(material), button ? label(button.text) : '', role, button?.focus ?? false))
    throw new Error('Zoooo UI viewport is unavailable')
  press = button?.onPress
}
function hide() {
  host.HideSurface()
  press = undefined
}

/** Button and Panel replace the same base layer. Dialog is an independent modal layer. */
export const Button = {
  show(options: ButtonOptions) { show('', undefined, options) },
  hide
}
export const Panel = {
  show(options: PanelOptions) { show(label(options.title), options.material, options.button) },
  hide
}
export const Dialog = {
  show(options: DialogOptions) {
    if (dialog) throw new Error('Close the current dialog and wait for afterClose before reopening')
    const [cancel, confirm] = options.actions
    if (options.actions.length !== 2 || (cancel.type ?? 'secondary') !== 'secondary' ||
        !['primary', 'destructive'].includes(confirm.type ?? 'primary'))
      throw new TypeError('Expected a secondary action followed by primary or destructive')
    if (!host.OpenDialog(label(options.title), glass(options.material), label(cancel.text),
        label(confirm.text), confirm.type === 'destructive')) throw new Error('Dialog could not open')
    dialog = options
  },
  close() { if (dialog) host.CloseDialog() },
  setPending(value: boolean) { if (dialog) host.SetPending(value) }
}
export const UI = {
  setCursorVisible(value: boolean) { host.SetCursorVisible(value) }
}

host.Events.Add(event => {
  if (event === 'press') return press?.()
  if (!dialog) return
  if (event === 'closed') {
    const previous = dialog
    dialog = undefined
    previous.afterClose?.()
  } else if (event === 'cancel' || event === 'confirm') {
    const callback = dialog.actions[event === 'cancel' ? 0 : 1].onPress
    if (callback) callback()
    else Dialog.close()
  } else if (event === 'escape' || event === 'back' || event === 'closeButton') {
    if (dialog.onDismiss) dialog.onDismiss(event)
    else Dialog.close()
  }
})
