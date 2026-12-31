const date27=t=>new Date(t).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})
async function request27(path,body){
 const r=await fetch(path,{cache:'no-store',headers:{...window.gameHeaders25(),...(body?{'Content-Type':'application/json'}:{})},...(body?{method:'POST',body:JSON.stringify(body)}:{})})
 const data=await r.json()
 if(!r.ok)throw Error(data.error||'Нет связи')
 return data
}
function describe27(d){
 if(d.kind==='resource')return ['Монеты','Камни ✦','Кристаллы ◆','Монеты призыва','Перья','Мастерство','Шёлк','Духи спутника','Пыль камней','Жетоны облика','Метки Дворца','Жетоны гильдии','Очки арены','Уровни героя','Энергия','Сезонные жетоны','Знаки мастера'][d.i]+' ×'+d.n
 if(d.kind==='gear')return collections14[d.i][0]+' · '+(types[d.slot]||'Весь комплект')+' · '+rare[d.grade]+' +'+d.plus+' ×'+d.n
 if(d.kind==='pet')return 'Питомец · '+pets[d.i]+' ×'+d.n
 if(d.kind==='skin')return 'Облик · '+heroes[d.i]+' ×'+d.n
 if(d.kind==='win')return 'Победа на арене · 1 ✧ и '+d.n+' жет.'+(d.stars?' · Рубеж сезона +'+d.stars+' ✧':'')
 if(d.kind==='day')return 'Арена · место №'+d.place+' · '+d.n*20+' опыта, '+d.n*75+' ◉, '+d.n*2+' жет., '+d.n+' сезон.'
}
function mailbox27(){
 if(busy||state16.village<0||testing16)return
 const entries=window.inbox27||[]
 pop6('Почта · Награды',`<div class="qa16"><p>После получения игра загрузит обновлённое сохранение.</p>${btn15("Забрать всё","collect27(\u0027all\u0027)",true,!entries.length)}${entries.map(({id,gift,created})=>`<div class="entry27"><span class=empty27>✦</span><div><strong>${describe27(gift)}</strong><small>${date27(created)}</small></div><button class=hot onclick="collect27('${id}')">Забрать</button></div>`).join('')||'<p>Новых наград пока нет.</p>'}</div>`)
}
const ladder27={page:null,q:'',filter:0,view:0,seed:0}
function board27(){
 if(testing16||busy)return
 clearTimeout(netTimer16);netView16=0;ladder27.view=0;ladder27.page=null;ladder27.q='';ladder27.filter=0
 pop6('Арена','<div id="net16">Загрузка рейтинга…</div>');net16()
}
function page27(page,filter=ladder27.filter,q=ladder27.q){
 Object.assign(ladder27,{page,filter,q,view:1});net16()
}
function ranking27(result,action){
 const {players,p,rank,league}=result,r=ladder27
 const rows=players.filter(u=>(!r.filter||!u.npc)&&(!r.q||[u.name,heroes[u.hero],String(u.rank)].some(v=>v.toLowerCase().includes(r.q.toLowerCase()))))
 const count=8,last=Math.max(0,Math.ceil(rows.length/count)-1)
 const near=r.page===null, page=near?Math.floor((rank-1)/count):Math.min(last,Math.max(0,r.page))
 const start=near?Math.max(0,Math.min(rows.length-count,rank-5)):page*count
 const reward=bounty17(rank)
 const list=rows.slice(start,start+count).map(u=>{
  const me=u.id===p.id
  const label=me?'Вы':u.npc?'НПС':u.online?'На арене':'Защита'
  return `<div class="entry27 rankrow27 ${me?'mine27':''}"><strong class="pos27 medal27-${u.rank}">№${u.rank}</strong>${sprite(u.hero)}
  <div><strong>${u.npc?heroes[u.hero]:u.name}</strong><small class="${u.online?'active27':''}">${label} · ${u.npc?u.name:heroes[u.hero]}</small></div>
  ${me?'<b>Вы</b>':!u.free?'<small>В бою</small>':u.online?action('Вызвать','invite',{id:u.id},!league.fights):action('В бой','solo',{id:u.id,rank:u.rank},!league.fights)}</div>`
 }).join('')
 return `<div class="ladder27">
 <div class="lead27">${sprite(p.hero)}<div><h2>${p.name} · №${rank} из ${players.length}</h2><p>Осталось боёв ${league.fights}/10 · Побед ${p.wins}</p></div>${btn15('Моё место','page27(null,0,\u0027\u0027)')}</div>
 <p>Победи соперника выше, чтобы поменяться местами. Игрока на арене можно вызвать на дуэль. В защите за него играет компьютер.</p>
 <div class="find27"><input id=lookup27 maxlength=24 placeholder="Имя, герой или место" aria-label="Найти соперника" onkeydown="if(event.key==='Enter')page27(0,ladder27.filter,this.value.trim())"><button onclick="page27(0,ladder27.filter,$('lookup27').value.trim())">Найти</button><button onclick="page27(0,${1-r.filter})">${r.filter?'Показать всех':'Без НПС'}</button></div>
 <div>${list||'<p>Соперников не найдено</p>'}</div><div class="pages27">${btn15(near?'Лидеры':'Назад','page27('+(near?0:page-1)+')',false,!near&&!page)}<span>${near?'Рядом со мной':(page+1)+' / '+(last+1)}</span>${btn15(near?'Все места':'Далее','page27('+(near?page:page+1)+')',false,!near&&page===last)}</div>
 <details id=awards27><summary>Награда за место №${rank} · ${reward.gold} ◉</summary><p>${reward.xp} опыта · ${reward.tokens} жет. · ${reward.season} сезон. Сыграй бой за день и зайди на арену после 00:00 UTC. Награда придёт в почту. Сезон длится 4 недели.</p></details>
 <div class=barrow>${btn15('Тренировка','arena15(4)')}${btn15('Лавка','arena15(2)')}${btn15('Пригласить друзей','inviteFriends24()',true)}${p.auto?btn15('Выбрать имя','network16()'):''}</div></div>`
}

