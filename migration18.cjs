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

let version='1.7'
const server=require('http').createServer((req,res)=>{
 if(req.url!=='/'){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type','text/html; charset=utf-8');res.setHeader('Cache-Control','no-store')
 fs.createReadStream(path.join(__dirname,'builds/AshMoon-'+version+'.html')).pipe(res)
})
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));server.unref()
await page.goto('http://127.0.0.1:'+server.address().port+'/#test',{timeout:150000})
await click('.starters16 button');await click('.villagegrid16 button:nth-child(3)');await click('#content .barrow button')
await ev(()=>{
 g.hero=26;g.lv=22;giveSkin17(26);journey13.regions14=[25,25,25,25,25];journey13.room=124;journey13.cleared=125
 state16.rolls=399;rollSummon16();deliver17(0,0);persist()
})
version='1.8';await page.reload({timeout:150000})
assert.deepEqual(await ev(()=>[g.hero,g.lv,state16.village,journey13.cleared,nextRoom14(),state16.history[0].kind,g.bag[0].skin,testing16]),[26,22,2,125,125,5,10,true])
await shot('migrated18')
await ev(()=>summon16());await click('.eclipse18')
assert.equal(await ev(()=>g.bag.filter(o=>o.skin===10).length),9)
await ev(()=>{goHome();openStory13()});await shot('actII18')
await ev(()=>{closeStory13();const d=document.createElement('canvas');d.width=1040;d.height=700;const c=d.getContext('2d')
 c.fillStyle='#bcd9dd';c.fillRect(0,0,d.width,d.height)
 ;[26,14,23,44,66].forEach((i,row)=>[12,13,16,17,18,19,30,35].forEach((id,col)=>{
 const z=document.createElement('canvas');z.width=z.height=220;body10(z,i,id)
 c.drawImage(z,130*col-38,140*row-52,205,205)
 }))
 d.id='roster';d.style='position:fixed;inset:0;z-index:999999';document.body.append(d)
})
await page.locator('#roster').screenshot({path:path.join(folder,'idle18.png')})
assert.deepEqual(errors,[]);console.log('1.7 -> 1.8 OK')
}finally{await browser.close()}
})().catch(e=>{console.log(e.stack?.slice(0,500));process.exitCode=1})
