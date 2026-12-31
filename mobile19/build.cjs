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
patch("Профиль привязан к этому браузеру.","Профиль привязан к вашему аккаунту. Доступ к этой арене есть только у владельца сайта.")
patch("if(!localStorage.getItem('pn3-online16'))","if(!localStorage.getItem('pn3-cloud-arena19'))")
patch("if(result.token)localStorage.setItem('pn3-online16',result.token)","if(result.token)localStorage.setItem('pn3-cloud-arena19','yes')")
patch(",'X-PN3':localStorage.getItem('pn3-online16')||''","")
new vm.Script(game)
const bar=`<div id="cloudBar"><strong>AshMoon</strong><button id="cloudControl" aria-label="Облачное сохранение"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 19h11a4.8 4.8 0 0 0 .6-9.6A7 7 0 0 0 5 8.5 5.3 5.3 0 0 0 7 19Z"/><path d="m9 13 2 2 4-4"/></svg><span id="cloudStatus" role="status">Подключение…</span></button></div><dialog id="cloudView" aria-label="Облачное сохранение"></dialog>`
const html=base.replace(/<script>[\s\S]+?<\/script>/,'').replace('<main>',()=>'<body>'+bar+'<main>').replace('</body>',()=>'<style>'+read('cloud.css')+read('phone19.css')+'</style><script>'+read('cloud.js')+'</script></body>')
const worker=read('worker.mjs').replace('// INSERT_NET_19',()=>read('arena.js'))
write('server/index.js','const PAGE='+JSON.stringify(html)+';\n'+worker)
write('client/assets/game19.js',game)
fs.cpSync('game/assets','dist/client/assets',{recursive:true})
write('.openai/hosting.json',read('.openai/hosting.json'))
fs.cpSync('drizzle','dist/.openai/drizzle',{recursive:true})
for(const ref of (game+html).matchAll(/\.\/assets\/([A-Za-z0-9.]+)/g))if(!fs.existsSync('dist/client/assets/'+ref[1]))throw Error('Missing '+ref[1])
console.log('AshMoon готова. Файлов',fs.readdirSync('dist/client/assets').length)
