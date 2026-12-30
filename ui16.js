const villageNames16=['Огонь','Песок','Вода','Воздух','Земля'],tints16=['#97391b','#965325','#156078','#385583','#78522f']
const accent16=['Долина цветущей сакуры','Караванная площадь','Гавань у водопадов','Крепость над облаками','Город каменных мостов']
const townPins16=[
 [[19,35],[37,59],[47.5,46],[58.5,39],[79,57],[52,79]],
 [[50,34],[36,66],[68,65],[18,49],[76,46],[51,79]],
 [[32,27],[10,54],[92,49],[60,43],[75,56],[48,83]],
 [[57,23],[52,63],[33,42],[69,45],[89,63],[51,84]],
 [[60,24],[65,68],[31,68],[46,51],[14,50],[50,81]]
]
const townUrls16=media16.slice(0,5).map(data=>{
 const bin=atob(data.split(',')[1]),bytes=new Uint8Array(bin.length)
 for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i)
 return URL.createObjectURL(new Blob([bytes],{type:'image/webp'}))
})
function townArt16(i){
 const k=Math.max(0,i),[x,y]=townPins16[k][5]
 return 'background:url('+townUrls16[k]+') center / 100% 100% no-repeat;--wood:'+tints16[k]+';--tx:'+x+'%;--ty:'+y+'%'
}
function sites16(pins){return pins.map(([name,fn],i)=>[name,fn,...townPins16[Math.max(0,state16.village)][i]])}
function heroMenu16(){return '<div class="barrow">'+btn15('Облики и ранги','wardrobe16()')+btn15('Крылья','wings16()')+btn15('Личные техники','details16()')+'</div>'}
function details16(){
 const x=fighter(g.hero,g.lv)
 pop6('Техники · '+heroes[g.hero],x.skills.map((s,k)=>row(moveName16(g.hero,s),tech[s][1]+' · '+['Возврат энергии','Снижение защиты','Щит','Ускорение','Крит','Бонус урона'][k]+(k===5?' · '+legends[x.i][2]:''),'10 энергии','',true).replace('<button','<button disabled')).join('')+ultInfo(g.hero)+heroMenu16())
}
function welcome16(step=0){
 const s=state16
 let content
 if(!step)content=`<div class=intro16><div class="brand16">☾ AshMoon${testing16?" · Тестировщик":""}</div><h2>Шаг 1 из 2 · выберите героя</h2><p>У каждого свои техники. Позже можно менять героя в деревне.</p>${profileButton16()}${s.previous!=null?btn15('Продолжить за '+heroes[s.previous]+' · ур. '+g.lv,'chooseStarter16('+s.previous+')',true):''}<div class="starters16">${starters16.map(i=>`<button onclick="chooseStarter16(${i})">${sprite(i)}<span><b>${heroes[i]}</b><small>${houses[i]}</small><small>${legends[i][1]}</small></span></button>`).join('')}</div></div>`
 else content=`<div class=intro16><h2>${s.village<0?"Шаг 2 из 2 · ":""}${heroes[g.hero]} · выберите деревню</h2><p>Во всех пяти деревнях доступны кузница, лавка, задания, арена и гильдия. Дом можно сменить.</p><div class="villagegrid16">${lands14.map((n,i)=>`<button onclick="moveVillage16(${i})"><div style="${townArt16(i)}"></div><b>${villageNames16[i]}</b><small>${accent16[i]}</small></button>`).join('')}</div>${btn15(s.village<0?'← К героям':'Отмена',s.village<0?'welcome16()':'modal.close()')}</div>`
 pop6(step?'Пять деревень':'Начало пути',content)
}
function chooseStarter16(i){if(state16.village>=0||(!starters16.includes(i)&&i!==state16.previous))return;g.hero=i;welcome16(1)}
function moveVillage16(i){
 if(!lands14[i]||busy)return
 const fresh=state16.village<0
 if(fresh)stock16()[0]=Math.max(1,stock16()[0]);state16.village=i;goHome();sound16(22)
 if(fresh)pop6('Добро пожаловать · '+villageNames16[i],guide16()+'<div class=barrow>'+btn15('Осмотреть деревню','modal.close()')+btn15('Первая миссия','journal()',true)+'</div>')
}
function guide16(){
 return '<div class="note16"><h3>Путь пяти стран</h3><p>1. Откройте задания и выберите комнату. За победы начисляются опыт и ресурсы. В сложных боях учитывайте стихию героя и спутника.</p><p>2. Отключите авто, чтобы выбирать одну из шести личных техник за 10 энергии. Удар вернёт 5. После трёх действий становится доступен ультимейт.</p><p>3. В инвентаре наденьте комплект. Бонусы открываются за 1, 4 и 8 вещей. Получайте облики в призыве и собирайте крылья за камни ✦ и перья.</p><p>4. Побеждайте боссов и проходите новые этажи, чтобы получить монеты призыва ✧. В «Событиях» доступны ежедневные вызовы и бесплатный сезон.</p></div>'
}
function decorate16(){
 const s=state16,root=document.documentElement

 root.dataset.village=s.village
 root.classList.toggle('evolved16',!!s.asc[g.hero])
 root.style.setProperty('--look16',colors[skinRank16(g.hero)])
 const costume=s.looks[base16(g.hero)]??-1
 root.classList.toggle('season16',costume>=0)
 root.style.setProperty('--shift16',((s.asc[g.hero]?(higher16.indexOf(g.hero)+1)*37:0)+(costume>=0?20+costume*21:0))+'deg')
 root.style.setProperty('--aura16',costume>=0?'hsl('+costume*21+' 100% 68%)':s.asc[g.hero]?'#ffb444':colors[skinRank16(g.hero)])
 if(home&&!desk){
  const p=document.querySelector('.sky15 button:first-child')
  if(p){
   if(s.face>=0)p.querySelector('.sprite').outerHTML=sprite(faces16[s.face])
   if(s.title>=0)p.querySelector('span:last-child').insertAdjacentHTML('beforeend','<small> · '+titles16[s.title]+'</small>')
  }
  document.querySelector('.quick15')?.insertAdjacentHTML('afterbegin',btn15('События · '+s.paid+'/50','events16()',true)+btn15('Крылья','wings16()')+btn15('Хроника','collection16()')+btn15('Онлайн','network16()')+btn15(villageNames16[s.village]||'Дом','welcome16(1)'))
 }
 if(s.village<0&&!$('modal').open)welcome16()
 playTheme16()
}
$('modal').addEventListener('close',()=>{if(state16.village<0)welcome16()})
function wallet16(){
 return `${testing16?'<button id="admin16" onclick="admin16()">Админ</button>':'<button id="tester16" onclick="switchProfile16()" title="Открыть тестовый аккаунт">Тест</button>'}<button id="audio16" aria-label="Звук" aria-pressed="${state16.sound}" onclick="toggleAudio16()">${state16.sound?'🔊':'🔇'}</button><button class=tokens16 onclick="summon16()" title="Монеты призыва">✧ ${state16.coins}</button>`
}
let theme16,lastTheme16=-1,fx16,ctx16
function playTheme16(){
 if(!state16.sound){theme16?.pause();return}
 const index=home||desk?[0,0,2,1,2][state16.village]||0:g.mode===1?2:1
 if(index!==lastTheme16){theme16?.pause();lastTheme16=index;theme16=new Audio(media16[index+5]);theme16.loop=true;theme16.volume=.27}
 if(theme16.paused)theme16.play().catch(()=>{})
}
function sound16(n){
 if(!state16.sound||!fx16||!ctx16)return
 const src=ctx16.createBufferSource(),gain=ctx16.createGain(),now=ctx16.currentTime
 src.buffer=fx16;src.connect(gain);gain.connect(ctx16.destination)
 gain.gain.setValueAtTime(.36,now);gain.gain.exponentialRampToValueAtTime(.001,now+.93)
 src.start(now,n,.97)
}
function cue16(x,first){sound16(x.cast===2?25:x.cast?[12,14,10,16,13][x.el]:[7,8,16][x.i%3])}
function initAudio16(){
 document.addEventListener('prepareSound16',()=>{if(!ctx16){ctx16=new AudioContext();fetch(media16[8]).then(r=>r.arrayBuffer()).then(b=>ctx16.decodeAudioData(b)).then(b=>{fx16=b;sound16(0)}).catch(()=>{})}})
 document.addEventListener('click',e=>{
  if(!state16.sound)return
  if(!ctx16){ctx16=new AudioContext();fetch(media16[8]).then(r=>r.arrayBuffer()).then(b=>ctx16.decodeAudioData(b)).then(b=>fx16=b).catch(()=>{})}
  if(ctx16.state==='suspended')ctx16.resume()
  playTheme16()
  const b=e.target.closest('button')
  if(!b)return
  const fn=b.getAttribute('onclick')||''
  const q=['modal.close','buy','equip','sale','tower','panel(1)','panel(9)','switchDesk','toggle','chest','guild','villages','journal','fast','pick','trade','map','panel(7)','exchange','open','demo','gallery','fuse','spar','donate']
  sound16([1,2,3,4,25,22,11,15,0,18,23,24,22,14,5,2,22,5,3,22,9,22,16,6,23][q.findIndex(x=>fn.includes(x))]||0)
 },true)
}
function toggleAudio16(){
 state16.sound=!state16.sound;persist();playTheme16()
 $('audio16').textContent=state16.sound?'🔊':'🔇';$('audio16').setAttribute('aria-pressed',String(state16.sound))
 if(state16.sound)document.dispatchEvent(new CustomEvent('prepareSound16'))
}
