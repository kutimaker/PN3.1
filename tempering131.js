// Маска дополняет развитие героя. Сама закалка не входит в подготовку.
const MASK_MAX = 15
function preparation(){
 const gear=g.equip.reduce((sum,o)=>sum+(o ? o.r+o.n : 0),0)
 const suit=vault.suits[g.hero], pet=vault.companions[g.pet]
 return {gear,suit,pet,total:gear+suit+pet}
}
function maskState(){
 const score=preparation().total
 const limit=Math.min(MASK_MAX,3+score)
 const active=Math.min(g.rank,limit)
 const cost=g.rank>=MASK_MAX ? 0 : 2+Math.floor(g.rank/5)
 return {active,limit,cost,score,hp:8*active,atk:active,spd:Math.floor(active/3)}
}
// В 1.3 любой уровень стоил ровно два кристалла. Ограничение ранга
// делает зачисление идемпотентным даже после повторной загрузки сохранения.
if(g.rank>MASK_MAX){
 const refund=2*(g.rank-MASK_MAX)
 g.maskRefund131={rank:g.rank,refund}
 g.gem+=refund
 g.rank=MASK_MAX
}
function craft(j){
 if(busy)return
 if(j===0){
  if(g.dust<3)return update('Нужно 3 осколка')
  g.dust-=3
  g.gem++
  return update('Получен кристалл')
 }
 if(j!==1)return
 const {limit,cost}=maskState()
 if(g.rank>=MASK_MAX)return update('Маска закалена до предела')
 if(g.rank>=limit)return update('Для следующего ранга повысь подготовку до '+(g.rank-2))
 if(g.gem<cost)return update('Не хватает кристаллов · '+(cost-g.gem))
 g.gem-=cost
 g.rank++
 update('Маска закалена до +'+g.rank)
}
function maskShop(){
 const {active,limit,cost,score,hp,atk,spd}=maskState()
 const full=g.rank>=MASK_MAX,locked=g.rank>=limit
 const next=full?'Максимальный ранг':locked?'Для +'+(g.rank+1)+' нужна подготовка '+(g.rank-2):
  'Следующий ранг · +8 HP, +1 к атаке'+((g.rank+1)%3===0?', +1 к скорости':'')
 const payment=full?'Предел':locked?'Подготовка':'Усилить · '+cost+' ◆'
 const refund=g.maskRefund131
 return '<section class="row item mask131"><div><strong>Закалка маски +'+g.rank+' / '+MASK_MAX+
  '</strong><p>Действует +'+active+' · +'+hp+' HP, +'+atk+' к атаке, +'+spd+' к скорости</p><p>'+next+
  '</p><details><summary>Подготовка '+score+' · предел +'+limit+'</summary><p>'+prepHelp()+
  ' Каждый балл открывает один ранг сверх +3. При смене снаряжения купленные ранги сохраняются.</p>'+
  (refund?'<p>За старую маску +'+refund.rank+' возвращено кристаллов · '+refund.refund+'</p>':'')+
  '</details></div><button '+(locked?'disabled':'')+' onclick="craft(1)">'+payment+'</button></section>'
}
function prepHelp(){
 return 'Сложи редкость и заточку надетых вещей с рангами облика и спутника. От серого до оранжевого предмет даёт от 0 до 4 баллов до заточки.'
}
function requiredPrep(mode=g.mode,n=journey13.room,floor=g.floor){
 if(mode===0&&boss13(n)&&n>=journey13.cleared)return [0,3,7,11,15][Math.floor(n/5)]
 if(mode===1&&!journey13.summit){
  if(floor===101)return 32
  if(floor%10===0)return 3*(floor/10)
 }
 return 0
}
function prepLine(need){
 if(!need)return ''
 const have=preparation().total
 return '<span class="prep131">Подготовка '+have+' / '+need+(have>=need?' ✓':' · нужно ещё '+(need-have))+'</span>'
}
function checkPreparation(){
 const need=requiredPrep(),p=preparation()
 if(!need||p.total>=need)return true
 halt()
 pop6('Подготовка к бою','<h3>'+area13()+' · '+p.total+' / '+need+'</h3>'+
  '<p>Не хватает баллов подготовки · '+(need-p.total)+'. Маска даёт боевые бонусы и не входит в эту сумму.</p>'+
  '<p>Экипировка '+p.gear+'　·　Облик '+p.suit+'　·　Спутник '+p.pet+'</p><p>'+prepHelp()+'</p>'+
  '<div class="barrow"><button class="hot" onclick="switchDesk(false)">Надеть вещи</button><button onclick="switchDesk(true)">В кузницу</button>'+
  '<button onclick="journal()">Карта</button></div>')
 return false
}
