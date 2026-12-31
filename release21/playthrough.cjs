'use strict'
const fs=require('fs'),assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
process.env.PN3_TEST='1'
;(async()=>{
 const port=3194,server=require('../village20/server.cjs')(port)
 await new Promise(r=>server.listen(port,'127.0.0.1',r))
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--disable-background-networking']})
 const runs=[]
 try{
 for(let i=0;i<(Number(process.argv[4])||8);i++){
  const page=await browser.newPage({viewport:{width:1320,height:840}})
  const errors=[]
  page.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,100))})
  page.setDefaultTimeout(5500)
  await page.goto('http://127.0.0.1:'+port+'/#main')
  await page.locator('.starters16 button').nth(i).click()
  await page.locator('.villagegrid16 button').nth(i%5).click()
  await page.locator('#content .barrow button').first().click()
  const result=await page.evaluate(limit=>{
   if(testing16||g.lv!==1||journey13.cleared)throw Error('Профиль не новый')
   const snap=()=>[journey13.cleared,g.lv,g.xp,g.gold,world17.energy,g.bag.length,g.equip.filter(Boolean).map(o=>o.r).join(''),g.pet,state16.coins]
   const record={name:heroes[g.hero],start:snap(),lost:[],milestones:[]}
   const close=()=>{$('modal').close();goHome()}
   close();errand17(1);close()
   for(let n=0;n<limit*3&&journey13.cleared<limit;n++){
    if(world17.energy<cost17()&&g.mode===0)break
    const at=nextRoom14()
    fightStory13(at)
    if(!busy) {
     if($('title').textContent.includes('Подготовка')&&weak21()&&g.gold>=price(weak21())){
      polish21(weak21().id);close();continue
     }
     record.block=$('title').textContent;break
    }
    start()
    if(busy)throw Error('unfinished')
    const won=journey13.cleared>at
    if(!won)record.lost.push(at+1)
    close()
    if(world17.steps>=3&&world17.quest===1){errand17(2);close()}
    if(g.pet<0){const pet=Object.keys(world17.pets).find(v=>hasPet17(+v));if(pet!==undefined){pickPet12(+pet);close()}}
    for(const o of [...g.bag])if(available14(o)&&power(o)>power(g.equip[o.t])){equip14(o);draw()}
    if(won&&[3,5,10,15,25,50,100,150,200,250].includes(at+1))record.milestones.push(snap())
    if(record.lost.slice(-6).filter(x=>x===at+1).length>=6)break
   }
   record.end=snap()
   return record
  },Number(process.argv[3])||25)
  if(process.argv[5]==='snapshot'){
   fs.writeFileSync('.tmp13/'+process.argv[2]+'-profile.json',await page.evaluate(()=>JSON.stringify(g)))
  }
  if(process.argv[5]==='compare'){
   // Isolated simulation after the normal run, with the same equipment and random sequence.
   const comparison=await page.evaluate(()=>{
    const original=Math.random,pet=g.pet,mode=g.mode,room=journey13.room
    try{
     g.mode=0
     return [3,17,29].map(id=>{
      g.pet=id;let won=0,total=0
      for(let n=Math.max(4,room-49);n<=room;n++){
       if(!boss13(n))continue
       journey13.room=n
       for(let k=0;k<60;k++){
        let seed=101+n*60+k
        Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
        const last=plan13(fighter(g.hero,g.lv),opponent()).at(-1)
        total++;if(last.left.hp/last.left.max>last.right.hp/last.right.max)won++
       }
      }
      return [pets[id],won,total]
     })
    }finally{Math.random=original;g.pet=pet;journey13.room=room;g.mode=mode}
   })
   console.log('Pet comparison',comparison)
  }
  assert.deepEqual(errors,[])
  console.log(result.name,result.end.join('/'),'losses',result.lost.join(','),result.block||'')
  runs.push(result);fs.writeFileSync('.tmp13/'+(process.argv[2]||'run21')+'.json',JSON.stringify(runs,null,2))
  await page.close()
 }
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e.stack.slice(0,650));process.exitCode=1})
