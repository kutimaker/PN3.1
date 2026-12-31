process.env.PN3_TEST='1'
const server=require('./server19.cjs'),assert=require('node:assert/strict')
server.listen(0,'127.0.0.1',async()=>{
 const call=async(token,cmd='state',args={},fail=false)=>{
  const r=await fetch('http://127.0.0.1:'+server.address().port+'/play',{method:'POST',headers:{'Content-Type':'application/json','x-pn3':token},body:JSON.stringify({cmd,...args})})
  const obj=await r.json()
  assert.equal(r.status,fail?400:200,cmd+' '+obj.error)
  return obj
 }
 try{
  await call('','join',{name:'Test',hero:110},true)
  const a=await call('','join',{name:'Ветер',hero:0}),b=await call('','join',{name:'Пламя',hero:109})
  const x=a.token,y=b.token
  for(const t of [x,y])await call(t,'clan',{name:'Заря'})
  await call(x,'raid');await call(y,'raid');assert.equal((await call(x)).c.hp,250)
  await call(x,'raid',{},true)
  const lot=(await call(y,'sell',{k:1,price:15})).market[0]
  assert.equal((await call(x,'buy',{id:lot.id})).p.items[1],2)
  await call(x,'buy',{id:lot.id},true)
  assert.equal((await call(y)).p.gold,65)
  await call(x,'invite',{id:b.p.id})
  let {m}=await call(y,'accept')
  await call(y,'turn',{id:m.id,step:0,k:0},true)
  while(m){
   const t=m.turn===a.p.id?x:y,step=m.log.length
   m=(await call(t,'turn',{k:step===6?3:0,id:m.id,step})).m
  }
  assert.equal((await call(x)).p.score,1020);assert.equal((await call(y)).p.score,988)
  console.log('OK · 2 клиента, общий рейд, торговля, вызов, ходы, рейтинг')
 }finally{server.close()}
})
