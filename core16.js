const state16=g.rpg16??={village:-1,previous:prior16?g.hero:null,coins:0,skins:{},shards:{},aw:{},wing:-1,wings:Array(9).fill(-1),feathers:0,pity:0,legend:0,rolls:0,history:[],wins:0,boss:0,quests:0,claimed:{},pass:0,cycles:0,events:0,sound:false,styles:{},looks:{},badges:[],title:-1,face:-1,records:{},asc:{},intro:!prior16}
const starters16=[0,2,8,10,4,6,12,38,44],base16=i=>i>=50?i-12:i
const higher16=[0,2,4,6,8,10,...Array.from({length:12},(_,i)=>38+i)]
const rank16=i=>state16.aw[base16(i)]||0
const forms16=['Вихрь рассвета','Печать кометы','Багровое солнце','Сосуд бури','Полная луна','Белый парус']
const techniques16=`Клон|Узумаки|Чакра лиса|Сюрикен|Вихрь|715204
Катон|Змеиный шаг|Амэтэрасу|Глаз змеи|Кирин|1a9580
Поток|Клон молнии|Карма|Рывок|Волна|a02647
Клыки|Камуи|Громовой пёс|Стена земли|Искра|7c024b
Водный круг|Тихий дождь|Зыбь|Поток воды|Солнце|7e5421
Когти|Демон|Цветение крови|Тлеющий след|Очищение|83719e
Стальной кулак|Двойной след|Сосуд|Контрудар|Разлом|8742ad
Красный|Бесконечность|Синий|Телепорт|Пурпурный|824ac7
Зангэцу|Сюнпо|Маска|Разрез луны|Клинок духа|7a284b
Первый танец|Белый лёд|Ледяной щит|Снежный шаг|Холод|4725c6
Пистолет|Воздушный шар|Хлыст|Гатлинг|Воля|728a53
Три меча|Тигр|Стальной блок|Путь асуры|Ураган|b8274a
Сеть|Приманка|Метка зверя|Погоня|Следопыт|4c7a5e
Азарт|Обет|Скачок|Захват|Отдача|82647a
Импульс|Печать силы|Ладонь|Сакура|Регенерация|8273ed
Сеть кидо|Щит крови|Ловушка|Трость|Взрыв|624b17
Шип|Кнут|Костяной щит|Змеиный укус|Погоня|742da8
Мираж туч|Циклон|Гроза|Бриз|Облачный узел|540a6c
Колено|Чёрная нога|Вертел|Пряность|Пируэт|71a935
Рог|Лекарство|Шерсть|Скачок оленя|Тоник|73a2e8
Клык|Чутьё|Кабаний наскок|Крест|Виляние|85abd7
Искра грома|Сверкание|Раскат|Сон|Молния|0a45c7
Жар|Пламенная дуга|Тигр пламени|Стойкость|Угли|17b293
Гвоздь|Молоток|Солома|Шпилька|Шов|7d6c4e
Волк|Нуэ|Жаба|Тень|Слоны|7045b2
Рассечение|Алтарь|Огненная стрела|Проклятие|Разруб|7b16d9
Вороны|Чёрное пламя|Иллюзия|Сусаноо|Зеркало|51c276
Львиная грива|Жаба|Болото|Сендзюцу|Огонь|274361
Багровый взор|Стальной удар|Печать глаза|Огненный шар|Шаг молнии|5821a0
Укус|Змеиный щит|Порыв|Истощение|Шаг мудреца|72ac45
Шипы|Карма: тень|Поглощение|Рука-копьё|Взрыв кармы|b26784
Песок|Сфера песка|Гробница|Бархан|Лавина|4275d8
Ладонь|Восемь точек|Вращение|Лев|Нежный кулак|67a24c
Хвост дракона|Град|Лёд небес|Снежная клетка|Зимний ветер|742c5a
Лепестки|Сэнбон|Занавес|Белая тропа|Ливень|7b25a4
Огненная сеть|Кулак пламени|Маяк|Крест огня|Факел|419a28
Гладь|Водопад|Прилив|Штиль воды|Отлив|27a54e
Доля|Семь долей|Обвал|Сверхурочно|Тупой клинок|7d48b2
Пламя|Драконий шаг|Уголь|Крыло огня|Пожиратель|1a9783
Лев|Водолей|Дева|Овен|Близнецы|743256
Ледяной молот|Копьё льда|Стена льда|Мороз|Лезвие|8724c5
Доспех|Два меча|Колесо|Копьё рыцаря|Смена|2b748a
Ветер неба|Сияние|Исцеление|Барьер ветра|Коготь неба|ae3274
Разряд грома|Молния неба|Громовой шаг|Заряд|Рёв грозы|07a6c2
Антиразрез|Отражение|Меч демона|Чёрный шаг|Прорыв|b27ad8
Перо ветра|Торнадо|Сильф|Порыв духа|Лук ветра|547ac2
Водяная сфера|Поток моря|Щит моря|Вихрь воды|Струя|742ab3
Тёмная луна|Ки|Чёрная дыра|Ночной меч|Кромка|65cb7d
Электрошар|Рывок грома|Когти грома|Искра Лака|Ловушка тока|0a7845
Часы|Обратный ход|Стазис|Миг|Песок времени|4e2a6c`.split('\n').map(s=>s.split('|'))
const tactics16=['Поджог','Барьер','Контроль','Пробитие','Ускорение'],types16=[[1,9],[2,3,14],[4,12,6],[7,11,13],[5,10]]
function kit16(i){
 const row=techniques16[base16(i)]
 return [...row[5]].map(c=>parseInt(c,16))
}
function counter16(i,k){return kit16(i).some(n=>types16[k].includes(n))}
function moveName16(i,s){
 const index=kit16(i).indexOf(s)
 if(index===5)return legends[i][1]
 return (i>=50?'✦ ':'')+(techniques16[base16(i)][index]||legends[i][1])
}
function signature16(x,y,s){
 const slot=x.skills.indexOf(s),q=1+(x.i%7)*.055
 if(slot===0)x.mp=Math.min(x.cap,x.mp+Math.round(2*q))
 if(slot===1)y.def=Math.floor(y.def*(1-.035*q))
 if(slot===2)x.shield+=Math.round(x.max*.017*q)
 if(slot===3)x.time-=.05*q*100/x.spd
 if(slot===4)x.nextCrit=(x.nextCrit||0)+Math.round(4*q)
 return slot===5?.12*q:0
}
function equipHero16(x,enemy){
 x.skills=kit16(x.i);x.ranks=tech.map(()=>1);x.aw16=enemy?0:rank16(x.i)
 if(enemy)return
 const r=skinRank16(x.i),w=state16.wing
 x.wing16=w;x.tier16=state16.wings[w]
 x.max=Math.round(x.max*(1+r*.035+(x.aw16>=2?.06:0)))
 x.atk=Math.round(x.atk*(1+r*.022+(x.aw16>=1?.03:0)))
 if(x.aw16>=3)x.leech14+=3
 if(state16.asc[x.i]){x.spd*=1.05;x.pen+=35}
}
function skills141(x){
 const manual=manual141(),eta=manual?{}:next13(x)
 return '<div class="strip13">'+x.skills.map((id,k)=>{
 const n=manual?(x.seal?'×':10):eta[id]||'·',name=moveName16(x.i,id)
 const title=name+' · '+tech[id][1]+' · '+['Возврат энергии','Ослабление брони','Дополнительный щит','Ускорение','Усиление крита','Бонус урона'][k]
 return `<button class="${!manual&&n===1?'soon13':''}" ${waiting141&&legal141(x,id)?'':'disabled'} data-skill="${id}" onclick="pick141(${id})" title="${title}" aria-label="${title}"><canvas class="sig16" data-hero16="${x.i}" data-k="${k}" width="96" height="96"></canvas><b>${n}</b><small>${name}</small></button>`
 }).join('')+'</div>'
}
function paintIcons16(){
 document.querySelectorAll('.sig16:not([data-ok])').forEach(c=>{
 const i=+c.dataset.hero16,k=+c.dataset.k,ctx=c.getContext('2d')
 const color='#'+book[i][4],bg=ctx.createRadialGradient(49,47,4,48,48,64)
 bg.addColorStop(0,color);bg.addColorStop(1,'#180f21');ctx.fillStyle=bg;ctx.fillRect(0,0,96,96)
 const id=i>=38?magicInk151[i-38][k%3]:k%3===0?80+i:2*i+(k%3-1)
 if(k===5&&extra10[i]?.naturalWidth)ctx.drawImage(extra10[i],3*320,2*320,320,320,-20,-33,142,142)
 else ink12(ctx,id,48,48,105,k%2?1:-1,(k-2)*.22,1)
 c.dataset.ok='1'
 })
}
function init16(){
 collections14.push(['Печать созвездий','созвездий',8,'#47357d','#ffce78','Звезда|Панцирь|Путь|Венец|Око|Орбита|Комета|Эклиптика'])
 passives15.push([8,3,11]);wardrobe15.push([4,2,2,2,1,2,2,4])
 dojo.school=-1;home=true;desk=false
 if(!prior16){g.bag=[];g.equip=types.map((_,i)=>item(i,0,0,0))}
 new MutationObserver(paintIcons16).observe($('hud'),{childList:true,subtree:true})
 window.addEventListener('load',()=>{document.querySelectorAll('.sig16').forEach(c=>delete c.dataset.ok);paintIcons16()})
 g.awake15.forEach((on,k)=>{if(on)state16.aw[38+k]=3});initAudio16();syncCycle16()
}
function continue16(){if(duel15?.event){goHome();events16()}else continue141()}
