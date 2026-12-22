// Illustrative readings for the website. All charts share a local clock cursor.
const heart = [
  63,64,62,62,61,63,65,63,62,61,63,65,66,65,63,62,63,67,66,65,
  67,66,65,68,70,71,70,69,72,74,73,77,76,74,70,69,68,67,66,68,
  71,74,79,81,80,86,83,81,76,75,74,78,75,73,72,70,72,71,70,72,71
]
const steps = [
  78,41,89,143,215,384, 108,56,89,94,26,0, 42,125,230,74,32,18,
  65,51,6,0,56,9, 120,87,210,440,572,387, 131,35,48,12,0,25,
  45,134,37,6,24,86, 139,256,389,411,370,244, 102,58,56,0,138,165,
  263,517,656,580,442,284
]
// Independent sample strain scores at the end of each ten-minute interval.
const effort = [
  0.4,0.6,0.8,1.1,1.6,2.4, 2.7,2.8,2.9,3.1,3.1,3.1, 3.2,3.4,3.8,4.0,4.1,4.1,
  4.3,4.4,4.4,4.4,4.5,4.5, 4.7,4.8,5.0,5.5,6.0,6.4, 6.6,6.7,6.9,6.9,6.9,7.0,
  7.1,7.3,7.4,7.4,7.5,7.7, 7.9,8.1,8.5,8.9,9.2,9.4, 9.6,9.7,9.8,9.8,10,10.2,
  10.5,10.9,11.5,12,12.4,12.6
]
const temperature = [
  32.1,32.3,32.4,32.2,32.6,33,33.1,33.5,33.6,33.4,33.5,33.7,33.2,
  32.7,32.1,31.9,31.4,31.2,30.9,31.6,32.1,32.3,32.4,32.7,31.6,
  31.1,31.2,31.9,31.7,32,32.3,31.9,31.3,31.5,32.2,32.8,32.4,32,32.4,
  32.7,33.3,32.8,32.6,32.1,31.8,32.6,32.9,33.1,33.3
]
const stages = ['Awake','REM','Light','Deep']
const stageColours = ['#ffb36b','#58dda9','#98b2ff','#8b76f1']
// [stage, duration in minutes] from 22:30 to 06:30, including 18 awake minutes.
const night = [
  [0,6],[2,18],[3,37],[2,31],[1,14],[2,25],[3,33],[2,17],[1,20],[0,4],
  [2,23],[3,17],[2,35],[1,23],[2,37],[3,16],[2,12],[1,29],[0,3],[2,50],[1,25],[0,5]
]
const minutes = night.flatMap(([stage,length])=>Array(length).fill(stage))
const asleep = minutes.filter(stage=>stage!==0).length
const charts = [
  {key:'recovery',title:'Recovery',icon:'recover',label:'Heart rate',tone:'#64efc1',ink:'#ff7492',
    start:360,interval:2,data:heart,ticks:[90,75,60],initial:43},
  {key:'strain',title:'Daily strain',icon:'strain',label:'Steps in 10 min',tone:'#ffad74',ink:'#ffad74',
    start:480,interval:10,data:steps,ticks:[700,350,0],initial:59},
  {key:'sleep',title:'Total sleep',icon:'sleep',label:'Sleep stage',tone:'#adbdff',ink:'#adbdff',
    start:1350,interval:1,data:minutes,ticks:stages,initial:259},
  {key:'temperature',title:'Skin temperature',icon:'temp',label:'',tone:'#ffbb84',ink:'#ffbb84',
    start:0,interval:30,data:temperature,ticks:[34,32,30],initial:35}
]
const clock = minutes=>{
  const pad=n=>String(n).padStart(2,'0')
  return pad(Math.floor(minutes/60)%24)+':'+pad(minutes%60)
}
const yAt = (chart,value)=>{
  if(chart.key==='sleep')return 8+value*28
  const [high,,low]=chart.ticks
  return 95-90*(value-low)/(high-low)
}
let uid=0

