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
await page.goto(require('node:url').pathToFileURL(path.join(__dirname,'builds/AshMoon-1.9.html')).href,{timeout:150000})
assert.deepEqual(errors,[])
assert.equal(await page.locator('.starters16 button').count(),8)
await click('.starters16 button:nth-child(8)')

await click('.villagegrid16 button:nth-child(4)');await click('#content .barrow button')

console.log(await ev(()=>[g.hero,g.pet,ids13.filter(owned17),state16.village,document.querySelector('.face17').innerText,poses10[g.hero].idle]))
await ev(()=>{pick(0);pickPet12(4);moveVillage16(1);grant16('blade')})
assert.deepEqual(await ev(()=>[g.hero,g.pet,state16.village,g.bag.length]),[44,-1,3,0])
await ev(()=>{errand17(1);$('modal').close();changeMode(0);start()})
await shot('combat17')
await ev(()=>start());await shot('end17')
console.log('battle',await ev(()=>[world17.energy,g.wins,world17.steps,busy]))
assert.equal(await ev(()=>world17.energy),await ev(()=>g.wins?115:120))
await ev(()=>{goHome();state16.coins=11;state16.rolls=90;summon16()})
await click('.spin17 button:nth-child(2)')
await page.waitForTimeout(2550)
await shot('choice17')
assert.deepEqual(await ev(()=>[state16.rolls,state16.coins,state16.history.filter(x=>x.kind===5).length]),[100,1,1])
await page.reload({timeout:150000})
await ev(()=>{summon16();spin16(1);pickPrize17(100,-1);pickPrize17(100,50)})
assert.deepEqual(await ev(()=>[g.bag[0].star17,g.bag[0].r,state16.rolls,owned17(50)]),[true,5,100,false])
console.log(await ev(()=>{
 const ck=(v,label)=>{if(!v)throw Error(label)}
 const s=state16,w=world17
 ck(prizes17.reduce((n,p)=>n+p[0],0)===10000,'odds')
 ck(new Set(pools17.flat()).size===108&&pools17.flat().every(i=>ids13.includes(i)),'roster')
 let cursor=0
 prizes17.forEach(([weight],i)=>{ck(outcome17(()=>(cursor+.5)/10000)===i&&outcome17(()=>(cursor+weight-.5)/10000)===i,'distribution');cursor+=weight})
 s.rolls=199;rollSummon16();pickPrize17(200,56);ck(owned17(56),'pity 200')
 for(let i of ids13)ck(randomSkin17(tier17[i],()=>(pools17[tier17[i]].indexOf(i)+.5)/pools17[tier17[i]].length)===i,'pool '+i)
 const rand=Math.random
 for(let r=0;r<5;r++){
  const v=pools17[r].slice(0,3);v.forEach(i=>giveSkin17(i,3));mixTier17=r;mixIds17=v
  const before=v.map(i=>w.skins[i]);Math.random=()=>.9999;mergeSkin17()
  ck(v.every((i,j)=>w.skins[i]===before[j]-Number(!r||!!j)),'synthesis '+r)
 }
 Math.random=rand
 $('modal').close();g.pet=-1;w.pets={};g.gold=1000;purchasePet17(3);purchasePet17(4);ck(g.pet===3&&g.gold===880,'first pet')
 vault.tokens[1]=5;petShop18(4);ck(Object.keys(w.pets).length===2,'craft pet')
 const oldCoins=s.coins,oldEnergy=w.energy
 for(let j=0;j<10;j++){
  fight15(2,rival15(0));ck(busy,'entry '+j);finish(!j);finish(true)
 }
 fight15(2,rival15(0))
 ck(!busy&&daily17().fights===10&&w.energy===oldEnergy&&s.coins===oldCoins+1,'arena '+[busy,daily17().fights,w.energy,oldEnergy,s.coins,oldCoins])
 const d=daily17()
 d.day--;clock17();ck(w.journal.length===1&&daily17().fights===0,'reset');claimRank17(d.day);ck(w.medals>0&&w.journal.length===0,'rank')
 w.medals=100;arenaBuy17(3,true);ck(g.bag[0].r===5&&w.medals===78,'store')
 g.gold=5000;g.gem=50;w.energy=50;w.refill=Date.now()-1201000;clock17();ck(w.energy===60,'recovery')
 for(let j=0;j<8;j++){refuel17(0);refuel17(1)}
 ck(w.energy===420&&g.gem===20&&g.gold===4820,'energy limits')
 snack17(1,false);snack17(1,true);ck(w.energy===445,'food')
 const startCoins=s.coins;daily17().time=14400
 for(let j=0;j<5;j++){claimTime17(j);claimTime17(j)}
 ck(s.coins===startCoins+19,'time')
 goHome();w.quest=1;w.steps=0
 for(let j=0;j<3;j++){changeMode(0);start();finish(true);finish(false)}
 ck(w.steps===3&&w.energy===595,'quest debit '+[w.steps,w.energy]);goHome();errand17(2);ck(w.quest===2,'quest pet')
 return 'odds, 2 guarantees, ranks, synthesis, pets, quests, daily limits OK'
}))
await ev(()=>{g.hero=44;g.pet=5;state16.skins={44:[1,0,0,0,0,0],38:[0,1,0,0,0,0]};delete g.rpg17;persist()})
await page.reload({timeout:150000})
assert.deepEqual(await ev(()=>[g.hero,g.pet,owned17(38),owned17(44),state16.village]),[44,5,true,true,3])
console.log('migration OK')
await ev(()=>switchProfile16())
await page.waitForSelector('.starters16',{timeout:120000})
await click('.starters16 button');await click('.villagegrid16 button');await click('#content .barrow button')
await click('#admin16');await ev(()=>grant16('blade'))
assert.deepEqual(await ev(()=>[testing16,g.bag[0].star17,ids13.filter(owned17).length]),[true,true,108])
assert.deepEqual(errors,[]);console.log('OK')
}finally{await browser.close()}
})().catch(e=>{console.log(String(e).slice(0,400),e.stack?.slice(-320));process.exitCode=1})
