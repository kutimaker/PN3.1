function spare18(i){return Math.max(0,(world17.skins[i]||0)-Number(g.hero===i))}
function mixPanel17(){
 const r=mixTier17,rate=ratesSkin16[r],list=pools17[r].filter(i=>world17.skins[i]>0).sort((a,b)=>spare18(b)-spare18(a))
 const card=(i,active)=>`<button class="stamp17 ${active?'picked17':''}" onclick="selectMix17(${i})" ${!mixable17(i)||!rate?'disabled':''}>${sprite(i)}${heroes[i]}<small>×${world17.skins[i]}${g.hero===i?' · надет':''}</small></button>`
 const tabs=pools17.map((ids,j)=>{
  const count=ids.filter(mixable17).length,owned=ids.reduce((s,i)=>s+(world17.skins[i]||0),0)
  return `<button style="--rank:${colors[j]}" aria-pressed="${r===j}" onclick="changeMix17(${j})">${skinColors16[j]}<small>${owned} шт. · ${j<5?count+' доступно':'макс.'}</small></button>`
 }).join('')
 return `<div class="note16 inv18" style="--rank:${colors[r]}"><h3>Инвентарь обликов</h3><div class="tabs18">${tabs}</div>
 <p>${rate?'Для синтеза выберите три разных облика одного ранга. При неудаче останется первый. Последняя копия надетого облика защищена.':'Оранжевый ранг — высший. Эти облики нельзя потратить на синтез.'}</p>
 <div class="grid17">${list.map(i=>card(i,mixIds17.includes(i))).join('')||'<p>Обликов этого ранга пока нет.</p>'}</div>
 ${rate?`<div class="slots17">${[0,1,2].map(k=>mixIds17[k]!=null?card(mixIds17[k],true):'<span>'+(k+1)+'</span>').join('')}<b style="color:${colors[r+1]}">→ ${skinColors16[r+1]} · ${rate}%</b></div>`:''}
 <div class="barrow">${rate?btn15('Синтезировать','mergeSkin17()',true,mixIds17.length!==3):''}${btn15('Серый из копии · '+vault.tokens[0],'copy17()',false,!vault.tokens[0])}${btn15('Все герои','panel(1)')}</div></div>`
}
function changeMix17(r){mixTier17=r;mixIds17=[];wardrobe16();document.querySelector('.inv18').scrollIntoView({block:'nearest'})}
function report18(ok,i){
 const r=tier17[i]
 pop6(ok?'Успешный синтез':'Синтез не удался',`<div class="report18" style="--rank:${colors[r]}"><p>${ok?'Получен новый облик':'Сохранён облик из первого слота. Два остальных израсходованы.'}</p>${sprite(i)}<h2>${heroes[i]}</h2><strong>${skinColors16[r]} ранг</strong><p>В инвентаре · ${world17.skins[i]}</p></div><div class=barrow>${btn15('К синтезу','changeMix17('+mixTier17+')')}${btn15('Показать в инвентаре','changeMix17('+r+')',true)}${btn15('Надеть','pick('+i+');goHome()',false,g.hero===i)}</div>`)
}
function eclipse18(t){
 const o=item(t,5,0,10)
 o.star17=t===0;o.locked=true;g.bag.unshift(o);return o
}
function fullSet18(num){
 for(let t=7;t>=0;t--)eclipse18(t)
 return {num,name:'Затмение · комплект 8/8',r:5,index:0,art:0,kind:3,set18:true}
}
function choice17(o){
 return `<div class=note16><h2>Призыв №${o.num} · выберите награду</h2>
 <p>Весь легендарный комплект «Затмение» или один оранжевый облик. Клинок даёт +110 пробития, +22% критического урона и усиливает ультимейт на 15%. Ультимейт возвращает 18 чакры.</p>
 <button class="hot eclipse18" onclick="pickPrize17(${o.num},-1)"><b>Забрать «Затмение» · 8 из 8</b><span>${types.map((s,t)=>`<span>${art14({skin:10,t})}${s}</span>`).join('')}</span></button>
 <h3>Или выберите облик</h3><div class=grid17>${pools17[5].map(i=>btn15(sprite(i)+heroes[i],'pickPrize17('+o.num+','+i+')',true)).join('')}</div></div>`
}
