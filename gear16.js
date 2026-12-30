const ratesGear16=[100,100,80,60,60,100],ratesSkin16=[100,90,80,60,60]
function rates16(){return 'До синего — 100%, далее 80%, 60%, 60%. При неудаче остаётся только первая вещь. Заточка легендарной — 100%.'}
function fuse(){
 if(busy||!forge||mix.length!==3||new Set(mix).size!==3)return
 const v=mix.map(getItem),o=v[0]
 if(v.some(x=>!canFuse(x)||!g.bag.includes(x)||x.r!==o.r))return
 const ok=roll(ratesGear16[o.r]),res=ok?fusion141(v,++g.serial):o
 g.bag=g.bag.filter(x=>!mix.includes(x.id));g.bag.unshift(res);sel=res.id;mix=[];filter=grade14=-1;view14=0;draw()
 sound16(ok?3:4);notify((ok?'Создано · ':'Неудача. Сохранено · ')+label(res))
}
function cascade16(random=Math.random){
 const keep=[],pools=rare.map(()=>[]),counts=rare.map(()=>0),failed=rare.map(()=>0)
 let serial=g.serial
 const sort=o=>{if(!canFuse(o)||g.equip.some(x=>x?.id===o.id))keep.push(o);else pools[o.r].push(o)}
 g.bag.forEach(sort)
 pools.forEach((p,r)=>{
  p.sort((a,b)=>a.n-b.n||a.id-b.id)
  for(let k=0;k<p.length;k+=3){
   const row=p.slice(k,k+3)
   if(row.length!==3){keep.push(...row);break}
   counts[r]++
   if(random()*100<ratesGear16[r])sort(fusion141(row,++serial))
   else {failed[r]++;keep.push(row[0])}
  }
 })
 return {bag:keep,serial,counts,failed}
}
function preview141(){
 if(busy||!desk||!forge)return
 const plan=cascade16(()=>0),key=JSON.stringify([g.serial,g.bag,g.equip])
 if(plan.serial===g.serial)return notify('Нужно три свободные вещи одного грейда')
 pop6('Каскадный синтез','<p>'+rates16()+'</p><p>Все незапертые вещи в сумке, в том числе за фильтром. Первой идёт меньшая заточка. Успешный результат участвует дальше до получения защиты. Первый предмет неудачной тройки откладывается.</p><h3>Максимум попыток</h3>'+plan.counts.map((n,i)=>n?`<p style="color:${colors[i]}">${rare[i]} × ${3*n} → ${i===5?'+1':rare[i+1]} · ${ratesGear16[i]}%</p>`:'').join('')+'<div class=barrow><button onclick="modal.close()">Отмена</button><button id=confirm141 class=hot>Объединить</button></div>')
 $('confirm141').onclick=()=>{
  if(busy||!forge||!desk||!$('modal').open)return
  if(key!==JSON.stringify([g.serial,g.bag,g.equip]))return preview141()
  const p=cascade16(),fail=p.failed.reduce((a,b)=>a+b,0),ok=p.serial-g.serial
  g.serial=p.serial;g.bag=p.bag;mix=[];sel=p.bag.at(-1)?.id;filter=grade14=-1;view14=0
  $('modal').close();draw();notify('Успешно · '+ok+'　Неудач · '+fail);sound16(ok?3:4)
 }
}
function drop16(e,n,z=Math.random()){
 const palace=g.mode===1,story=g.mode===0,raid=duel15?.kind==='raid',event=duel15?.event
 const p=story?(n+1)/125:palace?g.floor/101:raid?Math.min(1,(hub15.raids+1)/12):event?Math.min(.95,g.lv/50):Math.min(.6,g.rating/3500)
 const boss=raid||event||e.boss,elite=e.elite||boss
 const chance=boss?.68:e.elite?.46:story&&beaten14(n)||palace&&journey13.summit?.13:.24
 if(z>=chance)return -1
 const cap=p<.10?0:p<.25?1:p<.48?2:p<.73?3:p<.85||!elite?4:5
 const q=z/chance
 return Math.max(0,cap-(q<(cap===5?.09:.29)?0:q<.65?1:2))
}
// Every complete set is evaluated with its real 1/4/8 thresholds. For an
// unfinished wardrobe compare each four-piece core with the best fillers.
function autoGear14(){
 if(busy)return
 const items=[...g.equip,...g.bag].filter(available14)
 const weights=[1,1,1,1,.55,.7,.8,.9,.8,.65,.85,.7,.9]
 const preferences=[[1,7,8],[3,6,5],[3,8,11],[2,0,10],[0,4,12]][native[g.hero]]
 for(const j of preferences)weights[j]*=1.5
 const score=v=>v.reduce((a,x,j)=>a+x/scales14[j]*weights[j],0)
 const value=new Map(items.map(o=>[o,score(parts14(o))]))
 function best(t,skin){return items.filter(o=>o.t===t&&(skin===undefined||o.skin===skin)).sort((a,b)=>value.get(b)-value.get(a))[0]}
 const all=types.map((_,t)=>best(t)||null),original=g.equip
 let winner,top=-Infinity
 try{
  const builds=collections14.map((_,skin)=>types.map((_,t)=>best(t,skin)))
  const full=builds.filter(v=>v.every(Boolean))
  const options=full.length?full:[all,original]
  if(!full.length)for(const set of builds)for(let mask=1;mask<256;mask++){
   if(mask.toString(2).split('1').length!==5||set.some((o,t)=>(mask>>t&1)&&!o))continue
   options.push(all.map((o,t)=>mask>>t&1?set[t]:o))
  }
  for(const opts of options){
   g.equip=opts
   const n=score(stats14(fighter(g.hero,g.lv)))
   if(n>top){top=n;winner=opts}
  }
 }finally{g.equip=original}
 const pool=[...original,...g.bag].filter(Boolean)
 g.equip=winner;g.bag=pool.filter(o=>!winner.includes(o));sel=winner.find(Boolean)?.id;mix=[];draw()
 const s=sets15().sort((a,b)=>b.count-a.count)[0]
 notify(heroes[g.hero]+' · '+s.name+' '+s.count+'/8');sound16(3)
}
const skinColors16=['Серый','Зелёный','Синий','Фиолетовый','Золотой','Оранжевый']
function stock16(i=g.hero){return state16.skins[base16(i)]??=Array(6).fill(0)}
function skinRank16(i){return Math.max(0,stock16(i).findLastIndex(n=>n>0))}
function addSkin16(i,r){
 const k=base16(i),v=stock16(k)
 if(v[r]){state16.shards[k]=(state16.shards[k]||0)+3**r;return true}
 v[r]++;return false
}
function skinCraft16(r){
 const id=base16(g.hero),v=stock16(),cost=3**r
 if(busy||!Number.isInteger(r)||r<0||r>5||(state16.shards[id]||0)<cost)return
 state16.shards[id]-=cost;v[r]++;draw();wardrobe16('Собрана копия · '+skinColors16[r])
}
function mergeSkin16(r){
 const v=stock16()
 if(busy||!Number.isInteger(r)||r<0||r>=5||v[r]<3)return
 const ok=roll(ratesSkin16[r]);v[r]-=ok?3:2
 if(ok)v[r+1]++
 sound16(ok?3:4);draw();wardrobe16(ok?'Получен облик · '+skinColors16[r+1]:'Неудача. Первая копия сохранена.')
}
function useCopy16(){
 if(!busy&&vault.tokens[0]>0){vault.tokens[0]--;stock16()[0]++;draw();wardrobe16('Серая копия получена')}
}
function awaken16(){
 const k=base16(g.hero),n=rank16(k)
 if(busy||n>=3||g.lv<(n+1)*3||dojo.insight<10*(n+1)||g.dust<8*(n+1))return
 dojo.insight-=10*(n+1);g.dust-=8*(n+1);state16.aw[k]=n+1
 if(n===2&&higher16.includes(k)){
  if(k>=38){
   if(!g.awake15[k-38]){g.awake15[k-38]=true;ids13.push(k+12)}
   g.hero=k+12
  }else state16.asc[k]=true
 }
 sound16(5);draw();wardrobe16('Пробуждение · ранг '+(n+1))
}
function wearLook16(id){
 const k=base16(g.hero)
 if(busy||id!==-1&&!state16.styles[k]?.includes(id))return
 state16.looks[k]=id;draw();wardrobe16()
}
function seasonal16(k){
 const owned=state16.styles[k]
 if(!owned?.length)return ''
 return '<h3>Сезонные облики</h3><div class="barrow" style="flex-wrap:wrap">'+[-1,...owned].map(id=>btn15(invasions16[id]||'Основной','wearLook16('+id+')',state16.looks[k]===id)).join('')+'</div>'
}
function wardrobe16(msg=''){
 const k=base16(g.hero),n=rank16(k),v=stock16(),s=state16.shards[k]||0,r=skinRank16(k)
 const form=k>=38?mages15[k-38][9]:forms16[higher16.indexOf(k)]
 pop6('Облики и пробуждение',`<div class="profile"><div class="look16" style="--glow:${colors[r]}">${sprite(g.hero)}</div><div><h2>${heroes[g.hero]} · ${n}/3</h2><b>${msg||'Здоровье +'+(r*3.5)+'% · атака +'+(r*2.2).toFixed(1)+'%'}</b><p>${form?'Высшая форма · '+form:'Мастерство героя'} ${n===3?'✦':''}</p></div></div>
 ${seasonal16(k)}<p>Каждый ранг усиливает техники на 4,5%. I · атака +3%. II · здоровье +6%. III · вампиризм +3%. ${form&&k<38?'Высшая форма даёт +5% скорости и +35 пробития.':''}</p>
 <p>Мастерство ${dojo.insight} · Камни ${g.dust} · Фрагменты ${s}</p>
 <div class=barrow>${btn15(n===3?'Пробуждён':'Ранг '+(n+1)+' · ур. '+(n+1)*3+' · '+10*(n+1)+' мастерства и '+8*(n+1)+' ✦','awaken16()',true,n===3||g.lv<(n+1)*3||dojo.insight<10*(n+1)||g.dust<8*(n+1))}${btn15('Призыв','summon16()')}</div>
 <p>Три копии одного цвета дают одну следующего. При неудаче вы теряете две копии. Сильнейший облик действует автоматически.</p>
 ${v.map((q,j)=>`<div class=skinrow16><b style="color:${colors[j]}">${skinColors16[j]} ×${q}</b>${btn15('Собрать · '+3**j,'skinCraft16('+j+')',false,s<3**j)}${j<5?btn15('3 → 1 · '+ratesSkin16[j]+'%','mergeSkin16('+j+')',true,q<3):'Максимум'}</div>`).join('')}
 <div class=barrow>${btn15('Серая копия из запаса · '+vault.tokens[0],'useCopy16()',false,!vault.tokens[0])}${btn15('Герои','panel(1)')}</div>`)
}
