'use strict'
const fs=require('node:fs'),path=require('node:path'),http=require('node:http')
const root=path.join(__dirname,'..')
function create(port=3160,origin){
 const local='127.0.0.1:'+port
 const publicOrigin=process.env.PN3_HTTPS_ORIGIN||''
 if(publicOrigin&&(!publicOrigin.startsWith('https://')||new URL(publicOrigin).origin!==publicOrigin))throw Error('Нужен точный HTTPS-адрес без пути')
 const host=publicOrigin?new URL(publicOrigin).host:local
 const web=path.join(root,'.tmp13/web19')
 const html=fs.readFileSync(path.join(web,'index.html'),'utf8').replace('<html','<html data-server21').replace('</body>',()=>'<style>'+fs.readFileSync(path.join(root,'phone19.css'),'utf8')+'</style></body>')
 const game=require('../server19.cjs')
 const desktop=require('../mobile19/desktop.cjs').create(origin,game)
 const accounts=require('../release21/accounts.cjs')(process.env.PN3_TEST?':memory:':path.join(root,'.pn3-data','accounts21.sqlite'))
 const listener=http.createServer(async(req,res)=>{
  if(req.headers.host!==host){res.writeHead(403);res.end();return}
  req.origin21=publicOrigin||'http://'+local
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('X-Frame-Options','DENY')
  res.setHeader('Referrer-Policy','no-referrer')
  if(publicOrigin&&req.url==='/transfer'){res.writeHead(404);res.end();return}
  if(req.url==='/account'||req.url==='/play'){
   if(await accounts.processRequest(req,res))return
   if(!req.account21&&(publicOrigin||!req.headers['x-pn3'])){res.writeHead(401,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'Сначала войдите в аккаунт'}));return}
   game.emit('request',req,res);return
  }
  if(req.method==='GET'&&req.url==='/'){
   res.writeHead(200,{'Cache-Control':'no-store','Content-Type':'text/html; charset=utf-8'});res.end(html);return
  }
  const match=req.url.match(/^\/assets\/([a-f0-9]{24}\.(webp|jpg|png|wav))$/)
  if(req.method==='GET'&&match){
   const file=path.join(web,'assets',match[1])
   if(!fs.existsSync(file)){res.writeHead(404);res.end();return}
   res.writeHead(200,{'Cache-Control':'private,max-age=31536000,immutable','Content-Type':{webp:'image/webp',jpg:'image/jpeg',png:'image/png',wav:'audio/wav'}[match[2]]})
   fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);return
  }
  desktop.emit('request',req,res)
 })
 listener.once('close',accounts.close)
 return listener
}
if(require.main===module)create(3160,process.argv[2]).listen(3160,'127.0.0.1',()=>console.log('Дозор пяти стран · http://127.0.0.1:3160/'))
module.exports=create
