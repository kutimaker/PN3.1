// The private Sites gateway supplies the signed-in visitor ID. Never accept an ID from the body.
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers})
const MAX=1250000
const read=(db,id,slot)=>db.prepare('SELECT content, rev, updated FROM ashmoon_slots WHERE owner=? AND slot=?').bind(id,slot).first()
function write(db,id,slot,rev,content){
 const now=Date.now()
 return rev===0
  ? db.prepare('INSERT INTO ashmoon_slots(owner,slot,rev,updated,content) VALUES (?,?,1,?,?) ON CONFLICT(owner,slot) DO NOTHING RETURNING rev,updated').bind(id,slot,now,content).first()
  : db.prepare('UPDATE ashmoon_slots SET content=?,updated=?,rev=rev+1 WHERE owner=? AND slot=? AND rev=? RETURNING rev,updated').bind(content,now,id,slot,rev).first()
}
function safeTree(o,depth=0){
 if(depth>24)return false
 if(o&&typeof o==='object')return Object.entries(o).every(([k,v])=>!['__proto__','constructor','prototype'].includes(k)&&!/[<>"']/.test(k)&&safeTree(v,depth+1))
 if(typeof o==='number')return Number.isFinite(o)
 return typeof o!=='string'||!/[<>\u0000]/.test(o)
}
function validProgress(g){
 return g&&Number.isInteger(g.lv)&&g.lv>0&&Number.isInteger(g.hero)&&g.hero>=0&&g.hero<=109&&g.hero!==12&&g.hero!==13&&
 Array.isArray(g.bag)&&Array.isArray(g.equip)&&g.equip.length===8&&g.rpg16?.village>=0&&g.rpg16.village<5&&
 g.rpg17?.skins&&g.journey13&&g.vault&&g.hub15&&safeTree(g)
}
// The arena is shared, but its credentials and campaign slots stay private.
const arenaId='shared-league-v1'
async function scopeOf(user){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('PN3:'+user))
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
}
async function play(env,scope,data,identity){
 const rows=await env.DB.prepare("SELECT a.id,json_extract(s.content,'$.hero') hero FROM game_accounts a LEFT JOIN ashmoon_slots s ON s.owner=a.id AND s.slot='main' WHERE a.created>=? ORDER BY a.created,a.id").bind(0).all()
 const roster=await Promise.all(rows.results.map(async a=>({scope:await scopeOf(a.id),hero:a.hero,accountId:a.id})))
 for(let attempt=0;attempt<4;attempt++){
 const row=await read(env.DB,arenaId,'arena')
 const db=row?JSON.parse(row.content):{players:{},guilds:[],market:[],matches:[],season:-1}
 let changed=false
 const randomUUID=()=>crypto.randomUUID(),save=()=>{changed=true}
 // INSERT_NET_19
 try{
  db.owners??={}
  await roster27()
  const token=db.owners[scope]
  const seen=db.players[token]?.seen||0
  const week=db.league?.week
  const result=await act(token,token&&data.cmd==='join'?(db.players[token]?.auto?{...data,cmd:'name'}:{cmd:'state'}):data)
  if(!result.m&&!result.p.finish28&&data.cards29)await lineup29(result)
  const parcels=result.p.parcels?.splice(0,20)||[]
  if(parcels.length){
   result.delivery=true;save()
  }
  if(result.token)db.owners[scope]=result.token
  result.token='owner'
  if(changed||week!==db.league?.week||Date.now()-seen>=6000){
   if(parcels.length&&row){
    const statements=parcels.map(pack=>env.DB.prepare("INSERT INTO game_gifts(id,recipient,sender,payload,created) SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM ashmoon_slots WHERE owner=? AND slot='arena' AND rev=?) ON CONFLICT(id) DO NOTHING").bind(pack.id,identity,'arena',JSON.stringify(pack.gift),Date.now(),arenaId,row.rev))
    statements.push(env.DB.prepare("UPDATE ashmoon_slots SET content=?,updated=?,rev=rev+1 WHERE owner=? AND slot='arena' AND rev=? RETURNING rev").bind(JSON.stringify(db),Date.now(),arenaId,row.rev))
    if(!(await env.DB.batch(statements)).at(-1).results.length)continue
   }else if(!await write(env.DB,arenaId,'arena',row?.rev||0,JSON.stringify(db)))continue
  }
  delete result.p.parcels;return json(result)
 }catch(e){return json({error:/^[А-ЯЁ]/.test(e.message)?e.message:'Недоступное действие'},400)}
 }
 return json({error:'Арена занята. Повторите действие.'},409)
}
function named27(db,scope){const p=db.players[db.owners?.[scope]];return p&&!p.auto}
export default {
 async fetch(request,env){
  const url=new URL(request.url),path=url.pathname,method=request.method
  const visitor=request.headers.get('oai-authenticated-user-id')
  if(path==='/'&&method==='GET')return new Response(PAGE,{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Referrer-Policy':'no-referrer'}})
  if(path.startsWith('/assets/')&&env.ASSETS)return env.ASSETS.fetch(request)
  let account
  try{
   if(path==='/account')return await account25(request,env,url)
   if(ticket25(request))account=await player25(env.DB,request)
  }catch(e){return json({error:e instanceof SyntaxError?'Неверный запрос.':'Сервис аккаунтов временно недоступен.'},e instanceof SyntaxError?400:503)}
  const user=ticket25(request)?account?.id:visitor
  if(!user)return json({error:'Войдите в AshMoon.'},401)
  // A game session must never inherit the browser's platform permissions.
  const owner=account?account.id===admin25(env)?.id:!!visitor&&!!env.PN3_OWNER_EMAIL&&request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase()===env.PN3_OWNER_EMAIL
  if(path==='/mail'||path.startsWith('/manage/')){
   try{return await mail27(env.DB,user,path,method,url,request,owner)}
   catch{return json({error:'Не удалось обработать запрос. Повторите позже.'},400)}
  }
  if(path==='/owner-tools.js'&&method==='GET'){
   if(!owner)return json({error:'Только для владельца'},403)
   return new Response(ADMIN_JS,{headers:{...headers,'Content-Type':'text/javascript; charset=utf-8','Cross-Origin-Resource-Policy':'same-origin'}})
  }
  const match=/^\/progress\/(main|test)$/.exec(path)
  if(match?.[1]==='test'&&!owner)return json({error:'Тестовый профиль доступен только владельцу.'},403)
  if(!match&&path!=='/play')return json({error:'Нет маршрута'},404)
  try{
   const scope=await scopeOf(user)
   if(match&&method==='GET'){
    const row=await read(env.DB,user,match[1])
    const arena=match[1]==='main'&&await read(env.DB,arenaId,'arena')
    return json({scope,owner,login:account?.display,joined:!!(arena&&named27(JSON.parse(arena.content),scope)),rev:row?.rev||0,updated:row?.updated,game:row?JSON.parse(row.content):null})
   }
   if(method!=='POST')return json({error:'Метод недоступен'},405)
   if(request.headers.get('Origin')!==url.origin||request.headers.get('Content-Type')?.split(';')[0]!=='application/json')return json({error:'Неверный источник запроса'},403)
   const limit=match?MAX:4096
   if(Number(request.headers.get('Content-Length'))>limit)return json({error:'Файл слишком велик'},413)
   const bytes=await request.arrayBuffer()
   if(bytes.byteLength>limit)return json({error:'Файл слишком велик'},413)
   const data=JSON.parse(new TextDecoder().decode(bytes))
   if(data.scope!==scope)return json({error:'Аккаунт изменился. Обновите страницу.'},409)
   if(path==='/play')return await play(env,scope,data,user)
   if(!Number.isSafeInteger(data.rev)||data.rev<0||!validProgress(data.game))return json({error:'Не удалось проверить сохранение 1.9.'},422)
   const updated=await write(env.DB,user,match[1],data.rev,JSON.stringify(data.game))
   return updated?json(updated):json({error:'На другом устройстве уже есть новая версия.'},409)
  }catch(err){return json({error:err instanceof SyntaxError?'Неверный JSON':'Хранилище временно недоступно'},err instanceof SyntaxError?400:503)}
 }
}
