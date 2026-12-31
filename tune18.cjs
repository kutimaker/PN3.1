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
await page.goto(require('node:url').pathToFileURL(path.join(__dirname,'builds/AshMoon-1.8.html')).href,{timeout:150000})
assert.deepEqual(errors,[])
assert.equal(await page.locator('.starters16 button').count(),8)
await click('.starters16 button:nth-child(8)')

await click('.villagegrid16 button:nth-child(4)');await click('#content .barrow button')

console.log(await ev(()=>[g.hero,g.pet,ids13.filter(owned17),state16.village,document.querySelector('.face17').innerText,poses10[g.hero].idle]))

const evaluate=()=>ev(()=>{
 g.pet=3;givePet17(3)
 let seed=684;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const report=[]
 for(const [mode,n,lv,quality] of [[0,3,2,0],[0,4,2,0],[0,9,4,1],[0,19,8,2],[0,24,10,2],[0,49,17,3],[1,20,22,3],[0,99,36,4],[0,249,80,5],[1,101,80,5]]){
   g.lv=lv;g.mode=mode;journey13.room=mode?0:n;g.floor=mode?n:1
   g.equip=types.map((_,i)=>item(i,quality,0,0))
   const ratios=[]
   {
     let wins=0,asta=0,avg=0
     for(const hero of starters16){
      g.hero=hero
      const p=fighter(hero,g.lv),q=opponent()
      for(let i=0;i<60;i++){
       const u={...p,time:100/p.spd},v={...q,time:100/q.spd}
       const m=plan13(u,v).at(-1)
       const win=m.left.hp/m.left.max>m.right.hp/m.right.max
       if(hero===44)asta+=+win
       wins+=+win;avg+=m.left.hp/m.left.max
      }
     }
     ratios.push([wins/4.8,asta/.6,avg/4.8].map(Math.round).join('/'))
   }
   report.push([mode,n,lv,...ratios].join(' '))
 }
 return report
})
console.log('mode / room / level / all wins % / Asta wins % / HP %',await evaluate())
}finally{await browser.close()}
})().catch(e=>{console.log(e.stack?.slice(0,460));process.exitCode=1})
