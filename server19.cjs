// The online economy, matches and raid progress are server-owned.
// No client inventory, currency, damage values or XP are accepted.
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),{randomUUID}=require('node:crypto')
const game=path.join(__dirname,'builds/AshMoon-1.9.html')
const file=path.join(__dirname,process.env.PN3_TEST?'.tmp13':'.pn3-data',process.env.PN3_TEST?'online-test16-'+randomUUID()+'.json':'online16.json')
fs.mkdirSync(path.dirname(file),{recursive:true})
const db=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{players:{},guilds:[],market:[],matches:[],season:-1}
const league21=require('./release21/league.cjs')
const players=()=>Object.values(db.players)
const redirect181=i=>i===12||i===13?0:[3,11,0,1,7][i-62]??i
if(!db.roster19){
for(const p of players())p.hero=redirect181(p.hero)
for(const m of db.matches)if(m.heroes)m.heroes=m.heroes.map(redirect181)
db.roster19=true
}
const user=id=>players().find(p=>p.id===id)
const save=()=>{fs.writeFileSync(file+'.tmp',JSON.stringify(db));fs.renameSync(file+'.tmp',file)}
const goods=['Опал','Метеорит','Янтарь','Оникс']
const check=(ok,msg='Действие недоступно')=>{if(!ok)throw Error(msg)}
const valid=s=>typeof s==='string'&&/^[а-яА-ЯёЁa-zA-Z0-9 _-]{2,18}$/u.test(s)&&s===s.trim()
function resetSeason(){
 const n=Math.floor((Date.now()/86400000+3)/28)
 if(n===db.season)return
 db.season=n;db.matches=[]
 for(const p of players()){p.score=1000;p.match=null}
}
function resolve(m,loser){
 const winner=user(m.ids.find(id=>id!==loser)),lost=user(loser)
 if(typeof league21!=='undefined')league21.win(db,winner)
 winner.score+=20;lost.score=Math.max(0,lost.score-12);winner.gold+=12;winner.wins++
 winner.items[winner.wins%4]++
 winner.msg='Победа · +20 рейтинга, +12 монет и реликвия';lost.msg='Поражение · −12 рейтинга'
 lost.match=winner.match=null;db.matches=db.matches.filter(x=>x!==m)
}
function act(token,d){
 const lastSeason=db.season
 resetSeason()
 let p=Object.hasOwn(db.players,token)?db.players[token]:null
 const cmd=d.cmd
 if(cmd==='join'){
  check(!p&&valid(d.name)&&!players().some(v=>v.name.toLowerCase()===d.name.toLowerCase()),'Имя занято или недопустимо')
  check(Number.isInteger(d.hero)&&d.hero>=0&&d.hero<=109&&d.hero!==12&&d.hero!==13)
  token=randomUUID()
  p=db.players[token]={id:randomUUID(),name:d.name,hero:d.hero,gold:50,score:1000,wins:0,items:[1,1,0,0],worn:-1,clan:null,match:null}
 }
 check(p,'Войдите в сеть')
 p.seen=Date.now()
 let m=db.matches.find(x=>x.id===p.match)
 if(m&&Date.now()>m.deadline){resolve(m,m.turn);m=null}
 const c=db.guilds.find(x=>x.name===p.clan)
 const league=typeof league21==='undefined'?null:league21.play(db,p,d,check)
 if(cmd==='clan'){
  check(!c&&valid(d.name),'Введите название от 2 до 18 букв')
  if(!db.guilds.some(x=>x.name===d.name))db.guilds.push({name:d.name,hp:300,level:1,hits:{}})
  p.clan=d.name
 }
 if(cmd==='raid'){
  check(c&&Date.now()-(p.hit||0)>5000,'Атака доступна раз в пять секунд')
  p.hit=Date.now();c.hp-=25+(p.worn===0?8:0);c.hits[p.id]=(c.hits[p.id]||0)+1
  if(c.hp<=0){
   for(const id of Object.keys(c.hits)){const u=user(id);u.gold+=30;u.items[c.level%4]++;u.msg='Рейд завершён · +30 монет и реликвия'}
   c.level++;c.hp=250+50*c.level;c.hits={}
  }
 }
 if(cmd==='wear'){
  check(!m&&Number.isInteger(d.k)&&p.items[d.k]>0)
  p.worn=p.worn===d.k?-1:d.k
 }
 if(cmd==='sell'){
  check(Number.isInteger(d.k)&&p.items[d.k]>0&&d.k!==p.worn&&Number.isInteger(d.price)&&d.price>0&&d.price<=999)
  p.items[d.k]--;db.market.push({id:randomUUID(),owner:p.id,name:p.name,k:d.k,price:d.price})
 }
 if(cmd==='buy'){
  const l=db.market.find(x=>x.id===d.id)
  check(l,'Лот уже снят')
  if(l.owner!==p.id){check(p.gold>=l.price,'Недостаточно монет');p.gold-=l.price;user(l.owner).gold+=l.price}
  p.items[l.k]++;db.market=db.market.filter(x=>x!==l)
 }
 if(cmd==='invite'){
  const q=user(d.id)
  check(q&&q!==p&&!p.match&&!q.match&&q.seen>Date.now()-18000)
  q.invite={id:p.id,name:p.name,until:Date.now()+45000};p.msg='Вызов отправлен'
 }
 if(cmd==='accept'){
  const q=user(p.invite?.id)
  check(q&&p.invite.until>Date.now()&&!m&&!q.match)
  if(typeof league21!=='undefined')league21.enter(db,p,q,check)
  p.invite=null;m={id:randomUUID(),ids:[q.id,p.id],names:[q.name,p.name],heroes:[q.hero,p.hero],turn:q.id,hp:[120,120],mana:[0,0],block:[0,0],deadline:Date.now()+60000,log:[]}
  db.matches.push(m);p.match=q.match=m.id
 }
 if(cmd==='surrender'){check(m);resolve(m,p.id);m=null}
 if(cmd==='turn'){
  check(m&&m.id===d.id&&m.turn===p.id&&m.log.length===d.step&&[0,1,2,3].includes(d.k))
  const a=m.ids.indexOf(p.id),b=1-a,q=user(m.ids[b])
  check(d.k!==3||m.mana[a]>=3,'Недостаточно заряда')
  const damage=Math.max(0,[20,12,25+p.hero%5,46][d.k]+(p.worn===0?3:0)-m.block[b]-(q.worn===1?2:0))
  m.block[b]=0;m.block[a]=d.k===1?18:0
  m.hp[b]-=damage;m.hp[a]=Math.min(120,m.hp[a]+(p.worn===2?2:0));m.mana[a]=d.k===3?0:m.mana[a]+(d.k===0||d.k===1?1:0)+(p.worn===3&&d.k===1?1:0)
  m.turn=q.id;m.deadline=Date.now()+60000;m.log.push(p.name+' · −'+damage)
  if(m.hp[b]<=0||m.log.length>=80){resolve(m,m.hp[b]<=m.hp[a]?q.id:p.id);m=null}
 }
 if(cmd!=='state'||lastSeason!==db.season||m===null)save()
 return {token:cmd==='join'?token:undefined,league,p,m,c:db.guilds.find(x=>x.name===p.clan),guilds:db.guilds.map(x=>x.name),season:db.season,market:db.market,players:players().sort((a,b)=>b.score-a.score).map(({id,name,hero,score,clan,seen,match})=>({id,name,hero,score,clan,online:seen>Date.now()-18000,free:!match}))}
}
const server=http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff')
 if(req.method==='GET'&&req.url==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');fs.createReadStream(game).pipe(res);return}
 if(req.method!=='POST'||req.url!=='/play'||req.headers['content-type']!=='application/json'){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type','application/json')
 try{
  let body='';for await(const chunk of req){body+=chunk;check(body.length<4096)}
  const data=JSON.parse(body)
  if(req.account21){
   const profile=req.account21
   db.accounts??={}
   let token=db.accounts[profile.id]
   if(!token){
    const name=players().some(x=>x.name.toLowerCase()===profile.label.toLowerCase())?'Игрок '+profile.id.slice(0,8):profile.label
    token=act(null,{cmd:'join',name,hero:profile.hero}).token
    db.accounts[profile.id]=token;save()
   }
   const answer=act(token,data.cmd==='join'?{cmd:'state'}:data)
   delete answer.token;res.end(JSON.stringify(answer))
  }else{
   if(req.origin21)check(data.cmd!=='join'&&Object.hasOwn(db.players,req.headers['x-pn3']),'Войдите в аккаунт')
   check(!Object.values(db.accounts||{}).includes(req.headers['x-pn3']))
   res.end(JSON.stringify(act(req.headers['x-pn3'],data)))
  }
 }catch(e){res.statusCode=400;res.end(JSON.stringify({error:/^[А-ЯЁ]/.test(e.message)?e.message:'Некорректный запрос'}))}
})
if(require.main===module)server.listen(Number(process.env.PORT||3160),process.env.HOST||'127.0.0.1',()=>console.log('AshMoon ·',server.address()))
module.exports=server
