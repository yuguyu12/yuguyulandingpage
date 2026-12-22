// The app's SensorPlacementView geometry, in coordinates relative to the metal plate.
const drawing = `
  <div class="sensor-heading">
    <h3 id="placement-title">Touch the top sensor</h3>
    <button class="sensor-close" type="button" aria-label="Close placement guide">
      <svg class="ic" aria-hidden="true"><use href="#close"/></svg>
    </button>
  </div>
  <svg class="sensor-stage" aria-hidden="true" viewBox="-310 -165 660 354" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <radialGradient id="placement-edge">
        <stop offset=".62" stop-color="white"/><stop offset=".78" stop-color="white" stop-opacity=".79"/>
        <stop offset=".9" stop-color="white" stop-opacity=".23"/><stop offset="1" stop-color="white" stop-opacity="0"/>
      </radialGradient>
      <mask id="placement-mask" maskUnits="userSpaceOnUse" x="-310" y="-165" width="660" height="354">
        <ellipse cx="20" cy="12" rx="330" ry="177" fill="url(#placement-edge)"/>
      </mask>
      <path id="placement-housing" d="M-62 -72 C-61 -82 -57 -86 -46 -86 C-22 -87 31 -87 52 -86 C61 -86 65 -81 66 -70 C72 -17 74 29 67 78 C65 88 61 90 54 90 C22 89 -29 89 -48 90 C-57 90 -61 84 -62 76 C-69 25 -67 -26 -62 -72Z"/>
    </defs>
    <g mask="url(#placement-mask)">
      <g transform="rotate(-23)">
        <path fill="#1e2a3b" stroke="#94a7be" stroke-width="2.4" d="M-650 -151 C-340 -139 -169 -114 -75 -107 C-3 -102 59 -100 110 -125 C212 -174 323 -177 650 -190 L650 184 C342 171 226 169 147 144 C61 121 0 133 -110 140 C-307 149 -452 181 -650 189Z"/>
        <path stroke="#52637b" stroke-width="1.4" d="M77 -44 C122 -67 171 -58 275 -99 C212 -64 128 -51 77 -44 M86 65 C150 20 204 50 296 9 C247 49 150 39 86 65"/>
        <path fill="#101924" stroke="#94a8bf" stroke-width="2.5" d="M-63 -88 C-62 -111 -56 -120 -46 -120 C-30 -121 25 -121 42 -119 C56 -118 63 -107 63 -82 C69 0 72 122 47 142 C26 147 -28 147 -49 142 C-70 134 -69 50 -63 -88Z"/>
        <path stroke="#465873" stroke-width="1.5" d="${Array.from({length:9},(_,i)=>'M'+(10*i-40)+' -112v24 m0 178v45').join(' ')}"/>
        <use href="#placement-housing" x="-10" y="8" fill="#0e1621" stroke="#8196af" stroke-width="2.2"/>
        <use href="#placement-housing" fill="#142030" stroke="#bacbdb" stroke-width="2.3"/>
        <rect x="-53" y="-74" width="112" height="152" rx="9" fill="#334359" stroke="#8ca2bb" stroke-width="1.6"/>
      </g>
      <g transform="translate(4 6) rotate(-23) scale(1 .88)">
        <circle class="sensor-target" r="23" stroke="#ff8598" stroke-width="3.4"/>
        <circle r="5" fill="#ff8598"/>
      </g>
      <g class="sensor-hand">
        <path fill="#202d41" stroke="#8498b2" stroke-width="2.2" d="M332 118 C283 138 221 104 180 129 C163 139 152 163 137 190 C119 238 144 258 175 247 C194 235 198 202 214 191 C248 226 319 231 388 247"/>
        <path stroke="#526781" stroke-width="1.4" d="M183 134 C207 132 228 146 229 173 C218 147 200 137 183 134"/>
        <path class="sensor-index" fill="#34465b" stroke="#c1d0e2" stroke-width="2.6"/>
        <path stroke="#7e95ac" stroke-width="1.5" d="M183 23 C175 46 187 61 178 80 C184 57 171 37 183 23"/>
        <g class="sensor-tip">
          <path fill="#40526b" stroke="#adc0d4" stroke-width="1.5" d="M9 22 C24 15 50 14 61 16 C69 17 68 29 60 32 C47 37 23 38 12 34 C8 32 7 27 9 22Z"/>
          <path stroke="#91a6bf" stroke-width="1.4" d="M64 13 C76 20 72 34 60 37 M94 16 C88 18 85 25 90 37"/>
          <path stroke="#607691" stroke-width="1.2" d="M99 16 C93 18 90 25 95 37"/>
          <path class="sensor-contact" stroke="#ff8598" stroke-width="4.5" d="M7 53 Q-3 45 1 35"/>
        </g>
      </g>
    </g>
  </svg>
  <div class="sensor-caption">
    <p id="placement-caption">Rest a fingertip from your other hand on the metal plate.</p>
    <button class="sensor-replay" type="button">
      <svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 4v6h6M4 10a8.2 8.2 0 1 1 1 7"/></svg>
      Replay guide
    </button>
  </div>`

