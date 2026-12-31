import {setupRhythm} from './rhythm.js'
import {setupDay,setupDemos} from './day.js'
import {setupBreath} from './breath.js'
import {setupSensorGuide} from './sensor.js'

// All controls share a single colour choice and a single active app screen.
const one = (selector, scope=document) => scope.querySelector(selector)
const all = (selector, scope=document) => [...scope.querySelectorAll(selector)]
const listen = (selector, type, fn) => all(selector).forEach(el => el.addEventListener(type,fn))
const hero = one('.hero')
const header = one('.mast')
const menu = one('#menu')
const nav = all('#navigation a')
const sections = nav.map(a => one(a.hash))
const reduce = matchMedia('(prefers-reduced-motion:reduce)')
const narrow = matchMedia('(max-width:760px)')
const fine = matchMedia('(hover:hover) and (pointer:fine)')
const pauseRhythm = setupRhythm(one('#rhythm'))
const day=setupDay()
const demos=setupDemos()
setupBreath()
const floating = one('.stage-shift')
let paused = reduce.matches
let frameQueued = false

function setMenu(open) {
  header.classList.toggle('menu',open)
  menu.setAttribute('aria-expanded',open)
  menu.setAttribute('aria-label',open?'Close menu':'Open menu')
}
menu.addEventListener('click', () => setMenu(!header.classList.contains('menu')))
listen('.mast a,.mast [data-join]', 'click', () => setMenu(false))
document.addEventListener('pointerdown',event => {
  if(header.classList.contains('menu') && !header.contains(event.target)) setMenu(false)
})
document.addEventListener('focusin',e => {
  if(!header.contains(e.target)) setMenu(false)
})
document.addEventListener('keydown',e => {
  if(e.key==='Escape' && header.classList.contains('menu')){ setMenu(false); menu.focus() }
})
const study=one('.study')
const stage=one('.stage')
// Split the same path around the product to keep the light in perspective.
const nearOrbit=one('.orbit').cloneNode(true)
nearOrbit.classList.add('near')
stage.append(nearOrbit)
const detailArt=one('.detail-art')
const traveller=one('.handoff')
const pageBase=one('.hero-base')
const intro=one('.intro')
const clamp = n=>Math.min(1,Math.max(0,n))
let geometry, launch
// Measure both poses only on layout changes. Render the same band in viewport
// coordinates while the boundary between the two sections passes behind it.
function measure(){
  const end=study.getBoundingClientRect()
  const stop=hero.offsetHeight-Math.min(126,innerHeight*.145)
  geometry={
    x:stage.parentElement.offsetLeft+stage.offsetLeft,
    y:stage.offsetTop, width:stage.offsetWidth,
    endX:end.left+detailArt.offsetLeft+detailArt.offsetWidth/2,
    endY:end.top+scrollY+detailArt.offsetTop+detailArt.offsetHeight/2-stop,
    endWidth:detailArt.offsetWidth*.99, stop
  }
  if(geometry.width)traveller.style.width=geometry.width+'px'
  schedule()
}
function arc(y){
  const g=geometry
  const eligible=g && !paused && innerWidth>=960 && innerHeight>=610 && study.dataset.detail==='0'
  const p=eligible?clamp(y/g.stop):0
  const visible=p>0 && p<1
  if(visible && !launch && p<.33){
    const band=one('.hover-band')
    const b=band.getBoundingClientRect()
    launch={dx:b.left+b.width/2-g.x,dy:b.top+b.height/2+y-g.y,angle:parseFloat(getComputedStyle(band).rotate)||0}
  }
  document.body.classList.toggle('in-flight',!!visible)
  pageBase.style.opacity=p?clamp(1-p*7):''
  pageBase.style.visibility=p>.15?'hidden':''
  intro.style.opacity=p?clamp((.66-p)*3.6):''
  intro.style.visibility=p>=.66?'hidden':''
  if(!visible){launch=null;return}
  const eased=p*p*(3-2*p)
  const takeoff=(1-clamp(p*3))**2
  const x=g.x+(g.endX-g.x)*eased+(launch?.dx??0)*takeoff
  // Match the moving page's vertical speed at both ends.
  const center=g.y-y+(g.endY+g.stop-g.y)*eased+(launch?.dy??0)*takeoff
  const lift=Math.sin(p*Math.PI)
  const top=center-lift*lift*Math.min(66,innerHeight*.075)
  const angle=22-(38*eased)-6*lift*lift+(launch?.angle??0)*takeoff
  const scale=1+((g.endWidth/g.width)-1)*eased-.08*lift*lift
  traveller.style.transform='translate3d('+x+'px,'+top+'px,0) translate(-50%,-50%) rotate('+angle+'deg) scale('+scale+')'
}
function drawPage(){
  const y=scrollY
  const h=innerHeight
  header.classList.toggle('compact',y>40)
  day.update()
  const current=sections.findLastIndex(s => s.offsetTop <= y + h*.35)
  if(current>=0){
    const link=nav[current].getBoundingClientRect()
    const x=narrow.matches?(current+.5)*header.clientWidth/nav.length:link.left+link.width/2
    header.style.setProperty('--marker-x',x+'px')
    const section=sections[current]
    const palette=getComputedStyle(section)
    header.style.setProperty('--marker',palette.getPropertyValue('--accent')||palette.getPropertyValue('--tone')||'#ff5674')
  }
  nav.forEach((a,i)=>{
    if(i===current) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
  arc(y)
  const active=y < hero.offsetHeight
  hero.classList.toggle('offstage',!active)
  if(!paused && active)hero.style.setProperty('--scrolled',Math.max(0,y/hero.offsetHeight).toFixed(4))
  frameQueued=false
}
function schedule(){
  if(!frameQueued){ frameQueued=true; requestAnimationFrame(drawPage) }
}
window.addEventListener('scroll',schedule,{passive:true})
window.addEventListener('resize',measure)
document.fonts.ready.then(measure)
new ResizeObserver(measure).observe(hero)
new ResizeObserver(measure).observe(study)
window.addEventListener('pageshow',schedule)
function resetTilt(){
  for(const key of ['--x','--y','--rx','--ry','--glint'])floating.style.removeProperty(key)
}
hero.addEventListener('pointermove', e => {
  if(paused || !fine.matches || narrow.matches)return
  const u=e.clientX/innerWidth-.5
  const v=e.clientY/innerHeight-.5
  floating.style.setProperty('--glint',Math.min(115,Math.max(28,100-u*140))+'%')
  floating.style.setProperty('--x',u*21+'px')
  floating.style.setProperty('--y',v*17+'px')
  floating.style.setProperty('--rx',v*-8+'deg')
  floating.style.setProperty('--ry',u*11+'deg')
})
hero.addEventListener('pointerleave',resetTilt)
function motion(off){
  paused=off
  document.body.classList.toggle('paused',paused)
  document.body.classList.toggle('requested-motion',!paused)
  for(const btn of all('.motion')){
    btn.setAttribute('aria-label', btn.title = (paused?'Resume':'Pause')+' background motion')
    one('use',btn).setAttribute('href',paused?'#play':'#pause')
    const label=one('span',btn)
    if(label)label.textContent=paused?'Resume motion':'Pause motion'
  }
  pauseRhythm(paused)
  day.setPaused(paused)
  demos.setPaused(paused)
  if(paused){
    resetTilt()
    hero.style.removeProperty('--scrolled')
  }
  drawPage()
}
listen('.motion','click',()=>motion(!paused))
reduce.addEventListener('change',()=>motion(reduce.matches))
measure()
motion(paused)
const deviceEntrance = new IntersectionObserver(([entry],observer)=>{
  if(!entry.isIntersecting)return
  if(!paused){
    entry.target.animate([
      {transform:'perspective(1400px) rotateY(-16deg) rotateX(9deg) translateY(72px)',opacity:.12},
      {transform:'perspective(1400px) rotateY(0) rotateX(0) translateY(0)',opacity:1}
    ],{duration:1050,easing:'cubic-bezier(.21,.72,.23,1)'})
  }
  observer.disconnect()
},{threshold:.12})
deviceEntrance.observe(one('.device-display'))
new IntersectionObserver(([entry])=>{
  entry.target.classList.toggle('in-view',entry.isIntersecting)
}).observe(one('.closing'))
const entrance = new IntersectionObserver((entries,io)=>{
  for(const entry of entries)if(entry.isIntersecting){
    entry.target.classList.remove('waiting')
    io.unobserve(entry.target)
  }
},{threshold:.12})
for(const el of all('[data-reveal]')){
  if(el.getBoundingClientRect().top>innerHeight)el.classList.add('waiting')
  entrance.observe(el)
}

// Swipe the product or the app preview without trapping a vertical page scroll.
function swipable(element,change){
  let start=null, blockTap=false
  element.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null;blockTap=false},{passive:true})
  element.addEventListener('touchend',e=>{
    if(!start)return
    const delta=e.changedTouches[0].clientX-start.clientX
    if(Math.abs(delta)>35 && Math.abs(delta)>Math.abs(e.changedTouches[0].clientY-start.clientY)*1.2){
      blockTap=true
      change(delta>0?-1:1)
    }
    start=null
  },{passive:true})
  element.addEventListener('click',e=>{
    if(blockTap && e.detail){blockTap=false;e.preventDefault();e.stopImmediatePropagation()}
  },true)
}
const products=all('[data-product]')
let colour='Obsidian'
async function revealColour(next){
  next.loading='eager'
  // Keep the current textile on screen until the replacement is decoded.
  try{await next.decode()}catch{return}
  if(next.dataset.product!==colour || next.classList.contains('chosen'))return
  const previous=one('.hover-band .chosen')
  for(const product of products)product.getAnimations().forEach(a=>a.cancel())
  previous.classList.remove('chosen')
  previous.setAttribute('aria-hidden',true)
  next.classList.add('chosen')
  next.setAttribute('aria-hidden',false)
  if(paused || scrollY>hero.offsetHeight || document.querySelector('dialog[open]'))return
  const timing={duration:760,easing:'cubic-bezier(.28,.68,.26,1)'}
  previous.animate([{opacity:1,transform:'none'},{opacity:1,transform:'none',offset:.65},{opacity:0,transform:'none'}],timing)
  next.animate([
    {clipPath:'circle(0% at 26% 54%)',opacity:1,transform:'none',zIndex:1},
    {clipPath:'circle(96% at 26% 54%)',opacity:1,transform:'none',zIndex:1}
  ],timing)
}
function choose(newName){
  if(colour===newName)return
  colour=newName
  hero.dataset.shadeName=colour
  revealColour(products.find(image=>image.dataset.product===colour))
  for(const btn of all('[data-shade]'))btn.setAttribute('aria-pressed',btn.dataset.shade===colour)
  for(const name of all('.shade-label'))name.textContent=colour
  traveller.src='assets/'+colour.toLowerCase()+'.webp'
  for(const img of all('.colour-image')){
    img.src='assets/'+colour.toLowerCase()+'.webp'
    img.alt='Woven Yuguyu Band in '+colour
    if(!paused)img.animate([{opacity:.45},{opacity:1}],{duration:400})
  }
}
listen('[data-shade]','click',e=>choose(e.currentTarget.dataset.shade))
function stepColour(direction){
  const index=products.findIndex(el=>el.dataset.product===colour)
  choose(products[(index+direction+products.length)%products.length].dataset.product)
}
swipable(one('.stage'),stepColour)
swipable(one('.study'),stepColour)
listen('.swatches','keydown',e=>{
  if(!['ArrowRight','ArrowLeft'].includes(e.key))return
  e.preventDefault()
  stepColour(e.key==='ArrowRight'?1:-1)
  one('[aria-pressed=true]',e.currentTarget).focus({preventScroll:true})
})

