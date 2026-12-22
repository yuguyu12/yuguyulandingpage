// The dust lane, lunar lighting and layered noise follow GalaxyBackdropView in the Android app.
// Bake the texture once per visit. Only the palette and layer positions change on scroll.
function randomSequence(seed){
  return ()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return seed/4294967296
  }
}
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const mix=(a,b,f)=>a+(b-a)*f

function noiseField(){
  const random=randomSequence(76415)
  const cells=Float32Array.from({length:65536},random)
  return (x,y)=>{
    const ix=Math.floor(x),iy=Math.floor(y)
    const u=smooth(x-ix),v=smooth(y-iy)
    const a=ix&255,b=(ix+1)&255,c=(iy&255)<<8,d=((iy+1)&255)<<8
    return mix(mix(cells[c+a],cells[c+b],u),mix(cells[d+a],cells[d+b],u),v)
  }
}
function surface(width,height){
  const canvas=document.createElement('canvas')
  canvas.width=width
  canvas.height=height
  return canvas
}

function moon(noise){
  const canvas=surface(384,384)
  const ctx=canvas.getContext('2d')
  const {width}=canvas
  const bitmap=ctx.createImageData(width,width)
  const random=randomSequence(44)
  for(let row=0;row<width;row++)for(let col=0;col<width;col++){
    const x=(col-191.5)/180,y=(row-191.5)/180
    const r=x*x+y*y
    if(r>1)continue
    const z=Math.sqrt(1-r)
    const u=x+z*.24+3,v=y+z*.17+3
    const maria=.50*noise(3*u,4*v)+.24*noise(8*u,9*v)+.16*noise(22*u,20*v)+.10*noise(60*u,60*v)
    const rock=.61+.32*smooth(6*(maria-.37))+.19*(random()-.5)
    const light=Math.max(0,-.77*x-.52*y-.37*z+.12*(maria-.5))
    const shade=Math.sqrt(light)*rock+(1-smooth(3*z))*.23
    const ambient=rock*(20+14*(1-z))
    const i=(row*width+col)*4
    bitmap.data[i]=ambient+shade*225
    bitmap.data[i+1]=ambient*1.24+shade*246
    bitmap.data[i+2]=ambient*2.55+shade*298
    bitmap.data[i+3]=255*smooth((1-r)*100)
  }
  ctx.putImageData(bitmap,0,0)
  return canvas
}

function stars(){
  const canvas=surface(1600,900)
  const ctx=canvas.getContext('2d')
  const random=randomSequence(30271)
  for(let i=0;i<1120;i++){
    const x=random()*canvas.width,y=random()*canvas.height
    const size=.42+random()**4*1.28
    if(size>1.42){
      const glow=ctx.createRadialGradient(x,y,0,x,y,8)
      glow.addColorStop(0,'#d7ecff9c')
      glow.addColorStop(.36,'#b7c3ff28')
      glow.addColorStop(1,'#b7c3ff00')
      ctx.fillStyle=glow
      ctx.fillRect(x-8,y-8,16,16)
    }
    ctx.globalAlpha=.3+random()*.7
    ctx.fillStyle='#f9faff'
    ctx.beginPath()
    ctx.arc(x,y,size,0,Math.PI*2)
    ctx.fill()
  }
  return canvas
}

function renderSky(noise,ready){
  const sky=surface(920,552)
  const ctx=sky.getContext('2d')
  const bitmap=ctx.createImageData(sky.width,sky.height)
  const random=randomSequence(4747)
  let row=0
  function renderRows(){
    const until=performance.now()+5
    while(row<sky.height && performance.now()<until){
      const y=row/sky.height,v=4+y
      for(let col=0;col<sky.width;col++){
        const x=col*1.1/sky.width-.05,u=11+x*1.56
        const swirl=noise(u*4,v*3)-.5
        const dist=y-.665+.45*x+swirl*.16
        const a=u+.1*noise(u*3,v*4),b=v+.17*swirl
        const dust=.41*noise(a*7,b*8)+.26*noise(a*16,b*19)+.17*noise(a*32,b*39)
          +.1*noise(a*68,b*73)+.06*noise(a*145,b*151)
        const lane=dist+.19*(dust-.5)
        const plumes=1/(1+dist*dist*33),core=1/(1+lane*lane*168)
        const glow=(plumes*.48+core*(.24+.75*smooth(Math.abs(lane)*22)))*smooth((dust-.12)*1.42)
        const grain=random()-.5
        const light=random()<.0016+.006*core ? 22+230*grain*grain : 0
        const intensity=(glow*(1+grain*.32)*172+light)*smooth(y*7)*smooth((1-y)*6)
        const i=(row*sky.width+col)*4
        bitmap.data[i]=bitmap.data[i+1]=bitmap.data[i+2]=intensity
        bitmap.data[i+3]=255
      }
      row++
    }
    if(row<sky.height)return requestAnimationFrame(renderRows)
    ctx.putImageData(bitmap,0,0)
    ready(sky)
  }
  renderRows()
}

export function setupSky(){
  const backdrops=[...document.querySelectorAll('.galaxy')]
  const visibility=new IntersectionObserver(entries=>{
    for(const item of entries)item.target.classList.toggle('visible-sky',item.isIntersecting)
  })
  const noise=noiseField()
  const field=stars()
  document.querySelector('.day-moon').append(moon(noise))
  renderSky(noise,dust=>{
    for(const layer of backdrops){
      const sky=surface(dust.width,dust.height)
      sky.getContext('2d').drawImage(dust,0,0)
      sky.className='nebula'
      const points=surface(field.width,field.height)
      points.getContext('2d').drawImage(field,0,0)
      points.className='stars'
      layer.append(sky,points)
      visibility.observe(layer)
    }
  })
}
