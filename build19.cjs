// Each new skin has two independent sheets of 30 full-body drawings.
const fs=require('fs'),crypto=require('crypto'),vm=require('vm')
process.chdir(__dirname)
const source=f=>fs.readFileSync(f,'utf8').trim().replaceAll('\r\n','\n')
const raw=fs.readFileSync('builds/AshMoon-1.8.1.html')
if(crypto.createHash('sha256').update(raw).digest('hex')!=='88d048706f60f402aba9152fd7ccaaadd5c1a2f9e76da7dd39464f755bf9c1f7')throw Error('Требуется оригинальная 1.8.1')
const blobs=[],ref=s=>'__PN19_'+(blobs.push(s)-1)+'__'
const a=['',...raw.toString().replace(/[A-Za-z0-9+/]{200,}/g,ref).split(/\r?\n/)]
function edit(n,from,to){if(!a[n].includes(from))throw Error(n+' '+from);a[n]=a[n].replaceAll(from,()=>to)}
const dev=process.argv.includes('--check')
const rows=vm.runInNewContext('const legends=[],forms15=[];\n'+source('cast19.js')+'\ncast19')
if(rows.length!==48||rows.some(x=>new Set(x.tech[5]).size!==6||!/^[0-9a-e]{6}$/.test(x.tech[5])||x.tech.length!==6))throw Error('Наборы техник')
a[312]=source('cast19.js')
a[451]=' if(i<38||i>=62)return ""'
a[707]='if(x.i>=62)return special19(x,y)'
edit(754,"k===7?'':",'')
const lines=[],seenSheets19=new Set()
for(let i=62;i<110;i++){
 const h=rows[i-62]
 const close=[true,h.melee,['break','pierce','gravity'].includes(h.rule)]
 lines.push('arts11.push('+JSON.stringify(close.map(close=>({kind:'mage',color:'#'+h.color,close})))+')')
 if(dev&&[0,1].some(k=>!fs.existsSync('frames19/'+i+'-'+k+'.webp')))continue
 const sheets=[0,1].map(k=>{
  const stem='frames19/'+i+'-'+k,meta=JSON.parse(source(stem+'.json')),raw=fs.readFileSync(stem+'.webp')
  if(meta.cells.length!==30||meta.body<.25||meta.body>.83||raw.toString('ascii',8,12)!=='WEBP'||!(k?[39,45,55]:[16,21,27]).every(id=>meta.edges[id]?.length===101))throw Error(stem)
  const digest=crypto.createHash('sha256').update(raw).digest('hex')
  if(seenSheets19.has(digest))throw Error('Повтор листа '+stem)
  seenSheets19.add(digest)
  const view='loadSheet12("data:image/webp;base64,'+ref(raw.toString('base64'))+'")'
  return {...meta,view}
 })
 const [base,action]=sheets
 lines.push(`images09[${i}]=${base.view};extra10[${i}]=${action.view};bodyHeights10[${i}]=${base.body};ratio10[${i}]=${(base.body/action.body).toFixed(5)};edges11[${i}]=${JSON.stringify({...base.edges,...action.edges})}`)
}
a[1308]=lines.join('\n')
a[1711]='magicInk151.push(...cast19.map(h=>h.fx))'
a[2660]+='\ncast19.forEach((h,j)=>techniques16[62+j]=h.tech)'
edit(2544,'num(i,0,61)','num(i,0,109)')
edit(2853,'k>=38?','k>=62?(k>=86?cast19[36+(k-86)%12].form:null):k>=38?')
for(const [n,lo,count] of [[3298,62,24],[3299,86,12],[3300,98,12]])edit(n,']',',...Array.from({length:'+count+'},(_,i)=>'+lo+'+i)]')
// IDs 62–66 from 1.8 were retired in 1.8.1. Migrate them exactly once before
// enabling the new identities and never remap a 1.9 save on subsequent loads.
edit(1940,';g.hero=', ';if(!g.roster19){g.hero=');a[1940]+='}'
a[3381]+='\n if(g.roster19)return'
a[3406]=' g.roster19=true\n}\nfunction train19(){for(let i=62;i<110;i++){g.school[i]??=[0,0,0];vault.suits[i]??=0}}'
edit(3968,'migrate181();','migrate181();train19();')
a[2031]=' return chapter<2?chiefs14[chapter]:chapter+60'
a[2033]=`const towers19=[...Array.from({length:47},(_,j)=>6+2*j),101]
const towerBoss19=f=>towers19.includes(f)
function guard18(f){const j=towers19.indexOf(f);return j<0?ids13[(f*7+3)%36]:62+j}`
edit(241,'(g.floor%10===0||g.floor===101)','towerBoss19(g.floor)')
edit(2037,'(f%10===0||f===101)','towerBoss19(f)')
edit(2500,'f===101||f%10===0','towerBoss19(f)')
edit(2500,'f%10===0||f===101','towerBoss19(f)')
edit(2500,"heroes[guard18(f)]","(towerBoss19(f)?'Босс · ':'')+heroes[guard18(f)]")
edit(2504,'Стражи ждут каждые 10 этажей и на вершине.','Боссы ждут на чётных этажах с 6-го по 98-й и на вершине. Фиолетовые формы появляются с 6-го, золотые с 54-го, пиковые с 78-го.')
edit(576,'equipHero16(x,enemy)','equipHero16(x,enemy,level181)')
edit(2682,'(x,enemy)','(x,enemy,level181)')
edit(2683,'rank16(x.i)','stage19(level181??plus181(x.i))')
edit(2690,'state16.asc[x.i]','ascended19(x.i,level181)')
a[2609]=source('awakening19.js')
a.fill('',2829,2841)
edit(2852,'n=rank16(k)','n=rank16(g.hero)')
a[2855]=' ${seasonal16(k)}${awakening19(g.hero)}'
a[2856]=''
a[2857]=' <div class="barrow">${btn15("Усилить этот облик","plusMode181("+tier17[g.hero]+","+g.hero+")",true,plus181(g.hero)>=16)}${btn15("Призыв","summon16()")}</div>'
for(const n of [3132,3136,3137])edit(n,'s.asc[g.hero]','ascended19(g.hero)')
a[3284]='  if(!world17.skins[k])giveSkin17(k);world17.plus181[k]=Math.max(9,plus181(k));g.hero=k'
a[3287]="  text=skinName181(k)+' · пробуждение III'"
a[3304]=''
a[3345]=' const a=fighter(i,g.lv,false,level),b=fighter(i,g.lv,false,level+1)'
a[3346]=''
a[3362]+='${notice19(i,n,false)}'
edit(3379,'ok?preview181(i,expected)','ok?notice19(i,expected,true)+preview181(i,expected)')
edit(3968,'train19();init17();','train19();init17();inherit19();')
a[2854]=a[2854].replace("k>=38?' · призыв, синтез или событие'","k>=98?'':k>=38?' · призыв, синтез или событие'")
a[455]="  '<span>Пробуждение III · +9</span><button onclick=\"wardrobe16()\">К усилению</button>')+'</div>'"
// Combat controls, energy and distinct names for the grey-skin currency.
a[2368]=source('battle19.js')
a.fill('',2369,2375)
a.fill('',2692,2700)
a.fill('',4223,4231)
a.fill('',4238,4242)
a[2304]='  if(cooldown19(x,i)||(i===3&&x.hp>=x.max*.75))continue'
edit(706,'x.count++;','x.count++;beginCooldown19(x,choice);')
edit(2334,'!x.seal','!cooldown19(x,id)&&!x.seal')
a[2353]+=`
 if(manual&&own&&id===undefined){
  if(ready141(a))id=-2
  else if(!a.skills.some(s=>legal141(a,s)))id=-1
 }`
