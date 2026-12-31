// One animation loop per village. Positions are fractions of the visible street.
let walker20,streetX20=43,frame20
function inspect20(e){
 if(e.detail&&walker20?.dragged)return
 panel(1)
}
function approach20(k,after){
 if(busy)return
 if(!home||desk||!walker20?.hero.isConnected)goHome()
 $('modal').close()
 walker20?.approach(k,after)
}
function motionOn21(){
 return g.motion21??!matchMedia('(prefers-reduced-motion: reduce)').matches
}
function switchMotion21(){
 g.motion21=!motionOn21();draw()
}
function idle17(){
 cancelAnimationFrame(frame20)
 walker20?.dispose()
 walker20=null
 const canvas=$('waiting17')
 if(!canvas||!home)return
 const hero=canvas.parentElement,street=hero.closest('.town17'),ground=street.querySelector('.ground20')
 const actors=[...street.querySelectorAll('.npc17 canvas')]
 const reduced={get matches(){return !motionOn21()}}
 const listener=new AbortController(),on=(obj,key,f)=>obj.addEventListener(key,f,{signal:listener.signal})
 const poses=[
  [12,12,13,13,12,16,17,16,12,12,13,12,12,16,16,17,16,12],
  [16,17,16,12,12,12,13,13,12,12,16,17,16,12,12,13,12,12],
  [12,13,12,12,16,17,18,17,16,12,12,12,13,13,12,16,17,16],
  [12,12,16,17,16,12,13,12,12,12,16,17,16,12,12,13,13,12]
 ]
 // Relax, adjust the guard, perform a short feint and take a step back.
 const stance=[12,12,13,12,16,17,18,19,18,17,16,12,13,12,12,16,17,16,12,12,16,17,18,19,20,19,18,17,16,12]
 const idle=(k,t)=>reduced.matches?12:k?poses[k][Math.floor(t/[170,195,175,205][k]+k*5)%18]:stance[Math.floor(t/125)%stance.length]
 let target=streetX20,arrival=null,dir=1,last=0,runTime=0,hold=0,pointer=null,startX=0
 const narrow=matchMedia('(max-width:540px) and (orientation:portrait)')
 const bound=n=>Math.max(narrow.matches?9:state16.village===0?16:7,Math.min(narrow.matches?91:94,n))
 // The near roof in the fire village interrupts the square. Follow the road above it.
 function streetY(x){
  if(narrow.matches||state16.village!==0)return 81
  const line=[[0,81],[21,80],[32,70],[41,63],[47,59],[53,64],[59,73],[66,81],[100,81]]
  const n=line.findIndex(p=>p[0]>=x),[a,y]=line[n-1],[b,z]=line[n]
  return y+(x-a)*(z-y)/(b-a)
 }
 const xAt=x=>{const r=street.getBoundingClientRect();return bound((x-r.left)/r.width*100)}
 const face=n=>{dir=n;canvas.style.transform='scaleX('+dir+')'}
 const go=x=>{
  target=bound(x);arrival=null;hold=0
  ground.style.setProperty('--at',target+'%')
  ground.style.setProperty('--mark-y',((81-streetY(target))/.32+13)+'%')
  ground.classList.add('marked20')
 }
 const current=walker20={hero,dragged:false,dispose:()=>listener.abort(),approach(k,after){
  const b=actors[k].parentElement.getBoundingClientRect(),x=xAt(b.left+b.width/2)
  const gap=narrow.matches?20:11
  const side=x<28?1:x>76?-1:streetX20<x?-1:1
  go(x+gap*side)
  arrival=()=>{face(-side);after()}
 }}
 function usable(){return home&&!busy&&!document.hidden&&!document.querySelector('dialog[open]')}
 on(street,'pointerdown',e=>{
  current.dragged=false
  if(!usable()||!e.isPrimary||e.button!==0||!(hero.contains(e.target)||e.target===ground))return
  pointer=e.pointerId;startX=e.clientX
  if(e.target===ground)go(xAt(startX))
 })
 on(window,'pointermove',e=>{
  if(e.pointerId!==pointer||!usable())return
  if(Math.abs(e.clientX-startX)>5)current.dragged=true
  if(current.dragged)go(xAt(e.clientX))
 })
 for(const key of ['pointerup','pointercancel'])on(window,key,()=>{pointer=null})
 const direction=e=>({ArrowLeft:-1,ArrowRight:1,KeyA:-1,KeyD:1})[e.code]
 on(window,'keydown',e=>{
  const d=direction(e)
  if(!d||!usable()||e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.('input,textarea,select,[contenteditable]'))return
  e.preventDefault()
  if(!e.repeat){go(streetX20+5*d);hold=d;ground.classList.remove('marked20')}
 })
 on(window,'keyup',e=>{if(direction(e)===hold)hold=0})
 on(window,'blur',()=>{pointer=null;hold=0})
 function tick(t){
  if(!hero.isConnected||!home){current.dispose();return}
  frame20=requestAnimationFrame(tick)
  const dt=Math.min(60,t-last);last=t
  if(!usable()){hold=0;return}
  if(hold)target=bound(streetX20+hold*5)
  const dx=target-streetX20,step=reduced.matches&&!hold?100:dt*.046
  const walking=Math.abs(dx)>.03
  if(walking){
   face(Math.sign(dx));runTime+=dt
   streetX20+=Math.sign(dx)*Math.min(step,Math.abs(dx))
  }else runTime=0
  hero.style.setProperty('--walk-x',streetX20+'%')
  const y=streetY(streetX20)
  hero.style.setProperty('--walk-y',y+'%')
  hero.style.setProperty('--walk-scale',1-(81-y)*.008)
  const pose=walking&&!reduced.matches?run10[Math.floor(runTime/72)%6]:idle(0,t)
  body10(canvas,g.hero,pose)
  const breathe=reduced.matches||walking?0:Math.sin(t/330)
  const stepOut=!walking&&pose>=17?(pose-16)*1.5:0
  canvas.style.transform='translate('+(dir*stepOut)+'%,'+breathe+'%) scaleX('+dir+')'
  hero.classList.toggle('feint21',!walking&&pose>=18)
  actors.forEach((c,j)=>{
   const time=(t+2890*j)%10400
   // Two short patrols punctuate the independent blink and guard cycles.
   const span=620,move=time<span||time>=4800&&time<4800+span
   const shift=Math.min(1,time/span)-Math.min(1,Math.max(0,(time-4800)/span))
   const facing=j===0?1:-1
   const drift=reduced.matches?0:(shift-.5)*2.2*facing
   c.style.transform='translateX('+drift+'cqw) scaleX('+(move&&time>=4800&&!reduced.matches?-facing:facing)+')'
   body10(c,+c.dataset.villager,move&&!reduced.matches?run10[Math.floor(time/95)%6]:idle(j+1,t))
  })
  if(!walking&&!hold){
   ground.classList.remove('marked20')
   if(arrival){const open=arrival;arrival=null;open()}
  }
 }
 tick(performance.now())
}
