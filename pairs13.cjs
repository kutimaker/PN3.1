const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
const url=require('url').pathToFileURL(process.cwd()+'/builds/AshMoon-1.3.html').href
;(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-background-networking','--no-first-run']})
 try{
 const page=await browser.newPage({viewport:{width:1280,height:850}})
 page.setDefaultTimeout(7000)
 const errors=[];page.on('pageerror',e=>{console.log(e.message.slice(0,220),e.stack?.slice(0,240));errors.push(e.message)})
 await page.goto(url,{timeout:100000})
 const ev=x=>page.evaluate(x),click=x=>page.locator(x).first().click(),shot=async f=>{await page.waitForTimeout(440);await page.screenshot({path:f+'.png'})}
console.log(await ev(async()=>{
 const ok=(v,m)=>{if(!v)throw Error(m)}
 await Promise.all([...petSheets12,...Object.values(second13)].map(im=>im.decode()))
 const c=document.createElement('canvas');c.width=c.height=160;const ctx=c.getContext('2d',{willReadFrequently:true})
 let pairs=0,cells=0,actions=0,changes=0
 for(let j=3;j<45;j++){
  const prints=new Set()
  for(let f=0;f<24;f++){
   ctx.clearRect(0,0,160,160);drawPet12(ctx,j,f,80,144,85)
   const d=ctx.getImageData(0,0,160,160).data
   let sum=0,area=0
   for(let q=3;q<d.length;q+=4){if(d[q]>60)area++;sum=Math.imul(sum,31)+d[q]+d[q-1]|0}
   ok(area>120,'пустой кадр '+[j,f]);prints.add(sum);cells++
  }
  ok(prints.size===24,'копии '+[j,prints.size])
  for(let enemy of [true,false]){
   let x=fighter(1,5,enemy),y=fighter(4,5,!enemy);x.pet=j;x.hp-=85;x.mp-=40;x.time=1;y.hp=10000
   for(let k=1;k<=3;k++){
    x.count=k;let hit=petMove(x,y)
    if(k===3){ok(!hit,'отдых');continue}
    ok(hit&&x.petProc.i===j&&x.petProc.spec===(k===2),'навык '+[j,k])
    let old=y.hp;ok(!petMove(x,y)&&old===y.hp,'повтор');actions++
   }
  }
 }
 ok(ids13.length===36&&new Set(petNames.slice(3)).size===42,'состав')
 for(let i of ids13)for(let j of ids13){
   g.pet=3+pairs%42;let u=fighter(i,7),v=fighter(j,7,true)
   u.time=100/u.spd;v.time=100/v.spd
   for(let k=0;k<60&&u.hp>0&&v.hp>0;k++){
    const [x,y]=u.time<=v.time?[u,v]:[v,u],next=forecast13(x,y)
    strike(x,y);petMove(x,y)
    if(x.fx>=0&&next[x.fx]!==1)changes++
    ok([x.hp,y.hp,x.mp,y.mp,x.time,y.time].every(Number.isFinite),'ошибка '+[i,j,k])
   }
   pairs++
 }
 return {pairs,cells,actions,changes}
}))

if(errors.length)throw Error(errors.join(' '))}finally{await browser.close()}})().catch(e=>{console.error(e.message.slice(0,480));process.exitCode=1})

