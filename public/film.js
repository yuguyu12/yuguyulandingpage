import {drawThreads} from './threads.js'

// "Know your rhythm" — a 32-beat edit. Every shot is a function of the
// transport position, so the same frames work in playback, pause and seek.
const film = document.querySelector('#film')
const icon = d => '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'
const icons = {
  Play: icon('<path fill="currentColor" d="M6 4v16l13-8Z"/>'),
  Pause: icon('<path stroke-width="3.8" d="M8 5v14m8-14v14"/>'),
  Replay: icon('<path d="M4 4v6h6M4 10a8.2 8.2 0 1 1 1 7"/>'),
  Mute: icon('<path d="M3 9v6h4l5 4V5L7 9ZM16 9q3 3 0 6M19 6q6 6 0 12"/>'),
  Unmute: icon('<path d="M3 9v6h4l5 4V5L7 9ZM16 10l5 5m0-5-5 5"/>'),
}
film.innerHTML = `
  <canvas role="img" aria-label="Know your rhythm. Sunrise, an animated loop of light for Strain, Sleep and Recovery on the Yuguyu app and three band colours."></canvas>
  <span class="film-msg" role="status"></span>
  <button class="film-close" aria-label="Close film">${icon('<path d="M5 5l14 14M19 5 5 19"/>')}</button>
  <div class="film-bar">
    <button class="film-play" autofocus></button>
    <input class="film-track" type="range" aria-label="Film position" aria-valuetext="0 seconds out of 20" min="0" max="20" step="0.1" value="0">
    <span class="film-time">0:00 / 0:20</span>
    <button class="film-audio"></button>
  </div>`
const [canvas, msg, close, play, track, clock, audio] = film.querySelectorAll('canvas, span, button, input')
const ctx = canvas.getContext('2d', {alpha:false})
const motionPreference = matchMedia('(prefers-reduced-motion:reduce)')
let reduced = motionPreference.matches
const beat = .625
const duration = 32 * beat
const accent = '#e11d48'
const paper = '#f8f6f1'
const clamp = n => Math.max(0, Math.min(n,1))
const ease = n => 1 - (1 - clamp(n)) ** 4
let W, H, portrait, playing = false, position = 0, frame, last, ready = false
let prepared, sound, volume, lastBeat, muted = true
const stills = {}
function prepare() {
  if (!prepared) {
    const files = ['yuguyu','dusk','obsidian','ember','sand','app/sleep','app/today']
    prepared = Promise.all(files.map(file => {
      const img = new Image()
      img.src = '/assets/' + file + (file==='yuguyu'?'.png':'.webp')
      stills[file] = img
      return img.decode()
    }).concat(document.fonts.load('550 60px Inter'))).then(() => true, () => {
      prepared = null
      return false
    })
  }
  return prepared
}

