const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
const url=require('url').pathToFileURL(process.cwd()+'/builds/AshMoon-1.1.html').href
;(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-background-networking']})
 try{
 const page=await browser.newPage({viewport:{width:1280,height:850},reducedMotion:'no-preference'})
 const errors=[];page.on('pageerror',e=>errors.push(e.message))
 await page.goto(url,{timeout:90000})
 await page.waitForSelector('#stage08')
 await page.evaluate(()=>{$('play07').firstChild.click();for(let n=0;n<19;n++){if($('stage08').lastChild.textContent.includes('15 / 19'))break;$('play07').children[2].click()}})
 await page.screenshot({path:'gallery11.png'})
 await page.evaluate(()=>{$('modal').close();g.mode=3;home=desk=false;g.pet=0;soft10=false;g.hero=0;g.rival=3;draw()})
 for(const [i,cast,q,soft,w,tag] of [[0,2,.5,false,1280,'flight'],[0,2,1.12,false,1280,'impact'],[0,0,1.02,true,1280,'melee'],[10,1,.55,false,390,'mobile'],[36,2,1.02,false,1280,'water'],[24,1,.6,false,1280,'hounds'],[33,1,.55,false,1280,'ice'],[1,2,.57,false,1280,'storm']]){
 await page.setViewportSize({width:w,height:850})
 await page.evaluate(([i,cast,q,soft])=>{
 g.hero=i;g.rival=3;busy=false;draw();busy=true;turn=7;soft10=soft;$('fight').textContent='Пропустить'
 const orig=requestAnimationFrame;let next;window.requestAnimationFrame=fn=>{next=fn;return 0}
 const k=['attack','special','ultimate'][cast],hit=contact10(i,k),start=release11(i,k)
 a.cast=cast;a.fx=-1
 animateMove(a,true,87,false,10000,(cast?book[i][cast-1]:'Удар')+' · −87')
 let t=q<1?start+(hit-start)*q:hit+(q-1)*.42
 if(t>=hit)b.hp-=87;next(performance.now()+10000*t)
 window.requestAnimationFrame=orig
 },[i,cast,q,soft])
 await page.locator('#scene').screenshot({path:'v11-'+tag+'.png'})
 await page.evaluate(()=>{stopMotion();busy=false})
 }
 console.log('contact',await page.evaluate(()=>{
 let checks=0,largest=-Infinity,bad=[],effects=new Set(),flights=0,close=0
 for(let i=0;i<38;i++)for(let k of ['attack','special','ultimate']){
 const art=move11(i,k);effects.add(art.kind)
 if(!art.close){flights++;continue}
 close++
 for(let j=0;j<38;j++)for(let soft of [true,false])for(let dir of [1,-1]){
 const hit=contact10(i,k),g=geometry11(i,j,k,hit,dir*10,dir*600,400,170,soft,false)
 const m=meeting11(i,j,k,soft)
 let gap=Infinity
 for(let y=26;y<=74;y++){
 let edge=edges11[i][targetPose11(i,k)][y-Math.round(m.lift*100)],target=edges11[j][j===13?17:16][y]
 if(edge>0&&target>0)gap=Math.min(gap,Math.abs(g.x-g.target)-170*(edge+target)/100)
 }
 largest=Math.max(largest,gap);if(gap>0)bad.push([i,j,k,gap])
 checks++
 }
 }
 return {checks,largest,bad:bad.slice(0,4),count:bad.length,effects:effects.size,flights,close}
 }))
 console.log('travel',await page.evaluate(()=>{
 const c=document.createElement('canvas');c.width=930;c.height=420;const ctx=c.getContext('2d',{willReadFrequently:true})
 let count=0,details=[]
 for(let i=0;i<38;i++)for(const k of ['special','ultimate']){
 const art=move11(i,k)
 if(art.close)continue
 for(const soft of [true,false])for(const side of [1,-1]){
 const from=side===1?162:768,to=930-from,size=143
 for(const phase of [.16,.5,.84,1]){
 const t=release11(i,k)+(contact10(i,k)-release11(i,k))*phase
 const G=geometry11(i,3,k,t,from,to,297,size,soft,false)
 ctx.clearRect(0,0,930,420);paint11(ctx,i,k,t,G,soft,false)
 const mid=G.startX+(G.tx-G.startX)*phase
 const region=ctx.getImageData(mid-20,0,40,420).data
 if(!region.some((v,j)=>j%4===3&&v>10))details.push([art.kind,phase,side,soft])
 count++
 }
 }
 }
 return {count,fail:details.length,details:details.slice(0,6)}
 }))
 await page.evaluate(()=>{g.hero=0;panel(3);pop6('Техника',preview6(g.hero));demo(true)})
 await page.waitForTimeout(1120)
 await page.screenshot({path:'card11.png'})
 console.log(errors)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
