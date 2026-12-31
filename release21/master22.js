// The village school belongs to the player. Outfits keep their own awakening.
const disciplines22=[
 ['Клинок','Атака','atk',1.5,'#ffb78e','M6 25 22 9l6-4-3 7-16 16M5 18l9 9M4 29l5-5'],
 ['Сердце','Здоровье','max',2,'#9ce1be','M16 27 5 16C-2 6 10 1 16 9 22 1 34 6 27 16Z M6 16h6l3-5 3 10 3-5h6'],
 ['Доспех','Защита','def',2.5,'#95caff','M16 3 4 8v7q1 9 12 14 11-5 12-14V8Z M16 4v24M5 12h22']
]
const milestones22=[25,50,100,150,200]
const prices22=[200,500,1000,1800,3000,1800,2100,2400,2700,3000]
const trials22=[
 ['Алые ворота',[62,74,96],'Печать огня','Каждый третий ход стража поджигает героя на два хода. Оберег снимает ожог.'],
 ['Поющие барханы',[70,88,99],'Песчаная броня','В начале схватки у стража есть щит на 16% от его здоровья. Питомцы со сломом щита помогут пробиться.'],
 ['Храм прилива',[63,81,100],'Живая вода','При первом падении здоровья ниже половины страж восстанавливает 12% HP. Сохраните сильную технику для добивания.'],
 ['Грозовой пик',[79,93,107],'Раскат грома','На третьем ходу страж ускоряется на 12%. Задержка хода даст вам время.'],
 ['Трон из обсидиана',[85,95,109],'Каменное сердце','Каждые три хода страж возобновляет щит на 7% здоровья. Ускорение поможет обойти защиту.']
]
function mastery22(){
 return g.master22??={ranks:[0,0,0],wins:0,marks:0,losses:0}
}
function benefit22(x){
 const ranks=g.master22?.ranks
 if(!ranks)return
 disciplines22.forEach(([, ,key,percent],j)=>{x[key]=Math.round(x[key]*(1+percent*ranks[j]/100))})
}
function stage22(){
 const {wins}=mastery22(),pos=wins%15,land=Math.floor(pos/3),stage=pos%3,lap=Math.floor(wins/15)
 const [name,roster,rule,hint]=trials22[land]
 return {wins,land,stage,lap,name,rule,hint,i:roster[stage],pos}
}
function lessonCost22(j){
 const m=mastery22(),r=m.ranks[j],need=r<5?milestones22[r]:250
 return {r,need,cost:prices22[r],mark:r>=5?1:0,locked:r>=10||(!testing16&&journey13.cleared<need)}
}
function learn22(j,expected){
 if(busy||!Number.isInteger(j)||!disciplines22[j])return
 const m=mastery22(),{r,cost,mark,locked}=lessonCost22(j)
 if(locked||r!==expected||g.gold<cost||m.marks<mark)return
 g.gold-=cost;m.marks-=mark;m.ranks[j]++
 draw();school22(0,disciplines22[j][1]+' · +'+(m.ranks[j]*disciplines22[j][3]).toLocaleString('ru-RU')+'%')
}
function masterTask22(task){
 const d=stage22()
 return task('Путь мастера · '+d.pos+'/15',d.name,heroes[d.i]+' · круг '+(d.lap+1),'school22(1)')
}
function school22(tab=testing16||journey13.cleared>=250?1:0,message=''){
 if(busy)return
 const m=mastery22(),d=stage22(),open=testing16||journey13.cleared>=250
 const panel=tab?trialPage22(d,open):trainingPage22()
 pop6('Путь мастера',`<section id=school22 class=brief21>
 <div class=top22><div><small>${open?'КРУГ '+(d.lap+1)+' · '+d.pos+' / 15':'СЮЖЕТ · '+journey13.cleared+' / 250'}</small><h2>${skinName181(g.hero)} · ур. ${g.lv}</h2></div>
 <div class=bank22><b>${g.gold.toLocaleString('ru-RU')} ◉</b><span>Знаки мастера · ${m.marks}</span></div></div>
 <div class=tabs22>${btn15('Тренировка','school22(0)',!tab)}${btn15('Испытания','school22(1)',!!tab)}</div>
 ${testing16&&journey13.cleared<250?'<p class=good22>Тестовый доступ · сюжетный прогресс не меняется.</p>':''}${message?'<p class=good22 role=status>'+message+'</p>':''}${panel}</section>`)
 $('modal').scrollTop=0
}
function trainingPage22(){
 const f=fighter(g.hero,g.lv)
 const rows=disciplines22.map(([name,attr,key,pct,color,path],j)=>{
  const {r,cost,mark,locked,need}=lessonCost22(j)
  const lack=cost>g.gold||mark>mastery22().marks
  const title=r===10?'Изучено ✓':locked?'После '+need+' комнат':cost.toLocaleString('ru-RU')+' ◉'+(mark?' + 1 знак':'')
  return `<article class=lesson22 style="--ink:${color}"><svg viewBox="0 0 32 32" aria-hidden=true><path d="${path}"/></svg>
   <div><b>${name} · ${r}/10</b><div class=runes22>${prices22.map((_,i)=>'<i class="'+(i<r?'lit22':'')+'"></i>').join('')}</div>
   <span>${attr} · ${f[key]}<br>+${(r*pct).toLocaleString("ru-RU")}%${r<10?' → +'+((r+1)*pct).toLocaleString("ru-RU")+'%':''}</span></div>
   ${btn15(title,'learn22('+j+','+r+')',!locked&&!lack,locked||lack)}</article>`
 }).join('')
 return `<p>Тренировки действуют на все облики. Ступени открываются после 25, 50, 100, 150 и 200 комнат. С шестой нужны знаки за испытания.</p>
 <div class=lessons22>${rows}</div><div class=barrow>${btn15('Снаряжение','gear21()')}${btn15('Подземелья','depths21()')}${btn15('Карта','journal()')}</div>`
}
function trialPage22(d,open){
 const m=mastery22(),ready=world17.energy>=10
 const route=lands14.map((name,i)=>`<span class="${i<d.land?'done22':i===d.land?'here22':''}">${name}<b>${i<d.land?'✓':i===d.land?d.stage+'/3':'—'}</b></span>`).join('')
 return `<div class=route22>${route}</div><div class=arena22 style="--land:url('${townUrls16[d.land]}')">
 <div><small>${d.name.toUpperCase()} · ${d.stage+1} / 3</small><h2>${heroes[d.i]}</h2><b>${d.rule}</b></div>${sprite(d.i)}</div>
 ${open?`<p>${d.hint}</p>
 <div class=prize22>Знак мастера ×1　·　${420+120*d.stage} ◉${d.stage===2?'　·　'+(d.pos===14?5:1)+' ✧':''}</div>
 <p>${d.lap?'Круг '+(d.lap+1)+' · противники сильнее. ':''}${m.losses?'Разведка · −'+Math.min(20,m.losses*4)+'% к атаке и здоровью стража. ':''}За поражение энергия не списывается.</p>
 <div class=barrow>${btn15(ready?'В бой · 10 ⚡':'В трактир',ready?'trial22('+d.wins+')':'food17()',true)}${btn15('Питомцы','panel(9)')}${btn15('Тренировка','school22(0)')}</div>
 ${m.ranks.every(v=>v===10)?'<p>Все тренировки завершены. Обменяйте три знака на монеты призыва.</p><div class=barrow>'+btn15('3 знака → 1 ✧','exchange22('+m.marks+',0)',false,m.marks<3)+btn15('3 знака и 1 500 ◉ → 2 ✧','exchange22('+m.marks+',1)',true,m.marks<3||g.gold<1500)+'</div>':''}`:
 `<p>Завершите 250 сюжетных комнат, чтобы сразиться с пятнадцатью стражами. За каждую победу вы получите знак мастера. После финала начнётся новый круг.</p>${btn15('К сюжету · '+journey13.cleared+'/250','journal()',true)}`}`
}
function exchange22(expected,extra){
 const m=mastery22()
 if(busy||m.marks!==expected||m.marks<3||!m.ranks.every(v=>v===10))return
 if(![0,1].includes(extra)||g.gold<1500*extra)return
 m.marks-=3;g.gold-=1500*extra;state16.coins+=1+extra;draw();school22(1,'Монеты призыва +'+(1+extra)+' ✧')
}
function trial22(expected){
 const d=stage22()
 if(busy||(!testing16&&journey13.cleared<250)||d.wins!==expected)return
 fight15(2,{...d,kind:'master',event:8,key:'master-'+d.wins,name:d.name,l:g.lv,coins:d.pos===14?5:d.stage===2?1:0,factor:1})
}
function masterBoss22(x,d){
 const f=fighter(g.hero,g.lv,false,0)
 // Compensate for differences between the guardians' signature attacks.
 const curve=[1.055,1.06,1.09,1.09,1.09,1.00,1.085,1.11,1.04,1.055,1.065,1.12,1.15,1.11,1.13]
 const pressure=(curve[d.pos]+Math.min(6,d.lap)*.018)*(1-Math.min(.2,mastery22().losses*.04))
 x.max=Math.round((f.max*.84+x.max*.16)*pressure)
 x.atk=Math.round((f.atk*.84+x.atk*.16)*pressure)
 x.def=Math.round(f.def*.78+x.def*.19)
 x.spd=Math.min(f.spd*.98,x.spd)
 x.hit=Math.round((f.hit+x.hit)/2);x.pen=Math.round(f.pen*.7)
 x.pve18=true;x.trial22=d.land+1
 if(x.trial22===2)x.shield=Math.round(x.max*.16)
}
function masterTurn22(x,y){
 if(!x.trial22)return
 if(x.trial22===3&&!x.tide22&&x.hp<=x.max/2){x.hp+=Math.ceil(x.max*.12);x.tide22=true}
 if((x.count+1)%3)return
 if(x.trial22===1){y.fire=Math.max(2,y.fire);y.burn=Math.max(y.burn||0,Math.round(x.atk*.16))}
 if(x.trial22===4&&x.count===2){x.spd*=1.12;x.interval=Math.round(100000/x.spd)}
 if(x.trial22===5)x.shield=Math.max(x.shield,Math.round(x.max*.07))
}
function masterResult22(win,d){
 const m=mastery22()
 if(d.wins!==m.wins)return ''
 if(!win){m.losses=Math.min(5,m.losses+1);return '<p>Разведка · следующий бой станет легче. Энергия сохранена.</p>'}
 m.wins++;m.losses=0;m.marks++
 delete state16.claimed[d.key]
 return '<p class=good22>Знак мастера +1 · всего '+m.marks+'</p><p>'+(d.pos===14?'Круг пройден! Открыт следующий круг.':'Следующий страж · '+heroes[stage22().i])+'</p>'
}
