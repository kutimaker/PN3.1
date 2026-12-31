'use strict'
const assert=require('node:assert/strict'),crypto=require('node:crypto')
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
;(async()=>{
 const s=await require('./preview.cjs')(process.argv[2],0,{identity:null})
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH}),errors=[]
 try{
  async function play(login,w,level,pet){
   const page=await browser.newPage({viewport:{width:w,height:890}})
   page.on('pageerror',e=>errors.push(e.message))
   const r=await page.request.post(s.url+'account',{headers:{Origin:new URL(s.url).origin},data:{cmd:'register',login,password:crypto.randomBytes(16).toString('hex')}})
   const {token}=await r.json()
   assert.ok(token)
   await page.addInitScript(t=>localStorage.setItem('ashmoon-game-session25',t),token)
   await page.goto(s.url)
   await page.getByText('Начать игру',{exact:true}).click()
   await page.locator('.starters16 button').nth(pet===3?1:3).click()
   await page.locator('.villagegrid16 button').nth(1).click()
   await page.locator('#content .barrow button').first().click()
   await page.evaluate(([lv,i])=>{
    givePet17(i);g.pet=i;g.lv=lv;g.fast=4;g.autoSkills141=true;state16.coins=3
    g.mode=2;draw();mark28()
   },[level,pet])
   await page.waitForFunction(()=>document.getElementById('cloudStatus').textContent==='Сохранено')
   assert.ok(await page.locator('.dock17 .red28').count()>=3)
   const info=await page.evaluate(()=>[...document.querySelectorAll('.dock17 .red28')].map(el=>[el.title,getComputedStyle(el,':before').display]))
   assert.ok(info.every(([,v])=>v!=='none'),JSON.stringify(info))
   await page.evaluate(()=>board27())
   await page.waitForSelector('.rankrow27')
   return page
  }
  const x=await play('Весна28',390,15,3),y=await play('Осень28',1250,16,9)
  await x.evaluate(()=>page27(0,1))
  await x.locator('.rankrow27').getByText('Вызвать',{exact:true}).first().click()
  await y.waitForFunction(()=>document.querySelector('[onclick*="accept"]'))
  await y.locator('[onclick*="accept"]').first().click()
  for(const p of [x,y])await p.waitForSelector('#matchbar28')
  for(const [p,lv,pet] of [[x,15,3],[y,16,9]]){
   const current=await p.evaluate(()=>[a.l,b.l,a.pet,b.pet])
   assert.deepEqual(current,[lv,31-lv,pet,12-pet])
  }
  await Promise.all([x,y].map(p=>p.waitForFunction(()=>!reel28&&document.getElementById('content').innerText.includes('На арену'),null,{timeout:65000})))
  const results=await Promise.all([x,y].map(p=>p.evaluate(()=>[g.lastArena28,g.wins,document.getElementById('log').innerText])))
  assert.equal(results[0][0],results[1][0]);assert.equal(results[0][1]+results[1][1],1)
  assert.equal(s.db.prepare('SELECT COUNT(*) n FROM game_gifts').get().n,1)
  assert.deepEqual(errors,[])
  console.log('OK 2 connected browsers, real saves, pets, autoplay and single reward')
 }finally{await browser.close();s.mock.close();s.db.close()}
})().catch(e=>{console.error(e.stack.slice(0,600));process.exitCode=1})
