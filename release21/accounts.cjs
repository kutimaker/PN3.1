'use strict'
const {DatabaseSync}=require('node:sqlite')
const {randomBytes,randomUUID,scrypt,timingSafeEqual,createHash}=require('node:crypto')
const derive=require('node:util').promisify(scrypt)
const hash=value=>createHash('sha256').update(value).digest('hex')
function check(v,n=400,msg='Проверьте введённые данные'){
 if(!v)throw Object.assign(Error(msg),{status:n})
}
function safe(v,depth=0){
 if(depth>30)return false
 if(v&&typeof v==='object')return Object.entries(v).every(([key,x])=>!['__proto__','prototype','constructor'].includes(key)&&!/[<>"']/.test(key)&&safe(x,depth+1))
 return typeof v==='string'?!/[<>\u0000]/.test(v):typeof v!=='number'||Number.isFinite(v)
}
function valid(g){
 return g&&Number.isSafeInteger(g.lv)&&g.lv>0&&Number.isInteger(g.hero)&&g.hero>=0&&g.hero<110&&![12,13].includes(g.hero)&&
 Array.isArray(g.equip)&&g.equip.length===8&&Array.isArray(g.bag)&&g.rpg16?.village>=0&&g.rpg16.village<5&&g.rpg17?.skins&&g.journey13&&g.vault&&g.hub15&&safe(g)
}
module.exports=function accounts(file){
 const db=new DatabaseSync(file)
 db.exec('CREATE TABLE IF NOT EXISTS profiles(id TEXT PRIMARY KEY,name TEXT UNIQUE,label TEXT,salt TEXT,pass BLOB,rev INTEGER,game TEXT,updated INTEGER);CREATE TABLE IF NOT EXISTS sessions(ticket TEXT PRIMARY KEY,owner TEXT,expiry INTEGER);')
 const limits=new Map(),ttl=30*86400000
 const session=req=>hash((req.headers.cookie||'').match(/(?:^|; *)pn3id=([0-9a-f]{64})(?:;|$)/)?.[1]||'')
 const who=req=>db.prepare('SELECT id,label,rev,updated FROM profiles JOIN sessions ON id=owner WHERE ticket=? AND expiry>?').get(session(req),Date.now())
 const snapshot=id=>{
  const p=db.prepare('SELECT id,label,rev,game,updated FROM profiles WHERE id=?').get(id)
  p.game=JSON.parse(p.game);return p
 }
 const send=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private,no-store'});res.end(JSON.stringify(data))}
 async function processRequest(req,res){
  try{
   const origin=req.origin21
   if(req.method!=='GET')check(req.headers.origin===origin&&req.headers['content-type']==='application/json',403,'Недопустимый запрос')
   const p=who(req)
   if(req.url==='/play'){
    if(req.headers['x-account21']){
     check(p&&p.id===req.headers['x-account21'],401,'Войдите в аккаунт заново')
     req.account21={...p,hero:snapshot(p.id).game.hero}
    }
    return false
   }
   if(req.method==='GET'){
    check(p,401,'Войдите в аккаунт')
    send(res,200,snapshot(p.id));return true
   }
   check(req.method==='POST',405)
   let size=0,bytes=[]
   for await(const chunk of req){size+=chunk.length;check(size<=1250000,413,'Сохранение слишком большое');bytes.push(chunk)}
   const data=JSON.parse(Buffer.concat(bytes).toString('utf8'))
   const cookie=value=>res.setHeader('Set-Cookie','pn3id='+value+'; HttpOnly; SameSite=Strict; Path=/; Max-Age='+(value?ttl/1000:0)+(origin.startsWith('https:')?'; Secure':''))
   if(data.cmd==='logout'){
    db.prepare('DELETE FROM sessions WHERE ticket=?').run(session(req));cookie('')
    send(res,200,{ok:true});return true
   }
   if(data.cmd==='save'){
    check(p&&data.id===p.id,401,'Войдите в аккаунт')
    check(valid(data.game)&&Number.isSafeInteger(data.rev),422,'Сохранение не прошло проверку')
    const out=db.prepare('UPDATE profiles SET rev=rev+1,game=?,updated=? WHERE id=? AND rev=? RETURNING rev,updated').get(JSON.stringify(data.game),Date.now(),p.id,data.rev)
    check(out,409,'Прогресс изменился на другом устройстве')
    send(res,200,out);return true
   }
   check(['login','register'].includes(data.cmd))
   const label=String(data.name||'').trim(),name=label.toLowerCase()
   check(/^[a-zа-яё0-9_-]{3,18}$/u.test(name)&&typeof data.pass==='string'&&data.pass.length>=10&&data.pass.length<=128,400,'Имя 3–18 символов, пароль 10–128 символов')
   const now=Date.now()
   for(const [key,v] of limits)if(v.until<now)limits.delete(key)
   const key=req.socket.remoteAddress
   if(!limits.has(key))limits.set(key,{until:now+60000,n:0})
   check(++limits.get(key).n<=15,429,'Подождите минуту перед следующей попыткой')
   const row=db.prepare('SELECT id,pass,salt FROM profiles WHERE name=?').get(name)
   const salt=row?.salt||randomBytes(16).toString('hex')
   const pass=await derive(data.pass,salt,64,{N:131072,r:8,p:1,maxmem:160*1024*1024})
   let id=row?.id
   if(data.cmd==='register'){
    check(valid(data.game),422,'Сначала выберите героя и деревню')
    id=randomUUID()
    const r=db.prepare('INSERT INTO profiles VALUES(?,?,?,?,?,1,?,?) ON CONFLICT(name) DO NOTHING').run(id,name,label,salt,pass,JSON.stringify(data.game),now)
    check(r.changes===1,409,'Это имя уже занято')
   }else check(row&&timingSafeEqual(pass,row.pass),401,'Неверное имя или пароль')
   const ticket=randomBytes(32).toString('hex')
   db.prepare('DELETE FROM sessions WHERE ticket=? OR expiry<=?').run(session(req),now)
   db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(hash(ticket),id,now+ttl)
   cookie(ticket);send(res,200,snapshot(id))
  }catch(e){send(res,e.status||400,{error:e.status?e.message:'Не удалось обработать запрос'})}
  return true
 }
 return {processRequest,close:()=>db.close()}
}
