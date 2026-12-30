const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
const url=require('url').pathToFileURL(process.cwd()+'/builds/AshMoon-1.3.html').href
;(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-background-networking','--no-first-run']})
 try{
 const page=await browser.newPage({viewport:{width:1280,height:850}})
 page.setDefaultTimeout(7000)
 const errors=[];page.on('pageerror',e=>{console.log(e.message.slice(0,220),e.stack?.slice(0,240));errors.push(e.message)})
 await page.goto(url,{timeout:100000})
 const ev=x=>page.evaluate(x),click=x=>page.locator(x).first().click(),shot=async f=>{await page.waitForTimeout(440);await page.screenshot({path:f+'.png'})}
await ev(()=>{changeMode(3);g.rival=3;draw()});await shot('spar13')
await ev(()=>{goHome();openStory13(0)})
await click('.start13')
await page.waitForTimeout(1340)
await shot('story-battle13')
await page.waitForFunction(()=>$('enemyPet').style.visibility==='hidden',null,{timeout:20000})
await page.locator('#scene').screenshot({path:'enemy-action13.png'})
await click('#speed');await click('#speed')
await page.waitForFunction(()=>!busy,null,{timeout:30000})
await shot('loot13')
console.log('автобой',await ev(()=>[$('title').textContent,g.wins,journey13.cleared,$('log').textContent.slice(-170)]))
console.log('скорости',await ev(()=>{
 $('modal').close();g.rank=18;g.mode=0;journey13.room=0
 const base=JSON.stringify(g),random=Math.random,results=[]
 for(let speed of [1,2,4]){
  let seed=11;Math.random=()=>((seed=seed*16807%2147483647)-1)/2147483646
  Object.assign(g,JSON.parse(base),{fast:speed});g.journey13=journey13;journey13.room=0;journey13.cleared=1
  start();let remaining=events13.length
  start();results.push(JSON.stringify([turn,$('log').textContent,g.gold,g.xp,g.wins,g.bag[0].r]))
  if(turn!==remaining)throw Error('пропуск')
  $('modal').close()
 }
 Math.random=random
 if(new Set(results).size!==1)throw Error('расхождение')
 return results[0].slice(0,90)
}))
await ev(()=>{g.fast=4;g.rank=30;changeMode(1);window.baseWins=g.wins;auto6()})
await page.waitForFunction(()=>!chain&&!busy,null,{timeout:45000})
console.log('серия',await ev(()=>{if(g.wins!==baseWins+3||g.floor!==4)throw Error('ошибка серии');return [g.wins-baseWins,g.floor]}))

if(errors.length)throw Error(errors.join(' '))}finally{await browser.close()}})().catch(e=>{console.error(e.message.slice(0,480));process.exitCode=1})
