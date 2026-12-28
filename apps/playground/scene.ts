// Keep the canvas and its optical sample in sync, including still/reduced-motion previews.
export function paintScene(canvas:HTMLCanvasElement,color:boolean,stripes:boolean,animated=true){
  const ctx=canvas.getContext('2d')!
  let frame=0
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const render=(now:number)=>{
    const t=motion.matches||!animated?1:now/2700
    const w=canvas.width,h=canvas.height
    const grad=ctx.createLinearGradient(0,0,w*.56,h)
    grad.addColorStop(0,color?'#acd6fb':'#b5bdc8')
    grad.addColorStop(.5,color?'#d4caed':'#dadce2')
    grad.addColorStop(1,color?'#ffcfac':'#f6f7f8')
    ctx.fillStyle=grad
    ctx.fillRect(0,0,w,h)
    const sun=ctx.createRadialGradient(w*.73,164,5,w*.73,164,84)
    sun.addColorStop(0,'#fff9da');sun.addColorStop(.85,'#fff3c5');sun.addColorStop(1,'#fff5dd70')
    ctx.fillStyle=color?sun:'#f8f9fb';ctx.beginPath();ctx.arc(w*.73,164,76,0,Math.PI*2);ctx.fill()
    const colors=!color?['#a9b0c4','#8894aa','#718198','#57647b','#384a61']:['#aa9ecd','#7d8dc6','#4c80ab','#266e82','#164959']
    colors.forEach((color,i)=>{
      ctx.beginPath();ctx.moveTo(0,h)
      for(let x=0;x<=w;x+=4){
        const y=344+73*i+Math.cos(x/(181+i*25)+i*2.3+t*.2)*84+Math.sin(x/90+i*3-t*.1)*16
        ctx.lineTo(x,y)
      }
      ctx.lineTo(w,h);ctx.fillStyle=color;ctx.fill()
    })
    if(stripes){
      for(let x=(now/20)%36-36;x<w;x+=36){ctx.fillStyle='#ffffff44';ctx.fillRect(x,0,12,h)}
    }
    if(animated&&!motion.matches)frame=requestAnimationFrame(render)
  }
  function start(){
    cancelAnimationFrame(frame)
    render(0)
    canvas.dispatchEvent(new Event('zui-redraw'))
  }
  start()
  motion.addEventListener('change',start)
  return ()=>{cancelAnimationFrame(frame);motion.removeEventListener('change',start)}
}
