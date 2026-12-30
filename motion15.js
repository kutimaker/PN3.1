// Articulated poses in 320-unit space. The two supplied sheets are texture sources.
const faces15=[520,885,1275,1655,2030,2413,512,890,1275,1652,2033,2412]
const chin15=[462,459,451,430,475,438,1125,1093,1100,1085,1107,1090]
const top15=[228,222,210,222,267,186,850,841,899,834,848,848]
const cloth15=['#312a35','#5691db','#353846','#8094b4','#30896e','#282533','#253241','#294659','#ede9ff','#563b36','#9cdddd','#b9394a']
const cache15=new Map()
for(let i=38;i<62;i++){
 const j=mage15(i)
 arts11.push([true,[0,3,5,6,9,10].includes(j),[3,6,9,10].includes(j)].map(close=>({kind:'mage',color:'#'+book[i][4],close})))
}
function stand15(i){return '<canvas class="sprite stand15" width="340" height="340" data-stand="'+i+'" aria-hidden="true"></canvas>'}
function measure15(i,full){
 const key=i+':'+full
 if(cache15.has(key))return cache15.get(key)
 const peak=peak15(i),j=mage15(i),image=$('sheet15-'+(+peak))
 if(!image.naturalWidth)return
 const y=full?(j<6?177:833):top15[j]-(peak&&j===8?32:0)
 const w=full?354:[246,250,259,216,241,229,237,249,221,249,248,216][j]
 const h=full?(j<6?550:546):chin15[j]-y+5
 const el=document.createElement('canvas');el.width=w;el.height=h
 const ctx=el.getContext('2d');ctx.drawImage(image,faces15[j]-w/2,y,w,h,0,0,w,h)
 // Key out only the connected parchment at the perimeter, preserving highlights.
 const pixels=ctx.getImageData(0,0,w,h),a=pixels.data,queue=[]
 function visit(n){
  const p=n*4
  if(a[p+3]&&a[p]>226&&a[p+1]>218&&a[p+2]>192&&a[p]-a[p+2]<48){a[p+3]=0;queue.push(n)}
 }
 for(let x=0;x<w;x++){visit(x);visit(w*(h-1)+x)}
 for(let k=0;k<h;k++){visit(k*w);visit(k*w+w-1)}
 for(let n of queue){visit(n-w);visit(n+w);if(n%w)visit(n-1);if(n%w!==w-1)visit(n+1)}
 if(!full){
  // Keep hair, ears and crowns, cutting off neighbouring effects and shoulder armour.
  const outline=[[.50,.48,.34],[.49,.45,.40],[.49,.42,.29],[.45,.43,.45],[.48,.47,.43],[.46,.39,.31],[.48,.43,.29],[.48,.43,.33],[.49,.48,.43],[.48,.42,.32],[.49,.43,.29],[.46,.40,.34]][j]
  for(let row=0;row<h;row++){
   const u=Math.max(0,(row/h-.55)*4),z=Math.min(1,u),b=Math.max(0,u-1)
   const edge=w*(outline[0]*(1-z)+outline[1]*(z-b)+outline[2]*b)
   for(let col=0;col<w;col++)if(Math.abs(col-w/2)>edge||(j===3&&peak&&row<h*.55&&Math.abs(col-w/2)>w*(.28+row/h*.39)))a[(row*w+col)*4+3]=0
  }
  // Transparent moat separates disconnected specks on the source sheets.
  const seed=Math.floor(h*.61)*w+Math.floor(w*.5),connected=new Uint8Array(w*h),stack=[seed]
  connected[seed]=1
  for(let v of stack)for(let k of [v-w,v+w,v-1,v+1]){
   if(connected[k]||!a[4*k+3]||Math.abs(k%w-v%w)>1)continue
   connected[k]=1;stack.push(k)
  }
  if(stack.length>w*h*.2)for(let v=0;v<w*h;v++)if(!connected[v])a[4*v+3]=0
 }
 ctx.putImageData(pixels,0,0)
 cache15.set(key,el);return el
}
function portraits15(){
 document.querySelectorAll('canvas[data-stand]:not([data-painted])').forEach(c=>{
  const i=+c.dataset.stand,s=measure15(i,true)
  if(!s)return
  const w=332*s.width/s.height
  c.getContext('2d').drawImage(s,(340-w)/2,4,w,332);c.dataset.painted='1'
 })
}
new MutationObserver(portraits15).observe(document.body,{subtree:true,childList:true})
window.addEventListener('load',portraits15)
function renderMage15(canvas,i,id){
 if(canvas.dataset.pose===String(id)&&canvas.dataset.mage===String(i))return
 const face=measure15(i,false);if(!face)return
 const j=mage15(i),orange=peak15(i),s=$('sheet15-'+(+orange)),ctx=canvas.getContext('2d')
 canvas.dataset.pose=id;canvas.dataset.mage=i
 const ink='#211924',cloth=orange?['#45292c','#252451','#1c2030','#fff0c1','#279c88','#271e2b','#3c202d','#6eb789','#8edbfc','#382643','#67d5fc','#b53040'][j]:cloth15[j]
 const color='#'+book[i][4],skin='#ffceab',pi=Math.PI
 const run=id<6||id>=30&&id<36,jump=id>=6&&id<12,hurt=id===14||id===15
 const ult=id>=48,skill=id>=42&&id<48,swing=id>=36,p=id%6
 const rhythm=Math.sin((p+.33)*pi/3)*(id>=30?-1:1),rise=jump?Math.sin(p*pi/5):0
 const extension=ult?[-.15,-.35,-.52,-.6,-.7,-.45,.36,1,.94,.72,.43,.09][id-48]:swing?[-.34,-.65,-.31,1,.79,.25][p]:0
 const charge=ult?Math.sin((id-48)*pi/11):skill?Math.sin(p*pi/5):0
 const sword=[3,6,9].includes(j),caster=[1,4,7,8,11].includes(j)
 const windup=ult?Math.sin((id-48)*pi/7):skill?Math.sin(p*pi/3):0
 const tilt=run?(id>=30?-.21:.3):hurt?-.38:jump?.15:extension*(sword?.46:caster?.09:.33)+.04*Math.cos(id)+(orange?.12:.06)*windup
 const hip=211+(caster?-14*charge:sword?6*charge:0)+(run?6*Math.cos(p*2*pi/3):jump?5-9*rise:hurt?8:swing?9*Math.abs(extension):3*Math.sin(id))
 ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();ctx.scale(canvas.width/320,canvas.height/320)
 ctx.translate(150,hip);ctx.lineCap='round';ctx.lineJoin='round'
 function line(x,y,u,v,w,c){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()}
 function limb(x,y,u,v,w,c){line(x,y,u,v,w+4,ink);line(x,y,u,v,w,c);line(x-2,y,u-2,v,2,'#ffffff48')}
 function polygon(points,style){
  ctx.beginPath();for(const [x,y] of points)ctx.lineTo(x,y)
  ctx.closePath();ctx.fillStyle=style;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=ink;ctx.stroke()
 }
 function orb(x,y,r,c){ctx.beginPath();ctx.arc(x,y,r,0,2*pi);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.stroke()}
 if([1,3,4,5,7,8,11].includes(j)||orange&&j===6){
  const trail=run?46:12+8*Math.sin(id)
  polygon([[-23,-65],[-48-trail,22],[-27-trail,13],[24,28],[24,-45]],cloth)
 }
 if(orange&&[6,7,8].includes(j)){
  for(let d of [-1,1]){
   ctx.save();ctx.scale(d,1);ctx.rotate(.14*Math.sin(id)+charge*.42)
   polygon([[20,-46],[57,-80],[117,-102],[90,-67],[102,-43],[69,-51],[62,-20],[30,-33]],j===6?'#863146':color)
   line(25,-43,96,-88,3,'#fff9');ctx.restore()
  }
 }
 for(const d of [-1,1]){
  const stride=run?rhythm*d:jump?d*.65:swing?extension*d*.5:0
  const x=d*(caster?17:sword?32:25)+stride*35,y=281-hip-(caster?charge*(d===1?25:13):0)-(run?Math.max(0,-stride)*31:jump?(d===1?30:13)*rise:swing&&d===-1?Math.abs(extension)*8:0)
  const kx=d*20+stride*19+Math.max(0,65-y)*.68
  limb(d*13,-2,kx,y*.48,24,j===0?'#fff4e2':cloth)
  limb(kx,y*.48,x,y,17,[1,3,4,8].includes(j)?skin:cloth)
  if([0,3,6,8,10].includes(j))limb((x+kx)/2,y*.75,x,y,18,orange?cloth:'#433545')
  limb(x,y,x+12,y+2,13,'#3a2b30');line(x-6,y-11,x+5,y-11,5,orange?color:'#d0a16a')
 }
 ctx.rotate(tilt)
 function arm(d){
  const style=[.02,-.72,-.23,.23,-.58,-.17,.42,-.5,-.18,.06,-.31,-.94][j]
  const sweep=(skill||ult)?(sword?(d===1?-1.9*windup:-.68*extension):caster?(d===1?-.24:-.44)*charge:((j===10||j===5)?-1.2*windup:.3*charge)):0
  const aim=sweep+(run?d*rhythm*1.2:jump?d*1.8:hurt?-1.2:swing?d===1?extension*(caster?1.37:1.44)-style*charge*(caster?.36:1)+(orange?.18:0):-.75-charge*.8:d*(.48+.17*Math.sin(id*.8)))
  const elbowX=d*25+Math.sin(aim)*33,elbowY=-56+Math.cos(aim)*33
  const bend=run?.93:jump?.27:hurt?-.77:swing?.55+Math.max(0,-extension):d*.72
  const u=elbowX+Math.sin(aim+bend)*32,v=elbowY+Math.cos(aim+bend)*32
  limb(d*24,-55,elbowX,elbowY,18,[0,2,9].includes(j)?skin:cloth)
  limb(elbowX,elbowY,u,v,15,[0,1,2,4,9].includes(j)?skin:cloth)
  ctx.save();ctx.translate(u,v);ctx.rotate(sword?(.35+extension*1.42-windup*1.1):(-aim+.65+(ult?charge*.62:0)))
  if(d===1&&[3,6,8,9].includes(j)){
   const w=j===6?14:5
   polygon([[-w,-6],[-w,-67],[1,-84],[w,-68],[w,-6]],j===6?'#36313c':orange?color:'#daeaf4')
   line(-w*.63,-12,0,-74,2,color);limb(-14,-7,14,-7,5,'#dbac53')
  }else if(d===1&&[1,7,11].includes(j)){
   limb(0,0,0,-34,5,'#fcd06a');orb(0,-37,10,color);orb(0,-37,5,'#fff5b1')
  }
  orb(0,0,9,[3,6,10].includes(j)?cloth:skin)
  for(let finger=-1;finger<=1;finger++)line(finger*4-1,0,finger*4+1,4,1.4,'#744232')
  if(orange)line(-6,7,6,7,3,color)
  if((skill||ult||[0,2,10].includes(j))&&d>0){
   ctx.shadowColor=color;ctx.shadowBlur=14;orb(2,0,8+charge*13,color);orb(4,-4,4+charge*6,'#fffbdc')
  }
  ctx.restore()
 }
 arm(-1)
 const base=chin15[j],len=[108,117,117,106,133,140,103,110,99,108,116,126][j]
 ctx.save();ctx.beginPath();ctx.moveTo(-27,-69);ctx.lineTo(27,-69);ctx.lineTo(32,7);ctx.lineTo(-32,7);ctx.closePath();ctx.clip()
 ctx.drawImage(s,faces15[j]-57,base,114,len,-32,-69,64,76);ctx.restore()
 limb(-27,3,27,3,7,'#443237');orb(0,3,5,'#ffcd62')
 if([1,3,4,8,11].includes(j)){
  const length=j===11?55:j===4?25:17
  polygon([[-28,4],[-44,length],[0,length+4],[40,length],[26,4]],cloth)
  for(let x=-2;x<=2;x++)line(x*11,7,x*16,length-1,2,'#25172e69')
  line(-39,length,34,length,2,orange?'#ffda73':'#fbf0cf')
 }
 if(j===0){limb(-26,-59,19,-52,10,'#fff6e5');limb(-26,-59,-77,-43+15*windup,9,'#ede5e6')}
 ctx.save()
 ctx.rotate(-tilt*.56+(hurt?-.17:0))
 const fh=119,fw=fh*face.width/face.height
 ctx.drawImage(face,-fw/2+3,-61-fh,fw,fh)
 ctx.restore();arm(1)
 ctx.restore()
}
// World-space trajectories are time-based. Damage belongs exclusively to the battle plan.
function spell15(c,i,key,t,g,soft,miss){
 const j=mage15(i),ult=key==='ultimate',basic=key==='attack',peak=peak15(i)
 const start=release11(i,key),k=clamp10((t-start)/Math.max(.01,g.hit-start)),p=g.p
 if(t<start-.16||p>.94)return
 const color='#'+book[i][4],power=(basic?.27:ult?1:.63)*(peak?1.15:1)*(soft?.73:1)
 c.save();c.translate(g.startX+(g.tx-g.startX)*k,g.startY+(g.ty-g.startY)*k)
 c.scale(g.side*g.size/320,g.size/320);c.globalAlpha=Math.min(1,(t-start+.16)*8,1-p)
 c.shadowColor=color;c.shadowBlur=soft?2:10;c.lineCap='round'
 const r=(28+power*76)*(t<start?(t-start+.16)*4:.55+p)
 function path(points,w,ink=color){
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.strokeStyle=ink;c.lineWidth=w;c.stroke()
 }
 if(ult&&peak){
  c.save();c.rotate(-t*6)
  for(let m=0;m<6;m++){c.rotate(Math.PI/3);path([[r*.78,0],[r,-r*.2],[r*1.07,0],[r,r*.2],[r*.78,0]],2,'#ffe8aa')}
  c.restore()
 }
 const n=basic?1:ult?(peak?12:8):peak?6:4
 if(ult&&(j===0||j===8)){
  c.save();c.scale(r/60,r/60)
  path([[-39,0],[-85,-49],[-19,-25],[3,-25],[25,-8],[52,-5],[37,8],[5,10],[34,24],[-10,20],[-38,7],[-80,47]],9)
  path([[-11,-13],[8,-9]],5,'#fff8bd');path([[20,7],[17,16],[12,8]],3,'white')
  c.restore()
 }
 if(j===0||j===4||j===8){
  for(let h=0;h<n;h++){
   const a=t*15+h*6.28/n
   const stream=Array.from({length:22},(_,v)=>[-v*(j===4?6:5),Math.sin(a-v*.29)*r*(v/20)])
   path(stream,8,color);path(stream,2,'#fff8cf')
  }
 }else if(j===5||j===10){
  for(let h=0;h<n;h++){
   c.rotate(6.28/n);const bolt=Array.from({length:9},(_,v)=>[v*r*.21,v?Math.sin(v*17+Math.floor(t*32)+h)*19:0])
   path(bolt,8);path(bolt,3,'white')
  }
 }else if([3,6,9].includes(j)){
  for(let h=0;h<n;h++){
   c.rotate((j===9?.34:2.4));const cut=[[-r*.72,-r],[0,0],[r*.65,r]]
   path(cut,j===6?18:9,j===3?color:'#281442');path(cut,4,color);path(cut,1,'white')
  }
 }else if(j===2){
  for(let h=0;h<n;h++){c.rotate(6.28/n);path([[-9,0],[0,-r*1.6],[12,0],[-9,0]],6);path([[0,0],[0,-r*1.4]],3,'white')}
 }else{
  c.rotate(t*(j===11?-6:9))
  for(let h=0;h<(j===11?12:n);h++){
   c.rotate(6.28/(j===11?12:n));path([[r*.7,0],[r,0]],4)
   if(j===1)path([[0,-r],[r*.58,r*.8],[-r*.95,-r*.31],[r*.95,-r*.31],[-r*.58,r*.8],[0,-r]],2)
   if(j===7)path([[r,0],[r*.75,r*.56],[0,r*.68]],5)
  }
  if(j===11)path([[0,-r*.77],[0,0],[r*.54,0]],5,'#fff7c1')
 }
 if(ult||peak){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.strokeStyle=color;c.lineWidth=4;c.stroke()}
 c.restore()
}