function wash(fill, alpha = 1) {
  ctx.save()
  ctx.globalAlpha = clamp(alpha)
  ctx.fillStyle = fill
  ctx.fillRect(0,0,W,H)
  ctx.restore()
}
function cover(key, zoom, fx, fy) {
  const img = stills[key]
  const scale = zoom * Math.max(W / img.width, H / img.height)
  const w = img.width * scale, h = img.height * scale
  ctx.save()
  if(key==='dusk')ctx.filter='hue-rotate(-35deg)'
  ctx.drawImage(img, (W-w)*fx, (H-h)*fy, w,h)
  ctx.restore()
}
function type(text, x, y, size, amount, center = false, small = false) {
  if (amount <= 0) return
  ctx.save()
  ctx.fillStyle = paper
  ctx.font = (small?'440 ':'560 ') + size + 'px Inter, sans-serif'
  ctx.letterSpacing = (-size * (small ? .008 : .037)) + 'px'
  ctx.textAlign = center?'center':'left'
  ctx.beginPath()
  ctx.rect(0,y-size,W,1.25*size)
  ctx.clip()
  ctx.fillText(text,x,y+size*1.24*(1-ease(amount)))
  ctx.restore()
}
function phone(key, x, y, width) {
  const img = stills['app/'+key]
  // Original screen pixels, excluding Android system bars.
  const sy = img.height * 94/2640, sh = img.height * 2501/2640
  const h = sh*width/img.width
  ctx.save()
  ctx.translate(x-width/2,y-h/2)
  ctx.beginPath()
  ctx.roundRect(0,0,width,h,width*.11)
  ctx.strokeStyle = '#686867'
  ctx.lineWidth = 5
  ctx.stroke()
  ctx.clip()
  ctx.drawImage(img,0,sy,img.width,sh,0,0,width,h)
  ctx.restore()
}
function signal(p, baseline, color) {
  const points = [[0,0],[.41,0],[.43,-.14],[.45,0],[.47,0],[.484,.22],[.5,-1],
    [.52,.57],[.535,0],[.55,0],[.58,-.24],[.61,0],[1,0]]
  ctx.save()
  ctx.beginPath()
  ctx.rect(0,0,W*clamp(p),H)
  ctx.clip()
  ctx.beginPath()
  for (const [x,y] of points) ctx.lineTo(x*W,baseline+y*W*.043)
  ctx.lineWidth = 2.7
  ctx.strokeStyle = color
  ctx.lineJoin = 'round'
  ctx.stroke()
  ctx.restore()
}
function chapter(sleep, p, motion) {
  const x = W * (portrait ? .5 : .73)
  const y = H * (portrait ? .595 : .495)
  const glow = ctx.createRadialGradient(x,y,0,x,y,H*.85)
  glow.addColorStop(0,sleep?'#424c82':'#266e5a')
  glow.addColorStop(1,'#0a0a0b')
  wash(glow)
  ctx.strokeStyle = '#fff2'
  ctx.lineWidth = 1.3
  for(let i=1; i<=7; i++){
    ctx.beginPath()
    ctx.arc(x,y,H*(.11 + .045*i + .06*motion),0,Math.PI*2)
    ctx.stroke()
  }
  const left = W * (portrait ? .5 : .075)
  const base = H * (portrait ? .158 : .50)
  const size = W * (portrait ? .137 : .105)
  type(sleep ? 'Sleep.' : 'Recovery.',left,base,size,p*4,portrait)
  type(sleep ? 'Every night. Every nap.' : 'Your morning check-in.',left,base+size*.54,
    W*(portrait ? .039 : .024),p*4-.5,portrait,true)
  phone(sleep?'sleep':'today',x,y+H*.52*(1-ease(p*3)),
    H*(portrait ? .255 : .366)*(1 + .038*motion))
}
function render() {
  if (!ready || !film.open) return
  const b = position / beat
  const still = reduced || (!playing && position === 0)
  const shot = [4,10,16,22,28,33].findIndex(end => b<end)
  const start = [0,4,10,16,22,28][shot]
  const span = shot===0 || shot===5 ? 4 : 6
  const p = still ? 1 : (b-start) / span
  const motion = still ? 0 : p
  wash('#0b0a09')
  if (shot===0) {
    cover('dusk',1.14-.14*motion,.69,.58)
    wash('#140702', still ? .3 : .24 + .65*(1-ease(p*1.7)))
    signal(p*1.7,H*.68,paper)
    const titleSize = W * (portrait ? .147 : .09)
    type('It starts',W*.5,H*.56-titleSize*.95,titleSize,p*4,true)
    type('with a beat.',W*.5,H*.56,titleSize,p*4-.45,true)
  } else if (shot===1 || shot===3) {
    chapter(shot===1,p,motion)
  } else if (shot===2) {
    wash('#0c060e')
    const burst=still?0:1-ease(motion*1.65)
    drawThreads(ctx,W*(portrait ? .5 : .722),H*(portrait ? .585 : .467),
      (portrait ? W*.89 : H*.94)*(1+1.25*burst),motion*3.6,0,0,burst*1.54)
    type('Strain.',W*.065,H*(portrait ? .229 : .56),W*(portrait ? .218 : .154),p*5)
    type('See where effort adds up.',W*.073,H*(portrait ? .29 : .69),W*(portrait ? .05 : .028),p*5-.65,false,true)
  } else if (shot===4) {
    const cycle = Math.min(2,Math.floor((b-start)/2))
    const key = ['sand','ember','obsidian'][cycle]
    wash(['#d4c5aa','#ff622e','#151413'][cycle])
    const scale = still ? .82 : .82 + 2.5*(1-ease(motion*1.5))
    const side = Math.min(W,H)*scale
    ctx.save()
    ctx.translate(W*.5+side*.23*(1-ease(p*1.5)),H*.47)
    ctx.rotate((still ? 0 : (.21-motion*.51)))
    ctx.drawImage(stills[key],-side/2,-side/2,side,side)
    ctx.restore()
  } else {
    cover('dusk',1.03+.065*motion,.7,.57)
    wash('#100604',.46)
    const titleSize = W * (portrait ? .154 : .097)
    type('Know your',W*.5,H*.412,titleSize,p*4,true)
    type('rhythm.',W*.5,H*.412+titleSize*.96,titleSize,p*4-.33,true)
    const logoWidth = W*(portrait ? .26 : .14)
    ctx.save()
    ctx.globalAlpha = ease(p * 3.5 - 1.13)
    ctx.drawImage(stills.yuguyu,98,192,236,68,W*.5-logoWidth/2,H*.735,logoWidth,logoWidth*68/236)
    ctx.restore()
  }
  if(!still && shot<5) {
    // A narrow travelling cut carries the pulse across the frame.
    const sweep = clamp((b - start - span + .36) / .36)
    if(sweep>0){
      ctx.fillStyle = accent
      ctx.fillRect(W*(sweep*1.04-.04),0,W*.04,H)
    }
  }
}

function resize(){
  if(!film.open) return
  const width = film.clientWidth, height = film.clientHeight
  portrait = height > width
  W = portrait ? 800 : 1600
  H = portrait ? 1200 : 900
  const density = Math.min(2,window.devicePixelRatio || 1,2400/width)
  canvas.width = Math.round(width * density)
  canvas.height = Math.round(height * density)
  ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0)
  render()
}
new ResizeObserver(resize).observe(film)