function focusDetail(index){
  study.dataset.detail=index
  schedule()
  for(const btn of all('[data-focus]'))btn.setAttribute('aria-expanded',btn.dataset.focus===index)
}
listen('[data-focus]','click',e=>{
  const btn=e.currentTarget
  const open=btn.getAttribute('aria-expanded')==='true'
  if(open){
    study.dataset.detail='0'
    btn.setAttribute('aria-expanded',false)
    schedule()
  } else focusDetail(btn.dataset.focus)
})
one('.restore').addEventListener('click',()=>{
  focusDetail('0')
  one('[aria-pressed=true]',study).focus({preventScroll:true})
})
setupSensorGuide()
listen('.rhythm-options button','click',schedule)

const tabs=all('[data-screen]')
const screens=all('.phone-display img')
const lightbox=one('#lightbox')
const screenViewport=one('.screen-viewport',lightbox)
const tablist=one('.tour-items')
const phone=one('.phone-display')
const colours=['#ff4263','#9caeff','#ff9e61','#ffae73','#ff647d','#6ed8bc']
let showing=0
for(const tab of tabs)tab.setAttribute('aria-label',one('.tab-title',tab).textContent.trim())
function updateLightbox(){
  const img=one('img',lightbox)
  img.src=screens[showing].src
  img.alt=screens[showing].alt
  lightbox.setAttribute('aria-label',tabs[showing].getAttribute('aria-label')+' screenshot')
  screenViewport.scrollTop=0
}
function screenTo(index, focus=false){
  const before=showing
  showing=(index+tabs.length)%tabs.length
  const selected=tabs[showing]
  tabs.forEach((button,i)=>{
    const on=i===showing
    button.setAttribute('aria-selected',on)
    button.tabIndex=on?0:-1
    screens[i].classList.toggle('visible',on)
    screens[i].setAttribute('aria-hidden',!on)
  })
  if(before!==showing && !paused){
    const forward=index>before
    const origin=forward?'inset(0 0 0 100%)':'inset(0 100% 0 0)'
    const screen=screens[showing]
    screens.forEach(el=>el.getAnimations().forEach(a=>a.cancel()))
    screens[before].animate([{opacity:1},{opacity:.5}],{duration:440})
    screen.animate([{clipPath:origin,opacity:1,zIndex:2},{clipPath:'inset(0)',opacity:1,zIndex:2}],
      {duration:470,easing:'cubic-bezier(.24,.7,.23,1)'})
    one('.dial span:first-child').animate([{scale:'.93',opacity:1},{scale:'1.32',opacity:0}],{duration:815,easing:'ease-out'})
  }
  one('#display').setAttribute('aria-labelledby',selected.id)
  one('.tour').style.setProperty('--tone',colours[showing])
  demos.select(showing)
  schedule()
  one('.counter').textContent='0'+(showing+1)+' / 0'+tabs.length
  phone.setAttribute('aria-label','Enlarge screenshot. '+screens[showing].alt)
  if(lightbox.open)updateLightbox()
  one('.mobile-explain').textContent=one('.tab-desc',selected).textContent
  if(focus){
    selected.focus({preventScroll:true})
    selected.scrollIntoView({block:'nearest',behavior:'instant'})
  }
}
function orient(){
  setMenu(false)
  tablist.setAttribute('aria-orientation',narrow.matches?'horizontal':'vertical')
  screenTo(showing)
}
orient()
narrow.addEventListener('change',orient)
listen('[data-screen]','click',e=>screenTo(+e.currentTarget.dataset.screen))
listen('[data-view]','click',e=>screenTo(showing + Number(e.currentTarget.dataset.view)))
swipable(phone,dir=>screenTo(showing+dir))
swipable(one('.preview',lightbox),dir=>screenTo(showing+dir))
phone.addEventListener('click',()=>{
  lightbox.showModal()
  updateLightbox()
})
function move(e){
  if(e.target===screenViewport && ['ArrowUp','ArrowDown','Home','End'].includes(e.key))return
  const row=narrow.matches && !lightbox.open ? tabs.filter(tab=>tab.offsetTop===tabs[0].offsetTop).length : 1
  const keys={ArrowUp:showing-row,ArrowLeft:showing-1,ArrowDown:showing+row,ArrowRight:showing+1,Home:0,End:tabs.length-1}
  if(!Object.hasOwn(keys,e.key))return
  e.preventDefault()
  screenTo(keys[e.key],!lightbox.open)
}
tablist.addEventListener('keydown',move)
lightbox.addEventListener('keydown',move)

