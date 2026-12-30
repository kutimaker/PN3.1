// One recipe for both modes. The preview never allocates real item IDs.
function fusion141(group,id){
 const o=group[0],r=Math.min(5,o.r+1)
 return {id,t:o.t,skin:o.skin,r,locked:r>=4,n:Math.max(...group.map(x=>x.n))+(o.r===5?1:0)}
}
function cascade141(){
 const groups=rare.map(()=>[]),counts=rare.map(()=>0),keep=[]
 const worn=new Set(g.equip.filter(Boolean).map(o=>o.id))
 let serial=g.serial
 function sortItem(o){
  if(worn.has(o.id)||!canFuse(o))keep.push(o)
  else groups[o.r].push(o)
 }
 for(const o of g.bag)sortItem(o)
 for(const [r,group] of groups.entries()){
  group.sort((a,b)=>a.n-b.n||a.id-b.id)
  let k=0
  for(;k+2<group.length;k+=3){
   counts[r]++
   sortItem(fusion141(group.slice(k,k+3),++serial))
  }
  keep.push(...group.slice(k))
 }
 const retained=new Set(keep.map(o=>o.id))
 const made=keep.filter(o=>o.id>g.serial).reverse()
 return {counts,serial,made,bag:made.concat(g.bag.filter(o=>retained.has(o.id)))}
}
function preview141(){
 if(busy||!desk||!forge)return
 const plan=cascade141(),qty=plan.serial-g.serial
 if(!qty)return notify('Нужны три свободные вещи одного грейда')
 const summary=plan.counts.map((q,r)=>q?'<div class="between"><span style="color:'+colors[r]+'">'+rare[r]+' ×'+3*q+'</span><b>→</b><span style="color:'+colors[Math.min(5,r+1)]+'">'+(r===5?'Заточка +1':rare[r+1])+' ×'+q+'</span></div>':'').join('')
 const icons=plan.made.slice(0,18).map(o=>'<span title="'+label(o)+'" style="--r:'+colors[o.r]+'">'+art14(o)+'</span>').join('')
 pop6('Каскадный синтез','<p>Все незапертые вещи в сумке, включая скрытые фильтрами. Сначала объединяются тройки с меньшей заточкой. Результат идёт в следующую тройку, пока не получит защиту.</p><div class="totals141">'+summary+'</div><p>В сумке · '+g.bag.length+' → '+plan.bag.length+'　Итоговых вещей · '+plan.made.length+'</p><div class="made141">'+icons+'</div><p>Надетые, защищённые и легендарные +10 сохранятся. Отменить слияние нельзя.</p><div class="barrow"><button onclick="modal.close()">Отмена</button><button class="hot" id="confirm141">Объединить · '+qty+'</button></div>')
 const key=JSON.stringify(plan)
 $('confirm141').onclick=()=>{
  if(busy||!forge||!desk||!$('modal').open)return
  const current=cascade141()
  if(JSON.stringify(current)!==key){$('modal').close();return preview141()}
  $('modal').close()
  g.serial=current.serial;g.bag=current.bag;mix=[];sel=current.made[0].id
  filter=grade14=-1;view14=0;draw()
  $('desk').querySelector('.pack').scrollTop=0
  notify('Слияний · '+qty+'　Получено вещей · '+current.made.length)
 }
}
function receipt141(title,icon,name,again,cost,o=null){
 const image='<div class="purchase141" style="--r:'+(o?colors[o.r]:'#ffc573')+'">'+(o?art14(o):product13(icon))+'</div>'
 const detail=o?rare[o.r]+' · Ур. '+levels14[o.r]+' · В сумке':'Получено'
 draw()
 pop6(title,'<div class="profile">'+image+'<div><small>'+detail+'</small><h2>'+name+'</h2><p>Осталось ◉ '+g.gold+'</p></div></div><div class="barrow"><button onclick="panel(5)">Лавка</button><button class="hot" onclick="'+again+'()">Ещё · ◉ '+cost+'</button></div>')
}
function lucky(){
 if(g.gold<45)return panel(5,'Нужно 45 монет')
 g.gold-=45
 const r=Math.random(),title='Счастливый билет'
 if(r<.1){g.gem++;return receipt141(title,2,'Кристалл','lucky',45)}
 if(r<.5){g.dust+=2;return receipt141(title,4,'Два осколка','lucky',45)}
 const o=item(Math.floor(Math.random()*8),r>.9?1:0)
 g.bag.unshift(o)
 receipt141(title,null,label(o),'lucky',45,o)
}
function chest(){
 if(g.gold<60)return panel(5,'Не хватает монет')
 g.gold-=60
 const o=item(Math.floor(Math.random()*8))
 g.bag.unshift(o);sel=o.id
 receipt141('Сундук',null,label(o),'chest',60,o)
}
function shopNotice141(icon,msg){
 update(msg)
 $('notice').insertAdjacentHTML('afterbegin',product13(icon))
 $('notice').scrollIntoView({block:'nearest'})
}
