const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const url=require('node:url').pathToFileURL(path.resolve(__dirname,'builds/AshMoon-1.3.1.html')).href
const folder=path.resolve(__dirname,'.tmp13')
fs.mkdirSync(folder,{recursive:true})
for(const name of ['TEMP','TMP','TMPDIR'])process.env[name]=folder
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,headless:true,args:['--disable-background-networking','--no-first-run']})
 try{
 const page=await browser.newPage({viewport:{width:1280,height:850}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(120000)
 await page.goto(url)
 const fresh=async()=>{await page.evaluate(()=>localStorage.clear());await page.reload()}
 const shot=async name=>page.screenshot({path:path.join(folder,name+'.png')})
 const play=async strategy=>page.evaluate(strategy=>{
  const ok=(v,label)=>{if(!v)throw Error(label)}
  let seed=137,fights=0,losses=0
  Math.random=()=>((seed=seed*16807%2147483647)-1)/2147483646
  const team=strategy==='team'
  function improve(){
   if(team){
    for(let t=0;t<g.equip.length;t++){
     const next=g.bag.filter(o=>o.t===t).sort((x,y)=>power(y)-power(x))[0]
     if(next&&power(next)>power(g.equip[t])){sel=next.id;put()}
    }
    // Заточка только из честно полученных монет.
    const target=g.mode===1?Math.min(32,15+Math.floor(g.floor/5)):Math.min(15,journey13.cleared)
    while(preparation().total<target){
     const o=g.equip.filter(v=>v&&v.n<10&&price(v)<=g.gold).sort((a,b)=>price(a)-price(b))[0]
     if(!o)break
     sel=o.id;sharpen()
    }
   }
   while(g.rank<maskState().limit){
    if(g.gem>=maskState().cost)craft(1)
    else if(g.dust>=3)craft(0)
    else if(!team&&g.gold>=90)trade(0)
    else break
   }
   $('modal').close()
  }
  improve()
  const summary=()=>({strategy,fights,losses,cleared:journey13.cleared,floor:g.floor,summit:journey13.summit,score:preparation().total,rank:g.rank})
  if(strategy==='palace')changeMode(1)
  while(fights<220&&!journey13.summit){
   if(journey13.cleared===25&&g.mode===0)changeMode(1)
   let before=JSON.stringify(g),wins=g.wins
   if(g.mode===0)fightStory13(journey13.cleared)
   else start()
   if(!busy){
    ok(!team,'Застрял отряд '+JSON.stringify(summary()))
    ok($('title').textContent==='Подготовка к бою','Не показана подсказка')
    ok(JSON.parse(before).gold===g.gold&&wins===g.wins,'Награда при блокировке')
    const saved=JSON.stringify(g)
    auto6();ok(!busy&&!chain&&JSON.stringify(g)===saved,'Обход серией')
    return summary()
   }
   start();fights++
   ok(!busy,'Пропуск')
   if(wins===g.wins)losses++
   const final=JSON.stringify(g)
   finish(true);ok(JSON.stringify(g)===final,'Двойная выдача')
   $('modal').close()
   improve()
  }
  return summary()
 },strategy)
 const story=await play('story')
 console.log(story);assert.equal(story.cleared,9);assert.equal(story.rank,3)
 await shot('prep131')
 await page.evaluate(()=>{$('modal').close();openStory13(9)})
 await shot('map131')
 await fresh()
 const tower=await play('palace')
 console.log(tower);assert.equal(tower.floor,10);assert.equal(tower.rank,3)
 await fresh()
 const team=await play('team')
 console.log(team);assert.equal(team.cleared,25);assert.equal(team.summit,true)
 await page.reload()
 assert.deepEqual(await page.evaluate(()=>[journey13.cleared,g.floor,journey13.summit]),[25,101,true])
 await fresh()
 await page.evaluate(()=>{g.rank=284;g.gem=7;g.floor=93;journey13.cleared=25;persist()})
 for(let i=0;i<2;i++){
  await page.reload()
  assert.deepEqual(await page.evaluate(()=>[g.rank,g.gem,g.floor,journey13.cleared,maskState().active]),[15,545,93,25,3])
 }
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:850})
  await page.evaluate(()=>panel(5))
  await page.locator('.mask131 summary').click()
  await shot('shop131-'+width)
  assert(await page.locator('.mask131 button').isDisabled())
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&$('modal').scrollWidth<=$('modal').clientWidth+1))
  await page.evaluate(()=>$('modal').close())
 }
 await fresh()
 await page.evaluate(()=>{
  const ok=(x,s)=>{if(!x)throw Error(s)}
  g.gem=100
  for(let k=0;k<3;k++)craft(1)
  craft(1);ok(g.gem===94&&g.rank===3,'Начальный предел')
  g.equip.forEach(o=>o.n=2)
  for(let k=3;k<15;k++){const n=g.gem;craft(1);ok(n-g.gem===2+Math.floor(k/5),'Цена')}
  craft(1);ok(g.rank===15&&g.gem===55,'Предел')
  g.equip.forEach(o=>o.n=0)
  ok(maskState().active===3&&g.rank===15,'Переодевание')
  g.lv=999;journey13.cleared=24;g.floor=101
  fightStory13(24);ok(!busy,'Перекачка сюжета')
  changeMode(1);start();ok(!busy,'Перекачка Дворца')
  vault.suits[g.hero]=5;vault.companions[g.pet]=3
  ok(preparation().total===8&&maskState().active===11,'Синтез')
  ok(requiredPrep(0,19)===0,'Повтор закрыт')
 })
 assert.deepEqual(errors,[])
 console.log('OK · цены, миграция, повтор, серия, подготовка')
 }finally{await browser.close()}
})().catch(e=>{console.error(e.message.slice(0,640));process.exitCode=1})
