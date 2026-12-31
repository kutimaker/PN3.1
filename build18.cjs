// Rebuild only 1.8 from its pinned, immutable 1.7 base.
const fs=require('node:fs'),crypto=require('node:crypto')
process.chdir(__dirname)
const raw=fs.readFileSync('builds/AshMoon-1.7.html')
if(crypto.createHash('sha256').update(raw).digest('hex')!=='92e7b78ba1d055a1b39e03fb37c1f7c82c165843cbbc1be040123aba61415d3c')throw Error('Нужна исходная сборка 1.7 из Git LFS')
const blobs=[],a=['',...raw.toString().replace(/[A-Za-z0-9+/]{200,}/g,s=>'__PN18_'+(blobs.push(s)-1)+'__').split(/\r?\n/)]
const source=f=>fs.readFileSync(f,'utf8').trim().replaceAll('\r\n','\n')
function edit(n,from,to){if(!a[n].includes(from))throw Error(n+' '+from);a[n]=a[n].replaceAll(from,()=>to)}
function cut(i,j,line=''){a.fill('',i,j+1);a[i]=line}
// Roster and combat
a[311]=source('foes18.js')
edit(153,'из 60','из 65')
a[572]='if(x.i>=62)return strikeFoe18(x,y)\n'+a[572]
a[631]='for(let i=62;i<67;i++){g.school[i]??=[0,0,0];vault.suits[i]??=0}'
edit(1113,'<62','<67')
a[1172]='installFoes18()\n'+a[1172]
a[1573]+='\nmagicInk151.push([98,115,44],[91,22,77],[84,72,130],[118,57,2],[87,7,171])'
edit(2346,'i>=50?', 'i>=50&&i<62?')
a[2400]+="\nwardens18.forEach((w,j)=>techniques16[62+j]=w[13].split('|'))"
edit(2409,'i>=50?', 'i>=50&&i<62?')
edit(2588,'form=k>=38','form=k>=62?null:k>=38')
edit(2283,'num(i,0,61)','num(i,0,66)')
edit(3033,'48]','48,62,63]')
edit(3034,'49]','49,64,65]')
edit(3035,'[7,25,','[7,25,66,')
edit(245,'onclick="continue16()">\'+(duel15','onclick="\'+(win&&arenaMode17()?\'goHome();arena15()\':\'continue16()\')+\'">\'+(win&&arenaMode17()?\'На арену\':duel15')
// World
for(let n of [152,245,918,1759,1782,1947,3448])edit(n,'125','250')
for(let n of [243,1765,1800])edit(n,'124','249')
for(let n=1704;n<=1728;n++)a[n]=a[n].replace(/Рин(?= жива| едет| слышит| крепит| ломает)/g,'Нобара').replaceAll('Рин','Нобары')
a[1729]+='\n'+source('story18.js')
a[1756]='while(journey13.regions14.length<10)journey13.regions14.push(0)\njourney13.decisions18??={}\n'+a[1756]
edit(1782,'return lootLine13(n)','return lootLine13(n)+pathLoot18(n,first)')
edit(1782,"'Путь пяти стран пройден':n%25","'Оба акта пройдены':n===124?'Открыт акт II · Стражи затмения':n%25")
edit(1819,'{return boss13','{if(n%25===24||n>=125&&boss13(n))return 62+Math.floor(n/25)%5;return boss13')
for(const n of [1829,2239])edit(n,'ids13[(f*7+3)%36]','guard18(f)')
edit(2239,'scene15(7,1858,543,547,153)',"(guard18(f)>=62?'<div class=guard18>'+sprite(guard18(f))+'</div>':scene15(7,1858,543,547,153))")
edit(1932,'routes13[land]','routes13[land%5]')
edit(1944,'jump(j*25','jump((j+(land>=5?5:0))*25')
edit(1944,'land===j','land%5===j')
edit(1947,'</strong><b>',"</strong>'+act18(land)+'<b>")
edit(1947,"land13-'+land+","land13-'+(land%5)+")
a[1947]=a[1947].slice(0,a[1947].indexOf('<fieldset><legend>Добыча'))+"'+chance18(e,n)+fork18(n)+"
edit(2229,'k=chosenLand15','k=Math.floor(nextRoom14()/25)')
edit(2232,'([x,y],j)=>','([x,y],t)=>{const j=t+(k>=5?5:0);return ')
edit(2232,'lands14[j]','lands14[t]')
edit(2232,'</button>`)','</button>`})')
edit(2233,'lands14[k]','lands14[k%5]')
edit(2233,'k===2','k%5===2')
edit(2234,"['Карта','villages15()',true]","['Акт I','villages15(0)',k<5],['Акт II','villages15(5)',k>=5]")
a[449]+="\n  if(g.mode===0&&path18(journey13.room)===0&&!beaten14(journey13.room))x.max=Math.round(x.max*1.12)"
edit(2152,'Math.floor(journey13.room/25)','Math.floor(journey13.room/25)%5')
edit(245,"win&&!final141?'Продолжить'","win&&!final141?(!g.mode&&journey13.room%5===0&&!beaten14(journey13.room)?'К новой главе':'Продолжить')")
edit(245,"'continue16()'", "win&&!g.mode&&journey13.room%5===0&&!beaten14(journey13.room)?'openStory13()':'continue16()'")
edit(2501,'(n+1)/125','Math.min(1,(n+1)/125)')
a[2503]=' const chance=gearChance18(boss,e.elite,story&&beaten14(n)||palace&&journey13.summit)'
// Eclipse and wardrobe
edit(436,'12,0,8]','12,0,8,7]')
edit(550,'skin===9','skin>=9')
edit(370,'o.skin===9','o.skin>=9')
a[2451]+=`
 collections14.push(['Затмение','затмения',8,'#a53c1d','#ffc34e','Клинок|Кираса|Шаг|Шлем|Сердце|Перстень|Наручи|Пояс'])
 passives15.push([7,11,1]);wardrobe15.push([4,5,1,4,2,0,3,3])
 for(const o of [...g.bag,...g.equip])if(o?.star17&&o.r===5)o.skin=10`
