// Stable IDs preserve all old saves. Slots 12 and 13 are retired.
const pools17=[
 [14,17,19,23,28,32],
 [2,5,16,20,21,29],
 [4,6,9,18,24,37,40,42],
 [3,11,22,27,30,31,35,36,39,46,48],
 [0,1,8,10,15,26,33,34,38,41,43,44,45,47,49],
 [7,25,...Array.from({length:12},(_,i)=>50+i)]
]
const tier17=Object.fromEntries(pools17.flatMap((v,r)=>v.map(i=>[i,r])))
const world17=g.rpg17??={skins:{},pets:{},energy:120,refill:Date.now(),medals:0,food:[0,0,0],chests:0,journal:[],quest:0,steps:0}
const sample17=(arr,random=Math.random)=>arr[Math.floor(random()*arr.length)]
const randomSkin17=(r,random=Math.random)=>sample17(pools17[r],random)
const owned17=i=>ids13.includes(i)&&(testing16||world17.skins[i]>0)
const hasPet17=i=>i>=3&&!!roster12[i]&&(testing16||world17.pets[i]>0)
const skinRank16=i=>Math.max(tier17[i]||0,world17.legacy?.[i]||0)
function giveSkin17(i,num=1){
 if(!ids13.includes(i))return
 world17.skins[i]=(world17.skins[i]||0)+num
}
function givePet17(i){
 world17.pets[i]=(world17.pets[i]||0)+1
 if(world17.pets[i]>1)vault.tokens[1]+=2
 if(g.pet<0)g.pet=i
 return i
}
function randomPet17(random=Math.random){
 const all=pets.map((_,i)=>i).slice(3),left=all.filter(i=>!world17.pets[i])
 return givePet17(sample17(left.length?left:all,random))
}
function init17(){
 const w=world17,s=state16
 if(!w.migrated){
  w.migrated=true;w.legacy={}
  if(prior16&&s.village>=0){
   for(const i of ids13){
    const old=s.skins[i]||[],copies=old.reduce((a,b)=>a+b,0)
    if(copies||i===g.hero||s.aw[i]||i>=50&&g.awake15[i-50])giveSkin17(i,Math.max(1,copies))
    w.legacy[i]=Math.max(0,old.findLastIndex(v=>v>0))
    if(i<50&&s.shards[i])vault.tokens[0]+=s.shards[i]
   }
   for(let j=3;j<pets.length;j++)if(j===g.pet||vault.companions[j]>0||dojo.pets[j].some(v=>v>1))w.pets[j]=1
  }else g.pet=-1
  if(s.previous===12||s.previous===13)s.previous=0
  if(s.skins[12])vault.tokens[0]+=s.skins[12].reduce((a,b)=>a+b,0)
  s.history=s.history.filter(o=>o.kind!==0||ids13.includes(o.art))
 }
 if(!hasPet17(g.pet))g.pet=-1
 if(s.village>=0&&!owned17(g.hero))g.hero=ids13.find(owned17)??0
 if(!owned17(g.hero)&&s.village>=0)giveSkin17(g.hero)
 clock17();initTimers17()
}
function heroCards17(){
 return ids13.filter(i=>seriesFilter<0||legends[i][9]===seriesFilter).sort((a,b)=>Number(owned17(b))-Number(owned17(a))||tier17[a]-tier17[b]).map(i=>{
 const ok=owned17(i),r=tier17[i]
 return `<button style="border-color:${colors[r]}" class="${i===g.hero?'selected':''} ${ok?'':'locked17'}" ${ok?'onclick="pick('+i+')"':'disabled'}>${sprite(i)}${heroes[i]}<small style="color:${colors[r]}">${skinColors16[r]} · ${ok?'×'+(world17.skins[i]||1):'закрыт'}</small></button>`
 }).join('')
}
let mixTier17=0,mixIds17=[]
function mixable17(i){return (world17.skins[i]||0)>(g.hero===i?1:0)}
function mixPanel17(){
 const r=mixTier17,rate=ratesSkin16[r]
 const card=(i,active)=>`<button class="stamp17 ${active?'picked17':''}" onclick="selectMix17(${i})" ${!mixable17(i)?'disabled':''}>${sprite(i)}${heroes[i]}<small>×${world17.skins[i]||0}${g.hero===i?' · надет':''}</small></button>`
 return `<div class=note16><h3>Синтез обликов</h3><p>Выберите три разных облика одного цвета. При неудаче остаётся первый. Последняя копия надетого облика защищена.</p>
 <div class=flex17>${ratesSkin16.map((p,j)=>btn15(skinColors16[j]+' · '+p+'%','changeMix17('+j+')',j===r)).join('')}</div>
 <div class=grid17>${pools17[r].map(i=>card(i,mixIds17.includes(i))).join('')}</div>
 <div class=slots17>${[0,1,2].map(k=>mixIds17[k]!=null?card(mixIds17[k],true):'<span>'+(k+1)+'</span>').join('')}<b style="color:${colors[r+1]}">→ ${skinColors16[r+1]} · ${rate}%</b></div>
 <div class=barrow>${btn15('Синтезировать','mergeSkin17()',true,mixIds17.length!==3)}${btn15('Серый из копии · '+vault.tokens[0],'copy17()',false,!vault.tokens[0])}${btn15('Все герои','panel(1)')}</div></div>`
}
function changeMix17(r){mixTier17=r;mixIds17=[];wardrobe16()}
function selectMix17(i){
 if(!mixable17(i)||tier17[i]!==mixTier17)return
 const at=mixIds17.indexOf(i)
 if(at>=0)mixIds17.splice(at,1)
 else if(mixIds17.length<3)mixIds17.push(i)
 const y=$('modal').scrollTop;wardrobe16();$('modal').scrollTop=y
}
function mergeSkin17(){
 const r=mixTier17,v=mixIds17
 if(busy||!ratesSkin16[r]||v.length!==3||new Set(v).size!==3||v.some(i=>!mixable17(i)||tier17[i]!==r))return
 const ok=roll(ratesSkin16[r]),i=ok?randomSkin17(r+1):v[0]
 for(const k of v.slice(ok?0:1))world17.skins[k]--
 if(ok)giveSkin17(i)
 mixIds17=[];draw();sound16(ok?3:4);wardrobe16((ok?'Получен облик · ':'Неудача. Сохранён · ')+heroes[i])
}
function copy17(){
 if(busy||vault.tokens[0]<1)return
 vault.tokens[0]--
 const i=randomSkin17(0);giveSkin17(i);draw();wardrobe16('Синтез из копии · '+heroes[i])
}
function purchasePet17(i){
 if(busy||g.pet>=0||![3,4,5].includes(i)||g.gold<120||Object.keys(world17.pets).length)return
 g.gold-=120;givePet17(i);draw();panel(9,'С вами '+pets[i])
}
function craftPet17(){
 if(busy||vault.tokens[1]<5)return
 vault.tokens[1]-=5;const j=randomPet17()
 draw();panel(9,'Синтез · '+pets[j])
}
function petList17(){
 const first=g.pet<0&&!Object.keys(world17.pets).length
 const ids=pets.map((_,j)=>j).slice(3).filter(hasPet17)
 return `<div class=note16><h3>Спутники · ${ids.length} / 42</h3>
 ${first?'<p>Выберите первого спутника за 120 монет. Сейчас у вас '+g.gold+' ◉.</p><div class=flex17>'+[3,4,5].map(j=>btn15(familiar(j)+pets[j]+' · 120 ◉','purchasePet17('+j+')',false,g.gold<120)).join('')+'</div>':''}
 <p>Другие спутники приходят за цепочку заданий, из призыва и при синтезе пяти духов. Повтор даёт два духа.</p>
 <div class=flex17>${btn15('Синтез · '+vault.tokens[1]+'/5 духов','craftPet17()',true,vault.tokens[1]<5)}${btn15('Призыв','summon16()')}${btn15('Задания','events16()')}</div>
 <div class="grid17 pets17">${ids.map(j=>btn15(familiar(j)+pets[j],'pickPet12('+j+')',g.pet===j)).join('')}</div></div>`
}
