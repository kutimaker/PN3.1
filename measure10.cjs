const fs=require('fs'),sharp=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp')
async function bounds(img,cols,rows,ids){
const {data,info:{width:w,height:h}}=await sharp(img).ensureAlpha().raw().toBuffer({resolveWithObject:true})
return ids.map(n=>{
const x0=Math.round(w*(n%cols)/cols),x1=Math.round(w*(1+n%cols)/cols),y0=Math.round(h*Math.floor(n/cols)/rows),y1=Math.round(h*(Math.floor(n/cols)+1)/rows)
let top=h,bot=0
for(let y=y0;y<y1;y++){let count=0
for(let x=x0;x<x1;x++)if(data[4*(y*w+x)+3]>100)count++
if(count>=3){top=Math.min(top,y);bot=y}
}
return +((bot-top+1)/(y1-y0)).toFixed(5)
})
}
;(async()=>{
const h=fs.readFileSync('builds/AshMoon-0.9.html','utf8')
const pets=await bounds(Buffer.from(h.split('.familiar{display:inline-block')[1].split('base64,')[1].split(')')[0],'base64'),3,1,[0,1,2])
const actors=[],ratio=[]
for(let i=0;i<38;i++){
const old=await bounds(i===13?'assets/sprites/nukt07.png':'assets/frames09/'+i+'.webp',6,5,[12,13,17])
const height=old[0]*(i===13?.705:1)
actors.push(+height.toFixed(4))
const file='assets/frames10/'+i+'.webp'
if(fs.existsSync(file)){
const m=await bounds(file,6,5,[0,5,6,11,12,17,18,29])
const standing=m.sort((a,b)=>a-b)[4]
ratio.push(+Math.min(1.24,Math.max(.80,height/standing)).toFixed(4))
}else ratio.push(null)
}
console.log({pets,actors,ratio})
fs.writeFileSync('metrics10.json',JSON.stringify({pets,actors,ratio}))
})()
