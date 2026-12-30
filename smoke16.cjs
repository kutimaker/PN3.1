const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const folder=path.join(__dirname,'.tmp13');fs.mkdirSync(folder,{recursive:true})
for(const k of ['TEMP','TMP','TMPDIR'])process.env[k]=folder
;(async()=>{
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--disable-background-networking','--no-first-run']})
try{
const page=await browser.newPage({viewport:{width:1280,height:870}})
page.setDefaultTimeout(5000)
const errors=[]
page.on('pageerror',e=>{console.log(e.message.slice(0,120),e.stack?.slice(0,260));errors.push(e.message)})
const ev=(f,d)=>page.evaluate(f,d),click=s=>page.locator(s).first().click(),shot=async n=>{await page.waitForTimeout(250);await page.screenshot({path:path.join(folder,n+'.png')})}
await page.goto(require('node:url').pathToFileURL(path.join(__dirname,'builds/AshMoon-1.6.html')).href,{timeout:150000})
assert.deepEqual(errors,[])
await shot('intro16')
await click('.starters16 button:nth-child(7)');await shot('villages16');await click('.villagegrid16 button:nth-child(3)');await click('#content .barrow button');await shot('town16')
for(const [id,fn] of Object.entries({gear:'switchDesk(false)',forge:'switchDesk(true)',heroes:'panel(1)',awake:'wardrobe16()',wings:'wings16()',summon:'state16.coins=10;summon16()',got:'spin16(10)',events:'events16()',collection:'collection16()',battle:'changeMode(0);start()'})){
await ev(fn);await shot(id+'16');console.log(id,await ev(()=>[$('title').innerText,$('modal').scrollWidth-$('modal').clientWidth,document.documentElement.scrollWidth]))}
await ev(()=>start());await shot('reward16')
await page.setViewportSize({width:390,height:844})
for(const [id,fn] of Object.entries({town:'goHome()',summon:'summon16()',wings:'wings16()',bag:'switchDesk(false)',battle:'changeMode(0)'})){await ev(fn);await shot(id+'16m');console.log(id,await ev(()=>[$('modal').scrollWidth-$('modal').clientWidth,document.documentElement.scrollWidth]))}
assert.deepEqual(errors,[]);console.log('OK')
}finally{await browser.close()}
})().catch(e=>{console.log(String(e).slice(0,400),e.stack?.slice(-320));process.exitCode=1})