// Soft, local-only synth score. No audio context until the sound button is used.
function note(hz, peak, decay, delay = 0) {
  const tone = sound.createOscillator(), env = sound.createGain()
  const t = sound.currentTime + delay
  tone.frequency.value = hz
  env.gain.setValueAtTime(.0001,t)
  env.gain.exponentialRampToValueAtTime(peak,t+.032)
  env.gain.exponentialRampToValueAtTime(.0001,t+decay)
  tone.connect(env).connect(volume)
  tone.start(t)
  tone.stop(t+decay+.01)
}
function score() {
  const i = Math.floor(position/beat)
  if (!sound || muted || !playing || i===lastBeat) return
  lastBeat = i
  if(position >= duration) return
  const root = [73.42,58.27,87.31,65.41,73.42,58.27,87.31,73.42][i>>2]
  note(root,.19,.56)
  note(root*1.5,.055,.38,.17)
  if (i%2===0) {
    note(root*4,.049,1.31)
    note(root*6,.029,1.65,.09)
  }
}
function setButton(node,label){
  if(node.getAttribute('aria-label')===label) return
  node.innerHTML = icons[label]
  node.setAttribute('aria-label',label)
  node.title = label
}
function controls(){
  setButton(play,playing?'Pause':position>=duration?'Replay':'Play')
  setButton(audio,muted?'Unmute':'Mute')
  const time = '0:' + String(Math.floor(position)).padStart(2,'0')
  track.value = position
  track.style.setProperty('--t',position/duration*100+'%')
  if(clock.textContent.slice(0,4)!==time){
    clock.textContent = time + ' / 0:20'
    track.setAttribute('aria-valuetext',Math.floor(position)+' seconds out of 20')
  }
}
function tick(now){
  const previous = position
  position = Math.min(duration,position + Math.max(0,now-last)/1000)
  last = now
  if(!reduced || Math.floor(previous/beat)!==Math.floor(position/beat)) render()
  if(position>=duration) return run(false)
  controls()
  score()
  frame = requestAnimationFrame(tick)
}
function run(on){
  cancelAnimationFrame(frame)
  playing = on && ready && film.open
  if (volume) volume.gain.setTargetAtTime(playing && !muted ? 1 : 0,sound.currentTime,.02)
  if(playing){
    if(position>=duration) position = 0
    last = performance.now()
    lastBeat = -1
    frame = requestAnimationFrame(tick)
  }
  controls()
  render()
}
function seek(t){
  position = Math.max(0,Math.min(t,duration))
  if(position>=duration) return run(false)
  last = performance.now()
  render()
  controls()
}
function dismiss(){
  run(false)
  if(sound) sound.close()
  sound = volume = null
  muted = true
}
audio.addEventListener('click',()=>{
  if(!sound){
    sound = new AudioContext()
    volume = sound.createGain()
    volume.connect(sound.destination)
  }
  sound.resume()
  muted = !muted
  lastBeat = -1
  volume.gain.setTargetAtTime(playing && !muted ? 1 : 0,sound.currentTime,.02)
  controls()
})
audio.hidden = !window.AudioContext
if(audio.hidden) audio.style.display='none'
track.addEventListener('input',()=>seek(+track.value))
play.addEventListener('click',()=>run(!playing))
canvas.addEventListener('click',()=>{if(ready) run(!playing)})
close.addEventListener('click',()=>film.close())
film.addEventListener('click',e=>{ if(e.target===film) film.close() })
film.addEventListener('close',dismiss)
film.addEventListener('keydown',event=>{
  if(!ready || event.target===track) return
  if(event.key==='ArrowRight' || event.key==='ArrowLeft'){
    event.preventDefault()
    seek(position + (event.key==='ArrowRight'? 2 : -2))
  } else if(event.key==='k' || (event.code==='Space' && !event.target.closest('button'))){
    event.preventDefault()
    run(!playing)
  }
})
document.addEventListener('visibilitychange',()=>{if(document.hidden && film.open) run(false)})
motionPreference.addEventListener('change',event=>{
  reduced=event.matches
  if(reduced && film.open) run(false)
})
for(const button of document.querySelectorAll('[data-film]')){
  button.addEventListener('pointerenter',prepare,{once:true})
  button.addEventListener('click',async()=>{
    position = 0
    ready = false
    msg.textContent = 'Loading film…'
    play.disabled = track.disabled = audio.disabled = true
    controls()
    film.showModal()
    resize()
    const loaded = await prepare()
    if(!film.open) return
    if(!loaded){
      msg.textContent = 'Film unavailable. Close and try again.'
      return
    }
    ready = true
    msg.textContent = ''
    play.disabled = track.disabled = audio.disabled = false
    play.focus({preventScroll:true})
    run(!document.body.classList.contains('paused') && !reduced && !document.hidden)
  })
}
