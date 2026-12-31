// Five original wardens. Preserve all previous save IDs.
const wardens18=[
 ['Кагари','Лиса пепла',0,221,36,115,16,'Угольный след','Два хода горения по 38% атаки.','Девять костров','b3','ff7439','8e241c','Искры|След лисы|Коготь|Дымка|Пламя|195b80'],
 ['Сирокко','Князь ветров',1,219,35,126,14,'Песнь дюн','Отодвигает следующий ход цели на 65%.','Песчаное солнце','d85','69f6cf','156661','Вихрь|Лезвие дюн|Шаг ветра|Пыль|Шквал|5a4c61'],
 ['Минамо','Хозяйка глубин',4,236,34,116,22,'Мёртвый прилив','Забирает до 23 чакры противника.','Дворец на дне','g20','72e2ff','164188','Отлив|Туман|Сеть|Ледяная грань|Поток|4e397c'],
 ['Райко','Похититель грома',2,228,38,120,18,'Разряд','Срывает щит и пробивает защиту.','Грозовое сердце','p','e49aff','542489','Разряд цепи|Молния|Всполох|Раскол|Ионизация|c670a2'],
 ['Гранит','Зодчий бездны',3,267,37,104,29,'Живая стена','Получает щит в 150% атаки.','Земля без имени','w35','ffca5e','754421','Кромка|Разлом|Бастион|Обвал|Монолит|72d30b']
]
series.push('Стражи затмения')
for(const [name,title,el,hp,atk,spd,def,spell,note,ult,code,col] of wardens18){
 legends.push([name,spell,note,name+' · '+title,['Поджог','Задержка','Поглощение','Пробитие','Защита'][legends.length-62],hp,atk,spd,def,9,el])
 forms15.push([spell,ult,el===3?'2.45':'2.15',code,col,'mage','magic'])
}
function strikeFoe18(x,y){
 const j=x.i-62
 x.boost=[1.56,1.47,1.54,1.62,1.48][j]
 switch(j){
  case 0:y.fire=2;y.burn=Math.round(x.atk*.38);break
  case 1:y.time+=65/y.spd;break
  case 2:{const n=Math.min(23,y.mp);y.mp-=n;x.mp=Math.min(x.cap,x.mp+n);break}
  case 3:y.shield=0;x.pierce=true;break
  case 4:x.shield+=Math.round(x.atk*1.5)
 }
 return legends[x.i][1]+' • '
}
function guard18(f){return f===101?66:f%10===0?62+(f/10-1)%5:ids13[(f*7+3)%36]}
// Articulated poses rasterised once into the same two 6 × 5 sheets as the other fighters.
function installFoes18(){
 wardens18.forEach((data,j)=>{
  const i=62+j
  bodyHeights10[i]=.63;ratio10[i]=1;edges11[i]=edges11[38+j]
  for(let p=0;p<2;p++){
   const sheet=document.createElement('canvas');sheet.width=sheet.naturalWidth=1920;sheet.height=1600
   const c=sheet.getContext('2d')
   for(let n=0;n<30;n++){
    c.save();c.translate(n%6*320,Math.floor(n/6)*320);c.beginPath();c.rect(0,0,320,320);c.clip()
    pose18(c,j,n+p*30,'#'+data[11],'#'+data[12]);c.restore()
   }
   ;(p?extra10:images09)[i]=sheet
  }
 })
}
function pose18(c,j,n,light,dark){
 const ink='#1a1324',steel='#35304b',gold='#ffda85',ivory='#fff0c5'
 function path(d,color,w=3){const p=new Path2D(d);c.fillStyle=color;c.fill(p);if(w){c.strokeStyle=ink;c.lineWidth=w;c.stroke(p)}}
 function at(x,y,r,fn){c.save();c.translate(x,y);c.rotate(r);fn();c.restore()}
 function mirror(fn){for(const k of [-1,1]){c.save();c.scale(k,1);fn(k);c.restore()}}
 c.lineJoin='round'
 const phase=n%6/5,beat=Math.sin(n*Math.PI/3),run=n<6||n>=30&&n<36,jump=n>=6&&n<12,hit=n===14||n===15
 const release=n>=48?(n-48)/11:phase
 const reach=n>=18&&!run?Math.sin(release*Math.PI):0,brace=n===16||n===17
 const spell=n>=42,opening=spell?Math.sin(release*2*Math.PI):0
 const crouch=run?Math.abs(beat)*8:jump?15*Math.cos(phase*6.28):hit?12:brace?(n===16?5:11):n===13?6:reach*10+opening*11
 c.translate(156,225+crouch)
 if(j===4)c.scale(1.11,1)
 if(j===2)mirror(s=>at(32,-99,beat*.11,()=>{
  path('M0 -10Q36 13 25 54T56 107Q7 98 10 68Q-11 75 7 92Q-25 80 -8 37Z',dark)
  path('M11 7Q31 23 15 58Q22 21 11 7',light,0)
 }))
 if(j===0)mirror(s=>at(24,-9,s*beat*.09,()=>{
  path('M0 27Q63 28 59 -13Q56 -35 76 -54Q38 -45 37 -23Q27 -34 31 -47Q5 -26 12 -4Z',dark)
  path('M38 -24Q41 -46 76 -54Q54 -35 59 -13L48 -22 44 -13Z',ivory,2)
 }))
 mirror(side=>at(14,0,run?side*beat*.94:jump?side*.6-.25:-.15-side*reach*.36,()=>{
  const foot=55-crouch-(jump?19:run?Math.max(0,side*beat)*18:0)
  path(`M-14 -9 L15 0 11 ${foot-13} 19 ${foot-7} 18 ${foot} -11 ${foot}Z`,ink)
  path(`M-12 13 L13 10 11 ${foot-15} -9 ${foot-12}Z`,dark)
  path('M-13 11L14 9 14 16 -12 19Z',gold,2)
 }))
 at(0,0,run?.33:hit?-.38:jump?-.18:reach*.33-opening*.27,()=>{
  const tail=run?54:18+beat*7+reach*24
  path(`M-22 -57 Q-48 -20 ${-58-tail} ${27-tail} L-60 23 -68 36 Q-11 40 31 16 L20 -50Z`,dark)
  path(`M-27 -48Q-66 -28 ${-74-tail} ${-39+beat*9}L-80 -24 -97 -19Q-52 -12 -23 -35Z`,light)
  path('M-28 -53L27 -53 33 10 2 25 -35 11Z',steel)
  for(let u=0;u<3;u++)at(0,-41+u*16,0,()=>path('M-30 -8 L0 1 30 -8 32 5 0 15 -32 5Z',u===2?gold:dark,2))
  path('M0 -22L11 -10 0 3 -11 -10Z',light)
  mirror(side=>{
   const lift=run?beat*side:hit?-.6:brace?(n===16?.64:1.22):n===13?-.16:reach*(side>0?(spell?2.5:1.65):spell?1.8:.9)+opening*.66*side
   at(27,-45,-.32-lift,()=>{
    path('M-10 1L10 0 12 43 5 51 -8 47 -14 20Z',ink)
    path('M-17 -10L8 -15 25 6 10 11 -14 6Z',dark)
    path('M-15 -8L8 -12 17 1 6 -4 -14 -2Z',light,0)
    path('M-11 16L12 12 14 33 -11 37Z',steel)
    path('M-11 27L14 23 14 29 -11 33Z',gold,2)
    if(side===1)at(6,43,reach*1.25+(phase-.5)*reach,()=>{
     if(j===1){
      path('M-14 4L-13 -4 46 -6 65 -33 63 -9 82 -3 61 5 65 25 45 4Z',gold)
      path('M37 -2L57 -21 54 -6 73 -3 55 0 54 14Z',light,1);return
     }
     if(j===2||j===3){
      path('M-17 4L-17 -4 46 -4 65 -21 59 -2 72 14 48 3Z',gold)
      path(j===2?'M35 -2Q43 -39 69 -19Q48 -26 54 -5Q71 11 82 -11Q85 16 63 19Q42 22 35 -2Z':'M20 3L47 -28 45 -11 76 -20 41 16 45 -2Z',light,2);return
     }
     if(j===4){
      path('M-16 -5H52V6H-16Z',gold);path('M38 -22L57 -30 76 -18 75 17 60 26 39 18Z',steel)
      path('M43 -17L59 -21 70 -14 69 13 59 19 44 14Z',dark,2);path('M55 -13L64 0 55 12 49 0Z',gold,1);return
     }
     path('M-17 5L-15 -4 20 -5 54 -15 77 -8 50 5Z',gold)
     path('M15 -3L47 -15 76 -9 42 -3Z',light,1)
    })
   })
  })
  path('M-41 -60L34 -65 35 -44 3 -30 -39 -43Z',dark)
  at(4,-94,n===13?.18:hit?-.2:brace?-.12:beat*.04,()=>{
   path('M-50 8Q-57 -43 -5 -50Q47 -52 51 -8L42 28 12 46 -35 32Z',ink)
   mirror(()=>{
    path(['M16 -28L51 -62 47 -5Z','M15 -32L71 -44 47 -21 61 -19 34 -5Z','M32 -20L67 -35 55 -8 72 -2 38 19Z','M24 -26Q52 -29 53 -65Q72 -18 33 -6Z','M10 -25L21 -62 29 -43 55 -53 41 -13Z'][j],j===3?gold:dark)
    path('M23 -28L45 -42 37 -20Z',light,1)
   })
   const grad=c.createLinearGradient(0,-51,0,18);grad.addColorStop(0,light);grad.addColorStop(.42,dark);grad.addColorStop(1,ink)
   path('M-51 -6Q-46 -51 1 -48Q43 -50 53 -9L37 -15 9 -3 -28 -16Z',grad)
   path('M-41 -16L6 -42 44 -18 8 -28Z',gold,2)
   if(j===2)path('M-26 -33Q-18 -55 14 -69L9 -51 38 -42 28 -29 4 -37Z',light)
   if(j===3)path('M-26 -39L-15 -68 -5 -49 15 -72 13 -53 37 -60 29 -36Z',dark)
   if(j===4)path('M-41 -28L-4 -37 40 -30 38 -19 5 -27 -36 -14Z',gold)
   path('M7 -43L19 -26 8 -10 -5 -26Z',light)
   path('M6 -39L7 -28 14 -26 7 -18 1 -26Z',ivory,0)
   c.translate(7,0)
   mirror(()=>{
    path('M3 -5L40 -20 34 13 42 9 31 33 8 41 16 20 32 14 34 -5Z',j===0?ivory:dark)
    path(n===13?'M6 7L30 3 26 7Z':'M5 3 L30 -4 23 9 11 9Z',light,1)
    path('M18 3L23 1 20 6Z',ivory,0)
    path('M19 22L32 16 23 28Z',gold,0)
   })
   path(j===1?'M0 9L28 33 6 29 -8 39 -13 20Z':'M0 10L15 21 0 41 -15 21Z',j===1?gold:steel)
   path('M0 15L7 22 0 32 -7 22Z',light,1)
   if(j===0)path('M-29 14L-10 19 0 16 11 19 29 14 4 38 -6 36Z',ivory,2)
   if(j===0)path('M-8 19L9 19 0 25Z',ink,1)
   if(j===3)mirror(()=>path('M6 33L11 14 18 29 11 36Z',ivory,2))
  })
 })
}
