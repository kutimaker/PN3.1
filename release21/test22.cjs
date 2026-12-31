'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
process.env.PN3_TEST='1'
;(async()=>{
 const port=3192,server=require('../village20/server.cjs')(port)
 await new Promise(r=>server.listen(port,'127.0.0.1',r))
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--disable-background-networking']})
 try{
  const page=await browser.newPage({viewport:{width:1350,height:815}})
  const errors=[]
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.stack?.slice(0,190))})
  page.setDefaultTimeout(6000)
  await page.addInitScript(s=>{if(!localStorage.getItem('ashmoon-worlds-v2'))localStorage.setItem('ashmoon-worlds-v2',s)},fs.readFileSync('.tmp13/'+(process.argv[2]||'finalRoute22')+'-profile.json','utf8'))
  const ev=f=>page.evaluate(f)
  const click=s=>page.locator(s).first().click()
  const shot=async s=>{await page.waitForTimeout(220);await page.screenshot({path:'.tmp13/'+s+'.png'})}
  await page.goto('http://127.0.0.1:'+port+'/#main')
  assert.equal(await ev(()=>!testing16&&journey13.cleared===250),true)
  await click('.tasks17 button[onclick="school22(1)"]')
  await shot('trials22')
  await click('.tabs22 button')
  await shot('school22')
  const initial=await ev(()=>g.gold)
  await click('.lesson22 button')
  await ev(()=>learn22(0,0))
  assert.equal(await ev(()=>g.gold),initial-200)
  await ev(()=>{
   for(let i=0;i<3;i++)for(let j=0;j<5;j++)learn22(i,j)
   learn22(0,5)
  })
  assert.deepEqual(await ev(()=>mastery22().ranks),[5,5,5])
  assert.equal(await ev(()=>g.gold),initial-19500)
  await page.setViewportSize({width:390,height:844})
  await shot('schoolPhone22')
  await click('.tabs22 button:nth-child(2)');await shot('trialsPhone22')
  assert.ok(await ev(()=>$('modal').scrollWidth<=$('modal').clientWidth+1))
  await click('#school22 button[onclick="trial22(0)"]')
  await ev(()=>{if(busy)start()})
  await click('button[onclick="continue16()"]')
  const stats=await ev(()=>{
   const m=mastery22(),losses=[],before=g.gold,seen=[]
   for(let j=0;j<90&&m.wins<15;j++){
    const d=stage22(),energy=world17.energy,marks=m.marks
    trial22(d.wins)
    if(!busy||b.trial22!==d.land+1)throw Error('blocked '+d.wins+' '+$('content').innerText.slice(0,100))
    start()
    if(busy)throw Error('unfinished trial')
    if(m.wins===d.wins){
     losses.push(d.wins)
     if(world17.energy!==energy||m.marks!==marks)throw Error('failed trial charged')
    }else{
     seen.push(d.i)
     const gold=g.gold
     if(m.marks!==marks+1)throw Error('missing mark')
     start()
     if(busy||g.gold!==gold||m.marks!==marks+1)throw Error('duplicate trial')
     trial22(d.wins)
     if(busy)throw Error('stale trial')
    }
    goHome()
   }
   const end=g.gold
   for(let j=5;j<10;j++)for(let i=0;i<3;i++)learn22(i,j)
   const beforeReset=g.gold
   learn22(0,m.ranks[0])
   if(g.gold!==beforeReset)throw Error('overspend')
   return {seen,losses,before,end,m,remaining:g.gold,lv:g.lv,energy:world17.energy}
  })
  console.log(JSON.stringify(stats))
  assert.equal(stats.m.wins,15);assert.ok(stats.remaining>=0)
  await page.reload()
  assert.deepEqual(await ev(()=>mastery22()),stats.m)
  await click('.tasks17 button[onclick="school22(1)"]');await shot('next22')
  assert.equal(await ev(()=>stage22().lap),1)
  await ev(()=>{goHome();panel(9)})
  await shot('petPhone22')
  assert.deepEqual(errors,[])
  console.log('OK · story save, training, trials, rollover, phone')
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e.stack.slice(0,600));process.exitCode=1})