// The fingertip bends at the last joint. Rejoin its two ends to the hand
// on each frame so the outline stays continuous throughout the gesture.
const pad=[100,11,83,9,69,9,49,11,15,13,0,15,0,34,0,60,37,73,61,73,76,73,90,72,103,74]
function fingerPath(angle){
  const c=Math.cos(angle*Math.PI/180), s=Math.sin(angle*Math.PI/180)
  const tip=[]
  for(let i=0;i<pad.length;i+=2){
    const x=pad[i]-101,y=pad[i+1]-43
    tip.push((101+c*x-s*y).toFixed(2),(43+s*x+c*y).toFixed(2))
  }
  return `M${tip[0]} ${tip[1]} C${tip.slice(2).join(' ')}
    C125 85 159 87 178 93 C195 106 211 129 238 143 C253 166 244 213 251 263
    L660 460 L660 123 C489 119 378 121 308 79 C271 60 245 53 218 32
    C203 21 195 20 178 20 C156 20 123 13 ${tip[0]} ${tip[1]}Z`
}
function smooth(t){
  const p=Math.min(1,Math.max(0,t))
  return p*p*(3-2*p)
}

export function setupSensorGuide(){
  const panel=document.querySelector('.sensor-guide')
  const study=panel.closest('.study')
  const sensor=document.querySelector('[data-focus="2"]')
  panel.hidden=true
  panel.id='placement-guide'
  panel.setAttribute('role','region')
  panel.setAttribute('aria-labelledby','placement-title')
  panel.setAttribute('aria-describedby','placement-caption')
  panel.innerHTML=drawing
  const part=name=>panel.querySelector('.sensor-'+name)
  const close=part('close'), replay=part('replay')
  const hand=part('hand'), index=part('index'), tip=part('tip')
  const target=part('target'), contact=part('contact')
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  const still=()=>document.body.classList.contains('paused') || reduced.matches
  let opener, frame
  // From the app tour, let the diagram scroll into view before moving the hand.
  const arrival=new IntersectionObserver(([entry])=>{
    if(!panel.hidden && entry.intersectionRatio>=.4)play()
  },{threshold:.4})

  function pose(t){
    const hold=smooth((t-.08)/.57),lift=1-hold
    hand.setAttribute('transform',`translate(${36*lift} ${-38-12*lift}) rotate(${10*lift} 193 51)`)
    index.setAttribute('d',fingerPath(7*lift))
    tip.setAttribute('transform',`rotate(${7*lift} 101 43)`)
    target.setAttribute('r',32-9*smooth((t-.56)/.35))
    contact.setAttribute('opacity',smooth((hold-.88)/.12))
  }
  function stop(){
    arrival.disconnect()
    cancelAnimationFrame(frame)
  }
  function play(){
    stop()
    if(still()){pose(1);return}
    const start=performance.now()
    function tick(now){
      const t=Math.min(1,(now-start)/2400)
      pose(t)
      if(t<1)frame=requestAnimationFrame(tick)
    }
    tick(start)
  }
  function dismiss(restoreFocus){
    if(panel.hidden)return
    stop()
    panel.hidden=true
    opener.setAttribute('aria-expanded','false')
    if(restoreFocus)(opener.hidden?sensor:opener).focus()
  }
  for(const button of document.querySelectorAll('[data-guide]')){
    button.setAttribute('aria-controls',panel.id)
    button.setAttribute('aria-expanded','false')
    button.addEventListener('click',()=>{
      if(study.dataset.detail!=='2')sensor.click()
      opener?.setAttribute('aria-expanded','false')
      opener=button
      opener.setAttribute('aria-expanded','true')
      panel.hidden=false
      replay.hidden=still()
      close.focus({preventScroll:true})
      panel.scrollIntoView({block:'center',behavior:still()?'instant':'smooth'})
      stop()
      pose(still()?1:0)
      if(!still())arrival.observe(panel)
    })
  }
  close.addEventListener('click',()=>dismiss(true))
  replay.addEventListener('click',play)
  panel.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true})
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && !document.querySelector('dialog[open]'))dismiss(true)
  })
  new MutationObserver(()=>{
    if(study.dataset.detail!=='2')dismiss(false)
  }).observe(study,{attributes:true,attributeFilter:['data-detail']})
  function updateMotion(){
    if(panel.hidden)return
    if(still() && document.activeElement===replay)close.focus({preventScroll:true})
    replay.hidden=still()
    if(replay.hidden){
      stop()
      pose(1)
    }
  }
  reduced.addEventListener('change',updateMotion)
  new MutationObserver(updateMotion).observe(document.body,{attributes:true,attributeFilter:['class']})
}
