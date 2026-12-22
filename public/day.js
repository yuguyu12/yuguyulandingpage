import {setupDayCharts} from './day-charts.js'
import {setupSky} from './sky.js'

const clamp=n=>Math.max(0,Math.min(1,n))
const headings=['Good morning.','In full stride.','Lights out.']
const stops=[.03,.5,.97]

export function setupDay(){
  const day=document.querySelector('#day')
  const frame=day.querySelector('.day-frame')
  const heading=day.querySelector('h2')
  const options=[...day.querySelectorAll('[data-time]')]
  const chart=setupDayCharts(day.querySelector('.day-charts'))
  let scene=0,paused=false,header=0,span=0

  // Build the shared texture as the visitor approaches any sky, including deep links.
  const prepare=new IntersectionObserver(entries=>{
    if(!entries.some(entry=>entry.isIntersecting))return
    prepare.disconnect()
    setupSky()
  },{rootMargin:'100% 0px'})
  for(const layer of document.querySelectorAll('.galaxy'))prepare.observe(layer)

  function show(next){
    if(scene===next)return
    scene=next
    day.dataset.scene=scene
    heading.textContent=headings[scene]
    heading.getAnimations().forEach(a=>a.cancel())
    if(!paused)heading.animate([{opacity:.1,translate:'0 12px'},{opacity:1,translate:'0 0'}],
      {duration:520,easing:'cubic-bezier(.22,.8,.32,1)'})
    options.forEach((button,i)=>button.setAttribute('aria-pressed',i===scene))
    chart.setScene(scene)
  }

  function update(){
    const bounds=day.getBoundingClientRect()
    const visible=bounds.top<innerHeight && bounds.bottom>header
    day.classList.toggle('in-view',visible)
    if(!visible)return
    const distance=header-bounds.top
    const progress=span?clamp(distance/span):stops[scene]
    if(span)show(progress<.29?0:progress<.7?1:2)
    const sunrise=clamp((distance+innerHeight*.46)/(innerHeight*.46+span*.23))
    day.style.setProperty('--rise',(paused?stops[scene]:progress).toFixed(3))
    day.style.setProperty('--morning',paused||!span?'1':sunrise.toFixed(3))
  }
  function measure(){
    header=parseFloat(getComputedStyle(day).getPropertyValue('--header'))
    // Short windows need a normal scrolling section, with the same three controls.
    day.classList.toggle('is-pinned',frame.offsetHeight<=innerHeight-header+1)
    span=day.offsetHeight-frame.offsetHeight
    update()
  }
  function choose(index){
    if(span){
      const top=scrollY+day.getBoundingClientRect().top-header+stops[index]*span
      window.scrollTo({top,behavior:'instant'})
    }
    show(index)
    update()
  }
  options.forEach((button,i)=>{
    button.addEventListener('click',()=>choose(i))
    button.addEventListener('keydown',e=>{
      const keys={ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2}
      if(!Object.hasOwn(keys,e.key))return
      e.preventDefault()
      const next=keys[e.key]
      options[next].focus({preventScroll:true})
      choose(next)
    })
  })
  new ResizeObserver(measure).observe(frame)
  window.addEventListener('resize',measure)
  measure()
  return {update,setPaused(off){
    paused=off
    chart.setPaused(off)
    if(off)heading.getAnimations().forEach(a=>a.cancel())
  }}
}

export function setupDemos(){
  const trigger=document.querySelector('.try-app [data-demo]')
  const guide=document.querySelector('.try-app [data-guide]')
  const breath=document.querySelector('.try-app [data-breathe]')
  const dialog=document.querySelector('#app-demo')
  const examples=[
    {chart:0,title:'Morning recovery',label:'Explore recovery'},
    {chart:2,title:'A night of sleep',label:'Explore sleep stages'},
    {chart:1,title:'Activity over time',label:'Explore daily strain'},
    {chart:3,title:'Skin temperature',label:'Try the temperature chart'}
  ]
  let selected,chart,paused=false
  trigger.addEventListener('click',()=>{
    dialog.querySelector('h2').textContent=selected.title
    chart??=setupDayCharts(dialog.querySelector('.day-charts'))
    chart.setPaused(paused)
    chart.setScene(selected.chart)
    dialog.showModal()
    dialog.scrollTop=0
  })
  return {
    select(index){
      selected=examples[index]
      trigger.hidden=!selected
      if(selected)trigger.textContent=selected.label
      guide.hidden=index!==4
      breath.hidden=index!==5
    },
    setPaused(off){
      paused=off
      chart?.setPaused(off)
    }
  }
}
