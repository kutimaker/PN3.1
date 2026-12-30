function drawPet12(c,i,f,x,y,h,dir=1){
 let im=petSheets12[Math.floor(i/3)],size=h/petRatio12[i]
 if(!im?.naturalWidth)return
 const sw=im.naturalWidth/6,sh=im.naturalHeight/6
 c.save();c.translate(x,y);c.scale(dir,1)
 c.drawImage(im,f%6*sw,(i%3*2+Math.floor(f/6))*sh,sw,sh,-size/2,-size*.94,size,size)
 c.restore()
}
function familiar(i){
 return '<span class="familiar pet12 species'+Math.floor(i/3)+'" style="--ratio:'+petRatio12[i]+';background-position:0 '+(i%3*40)+'%"></span>'
}
function pose12(c,i,spec,t,sx,sy,tx,ty,h,soft,arena=false){
 const ranged=spec,dir=tx>sx?1:-1, dst=tx-dir*h*(ranged?1.48:.55)
 const end=ranged?sx+dir*Math.max(0,Math.min(dir*(dst-sx),Math.abs(tx-sx)*(arena?.52:.22))):dst
 let q=clamp10((t-.08)/(ranged?.215:.45)),back=clamp10((t-.74)/.26)
 const approach=(1-(1-q)**2)*(1-back*back*(3-2*back))
 const x=sx+(end-sx)*approach,y=sy+(ty+h*.54-sy)*approach-(soft?0:h*(.38*Math.sin(q*Math.PI)+.23*Math.sin(back*Math.PI)))
 const hit=.62,fx=120+i
 let frame=t<.08?2:t<(ranged?.28:.5)?[3,4,5,2][Math.floor(t*18)%4]:t<(ranged?.405:.56)?(spec?9:6):t<(spec?.48:.69)?(spec?10:7):t<.78?(spec?11:8):t<.96?[5,4,3][Math.floor(t*17)%3]:0
 if(spec&&t>=.40&&t<hit)flight12(c,fx,x+dir*h*.23,y-h*.58,tx,ty,(t-.40)/(hit-.40),h*.94,dir,h*.23)
 drawPet12(c,i,frame,x,y,h,t>=.78&&t<.96?-1:1)
 if(t>=hit)burst12(c,spec?fx:165+Math.floor(i/3),tx,ty,h*(spec?1.35:.74),dir,(t-hit)/.30)
}
// Both scenes share the same pet timeline and use a single impact at 62%.
function petDemo12(spec){
 $('notice').textContent=''
 const c=$('sample12'),id=++demoID12,i=g.pet,m=roster12[i],support=spec&&!m.dmg
 const target=$('target12'),j=support?g.hero:(g.hero+3)%38
 target.innerHTML=actor08(j)
 $('frames12').hidden=true
 const begin=performance.now()
 $('caption12').textContent=spec?m.skill:'Атака'
 function tick(now){
  if(id!==demoID12||!c.isConnected||!$('modal').open)return
  const w=c.clientWidth,h=c.clientHeight,sz=Math.min(h*.53,w*.27),floor=h*.82,side=sz/bodyHeights10[j]
  if(!w||!h){requestAnimationFrame(tick);return}
  const t=clamp10((now-begin)/(spec?1820:1480))
  const hit=!support&&t>.62&&t<.94
  const x=w*.78+(hit?Math.sin(Math.PI*(t-.62)/.32)*sz*.14:0)
  target.style.cssText='width:'+side+'px;left:'+(x-side/2)+'px;top:'+(floor-side*.88125)+'px;transform:scaleX('+(support?1:-1)+')'
  render08(target,hit?'hit':'idle',hit?(t-.62)/.32:t)
  if(c.width!==w*2||c.height!==h*2){c.width=w*2;c.height=h*2}
  const ctx=c.getContext('2d');ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,w,h)
  pose12(ctx,i,spec,t,w*.22,floor,x-sz*.09,floor-sz*.46,sz*.68,soft10)
  if(t<1||!petSheets12[Math.floor(i/3)].complete)requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
function showFrames12(){
 $('notice').textContent=''
 const c=$('frames12');c.hidden=!c.hidden
 if(c.hidden)return
 const ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height)
 for(let f=0;f<12;f++)drawPet12(ctx,g.pet,f,100+200*(f%4),191+200*Math.floor(f/4),petRatio12[g.pet]*195)
}
let demoID12=0
function pickPet12(i){g.pet=i;update();$('modal').scrollTop=0}
function petUI(){
 const i=g.pet,m=roster12[i],r=dojo.pets[i],group=group12(i),role=m.role
 requestAnimationFrame(()=>{if($('sample12'))petDemo12(true)})
 return '<div class="keeper12"><div class="between"><select aria-label="Отряд питомцев" onchange="pickPet12(+this.value)">'+packs12.map((n,k)=>'<option value="'+(k?3+6*(k-1):0)+'" '+(k===group?'selected':'')+'>'+n+'</option>').join('')+'</select><b>'+ (i+1)+' / '+pets.length+'</b></div>'+
 '<div class="squad12">'+pets.map((n,j)=>group12(j)!==group?'':'<button aria-pressed="'+(i===j)+'" onclick="pickPet12('+j+')">'+familiar(j)+'<span>'+n+'</span></button>').join('')+'</div>'+
 '<div class="duel11 range12"><div id="target12">'+actor08(m.dmg?(g.hero+3)%38:g.hero)+'</div><canvas id="sample12"></canvas><b id="caption12"></b></div>'+
 '<div class=barrow><button onclick="petDemo12(false)">▶ Атака</button><button class=hot onclick="petDemo12(true)">▶ '+m.skill+'</button><button onclick="showFrames12()">12 кадров</button></div><canvas width=800 height=600 id=frames12 hidden></canvas>'+
 '<p>С вами <b>'+pets[i]+' +'+vault.companions[i]+'</b> · '+chip(m.el)+' · '+['+4 атаки','+40 HP','+40 энергии'][role]+'</p>'+
 '<p>За три хода героя питомец атакует, применяет навык и отдыхает. Выбор сохраняется сразу.</p>'+
 '<div class=between><b>Обучение</b><span>◉ '+g.gold+'　✦ '+g.dust+'</span></div>'+
 ['Аура',m.skill,'Пассивный навык'].map((n,k)=>row(n+' · '+r[k]+'/5',['Вес техник школы «'+schools[m.el]+'» +'+r[0]*2,perk12(i,r[1])+' · обычная атака '+(26+r[1]*2)+'%',['Точность +'+16*r[2],'Защита +'+25*r[2],'Сопротивление криту +'+16*r[2]][role]][k],r[k]==5?'Макс.':'↑ ◉ '+25*r[k]+' ✦ '+2*r[k],'petStudy('+k+')',r[k]==5)).join('')+'<button onclick="openBench(1)">Синтез спутника</button></div>'
}
// All coordinates are local CSS pixels. Paint only the released portion of the technique.
function ink12(c,id,x,y,w,dir=1,rot=0,opacity=1){
 const im=fxSheets12[Math.floor(id/20)]
 if(!im?.naturalWidth||w<=0||opacity<=0)return
 const sw=im.naturalWidth/4,sh=im.naturalHeight/5
 c.save();c.translate(x,y);c.scale(dir,1);c.rotate(rot);c.globalAlpha*=Math.min(1,opacity)
 c.drawImage(im,id%4*sw,Math.floor(id%20/4)*sh,sw,sh,-w/2,-w/2,w,w);c.restore()
}
function flight12(c,id,fromX,fromY,toX,toY,q,w,dir,arc=0){
 const dx=toX-fromX,dy=toY-fromY
 function stamp(p,alpha,scale){
  if(p<0)return
  const x=fromX+p*dx,y=fromY+p*dy-4*p*(1-p)*arc
  const spin=[1,5,7,14,15,34,64,128].includes(id)?p*4.7:0
  const incline=Math.atan2(dy-4*(1-2*p)*arc,Math.abs(dx)+1)
  ink12(c,id,x,y,w*scale,dir,incline*.72+spin,alpha)
 }
 for(let k=4;k>0;k--)stamp(q-k*.026,.16-k*.03,1-k*.115)
 stamp(q,1,.64+.36*Math.min(1,q*4))
}
function burst12(c,id,x,y,w,dir,p){
 if(p<0||p>=1)return
 let e=1-(1-p)**3
 ink12(c,id,x,y,w*(.65+e*.56),dir,-.13*e,(1-p*p)**2)
 ink12(c,118,x,y,w*(.28+e*.38),dir,0,.82*Math.max(0,1-p*2.8))
}
function paint11(c,i,key,t,g,soft,miss){
 const ult=key==='ultimate',basic=key==='attack',id=basic?80+i:2*i+(ult?1:0)
 const {size:s,hit,side:d}=g, start=release11(i,key)
 const w=s*(basic?.40:ult?.9:.64),x=g.tx,y=g.ty
 if(!g.close&&t>=start&&t<hit){
   const q=clamp10((t-start)/(hit-start))
   flight12(c,id===66?113:id,g.startX,g.startY,x,y,q,w,d,soft?0:[0,.13,-.07,.24][id%4]*s)
 }
 if(t>=hit&&miss){
   let q=(t-hit)/(1-hit)
   if(!g.close)ink12(c,id,x+d*s*q*2,y-q*s*.35,w,d,0,1-q)
   return
 }
 // The painted contact frames already contain a full dragon or beast.
 // Continue the element at the point of impact without duplicating its head.
 const splash=({9:119,27:93,43:42,65:2,73:169})[id]
 if(g.close&&splash!==undefined){
  if(t>=hit)burst12(c,splash,x,y,w*.77,d,(t-hit)/.24)
  return
 }
 if(g.close&&t<hit&&t>hit-.085){
   let q=1-(hit-t)/.085
   ink12(c,id,x-d*s*.24*(1-q),y+s*.08*(1-q),w*(.52+.42*q),d,-.48*(1-q),q*.83)
 }
 if(t>=hit)burst12(c,id,x,y,w,d,(t-hit)/Math.min(1-hit,ult?.31:.24))
}