function graph(chart,id){
  const grid = chart.ticks.map((val,i)=>{
    const y=yAt(chart,chart.key==='sleep'?i:val)
    return '<path d="M0 '+y+'H480" stroke="#ffffff22" vector-effect="non-scaling-stroke"/>'
  }).join('')
  if(chart.key==='sleep'){
    let x=0, y=8
    const blocks=night.map(([stage,duration])=>{
      const before=y
      y=yAt(chart,stage)
      const block=`<path d="M${x} ${before}V${y}" stroke="#c2d3ff72" vector-effect="non-scaling-stroke"/>
        <rect x="${x}" y="${y-5}" width="${duration}" height="10" rx="2" fill="${stageColours[stage]}"/>`
      x+=duration
      return block
    })
    return grid+blocks.join('')
  }
  if(chart.key==='strain'){
    return grid+chart.data.map((count,i)=>{
      const y=yAt(chart,count)
      return `<rect x="${i*8+1.5}" y="${y}" width="5" height="${95-y}" fill="currentColor" rx="2" opacity="${.4+count/1200}"/>`
    }).join('')
  }
  const path=chart.data.map((v,i)=>`${i*480/(chart.data.length-1)} ${yAt(chart,v)}`).join(' L')
  return `${grid}<defs><linearGradient id="${id}" x2="0" y2="1">
       <stop stop-color="currentColor" stop-opacity=".32"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/>
     </linearGradient></defs>
     <path d="M${path} V100 H0 Z" fill="url(#${id})"/>
     <path d="M${path}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`
}

