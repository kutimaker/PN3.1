const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const folder=path.join(__dirname,'.tmp13');fs.mkdirSync(folder,{recursive:true})
for(const k of ['TEMP','TMP','TMPDIR'])process.env[k]=folder
;(async()=>{
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--disable-background-networking','--no-first-run']})
try{
const page=await browser.newPage({viewport:{width:1280,height:870}})
page.setDefaultTimeout(5000)
const errors=[]
page.on('pageerror',e=>{console.log(e.message.slice(0,120),e.stack?.slice(0,260));errors.push(e.message)})
const ev=(f,d)=>page.evaluate(f,d),click=s=>page.locator(s).first().click(),shot=async n=>{await page.waitForTimeout(250);await page.screenshot({path:path.join(folder,n+'.png')})}
await page.goto(require('node:url').pathToFileURL(path.join(__dirname,'builds/AshMoon-1.8.html')).href,{timeout:150000})
assert.deepEqual(errors,[])
assert.equal(await page.locator('.starters16 button').count(),8)
await click('.starters16 button:nth-child(8)')
await shot('introPet18')
await click('.villagegrid16 button:nth-child(4)');await click('#content .barrow button')
await shot('townPet18')
console.log(await ev(()=>[g.hero,g.pet,ids13.filter(owned17),state16.village,document.querySelector('.face17').innerText,poses10[g.hero].idle]))

await click('.dock17 button:nth-child(4)');await click('[onclick="purchasePet17(3)"]')
await shot('firstPet18')
const report=await ev(()=>{
 let seed=684;const old=Math.random;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const stats=[]
 try{
  function run(mode,n,lv,quality){
   g.lv=lv;g.mode=mode;journey13.room=mode?0:n;g.floor=mode?n:1
   g.equip=types.map((_,i)=>item(i,quality,0,0))
   const p=fighter(44,g.lv),q=opponent()
   let wins=0
   for(let i=0;i<200;i++){
    const u={...p,time:100/p.spd},v={...q,time:100/q.spd}
    const m=plan13(u,v).at(-1)
    if(!Number.isFinite(m.left.hp+m.right.hp))throw Error('hp')
    wins+=Number(m.left.hp/m.left.max>m.right.hp/m.right.max)
   }
   stats.push([mode,n,lv,quality,p.max,p.atk,q.max,q.atk,q.l,wins/2])
  }
  for(let i=0;i<=4;i++)run(0,i,2,0)
  for(let m=0;m<=1;m++)for(let q of [0,3,5])for(let n of [17,18,19,20])run(m,n,22,q)
  run(0,249,80,5);run(1,101,80,5)
  g.floor=1;journey13.room=3;g.lv=2;g.mode=0;g.equip=types.map((_,i)=>item(i,0,0,0));draw();return stats
 }finally{Math.random=old}
})
console.log(report.map(v=>v.join(' ')).join('\n'))
assert(report[3][9]>51)
assert(report[5][6]<report[9][6]&&report[9][6]<report[13][6])
await ev(()=>{goHome();vault.tokens[1]=20;panel(9)})
await click('.kennel18 .barrow button:nth-child(3)');await shot('shopPet18')
await click('.kennel18 .grid17 button:nth-child(2)');await shot('boughtPet18')
assert.deepEqual(await ev(()=>[vault.tokens[1],world17.pets[4],g.pet]),[15,1,3])
await ev(()=>{petShop18(5);petShop18(6);petPage18(1,0);choosePet18(3)})
assert.equal(await ev(()=>petChosen18.length),0)
for(let i=0;i<3;i++)await click('.kennel18 .grid17 button:not(:disabled):not(.chosen18)')
await shot('fusePet18');await click('button[onclick="fusePet18()"]');await shot('prizePet18')
assert.match(await page.locator('.report18').innerText(),/Зелёный/)
await click('button:has-text("Взять с собой")')
assert.equal(await ev(()=>petTier18[g.pet]),1)
console.log(await ev(()=>{
 const ck=(b,m)=>{if(!b)throw Error(m)},w=world17
 ck(new Set(petRanks18.flat()).size===42&&petRanks18.flat().every(i=>roster12[i]&&i>=3),'pools')
 ck(petOdds18.reduce((a,b)=>a+b)===100,'odds')
 const old=Math.random
 try{
  for(let r=1;r<5;r++){
   for(const z of [.99999,.001]){
    const v=petRanks18[r].slice(0,3);v.forEach(i=>givePet17(i));v.forEach(i=>givePet17(i))
    petPage18(1,r);v.forEach(i=>choosePet18(i))
    const prev=v.map(i=>w.pets[i]);Math.random=()=>z;fusePet18()
    ck(v.every((i,k)=>(w.pets[i]||0)===prev[k]-Number(z<.5||k>0)),'debit '+r)
    ck($('title').innerText.includes(z>.5?'не удался':'Успешный'),'outcome '+r)
   }
  }
  ck(petTier18[petSummon18(()=>.999)]===5,'rare')
  const prev=w.pets[44];vault.tokens[1]=0;petShop18(44);ck(w.pets[44]===prev,'price')
 }finally{Math.random=old}
 goHome();persist();return 'pet odds, synthesis and protection OK'
}))
await page.setViewportSize({width:390,height:844})
await ev(()=>petPage18(2,5));await shot('pets390v18')
await ev(()=>{petPage18(1,1);choosePet18(8);choosePet18(14)});await shot('pf390v18')
await ev(()=>{goHome();changeMode(0);start()});await shot('oldPine18');await ev(()=>start())
const check=()=>ev(()=>[g.pet,world17.pets,vault.tokens[1],dojo.pets[g.pet]])
const before=await check();await page.reload({timeout:150000})
assert.deepEqual(await check(),before);assert.deepEqual(errors,[])
console.log('OK')
}finally{await browser.close()}
})().catch(e=>{console.log(e.stack?.slice(0,560));process.exitCode=1})
