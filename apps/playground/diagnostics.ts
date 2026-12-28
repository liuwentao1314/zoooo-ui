// Optional switch diagnostic. Magnify pixels from the actual lens surface.
export function drawStripes(canvas:HTMLCanvasElement){
  const ctx=canvas.getContext('2d')!
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
  let frame=0
  function render(t:number){
    const offset=reduce?0:Math.floor(t/65)%14
    ctx.fillStyle='#8eb3d5'
    ctx.fillRect(0,0,canvas.width,canvas.height)
    for(let x=-14+offset;x<canvas.width;x+=14){
      ctx.fillStyle='#eff9ff'
      ctx.fillRect(x,0,4,canvas.height)
      ctx.fillStyle='#41608c'
      ctx.fillRect(x+4,0,3,canvas.height)
    }
    if(!reduce)frame=requestAnimationFrame(render)
  }
  render(0)
  return ()=>cancelAnimationFrame(frame)
}

export function magnifyLens(source:HTMLCanvasElement,preview:HTMLCanvasElement){
  const lens=source.parentElement!.querySelector<HTMLCanvasElement>('.zx-track canvas')!
  const track=lens.parentElement!
  const ctx=preview.getContext('2d')!
  let frame=0
  function draw(){
    if(!track.hasAttribute('data-painted')||!track.hasAttribute('data-lensing'))return
    const sx=lens.width/92,sy=lens.height/96
    ctx.clearRect(0,0,preview.width,preview.height)
    ctx.drawImage(lens,6*sx,13*sy,80*sx,38*sy,0,0,preview.width,preview.height)
    frame=requestAnimationFrame(draw)
  }
  function refresh(){cancelAnimationFrame(frame);draw()}
  const observer=new MutationObserver(refresh)
  observer.observe(track,{attributes:true,attributeFilter:['data-painted','data-lensing']})
  refresh()
  return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
}
