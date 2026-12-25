// Interface used by the Playground switch adapter. The pinned engine is unmodified.
export interface Spring { x:number; v:number }
export const PRESS: {omega:number; zeta:number}
export const sliderOptics: Record<string, number>
export function saturate(x:number):number
export function stepSpring(spring:Spring, target:number, omega:number, zeta:number, dt:number):boolean
export function scaleOptics(optics:typeof sliderOptics, scale:number):typeof sliderOptics
export function pressedLens(press:number, from:{w:number;h:number}, to:{w:number;h:number},
  frost:number, optics:typeof sliderOptics):Record<string,number>
export function drawTrack(ctx:CanvasRenderingContext2D,opts:{
  x:number;y:number;length:number;height:number;fillEnd:number;track:string;accent:string;fillOpacity:number
}):void
export interface View { invalidate():void; dispose():void }
export function getGlassRuntime():Promise<{createView(canvas:HTMLCanvasElement,spec:()=> {
  width:number; height:number; unit:number; cursorLight:boolean; lensOnly:boolean
  step(dt:number,reduced:boolean):boolean
  draw(ctx:CanvasRenderingContext2D):Record<string,number|string>
}):Promise<View>}>
