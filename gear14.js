const types=['Клинок','Доспех','Сапоги','Шлем','Амулет','Перстень','Наручи','Пояс']
const colors=['#c5c3c3','#7be17f','#66baff','#cf8aff','#ffdd54','#ff883b']
const rare=['Потёртый','Начальный','Обычный','Эпический','Уникальный','Легендарный'],levels14=[1,2,6,10,13,16]
const attrs14=['Здоровье','Атака','Защита','Скорость','Энергия','Точность','Уклонение','Пробитие','Рейтинг крита','Стойкость','Блок %','Крит. урон %','Вампиризм %']
const keys14=['max','atk','def','spd','cap','hit','evade','pen','crating','tough','parry','critBase','leech14']
const main14=[1,2,3,0,4,8,7,0],secondary14=[11,10,6,9,5,12,1,2]
const scales14=[13,2.6,34,2.8,5,11,10,20,14,12,.85,3,.75]
let desk=true,forge=false,filter=-1,sel,mix=[],toastTimer,grade14=-1,view14=0
function item(t,r=0,n=0,skin=Math.floor(Math.random()*9)){
 return {id:++g.serial,t,r,n,skin,locked:r>=4}
}
if(!g.bag){
 g.serial=0;g.equip=types.map((_,i)=>item(i,0,g.gear[i]||0,0))
 g.bag=[0,1,2,3,4,5,6,7,0,1,2,3].map((t,i)=>item(t,i<8?0:1,0,(i+1)%9))
 g.gear=[0,0,0]
}else if(!g.gear14){
 for(const o of [...g.equip,...g.bag].filter(Boolean)){
  o.r=[0,2,3,4,5][o.r]??0;o.skin=o.id%9;o.locked=o.r>=4
  if(g.equip.includes(o)&&levels14[o.r]>g.lv)o.legacy=true
 }
}
g.gear14=true
sel=g.bag[0]?.id
function available14(o){return o&&(o.legacy||g.lv>=levels14[o.r])}
function power(o){return o?Math.round(([1,1.7,2.6,3.7,5,6.6][o.r]+o.n*.44)*100):0}
function parts14(o){
 const a=Array(13).fill(0),p=power(o)/100
 for(const [k,m] of [[main14[o.t],1],[secondary14[o.t],.7],[[5,6,7,8,9,10,11,12,0][o.skin],.42]])
  a[k]+=Math.max(1,Math.round(p*scales14[k]*m))
 return a
}
function label(o){const c=collections14[o.skin];return c[5].split('|')[o.t]+' '+c[1]+(o.n?' +'+o.n:'')}
function bonus(o){return parts14(o).map((v,i)=>v?attrs14[i]+' +'+v:'').filter(Boolean).join(' · ')}
function enhance(x,enemy){
 x.crit=.15;x.count=0;x.poison=0;x.leech14=0
 setup(applyModel(x,enemy),enemy)
 if(!enemy){
  for(const o of g.equip)if(available14(o))parts14(o).forEach((v,i)=>x[keys14[i]]+=v)
  x.parry=Math.min(45,x.parry);x.leech14=Math.min(20,x.leech14)
  x.hp=x.max;x.mp=x.cap;x.minAtk=Math.floor(x.atk*.9);x.maxAtk=Math.ceil(x.atk*1.1)
  x.interval=Math.round(100000/x.spd)
 }
 return x
}
function stats14(x){return keys14.map(k=>Math.round(x[k]*10)/10)}
function sheet14(x){return '<div class="stats14">'+stats14(x).map((v,i)=>'<span>'+attrs14[i]+'<b>'+v+'</b></span>').join('')+'</div>'}
function tile(o,k=-1){
 const t=o?o.t:k
 return '<button class="'+(k<0?'tile':'slot')+(o&&sel===o.id?' chosen':'')+(o&&!available14(o)?' high14':'')+'" style="--r:'+(o?colors[o.r]:'#8b725c')+'" title="'+(o?label(o)+' · '+rare[o.r]+' · Ур. '+levels14[o.r]+' · '+bonus(o):types[t])+'" onclick="'+(o?'chooseItem('+o.id+')':'openType('+t+')')+'">'+
 (o?art14(o)+(o.locked?'<i class="lock14" aria-label="Защищено"></i>':'')+(o.n?'<strong>+'+o.n+'</strong>':'')+(!available14(o)?'<small>'+levels14[o.r]+'</small>':'')+(mix.includes(o.id)?'<em>'+(mix.indexOf(o.id)+1)+'</em>':''):'<small>'+types[t]+'</small>')+'</button>'
}
function getItem(id){return g.bag.concat(g.equip).find(o=>o&&o.id===id)}
function openType(t){filter=t;forge=false;grade14=-1;view14=0;mix=[];sel=g.bag.find(o=>o.t===t)?.id;draw()}
function canFuse(o){return !!o&&!o.locked&&(o.r!==5||o.n<10)}
function chooseItem(id){
 const o=getItem(id);if(!o||busy)return
 if(forge&&g.bag.includes(o)){
  if(!canFuse(o))return notify(o.locked?'Сначала сними защиту вещи':'Уже достигнут предел заточки')
  if(mix.includes(id))mix=mix.filter(x=>x!==id)
  else if(mix.length===3)return notify('Уже выбраны три предмета')
  else if(mix.length&&getItem(mix[0]).r!==o.r)return notify('Выбери вещи одного грейда')
  else mix.push(id)
 }else if(forge){forge=false;mix=[]}
 sel=id;draw()
}
function equip14(o){
 const prev=g.equip[o.t]
 if(o!==prev&&!available14(o))return false
 g.bag=g.bag.filter(v=>v!==o);if(prev)g.bag.push(prev)
 g.equip[o.t]=prev===o?null:o
 return true
}
function put(){const o=getItem(sel);if(busy||!o)return;if(!equip14(o))return notify('Требуется уровень '+levels14[o.r]);draw()}
function autoGear14(){
 if(busy)return
 let changed=0
 for(let t=0;t<8;t++){
  const best=g.bag.filter(o=>o.t===t&&available14(o)).sort((x,y)=>power(y)-power(x))[0]
  if(best&&power(best)>power(g.equip[t])){equip14(best);changed++;sel=best.id}
 }
 mix=[];draw();notify(changed?'Обновлено слотов · '+changed:'Уже надеты лучшие доступные вещи')
}
function price(o){return 25*(1+o.r+o.n)}
function sharpen(){const o=getItem(sel);if(!o||busy||o.n>=10)return;if(g.gold<price(o))return notify('Недостаточно монет');g.gold-=price(o);o.n++;draw();notify(label(o)+' · '+bonus(o))}
function toggleLock14(){const o=getItem(sel);if(!o||busy)return;o.locked=!o.locked;mix=mix.filter(id=>id!==o.id);draw()}
function sale14(o){return 12+o.r*18+o.n*9}
function dispose14(sell){
 const o=getItem(sel)
 if(!o||!g.bag.includes(o)||o.locked||busy||forge)return
 const v=sell?sale14(o):(o.r+1)*2+o.n
 if(!confirm((sell?'Продать':'Разобрать')+' «'+label(o)+'» за '+v+(sell?' монет?':' осколков?')))return
 if(sell)g.gold+=v;else g.dust+=v
 g.bag=g.bag.filter(x=>x!==o);sel=g.bag[0]?.id;draw();notify('Получено · '+v+(sell?' ◉':' ✦'))
}
function compare14(o){
 const old=g.equip[o.t],before=stats14(fighter(g.hero,g.lv))
 let after
 try{g.equip[o.t]=old===o?null:o;after=stats14(fighter(g.hero,g.lv))}
 finally{g.equip[o.t]=old}
 return before.map((v,i)=>{const d=Math.round((after[i]-v)*10)/10;return d?'<span>'+attrs14[i]+' '+v+' → '+after[i]+' <b class="'+(d>0?'up14':'down14')+'">'+(d>0?'+':'')+d+'</b></span>':''}).join('')||'<span>Без изменения параметров</span>'
}
function info(){
 if(forge)return forgeInfo14()
 const o=getItem(sel);if(!o)return 'Выбери вещь в сумке или на герое.'
 const worn=g.equip.includes(o),c=collections14[o.skin]
 return '<div class="inspect14"><div style="--r:'+colors[o.r]+'">'+art14(o)+'</div><div><h3 style="color:'+colors[o.r]+'">'+label(o)+'</h3>'+rare[o.r]+' · Ур. '+levels14[o.r]+' · '+packs12[c[2]+1]+'<p>'+bonus(o)+'</p></div></div>'+
 (available14(o)?'<small>'+(worn?'Если снять':g.equip[o.t]?'Вместо «'+label(g.equip[o.t])+'»':'Если надеть')+'</small><div class="diff14">'+compare14(o)+'</div>':'<p>Нужен уровень '+levels14[o.r]+' · сейчас '+g.lv+'</p>')+
 '<div class="barrow"><button class="hot" onclick="put()" '+(!available14(o)?'disabled':'')+'>'+(worn?'Снять':'Надеть')+'</button><button onclick="sharpen()" '+(o.n>=10?'disabled':'')+'>'+(o.n>=10?'Заточка +10':'Заточить · '+price(o)+' ◉')+'</button><button onclick="toggleLock14()">'+(o.locked?'Снять защиту':'Защитить')+'</button>'+
 (worn?'':'<button '+(o.locked?'disabled':'')+' onclick="dispose14(true)">Продать · '+sale14(o)+' ◉</button><button '+(o.locked?'disabled':'')+' onclick="dispose14(false)">Разобрать</button><button '+(!canFuse(o)?'disabled':'')+' onclick="switchDesk(true);chooseItem('+o.id+')">В синтез</button>')+'</div>'
}
function filtered14(o){return (filter===-1||o.t===filter)&&(grade14<0||grade14===o.r)&&(!view14||(view14===1?available14(o):o.locked))}
function tools14(){
 const options=(a,n)=>a.map(([s,v])=>'<option value="'+v+'" '+(v===n?'selected':'')+'>'+s+'</option>').join('')
 return '<div class="tools14"><select aria-label="Грейд" onchange="grade14=+this.value;draw()">'+options([['Все грейды',-1],...rare.map((r,i)=>[r+' · '+levels14[i],i])],grade14)+'</select><select aria-label="Показать" onchange="view14=+this.value;draw()">'+options([['Все вещи',0],['По уровню',1],['Защищённые',2]],view14)+'</select>'+(forge?'':'<button class="hot" onclick="autoGear14()">Автоэкипировка</button><button onclick="catalog14()">Коллекции</button>')+'</div>'
}
function quick13(r){
 filter=grade14=-1;view14=0
 mix=g.bag.filter(o=>o.r===r&&canFuse(o)).sort((a,b)=>a.n-b.n||a.id-b.id).slice(0,3).map(o=>o.id)
 sel=mix[0];draw();if(mix.length<3)notify('Не хватает вещей · '+(3-mix.length))
}
function fuse(){
 if(busy||!forge||mix.length!==3||new Set(mix).size!==3)return
 const v=mix.map(getItem),o=v[0]
 if(v.some(x=>!canFuse(x)||!g.bag.includes(x)||x.r!==o.r))return
 const res=item(o.t,Math.min(5,o.r+1),Math.max(...v.map(x=>x.n))+(o.r===5?1:0),o.skin)
 g.bag=g.bag.filter(x=>!mix.includes(x.id));g.bag.unshift(res);sel=res.id;mix=[];filter=grade14=-1;view14=0;draw();notify('Создан предмет · '+label(res))
}
function forgeInfo14(){
 const o=getItem(mix[0])
 return '<div class="barrow ways"><button onclick="openBench(0)">Облик</button><button onclick="openBench(1)">Спутник</button><button onclick="openBench(2)">Камни</button></div><h3>Синтез вещей</h3><div class="quick13">'+rare.map((r,i)=>'<button style="color:'+colors[i]+'" onclick="quick13('+i+')">'+(i?r:'Серый мусор')+' · '+g.bag.filter(v=>v.r===i&&canFuse(v)).length+'</button>').join('')+'</div>'+silk13()+
 '<p>Три вещи одного грейда. Первая задаёт тип и рисунок. Лучшая заточка сохраняется. Легендарные дают +1 вплоть до +10. Вещи под защитой не расходуются.</p><div class="mix">'+[0,1,2].map(i=>mix[i]?tile(getItem(mix[i])):'<button class="tile" disabled>'+(i+1)+'</button>').join(' + ')+'</div><div class="barrow"><button onclick="mix=[];draw()">Очистить</button><button class="hot" '+(mix.length!==3?'disabled':'')+' onclick="fuse()">Создать '+(o?types[o.t].toLowerCase()+' · '+rare[Math.min(o.r+1,5)]:'')+'</button></div>'
}


function catalog14(){
 const owned=new Set(g.bag.concat(g.equip).filter(Boolean).map(o=>8*o.skin+o.t))
 pop6('Коллекции · '+owned.size+' / 72','<p>Вещи в сумке и на герое отмечены галочкой. Выбери значок, чтобы рассмотреть предмет.</p>'+
 '<div id="detail14" aria-live="polite"></div>'+collections14.map(([name,,world],skin)=>
 '<div class="set14"><b>'+name+'</b> · '+packs12[world+1]+'<div>'+types.map((slot,t)=>{
  const o={skin,t,n:0}
  return '<button title="'+label(o)+'" aria-label="'+label(o)+'" onclick="showPiece14('+skin+','+t+')">'+art14(o)+(owned.has(skin*8+t)?'<i>✓</i>':'')+'</button>'
 }).join('')+'</div></div>').join(''))
 showPiece14(0,0)
}
function showPiece14(skin,t){
 const o={skin,t,n:0,r:0}
 $('detail14').innerHTML=art14(o)+'<div><b>'+label(o)+'</b><br>'+types[t]+' · '+parts14(o).map((v,i)=>v?attrs14[i]:'').filter(Boolean).join(' · ')+'</div>'
}
