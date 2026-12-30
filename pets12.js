// name, signature, element, passive role, damage %, secondary effect, value
const roster12=`Сокол|Огненный налёт|0|0|68|burn|2
Черепаха|Пульс жизни|3|1|0|heal|12
Лис|Лунный свет|4|2|0|mana|18
Акамару|Волчий клык|1|0|62|delay|17
Паккун|Мёртвая хватка|3|1|38|seal|1
Гамакичи|Синее пламя|0|0|56|burn|3
Тонтон|Жемчужный оберег|3|1|0|ward|16
Кацую|Целебная слизь|4|1|0|cleanse|11
Нинкаме|Панцирный таран|3|1|45|guard|9
Гарага|Ядовитый плевок|0|0|36|poison|2
Голубой змей|Иней духа|4|2|52|drain|14
Аода|Лиловые кольца|3|1|50|delay|32
Нуэ|Грозовое поглощение|2|2|44|steal|18
Медведь Энко|Печать медведя|3|0|70|weaken|15
Гамацу|Водяная пушка|4|0|64|push|21
Кон|Пружинный пинок|1|0|85|haste|10
Ёруити|Шаг молнии|2|0|61|evade|35
Куккапуро|Верный страж|3|1|33|guard|12
Чаппи|Ледяная лента|4|2|38|freeze|29
Ричи|Дух снежной тропы|1|2|0|refresh|12
Пеше|Скользкий след|4|2|34|evade|48
Кару|Пустынный спринт|1|0|57|haste|24
Шушу|Защита дома|3|1|29|counter|13
Лабун|Прилив великана|4|1|68|break|65
Дюгон|Кулак кунг-фу|4|0|95|break|35
Мацугэ|Песчаный вихрь|3|1|49|blind|12
Сурумэ|Чернильный захват|4|2|32|drain|26
Тюнтаро|Тревожная трель|2|2|0|refresh|16
Ворон Касугай|Чёрный приказ|1|0|46|seal|1
Кабурамару|Белая игла|4|0|25|poison|3
Мышь-силач|Рассечение стали|3|0|78|weaken|10
Нэдзуко в коробе|Розовая вспышка|0|1|44|cleanse|6
Отряд воробьёв|Крылатая стая|1|2|42|haste|31
Белый пёс|Светлый след|1|1|49|heal|6
Чёрный пёс|Теневой укус|3|0|76|leech|45
Сова Нуэ|Небесный разряд|2|0|58|freeze|23
Жаба-сикигами|Ловчий язык|4|1|37|delay|44
Макс-слон|Водопад|4|1|64|push|32
Кролик|Заячий мираж|1|2|0|evade|65
Потклин|Счётчик долга|2|2|21|steal|32
Клоун Кайта|Счастливая семёрка|0|0|77|drain|7
Талисман Аллуки|Малое желание|4|2|0|cleanse|15
Лисомедведь Кон|Лесное тепло|3|1|0|ward|19
Майк|Сторожевой рык|3|1|56|blind|16
Муравей-химера|Кислотная капля|1|0|36|weaken|24`.split('\n').map(s=>{let [name,skill,el,role,dmg,type,val]=s.split('|');return {name,skill,el:+el,role:+role,dmg:+dmg,type,val:+val}})
const packs12=['Первые спутники','Наруто','Боруто','Блич','Ван-Пис','Клинок','Магическая битва','Хантер']
const role12=j=>roster12[j]?.role??-1
const group12=j=>j<3?0:1+Math.floor((j-3)/6)
function perk12(i,lv){
 const {type,val:v,dmg}=roster12[i],d=Math.round(dmg*(1+.1*(lv-1)))
 return (d?'Урон '+d+'% силы героя. ':'')+({
 burn:'Ожог на '+v+' х.',heal:'Лечение до '+v+'% HP',mana:'Возвращает до '+v+'% энергии',delay:'Задержка хода врага на '+v+'%',seal:'Печать на один ход',ward:'Щит на '+v+'% HP и снятие ожога',cleanse:'Снимает яд и ожог, лечит до '+v+'% HP',guard:'Щит на '+v+'% HP',poison:'Яд на '+v+' х.',drain:'Сжигает '+v+' энергии',steal:'Переносит до '+v+' энергии',weaken:'Снижает защиту на '+v+'%',push:'Задержка на '+v+'% и сброс уклонения',haste:'Ускорение хода на '+v+'%',evade:'Уклонение +'+v+'% на следующую атаку',freeze:'Задержка на '+v+'% и снятие усиления',refresh:'До '+v+'% энергии и ускорение на 15%',counter:'Щит на '+v+'% HP и снятие яда',break:'Снимает '+v+'% щита',blind:'Точность врага −'+v,leech:'Лечение на '+v+'% нанесённого урона'
 })[type]
}
function petMove(x,y){
 x.petProc=false
 const i=x.pet
 if(i<0||x.hp<=0||y.hp<=0||!x.count||x.assisted12===x.count)return ''
 const spec=x.count%3===2
 if(!spec&&x.count%3!==1)return ''
 x.assisted12=x.count
 const m=roster12[i],lv=dojo.pets[i][1],type=spec?m.type:'bite',v=m.val
 const hp=x.hp,mp=x.mp,prev=y.hp,shield=x.shield,enemyMp=y.mp
 const power=spec?Math.round(m.dmg*(1+.1*(lv-1))):26+2*lv
 if(type==='break')y.shield=Math.floor(y.shield*(100-v)/100)
 if(power){
  const raw=Math.max(1,armor(Math.round(x.atk*power/100),y.def,x.pen)),block=Math.min(y.shield,raw)
  y.shield-=block;y.hp-=raw-block
 }
 const recover=n=>x.hp=Math.min(x.max,x.hp+Math.ceil(n)),mana=n=>x.mp=Math.min(x.cap,x.mp+Math.ceil(n))
 const haste=n=>x.time=Math.max(x.minTime12||0,x.time-n/x.spd)
 if(spec){
  switch(type){
   case 'burn':y.fire=Math.max(y.fire||0,v);y.burn=Math.max(y.burn||0,Math.ceil(x.atk*.18));break
   case 'cleanse':x.fire=x.poison=0;case 'heal':recover(x.max*v/100);break
   case 'refresh':haste(15);case 'mana':mana(x.cap*v/100);break
   case 'push':y.dodge=0;case 'delay':y.time+=v/y.spd;break
   case 'freeze':y.nextCrit=0;y.time+=v/y.spd;break
   case 'seal':y.seal=true;break
   case 'ward':case 'guard':case 'counter':if(type==='ward')x.fire=0;if(type==='counter')x.poison=0;x.shield=Math.max(x.shield,Math.ceil(x.max*v/100));break
   case 'poison':y.poison=Math.max(y.poison||0,v);break
   case 'steal':mana(Math.min(y.mp,v));case 'drain':y.mp=Math.max(0,y.mp-v);break
   case 'weaken':y.def=Math.floor(y.def*(100-v)/100);break
   case 'haste':haste(v);break
   case 'evade':x.dodge=Math.max(x.dodge||0,v/100);break
   case 'blind':y.hit-=v;break
   case 'leech':recover((prev-y.hp)*v/100);break
  }
 }
 const dmg=prev-y.hp,boost=x.hp>hp?'+'+(x.hp-hp)+' HP':x.mp>mp?'+'+(x.mp-mp)+' эн.':x.shield>shield?'+'+(x.shield-shield)+' щит':''
 const text=m.name+' · '+(spec?m.skill:'Атака')+(dmg?' −'+dmg:'')+(boost?' · '+boost:'')+(enemyMp>y.mp?' · −'+(enemyMp-y.mp)+' эн.':'')
 x.petProc={i,spec,dmg,boost,text,support:spec&&!power}
 return ' · '+text
}

