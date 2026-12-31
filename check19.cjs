// Isolated browser verification for a complete release or a partially packed art review.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const folder=path.join(__dirname,'.tmp13'),dev=process.argv.includes('--check')
for(const k of ['TEMP','TMP','TMPDIR'])process.env[k]=folder
;(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--disable-background-networking','--no-first-run']})
 try{
  const page=await browser.newPage({viewport:{width:1280,height:870}}),errors=[]
  page.setDefaultTimeout(9000)
  page.on('pageerror',e=>{console.log(e.stack?.slice(0,290));errors.push(e.message)})
  const ev=(f,d)=>page.evaluate(f,d),click=s=>page.locator(s).first().click(),shot=async n=>{await page.waitForTimeout(250);await page.screenshot({path:path.join(folder,n+'.png')})}
  await page.goto(require('node:url').pathToFileURL(path.join(__dirname,dev?'.tmp13/check19.html':'builds/AshMoon-1.9.html')).href+'#test',{timeout:200000})
  assert.deepEqual(errors,[])
  await click('.starters16 button');await click('.villagegrid16 button:nth-child(3)');await click('#content .barrow button')
  console.log(await ev(dev=>{
   const ck=(b,msg)=>{if(!b)throw Error(msg)}
   ck(ids13.length===108&&new Set(pools17.flat()).size===108,'roster')
   const story=new Set(),tower=new Set()
   for(let n=0;n<250;n++){const e=encounter14(0,n);if(e.boss)story.add(e.hero);ck(ids13.includes(e.hero),'story '+n)}
   for(let f=1;f<=101;f++){const e=encounter14(1,0,f);if(e.boss)tower.add(e.hero);ck(ids13.includes(e.hero),'tower '+f)}
   const all=ids13.filter(i=>i>=62),seen=new Set()
   const loaded=all.filter(i=>images09[i]?.naturalWidth&&extra10[i]?.naturalWidth)
   let frames=0
   for(const i of all){
    const h=cast19[i-62]
    ck(story.has(i)&&tower.has(i)&&tier17[i]===h.tier,'placement '+i)
    ck(new Set(kit16(i)).size===6&&kit16(i).every(n=>tech[n]&&moveName16(i,n)),'kit '+i)
    ck(!ultInfo(i).includes('undefined'),'ultimate '+i)
    const x=fighter(i,35),y=fighter(0,35,true)
    const a=strike(x,y,x.skills[5])
    ck(a.includes(h.special)&&Number.isFinite(x.hp+y.hp+x.mp+y.mp+x.time+y.time),'special '+i+' '+a)
    const z=ultra(x,y)
    ck(z.includes(h.ult)&&Number.isFinite(x.hp+y.hp+x.time+y.time+x.boost),'ult '+i)
    if(!loaded.includes(i)&&dev)continue
    ck(loaded.includes(i),'missing art '+i)
    const c=document.createElement('canvas');c.width=c.height=320
    const ctx=c.getContext('2d',{willReadFrequently:true})
    const digests=[]
    for(let id=0;id<60;id++){
     body10(c,i,id)
     const px=ctx.getImageData(0,0,320,320).data
     let alpha=0,hash=0
     for(let p=3;p<px.length;p+=16){if(px[p]>128)alpha++;hash=(hash*31+px[p])|0}
     ck(alpha>250,'empty '+i+' '+id);digests.push(hash);frames++
    }
    for(const d of digests){ck(!seen.has(d),'shared pose '+i);seen.add(d)}
    ck(new Set(digests).size===60,'repeated frame '+i)
    for(const key of ['attack','special','ultimate'])for(const alt of [false,true]){
     const {gap}=meeting11(i,0,key,false,alt);ck(Number.isFinite(gap),'hit '+i)
    }
   }
   return {roster:ids13.length,bosses:tower.size,loaded:loaded.length,frames}
  },dev))
  if(!dev)await ev(()=>{
   const c=document.createElement('canvas');c.width=960;c.height=5*160;c.id='verify19';c.style='position:fixed;inset:0;z-index:99999;background:#808197';document.body.append(c)
   const ctx=c.getContext('2d')
   ;[107,108,109,108,109].forEach((i,j)=>[12,3,21,27,39,55].forEach((n,k)=>{const v=document.createElement('canvas');v.width=v.height=320;body10(v,i,j>=3?30+k*4:n);ctx.drawImage(v,k*160,j*160,160,160)}))
  })
  if(!dev)await page.locator('#verify19').screenshot({path:path.join(folder,'peak-review19.png')});if(!dev)await ev(()=>$('verify19').remove())
  await ev(()=>{g.hero=62;giveSkin17(62,3);g.lv=22;draw();panel(1);bySeries(7)})
  await shot('cast19');await click('[onclick="demo(true)"]');await page.waitForTimeout(520);await shot('ultimate19')
  await ev(()=>{goHome();plusMode181(3,62)});await click('#upgrade181')
  await ev(()=>{goHome();g.floor=6;tower15()});await shot('tower19')
  await ev(()=>{goHome();journey13.room=14;openStory13(14)});await shot('story19')
  await ev(()=>{closeStory13();goHome();persist()})
  await page.reload({timeout:200000})
  assert.deepEqual(await ev(()=>[g.hero,plus181(62),world17.skins[62],g.floor]),[62,1,1,6])
  if(!dev){
   await page.setViewportSize({width:390,height:844})
   await ev(()=>{g.hero=109;giveSkin17(109,3);draw();panel(1);bySeries(8)});await shot('cast390v19')
   await ev(()=>{goHome();plusMode181(5,109)});await shot('plus390v19')
   await ev(()=>{goHome();g.floor=101;tower15()});await shot('last390v19')
   await ev(()=>{goHome();g.mode=1;g.lv=80;g.floor=101;journey13.summit=true;g.fast=2;g.autoSkills141=true;draw();fight15(1);if(!busy)throw Error('Boss fight not started')})
   await page.waitForTimeout(650);await shot('fight390v19')
  }
  assert.deepEqual(errors,[]);console.log('OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack?.slice(0,590));process.exitCode=1})
