// Run alongside the existing game routes without reading browser saves on the host.
'use strict'
const {randomBytes}=require('node:crypto')
const http=require('node:http')
const local='127.0.0.1:3160'

function site(raw){
  if(!raw)return null
  if(typeof raw!=='string'||!/^https:\/\/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+chatgpt\.site\/?$/i.test(raw)){
    throw Error('Укажите точный адрес сайта, например https://example.chatgpt.site')
  }
  return new URL(raw).origin
}

function page(origin,nonce){
  return `<!doctype html>
<html lang="ru">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Перенос героя · AshMoon</title>
<style nonce="${nonce}">
*{box-sizing:border-box}
body{margin:0;min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:24px 16px;background:radial-gradient(ellipse at 22% 18%,#5a3542,transparent 53%),radial-gradient(ellipse at 84% 84%,#32314e,transparent 55%),#130f19;color:#fff1db;font:16px/1.5 system-ui,sans-serif;color-scheme:dark}
main{width:min(430px,100%);min-width:0;background:linear-gradient(145deg,#412a30,#1f1824 67%);box-shadow:0 20px 64px #0a031d8c;outline:1px solid #875739;outline-offset:4px;border:1px solid #e9bb76;border-radius:20px;padding:clamp(18px,5vw,32px)}
header{display:flex;align-items:center;gap:10px;color:#facc91;font:bold 17px Georgia,serif;letter-spacing:.05em}
h1,h2{font-family:Georgia,serif;margin:16px 0 10px;line-height:1.12}h1{font-size:clamp(25px,7vw,31px)}h2{margin:0;font-size:22px;color:#ffe4a1}
p{margin:8px 0;color:#e8dcd7;font-size:15px}
small{font-size:13px;color:#cfbeba}small,output{display:block;overflow-wrap:anywhere}
nav{display:flex;gap:5px;margin:20px 0 12px;background:#170f18;padding:4px;border-radius:12px}
a,button{font:600 15px/1.3 system-ui,sans-serif;cursor:pointer;color:inherit;border-radius:9px;padding:12px;text-align:center}
nav a{flex:1;text-decoration:none;color:#d7c3bf}
a[aria-current=true]{background:#624035;color:#ffdfa5;box-shadow:inset 0 0 0 1px #b78651}
section{padding:17px;background:#1c141e;border-radius:11px;border:1px solid #694439;margin-bottom:17px}
section p{margin:6px 0 0}button{width:100%;min-height:48px;border:1px solid #996955;background:#422a2d;margin-top:11px}
#send{background:linear-gradient(#db7531,#a53619);border-color:#ffc070;color:white}
button:disabled{opacity:.6;cursor:default}button:hover:enabled{filter:brightness(1.13)}
:focus-visible{outline:3px solid #ffcc71;outline-offset:2px}
output{color:#f0cc95;font-size:14px;margin-top:14px}footer{border-top:1px solid #674838;margin-top:18px;padding-top:14px}
footer a{display:inline-block;color:#ffe0ad;padding:10px 0 0}
</style>
<main>
<header><svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path d="M22 2A15 15 0 1 0 30 22A14 14 0 0 1 22 2" fill="#ff6746"/><path d="M25 5l1.5 4.5L31 11l-4.5 1.5L25 17l-1.5-4.5L19 11l4.5-1.5Z" fill="#ffe2a4"/></svg>AshMoon · 1.9</header>
<h1>Перенос героя</h1>
<p>Выберите сохранение из этого браузера. Копия на компьютере останется у вас.</p>
<nav aria-label="Профиль"><a href="#main" id="main">Основной</a><a href="#test" id="test">Тестовый</a></nav>
<section aria-live="polite"><h2 id="name"></h2><p id="info"></p></section>
<div id="actions" hidden>
${origin?'<small>Адрес получателя<br>'+origin+'</small>':'<small>Скачайте файл и откройте его в мобильной версии через «Перенести с компьютера».</small>'}
<button type="button" id="send">Передать для проверки</button>
<button type="button" id="download">Скачать копию JSON</button>
</div>
<output id="status" role="status"></output>
<footer><small>Передаётся только выбранный профиль. Сетевой аккаунт и данные для входа остаются в браузере.</small>
<a id="home" href="/#main">Открыть локальную игру →</a></footer>
</main>
<script nonce="${nonce}">
'use strict'
const origin19=${JSON.stringify(origin)}
const heroes='Наруто|Саске|Боруто|Какаши|Тандзиро|Нэдзуко|Юдзи|Годзё|Ичиго|Рукия|Луффи|Зоро|—|Нукт|Сакура|Урахара|Рэндзи|Нами|Санджи|Чоппер|Иноскэ|Дзэницу|Рэнгоку|Нобара|Мэгуми|Сукуна|Итачи|Джирайя|Сарада|Мицуки|Каваки|Гаара|Хината|Тосиро|Бьякуя|Эйс|Гию|Нанами|Нацу|Люси|Грей|Эрза|Венди|Лаксус|Аста|Юно|Ноэль|Ями|Лак|Юлиус|Нацу ✦|Люси ✦|Грей ✦|Эрза ✦|Венди ✦|Лаксус ✦|Аста ✦|Юно ✦|Ноэль ✦|Ями ✦|Лак ✦|Юлиус ✦|Гажил|Дождия|Мираджейн|Эльфман|Кана|Фрид|Миднайт|Кобра|Ангел|Шакал|Темпестер|Минерва|Магна|Финрал|Ванесса|Чарми|Гош|Леопольд|Радес|Салли|Валтос|Ветто|Фана|Райя|Зереф|Акнология|Жерар|Мард|Айрин|Август|Люциус|Данте|Ваника|Зенон|Патри|Загред|Зереф ✦|Акнология ✦|Жерар ✦|Мард ✦|Айрин ✦|Август ✦|Люциус ✦|Данте ✦|Ваника ✦|Зенон ✦|Патри ✦|Загред ✦'.split('|')
const $=id=>document.getElementById(id)
const slot=()=>location.hash==='#test'?'test':'main'
const requested=slot()
const fallback='Скачайте копию. На сайте выберите тот же профиль, затем «Перенести с компьютера» и «Выбрать файл».'
let packet
function paint(){
 const s=slot()
 packet=null
 for(const k of ['main','test'])$(k).setAttribute('aria-current',String(s===k))
 $('home').href='/#'+s
 $('actions').hidden=true
 $('info').textContent=''
 $('status').textContent=''
 try{
  const id=JSON.parse(localStorage.getItem('ashmoon-session21')||'null')?.id
  const raw=s==='test'?localStorage.getItem('ashmoon-qa-v16'):id?localStorage.getItem('pn3-profile-'+id):localStorage.getItem('ashmoon-worlds-v2')||localStorage.getItem('ashmoon-worlds-v1')
  if(!raw){
   $('name').textContent='Сохранение не найдено'
   $('info').textContent='Откройте эту страницу в том же браузере и профиле, где вы играли на компьютере.'
   return
  }
  const game=JSON.parse(raw,(key,value)=>/^(?:__proto__|prototype|constructor|token|accessToken|refreshToken|authorization|password|secret|pn3-online16)$/i.test(key)?undefined:value)
  if(!game?.rpg17?.skins||!game.journey13||!Number.isInteger(game.lv)||!heroes[game.hero]||!(game.rpg16?.village>=0)){
   $('name').textContent='Герой ещё не готов'
   $('info').textContent='Завершите выбор героя и деревни в локальной версии 1.9 и вернитесь сюда.'
   return
  }
  packet={ashmoon:19,slot:s,game}
  $('name').textContent=heroes[game.hero]+' · Ур. '+game.lv
  $('info').textContent='Сюжет '+game.journey13.cleared+'/250 · Этаж '+game.floor
  $('actions').hidden=false
  $('send').hidden=!origin19||!window.opener||window.opener.closed||s!==requested
  $('status').textContent=$('send').hidden?fallback:'Окончательно подтвердите перенос во вкладке сайта. Если вкладки не связались, используйте файл.'
 }catch{
  $('name').textContent='Не удалось прочитать профиль'
  $('info').textContent='Проверьте доступ к данным сайта и откройте локальную игру. Сохранение не изменено.'
 }
}
$('send').onclick=()=>{
 if(!origin19||!packet||packet.slot!==requested||slot()!==requested)return
 try{
  if(!window.opener||window.opener.closed)throw Error()
  window.opener.postMessage(packet,origin19)
  $('status').textContent='Вернитесь на сайт и проверьте имя и уровень героя. Если окно подтверждения не появилось, скачайте и выберите файл вручную.'
 }catch{$('status').textContent=fallback}
}
$('download').onclick=()=>{
 if(!packet||packet.slot!==slot())return
 const blob=new Blob([JSON.stringify(packet)],{type:'application/json'})
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob)
 a.download='AshMoon-'+packet.slot+'-'+Date.now()+'.json'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 $('status').textContent=fallback
}
window.addEventListener('hashchange',paint)
window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith('ashmoon-'))paint()})
paint()
</script></html>`
}

function create(raw,gameServer){
  const origin=site(raw)
  // Forward the original / and /play handlers unchanged. No browser state is
  // accepted by this helper. Only the browser can read its own storage.
  const game=gameServer||require('../server19.cjs')
  return http.createServer((req,res)=>{
    if(req.headers.host!==local){res.writeHead(403);return res.end()}
    if(req.url!=='/transfer')return game.emit('request',req,res)
    if(req.method!=='GET'){res.writeHead(405,{Allow:'GET'});return res.end()}
    const nonce=randomBytes(18).toString('base64')
    res.writeHead(200,{
      'Content-Type':'text/html; charset=utf-8',
      'Cache-Control':'private, no-store',
      'X-Frame-Options':'DENY',
      'X-Content-Type-Options':'nosniff',
      'Referrer-Policy':'no-referrer',
      'Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; script-src 'nonce-"+nonce+"'; style-src 'nonce-"+nonce+"'"
    })
    res.end(page(origin,nonce))
  })
}
if(require.main===module){
  create(process.argv[2]).listen(3160,'127.0.0.1',()=>console.log('AshMoon · http://'+local+'/transfer'))
}
module.exports={create}
