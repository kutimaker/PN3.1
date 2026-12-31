(()=>{
 'use strict'
 const slot=location.hash==='#test'?'test':'main',label=slot==='main'?'Основной':'Тестовый',other=slot==='test'?'Основной':'Тестовый'
 const by=id=>document.getElementById(id),gate=by('cloudView'),badge=by('cloudStatus'),address='/progress/'+slot
 const el=(tag,text,css='')=>{const e=document.createElement(tag);e.className=css;e.textContent=text;return e}
 const note=t=>el('p',t)
 const btn=(text,fn,primary=false)=>{const b=el('button',text,primary?'primary':'');b.onclick=fn;return b}
 const link=(text,url)=>{const a=el('a',text,'auth24');a.href=url;a.target='_top';return a}
 const mainURL=location.origin+'/#main'
 window.inviteFriends24=()=>invite(true)
 function invite(fromArena=false){
  const field=el('input','');field.readOnly=true;field.value=mainURL;field.setAttribute('aria-label','Ссылка для друзей')
  const info=note('Друг создаёт аккаунт AshMoon, выбирает героя и нажимает «Онлайн» в городе. Когда вы оба на арене, нажми «Вызвать» рядом с его именем в рейтинге.')
  show('Пригласить друзей',info,field,btn('Скопировать ссылку',async()=>{
   try{await navigator.clipboard.writeText(mainURL);info.textContent='Ссылка скопирована. Отправь её друзьям.'}
   catch{field.select();info.textContent='Скопируй выделенную ссылку.'}
  },true),btn('Назад',fromArena===true?()=>gate.close():menu))
 }
 const show=(title,...children)=>{
  gate.replaceChildren(el('small','ASHMOON  ·  '+label.toUpperCase()+' ПРОФИЛЬ'),el('h2',title),...children)
  if(!gate.open)gate.showModal()
 }
 const state=(text,mode='')=>{badge.textContent=text;badge.dataset.mode=mode}
 let key,scope
 let rev=0,stamp=0,last='',pending='',active=false,halt=false,sending=null,timer,checking=false
 const store=()=>{try{if(pending)localStorage.setItem(key,JSON.stringify({rev,body:pending}));else localStorage.removeItem(key)}catch{}}
 const summary=g=>'Уровень '+g.lv+' · сюжет '+g.journey13.cleared+'/250 · этаж '+g.floor
 function download(body){
  if(!window.arena19?.owner||!body)return
  const blob=new Blob([JSON.stringify({ashmoon:19,slot,game:JSON.parse(body)})],{type:'application/json'})
  const a=el('a','');a.href=URL.createObjectURL(blob);a.download='AshMoon-'+slot+'-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 async function call(body,closing=false){
  const headers=window.gameHeaders25()
  const r=await fetch(address,body?{method:'POST',headers:{...headers,'Content-Type':'application/json'},body,keepalive:closing&&new Blob([body]).size<60000,cache:'no-store'}:{cache:'no-store',headers})
  if(r.status===401||r.redirected)throw Object.assign(Error('Войдите в AshMoon.'),{status:401})
  const result=await r.json()
  if(!r.ok)throw Object.assign(Error(result.error),{status:r.status})
  return result
 }
 function conflict(){
  halt=true;clearTimeout(timer);state('Есть новая версия','warn')
  show('Игра открыта на другом устройстве',note('Облачное сохранение новее. Загрузите его, чтобы продолжить игру.'),
   btn('Загрузить из облака',()=>{try{localStorage.removeItem(key)}catch{}location.reload()},true),
   ...(window.arena19?.owner?[btn('Скачать эту копию',()=>download(pending||last))]:[]))
 }
 async function flush(closing=false){
  if(!active||halt||!pending||checking||document.hidden&&!closing)return
  if(sending)return sending
  const body=pending
  state('Сохраняю…')
  sending=(async()=>{
   try{
    const saved=await call('{"scope":"'+scope+'","rev":'+rev+',"game":'+body+'}',closing)
    rev=saved.rev;stamp=saved.updated;last=body
    if(pending===body)pending=''
    store();state('Сохранено','ok')
   }catch(e){
    if(e.status===409)return conflict()
    if(e.status===401){halt=true;location.reload();return}
    state(e.status===422?'Проверьте данные':'Нет связи','warn')
   }finally{
    sending=null
    if(!halt&&pending&&!document.hidden){clearTimeout(timer);timer=setTimeout(flush,last===body?300:5000)}
   }
  })()
  return sending
 }
 window.cloudSave19=game=>{
  if(!active||halt||gate.open||game.rpg16?.village<0)return
  const data=JSON.stringify(game)
  if(data===pending||(!pending&&data===last))return
  pending=data;store();clearTimeout(timer);timer=setTimeout(flush,420)
  if(!document.hidden)state('Сохраняю…')
 }
 async function refresh(){
  if(!active||halt||checking||document.hidden||gate.open)return
  if(sending)await sending
  checking=true
  try{
   const r=await call()
   if(r.scope!==scope)return conflict()
   if(r.rev>rev){
    if(pending&&pending!==JSON.stringify(r.game))return conflict()
    halt=true;location.reload();return
   }
   if(!pending)state('Сохранено','ok')
  }catch(e){if(e.status===401){halt=true;location.reload();return}state('Нет связи','warn')}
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
 async function start(game){
  if(active)return
  if(game)localStorage.setItem('ashmoon-slot19-'+slot,JSON.stringify(game))
  else localStorage.removeItem('ashmoon-slot19-'+slot)
  active=true;gate.close();document.body.classList.add('playing19')
  state(game?'Сохранено':'Новая игра','ok')
  const code=el('script','');code.src='./assets/game24.js?v=27'
  code.onload=()=>{window.pulse27();if(document.readyState==='complete')window.dispatchEvent(new Event('load'))}
  code.onerror=()=>show('Не удалось загрузить игру',btn('Повторить',()=>location.reload(),true))
  if(slot==='test'){
   try{
    const res=await fetch('/owner-tools.js',{headers:window.gameHeaders25(),cache:'no-store',redirect:'error'})
    if(!res.ok||!res.headers.get('content-type')?.includes('javascript'))throw Error()
    const tools=el('script',await res.text())
    document.body.appendChild(tools)
    if(typeof grant16!=='function')throw Error()
    document.body.appendChild(code)
   }catch{show('Не удалось открыть тестовый профиль',link('К основной игре','/#main'))}
  }else document.body.appendChild(code)
 }
 async function apply(game){
  if(halt)return
  const body=JSON.stringify(game)
  try{
   show('Переносим героя…')
   if(sending)await sending
   if(halt)return
   clearTimeout(timer)
   const r=await call('{"scope":"'+scope+'","rev":'+rev+',"game":'+body+'}')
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
   ...(window.arena19?.owner&&last?[btn('Скачать текущую копию',()=>download(last))]:[]),btn('Сохранить в облаке',()=>apply(g),true),btn('Отмена',menu))
 }
 const input=el('input','');input.type='file';input.accept='.json,application/json'
 input.onchange=async()=>{try{const f=input.files[0];if(!f)return;if(f.size>1250000)throw Error();review(JSON.parse(await f.text()))}catch{review(null)}finally{input.value=''}}
 let bridge
 window.addEventListener('message',e=>{
  if(!window.arena19?.owner||e.origin!=='http://127.0.0.1:3160'||!bridge||e.source!==bridge||e.data?.slot!==slot||e.data?.ashmoon!==19)return
  bridge=null;review(e.data)
 })
 function transfer(){
  show('Перенос с компьютера',note('Откройте эту страницу на компьютере в том же браузере, где играли. Выберите своего героя в открывшейся вкладке.'),btn('Открыть локальное сохранение',()=>{bridge=window.open('http://127.0.0.1:3160/transfer#'+slot,'_blank')},true),
   note('Если вкладки не связались, скачайте там файл сохранения и выберите его здесь.'),btn('Выбрать файл',()=>input.click()),btn('Назад',menu))
 }
 const sessionKey='ashmoon-game-session25'
 let ticket=localStorage.getItem(sessionKey)||'',userName=''
 window.gameHeaders25=()=>ticket?{'X-AshMoon-Session':ticket}:{}
 window.addEventListener('storage',e=>{if(e.key===sessionKey&&ticket!==(e.newValue||'')){halt=true;location.reload()}})
 async function accountRequest(cmd,login,password){
  const res=await fetch('/account',{method:'POST',headers:{...window.gameHeaders25(),'Content-Type':'application/json'},body:JSON.stringify({cmd,login,password}),cache:'no-store'})
  const data=await res.json()
  if(!res.ok)throw Error(data.error||'Не удалось подключиться.')
  return data
 }
 function loginPanel(register=false,message=''){
  state('Войти')
  const form=el('form','', 'login25')
  const field=(title,type,autocomplete,placeholder)=>{
   const label=el('label',title),input=el('input','')
   input.name=autocomplete;input.type=type;input.autocomplete=autocomplete;input.required=true
   input.minLength=type==='password'?(register?10:9):3;input.maxLength=type==='password'?128:18
   input.placeholder=placeholder;input.autocapitalize='none';input.spellcheck=false
   label.append(input);form.append(label);return input
  }
  const login=field('Логин','text','username',register?'3–18 букв, цифр, _ или -':'Введи логин')
  const password=field('Пароль','password',register?'new-password':'current-password',register?'Не менее 10 символов':'Введи пароль')
  const confirm=register?field('Повтори пароль','password','new-password','Введи пароль ещё раз'):null
  const error=el('div',message,'error25');error.setAttribute('role','alert')
  const submit=el('button',register?'Создать аккаунт':'Войти','primary');submit.type='submit'
  const toggle=btn(register?'Уже есть аккаунт? Войти':'Регистрация',()=>loginPanel(!register))
  form.append(error,submit)
  form.onsubmit=async e=>{
   e.preventDefault()
   if(submit.disabled)return
   if(confirm&&confirm.value!==password.value){error.textContent='Пароли не совпадают.';confirm.focus();return}
   submit.disabled=toggle.disabled=true;error.textContent=''
   try{
    const result=await accountRequest(register?'register':'login',login.value.trim(),password.value)
    if(!result.token)throw Error('Не удалось войти. Попробуй ещё раз.')
    ticket=result.token;localStorage.setItem(sessionKey,ticket)
    if(location.hash==='#admin')history.replaceState(null,'','/#test')
    location.reload()
   }catch(e){error.textContent=e.message;submit.disabled=toggle.disabled=false}
  }
  if(location.hash==='#admin')show('Вход владельца',form,btn('К основной игре',()=>{history.replaceState(null,'','/#main');location.reload()}))
  else show(register?'Новый аккаунт':'Пять стран',form,toggle)
  gate.querySelector('small').textContent='ASHMOON  ·  '+(register?'РЕГИСТРАЦИЯ':'ВХОД В ИГРУ')
  if(slot==='test')gate.append(link('Вход владельца','/signin-with-chatgpt?return_to=%2F%23test'))
 }
 async function logout25(){
  if(sending)await sending
  if(pending)await flush()
  if(halt)return
  if(pending){state('Дождись сохранения','warn');menu();return}
  try{
   await accountRequest('logout')
   halt=true;localStorage.removeItem(sessionKey)
   localStorage.removeItem('ashmoon-slot19-'+slot)
   location.replace('/');location.reload()
  }catch{state('Не удалось выйти','warn')}
 }
 const signOut=()=>ticket?btn('Выйти · '+userName,logout25):link('Выйти из аккаунта','/signout-with-chatgpt?return_to=%2F')
 function menu(){
  if(halt)return conflict()
  if(!active){
   show('Пять стран',note('Выбери героя и деревню. Для игры с друзьями нажми «Онлайн» в городе и придумай имя на арене.'),
    btn('Начать игру',()=>start(null),true),...(ticket&&slot==='main'?[btn('Перенести героя из файла',()=>input.click())]:[]),...(window.arena19.owner?[btn('Перенести с компьютера',transfer),btn(other==='Тестовый'?'Админ-профиль':other+' профиль',swap)]:[]),btn('Пригласить друзей',invite),signOut())
   return
  }
  show(userName?'Профиль · '+userName:'Облачное сохранение',note(pending?'Отправка не завершена. Дождитесь отметки «Сохранено».':stamp?'Последняя запись · '+new Date(stamp).toLocaleString('ru-RU'):'Выберите героя и деревню, чтобы сохранить игру.'),
   btn('Вернуться в игру',()=>gate.close(),true),btn('Синхронизировать',async()=>{gate.close();await refresh()}),
   ...(window.arena19?.owner&&(pending||last)?[btn('Скачать копию',()=>download(pending||last))]:[]),
   btn('Пригласить друзей',invite),...(window.arena19.owner?[btn('Перенести с компьютера',transfer),btn(other==='Тестовый'?'Админ-профиль':other+' профиль',swap)]:[]),
   signOut())
 }
 gate.oncancel=e=>{if(!active||halt)e.preventDefault()}
 window.syncArena28=async()=>{
  if(sending)await sending
  if(pending)await flush()
  if(pending||halt)throw Error('Перед боем дождитесь сохранения героя.')
 }
 window.leave28=()=>show('Выйти из аккаунта?',note('Перед выходом игра сохранит прогресс.'),signOut(),btn('Отмена',()=>gate.close()))
 by('cloudControl').onclick=menu
 document.addEventListener('visibilitychange',()=>{if(document.hidden)queueMicrotask(()=>flush(true));else refresh()})
 window.addEventListener('pagehide',()=>queueMicrotask(()=>flush(true)))
 window.addEventListener('online',refresh)
 window.addEventListener('pageshow',e=>{if(e.persisted)refresh()})
 setInterval(refresh,35000)
 const mailButton=btn('Почта',()=>window.mailbox27())
 mailButton.id='mail27';mailButton.hidden=true;by('cloudBar').insertBefore(mailButton,by('cloudControl'))
 let pulseSeq=0
 window.pulse27=async()=>{
  if(!scope||document.hidden||halt)return
  const seq=++pulseSeq
  try{
   const r=await fetch('/mail',{cache:'no-store',headers:window.gameHeaders25()})
   if(!r.ok||seq!==pulseSeq)return
   const {mail}=await r.json()
   if(seq!==pulseSeq)return
   window.inbox27=mail
   mailButton.hidden=slot!=='main'||!active||!mail.length
   mailButton.textContent='Почта · '+mail.length
  }catch{}
 }
 setInterval(window.pulse27,25000)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)window.pulse27()})
 window.collect27=async id=>{
  if(!active||slot!=='main'||halt||checking||gate.open)return
  try{
   clearTimeout(timer)
   if(sending)await sending
   if(pending)await flush()
   if(pending||halt||!rev)throw Error('Сначала дождитесь сохранения героя.')
   if(by('modal').open)by('modal').close()
   show('Получение награды…')
   const res=await fetch('/mail',{method:'POST',headers:{...window.gameHeaders25(),'Content-Type':'application/json'},body:JSON.stringify({id,rev}),cache:'no-store'})
   const out=await res.json()
   if(!res.ok)throw Error(out.error)
   halt=true;location.reload()
  }catch(e){if(!halt)show('Награда не получена',note(e.message),btn('Вернуться',()=>gate.close()),btn('Обновить игру',()=>location.reload()))}
 }
 async function boot(){
  try{
   const r=await call();rev=r.rev;stamp=r.updated;last=r.game?JSON.stringify(r.game):''
   userName=r.login||'';scope=r.scope;key='ashmoon-cloud19-'+slot+'-'+scope
   window.arena19={scope,joined:r.joined,owner:r.owner}
   const old=JSON.parse(localStorage.getItem(key)||'null')
   if(old?.body&&old.body!==last){
    pending=old.body
    if(old.rev!==rev)return conflict()
    return apply(JSON.parse(pending))
   }
   store()
   window.pulse27()
   if(r.game)start(r.game);else{state('Нет сохранения');menu()}
  }catch(e){
   if(e.status===401){
    const expired=!!ticket
    if(expired){ticket='';localStorage.removeItem(sessionKey)}
    return loginPanel(false,expired?'Сеанс истёк. Войди снова.':'')
   }
   if(e.status===403&&slot==='test'){
    history.replaceState(null,'','/#main');location.reload();return
   }
   show('Облако недоступно',note('Проверьте соединение и повторите попытку. Сохранения не изменены.'),btn('Повторить',boot,true))}
 }
 if(location.hash==='#admin')loginPanel()
 else boot()
})()
