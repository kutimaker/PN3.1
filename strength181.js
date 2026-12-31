// The upgraded copy belongs to this exact costume, even when two forms share an awakening.
world17.plus181??={}
const plus181=i=>world17.plus181[i]||0
const suffix181=i=>plus181(i)?' +'+plus181(i):''
const skinName181=i=>heroes[i]+suffix181(i)
const reserve181=i=>Number(g.hero===i||plus181(i)>0)
const maxPlus181=16
const chance181=target=>target>maxPlus181||target<1?0:target<=3?100:Math.round(100-50*(target-3)/(maxPlus181-3))
const canPlus181=i=>ids13.includes(i)&&world17.skins[i]>=3&&plus181(i)<maxPlus181
const stats181=[['max','Здоровье',12],['atk','Атака',10],['def','Защита',8]]
function applyPlus181(x,level){
 if(level)for(const [key,,pct] of stats181)x[key]=Math.round(x[key]*(100+pct*level)/100)
 return x
}
function gains181(i){
 if(!plus181(i))return ''
 return '<p class="boost181">Усиление '+suffix181(i)+' · '+stats181.map(([key,name,pct])=>name+' +'+pct*plus181(i)+'%').join(' · ')+'</p>'
}
let focus181=null
function mode181(){
 return `<div class="modes181"><button aria-pressed="${focus181===null}" onclick="rankMode181()">Повысить ранг</button><button aria-pressed="${focus181!==null}" onclick="plusMode181()">Усилить на +1</button></div>`
}
function rankMode181(){
 focus181=null;changeMix17(mixTier17)
}
function plusMode181(r,i){
 if(busy)return
 if(r===undefined){
  i=[g.hero,...pools17[mixTier17],...ids13].find(canPlus181)??g.hero
  r=tier17[i]
 }
 if(!Number.isInteger(r)||!pools17[r])return
 const have=pools17[r].filter(k=>world17.skins[k]>0)
 mixIds17=[];mixTier17=r
 focus181=have.includes(i)?i:have.find(canPlus181)??have[0]??-1
 wardrobe16()
 const panel=document.querySelector('.inv18')
 panel?.scrollIntoView({block:'nearest'})
 panel?.querySelector('.picked17')?.scrollIntoView({block:'nearest'})
}
function preview181(i,level){
 const base=fighter(i,g.lv,false,0)
 const a=applyPlus181({...base},level),b=applyPlus181({...base},level+1)
 return `<div class="numbers181">${stats181.map(([key,name,pct])=>`<div><small>${name}</small><strong>${a[key]} → ${b[key]}</strong><span>+${pct*(level+1)}%</span></div>`).join('')}</div>`
}
function panel181(){
 const r=mixTier17,i=focus181
 const have=pools17[r].filter(j=>world17.skins[j]>0).sort((a,b)=>world17.skins[b]-world17.skins[a])
 const tabs=pools17.map((ids,k)=>{
  const count=ids.filter(canPlus181).length
  return `<button style="--rank:${colors[k]}" aria-pressed="${r===k}" onclick="plusMode181(${k})">${skinColors16[k]}<small>${count?'Можно усилить · '+count:'Собрано · '+ids.filter(j=>world17.skins[j]).length}</small></button>`
 }).join('')
 const cards=have.map(j=>`<button class="stamp17 ${i===j?'picked17':''}" aria-pressed="${i===j}" onclick="plusMode181(${r},${j})">${sprite(j)}${skinName181(j)}<small>×${world17.skins[j]}${g.hero===j?' · надет':''}</small></button>`).join('')
 const count=world17.skins[i]||0,n=plus181(i)
 const rate=chance181(n+1)
 const recipe=i<0?'':!rate?`<div class="recipe181 capped181">${sprite(i)}<h3>${skinName181(i)} · Максимум</h3>${gains181(i)}</div>`:`<div class="recipe181"><div class="copies181">${[0,1,2].map(k=>`<div class="${k<count?'':'missing181'}">${sprite(i)}<small>${k>=count?'Нет копии':k?'Копия':n?'Основа +'+n:'Основа'}</small></div>`).join('')}<b>→</b><div class="target181">${sprite(i)}<strong>+${n+1}</strong></div></div>
 <h3>${heroes[i]} +${n+1} · ${skinColors16[r]} ранг</h3>
 <strong class="chance181">Шанс успеха · ${rate}%</strong>
 ${preview181(i,n)}
 ${rate<100?'<p>При неудаче сохранится +'+n+'. Две копии сгорят.</p>':''}
 <button class="hot" id="upgrade181" onclick="upgrade181(${i},${n})" ${count<3?'disabled':''}>${count<3?'Собрано '+count+' из 3':'Усилить до +'+(n+1)+' · '+rate+'%'}</button></div>`
 return `<div class="note16 inv18 forge181" style="--rank:${colors[r]}"><h3>Инвентарь обликов</h3>${mode181()}<div class="tabs18">${tabs}</div>
 <p>Три одинаковых облика. До +3 успех гарантирован, затем шанс снижается до 50% на +16.</p>
 <div class="grid17">${cards||'<p>У вас нет обликов этого ранга.</p>'}</div>${recipe}
 <div class="barrow">${btn15('Призыв','summon16()')}${btn15('Все герои','panel(1)')}</div></div>`
}
function upgrade181(i,expected){
 // A stale click or double activation must never consume another pair.
 if(busy||focus181!==i||mixTier17!==tier17[i]||!canPlus181(i)||plus181(i)!==expected)return
 world17.skins[i]-=2
 const rate=chance181(expected+1)
 const ok=rate===100||Math.random()*100<rate
 if(ok)world17.plus181[i]=expected+1
 focus181=null;mixIds17=[];draw();sound16(3)
 const r=tier17[i]
 pop6(ok?'Облик усилен':'Усиление не удалось',`<div class="report18" style="--rank:${colors[r]}">${sprite(i)}<h2>${skinName181(i)}</h2><strong>${skinColors16[r]} ранг${g.hero===i?' · надет':''}</strong>${ok?preview181(i,expected):'<p>Усиление осталось на +'+expected+'. Характеристики сохранены.</p>'}<small>Шанс попытки · ${rate}%</small><p>Потрачено две копии. Осталось в инвентаре · ${world17.skins[i]}</p></div><div class="barrow">${btn15(ok||!canPlus181(i)?'К усилению':'Ещё попытка','plusMode181('+r+','+i+')',true)}${btn15('К обликам','rankMode181()')}${g.hero===i?'':btn15('Надеть','pick('+i+');goHome()')}</div>`)
}
