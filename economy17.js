// Exploration energy is independent of chakra spent within combat.
const playGifts17=[[10,10,1],[30,20,2],[60,30,3],[120,45,5],[240,60,8]]
const snacks17=[['Рисовый шарик',10,45],['Рамэн',25,100],['Пирог с бобами',40,150]]
const arenaPrices17=[5,12,30,65]
function place17(){return 1+Array.from({length:99},(_,i)=>875+i*11).filter(score=>score>g.rating).length}
function bounty17(rank){
 const k=rank===1?6:rank<=3?5:rank<=10?4:rank<=25?3:rank<=50?2:1
 return {xp:k*20,gold:k*75,tokens:k*2,season:k}
}
function clock17(now=Date.now()){
 const w=world17,day=Math.floor(now/86400000)
 if(w.energy>=120)w.refill=now
 else if(now>=w.refill+600000){
  const n=Math.floor((now-w.refill)/600000)
  w.energy=Math.min(120,w.energy+5*n);w.refill=w.energy===120?now:w.refill+n*600000
 }
 if(!w.daily||day>w.daily.day){
  const prior=w.daily
  if(prior?.fights)w.journal.push({day:prior.day,place:place17()})
  w.daily={day,fights:0,cheap:0,premium:0,food:0,time:0,claimed:[]}
 }
 return w.daily
}
function daily17(){return clock17()}
function arenaMode17(){return g.mode===2&&!duel15?.event&&duel15?.kind!=='raid'}
function cost17(){return arenaMode17()||g.mode===3?0:g.mode===1?8:g.mode===2?10:encounter14().boss?10:5}
function admit17(){
 const d=daily17()
 if(arenaMode17()){
  if(d.fights>=10){halt();arena15();return false}
  d.fights++;persist()
 }else if(cost17()>world17.energy){
  halt();food17('Для боя нужно '+cost17()+' энергии. При поражении она сохраняется.');return false
 }
 return true
}
function debit17(){
 clock17();world17.energy=Math.max(0,world17.energy-cost17())
}
function victory17(e,n){
 let note=''
 if(arenaMode17()){state16.coins++;note+='<p>Победа на арене · +1 ✧</p>'}
 if(duel15?.event===5||duel15?.event===2){
  const id=randomSkin17(duel15.event===2?3:2)
  giveSkin17(id);note+='<p>Облик события · '+heroes[id]+'</p>'
 }
 if(state16.chain===4&&world17.chainPet!==state16.week){
  world17.chainPet=state16.week;note+='<p>Цепочка недели · '+pets[randomPet17()]+'</p>'
 }
 if(world17.quest===1&&g.mode===0)world17.steps=Math.min(3,world17.steps+1)
 return note+(cost17()?'<small>Энергия −'+cost17()+' · осталось '+world17.energy+'</small>':'')
}
function food17(info=''){
 const w=world17,d=daily17(),left=Math.max(0,Math.ceil((w.refill+600000-Date.now())/60000))
 pop6('Трактир · Мэй',`<div class="note16"><h2>⚡ ${w.energy} / 120</h2><p>${info||'За 10 минут возвращается 5 энергии, даже вне игры. Еда и награды могут превысить предел.'}</p>
 <p>${w.energy>=120?'Запас полон':'Следующее пополнение через '+left+' мин.'} · ${g.gold} ◉ · ${g.gem} ◆</p>
 <p>Комната 5 · босс 10 · Дворец 8 · события и рейд 10. Списание только за победу. Арена и тренировочные дуэли бесплатны.</p>
 <div class=barrow>${btn15('+20 за 60 ◉ · '+d.cheap+'/3','refuel17(0)',false,d.cheap>=3||g.gold<60)}${btn15('+50 за 5 ◆ · '+d.premium+'/300','refuel17(1)',true,d.premium>=300||g.gem<5)}</div>
 <h3>Свежие блюда · осталось ${5-d.food} на сегодня</h3>${snacks17.map(([name,v,c],k)=>`<div class=line17><b>${name} · +${v} ⚡</b>${btn15('Купить · '+c+' ◉','snack17('+k+',false)',false,g.gold<c||d.food>=5)}${btn15('Съесть ×'+w.food[k],'snack17('+k+',true)',true,!w.food[k])}</div>`).join('')}</div>`)
}
function refuel17(k){
 const d=daily17()
 if(busy)return
 if(k===0&&d.cheap<3&&g.gold>=60){d.cheap++;g.gold-=60;world17.energy+=20}
 else if(k===1&&d.premium<300&&g.gem>=5){d.premium+=50;g.gem-=5;world17.energy+=50}
 else return
 draw();food17('Запас пополнен')
}
function snack17(k,use){
 const d=daily17(),w=world17
 if(busy||!snacks17[k])return
 const [name,v,c]=snacks17[k]
 if(use&&w.food[k]>0){w.food[k]--;w.energy+=v}
 else if(!use&&d.food<5&&g.gold>=c){d.food++;g.gold-=c;w.food[k]++}
 else return
 draw();food17(name+(use?' · +'+v+' энергии':' · куплено'))
}
function claimTime17(i){
 const d=daily17(),p=playGifts17[i]
 if(!p||busy||d.time<p[0]*60||d.claimed.includes(i))return
 d.claimed.push(i);world17.energy+=p[1];state16.coins+=p[2];draw();gifts17()
}
function gifts17(){
 const d=daily17()
 pop6('Дары за время в игре',`<div class=note16><h2>Сегодня · <span id=elapsed17>${Math.floor(d.time/60)}</span> мин.</h2>
 <p>Учитывается время с открытой игрой в видимой вкладке. Новый день в 00:00 UTC.</p>
 ${playGifts17.map(([m,e,c],i)=>`<div class=line17>${product13(8)}<span>${m} мин. · +${e} ⚡ и ${c} ✧</span>${btn15(d.claimed.includes(i)?'Получено':'Забрать','claimTime17('+i+')',true,d.time>=m*60?d.claimed.includes(i):true).replace('<button','<button data-gift17="'+i+'"')}</div>`).join('')}</div>`)
}
function initTimers17(){
 let prev=Date.now(),stored=prev
 function tick(){
  const now=Date.now(),d=clock17(now)
  if(!document.hidden&&state16.village>=0&&now>prev)d.time+=Math.min(5,(now-Math.max(prev,d.day*86400000))/1000)
  prev=now
  if($('energy17'))$('energy17').textContent=world17.energy
  if($('elapsed17'))$('elapsed17').textContent=Math.floor(d.time/60)
  document.querySelectorAll('[data-gift17]').forEach(b=>{const k=+b.dataset.gift17;b.disabled=d.time<playGifts17[k][0]*60||d.claimed.includes(k)})
  $('gifts17')?.classList.toggle('ready17',playGifts17.some(([m],i)=>m*60<=d.time&&!d.claimed.includes(i)))
  if(!document.hidden&&now-stored>=10000){persist();stored=now}
 }
 setInterval(tick,1000)
 document.addEventListener('visibilitychange',()=>{prev=Date.now();if(document.hidden)persist()})
 window.addEventListener('pagehide',persist)
}
function arenaCard17(){
 const d=daily17(),p=place17(),r=bounty17(p),h=hub15
 return pane15(`<div class=rank17>${sprite(g.hero)}<b>№ ${p}</b></div><h2>${heroes[g.hero]} · ${g.rating}</h2>
 <p>Победы ${h.wins} · поражения ${h.loss}<br>Осталось боёв · ${10-d.fights}/10</p>
 <p>${h.points} жет. · ${world17.medals} сезон.</p>${btn15('Обновить соперников','hub15.seed++;persist();arena15()')}
 <h3>Итоги дня · топ-100</h3><p>${r.xp} опыта · ${r.gold} ◉<br>${r.tokens} жет. · ${r.season} сезон.</p>
 <small>Место среди 99 ботов. Для награды сыграйте хотя бы один бой. Итоги в 00:00 UTC.</small>
 ${world17.journal.map(o=>btn15('Забрать за место № '+o.place,'claimRank17('+o.day+')',true)).join('')}`)
}
function claimRank17(day){
 const w=world17,i=w.journal.findIndex(o=>o.day===day)
 if(busy||i<0)return
 const r=bounty17(w.journal.splice(i,1)[0].place)
 xp16(r.xp);g.gold+=r.gold;hub15.points+=r.tokens;w.medals+=r.season;draw();arena15()
 $('notice').textContent='Начислено · '+r.xp+' опыта, '+r.gold+' ◉, '+r.tokens+' жетонов и '+r.season+' сезонных'
}
let storeSlot17=0,storeSet17=0
function arenaStore17(){
 const select=(arr,id,fn)=>'<select aria-label="'+id+'" onchange="'+fn+';arena15(2)">'+arr.map((v,i)=>'<option value="'+i+'" '+(i===(id==='Слот'?storeSlot17:storeSet17)?'selected':'')+'>'+v+'</option>').join('')+'</select>'
 return pane15('<h2>Снаряжение арены</h2><div class=flex17>'+select(types,'Слот','storeSlot17=+this.value')+select(collections14.slice(0,9).map(o=>o[0]),'Сет','storeSet17=+this.value')+'</div>'+arenaPrices17.map((price,i)=>`<div class=line17>${art14({t:storeSlot17,skin:storeSet17})}<b>${skinColors16[i+2]} · ${rare[i+2]} · ур. ${levels14[i+2]}</b>${btn15(price+' жет.','arenaBuy17('+i+',false)',false,hub15.points<price)}${btn15(Math.ceil(price/3)+' сезон.','arenaBuy17('+i+',true)',true,world17.medals<Math.ceil(price/3))}</div>`).join('')+btn15('Открыть сумку','switchDesk(false)'))
}
function arenaBuy17(i,season){
 const price=arenaPrices17[i]
 if(busy||!price||!types[storeSlot17]||storeSet17<0||storeSet17>=9)return
 if(season&&world17.medals>=Math.ceil(price/3))world17.medals-=Math.ceil(price/3)
 else if(!season&&hub15.points>=price)hub15.points-=price
 else return
 const o=item(storeSlot17,i+2,0,storeSet17);g.bag.unshift(o);sel=o.id;draw();arena15(2);$('notice').textContent='В сумке · '+label(o)
}
