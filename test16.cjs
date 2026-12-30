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
await page.goto(require('node:url').pathToFileURL(path.join(__dirname,'builds/AshMoon-1.6.html')).href,{timeout:150000})
assert.deepEqual(errors,[])
assert.equal(await page.locator('.starters16 button').count(),9)
await click('.starters16 button:nth-child(9)')
await shot('choice16')
await click('.villagegrid16 button:nth-child(1)');await click('#content .barrow button')
await click('#audio16')
await page.waitForFunction(()=>fx16&&theme16.readyState>1)
console.log('audio',await ev(()=>[fx16.duration,theme16.duration]))
await click('#audio16')
for(const width of [1280,390]){
 await page.setViewportSize({width,height:width===390?844:990})
 for(let i=0;i<5;i++){
  await ev(k=>moveVillage16(k),i)
  await shot('home'+width+'v'+i)
  assert.equal(await page.locator('.town15 .pin15').count(),5)
  assert.equal(await ev(()=>document.documentElement.scrollWidth),width)
 }
}
await page.reload({timeout:150000})
assert.deepEqual(await ev(()=>[g.hero,state16.village,$('modal').open]),[44,4,false])
console.log('saved')
console.log(await ev(()=>{
 let total=0
 for(let i=0;i<heroes.length;i++){
  if(new Set(kit16(i)).size!==6||kit16(i).some(k=>!moveName16(i,k)))throw Error('kit '+i)
  for(let j=0;j<heroes.length;j++){
   const left=fighter(i,35),right=fighter(j,35,true),events=plan13(left,right)
   if(!events.length||events.some(e=>!Number.isFinite(e.left.hp+e.right.hp+e.left.time+e.right.time+e.heroDmg)))throw Error('pair '+i+' '+j)
   total++
  }
 }
 return {total}
}))
console.log(await ev(()=>{
 const ck=(v,msg)=>{if(!v)throw Error(msg)}
 const s=state16,rand=Math.random
 g.lv=25
 ck(achievements16().length===33&&titles16.length===33,'achievements')
 for(let j=1;j<=30;j++){
  const o=rollSummon16(()=>0)
  ck(o.r===(j===30?5:j%10===0?4:0),'pity '+j)
 }
 const st=rollSummon16(()=>.98)
 ck(st.kind===3&&g.bag[0].skin===9&&g.bag[0].locked,'exclusive')
 ck(!JSON.stringify(g).includes('NaN'),'stats')
 const can=document.createElement('canvas');can.width=480;can.height=280
 const ctx=can.getContext('2d'),pictures=new Set()
 Math.random=()=>0
 for(let k=0;k<9;k++){
  s.wing=k;s.wings[k]=5
  const x=fighter(44,35),y=fighter(38,35,true)
  x.hp=Math.floor(x.max/2)
  if(k===5)x.poison=2
  if(k===6)x.count=3
  const [a,b]=[1,2].includes(k)?[y,x]:[x,y],prev=b.hp
  const res=strike(a,b)
  ck(a.wingsNow16?.id===k,'wing '+k+' '+res)
  if(k===2)ck(prev===b.hp,'dodge')
  if(k===5)ck(!x.poison,'lotus')
  if(k===6)ck(y.mp<y.cap,'mana')
  if(k===7)ck(charge141(x)===2,'charge')
  for(let f=0;f<36;f++){feather16(ctx,k,f);pictures.add(can.toDataURL())}
 }
 ck(pictures.size===324,'frames '+pictures.size)
 Math.random=rand
 s.wing=-1
 g.mode=0;ck(drop16({},0,0)===0&&drop16({boss:true},124,0)===5&&drop16({},124,0)!==5&&drop16({},0,.9)===-1,'drop')
 g.mode=1;g.floor=101;ck(drop16({boss:true},1,0)===5,'tower');g.mode=0
 for(let r=0;r<5;r++){
  g.bag=Array.from({length:3},(_,k)=>({...item(k,r),locked:false}))
  const out=cascade16(()=>.999)
  ck(out.bag.length===1&&(r<2?out.bag[0].r===r+1:out.bag[0]===g.bag[0]),'gear '+r)
 }
 g.bag=types.map((_,t)=>item(t,4,0,3))
 autoGear14();ck(g.equip.every(o=>o.skin===3),'auto')
 g.dust=500;s.feathers=12;s.wings.fill(-1);getWing16(0,0);getWing16(1,1);getWing16(1,2)
 ck(g.dust===160&&s.feathers===6&&s.wings[1]===1,'wing expenses')
 g.hero=44;dojo.insight=100;awaken16();awaken16();awaken16();ck(g.hero===56&&rank16(56)===3,'form')
 Math.random=()=>.999
 for(let r=0;r<5;r++){
  const v=stock16();v.fill(0);v[r]=3;mergeSkin16(r);ck(r?v[r]===1:v[1]===1,'skin '+r)
 }
 Math.random=rand
 gainPass16(5000);ck(s.paid===50,'pass')
 goHome()
 return {pictures:pictures.size,achievements:achievements16().length,pity:s.rolls,pass:s.paid}
}))
await ev(()=>{g.hero=49;g.lv=96;delete g.rpg16;persist()})
await page.reload({timeout:150000})
assert.deepEqual(await ev(()=>[g.hero,g.lv,state16.previous]),[49,96,49])
await click('.intro16 .hot');await click('.villagegrid16 button:nth-child(4)');await click('#content .barrow button')
assert.deepEqual(await ev(()=>[g.hero,g.lv,state16.village]),[49,96,3])
await ev(()=>{changeMode(0);start()});await shot('battest16');await ev(()=>start());await shot('endtest16')
console.log('migration OK')
assert.deepEqual(errors,[]);console.log('OK')
}finally{await browser.close()}
})().catch(e=>{console.log(String(e).slice(0,400),e.stack?.slice(-320));process.exitCode=1})
