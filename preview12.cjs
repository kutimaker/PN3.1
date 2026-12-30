const base=process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/'
const {chromium}=require(base+'playwright'),sharp=require(base+'sharp')
;(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-background-networking']})
 try{
 const p=await browser.newPage({viewport:{width:1280,height:850}})
 await p.goto(require('url').pathToFileURL(process.cwd()+'/builds/AshMoon-1.2.html').href,{timeout:90000})
 await p.evaluate(async()=>{await Promise.all([...petSheets12,...fxSheets12].map(x=>x.decode()));panel(9)})
 await p.waitForTimeout(200)
 const data=[],delay=[]
 let width,height
 for(const [i,spec] of [[3,false],[23,true],[35,true],[13,true]]){
  await p.evaluate(async ([i,spec])=>{
    g.pet=i;panel(9)
    await new Promise(r=>requestAnimationFrame(r))
    const orig=window.requestAnimationFrame;let next
    const collect=f=>{next=f;return 0}
    const t0=performance.now()
    window.requestAnimationFrame=collect;petDemo12(spec);window.requestAnimationFrame=orig
    window.scrub12=t=>{window.requestAnimationFrame=collect;next(t0+(spec?1820:1480)*t);window.requestAnimationFrame=orig}
  },[i,spec])
  const clip=await p.locator('.range12').boundingBox()
  const n=spec?34:28
  for(let f=0;f<=n;f++){
   await p.evaluate(t=>scrub12(t),f/n)
   const pic=await p.screenshot({clip})
   const {data:frame,info}=await sharp(pic).ensureAlpha().raw().toBuffer({resolveWithObject:true})
   width=info.width;height=info.height;data.push(frame);delay.push(f===0?360:f===n?240:60)
  }
 }
 await sharp(Buffer.concat(data),{raw:{width,height:height*data.length,pageHeight:height,channels:4}}).webp({quality:90,loop:0,delay,effort:3}).toFile('AshMoon-1.2-pets.webp')
 const meta=await sharp('AshMoon-1.2-pets.webp').metadata()
 console.log(meta.pages,meta.width,meta.pageHeight,meta.delay.reduce((a,b)=>a+b))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
