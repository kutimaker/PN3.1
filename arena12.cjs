const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
const version=process.argv[2]||'1.2',url=require('url').pathToFileURL(process.cwd()+(version==='preview'?'/preview10.html':'/builds/AshMoon-'+version+'.html')).href
;(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-background-networking']})
 try{
 const page=await browser.newPage({viewport:{width:1280,height:850}})
 page.on('pageerror',e=>console.log('ERROR',e.stack.slice(0,350)))
 for(const reducedMotion of ['no-preference','reduce']){
 await page.emulateMedia({reducedMotion})
 await page.goto(url,{timeout:60000})
 await page.waitForTimeout(250)
 await page.evaluate(()=>{$('modal').close();g.fast=1;g.hero=0;g.mode=0;g.chapter=0;home=desk=false;draw();window.samples=[]
 const read=()=>{if(!busy)return
 samples.push(['left','right'].map(k=>{const e=$(k);return [e.firstChild.dataset.pose,Math.round(e.getBoundingClientRect().left)]}))
 requestAnimationFrame(read)}
 $('fight').click();read()})
 await page.waitForTimeout(420)
 await page.screenshot({path:'arena'+version+reducedMotion+'.png',timeout:10000})
 await page.waitForTimeout(1750)
 console.log(version,reducedMotion,await page.evaluate(()=>{let stats=[0,1].map(j=>[...new Set(samples.map(s=>s[j][0]))].join(',')+' / '+new Set(samples.map(s=>s[j][1])).size);let before=g.records?.length||0;if(busy)start();return [samples.length,stats,turn,g.records.length-before,g.gold,busy]}))
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

