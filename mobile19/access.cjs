'use strict'
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs')
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const preview=require('./preview.cjs')
;(async()=>{
 const site=process.argv[2],servers=[],errors=[]
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined})
 try{
  for(const identity of [null,'friend','local-control']){
   const s=await preview(site,0,{identity});servers.push(s)
   const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2})
   p.setDefaultTimeout(8500);p.on('pageerror',e=>errors.push(e.message))
   const shot=name=>p.screenshot({path:path.resolve('.tmp13',name+'.png'),scale:'css'})
   await p.goto(s.url+(identity?'#test':'#main'))
   if(!identity){
    await p.waitForSelector('.login25')
    assert.equal(await p.locator('.login25 input').count(),2)
    await shot('login24')
    assert.equal((await p.request.get(s.url+'owner-tools.js')).status(),401)
    await p.close();continue
   }
   const admin=identity==='local-control'
   const code=await p.request.get(s.url+'assets/game24.js')
   assert.doesNotMatch(await code.text(),/function grant16|const grants16|function admin16/)
   const headers={'oai-authenticated-user-email':'owner@preview.invalid',Origin:new URL(s.url).origin}
   for(const route of ['progress/test','owner-tools.js']){
    assert.equal((await p.request.get(s.url+route,{headers})).status(),admin?200:403)
   }
   if(!admin)assert.equal((await p.request.post(s.url+'progress/test',{headers,data:{owner:true}})).status(),403)
   await p.getByText('Начать игру',{exact:true}).click()
   await p.locator('.starters16 button').last().click()
   await p.locator('.villagegrid16 button').nth(2).click()
   await p.locator('#content .barrow button').first().click()
   await p.waitForFunction(()=>document.getElementById('cloudStatus').textContent==='Сохранено')
   assert.equal(await p.evaluate(()=>testing16),admin)
   assert.equal(await p.evaluate(()=>typeof grant16),admin?'function':'undefined')
   await p.waitForSelector('#waiting17[data-pose]')
   await shot(admin?'owner24':'friend24')
   if(admin){
    await p.locator('#admin16').click()
    await p.waitForSelector('#modal[open] .qa16')
    const n=await p.evaluate(()=>state16.coins)
    await p.evaluate(()=>grant16('resource'))
    assert.ok(await p.evaluate(()=>state16.coins)>n)
   }else{
    assert.equal(await p.locator('#admin16').count(),0)
    await p.locator('#cloudControl').click()
    assert.doesNotMatch(await p.locator('#cloudView').innerText(),/Тестовый|Перенести с/)
    await p.getByText('Пригласить друзей',{exact:true}).click()
    assert.equal(await p.locator('#cloudView input').inputValue(),s.url+'#main')
    await p.getByText('Назад',{exact:true}).last().click()
    await p.getByText('Вернуться в игру',{exact:true}).click()
    await p.locator('#tester16').click()
    await p.locator('#nick16').fill('Искра')
    await p.getByText('Создать профиль',{exact:true}).click()
    await p.waitForFunction(()=>document.querySelector('#net16')?.innerText.includes('Искра'))
    await shot('arena24')
    await p.locator('#net16').getByText('Пригласить друзей').click()
    assert.equal(await p.locator('#cloudView input').inputValue(),s.url+'#main')
    await p.locator('#cloudView').getByText('Назад').click()
    await p.waitForSelector('#net16')
    await p.reload();await p.locator('#tester16').click()
    await p.waitForFunction(()=>document.querySelector('#net16')?.innerText.includes('Искра'))
   }
   await p.close()
  }
  assert.deepEqual(errors,[]);console.log('Вход, ссылка, регистрация, повторный вход и права владельца подтверждены')
 }finally{await browser.close();for(const x of servers){x.mock.close();x.db.close()}}
})().catch(e=>{console.error(e.stack.slice(0,600));process.exitCode=1})