a[2357]="  $('flash').textContent='Ваш ход · выберите технику'"
edit(2161,'extra16=','spent19=win?cost17():0,extra16=')
a[3672]="  return note"
edit(2182,'(extra16||"")',`(extra16||"")+(spent19?'<small>Энергия −'+spent19+' · сейчас '+world17.energy+'/120</small>':'')`)
edit(2167,"g.lv++;msg+=' · Уровень '+g.lv","levelUp19();msg+=' · Уровень '+g.lv+' · Энергия восстановлена'")
edit(2869,'g.lv++','levelUp19()')
edit(3243,'g.lv+=Math.min(n,100)','levelUp19(Math.min(n,100))')
for(const i of [794,1977])edit(i,'Копия облика','Жетон облика')
edit(807,'Использовать копии','Использовать жетоны')
edit(3241,'Копии для синтеза','Жетоны облика')
edit(3469,"'Серый из копии · '","'Обменять 1 жетон · есть '")
a[3468]+='\n <p>1 жетон облика даёт случайный серый облик. Для усиления нужны три экземпляра одного и того же облика.</p>'
edit(3517,'Синтез из копии','За жетон получен серый облик')
edit(3126,'Отключите авто, чтобы выбирать одну из шести личных техник за 10 энергии. Удар вернёт 5. После трёх действий становится доступен ультимейт.','Нажмите на скрещённые мечи, чтобы переключить автобой. Вручную выбирайте подсвеченную технику за 10 боевой энергии. Цифры показывают, сколько ваших ходов осталось до готовности. Если выбрать нечего, обычный удар вернёт 5 энергии. Каждый четвёртый ход герой сам применяет ультимейт.')
edit(3126,'</div>', '<p>6. За один жетон облика вы получите случайный серый облик. Три одинаковых экземпляра нужны для усиления, три разных одного ранга — для повышения ранга. Пробуждение открывается на +1, +4 и +9.</p><p>7. При повышении уровня запас энергии для путешествий восполняется до 120. Излишек сохраняется.</p></div>')
if(dev)edit(1666,'nextHero13(i,3)','0')
let html=a.slice(1).join('\n').replaceAll('1.8.1</','1.9</').replace('Атлас движений · 1.8.1','Атлас движений · 1.9')
html=html.replace('</body>',()=>'<style>'+source('awakening19.css')+'\n#scene #hud #auto141{background-image:url(data:image/webp;base64,'+ref(fs.readFileSync('assets19/auto.webp').toString('base64'))+')!important}\n'+source('battle19.css')+'</style></body>')
new vm.Script(html.split('<script>')[1].split('</script>')[0])
fs.mkdirSync('.tmp13',{recursive:true});fs.writeFileSync('.tmp13/check19.txt',html)
const out=dev?'.tmp13/check19.html':'builds/AshMoon-1.9.html'
// Stream the large release to avoid a second full HTML allocation.
const fd=fs.openSync(out+'.tmp','w');let pos=0
try{for(const m of html.matchAll(/__PN19_(\d+)__/g)){
 fs.writeSync(fd,html.slice(pos,m.index));fs.writeSync(fd,blobs[+m[1]]);pos=m.index+m[0].length
}fs.writeSync(fd,html.slice(pos))}finally{fs.closeSync(fd)}
fs.renameSync(out+'.tmp',out)
console.log(out,fs.statSync(out).size,'bytes,',lines.length-48,'new sheet pairs')
