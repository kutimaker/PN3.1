const sharp=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp'),fs=require('fs')
const {actors,ratio}=require('./metrics10.json')
async function get(i,extra){
 const file=extra?'assets/frames10/'+i+'.webp':i===13?'assets/sprites/nukt07.png':'assets/frames09/'+i+'.webp'
 const {data,info:{width:w,height:h}}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true})
 let parts={}
 for(const n of (extra?[8,9,10,15,16,24,25,26]:[12,16,17])){
 let scale=(extra?ratio[i]:i===13?.705:1)/actors[i],L=w/6,H=h/5,X=L*(n%6),Y=H*Math.floor(n/6),base=!extra&&i===13?([673,671,672][[12,16,17].indexOf(n)]-Y)/H:.88125
 let edge=[]
 for(let j=0;j<101;j++){
 let y=Math.round(Y+(base-j/100/scale)*H),limit=-50
 for(let x=Math.floor(L)-3;x>=0;x--){
 let k=(y*w+Math.round(X+x))*4
 if(data[k+3]>150&&data[k-1]>125&&data[k-5]>115){limit=Math.round(100*scale*(x/L-.5));break}
 }
 edge.push(limit)
 }
 parts[n+(extra?30:0)]=edge
 }
 return parts
}
;(async()=>{const result=[]
for(let i=0;i<38;i++)result.push({...await get(i,false),...await get(i,true)})
fs.writeFileSync('bounds11.json',JSON.stringify(result))})()
