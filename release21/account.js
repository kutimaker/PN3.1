async function api21(d){
 const res=await fetch('/account',d?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}:{cache:'no-store'})
 const val=await res.json()
 if(!res.ok)throw Object.assign(Error(val.error||'Сервер недоступен'),{status:res.status})
 return val
}
function useSave21({id,label,rev,game}){
 ready21=false;clearTimeout(timer21)
 const key='pn3-profile-'+id
 if(localStorage.getItem(key+'-pending'))localStorage.setItem(key+'-backup',localStorage.getItem(key))
 localStorage.setItem(key,JSON.stringify(game))
 localStorage.removeItem(key+'-pending')
 localStorage.setItem('ashmoon-session21',JSON.stringify({id,label,rev}))
 location.reload()
}
function status21(text){
 if($('status21'))$('status21').textContent=text
 if($('save'))$('save').textContent=text
}
function enqueue21(){
 if(!ready21){if(failed21)localStorage.setItem(saveKey16+'-pending','1');return}
 localStorage.setItem(saveKey16+'-pending','1')
 version21++
 clearTimeout(timer21);timer21=setTimeout(flush21,450)
}
async function flush21(){
 if(!ready21||active21||!localStorage.getItem(saveKey16+'-pending'))return active21
 if(JSON.parse(localStorage.getItem('ashmoon-session21'))?.id!==session21.id){ready21=false;return}
 const at=version21
 try{
  const result=await(active21=api21({cmd:'save',id:session21.id,rev:session21.rev,game:g}))
  if(!ready21)return
  session21.rev=result.rev
  if(JSON.parse(localStorage.getItem('ashmoon-session21'))?.id!==session21.id){ready21=false;return}
  localStorage.setItem('ashmoon-session21',JSON.stringify(session21))
  if(at===version21)localStorage.removeItem(saveKey16+'-pending')
  else timer21=setTimeout(flush21,300)
  status21('Сохранено на сервере · версия '+result.rev)
 }catch(e){
  failed21=e.message
  if(e.status===401||e.status===409)ready21=false
  status21('Только на устройстве · '+failed21)
  if(!ready21&&!busy)accountPanel21()
 }finally{active21=null}
}
async function bootAccount21(){
 if(!session21)return
 try{
  const s=await api21()
  if(s.id!==session21.id)throw Error('Нужно войти заново')
  if(s.rev!==session21.rev){
   if(localStorage.getItem(saveKey16+'-pending'))throw Error('Есть две версии прогресса. Перед загрузкой сервера сохраните местную копию.')
   return useSave21(s)
  }
  ready21=true
  window.addEventListener('storage',e=>{
   if(e.key!=='ashmoon-session21')return
   ready21=false
   failed21='Аккаунт изменился в соседней вкладке. Обновите страницу для продолжения.'
   status21(failed21)
   if(!busy)accountPanel21()
  })
  if(localStorage.getItem(saveKey16+'-pending'))flush21()
  document.addEventListener('visibilitychange',()=>{if(document.hidden)flush21()})
 }catch(e){failed21=e.message;accountPanel21()}
}
function backup21(){
 const a=document.createElement('a')
 a.download='AshMoon-'+session21.rev+'.json'
 a.href=URL.createObjectURL(new Blob([localStorage.getItem(saveKey16)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
async function auth21(cmd){
 const form=$('account21')
 if(!form||form.dataset.wait)return
 form.dataset.wait='1'
 try{
  status21('Подключение…')
  if(cmd==='logout'){
   if(ready21){await flush21();if(localStorage.getItem(saveKey16+'-pending'))throw Error('Сначала дождитесь сохранения')}
   await api21({cmd});ready21=false;localStorage.removeItem('ashmoon-session21');location.reload();return
  }
  const s=cmd==='load'?await api21():await api21({cmd,name:$('login21').value.trim(),pass:$('pass21').value,game:cmd==='register'?g:undefined})
  if(session21&&s.id!==session21.id)throw Error('Другой аккаунт. Вернитесь к гостевому профилю.')
  useSave21(s)
 }catch(e){status21(e.message);delete form.dataset.wait}
}
function accountPanel21(){
 if(!onlineHost21||testing16)return
 const account=session21,login=!account||!ready21
 pop6('Аккаунт',`<section id="account21" class="brief21"><small>ASHMOON · СЕРВЕР ИГРЫ</small>
 <h2>${account?account.label:'Продолжить игру'}</h2>
 <p>${account?'Уровень '+g.lv+' · Сюжет '+journey13.cleared+'/250 · Версия '+account.rev:'При регистрации на сервер переносится текущий прогресс. Гостевая игра остаётся в этом браузере. На другом устройстве войдите на тот же сервер.'}</p>
 ${login?`<form onsubmit="event.preventDefault();auth21('login')"><label>Имя игрока<input id="login21" autocomplete="username" maxlength=18 placeholder="3–18 букв или цифр"></label><label>Пароль<input id="pass21" type="password" autocomplete="current-password" maxlength=128 placeholder="Не менее 10 символов"></label><div class="barrow"><button class="hot" type=submit>Войти</button>${account||state16.village<0?'':'<button type=button id="register21" onclick="auth21(\'register\')">Создать аккаунт</button>'}</div></form>`:'<div class=barrow>'+btn15('Сохранить сейчас','enqueue21();flush21()')+btn15('Онлайн','network16()',true)+'</div>'}
 <p id="status21" role=status></p>${!account&&state16.village<0?btn15('К выбору героя','welcome16()'):''}
 ${account?`<div class=barrow><button onclick="backup21()">Скачать копию</button>${ready21?'':'<button onclick="auth21(\'load\')">Загрузить с сервера</button>'}<button onclick="auth21('logout')">Выйти</button></div>`:''}</section>`)
 status21(ready21?'Автосохранение включено':failed21)
}
function leagueView21({league:s,p},page,action){
 if(page===3)return `<div class="brief21"><div class="boss21">${sprite(s.boss)}</div><small>ОБЩАЯ ЦЕЛЬ · ДО ПОНЕДЕЛЬНИКА</small><h2>${s.name}</h2><progress value="${s.hp}" max=900></progress><p>${s.hp} / 900 HP · Ваш урон ${s.hit}</p>
 <p>Удар приносит 4 монеты и 4 очка вашей гильдии. Опал усиливает удар на 9. За победу каждый участник получает 55 монет и реликвию.</p>${action(s.hp?'Атаковать · '+s.world+'/4':'Босс повержен','world',{},!s.hp||!s.world)}</div>`
 return `<div class="brief21"><small>ВОЙНА ГИЛЬДИЙ · НАЛЁТЫ ${s.war}/3</small><h2>${p.clan||'Вступите в гильдию'}</h2>
 <p>Натиск побеждает обход, обход побеждает щит, щит выдерживает натиск. Прорыв даёт 10 очков, ничья 5, отпор 2. Победа в PvP даёт 8 очков.</p>
 ${s.table.map(([clan,n],j)=>'<h3>'+(j+1)+'. '+clan+' · '+n+'</h3>'+(clan===p.clan||!p.clan?'':'<div class=barrow>'+['Натиск','Щит','Обход'].map((v,tactic)=>action(v,'war',{clan,tactic},!s.war)).join('')+'</div>')).join('')}
 ${p.clan&&s.table.length<2?'<p>Для налёта нужна вторая гильдия.</p>':''}
 <p>В понедельник в 00:00 UTC участники получат 120, 80, 50 или 25 сетевых монет в зависимости от места.</p>${btn15('Гильдия','network16(1)')}</div>`
}