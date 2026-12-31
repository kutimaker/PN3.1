'use strict'
const fs=require('node:fs'),path=require('node:path')
const target=path.resolve(process.argv[2]||'.tmp13/site19'),root=path.resolve(__dirname,'..')
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r\n','\n')
const write=(f,v)=>{const p=path.join(target,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,v)}
const raw=process.argv[3]==='--original'
const base=process.argv[4]?path.resolve(process.argv[4]):path.join(root,'.tmp13',raw?'web19':'mobile19')
const game=read(path.join(base,raw?'index.html':'base.html'))
write('game/base.html',game)
fs.cpSync(path.join(base,'assets'),path.join(target,'game','assets'),{recursive:true})
for(const f of ['cloud.js','worker.mjs','password.mjs','build.cjs','mail.mjs','league27.mjs','players27.js','town27.js','update27.cjs','ui27.css','stats28.js','engine28.cjs','server28.js','update28.cjs','battle28.js','album28.js','ui28.css'])write(f,read(path.join(__dirname,f)))
const village=game.match(/const media16=\["([^"]+)"/)[1]
write('cloud.css',read(path.join(__dirname,'cloud.css')).replace('VILLAGE_BACKGROUND',village))
write('phone19.css',read(path.join(root,'phone19.css')))
for(const f of ['0000_slots.sql','0001_accounts.sql','0002_mail.sql'])write('drizzle/'+f,read(path.join(__dirname,f)))
const server=read(path.join(root,'server19.cjs'))
const league=read(path.join(root,'release21','league.cjs')).replace('module.exports=','return ')
write('arena.js','const league21=(()=>{'+league+'})()\n'+server.slice(server.indexOf('const players='),server.indexOf('const redirect181='))+server.slice(server.indexOf('const user='),server.indexOf('const save='))+server.slice(server.indexOf('const goods='),server.indexOf('const server=http.')))
write('.gitignore','dist/\nnode_modules/\n.wrangler/\n')
write('package.json',JSON.stringify({name:'ashmoon-mobile',private:true,type:'module',scripts:{build:'node build.cjs'}},null,2)+'\n')
const manifest=JSON.parse(read(path.join(target,'.openai/hosting.json')))
write('.openai/hosting.json',JSON.stringify({...manifest,d1:'DB'},null,2)+'\n')
