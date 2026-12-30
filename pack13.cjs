const sharp=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp'),fs=require('fs')
const root='assets/pets13/'
async function pack(id){
 const fx=id.startsWith('fx'),file=root+id
 const {data:d,info:{width:w,height:h}}=await sharp(file+'.png').ensureAlpha().raw().toBuffer({resolveWithObject:true})
 const cols=fx?4:6,rows=fx?5:6,cell=fx?288:208
 const cut=(length,n,counts)=>{
 const out=[0]
 for(let i=1;i<n;i++){
 let m=Infinity,b=0
 for(let p=Math.floor((i-.29)*length/n);p<=(i+.29)*length/n;p++){
 const cost=counts[p]+(counts[p-1]+counts[p+1])*.3+Math.abs(p-length*i/n)*.06
 if(cost<m){m=cost;b=p}
 }out.push(b)
 }return [...out,length]
 }
 const Y=Array(h).fill(0)
 let bg=0
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(d[4*(y*w+x)+3]>65)Y[y]++;if(d[4*(y*w+x)+3]<8)bg++}
 const ys=cut(h,rows,Y),cells=[]
 for(let r=0;r<rows;r++){
 let X=Array(w).fill(0)
 for(let y=ys[r];y<ys[r+1];y++)for(let x=0;x<w;x++)if(d[4*(y*w+x)+3]>65)X[x]++
 const xs=cut(w,cols,X)
 // Keep the detached fireball with the casting falcon.
 if(id==='0'&&r===1)xs[5]=1062
 for(let j=0;j<cols;j++){
 let a=w,b=h,c=0,e=0,count=0,weight=0,sx=0,sy=0
 const col=[],row=[]
 for(let y=ys[r];y<ys[r+1];y++)for(let x=xs[j];x<xs[j+1];x++){
 let A=d[4*(y*w+x)+3]
 if(A<60)continue
 row[y]=(row[y]||0)+1;col[x]=(col[x]||0)+1;count++;weight+=A;sx+=x*A;sy+=y*A
 }
 for(let x=xs[j];x<xs[j+1];x++)if(col[x]>2){a=Math.min(a,x);c=Math.max(x,c)}
 for(let y=ys[r];y<ys[r+1];y++)if(row[y]>2){b=Math.min(b,y);e=Math.max(y,e)}
 if(!count||a>c||b>e)throw Error(id+' empty '+[r,j])
 cells.push({x0:xs[j],x1:xs[j+1],y0:ys[r],y1:ys[r+1],a,b,c,e,width:c+1-a,height:e+1-b,cx:sx/weight,cy:sy/weight,count})
 }
 }
 const layers=[],ratios=[]
 for(let i=0;i<cells.length;i++){
 const k=cells[i],group=cells.slice(i-i%12,i-i%12+12)
 let factor=fx?cell*.93/Math.max(k.width,k.height):Math.min(cell*.84/group[0].height,cell*.95/Math.max(...group.map(o=>Math.max(o.height,o.width))))
 let width=Math.round(factor*(k.x1-k.x0)),height=Math.round(factor*(k.y1-k.y0))
 let left=Math.round(cell*.5-((k.a+k.c)*.5-k.x0)*factor),top=Math.round(fx?cell*.5-((k.b+k.e)*.5-k.y0)*factor:cell*.94-(k.e-k.y0)*factor)
 let l=Math.max(0,-left),t=Math.max(0,-top)
 let input=await sharp(file+'.png').extract({left:k.x0,top:k.y0,width:k.x1-k.x0,height:k.y1-k.y0}).resize(width,height,{fit:'fill'}).extract({left:l,top:t,width:Math.min(cell-Math.max(0,left),width-l),height:Math.min(cell-Math.max(0,top),height-t)}).png().toBuffer()
 layers.push({input,left:i%cols*cell+Math.max(0,left),top:Math.floor(i/cols)*cell+Math.max(0,top)})
 if(i%12===0)ratios.push(k.height*factor/cell)
 }
 const sheet=sharp({create:{width:cell*cols,height:cell*rows,channels:4,background:'#00000000'}}).composite(layers)
 const raw=await sheet.webp({quality:93,effort:3}).toBuffer()
 fs.writeFileSync(file+'.webp',raw)
 await sharp(raw).resize(fx?440:450).flatten({background:'#554764'}).png().toFile(file+'.check.png')
 fs.writeFileSync(file+'.json',JSON.stringify({ratios,cells}))
 console.log(id,w,h,'transparent',Math.round(100*bg/w/h),'min',Math.min(...cells.map(c=>c.count)),ratios.map(v=>v.toFixed(2)))
}
;(async()=>{for(const i of process.argv.slice(2))try{await pack(i)}catch(e){console.log(e.message)}})()