listen('.answers button','click',e=>{
  const btn=e.currentTarget
  btn.setAttribute('aria-expanded',btn.getAttribute('aria-expanded')!=='true')
})

listen('[data-close]','click',e=>e.currentTarget.closest('dialog').close())
listen('.modal,#lightbox,#app-demo','click',e=>{
  if(e.target!==e.currentTarget)return
  const b=e.target.getBoundingClientRect()
  if(e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom)e.target.close()
})
one('.privacy-link').addEventListener('click',()=>one('#privacy').showModal())

const signup=one('#signup')
const form=one('#waitlist')
const errorText=one('.error',form)
const confirm=one('.success',signup)
const submit=one('.submit',form)
listen('[data-join]','click',()=>{
  if(submit.disabled)return
  form.hidden=false
  confirm.hidden=true
  errorText.textContent=''
  one('#signup-title').textContent='Join the waitlist.'
  signup.showModal()
  signup.scrollTop=0
  one('[aria-pressed=true]',form).focus({preventScroll:true})
  if(typeof window.clarity==='function')window.clarity('event','open_early_access')
  if(typeof window.gtag==='function')window.gtag('event','open_early_access')
})
form.addEventListener('submit',async e=>{
  e.preventDefault()
  if(submit.disabled)return
  errorText.textContent=''
  const name=one('#name').value.trim()
  const email=one('#email').value.trim()
  const phone=one('#phone').value.trim()
  if(!name){
    errorText.textContent='Enter your name.'
    return
  }
  if(email.length>254 || !/^[^\s@<>\x00-\x1f]+@([a-z0-9-]+\.)+[a-z]{2,}$/i.test(email)){
    errorText.textContent='Enter a valid email address.'
    return
  }
  submit.disabled=true
  const data={name,email,phone,color:colour}
  try{
    const reply=await fetch('https://formspree.io/f/mrppkyky',{
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify(data)
    })
    const result=await reply.json().catch(()=>({}))
    if(!reply.ok){
      errorText.textContent=result.error || (Array.isArray(result.errors) && result.errors[0]?.message) || 'Couldn’t save your entry. Please try again.'
      return
    }
    if(typeof window.clarity==='function')window.clarity('event','join_waitlist')
    if(typeof window.gtag==='function')window.gtag('event','join_waitlist',{band_color:data.color})
    form.reset()
    form.hidden=true
    one('#signup-title').textContent='You’re on the list.'
    one('b',confirm).textContent=data.color
    confirm.hidden=false
    one('button',confirm).focus()
  }catch{
    errorText.textContent='Unable to submit right now. Please try again in a moment.'
  }finally{
    submit.disabled=false
  }
})
