// Import artist sheets into the same 6 × 5, 320 px layout as frames09 and frames10.
// Only atlas placement and uniform sampling. No pose interpolation or rigging.
const fs=require('node:fs'),path=require('node:path')
const sharp=require(process.env.SHARP_PATH||'sharp')
const root=path.join(__dirname,'assets151'),out=path.join(__dirname,'frames151')
const checks=path.join(__dirname,'.tmp13','frames151')
for(const d of [out,checks])fs.mkdirSync(d,{recursive:true})
const median=a=>a.slice().sort((x,y)=>x-y)[a.length>>1]
function components(data,w,h,cut){
 const region=new Int32Array(w*h),q=new Int32Array(w*h),groups=[]
 let seq=0
 for(let start=0;start<region.length;start++){
  if(region[start]||data[4*start+3]<cut)continue
  const id=++seq
  region[start]=id;q[0]=start
  let n=1,x0=w,x1=0,y0=h,y1=0,sx=0,sy=0
  for(let t=0;t<n;t++){
   const p=q[t],x=p%w,y=p/w|0
   x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);sx+=x;sy+=y
   for(const b of [p-1,p+1,p-w,p+w])if(!region[b]&&data[4*b+3]>=cut){region[b]=id;q[n++]=b}
  }
  if(n>9)groups.push({id,n,x:sx/n,y:sy/n,x0,y0,x1,y1,w:x1-x0+1,h:y1-y0+1})
 }
 return {groups:groups.sort((a,b)=>b.n-a.n),region}
}
async function pack(name){
 const {info:{width:w,height:h},data}=await sharp(path.join(root,name+'.png')).ensureAlpha().raw().toBuffer({resolveWithObject:true})
 const cut=155,{groups,region}=components(data,w,h,cut)
 const main=groups.filter(o=>o.n>w*h/30*.055&&o.h>h*.052)
 const rows=[]
 for(const o of main.slice().sort((a,b)=>a.y-b.y)){
  const row=rows.find(r=>Math.abs(median(r.map(p=>p.y))-o.y)<h*.098)
  if(row)row.push(o);else rows.push([o])
 }
 for(const row of rows){row.sort((a,b)=>b.n-a.n);if(row.length>6&&row[6].n<row[5].n*.55)row.length=6;row.sort((a,b)=>a.x-b.x)}
 const cells=rows.flat()
 const clean=cells.length===30&&rows.length===5&&rows.every(r=>r.length===6)&&cells.every(m=>m.w<w*.24&&m.h<h*.27)
 const observe=rows.map(r=>r.length).join('/')
 if(!clean){
  console.log('REVIEW',name,w,h,observe,main.length,Math.round(Math.max(...main.map(o=>o.w))),Math.round(Math.max(...main.map(o=>o.h))))
  await sharp(path.join(root,name+'.png')).resize(600).flatten({background:'#635977'}).png().toFile(path.join(checks,name+'-source.png'))
  fs.writeFileSync(path.join(checks,name+'.json'),JSON.stringify(rows))
  return
 }
 const ref=median(cells.map(o=>o.h)),scale=Math.min(191/ref,266/Math.max(...cells.map(o=>o.h)),298/Math.max(...cells.map(o=>o.w)))
 const lut=new Int16Array(groups.reduce((m,o)=>Math.max(m,o.id),0)+1)
 for(const o of groups){
  let dist=Infinity,j=-1
  for(let i=0;i<cells.length;i++){
   const p=cells[i],d=(o.x-p.x)**2+(o.y-p.y)**2
   if(d<dist){j=i;dist=d}
  }
  lut[o.id]=j+1
 }
 // Cells get an independent buffer, so neither a blade nor a scarf crossing a grid line
 // can leak into the next frame. A common scale is used for all thirty drawings.
 const size=320,srcSize=Math.round(size/scale),imgs=cells.map(()=>Buffer.alloc(srcSize*srcSize*4))
 const origins=cells.map(p=>[Math.round(Math.max(p.x1+4-srcSize,Math.min(p.x0-4,p.x-srcSize*.5))),Math.round(p.y1-srcSize*.88125)])
 for(let z=0;z<region.length;z++){
  const alpha=data[z*4+3]
  if(alpha<24)continue
  const x=z%w,y=z/w|0
  let j=lut[region[z]]-1
  if(!(j>=0)){
   let d=Infinity;j=-1
   for(let i=0;i<cells.length;i++){
    const p=cells[i],a=(x-p.x)**2+(y-p.y)**2
    if(a<d){j=i;d=a}
   }
  }
  const u=x-origins[j][0],v=y-origins[j][1]
  if(u<0||v<0||u>=srcSize||v>=srcSize)continue
  const p=cells[j]
  if(alpha<cut&&(x<p.x0-23||x>p.x1+23||y<p.y0-23||y>p.y1+23))continue
  imgs[j].writeUInt32LE(data.readUInt32LE(z*4),(v*srcSize+u)*4)
  // Suppress the broad translucent matte between neighbouring glows.
  if(alpha<222){
   const t=Math.max(0,(alpha-46)/176)
   imgs[j][(v*srcSize+u)*4+3]=Math.round(alpha*t*t*(3-2*t))
  }
 }
 const ops=[]
 for(let k=0;k<30;k++){
  const input=await sharp(imgs[k],{raw:{width:srcSize,height:srcSize,channels:4}}).resize(size,size).png().toBuffer()
  ops.push({input,left:k%6*size,top:Math.floor(k/6)*size})
 }
 const atlas=await sharp({create:{width:size*6,height:size*5,channels:4,background:'#0000'}}).composite(ops).webp({quality:92,alphaQuality:95,effort:3}).toBuffer()
 fs.writeFileSync(path.join(out,name+'.webp'),atlas)
 const b=await sharp(atlas).resize(510).flatten({background:'#706681'}).png().toBuffer()
 fs.writeFileSync(path.join(checks,name+'.png'),b)
 // The existing meeting11 scanner measures in hundredths of standing height.
 const body=+(ref/srcSize).toFixed(5),edges={}
 const rgba=await sharp(atlas).ensureAlpha().raw().toBuffer()
 for(const id of name.endsWith('-0')?[16,21,27]:[39,45,55]){
  const slot=id%30,x0=slot%6*size,y0=Math.floor(slot/6)*size
  edges[id]=Array.from({length:101},(_,n)=>{
   const y=y0+Math.round(size*(.88125-n/100*body))
   for(let x=size-1;x>1;x--){
    const p=((y*size*6)+x0+x)*4+3
    if(rgba[p]>150&&rgba[p-4]>125&&rgba[p-8]>115)return Math.round(100*(x/size-.5)/body)
   }
   return -50
  })
 }
 fs.writeFileSync(path.join(out,name+'.json'),JSON.stringify({body,edges,cells:cells.map(({x0,y0,x1,y1})=>[x0,y0,x1,y1])})+'\n')
 console.log('OK',name,observe,ref,srcSize,atlas.length)
}
;(async()=>{
 const args=process.argv.slice(2)
 const list=args.length?args:fs.readdirSync(root).filter(f=>/^\d+-[01]\.png$/.test(f)).map(f=>f.slice(0,-4)).filter(name=>!fs.existsSync(path.join(out,name+'.webp')))
 for(const s of list)await pack(s)
})().catch(e=>{console.error(e);process.exitCode=1})