function tabs29(){
 return [['Соперники','board27()',ladder27.view===0],['Рейтинг','page27(null,0,\u0027\u0027)',ladder27.view===1],['Награды','show29(2)',ladder27.view===2],['Лавка','arena15(2)'],['Сеть','network16(1)']]
}
function show29(view){
 ladder27.view=view
 if(view===0)ladder27.seed++
 $('modal').scrollTop=0
 net16()
}
function daily29(place){
 const d=bounty17(place)
 return `<span>${d.xp} опыта</span><span>${d.gold} ◉</span><span>${d.tokens} жет.</span><span>${d.season} сезон.</span>`
}
function arena29(result,action){
 if(ladder27.view===1)return ranking27(result,action)
 const {rank,p,league}=result,remaining=league.fights
 const hero=`<aside class="paper15 me29"><h3>Моё место</h3><strong class=place29>№${rank}</strong>${sprite(g.hero)}<h3>${p.name}</h3><p>${skinName181(g.hero)} · Ур. ${g.lv}</p><p>Победы · ${p.wins}<br>Осталось боёв · ${remaining}/10</p>${btn15('Обновить соперников','show29(0)',true)}</aside>`
 const pay=`<button class=pay29 onclick="show29(2)"><b>Итоги дня · №${rank}</b><span>${daily29(rank)}</span><strong>›</strong></button>`
 if(ladder27.view===2){
  const stages=[[1,'1'],[2,'2–3'],[4,'4–10'],[11,'11–25'],[26,'26–50'],[51,'51 и ниже']]
  return `<div class="paper15 prizes29"><h2>Награды за место</h2><p>Сыграйте хотя бы один рейтинговый бой за день. Итоги в 00:00 UTC. После подведения итогов зайдите на арену за письмом.</p>
   <div class=matrix29><b>Место</b><b>Опыт</b><b>Монеты</b><b>Жетоны</b><b>Сезон.</b>
   ${stages.map(([n,label],i)=>{
    const d=bounty17(n),mine=rank>=n&&rank<(stages[i+1]?.[0]||Infinity)
    return [label,d.xp,d.gold,d.tokens,d.season].map(x=>`<span class="${mine?'mine29':''}">${x}</span>`).join('')
   }).join('')}</div>
   <h3>Место №${rank} · ${remaining<10?'Вы участвуете в итогах дня':'Нужен один бой'}</h3>
   <p>Победа приносит 1 ✧. За подъём в рейтинге даётся 3 жетона, за победу без смены места — 1.</p>
   <h3>Рубежи сезона · ${p.podium29||0}/5</h3><div class=milestones29>${[50,25,10,3,1].map((limit,i)=>`<span class="${i<(p.podium29||0)?'mine29':''}">Топ-${limit}<br>${i<(p.podium29||0)?'✓':'+1 ✧'}</span>`).join('')}</div>
   <p>Победите на указанном месте или выше. За один бой можно пройти сразу несколько рубежей. За каждый рубеж награда выдаётся один раз за сезон.</p>
   <div class=barrow>${btn15('Соперники','board27()')}${btn15('Почта наград','mailbox27()',true)}</div></div>`
 }
 const cards=(result.cards29||[]).map(u=>{
  const name=u.npc?heroes[u.hero]:u.name
  const kind=u.npc?'НПС':u.online?'Игрок в сети':'Игрок · защита'
  return `<article class="rankrow27 rival29"><strong class=place29>№${u.rank}</strong><small>${kind}</small>
    ${sprite(u.hero)}<h3>${name}</h3><p>${u.npc?'':heroes[u.hero]+' · '}Ур. ${u.level}${u.plus?' · +'+u.plus:''}</p>
    <b>${u.hp} HP</b><div class=pet29>${u.pet>=3?familiar(u.pet):'—'}</div><small>${pets[u.pet]||'Без спутника'}</small>
    ${u.online?action('Вызвать','invite',{id:u.id},!remaining):action('В бой','solo',{id:u.id,rank:u.rank},!remaining)}</article>`
 }).join('')
 return `<div class="arena29">${hero}<section class="paper15 pick29"><h2>Соперники</h2>
 <div class=choices29>${cards||'Все соперники заняты'}</div>
 <p>${remaining?'Победите соперника выше и займите его место.':'Бои на сегодня закончились. Новые попытки в 00:00 UTC.'}</p>${pay}</section></div>
 <div class=links29>${btn15('Тренировка','arena15(4)')}${btn15('Пригласить друзей','inviteFriends24()')}${p.auto?btn15('Выбрать имя','network16()'):btn15('Гильдия','network16(1)')}</div>`
}
