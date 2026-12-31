const online27=65000
const int27=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b
function gift27(d){
 if(!d||!int27(d.n,1,d.kind==='resource'?99999:10))return false
 if(d.kind==='resource')return int27(d.i,0,16)&&(d.i!==13||d.n<=100)
 if(d.kind==='gear')return int27(d.i,0,13)&&int27(d.slot,0,8)&&int27(d.grade,0,5)&&int27(d.plus,0,10)
 if(d.kind==='skin')return int27(d.i,0,109)&&![12,13].includes(d.i)
 if(d.kind==='pet')return int27(d.i,3,44)
 return false
}
function deliver27(g,d){
 const w=g.rpg17,h=g.hub15,s=g.rpg16
 const level=n=>{if(n>0){g.lv+=n;w.energy=Math.max(120,w.energy);w.refill=Date.now()}}
 if(d.kind==='resource'){
  const add=[n=>g.gold+=n,n=>g.dust+=n,n=>g.gem+=n,n=>s.coins+=n,n=>s.feathers+=n,n=>g.dojo.insight+=n,
   n=>g.journey13.silk+=n,n=>g.vault.tokens[1]+=n,n=>g.vault.tokens[2]+=n,n=>g.vault.tokens[0]+=n,
   n=>h.marks+=n,n=>h.tokens+=n,n=>h.points+=n,level,n=>w.energy+=n,n=>w.medals+=n,
   n=>{g.master22??={ranks:[0,0,0],wins:0,marks:0,losses:0};g.master22.marks+=n}]
  add[d.i](d.n)
 }else if(d.kind==='skin')w.skins[d.i]=(w.skins[d.i]||0)+d.n
 else if(d.kind==='pet'){
  w.pets[d.i]=(w.pets[d.i]||0)+d.n
  g.vault.tokens[1]+=2*Math.min(d.n,w.pets[d.i]-1)
  if(g.pet<0)g.pet=d.i
 }else if(d.kind==='gear'){
  for(let j=0;j<d.n;j++)for(let t=0;t<8;t++)if(d.slot===8||t===d.slot){
   const o={id:++g.serial,t,r:d.grade,n:d.plus,skin:d.i,locked:d.grade>=4}
   if(t===0&&d.grade===5&&d.i===10)o.star17=true
   g.bag.unshift(o)
  }
 }else if(d.kind==='win'){s.coins+=1+(d.stars||0);h.points+=d.n}
 else if(d.kind==='day'){
  const k=d.n;g.xp+=k*20;level(Math.floor(g.xp/100));g.xp%=100
  g.gold+=75*k;h.points+=k*2;w.medals+=k
 }else throw Error('gift')
}
async function directory27(db,url){
 const q=(url.searchParams.get('q')||'').trim().toLowerCase().slice(0,18)
 const offset=Math.max(0,parseInt(url.searchParams.get('offset'),10)||0)
 const cutoff=Date.now()-online27
 const rows=await db.prepare(`SELECT a.id,a.display,a.created,coalesce(p.seen,0) seen,
  json_extract(s.content,'$.lv') lv,json_extract(s.content,'$.hero') hero,
  (SELECT COUNT(*) FROM game_gifts g WHERE g.recipient=a.id AND g.claimed IS NULL) pending
  FROM game_accounts a LEFT JOIN game_presence p ON p.player=a.id
  LEFT JOIN ashmoon_slots s ON s.owner=a.id AND s.slot='main'
  WHERE instr(a.login,?)>0 AND (?=0 OR p.seen>?)
  ORDER BY p.seen>? DESC,a.created DESC,a.id LIMIT 30 OFFSET ?`).bind(q,Number(url.searchParams.get('online')==='1'),cutoff,cutoff,offset).all()
 const counts=await query25(db,'SELECT count(*) total,count(CASE WHEN p.seen>? THEN 1 END) online FROM game_accounts a LEFT JOIN game_presence p ON p.player=a.id',cutoff)
 const snapshot=await read(db,arenaId,'arena')
 const arena=snapshot?JSON.parse(snapshot.content):{}
 const places=new Map((arena.order||[]).map((id,i)=>[id,i+1]))
 const players=await Promise.all(rows.results.map(async p=>{
  const player=arena.players?.[arena.owners?.[await scopeOf(p.id)]]
  return {...p,online:p.seen>cutoff,alias:player?.name,rank:places.get(player?.id)}
 }))
 return json({...counts,players})
}
async function mail27(db,user,path,method,url,request,owner){
 if(path.startsWith('/manage/')&&!owner)return json({error:'Только для владельца'},403)
 if(method==='GET'&&path==='/manage/players')return directory27(db,url)
 if(method==='GET'&&path==='/mail'){
  await query25(db,'INSERT INTO game_presence(player,seen) VALUES(?,?) ON CONFLICT(player) DO UPDATE SET seen=excluded.seen RETURNING seen',user,Date.now())
  const rows=await db.prepare('SELECT id,payload,created FROM game_gifts WHERE recipient=? AND claimed IS NULL ORDER BY created,id LIMIT 30').bind(user).all()
  return json({mail:rows.results.map(r=>({id:r.id,gift:JSON.parse(r.payload),created:r.created}))})
 }
 if(method!=='POST'||request.headers.get('Origin')!==url.origin||request.headers.get('Content-Type')?.split(';')[0]!=='application/json')return json({error:'Недопустимый запрос'},403)
 const raw=await request.text()
 if(raw.length>2048)return json({error:'Слишком много данных'},413)
 const {target,id,gift,rev}=JSON.parse(raw)
 if(!(path==='/mail'&&id==='all')&&!/^[a-f0-9-]{36}$/.test(id))return json({error:'Проверьте номер выдачи'},400)
 if(path==='/manage/gift'){
  if(typeof target!=='string'||!gift27(gift))return json({error:'Проверьте параметры награды'},400)
  const payload=JSON.stringify(gift)
  const added=await query25(db,'INSERT INTO game_gifts(id,recipient,sender,payload,created) SELECT ?,id,?,?,? FROM game_accounts WHERE id=? ON CONFLICT(id) DO NOTHING RETURNING id',id,user,payload,Date.now(),target)
  if(!added&&!await query25(db,'SELECT id FROM game_gifts WHERE id=? AND recipient=? AND payload=? AND sender=?',id,target,payload,user))return json({error:'Получатель не найден или номер уже занят'},409)
  return json({sent:true})
 }
 if(path!=='/mail')return json({error:'Нет маршрута'},404)
 const row=await read(db,user,'main')
 if(!row||row.rev!==rev)return json({error:'Сохранение изменилось. Обновите игру.'},409)
 const entries=(await db.prepare("SELECT id,payload FROM game_gifts WHERE (id=? OR ?='all') AND recipient=? AND claimed IS NULL ORDER BY created,id").bind(id,id,user).all()).results
 if(!entries.length)return json({error:'Награда уже получена или недоступна.'},409)
 const game=JSON.parse(row.content)
 for(const entry of entries)deliver27(game,JSON.parse(entry.payload))
 const body=JSON.stringify(game)
 if(!validProgress(game)||encode25(body).length>MAX)return json({error:'Не хватает места. Освободите сумку.'},422)
 // One transactional batch. Only the exact save revision and a fresh receipt can win.
 const receipt=crypto.randomUUID()
 const [,saved]=await db.batch([
  db.prepare("UPDATE game_gifts SET claimed=? WHERE recipient=? AND id IN (SELECT value FROM json_each(?)) AND claimed IS NULL AND EXISTS (SELECT 1 FROM ashmoon_slots WHERE owner=? AND slot='main' AND rev=?)").bind(receipt,user,JSON.stringify(entries.map(x=>x.id)),user,rev),
  db.prepare("UPDATE ashmoon_slots SET content=?,updated=?,rev=rev+1 WHERE owner=? AND slot='main' AND rev=? AND (SELECT COUNT(*) FROM game_gifts WHERE claimed=?)=? RETURNING rev").bind(body,Date.now(),user,rev,receipt,entries.length)
 ])
 return saved.results.length?json({ok:true}):json({error:'Сохранение изменилось. Обновите игру.'},409)
}
