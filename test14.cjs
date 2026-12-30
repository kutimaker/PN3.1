const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const folder=path.join(__dirname,'.tmp13')
fs.mkdirSync(folder,{recursive:true})
for(const k of ['TMP','TEMP','TMPDIR'])process.env[k]=folder
const version=process.argv[3]==='1.4.1'?'1.4.1':'1.4'
const url=require('node:url').pathToFileURL(path.join(__dirname,'builds/AshMoon-'+version+'.html')).href
;(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--disable-background-networking','--no-first-run']})
 try{
 const page=await browser.newPage({viewport:{width:1280,height:860}})
 const errors=[]
 page.setDefaultTimeout(14000)
 page.on('pageerror',e=>{console.log(e.message.slice(0,170),e.stack?.slice(0,200));errors.push(e.message)})
 await page.goto(url,{timeout:120000})
 const ev=(f,v)=>page.evaluate(f,v),shot=async n=>{await page.waitForTimeout(310);await page.screenshot({path:path.join(folder,n+'.png')})},click=s=>page.locator(s).first().click()
 const fresh=async()=>{await ev(()=>localStorage.clear());await page.reload({timeout:120000})}
 assert.deepEqual(errors,[])
 const suite=process.argv[2]||'ui'
 if(suite==='ui'){
 for(let width of [1280,390]){
  await page.setViewportSize({width,height:860})
  await ev(()=>goHome());await shot('city14-'+width)
  await click('.map .pin:nth-child(4)');await shot('map14-'+width)
  await ev(()=>openStory13(4));await shot('boss14-'+width)
  await ev(()=>{closeStory13();switchDesk(false)});await shot('desk14-'+width)
  await click('.pack .tile');await shot('item14-'+width)
  console.log(width,await ev(()=>[document.documentElement.scrollWidth,document.querySelectorAll('.slot').length,document.querySelectorAll('.stats14 span').length,document.querySelector('.info').innerText]))
  await ev(()=>switchDesk(true));await shot('forge14-'+width)
  await ev(()=>{fightStory13(0);start()});await shot('reward14-'+width)
  await ev(()=>$('modal').close())
 }
 }
 if(suite==='power'){
 console.log(await ev(()=>{
 let seed=81;Math.random=()=>((seed=seed*16807%2147483647)-1)/2147483646
 let out=[]
 for(const mode of [0,1]){
  g.mode=mode;g.rank=15;g.lv=40
  g.equip=types.map((_,i)=>item(i,5,10,i))
  for(let kind=0;kind<5;kind++){
   journey13.room=kind*5+4;g.floor=10*(((kind+4)%5)+1)
   const e=encounter14(),wins=[]
   for(let mask of [0,1,2,4,7]){
    g.hero=mask&1?ids13.find(i=>native[i]===e.school):0
    g.pet=mask&2?roster12.findIndex((r,i)=>i>=3&&e.traits.includes(r.type)):3
    g.skills=mask&4?[...new Set([...e.skills,1,0,2,3,4,7])].slice(0,6):[1,0,2,3,4,7]
    let w=0
    for(let i=0;i<60;i++){
     const u=fighter(g.hero,g.lv),v=opponent();u.time=100/u.spd;v.time=100/v.spd
     const p=plan13(u,v).at(-1)
     if(p.left.hp/p.left.max>p.right.hp/p.right.max)w++
    }
    wins.push(w)
   }
   out.push([mode,e.name,...wins])
  }
 }
 return out
 }))
 }
 if(!['ui','power'].includes(suite))await require(suite==='controls'?'./controls141.cjs':'./'+suite+'14.cjs')({page,ev,shot,click,assert,fresh})
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,700));process.exitCode=1})
