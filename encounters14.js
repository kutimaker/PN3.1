const tactics14=[
 ['Пепельный вихрь',0,['delay','freeze','push'],[1,0],'Сбивает темп и жжёт чакру','задержка'],
 ['Грозовая сеть',1,['seal','drain','steal'],[5,6],'Ускоряется и похищает энергию','печать или отток'],
 ['Каменный панцирь',2,['weaken','break'],[7,0],'Восстанавливает щит перед ударом','ослабление или слом щита'],
 ['Ядовитая волна',3,['cleanse','ward','counter'],[2,3],'Отравляет и подавляет лечение','очищение или оберег'],
 ['Солнечный удар',4,['guard','heal','evade'],[4,8],'Копит силу для критического удара','щит, лечение или уклонение']
]
const chiefs14=[22,3,6,26,7,18,31,17,21,20,9,36,32,33,15,2,28,24,1,25,10,11,34,30,37]
function foe14(n){return boss13(n)?chiefs14[Math.floor(n/5)]:ids13[(n*7+Math.floor(n/5)*2+3)%36]}
function enemyPet13(i,n=[journey13.room,g.floor,Math.floor(g.rating/25),i][g.mode]){return 3+((i*11+n*5)%42+42)%42}
function encounter14(mode=g.mode,n=journey13.room,f=g.floor){
 const story=mode===0,palace=mode===1
 const boss=story?boss13(n):palace&&(f%10===0||f===101)
 const elite=!boss&&(story?n%5===3:palace&&f%5===0)
 const level=story?1+Math.floor(n*.24):palace?1+Math.floor(f*.44):mode===2?Math.max(1,Math.floor((g.rating-950)/25)):g.lv
 const kind=story?(Math.floor(n/5)+Math.floor(n/25)+(elite?2:0))%5:(Math.floor(f/5)*3+(f===101?2:1))%5
 const [name,school,traits,skills,effect,role]=tactics14[kind]
 const matches=[native[g.hero]===school,traits.includes(roster12[g.pet].type),skills.every(i=>g.skills.includes(i)&&dojo.ranks[i]>0)]
 const hero=story?foe14(n):palace?ids13[(f*7+3)%36]:mode===2?ids13[((Math.floor(g.rating/25)+3)%36+36)%36]:g.rival
 return {boss,elite,level,kind,name,school,traits,skills,effect,role,matches,hero,legend:(boss||elite)&&level>=16,final:story?n%25===24:palace&&f===101}
}
function opponent(){
 const e=encounter14(),danger=e.boss||e.elite
 // Bosses keep pace with overlevelled players. Rewards use the route's base level.
 const level=danger?Math.max(e.level,g.lv-2):e.level
 const x=fighter(e.hero,level,true)
 if(g.mode===0&&journey13.room<4){x.hp=x.max=175+25*journey13.room;x.atk=21+3*journey13.room;x.minAtk=x.atk-2;x.maxAtk=x.atk+3}
 if(!danger)return x
 const [hero,pet,skills]=e.matches
 const k=e.boss?(e.final?1.15:1):.36
 x.aspect14=e.kind;x.pressure14=k;x.petCounter14=pet;x.techCounter14=skills
 x.hp=x.max=Math.round(x.max*(1+k*((e.final?.68:.34)+(hero?0:1.25))))
 x.shield=Math.round(x.max*k*(pet?.04:.32))
 x.def+=Math.round(k*(hero?50:470))
 x.spd*=1+k*((pet?0:.48)+(skills?0:.24))
 x.atk=Math.round(x.atk*(1+k*((e.final?.30:.12)+(skills?0:.85)+(hero?0:.34))))
 x.minAtk=Math.floor(x.atk*.9);x.maxAtk=Math.ceil(x.atk*1.1)
 x.el=(e.school+1)%5
 return x
}
function hazard14(x,y){
 if(!x.pressure14||x.count%2!==0)return ''
 const k=x.pressure14*(x.petCounter14?.25:1)*(x.techCounter14?.4:1)
 if(x.aspect14===0){y.time+=52*k/y.spd;y.mp=Math.max(0,y.mp-Math.round(16*k))}
 if(x.aspect14===1){x.time-=28*k/x.spd;const v=Math.min(Math.round(30*k),y.mp);y.mp-=v;x.mp=Math.min(x.cap,x.mp+v)}
 if(x.aspect14===2)x.shield=Math.max(x.shield,Math.round(x.max*.22*k))
 if(x.aspect14===3){y.poison=Math.max(y.poison,Math.ceil(3*k));y.wound14=k}
 if(x.aspect14===4)x.nextCrit=Math.ceil(85*k)
 return tactics14[x.aspect14][0]+' · '
}
function counterHint14(e){
 if(!e.boss&&!e.elite)return ''
 const hints=['Герой · '+schools[e.school],'Питомец · '+e.role,e.skills.map(i=>tech[i][0]).join(' + ')]
 return '<div class="counter14"><b>'+e.name+'</b> · '+e.effect+'<div>'+hints.map((s,i)=>'<span class="'+(e.matches[i]?'yes14':'no14')+'">'+(e.matches[i]?'✓ ':'◇ ')+s+'</span>').join('')+'</div></div>'
}
function planTeam14(mode,n,f){
 if(busy)return
 const e=encounter14(mode,n,f),heroes14=ids13.filter(i=>native[i]===e.school),pets14=roster12.map((_,i)=>i).filter(i=>i>=3&&e.traits.includes(roster12[i].type))
 const options=(ids,names,active)=>ids.map(i=>'<option value="'+i+'" '+(active===i?'selected':'')+'>'+names[i]+' · '+(names===heroes?legends[i][4]:petNames[i])+'</option>').join('')
 const map=$('map13').open
 if(map)$('map13').close()
 pop6('Тактика · '+(mode?'Этаж '+f:room13(n)),counterHint14(e)+
 '<p>Родная стихия героя ослабляет броню и запас здоровья врага. Спутник замедляет его и ослабляет щит. Пара изученных техник снижает силу атак.</p>'+
 '<div class="team14"><label>Герой · '+schools[e.school]+'<select id="lead14">'+options(heroes14,heroes,g.hero)+'</select></label><label>Спутник<select id="partner14">'+options(pets14,pets,g.pet)+'</select></label></div>'+
 '<p>В первые ячейки встанут '+e.skills.map(i=>tech[i][0]).join(' и ')+'. Остальные техники сохранят порядок, пока есть место.</p><div class="barrow"><button onclick="closeTeam14('+map+','+n+')">Отмена</button><button class="hot" onclick="applyTeam14('+mode+','+n+','+f+','+map+')">Применить состав</button></div>')
}
function closeTeam14(map,n){$('modal').close();if(map)openStory13(n)}
function applyTeam14(mode,n,f,map){
 const e=encounter14(mode,n,f)
 if(busy||!e.skills.every(i=>dojo.ranks[i]))return notify('Сначала изучи техники в Древе')
 g.hero=+$('lead14').value;g.pet=+$('partner14').value;dojo.school=-1
 g.skills=[...new Set([...e.skills,...g.skills])].slice(0,6)
 draw();closeTeam14(map,n)
}
function battleGuide14(){
 const e=encounter14()
 return e.boss||e.elite?counterHint14(e)+'<button onclick="planTeam14(g.mode,journey13.room,g.floor)">Подобрать отряд</button>':''
}
function gradeCap14(lv){return levels14.filter(n=>lv>=n).length-1}
function drop14(e,z=Math.random()){
 const cap=Math.min(4,gradeCap14(e.level))
 if(e.legend&&z<(e.final?.38:e.boss?.22:.075))return 5
 if(e.boss)return Math.max(0,cap-(z>.88?1:0))
 if(e.elite)return Math.max(0,cap-(z>.62?1:0))
 return Math.max(0,cap-(z<.18?0:z<.66?1:2))
}
function rewards14(win){
 const e=encounter14(),n=journey13.room
 const repeat=g.mode===0&&beaten14(n)||g.mode===1&&journey13.summit
 const gold=win?(45+4*e.level)*(e.boss?3:e.elite?2:1):8
 const xp=win?(repeat?8:e.boss?42:e.elite?29:20):3,dust=win?(g.mode===1?5:2)+(e.boss?8:e.elite?2:0):0,insight=win?2:1
 g.gold+=gold;g.xp+=xp;g.dust+=dust;dojo.insight+=insight
 let msg=win?'Победа!':'Поражение'
 if(g.xp>=100){g.xp-=100;g.lv++;msg+=' · Уровень '+g.lv}
 let loot='',drop
 if(win){
  drop=item(Math.floor(Math.random()*8),drop14(e))
  g.bag.unshift(drop);g.wins++
  if(!g.mode)loot=prize13()
  if(g.mode===1)loot=palaceWin13()
 }
 if(g.mode===2)g.rating+=win?25:-10
 const stack=[[5,gold,'Монеты'],[8,xp,'Опыт'],[4,dust,'Осколки'],[11,insight,'Учение']]
 const icons='<div class="prizes14">'+stack.filter(v=>v[1]).map(([i,v,s],j)=>'<span style="--i:'+j+'">'+product13(i)+'<b>+'+v+'</b>'+s+'</span>').join('')+'</div>'
 const gear=drop?'<button class="found14" style="--r:'+colors[drop.r]+'" onclick="sel='+drop.id+';switchDesk(false)">'+art14(drop)+'<span><b>'+label(drop)+'</b><br>'+rare[drop.r]+' · Ур. '+levels14[drop.r]+' · В сумке ›</span></button>':''
 return {msg,loot:icons+gear+loot+(win?'':counterHint14(e))}
}
