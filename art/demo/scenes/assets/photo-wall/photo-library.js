// The browser and the iOS picker both deliver Files. Store display-ready images on device.
import {pageStorageNames} from './storage.js';
const dbName=pageStorageNames(new URLSearchParams(location.search)).album;
const connections=new Map();

async function database(name=dbName) {
  let connection=connections.get(name);
  if (!connection) {
    connection = new Promise((resolve, reject) => {
      const request = indexedDB.open(name, 2);
      let blocked = false;
      request.onblocked = () => { blocked = true; reject(new Error("Album upgrade blocked by another open preview")); };
      request.onupgradeneeded = event => {
        if (event.oldVersion < 1) request.result.createObjectStore("photos", {keyPath:"id"});
        request.result.createObjectStore("removed");
      };
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        if (blocked) { db.close(); return; }
        db.onversionchange = () => { db.close(); connections.delete(name); };
        resolve(db);
      };
    }).catch(error => { connections.delete(name); throw error; });
  }
  connections.set(name,connection);return connection;
}

function materialize({id, title, filename, width, height, created, image, preview, type, previewType = type, place, taken}) {
  const url = (data, type) => URL.createObjectURL(data instanceof Blob ? data : new Blob([data], {type}));
  return {id, title, filename, width, height, created, place, taken,
    src:url(image, type), thumb:url(preview, previewType)};
}

export async function readImportedPhotos(name) {
  const db = await database(name);
  const records = await new Promise((resolve, reject) => {
    const request = db.transaction("photos").objectStore("photos").getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return records.sort((a,b) => b.created - a.created).map(materialize);
}

export async function removedFromAlbum() {
  const db = await database();
  return new Promise((resolve, reject) => {
    const request = db.transaction("removed").objectStore("removed").getAllKeys();
    request.onsuccess = () => resolve(new Set(request.result));
    request.onerror = () => reject(request.error);
  });
}

export async function deleteAlbumPhoto(id, keepImage) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(["photos", "removed"], "readwrite");
    tx.oncomplete = resolve;
    tx.onabort = () => reject(tx.error || new Error("Couldn’t save the album."));
    // A mounted print still references its original pixels after leaving the album.
    if (/^(local|party)-/.test(id) && !keepImage) tx.objectStore("photos").delete(id);
    tx.objectStore("removed").put(true, id);
  });
}

async function raster(image, width, height, type, square = false) {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  const ctx = c.getContext("2d");
  const w = image.naturalWidth, h = image.naturalHeight;
  const sw = square ? Math.min(w,h) : w, sh = square ? sw : h;
  ctx.drawImage(image, (w-sw)/2, (h-sh)/2, sw, sh, 0, 0, width, height);
  try {
    return await new Promise((resolve, reject) => c.toBlob(blob => {
      if (blob) resolve(blob); else reject(new Error("Couldn’t convert the image."));
    },type,.91));
  } finally { c.width = c.height = 0; }
}

export async function importPhoto(file, created, stableId, place, {original = false} = {}) {
  const image = new Image();
  image.src = URL.createObjectURL(file);
  try {
    await image.decode();
    const keepFile = original && /^image\/(jpeg|png|webp|gif|avif)$/i.test(file.type);
    const scale = keepFile ? 1 : Math.min(1, 2400/Math.max(image.naturalWidth,image.naturalHeight));
    const width = Math.max(1,Math.round(image.naturalWidth*scale));
    const height = Math.max(1,Math.round(image.naturalHeight*scale));
    const id = stableId || "local-" + Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(16).padStart(8,"0")).join("");
    const previewType = /png|webp|gif/i.test(file.type) ? "image/png" : "image/jpeg";
    const type = keepFile ? file.type : previewType;
    // Store bytes instead of WebKit's temporary file-backed canvas blobs.
    const record = {id, created, place, title:file.name.replace(/\.[^.]+$/,"") || "My Photo", width, height, type,
      filename:keepFile && !stableId ? file.name : undefined, previewType,
      image:await (keepFile ? file : await raster(image,width,height,type)).arrayBuffer(),
      preview:await (await raster(image,240,240,previewType,true)).arrayBuffer()};
    const db = await database();
    await new Promise((resolve,reject) => {
      const tx = db.transaction("photos","readwrite");
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error || new Error("Couldn’t save the album."));
      tx.objectStore("photos").add(record);
    });
    return materialize(record);
  } finally { URL.revokeObjectURL(image.src); }
}
