const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const base=path.join(__dirname,'.tmp13'),dev=process.argv.includes('--check')
for(const k of ['TEMP','TMP','TMPDIR'])process.env[k]=base
;(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined})
 try{
 const page=await browser.newPage({viewport:{width:1260,height:900}}),errors=[]
 const ev=(f,d)=>page.evaluate(f,d),click=s=>page.locator(s).first().click(),shot=async n=>{await page.waitForTimeout(250);await page.screenshot({path:path.join(base,n+'.png')})}
 page.on('pageerror',e=>{console.log(e.stack?.slice(0,260));errors.push(e.message)})
 page.setDefaultTimeout(6000)
 await page.goto(require('url').pathToFileURL(path.join(__dirname,dev?'.tmp13/check19.html':'builds/AshMoon-1.9.html')).href,{timeout:180000})
 await click('.starters16 button');await click('.villagegrid16 button');await click('#content .barrow button')
 await ev(()=>{
  for(const i of [44,56,62,86,98])giveSkin17(i,37)
  state16.aw[44]=2;state16.aw[0]=1;state16.aw[10]=3;delete g.awakening19
  g.hero=62;g.lv=1;g.dust=dojo.insight=0;draw()
 })
 await page.reload({timeout:180000})
 assert.deepEqual(await ev(()=>[plus181(44),plus181(56),plus181(0),plus181(10),rank16(62)]),[4,4,1,0,0])
 await ev(()=>wardrobe16());await shot('awakening19')
 await click('.modes181 button:nth-child(2)')
 for(let k=1;k<=16;k++){
  if(k===4||k===9){
   await page.setViewportSize({width:390,height:844})
   await ev(()=>{Math.random=()=>.9999})
   const before=await ev(()=>[plus181(62),rank16(62),world17.skins[62]])
   await click('#upgrade181')
   assert.deepEqual(await ev(()=>[plus181(62),rank16(62),world17.skins[62]]),[before[0],before[1],before[2]-2])
   await click('#content .barrow button')
  }
  const preview=await ev(()=>[...document.querySelectorAll('.numbers181 strong')].map(e=>Number(e.textContent.split('→')[1])))
  await ev(()=>{Math.random=()=>.001})
  await click('#upgrade181')
  const n=k<4?1:k<9?2:3
  assert.deepEqual(await ev(()=>[plus181(62),rank16(62),g.dust,dojo.insight,rank16(86),rank16(98)]),[k,n,0,0,0,0])
  assert.deepEqual(await ev(()=>{const x=fighter(62,g.lv);return [x.max,x.atk,x.def]}),preview)
  if([1,4,9].includes(k)){
   assert.match(await page.locator('.report18').innerText(),/Открыто пробуждение/)
   await shot('unlocked19-'+k)
  }
  await click('#content .barrow button')
 }
 assert.equal(await page.locator('#upgrade181').count(),0)
 await ev(()=>{world17.plus181[86]=9;draw()})
 await page.reload({timeout:180000})
 assert.deepEqual(await ev(()=>[rank16(62),plus181(62),world17.skins[62],rank16(86),rank16(98)]),[3,16,1,3,0])
 assert.deepEqual(errors,[])
 console.log('Awakening OK: paid ranks, +1, +4, +9, failure, preview, +16, reload, separate forms')
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack?.slice(0,660));process.exitCode=1})
