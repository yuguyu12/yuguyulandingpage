// A closed, twisting bundle of fibres projected through a perspective camera.
// Each cross section is computed once, then shared by all the strands.
const tau = 2*Math.PI
const palettes = [
  [[255,161,89],[255,63,65],[247,19,80],[255,83,147]],
  [[188,148,255],[117,89,255],[87,146,255],[129,227,255]],
  [[119,236,255],[14,192,191],[42,235,160],[206,255,129]]
]
const samples = 180
const sections = new Float32Array(samples*9)
const mix = (a,b,c,sleep,recovery)=>a+(b-a)*sleep+(c-a)*recovery

export function drawThreads(ctx,x,y,size,time,sleep=0,recovery=0,turn=0,tilt=0){
  const {sin,cos}=Math
  const blend=(a,b,c)=>mix(a,b,c,sleep,recovery)
  const phase=time
  const spin=phase*.31+.22
  const pitch=blend(.68,.86,.43)+.13*sin(phase*.6)+tilt
  const cp=cos(pitch), sp=sin(pitch), cy=cos(turn), sy=sin(turn)
  const wave=blend(.39,.14,.27)
  const breath=blend(.045,.085,.065)*sin(phase*1.55)
  for(let i=0;i<samples;i++){
    const u=tau*i/samples
    const a=u+spin
    const radius=1+.088*cos(3*u+phase)+breath
    const z=wave*sin(2*u+phase*.45)+.105*cos(3*u-phase*.43)
    const twist=2*u+.7*sin(3*u+phase*.4)-phase*.56
    const ru=blend(.28,.22,.315)+.08*sin(3*u+phase)
    const rz=blend(.52,.285,.35)+.09*cos(2*u-phase)
    const ct=cos(twist),st=sin(twist)
    // Centre and the two local axes in camera space.
    for(let k=0;k<3;k++){
      const r=k===0?radius:k===1?ru*ct:-ru*st
      const h=k===0?z:k===1?rz*st:rz*ct
      const px=r*cos(a), py=r*sin(a)
      const depth=py*sp+h*cp
      const idx=i*9+k*3
      sections[idx]=px*cy+depth*sy
      sections[idx+1]=py*cp-h*sp
      sections[idx+2]=depth*cy-px*sy
    }
  }

  ctx.save()
  ctx.translate(x,y)
  ctx.rotate(-.49+.12*sin(phase*.54))
  ctx.scale(size/1000,size/1000)
  ctx.globalCompositeOperation='lighter'
  const spectrum=ctx.createLinearGradient(-390,-270,355,305)
  const palette=palettes[0].map((color,i)=>color.map((v,k)=>Math.round(blend(v,palettes[1][i][k],palettes[2][i][k]))))
  palette.forEach((color,i)=>spectrum.addColorStop(i/3,'rgb('+color+')'))
  const light=ctx.createRadialGradient(0,0,12,0,0,530)
  light.addColorStop(0,'rgba('+palette[2]+',.035)')
  light.addColorStop(.53,'rgba('+palette[1]+',.095)')
  light.addColorStop(1,'rgba('+palette[2]+',0)')
  ctx.fillStyle=light
  ctx.fillRect(-530,-530,1060,1060)
  ctx.strokeStyle=spectrum
  ctx.lineJoin='round'
  const count=88
  for(let j=0;j<count;j++){
    const v=tau*j/count
    const q=v+.28*sin(3*v+phase*.38)
    const c=cos(q),s=sin(q)
    const hi=(.5+.5*cos(5*v-phase*1.3))**4
    const bead=Math.floor(samples*((j*.618+time*.095)%1))
    ctx.beginPath()
    for(let i=0;i<samples;i++){
      const m=i*9
      const depth=sections[m+2]+c*sections[m+5]+s*sections[m+8]
      const scale=284/(1-depth*.132)
      const px=(sections[m]+c*sections[m+3]+s*sections[m+6])*scale
      const py=(sections[m+1]+c*sections[m+4]+s*sections[m+7])*scale
      ctx.lineTo(px,py)
      if(i===bead && j%2===0){
        const r=1.25+.7*depth+.85*hi
        ctx.fillStyle='#fffaee'
        ctx.globalAlpha=.62
        ctx.fillRect(px-r,py-r,2*r,2*r)
      }
    }
    ctx.closePath()
    ctx.globalAlpha=.34+.31*hi
    ctx.lineWidth=1.1+.58*hi
    ctx.stroke()
    if(j%4===0){
      ctx.globalAlpha=.04+.05*hi
      ctx.lineWidth=7
      ctx.stroke()
    }
  }
  ctx.restore()
}
