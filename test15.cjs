const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const folder=path.join(__dirname,'.tmp13')
fs.mkdirSync(folder,{recursive:true})
for(const k of ['TMP','TEMP','TMPDIR'])process.env[k]=folder
const version='1.5'
const url=require('node:url').pathToFileURL(path.join(__dirname,'builds/AshMoon-'+version+'.html')).href
;(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--disable-background-networking','--no-first-run']})
 try{
 const page=await browser.newPage({viewport:{width:1280,height:860}})
 const errors=[]
 page.setDefaultTimeout(14000)
 page.on('pageerror',e=>{console.log(e.message.slice(0,170),e.stack?.slice(0,200));errors.push(e.message)})
 await page.goto(url,{timeout:120000})
 const ev=(f,v)=>page.evaluate(f,v),shot=async n=>{await page.waitForTimeout(310);await page.screenshot({path:path.join(folder,n+'.png')})},click=s=>page.locator(s).first().click()
 const fresh=async()=>{await ev(()=>localStorage.clear());await page.reload({timeout:120000})}
 assert.deepEqual(errors,[])
const suite=process.argv[2]||'ui'
if(suite==='migration'){
 const previous=url.replace('AshMoon-1.5.html','AshMoon-1.4.1.html')
 await ev(()=>localStorage.clear())
 await page.goto(previous,{timeout:120000})
 assert.equal(await ev(()=>g.school.length),38)
 const state=await ev(()=>{
  g.hero=33;g.lv=92;g.gold=33444;g.floor=101;journey13.summit=true;journey13.cleared=28;journey13.regions14=[25,3,0,0,0]
  g.equip[3].n=9;g.bag[2].locked=true;g.school[33][0]=7;vault.suits[33]=4
  persist();return localStorage.getItem('ashmoon-worlds-v2')
 })
 await page.goto(url,{timeout:120000})
 await ev(s=>localStorage.setItem('ashmoon-worlds-v2',s),state)
 await page.reload({timeout:120000})
 const before=JSON.parse(state),now=await ev(()=>JSON.parse(localStorage.getItem('ashmoon-worlds-v2')))
 for(const k of ['hero','lv','gold','floor','journey13','equip','bag','pet','skills','rank','serial'])assert.deepEqual(now[k],before[k],k)
 assert.deepEqual(now.school.slice(0,38),before.school)
 assert.deepEqual(now.vault.suits.slice(0,38),before.vault.suits)
 await ev(()=>{switchDesk(false);catalog14();showPiece14(8,7)})
 assert.equal(await page.locator('#content .set14 .gear15').count(),72)
 console.log('PASS · миграция сохранения 1.4.1 и коллекции')
}
if(suite==='controls')await require('./controls15.cjs')({page,ev,shot,click,assert,fresh})
if(suite==='campaign')await require('./campaign14.cjs')({page,ev,shot,assert})
if(suite==='ui'){
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:860})
  for(const [name,fn] of Object.entries({city:'goHome()',bag:'switchDesk(false)',forge:'switchDesk(true)',skills:'panel(2)',shop:'panel(5)',sale:'shopTab15=1;panel(5)',map:'villages15(2)',tower:'tower15()',arena:'arena15()',guild:'hub15.clan=1;guild15()',heroes:'panel(1);bySeries(7);pick(38)',demo:'demo(true)'})){
   await ev(fn);if(name==='demo')await page.waitForTimeout(640)
   await shot(name+'15-'+width)
   assert.deepEqual(await ev(()=>[document.documentElement.scrollWidth,$('modal').scrollWidth-$('modal').clientWidth]),[width,0],name+' '+width)
  }
  await ev(()=>{shopTab15=0;goHome()})
 }
}
if(suite==='logic'){
 const result=await ev(()=>{
  const ok=(x,where)=>{if(!x)throw Error(where)}
  const html=document.createElement('canvas');html.width=1200;html.height=1000
  html.style='background:#493742;z-index:999;position:absolute;top:0;left:0;width:1200px'
  const painter=html.getContext('2d'),c=document.createElement('canvas');c.width=c.height=210
  const check=c.getContext('2d',{willReadFrequently:true})
  g.lv=35;g.gold=24000;g.dust=600
  ok(ids13.length===48,'roster')
  for(let j=0;j<12;j++){
   const id=38+j;g.hero=id;g.school[id][0]=3;vault.suits[id]=2
   awake15(id);ok(g.hero===id+12&&g.school[g.hero][0]===3&&vault.suits[g.hero]===2,'promotion '+id)
   const coins=g.gold;awake15(id);ok(coins===g.gold,'duplicate')
  }
  $('modal').close()
  ok(ids13.length===60&&g.gold===14400&&g.dust===312,'cost')
  let icons=new Set()
  for(let j=0;j<9;j++){
   for(let k=0;k<8;k++)icons.add(art14({t:k,skin:j}).match(/data-icon="(\d+)"/)[1])
   for(let count of [0,1,3,4,7,8]){
    g.equip=types.map((_,k)=>k<count?item(k,k===7?1:3,0,j):null)
    const s=sets15()[j]
    ok(s.bonus.length===(count===0?0:count<4?1:count<8?2:3),'tier')
    if(count===8)ok(s.tiers[1].rank===4&&s.tiers[2].rank===2,'mixed')
    const x=fighter(61,35)
    ok(keys14.every(k=>Number.isFinite(x[k])),'stats')
    if(count===4||count===8){
     const actual=sets15
     let plain
     try{sets15=()=>[];plain=fighter(61,35)}finally{sets15=actual}
     ok(s.bonus.every(([k,v])=>x[keys14[k]]>=plain[keys14[k]]+v-.0001||k===10||k===12),'real bonus')
    }
   }
  }
  ok(icons.size===36,'icon coverage')
  let frames=0,duels=0
  for(let i=38;i<62;i++){
   const x=fighter(i,35),y=fighter(1,35,true)
   x.count=1;ok(special(x,y).includes(book[i][0]),'signature')
   x.count=3;ok(special(x,y).includes(book[i][1]),'ultimate')
   for(let n=0;n<60;n++){
    body10(c,i,n)
    if(!check.getImageData(0,0,210,210).data.some((v,k)=>k%4===3&&v))throw Error('blank '+i+'/'+n)
    frames++
   }
   for(const key of ['attack','special','ultimate'])for(let k=0;k<=20;k++){
    const z=geometry11(i,38,key,k/20,10,190,195,100,false,false)
    paint11(check,i,key,k/20,z,false,false)
   }
   const idx=i-38
   body10(c,i,55)
   painter.drawImage(c,idx%6*200,Math.floor(idx/6)*240,200,200)
   painter.fillStyle='#fff';painter.fillText(heroes[i],idx%6*200+80,Math.floor(idx/6)*240+212)
  }
  for(let i=0;i<62;i++)for(let j=0;j<62;j++){
   const events=plan13(fighter(i,35),fighter(j,35,true))
   ok(events.length&&events.length<=60&&events.every(e=>Number.isFinite(e.left.hp+e.right.hp+e.left.time+e.right.time+e.heroDmg)),'pair '+i+'/'+j)
   duels++
  }
  persist();document.body.append(html);return {frames,duels,icons:icons.size}
 })
 console.log(result)
 await page.setViewportSize({width:1280,height:1000})
 await shot('poses15')
 await page.reload({timeout:120000})
 assert.deepEqual(await ev(()=>[g.hero,g.gold,ids13.length,vault.suits[g.hero],g.school[g.hero][0],sets15()[8].count]),[61,14400,60,2,3,8])
 await ev(()=>gallery08(61));await click('#all09');await shot('atlas15')
}
if(suite==='flows'){
 const button=async name=>page.getByRole('button',{name,exact:true}).first().click()
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:860})
  await fresh()
  await ev(()=>{g.lv=18;g.gold=4400;g.dust=90;draw()})
  await click('.dock15 button:first-child');await button('Хвост Феи')
  await click('.album [onclick="pick(38)"]');await click('.promote15 .hot')
  assert.equal(await ev(()=>g.hero),50)
  await click('.reel + .barrow .hot');await page.waitForTimeout(720);await shot('cast15-'+width)
  await click('#modal>div:first-child button')
  await button('Инвентарь');await click('#desk .pack .tile')
  await click('.info>button');await click('.bar15 button:nth-of-type(2)')
  await click('.info .quick13 button')
  assert.equal(await ev(()=>mix.length),3)
  await click('.bar15 button:last-child')
  await button('Навыки');await click('.skill15 .hot')
  assert.equal(await ev(()=>dojo.ranks[1]),2)
  await click('#modal>div:first-child button')
  await click('.dock15 button:last-child');await button('Оружие')
  const count=await ev(()=>g.bag.length)
  await click('.offer15 button');assert.equal(await ev(()=>g.bag.length),count+1)
  await button('В сумку');await click('.bar15 button:last-child')
  await button('Карта мира');await click('.world15 button');await button('К заданиям →')
  assert.ok(await ev(()=>$('map13').open))
  await ev(()=>{$('map13').close();goHome()})
  await click('.dock15 button:nth-child(7)');await button('Лунный лист');await click('.paper15 .hot')
  assert.equal(await ev(()=>hub15.contribution),100)
  await button('Босс гильдии');await button('Начать рейд')
  assert.equal(await ev(()=>duel15.kind),'raid')
  await click('#fight');await shot('raid15-'+width)
  assert.ok(await ev(()=>!busy&&$('modal').open&&g.rating===1000))
  await click('#modal .barrow button:first-child');await click('.dock15 button:nth-child(6)');await button('Дуэль PvP')
  const code=await ev(()=>encode15())
  await page.fill('#code15','INVALID');await button('Начать дуэль')
  assert.ok(await ev(()=>!busy&&$('notice').textContent.includes('код')))
  await page.fill('#code15',code);const pre=await ev(()=>[g.gold,g.dust,g.bag.length,g.rating])
  await button('Начать дуэль');await page.waitForTimeout(450);await shot('battle15-'+width)
  assert.equal(await ev(()=>b.i),50)
  await click('#fight')
  assert.deepEqual(await ev(()=>[g.gold,g.dust,g.bag.length,g.rating]),pre)
  await ev(()=>goHome());await button('Арена PvP');await click('.rivals15 button')
  await click('#fight')
  assert.equal(await ev(()=>hub15.wins+hub15.loss),1)
  await click('#modal .barrow button:first-child');await click('.sky15 button:nth-child(2)');await button('Войти в бой');await click('#fight')
  assert.deepEqual(await ev(()=>[hub15.marks,g.floor]),[1,2])
  await button('Продолжить')
  assert.ok(await ev(()=>busy))
  await click('#fight');await click('#modal .barrow button:first-child')
  await page.reload({timeout:120000})
  assert.deepEqual(await ev(()=>[g.hero,g.floor,hub15.marks,hub15.contribution>=100]),[50,3,2,true])
  console.log('PASS',width)
 }
}
assert.deepEqual(errors,[])
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
