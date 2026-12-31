(()=>{
 'use strict'
 const slot=location.hash==='#test'?'test':'main',label=slot==='main'?'Основной':'Тестовый',other=slot==='test'?'Основной':'Тестовый'
 const by=id=>document.getElementById(id),gate=by('cloudView'),badge=by('cloudStatus'),address='/progress/'+slot
 const el=(tag,text,css='')=>{const e=document.createElement(tag);e.className=css;e.textContent=text;return e}
 const note=t=>el('p',t)
 const btn=(text,fn,primary=false)=>{const b=el('button',text,primary?'primary':'');b.onclick=fn;return b}
 const show=(title,...children)=>{
  gate.replaceChildren(el('small','ASHMOON  ·  '+label.toUpperCase()+' ПРОФИЛЬ'),el('h2',title),...children)
  if(!gate.open)gate.showModal()
 }
 const state=(text,mode='')=>{badge.textContent=text;badge.dataset.mode=mode}
 const key='ashmoon-cloud19-'+slot
 let rev=0,stamp=0,last='',pending='',active=false,halt=false,sending=null,timer,changed=false,ready=false,checking=false
 const store=()=>{try{if(pending)localStorage.setItem(key,JSON.stringify({rev,body:pending}));else localStorage.removeItem(key)}catch{}}
 const summary=g=>'Уровень '+g.lv+' · сюжет '+g.journey13.cleared+'/250 · этаж '+g.floor
 function download(body){
  if(!body)return
  const blob=new Blob([JSON.stringify({ashmoon:19,slot,game:JSON.parse(body)})],{type:'application/json'})
  const a=el('a','');a.href=URL.createObjectURL(blob);a.download='AshMoon-'+slot+'-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 async function call(body,closing=false){
  const r=await fetch(address,body?{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:closing&&new Blob([body]).size<60000,cache:'no-store'}:{cache:'no-store'})
  if(r.status===401||r.redirected)throw Error('Войдите в тот же аккаунт ChatGPT и обновите страницу.')
  const result=await r.json()
  if(!r.ok)throw Object.assign(Error(result.error),{status:r.status})
  return result
 }
 function conflict(){
  halt=true;clearTimeout(timer);state('Есть новая версия','warn')
  show('Игра открыта на другом устройстве',note('Облачное сохранение новее. Вы можете скачать здешнюю копию перед загрузкой свежей версии.'),
   btn('Загрузить из облака',()=>{try{localStorage.removeItem(key)}catch{}location.reload()},true),
   btn('Скачать эту копию',()=>download(pending||last)))
 }
 async function flush(closing=false){
  if(!active||halt||!pending||checking||document.hidden&&!closing)return
  if(sending)return sending
  const body=pending
  state('Сохраняю…')
  sending=(async()=>{
   try{
    const saved=await call('{"rev":'+rev+',"game":'+body+'}',closing)
    rev=saved.rev;stamp=saved.updated;last=body
    if(pending===body)pending=''
    store();state('Сохранено','ok')
   }catch(e){
    if(e.status===409)return conflict()
    state(e.status===422?'Проверьте данные':'Нет связи','warn')
   }finally{
    sending=null
    if(!halt&&pending&&!document.hidden){clearTimeout(timer);timer=setTimeout(flush,last===body?300:5000)}
   }
  })()
  return sending
 }
 window.cloudSave19=game=>{
  if(!active||halt||game.rpg16?.village<0)return
  const data=JSON.stringify(game)
  if(data===pending||(!pending&&data===last))return
  pending=data;store();clearTimeout(timer);timer=setTimeout(flush,420)
  if(!document.hidden)state('Сохраняю…')
 }
 async function refresh(){
  if(!active||halt||checking||document.hidden)return
  if(sending)await sending
  checking=true
  try{
   const r=await call()
   if(r.rev>rev){
    if(pending&&pending!==JSON.stringify(r.game))return conflict()
    halt=true;location.reload();return
   }
   if(!pending)state('Сохранено','ok')
  }catch{state('Нет связи','warn')}
  finally{checking=false;if(pending&&!halt)flush()}
 }
 function swap(){
  if(active)return goOther()
  location.hash=slot==='test'?'main':'test';location.reload()
 }
 async function goOther(){
  if(sending)await sending
  if(pending)await flush()
  if(pending||halt)return
  location.hash=slot==='test'?'main':'test'
 }
 window.swapCloud19=swap
 function start(game){
  if(active)return
  if(game)localStorage.setItem('ashmoon-slot19-'+slot,JSON.stringify(game))
  else localStorage.removeItem('ashmoon-slot19-'+slot)
  ready=!!game;active=true;gate.close();document.body.classList.add('playing19')
  state(game?'Сохранено':'Новая игра','ok')
  const code=el('script','');code.src='./assets/game19.js'
  code.onload=()=>{if(document.readyState==='complete')window.dispatchEvent(new Event('load'))}
  code.onerror=()=>show('Не удалось загрузить игру',btn('Повторить',()=>location.reload(),true))
  document.body.appendChild(code)
 }
 async function apply(game){
  if(halt)return
  const body=JSON.stringify(game)
  try{
   show('Переносим героя…')
   const r=await call('{"rev":'+rev+',"game":'+body+'}')
   rev=r.rev;last=body;pending='';store()
   if(active){halt=true;location.reload()}else start(game)
  }catch(e){if(e.status===409)return conflict();show('Перенос не завершён',note(e.message),btn('Назад',menu))}
 }
 function review(file){
  const g=file?.game
  if(file?.ashmoon!==19||file.slot!==slot||!g?.rpg17?.skins||!g?.journey13||!Number.isInteger(g.lv)||g?.rpg16?.village<0){
   show('Сохранение не подходит',note('Выберите файл AshMoon 1.9. Профиль в файле должен совпадать с выбранным.'),btn('Назад',menu));return
  }
  show('Загрузить этого героя?',note(summary(g)),note(rev?'Будет заменено текущее облачное сохранение. Сначала скачайте его копию.':'Локальная копия на компьютере останется у вас.'),
   ...(last?[btn('Скачать текущую копию',()=>download(last))]:[]),btn('Сохранить в облаке',()=>apply(g),true),btn('Отмена',menu))
 }
 const input=el('input','');input.type='file';input.accept='.json,application/json'
 input.onchange=async()=>{try{const f=input.files[0];if(!f)return;if(f.size>1250000)throw Error();review(JSON.parse(await f.text()))}catch{review(null)}finally{input.value=''}}
 let bridge
 window.addEventListener('message',e=>{
  if(e.origin!=='http://127.0.0.1:3160'||!bridge||e.source!==bridge||e.data?.slot!==slot||e.data?.ashmoon!==19)return
  bridge=null;review(e.data)
 })
 function transfer(){
  show('Перенос с компьютера',note('Откройте эту страницу на компьютере в том же браузере, где играли. Выберите своего героя в открывшейся вкладке.'),btn('Открыть локальное сохранение',()=>{bridge=window.open('http://127.0.0.1:3160/transfer#'+slot,'_blank')},true),
   note('Если вкладки не связались, скачайте там файл сохранения и выберите его здесь.'),btn('Выбрать файл',()=>input.click()),btn('Назад',menu))
 }
 function menu(){
  if(halt)return conflict()
  if(!active){
   show('Пять стран',note('На этом профиле пока нет облачного сохранения. Можно перенести героя с компьютера или начать новую игру.'),
    btn('Перенести с компьютера',transfer,true),btn('Начать игру',()=>start(null)),btn(other+' профиль',swap))
   return
  }
  show('Облачное сохранение',note(pending?'Отправка не завершена. Дождитесь отметки «Сохранено».':stamp?'Последняя запись · '+new Date(stamp).toLocaleString('ru-RU'):'Выберите героя и деревню, чтобы сохранить игру.'),
   btn('Вернуться в игру',()=>gate.close(),true),btn('Синхронизировать',async()=>{gate.close();await refresh()}),
   ...((pending||last)?[btn('Скачать копию',()=>download(pending||last))]:[]),
   btn('Перенести с компьютера',transfer),btn(other+' профиль',swap))
 }
 gate.oncancel=e=>{if(!active||halt)e.preventDefault()}
 by('cloudControl').onclick=menu
 document.addEventListener('visibilitychange',()=>{if(document.hidden)queueMicrotask(()=>flush(true));else refresh()})
 window.addEventListener('pagehide',()=>queueMicrotask(()=>flush(true)))
 window.addEventListener('online',refresh)
 window.addEventListener('pageshow',e=>{if(e.persisted)refresh()})
 setInterval(refresh,35000)
 async function boot(){
  try{
   const r=await call();rev=r.rev;stamp=r.updated;last=r.game?JSON.stringify(r.game):''
   const old=JSON.parse(localStorage.getItem(key)||'null')
   if(old?.body&&old.body!==last){
    pending=old.body
    if(old.rev!==rev)return conflict()
    return apply(JSON.parse(pending))
   }
   store()
   if(r.game)start(r.game);else menu()
  }catch(e){show('Облако недоступно',note('Проверьте соединение и вход в ChatGPT. Сохранения не изменены.'),btn('Повторить',boot,true))}
 }
 boot()
})()
