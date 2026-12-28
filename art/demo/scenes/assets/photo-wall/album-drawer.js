export function visibleAlbumPhotos(photos, excluded, {samples = true, sampleIds = new Set(), partyOnly = false} = {}) {
  return photos.filter(photo => {
    if (excluded.has(photo.id)) return false;
    if (sampleIds.has(photo.id)) return samples;
    return !partyOnly || (photo.id.startsWith("party-") && typeof photo.place === "string" && Boolean(photo.place.trim()));
  });
}

export function selectionAfterDelete(items, id) {
  const index = items.findIndex(photo => photo.id === id);
  if (index < 0) return items[0] ?? null;
  return items[index + 1] ?? items[index - 1] ?? null;
}

export function createAlbumTile(document, photo) {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "photo-choice";
  if (photo.id) button.dataset.photo = photo.id;
  button.setAttribute("aria-label", photo.title);
  const face = document.createElement("span");
  face.className = "album-print";
  const image = document.createElement("img");
  image.src = photo.thumb;
  image.alt = "";
  image.width = image.height = 90;
  image.draggable = false;
  face.append(image);
  button.append(face);
  item.append(button);
  return item;
}

export function albumDrawerHTML({albumOnly = false, importing = false, wallOptions = false} = {}) {
  const options = albumOnly ? "" : `
      <details class="album-options" ${wallOptions ? "" : "hidden"}><summary aria-label="Wall options"><svg class="ui-icon" aria-hidden="true"><use href="#icon-more"/></svg></summary>
      <div><button type="button" data-action="gallery"><svg class="ui-icon" aria-hidden="true"><use href="#icon-wall"/></svg>View Wall</button>
      <button class="clear-wall" type="button" data-action="clear-wall"><svg class="ui-icon" aria-hidden="true"><use href="#icon-clear"/></svg>Clear Wall</button></div></details>`;
  const empty = albumOnly
    ? `<p class="album-empty"><span>No photos yet</span><small>Photos you save in a party room appear here.</small></p>`
    : `<p class="album-empty">No photos yet</p>`;
  const add = albumOnly ? "" : `
      <button type="button" class="album-add" data-action="add" aria-label="Add photos" ${importing ? "disabled" : ""}>
        <span class="add-face"><span class="add-label"><img src="assets/album/add.svg" width="24" height="24" alt=""><span>Add</span></span><span class="add-dots" aria-hidden="true"></span></span></button>`;
  return `<div class="album-heading"><h2 id="drawer-title" tabindex="-1">Album</h2>${options}</div>
      <scroll-port><div class="drawer-content"><ul class="album"></ul>${empty}</div></scroll-port>${add}`;
}
