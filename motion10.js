// Full-body art only. 0–29 = original poses, 30–59 = extension.
// Presentation is sampled from the turn clock. Combat and loot stay in step/finish.
const gentle10=window.matchMedia('(prefers-reduced-motion: reduce)')
let soft10=gentle10.matches
try{const mode=localStorage.getItem('ashmoon-motion-v1');if(mode)soft10=mode==='soft'}catch{}
function setMotion10(toggle=false){
 if(toggle){soft10=!soft10;try{localStorage.setItem('ashmoon-motion-v1',soft10?'soft':'full')}catch{}}
 const b=$('motion10')
 b.textContent=soft10?'Плавно':'Динамика'
 b.title=soft10?'Включить рывки и эффекты':'Сократить рывки и отключить вспышки'
 b.setAttribute('aria-pressed',String(!soft10))
}
const clamp10=x=>Math.max(0,Math.min(1,x))
const smooth10=x=>{let u=clamp10(x);return u*u*(3-2*u)}
// Per fighter: step-in on special/ultimate, height of leap at impact, hit timing.
// Values relative to available space between fighters and visible body height.
const choreo10=[
 [.98,.24,.25,.52],[1,.16,0,.49],[.3,.95,.08,.53],[1,.12,0,.54],
 [.93,1,.23,.49],[.46,.98,.32,.51],[1,1,0,.48],[.17,.1,.08,.54],
 [.53,1,.07,.45],[.39,.12,.12,.56],[.54,.86,.21,.52],[1,.98,.15,.47],
 [.28,.15,.1,.51],[1,1,.31,.5],[.93,.08,0,.52],[.18,.18,0,.54],
 [.68,.53,.06,.49],[.19,.12,0,.54],[1,.99,.35,.5],[.1,.92,.15,.55],
 [.97,1,.18,.48],[1,1,.14,.45],[.74,1,.08,.46],[.32,.2,0,.53],
 [.2,.13,0,.54],[.32,.11,0,.55],[.11,.1,0,.52],[.21,.96,.15,.51],
 [.18,1,.05,.47],[.5,.56,.13,.49],[.14,.24,0,.51],[.09,.12,0,.55],
 [1,1,.04,.48],[.68,.91,.31,.5],[.2,.12,0,.55],[.42,.24,.19,.53],
 [.25,.92,.1,.48],[1,1,.21,.49]]
