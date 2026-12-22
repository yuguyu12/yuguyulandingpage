// Three equal-paced breaths. Every cue and contour uses the same elapsed time.
const phaseMs = 5000
const cycleMs = 2 * phaseMs
const duration = 3 * cycleMs

export function setupBreath(){
  const dialog = document.getElementById('breath')
  dialog.setAttribute('aria-labelledby','breath-title')
  dialog.setAttribute('aria-describedby','breath-guide')
  dialog.innerHTML = `
    <button class="breath-close" type="button" aria-label="Close breathwork"><svg class="ic" aria-hidden="true"><use href="#close"/></svg></button>
    <div class="breath-intro">
      <h2 id="breath-title">Breathwork</h2>
      <p id="breath-guide">Five seconds in, five seconds out.</p>
    </div>
    <div class="breath-orb">
      <svg viewBox="-180 -180 360 360" aria-hidden="true">
        <defs>
          <linearGradient id="breath-ink" x1="0%" y1="0%" x2="86%" y2="100%">
            <stop stop-color="#afffd8"/><stop offset=".42" stop-color="#54ebae"/><stop offset="1" stop-color="#61b7ff"/>
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#breath-ink)" stroke-width="1.25">
          ${'<ellipse/>'.repeat(12)}
        </g>
      </svg>
      <div class="breath-cue">
        <span class="breath-phase micro" role="status"></span>
        <span class="breath-count" aria-hidden="true"></span>
      </div>
    </div>
    <div class="breath-controls">
      <div class="breath-meta">
        <span class="breath-stage"></span>
        <span class="breath-time" role="timer"></span>
      </div>
      <div class="breath-track" aria-hidden="true"><span></span></div>
      <button class="breath-toggle pill" type="button" autofocus></button>
    </div>`

  const get = name=>dialog.querySelector('.breath-'+name)
  const rings = [...dialog.querySelectorAll('ellipse')]
  const phase = get('phase')
  const count = get('count')
  const stage = get('stage')
  const time = get('time')
  const fill = get('track').firstElementChild
  const toggle = get('toggle')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let state, elapsed, started, frame, timer

  function paintOrb(expansion){
    // As in the Android guide, the rings spread out as the breath expands.
    const outer = 126 + 46 * expansion
    rings.forEach((ring,i)=>{
      const t = i / (rings.length - 1)
      const rx = outer * (1 - t * (.17 + .18 * expansion))
      ring.setAttribute('rx',rx)
      ring.setAttribute('ry',rx * (.94 - .1 * t))
      ring.setAttribute('transform','rotate('+(-24 + 48*t + expansion*28)+')')
      ring.setAttribute('opacity',.94 - t*.76)
    })
  }

  function write(node,text){
    if(node.textContent!==text)node.textContent=text
  }
  function render(){
    const running = state==='running'
    const complete = state==='complete'
    const still = reduced.matches || document.body.classList.contains('paused')
    const position = elapsed % cycleMs
    const seconds = Math.ceil((duration-elapsed)/1000)
    const breathing = position<phaseMs ? 'Inhale' : 'Exhale'
    write(phase, running ? breathing : {ready:'Ready',paused:'Paused',complete:'Done'}[state])
    write(count, running ? Math.ceil((phaseMs - elapsed%phaseMs)/1000)+'s' : '')
    write(stage, state==='ready' ? '3 breaths' : complete ? 'Session complete' : 'Breath '+(Math.floor(elapsed/cycleMs)+1)+' of 3')
    write(time, '0:'+String(seconds).padStart(2,'0')+' remaining')
    const progress = still ? Math.floor(elapsed/1000)*1000 : elapsed
    fill.style.transform = 'scaleX('+progress/duration+')'
    paintOrb(still ? .45 : .5 - .5*Math.cos(position/cycleMs * 2*Math.PI))
    if(!running)return
    if(still)timer=setTimeout(tick,1000-elapsed%1000)
    else frame=requestAnimationFrame(tick)
  }

  function setState(next){
    cancelAnimationFrame(frame)
    clearTimeout(timer)
    state=dialog.dataset.state=next
    toggle.textContent={ready:'Start',running:'Pause',paused:'Resume',complete:'Replay'}[state]
    render()
  }
  function tick(){
    elapsed=Math.min(duration,performance.now()-started)
    if(elapsed>=duration)setState('complete')
    else render()
  }
  function pause(){
    elapsed=Math.min(duration,performance.now()-started)
    setState(elapsed>=duration ? 'complete' : 'paused')
  }
  toggle.addEventListener('click',()=>{
    if(state==='running')return pause()
    if(state==='complete')elapsed=0
    started=performance.now()-elapsed
    setState('running')
  })
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden && dialog.open && state==='running')pause()
  })
  get('close').addEventListener('click',()=>dialog.close())
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return
    const box=dialog.getBoundingClientRect()
    if(event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom)dialog.close()
  })
  dialog.addEventListener('close',()=>{
    if(dialog.open)return
    cancelAnimationFrame(frame)
    clearTimeout(timer)
  })
  for(const button of document.querySelectorAll('[data-breathe]')){
    button.setAttribute('aria-haspopup','dialog')
    button.addEventListener('click',()=>{
      elapsed=0
      setState('ready')
      dialog.showModal()
      dialog.scrollTop=0
    })
  }
}
