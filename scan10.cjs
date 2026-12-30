const fs=require('fs'), sharp=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp')
async function scan(id){
const path='assets/frames10/'+id
const {data,info:{width:w,height:h}}=await sharp(path+'.png').ensureAlpha().raw().toBuffer({resolveWithObject:true})
let seen=new Int32Array(w*h),q=new Int32Array(w*h),a=[],idx=0
for(let k=0;k<w*h;k++){
 if(seen[k]||data[k*4+3]<110)continue
 let n=1,x0=w,y0=h,x1=0,y1=0,sx=0,sy=0;q[0]=k;seen[k]=++idx
 for(let j=0;j<n;j++){
 let z=q[j],x=z%w,y=z/w|0;sx+=x;sy+=y
 x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1)
 for(let v of [z-1,z+1,z-w,z+w])if(!seen[v]&&data[v*4+3]>=110){q[n++]=v;seen[v]=idx}
 }
 if(n>500)a.push({n,x:sx/n,y:sy/n,x0,y0,x1,y1,idx})
}
a.sort((a,b)=>b.n-a.n)
let cutoff=a[Math.min(14,a.length-1)].n*.28
let big=a.filter(o=>o.n>=cutoff).sort((a,b)=>a.y-b.y)
let rows=[]
for(let o of big){
 let row=rows.at(-1)
 if(!row||o.y-row[0].y>h*.091)rows.push([o]);else row.push(o)
}
for(let r of rows)r.sort((a,b)=>a.x-b.x)
console.log(id,w,h,rows.map(r=>r.length).join(''),big.length,Math.round(big[0].n/cutoff))
fs.writeFileSync(path+'.json',JSON.stringify(rows))
}
;(async()=>{for(let id of process.argv.slice(2))await scan(id)})()

