// Permanent progression only. No arena stats or network currency are imported here.
function firstPet21(){return !world17.firstMail21&&!Object.values(world17.pets).some(Boolean)}
function postPet21(){
 const first=firstPet21()
 world17.firstMail21=true
 if(first)return givePet17(3)
 const roll=Math.random(),pool=petRanks18[roll<.6?0:roll<.9?1:2],missing=pool.filter(i=>!world17.pets[i])
 return givePet17(sample17(missing.length?missing:pool))
}
function intro21(){
 return '<div class="brief21"><h2>Первые шаги</h2><p>Поговорите с Нобарой, выиграйте три сюжетных боя и вернитесь к ней. Если у вас ещё нет питомца, к вам присоединится Акамару. В третьей комнате вас ждёт оружие.</p><p>Нажмите на дорогу или жителя, чтобы подойти. В бою скрещённые мечи переключают автобой. Энергия списывается только за победу вне арены.</p></div>'
}
function lesson21(){
 const w=world17,n=journey13.cleared
 if(n>=5)return ['Первая глава пройдена','Исследуйте Затопленный храм','depths21()']
 if(!w.quest&&g.pet<0&&n<3)return ['Поручение Нобары','Взять письма для заставы','visit20(1)']
 if(w.quest===1&&w.steps>=3)return ['Заберите питомца','Поговорите с Нобарой','visit20(1)']
 if(n>=3&&g.equip[0]?.r<1&&g.bag.some(o=>o.t===0&&available14(o)&&o.r>0))return ['Смените оружие','Сравнить и надеть лучшие вещи','gear21()']
 return [n>=4?'Победите первого босса':'Выиграйте сюжетные бои',w.quest===1?'Письма · '+w.steps+'/3':'Сюжет · '+n+'/5','journal()']
}
function guideTask21(task){
 const [title,text]=lesson21()
 return task('Первые шаги',title,text,'guide21()')
}
function guide21(){
 const [title,text,fn]=lesson21()
 pop6('Школа деревни',`<section class="brief21"><small>ГЛАВА 1 · ${Math.min(5,journey13.cleared)}/5</small><h2>${title}</h2><p>${text}</p><progress value="${journey13.cleared}" max=5></progress>
 <div class=barrow>${btn15('Продолжить',fn,true)}${btn15('Снаряжение','gear21()')}</div>
 <p>1. Возьмите задание у Нобары до начала боя. За три победы после разговора она подарит питомца.</p>
 <p>2. Наденьте оружие из третьей комнаты. Для подготовки к боссам улучшайте слабые вещи. Заточка сохраняется на выбранной вещи.</p>
 <p>3. Какаши выдаёт награды за дневные и недельные цели. В трактире Сакуры можно восстановить энергию.</p>
 <div class=barrow>${btn15('Нобара','visit20(1)')}${btn15('Какаши','visit20(2)')}${btn15('Сакура','visit20(0)')}</div></section>`)
}
function gear21(){
 const p=preparation(),f=fighter(g.hero,g.lv)
 const o=weak21()
 pop6('Подготовка героя',`<div class="brief21"><small>${p.total} БАЛЛОВ ПОДГОТОВКИ · ${g.gold} ◉</small><h2>${skinName181(g.hero)}</h2><p>${f.max} HP · атака ${f.atk} · защита ${f.def}</p>
 <p>Снаряжение ${p.gear} · Облик ${p.suit} · Спутник ${p.pet}</p>
 ${btn15('Надеть лучшие вещи','autoGear14();gear21()',true)}
 ${o?'<p>Доступная заточка · '+label(o)+' → +'+(o.n+1)+'</p>'+btn15('Улучшить за '+price(o)+' ◉','polish21('+o.id+')',false,g.gold<price(o)):''}
 <div class=barrow>${btn15('В сумку','switchDesk(false)')}${btn15('Лавка','panel(5)')}${btn15('К сюжету','journal()')}</div></div>`)
}
function weak21(){return g.equip.filter(o=>o&&available14(o)&&o.n<10).sort((a,b)=>price(a)-price(b)||a.t-b.t)[0]}
function polish21(id){
 const o=weak21()
 if(!busy&&o&&o.id===id&&g.gold>=price(o)){sel=id;sharpen();gear21()}
}
function prepAction21(){return '<div class=barrow>'+btn15('Подобрать и улучшить вещи','gear21()',true)+'</div>'}
function assist21(){
 const a=g.lesson21
 return g.mode===0&&a?.n===journey13.room&&!beaten14(a.n)?Math.min(.24,a.fail*.055):0
}
function report21(win,e,n,repeat,drop){
 let s=''
 if(g.mode===0&&!repeat){
  if(win){
   if(g.lesson21?.n===n)delete g.lesson21
   if(n===2||world17.quest===1&&world17.steps===3&&n<5)s+='<p>Вернитесь в деревню, чтобы проверить поручение Нобары и своё снаряжение.</p>'+btn15('Первые шаги','goHome();guide21()')
   if(n===4)s+='<p>Открыто подземелье «Затопленный храм».</p>'+btn15('К храму','goHome();depths21()')
  }else{
   if(g.lesson21?.n!==n)g.lesson21={n,fail:0}
   g.lesson21.fail=Math.min(5,g.lesson21.fail+1)
   s+='<p>Разведка · защита и атака противника ослабнут при повторе. Помощь действует только в этой комнате. Энергия сохранена.</p>'+prepAction21()
  }
 }
 if(drop&&available14(drop)&&power(drop)>power(g.equip[drop.t]))s+='<div class=barrow>'+btn15('Надеть · '+label(drop),'take21('+drop.id+',this)',true)+'</div>'
 if(win&&duel15?.kind==='dungeon')s+='<p>Печать зала снята. '+(duel15.stage===2?'Подземелье пройдено!':'Открыт следующий зал.')+'</p>'
 return s
}
function take21(id,el){
 const o=g.bag.find(v=>v.id===id)
 if(busy||!o||!available14(o)||!equip14(o))return
 draw();el.textContent='Надето ✓';el.disabled=true
}
const caves21=[
 ['Затопленный храм',5,2,'Хранитель прилива',1,'Щит равен 22% здоровья. Пробейте его мощным ударом.','Полный комплект даёт ещё 12% здоровья.',[65,69,87]],
 ['Пепельная кузня',25,3,'Сердце горы',0,'Каждая третья атака накладывает горение на два хода.','Полный комплект усиливает атаку на 10%.',[74,83,99]],
 ['Разлом затмения',75,4,'Полночный караул',2,'При половине здоровья страж один раз лечится и ускоряется.','Полный комплект даёт 8% скорости и 4% вампиризма.',[91,107,109]]
]
function addSets21(){
 for(const [j,c] of caves21.entries()){
  const shade=['#408ab6','#9a4322','#653c9e'][j]
  collections14.push([c[3],c[3].toLowerCase(),c[4],shade,'#fff1bf',collections14[j][5]])
  wardrobe15.push([...wardrobe15[[1,4,7][j]]]);passives15.push([[9,2,0],[7,11,1],[8,3,12]][j])
 }
}
function setAura21(x){
 for(let i=0;i<3;i++){
  if(!g.equip.every(o=>available14(o)&&o.skin===11+i))continue
  if(!i)x.max=Math.round(x.max*1.12)
  if(i===1)x.atk=Math.round(x.atk*1.10)
  if(i===2){x.spd*=1.08;x.leech14+=4}
 }
}
function gate21(){
 return '<button class="gate21" onclick="depths21()" aria-label="Подземелья"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#253c55" stroke="#f7d28a" stroke-width="1.8" d="M3 28V15a13 13 0 0 1 26 0v13H3Z"/><path fill="#121726" stroke="#c88742" stroke-width="2" d="M9 28V16a7 7 0 0 1 14 0v12Z"/><path fill="#87e5ef" stroke="#e0ffff" d="M16 11l4 7-4 6-4-6Z"/><path stroke="#ffe1a1" d="M5 25h22M1 29h30"/></svg><span>Подземелья</span></button>'
}
function caveStage21(i,day=day16()){
 let stage=0
 while(stage<3&&state16.claimed['depth-'+day+'-'+i+'-'+stage])stage++
 return stage
}
function depths21(){
 const cards=caves21.map(([name,need,grade,set,art,hint,aura,ids],i)=>{
  const stage=caveStage21(i),id=ids[Math.min(2,stage)],locked=journey13.cleared<need
  const count=new Set([...g.equip,...g.bag].filter(o=>o?.skin===11+i).map(o=>o.t)).size
  const next=locked?'Сюжет · '+journey13.cleared+'/'+need:stage===3?'До завтра ✓':'В бой · 10 ⚡'
  return `<article class="cave21" style="--place:url('${townUrls16[art]}')"><header>${sprite(id)}<div><small>${stage===3?'ЗАВЕРШЕНО':'ЗАЛ '+(stage+1)+' ИЗ 3'}</small><h3>${name}</h3><b>${heroes[id]}</b></div></header>
  <p>${hint}</p><p style="color:${colors[grade]}">${set} · ${count}/8<br>Можно надеть с ур. ${levels14[grade]}</p><p>${aura}</p>
  ${btn15(next,locked?'journal()':'enter21('+i+','+stage+')',!locked,stage===3)}
  ${btn15('Комплект','showSet21('+i+')')}</article>`
 }).join('')
 pop6('Подземелья',`<div id="caves21"><div class="brief21">Три зала в каждом подземелье. Каждая победа даёт часть комплекта. Сначала выпадают недостающие слоты. Залы обновляются в 00:00 UTC.</div><div class="caveGrid21">${cards}</div></div>`)
}
function showSet21(i){
 const id=11+i,c=caves21[i]
 pop6(c[3],'<div class=brief21>'+setInfo15(id)+'<p>'+c[6]+'</p><div class=pieces21>'+types.map((t,k)=>'<span>'+art14({skin:id,t:k,r:c[2]})+t+([...g.equip,...g.bag].some(o=>o?.skin===id&&o.t===k)?' ✓':'')+'</span>').join('')+'</div>'+forge21(i)+'<div class=barrow>'+btn15('Надеть доступные','wearSet15('+id+');showSet21('+i+')')+btn15('К залам','depths21()')+'</div></div>')
}
function forge21(i,id){
 const parts=[...g.equip,...g.bag].filter(o=>o?.skin===11+i)
 const o=parts.filter(o=>o.r<5).sort((a,b)=>a.r-b.r||b.n-a.n)[0]
 if(!o)return parts.length?'<p>Все собранные части уже оранжевые.</p>':''
 const cost=[0,0,800,1600,3200][o.r],dust=(o.r-1)*4
 const locked=parts.length<3||g.gold<cost||g.dust<dust||gradeCap14(g.lv)<=o.r
 if(id!==undefined){
  if(!busy&&!locked&&id===o.id){
   g.gold-=cost;g.dust-=dust;o.r++;o.locked=true;draw()
   showSet21(i);notify('Перековано · '+label(o))
  }
  return
 }
 return '<h3>Кузница · '+g.gold+' ◉ · '+g.dust+' ✦</h3><p>'+types[o.t]+' · '+rarities21[o.r]+' → '+rarities21[o.r+1]+'. Заточка сохранится.</p>'+
 (parts.length<3?'<p>Соберите три части комплекта.</p>':gradeCap14(g.lv)<=o.r?'<p>Повысьте уровень для следующей редкости.</p>':'')+btn15('Перековать · '+cost+' ◉ и '+dust+' ✦','forge21('+i+','+o.id+')',true,locked)
}
const rarities21=['серый','зелёный','синий','фиолетовый','золотой','оранжевый']
function enter21(i,stage){
 const c=caves21[i],day=day16()
 if(!c||busy||journey13.cleared<c[1]||stage!==caveStage21(i,day)||stage>=3)return
 fight15(2,{kind:'dungeon',event:7,index:i,stage,i:c[7][stage],name:c[0]+' · '+(stage+1),l:g.lv,key:'depth-'+day+'-'+i+'-'+stage,coins:stage===2?2:0,factor:1})
}
function tuneBoss21(x,d){
 const f=fighter(g.hero,g.lv,false,0)
 const k=.86+d.stage*.045+d.index*.015
 x.max=Math.round((f.max*.65+x.max*.35)*k)
 x.atk=Math.round((f.atk*.68+x.atk*.32)*k)
 x.spd=Math.min(f.spd*.98,x.spd);x.cave21=d.index+1
 if(!d.index)x.shield=Math.round(x.max*.22)
}
function caveTurn21(x,y){
 if(x.cave21===2&&x.count%3===2){y.fire=Math.max(2,y.fire);y.burn=Math.max(y.burn||0,Math.round(x.atk*.17))}
 if(x.cave21===3&&!x.enraged21&&x.hp<=x.max/2){
  x.enraged21=true;x.hp+=Math.ceil(x.max*.12);x.spd*=1.16;x.interval=Math.round(100000/x.spd)
 }
}
function loot21(e,n,repeat){
 if(duel15?.kind==='dungeon'){
  const i=duel15.index,skin=i+11,parts=new Set([...g.equip,...g.bag].filter(o=>o?.skin===skin).map(o=>o.t))
  const missing=types.map((_,j)=>j).filter(t=>!parts.has(t))
  return item(missing.length?missing[Math.floor(Math.random()*missing.length)]:Math.floor(Math.random()*8),caves21[i][2],0,skin)
 }
 if(g.mode===0&&!repeat&&(n===2||e.boss)){
  const finale=n>=149&&n%25===24
  const slot=n===2?0:finale?Math.floor(n/25)%8:(Math.floor(n/5)+1)%8
  return item(slot,Math.min(n<14?1:n<34?2:n<69?3:finale?5:4,gradeCap14(g.lv+(g.xp+20>=100?1:0))),0,Math.floor(n/25)%9)
 }
 const grade=drop16(e,n)
 return grade<0?null:item(Math.floor(Math.random()*8),grade)
}