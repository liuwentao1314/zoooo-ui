// The entry pages load colors.css before any module runs. Canvas and data URLs
// need literal colors because they cannot inherit custom properties.
// The offline registry check only reads guide metadata and has no DOM.
const root = globalThis.document && getComputedStyle(document.documentElement)
export const read = token => root?.getPropertyValue(token).trim() ?? ''
export const selected = read('--z-selected')
export const action = read('--z-action')
export const alertColor = read('--z-alert')

// Preserve var() references in exported tints. Computed styles flatten them.
export function paletteCSS(prefix = '--z-') {
  const rules = document.getElementById('product-colors').sheet.cssRules
  const {style} = [...rules].find(rule => rule.selectorText === ':root')
  const declarations = [...style].filter(key => key.startsWith(prefix))
    .map(key => '  ' + key + ': ' + style.getPropertyValue(key).trim() + ';')
  return [':root {', ...declarations, '}'].join('\n')
}
