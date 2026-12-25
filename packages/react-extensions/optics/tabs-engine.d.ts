// The subset of the original shared engine used by the rectangular lens.
type Paint = (context:CanvasRenderingContext2D)=>void
interface Lens extends Material {
  left:number; top:number; width:number; height:number
  cx:number; cy:number; hx:number; hy:number; radius:number; unit:number; bodyX:number
  screenX:number; screenY:number; cursorLight:boolean; pointerLight:boolean
  reflection:{height:number; paint:Paint}
}
export interface Material {
  bevel:number; shadow:number; shadowSoftness:number; shadowOffset:number
  strength:number; color:number[]; surface:number[]; restingAlpha:number; edgeClear:number
  refraction:{paint:Paint; refract:number; magnify:number; dispersion:number; blurCenter:number; blurEdge:number; frost:number}
}
export interface GlassView {
  canvas:HTMLCanvasElement
  ctx:CanvasRenderingContext2D
  visible:boolean
  dirty:boolean
  choices:boolean
  step:(dt:number,still:boolean)=>boolean
  lens:()=>Lens|null
  drawn:()=>void
  lost:()=>void
}
export function getGlassEngine():{
  add(view:GlassView):void
  remove(view:GlassView):void
  wake():void
}|null
