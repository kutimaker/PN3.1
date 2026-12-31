'use strict'
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
process.env.PN3_TEST='1'
;(async()=>{
 const port=3191,s=require('../village20/server.cjs')(port)
 await new Promise(r=>s.listen(port,'127.0.0.1',r))
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--disable-background-networking']})
 const errors=[]
 try{
  for(const test of [false,true]){
   const p=await browser.newPage({viewport:{width:390,height:844}})
   p.setDefaultTimeout(6500)
   p.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,130))})
   await p.goto('http://127.0.0.1:'+port+(test?'/#test':'/#main'))
   const click=s=>p.locator(s).first().click()
   await click('.starters16 button');await click('.villagegrid16 button');await click('#content .barrow button')
   await click('.more17');await click('.quick17 button[onclick="school22()"]')
   if(test){
    assert.equal(await p.evaluate(()=>grants16.at(-1)[0]),'Знаки мастера')
    await click('button[onclick="trial22(0)"]')
    assert.equal(await p.evaluate(()=>{if(busy)start();return journey13.cleared}),0)
    const exchange=await p.evaluate(()=>{
     goHome()
     const m=mastery22()
     m.ranks=[10,10,10];m.marks=6;g.gold=1499
     const before=state16.coins
     exchange22(6,1);if(m.marks!==6)throw Error('overspend')
     g.gold++;exchange22(6,1);exchange22(6,1);exchange22(3,0)
     return [g.gold,state16.coins-before,m.marks]
    })
    assert.deepEqual(exchange,[0,3,0])
   }else{
    assert.equal(await p.locator('.lesson22 button:disabled').count(),3)
    const result=await p.evaluate(()=>{
     const gold=g.gold
     learn22(0,0);trial22(0)
     if(g.gold!==gold||busy)throw Error('unlocked')
     givePet17(3);panel(9)
     const dust=g.dust
     petStudy(1);petStudy(1);petStudy(1)
     return [gold-g.gold,dust-g.dust,dojo.pets[3][1]]
    })
    assert.deepEqual(result,[150,6,3])
    await p.reload();await p.waitForSelector('#waiting17')
    assert.equal(await p.evaluate(()=>dojo.pets[3][1]),3)
   }
   await p.close()
  }
  assert.deepEqual(errors,[])
  console.log('OK · блокировки, цены обучения, сохранение, тестовый режим и обмен знаков')
 }finally{await browser.close();s.close()}
})().catch(e=>{console.error(e.stack.slice(0,550));process.exitCode=1})
