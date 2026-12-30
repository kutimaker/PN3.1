function order13(x){
 return x.skills.filter(i=>x.ranks[i]).sort((i,j)=>weight(x,j)-weight(x,i))
}
function chooseMove(x){
 const pool=order13(x)
 if(x.mp<10)return -1
 for(let k=0;k<pool.length;k++){
  const p=((x.cursor13||0)+k)%pool.length,i=pool[p]
  if(i===3&&x.hp>=x.max*.75)continue
  x.cursor13=(p+1)%pool.length
  return i
 }
 return -1
}
function forecast13(x,foe=x===a?b:x===b?a:null){
 const z={...x},target={...(x===a?b:x===b?a:null),mp:0,spd:100,hp:1000,max:1000,def:0,time:0},out={}
 if(foe)Object.assign(target,foe)
 for(let d=1;d<=36;d++){
  if(z.fire>0){z.fire--;z.hp-=z.burn}
  if(z.poison>0){z.poison--;z.hp-=Math.ceil(z.max*.05)}
  special(z,target)
  const i=z.seal||z.count%4===0?-1:chooseMove(z)
  z.seal=false
  z.mp=i<0?Math.min(z.cap,z.mp+5):z.mp-10
  if(i>=0&&!(i in out))out[i]=d
  if(i===3)z.hp=Math.min(z.max,z.hp+Math.round(.7*z.atk))
  if(i===14)z.hp=Math.min(z.max,z.hp+Math.round(.18*z.max))
  if(Object.keys(out).length===x.skills.length)break
 }
 return out
}
function ribbon13(x){
 const eta=next13(x)
 return '<div class="strip13">'+Array.from({length:6},(_,k)=>{
  const i=x.skills[k]
  if(i===undefined)return '<span class="empty13"></span>'
  const n=eta[i]||(busy?'—':'♥'),label=tech[i][0]+(eta[i]?' · через '+n+' ход.':busy?' · не сработает до конца боя':' · при здоровье ниже 75%')
  return '<span class="'+(n===1?'soon13':'')+'" title="'+label+'" aria-label="'+label+'">'+product13([12,11,15,14,13,9,7,10,0,11,10,9,12,4,14][i])+'<b>'+n+'</b><small>'+tech[i][0]+'</small></span>'
 }).join('')+'</div>'
}
function area13(){
 const n=journey13.room
 return [room13(n),'Этаж '+g.floor,'Арена · '+g.rating,'Спарринг'][g.mode]
}
function unit(x,right=false){
 const bar=(cls,u,v,s='')=>'<div class="gauge13 '+cls+'"><i style="width:'+Math.max(0,Math.min(100,u/v*100))+'%"></i><b>'+s+'</b></div>'
 return '<div class="unit13 '+(right?'east13':'')+'"><div class="portrait13">'+sprite(x.i)+'</div><div class="stats13"><strong>'+heroes[x.i]+' · Ур. '+x.l+'</strong>'+
 bar('life13',x.hp,x.max,Math.max(0,x.hp)+' / '+x.max+(x.shield?' + '+x.shield:''))+
 bar('mana13',x.mp,x.cap,x.mp+' / '+x.cap)+bar('charge13',x.count%4,4)+
 '<small>'+pets[x.pet]+' · '+petNames[x.pet]+'</small></div></div>'
}
function hudMarkup12(){
 const round=g.mode>=2?'<div class="round13">'+(busy?'Ход '+turn:'До боя')+'</div>':''
 return unit(a)+unit(b,true)+round+'<div class="area13">'+area13()+'</div>'+ribbon13(a)+'<div class="count13">'+(busy?'Ход '+turn+'　·　':'')+'Ульта через '+(4-a.count%4)+' ход.</div>'
}
function hud(){$('hud').innerHTML=hudMarkup12()}
function backdrop13(){
 $('scene').dataset.art=g.mode===1?5+arena13(g.floor):g.mode===0?Math.floor(journey13.room/5):16
 $('enemyPet').innerHTML=familiar(b.pet)
}
