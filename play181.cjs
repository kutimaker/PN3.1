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
await page.goto(require('node:url').pathToFileURL(path.join(__dirname,'builds/AshMoon-1.8.1.html')).href,{timeout:150000})
assert.deepEqual(errors,[])
assert.equal(await page.locator('.starters16 button').count(),8)
await click('.starters16 button:nth-child(8)')
await shot('intro18')
await click('.villagegrid16 button:nth-child(4)');await click('#content .barrow button')
await shot('town18')
console.log(await ev(()=>[g.hero,g.pet,ids13.filter(owned17),state16.village,document.querySelector('.face17').innerText,poses10[g.hero].idle]))

await ev(()=>{g.hero=26;giveSkin17(26);state16.village=2;draw()})
const frames=await ev(async()=>{
 const actors=[document.querySelector('#waiting17'),...document.querySelectorAll('[data-villager]')]
 const frames=actors.map(()=>new Set())
 for(let m=0;m<45;m++){actors.forEach((c,k)=>frames[k].add(c.dataset.pose));await new Promise(r=>setTimeout(r,110))}
 return frames.map(f=>[...f])
})
console.log('idle',frames);assert(frames.every(f=>f.length>=4))
await shot('water18')
await click('.npc0');assert.match(await page.locator('#title').innerText(),/Сакура/);await ev(()=>$('modal').close())
await click('.npc1');assert.match(await page.locator('#title').innerText(),/Нобара/);await ev(()=>$('modal').close())
await click('.dock17 button:nth-child(6)');await click('.rivals15 button')
await ev(()=>finish(true));await shot('arenaWin18');await click('#modal button:has-text("На арену")')
assert.deepEqual(await ev(()=>[busy,daily17().fights,document.querySelectorAll('.rivals15>div').length]),[false,1,3])
await ev(()=>{goHome();for(let i of ids13)giveSkin17(i,2);changeMix17(0)})
await shot('mix18')
for(let i=0;i<3;i++)await click('.inv18 .grid17 button:not(.picked17)')
await click('.inv18 .barrow button');await shot('ok18')
assert.match(await page.locator('.report18').innerText(),/Зелёный/)
await ev(()=>{changeMix17(4);mixIds17=pools17[4].slice(0,3);const old=Math.random;try{Math.random=()=>.99;mergeSkin17()}finally{Math.random=old}})
await shot('fail18');assert.match(await page.locator('.report18').innerText(),/Наруто/)
await ev(()=>{goHome();state16.rolls=399;rollSummon16();draw()})
await page.reload({timeout:150000})
await ev(()=>summon16());await shot('set18')
await click('.eclipse18')
assert.deepEqual(await ev(()=>{pickPrize17(400,-1);return g.bag.filter(o=>o.skin===10).map(o=>o.t)}),[0,1,2,3,4,5,6,7])
await ev(()=>{g.lv=100;goHome();wearSet15(10);switchDesk(false)})
assert.deepEqual(await ev(()=>[sets15()[10].count,sets15()[10].bonus.length]),[8,3])
await shot('gear18')
await ev(()=>{goHome();g.hero=44;draw();panel(1)})
await click('button[onclick="demo(true)"]');await page.waitForTimeout(700);await shot('foes18')
await ev(()=>{goHome();g.floor=101;tower15()});await shot('tower18')
await ev(()=>{goHome();journey13.room=0;g.mode=0;openStory13(0)})
await shot('map18');await click('.act18');assert.match(await page.locator('.journey13 aside').innerText(),/Шестой огонь/)
await click('.act18');await click('.fork18 button:nth-child(1)')
assert.equal(await ev(()=>path18(0)),0)
console.log(await ev(()=>{
 function ck(b,msg){if(!b)throw Error(msg)}
 const enemies=new Set(),tower=new Set()
 for(let i=1;i<=101;i++)if(ids13.includes(encounter14(1,0,i).hero))tower.add(encounter14(1,0,i).hero)
 for(let i=0;i<250;i++){
  const e=encounter14(0,i)
  ck(open14(i)&&!beaten14(i)&&room13(i)&&map13(i).includes('Шанс добычи')&&!map13(i).includes('undefined'),'room '+i)
  if(ids13.includes(e.hero))enemies.add(e.hero)
  if(i===125){choose18(125,1);choose18(125,0);ck(path18(125)===1,'choice')}
  let before=g.gold;journey13.room=i;prize13()
  ck(g.gold===before+(i>=125&&i<150?45:0),'gold '+i)
  ck(beaten14(i)&&journey13.cleared===i+1,'cleared '+i)
 }
 ck(tower.size>=30&&enemies.size>=30&&!open14(250)&&nextRoom14()===249,'bosses')
 return [journey13.cleared,...tower]
}))
await ev(()=>{journey13.regions14[9]=24;journey13.cleared=249;openStory13(249)});await shot('last18')
await page.setViewportSize({width:390,height:844})
await shot('map390v18');await ev(()=>{closeStory13();changeMix17(3)});await shot('mix390v18')
await ev(()=>{goHome();state16.rolls=499;rollSummon16();summon16()});await shot('set390v18')
await ev(()=>{goHome();persist()});await page.reload({timeout:150000})
assert.deepEqual(await ev(()=>[g.hero,journey13.cleared,path18(125),sets15()[10].count]),[44,249,1,8])
assert.deepEqual(errors,[]);console.log('OK')
}finally{await browser.close()}
})().catch(e=>{console.log(String(e).slice(0,400),e.stack?.slice(-360));process.exitCode=1})
