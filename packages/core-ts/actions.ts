import type { ZuiAction, ZuiConfirmationPreset, ZuiText } from './protocol.js'

export type Translate = (key: string) => string
export function resolveText(text: ZuiText, translate?: Translate) {
  const value = typeof text === 'string' ? text : translate?.(text.key)
  if (!value?.trim()) throw Error('Expected a non-empty label or translation')
  return value
}

export function resolveDialog(preset: ZuiConfirmationPreset, translate?: Translate, count = 2) {
  const { actions, initialFocus = actions[0]?.id } = preset
  if (preset.schemaVersion !== '1.0.0' || preset.component !== 'confirmation' ||
      actions.length !== count || new Set(actions.map(a => a.id)).size !== count ||
      actions[0].role !== 'secondary' || actions[1].role === 'secondary') throw Error('Invalid dialog actions')
  const initial = actions.find(a => a.id === initialFocus)
  if (!initial || initial.disabled || initial.role === 'destructive') throw Error('Unsafe focus')
  const localize = (a: ZuiAction) => ({ ...a, label: resolveText(a.label, translate) })
  return { title: resolveText(preset.title, translate), initialFocus, actions: actions.map(localize) }
}
