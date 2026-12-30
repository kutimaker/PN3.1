// Fixed coordinates on the supplied 2720 × 1530 sheets.
function crop15(id,x,y,w,h){
 return 'background-image:var(--a15-'+id+');background-size:'+272000/w+'% '+153000/h+'%;background-position:'+100*x/(2720-w)+'% '+100*y/(1530-h)+'%;background-repeat:no-repeat'
}
const wardrobe15=[
 [2,0,0,0,1,2,0,4],[3,5,2,5,0,2,1,3],[0,1,1,1,5,2,3,4],
 [1,4,5,3,3,2,5,0],[5,3,3,4,1,2,4,3],[4,2,4,2,5,2,2,4],
 [3,0,2,3,1,2,5,0],[4,3,4,5,5,2,4,3],[0,5,1,2,0,2,1,4]
]
function art14(o){
 const r=[0,2,4,1,5,5,3,5][o.t],col=wardrobe15[o.skin][o.t]
 const x=[582,946,1310,1677,2045,2416][col],w=r===0?279:r===5?222:213
 return '<span class="gear15" data-icon="'+(r*6+col)+'" style="'+crop15(2,x-w/2,214+r*215,w,149)+'"><i style="background:'+collections14[o.skin][3]+'">'+(o.skin+1)+'</i></span>'
}
const passives15=[[5,3,1],[6,1,8],[7,2,0],[8,1,11],[9,6,3],[10,7,8],[11,5,1],[12,8,7],[0,9,2]]
function sets15(){
 return collections14.map(([name],skin)=>{
  const ranks=g.equip.filter(o=>available14(o)&&o.skin===skin).map(o=>1+o.r).sort((a,b)=>b-a)
  const count=ranks.length,bonus=[],stats=passives15[skin]
  const tiers=[1,4,8].map((threshold,k)=>{
   const stat=stats[k],rank=ranks[threshold-1]||0
   const value=Math.max(1,Math.round(scales14[stat]*[.48,1.28,2.25][k]*(1+.55*((rank||1)-1))))
   if(rank)bonus.push([stat,value])
   return {threshold,rank,stat,value}
  })
  return {name,skin,count,bonus,tiers}
 })
}
function setInfo15(skin){
 const s=sets15()[skin]
 return '<div class="set15"><b>'+s.name+' · '+s.count+'/8</b>'+s.tiers.map(t=>'<div class="'+(t.rank?'lit15':'')+'">'+(t.rank?'✓ ':'◇ ')+t.threshold+'/8 · '+attrs14[t.stat]+' +'+t.value+(t.rank?' · ранг '+t.rank:' от I ранга')+'</div>').join('')+'</div>'
}
function wearSet15(skin){
 if(busy)return
 const replacements=[]
 for(let t=0;t<8;t++){
  const current=g.equip[t],best=g.bag.filter(v=>v.skin===skin&&v.t===t&&available14(v)).sort((a,b)=>power(b)-power(a))[0]
  if(best&&(current?.skin!==skin||power(best)>power(current)))replacements.push(best)
 }
 for(const o of replacements)equip14(o)
 draw();notify(replacements.length?'Надето вещей · '+replacements.length:'Нет подходящих вещей в сумке')
}
const names15=[
 ['Кусанаги','Тесак демона','Кунай чакры','Фума','Коса теней','Посох мудреца'],
 ['Повязка','Кабуто','Маска тени','Соломенная каса','Капюшон','Шляпа странника'],
 ['Жилет шиноби','Доспех самурая','Плащ теней','Кимоно мудреца','Кольчуга','Ги чакры'],
 ['Стальные наручи','Бинты чакры','Перчатки тени','Котэ','Печати мудреца','Шипованные наручи'],
 ['Сандалии','Бронированные таби','Крылатые сапоги','Поножи самурая','Таби тени','Тяжёлые сапоги'],
 ['Свиток','Магатама','Кольцо чакры','Священный сосуд','Подсумок','Талисман']
]
function pieceName15(o){return names15[[0,2,4,1,5,5,3,5][o.t]][wardrobe15[o.skin][o.t]]}
