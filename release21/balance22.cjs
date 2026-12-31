'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
process.env.PN3_TEST='1'
;(async()=>{
 const port=3193,server=require('../village20/server.cjs')(port)
 await new Promise(r=>server.listen(port,'127.0.0.1',r))
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--disable-background-networking']})
 try{
  const page=await browser.newPage({viewport:{width:1360,height:850}})
  const errors=[]
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,170))})
  await page.addInitScript(s=>localStorage.setItem('ashmoon-worlds-v2',s),fs.readFileSync('.tmp13/route22-profile.json','utf8'))
  await page.goto('http://127.0.0.1:'+port+'/#main')
  if(process.argv[2]==='trials'){
   const comparison=await page.evaluate(()=>{
    const rows=[]
    g.mode=2
    for(const rank of [0,5,9]){
     const m=mastery22()
     m.ranks=[rank,rank,rank]
     const wins=[]
     for(m.wins=0;m.wins<15;m.wins++){
      const d={...stage22(),l:g.lv,kind:'master',event:8,factor:1}
      duel15=d
      const left=fighter(g.hero,g.lv),right=opponent()
      let won=0
      for(let k=0;k<100;k++){
       let seed=1044+m.wins*100+k
       Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
       const last=plan13(structuredClone(left),structuredClone(right)).at(-1)
       if(last.left.hp/last.left.max>last.right.hp/last.right.max)won++
      }
      wins.push(won)
     }
     rows.push([rank,wins])
    }
    return rows
   })
   console.log(JSON.stringify(comparison));return
  }
  const result=await page.evaluate(()=>{
   if(testing16||journey13.cleared!==250)throw Error('Expected completed route')
   const orig=Math.random,id=g.pet,mode=g.mode,room=journey13.room
   try{
    g.mode=0
    return petRanks18.flat().map(i=>{
     g.pet=i
     let win=0,n=0
     for(let j=204;j<250;j+=5){
      journey13.room=j
      const left=fighter(g.hero,g.lv),right=opponent()
      for(let k=0;k<40;k++){
       let seed=101+j*60+k
       Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
       const last=plan13(structuredClone(left),structuredClone(right)).at(-1)
       if(!Number.isFinite(last.left.hp+last.right.hp))throw Error('invalid hp')
       win+=Number(last.left.hp/last.left.max>last.right.hp/last.right.max);n++
      }
     }
     return [i,pets[i],petTier18[i],roster12[i].type,win/n*100]
    })
   }finally{Math.random=orig;g.pet=id;g.mode=mode;journey13.room=room}
  })
  assert.deepEqual(errors,[]);assert.equal(result.length,42)
  fs.writeFileSync('.tmp13/pets22-'+(process.argv[2]||'now')+'.json',JSON.stringify(result))
  for(let i=0;i<6;i++)console.log(i,result.filter(r=>r[2]===i).map(r=>r[0]+' '+r[3]+' '+r[4].toFixed(1)).join(' / '))
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e.stack.slice(0,500));process.exitCode=1})
