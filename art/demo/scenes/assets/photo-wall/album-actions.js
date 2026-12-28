// Figma 5450:1266. All album hosts use the same controls, in reading order.
const actions = [
  ['flip-print', 'flip-photo', 'albumFlip', 'Flip photo'],
  ['delete-print', 'delete-photo', 'albumDeletePhoto', 'Delete from album'],
  ['print-download', 'save-photo', 'albumSave', '保存到设备'],
]

export function mountPhotoActions(tools, getPhoto, onResult) {
  const controls = actions.map(([id, asset, key, label]) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.id = id
    button.dataset.copyLabel = key
    button.setAttribute('aria-label', label)
    const icon = document.createElement('img')
    icon.src = new URL('./assets/album/' + asset + '.svg', import.meta.url)
    icon.alt = ''
    icon.draggable = false
    button.append(icon)
    return button
  })
  const [, remove, save] = controls
  remove.dataset.printDelete = ''
  remove.setAttribute('aria-haspopup', 'dialog')
  save.dataset.printSave = ''
  tools.replaceChildren(...controls)

  save.addEventListener('click', async () => {
    const photo = getPhoto()
    if (!photo || save.disabled) return
    save.disabled = true
    try {
      await saveOriginal(photo)
      if (getPhoto() === photo) onResult(true)
    } catch (error) {
      if (error.name !== 'AbortError' && getPhoto() === photo) onResult(false)
    } finally {
      save.disabled = false
    }
  })
}

async function saveOriginal(photo) {
  // Open the picker before awaiting the fetch, while user activation is live.
  const filename = photo.filename || photo.title || 'Photo'
  const extension = /\.(jpe?g|png|webp|gif|avif|heic)$/i.exec(photo.src)?.[0]
  const suggestedName = extension && !filename.toLowerCase().endsWith(extension.toLowerCase())
    ? filename + extension : filename
  const handle = await window.showSaveFilePicker?.({suggestedName})
  const response = await fetch(photo.src)
  const blob = await response.blob()
  if (!response.ok || !blob.size || !blob.type.startsWith('image/')) throw new Error('Photo unavailable')
  if (handle) {
    const writer = await handle.createWritable()
    try {
      await writer.write(blob)
      await writer.close()
    } catch (error) {
      await writer.abort().catch(() => {})
      throw error
    }
    return
  }

  // HTTP intranet deployments use a browser-managed download.
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  const suffix = blob.type.split('/')[1].replace('jpeg', 'jpg')
  link.download = /\.[a-z0-9]{2,5}$/i.test(suggestedName) ? suggestedName : suggestedName + '.' + suffix
  document.body.append(link)
  try { link.click() } finally {
    link.remove()
    setTimeout(() => URL.revokeObjectURL(link.href), 30000)
  }
}
