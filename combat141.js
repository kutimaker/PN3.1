// A manual decision only replaces the unplayed part of the timeline.
let waiting141=false
const manual141=()=>g.autoSkills141===false
const charge141=x=>x.count-(x.lastUlt141||0)
const ready141=x=>charge141(x)>=3
function legal141(x,id){
 if(id===-2)return ready141(x)
 return id===-1||(!x.seal&&x.mp>=10&&x.skills.includes(id)&&x.ranks[id]>0)
}
function toggle141(){
 g.autoSkills141=manual141()
 persist()
 if(waiting141&&!manual141()){
  waiting141=false
  refresh141()
  step(false)
 }else if(!busy)hud()
 else refresh141()
}
function pick141(id){
 if(!busy||!waiting141||!manual141()||!legal141(a,id))return
 waiting141=false
 refresh141()
 step(false,id)
}
function prepare141(skip,id){
 const manual=manual141()&&!skip,own=a.time<=b.time
 if(manual&&own&&id===undefined){
  waiting141=true
  stopMotion()
  $('flash').textContent=a.seal?'Печать · выберите удар или ультимейт':a.mp<10?'Мало энергии · удар даёт +5':'Ваш ход · выберите действие'
  hud()
  return false
 }
 waiting141=false
 if(id!==undefined)events13.length=turn
 if(turn===events13.length){
  events13.push(...plan13(a,b,manual?1:60-turn,id))
 }
 return true
}
function controls141(x){
 const manual=manual141(),ready=ready141(x),name=book[x.i][1]
 const status=ready?(waiting141?'Применить':'Готово'):'Заряд '+(charge141(x)+1)+'/4'
 return '<div class="controls141"><button id="auto141" aria-pressed="'+!manual+'" onclick="toggle141()">Автонавыки<br><strong>'+(manual?'Выкл':'Вкл')+'</strong></button>'+
 '<button id="ult141" style="--a:#'+book[x.i][4]+'" '+(waiting141&&ready?'':'disabled')+' onclick="pick141(-2)" title="'+heroes[x.i]+' · '+name+'"><span>★ '+name+'</span><small>'+status+'</small></button>'+
 '<button id="hit141" '+(waiting141?'':'disabled')+' onclick="pick141(-1)">Удар<br><small>+5 энергии</small></button></div>'
}
function skills141(x){
 const manual=manual141(),eta=manual?{}:next13(x)
 return '<div class="strip13">'+Array.from({length:6},(_,k)=>{
  const i=x.skills[k]
  if(i===undefined)return '<span class="empty13"></span>'
  const n=manual?(x.seal?'×':10):eta[i]||(busy?'—':'♥')
  const label=tech[i][0]+(manual?' · 10 энергии':eta[i]?' · через '+n+' ход.':busy?' · не сработает до конца боя':' · при здоровье ниже 75%')
  return '<button class="'+(!manual&&n===1?'soon13':'')+'" '+(waiting141&&legal141(x,i)?'':'disabled')+' data-skill="'+i+'" onclick="pick141('+i+')" title="'+label+'" aria-label="'+label+'">'+product13([12,11,15,14,13,9,7,10,0,11,10,9,12,4,14][i])+'<b>'+n+'</b><small>'+tech[i][0]+'</small></button>'
 }).join('')+'</div>'
}
function refresh141(){
 const strip=$('hud').querySelector('.strip13')
 if(strip)strip.outerHTML=skills141(a)
 const controls=$('hud').querySelector('.controls141')
 if(controls)controls.outerHTML=controls141(a)
}
function continue141(){
 if(busy||!$('modal').open)return
 $('modal').close()
 start()
}
