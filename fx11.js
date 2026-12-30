// A leading + marks physical contact. Each move owns a motif and an ink colour.
// Coordinates are mirrored once at the renderer boundary, including the trails.
const arts11=`kunai:ffd259 +rasengan:46dcff windstar:65eaff
violet:bb91ff +chidori:8adfff kirin:7fafff
heel:ff75be vanish:96eeff +orbit:69eaff
razor:b2cbea +raikiri:b5a4ff kamui:bc96ff
water:56c6ff +dance:ff6526 +sunwyrm:ff8f23
nails:ff679d blood:ff4181 +demon:ff337c
jab:60e0e6 +echo:48ffdd +blackflash:ff1747
highkick:bda1ff blue:358aff infinity:9c6eff
cleave:edfaff getsuga:66dfff +bankai:ff2444
ribbon:c5fcff snow:afffff whiteout:cbf8ff
sandal:ffbd60 pistol:ff9060 +king:ff4a32
steel:8df5a5 +onigiri:82ff99 +asura:ce7bff
hook:ffde62 boomerang:ffc04e zodiac:ffda60
paw:d7a1ff +uppercut:bc65ff +hunt:ca58ff
bash:ff9fb1 +rupture:ffa5cf seal:75ffb3
cane:f86b91 shield:ff3370 stitches:ff517c
teeth:ff7956 whip:ffae63 zabimaru:ff5531
staff:71e9ff weather:ffe071 zeus:ffdc35
lowkick:ffd084 +diable:ff7b16 +ifrit:46baff
hoof:ffc08b guard:ffc269 +monster:ff9c51
saws:b0edff +fangs:85e1ff +cyclone:65ceff
iaido:ffea8c +thunder:ffe343 +thunderbeast:ffdf4a
ember:ffad35 tiger:ff8234 +purgatory:ff5017
hammer:ff94b8 doll:ff8bc5 hairpin:ff549f
shadowkick:a894ff hounds:9572ff garden:ad7bff
talon:ff516a dismantle:ff4866 shrine:ff2c48
crow:ce698a moon:fa3255 amaterasu:ab3975
palm:ffb044 oil:ffa135 +odama:56dbff
edge:ff6376 sharingan:ff314b +spear:74dbff
coil:86e9df grip:7cf2da serpent:83fbea
elbow:ffaa4c karma:ff9849 burst:ff6233
grit:ffcb85 barrier:ffe1a1 burial:ffbd64
gentle:b6d6ff +bagua:a59dff +lions:59bcff
frost:90f6ff hyorin:6feaff +icewing:83ecff
petal:ffbedc senbon:ffa4cb kage:ff75c3
fist:ff8430 hiken:ff7024 entei:ffac26
tide:53c6ff calm:5cdfff +torrent:40cfff
machete:ffe198 +ratio:ffd157 +collapse:ffba37`.split('\n').map(row=>row.split(' ').map((s,j)=>{
 const [kind,hex]=s.replace('+','').split(':')
 return {kind,color:'#'+hex,close:j===0||s.startsWith('+')}
}))
const move11=(i,k)=>arts11[i][k==='ultimate'?2:k==='special'?1:0]
const targetPose11=(i,k)=>k==='attack'?39:k==='special'?45:[0,4,8,10,14,17,19,22,23,27,31,33,37].includes(i)?56:55
function release11(i,k){
 return move11(i,k).close?contact10(i,k):k==='ultimate'?.343:.32
}
function contact10(i,k){
 if(k==='attack')return .48
 return move11(i,k).close?(k==='ultimate'?choreo10[i][3]:.5):.685
}
function time10(i,k,t){
 const frames=poses10[i][k]
 if(!['attack','special','ultimate'].includes(k))return clamp10(t)
 const at=release11(i,k),j=frames.indexOf(targetPose11(i,k)),len=frames.length
 const hold=move11(i,k).close?.065:.095
 if(t<at)return j*t/(at*len)
 if(t<at+hold)return (j+(t-at)/hold)/len
 return (j+1+(len-j-1)*clamp10((t-at-hold)/(1-at-hold)))/len
}
function clock11(i,k,phase){
 let a=0,b=1
 for(let n=0;n<17;n++){const mid=(a+b)/2;if(time10(i,k,mid)<phase)a=mid;else b=mid}
 return (a+b)/2
}
// Scan the facing edges at the same world height. Ignore long VFX and the bases of cloaks.
function meeting11(i,j,key,soft){
 const u=targetPose11(i,key),edge=edges11[i][u],guard=edges11[j][j===13?17:16]
 const lift=key==='ultimate'?Math.min(.19,choreo10[i][2])*(soft?.25:1):0
 let span=0,height=.48
 for(let y=26;y<=74;y++){
  const a=edge[y-Math.round(lift*100)],b=guard[y]
  if(!(a>0&&b>0))continue
  const d=Math.min(49,a)+Math.min(21,b)-Math.abs(y-49)*.14
  if(d>span){span=d;height=y/100}
 }
 return {gap:Math.max(.31,Math.min(.555,span/100-.103)),height,lift}
}
function geometry11(i,j,k,t,sx,ex,floor,size,soft,miss){
 const {close,kind}=move11(i,k),hit=contact10(i,k),side=ex>sx?1:-1
 const meet=meeting11(i,j,k,soft),dist=Math.abs(ex-sx)
 const p=clamp10((t-hit)/(1-hit)),recoil=smooth10((p-.13)/.2)*(1-smooth10((p-.38)/.58))
 const evade=miss?smooth10((t-hit+.13)/.13)*(1-smooth10(p/.88)):0
 const target=ex+side*size*(miss?.3*evade:recoil*(soft?.038:.12))
 const rush=keyRush11(k,i,t,hit,soft)
 const reach=close?Math.max(0,dist-meet.gap*size):Math.min(dist*.11,size*.27)
 const retreat=clamp10((t-(close?.675:.745))/(close?.292:.24))
 const progress=(close?rush:smooth10(t/release11(i,k)))*(1-smooth10(retreat))
 const x=sx+side*reach*progress
 const jump=close?meet.lift*smooth10((t-hit+.19)/.16)*(1-smooth10((t-hit-.07)/.14))+(soft?0:.12)*Math.sin(retreat*Math.PI):0
 const y=floor-size*jump,ty=floor-size*(close?meet.height:.49)
 const tx=miss?ex:target-side*size*(close?.12:.09)
 const startX=x+side*size*(close?.28:kind==='pistol'?.12:.32)
 const startY=y-size*(kind==='entei'||kind==='windstar'?.88:kind==='sharingan'||kind==='moon'||kind==='kamui'||kind==='amaterasu'?.71:kind==='pistol'?.42:.51)
 return {x,y,target,tx,ty,startX,startY,p,side,progress,evade,hit,size,floor,close}
}
function keyRush11(k,i,t,hit,soft){
 const stop=hit-.025
 if(soft)return smooth10(t/stop)
 if(k==='ultimate'||i===21&&k==='special')return .31*smooth10(t/.205)+.69*smooth10((t-stop+.14)/.14)
 return .84*smooth10(t/(stop-.09))+.16*smooth10((t-stop+.09)/.09)
}
function paint11(c,i,key,t,G,soft,miss){
 const art=move11(i,key),kind=art.kind,col=art.color
 const {x,y,target,tx,ty,startX,startY,p,side,hit,size,floor,close}=G
 const ult=key==='ultimate',basic=key==='attack',start=release11(i,key)
 const q=clamp10((t-start)/Math.max(.02,hit-start)),charge=smooth10((t-start+.19)/.19)
 if(!charge||p>.89)return
 const tau=Math.PI*2,S=Math.sin,C=Math.cos,spin=t*tau*3
 const z=size*(basic?.155:ult?.272:.202),ink='#190f2a',white='#fff9e8'
 c.save();c.translate(startX,startY);c.scale(side*z,z)
 const D=(tx-startX)*side/z,H=(ty-startY)/z,ground=(floor-startY)/z
 c.lineJoin=c.lineCap='round'
 const fade=(soft?.69:1)*(1-smooth10((p-.39)/.5))
 c.globalAlpha=fade
 function at(X,Y,r,scale,fn){c.save();c.translate(X,Y);c.rotate(r);c.scale(scale,scale);fn();c.restore()}
 function path(pts,color,w,fill=false){
  c.beginPath();c.moveTo(pts[0],pts[1]);for(let n=2;n<pts.length;n+=2)c.lineTo(pts[n],pts[n+1])
  if(fill){c.closePath();c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.lineWidth=w;c.stroke()}
 }
 const poly=(a,b)=>path(a,b,0,true)
 function ellipse(X,Y,a,b,r,color,w=0,l=0,h=tau){
  c.beginPath();c.ellipse(X,Y,Math.abs(a),Math.abs(b),r,l,h)
  if(w){c.strokeStyle=color;c.lineWidth=w;c.stroke()}else{c.fillStyle=color;c.fill()}
 }
 const ring=(X,Y,R,color=col,w=.05)=>ellipse(X,Y,R,R,0,color,w)
 function glow(X,Y,r,color=col,alpha=.72){
  const g=c.createRadialGradient(X,Y,0,X,Y,r)
  g.addColorStop(0,color);g.addColorStop(.46,color+'80');g.addColorStop(1,color+'00')
  c.save();c.globalAlpha*=alpha;c.fillStyle=g;c.fillRect(X-r,Y-r,r*2,r*2);c.restore()
 }
 function ray(a,b,d,e,color=col,w=.07){
  const pts=[a,b,d,e];path(pts,color,w*2.7);path(pts,white,w)
 }
 function spark(X,Y,r,ang=0,color=white){
  at(X,Y,ang,r,()=>poly([0,-1,.09,-.1,.66,0,.09,.1,0,1,-.09,.1,-.66,0,-.09,-.1],color))
 }
 function bolt(a,b,d,e,seed=0,w=.055){
  const pts=[a,b],dx=d-a,dy=e-b,len=Math.hypot(dx,dy)||1
  for(let n=1;n<10;n++){
   const v=n/10,off=S(n*81+seed+t*27)*Math.min(.21,len*.09)
   pts.push(a+dx*v-dy/len*off,b+dy*v+dx/len*off)
  }
  pts.push(d,e);path(pts,col,w*3.6);path(pts,white,w)
 }
 function slash(r=1,ang=0,color=col){
  at(0,0,ang,r,()=>{
   c.beginPath();c.moveTo(-.54,-1.36);c.bezierCurveTo(.86,-.55,.92,.56,-.62,1.37);c.quadraticCurveTo(.58,.13,-.54,-1.36)
   c.fillStyle=color;c.fill()
   c.beginPath();c.moveTo(-.42,-1.22);c.quadraticCurveTo(1.14,0,-.47,1.18);c.lineWidth=.045;c.strokeStyle=white;c.stroke()
  })
 }
 function fire(X,Y,r,ang,color=col){
  at(X,Y,ang,r,()=>{poly([.74,0,.26,-.44,-.63,-.6,-.25,-.32,-1.5,-.49,-.96,-.14,-1.9,.09,-.64,.24,-.94,.53,.16,.38],color)
   poly([.6,0,-.27,-.25,-.07,-.08,-1.17,.07,-.02,.23],color===ink?'#843669':'#ffeb83')
   ellipse(.08,0,.35,.14,0,white)})
 }
 function orb(r,dark=false){
  glow(0,0,r*1.8);ellipse(0,0,r,r,0,dark?ink:col);ring(0,0,r,white,.042)
  for(let n=0;n<5;n++)ellipse(0,0,r*1.14,r*.46,n*1.25+spin,n%2?white:col,.038,n*.8,n*.8+4.3)
  if(!dark){glow(0,0,r*.96,white);spark(0,0,r*.71,spin)}
 }
 function flower(X,Y,a,r){
  at(X,Y,a,r,()=>{ellipse(0,0,.98,.42,0,col);ellipse(-.12,-.1,.58,.14,0,'#ffefe9')})
 }
 function eye(r,n){
  at(0,0,spin*.45,r,()=>{ellipse(0,0,1,1,0,'#c31435');ring(0,0,1,ink,.08);ring(0,0,.65,ink,.05)
   for(let j=0;j<n;j++){c.rotate(tau/n);ellipse(.65,0,.19,.16,0,ink);poly([.8,0,.55,.13,.54,.42],ink)}
   ellipse(0,0,.25,.25,0,ink)})
 }
 function beast(type,r,flip=1){
  at(0,0,0,r,()=>{
   c.scale(1,flip)
   const wolf=type==='hounds'||type==='garden',cat=['tiger','lions','hunt','uppercut'].includes(type)
   const tone=wolf?'#291c50':col
   if(wolf){
    const stride=S(spin*2+flip)*.56
    poly([-.25,.12,-1.05,-.12,-2.1,-.19,-3,-.53,-2.41,-.08,-3.27,.02,-2.23,.31,-1.44,.45,-.45,.37],tone)
    poly([-.58,.29,-.38,.6,.66+stride,.76,.46+stride,.61,-.16,.39],tone)
    poly([-1.74,.22,-2.26,.45,-2.45-stride,.78,-2.25-stride,.76,-1.3,.3],tone)
    path([-2.48,-.27,-1.91,-.16,-1.05,-.09,-.51,-.27],col,.06)
   }
   poly([-1,.44,-.65,-.13,-.97,-.84,-.33,-.52,-.14,-.82,.07,-.4,.42,-.3,.62,-.08,1,.01,.93,.2,.42,.27,.85,.46,.1,.51,-.49,.27],tone)
   path([-.85,-.67,-.31,-.35,.29,-.23,.62,-.04,.94,.04],white,.054)
   poly([.17,-.2,.49,-.12,.23,-.03,-.02,-.18],ink);ellipse(.27,-.12,.086,.042,0,'#fff798')
   poly([.39,.2,.51,.37,.6,.18,.7,.3,.79,.17],white)
   if(!wolf&&!cat){
    path([.07,-.29,-.64,-.87,-1.04,-.82,-1.44,-1.2],white,.065)
    path([.64,.1,1.09,.29,.67,.75,-.4,.63],white,.038)
    for(let j=0;j<5;j++)poly([-.1-j*.22,-.19,-.8-j*.21,-.68,-.37-j*.22,.08],col)
   }
   if(cat)for(let j=0;j<3;j++)path([-.53,.04+j*.12,-.18,.13+j*.09],ink,.056)
  })
 }
 function palm(r,color=col){
  at(0,0,-.14,r,()=>{
   poly([-1,-.32,-.31,-.68,.5,-.71,.93,-.34,.8,.54,.16,.76,-.82,.45],color)
   for(let j=0;j<4;j++){
    const Y=-.51+j*.32;ellipse(.55,Y,.37,.21,-.12,ink);ellipse(.51,Y-.04,.33,.158,-.12,color);path([.49,Y-.14,.67,Y-.14],white,.043)
   }
   path([-.34,-.33,.2,-.04,.11,.32,-.43,.26],ink,.09)
  })
 }

 const animals=['kirin','sunwyrm','zabimaru','thunderbeast','tiger','hounds','garden','serpent','hyorin','icewing','torrent','lions'].includes(kind)
 const boltType=['chidori','raikiri','spear','weather','zeus','kirin','thunder','thunderbeast'].includes(kind)
 const cutType=['kunai','violet','razor','water','cleave','ribbon','steel','hook','cane','teeth','saws','iaido','ember','edge','frost','petal','tide','machete','dance','getsuga','bankai','onigiri','asura','fangs','cyclone','purgatory','dismantle','shrine','ratio','collapse'].includes(kind)
 const flame=['blood','demon','dance','diable','ifrit','purgatory','amaterasu','oil','hiken','entei','ember','fist'].includes(kind)
 const groundMove=['grit','barrier','burial','rupture','collapse','garden','hounds','calm','guard','monster'].includes(kind)
 const ether=['kamui','infinity','blue','karma','moon','sharingan','seal','stitches','shield'].includes(kind)
 const petals=kind==='senbon'||kind==='kage'||kind==='petal'
 const arc=kind==='entei'?1.45:kind==='windstar'?1.04:kind==='boomerang'?1.6:kind==='zeus'||kind==='kirin'?2.2:kind==='oil'?.95:kind==='vanish'?.7:0
 function point(u){
  const wave=S(Math.PI*u)
  return [D*u,H*u+wave*(groundMove?(ground-(kind==='hounds'?1.02:.48)):animals?.49*S(8*u):-.24)-arc*wave]
 }
 // Draw the charge, flight and impact on a single continuous clock.
 if(t<start){
  c.save();c.globalAlpha*=charge
  glow(0,0,charge*(basic?.68:1.2))
  if(boltType)for(let a=0;a<4;a++)bolt(0,0,C(a*1.57+spin)*.76,S(a*1.57+spin)*.76,a)
  else if(ether||!close)for(let j=0;j<3;j++)ellipse(0,0,1.1-charge*.6,.45,spin+j*2,col,.04,0,4.9)
  else if(cutType)slash(.35+.22*charge,-1.3+charge*.85)
  else spark(0,0,.64,spin*.4)
  c.restore()
 }
 if(t>=start&&p<.42){
  c.save();c.globalAlpha*=1-smooth10(p/.42)
  if(kind==='vanish'&&q>.28&&q<.74)c.globalAlpha*=.16
  const [X,Y]=point(close?1:q)
  if(!close){
   const trail=Math.min(q,.57)
   for(let lane=0;lane<3;lane++){
    const pts=[]
    for(let n=0;n<=19;n++){
     const [a,b]=point(q-trail*(1-n/19))
     pts.push(a,b+(lane-1)*(.075+S(n*.38+spin)*.086))
    }
    c.save();c.globalAlpha*=lane?.66:.3
    path(pts,lane===1?white:col,lane===0?.29:.045);c.restore()
   }
   if(boltType)bolt(0,0,X,Y,3)
   if(kind==='pistol'||kind==='grip'||kind==='whip'){
    for(let j=0;j<16;j++){let [a,b]=point(q*j/16),[d,e]=point(q*(j+1)/16)
     path([a,b,d,e],kind==='pistol'?'#ef986c':j%2?white:col,kind==='pistol'?.48:.27)
     if(kind==='whip')poly([a,b,a-.22,b-.42,d,e],white)}
   }
   if(animals){
    const shadow=kind==='hounds'||kind==='garden'
    const top=[],under=[],detail=[]
    for(let n=0;n<=40;n++){
     const u=q-Math.min(q,.61)*n/40,[a,b]=point(u)
     const taper=(1-n/40)**.72,offset=.4*taper
     top.push(a,b-offset*(1.06+.21*S(2*n+spin)))
     under.unshift(a,b+offset)
     detail.push(a,b+.19*taper*S(11*u+spin))
    }
    c.save();c.globalAlpha*=.9
    poly(top.concat(under),shadow?'#231636':col)
    path(top,shadow?col:white,.034);path(under,shadow?'#6c3cd4':'#3369b2',.044)
    path(detail,shadow?'#714ac2':white,.062)
    c.restore()
   }
   if(animals||flame||petals||groundMove||kind==='crow'){
    for(let n=1;n<24;n++){
     const u=q-n*.023;if(u<0)break
     const [a,b]=point(u),r=1-n/25,j=S(n*6.81+spin)
     if(petals)flower(a,b+j*.69,spin+n,.17*r)
     else if(kind==='crow')at(a,b+j*.82,n*.31,.21*r,()=>poly([-1,-1,0,-.25,1,-1,.42,0,0,.33,-.61,0],ink))
     else if(flame)fire(a,b+j*.25,r*.61,j*.4,kind==='amaterasu'?ink:col)
     else if(animals&&kind!=='hounds'&&kind!=='garden'){
      if(n%2)poly([a,b-r*.18,a-r*.53,b-r*(.68+j*.14),a-r*.19,b-r*.21],n%3?col:white)
      ellipse(a,b,r*.23,r*.3,-.48,white,.018,.11,1.44)
     }
     else ellipse(a,b+j*.21,.16*r,.13*r,0,col)
    }
   }
  }
  at(X,Y,0,1,()=>{
   glow(0,0,ult?1.27:.87,col,.54)
   if(basic){
    const tilt=[-.62,.2,-.48,.32,.76,-.6,.02,-.93,1.08,-.2,.71,.1,-.8,.4,.08,-.5,.15,-.82,.94,-.32,.42,-.54,.89,.14,-.55,.64,.28,-.16,.84,-.79,-.21,.03,.38,.68,-.57,.56,.31,-.98][i]
    if(cutType)slash(1.08,tilt)
    else if(['nails','paw','talon'].includes(kind)){for(let n=0;n<3;n++)at(-n*.25,n*.14,tilt,.83,()=>slash())}
    else if(['heel','sandal','highkick','lowkick','shadowkick'].includes(kind)){slash(1.22,tilt);slash(.88,tilt-.12,white)}
    else if(kind==='staff'||kind==='hammer')bolt(-1,-.9,.32,.3,i)
    else if(kind==='gentle'||kind==='palm'||kind==='coil'){ring(0,0,.67);ring(0,0,.52,white)}
    else if(kind==='grit'||kind==='hoof'||kind==='bash')for(let n=0;n<6;n++)at(0,0,n*tau/6,1,()=>poly([.12,0,1,.23,.7,-.2],col))
    else if(kind==='crow')for(let n=0;n<5;n++)at(.65*C(n),.6*S(n),n,.48,()=>poly([-1,-1,0,-.15,1,-1,0,.36],ink))
    else{spark(0,0,1.25,tilt,col);spark(0,0,.78,tilt+.55)}
    if(petals||flame||['tide','water','frost'].includes(kind))for(let n=0;n<7;n++)flower(C(n)*.97,S(n)*.97,n+spin,.2)
    // Details at the contact point follow the weapon or fighting style.
    switch(kind){
     case 'kunai':poly([-.97,.17,.21,-.26,.94,-.16,.24,.08],white);break
     case 'violet':bolt(-1.5,.59,.42,-.4,11,.023);break
     case 'heel':ellipse(-.21,0,1.3,.51,-.83,col,.073,1.7,5.8);break
     case 'razor':ray(-1.33,.31,.61,-.06,col,.042);break
     case 'water':ellipse(-.34,-.14,.8,1.07,.44,white,.055,3.5,6.6);break
     case 'nails':fire(-.38,.1,.49,-1.15);break
     case 'jab':ring(-.48,.06,.58,white);ring(-.97,.12,.39);break
     case 'highkick':orb(.34,true);break
     case 'cleave':slash(.84,tilt+.34,ink);break
     case 'ribbon':for(let n=0;n<6;n++)spark(C(n),S(n),.24,n);break
     case 'sandal':ellipse(-.35,.08,1,.29,-.57,white,.08);break
     case 'steel':slash(.97,-.91,white);slash(.83,.89);break
     case 'hook':ellipse(0,0,.65,.65,0,col,.16,0,4.6);break
     case 'paw':for(let n=0;n<3;n++)spark(-.22*n,.25*n,.42,spin);break
     case 'bash':path([-1,.51,-.24,.21,-.36,.06,.25,-.27,.36,-.91],ink,.11);break
     case 'cane':path([-1,-.51,.39,-.07,-1,.28],col,.12);break
     case 'teeth':for(let n=0;n<4;n++)poly([-.14,n*.31-.52,.43,n*.31-.67,.22,n*.31-.35],white);break
     case 'staff':orb(.29);break
     case 'lowkick':fire(-.29,.08,.7,-.59);break
     case 'hoof':ellipse(.12,.27,.18,.32,.5,ink);ellipse(-.27,.22,.16,.32,-.24,ink);break
     case 'saws':slash(.97,-1.16);break
     case 'iaido':bolt(-1.76,.24,.7,-.04,18,.039);break
     case 'ember':fire(-.52,.06,.65,-.81);break
     case 'hammer':for(let n=-1;n<=1;n++)ray(-.71,n*.2,.43,n*.45,white,.03);break
     case 'shadowkick':slash(.97,tilt+.16,ink);break
     case 'talon':ray(.11,-1.07,-.34,1.14,col,.028);break
     case 'crow':eye(.32,3);break
     case 'palm':fire(-.45,.03,.65,0);break
     case 'edge':spark(.21,-.22,.86,tilt+.14);break
     case 'coil':ellipse(0,0,1,.37,tilt,col,.11);break
     case 'elbow':path([-.92,0,-.3,-.23,.17,0,-.3,.27,-.92,0],ink,.18);break
     case 'grit':for(let n=0;n<14;n++)ellipse(-n*.09,.49*S(n+.8),.069,.063,0,col);break
     case 'gentle':for(let n=0;n<8;n++)at(0,0,n*.785,1,()=>ray(.71,0,.96,0,white,.024));break
     case 'frost':for(let n=0;n<5;n++)at(0,0,n*1.25,1,()=>poly([0,-.07,.97,-.27,.31,.14],white));break
     case 'petal':flower(.28,-.21,tilt,.5);break
     case 'fist':fire(-.18,0,.91,-.19);break
     case 'tide':slash(1.21,tilt+.16,white);break
     case 'machete':for(let n=0;n<11;n++)path([n*.18-.9,.02,n*.18-.9,n===7?-.65:-.17],n===7?white:col,.045);break
    }
   }else if(animals){
    if(kind==='hounds'||kind==='lions')for(let n of [-1,1])at(n*.33,n*.41,n*-.11,.72,()=>beast(kind,1))
    else beast(kind,ult?1:.82)
    if(kind==='kirin'||kind==='thunderbeast')bolt(-1.42,-1.6,.44,.12,6)
    if(kind==='icewing')for(let n=0;n<6;n++)at(0,0,n*.27,1,()=>poly([0,0,-1.9,-.6,-.4,-.43],'#d6faff'))
   }else if(boltType){
    for(let n=0;n<5;n++)bolt(-.21,0,C(n*1.25+spin)*1.03,S(n*1.25+spin)*1.03,n)
    if(kind==='zeus'||kind==='weather'){
     for(let n=-2;n<3;n++)ellipse(n*.31,-1.34+.09*n*n,.51,.38,0,n%2?'#3a345e':'#625878')
     bolt(0,-1.22,.14,.28,12,.11)
    }
    if(kind==='spear')ray(-1.64,.36,.83,-.21)
    if(kind==='raikiri')slash(.96,-.92)
    if(kind==='thunder')ray(-2.61,.24,.92,-.1)
   }else if(kind==='windstar'||kind==='boomerang'||kind==='zodiac'){
    const n=kind==='zodiac'?5:kind==='boomerang'?2:4
    at(0,0,spin*2,1,()=>{for(let j=0;j<n;j++){
     c.rotate(tau/n);poly([0,-.23,1.48,-.33,.62,.14,0,.39],col);poly([.16,-.06,1.4,-.31,.29,.17],white)
    }});orb(.45)
   }else if(kind==='rasengan'||kind==='odama'||kind==='vanish'||kind==='blue'||kind==='kamui'||kind==='karma'||kind==='infinity'){
    orb(kind==='odama'?1.03:kind==='vanish'?.38:.69,ether)
    if(kind==='infinity'||kind==='kamui')for(let j=0;j<18;j++)spark(C(j*2+spin)*1.24,S(j*2+spin)*1.05,.15,j)
    if(kind==='karma')for(let j=0;j<4;j++)at(0,0,j*1.57,.8,()=>poly([0,-1.42,.31,0,0,-.6,-.3,0],ink))
   }else if(kind==='sharingan'||kind==='moon')eye(.72,3)
   else if(kind==='pistol'||kind==='king'||kind==='monster'||kind==='burst'){
    palm(kind==='king'?1.26:.88,kind==='king'?ink:kind==='pistol'?'#ee986e':col)
    if(kind==='burst'||kind==='king')for(let n=0;n<5;n++)bolt(0,0,C(n*1.25)*1.31,S(n*1.25)*1.21,n)
   }else if(kind==='blackflash'||kind==='echo'){
    for(let n=0;n<7;n++){let a=n*.898+spin*.18;bolt(0,0,C(a)*1.44,S(a)*1.44,n,.08);if(kind==='blackflash')path([0,0,.75*C(a+.12),.75*S(a+.12),1.44*C(a),1.44*S(a)],ink,.08)}
    if(kind==='echo')ring(-.45,.1,.71,white)
   }else if(kind==='doll'||kind==='hairpin'){
    for(let j=-2;j<=2;j++)at(-Math.abs(j)*.14,j*.26,-j*.19,.72,()=>{ray(-.89,0,.48,0);ray(-.8,-.15,-.8,.15);spark(.48,0,.22)})
   }else if(petals||kind==='seal'){
    for(let j=0;j<25;j++)flower(C(j*2.4+spin)*Math.sqrt(j/24),S(j*2.4+spin)*Math.sqrt(j/24),spin+j,.17)
    if(kind==='seal')path([0,-.8,.42,0,0,.8,-.42,0,0,-.8],white,.1)
   }else if(flame){
    if(kind==='entei'||kind==='oil'||kind==='hiken')orb(kind==='entei'?.95:.47)
    for(let j=0;j<7;j++)fire(.22*C(j),.49*S(j),.75+.18*S(spin+j),kind==='amaterasu'?-1.57:kind==='ifrit'?spin+j*.9:j*.18-.54,kind==='amaterasu'?ink:col)
    if(kind==='ifrit'||kind==='diable'||kind==='dance')slash(1.2,spin,white)
   }else if(kind==='stitches'||kind==='shield'||kind==='shrine'||kind==='ratio'){
    for(let j=-3;j<=3;j++){const Y=j*.34;ray(-.92,Y,.92,Y-.42,col,.023);if(kind!=='ratio')ray(Y,-.91,Y+.34,.91,col,.022)}
    if(kind==='ratio')ray(.37,-1.1,.37,.99)
   }else if(groundMove||kind==='whiteout'||kind==='snow'){
    for(let j=-3;j<=3;j++){
     const Y=ground-H,r=.86+.46*C(j*3+spin)
     poly([j*.23-.2,Y,j*.26,Y-r*1.74,j*.23+.21,Y],col);path([j*.23-.19,Y,j*.26,Y-r*1.74],white,.04)
    }
    if(kind==='calm'||kind==='guard')ellipse(0,.22,1.28,.42,0,white,.055)
   }else if(kind==='orbit'||kind==='bagua'||kind==='cyclone'){
    for(let j=-2;j<=2;j++)ellipse(0,j*.36,1.07,.32,kind==='cyclone'?.84:.08,j%2?col:white,.063,spin+j,spin+j+5)
    if(kind==='bagua')ring(0,0,1.08)
   }else{
    const n=({asura:9,onigiri:3,fangs:2,hunt:4,uppercut:3,dismantle:5,bankai:2,grip:3,whip:2})[kind]||1
    for(let j=0;j<n;j++)slash(kind==='getsuga'?1.29:1-j*.038,(j-(n-1)/2)*(kind==='fangs'?1.4:.47)+(kind==='uppercut'?-1.36:kind==='bankai'?.59:0),j%2?white:col)
   }
  })
  c.restore()
 }

 if(t>=hit&&!miss&&p<.82){
  const k=clamp10(p/.73),r=Math.sqrt(k)
  c.save();c.translate(D,H);c.globalAlpha*=1-smooth10(k)
  glow(0,0,1.3+r*.8,col,.66)
  if(!soft){
   for(let n=0;n<(ult?23:11);n++){
    const a=n*2.4+i*.19,d=.21+r*(1.15+n%5*.25)
    const X=C(a)*d,Y=S(a)*d+k*k*.63
    if(petals)flower(X,Y,a+spin,.18)
    else if(kind==='whiteout'||kind==='snow'||kind==='icewing')spark(X,Y,.24,a)
    else if(boltType&&n%3===0)bolt(.1,.1,X,Y,n)
    else if(groundMove)poly([X,Y,X+.16,Y-.17,X+.12,Y+.1],col)
    else path([X,Y,X+C(a)*(.16+.44*(1-k)),Y+S(a)*(.16+.44*(1-k))],n%3?col:white,.033+.032*(n%3))
   }
   if(kind==='kage')for(let n=-4;n<=4;n++)at(n*.42,1.24,0,.66,()=>poly([-.14,0,0,-3.4,.14,0],white))
   if(kind==='shrine')for(let n=-2;n<=2;n++)ray(-1.6,n*.53+.23,1.6,n*.53-.66,col,.028)
   if(kind==='infinity')for(let n=0;n<66;n++)spark(C(n*2)*n*.043,S(n*2)*n*.032,.084,n)
   if(kind==='burial'||kind==='rupture'||kind==='collapse')for(let n=-4;n<5;n++)path([0,ground-H,n*.25,ground-H-.1,n*.37,ground-H+.16,n*.49,ground-H+.07],ink,.064)
  }
  if(k<.55){spark(0,0,(1-k/.55)*(soft?.66:1.63),i*.63);ring(0,0,.1+r*1.83,col,.085*(1-k))}
  c.restore()
 }
 c.restore()
}
function stopMotion(){
 cancelAnimationFrame(animId)
 const fx=$('effects');fx.getContext('2d').clearRect(0,0,fx.width,fx.height)
 for(const node of [$('left'),$('right'),$('petArt')]){
  render08(node,'idle',0);node.style.translate='';node.style.filter='';node.style.zIndex=''
 }
}
function posePair11(f,v,i,j,key,t,g,soft,miss){
 render08(f,key,t)
 if(miss&&t>=g.hit-.13)render08(v,'jump',clamp10((t-g.hit+.13)/(1-g.hit+.13)))
 else if(g.p>.14)render08(v,'hit',clamp10((g.p-.14)/.86))
 else body10(v.firstChild,j,j===13?17:16)
}
function animateMove(actor,first,amount,miss,delay,line){
 stopMotion()
 const canvas=$('effects'),ctx=canvas.getContext('2d')
 const f=$(first?'left':'right'),v=$(first?'right':'left'),i=actor.i,j=+(v.firstChild.dataset.hero)
 const key=actor.cast===2?'ultimate':actor.cast?'special':'attack',hit=contact10(i,key)
 const begin=performance.now()
 let shown=false,w=0,h=0,sx,ex,size,floor
 f.style.zIndex='2';v.style.zIndex='1'
 $('flash').textContent=actor.cast?(actor.cast===2?'★ ':'')+book[i][actor.cast-1]:''
 function frame(now){
  const t=clamp10((now-begin)/delay)
  if(!shown&&t>=hit){shown=true;hud();$('flash').textContent=line}
  if(t>=1){stopMotion();return}
  if(!w||w!==canvas.clientWidth||h!==canvas.clientHeight){
   w=canvas.clientWidth;h=canvas.clientHeight
   const factor=Math.min(1.5,devicePixelRatio,1420/Math.max(1,w))
   canvas.width=Math.round(w*factor);canvas.height=Math.round(h*factor);ctx.scale(factor,factor)
   sx=f.offsetLeft;ex=v.offsetLeft;size=f.offsetWidth;floor=f.offsetTop+f.offsetHeight
  }
  const g=geometry11(i,j,key,t,sx,ex,floor,size,soft10,miss)
  f.style.translate=(g.x-sx)+'px '+(g.y-floor)+'px'
  v.style.translate=(g.target-ex)+'px 0'
  posePair11(f,v,i,j,key,t,g,soft10,miss)
  if(first&&actor.petProc&&!soft10)$('petArt').style.translate=g.progress*42+'px '+(-g.progress*29)+'px'
  ctx.clearRect(0,0,w,h)
  if(size>0)paint11(ctx,i,key,t,g,soft10,miss)
  if(g.p>0){
   ctx.save();ctx.globalAlpha=Math.min(1,2*(1-g.p));ctx.font='bold '+Math.max(17,size*.16)+'px Georgia';ctx.textAlign='center'
   const label=miss?'Уход':amount>0?'−'+amount:'Щит',y=floor-size*.93-24*g.p
   ctx.strokeStyle='#251321';ctx.lineWidth=4;ctx.strokeText(label,g.target,y);ctx.fillStyle='#fff2c5';ctx.fillText(label,g.target,y);ctx.restore()
  }
  animId=requestAnimationFrame(frame)
 }
 frame(begin)
}
// Both the atlas and hero card run the same two-actor playback as the arena.
function preview11(c,f,v,i,key,t,effects,soft){
 const host=c.parentNode,w=host.clientWidth,h=host.clientHeight
 if(!w||!h)return
 const W=Math.round(w*1.5),H=Math.round(h*1.5)
 if(c.width!==W||c.height!==H){c.width=W;c.height=H}
 const ctx=c.getContext('2d');ctx.setTransform(1.5,0,0,1.5,0,0);ctx.clearRect(0,0,w,h)
 const combat=['attack','special','ultimate'].includes(key)
 const size=combat?Math.min(w*.325,h*.55):Math.min(w*.55,h*.64),floor=h*.84,j=+v.firstChild.dataset.hero
 function place(el,id,X,Y){
  let d=size/bodyHeights10[id]
  el.style.width=d+'px';el.style.left=(X-d*.5)+'px';el.style.top=(Y-d*.88125)+'px'
 }
 v.hidden=!combat
 if(!combat){place(f,i,w/2,floor);render08(f,key,t);return}
 const g=geometry11(i,j,key,t,w*.21,w*.79,floor,size,soft,false)
 place(f,i,g.x,g.y);place(v,j,g.target,floor)
 posePair11(f,v,i,j,key,t,g,soft,false)
 if(effects)paint11(ctx,i,key,t,g,soft,false)
}
function demo(ult){
 const id=++reel,i=g.hero,canvas=$('demo'),begin=performance.now(),key=ult?'ultimate':'special'
 $('dname').textContent=book[i][+ult]
 function frame(now){
  if(id!==reel||!canvas.isConnected||!$('modal').open)return
  const t=clamp10((now-begin)/times10[key])
  preview11(canvas,$('caster'),$('rival11'),i,key,t,true,soft10)
  if(t<1)requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
function preview6(i){
 requestAnimationFrame(()=>{if($('caster'))preview11($('demo'),$('caster'),$('rival11'),i,'special',0,false,soft10)})
 return '<div class="reel duel11"><span id=caster>'+actor08(i)+'</span><span id=rival11>'+actor08((i+3)%38)+'</span><canvas id=demo></canvas><strong id=dname>Просмотр техник</strong></div><div class=barrow><button onclick="demo(false)">▶ '+book[i][0]+'</button><button class=hot onclick="demo(true)">★ '+book[i][1]+'</button></div>'
}


