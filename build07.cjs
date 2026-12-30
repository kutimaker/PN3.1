const fs=require('fs')
let html=fs.readFileSync('builds/AshMoon-0.6.html','utf8')
function patch(a,b){if(!html.includes(a))throw Error(a);html=html.replace(a,()=>b)}
patch('AshMoon · 0.6','AshMoon · 0.7')
patch('<small>0.6</small>','<small>0.7</small>')
patch('</header>','<button onclick="showNukt()">▶ Нукт</button></header>')
patch('function sprite(i){',`function sprite(i){if(i===13)return '<canvas width="229" height="229" class="sprite nukt" aria-hidden="true"></canvas>';`)
patch('if(t==1){stopMotion();return}', 'if(t==1){stopMotion();return}')
patch("v.style.filter='brightness",`if(actor.i===13){
 const name=actor.cast===2?'ultimate':actor.cast?'special':'attack'
 const reach=Math.max(0,Math.abs(ex-sx)-f.offsetWidth*.62)
 const k=Math.min(1,t/.37,(1-t)/.32)
 f.style.translate=dir*reach*k+'px'
 paintNukt(f,name,t)
}
if(v.querySelector('.nukt')&&t>=.42)paintNukt(v,miss?'jump':'hit',(t-.42)/.58)
v.style.filter='brightness`)
patch("node.style.removeProperty('--pose')","paintNukt(node,'idle',0);node.style.removeProperty('--pose')")
patch("magic(c,i,ult,t,94", "if(i===13)paintNukt($('caster'),ult?'ultimate':'special',t);magic(c,i,ult,t,94")
patch('draw()</script>',`
const atlas07=new Image()
atlas07.src='data:image/png;base64,${fs.readFileSync('assets/sprites/nukt07.png').toString('base64')}'
const clips07={
 idle:['Стойка',1450,[12,12,18,18,17,17,18,18]],
 run:['Бег',480,[0,1,2,3,4,5]],
 jump:['Прыжок',850,[12,6,7,8,9,10,11,6,12]],
 attack:['Удар',900,[0,1,2,3,4,5,13,14,15,15,16,16,17,11,10,9,8,7,6,12]],
 hit:['Получение удара',560,[12,19,19,20,21,13,12]],
 special:['Заряд пантеры',1390,[0,1,2,3,4,5,6,21,22,22,23,23,23,22,10,9,8,7,11,12]],
 ultimate:['Полночная охота',1980,[0,1,2,3,4,5,24,25,26,26,27,28,28,28,28,27,26,25,29,10,9,8,7,11,12]]
}
const floor07=[211,212,211,209,212,195,454,440,403,400,449,454,673,673,670,671,671,672,900,898,899,904,901,900,1135,1135,1134,1133,1090,1135]
function paintNukt(root,key,t){
 const c=root.querySelector('canvas.nukt')
 if(!c||!atlas07.naturalWidth)return
 const seq=clips07[key][2],j=Math.min(seq.length-1,Math.floor(t*seq.length)),id=seq[j]
 const x=id%6*229,y=Math.floor(id/6)*229
 const lift=key==='jump'?[0,0,22,53,57,27,0,0,0][j]:key==='ultimate'&&j>=8&&j<=17?Math.round(33*Math.sin((j-8)*Math.PI/9)):0
 c.style.translate='0 '+(-lift/2.29)+'%'
 if(c.dataset.pose==id)return
 c.dataset.pose=id
 const ctx=c.getContext('2d')
 ctx.clearRect(0,0,229,229)
 ctx.drawImage(atlas07,x,y,229,229,0,224-floor07[id]+y,229,229)
}
const watch07=new MutationObserver(records=>{
 for(const r of records)for(const n of r.addedNodes)if(n.nodeType===1){
 if(n.matches('canvas.nukt'))paintNukt(n.parentNode,'idle',0)
 n.querySelectorAll('canvas.nukt').forEach(c=>paintNukt(c.parentNode,'idle',0))
 }
})
watch07.observe(document.body,{childList:true,subtree:true})
atlas07.onload=()=>document.querySelectorAll('canvas.nukt').forEach(c=>paintNukt(c.parentNode,'idle',0))
function showNukt(){
 if(busy)return
 pop6('Нукт · 0.7','<div id="stage07">'+sprite(13)+'<output></output></div><div id="moves07"></div><div id="play07"><button>Ⅱ Пауза</button><button>−1 кадр</button><button>+1 кадр</button><button>×1</button></div>')
 const stage=$('stage07'),moves=$('moves07'),[pause,prev,next,speed]=$('play07').children
 let key='run',time=0,last=performance.now(),rate=1,playing=true,cycle=true
 const order=['idle','run','attack','hit','jump','special','ultimate']
 function select(k,all=false){cycle=all;key=k;time=0;play(true);render()}
 function play(on){playing=on;pause.textContent=on?'Ⅱ Пауза':'▶ Пуск'}
 function render(){
 const [name,d,seq]=clips07[key],t=time/d
 paintNukt(stage,key,t)
 stage.lastChild.textContent=name+' · '+(1+Math.floor(t*seq.length))+' / '+seq.length
 for(const b of moves.children)b.classList.toggle('hot',b.dataset.move===(cycle?'all':key))
 const travel=['attack','special','ultimate'].includes(key)?Math.min(1,t/.37,(1-t)/.32):0
 stage.firstChild.style.left=((key==="run"?50:key==="idle"||key==="hit"||key==="jump"?50:25+travel*50))+'%'
 }
 for(const k of ['all',...order]){
 let b=document.createElement('button');b.textContent=k==='all'?'Весь цикл':clips07[k][0];b.dataset.move=k
 b.onclick=()=>select(k==='all'?'idle':k,k==='all');moves.append(b)
 }
 pause.onclick=()=>play(!playing)
 function stepFrame(n){play(false);const [,d,s]=clips07[key];time=((Math.floor(time/d*s.length)+n+s.length)%s.length+.5)*d/s.length;render()}
 prev.onclick=()=>stepFrame(-1);next.onclick=()=>stepFrame(1)
 speed.onclick=()=>{rate=rate===1?.5:rate===.5?.25:1;speed.textContent='×'+rate}
 function tick(now){
 if(!stage.isConnected||!$('modal').open)return
 if(playing){
 time+=Math.min(80,now-last)*rate
 if(time>=clips07[key][1]){time%=clips07[key][1];if(cycle)key=order[(order.indexOf(key)+1)%order.length]}
 render()
 }
 last=now;requestAnimationFrame(tick)
 }
 select('idle',true);requestAnimationFrame(tick)
}
setInterval(()=>{
 if(busy||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 for(const id of ['left','right'])paintNukt($(id),'idle',performance.now()%1450/1450)
},150)
draw();showNukt()</script>
<style>
canvas.sprite.nukt{background:none!important;animation:none!important;height:auto;aspect-ratio:1}
@media(max-width:560px){header>button{padding:4px;font-size:11px}#modal:has(#stage07){width: min(94vw,360px);max-width:94vw;margin-left:3vw}}
#stage07{position:relative;overflow:hidden;height:clamp(180px,36vh,320px);background:radial-gradient(ellipse at 50% 87%,#715282,#302540 48%,#141122);border-radius:14px;border:1px solid #846288}
#stage07 canvas{position:absolute;width:min(47%,26vh,225px);bottom:6%;transform:translateX(-50%);filter:drop-shadow(0 7px 4px #120c21aa)}
#stage07 output{position:absolute;top:8px;right:12px;color:#ffe2aa;font-size:13px}
#moves07,#play07{display:flex;flex-wrap:wrap;gap:5px;margin-top:10px}
#moves07 button,#play07 button{flex:auto;padding:7px;font-size:13px}
</style>`)
fs.writeFileSync('builds/AshMoon-0.7.html',html)