export function setupDayCharts(container){
  const id='day-fill-'+(++uid)
  container.innerHTML=`
    <div class="dc-top">
      <span class="dc-heading"><svg class="ic" aria-hidden="true"><use/></svg><span></span></span>
      <span class="dc-score"></span>
    </div>
    <div class="dc-rail" aria-hidden="true"></div>
    <div class="dc-row">
      <div class="dc-reading"><span class="dc-label"></span><span class="dc-value"></span></div>
      <div class="dc-units" role="group" aria-label="Temperature unit" hidden>
        <button type="button" data-unit="C">°C</button><button type="button" data-unit="F">°F</button>
      </div>
      <span class="dc-hint"><span aria-hidden="true">↔</span> Drag to explore</span>
    </div>
    <div class="dc-graph">
      <div class="dc-labels" aria-hidden="true"></div>
      <div class="dc-plot">
        <svg viewBox="0 0 480 100" preserveAspectRatio="none" aria-hidden="true"></svg>
        <div class="dc-pointer" aria-hidden="true"></div>
        <div class="dc-axis" aria-hidden="true">
          <span class="dc-start"></span><span class="dc-time"></span><span class="dc-end"></span>
        </div>
        <input type="range" min="0" step="1" autocomplete="off">
      </div>
    </div>`
  const one=s=>container.querySelector(s)
  const score=one('.dc-score'),rail=one('.dc-rail'),range=one('input')
  const plot=one('.dc-plot'),drawing=one('.dc-plot svg'),value=one('.dc-value'),time=one('.dc-time')
  const units=one('.dc-units'),start=one('.dc-start'),end=one('.dc-end')
  let scene=-1,chart,index,unit='C'
  let paused=matchMedia('(prefers-reduced-motion:reduce)').matches
  let visible=false,pending=false,frame=0
  const convert=c=>unit==='C'?c:c*1.8+32
  function updateAxis(){
    one('.dc-labels').innerHTML=chart.ticks.map((val,i)=>{
      const y=yAt(chart,scene===2?i:val)
      const label=scene===3?Math.round(convert(val))+'°':val
      const mark=scene===2?`<i style="background:${stageColours[i]}"></i>`:''
      return `<span style="top:${y}%">${mark}${label}</span>`
    }).join('')
  }

  function updateScore(progress){
    if(scene===0){
      score.innerHTML=Math.round(84*progress)+'<small>%</small>'
      rail.firstElementChild.style.transform='scaleX('+(.84*progress)+')'
    }else if(scene===1){
      score.innerHTML=(effort[index]*progress).toFixed(1)+'<small> / 21</small>'
      rail.firstElementChild.style.transform='scaleX('+(effort[index]*progress/21)+')'
    }else if(scene===2){
      const duration=Math.round(asleep*progress)
      score.innerHTML=Math.floor(duration/60)+'<small>h </small>'+duration%60+'<small>m</small>'
    }else{
      score.innerHTML=convert(chart.data[index]).toFixed(1)+'<small>°'+unit+'</small>'
    }
  }

  function select(){
    index=Number(range.value)
    const reading=chart.data[index]
    // A step bar reports the interval just completed. Night readings wrap at midnight.
    const at=chart.start+(index+(scene===1?1:0))*chart.interval
    const moment=scene===3 && at===1440?'24:00':clock(at)
    const x=scene===1||scene===2?(index+.5)/chart.data.length:index/(chart.data.length-1)
    const ink=scene===2?stageColours[reading]:chart.ink
    container.style.setProperty('--dc-ink',ink)
    plot.style.setProperty('--dc-x',x*100+'%')
    plot.style.setProperty('--dc-y',yAt(chart,reading)+'%')
    time.textContent=moment
    start.style.visibility=x<.32?'hidden':''
    end.style.visibility=x>.68?'hidden':''
    value.textContent=scene===0?reading+' bpm':scene===1?String(reading):scene===2?stages[reading]:''
    const spoken=scene===1?reading+' steps in ten minutes, strain '+effort[index]:
      scene===3?convert(reading).toFixed(1)+' degrees '+(unit==='C'?'Celsius':'Fahrenheit'):value.textContent
    range.setAttribute('aria-valuetext',moment+', '+spoken)
    updateScore(1)
  }
  function finish(){
    cancelAnimationFrame(frame)
    frame=0
    pending=false
    drawing.getAnimations().forEach(a=>a.cancel())
    one('.dc-pointer').getAnimations().forEach(a=>a.cancel())
    updateScore(1)
  }
  function reveal(){
    pending=false
    if(paused)return
    const duration=920
    drawing.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],
      {duration,easing:'cubic-bezier(.23,.73,.25,1)'})
    one('.dc-pointer').animate([{opacity:0},{opacity:0,offset:.58},{opacity:1}],{duration})
    if(scene===3)return
    const began=performance.now()
    const tick=now=>{
      const t=Math.min(1,Math.max(0,(now-began)/duration))
      updateScore(1-(1-t)**3)
      frame=t<1?requestAnimationFrame(tick):0
    }
    tick(began)
  }
  function setScene(next){
    if(!charts[next] || next===scene)return
    if(chart)finish()
    scene=next
    chart=charts[next]
    container.dataset.chart=chart.key
    container.style.setProperty('--dc-tone',chart.tone)
    one('.dc-heading use').setAttribute('href','#'+chart.icon)
    one('.dc-heading span').textContent=chart.title
    one('.dc-label').textContent=chart.label
    one('.dc-reading').hidden=scene===3
    units.hidden=scene!==3
    for(const button of units.children)button.setAttribute('aria-pressed',button.dataset.unit===unit)
    rail.innerHTML=scene===2?[3,2,1,0].map(stage=>
      `<i style="flex:${minutes.filter(s=>s===stage).length};background:${stageColours[stage]}"></i>`).join(''):'<i></i>'
    drawing.innerHTML=graph(chart,id)
    updateAxis()
    start.textContent=clock(chart.start)
    end.textContent=scene===3?'24:00':clock(chart.start+chart.interval*(chart.data.length-(scene===0?1:0)))
    range.max=chart.data.length-1
    range.value=chart.initial
    range.setAttribute('aria-label','Sample '+(scene===3?chart.title:chart.label).toLowerCase()+' by time')
    select()
    if(visible)reveal()
    else pending=true
  }
  for(const button of units.children)button.addEventListener('click',()=>{
    unit=button.dataset.unit
    for(const option of units.children)option.setAttribute('aria-pressed',option===button)
    updateAxis()
    select()
  })
  range.addEventListener('pointerdown',finish)
  range.addEventListener('keydown',finish)
  range.addEventListener('input',select)
  setScene(0)
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting && entry.intersectionRatio>=.1
    if(visible && pending)reveal()
    if(!visible && frame)finish()
  },{threshold:[0,.1]}).observe(container)
  return {setScene,setPaused(off){
    paused=off
    if(paused)finish()
  }}
}
