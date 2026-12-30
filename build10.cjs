const fs=require('fs')
const metrics=require('./metrics10.json'),preview=process.argv.includes('--preview')
let h=fs.readFileSync('builds/AshMoon-0.9.html','utf8')
function change(a,b){if(!h.includes(a))throw Error(a);h=h.replace(a,()=>b)}
function section(a,b,replacement){const p=h.indexOf(a),q=h.indexOf(b,p+1);if(p<0||q<0)throw Error(a);h=h.slice(0,p)+replacement+h.slice(q)}
const assets=metrics.ratio.map((r,i)=>{
 if(!r&&!preview)throw Error('Missing sheet '+i)
 return r?fs.readFileSync('assets/frames10/'+i+'.webp').toString('base64'):null
})
h=h.replaceAll(' · 0.9',' · 1.0').replace('<small>0.9','<small>1.0')
section('function stopMotion()', 'const book=', '')
section('const range09=', 'function gallery08(', `
const ratio10=${JSON.stringify(metrics.ratio)}
const bodyHeights10=${JSON.stringify(metrics.actors)}
const petHeights10=${JSON.stringify(metrics.pets)}
const extra10=${JSON.stringify(assets)}.map(s=>{if(!s)return null;const img=new Image();img.src='data:image/webp;base64,'+s;return img})
${fs.readFileSync('motion10.js','utf8')}
function resize10(){
 const scene=$('scene'),pet=$('petArt')
 if(!scene.clientWidth)return
 const base=pet.getBoundingClientRect().width*(petHeights10[g.pet]||petHeights10[0])*1.8
 for(const id of ['left','right']){
 const side=$(id),c=side.querySelector('.body08');if(!c)continue
 const size=base/bodyHeights10[+c.dataset.hero]
 side.style.width=base+'px';side.style.height=base+'px'
 c.style.width=size+'px';c.style.height=size+'px';c.style.left=(base-size)/2+'px';c.style.bottom=(-.11875*size)+'px'
 }
}
new ResizeObserver(resize10).observe($('scene'))
setMotion10()
`)
change("renderDesk();city();","renderDesk();city();resize10();")
change("document.querySelectorAll('main button:not(#fight):not(#speed)')","document.querySelectorAll('main button:not(#fight):not(#speed):not(#motion10)')")
change('<button id=speed','<button id=motion10 onclick="setMotion10(true)">Динамика</button><button id=speed')
change('let delay=(x.cast==2?1980:x.cast?1390:900)/g.fast;', "let delay=times10[x.cast===2?'ultimate':x.cast?'special':'attack']/g.fast;")
change("$('flash').textContent=line;hud();animateMove(x,first,prev-y.hp,res.includes('промах')&&prev==y.hp,delay*.94)","animateMove(x,first,prev-y.hp,res.includes('промах')&&prev==y.hp,delay*.985,line)")
change('if(busy||document.hidden||matchMedia(\'(prefers-reduced-motion: reduce)\').matches)return', "if(busy||document.hidden||home||desk||$('modal').open)return")
change("performance.now()%1450/1450","performance.now()%1520/1520")
change('c.shadowBlur=ult?16:7','c.shadowBlur=0')
change("let t=Math.min(1,(now-begin)/1800)","let t=clamp10((now-begin)/(ult?times10.ultimate:times10.special))")
change('magic(c,i,ult,t,94,95,478,62);if(!ult)crest', 'if(!soft10)magic(c,i,ult,t,94,95,478,62);if(!soft10&&!ult)crest')
change("let key='ultimate',all=false,playing=true,effects=true","let key='ultimate',all=false,playing=true,effects=!soft10")
change("const sheet=document.createElement('canvas')","fx.textContent=effects?'Эффекты ✓':'Без наложений';const sheet=document.createElement('canvas')")
change("sheet.width=1320;sheet.height=1100","sheet.width=1320;sheet.height=2200")
change("ctx.clearRect(0,0,1320,1100)","ctx.clearRect(0,0,1320,2200);ctx.drawImage(extra10[i],0,1100,1320,1100)")
change('for(let n=0;n<30;n++)ctx.strokeRect','for(let n=0;n<60;n++)ctx.strokeRect')
h=h.replaceAll('30 поз','60 поз')
change("function params(){return i===13?[clips07[key][2].length,clips07[key][1]]:seq08[key]}","function params(){return [poses10[i][key].length,times10[key]]}")

