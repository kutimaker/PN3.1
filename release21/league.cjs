'use strict'
// Only server-owned arena profiles affect the league. Campaign saves never enter it.
const day=()=>Math.floor(Date.now()/86400000)
function cycle(db){
 const week=Math.floor((day()+3)/7)
 if(db.league?.week===week)return db.league
 const old=db.league,players=Object.values(db.players)
 if(old){
  const sorted=Object.entries(old.points).sort((a,b)=>b[1]-a[1])
  for(const p of players){
   const rank=sorted.findIndex(([name])=>name==='@'+p.clan)
   if(rank>=0&&old.active[p.id]){
    const bonus=[120,80,50][rank]||25;p.gold+=bonus;p.msg='Итоги войны · место '+(rank+1)+' · +'+bonus+' монет'
   }
  }
 }
 return db.league={week,points:{},active:{},hp:900,damage:{},name:['Владыка соляных бурь','Королева ледяных зеркал','Страж алого разлома'][week%3]}
}
function daily(p){
 if(p.duty?.date!==day())p.duty={date:day(),fights:0,world:0,war:0}
 return p.duty
}
function score(league,p,n){
 if(!p.clan)return
 const key='@'+p.clan
 league.points[key]=(league.points[key]||0)+n
 league.active[p.id]=true
}
function play(db,p,d,check){
 const s=cycle(db),t=daily(p)
 if(d.cmd==='world'){
  check(s.hp>0&&t.world<4,'Нет попыток или босс уже повержен')
  const hit=Math.min(s.hp,42+(p.worn===0?9:0)+t.world*3)
  t.world++;s.hp-=hit;s.damage[p.id]=(s.damage[p.id]||0)+hit
  p.gold+=4;score(s,p,4)
  p.msg='Мировой босс · урон '+hit+' · +4 монеты'
  if(!s.hp)for(const u of Object.values(db.players))if(s.damage[u.id]){
   u.gold+=55;u.items[s.week%4]++;u.msg='Босс повержен · +55 монет и реликвия'
  }
 }
 if(d.cmd==='war'){
  const other=db.guilds.find(c=>c.name===d.clan)
  check(other&&p.clan&&other.name!==p.clan&&t.war<3,'Выберите другую гильдию или дождитесь новых попыток')
  const guards=Object.values(db.players).filter(q=>q.clan===other.name)
  check(guards.length>0)
  const defender=guards[t.war%guards.length]
  check([0,1,2].includes(d.tactic))
  const defence=(defender.wins+day()+t.war)%3
  const advantage=(d.tactic-defence+3)%3
  const points=[5,10,2][advantage]+Number(p.worn>=0)
  t.war++;score(s,p,points);score(s,defender,advantage===2?6:1)
  p.msg='Налёт на '+other.name+' · защитник '+defender.name+' · '+['ничья','прорыв','отпор'][advantage]+' · +'+points+' очк.'
 }
 return {hp:s.hp,boss:[99,90,109][s.week%3],name:s.name,hit:s.damage[p.id]||0,world:4-t.world,war:3-t.war,fights:10-t.fights,
  table:db.guilds.map(c=>[c.name,s.points['@'+c.name]||0]).sort((a,b)=>b[1]-a[1])}
}
function enter(db,a,b,check){
 cycle(db)
 const x=daily(a),y=daily(b)
 check(x.fights<10&&y.fights<10,'Дневной лимит боёв исчерпан')
 x.fights++;y.fights++
}
module.exports={play,enter,win(db,p){score(cycle(db),p,8)}}
