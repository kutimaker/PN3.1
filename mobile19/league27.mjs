// Shared arena: server-owned identities, fixed positions between wins, no account logins in public rows.
const day27=Math.floor(Date.now()/86400000)
const bonus27=(p,gift)=>{
 if(!p.npc)(p.parcels??=[]).push({id:randomUUID(),gift})
}
const rank27=p=>db.order.indexOf(p.id)+1
const settleDay27=()=>{
 if(db.rankDay===day27)return
 for(const p of players()){
  if(p.npc||!p.duty?.fights||p.duty.date!==db.rankDay)continue
  const place=rank27(p)
  if(place)bonus27(p,{kind:'day',place,n:place===1?6:place<=3?5:place<=10?4:place<=25?3:place<=50?2:1})
 }
 db.rankDay=day27;save()
}
async function roster27(){
 db.order??=[]
 db.profiles28??={}
 if(!db.profiles28[scope]){db.profiles28[scope]=identity;save()}
 settleDay27()
 const renew=db.season!==Math.floor((Date.now()/86400000+3)/28)
 resetSeason()
 if(renew){db.order=[];for(const p of players())delete p.podium29}
 for(let i=0;i<99;i++){
  const id='npc-'+i
  if(db.players[id])continue
  const n=(i*29+3)%108,hero=n>=12?n+2:n
  db.players[id]={id,npc:true,name:'Страж '+(i+1),hero,score:875+11*i,worn:i%5-1,wins:0,items:[0,0,0,0],gold:0,clan:null,match:null}
  save()
 }
 if(!db.owners[scope]&&!roster.some(a=>a.scope===scope)&&data.cmd==='state')roster.push({scope,hero:0})
 const names=new Set(players().map(p=>p.name.toLowerCase()))
 let nextName=1
 for(const a of roster){
  const token=db.owners[a.scope]
  if(token&&db.players[token]){
   const current=db.players[token]
   if(a.hero!=null&&current.hero!==a.hero){current.hero=a.hero;save()}
   continue
  }
  while(names.has('путник '+nextName))nextName++
  const alias='Путник '+nextName++
  names.add(alias.toLowerCase())
  const key=randomUUID()
  db.owners[a.scope]=key
  db.players[key]={id:randomUUID(),name:alias,auto:true,hero:a.hero??0,gold:50,score:1000,wins:0,items:[1,1,0,0],worn:-1,clan:null,match:null}
  save()
 }
 const known=new Set(db.order)
 const missing=players().filter(x=>!known.has(x.id)).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id))
 if(missing.length){db.order.push(...missing.map(p=>p.id));save()}
 for(const m of [...db.matches])if(m.deadline<Date.now()){m.why='Время истекло';resolve(m,m.solo?m.ids[0]:m.turn);save()}
}
function swap27(w,l){
 const a=rank27(w),b=rank27(l)
 if(a>b&&b>0){db.order[a-1]=l.id;db.order[b-1]=w.id}
 return a
}
function standings27(){
 const map=new Map(players().map(p=>[p.id,p]))
 return db.order.map((id,i)=>{
  const p=map.get(id)
  return {id,name:p.name,hero:p.hero,rank:i+1,score:p.score,clan:p.clan,online:!p.npc&&p.seen>Date.now()-18000,free:!p.match,npc:!!p.npc}
 })
}
function solo27(p,q,d,rank){
 check(q&&p!==q&&!p.match&&!q.match&&!(q.seen>Date.now()-18000)&&rank===rank27(q),'Место изменилось или соперник занят. Обновите таблицу.')
 check(d.fights<10,'Дневной лимит боёв исчерпан')
 d.fights++
 const m={id:randomUUID(),solo:true,ids:[p.id,q.id],names:[p.name,q.name],heroes:[p.hero,q.hero],turn:p.id,hp:[120,120],mana:[0,0],block:[0,0],deadline:Date.now()+60000,log:[]}
 db.matches.push(m);p.match=m.id
 return m
}
async function profile29(p){
  if(p.npc)return null
  const source=roster.find(a=>db.players[db.owners[a.scope]]?.id===p.id)
  const profile=source?.scope||Object.keys(db.owners).find(k=>db.players[db.owners[k]]?.id===p.id)
  const key=source?.accountId||db.profiles28[profile]
  const row=key&&await read(env.DB,key,'main')
  return row?JSON.parse(row.content):null
}
async function lineup29(result){
 const {p,rank}=result
 const pool=result.players.filter(u=>u.id!==p.id&&u.free)
 const seed=Number.isSafeInteger(data.refresh29)?Math.max(0,data.refresh29):0
 const chosen=[],profile=await profile29(p)
 // Prefer a nearby challenger, a larger jump and an actual player.
 function pick(options){
  const v=options.filter(u=>!chosen.includes(u))
  if(v.length)chosen.push(v[seed%v.length])
 }
 const higher=pool.filter(u=>u.rank<rank).reverse()
 pick(higher.slice(0,5))
 pick(higher.slice(5,20))
 pick(pool.filter(u=>!u.npc).sort((a,b)=>Number(b.online)-Number(a.online)||Math.abs(a.rank-rank)-Math.abs(b.rank-rank)))
 const nearby=pool.sort((a,b)=>Math.abs(a.rank-rank)-Math.abs(b.rank-rank))
 for(let k=chosen.length;k<3;k++)pick(nearby)
 result.cards29=await Promise.all(chosen.map(async u=>{
  const q=user(u.id),x=engine28.snapshot(q,await profile29(q),profile?.lv||1)
  return {...u,hero:x.i,level:x.l,hp:x.max,pet:x.pet,plus:x.plus28}
 }))
}
async function prepare28(m){
 const members=m.ids.map(user)
 const builds=await Promise.all(members.map(profile29))
 m.units=members.map((p,i)=>engine28.snapshot(p,builds[i],builds[0]?.lv||1))
 m.heroes=m.units.map(x=>x.i);m.frames=[];m.turn=m.ids[m.units[0].time<=m.units[1].time?0:1]
 m.deadline=Date.now()+90000
 for(const p of members)if(p.match===m.id)delete p.finish28
 delete m.block;delete m.mana;delete m.hp
}
function resolve(m,loser){
 const winner=user(m.ids.find(id=>id!==loser)),lost=user(loser)
 const activeWin=!m.solo||winner.id===m.ids[0]
 const prior=activeWin?swap27(winner,lost):rank27(winner)
 if(activeWin){
  league21.win(db,winner)
  winner.score+=20;winner.gold+=12;winner.wins++;winner.items[winner.wins%4]++
  winner.msg='Победа · '+(prior!==rank27(winner)?'место №'+prior+' → №'+rank27(winner):'место №'+prior)+' · +12 монет и реликвия. Монета призыва в почте.'
  const place=rank27(winner),tier=place===1?5:place<=3?4:place<=10?3:place<=25?2:place<=50?1:0
  const stars=Math.max(0,tier-(winner.podium29||0))
  if(stars){
   winner.podium29=tier
   winner.msg+=' Новый рубеж сезона · +'+stars+' ✧.'
  }
  bonus27(winner,{kind:'win',n:prior>place?3:1,stars})
 }
 if(!m.solo||lost.id===m.ids[0]||prior!==rank27(winner)){
  lost.score=Math.max(0,lost.score-12);lost.msg='Поражение · место №'+rank27(lost)
 }
 for(const p of [winner,lost])if(p.match===m.id){
  p.match=null
  if(m.units)p.finish28={id:m.id,win:p===winner,why:m.why||'',ranks:m.ids.map(id=>rank27(user(id))),ids:m.ids,names:m.names,units:m.units,frames:m.frames,log:m.log.slice(-6),message:p.msg}
 }
 db.matches=db.matches.filter(x=>x!==m)
}
