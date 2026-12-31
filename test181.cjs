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
await page.goto(require('node:url').pathToFileURL(path.join(__dirname,'builds/AshMoon-1.8.1.html')).href,{timeout:150000})
assert.deepEqual(errors,[])
assert.equal(await page.locator('.starters16 button').count(),8)
await click('.starters16 button:nth-child(8)')
await shot('intro17')
await click('.villagegrid16 button:nth-child(4)');await click('#content .barrow button')
await shot('town17')
console.log(await ev(()=>[g.hero,g.pet,ids13.filter(owned17),state16.village,document.querySelector('.face17').innerText,poses10[g.hero].idle]))
const close=()=>ev(()=>$('modal').close())
await click('.dock17 button:nth-child(3)');await shot('wheel17');await close()
await click('.dock17 button:nth-child(1)');await shot('heroes17');await close()
await click('.dock17 button:nth-child(4)');await shot('pets17');await close()
await click('.dock17 button:nth-child(6)');await shot('arena17');await ev(()=>arena15(2));await shot('tokens17');await close()
await click('.npc0');await shot('food17');await close()
await click('.npc1');await click('[onclick="errand17(1)"]');await close()
await ev(()=>wardrobe16());await shot('wardrobe17');await close()
await ev(()=>details16());await shot('moves17');await close()
await click('.dock17 button:nth-child(2)');await shot('bag17');await ev(()=>switchDesk(true));await shot('forge17');await ev(()=>goHome())
for(const width of [1280,390]){
 await page.setViewportSize({width,height:width===390?844:900})
 for(let i=0;i<5;i++){
  await ev(i=>{state16.village=i;draw()},i)
  await shot('town'+width+'v'+i)
  assert.equal(await ev(()=>[...document.querySelectorAll('.dock17 button,.quick17 button,.place17')].every(x=>getComputedStyle(x).backgroundColor==='rgba(0, 0, 0, 0)')),true)
  const expanded=await ev(()=>getComputedStyle(document.querySelector('.tasks17 button:last-child')).display!=='none')
  await click('.fold17')
  assert.equal(await ev(()=>getComputedStyle(document.querySelector('.tasks17 button:last-child')).display!=='none'),!expanded)
  if(width===390&&i===2)await shot('smallTasks17')
  await click('.fold17')
  assert.equal(await page.locator('.town17 .place17').count(),5)
  assert.equal(await ev(()=>document.documentElement.scrollWidth),width)
 }
}
await ev(()=>summon16());await shot('smallWheel17');await close()
await page.reload({timeout:150000})
assert.deepEqual(await ev(()=>[g.hero,state16.village,g.pet,$('modal').open]),[44,4,-1,false])
console.log(await ev(()=>{
 let total=0
 for(let i of ids13){
  if(new Set(kit16(i)).size!==6||kit16(i).some(k=>!moveName16(i,k)))throw Error('kit '+i)
  for(let j of ids13){
   const left=fighter(i,35),right=fighter(j,35,true),events=plan13(left,right)
   if(!events.length||events.some(e=>!Number.isFinite(e.left.hp+e.right.hp+e.left.time+e.right.time+e.heroDmg)))throw Error('pair '+i+' '+j)
   total++
  }
 }
 return {total}
}))
assert.deepEqual(errors,[]);console.log('OK')
}finally{await browser.close()}
})().catch(e=>{console.log(String(e).slice(0,400),e.stack?.slice(-320));process.exitCode=1})
