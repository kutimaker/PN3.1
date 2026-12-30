const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
const url=require('url').pathToFileURL(process.cwd()+'/builds/AshMoon-1.2.html').href
;(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-background-networking']})
 try{
 const page=await browser.newPage({viewport:{width:1280,height:850}})
 const errors=[];page.on('pageerror',e=>{console.log(e.message.slice(0,220));errors.push(e.message)})
 await page.goto(url,{timeout:90000})
 await page.waitForSelector('#goPets12',{timeout:6000})
 await page.click('#goPets12')
 console.log('питомцы',await page.evaluate(async()=>{
 await Promise.all([...petSheets12,...fxSheets12].map(im=>im.decode()))
 let cells=0,actions=0,duels=0
 const c=document.createElement('canvas');c.width=c.height=210
 const ctx=c.getContext('2d',{willReadFrequently:true})
 if(new Set(petNames).size!==45||new Set(pets).size!==45)throw Error('roster')
 for(let i=0;i<45;i++){
  g.pet=i
  for(let f=0;f<12;f++){
   ctx.clearRect(0,0,210,210);drawPet12(ctx,i,f,105,176,95)
   if(!ctx.getImageData(0,0,210,210).data.some((n,k)=>k%4===3&&n>160))throw Error('прозрачный кадр '+[i,f])
   cells++
  }
  let u=fighter(14,5),v=fighter(2,5,true);u.hp-=55;u.mp-=40;v.hp=10000;u.time=5
  for(let k=1;k<=3;k++){
   u.count=k
   let res=petMove(u,v),p=u.petProc
   if(k===3){if(res)throw Error('отдых');continue}
   if(!res||p.i!==i||p.spec!==(k===2)||!Number.isFinite(p.dmg)||!Number.isFinite(u.hp+v.hp+u.time+v.time))throw Error('ошибка '+[i,k])
   const before=JSON.stringify([v.hp,v.mp,u.hp,u.mp]);if(petMove(u,v)||before!==JSON.stringify([v.hp,v.mp,u.hp,u.mp]))throw Error('повтор')
   actions++
  }
  for(let a=0;a<38;a++)for(let b=0;b<38;b++){
   let x=fighter(a,5),y=fighter(b,5,true);x.time=100/x.spd;y.time=100/y.spd
   for(let k=0;k<60&&x.hp>0&&y.hp>0;k++){
    const [u,v]=x.time<=y.time?[x,y]:[y,x];strike(u,v);petMove(u,v)
    if(!Number.isFinite(u.hp+v.hp+u.time+v.time+u.mp+v.mp))throw Error('бой '+[a,b,i])
   }
   duels++
  }
 }
 pickPet12(3)
 return {cells,actions,duels}
 }))
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:850})
  await page.selectOption('.keeper12 select',width===1280?'33':'21')
  await page.locator('.squad12 button').nth(2).click()
  await page.waitForTimeout(930)
  await page.screenshot({path:'pets12-'+width+'.png'})
  console.log('экран',width,await page.evaluate(()=>[g.pet,$('modal').clientWidth,$('modal').scrollWidth,document.documentElement.scrollWidth,$('sample12').clientHeight]))
  await page.locator('.keeper12 .barrow button').first().click()
  await page.waitForTimeout(880)
  await page.locator('.range12').screenshot({path:'bite12-'+width+'.png'})
 }
 await page.reload({timeout:90000})
 console.log('сохранение',await page.evaluate(()=>g.pet))
 await page.evaluate(()=>{
  if(g.pet!==23)throw Error('сохранение')
  $('modal').close();g.mode=3;home=desk=false;g.hero=4;g.rival=3;draw()
  busy=true;turn=7;const orig=requestAnimationFrame;let next
  window.requestAnimationFrame=f=>{next=f;return 0}
  a.count=2;a.cast=1;const html=hudMarkup12();petMove(a,b);const old=b.hp
  const time=performance.now(),duration=times10.special+petTime12(a.petProc)
  animateMove(a,true,12,false,duration,'Проверка',html)
  next(time+times10.special+petTime12(a.petProc)*.54)
  if(b.hp!==old||$('petArt').style.visibility!=='hidden'||!$('hud').textContent.includes(b.max+' / '+b.max))throw Error('фаза выпуска')
  window.next12=t=>next(time+times10.special+petTime12(a.petProc)*t)
  window.requestAnimationFrame=orig
 })
 await page.locator('#scene').screenshot({path:'pet-battle12.png'})
 await page.evaluate(()=>{next12(.72);if(!$('flash').textContent.includes(petNames[g.pet])||$('hud').textContent.indexOf(b.hp)<0)throw Error('фаза попадания');stopMotion();busy=false})
 if(errors.length)throw Error('ошибки Chrome')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
