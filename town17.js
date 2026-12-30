const homes17=[[0],[1,3],[4],[1],[3]]
function blessing17(i){return ['Огонь +12%','Ветер и земля +6%','Вода +12%','Ветер +12%','Земля +12%'][i]||''}
function elementBonus17(x,s){
 const v=state16.village
 return !x.enemy13&&s>=0&&homes17[v]?.includes(element(s))?(v===1?1.06:1.12):1
}
function errand17(action=0){
 if(busy)return
 const w=world17,d=daily17()
 if(w.quest===2&&w.finished!==d.day)w.quest=w.steps=0
 let reward=''
 if(action===1&&!w.quest){w.quest=1;draw()}
 if(action===2&&w.quest===1&&w.steps>=3){
  w.quest=2;w.finished=d.day
  reward='Ваш спутник · '+pets[randomPet17()]
  draw();sound16(19)
 }
 pop6('Почтальон Рин',`<div class=note16><h2>Письма с заставы</h2><p>${reward||'Разбойники перекрыли тракт. Выиграйте три сюжетных боя, чтобы почта снова дошла до деревни.'}</p><p>Награда · случайный питомец. Повтор задания доступен на следующий день.</p>
 ${!w.quest?btn15('Взять поручение','errand17(1)',true):w.quest===2?'Письма доставлены ✓':w.steps===3?btn15('Забрать награду','errand17(2)',true):btn15('К заданию · '+w.steps+'/3','modal.close();journal()',true)}</div>`)
}
function npc17(k){
 const name=k?'Рин · Письма с заставы':'Мэй · Трактир',id=k?23:14
 return `<button class="npc17 npc${k}" onclick="${k?'errand17()':'food17()'}" title="${name}" aria-label="${name}">
 <canvas width=320 height=320 data-villager="${id}"></canvas><span aria-hidden="true">${k?'!':'♨'}</span></button>`
}
let idleTimer17
function idle17(){
 clearInterval(idleTimer17)
 const c=$('waiting17'),i=g.hero
 if(!c)return
 const frames=i>=38?[16,16,16,16,12,12,12,12,12,13,13,13,12,12,12,16,16,16,16,16]:[12,12,12,12,12,12,12,12,13,13,13,13,13,12,12,12,12,12,12,12]
 let t=0
 function step(){
  if(!c.isConnected)return clearInterval(idleTimer17)
  if(document.hidden||busy)return
  body10(c,i,frames[t])
  document.querySelectorAll('canvas[data-villager]').forEach((el,j)=>body10(el,+el.dataset.villager,(t+8*j)%20<4?13:12))
  c.parentElement.classList.toggle('bored17',t>=9&&t<=12)
  t=(t+1)%frames.length
 }
 step();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)idleTimer17=setInterval(step,210)
}
const portraits17=new Map()
function standing17(i){
 if(portraits17.has(i))return portraits17.get(i)
 const c=document.createElement('canvas');c.width=c.height=384
 body10(c,i,12)
 if(!c.dataset.pose)return
 const pixels=c.getContext('2d').getImageData(0,0,384,384).data
 let x=384,y=384,u=0,v=0
 for(let p=3;p<pixels.length;p+=4)if(pixels[p]>40){
  const col=(p>>2)%384,row=Math.floor(p/1536)
  x=Math.min(x,col);y=Math.min(y,row);u=Math.max(u,col);v=Math.max(v,row)
 }
 if(x>u)return
 const s=document.createElement('canvas');s.width=u-x+3;s.height=v-y+3
 s.getContext('2d').drawImage(c,1-x,1-y);portraits17.set(i,s);return s
}
function renderTown17(hero,n,ch,sites,dock){
 syncCycle16();const s=state16,v=s.village,k=s.chain,w=world17,d=daily17()
 const compass='<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="22" fill="#39252b" stroke="#ffd98a" stroke-width="3"/><path fill="#ffd98a" d="M26 0L29 23L52 26L29 29L26 52L23 29L0 26L23 23Z"/><path fill="#f05335" stroke="#ffda84" d="M40 10L31 31L21 21Z"/><path fill="#fff1be" d="M12 42L31 31L21 21Z"/><circle cx="26" cy="26" r="3" fill="#552a22"/></svg>'
 const menu=[['Дворец · '+g.floor+'/101','tower15()'],['События','events16()'],['Крылья','wings16()'],['Хроника','collection16()'],['Дары','gifts17()'],['Онлайн','network16()'],['Режим боя','panel(0)'],['Спарринг','panel(10)'],['Журнал','history6()'],['Атлас','gallery08()'],['Правила','panel(6)']]
 const task=(label,name,desc,fn)=>`<button onclick="${fn}"><small>${label}</small><b>${name}</b><span>${desc}　➜</span></button>`
 $('town').innerHTML=`<div class=town17 style="${townArt16(v)}"><div class="sky17"><button class=face17 title="${villageNames16[v]||'Дом'} · ${blessing17(v)}" onclick="panel(1)">${sprite(g.hero)}<span>${heroes[g.hero]} · Ур. ${g.lv}<progress max="100" value="${g.xp}"></progress>${hero.max} HP · ⚡ <span id=energy17>${w.energy}</span>/120${s.title>=0?'<small>'+titles16[s.title]+'</small>':''}</span></button>
 <div class=dock17>${dock.map(([name,fn],i)=>`<button aria-label="${name}" title="${name}" onclick="${fn}">${townIcon17(i)}</button>`).join('')}</div>
 <button class=map17 title="Карта мира" aria-label="Карта мира" onclick="villages15()">${compass}</button></div>
 <button class=more17 title="Меню деревни" aria-label="Меню деревни" onclick="this.nextElementSibling.classList.toggle('open17')">☰</button><div class=quick17>${menu.map(([name,fn],j)=>`<button ${j===4?'id=gifts17':''} onclick="${fn}">${name}</button>`).join('')}</div>

 ${sites16(sites).map(([name,fn,x,y])=>`<button class=place17 title="${name}" aria-label="${name}" style="left:${x}%;top:${y}%" onclick="${fn}">${name==='Задания'?scrollIcon17():townIcon17({'Арена PvP':5,'Лавка':7,'Синтез':4,'Гильдия':6}[name])}</button>`).join('')}
 ${npc17(0)}${npc17(1)}
 <button class=traveler17 aria-label="${heroes[g.hero]}" onclick="panel(1)"><canvas id=waiting17 width=384 height=384></canvas></button>

 <aside class=tasks17><button class=fold17 title="Задания" aria-label="Задания" onclick="switchTasks17()">${scrollIcon17()}<span>Задания</span></button>
 ${task('Сюжет · '+journey13.cleared+'/125',ch.title,ch.rooms[n%5],'journal()')}
 ${task('Почта · Рин','Письма с заставы',w.quest===2&&w.finished===d.day?'Доставлено ✓':w.quest===1?'Победы '+w.steps+'/3':'Взять задание','errand17()')}
 ${task('Цепочка недели',quests16[k]||'Выполнено ✓',k<4?s.tasks[k]+' / '+goals16[k]:'К событиям',k<2?'journal()':'events16()')}
 ${task('Трактир · Мэй','Пополнить энергию','Еда и отдых','food17()')}</aside></div>`
 document.querySelector('.fold17').setAttribute('aria-expanded',String(getComputedStyle(document.querySelector('.tasks17 button:last-child')).display!=='none'))
 document.body.style.setProperty('--scene17','url('+townUrls16[Math.max(0,v)]+')')
 idle17()
}
