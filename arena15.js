// Local arena. Player snapshots contain only bounded numeric values.
function rival15(k){
 const i=ids13[((Math.floor(g.rating/25)+hub15.seed*5+k*11)%ids13.length+ids13.length)%ids13.length]
 return {i,l:Math.max(1,g.lv+k-1),kind:'bot',tier:k}
}
function arena15(page=0){
 const h=hub15
 const stats=pane15(scene15(6,413,291,98,65,'badge15')+'<h2>Рейтинг · '+g.rating+'</h2>'+sprite(g.hero)+'<h3>'+heroes[g.hero]+' · Ур. '+g.lv+'</h3><p>Победы · '+h.wins+'<br>Поражения · '+h.loss+'<br>Очки арены · '+h.points+'</p>'+btn15('Обновить соперников','hub15.seed++;persist();arena15()'))
 let body=groups15(stats+pane15('<h2>Рейтинговые соперники · боты</h2><div class="rivals15">'+[0,1,2].map(k=>{
  const d=rival15(k),x=opponent15(d)
  return `<div><b>${['Ученик','Воин','Мастер'][k]}</b>${sprite(d.i)}<h3>${heroes[d.i]}</h3><p>Ур. ${d.l} · ${x.max} HP</p>${familiar(x.pet)}<p>${pets[x.pet]}</p>${btn15('Вызвать','fight15(2,rival15('+k+'))',true)}</div>`
 }).join('')+'</div><p>Победа даёт +25 рейтинга и 1–3 очка арены. Поражение отнимает 10 рейтинга.</p>'))
 if(page===1)body=pane15(`<h2>Дуэль по коду</h2><p>Отправь код своего отряда другу. Вставь его код, чтобы сразиться с сохранённой копией отряда без наград и рейтинга. Соперником управляет игра.</p>
 <label>Мой отряд · ${heroes[g.hero]}<textarea readonly onclick="this.select()">${encode15()}</textarea></label>
 <label>Отряд соперника<textarea maxlength="2500" id="code15"></textarea></label>${btn15('Начать дуэль','import15()',true)}`)
 if(page===2)body=groups15(stats+pane15('<h2>Награды арены</h2>'+btn15('5 очков → 3 осколка','exchange15(false)',true,h.points<5)))
 if(page===3)body=pane15('<h2>Последние бои</h2>'+(h.log.map(l=>'<p>'+l+'</p>').join('')||'Пока нет боёв.'))
 pop6('Арена PvP',portal15(['Арена','Дуэль PvP','Лавка','Журнал'].map((s,j)=>[s,'arena15('+j+')',j===page]),body))
}
function encode15(){
 const x=fighter(g.hero,g.lv)
 return 'PN3-'+btoa(JSON.stringify([x.i,x.l,x.pet,x.el,x.skills,x.ranks,x.training13,keys14.map(k=>x[k])]))
}
function decode15(code){
 if(!code.startsWith('PN3-')||code.length>2500)throw Error()
 const [i,l,pet,el,skills,ranks,train,stats]=JSON.parse(atob(code.slice(4)))
 const num=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max
 const list=(v,len,max)=>Array.isArray(v)&&v.length===len&&v.every(n=>num(n,0,max))
 if(!num(i,0,61)||!num(l,1,10000)||!num(pet,3,44)||!num(el,0,4)||!list(ranks,tech.length,5)||!list(train,3,5)||!Array.isArray(skills)||skills.length>6||!list(skills,skills.length,tech.length-1)||new Set(skills).size!==skills.length)throw Error()
 if(!Array.isArray(stats)||stats.length!==13||stats.some((n,k)=>!Number.isFinite(n)||n<([0,1,3,4].includes(k)?1:0)||n>1e8))throw Error()
 return {kind:'player',i,l,pet,el,skills,ranks,train,stats}
}
function import15(){
 let d
 try{d=decode15($('code15').value.trim())}catch{return $('notice').textContent='Проверь код отряда AshMoon 1.5.'}
 fight15(3,d)
}
function opponent15(d){
 const x=fighter(d.i,d.l,true)
 if(d.kind==='player'){
  keys14.forEach((k,j)=>x[k]=d.stats[j])
  Object.assign(x,{el:d.el,pet:d.pet,skills:d.skills,ranks:d.ranks,training13:d.train})
 }else{
  const raid=d.kind==='raid',k=raid?1.6+hub15.raids*.08:.9+d.tier*.25
  x.max=Math.round(x.max*k);x.atk=Math.round(x.atk*(raid?1.3:k));x.shield=raid?Math.floor(x.max*.25):0
 }
 x.hp=x.max;x.mp=x.cap;x.minAtk=Math.floor(x.atk*.9);x.maxAtk=Math.ceil(x.atk*1.1);x.interval=Math.round(100000/x.spd)
 return x
}
function settle15(win){
 const h=hub15,d=duel15
 if(d?.kind==='raid'){
  if(win){h.raids++;h.tokens+=5;h.contribution+=50;duel15=raid15()}
  return win?'<p>Босс гильдии · +5 жетонов, +50 вклада</p>':''
 }
 g.rating+=win?25:-10
 h.log.unshift(heroes[b.i]+' · '+(win?'Победа +25':'Поражение −10'));h.log=h.log.slice(0,15)
 if(win){h.wins++;h.points+=1+(d?.tier||0)}else h.loss++
 return win?'<p>Очки арены +'+(1+(d?.tier||0))+'</p>':''
}
function exchange15(guild){
 const key=guild?'tokens':'points'
 if(busy||hub15[key]<5)return
 hub15[key]-=5;g.dust+=3;draw();if(guild)guild15(2);else arena15(2)
 $('notice').textContent='Получено 3 осколка'
}
const guildNames15=['','Лунный лист','Стальные крылья','Звёздный ветер']
function raid15(){
 return {kind:'raid',i:38+(hub15.raids+3*hub15.clan)%12+(hub15.raids>=3?12:0),l:g.lv+2+hub15.raids}
}
function guild15(page=0){
 const h=hub15,l=1+Math.floor(h.contribution/300)
 const left=pane15(scene15(9,302,466,196,208,'badge15')+'<h2>'+guildNames15[h.clan]+'</h2><p>Уровень · '+l+'<br>Вклад · '+h.contribution+'<br>Жетоны · '+h.tokens+'</p><progress max="300" value="'+h.contribution%300+'"></progress><p>Каждые 300 вклада открывают место для союзника. Взнос даёт 100 вклада и 1 жетон.</p>'+btn15('Взнос · 100 ◉','donate15()',true,g.gold<100))
 const boss=raid15().i
 const team=[g.hero,...ids13.filter(i=>i!==g.hero).slice(3*h.clan,3*h.clan+Math.min(9,l+2))]
 let body=pane15('<h2>Выбери гильдию</h2><p>Гильдия живёт в этом сохранении. Союзники — персонажи игры.</p><div class="rivals15">'+guildNames15.slice(1).map((name,j)=>'<div>'+sprite(38+j*4)+btn15(name,'hub15.clan='+(j+1)+';persist();guild15()',true)+'</div>').join('')+'</div>')
 if(h.clan){
  let right='<h2>Отряд гильдии</h2>'+team.map((i,j)=>`<div class="member15">${sprite(i)}<b>${heroes[i]}</b><span>${j?'Союзник':'Глава'}</span><span>Ур. ${j?l:g.lv}</span></div>`).join('')
  if(page===1)right=`<h2>Босс · ${heroes[boss]}</h2>${sprite(boss)}<p>Рейд ${h.raids+1} · ур. ${g.lv+2+h.raids}</p><p>За победу получишь 5 жетонов и 50 вклада. Босс начинает со щитом в 25% здоровья.</p>${btn15('Начать рейд',"fight15(2,raid15())",true)}`
  if(page===2)right='<h2>Лавка гильдии</h2>'+btn15('5 жетонов → 3 осколка','exchange15(true)',true,h.tokens<5)
  body=groups15(left+pane15(right))
 }
 pop6('Гильдия',portal15(h.clan?['Состав','Босс гильдии','Лавка'].map((s,j)=>[s,'guild15('+j+')',j===page]):[],body))
}
function donate15(){
 if(busy||!hub15.clan||g.gold<100)return
 g.gold-=100;hub15.contribution+=100;hub15.tokens++;draw();guild15()
}
