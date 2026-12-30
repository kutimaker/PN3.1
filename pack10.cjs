const fs=require('fs'),sharp=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp')
async function pack(id){
const path='assets/frames10/'+id,rows=require('./'+path+'.json')
const {data,info:{width:w,height:h}}=await sharp(path+'.png').ensureAlpha().raw().toBuffer({resolveWithObject:true})
const cuts=fs.existsSync('fix10.json')?JSON.parse(fs.readFileSync('fix10.json','utf8').replace(/^\uFEFF/,''))[id]:null
let parts=rows.flat(),groups=cuts?cuts.map(r=>r.map(j=>parts[j])):rows.map(r=>r.slice().sort((a,b)=>b.n-a.n).slice(0,6).sort((a,b)=>a.x-b.x))
if(groups.length!==5||groups.some(g=>g.length!==6)){console.log('review',id);return}
let figs=groups.flat(),extra=parts.filter(o=>!figs.includes(o)),sz=320,W=6*sz,H=5*sz,buf=Buffer.alloc(W*H*4)
let points=figs.map(({x,y})=>[x,y])
const near=(x,y)=>{let d=Infinity,j=0;for(let i=0;i<30;i++){let p=points[i],q=(p[0]-x)**2+(p[1]-y)**2;if(q<d){d=q;j=i}}return j}
let tagged=new Int16Array(w*h),q=new Int32Array(w*h)
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let k=y*w+x;if(tagged[k]||data[k*4+3]<110)continue
 let n=1;q[0]=k;tagged[k]=-1;let sx=0,sy=0
 for(let j=0;j<n;j++){let z=q[j];sx+=z%w;sy+=z/w|0
 for(let v of [z+1,z-1,z+w,z-w])if(!tagged[v]&&data[v*4+3]>=110){tagged[v]=-1;q[n++]=v}}
 let label=near(sx/n,sy/n)+1
 for(let j=0;j<n;j++)tagged[q[j]]=label
}
let left=figs.map(o=>Math.round(Math.max(o.x1-310,Math.min(o.x0-9,o.x-160)))),top=figs.map(o=>o.y1-282)
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let k=y*w+x;if(!data[k*4+3])continue
 let i=tagged[k]-1
 if(i<0)i=(tagged[k-1]||tagged[k+1]||tagged[k-w]||tagged[k+w]||0)-1
 if(i<0)i=near(x,y)
 let X=x-left[i],Y=y-top[i]
 if(X<0||Y<0||X>=sz||Y>=sz)continue
 let t=((Y+Math.floor(i/6)*sz)*W+X+i%6*sz)*4
 buf.writeUInt32LE(data.readUInt32LE(k*4),t)
}
const atlas=sharp(buf,{raw:{width:W,height:H,channels:4}})
await atlas.clone().webp({quality:91,effort:3}).toFile(path+'.webp')
await atlas.clone().resize(420).flatten({background:'#81748b'}).png().toFile(path+'.check.png')
console.log(id,'ok',Math.max(...figs.map(o=>o.x1-o.x0)),Math.max(...figs.map(o=>o.y1-o.y0)))
}
;(async()=>{for(let id of process.argv.slice(2))await pack(id)})()