section("stage.lastChild.textContent=name+", " function play(v)",`const phase=playing?time10(i,key,t):t
 stage.lastChild.textContent=name+' · '+(1+Math.floor(phase*n))+' / '+n
 render08(model,key,t,!playing)
 const [travel,lift]=tech||key==='attack'?path10(i,key,t):[0,0]
 const x=tech||key==='attack'?34+travel*30:50
 model.style.left=x+'%';model.style.translate='0 '+(-lift*52)+'%'
 ctx.clearRect(0,0,800,400)
 const p=clamp10((t-contact10(i,key)+.2)/.40)
 if(effects&&tech&&p>0&&p<1)magic(ctx,i,ult,p,x*8,235-lift*180,664,68)
 }
`)
change("function play(v){playing=v;",`function play(v){
 if(v!==playing){
 const d=times10[key]
 if(!v)time=time10(i,key,time/d)*d
 else{let lo=0,hi=1;for(let a=0;a<16;a++){let mid=(lo+hi)/2;if(time10(i,key,mid)<time/d)lo=mid;else hi=mid}time=lo*d}
 }
 playing=v;`)
change("b.onclick=()=>{grid(false);all=k","b.onclick=()=>{time=0;grid(false);all=k")

change("}gallery08(0)})","}resize10();gallery08(g.hero)})")
change('</style></body></html>',`
#scene #petArt{width:min(11%,106px,18vh);bottom:18%;left:5%}
#scene .side{left:24%;margin:0;bottom:22%;transform:translateX(-50%);filter:none;pointer-events:none}
#scene .side.right{left:76%;right:auto;transform:translateX(-50%) scaleX(-1)}
#scene .side .body08{display:block;position:absolute;max-width:none!important;margin:0;filter:none;height:auto}
#scene .side:before{bottom:-5%;height:10%;width:85%;left:8%}
#scene #motion10{position:absolute;bottom:6%;left:3%;background:#211520df}
#scene #motion10,#scene #speed,#scene #action{z-index:5}
#scene #action{pointer-events:none}#fight{pointer-events:auto}
#scene #effects{z-index:3}
#scene .hud{z-index:4}
#scene #flash{top:21%;font-size:clamp(12px,1.15vw,16px);max-width:92%;width:max-content;padding:5px 10px;z-index:4}
#scene #flash.ultimate{color:#ffe6ad}
#scene .side .body08{width:var(--figure)!important}
#stage08[hidden],#stage08+canvas[hidden]{display:none!important}
#stage08+canvas{max-height:50vh;object-fit:contain}
@media(max-width:720px){
#scene #petArt{width:15%;left:2%;bottom:18%}
#scene .side{left:26%;bottom:25%}#scene .side.right{left:74%}
#scene #motion10{padding:8px 5px;font-size:11px;left:2%}
#scene #fight{padding:11px 13px;font-size:16px}
#scene #flash{top:24%}
}
</style></body></html>`)
change("c.style.width=size+'px'","c.style.setProperty('--figure',size+'px')")
change("if(ult){c.globalAlpha=.42*A;c.fillStyle='#120829';c.fillRect(-d,-z*4,d*3,z*8)}", "if(ult){c.save();c.resetTransform();const W=c.canvas.width,H=c.canvas.height,fade=c.createRadialGradient(W/2,H*.55,H*.16,W/2,H*.55,Math.hypot(W,H)*.55);fade.addColorStop(0,'#150c2900');fade.addColorStop(1,'#150c29a8');c.globalAlpha=A;c.fillStyle=fade;c.fillRect(0,0,W,H);c.restore()}")
change("for(let j=0;j<14;j++){let q=(j*.618+t)%1,Y=z*2*S(j*15+i);line(d*q,Y,d*q-z*.38,Y)}","if(d>z*3){c.save();c.globalAlpha=A*.52;c.lineWidth=1.2;for(let j=0;j<12;j++){let q=(j*.618+t)%1,Y=z*1.5*S(j*15+i);line(d*q,Y,d*q-z*.48,Y)}c.restore()}")
new Function(h.split('<script>').pop().split('</script>')[0])
fs.writeFileSync(preview?'preview10.html':'builds/AshMoon-1.0.html',h)

