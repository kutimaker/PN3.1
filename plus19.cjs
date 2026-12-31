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

let version='1.8'
const server=require('http').createServer((req,res)=>{
 if(req.url!=='/'){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type','text/html; charset=utf-8');res.setHeader('Cache-Control','no-store')
 fs.createReadStream(path.join(__dirname,'builds/AshMoon-'+version+'.html')).pipe(res)
})
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));server.unref()
await page.goto('http://127.0.0.1:'+server.address().port+'/#test',{timeout:150000})
await click('.starters16 button');await click('.villagegrid16 button:nth-child(3)');await click('#content .barrow button')
await ev(()=>{
 g.hero=66;g.lv=22;g.rival=65
 for(let i=62;i<67;i++)giveSkin17(i,3)
 g.school[66]=[1,2,3];state16.aw[66]=0
 state16.history.push({kind:0,art:66,r:5,num:1,name:heroes[66]})
 journey13.regions14=[25,25,25,25,25];journey13.room=124;journey13.cleared=125;persist()
})
version='1.9';await page.reload({timeout:150000})
console.log(await ev(()=>[g.hero,g.rival,heroes.length,world17.skins,state16.history.at(-1)]))
assert.deepEqual(await ev(()=>[g.hero,g.lv,state16.village,journey13.cleared,ids13.length,state16.history.at(-1).art,world17.skins[7],rank16(7),g.school[7]]),[7,22,2,125,108,7,3,0,[1,2,3]])
await ev(()=>{
 for(let i=0;i<250;i++)if(!ids13.includes(foe14(i))||!chapters13[Math.floor(i/5)])throw Error('room '+i)
 for(let i=1;i<=101;i++)if(!ids13.includes(guard18(i)))throw Error('floor '+i)
 if([3,11,0,1,7].some(i=>world17.skins[i]<3)||Object.keys(world17.skins).some(i=>+i>=62))throw Error('inventory')
 wardrobe16()
})
const status=()=>ev(()=>{const x=fighter(g.hero,g.lv),y=opponent();return [x.max,x.atk,x.def,x.hp,y.max,y.atk,world17.skins[g.hero],plus181(g.hero)]})
const before=await status()
await click('.modes181 button:nth-child(2)');await shot('upgrade181')
await click('#upgrade181');await shot('reward181')
const after=await status()
console.log({before,after})
assert.deepEqual(after,[...before.slice(0,3).map((x,i)=>Math.round((i===1?Math.round(x*1.03):x)*[1.12,1.1,1.08][i])),after[0],before[4],before[5],1,1])
assert.equal(after[3],after[0])
await page.reload({timeout:150000})
assert.deepEqual(await status(),after)
await page.setViewportSize({width:390,height:844})
await ev(()=>{giveSkin17(7,33);plusMode181(5,7)})
for(const target of [2,3]){
 await click('#upgrade181')
 assert.equal((await status())[7],target)
 await click('#content .barrow button')
}
await shot('smallUpgrade181')
await ev(()=>{Math.random=()=>.99999})
await click('#upgrade181');await shot('failure181')
assert.deepEqual((await status()).slice(6),[28,3])
assert.ok((await page.locator('#modal').innerText()).includes('Усиление не удалось'))
await ev(()=>{Math.random=()=>.01;plusMode181(5,7)})
console.log(await ev(()=>{
 const rates=[]
 for(let target=4;target<=16;target++){
  const rate=chance181(target)
  if(rate>=(rates.at(-1)||100))throw Error('rate')
  rates.push(rate)
  upgrade181(7,target-1)
  plusMode181(5,7)
  upgrade181(7,target-1)
  if(rank16(7)!==(target>=9?3:2)||plus181(7)!==target)throw Error('level '+target)
 }
 giveSkin17(7,2)
 upgrade181(7,16)
 if(plus181(7)!==16||world17.skins[7]!==4||canPlus181(7)||rates.at(-1)!==50)throw Error('cap')
 return rates
}))
await shot('max181')
console.log(await ev(()=>{
 for(let r=0;r<6;r++){
  const i=[14,2,4,62,86,98][r]
  world17.skins[i]=3;plusMode181(r,i);upgrade181(i,0)
  if(plus181(i)!==1||world17.skins[i]!==1||mixable17(i)||spare18(i)!==0)throw Error('protected '+i)
  giveSkin17(i);if(!mixable17(i)||spare18(i)!==1)throw Error('spare '+i)
 }
 if(plus181(87))throw Error('shared level')
 if(rank16(86)!==1||rank16(98)!==1)throw Error('awakening');return 'All tiers OK'
}))
assert.deepEqual(errors,[]);console.log('1.8 -> 1.9 OK')
}finally{await browser.close()}
})().catch(e=>{console.log(e.stack?.slice(0,700));process.exitCode=1})
