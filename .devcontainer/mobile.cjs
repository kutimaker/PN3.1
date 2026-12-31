'use strict'
// A private, forwarded Codespaces port is the authentication boundary here.
// This instance never reads .pn3-data/online16.json or the production database.
const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process')
const root=path.resolve(__dirname,'..')
module.exports=async function mobile(){
 const {CODESPACES,CODESPACE_NAME:name,GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:domain}=process.env
 if(CODESPACES!=='true'||!/^[a-z0-9-]+$/i.test(name||'')||!/^[a-z0-9.-]+$/i.test(domain||''))throw Error('Требуется закрытый GitHub Codespace.')
 const site=path.join(root,'.tmp13','codespace-mobile')
 const origin='https://'+name+'-3161.'+domain
 const run=(...args)=>execFileSync(process.execPath,args,{cwd:root,stdio:'inherit'})
 fs.mkdirSync(path.join(site,'.openai'),{recursive:true})
 fs.writeFileSync(path.join(site,'.openai','hosting.json'),'{}\n')
 // Serve lazy-loaded original sheets here. Production uses the compressed variants.
 run('buildWeb19.cjs')
 run('mobile19/prepare.cjs',site,'--original')
 for(const f of ['cloud.js','build.cjs']){
  const dest=path.join(site,f)
  fs.writeFileSync(dest,fs.readFileSync(dest,'utf8').replaceAll('ChatGPT','GitHub').replaceAll('Облачное сохранение','Сохранение в Codespaces').replaceAll('владельца сайта','владельца среды'))
 }
 run(path.join(site,'build.cjs'))
 const dir=path.join(root,'.pn3-data')
 fs.mkdirSync(dir,{recursive:true})
 const instance=await require('../mobile19/preview.cjs')(site,3161,{origin,filename:path.join(dir,'codespace-mobile.sqlite')})
 console.log('Телефон · откройте закрытый порт 3161 в Ports или '+origin)
 return instance
}
