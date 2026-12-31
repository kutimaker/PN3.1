const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require(process.env.PLAYWRIGHT_PATH)
;(async()=>{
 const s=await require('./preview.cjs')(process.argv[2],0,{identity:null})
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH})
 const pass=require('crypto').randomBytes(20).toString('hex'),errors=[]
 try{
  async function open(width){
   const p=await browser.newPage({viewport:{width,height:width===390?844:900},isMobile:width===390,hasTouch:width===390})
   p.setDefaultTimeout(12000)
   p.on('pageerror',e=>errors.push(e.message))
   await p.goto(s.url)
   await p.waitForSelector('.login25')
   return p
  }
  async function fill(p,name,register=false,pw=pass){
   if(register)await p.getByText('Регистрация',{exact:true}).click()
   await p.locator('input[name=username]').fill(name)
   await p.locator('input[type=password]').first().fill(pw)
   if(register)await p.locator('input[type=password]').last().fill(pw)
   await p.locator('button[type=submit]').click()
  }
  const a=await open(1300),b=await open(390)
  await b.screenshot({path:'.tmp13/mobile-login25.png'})
  await fill(a,'Ветер25',true)
  await a.getByText('Начать игру',{exact:true}).click()
  await a.locator('.starters16 button').last().click()
  await a.locator('.villagegrid16 button').nth(2).click()
  await a.locator('#content .barrow button').first().click()
  await a.waitForFunction(()=>document.getElementById('cloudStatus').textContent==='Сохранено')
  const token=await a.evaluate(()=>localStorage.getItem('ashmoon-game-session25'))
  const headers={'X-AshMoon-Session':token}
  assert.equal((await a.request.get(s.url+'progress/test',{headers})).status(),403)
  assert.equal((await a.request.get(s.url+'owner-tools.js',{headers})).status(),403)
  await fill(b,'ветер25',false,pass+'bad')
  await b.waitForSelector('.error25:not(:empty)')
  await fill(b,'ВЕТЕР25')
  await b.waitForSelector('#waiting17[data-pose]')
  const snapshot=p=>p.evaluate(()=>[g.hero,g.lv,g.rpg16.village,g.gold])
  assert.deepEqual(await snapshot(a),await snapshot(b))
  await b.screenshot({path:'.tmp13/mobile-town25.png'})
  await b.locator('#tester16').click()
  await b.locator('#nick16').fill('Искра')
  await b.getByText('Создать профиль',{exact:true}).click()
  await b.waitForFunction(()=>document.querySelector('#net16')?.innerText.includes('Искра'))
  // A new device may have advanced the server revision while this tab was idle.
  await b.close()
  if(await a.locator('#cloudView[open]').count()){
   await a.getByText('Загрузить из облака',{exact:true}).click()
   await a.waitForSelector('#waiting17')
  }
  await a.waitForFunction(()=>document.getElementById('cloudStatus').textContent==='Сохранено')
  await a.locator('#cloudControl').click()
  await a.getByText('Выйти · Ветер25',{exact:true}).click()
  await a.waitForSelector('.login25')
  assert.equal((await a.request.get(s.url+'progress/main',{headers})).status(),401)
  await fill(a,'ветер25',true)
  await a.waitForSelector('.error25:not(:empty)')
  assert.match(await a.locator('.error25').innerText(),/занят/)
  await fill(a,'Дождь25',false)
  await a.getByText('Начать игру',{exact:true}).waitFor()
  assert.equal(s.db.prepare('SELECT count(*) n FROM game_accounts').get().n,2)
  assert.equal(s.db.prepare('SELECT count(*) n FROM game_sessions').get().n,2)
  assert.deepEqual(errors,[])
  console.log('OK: registration, personal saves, phone, arena, logout, password rejection, duplicate protection, isolation')
 }finally{await browser.close();s.mock.close();s.db.close()}
})().catch(e=>{console.error(e.stack.slice(0,650));process.exitCode=1})