cut(3088,3097,source('inventory18.js'))
a[3111]=' mixIds17=[];draw();sound16(ok?3:4);report18(ok,i)'
edit(3271,'Клинок затмения','Часть «Затмения»')
edit(3290,'index===11?', 'index===11||index===0&&num?')
a[3291]="  const o=index===0?eclipse18(art):item(art,r,0,9);if(index!==0){o.star17=index===2;o.locked=true;g.bag.unshift(o)}"
a[3292]="  if(index!==2)name=label(o)"
edit(3305,'deliver17(id===-1?0:1,num,id)','id===-1?fullSet18(num):deliver17(1,num,id)')
cut(3307,3310)
edit(3312,'skin:9','skin:o.index===0?10:9')
edit(3316,'skin:9','skin:i===0?10:9')
a[3346]='  <h2>Затмение</h2><p>Каждый сотый призыв даёт полный комплект из восьми предметов или оранжевый облик на выбор.</p>'
edit(3350,'Внутри цвета','В «Затмении» все восемь слотов равновероятны. Внутри цвета')
// PvE and companions
cut(1832,1852,source('balance18.js'))
edit(1947,'(e.elite||e.boss?Math.max(e.level,g.lv-2):e.level)','foeLevel18(e)')
edit(2239,"+f+'</h2>'","+f+' · Ур. '+foeLevel18(encounter14(1,0,f))+'</h2>'")
edit(729,'Math.round(dmg*(1+.1*(lv-1)))','petPower18(i,lv,true)')
a[743]=' const power=petPower18(i,lv,spec)'
edit(1349,'const list=petList17()','const list=petList17();if(petView18)return list')
edit(1361,'С вами <b>',"С вами <b>'+skinColors16[petTier18[i]]+' · ")
edit(1362,'За три хода', "Бонус ранга · +'+(petTier18[i]*6)+'% к урону питомца и +'+petTier18[i]+'% к здоровью героя. За три хода")
edit(1364,'(26+r[1]*2)','petPower18(i,r[1],false)')
edit(1364,'Синтез спутника','Усилить спутника за духов')
edit(541,'openBench(1)','petPage18(1)')
edit(2171,"'Питомцы','panel(9)'","'Питомцы','petPage18(0)'")
edit(669,'За ранг · ','За усиление · ')
// Only PvE opponents. Healing and barrier loops should not dominate late fights.
a[207]+="\n   const wasHP=x.hp,wasShield=x.shield,wasTime=y.time"
edit(208,',preA={...u},preB={...v}', ';if(x.pve18)limitRecovery18(x,y,wasHP,wasShield,wasTime);const preA={...u},preB={...v}')
edit(749,'Math.ceil(n)),mana','Math.ceil(n*(x.pve18?.76:1))),mana')
edit(759,'x.max*v/100','x.max*v*(x.pve18?.76:1)/100')
edit(2930,'server16.cjs','server18.cjs')
edit(2170,"'Задания','villages15()'","'Задания','journal()'")
edit(1957,'pet=vault.companions[g.pet]||0','pet=(vault.companions[g.pet]||0)+(petTier18[g.pet]||0)')
a[450]="  if(x.pet>=3)x.max=Math.round(x.max*(1+(petTier18[x.pet]||0)/100))\n"+a[450]
edit(2975,'Копии спутника','Духи спутника')
edit(3006,'d.set)','d.set);if(d.set===10&&r===5&&t===0)o.star17=true')
cut(3118,3135,source('companions18.js'))
edit(3281,'const [,caption,r,kind]=','let [,caption,r,kind]=')
edit(3286,'art=randomPet17(random);name=pets[art]',"art=petSummon18(random);r=petTier18[art];name=pets[art]")
edit(3350,'Сектора обозначают виды призов.', 'Если выпал питомец, шанс ранга от серого до оранжевого составляет 42%, 28%, 17%, 9%, 3% и 1% соответственно. В каждом ранге семь равновероятных питомцев.')
edit(2861,'В сложных боях','Уровень врагов в сюжете и Дворце зависит от уровня героя. Они получают часть бонусов вашей экипировки. В сложных боях')
edit(2861,'</p></div>', '</p><p>5. Обменивайте духов на питомцев в лавке. Синтезируйте трёх разных спутников одного ранга, чтобы получить случайного спутника следующего ранга.</p></div>')
// Transparent town HUD
cut(3353,3369,source('town18.js'))
cut(3400,3416)
a[3396]=" const id=k?23:14,name=heroes[id]+(k?' · Письма с заставы':' · Трактир')"
edit(3190,"'Трактир · Мэй'","'Трактир · '+heroes[14]")
edit(3392,"'Почтальон Рин'","'Почтальон · '+heroes[23]")
edit(3449,"'Почта · Рин'","'Почта · '+heroes[23]")
edit(3451,"'Трактир · Мэй'","'Трактир · '+heroes[14]")
a[3435]=' const compass=townIcon17(8)'
const sprite='__PN18_'+(blobs.push(fs.readFileSync('village18.webp').toString('base64'))-1)+'__'
let html=a.slice(1).join('\n').replaceAll('1.7</','1.8</').replace('Атлас движений · 1.7','Атлас движений · 1.8').replace('</body>','<style>.medal18{background-image:url("data:image/webp;base64,'+sprite+'")}\n'+source('style18.css')+'</style></body>')
try{new(require('node:vm').Script)(html.split('<script>')[1].split('</script>')[0])}catch(err){console.error(err.stack.slice(0,550));process.exit(1)}
fs.mkdirSync('.tmp13',{recursive:true});fs.writeFileSync('.tmp13/check18.txt',html)
fs.writeFileSync('builds/AshMoon-1.8.html',html.replace(/__PN18_(\d+)__/g,(_,n)=>blobs[n]))
console.log('AshMoon 1.8',fs.statSync('builds/AshMoon-1.8.html').size)
