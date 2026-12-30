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
for(const w of [1280,390]){
 await page.setViewportSize({width:w,height:850})
 await ev(()=>goHome());await shot('city13-'+w)
 await click('.map .pin:nth-child(4)');await shot('map13-'+w)
 await ev(()=>{closeStory13();changeMode(1)});await shot('battle13-'+w)
 console.log(w,await ev(()=>[document.documentElement.scrollWidth,b.pet,area13(),document.querySelector('.strip13').innerText]))
 await ev(()=>panel(5));await shot('shop13-'+w);await ev(()=>switchDesk(true));await shot('forge13-'+w)
}
if(errors.length)throw Error(errors.join(' '))}finally{await browser.close()}})().catch(e=>{console.error(e.message.slice(0,480));process.exitCode=1})
