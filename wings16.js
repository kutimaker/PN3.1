const species16=[
 ['Феникс','Дополнительный огненный удар','#ff5426','#ffd85b'],
 ['Ледяной дракон','Поглощение урона','#198de7','#e3ffff'],
 ['Ворон','Полное уклонение и ускорение следующего хода','#463870','#bbb7ff'],
 ['Серафим','Восстановление здоровья','#fff7d7','#ffc343'],
 ['Громовержец','Задержка следующего хода врага','#744dff','#fef061'],
 ['Лотос','Снятие яда, огня и печати с лечением','#ee529c','#ffcfea'],
 ['Пустота','Дополнительный урон ультимейта и кража чакры','#42247c','#e082ff'],
 ['Звёздный дух','Заряд ультимейта и приток энергии','#2252cf','#9effff'],
 ['Изумрудный лес','Вампиризм','#118057','#bdff88']
]
const chance16=r=>12+5*r,wingPower16=r=>.18+.065*r
function strike(x,y,choice){
 x.wingsNow16=null
 const defender=[1,2].includes(y.wing16),owner=defender?y:x
 const id=owner.wing16,r=owner.tier16,eligible=defender||![1,2].includes(id)
 const proc=id>=0&&eligible&&(id!==6||ready141(x)&&(choice===undefined||choice===-2))&&(id!==5||x.poison||x.fire||x.seal)&&(id!==7||!ready141(x))&&roll(chance16(r))
 const before=y.hp,p=wingPower16(r),old=proc&&id===2?{...y}:null
 if(proc&&id===1)y.shield+=Math.round(y.max*p*.37)
 if(proc&&id===5){x.poison=x.fire=x.wound14=0;x.seal=false;x.hp=Math.min(x.max,x.hp+Math.round(x.max*r*.012))}
 let result=strikeBase16(x,y,choice)
 if(!proc||x.hp<=0)return result
 const damage=Math.max(0,before-y.hp),amount=Math.round(x.atk*p)
 if(id===2){Object.assign(y,old);y.time=Math.max(x.time-100/x.spd,y.time-r*3/y.spd);result='Промах'}
 if(id===0&&damage){y.hp-=amount;result+=' · огонь −'+amount}
 if(id===3)x.hp=Math.min(x.max,x.hp+Math.round(x.max*p*.32))
 if(id===4)y.time+=p*100/y.spd
 if(id===6){const cost=Math.min(y.mp,10+4*r);x.mp=Math.min(x.cap,x.mp+cost);y.mp-=cost;y.hp-=amount}
 if(id===7){x.lastUlt141=(x.lastUlt141||0)-1;x.mp=Math.min(x.cap,x.mp+r*3)}
 if(id===8)x.hp=Math.min(x.max,x.hp+Math.round(damage*p))
 x.wingsNow16={id,defender}
 return result+' · '+species16[id][0]
}
function getWing16(i,method){
 const s=state16,r=s.wings[i]
 if(busy||!species16[i]||r===5)return
 if(method===0&&r<0&&g.dust>=235)g.dust-=235
 else if(method===1&&r<0&&g.dust>=70&&s.feathers>=4){g.dust-=70;s.feathers-=4}
 else if(method===2&&r>=0&&s.feathers>=r+2&&g.dust>=35*(r+1)){g.dust-=35*(r+1);s.feathers-=r+2}
 else if(method===3&&r>=0){s.wing=s.wing===i?-1:i;draw();return wings16(i)}
 else return
 s.wings[i]++;s.wing=i;sound16(17);draw();wings16(i)
}
// Discrete 36-exposure cycle. Each feather hinges off an articulated wrist.
// The shoulder, elbow, wrist and outer fan fold in succession.
function feather16(c,i,frame){
 c.clearRect(0,0,480,280)
 const [, ,a,b]=species16[i],phase=(frame+.5)/36,z=Math.sin(Math.PI*phase),spread=Math.pow(z,.7)

 for(const side of [-1,1]){
  c.save();c.translate(240,168);c.scale(side,1);c.globalAlpha=Math.min(1,z*5)
  const elbow=[18+52*spread,-22-43*spread],wrist=[32+94*spread,-32-64*spread+Math.sin(2*Math.PI*phase)*20]
  const grad=c.createLinearGradient(0,0,wrist[0],wrist[1]);grad.addColorStop(0,a);grad.addColorStop(1,b)
  c.lineCap='round';c.strokeStyle=grad;c.lineWidth=10;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(...elbow,...wrist);c.stroke()
  for(let layer=0;layer<2;layer++)for(let k=10;k>=0;k--){
   const u=k/10,t=1-u*.83,theta=-.54+u*1.92+(1-spread)*1.12+.13*Math.sin(phase*6.28-u*2)
   const len=(112-29*u)*(layer?.57:1)*(.52+.48*spread),th=(layer?10:14)*(i===5?1.5:1)
   c.save();c.translate(wrist[0]*t+Math.sin(u*Math.PI)*10,wrist[1]*t+12*layer);c.rotate(theta)
   const fill=c.createLinearGradient(0,0,len,0);fill.addColorStop(0,layer?b:a);fill.addColorStop(.65,layer?a:b);fill.addColorStop(1,i===2?'#312044':'#fffde0')
   c.fillStyle=fill;c.lineWidth=1.8;c.strokeStyle='#33223fbb';c.beginPath();c.moveTo(-10,0)
   if(i===1||i===4||i===6){c.lineTo(.55*len,-th);c.lineTo(.51*len,-2);c.lineTo(len,-13);c.lineTo(.58*len,th);c.lineTo(.5*len,5)}
   else{c.bezierCurveTo(12,-th*1.7,len*.7,-th,len,-(i===0?18:2));c.quadraticCurveTo(.73*len,th*1.8,0,6)}
   c.closePath();c.fill();c.stroke();c.strokeStyle='#ffffff88';c.lineWidth=1;c.beginPath();c.moveTo(0,0);c.lineTo(len*.8,-2);c.stroke()
   if(k%2===0&&(i===7||i===5||i===8)){c.fillStyle=b;c.beginPath();c.ellipse(len*.83,0,6,3,0,0,Math.PI*2);c.fill()}
   c.restore()
  }
  c.restore()
 }
}
let wingAnim16
function clearWing16(){cancelAnimationFrame(wingAnim16);document.querySelectorAll('.combatWing16').forEach(v=>v.remove())}
function showWing16(actor,first,delay){
 const p=actor.wingsNow16
 if(!p)return
 const c=document.createElement('canvas');c.width=480;c.height=280;c.className='combatWing16'
 $(first!==p.defender?'left':'right').append(c);sound16(17)
 const start=performance.now(),ctx=c.getContext('2d')
 function tick(now){const n=Math.min(35,Math.floor((now-start)*36/(delay*.91)));feather16(ctx,p.id,Math.max(0,n));if(n<35)wingAnim16=requestAnimationFrame(tick);else c.remove()}
 wingAnim16=requestAnimationFrame(tick)
}
function wings16(i=Math.max(0,state16.wing)){
 const s=state16,r=s.wings[i],a=species16[i]
 pop6('Крылья · '+g.dust+' ✦　'+s.feathers+' перьев',`<div class="wingstage16"><canvas width=480 height=280 id=wingpreview16></canvas>${sprite(g.hero)}</div>
 <h2>${a[0]} · ${r<0?'Не открыты':skinColors16[r]}</h2><p>${a[1]} · шанс ${chance16(Math.max(0,r))}%${r>=0&&r<5?' → '+chance16(r+1)+'%':''}. В бою видны только в момент срабатывания.</p>
 <div class=barrow>${r<0?btn15('Купить · 235 ✦','getWing16('+i+',0)',true,g.dust<235)+btn15('Создать · 70 ✦ + 4 пера','getWing16('+i+',1)',false,g.dust<70||s.feathers<4):btn15(s.wing===i?'Снять':'Надеть','getWing16('+i+',3)',true)+(r<5?btn15('Повысить · '+35*(r+1)+' ✦ + '+(r+2)+' перьев','getWing16('+i+',2)',false,g.dust<35*(r+1)||s.feathers<r+2):'')}</div>
 <div class=winglist16>${species16.map(([n,d,c],k)=>btn15('<span style="color:'+c+'">✦ </span>'+n+(k===s.wing?' ✓':''),'wings16('+k+')',k===i)).join('')}</div>`)
 const canvas=$('wingpreview16'),ctx=canvas.getContext('2d'),start=performance.now()
 function frame(now){if(!canvas.isConnected||!$('modal').open)return;feather16(ctx,i,Math.floor((now-start)/48)%36);requestAnimationFrame(frame)}
 requestAnimationFrame(frame)
}
