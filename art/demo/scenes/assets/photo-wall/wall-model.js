import { createWallLayout } from './wall-layout.js';
import { frameInset, fittedProfileScale } from './frame-mesh.js';
import { giftProfiles } from './gift-frames.js';
import { wallWidth, wallHeight } from './wall-assets.js';

export const wallUnits = {width:600, height:600 * wallHeight / wallWidth};
export const metersPerUnit = wallWidth / wallUnits.width;
export const minFrameSize = .35;
const maxPhotoWidth = 110, maxPhotoHeight = 74;
const styles = new Set([...Object.keys(giftProfiles), 'heirloom', 'wood', 'cream', 'olive', 'clay']);
const clamp = value => Math.min(1, Math.max(0, value));

export function createWallModel(photoById) {
  function frameSize(entry) {
    const photo = photoById(entry.photoId);
    const ratio = (photo.width * entry.crop.w) / (photo.height * entry.crop.h);
    const width = Math.min(maxPhotoWidth, maxPhotoHeight * ratio) * entry.size;
    return { width, height: width / ratio, ratio };
  }

  function fullPhotoWidth(photo) {
    return Math.min(maxPhotoWidth, maxPhotoHeight * photo.width / photo.height);
  }

  function photoProfileScale(style, photo) {
    const width = fullPhotoWidth(photo) * metersPerUnit;
    return fittedProfileScale(style, width, width * photo.height / photo.width);
  }

  function profileScale(entry) {
    return photoProfileScale(entry.style, photoById(entry.photoId));
  }

  function frameBounds(entry) {
    const {width,height} = frameSize(entry);
    const rail = frameInset(entry.style) / metersPerUnit;
    const rim = rail * profileScale(entry);
    return {width:width+2*rim,height:height+2*rim,margin:entry.style === "heirloom" ? 6 : Math.max(0,12-rail)};
  }
  const layout = createWallLayout(wallUnits, frameBounds);

  function restore(saved) {
    const entries = saved.flatMap((entry, index) => {
      const crop = entry?.crop;
      const style = entry?.style === "gold" ? "clay" : entry?.style;
      if (!photoById(entry?.photoId) || !styles.has(style) ||
          !crop || !["x", "y", "w", "h"].every(key => Number.isFinite(crop[key])) ||
          crop.x < 0 || crop.y < 0 || crop.w <= 0 || crop.h <= 0 ||
          crop.x + crop.w > 1.000001 || crop.y + crop.h > 1.000001) return [];
      const pos = Number.isFinite(entry.pos?.x) && Number.isFinite(entry.pos?.y)
        ? { x: clamp(entry.pos.x), y: clamp(entry.pos.y) }
        : { x: [.26, .5, .74][index] ?? .5, y: .48 };
      // Entries saved before variable sizing used the maximum footprint for their aspect.
      const size = Number.isFinite(entry.size) && entry.size > 0 ? Math.min(1, entry.size) : 1;
      const frame = { photoId: entry.photoId, style, crop, pos, size };
      return [frame];
    });
    // Give already valid placements priority when reopening older rooms.
    const placed = [], conflicts = [];
    for (const entry of entries) {
      if (layout.fits(entry,entry.pos,placed)) placed.push(entry);
      else conflicts.push(entry);
    }
    for (const entry of conflicts) {
      const pos = layout.nearest(entry,entry.pos,placed);
      if (!pos) {
        // Only a legacy room with more content than its free space needs repacking.
        layout.arrangeGrid(entries);
        break;
      }
      entry.pos = pos;
      placed.push(entry);
    }
    // Restore undersized legacy prints without displacing their neighbours.
    let enlarged = false;
    for (const entry of entries) {
      if (entry.size >= minFrameSize) continue;
      const pos = layout.nearest({...entry, size:minFrameSize}, entry.pos, entries.filter(other => other !== entry));
      if (pos) {
        entry.pos = pos;
        entry.size = minFrameSize;
        enlarged = true;
      }
    }
    return {entries, adjusted: conflicts.length > 0 || enlarged};
  }

  return {frameSize, fullPhotoWidth, frameBounds, profileScale, photoProfileScale, layout, restore};
}
