// Resolve every hit once. Playback reads snapshots, including the moment before pet assistance.
let events13=[]
function plan13(left,right){
 const u={...left},v={...right},events=[]
 for(let k=0;k<60&&u.hp>0&&v.hp>0;k++){
  const first=u.time<=v.time,x=first?u:v,y=first?v:u,prev=y.hp
  const res=strike(x,y),heroDmg=prev-y.hp,preA={...u},preB={...v}
  const assist=petMove(x,y)
  events.push({first,res,heroDmg,preA,preB,assist,left:{...u},right:{...v}})
 }
 return events
}
function next13(x){
 if(!busy||x!==a||!events13.length)return forecast13(x)
 const eta={}
 let count=0
 for(let k=turn;k<events13.length;k++){
  const e=events13[k]
  if(!e.first)continue
  count++
  if(e.left.fx>=0)eta[e.left.fx]??=count
 }
 return eta
}
function step(skip){
 if(!busy||turn>=events13.length)return
 const event=events13[turn++],{first,res,heroDmg,assist}=event
 a=event.preA;b=event.preB
 const heroHUD=skip?null:hudMarkup12()
 a=event.left;b=event.right
 const x=first?a:b,line=(first?'Вы':'Враг')+' · '+res