const actions10=['idle','run','jump','attack','hit','special','ultimate']
const times10={idle:1520,run:440,jump:820,attack:1020,hit:600,special:1550,ultimate:2200}
const run10=[0,1,2,3,4,5],retreat10=[30,31,32,33,34,35]
function timeline10(i,key){
 const old=i===13
 const guard=old?17:16,ready=old?13:17
 const reach=key==='attack'?1:choreo10[i][key==='ultimate'?1:0],close=reach>.7
 const entrance=close?run10:[12,guard,ready]
 const leave=close?retreat10:[ready,guard,12]
 switch(key){
 case 'idle':return old?[12,18,17,18]:[12,13,12,16]
 case 'run':return run10
 case 'jump':return [12,31,6,7,8,9,10,11,34,35,12]
 case 'hit':return old?[17,19,20,21,6,13,12]:[16,14,15,6,11,17,12]
 case 'attack':return [...run10,36,37,38,39,40,41,...retreat10]
 case 'special':return [...entrance,21,42,43,44,45,46,47,...leave]
 case 'ultimate':return [...entrance,24,48,49,50,51,52,53,54,55,56,57,58,59,...leave]
 }
}
const poses10=Array.from({length:38},(_,i)=>Object.fromEntries(actions10.map(k=>[k,timeline10(i,k)])))
const seq08=Object.fromEntries(actions10.map(k=>[k,[poses10[0][k].length,times10[k]]]))
const contact10=(i,key)=>key==='attack'?.48:key==='special'?.5:choreo10[i][3]
function time10(i,key,t){
 const frames=poses10[i][key]
 const target={attack:39,special:45,ultimate:55}[key]
 if(!target)return clamp10(t)
 const hit=contact10(i,key),index=frames.indexOf(target)
 const split=index/frames.length,hold=(index+1)/frames.length
 if(t<hit)return t*split/hit
 if(t<hit+.065)return split+(hold-split)*(t-hit)/.065
 return hold+(1-hold)*(t-hit-.065)/(1-hit-.065)
}
function body10(c,i,id){
 if(c.dataset.pose===String(id))return
 const isNukt=i===13&&id<30,im=id>=30?extra10[i]:isNukt?atlas07:images09[i]
 if(!im?.naturalWidth)return
 const g=c.getContext('2d'),n=id%30,w=im.width/6,h=im.height/5
 const scale=isNukt?.705:id>=30?ratio10[i]:1
 const size=c.width*scale,top=isNukt?c.height*.88-(floor07[id]-Math.floor(id/6)*h)*size/h:(c.height-size)*.88125
 g.clearRect(0,0,c.width,c.height)
 g.drawImage(im,n%6*w,Math.floor(n/6)*h,w,h,(c.width-size)/2,top,size,size)
 c.dataset.pose=id
}
function render08(root,key,t,manual=false){
 const c=root?.querySelector('canvas.body08');if(!c)return
 const i=+c.dataset.hero,frames=poses10[i][key],phase=manual?t:time10(i,key,t)
 const j=Math.min(frames.length-1,Math.max(0,Math.floor(phase*frames.length)))
 c.dataset.move=key
 body10(c,i,frames[j])
 const arc=key==='jump'?Math.sin(Math.PI*clamp10((t-.17)/.63)):0
 c.style.translate=arc?'0 '+(-arc*22)+'%':''
}
function actor08(i){return '<canvas width="320" height="320" class="sprite body08" data-hero="'+i+'"></canvas>'}
function path10(i,key,t){
 const [sp,ul,high]=choreo10[i],amount=key==='attack'?1:key==='special'?sp:ul,hit=contact10(i,key)
 const close=amount>.7,back=clamp10((t-.685)/.285)
 const dash=key==='ultimate'&&close
 const approach=dash?.48*smooth10(t/.23)+.52*smooth10((t-hit+.12)/.12):smooth10(t/(hit-.065))
 const travel=amount*approach*(1-smooth10(back))
 let lift=key==='ultimate'?high*Math.sin(Math.PI*clamp10((t-hit+.21)/.38)):0
 if(close)lift+=.145*Math.sin(back*Math.PI)
 return [travel,lift]
}
function stopMotion(){
 cancelAnimationFrame(animId)
 const fx=$('effects');fx.getContext('2d').clearRect(0,0,fx.width,fx.height)
 for(const node of [$('left'),$('right'),$('petArt')]){
  render08(node,'idle',0);node.style.translate='';node.style.filter='';node.style.zIndex=''
 }
}
function animateMove(actor,first,amount,miss,delay,line){
 stopMotion()
 const canvas=$('effects'),w=canvas.clientWidth,h=canvas.clientHeight
 const factor=Math.min(1.5,devicePixelRatio,1050/Math.max(1,w))
 canvas.width=Math.round(w*factor);canvas.height=Math.round(h*factor)
 const ctx=canvas.getContext('2d');ctx.scale(factor,factor)
 const f=$(first?'left':'right'),v=$(first?'right':'left'),dir=first?1:-1,i=actor.i
 const sx=f.offsetLeft,ex=v.offsetLeft
 const size=f.offsetWidth,cy=f.offsetTop+f.offsetHeight*.55
 const reach=Math.max(0,Math.abs(ex-sx)-size*.58)
 const key=actor.cast===2?'ultimate':actor.cast?'special':'attack',hit=contact10(i,key)
 const begin=performance.now(),z=Math.min(92,size*.41)
 let shown=false,previous=-100
 f.style.zIndex='2';v.style.zIndex='1'
 $('flash').textContent=actor.cast?(actor.cast===2?'★ ':'')+book[i][actor.cast-1]:''
 function frame(now){
  const t=clamp10((now-begin)/delay)
  if(!shown&&t>=hit){shown=true;hud();$('flash').textContent=line}
  if(t>=1){stopMotion();return}
  const [travel,lift]=path10(i,key,t),x=sx+dir*reach*travel*(soft10?.38:1)
  const p=clamp10((t-hit)/(1-hit)),kick=Math.sin(Math.PI*Math.sqrt(p))
  f.style.translate=(x-sx)+'px '+(-size*lift*(soft10?.16:1))+'px'
  render08(f,key,t)
  v.style.translate=(dir*kick*size*(miss?.21:.093)*(soft10?.3:1))+'px 0'
  if(p>0)render08(v,miss&&!soft10?'jump':'hit',p)
  else render08(v,'idle',t)
  if(first&&actor.petProc&&!soft10)$('petArt').style.translate=travel*42+'px '+(-travel*29)+'px'
  if(now-previous>=1000/48){
   previous=now;ctx.clearRect(0,0,w,h)
   if(!soft10&&actor.cast&&t>hit-.18&&p<.83){
    const phase=t<hit?.5*clamp10((t-hit+.18)/.18):.5+.5*p/.83
    magic(ctx,i,key==='ultimate',phase,x,cy-size*lift,ex,z*.79)
   }
   if(p>0){
    ctx.save();ctx.translate(ex,cy)
    if(!soft10&&!miss&&p<.4){
     const k=p/.4
     ctx.globalAlpha=1-k;ctx.strokeStyle='#'+book[i][4];ctx.lineWidth=3
     for(let n=0;n<12;n++){ctx.rotate(Math.PI/6);ctx.beginPath();ctx.moveTo(z*k,0);ctx.lineTo(z*(k+.35+(n%3)*.12),0);ctx.stroke()}
    }
    ctx.globalAlpha=Math.min(1,2*(1-p));ctx.font='bold '+Math.max(17,z*.36)+'px Georgia';ctx.textAlign='center'
    const label=miss?'Уход':amount>0?'−'+amount:'Щит',y=-z*.6-35*p
    ctx.strokeStyle='#251321';ctx.lineWidth=4;ctx.strokeText(label,0,y);ctx.fillStyle='#fff2c5';ctx.fillText(label,0,y);ctx.restore()
   }
  }
  animId=requestAnimationFrame(frame)
 }
 frame(begin)
}

