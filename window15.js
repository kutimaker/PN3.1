// Overlays share the existing modal, save and battle lifecycle.
const hub15=g.hub15??={marks:0,perk:0,points:0,wins:0,loss:0,seed:0,clan:0,contribution:0,tokens:0,raids:0,log:[]}
let duel15=null,shopTab15=0,chosenLand15=Math.floor(nextRoom14()/25)
const btn15=(label,fn,active=false,disabled=false)=>`<button class="${active?'hot':''}" ${disabled?'disabled':''} onclick="${fn}">${label}</button>`
const pane15=(body,cls='')=>`<div class="paper15 ${cls}">${body}</div>`
const scene15=(id,x,y,w,h,cls='')=>`<div class="scene15 ${cls}" style="aspect-ratio:${w}/${h};${crop15(id,x,y,w,h)}"></div>`
const groups15=(html,cls='')=>'<div class="cols15 '+cls+'">'+html+'</div>'
function portal15(tabs,body){
 return '<div class="portal15"><div class="tabs15">'+tabs.map(([name,fn,active])=>btn15(name,fn,active)).join('')+'</div>'+body+'</div>'
}
function city15(){
 $('town').hidden=!home||desk;$('combat').hidden=desk||home
 if(!home||desk)return
 const hero=fighter(g.hero,g.lv),n=nextRoom14(),ch=chapters13[Math.floor(n/5)]
 const sites=[['Арена PvP','arena15()',18,30],['Лавка','panel(5)',40.8,57.3],['Синтез','switchDesk(true)',51.3,46.2],['Задания','villages15()',70,43],['Гильдия','guild15()',86.7,63]]
 const dock=[['Герои','panel(1)'],['Инвентарь','switchDesk(false)'],['Навыки','panel(2)'],['Питомцы','panel(9)'],['Синтез','switchDesk(true)'],['Арена','arena15()'],['Гильдия','guild15()'],['Лавка','panel(5)']]
 $('town').innerHTML=`<div class="town15" style="${crop15(3,199,289,1978,922)}"><div class="sky15">
 <button onclick="panel(1)">${sprite(g.hero)}<span>${heroes[g.hero]} · Ур. ${g.lv}<progress max="100" value="${g.xp}"></progress>${hero.max} HP · ${hero.cap} энергии</span></button>
 ${btn15('Дворец · '+g.floor+'/101','tower15()')}${btn15('Карта мира','villages15()')}</div>
 ${sites.map(([name,fn,x,y])=>`<button class="pin15" style="left:${x}%;top:${y}%" onclick="${fn}">${name}</button>`).join('')}
 <button class="traveler15" onclick="panel(1)">${sprite(g.hero)}</button>
 </div><div class="quest15"><b>${ch.title}</b><span>${journey13.cleared}/125 · ${ch.rooms[n%5]}</span>${btn15('К заданию →','journal()',true)}</div>
 <div class="dock15">${dock.map(([label,fn],i)=>`<button onclick="${fn}">${scene15(3,694+i*174,1358,114,100)}${label}</button>`).join('')}</div>
 <div class="quick15">${btn15('Режим боя','panel(0)')}${btn15('Спарринг','panel(10)')}${btn15('Журнал','history6()')}</div>`
}
function desk15(){
 const d=$('desk'),info=d.querySelector('.info'),bag=d.lastElementChild
 d.insertAdjacentHTML('afterbegin','<div class="bar15"><h2>Мастерская</h2>'+btn15('Инвентарь','switchDesk(false)',!forge)+btn15('Синтез','switchDesk(true)',forge)+btn15('Навыки','panel(2)')+btn15('Коллекции','catalog14()')+btn15('✕','goHome()')+'</div>')
 d.insertBefore(info,bag)
 if(!forge&&getItem(sel)){
  const skin=getItem(sel).skin
  info.insertAdjacentHTML('beforeend',btn15('Собрать комплект · '+collections14[skin][0],'wearSet15('+skin+')'))
 }
 info.insertAdjacentHTML('afterbegin',scene15(4,986,699,744,216,'forge15'))
 d.querySelector('.sheet').insertAdjacentHTML('beforeend','<details class="summary15"><summary>Комплекты · '+sets15().filter(s=>s.count>=4).length+' от 4 вещей</summary>Ранг бонуса равен грейду самой слабой вещи из лучших 1, 4 или 8 частей.'+sets15().filter(s=>s.count).map(s=>setInfo15(s.skin)).join('')+'</details>')
}
function market15(t){
 const tabs=['Лавка','Оружие','Доспехи','Аксессуары'].map((s,j)=>[s,'shopTab15='+j+';panel(5)',shopTab15===j])
 let body=t
 if(shopTab15){
  const slots=[[],[0],[1,2,3,6],[4,5,7]][shopTab15]
  body=collections14.map(([name],j)=>slots.map(slot=>{
   const o=offer15(j,slot)
   return `<div class="offer15">${art14(o)}<b>${label(o)}</b><span>${rare[o.r]} · ${name}</span>${btn15('Купить · '+o.cost+' ◉','buy15('+j+','+slot+')',true,g.gold<o.cost)}</div>`
  }).join('')).join('')
 }
 return portal15(tabs,groups15(pane15(scene15(5,268,598,634,338)+'<h2>Торговая площадь</h2><p>◉ '+g.gold+' · ✦ '+g.dust+' · ◆ '+g.gem+'</p>'+btn15('Продать вещи','switchDesk(false)'))+pane15(body,'offers15 '+(shopTab15?'direct15':''))))
}
function offer15(skin,t){const r=Math.min(3,gradeCap14(g.lv));return {t,skin,r,n:0,cost:[80,175,370,740][r]}}
function buy15(s,t){
 const o=offer15(s,t);if(busy||g.gold<o.cost)return
 g.gold-=o.cost;const v=item(t,o.r,0,s);g.bag.unshift(v);sel=v.id;draw()
 pop6('Покупка',`<div class="purchase141">${art14(v)}</div><h2>${label(v)}</h2><p>${bonus(v)}</p>${btn15('В сумку','switchDesk(false)')} ${btn15('Лавка','panel(5)')}`)
}
function skills15(x){
 const i=focusSkill,r=dojo.ranks[i],need=requirement(i),active=g.skills.includes(i)
 const tree=branches[branch].map((j,k)=>`<button class="node15 ${j===i?'selected':''}" onclick="focusSkill=${j};panel(2)">${branch===0?scene15(10,[493,663,919][k],[755,755,543][k],106,76):icon(j)}${tech[j][0]}<br>${requirement(j)?'Закрыто':dojo.ranks[j]+'/5'}</button>`).join('<b>➜</b>')
 const side=`<h2>${tech[i][0]} · ${r}/5</h2>${icon(i)}<p>${tech[i][1]}</p><p>Вес ${weight(x,i)} · Учение ✧ ${dojo.insight}</p>
 ${btn15(active?'Снять':'В бой','toggleSkill('+i+')',false,!r)} ${btn15(need?'Нужен '+need:r===5?'Максимум':(r?'Улучшить':'Изучить')+' · '+(r||1)+' ✧','study('+i+')',true,!!need||r>=5)}
 <p>Каждый ранг даёт +3 к весу. Следующая техника открывается на II ранге предыдущей.</p>${btn15('Улучшить доступные','autoStudy15()',false,!dojo.insight)}`
 const list=g.skills.map(j=>btn15(icon(j)+tech[j][0],'branch=element('+j+');focusSkill='+j+';panel(2)',i===j)).join('')
 return portal15(schools.map((s,j)=>[s,'chooseBranch('+j+')',j===branch]),groups15(pane15(`<h2>Школа · ${schools[branch]}</h2><div class="tree15">${tree}</div>
 <div class="between"><b>Стихия героя · ${schools[x.el]}</b>${btn15(branch===x.el?'Вернуть родную':'Выбрать стихию','dojo.school='+(branch===x.el?-1:branch)+';update()')}</div>
 <h3>В бою · ${g.skills.length}/6</h3><div class="load15">${list}</div>${btn15('Порядок и прогноз','pop6(\'Порядок навыков\',schoolUI(fighter(g.hero,g.lv)))')}`)+pane15(side,'skill15'),'wide15'))
}
function autoStudy15(){
 if(busy)return
 let n=0
 for(let j of branches[branch])if(!requirement(j)&&dojo.ranks[j]<5&&dojo.insight>=(dojo.ranks[j]||1)){
  dojo.insight-=dojo.ranks[j]||1;dojo.ranks[j]++;n++
 }
 update(n?'Получено рангов · '+n:'Нет доступных улучшений')
}
function villages15(k=chosenLand15){
 chosenLand15=k
 const pos=[[38.4,30.5],[17.5,64.5],[47,86.5],[78.5,35.8],[83.5,80.3]],n=k*25+Math.min(24,journey13.regions14[k]),ch=chapters13[Math.floor(n/5)]
 const pins=pos.map(([x,y],j)=>`<button class="land15 ${k===j?'hot':''}" style="left:${x}%;top:${y}%" onclick="villages15(${j})">${lands14[j]}<small>${open14(25*j)?journey13.regions14[j]+'/25':'Закрыто'}</small></button>`).join('')
 const side=`<h2>Страна ${lands14[k]}</h2>${k===2?scene15(8,1856,559,551,218):''}<h3>${ch.title}</h3><p>${ch.intro}</p><progress max="25" value="${journey13.regions14[k]}"></progress><p>Пройдено · ${journey13.regions14[k]}/25</p>${btn15(open14(n)?'К заданиям →':'Заверши предыдущую страну','openStory13('+n+')',true,!open14(n))}`
 pop6('Пять великих стран',portal15([['Карта','villages15()',true],['Задания','journal()'],['Дворец','tower15()'],['Арена','arena15()']],groups15(`<div class="world15" style="${crop15(8,278,442,1440,911)}">${pins}</div>`+pane15(side),'wide15')))
}
function tower15(page=0){
 const f=g.floor,top=journey13.summit?101:f-1
 const stats=pane15('<h2>Восхождение</h2>'+scene15(7,452,517,287,314,'towerIcon15')+'<h3>Пройдено · '+top+' / 101</h3><progress max="101" value="'+top+'"></progress><p>Метки · '+hub15.marks+'</p><b>'+['Без усиления','Атака +5%','Здоровье +8%'][hub15.perk]+'</b>')
 const boss=pane15('<h2>Этаж '+f+'</h2>'+scene15(7,1858,543,547,153)+'<h3>'+heroes[ids13[(f*7+3)%36]]+'</h3><p>Подготовка · '+preparation().total+' / '+requiredPrep(1,0,f)+'</p><p>За победу · '+(f%10===0||f===101?13:5)+' ✦ и экипировка</p>'+btn15('Войти в бой','fight15(1)',true)+' '+btn15('Подобрать отряд','changeMode(1);planTeam14(1,journey13.room,g.floor)'))
 let body=groups15(stats+`<div class="tower15" style="${crop15(7,984,426,750,953)}">${[101,80,60,50,45,40,30,1].map((v,j)=>`<span style="top:${[10,23,34,45,55,66,77,89][j]}%;${j%2?'left':'right'}:0">${top>=v?'✓ ':''}Этаж ${v}</span>`).join('')}</div>`+boss,'three15')
 if(page===1)body=groups15(stats+pane15('<h2>Лавка смотрителя</h2><p>После первой победы на этаже ты получаешь 1 метку, за стража — 3.</p>'+btn15('Обменять 3 метки на 5 осколков','mark15(0)',true,hub15.marks<3)))
 if(page===2)body=groups15(stats+pane15('<h2>Благословение башни</h2><p>Одно усиление действует только во Дворце до смены. Стоимость смены — 2 метки.</p>'+[1,2].map(v=>btn15(v===1?'Атака +5%':'Здоровье +8%','mark15('+v+')',true,hub15.perk===v||hub15.marks<2)).join(' ')))
 if(page===3)body=pane15('<h2>Правила</h2><p>Победа открывает следующий этаж. Стражи ждут каждые 10 этажей и на вершине. На поражении высота сохраняется. На 101-м можно снова сразиться за добычу.</p>')
 pop6('Дворец пустой ночи',portal15(['Подъём','Лавка','Усиления','Правила'].map((s,j)=>[s,'tower15('+j+')',j===page]),body))
}
function mark15(v){
 if(busy||hub15.marks<(v?2:3)||v&&hub15.perk===v)return
 hub15.marks-=v?2:3;if(v)hub15.perk=v;else g.dust+=5
 draw();tower15(v?2:1)
}
function fight15(mode,challenge=null){
 if(busy)return
 changeMode(mode);duel15=challenge;start()
}
