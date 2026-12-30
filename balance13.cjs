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
console.log(await page.evaluate(mask=>{
 let seed=137
 Math.random=()=>((seed=seed*16807%2147483647)-1)/2147483646
 const checkpoints=[],losses=[],errors=[]
 let attempts=0,farm=0

 function upgrade(){
   if(!mask)return
   while(g.gold>=90)trade(0)
   while(g.dust>=3)craft(0)
   while(g.gem>=2)craft(1)
   $('modal').close()
 }
 function match(room){
   if(room==null){changeMode(1);start()}else fightStory13(room)
   if(!busy)throw Error('бой не начался')
   const old=g.wins
   start();attempts++
   $('modal').close()
   if(old===g.wins)losses.push([room==null?'этаж '+g.floor:'комната '+(room+1),g.rank])
   upgrade()
   return old<g.wins
 }
 function checkpoint(name){checkpoints.push([name,attempts,g.lv,g.rank,g.wins,farm])}
 upgrade()
 while(journey13.cleared<25&&attempts<100){
   const n=journey13.cleared
   if(match(n)){if(n%5===4)checkpoint('глава '+(n+1)/5)}
   else if(n>=5){match(5*Math.floor(n/5)-1);farm++}
 }
 if(journey13.cleared===25)while(!journey13.summit&&attempts<240){
    let f=g.floor
    if(match(null)){if(f%10===0||f===101)checkpoint('этаж '+f)}
    else{match(24);farm++}
 }
 return {hero:heroes[g.hero],pet:pets[g.pet],mask,attempts,cleared:journey13.cleared,summit:journey13.summit,losses:losses.length,first:losses.slice(0,3),farm,checkpoints}
},!process.argv.includes('--base')))
if(errors.length)throw Error(errors.join(' '))}finally{await browser.close()}})().catch(e=>{console.error(e.message.slice(0,480));process.exitCode=1})
