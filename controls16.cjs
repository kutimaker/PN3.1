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
await page.goto(require('node:url').pathToFileURL(path.join(__dirname,'builds/AshMoon-1.6.html')).href,{timeout:150000})
assert.deepEqual(errors,[])
await click('.starters16 button:nth-child(8)');await click('.villagegrid16 button');await click('#content .barrow button')
await ev(()=>{g.lv=50;panel(1);pick(44);demo(true)})
await shot('ult16')
await ev(()=>{details16()});assert.ok(await page.locator('#content .item').count()>=6)
await ev(()=>{shopTab15=1;panel(5)})
assert.equal(await page.locator('.offer15').count(),9)
await ev(()=>{shopTab15=0;catalog14()})
assert.equal(await page.locator('.set14').count(),10)
await ev(()=>{g.fast=4;state16.wings[0]=5;state16.wing=0;Math.random=()=>0;changeMode(3);g.rival=44;draw()})
await click('#auto141');await click('#fight')
await page.waitForFunction(()=>waiting141)
await ev(()=>{a.hp=a.max=b.hp=b.max=20000;g.fast=1})
await click('.strip13 button:nth-child(6)')
assert.ok(await ev(()=>a.cast===1&&a.fx===a.skills[5]))
await page.waitForSelector('.combatWing16',{state:'attached'})
await shot('proctest16')
await ev(()=>g.fast=4)
for(let i=0;i<2;i++){
 await page.waitForFunction(()=>waiting141,null,{timeout:11000});await click('#hit141')
}
await page.waitForFunction(()=>waiting141&&ready141(a),null,{timeout:11000})
await click('#ult141');assert.ok(await ev(()=>a.cast===2));await click('#auto141');await click('#fight')
assert.equal(await ev(()=>g.wins),0)
console.log('manual, wings, ultimate, skip')
await ev(()=>{goHome();state16.wing=-1;g.autoSkills141=true;g.fast=1;changeMode(0);start();start();finish(true)})
assert.equal(await ev(()=>g.wins),1)
await click('#content .hot')
assert.ok(await ev(()=>busy&&journey13.room===1))
await ev(()=>{start();goHome()})
console.log('continue OK')
console.log(await ev(()=>{
 let r=[]
 for(let k=0;k<6;k++){
  const d=schedule16()[k];launch16(k)
  if(!busy||b.i!==d.i||!Number.isFinite(b.max+b.atk))throw Error('event '+k)
  const n=state16.coins
  b.hp=0;finish(true);finish(true)
  if(state16.coins<n+d.coins||!state16.claimed[d.key])throw Error('coins '+k)
  r.push([d.name,state16.coins-n])
  start()
  if(busy)throw Error('repeated event')
  goHome()
 }
 return r
}))
await ev(()=>{panel(1);pick(0);state16.pass=950;state16.paid=9;gainPass16(50);wardrobe16()})
await shot('seasonal16')
await ev(()=>{wearLook16(-1);goHome();switchDesk(true);g.bag=Array.from({length:3},(_,j)=>item(j,2));mix=g.bag.map(v=>v.id);Math.random=()=>.99;fuse()})
assert.deepEqual(await ev(()=>[g.bag.length,g.bag[0].r]),[1,2])
console.log('forge, event and appearance OK')
assert.deepEqual(errors,[]);console.log('OK')
}finally{await browser.close()}
})().catch(e=>{console.log(String(e).slice(0,400),e.stack?.slice(-320));process.exitCode=1})
