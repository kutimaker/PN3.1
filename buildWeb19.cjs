// Network edition of the immutable 1.9 release. No dependencies or image transcoding.
'use strict'
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm')
const out=path.join(__dirname,'.tmp13','web19'),assets=path.join(out,'assets')
fs.mkdirSync(assets,{recursive:true})
const source=path.join(__dirname,'builds','AshMoon-1.9.html')
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex')
const input=fs.readFileSync(source)
if(sha(input)!=='abe090e9db12e044855b6a26006c9a0965926637de52efd65d5852236a09dcbe')
 throw Error('Требуется полная сборка AshMoon 1.9 из Git LFS')
let count=0,total=0
const written=new Set()
function extract(full,data){
 const bin=Buffer.from(data,'base64')
 const type=bin.toString('ascii',8,12)
 const ext=type==='WEBP'?'webp':type==='WAVE'?'wav':bin[0]===255&&bin[1]===216?'jpg':bin[0]===137&&bin.toString('ascii',1,4)==='PNG'?'png':null
 if(!ext)throw Error('Неизвестный формат ресурса '+count)
 count++
 const file=sha(bin).slice(0,24)+'.'+ext
 if(!written.has(file)){
  const dest=path.join(assets,file)
  if(!fs.existsSync(dest)||!fs.readFileSync(dest).equals(bin)){
   fs.writeFileSync(dest+'.tmp',bin)
   fs.renameSync(dest+'.tmp',dest)
  }
  total+=bin.length
  written.add(file)
 }
 return './assets/'+file
}
// Latin-1 here is a byte-preserving view of the source, reducing peak heap usage.
// The old 0.9 and 1.0 sprite arrays contain base64 without the data: prefix.
const compact=input.toString('latin1').replace(/(?:data:(?:image|audio)\/[a-z0-9.+-]+;base64,)?([A-Za-z0-9+/]{200,}={0,2})/g,extract)
let html=Buffer.from(compact,'latin1').toString('utf8')
if(count!==314)throw Error('Не все ресурсы обнаружены: '+count)
function patch(before,after){
 const result=html.replace(before,()=>after)
 if(result===html)throw Error('Нет точки интеграции: '+String(before).slice(0,120))
 html=result
}
patch(/const townUrls16=media16\.slice\(0,5\)\.map\(data=>\{[\s\S]*?\n\}\)/,'const townUrls16=media16.slice(0,5)')
patch(/\.map\(src=>\{\s+if\(!src\)return null\s+const im=new Image\(\)\s+im\.src='data:image\/webp;base64,'\+src\s+return im\s+\}\)/,'.map(loadSheet12)')
patch(".map(s=>{if(!s)return null;const img=new Image();img.src='data:image/webp;base64,'+s;return img})",'.map(loadSheet12)')
// Do not fetch 220 animation sheets on every phone at first paint.
// One request per used sheet. Deferred draws are retried on the load event,
// never by pausing, replaying or committing a turn.
patch('function loadSheet12(src){const im=new Image();im.src=src;return im}',`
function loadSheet12(src){
 if(!src)return null
 const im=new Image()
 im.dataset.src=src
 return im
}
function needSheet19(im){
 if(im&&!im.getAttribute('src')&&im.dataset.src)im.src=im.dataset.src
 return im
}
const deferred19=new WeakMap()
function afterSheet19(im,el,draw){
 if(!im||!el||im.naturalWidth)return
 let tasks=deferred19.get(im)
 if(!tasks){
  tasks=new Map()
  deferred19.set(im,tasks)
  const finish=()=>{
   deferred19.delete(im)
   for(const [target,fn] of tasks)if(target.isConnected&&im.naturalWidth)fn()
   tasks.clear()
  }
  im.addEventListener('load',finish,{once:true})
  im.addEventListener('error',finish,{once:true})
 }
 tasks.set(el,draw)
}
`)
patch("'+im.src+'","'+im.dataset.src+'")
patch("const atlas07=new Image()\natlas07.src=", "const atlas07=new Image()\natlas07.dataset.src=")
patch("if(!c||!atlas07.naturalWidth)return","if(!c||!needSheet19(atlas07).naturalWidth)return")
// The retired portrait lookup is preserved for compatibility but fetched only on demand.
patch(/<img hidden id="sheet15-0" src=/,'<img hidden id="sheet15-0" data-src=')
patch(/<img hidden id="sheet15-1" src=/,'<img hidden id="sheet15-1" data-src=')
patch("image=$('sheet15-'+(+peak))", "image=needSheet19($('sheet15-'+(+peak)))")
patch('im=extension||petSheets12[group]','im=needSheet19(extension||petSheets12[group])')
patch('const im=fxSheets12[Math.floor(id/20)]','const im=needSheet19(fxSheets12[Math.floor(id/20)])')
patch('if(c.dataset.pose===String(id))return','c.webFrame19=id\n if(c.dataset.pose===String(id))return')
patch('im=id>=30?extra10[i]:isNukt?atlas07:images09[i]\n if(!im?.naturalWidth)return',`im=needSheet19(id>=30?extra10[i]:isNukt?atlas07:images09[i])
 if(!im?.naturalWidth){
  if(c.isConnected)afterSheet19(im,c,()=>{if(c.webFrame19===id)body10(c,i,id)})
  return
 }`)
patch('if(!s)return\n  const w=Math.min(332','if(!s){afterSheet19(images09[i],c,portraits15);return}\n  const w=Math.min(332')
patch('if(k===5&&extra10[i]?.naturalWidth)ctx.drawImage',`const source19=needSheet19(k===5?extra10[i]:fxSheets12[Math.floor(id/20)])
 if(!source19?.naturalWidth){afterSheet19(source19,c,paintIcons16);return}
 if(k===5&&extra10[i]?.naturalWidth)ctx.drawImage`)
patch('ctx.drawImage(extra10[i],0,1100,1320,1100)',`const pair19=[needSheet19(extra10[i]),needSheet19(i===13?atlas07:images09[i])]
 if(!pair19.every(im=>im?.naturalWidth)){
  for(const im of pair19)afterSheet19(im,sheet,()=>{if(!sheet.hidden)grid(true)})
  return
 }
 ctx.drawImage(extra10[i],0,1100,1320,1100)`)
html=require('./village20/install.cjs')(html)
html=require('./release21/install.cjs')(html)
new vm.Script(html.split('<script>')[1].split('</script>')[0])
const file=path.join(out,'index.html')
fs.writeFileSync(file+'.tmp',html)
fs.renameSync(file+'.tmp',file)
console.log(JSON.stringify({file,html:Buffer.byteLength(html),extracted:count,assets:written.size,bytes:total}))
