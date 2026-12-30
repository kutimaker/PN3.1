// Weights in basis points. The hundredth pull reserves a choice instead of rolling.
const prizes17=[
 [30,'Клинок затмения',5,3],[70,'Оранжевый облик',5,0],
 [150,'Звёздная грань',4,3],[250,'Золотой облик',4,0],
 [800,'Фиолетовый облик',3,0],[1000,'Синий облик',2,0],[1300,'Зелёный облик',1,0],[1700,'Серый облик',0,0],
 [1200,'Питомец',2,4],[1000,'Самоцветы',2,1],[1000,'Материалы',1,2],[1500,'Печать созвездий',3,3]
]
function outcome17(random=Math.random){
 let n=random()*10000
 return prizes17.findIndex(([w])=>(n-=w)<0)
}
function deliver17(index,num,hero,random=Math.random){
 const [,caption,r,kind]=prizes17[index]
 let name=caption,art=0
 if(kind===0){
  art=hero??randomSkin17(r,random)
  giveSkin17(art);name='Облик · '+heroes[art]
 }else if(kind===4){art=randomPet17(random);name=pets[art]+(world17.pets[art]>1?' · 2 духа':'')}
 else if(kind===1){g.gem+=3;art=2;name+=' ×3'}
 else if(kind===2){vault.tokens[2]+=4;art=4;name='Пыль камней ×4'}
 else{
  art=index===11?Math.floor(random()*8):0
  const o=item(art,r,0,9);o.star17=index!==11;o.locked=true;g.bag.unshift(o)
  if(!o.star17)name=label(o)
 }
 return {r,name,art,kind,num,index}
}
function rollSummon16(random=Math.random){
 const s=state16,num=++s.rolls
 const result=num%100===0?{num,r:5,kind:5,index:1,name:'Выбор оранжевой награды'}:deliver17(outcome17(random),num,undefined,random)
 s.history.unshift(result);s.history.length=Math.min(100,s.history.length)
 return result
}
function pickPrize17(num,id){
 const o=state16.history.find(o=>o.num===num&&o.kind===5)
 if(busy||!o||id!==-1&&!pools17[5].includes(id))return
 Object.assign(o,deliver17(id===-1?0:1,num,id));draw();sound16(19);summon16(-1)
}
function choice17(o){
 return `<div class=note16><h2>Призыв №${o.num} · выберите награду</h2><p>Клинок затмения даёт +110 пробития, +22% критического урона и усиливает ультимейт на 15%. Ультимейт возвращает 18 чакры.</p>
 <div class=grid17>${[-1,...pools17[5]].map(i=>btn15((i===-1?art14({skin:9,t:0}):sprite(i))+(i===-1?'Клинок затмения':heroes[i]),'pickPrize17('+o.num+','+i+')',true)).join('')}</div></div>`
}
function card17(o){
 return `<div class=reward16 style="--rar:${colors[o.r]}"><strong>№${o.num} · ${skinColors16[o.r]}</strong>${o.kind===0?sprite(o.art):o.kind===4?familiar(o.art):o.kind===3?art14({skin:9,t:o.art}):o.kind===5?'✦':product13(o.art)}<b>${o.name}</b></div>`
}
function wheel17(){
 const marks=prizes17.map(([,name,r,kind],i)=>{
 const art=kind===0?sprite(pools17[r][0]):kind===4?familiar(3):kind===3?art14({skin:9,t:i===11?1:0}):product13(kind===1?2:4)
 return `<span class=mark17 title="${name}" style="--i:${i};--rar:${colors[r]}">${art}</span>`
 }).join('')
 return `<div class=dial17><div id=rotor17>${marks}</div><span class=hub17>✦</span><i></i></div>`
}
let spinning17=false
function spin16(n){
 const s=state16
 if(busy||spinning17||![1,10].includes(n)||s.coins<n||s.history.some(o=>o.kind===5))return
 s.coins-=n
 const batch=Array.from({length:n},()=>rollSummon16())
 draw()
 const rotor=$('rotor17'),best=batch.reduce((a,b)=>b.r>a.r?b:a)
 if(!rotor||matchMedia('(prefers-reduced-motion: reduce)').matches)return summon16(n)
 spinning17=true
 document.querySelectorAll('.spin17 button').forEach(b=>b.disabled=true)
 sound16(18)
 const end=1800-30*best.index
 const movement=rotor.animate([{transform:'rotate(0deg)'},{transform:'rotate('+end+'deg)'}],{duration:2250,easing:'cubic-bezier(.11,.66,.12,1)',fill:'forwards'})
 movement.finished.catch(()=>{}).then(()=>{
  spinning17=false
  if(!rotor.isConnected||!$('modal').open)return
  sound16(best.r>=4?19:18);summon16(n)
 })
}
function summon16(n=0){
 const s=state16,pending=s.history.find(o=>o.kind===5)
 const odds=prizes17.map(([w,name,r])=>`<div><span style="color:${colors[r]}">${name}</span> <b>${(w/100).toLocaleString('ru')}%</b></div>`).join('')
 const results=`<div class="rewards16">${s.history.slice(0,n<0?100:n).map(card17).join('')||'Здесь появятся ваши награды.'}</div>`
 const content=`<div class=orbital17>${wheel17()}<div><small>ЗВЁЗДНЫЙ ПРИЗЫВ　·　${s.coins} ✧</small>
 <h2>Клинок затмения</h2><p>Оранжевое оружие или облик на выбор — каждый сотый призыв.</p>
 <progress max=100 value="${s.rolls%100}"></progress><b>${s.rolls%100} / 100 · осталось ${100-s.rolls%100}</b>
 <div class="barrow spin17">${[1,10].map(q=>btn15('Крутить ×'+q+' · '+q+' ✧','spin16('+q+')',true,s.coins<q)).join('')}</div>
 <small>Случайный облик из всего грейда. Ранняя удача не сбрасывает счётчик.</small></div></div>`
 pop6('Звёздный призыв',portal15([['Алтарь','summon16()',n!==-1],['История','summon16(-1)',n===-1],['Облики','wardrobe16()'],['События','events16()']],(pending?choice17(pending):'')+(n?results:'')+(n===-1||pending?'':content+`<div class=odds17>${odds}</div><p>Сектора обозначают виды призов. Шансы указаны в таблице. Внутри цвета все облики равновероятны. На сотом призыве выбор заменяет случайную награду. Серия ×10 считается по одному. История хранит 100 результатов.</p>`)))
 if(n>0&&$('rotor17'))$('rotor17').style.transform='rotate('+(-30*s.history.slice(0,n).reduce((a,b)=>b.r>=a.r?b:a).index)+'deg)'
}
