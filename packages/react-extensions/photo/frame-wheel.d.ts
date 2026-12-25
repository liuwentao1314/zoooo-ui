export const frameStyles:readonly {id:string;name:string;zh:string}[]
export function createFrameWheel(styles:readonly {id:string;name:string}[],textures:Readonly<Record<string,string>>|undefined,choose:(id:string)=>void):null|{
  open:(element:HTMLElement,style:string,options:{animate:boolean})=>void
  dispose:()=>void
}
