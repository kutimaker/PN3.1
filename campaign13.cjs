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
console.log(await ev(()=>{
 const ok=(v,m)=>{if(!v)throw Error(m)}
 fightStory13(5);ok(!busy,'закрытая комната')
 let wins=0,runs=0,bosses=0,prizes=0,forecasts=0
 function run(){
  let plan=events13
  ok(busy&&plan.length>0,'пустой бой')
  const predictions=[...document.querySelectorAll('.strip13 b')].map(b=>b.textContent)
  const moves=plan.filter(e=>e.first).map(e=>e.left.fx)
  g.skills.forEach((id,k)=>{let n=moves.indexOf(id)+1;ok(predictions[k]===(n?String(n):'—'),'очередь '+[id,n,predictions[k]]);forecasts++})
  const w=g.wins
  start();runs++
  ok(!busy&&$('modal').open,'показ итога')
  const gold=g.gold;finish(true);ok(g.gold===gold&&g.wins<=w+1,'двойная выдача')
  const win=g.wins>w;if(win)wins++
  $('modal').close();return win
 }
 for(let n=0;n<25;n++){
  const before=journey13.cleared,old=[...vault.tokens,journey13.silk]
  let passed=false
  for(let j=0;j<8&&!passed;j++){
   if(j===4)g.rank+=6
   g.fast=[1,2,4][n%3];fightStory13(n)
   ok(+$('scene').dataset.art===Math.floor(n/5),'фон '+n)
   passed=run()
   if(!passed)ok(journey13.cleared===before,'поражение продвинуло')
  }
  ok(passed&&journey13.cleared===n+1,'комната '+n)
  const expected=loot13(n)
  ok(vault.tokens[0]===old[0]+expected[0]&&vault.tokens[1]===old[1]+expected[1]&&journey13.silk===old[3]+expected[2],'добыча '+n)
  if(boss13(n)){bosses++;ok(g.bag[0].r>=3,'босс')}
  prizes++
 }
 const rank=g.rank
 fightStory13(0);run();ok(journey13.cleared===25,'повтор')
 g.rank=240;changeMode(1)
 for(let f=1;f<=101;f++){
  start();ok(+$('scene').dataset.art===5+Math.floor((f-1)/10),'арена '+f)
  ok($('hud').querySelector('.area13').textContent==='Этаж '+f,'этаж '+f)
  ok(run()&&g.floor===Math.min(101,f+1),'не пройден '+f)
 }
 ok(journey13.summit,'вершина')
 return {rank,wins,runs,bosses,prizes,forecasts,floor:g.floor}
}))
await shot('summit13')
await page.reload({timeout:90000})
console.log(await ev(()=>[journey13.cleared,journey13.summit,g.floor]))
await ev(()=>openStory13(24));await shot('finalmap13')

if(errors.length)throw Error(errors.join(' '))}finally{await browser.close()}})().catch(e=>{console.error(e.message.slice(0,480));process.exitCode=1})
