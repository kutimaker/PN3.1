// Loopback test only. No local game data is read.
const {DatabaseSync}=require('node:sqlite'),path=require('node:path'),fs=require('node:fs'),http=require('node:http'),{pathToFileURL}=require('node:url')
async function preview(root,port=0){
 const app=(await import(pathToFileURL(path.resolve(root,'dist/server/index.js')).href)).default
 const db=new DatabaseSync(':memory:')
 db.exec(fs.readFileSync(path.join(root,'drizzle/0000_slots.sql'),'utf8'))
 const DB={prepare(sql){return {bind(...params){return {async first(){return db.prepare(sql).get(...params)}}}}}}
 const mock=http.createServer(async(req,res)=>{
  try{
   const url=new URL(req.url,'http://127.0.0.1:'+mock.address().port)
   if(/^\/assets\/[A-Za-z\d]+\.(?:webp|wav|jpg|png|js)$/.test(url.pathname)){
    const f=path.join(root,'dist/client',url.pathname);res.setHeader('Content-Type',({js:'text/javascript',png:'image/png',webp:'image/webp',wav:'audio/wav',jpg:'image/jpeg'})[f.split('.').at(-1)])
    if(!fs.existsSync(f)){res.writeHead(404);return res.end()}
    return fs.createReadStream(f).pipe(res)
   }
   const body=[];for await(const c of req)body.push(c)
   const h=new Headers(req.headers)
   h.set('oai-authenticated-user-id','local-control')
   const r=await app.fetch(new Request(url,{method:req.method,headers:h,body:body.length?Buffer.concat(body):undefined}),{DB})
   res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
  }catch(e){console.error(e.message);res.writeHead(500);res.end()}
 })
 await new Promise(done=>mock.listen(port,'127.0.0.1',done))
 return {url:'http://127.0.0.1:'+mock.address().port+'/',mock,db,app,DB}
}
module.exports=preview
if(require.main===module)preview(process.argv[2],3191).then(v=>console.log(v.url))
