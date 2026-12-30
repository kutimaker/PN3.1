const invasions16=['Пепельные лисы','Легион тумана','Песчаные цепи','Море клинков','Суд теней','Шторм на перевале','Караван призраков','Падение звезды','Зеркала луны','Алый прилив','Буря гримуаров','Нашествие кукол','Чернильный дождь','Затмение','Девятый вал','Разлом времени']
const day16=()=>Math.floor(Date.now()/86400000),week16=()=>Math.floor((day16()+3)/7)
function syncCycle16(){
 const s=state16,w=week16(),season=Math.floor(w/4)
 if(s.season!==season){s.season=season;s.pass=0;s.paid=0}
 if(s.week!==w){s.week=w;s.weekWins=0;s.chain=0;s.tasks=[0,0,0,0];s.cycles++}
}
function xp16(n){g.xp+=n;while(g.xp>=100){g.xp-=100;g.lv++}}
function gainPass16(points){
 const s=state16
 s.pass=Math.min(5000,s.pass+points)
 let msg=''
 while(s.paid<Math.floor(s.pass/100)){
  const n=++s.paid;g.gold+=60;g.dust+=2
  if(!(n%5))s.coins++
  if(n%10===0){
   const id=base16(g.hero),look=(s.season+n/10-1)%16
   const owned=s.styles[id]??=[]
   if(!owned.includes(look))owned.push(look)
   s.looks[id]=look
   addSkin16(id,n===50?5:4)
   msg+=' · сезонный облик '+heroes[id]+' «'+invasions16[look]+'»'
  }
  msg+=' · пропуск '+n+' (+60 ◉, +2 ✦'+(n%5?'':', +1 ✧')+')'
 }
 return msg
}
const quests16=['Выиграйте 3 боя','Завершите 2 сюжетные миссии','Победите босса или стража','Пройдите испытание или вторжение'],goals16=[3,2,1,1]
function reward16(e,n){
 syncCycle16()
 const s=state16,d=duel15,story=g.mode===0,palace=g.mode===1,raid=d?.kind==='raid'
 const first=story?!beaten14(n):palace?!journey13.summit:false
 let coins=0,feathers=0,txt=''
 if(palace&&first)coins=e.boss?3:e.elite?2:1
 if(story&&e.boss)coins=n%25===24?2:1
 if(raid)coins=4
 if(d?.event&&!s.claimed[d.key]){
  coins=d.coins;s.claimed[d.key]=1;s.events++
  if(d.event===5)s.invasion=(s.invasion||0)+1
 }
 if(story||palace||raid||d?.event){
  if(e.boss||raid||d?.event||roll(first?28:9))feathers=1
 }
 if(e.boss||raid||[1,2,5,6].includes(d?.event))s.boss++
 s.coins+=coins;s.feathers+=feathers;s.wins++;s.weekWins++
 s.records[base16(g.hero)]=true
 const k=s.chain
 if(k<4&&[true,story,e.boss||raid||d?.event,!!d?.event][k]&&++s.tasks[k]>=goals16[k]){
  s.chain++;s.quests++;xp16(45);g.gold+=125;s.coins++;txt+='<p>Задание выполнено · '+quests16[k]+' · +45 опыта, +125 ◉, +1 ✧</p>'
 }
 const pass=gainPass16((first?48:22)+(e.boss||raid||d?.event?50:0)+(s.chain>k?140:0))
 if(coins||feathers)txt+='<div class="windfall16">'+(coins?'✧ Монеты призыва +'+coins:'')+(feathers?'　🪶 Перья +'+feathers:'')+'</div>'
 return txt+(pass?'<p>'+pass.slice(3)+'</p>':'')
}
function rollSummon16(random=Math.random){
 const s=state16,z=random()*100
 let r=[34,60,80,93,99,100].findIndex(t=>z<t)
 if(s.legend>=29)r=5
 else if(s.pity>=9)r=Math.max(4,r)
 s.pity=r>=4?0:s.pity+1;s.legend=r===5?0:s.legend+1;s.rolls++
 const t=random(),id=base16(g.hero)
 let name,art,kind
 if(t<.5){
  const copy=addSkin16(id,r)
  name=copy?'Фрагменты · '+heroes[id]+' ×'+3**r:'Облик · '+heroes[id];art=id;kind=0
 }else if(t<.7){
  const amount=1+r;g.gem+=amount;name='Самоцвет ×'+amount;kind=1;art=2
 }else if(t<.9){
  const amount=1+r;vault.tokens[2]+=amount;name='Пыль камней ×'+amount;kind=2;art=4
 }else{
  const o=item(Math.floor(random()*8),r,0,9);o.locked=true;g.bag.unshift(o)
  name=types[o.t]+' · Печать созвездий';art=o.t;kind=3
 }
 const result={num:s.rolls,r,name,art,kind}
 s.history.unshift(result);s.history.length=Math.min(s.history.length,100);return result
}
function spin16(n){
 if(busy||![1,10].includes(n)||state16.coins<n)return
 state16.coins-=n
 const batch=Array.from({length:n},()=>rollSummon16())
 sound16(batch.some(x=>x.r>=4)?19:18);draw();summon16(n)
}
function summon16(n=0){
 const s=state16
 const card=o=>`<div class="reward16" style="--rar:${colors[o.r]}"><strong>№${o.num} · ${skinColors16[o.r]}</strong>${o.kind===0?sprite(o.art):o.kind===3?art14({skin:9,t:o.art}):product13(o.art)}<b>${o.name}</b></div>`
 pop6('Звёздный призыв',portal15([['Алтарь','summon16()',n!==-1],['История','summon16(-1)',n===-1],['Облики','wardrobe16()'],['События','events16()']],n===-1?
 '<div class="rewards16">'+(s.history.map(card).join('')||'Пока нет призывов')+'</div>':
 `<div class="sky16"><div class="orbit16">${sprite(g.hero)}</div><div><h2>Печать созвездий</h2><p>${heroes[g.hero]} · ${s.coins} ✧</p><b>До золотой или выше ≤ ${10-s.pity} · до оранжевой ≤ ${30-s.legend}</b><div class=barrow>${[1,10].map(q=>btn15('Призыв ×'+q+' · '+q+' ✧','spin16('+q+')',true,s.coins<q)).join('')}</div></div></div>
 <div class="rewards16">${n?s.history.slice(0,n).map(card).join(''):types.map((v,t)=>`<div class="reward16" style="--rar:#ffcf70">${art14({skin:9,t})}${v}</div>`).join('')}</div>
 <div class="note16">${skinColors16.map((v,j)=>`<strong style="color:${colors[j]}">${v} ${[34,26,20,13,6,1][j]}%</strong>`).join(' · ')}<p>Облик выбранного героя 50% · самоцветы 20% · материалы 20% · часть комплекта 10% (8 равновероятных слотов). Цвет награды и тип выбираются отдельно. Дубликат даёт фрагменты на одну копию своего цвета.</p>Один призыв стоит одну игровую монету ✧. Счётчики сбрасываются при выпадении соответствующего цвета или выше. В десятке счёт идёт по одному призыву. История хранит 100 последних наград.</div>`))
}
function schedule16(){
 const d=day16(),w=week16(),k=w%16
 return [
 ['Мировой босс дня',3,1.45,d%12+38,'day'+d],
 ['Мировой босс недели',6,2.2,50+w%12,'week'+w],
 ['Испытание стихий',1,1.12,d%10,'trial'+d],
 ['Подземелье · '+series[d%9],2,1.36,ids13.find(i=>legends[i][9]===d%9)??0,'cave'+d],
 ['Вторжение · '+invasions16[k],3,1.55+k/28,ids13[(k*7)%ids13.length],'raid'+w],
 ['Редкая охота · '+heroes[38+w%12],2,1.8,38+w%12,'hunt'+d]
 ].map(([name,coins,factor,i,key],idx)=>({kind:'event',name,coins,factor,i,key,event:idx+1,l:g.lv+Math.floor(idx/2)}))
}
function launch16(k){
 const d=schedule16()[k]
 if(busy||!d||state16.claimed[d.key])return
 fight15(2,d)
}
function events16(page=0){
 syncCycle16()
 const s=state16
 const cards=schedule16().map((d,j)=>`<section class="event16">${sprite(d.i)}<div><b>${d.name}</b><p>${heroes[d.i]} · ур. ${d.l} · +${d.coins} ✧</p>${btn15(s.claimed[d.key]?'Пройдено':'В бой','launch16('+j+')',true,!!s.claimed[d.key])}</div></section>`).join('')
 const tasks=quests16.map((q,j)=>`<p>${j<s.chain?'✓':j===s.chain?'◆':'◇'} ${q} · ${s.tasks[j]}/${goals16[j]}</p>`).join('')
 const pass=Array.from({length:50},(_,i)=>`<div class="pass16 ${i<s.paid?'done16':''}"><b>${i+1} ${i<s.paid?'✓':''}</b><br>60 ◉ · 2 ✦${(i+1)%5?'':' · 1 ✧'}${(i+1)%10?'':'<br>Облик ✦'}</div>`).join('')
 pop6('Сезон · '+invasions16[week16()%16],portal15([['События','events16()',!page],['Пропуск','events16(1)',page===1],['Коллекции','collection16()'],['Онлайн','network16()']],`<div class=note16><h3>Бесплатный пропуск · ${s.paid}/50</h3><progress max="5000" value="${s.pass}"></progress> ${s.pass} / 5000 · до конца ${28-(day16()+3)%28} дн.<p>Награды выдаются сразу. Победа +22, первое прохождение +48, босс дополнительно +50.</p></div>${page?'<div class=passgrid16>'+pass+'</div>':'<div class=note16><b>Цепочка недели · по 45 опыта, 125 ◉, 1 ✧ и 140 очков</b>'+tasks+'</div><p>Мировой босс недели и вторжение меняются в понедельник. Остальные события — в 00:00 UTC.</p><div class=eventgrid16>'+cards+'</div>'}`))
}
const titles16='Искра|Странник|Следопыт|Дозорный|Хранитель|Несломленный|Ученик|Паломник|Посланник|Проводник|Легенда стран|Восходящий|Часовой|Лунный рыцарь|Покоритель|Истребитель|Защитник|Гроза титанов|Собиратель|Кузнец|Архивариус|Созвездие|Заклинатель|Призыватель|Астролог|Хранитель крыльев|Небесный|Наставник|Мастер печатей|Герой гильдии|Ветеран|Победитель вторжения|Владыка сезона'.split('|')
const faces16=[0,2,4,6,8,10,38,44,41,49]
function achievements16(){
 const s=state16,items=[...g.equip,...g.bag].filter(Boolean)
 return [['Победы',g.wins,[1,10,25,50,100,200]],['Сюжет',journey13.cleared,[5,25,50,100,125]],['Лас Ночес',journey13.summit?101:g.floor-1,[5,25,50,101]],['Боссы',s.boss,[1,10,25]],['Разные вещи',new Set(items.map(o=>o.t+8*o.skin)).size,[8,16,32,64]],['Призывы',s.rolls,[1,10,30]],['Крылья',s.wings.filter(n=>n>=0).length,[1,9]],['Герои с победой',Object.keys(s.records).length,[3,9]],['Рейды',hub15.raids,[1]],['Побочные задания',s.quests,[4]],['Вторжения',s.invasion||0,[1]],['Пропуск',s.paid,[50]]].flatMap(([label,n,limits])=>limits.map(goal=>({label,n,goal})))
}
function collect16(i){
 const a=achievements16()[i],s=state16
 if(busy||!a)return
 if(!s.badges.includes(i)){
  if(a.n<a.goal)return
  s.badges.push(i);g.dust+=3;xp16(20);sound16(23)
 }
 s.title=i;draw();collection16()
}
function portrait16(i){if(i>=0&&i<Math.min(10,state16.badges.length)){state16.face=i;draw();collection16()}}
function collection16(){
 const s=state16
 pop6('Хроника · '+s.badges.length+'/33',portal15([['Достижения','collection16()',true],['Снаряжение','catalog14()'],['Сезон','events16()']],`<p>Каждое достижение даёт титул, 3 ✦ и 20 опыта. Первые десять открывают портреты.</p><div class=faces16>${faces16.map((id,i)=>btn15(sprite(id),'portrait16('+i+')',s.face===i,i>=s.badges.length)).join('')}</div><div class=eventgrid16>${achievements16().map(({label,n,goal},i)=>`<div class=note16><h3>${titles16[i]}</h3>${label} · ${Math.min(n,goal)}/${goal}<progress max="${goal}" value="${n}"></progress>${btn15(s.badges.includes(i)?s.title===i?'Выбран':'Надеть':'Получить','collect16('+i+')',n>=goal,n<goal&&!s.badges.includes(i))}</div>`).join('')}</div>`))
}
