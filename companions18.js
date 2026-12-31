function limitRecovery18(x,y,hp,shield,time){
 if(x.hp>hp)x.hp=hp+Math.ceil((x.hp-hp)*.76)
 if(x.shield>shield)x.shield=shield+Math.ceil((x.shield-shield)*.76)
 if(y.time>time)y.time=time+(y.time-time)*.78
}
// Each original species keeps its training and permanent enhancement on re-acquisition.
const petRanks18=[
 [3,4,5,6,17,22,27],
 [8,14,15,18,19,21,25],
 [10,13,20,28,29,30,36],
 [7,11,24,32,33,34,38],
 [9,12,26,31,35,37,42],
 [16,23,39,40,41,43,44]
]
const petTier18=Object.fromEntries(petRanks18.flatMap((v,r)=>v.map(i=>[i,r])))
const petPrices18=[5,12,28,65,155,370],petOdds18=[42,28,17,9,3,1]
let petView18=0,petGrade18=0,petChosen18=[]
function petPower18(i,lv,spec){
 const raw=spec?roster12[i].dmg*(1+.1*(lv-1)):26+2*lv
 return Math.round(raw*(1+(petTier18[i]||0)*.06))
}
function petSpare18(i){return Math.max(0,(world17.pets[i]||0)-(g.pet===i?1:0))}
function petPage18(view,rank=petGrade18){
 if(busy||!petRanks18[rank])return
 petView18=view;petGrade18=rank;petChosen18=[]
 panel(9);$('modal').scrollTop=0
}
function petSummon18(random){
 let chance=random()*100
 const r=petOdds18.findIndex(weight=>(chance-=weight)<0)
 return givePet17(sample17(petRanks18[r],random))
}
function purchasePet17(i){
 if(busy||g.pet>=0||![3,4,5].includes(i)||g.gold<120||Object.values(world17.pets).some(Boolean))return
 g.gold-=120;givePet17(i);draw();petPage18(0)
}
function petShop18(i){
 const r=petTier18[i],price=petPrices18[r]
 if(busy||!Number.isInteger(i)||!price||vault.tokens[1]<price)return
 vault.tokens[1]-=price;givePet17(i);draw()
 petReport18(i,'Обмен завершён','Потрачено духов · '+price)
}
function choosePet18(i){
 if(busy||petView18!==1||petGrade18===5||petTier18[i]!==petGrade18||!petSpare18(i))return
 const at=petChosen18.indexOf(i)
 if(at>=0)petChosen18.splice(at,1)
 else if(petChosen18.length<3)petChosen18.push(i)
 const top=$('modal').scrollTop;panel(9);$('modal').scrollTop=top
}
function fusePet18(){
 const v=petChosen18,r=petGrade18
 if(busy||petView18!==1||!ratesSkin16[r]||v.length!==3||new Set(v).size!==3||v.some(i=>petTier18[i]!==r||!petSpare18(i)))return
 const ok=roll(ratesSkin16[r]),i=ok?sample17(petRanks18[r+1]):v[0]
 for(const j of v.slice(ok?0:1))if(!--world17.pets[j])delete world17.pets[j]
 if(ok)givePet17(i)
 petChosen18=[];draw();sound16(ok?3:4)
 petReport18(i,ok?'Успешный синтез':'Синтез не удался',ok?'Получен спутник следующего ранга':'Первый питомец сохранён. Два остальных израсходованы.')
}
function petReport18(i,title,desc){
 const r=petTier18[i]
 pop6(title,`<div class="report18" style="--rank:${colors[r]}"><p>${desc}</p>${familiar(i)}<h2>${pets[i]}</h2><strong>${skinColors16[r]} ранг</strong><p>${roster12[i].skill} · в коллекции ×${world17.pets[i]}</p></div>
 <div class="barrow">${btn15('Назад','petPage18('+petView18+')')}${btn15('В коллекцию','petPage18(0)')}${btn15('Взять с собой','petView18=0;pickPet12('+i+')',true,g.pet===i)}</div>`)
}
function petList17(){
 const w=world17,ids=petRanks18.flat().filter(hasPet17),first=g.pet<0&&!Object.values(w.pets).some(Boolean)
 const mode=petView18,r=petGrade18,price=petPrices18[r],funds=vault.tokens[1]
 const top=`<div class="note16 kennel18"><div class="between"><h3>Спутники · ${ids.length} / 42</h3><b>Духи · ${funds}</b></div>
 <div class="barrow">${['Коллекция','Синтез','Лавка духов'].map((s,k)=>btn15(s,'petPage18('+k+')',k===mode)).join('')}</div>`
 const card=i=>{
  const tier=petTier18[i],held=i===g.pet,n=w.pets[i]||0,active=mode===1?petChosen18.includes(i):held
  const sub=mode===2?price+' духов':(n?'×'+n:'Тест')+(held?' · с вами':'')
  const fn=['pickPet12','choosePet18','petShop18'][mode]
  const disabled=mode===2?funds<price:mode===1&&(!petSpare18(i)||r===5)
  return `<button style="--rank:${colors[tier]}" class="petCard18 ${active?'chosen18':''}" title="${roster12[i].skill}" onclick="${fn}(${i})" ${disabled?'disabled':''}>${familiar(i)}<b>${pets[i]}</b><small>${skinColors16[tier]} · ${sub}</small>${mode===2?'<small>'+roster12[i].skill+'</small>':''}</button>`
 }
 if(!mode)return top+`${first?'<p>Выберите первого спутника за 120 монет. В кошельке '+g.gold+' ◉.</p><div class=flex17>'+[3,4,5].map(j=>btn15(familiar(j)+pets[j]+' · 120 ◉','purchasePet17('+j+')',false,g.gold<120)).join('')+'</div>':''}
 <p>Духи дают за сюжетные победы и повторы питомцев. Каждый повтор приносит ещё одну копию и 2 духа.</p>
 <div class="grid17 pets17">${ids.map(i=>card(i)).join('')}</div>
 <div class="flex17">${btn15('Призыв','summon16()')}${btn15('Задания','events16()')}</div></div>`
 const tabs=petRanks18.map((v,j)=>`<button style="--rank:${colors[j]}" aria-pressed="${j===r}" onclick="petPage18(${mode},${j})">${skinColors16[j]}<small>${mode===2?petPrices18[j]+' духов':j===5?'Высший ранг':'Готово '+Math.min(3,v.filter(i=>petSpare18(i)).length)+'/3 · '+ratesSkin16[j]+'%'}</small></button>`).join('')
 const pool=petRanks18[r].filter(i=>mode===2||w.pets[i])
 const slots=petChosen18.map(i=>card(i)).concat(Array.from({length:3-petChosen18.length},(_,k)=>'<span>'+(k+1+petChosen18.length)+'</span>'))
 return top+`<div class="tabs18">${tabs}</div><p>${mode===2?'Выберите спутника для обмена. Духи можно получить в сюжете.':r===5?'Высший ранг. Дальнейший синтез недоступен.':'Выберите трёх разных питомцев одного ранга. Последняя копия активного спутника защищена. При неудаче останется первый.'}</p>
 <div class="grid17 pets17">${pool.map(i=>card(i)).join('')||'<p>Нет питомцев этого ранга.</p>'}</div>
 ${mode===1&&r<5?`<div class="slots17">${slots.join('')}</div>${btn15('Синтезировать → '+skinColors16[r+1]+' · '+ratesSkin16[r]+'%','fusePet18()',true,petChosen18.length!==3)}`:''}</div>`
}
