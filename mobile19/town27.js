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
 if(d.kind==='win')return 'Победа на арене · 1 ✧ и '+d.n+' жет.'
 if(d.kind==='day')return 'Арена · место №'+d.place+' · '+d.n*20+' опыта, '+d.n*75+' ◉, '+d.n*2+' жет., '+d.n+' сезон.'
}
function mailbox27(){
 if(busy||state16.village<0||testing16)return
 const entries=window.inbox27||[]
 pop6('Почта · Награды',`<div class="qa16"><p>После получения игра загрузит обновлённое сохранение.</p>${btn15("Забрать всё","collect27(\u0027all\u0027)",true,!entries.length)}${entries.map(({id,gift,created})=>`<div class="entry27"><span class=empty27>✦</span><div><strong>${describe27(gift)}</strong><small>${date27(created)}</small></div><button class=hot onclick="collect27('${id}')">Забрать</button></div>`).join('')||'<p>Новых наград пока нет.</p>'}</div>`)
}
const ladder27={page:null,q:'',filter:0}
function board27(){
 if(testing16||busy)return
 clearTimeout(netTimer16);netView16=0;ladder27.page=null;ladder27.q='';ladder27.filter=0
 pop6('Арена','<div id="net16">Загрузка рейтинга…</div>');net16()
}
function page27(page,filter=ladder27.filter,q=ladder27.q){
 Object.assign(ladder27,{page,filter,q});net16()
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
 <div class="lead27">${sprite(p.hero)}<div><h2>${p.name} · №${rank} из ${players.length}</h2><p>Осталось боёв ${league.fights}/10 · Побед ${p.wins}</p></div>${btn15('Моё место','board27()')}</div>
 <p>Победи соперника выше, чтобы поменяться местами. Игрока на арене можно вызвать на дуэль. В защите за него играет компьютер.</p>
 <div class="find27"><input id=lookup27 maxlength=24 placeholder="Имя, герой или место" aria-label="Найти соперника" onkeydown="if(event.key==='Enter')page27(0,ladder27.filter,this.value.trim())"><button onclick="page27(0,ladder27.filter,$('lookup27').value.trim())">Найти</button><button onclick="page27(0,${1-r.filter})">${r.filter?'Показать всех':'Без НПС'}</button></div>
 <div>${list||'<p>Соперников не найдено</p>'}</div><div class="pages27">${btn15(near?'Лидеры':'Назад','page27('+(near?0:page-1)+')',false,!near&&!page)}<span>${near?'Рядом со мной':(page+1)+' / '+(last+1)}</span>${btn15(near?'Все места':'Далее','page27('+(near?page:page+1)+')',false,!near&&page===last)}</div>
 <details id=awards27><summary>Награда за место №${rank} · ${reward.gold} ◉</summary><p>${reward.xp} опыта · ${reward.tokens} жет. · ${reward.season} сезон. Сыграй бой за день и зайди на арену после 00:00 UTC. Награда придёт в почту. Сезон длится 4 недели.</p></details>
 <div class=barrow>${btn15('Тренировка','arena15(4)')}${btn15('Лавка','arena15(2)')}${btn15('Пригласить друзей','inviteFriends24()',true)}${p.auto?btn15('Выбрать имя','network16()'):''}</div></div>`
}
