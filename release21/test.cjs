'use strict'
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
process.env.PN3_TEST='1'
;(async()=>{
 const port=3195,server=require('../village20/server.cjs')(port),url='http://127.0.0.1:'+port
 await new Promise(r=>server.listen(port,'127.0.0.1',r))
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--disable-background-networking']})
 const errors=[]
 async function fresh(test=false,mobile=false){
  const p=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1366,height:820}})
  p.setDefaultTimeout(6500)
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,210))})
  await p.goto(url+(test?'/#test':'/#main'))
  await p.locator('.starters16 button').last().click()
  await p.locator('.villagegrid16 button').nth(1).click()
  await p.locator('#content .barrow button').first().click()
  await p.waitForSelector('#waiting17')
  return p
 }
 const shot=async(p,n)=>{await p.waitForTimeout(250);await p.screenshot({path:'.tmp13/'+n+'.png'})}
 try{
 const p=await fresh(true),ev=f=>p.evaluate(f)
 await ev(()=>{g.hero=109;world17.skins[109]=3;world17.plus181[109]=9;draw()})
 await p.waitForSelector('#waiting17[data-pose]')
 await shot(p,'zagred21')
 const frames=await ev(async()=>{
  const sets=[0,1,2,3].map(()=>new Set())
  for(let j=0;j<38;j++){
   document.querySelectorAll('.npc17 canvas,#waiting17').forEach((c,i)=>sets[i].add(c.toDataURL()))
   await new Promise(d=>setTimeout(d,99))
  }
  return sets.map(s=>s.size)
 })
 console.log('distinct canvases',frames);assert.ok(frames.every(v=>v>=3))
 await p.emulateMedia({reducedMotion:'reduce'})
 await p.locator('.more17').click();await p.locator('.quick17 button[onclick="switchMotion21()"]').click()
 assert.equal(await ev(()=>motionOn21()),true)
 await p.locator('.gate21').click()
 await shot(p,'depths21')
 await ev(()=>showSet21(0))
 await shot(p,'set21')
 const cleared=await ev(()=>{
  $('modal').close();journey13.cleared=100;g.lv=40;g.gold=25000;g.dust=100
  const record=[]
  for(let i=0;i<3;i++){
   for(let j=0;j<3;j++){
    for(let tries=0;tries<18&&caveStage21(i)===j;tries++){
     goHome();$('modal').close();enter21(i,j)
     if(!busy)throw Error('entry '+$('content').innerText.slice(0,135))
     if(b.cave21!==i+1)throw Error('boss '+b.cave21)
     start()
    }
    if(caveStage21(i)!==j+1)throw Error('stage '+i+' '+j)
    $('modal').close();goHome();enter21(i,j);if(busy)throw Error('double reward')
   }
   const parts=g.bag.filter(o=>o.skin===11+i)
   record.push(new Set(parts.map(o=>o.t)).size)
   const o=parts[0],old=o.r
   forge21(i,o.id);if(o.r!==old+1)throw Error('forge')
  }
  return record
 })
 console.log('sets',cleared);assert.deepEqual(cleared,[3,3,3])
 const a=await fresh(),b=await fresh(false,true)
 await b.evaluate(()=>guide21());await shot(b,'guidePhone21')
 await b.evaluate(()=>$('modal').close());await shot(b,'phoneTown21')
 const credentials={name:'Тест_21',pass:'example-only-21'}
 async function sign(p,cmd,user){
  await p.locator('.more17').click()
  await p.locator('.quick17 button[onclick="accountPanel21()"]').click()
  await p.locator('#login21').fill(user.name);await p.locator('#pass21').fill(user.pass)
  const promise=p.waitForResponse(r=>r.url().endsWith('/account')&&r.request().method()==='POST')
  await p.locator(cmd==='register'?'#register21':'#account21 button[type=submit]').click()
  const r=await promise
  if(!r.ok())throw Error(await r.text())
  await p.waitForFunction(()=>typeof ready21!=='undefined'&&ready21)
  return p.evaluate(()=>session21.id)
 }
 const first=await sign(a,'register',credentials)
 await a.evaluate(()=>{errand17(1);draw();persist()})
 await a.waitForFunction(()=>session21.rev>=2&&!localStorage.getItem(saveKey16+'-pending'))
 const id=await sign(b,'login',credentials)
 assert.equal(first,id);assert.equal(await b.evaluate(()=>world17.quest),1)
 const stale=await b.evaluate(async()=>{const s=await api21();try{await api21({cmd:'save',id:s.id,rev:s.rev-1,game:g})}catch(e){return e.status}})
 assert.equal(stale,409)
 const c=await fresh()
 const second=await sign(c,'register',{...credentials,name:'Игрок_22'})
 assert.notEqual(first,second)
 console.log('profiles, login, sync, conflict OK')
 const play=async(p,cmd,extra={})=>p.evaluate(async({cmd,extra})=>{
  const r=await fetch('/play',{method:'POST',headers:{'Content-Type':'application/json','X-Account21':session21.id},body:JSON.stringify({cmd,...extra})})
  return r.json()
 },{cmd,extra})
 const left=await play(a,'clan',{name:'Север'}),right=await play(c,'clan',{name:'Юг'})
 assert.ok(left.p&&right.p,JSON.stringify([left.error,right.error]))
 assert.equal((await play(b,'state')).p.id,left.p.id)
 for(let n=0;n<4;n++)assert.ok((await play(a,'world')).league)
 assert.ok((await play(a,'world')).error)
 assert.equal((await play(c,'state')).league.hp,714)
 for(let n=0;n<3;n++)assert.equal((await play(a,'war',{tactic:n,clan:'Юг'})).league.war,2-n)
 assert.ok((await play(a,'war',{tactic:2,clan:'Юг'})).error)
 await play(a,'invite',{id:right.p.id});const result=await play(c,'accept')
 assert.ok(result.m);await play(c,'surrender')
 assert.equal((await play(a,'state')).p.score,1020)
 await b.evaluate(()=>network16(3))
 await b.waitForSelector('#net16 progress');await shot(b,'worldPhone21')
 await a.evaluate(()=>network16(4));await a.waitForSelector('#net16 .brief21');await shot(a,'war21')
 for(let j=1;j<10;j++){
  await play(a,'invite',{id:right.p.id});assert.ok((await play(c,'accept')).m)
  await play(c,'surrender')
 }
 await play(a,'invite',{id:right.p.id})
 assert.ok((await play(c,'accept')).error)
 assert.equal((await play(a,'state')).league.fights,0)
 assert.ok((await play(a,'war',{tactic:1,clan:'Север'})).error)
 await b.evaluate(()=>accountPanel21());await b.locator('#account21 button').filter({hasText:'Выйти'}).click()
 await b.waitForFunction(()=>typeof session21!=='undefined'&&session21===null)
 assert.equal(await b.evaluate(()=>world17.quest),0)
 assert.equal((await b.request.get(url+'/account')).status(),401)
 console.log('world, war, ranked PvP OK')
 assert.deepEqual(errors,[])
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e.stack.slice(0,650));process.exitCode=1})
