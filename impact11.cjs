const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
const url=require('url').pathToFileURL(process.cwd()+'/builds/AshMoon-1.1.html').href
;(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-background-networking']})
 try{
 const page=await browser.newPage({viewport:{width:1280,height:850},reducedMotion:'no-preference'})
 const errors=[];page.on('pageerror',e=>errors.push(e.message))
 await page.goto(url,{timeout:90000})
 const info=await page.evaluate(()=>{
 $('modal').close()
 g.mode=3;home=desk=false;g.pet=0;soft10=false
 let original=requestAnimationFrame,next=null,checks=0
 window.requestAnimationFrame=fn=>{next=fn;return 0}
 try{
 for(let i=0;i<38;i++){
 g.hero=i;g.rival=(i+17)%38;draw();busy=true
 for(const first of [true,false])for(const cast of [0,1,2]){
 const actor=first?a:b,other=first?b:a
 actor.cast=cast;actor.fx=-1;turn=3
 const key=['attack','special','ultimate'][cast],hit=contact10(actor.i,key)
 const start=performance.now(),source=$(first?'left':'right'),target=$(first?'right':'left')
 const old=other.hp,poses=new Set()
 animateMove(actor,first,71,false,10000,'Проверка')
 for(let j=0;j<30;j++){
  next(start+10000*j/30)
  poses.add(source.firstChild.dataset.pose)
  if(j===24&&target.firstChild.dataset.move!=='hit'&&j>23)throw Error('hit '+i)
 }
 if(other.hp!==old||poses.size<10)throw Error('invalid '+[i,first,key,poses.size])
 checks++
 stopMotion()
 }
 busy=false
 }
 }finally{window.requestAnimationFrame=original;busy=false}
 const parts=[item(0,0),item(1,0),item(2,0)]
 g.bag.push(...parts);switchDesk(false);chooseItem(parts[0].id);const level=parts[0].n;sharpen()
 const sharpened=parts[0].n===level+1
 switchDesk(true);for(const o of parts)chooseItem(o.id);fuse()
 const fused=parts.every(o=>!g.bag.includes(o))&&g.bag[0].r===1
 g.hero=18;g.rival=3;desk=false;draw()
 return {checks,sharpened,fused}
 })
 console.log(info)
 for(let w of [1280,390]){
 await page.setViewportSize({width:w,height:850})
 await page.evaluate(()=>{
 g.hero=18;g.rival=3;draw();busy=true;turn=7;$('fight').textContent="Пропустить";b.hp-=87
 const original=requestAnimationFrame
 let next
 window.requestAnimationFrame=fn=>{next=fn;return 0}
 a.cast=2;a.fx=-1
 animateMove(a,true,87,false,10000,'★ Ифрит Джамбе')
 next(performance.now()+contact10(a.i,'ultimate')*10000+450)
 window.requestAnimationFrame=original
 })
 await page.locator('#scene').screenshot({path:'impact11-'+w+'.png'})
 await page.evaluate(()=>{stopMotion();busy=false})
 }
 if(errors.length||!info.sharpened||!info.fused)throw Error(JSON.stringify(errors))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
