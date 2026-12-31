// A separate, server-configured identity owns the game console. No public role field.
function admin25(env){
 if(!env.PN3_ADMIN_ACCOUNT)return null
 try{
  const a=JSON.parse(env.PN3_ADMIN_ACCOUNT)
  if(/^admin:[a-f0-9-]{36}$/.test(a.id)&&/^[a-z0-9_.-]{3,18}$/.test(a.login)&&/^[a-f0-9]{32}$/.test(a.salt)&&/^[a-f0-9]{64}$/.test(a.verifier))return a
 }catch{}
 return null
}
const encode25=s=>new TextEncoder().encode(s)
const hex25=bytes=>Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
const random25=n=>hex25(crypto.getRandomValues(new Uint8Array(n)))
const digest25=async text=>hex25(await crypto.subtle.digest('SHA-256',encode25(text)))
const query25=(db,sql,...args)=>db.prepare(sql).bind(...args).first()
const ticket25=request=>request.headers.get('X-AshMoon-Session')||''
async function player25(db,request){
 const token=ticket25(request)
 if(!/^[0-9a-f]{64}$/.test(token))return null
 return query25(db,'SELECT a.id,a.display FROM game_sessions s JOIN game_accounts a ON s.player=a.id WHERE s.ticket=? AND s.expires>?',await digest25(token),Date.now())
}
async function proof25(password,salt){
 const key=await crypto.subtle.importKey('raw',encode25(password),'PBKDF2',false,['deriveBits'])
 // Stay within the per-operation Web Crypto limit of the Worker.
 return crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:encode25(salt),iterations:100000},key,256)
}
async function mac25(secret){
 return crypto.subtle.importKey('raw',encode25(secret),{name:'HMAC',hash:'SHA-256'},false,['sign','verify'])
}
async function account25(request,env,url){
 if(request.method!=='POST'||request.headers.get('Origin')!==url.origin||request.headers.get('Content-Type')?.split(';')[0]!=='application/json')return json({error:'Недопустимый запрос'},403)
 const db=env.DB,now=Date.now()
 if(Number(request.headers.get('Content-Length'))>2048)return json({error:'Слишком много данных'},413)
 const raw=await request.text()
 if(raw.length>2048)return json({error:'Слишком много данных'},413)
 const {cmd,login,password}=JSON.parse(raw)||{}
 if(cmd==='logout'){
  const closed=await query25(db,'DELETE FROM game_sessions WHERE ticket=? RETURNING player',await digest25(ticket25(request)))
  if(closed)await query25(db,'DELETE FROM game_presence WHERE player=? AND NOT EXISTS(SELECT 1 FROM game_sessions WHERE player=? AND expires>?) RETURNING player',closed.player,closed.player,now)
  return json({ok:true})
 }
 if(!env.PN3_PEPPER)return json({error:'Регистрация временно недоступна.'},503)
 const label=typeof login==='string'?login.normalize('NFC').trim():'',name=label.toLowerCase()
 const admin=admin25(env),reserved=admin?.login===name
 if(reserved&&cmd==='register')return json({error:'Логин занят. Выбери другой или войди в аккаунт.'},409)
 if(!['login','register'].includes(cmd)||(!reserved&&!/^[a-zа-яёіїєґ0-9_-]{3,18}$/u.test(name))||typeof password!=='string'||password.length<(reserved?9:10)||password.length>128)
  return json({error:'Логин от 3 до 18 знаков. Пароль от 10 до 128 символов.'},400)
 const ip=request.headers.get('CF-Connecting-IP')
 const buckets=[['name:'+name,12]]
 if(ip)buckets.push(['addr:'+ip,40])
 for(const [target,max] of buckets){
  const counter=await query25(db,'INSERT INTO game_limits(bucket,attempts,until_ms) VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET attempts=CASE WHEN until_ms<=? THEN 1 ELSE attempts+1 END,until_ms=CASE WHEN until_ms<=? THEN excluded.until_ms ELSE until_ms END RETURNING attempts',await digest25(target),now+60000,now,now)
  if(counter.attempts>max)return json({error:'Много попыток. Попробуй через минуту.'},429)
 }
 const row=await query25(db,'SELECT id,salt,verifier FROM game_accounts WHERE login=?',name)
 const salt=reserved?admin.salt:row?.salt||random25(16),proof=await proof25(password,salt)
 const key=await mac25(reserved?hex25(proof):env.PN3_PEPPER)
 let id=row?.id
 if(reserved){
  const expected=Uint8Array.from(admin.verifier.match(/../g),x=>parseInt(x,16))
  if(!await crypto.subtle.verify('HMAC',key,expected,encode25('AshMoon/administrator/v1')))
   return json({error:'Неверный логин или пароль.'},401)
  // Never promote or overwrite a prior player, including during concurrent first logins.
  if(!row)await query25(db,'INSERT INTO game_accounts(id,login,display,salt,verifier,created) VALUES (?,?,?,?,?,?) ON CONFLICT DO NOTHING RETURNING id',admin.id,name,name,'','',now)
  id=row?.id||(await query25(db,'SELECT id FROM game_accounts WHERE login=?',name))?.id
  if(id!==admin.id)return json({error:'Вход владельца не настроен.'},409)
 }else if(cmd==='register'){
  const verifier=hex25(await crypto.subtle.sign('HMAC',key,proof))
  id='game:'+crypto.randomUUID()
  const added=await query25(db,'INSERT INTO game_accounts(id,login,display,salt,verifier,created) VALUES (?,?,?,?,?,?) ON CONFLICT(login) DO NOTHING RETURNING id',id,name,label,salt,verifier,now)
  if(!added)return json({error:'Логин занят. Выбери другой или войди в аккаунт.'},409)
 }else{
  const expected=Uint8Array.from((row?.verifier||'00'.repeat(32)).match(/../g),x=>parseInt(x,16))
  if(!await crypto.subtle.verify('HMAC',key,expected,proof)||!row||!row.id.startsWith('game:'))return json({error:'Неверный логин или пароль.'},401)
 }
 const token=random25(32)
 await query25(db,'DELETE FROM game_sessions WHERE expires<=? OR ticket=? RETURNING player',now,await digest25(ticket25(request)))
 await query25(db,'DELETE FROM game_limits WHERE until_ms<=? RETURNING bucket',now)
 await query25(db,'INSERT INTO game_sessions(ticket,player,expires) VALUES (?,?,?) RETURNING player',await digest25(token),id,now+30*86400000)
 return json({token})
}
