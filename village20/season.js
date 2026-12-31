// Period IDs match the existing UTC calendar and Monday rollover.
const orders20=[
 [
  ['visit','Заступите на дежурство',1,'Какаши',50,10,0],
  ['story','Выиграйте сюжетные бои',2,'Сюжет',80,0,1],
  ['energy','Потратьте энергию в боях',15,'Сюжет',90,10,0],
  ['tower','Победите во Дворце',1,'Дворец',90,0,1],
  ['arena','Завершите поединок на арене',1,'Арена',100,10,0],
  ['meal','Съешьте блюдо в трактире',1,'Трактир',70,0,0],
  ['wish','Сделайте звёздный призыв',1,'Призыв',80,0,0],
  ['elite','Победите элиту или босса',1,'Сюжет',110,0,1],
  ['wins','Победите в любых боях',5,'Сюжет',130,15,0],
  ['gift','Получите подарок за онлайн',1,'Дары',120,0,1]
 ],[
  ['visit','Отметьтесь у Какаши в разные дни',4,'Какаши',400,40,2],
  ['story','Выиграйте сюжетные бои',18,'Сюжет',450,30,2],
  ['tower','Одержите победы во Дворце',8,'Дворец',500,0,3],
  ['arenaWin','Победите на арене',8,'Арена',500,40,2],
  ['wish','Сделайте звёздные призывы',10,'Призыв',400,20,2],
  ['boss','Победите боссов',4,'Дворец',500,0,3],
  ['event','Выиграйте бои событий',4,'События',520,30,2],
  ['energy','Потратьте энергию в боях',180,'Сюжет',600,50,2],
  ['post','Доставьте письма Нобары',3,'Почта',500,20,3],
  ['daily','Заберите дневные награды',25,'Задания',650,50,4]
 ]
]
function seasonState20(){
 const data=g.patrol20??={periods:[]}
 const stamps=[day16(),week16()]
 for(let k=0;k<2;k++){
  const p=data.periods[k]
  if(!p||p.id<stamps[k])data.periods[k]={id:stamps[k],progress:{},claimed:[]}
 }
 return data.periods
}
function record20(key,n=1){
 if(!Number.isFinite(n)||n<1||state16.village<0)return
 for(const p of seasonState20())p.progress[key]=(p.progress[key]||0)+n
}
function seasonVictory20(e){
 if(g.mode===3)return
 record20('wins');record20('energy',cost17())
 if(g.mode===0)record20('story')
 if(g.mode===1)record20('tower')
 if(arenaMode17())record20('arenaWin')
 if(duel15?.event)record20('event')
 const boss=e.boss||duel15?.kind==='raid'||[1,2,5,6].includes(duel15?.event)
 if(boss)record20('boss')
 if(boss||e.elite)record20('elite')
}
function ready20(k){
 const p=seasonState20()[k]
 return orders20[k].filter(([key,,goal])=>!p.claimed.includes(key)&&p.progress[key]>=goal)
}
function seasonTask20(task){
 const [a,b]=seasonState20(),n=ready20(0).length+ready20(1).length
 return task('Сезон · Какаши',n?'Забрать награды · '+n:'Дозор пяти стран','День '+a.claimed.length+'/10 · Неделя '+b.claimed.length+'/10','season20()')
}
function npc17(k){
 const id=[14,23,3][k],name=heroes[id]+' · '+['Трактир','Письма с заставы','Сезонные награды'][k]
 const n=ready20(0).length+ready20(1).length
 const badge=k===2?'<span class="seal20 '+(n?'lit20':'')+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10v11h18V10M2 6h20v5H2z" fill="#b2422e"/><path d="M11 6h2v15h-2zM12 6C0 5 9-4 12 6c3-10 12-1 0 0" fill="#ffdf83"/></svg><b>'+(n?'Награды · '+n:'Какаши')+'</b></span>':'<span>'+(k?'!':'♨')+'</span>'
 return `<button class="npc17 npc${k}" onclick="visit20(${k})" title="${name}" aria-label="${name}"><canvas width=320 height=320 data-villager="${id}"></canvas>${badge}</button>`
}
function visit20(k,tab){
 approach20(k,()=>{
  if(k===0)return food17()
  if(k===1)return errand17()
  const p=seasonState20()[0]
  if(!p.progress.visit){record20('visit');persist();refreshTown20()}
  season20(tab??(ready20(0).length?0:ready20(1).length?1:0),true)
 })
}
function refreshTown20(){
 const task=document.querySelector('.tasks17 button:nth-child(4)')
 if(!task)return
 seasonTask20((label,name,desc)=>{
  for(const [i,v] of [label,name,desc].entries())task.children[i].textContent=v
 })
 const seal=document.querySelector('.seal20'),n=ready20(0).length+ready20(1).length
 if(seal){seal.classList.toggle('lit20',!!n);seal.querySelector('b').textContent=n?'Награды · '+n:'Какаши'}
}
function tickSeason20(){
 if(!g.patrol20||document.hidden)return
 const [d,w]=g.patrol20.periods
 if(day16()>d.id||week16()>w.id){
  seasonState20();refreshTown20()
  if($('modal').open&&$('patrol20'))season20(+$('patrol20').dataset.tab,false)
 }
}
function claim20(k,index,stamp){
 const root=$('patrol20')
 if(busy||!home||!$('modal').open||root?.dataset.host!=='1'||root.dataset.tab!==String(k))return
 const p=seasonState20()[k]
 if(stamp!==p.id)return season20(k,false)
 const list=ready20(k).filter(q=>index===-1||q===orders20[k][index])
 if(!list.length)return
 syncCycle16()
 let gold=0,energy=0,coins=0
 for(const [key,,,,a,b,c] of list){
  p.claimed.push(key);gold+=a;energy+=b;coins+=c
  if(!k)record20('daily')
 }
 const complete=p.claimed.length===10
 if(complete)coins+=k?8:2
 g.gold+=gold;world17.energy+=energy;state16.coins+=coins
 const points=(k?45:10)*list.length,pass=gainPass16(points)
 const reward='Получено · '+pay20(gold,energy,coins)+' · '+points+' очк. пропуска'+pass+(complete?' · Бонус за 10 заданий включён':'')
 persist();draw();sound16(19);season20(k,true,reward)
}
function pay20(gold,energy,coins){
 return [gold&&gold+' ◉',energy&&energy+' ⚡',coins&&coins+' ✧'].filter(Boolean).join('　')
}
function route20(place){
 $('modal').close()
 const routes={'Какаши':()=>visit20(2),'Сюжет':journal,'Дворец':tower15,'Арена':arena15,'Трактир':()=>visit20(0),'Призыв':summon16,'События':events16,'Почта':()=>visit20(1),'Дары':gifts17,'Задания':()=>season20()}
 routes[place]()
}
function season20(k=0,host=false,message=''){
 if(busy)return
 const periods=seasonState20(),p=periods[k],ready=ready20(k),count=p.claimed.length
 const end=(k?(p.id+1)*7-3:p.id+1)*86400000
 const date=new Date(end).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
 const line=(q,i)=>{
  const [key,title,max,place,a,b,c]=q,done=p.claimed.includes(key),v=Math.min(max,p.progress[key]||0),ok=v===max
  const action=done?'':ok?host?'claim20('+k+','+i+','+p.id+')':'visit20(2,'+k+')':"route20('"+place+"')"
  const label=done?'Получено':ok?host?'Забрать':'К Какаши':place
  return `<li class="${done?'taken20':ok?'earned20':''}"><div><strong>${title}</strong><div class=meter20><progress max="${max}" value="${v}"></progress> ${v}/${max}</div><small>${pay20(a,b,c)}</small></div><button ${done?'disabled':'onclick="'+action+'"'}>${label}${done?' ✓':ok?'':' ›'}</button></li>`
 }
 const tabs=['День','Неделя'].map((name,i)=>`<button aria-pressed="${k===i}" onclick="season20(${i},${host})">${name} · ${periods[i].claimed.length}/10${ready20(i).length?' ◆':''}</button>`).join('')
 const cta=host?`<button class="collect20" onclick="claim20(${k},-1,${p.id})" ${ready.length?'':'disabled'}>${ready.length?'Забрать всё · '+ready.length:count===10?'Всё получено':'Нет наград'}</button>`:`<button class="collect20" onclick="visit20(2,${k})">К Какаши →</button>`
 const rows=orders20[k].map((q,i)=>({q,i})).sort((a,b)=>Number(p.claimed.includes(a.q[0]))-Number(p.claimed.includes(b.q[0]))||Number(ready.includes(b.q))-Number(ready.includes(a.q)))
 pop6('Сезонные задания',`<section id=patrol20 data-tab="${k}" data-host="${+host}">
 <div class=banner20 style="--village:url('${townUrls16[state16.village]}')"><div><small>${host?'КАКАШИ · НАГРАДЫ':'СОБЫТИЕ СЕЗОНА'}</small><h2>Дозор пяти стран</h2><p>За все 10 заданий ещё ${k?8:2} ✧</p></div>${cta}</div>
 <div class=period20>${tabs}</div>
 <div class=reset20><small>Обновление · ${date}</small><button onclick="events16()">Все события ›</button></div>
 ${message?'<div role=status class=paid20>'+message+'</div>':''}
 <ol>${rows.map(({q,i})=>line(q,i)).join('')}</ol>
 <footer>Каждое задание даёт ${k?45:10} очк. пропуска. Заберите награды у Какаши до обновления. Спарринги не засчитываются.</footer></section>`)
}
