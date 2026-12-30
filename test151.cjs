const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const folder=path.join(__dirname,'.tmp13')
fs.mkdirSync(folder,{recursive:true})
for(const key of ['TEMP','TMP','TMPDIR'])process.env[key]=folder
const prototype=process.argv.includes('--prototype')
const url=require('node:url').pathToFileURL(path.join(__dirname,prototype?'.tmp13/prototype151.html':'builds/AshMoon-1.5.1.html')).href
;(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--disable-background-networking','--no-first-run','--disable-breakpad','--disable-crash-reporter']})
 try{
  const page=await browser.newPage({viewport:{width:1280,height:890}})
  const errors=[]
  page.on('pageerror',e=>{console.log(e.message.slice(0,150),e.stack?.slice(0,190));errors.push(e.message)})
  await page.goto(url,{timeout:150000})
  const ev=(f,v)=>page.evaluate(f,v),shot=async n=>{await page.waitForTimeout(290);await page.screenshot({path:path.join(folder,n+'.png')})},click=s=>page.locator(s).first().click()
  const fresh=async()=>{await ev(()=>localStorage.clear());await page.reload({timeout:150000})}
  assert.deepEqual(errors,[])
  const result=await ev(async(prototype)=>{
   const valid=(x,name)=>{if(!x)throw Error(name)}
   const canvas=document.createElement('canvas');canvas.width=canvas.height=160
   const ctx=canvas.getContext('2d',{willReadFrequently:true})
   const fc=prototype?[38]:Array.from({length:24},(_,j)=>38+j)
   let count=0,shown=0,duels=0
   for(const i of fc){
    const pair=[images09[i],extra10[i]]
    for(const a of pair)valid(a.naturalWidth===1920&&a.naturalHeight===1600,'Invalid atlas '+i)
    const prints=new Set()
    for(let n=0;n<60;n++){
     body10(canvas,i,n)
     const data=ctx.getImageData(0,0,160,160).data
     let hash=0,opaque=0
     for(let k=3;k<data.length;k+=4){
      if(data[k]>=128)opaque++
      hash=Math.imul(hash^data[k],16777619)
     }
     valid(opaque>300&&opaque<16000,'Frame '+i+' / '+n+' alpha '+opaque)
     prints.add(hash);count++
    }
    valid(prints.size===60,'Repeated frames: '+i+' '+prints.size)
    const active=new Set(Object.values(poses10[i]).flat())
    const actor=document.createElement('div')
    actor.innerHTML=actor08(i)
    for(const k of ['attack','special']){
     const first=alternate151(actor.firstChild,i,k),second=alternate151(actor.firstChild,i,k)
     valid(!first&&second&&!alternate151(actor.firstChild,i,k),'Alternation '+i+' '+k)
     for(const n of poses10[i][k])active.add(cel151(n,second))
     const t=release11(i,k)+.01
     render08(actor,k,t,false,second)
     valid(+actor.firstChild.dataset.pose===(k==='attack'?21:27),'Second strike '+i)
     const m=meeting11(i,1,k,false,second)
     valid(Number.isFinite(m.gap+m.height),'Second contact '+i)
    }
    valid(active.size===60&&Math.min(...active)===0&&Math.max(...active)===59,'Unused poses '+i)
    shown+=active.size
    for(const [k,id] of [['attack',39],['special',45],['ultimate',55]]){
     const poses=poses10[i][k],t=release11(i,k)+.01
     valid(poses[Math.floor(time10(i,k,t)*poses.length)]===id,'Timing '+i+' '+k)
     for(let z=0;z<=20;z++){
      const p=geometry11(i,1,k,z/20,30,180,170,110,false,false)
      valid(Number.isFinite(p.x+p.y+p.tx+p.ty),'Geometry '+i)
     }
    }
   }
   if(!prototype)for(let i=0;i<62;i++)for(let j=0;j<62;j++){
    const events=plan13(fighter(i,30),fighter(j,30,true))
    valid(events.length&&events.length<=60&&events.every(e=>Number.isFinite(e.left.hp+e.right.hp+e.heroDmg)),i+' vs '+j)
    duels++
   }
   return {count,shown,forms:fc.length,duels}
  },prototype)
  console.log(result)
  await ev(()=>{g.hero=38;gallery08(38)});await click('#all09');await shot('atlas151')
  await ev(()=>{goHome();spar(0);start()});await page.waitForTimeout(220);await shot('natsu151')
  await ev(()=>{if(busy)start();goHome();panel(1);pick(38);demo(true)})
  await page.waitForTimeout(610);await shot('natsu151-ult')
  if(!prototype){
   for(const width of [1280,390]){
    await page.setViewportSize({width,height:880})
    await ev(()=>{goHome();g.lv=18;g.gold=4400;g.dust=100;draw()})
    for(const [name,fn] of Object.entries({city:'goHome()',bag:'switchDesk(false)',forge:'switchDesk(true)',roster:'panel(1);bySeries(8);pick(44)',spell:'demo(false)',ult:'if(!g.awake15[6])awake15(44);else pick(56);demo(true)'})){
     await ev(fn)
     if(name==='ult'||name==='spell')await page.waitForTimeout(650)
     await shot(name+'151-'+width)
     assert.deepEqual(await ev(()=>[document.documentElement.scrollWidth,$('modal').scrollWidth-$('modal').clientWidth]),[width,0])
    }
    const wins=await ev(()=>{changeMode(0);journey13.room=0;g.fast=4;start();return g.wins})
    await click('#fight');await shot('loot151-'+width)
    assert.deepEqual(await ev(()=>[busy,g.wins]),[false,wins+1])
    await page.reload({timeout:150000})
    assert.deepEqual(await ev(()=>[g.hero,g.wins]),[56,wins+1])
   }
   if(process.argv.includes('--controls'))await require('./controls15.cjs')({page,ev,shot,click,assert,fresh})
  }
  assert.deepEqual(errors,[])
  console.log('OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
