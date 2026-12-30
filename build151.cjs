// Route all forms through the original game's complete-body sprite player.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const read=s=>fs.readFileSync(path.join(__dirname,s)),source=read('builds/AshMoon-1.5.html')
if(crypto.createHash('sha256').update(source).digest('hex')!=='27ebc891fe6eabc219d47a8d694ac07b8cff6f5b90a6bc34880694bbf82fc7bf')throw Error('Нужна сборка 1.5 из Git LFS')
const blobs=[],ref=data=>'__BIN_'+(blobs.push(data)-1)+'__'
let h=source.toString().replace(/[a-zA-Z0-9+/]{200,}/g,ref)
const change=(s,value,until)=>{
 const a=h.indexOf(s),b=until?h.indexOf(until,a+s.length):a+s.length
 if(a<0||b<0||h.indexOf(s,a+1)>=0)throw Error('Не найдено однозначное место замены '+s)
 h=h.slice(0,a)+value+h.slice(b)
}
const demo=process.argv.includes('--prototype'),list=[]
for(let i=38;i<62;i++){
 if(demo&&!fs.existsSync(path.join(__dirname,'frames151/'+i+'-1.webp')))continue
 const sheets=[0,1].map(k=>{
  const name='frames151/'+i+'-'+k,raw=read(name+'.webp'),meta=JSON.parse(read(name+'.json'))
  if(meta.cells.length!==30||meta.body<.25||meta.body>.83||raw.toString('ascii',8,12)!=='WEBP')throw Error(name)
  if(!(k?[39,45,55]:[16,21,27]).every(id=>meta.edges[id]?.length===101))throw Error('Нет профиля удара '+name)
  return {body:meta.body,edges:meta.edges,url:'data:image/webp;base64,'+ref(raw.toString('base64'))}
 })
 list.push('images09['+i+']=loadSheet12("'+sheets[0].url+'");extra10['+i+']=loadSheet12("'+sheets[1].url+'");bodyHeights10['+i+']='+sheets[0].body+';ratio10['+i+']='+Number((sheets[0].body/sheets[1].body).toFixed(5))+';edges11['+i+']='+JSON.stringify({...sheets[0].edges,...sheets[1].edges}))
}
change('// Articulated poses in 320-unit space. The two supplied sheets are texture sources.','// Portrait sources are only used outside the animated actors.')
change('const chin15=','','const cache15=')
change('function measure15(i,full){','function measure15(i){\n const key=i\n',' if(cache15.has(key))')
change(' const y=full?', ' const y=j<6?177:833,w=354,h=j<6?550:546\n',' const el=document.createElement(')
change(' if(!full){\n  // Keep hair','',' ctx.putImageData(pixels,0,0)')
change('measure15(i,true)','measure15(i)')
change('function renderMage15(', '', 'bodyHeights10.push(')
change('bodyHeights10.push(...Array(24).fill(.79))',list.join('\n'))
change('if(i>=38)return renderMage15(c,i,id)','')
change('ctx.clearRect(0,0,1320,2200);if(i>=38){','ctx.clearRect(0,0,1320,2200);\n ','ctx.drawImage(extra10[i],0,1100,1320,1100)')
change('ctx.drawImage(i===13?atlas07:images09[i],0,0,1320,1100)}','ctx.drawImage(i===13?atlas07:images09[i],0,0,1320,1100)')
change('function timeline10(i,key){',read('timing151.js').toString().trim()+'\nfunction timeline10(i,key){\n if(i>=38)return timeline151(i,key)')
change('if(i>=38)return spell15(c,i,key,t,g,soft,miss)','')
change('id=basic?80+i:2*i+(ult?1:0)','id=i>=38?effect151(i,key):basic?80+i:2*i+(ult?1:0)')
change('if(g.close&&t<hit&&t>hit-.085){','if(i<38&&g.close&&t<hit&&t>hit-.085){')
change('const w=s*(basic?.40:ult?.9:.64),x=g.tx,y=g.ty','const w=s*(basic?.40:ult?.9:.64)*(i>=38&&g.close?.70:1),x=g.tx,y=g.ty')
change("if(i>=38||j>=38)return {gap:.43,height:.49,lift:key==='ultimate'&&!soft?.09:0}","")
change("Math.min(.19,choreo10[i][2])","(i>=38?.09:Math.min(.19,choreo10[i][2]))")
// Keep the same release time. The alternate sequence has its own contact contour.
change('function meeting11(i,j,key,soft){','function meeting11(i,j,key,soft,alt=false){')
change('const u=targetPose11(i,key),edge=', 'const u=cel151(targetPose11(i,key),alt),edge=')
change('function geometry11(i,j,k,t,sx,ex,floor,size,soft,miss){','function geometry11(i,j,k,t,sx,ex,floor,size,soft,miss,alt=false){')
change('const meet=meeting11(i,j,k,soft),dist=', 'const meet=meeting11(i,j,k,soft,alt),dist=')
change('function posePair11(f,v,i,j,key,t,g,soft,miss){\n render08(f,key,t)','function posePair11(f,v,i,j,key,t,g,soft,miss,alt=false){\n render08(f,key,t,false,alt)')
change('function render08(root,key,t,manual=false){','function render08(root,key,t,manual=false,alt=false){')
change('body10(c,i,frames[j])','body10(c,i,cel151(frames[j],alt))')
change('const proc=actor.petProc,span=', 'const alt=alternate151(f.firstChild,i,key)\n const proc=actor.petProc,span=')
change('geometry11(i,j,key,t,sx,ex,floor,size,soft10,miss)','geometry11(i,j,key,t,sx,ex,floor,size,soft10,miss,alt)')
change('posePair11(f,v,i,j,key,t,g,soft10,miss)','posePair11(f,v,i,j,key,t,g,soft10,miss,alt)')
h=h.replaceAll('1.5</','1.5.1</').replace("Атлас движений · 1.5'","Атлас движений · 1.5.1'")
if(/renderMage15|function limb\(|spell15\(/.test(h))throw Error('Осталась старая анимация')
new (require('node:vm').Script)(h.slice(h.indexOf('<script>')+8,h.indexOf('</script>')))
const dest=path.join(__dirname,demo?'.tmp13/prototype151.html':'builds/AshMoon-1.5.1.html')
fs.mkdirSync(path.join(__dirname,'.tmp13'),{recursive:true})
fs.writeFileSync(path.join(__dirname,'.tmp13/check151.txt'),h)
fs.writeFileSync(dest+'.tmp',h.replace(/__BIN_(\d+)__/g,(_,n)=>blobs[n]))
fs.renameSync(dest+'.tmp',dest)
console.log(path.basename(dest),list.length,'форм',fs.statSync(dest).size,'байт')
