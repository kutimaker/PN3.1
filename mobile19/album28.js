function track28(){
 const book=g.album28??={heroes:{},pets:{}}
 for(const [key,owned,groups] of [['heroes',world17.skins,pools17],['pets',world17.pets,petRanks18]]){
  const pages=book[key]??={}
  for(const id of groups.flat())if(owned[id]>0&&!pages[id])pages[id]=1
 }
 return book
}
function titleHead28(){
 const t=state16.title
 return state16.badges.includes(t)&&titles16[t]?`<span class=title28>${titles16[t]}</span>`:''
}
const statLabel28=(i,n)=>['HP','Атака','Защита','Рейтинг крита'][i]+' +'+n
function badges28(){return achievements16().flatMap(({n,goal},i)=>n>=goal&&!state16.badges.includes(i)?[i]:[])}
function collectAll28(){
 if(busy)return
 const list=badges28()
 if(!list.length)return
 if(!state16.badges.includes(state16.title))state16.title=list[0]
 state16.badges.push(...list);g.dust+=3*list.length;xp16(20*list.length)
 sound16(23);draw();collection16()
}
function enter28(tab,id,grade){
 if(busy)return
 const book=track28()[tab?'pets':'heroes']
 for(const j of (tab?petRanks18:pools17).flat())if((id===-1||j===id)&&book[j]===1)book[j]=2
 sound16(23);draw();albumPage28(tab,grade)
}
function albumPage28(tab=0,grade=-1){
 if(busy)return
 const key=tab?'pets':'heroes',book=track28()[key],groups=tab?petRanks18:pools17
 const ready=groups.flat().filter(i=>book[i]===1).length,s=state16,available=badges28()
 const totals=bookBonus28(g).map((v,i)=>`<strong>${statLabel28(i,v)}</strong>`).join('')
 const cards=tab===2?achievements16().map(({label,n,goal},i)=>{
  const done=s.badges.includes(i),on=done&&s.title===i
  return {priority:available.includes(i)?0:on?1:done?2:3,html:`<article style="--ink:#ffda7e"><b>${titles16[i]}</b><small>${statLabel28(...titleBonus28(i))}</small><span>${label} · ${Math.min(n,goal)}/${goal}</span><progress max="${goal}" value="${n}"></progress>${btn15(done?on?'Надет':'Надеть':'Забрать','collect16('+i+')',!done&&n>=goal,on||!done&&n<goal)}</article>`}
 }):groups.flatMap((list,t)=>grade!==-1&&grade!==t?[]:list.map(i=>{
  const value=book[i],name=tab?pets[i]:heroes[i]
  return {priority:value===1?0:value===2?1:2,html:`<article style="--ink:${colors[t]}" class="${value?'':'dormant28'}"><small>${skinColors16[t]}</small><div class=portrait28>${tab?familiar(i):sprite(i)}</div><b>${name}</b><span>${statLabel28(...entryBonus28(key,i,t))}</span>${btn15(value===1?'Записать':value===2?'Записан':'Закрыто','enter28('+tab+','+i+','+grade+')',value===1,value!==1)}</article>`}
 }))
 const head=tab===2?`<p>Получено ${s.badges.length} из ${cards.length}. За каждое достижение — титул, 3 ✦ и 20 опыта. Действует бонус надетого титула.</p>${btn15('Забрать всё · '+available.length,'collectAll28()',true,!available.length)}<details><summary>Портрет профиля</summary><div class=faces16>${faces16.map((id,i)=>btn15(sprite(id),'portrait16('+i+')',s.face===i,i>=s.badges.length)).join('')}</div></details>`:
 `<p>Записано ${groups.flat().filter(i=>book[i]===2).length} из ${groups.flat().length}. Бонусы складываются и остаются после синтеза.</p>${btn15('Записать всех · '+ready,'enter28('+tab+',-1,'+grade+')',true,!ready)}<div class=filters28>${['Все',...skinColors16].map((name,j)=>btn15(name,'albumPage28('+tab+','+(j-1)+')',grade===j-1)).join('')}</div>`
 pop6('Галерея и титулы',portal15(['Герои','Питомцы','Достижения'].map((t,i)=>[t,'albumPage28('+i+')',tab===i]),`<section class=album28><div class=total28>${totals}</div>${head}<div class="pages28 ${tab===2?'badges28':''}">${cards.sort((a,b)=>a.priority-b.priority).map(x=>x.html).join('')}</div></section>`))
 mark28()
}
function timeReady28(){
 const d=daily17()
 return playGifts17.flatMap(([m],i)=>d.time>=m*60&&!d.claimed.includes(i)?[i]:[])
}
function timeAll28(){
 if(busy)return
 const d=daily17()
 for(const i of timeReady28()){const [,e,c]=playGifts17[i];d.claimed.push(i);record20('gift');world17.energy+=e;state16.coins+=c}
 draw();gifts17()
}
function syncDaily28(){
 const p=seasonState20()[0].progress
 p.wish28=p.wish||0;p.time28=Math.floor(daily17().time/60)
}
function mark28(){
 if(busy||state16.village<0)return
 const book=track28(),heroesReady=Object.values(book.heroes).includes(1),petsReady=Object.values(book.pets).includes(1)
 const badges=badges28().length,time=timeReady28().length,tasks=[ready20(0).length,ready20(1).length],season=tasks[0]+tasks[1]
 const skin=ids13.some(canPlus181)||pools17.slice(0,5).some(v=>v.filter(mixable17).length>=3)
 const pet=petRanks18.slice(0,5).some(v=>v.filter(i=>petSpare18(i)>0).length>=3)
 const gear=colors.some((_,r)=>g.bag.filter(o=>o?.r===r&&canFuse(o)).length>=3)
 const post=world17.quest===1&&world17.steps>=3,mail=window.inbox27?.length
 for(const el of document.querySelectorAll('#town button,#modal[open] button,#nav button,#desk button,#mail27')){
  const action=el.getAttribute('onclick')||'',has=x=>action.includes(x)
  const filter=action.match(/^albumPage28\(([01]),(-?\d+)\)$/)
  if(has('timeAll28('))el.disabled=!time
  const on=filter?(+filter[1]?petRanks18:pools17).some((ids,r)=>(+filter[2]===-1||r===+filter[2])&&ids.some(i=>book[+filter[1]?'pets':'heroes'][i]===1)):el.matches('.more17')?heroesReady||petsReady||badges||time||season||mail:
   el.matches('.fold17')?season||post:el.id==='mail27'||has('mailbox27(')?mail:
   has('albumPage28(0')?heroesReady:has('albumPage28(1')?petsReady:
   has('collection16(')||has('albumPage28(2')?badges:
   has('season20(0,')?tasks[0]:has('season20(1,')?tasks[1]:
   has('season20(')||has('visit20(2')||has('events16(')||el.title==='Задания'?season:
   has('errand17(')||has('visit20(1')||el.matches('.npc1')?post:has('gifts17(')?time:
   has('panel(1)')?heroesReady||skin:has('panel(9)')||has('petPage18(0)')?petsReady||pet:
   has('wardrobe16(')||has('openBench(0')?skin:has('petPage18(1')?pet:
   has('switchDesk(true')||has('panel(4)')||el.title==='Синтез'?gear||skin||pet:
   has('preview141(')?gear:has('copy17(')?vault.tokens[0]>0:
   has('summon16(')?state16.coins>0:
   /^(claim20|claimTime17|collectAll28|collect27|timeAll28|enter28)\(/.test(action)||has('collect16(')&&el.textContent==='Забрать'
  el.classList.toggle('red28',!!on&&!el.disabled)
 }
}
