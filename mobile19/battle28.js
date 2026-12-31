// One server transition per turn. Rendering only consumes snapshots.
let reel28=null
function speed28(){
 const r=reel28
 r.fast=!r.fast
 $('fight').textContent=r.fast?'Анимация':'Быстро'
}
function toggle28(){
 g.autoSkills141=manual141();persist();refresh141()
 if(waiting141&&!manual141())order28(null)
}
function order28(skill){
 if(!waiting141||skill!=null&&!legal141(a,skill))return
 waiting141=false;refresh141();send28('turn',{skill})
}
function schedule28(ms){
 const r=reel28
 clearTimeout(r.timer)
 r.timer=setTimeout(()=>{if(reel28===r)send28('state')},ms)
}
async function send28(cmd,data={}){
 const r=reel28
 if(!r||r.lock)return
 r.lock=true;clearTimeout(r.timer)
 try{
  const result=await request27('/play',{scope:window.arena19.scope,cmd,id:r.id,step:r.last,...data})
  if(result.error)throw Error(result.error)
  if(result.delivery)window.pulse27()
  r.lock=false
  if(!result.m&&!result.p.finish28)return end28(null)
  return receive28(result)
 }catch(e){
  r.lock=false
  $('status28').textContent='Обновляем бой…'
  schedule28(1500)
 }
}
function end28(m){
 const r=reel28
 clearTimeout(r.timer);clearInterval(r.tick)
 stopMotion();busy=waiting141=false;reel28=null
 $('matchbar28').remove();document.body.classList.remove('ranked28')
 $('fight').textContent='Сразиться'
 for(const el of r.disabled)el.disabled=false
 if(m&&g.lastArena28!==m.id){
  g.lastArena28=m.id;record20('arena')
  if(m.win){record20('arenaWin');record20('wins');if(a.pet>=3)record20('pet28');g.wins++;state16.records[a.i]=(state16.records[a.i]||0)+1}
 }
 goHome()
 if(!m)return board27()
 pop6(m.win?'Победа!':'Поражение',`<div class=summary28>${sprite(a.i)}<h3>${m.message}</h3><p>${m.why||'Ходов · '+r.last} · HP ${Math.max(0,a.hp)} / ${a.max}</p>${btn15('На арену','board27()',true)} ${btn15('Город','goHome()')}</div>`)
 window.syncArena28().then(()=>request27('/play',{scope:window.arena19.scope,cmd:'ack',id:m.id})).then(()=>window.pulse27()).catch(()=>{})
}
async function receive28(result){
 const m=result.m||result.p.finish28
 clearTimeout(netTimer16)
 if(!result.m&&g.lastArena28===m.id&&!reel28){
  await window.syncArena28()
  await request27('/play',{scope:window.arena19.scope,cmd:'ack',id:m.id})
  return board27()
 }
 if(!reel28){
  const side=m.ids.indexOf(result.p.id)
  halt();$('modal').close();home=desk=false;duel15=null;draw()
  const r=reel28={side,id:m.id,last:0,ranks:m.ranks,disabled:[...document.querySelectorAll('main button:enabled:not(#fight):not(#speed):not(#motion10):not(#log13):not(#audio16)')]}
  for(const el of r.disabled)el.disabled=true
  busy=true;waiting141=waitEnd=false;turn=0;events13=[]
  document.body.classList.add('ranked28')
  $('scene').insertAdjacentHTML('beforebegin','<div id=matchbar28><b id=names28></b><span id=status28></span><button onclick="send28(\'surrender\')">Сдаться</button></div>')
  $('names28').textContent=m.names[side]+'  ×  '+m.names[1-side]
  $('fight').textContent='Быстро';$('log').replaceChildren()
  $('scene').dataset.art=16
  a=m.units[side];b=m.units[1-side]
  $('left').innerHTML=actor08(a.i);$('right').innerHTML=actor08(b.i)
  $('petArt').innerHTML=familiar(a.pet);$('enemyPet').innerHTML=familiar(b.pet)
  render08($('left'),'idle',0);render08($('right'),'idle',0)
  hud();resize10();window.scrollTo(0,0)
  r.tick=setInterval(()=>{
   if(!r.deadline||r.lock)return
   const left=Math.max(0,Math.ceil((r.deadline-Date.now())/1000))
   $('status28').textContent=r.status+' · '+left+' с'
   if(!left&&waiting141){waiting141=false;send28('state')}
  },500)
 }
 const r=reel28,s=r.side
 if(r.lock||m.id!==r.id)return
 r.lock=true;waiting141=false
 for(const f of m.frames){
  if(f.n<=r.last)continue
  turn=r.last=f.n
  const pre=i=>({...f.units[i],hp:f.pre[i][0],mp:f.pre[i][1],shield:f.pre[i][2]})
  a=pre(s);b=pre(1-s)
  const heroHUD=hudMarkup12()
  a=f.units[s];b=f.units[1-s]
  const first=f.i===s,x=first?a:b,line=(first?'Вы':'Враг')+' · '+f.res
  const p=document.createElement('p');p.textContent=f.n+'. '+line+f.assist;$('log').prepend(p)
  if(!r.fast){
   const delay=(times10[x.cast===2?'ultimate':x.cast?'special':'attack']+petTime12(x.petProc))/g.fast
   $('flash').classList.toggle('ultimate',x.cast===2)
   cue16(x,first);animateMove(x,first,f.heroDmg,f.res.includes('промах')&&!f.heroDmg,delay*.985,line,heroHUD)
   await new Promise(done=>setTimeout(done,delay+20));stopMotion()
  }
  hud()
 }
 a=m.units[s];b=m.units[1-s];r.lock=false
 if(!result.m)return end28(m)
 const mine=m.turn===result.p.id
 r.deadline=m.deadline;r.status=mine?'Ваш ход':'Ход соперника'
 $('status28').textContent=r.status
 waiting141=mine&&manual141()&&!ready141(a)&&a.skills.some(id=>legal141(a,id))
 hud()
 if(waiting141)return
 if(!mine&&!m.solo)return schedule28(1000)
 r.timer=setTimeout(()=>send28('turn',{skill:mine&&manual141()?ready141(a)?-2:-1:null}),r.fast?30:220)
}
