'use strict'
function edit28(s,changes){
 for(const [needle,value] of changes){
  const next=s.replace(needle,()=>value)
  if(next===s)throw Error('AshMoon 28: '+needle)
  s=next
 }
 return s
}
exports.arena=s=>edit28(s,[
 ['function act(token,d){','async function act(token,d){'],
 ["if(cmd==='surrender'){check(m);resolve",`if(cmd==='ack'&&p.finish28?.id===d.id)delete p.finish28
 if(m&&!m.units){m.log=[];await prepare28(m);save()}
 if(cmd==='surrender'){check(m&&d.id===m.id);m.why='Сдача';resolve`],
 [/ if\(cmd==='turn'\)\{[\s\S]*?(?= if\(m\)m.ranks)/,` if(cmd==='turn'){
  check(m&&m.id===d.id&&m.log.length===d.step&&(m.turn===p.id||m.solo),'Ход уже завершён')
  const ai=m.turn!==p.id
  const loser=engine28.advance(m,ai?null:d.skill)
  if(loser>=0){resolve(m,m.ids[loser]);m=null}
 }
 `],
])
exports.game=(s,stats,album,battle)=>edit28(s,[
 ['function fighter(i,l,enemy=false,level181){',stats+'\n'+album+'\n'+battle+'\nfunction fighter(i,l,enemy=false,level181){'],
 ['  applyPlus181(x,level181??plus181(x.i))','  applyPlus181(x,level181??plus181(x.i));applyBook28(x,g)'],
 ["const reply=await fetch('/play'", "if(['invite','accept','solo'].includes(cmd))await window.syncArena28();const reply=await fetch('/play'"],
 ['function toggle141(){','function toggle141(){if(reel28)return toggle28()'],
 ['function pick141(id){','function pick141(id){if(reel28)return order28(id)'],
 ['function start(){if(busy)',"function start(){if(reel28)return speed28();if(busy)"],
 ['function area13(){',"function area13(){if(reel28)return 'Арена · №'+reel28.ranks[reel28.side]+' / №'+reel28.ranks[1-reel28.side];"],
 ["(right?heroes[x.i]:skinName181(x.i))","(reel28?'№'+reel28.ranks[right?1-reel28.side:reel28.side]+' '+heroes[x.i]+(x.plus28?' +'+x.plus28:''):right?heroes[x.i]:skinName181(x.i))"],
 ["if(seq!==netLast16||!$('modal').open", "if(seq===netLast16&&!result.error&&(result.m||result.p?.finish28)&&$('modal').open&&($('net16')||$('nick16')))return receive28(result);if(seq!==netLast16||!$('modal').open"],
 [/ if\(m\)\{\n const mine=m.turn===p.id[\s\S]*?\}else if\(netView16>=3/,' if(netView16>=3'],
 ["const menu=[['Дворец","const menu=[['Выйти из аккаунта','window.leave28()'],...(testing16?[]:[['Почта наград','mailbox27()']]),['Галерея героев','albumPage28(0)'],['Галерея питомцев','albumPage28(1)'],['Достижения','collection16()'],['Дворец"],
 ["['Хроника','collection16()'],",''],
 ['<canvas id=waiting17','${titleHead28()}<canvas id=waiting17'],
 [' idle17()\n}', ' idle17();mark28()\n}'],
 ["g.serial=p.serial;g.bag=p.bag","record20('forge28',ok+fail);g.serial=p.serial;g.bag=p.bag"],
 ["${ready20(i).length?' ◆':''}",""],
 ['function draw(){clock17();','function draw(){track28();clock17();'],
 [/function collection16\(\)\{[\s\S]*?(?=const species16=)/,'function collection16(){albumPage28(2)}\n'],
 ["['gift','Получите подарок за онлайн',1,'Дары',120,0,1]",`['gift','Получите подарок за онлайн',1,'Дары',120,0,1],
  ['arenaWin','Победите на арене',1,'Арена',95,0,1],
  ['post','Доставьте письма Нобары',1,'Почта',90,5,0],
  ['boss','Одержите победу над боссом',1,'Сюжет',110,10,0],
  ['event','Выиграйте бой события',1,'События',100,0,1],
  ['forge28','Проведите синтез в кузне',1,'Кузня',70,0,0],
  ['pet28','Выиграйте три боя с питомцем',3,'Сюжет',90,10,0],
  ['time28','Проведите в игре 20 минут',20,'Дары',100,10,0],
  ['wish28','Сделайте три призыва',3,'Призыв',100,0,1]`],
 ["'Задания':()=>season20()","'Задания':()=>season20(),'Кузня':()=>switchDesk(true)"],
 ["record20('wins');record20('energy'","if(g.pet>=3)record20('pet28');record20('wins');record20('energy'"],
 ["const ok=roll(ratesGear16[o.r]),res=", "record20('forge28');const ok=roll(ratesGear16[o.r]),res="],
 ["if(busy||!home||!$('modal').open||root?.dataset.host","if(busy||!$('modal').open||root?.dataset.host"],
 ["function pop6(name,html){","function pop6(name,html){queueMicrotask(mark28);"],
 ["function panel(i,msg=''){","function panel(i,msg=''){queueMicrotask(mark28);"],
 ["function ready20(k){",'function ready20(k){syncDaily28()'],
 ["a.claimed.length+'/10 · Неделя '","a.claimed.length+'/'+orders20[0].length+' · Неделя '"],
 ["function season20(k=0,host=false,message=''){","function season20(k=0,host=true,message=''){host=true"],
 ["const complete=p.claimed.length===10","const complete=p.claimed.length===orders20[k].length"],
 ["Бонус за 10 заданий включён","Бонус за все задания включён"],
 ["${periods[i].claimed.length}/10","${periods[i].claimed.length}/${orders20[i].length}"],
 ["count===10?'Всё получено'","count===orders20[k].length?'Всё получено'"],
 ["За все 10 заданий","За все ${orders20[k].length} заданий"],
 ["Заберите награды у Какаши до обновления.","Заберите награды до обновления."],
 ["<h2>Сегодня · <span id=elapsed17>","${btn15('Забрать всё','timeAll28()',true,!timeReady28().length)}<h2>Сегодня · <span id=elapsed17>"],
 ["if(!document.hidden&&now-stored>=10000)","if(!document.hidden&&!busy)mark28();if(!document.hidden&&now-stored>=10000)"],
 ["${['Коллекция','Синтез','Лавка духов']","${btn15('Галерея','albumPage28(1)')}${['Коллекция','Синтез','Лавка духов']"],
 ["<div class=album>'+heroCards17()",`'+btn15('Галерея героев','albumPage28(0)')+'<div class=album>'+heroCards17()`]
])
