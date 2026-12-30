const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
const url=require('url').pathToFileURL(process.cwd()+(process.argv[2]==='preview'?'/preview10.html':'/builds/AshMoon-1.2.html')).href
;(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-background-networking']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:850},reducedMotion:'no-preference'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(url,{timeout:90000})
 await page.waitForSelector('#stage08')
 console.log('atlas',await page.evaluate(()=>{
 const pick=$('choose08').children[1]
 let frames=0,sampled=0,actions=0
 const c=document.createElement('canvas');c.width=c.height=320
 const ctx=c.getContext('2d',{willReadFrequently:true})
 for(let i=0;i<38;i++){
 if(!extra10[i])continue;pick.value=i;pick.onchange()
 $('all09').click();$('all09').click()
 for(let id=0;id<60;id++){
 body10(c,i,id)
 const a=ctx.getImageData(0,0,320,320).data
 let count=0
 for(let k=3;k<a.length;k+=16)if(a[k]>90)count++
 if(count<350||c.dataset.pose!=id)throw Error(i+':'+id+' missing')
 frames++
 }
 for(let key of actions10){
 const root=$('model08'),poses=new Set()
 for(let s=0;s<100;s++){
 render08(root,key,s/100)
 poses.add(root.firstChild.dataset.pose)
 }
 if(poses.size<3)throw Error(i+' failed '+key)
 sampled+=poses.size;actions++
 }
 for(const key of ['attack','special','ultimate']){const t=contact10(i,key);paint11(ctx,i,key,t,geometry11(i,3,key,t,50,248,210,81,false,false),false,false)}
 }
 return {frames,sampled,actions}
 }))
 console.log('pairs',await page.evaluate(()=>{
 $('modal').close();home=desk=false;g.mode=3
 let count=0
 for(let i=0;i<38;i++)for(let j=0;j<38;j++){
 g.hero=i;g.rival=j;let x=fighter(i,5),y=fighter(j,5,true);x.time=100/x.spd;y.time=100/y.spd
 for(let k=0;k<60&&x.hp>0&&y.hp>0;k++){
 const [u,v]=x.time<=y.time?[x,y]:[y,x];strike(u,v);petMove(u,v)
 if(![u.hp,v.hp,u.time,v.time].every(Number.isFinite))throw Error(i+'/'+j)
 }
 count++
 }
 g.hero=0;g.rival=3;draw()
 return count
 }))
 for(const width of [1280,390]){
 await page.setViewportSize({width,height:850})
 await page.waitForTimeout(150)
 console.log('sizing',width,await page.evaluate(()=>{
 const side=$('left'),pet=$('petArt')
 let ratios=[]
 for(let p=0;p<3;p++){
 g.pet=p;pet.innerHTML=familiar(p)
 for(let i=0;i<38;i++){
 side.innerHTML=actor08(i);resize10();render08(side,'idle',0)
 const c=side.firstChild,ctx=c.getContext('2d'),a=ctx.getImageData(0,0,320,320).data
 let top=320,bot=-1
 for(let y=0;y<320;y++){
 let pix=0;for(let x=0;x<320;x++)if(a[(y*320+x)*4+3]>100)pix++
 if(pix>=3){top=Math.min(top,y);bot=y}
 }
 ratios.push((bot-top+1)/320*c.getBoundingClientRect().height/(pet.getBoundingClientRect().width*petHeights10[p]))
 }
 }
 g.pet=0;draw()
 return [Math.min(...ratios),Math.max(...ratios),document.documentElement.scrollWidth]
 }))
 await page.screenshot({path:'stance12-'+width+'.png'})
 await page.evaluate(()=>{gallery08(0);$('play07').firstChild.click();$('all09').click()})
 await page.screenshot({path:'atlas12-'+width+'.png'})
 await page.evaluate(()=>$('modal').close())
 }
 console.log('UI',await page.evaluate(()=>{
 goHome();let r=[home]
 switchDesk(false);r.push(desk&&!forge)
 switchDesk(true);r.push(desk&&forge)
 goHome();panel(1);pick(18);r.push(g.hero)
 $('modal').close();g.mode=0;g.chapter=0;home=desk=false;draw()
 return r
 }))
 await page.reload({timeout:90000})
 console.log('persist',await page.evaluate(()=>{ $('modal').close();return g.hero}))
 for(const fast of [1,2,4]){
 await page.evaluate(fast=>{g.fast=fast;g.mode=0;g.chapter=0;home=desk=false;draw();$('modal').close();window.prev10=[g.records?.length||0,g.gold];start()},fast)
 if(fast===4)await page.waitForFunction(()=>!busy)
 else {await page.waitForTimeout(340);await page.evaluate(()=>{if(busy)start()})}
 await page.waitForTimeout(450)
 console.log('result',fast,await page.evaluate(()=>[g.records.length-prev10[0],g.gold-prev10[1],turn,busy]))
 }
 await page.evaluate(()=>{$('modal').close();g.mode=0;g.chapter=0;g.lv=50;g.fast=4;window.n10=g.records.length;auto6()})
 await page.waitForFunction(()=>!busy&&!chain)
 console.log('auto',await page.evaluate(()=>[g.records.length-n10,chain,busy]))
 console.log('errors',errors)
 if(errors.length)process.exitCode=1
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
