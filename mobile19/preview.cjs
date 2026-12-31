// Loopback only. A private Codespace can opt into its own persistent, single-player database.
const {DatabaseSync}=require('node:sqlite'),path=require('node:path'),fs=require('node:fs'),http=require('node:http'),{pathToFileURL}=require('node:url')
async function preview(root,port=0,options={}){
 const {origin,filename=':memory:',identity='local-control'}=options
 if(filename!==':memory:'&&!origin)throw Error('Для постоянной базы требуется адрес закрытого порта.')
 const app=(await import(pathToFileURL(path.resolve(root,'dist/server/index.js')).href)).default
 const db=new DatabaseSync(filename)
 for(const f of fs.readdirSync(path.join(root,'drizzle')).filter(x=>x.endsWith('.sql')).sort())db.exec(fs.readFileSync(path.join(root,'drizzle',f),'utf8'))
 const DB={prepare(sql){return {bind(...params){return {async first(){return db.prepare(sql).get(...params)},all(){return {results:db.prepare(sql).all(...params)}}}}}},
  async batch(statements){db.exec('BEGIN');try{const result=statements.map(x=>x.all());db.exec('COMMIT');return result}catch(e){db.exec('ROLLBACK');throw e}}}
 const mock=http.createServer(async(req,res)=>{
  try{
   const base=origin||'http://127.0.0.1:'+mock.address().port
   const url=new URL(req.url,base)
   if(url.origin!==base||(!origin&&req.headers.host!==url.host)){res.writeHead(403);return res.end()}
   if(/^\/assets\/[A-Za-z\d]+\.(?:webp|wav|jpg|png|js)$/.test(url.pathname)){
    const f=path.join(root,'dist/client',url.pathname);res.setHeader('Content-Type',({js:'text/javascript',png:'image/png',webp:'image/webp',wav:'audio/wav',jpg:'image/jpeg'})[f.split('.').at(-1)])
    if(!fs.existsSync(f)){res.writeHead(404);return res.end()}
    return fs.createReadStream(f).pipe(res)
   }
   let size=0;const body=[];for await(const c of req){size+=c.length;if(size>1250000){res.writeHead(413);return res.end()}body.push(c)}
   const h=new Headers(req.headers)
   h.delete('oai-authenticated-user-id')
   h.delete('oai-authenticated-user-email')
   if(origin||identity)h.set('oai-authenticated-user-id',origin?'private-codespace':identity)
   if(origin||identity==='local-control')h.set('oai-authenticated-user-email','owner@preview.invalid')
   const r=await app.fetch(new Request(url,{method:req.method,headers:h,body:body.length?Buffer.concat(body):undefined}),{DB,PN3_ADMIN_ACCOUNT:options.adminAccount,PN3_OWNER_EMAIL:'owner@preview.invalid',PN3_PEPPER:'local-preview-only'})
   res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
  }catch(e){console.error(e.message);res.writeHead(500);res.end()}
 })
 await new Promise(done=>mock.listen(port,'127.0.0.1',done))
 return {url:'http://127.0.0.1:'+mock.address().port+'/',mock,db,app,DB}
}
module.exports=preview
if(require.main===module)preview(process.argv[2],3191,process.argv.includes('--friends')?{identity:null}:{}).then(v=>console.log(v.url))
