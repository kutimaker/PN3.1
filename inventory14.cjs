module.exports=async({page,ev,shot,click,assert,fresh})=>{
 page.on('dialog',d=>d.accept())
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:870})
  await ev(()=>switchDesk(false));await click('button[onclick="catalog14()"]')
  assert.equal(await page.locator('.set14 button').count(),72)
  await click('.set14:nth-last-child(3) button:nth-child(5)');await shot('catalog14-'+width)
  assert(await ev(()=>new Set([...document.querySelectorAll('.set14 svg')].map(x=>x.outerHTML)).size===72))
  await ev(()=>$('modal').close())
  await page.selectOption('.tools14 select:first-child','1')
  assert.equal(await page.locator('.pack button.tile').count(),4)
  await page.selectOption('.tools14 select:first-child','-1')
  await click('.pack button.tile');await click('.info button[onclick="toggleLock14()"]')
  assert(await page.locator('[onclick="dispose14(true)"]').isDisabled())
  await click('.info button[onclick="toggleLock14()"]')
  await click('.info button[onclick="put()"]')
  await click('.tools14 .hot')
  await ev(()=>switchDesk(true))
  await click('.quick13 button');assert.equal(await page.locator('.mix button[onclick]').count(),3)
  await click('button[onclick="fuse()"]')
  await ev(()=>{goHome();openStory13(0)})
  await click('.start13');await click('#fight');await page.waitForTimeout(550);await shot('loot14-'+width)
  assert(await ev(()=>!!document.querySelector('.found14')))
  await click('.found14')
  assert(await ev(()=>desk&&document.documentElement.scrollWidth===innerWidth))
  await fresh()
 }
 const result=await ev(()=>{
  const check=(ok,txt)=>{if(!ok)throw Error(txt)}
  const base=g.equip.slice()
  g.equip=Array(8).fill(null)
  const unarmed=stats14(fighter(0,16))
  g.lv=16;g.equip=types.map((_,i)=>item(i,5,10,i))
  const armed=stats14(fighter(0,16))
  check(armed.length===13&&armed.every((v,i)=>v>unarmed[i]),'Не все характеристики изменились '+[armed,unarmed])
  g.equip=base
  for(let i=0;i<6;i++){
   const x=item(0,i);g.bag.unshift(x);sel=x.id
   g.lv=levels14[i]-1
   put();check(g.equip[0]!==x,'Уровень')
   g.lv++;put();check(g.equip[0]===x,'Надевание')
   put();check(g.equip[0]===null,'Снятие')
   x.locked=true
   const gold=g.gold,dust=g.dust
   dispose14(true);dispose14(false)
   check(g.bag.includes(x)&&gold===g.gold&&dust===g.dust,'Защита')
   forge=true;g.bag.unshift(...[1,2,3].map(t=>({...item(t,i),locked:false})))
   quick13(i);check(!mix.includes(x.id)&&mix.length===3,'Подбор')
   const ids=mix.slice(),old=g.bag.length;fuse()
   check(g.bag.length===old-2&&g.bag[0].r===Math.min(5,i+1)&&!ids.some(getItem),'Синтез')
   forge=false;sel=x.id;toggleLock14();dispose14(true)
   check(!g.bag.includes(x)&&g.gold===gold+sale14(x),'Продажа')
  }
  for(let i=0;i<125;i++){
   const e=encounter14(0,i)
   check((drop14(e,0)===5)===(e.level>=16&&(e.elite||e.boss)),'Таблица добычи')
  }
  return {armed,unarmed}
 })
 console.log(result)
 await fresh()
 await ev(()=>{
  delete g.gear14
  for(const o of [...g.bag,...g.equip]){delete o.skin;delete o.locked}
  g.equip[1].r=4;g.lv=3;g.floor=48
  g.journey13={cleared:25,silk:18,room:24,migrated:true,summit:false}
  persist()
 })
 for(let i=0;i<2;i++){
  await page.reload({timeout:90000})
  assert.deepEqual(await ev(()=>[journey13.cleared,journey13.regions14,g.equip[1].r,g.equip[1].locked,available14(g.equip[1]),g.floor,journey13.silk,open14(105),open14(106)]),[25,[5,5,5,5,5],5,true,true,48,18,true,false])
 }
 await ev(()=>{openStory13(105)})
 await shot('legacy14')
 console.log('OK · 72 SVG, 13 характеристик, 6 грейдов, миграция и защита')
}
