'use strict'
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r\n','\n')
const write=(f,v)=>{const p=path.join('dist',f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,v)}
const base=read('game/base.html')
const script=base.match(/<script>([\s\S]+?)<\/script>/)[1]
let game=script
function patch(a,b){
 const before=game
 game=game.replace(a,()=>b)
 if(before===game)throw Error('Не найдена точка интеграции '+a)
}
patch(/saveKey16=testing16\?.+?;const prior16=/,"saveKey16='ashmoon-slot19-'+(testing16?'test':'main'),readProfile16=()=>localStorage.getItem(saveKey16);const prior16=")
patch(/function persist\(\)\{[^\n]+/,"function persist(){cloudSave19(g);$('save').textContent='Прогресс · '+$('cloudStatus').textContent}")
patch("location.hash=testing16?'main':'test'","swapCloud19()")
patch("Профиль привязан к этому браузеру.","Имя на арене видно другим игрокам. Оно может отличаться от логина.")
patch("if(!localStorage.getItem('pn3-online16'))","if(!window.arena19.joined)")
patch("if(result.token)localStorage.setItem('pn3-online16',result.token)","if(result.token)window.arena19.joined=true")
patch(",'X-PN3':localStorage.getItem('pn3-online16')||''","")
patch("fetch('/play',{method:'POST',headers:{","fetch('/play',{method:'POST',headers:{...window.gameHeaders25(),")
patch("JSON.stringify({cmd,...data})","JSON.stringify({cmd,...data,scope:window.arena19.scope,cards29:netView16===0&&ladder27.view===0,refresh29:ladder27.seed})")
// Only the owner can fetch the separate grant handlers. Never publish them as a static asset.
let admin=game.match(/const grants16=\[[\s\S]*?draw\(\);admin16\(text\)\s*\}/)?.[0]
if(!admin)throw Error('Не найден блок выдачи предметов')
new vm.Script(admin)
patch(admin,'')
patch("const testing16=location.hash==='#test'", "const testing16=location.hash==='#test'&&typeof grant16==='function'")
patch('<button id="tester16" onclick="switchProfile16()" title="Открыть тестовый аккаунт">Тест</button>','<button id="tester16" onclick="network16()" title="Сетевая арена и друзья">Онлайн</button>')
patch("function profileButton16(){", "function profileButton16(){if(!window.arena19.owner)return btn15('Сетевая арена','network16()')")
patch("if(!window.arena19.joined)return pop6('Онлайн · новый профиль'", "if(!window.arena19.joined)return pop6('Регистрация на арене'")
patch('placeholder="Имя игрока"', 'placeholder="Имя игрока · 2–18 знаков" autocomplete="nickname"')
patch("btn15('Войти',\"net16('join'", "btn15('Создать профиль',\"net16('join'")
patch("if(result.error){$('notice').textContent=result.error;return}", "if(result.error){const box=$('nick16')?.parentElement||$('net16')||$('notice');const msg=$('error24')||document.createElement('p');msg.id='error24';msg.textContent=result.error;box.appendChild(msg);return}")
patch("body=(result.league?'<p>Рейтинговый PvP", "body=btn15('Пригласить друзей','inviteFriends24()',true)+(result.league?'<p>Рейтинговый PvP")
patch("${u.score}${u.id===p.id?'Вы'", "${u.score} ${u.id===p.id?'<strong>Вы</strong>'")
const update27=require('./update27.cjs')
admin=update27.owner(admin)+'\n'+read('players27.js')
new vm.Script(admin)
game=update27.game(game)+'\n'+read('town27.js')
const update28=require('./update28.cjs')
const combat28=require('./engine28.cjs')(script,read('stats28.js'),read('server28.js'))
game=update28.game(game,read('stats28.js'),read('album28.js'),read('battle28.js'))
new vm.Script(game)
const bar=`<div id="cloudBar"><strong>AshMoon</strong><button id="cloudControl" aria-label="Облачное сохранение"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 19h11a4.8 4.8 0 0 0 .6-9.6A7 7 0 0 0 5 8.5 5.3 5.3 0 0 0 7 19Z"/><path d="m9 13 2 2 4-4"/></svg><span id="cloudStatus" role="status">Подключение…</span></button></div><dialog id="cloudView" aria-label="Облачное сохранение"></dialog>`
const html=base.replace(/<script>[\s\S]+?<\/script>/,'').replace('<main>',()=>'<body>'+bar+'<main>').replace('</body>',()=>'<style>'+read('cloud.css')+read('phone19.css')+read('ui27.css')+read('ui28.css')+'</style><script>'+read('cloud.js')+'</script></body>')
const worker=read('mail.mjs')+'\n'+read('password.mjs')+'\n'+combat28+'\n'+read('worker.mjs').replace('// INSERT_NET_19',()=>update28.arena(update27.arena(read('arena.js'),read('league27.mjs'))))
write('server/index.js','const ADMIN_JS='+JSON.stringify(admin)+';\nconst PAGE='+JSON.stringify(html)+';\n'+worker)
write('client/assets/game24.js',game)
fs.cpSync('game/assets','dist/client/assets',{recursive:true})
write('.openai/hosting.json',read('.openai/hosting.json'))
fs.cpSync('drizzle','dist/.openai/drizzle',{recursive:true})
for(const ref of (game+html).matchAll(/\.\/assets\/([A-Za-z0-9.]+)/g))if(!fs.existsSync('dist/client/assets/'+ref[1]))throw Error('Missing '+ref[1])
console.log('AshMoon готова. Файлов',fs.readdirSync('dist/client/assets').length)
