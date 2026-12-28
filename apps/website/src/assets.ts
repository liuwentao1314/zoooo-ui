// Served from the fixed Playground cache on loopback only. No fixtures are bundled.
type LocalSamples = {
  assets?: Record<string, string>
  fonts?: string
  tabs?: Record<string, string[]>
  copy?: Record<string, string[][]>
}
async function loadSamples(): Promise<LocalSamples> {
  if (location.hostname !== '127.0.0.1') return {}
  try {
    const response = await fetch('./art/preview.json')
    if (response.ok) return await response.json()
  } catch {
    // A static mirror or offline copy still has the public illustrations.
  }
  return {}
}

const local = await loadSamples()
if (local.fonts) {
  const style = document.createElement('style')
  style.textContent = local.fonts
  document.head.append(style)
}
export const assets = local.assets ?? {}
export const copy = local.copy ?? {}
export const tabs = local.tabs ?? {}
