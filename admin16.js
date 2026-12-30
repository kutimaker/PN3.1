// Local test profile. Never import its progress into a regular or network account.
function switchProfile16(){
 if(busy)return
 location.hash=testing16?'main':'test'
}
window.addEventListener('hashchange',()=>{if((location.hash==='#test')!==testing16)location.reload()})
function profileButton16(){
 return btn15(testing16?'Основной профиль':'Тестовый аккаунт','switchProfile16()')
}
const grants16=[
 ['Монеты',n=>g.gold+=n],['Камни ✦',n=>g.dust+=n],['Кристаллы ◆',n=>g.gem+=n],
 ['Монеты призыва',n=>state16.coins+=n],['Перья',n=>state16.feathers+=n],['Мастерство',n=>dojo.insight+=n],
 ['Шёлк',n=>journey13.silk+=n],['Копии спутника',n=>vault.tokens[1]+=n],['Пыль камней',n=>vault.tokens[2]+=n],
 ['Фрагменты облика',n=>{const k=base16(g.hero);state16.shards[k]=(state16.shards[k]||0)+n}],
 ['Метки Дворца',n=>hub15.marks+=n],['Жетоны гильдии',n=>hub15.tokens+=n],['Очки арены',n=>hub15.points+=n],
 ['Уровни героя',n=>g.lv+=Math.min(n,100)]
]
const formQA16={set:9,slot:8,grade:5,plus:0,qty:0,res:3,amount:30,wing:0,hero:0}
function admin16(message=''){
 if(!testing16||busy||state16.village<0)return
 const d=formQA16
 const list=(key,title,arr)=>`<label>${title}<select id="qa-${key}" onchange="formQA16.${key}=Number(this.value);admin16()">${arr.map((n,i)=>`<option value="${i}" ${i===d[key]?'selected':''}>${n}</option>`).join('')}</select></label>`
 const send=(op,label)=>btn15(label,"grant16('"+op+"')",true)
 const slots=d.slot===8?types.map((_,i)=>i):[d.slot]
 const heroList=heroes.slice(0,50).map((name,i)=>i===13?null:name).filter(Boolean)
 pop6('Админ · Тестировщик',`<div class=qa16>
 <div class=between><span>Отдельное сохранение · ур. ${g.lv}</span>${profileButton16()}</div>
 <div class=qaReceipt16 role=status>${message||'Здесь можно надеть вещи любого уровня. Выдача действует только в тестовом профиле.'}</div>
 <section><h3>Экипировка</h3>
 <div class=qaFields16>${list('set','Комплект',collections14.map(c=>c[0]))}${list('slot','Предмет',[...types,'Весь комплект'])}${list('grade','Грейд',rare)}${list('plus','Заточка',Array.from({length:11},(_,k)=>'+'+k))}${list('qty','Копий',[1,2,3,4,5,6,7,8,9,10])}</div>
 <div class=qaIcons16>${slots.map(t=>`<span title="${types[t]}" style="border-color:${colors[d.grade]}">${art14({skin:d.set,t})}</span>`).join('')}</div>
 <div class=barrow>${send('gear','Выдать ×'+slots.length*(d.qty+1))}${send('wear','Выдать и надеть') }${btn15('В сумку','switchDesk(false)')}</div></section>
 <section><h3>Ресурсы</h3><div class=qaFields16>${list('res','Ресурс',grants16.map(v=>v[0]))}<label>Количество<input type=number min=1 max=${d.res===13?100:99999} id=amount16 value=${Math.min(d.amount,d.res===13?100:99999)}></label>${send('resource','Добавить')}</div></section>
 <section><h3>Облики, пробуждение и крылья</h3><div class=qaFields16>${list('hero','Герой',heroList)}${list('wing','Крылья',species16.map(v=>v[0]))}${list('grade','Цвет',skinColors16).replace('qa-grade','qa-color')}</div>
 <div class=barrow>${send('skin','Облик ×3')}${send('awake','Ранг III и выбрать')}${send('wing','Выдать крылья')}</div></section></div>`)
}
function grant16(op){
 if(!testing16||busy||state16.village<0||!document.querySelector('#modal[open] .qa16'))return
 const d=formQA16,k=d.hero>=13?d.hero+1:d.hero,r=d.grade,s=state16
 let text=''
 if(op==='gear'||op==='wear'){
  const slots=d.slot===8?types.map((_,j)=>j):[d.slot]
  for(let j=0;j<=d.qty;j++)for(const t of slots){
   const o=item(t,r,d.plus,d.set)
   g.bag.unshift(o);sel=o.id
   if(!j&&op==='wear')equip14(o)
  }
  text=collections14[d.set][0]+' · '+rare[r]+' +'+d.plus+' · выдано '+slots.length*(d.qty+1)+(op==='wear'?' · надето '+slots.length:'')
  mix=[];filter=grade14=-1;view14=0
 }else if(op==='resource'){
  const el=$('amount16')
  if(!el.reportValidity()||!Number.isInteger(el.valueAsNumber))return
  d.amount=el.valueAsNumber;grants16[d.res][1](d.amount);text=grants16[d.res][0]+' +'+d.amount
 }else if(op==='skin'){
  stock16(k)[r]+=3;text=heroes[k]+' · '+skinColors16[r]+' облик ×3'
 }else if(op==='awake'){
  s.aw[k]=3;g.hero=k
  if(k>=38){g.awake15[k-38]=true;g.hero=k+12;if(!ids13.includes(g.hero))ids13.push(g.hero)}
  else if(higher16.includes(k))s.asc[k]=true
  text=heroes[g.hero]+' · пробуждение III'
 }else if(op==='wing'){
  s.wing=d.wing;s.wings[d.wing]=r;text=species16[d.wing][0]+' · '+skinColors16[r]+' · надеты'
 }else return
 draw();admin16(text)
}
