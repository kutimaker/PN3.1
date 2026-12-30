module.exports=async({ev,page,shot,assert})=>{
 const r=await ev(()=>{
  let seed=137;Math.random=()=>((seed=seed*16807%2147483647)-1)/2147483646
  const ok=(v,m)=>{if(!v)throw Error(m)}
  let streak=0,losses=0,won=0,drops=0,elites=0,bosses=0,attempts=0,forecasts=0,swaps=0,firstLoss=[]
  const levels=[],floorData=[]
  fightStory13(1);ok(!busy,'закрытая комната')
  function improve(){
   autoGear14()
   for(;;){
    const target=g.mode===0?Math.min(41,3+Math.floor(journey13.cleared/2)):60
    const o=g.equip.filter(x=>x.n<10&&price(x)<=g.gold).sort((a,b)=>price(a)-price(b))[0]
    if(!o||preparation().total>=target)break
    sel=o.id;sharpen()
   }
   while(g.rank<maskState().limit){
    if(g.gem>=maskState().cost)craft(1)
    else if(g.dust>=3)craft(0)
    else break
   }
   $('modal').close()
  }
  function run(){
   const mode=g.mode,n=journey13.room,f=g.floor,e=encounter14()
   const desc=mode?'Этаж '+f:'Комната '+(n+1)
   if(e.boss||e.elite){
    planTeam14(mode,n,f)
    if(!e.matches.every(Boolean)||streak)swaps++
    if(streak){
     const options=$('lead14')
     options.selectedIndex=(options.selectedIndex+1)%options.options.length
     const animals=$('partner14')
     animals.selectedIndex=(animals.selectedIndex+1)%animals.options.length
    }
    applyTeam14(mode,n,f,false)
    ok(encounter14().matches.every(Boolean),'Состав '+desc)
   }
   const count=g.bag.length,wins=g.wins,prizes=[...vault.tokens,journey13.silk]
   if(!mode)fightStory13(n);else start()
   ok(busy,'Заблокировано '+desc+' '+preparation().total+' / '+requiredPrep())
   ok(+$('scene').dataset.art===(mode?5+Math.floor((f-1)/10):Math.floor(n/25)),'Арена '+desc)
   const steps=events13.filter(e=>e.first).map(e=>e.left.fx)
   const values=[...document.querySelectorAll('.strip13 b')].map(v=>v.textContent)
   g.skills.forEach((id,k)=>{const eta=steps.indexOf(id)+1;ok(values[k]===(eta?String(eta):'—'),'Счётчик '+desc);forecasts++})
   start();attempts++
   ok(!busy&&$('modal').open,'Завершение')
   const saved=JSON.stringify(g)
   finish(true);ok(saved===JSON.stringify(g),'Двойная награда')
   if(g.wins>wins){
    streak=0;won++;ok(g.bag.length===count+1&&!!document.querySelector('.found14'),'Вещь '+desc)
    if(g.bag[0].r===5){ok(e.legend,'Ранняя легендарная');drops++}
    if(e.elite)elites++;if(e.boss)bosses++
    if(mode){ok(g.floor===Math.min(101,f+1),'Этаж');if(e.boss)floorData.push([f,g.lv,g.rank,preparation().total])}
    else{
     const expected=loot13(n)
     ok(vault.tokens[0]-prizes[0]===expected[0]&&vault.tokens[1]-prizes[1]===expected[1]&&journey13.silk-prizes[3]===expected[2],'Материалы')
     ok(journey13.cleared===n+1,'Открытие '+desc)
     if(n%25===24)levels.push([n+1,g.lv,preparation().total,losses])
    }
   }else{
    streak++;losses++;if(firstLoss.length<10)firstLoss.push(desc)
    ok(g.bag.length===count&&g.floor===f&&journey13.room===n,'Поражение '+desc)
   }
   $('modal').close();improve()
  }
  improve()
  while(journey13.cleared<125&&attempts<210)run()
  ok(journey13.cleared===125,'Остановка '+journey13.room+' '+firstLoss.join(','))
  fightStory13(0);start();ok(journey13.cleared===125&&g.wins===won+1,'Повтор')
  $('modal').close();changeMode(1)
  while(!journey13.summit&&attempts<380)run()
  ok(journey13.summit,'Дворец '+g.floor+' '+firstLoss.join(','))
  return {won,losses,firstLoss,drops,bosses,elites,swaps,levels,floorData,forecasts}
 })
 console.log(r)
 assert.equal(r.won,226)
 await shot('summit14')
 await page.reload({timeout:120000})
 assert.deepEqual(await ev(()=>[journey13.cleared,g.floor,journey13.summit]),[125,101,true])
 await ev(()=>openStory13(124));await shot('final14')
}
