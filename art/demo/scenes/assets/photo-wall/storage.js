// The first local profile inherits the delivery's existing device album.
export function storageNames(owner,storage=localStorage){
 const firstKey='photo-wall.first-profile.v1';
 if(owner&&!storage.getItem(firstKey))storage.setItem(firstKey,owner);
 const suffix=owner&&storage.getItem(firstKey)!==owner?':'+encodeURIComponent(owner):'';
 return {wall:'apartment-photo-wall.v1'+suffix,album:'photo-wall-album'+suffix};
}
// The merged Demo already stores an album per account and a wall per apartment picture.
export function roomStorageNames(owner,slot){
 const account=encodeURIComponent(owner);
 return {wall:'zoooo-apartment-wall.v1:'+account+':'+slot,album:'zoooo-photo-wall-album:'+account};
}
export function pageStorageNames(params){
 if(params.has('playground')){
  return {wall:'playground.apartment-photo-wall.v1',album:'playground.photo-wall-album'};
 }
 return params.has('slot')?roomStorageNames(params.get('profile'),params.get('slot')):storageNames(params.get('profile'));
}
export function keepImageForWall(id,wall,undo,storage=localStorage,now=Date.now()){
 if(undo||wall.some(frame=>frame.photoId===id))return true;
 try{
  for(let i=0;i<storage.length;i++){
   const key=storage.key(i);
   if(key==='playground.apartment-photo-wall.v1'||key==='apartment-photo-wall.v1'||key.startsWith('apartment-photo-wall.v1:')||key.startsWith('zoooo-apartment-wall.v1:')){
    if(JSON.parse(storage.getItem(key)).some(frame=>frame.photoId===id))return true;
   }else if(key.startsWith('photo-wall.undo:')){
    const lease=JSON.parse(storage.getItem(key));
    if(lease.until>now&&lease.ids.includes(id))return true;
   }
  }
 }catch{return true}
 return false;
}
