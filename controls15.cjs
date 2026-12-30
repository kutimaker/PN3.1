module.exports=async({page,ev,shot,click,assert,fresh})=>{
 const wait=()=>page.waitForFunction(()=>waiting141)
 const next='#content .barrow .hot'
 console.log(await ev(()=>{
  for(let i=0;i<book.length;i++){
   const u=fighter(i,15),v=fighter(0,15,true)
   u.time=0;v.time=50;v.hp=v.max=100000;u.count=3
   const hold=plan13(u,v,1,-1)[0]
   const fire=plan13(hold.left,hold.right,1,-2)[0]
   if(hold.left.cast===2||!ready141(hold.left)||fire.left.cast!==2||!fire.res.includes(book[i][1])||ready141(fire.left))throw Error('Ультимейт '+i)
   if(ready141({...fire.left,count:7})||!ready141({...fire.left,count:8}))throw Error('Перезарядка')
  }
  return 'Проверены ультимейты · '+book.length
 }))
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:870});await fresh()
  await ev(()=>{g.fast=4;g.hero=38;g.gold=500;switchDesk(true)})
  assert.match(await page.locator('.quick13 button').first().innerText(),/^Потёртый/)
  await shot('forge15-'+width)
  const old=await ev(()=>{
   g.bag=Array.from({length:27},(_,i)=>item(i%8,0,i%6,0))
   g.bag.push({...item(1,0),locked:true},item(1,4),item(2,5),{...item(3,5,10),locked:false})
   draw();return JSON.stringify([g.serial,g.equip,g.bag])
  })
  await click('[onclick="preview141()"]');await shot('preview15-'+width)
  await click('#content .barrow button')
  assert.equal(await ev(()=>JSON.stringify([g.serial,g.equip,g.bag])),old)
  await click('[onclick="preview141()"]');await click('#confirm141')
  assert.deepEqual(await ev(()=>[g.bag.length,g.bag[0].r,g.bag[0].n,g.bag.filter(o=>o.locked).length,JSON.stringify(g.equip)]),[5,3,5,3,JSON.stringify(JSON.parse(old)[1])])
  await ev(()=>panel(5))
  for(const [r,icon] of [[.2,4],[.05,2],[.7,-1],[.98,-1]]){
   await ev(r=>{const random=Math.random;Math.random=()=>r;lucky();Math.random=random},r)
   if(icon>=0)assert(await ev(i=>{const el=document.createElement('div');el.innerHTML=product13(i);return $('content').querySelector('.purchase141 i').style.backgroundPosition===el.firstChild.style.backgroundPosition},icon))
   else assert.equal(await page.locator('.purchase141 .gear15').count(),1)
   if(r===.2)await shot('dust15-'+width)
   await click('#content .barrow button')
  }
  await click('[onclick="chest()"]');assert.equal(await page.locator('.purchase141 .gear15').count(),1)
  await shot('chest15-'+width)
  await click('#content .barrow button')
  for(const action of ['trade(0)','trade(1)','craft(0)','craft(1)']){
   await click('[onclick="'+action+'"]')
   assert.equal(await page.locator('#notice .product13').count(),1)
  }
  await ev(()=>{changeMode(0);g.fast=1;g.lv=90;draw()})
  await click('#fight');await ev(()=>{if(busy)start()})
  assert.equal(await ev(()=>journey13.room),1)
  await click(next);assert(await ev(()=>busy&&journey13.room===1&&!$('modal').open))
  await ev(()=>{if(busy)start()});assert.deepEqual(await ev(()=>[journey13.room,g.wins]),[2,2])
  await ev(()=>{fightStory13(0);start()})
  assert.equal(await ev(()=>journey13.room),1)
  await ev(()=>{spar(1);g.fast=4;g.lv=15;draw()})
  await click('#auto141');await click('#fight');await wait()
  await ev(()=>{a.max=a.hp=b.max=b.hp=30000;hud()})
  await shot('manual15-'+width)
  const id=await ev(()=>a.skills[0])
  await click('[data-skill="'+id+'"]')
  assert.equal(await ev(()=>events13.find(e=>e.first).left.fx),id)
  for(let n=1;n<=2;n++){await wait();await click('#hit141')}
  await wait();assert(await page.locator('#ult141').isEnabled())
  await shot('ult15-'+width)
  await click('#ult141');assert(await ev(()=>events13.some(e=>e.first&&e.left.cast===2&&e.res.includes(book[g.hero][1]))))
  await wait();assert(await page.locator('#ult141').isDisabled())
  await click('#auto141');assert(await ev(()=>!waiting141&&busy&&!manual141()))
  await click('#fight');assert(await ev(()=>!busy&&g.wins===3))
  await ev(()=>{spar(2);start();toggle141()})
  await wait();await click('#fight')
  assert(await ev(()=>!busy&&!waiting141&&manual141()))
  await page.reload({timeout:120000})
  assert(await ev(()=>manual141()&&g.bag.length===11&&document.documentElement.scrollWidth<=innerWidth))
  console.log(width,'OK · выбор, ультимейт, авто, пропуск, продолжение, покупки, синтез и сохранение')
 }
}
