const heads08=[[58,62],[62,56],[62,59],[59,56],[54,63],[59,57],[60,59],[58,56],[54,60],[56,56],[62,62],[60,57],[60,53],[60,54],[60,61],[60,58],[55,63],[60,58],[60,58],[65,71],[60,56],[60,59],[60,58],[59,58],[60,55],[60,57],[63,55],[60,55],[60,55],[65,50],[63,56],[63,54],[67,54],[65,52],[66,54],[62,55],[62,52],[63,49]]
// Jacket, trousers, trim, weapon, gestures, range. Coordinates are in the 120-unit source grid.
const cast08=`ed7926 994324 202336 - spiral throw 0
55546b 29283d a480b1 blade pierce sky 1
23202c 393746 ec4274 - spiral orbit 0
53604a 242639 9aaca9 knife pierce eye 1
156a54 462c29 121929 blade sweep wheel 0
542f31 e596a4 ffabb1 - rake awaken 0
242740 23223c a32c32 - double smash 0
2d243e 242039 b393ec - pull seal 1
282431 241f28 e8e3de great crescent draw 0
302a38 322b38 fcfaff blade circle frost 1
ba2931 39578e ffca45 - stretch cannon 1
31563f 1c2927 952e39 twin cross nine 0
515926 957447 f6c551 hook toss constellation 1
38223d 6f397f e6ad42 - claw hunt 0
a2384e 353142 e9d3ca - ground heal 0
46513b 333c30 a8bd85 cane guard stitch 1
26232b 292832 f0ebe0 great whip roar 1
e69b61 335d89 5ecadb staff storm thunder 1
232536 202234 e2bc5c - kick blaze 0
e5a442 783d34 f3d78a - guard giant 0
bd8967 3b3949 977456 twin cross spin 0
f7ae32 342b26 fff1cb blade draw flash 0
3b2b26 3c3135 f18a28 blade tiger plunge 0
383346 332d43 c2995b hammer nail snap 1
232a40 252635 7965bd - hound shadow 1
e6d6c9 343043 3e3348 - slice shrine 1
292533 262631 b93643 - eye gaze 1
a13d3e 50573e a0ac75 - breathe giantorb 0
943348 252539 e5bbc0 knife focus lightning 0
6387a2 33465c f7f0df - snake serpent 1
38374c 393043 87a350 - absorb burst 1
843538 46292d bda385 - wall crush 1
b8a2c9 454055 d9d6ec - palm lions 0
e6e5dd 252632 68c6dd blade ice wings 1
eeeae6 222331 9c7e98 blade release petals 1
d58c61 303035 e86528 - flame sun 1
833544 262d32 647943 blade still wave 0
c7b194 ab967e 367382 cleaver ratio collapse 0`.split('\n').map(s=>s.split(' '))
const sheets08=Array.from({length:13},(_,k)=>{
 let e=document.createElement('span');e.className='pair'+k;document.body.append(e)
 let img=new Image();img.src=getComputedStyle(e).backgroundImage.slice(5,-2);e.remove();return img
})
const motions08={
 // front hand x/y, trailing hand x/y, body angle, leading knee lift
 spiral:[28,-12,17,-6,14,4],throw:[42,-39,-25,-4,21,9],pierce:[38,1,-22,-27,25,6],sky:[6,-62,-16,-3,-15,0],
 orbit:[24,-38,-30,-37,-4,19],eye:[13,-44,25,-12,4,0],sweep:[34,0,25,-6,19,3],wheel:[36,-47,24,-43,-9,13],
 rake:[32,-9,-28,-38,22,12],awaken:[-14,-48,32,-43,-18,14],double:[34,-28,26,-12,14,3],smash:[38,2,-30,-22,28,7],
 pull:[25,-26,2,-10,-10,0],seal:[12,-48,8,-31,-3,0],crescent:[34,-8,26,-12,22,0],draw:[28,-26,-21,0,23,5],
 circle:[25,-42,-26,-8,-9,3],frost:[0,-60,7,-50,-4,0],stretch:[59,-23,-28,-14,12,4],cannon:[70,-31,58,-25,21,12],
 cross:[23,-8,31,-37,13,0],nine:[38,-39,-35,-5,16,9],toss:[36,-30,-34,-13,16,7],constellation:[31,-52,-20,-42,-12,0],
 ground:[24,18,-22,-47,32,7],heal:[9,-33,6,-32,-10,0],guard:[14,-30,19,-24,-6,0],stitch:[37,-20,14,-42,6,4],
 whip:[41,-24,-23,-7,20,0],roar:[30,-46,-31,-34,10,12],storm:[16,-43,7,-9,7,0],thunder:[21,-59,-18,-8,-12,0],
 kick:[18,-34,-27,-23,-21,20],blaze:[-12,-40,-31,-10,-32,25],giant:[35,-4,-35,-4,-6,5],spin:[-31,-37,36,-8,22,16],
 flash:[36,-15,29,-10,32,0],tiger:[24,-48,19,-38,-8,6],plunge:[39,3,31,0,26,12],nail:[26,-34,20,-6,9,0],
 snap:[31,-21,-16,-43,5,0],hound:[18,-31,19,-34,11,0],shadow:[11,-17,14,-15,24,5],slice:[37,-27,-20,-5,6,0],
 shrine:[9,-36,6,-39,0,0],gaze:[6,-43,-19,-16,12,0],breathe:[12,-38,16,-33,21,0],giantorb:[39,-32,27,-26,24,10],
 focus:[14,-42,-12,-16,6,0],lightning:[42,-14,-30,-32,28,7],snake:[39,-33,12,-21,15,0],serpent:[48,-44,-31,-20,-8,14],
 absorb:[29,-24,12,-17,-10,2],burst:[39,-30,-24,-39,17,4],wall:[16,-45,22,-23,-5,0],crush:[24,-10,6,-23,16,0],
 palm:[33,-24,8,-15,10,4],lions:[38,-31,31,-17,22,9],ice:[30,-40,22,-32,9,2],wings:[31,-46,-34,-36,-13,18],
 release:[27,-8,-13,-13,3,0],petals:[20,-5,-21,-5,-3,0],flame:[35,-29,-28,-17,15,4],sun:[6,-63,-24,-24,-18,0],
 still:[17,-8,11,-4,0,0],wave:[37,-33,29,-32,12,10],ratio:[33,-13,9,-29,14,0],collapse:[34,12,25,5,31,6]
}
const seq08={idle:[16,1600],run:[12,600],jump:[15,940],hit:[10,590],attack:[20,900],special:[28,1390],ultimate:[36,1980]}
const mix08=(a,b,t)=>a+(b-a)*t
function pose08(i,key,t){
 const [, , ,weapon,s,u,ranged]=cast08[i],ult=key==='ultimate',tech=ult||key==='special',move=tech?(ult?u:s):i===18?'kick':weapon==='-'?'double':'sweep'
 const tau=Math.PI*2,w=Math.sin(t*tau),base=[19,-23,-9,-13,3,0]
 let p=base.slice(),lift=0,low=0,stride=0,back=0,spin=0,force=0,angle=-1.1
 if(key==='run'||(key==='attack'&&t<.25)){
 let a=t*tau*(key==='run'?1:4),v=Math.sin(a)
 stride=18*v;lift=4*Math.abs(v);back=13*Math.max(0,-Math.cos(a))
 p=[-23*v+4,-11-12*Math.max(0,-v),23*v,-10-12*Math.max(0,v),20,13*Math.max(0,Math.cos(a))];angle=-2.7
 }else if(key==='jump'){
 const j=Math.sin(Math.PI*Math.max(0,Math.min(1,(t-.14)/.68)))
 lift=32*j;low=10*Math.pow(Math.sin(t*Math.PI*3),2)*(1-j)
 p=[18+8*j,-17-30*j,-11-16*j,-13-14*j,low*2-5*j,17*j];back=9*j;stride=5*j
 }else if(key==='hit'){
 let h=Math.sin(Math.PI*Math.sqrt(t));p=[20,-20-20*h,-13,-12-28*h,-27*h,6*h];low=7*t*h;stride=4*h
 }else if(key==='idle'){p[1]+=2*w;low=1+w;angle+=w*.05}
 else{
 const dst=motions08[move],start=key==='attack'?.25:.04
 const wind=weapon==='-'?[-16,-10,19,-32,-13,4]:[-15,-44,7,-34,-16,2]
 if(['seal','shrine','hound','heal','focus','shadow','eye'].includes(move))wind.splice(0,5,24,-9,-20,-8,13)
 const keys=[[0,base],[start,base],[.31,wind],[.43,dst],[.54,dst],[.69,dst.map((v,k)=>v+[0,8,4,6,5,-1][k])],[.96,base],[1,base]]
 let n=1;while(keys[n][0]<t)n++
 let [a,x]=keys[n-1],[b,y]=keys[n];p=x.map((v,k)=>mix08(v,y[k],(t-a)/(b-a)))
 force=Math.max(0,Math.min(1,(t-.29)/.14,(.89-t)/.32))
 low=7*Math.sin(Math.PI*Math.min(1,t/.42))+(dst[1]>0?6*force:0)
 stride=force*6;angle=-1.1-1.55*Math.sin(Math.PI*Math.min(1,t/.42))+force*(dst[1]>-18?1.75:-.12)
 if(['spin','wheel','nine','orbit','blaze'].includes(move))spin=tau*Math.max(0,Math.min(1,(t-.11)/.35))
 if(ult&&dst[5]>6)lift=18*Math.sin(Math.PI*Math.max(0,Math.min(1,(t-.22)/.54)))
 }
 return {p,lift,low,stride,back,spin,force,angle,move}
}
function body08(c,i,key,t){
 const img=sheets08[i<14?i>>1:7+((i-14)>>2)]
 if(!img.naturalWidth)return
 const [hx,hy]=heads08[i],sw=img.width/4,sh=img.height/(i<14?2:4),sy=sh*(i<14?i%2:(i-14)%4)
 const [coat,pants,trim,weapon]=cast08[i].map((v,k)=>k<3?'#'+v:v),ink='#1b1422',skin='#ffc898'
 const {p,lift,low,stride,back,spin,force,angle,move}=pose08(i,key,t)
 const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.save();g.scale(c.width/168,c.height/168)
 g.translate(79,121+low-lift);g.rotate(spin);g.lineCap=g.lineJoin='round'
 const path=(pts,color,w)=>{g.beginPath();pts.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=color;g.lineWidth=w;g.stroke()}
 function line(a,b,color,w){path([a,b],ink,w+2.6);path([a,b],color,w);path([[a[0]-1,a[1]-1],[b[0]-1,b[1]-1]],'#ffffff29',w*.25)}
 function poly(v,col){g.beginPath();v.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fillStyle=col;g.fill();g.strokeStyle=ink;g.lineWidth=1.4;g.stroke()}
 function limb(a,b,side,size,col,end,bend){
 const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,q=side*Math.min(12,Math.sqrt(Math.max(0,bend*bend-d*d/4)))
 let mid=[a[0]+dx*.5-dy*q/d,a[1]+dy*.5+dx*q/d]
 line(a,mid,col,size);line(mid,b,end,size*.78);return mid
 }
 for(let side of [-1,1]){
 const kick=i===18&&side===1?force:0
 let foot=[side*(12+stride),33-low-(side===1?p[5]:back)]
 foot=[mix08(foot[0],43,kick),mix08(foot[1],move==='blaze'?-38:-12,kick)]
 limb([side*6,0],foot,-1,12,pants,pants,18)
 line([foot[0]-1,foot[1]],[foot[0]+6,foot[1]-kick*4],'#302432',7)
 }
 const a=p[4]*Math.PI/180,dx=22*Math.sin(a),dy=-22*Math.cos(a)
 function arm(side){
 let pt=side>0?[p[0],p[1]]:[p[2],p[3]],joint=[dx+side*9,dy+3]
 limb(joint,pt,1,9,coat,[10,18,20,35].includes(i)?skin:coat,13)
 if((side===1||weapon==='twin')&&!(i===1&&move==='sky')&&!(i===28&&key==='ultimate')){
 g.save();g.translate(...pt);g.rotate(side===1?angle:Math.PI-angle)
 if(weapon==='staff'||weapon==='cane')line([-26,0],[32,0],trim,3)
 else if(weapon==='hammer'){line([-5,0],[21,0],'#885439',3);line([20,-7],[20,7],'#867d88',7)}
 else if(weapon==='hook'){path([[0,0],[9,0],[19,6],[23,16]],ink,7);path([[0,0],[9,0],[19,6],[23,16]],'#ffd353',4)}
 else if(weapon!=='-'){
 let l=weapon==='knife'?17:weapon==='great'?49:37,b=weapon==='great'||weapon==='cleaver'?6:2.5
 line([-8,0],[8,0],trim,3);poly([[7,-b],[l-5,-b-2],[l,-b-5],[l-4,0],[7,b]],'#dbe9f4');line([7,-5],[7,5],'#cea35b',2)
 }g.restore()
 }
 line(pt,[pt[0]+2,pt[1]],skin,7)
 }
 arm(-1)
 g.save();g.rotate(a)
 poly([[-12,-23],[10,-23],[14,4],[-13,4]],coat)
 const robe=[8,9,15,16,23,26,33,34,36].includes(i)
 if(robe)poly([[-11,-6],[11,-6],[17,20],[-19,18]],pants)
 g.save();g.beginPath();g.rect(-11,-23,22,25);g.clip()
 g.drawImage(img,(hx-11)*sw/120,sy+hy*sh/120,22*sw/120,25*sh/120,-11,-23,22,25);g.restore()
 line([-11,-2],[11,-2],trim,3)
 g.translate(0,-22);g.rotate(-a*.55)
 const hw=[0,2,6,7,8,12,16,17,29].includes(i)?26:36
 g.beginPath();g.moveTo(-hw-9,-hy);g.lineTo(hw+9,-hy);g.lineTo(hw,-13);g.lineTo(16,1);g.lineTo(-15,1);g.lineTo(-hw,-13);g.closePath();g.clip()
 g.drawImage(img,0,sy,sw,hy*sh/120,-hx,-hy+1,120,hy);g.restore()
 arm(1)
 if(i===11){
 g.save();g.translate(dx+9,dy-6);g.rotate(-.12);line([-12,0],[7,0],'#533351',3);poly([[6,-2],[38,-2],[42,-4],[38,1],[6,1]],'#e9edf8');g.restore()
 }
 g.restore()
}
function render08(root,key,t){
 if(!root)return
 if(root.querySelector('.nukt')){paintNukt(root,key,t);return}
 const c=root.querySelector('.body08');if(!c)return
 const i=+c.dataset.hero,n=seq08[key][0],j=Math.max(0,Math.min(n-1,Math.floor(t*n)))
 if(c.dataset.pose===key+j)return
 body08(c,i,key,j/(n-1));c.dataset.pose=key+j
}
function actor08(i){return i===13?sprite(i):'<canvas width="420" height="420" class="sprite body08" data-hero="'+i+'"></canvas>'}
function gallery08(i=g.hero){
 if(busy)return
 pop6('Атлас движений · 0.8','<div id="choose08"><button aria-label="Назад">‹</button><select aria-label="Герой">'+legends.map((h,j)=>'<option value="'+j+'">'+(j+1)+' · '+h[0]+'</option>').join('')+'</select><button aria-label="Вперёд">›</button></div><div id="stage08"><div id="model08"></div><canvas id="fx08" width="800" height="400"></canvas><output></output></div><div id="moves07"></div><div id="play07"><button>Ⅱ Пауза</button><button>−1 кадр</button><button>+1 кадр</button><button>×1</button><button>Эффекты ✓</button></div>')
 const stage=$('stage08'),model=$('model08'),buttons=$('moves07'),[prev,sel,next]=$('choose08').children,[pause,minus,plus,speed,fx]=$('play07').children,ctx=$('fx08').getContext('2d')
 let key='ultimate',all=false,playing=true,effects=true,rate=1,time=0,last=performance.now()
 const order=['idle','run','jump','attack','hit','special','ultimate']
 function params(){return i===13?[clips07[key][2].length,clips07[key][1]]:seq08[key]}
 function render(){
 let [n,d]=params(),t=time/d,tech=key==='ultimate'||key==='special',ult=key==='ultimate'
 let name=tech?book[i][+ult]:clips07[key][0]
 stage.lastChild.textContent=name+' · '+(1+Math.floor(t*n))+' / '+n
 render08(model,key,t)
 const near=tech&&cast08[i][6]==='0'||key==='attack',k=Math.min(1,t/.4,(1-t)/.29)
 let x=tech||near?28+(near?36*k:0):50
 model.style.left=x+'%';ctx.clearRect(0,0,800,400)
 if(effects&&tech)magic(ctx,i,ult,t,x*8,235,660,78)
 }
 function play(v){playing=v;pause.textContent=v?'Ⅱ Пауза':'▶ Пуск'}
 function choose(j){
 i=(j+38)%38;sel.value=i;model.innerHTML=actor08(i);time=0;buttons.replaceChildren()
 for(let k of ['all',...order]){
 const b=document.createElement('button');b.textContent=k==='all'?'Весь цикл':k==='special'?book[i][0]:k==='ultimate'?book[i][1]:clips07[k][0]
 b.classList.toggle('hot',k===(all?'all':key))
 b.onclick=()=>{all=k==='all';key=all?'idle':k;play(true);choose(i)}
 buttons.append(b)
 }
 render()
 }
 prev.onclick=()=>choose(i-1);next.onclick=()=>choose(i+1);sel.onchange=()=>choose(+sel.value)
 pause.onclick=()=>play(!playing);fx.onclick=()=>{effects=!effects;fx.textContent=effects?'Эффекты ✓':'Без эффектов';render()}
 speed.onclick=()=>{rate=rate===1?.5:rate===.5?.25:1;speed.textContent='×'+rate}
 function step(n){play(false);let [len,d]=params();time=((Math.floor(time/d*len)+len+n)%len+.5)*d/len;render()}
 minus.onclick=()=>step(-1);plus.onclick=()=>step(1)
 function tick(now){
 if(!stage.isConnected||!$('modal').open)return
 if(playing){time+=Math.min(80,now-last)*rate
 if(time>=params()[1]){time=0;if(all)key=order[(order.indexOf(key)+1)%order.length]}
 render()}
 last=now;requestAnimationFrame(tick)
 }
 choose(i);requestAnimationFrame(tick)
}
