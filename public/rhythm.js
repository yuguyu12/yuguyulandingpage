import {drawThreads} from './threads.js'

const modes = {
  strain: ['Move','From your first step to your last rep, see how effort adds up in your daily strain score.'],
  sleep: ['Sleep','Explore the stages of your night and see how a nap adds to your total sleep.'],
  recovery: ['Recover','See how sleep and heart rate variability shape your recovery score each morning.']
}

export function setupRhythm(section){
  const canvas=section.querySelector('canvas')
  const ctx=canvas.getContext('2d')
  const title=section.querySelector('#rhythm-title span')
  const detail=section.querySelector('#rhythm-detail')
  const buttons=section.querySelectorAll('button[data-mode]')
  let active=false, paused=true, frame=0, last=0, time=0
  let sleep=0, recovery=0, turn=0, tilt=0, drift=0, drag=null

  function draw(){
    const size=canvas.width
    ctx.clearRect(0,0,size,size)
    drawThreads(ctx,size/2,size/2,size,time,sleep,recovery,turn,tilt)
  }
  function transition(amount){
    sleep+=((section.dataset.mode==='sleep'?1:0)-sleep)*amount
    recovery+=((section.dataset.mode==='recovery'?1:0)-recovery)*amount
  }
  function step(now){
    frame=requestAnimationFrame(step)
    if(now-last<1000/32)return
    const dt=Math.min(.065,(now-last)*.001)
    last=now
    transition(1-Math.exp(-dt*5))
    if(!drag){
      time+=dt*(.83-.49*sleep-.27*recovery)
      turn+=drift*dt
      drift*=Math.exp(-dt*3.5)
    }
    draw()
  }
  function refresh(){
    cancelAnimationFrame(frame)
    if(!active || document.hidden || document.querySelector('dialog[open]'))return
    const size=Math.round(Math.min(1250,canvas.clientWidth*Math.min(devicePixelRatio,2)))
    if(size!==canvas.width)canvas.width=canvas.height=size
    draw()
    if(!paused){
      last=performance.now()
      frame=requestAnimationFrame(step)
    }
  }
  new IntersectionObserver(([entry])=>{
    active=entry.isIntersecting
    refresh()
  }).observe(canvas)
  new ResizeObserver(refresh).observe(canvas)
  document.addEventListener('visibilitychange',refresh)
  const dialogs=new MutationObserver(refresh)
  for(const el of document.querySelectorAll('dialog'))dialogs.observe(el,{attributes:true,attributeFilter:['open']})

  for(const button of buttons)button.addEventListener('click',()=>{
    const {mode}=button.dataset
    if(mode===section.dataset.mode)return
    section.dataset.mode=mode
    for(const option of buttons)option.setAttribute('aria-pressed',option===button)
    title.textContent=modes[mode][0]
    detail.textContent=modes[mode][1]
    if(paused){
      transition(1)
      draw()
    }else{
      drift=2.5
      for(const el of [title.parentElement,detail]){
        el.getAnimations().forEach(a=>a.cancel())
        el.animate([{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],
          {duration:470,easing:'cubic-bezier(.22,.73,.17,1)'})
      }
    }
  })

  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0)return
    canvas.setPointerCapture(e.pointerId)
    drag={x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId}
    drift=0
  })
  canvas.addEventListener('pointermove',e=>{
    if(!drag || e.pointerId!==drag.id)return
    const dx=(e.clientX-drag.x)*5/canvas.clientWidth
    turn+=dx
    tilt=Math.max(-1.6,Math.min(1.6,tilt+(e.clientY-drag.y)*4/canvas.clientWidth))
    drift=Math.max(-4,Math.min(4,dx*1000/Math.max(8,e.timeStamp-drag.t)))
    drag.x=e.clientX
    drag.y=e.clientY
    drag.t=e.timeStamp
    if(paused)draw()
  })
  canvas.addEventListener('lostpointercapture',e=>{
    if(e.pointerId!==drag?.id)return
    if(paused || e.timeStamp-drag.t>100)drift=0
    drag=null
  })
  canvas.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
    e.preventDefault()
    turn+=e.key==='ArrowLeft' ? -.28 : e.key==='ArrowRight' ? .28 : 0
    tilt+=e.key==='ArrowUp' ? -.28 : e.key==='ArrowDown' ? .28 : 0
    if(paused)draw()
  })
  return off=>{
    paused=off
    drift=0
    if(paused)transition(1)
    refresh()
  }
}
