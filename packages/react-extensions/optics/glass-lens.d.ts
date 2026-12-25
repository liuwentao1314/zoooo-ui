import type { Material } from './tabs-engine.js'
export function liquidMaterial(amount:number,paint:(context:CanvasRenderingContext2D)=>void):Material
export interface TabLens {
  available:boolean
  refresh():void
  sync():void
  dispose():void
}
export function mountTabLens(canvas:HTMLCanvasElement,
  readRoomFrame:(send:(scene:HTMLCanvasElement)=>void)=>void,
  options:{
    enabled:boolean
    onLost:()=>void
    directionalDrag:boolean
    immediateReducedMotion:boolean
    backdropTint:string
    restingAlpha:number
    matchLabelOpacity:boolean
    restingLabelColor:()=>string
  }):TabLens
