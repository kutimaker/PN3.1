// Rebuild 1.8.1 from the archived, immutable 1.8 release.
const fs=require('node:fs'),crypto=require('node:crypto')
process.chdir(__dirname)
const raw=fs.readFileSync('builds/AshMoon-1.8.html')
if(crypto.createHash('sha256').update(raw).digest('hex')!=='c861cd3a8442dd15b760c45bf4cb88630b70cccedefc4a78f839e376e21aaf6a')throw Error('Нужна исходная сборка 1.8')
const blobs=[],a=['',...raw.toString().replace(/[A-Za-z0-9+/]{200,}/g,s=>'__PN181_'+(blobs.push(s)-1)+'__').split(/\r?\n/)]
const source=f=>fs.readFileSync(f,'utf8').trim().replaceAll('\r\n','\n')
function edit(n,from,to){if(!a[n].includes(from))throw Error(n+' '+from);a[n]=a[n].replaceAll(from,()=>to)}
a.fill('',312,444)
for(const i of [706,766,1307,1710,2655])a[i]=''
edit(1248,'<67','<62')
edit(153,"+' из 65'","+' из '+ids13.length")
edit(3291,',62,63]',']')
edit(3292,',64,65]',']')
edit(3293,'25,66,','25,')
edit(2537,'num(i,0,66)','num(i,0,61)')
edit(2846,'k>=62?null:','')
edit(2493,'guard18(f)>=62?', 'f===101||f%10===0?')
a[2026]=`function foe14(n){
 if(!boss13(n))return ids13[(n*7+Math.floor(n/5)*2+3)%36]
 const chapter=Math.floor(n/5)
 return chiefs14[chapter<25?chapter:(chapter*7+6)%25]
}
function guard18(f){return f===101?25:f%10===0?chiefs14[(f/10*3)%25]:ids13[(f*7+3)%36]}`
a[2059]=a[2060]=''
edit(2061,'-threat','')
edit(1989,'Стражи затмения','Пять печатей')
edit(1869,'След Кагари','Тлеющая почта')
edit(1871,'Кагари сбросила маску. Под ней испуганное лицо девочки.','Под маской пусто. К ободку привязана веточка с печатью почты.')
edit(1872,'Лиса ищет дерево, где спрятана память о её доме.','Гонцы ищут дерево, в котором спрятаны пропавшие письма.')
a[1873]=" ['Первый договор','Столбы|Скат|Красный мост|Горн|Угольная печать','Пламя уже лижет канаты красного моста. Доставь письма до того, как рухнет настил.','Сакура нашла огненную печать в почтовой сумке. Ветер уносит чертёж за границу.'],"
edit(1874,'Пыльный вал|Сирокко','Пыльный вал|Поющие дюны')
edit(1874,'Сирокко прячет чертёж под дюнами, но выдаёт себя свистом.','Песок засыпал чертёж. Из ущелья доносится тонкий свист.')
edit(1878,'Шпиль|Сирокко','Шпиль|Ось времени')
edit(1878,'Сирокко кормит мельницу потерянными годами путников.','Мельница крадёт годы у каждого, кто проходит под её крыльями.')
edit(1879,'Плот|Минамо','Плот|Пустой причал')
edit(1882,'Голос Минамо','Зов глубины')
edit(1883,'Кораллы|Минамо','Кораллы|Водоворот')
edit(1883,'Минамо предлагает вернуть всех в обмен на твоё имя.','На куполе проступают имена рыбаков. Сотри их, пока прилив не скрыл надпись.')
edit(1884,'Перевал|Райко','Перевал|Сосуд грозы')
edit(1884,'Райко собирает каждый раскат в кувшин.','Каждый раскат заперт в медном кувшине.')
edit(1886,'В одном из окон Кагари видит родной дом.','Из окна летят письма с завтрашней датой.')
edit(1887,'Райко поднимает кувшин над головой.','На кувшине появилась трещина.')
edit(1888,'Купол грозы|Райко','Купол грозы|Колокол')
edit(1888,'Внизу просыпается Зодчий.','Внизу трескается скала.')
a[1889]=" ['Цена камня','Трещина|Пыль|Зубцы|Разлом|Подножие','Под скалой работает древний подъёмник. Если цепи лопнут, город погребёт пять стран.','В основании скалы зияют пять гнёзд для печатей.'],"
edit(1890,'Кагари узнаёт дорогу к своему дому.','Нобара узнаёт дом с почтовой открытки.')
edit(1891,'сестра Кагари','смотрительница почты')
edit(1892,'Тень Гранита','Фундамент')
edit(1892,'Осталось убедить Зодчего отпустить его.','Осталось запустить подъёмник.')
a[1893]=" ['День, которого не было','Колонны|Пять гнёзд|Сердце скалы|Новый мост|Первый рассвет','Треснула последняя цепь. Вставь пятую печать, пока площадь не ушла под землю.','Вместо грохота раздался звон почтового колокольчика. На рассвете Нобара получила первое письмо с другого берега.']"
a[1903]=" ['Укрыть гонцов','Перехватить подделки','Гонцы отвели стражу.','На печати назначена награда.'],"
a[1938]+='\nconst redirect181=i=>[3,11,0,1,7][i-62]??i;g.hero=redirect181(g.hero);g.rival=redirect181(g.rival)'
a[3296]+='\n'+source('strength181.js')+'\n'+source('migrate181.js')
edit(3857,'init16();init17();','init16();migrate181();init17();')
edit(129,'enemy=false','enemy=false,level181')
edit(132,'},enemy)','},enemy,level181)')
edit(574,'function enhance(x,enemy)','function enhance(x,enemy,level181)')
a[584]+='\n  applyPlus181(x,level181??plus181(x.i))'
edit(2048,'player=fighter(g.hero,g.lv)','player=fighter(g.hero,g.lv,false,0)')
edit(2211,'suit=vault.suits[g.hero]+','suit=plus181(g.hero)+vault.suits[g.hero]+')
edit(3345,'(g.hero===i?1:0)','reserve181(i)')
edit(3346,'Number(g.hero===i)','reserve181(i)')
a[3347]+='\n if(focus181!==null)return panel181()'
edit(3354,'</h3><div class="tabs18">','</h3>${mode181()}<div class="tabs18">')
edit(3355,'Последняя копия надетого облика защищена.','Последняя копия надетого или усиленного облика защищена.')
edit(3355,'Эти облики нельзя потратить на синтез.','Три одинаковые копии можно усилить на +1.')
edit(3360,'{mixTier17=r','{focus181=null;mixTier17=r')
for(const i of [3341,3349,3363])edit(i,'${heroes[i]}','${skinName181(i)}')
for(const i of [3839,3846,3617])edit(i,'${heroes[g.hero]}','${skinName181(g.hero)}')
edit(2847,'${heroes[g.hero]} · ${n}/3','${skinName181(g.hero)} · Пробуждение ${n}/3')
edit(2847,'</b><p>', '</b>${gains181(g.hero)}<p>')
edit(2395,'+heroes[x.i]+', '+(right?heroes[x.i]:skinName181(x.i))+')
edit(702,"+h[0]+' · Ур.","+skinName181(g.hero)+' · Ур.")
edit(753,"+h[3]+' · '","+h[3]+suffix181(i)+' · '")
edit(788,"+heroes[x.i]+' · Облик +'", "+skinName181(x.i)+' · Подготовка +'")
let html=a.slice(1).join('\n').replaceAll('1.8</','1.8.1</').replace('Атлас движений · 1.8','Атлас движений · 1.8.1').replace('</body>',()=>'<style>'+source('strength181.css')+'</style></body>')
if(/Кагари|Сирокко|Минамо|Райко|Гранит|wardens18|installFoes18/i.test(html))throw Error(html.match(/.{0,45}(Кагари|Сирокко|Минамо|Райко|Гранит|wardens18|installFoes18).{0,55}/gi).join('\n'))
try{new(require('node:vm').Script)(html.split('<script>')[1].split('</script>')[0])}catch(err){console.error(err.stack.slice(0,550));process.exit(1)}
fs.mkdirSync('.tmp13',{recursive:true});fs.writeFileSync('.tmp13/check181.txt',html)
fs.writeFileSync('builds/AshMoon-1.8.1.html',html.replace(/__PN181_(\d+)__/g,(_,n)=>blobs[n]))
console.log('AshMoon 1.8.1',fs.statSync('builds/AshMoon-1.8.1.html').size)
