// The preview server and the static site both supply a same-origin art manifest.
// Paths are relative to the page, even when it is hosted under a project folder.
type Samples = {
  assets?: Record<string, string>
  fonts?: string
  tabs?: Record<string, string[]>
  copy?: Record<string, string[][]>
}
async function loadSamples(): Promise<Samples> {
  try {
    const response = await fetch('./art/preview.json?v=2', { cache: 'no-cache', mode: 'same-origin' })
    if (!response.ok) return {}
    const samples: Samples = await response.json()
    if (samples.assets?.sceneBase) {
      // Dynamic import() resolves relative to the JS chunk, unlike images and the iframe.
      const base = new URL(samples.assets.sceneBase, document.baseURI)
      if (base.origin !== location.origin) return {}
      samples.assets.sceneBase = base.href
    }
    return samples
  } catch {
    // Static mirrors without the optional demo assets still have the built-in illustrations.
    return {}
  }
}

const samples = await loadSamples()
if (samples.fonts) {
  const style = document.createElement('style')
  style.textContent = samples.fonts
  document.head.append(style)
}
export const assets = samples.assets ?? {}
export const copy = samples.copy ?? {}
export const tabs = samples.tabs ?? {}
