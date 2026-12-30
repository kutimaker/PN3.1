module.exports=async({ev,page,click,shot,assert,fresh})=>{
 console.log(await ev(async()=>{
  const ok=(v,label)=>{if(!v)throw Error(label)}
  await Promise.all([...petSheets12,...Object.values(second13)].map(im=>im.decode()))
  const c=document.createElement('canvas');c.width=c.height=140
  const ctx=c.getContext('2d',{willReadFrequently:true})
  let frames=0,pairs=0
  for(let j=3;j<45;j++){
   const cells=new Set()
   for(let f=0;f<24;f++){
    ctx.clearRect(0,0,140,140);drawPet12(ctx,j,f,70,127,82)
    const d=ctx.getImageData(0,0,140,140).data
    let hash=0,area=0
    for(let q=3;q<d.length;q+=4){if(d[q]>60)area++;hash=Math.imul(hash,31)+d[q]+d[q-1]|0}
    ok(area>100,'Пустой кадр');cells.add(hash);frames++
   }
   ok(cells.size===24,'Копия кадра '+j)
  }
  for(let i of ids13)for(let j of ids13){
   g.pet=3+pairs%42
   let u=fighter(i,12),v=fighter(j,12,true)
   u.time=100/u.spd;v.time=100/v.spd
   const plan=plan13(u,v),last=plan.at(-1)
   ok(plan.length&&plan.length<=60,'Ходы')
   for(const e of plan)for(const x of [e.left,e.right])
    ok([x.hp,x.mp,x.time,x.atk,x.spd,x.max].every(Number.isFinite),'Ошибка '+[i,j])
   ok(last.left.hp<=0||last.right.hp<=0||plan.length===60,'Прерванный бой')
   pairs++
  }
  return {frames,pairs}
 }))
 await fresh()
 for(let width of [1280,390]){
  await page.setViewportSize({width,height:860})
  await ev(()=>goHome());await click('.avatar')
  assert.equal(await page.locator('.album button').count(),36)
  await click('.album button:nth-child(4)');await click('button[onclick="demo(true)"]')
  await shot('tech14-'+width)
  await ev(()=>{goHome();openStory13(0)})
  assert.equal(await page.locator('.node13').count(),5)
  await click('.arcs14 button:last-child');assert(await page.locator('.start13').isDisabled())
  await click('.atlas13>nav button:nth-child(4)')
  assert.equal(await page.locator('.journey13 header strong').innerText().then(s=>s.toLowerCase()),'страна молнии')
  await ev(()=>{closeStory13();changeMode(1);g.floor=10;draw()})
  await click('#story button[onclick^="planTeam14"]')
  await shot('team14-'+width)
  await click('button[onclick^="applyTeam14"]')
  assert(await ev(()=>encounter14().matches.every(Boolean)&&document.documentElement.scrollWidth<=innerWidth))
  await ev(()=>{panel(9)})
  await click('.squad12 button:nth-child(3)');await shot('pet14-'+width)
  await fresh()
 }
 const results=[]
 for(const speed of [1,2,4]){
  await fresh()
  const r=await ev(speed=>{
   let seed=81;Math.random=()=>((seed=seed*16807%2147483647)-1)/2147483646
   g.fast=speed;fightStory13(0);const len=events13.length;start()
   if(turn!==len||busy)throw Error('Пропуск')
   const before=JSON.stringify(g)
   finish(true);if(before!==JSON.stringify(g))throw Error('Повторная выдача')
   return [g.gold,g.xp,g.dust,g.wins,journey13.cleared,vault.tokens,g.bag[0],$('log').innerText]
  },speed)
  results.push(JSON.stringify(r))
 }
 assert.equal(new Set(results).size,1)
 await fresh();await ev(()=>{g.fast=4;changeMode(0);auto6()})
 await page.waitForFunction(()=>!chain&&!busy,null,{timeout:55000})
 assert.deepEqual(await ev(()=>[g.wins,journey13.cleared]),[3,3])
 await page.reload({timeout:100000})
 assert.equal(await ev(()=>journey13.cleared),3)
 console.log('OK · город, герои, техники, питомцы, обе ширины, ×1/×2/×4, серия, сохранение')
}
