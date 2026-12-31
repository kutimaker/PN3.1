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
async function play(request,env,owner,data){
 const row=await read(env.DB,owner,'arena')
 const db=row?JSON.parse(row.content):{players:{},guilds:[],market:[],matches:[],season:-1}
 const randomUUID=()=>crypto.randomUUID(),save=()=>{}
 // INSERT_NET_19
 try{
  const token=Object.keys(db.players)[0]
  const result=act(token,token&&data.cmd==='join'?{cmd:'state'}:data)
  result.token='owner'
  if(data.cmd!=='state'||!row){
   const updated=await write(env.DB,owner,'arena',row?.rev||0,JSON.stringify(db))
   if(!updated)return json({error:'Обновите данные арены.'},409)
  }
  return json(result)
 }catch(e){return json({error:/^[А-ЯЁ]/.test(e.message)?e.message:'Недоступное действие'},400)}
}
export default {
 async fetch(request,env){
  const url=new URL(request.url),path=url.pathname,method=request.method
  const user=request.headers.get('oai-authenticated-user-id')
  if(path==='/'&&method==='GET')return new Response(PAGE,{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Referrer-Policy':'no-referrer'}})
  if(path.startsWith('/assets/')&&env.ASSETS)return env.ASSETS.fetch(request)
  if(!user)return json({error:'Войдите в свой аккаунт ChatGPT.'},401)
  const match=/^\/progress\/(main|test)$/.exec(path)
  if(!match&&path!=='/play')return json({error:'Нет маршрута'},404)
  try{
   if(match&&method==='GET'){
    const row=await read(env.DB,user,match[1])
    return json(row?{rev:row.rev,updated:row.updated,game:JSON.parse(row.content)}:{rev:0,game:null})
   }
   if(method!=='POST')return json({error:'Метод недоступен'},405)
   if(request.headers.get('Origin')!==url.origin||request.headers.get('Content-Type')?.split(';')[0]!=='application/json')return json({error:'Неверный источник запроса'},403)
   const limit=match?MAX:4096
   if(Number(request.headers.get('Content-Length'))>limit)return json({error:'Файл слишком велик'},413)
   const bytes=await request.arrayBuffer()
   if(bytes.byteLength>limit)return json({error:'Файл слишком велик'},413)
   const data=JSON.parse(new TextDecoder().decode(bytes))
   if(path==='/play')return await play(request,env,user,data)
   if(!Number.isSafeInteger(data.rev)||data.rev<0||!validProgress(data.game))return json({error:'Не удалось проверить сохранение 1.9.'},422)
   const updated=await write(env.DB,user,match[1],data.rev,JSON.stringify(data.game))
   return updated?json(updated):json({error:'На другом устройстве уже есть новая версия.'},409)
  }catch(err){return json({error:err instanceof SyntaxError?'Неверный JSON':'Хранилище временно недоступно'},err instanceof SyntaxError?400:503)}
 }
}
