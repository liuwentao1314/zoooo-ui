export const samples = [
  // Authored scene locations and dates for the illustrated sample prints.
  { id:"camp", title:"Camp Selfie", width:630, place:"Lakeside Camp", taken:"2026-05-16" },
  { id:"roof", title:"Rooftop Breeze", width:686, place:"Old Town Rooftop", taken:"2026-05-24" },
  { id:"cake", title:"Strawberry Cake", width:480, place:"Corner Café", taken:"2026-06-07" },
  { id:"river", title:"Riverside Walk", width:705, place:"Riverside Path", taken:"2026-06-21" },
  { id:"wheel", title:"Night at the Fair", width:562, place:"Starlight Amusement Park", taken:"2026-07-11" },
  { id:"cat", title:"Rainy Day Cat", width:475, place:"The Windowsill at Home", taken:"2026-07-19" },
  { id:"forest", title:"Forest Stream", width:2048, height:1148, place:"Firefly Forest", taken:"2026-08-08" },
  { id:"moon", title:"Moonlit Garden", width:2048, height:1148, place:"Wisteria Garden", taken:"2026-08-23" },
  { id:"hills", title:"Moonlit Hills", width:2048, height:1148, place:"Moonlit Hills", taken:"2026-09-05" },
].map(photo => ({...photo, src:photo.height ? `assets/album/${photo.id}-photo.jpg` : `assets/${photo.id}.jpg`, height:photo.height ?? 337}));
// Grid tiles crop the original with object-fit. The viewer always keeps its native aspect.
for (const photo of samples) photo.thumb = photo.src;

export const wallWidth=2.68, wallHeight=1.08;
export const wall={x:2.77,top:2.46,bottom:1.38,left:-1.54,right:1.14};
