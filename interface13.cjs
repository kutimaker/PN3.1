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
await ev(()=>{
 g.hero=13;g.rival=12;g.pet=2;g.vault.suits[13]=3;g.dojo.pets=[[1,1,1],[2,2,3],[4,3,5]];g.vault.companions=[2,1,4];g.chapter=5;delete g.journey13;persist()
})
await page.reload({timeout:90000})
console.log('перенос',await ev(()=>{
 if(g.hero!==1||g.rival!==0||g.pet!==5||vault.suits[1]!==3||vault.companions[5]!==4||dojo.pets[5][2]!==5||journey13.cleared!==5)throw Error('перенос')
 return [heroes[g.hero],pets[g.pet],journey13.cleared,g.gold]
}))
for(let width of [1280,390]){
 await page.setViewportSize({width,height:850})
 await ev(()=>goHome());await click('.avatar')
 if(await page.locator('.album button').count()!==36)throw Error('состав')
 await click('.album button:nth-child(12)');await click('button[onclick="demo(true)"]')
 await page.waitForTimeout(650);await shot('tech13-'+width)
 await ev(()=>gallery08(11));await click('#choose08 button:last-child')
 if(await page.locator('#choose08 select').inputValue()!=='14')throw Error('атлас')
 await click('#goPets12')
 if(await page.locator('.keeper12 option').count()!==7)throw Error('группы')
 await page.selectOption('.keeper12 select','33');await click('.squad12 button:nth-child(3)')
 await click('button[onclick="showFrames12()"]');await shot('pets13-'+width)
 await ev(()=>{$('modal').close();switchDesk(false)})
 await click('.pack .tile');await click('.info button[onclick="put()"]')
 await ev(()=>switchDesk(true))
 console.log('кузня',width,await ev(()=>{
  for(let r=0;r<5;r++){
   g.bag.unshift(item(2,r,1),item(3,r,2),item(1,r,3));let count=g.bag.length,equip=JSON.stringify(g.equip)
   document.querySelectorAll('.quick13 button')[r].click()
   if(mix.length!==3||g.bag.length!==count||mix.some(id=>getItem(id).r!==r))throw Error('подбор '+r)
   const m=mix.slice(),t=getItem(m[0]).t
   document.querySelector('.info button[onclick="fuse()"]').click()
   if(g.bag.length!==count-2||g.bag[0].r!==Math.min(4,r+1)||g.bag[0].t!==t||JSON.stringify(g.equip)!==equip||m.some(id=>getItem(id)))throw Error('расход '+r)
  }
  journey13.silk=3;tailor13();if(journey13.silk||g.bag[0].t!==1)throw Error('шёлк')
  return [g.hero,g.pet,g.bag.length,document.documentElement.scrollWidth]
 }))
 await ev(()=>openBench(1));await ev(()=>{let old=vault.tokens[1];combine();if(vault.tokens[1]!==old-2)throw Error('духи');$('modal').close();panel(5)})
 await click('button[onclick="chest()"]')
 await ev(()=>{$('modal').close();goHome()})
}
await page.reload({timeout:90000});console.log('перезапуск',await ev(()=>[g.hero,g.pet,g.bag.length,g.gold]))
if(errors.length)throw Error(errors.join(' '))}finally{await browser.close()}})().catch(e=>{console.error(e.message.slice(0,480));process.exitCode=1})
