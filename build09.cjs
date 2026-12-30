const fs=require('fs')
let h=fs.readFileSync('builds/AshMoon-0.8.html','utf8')
const ss=Array.from({length:38},(_,i)=>i===13?null:fs.readFileSync('assets/frames09/'+i+'.webp').toString('base64'))
const ranges=Array.from({length:38},(_,i)=>[1,3,7,9,10,12,15,16,17,23,24,25,26,29,30,31,33,34,35].includes(i)?1:0)
const start=h.indexOf('const heads08='),end=h.indexOf('function actor08(',start)
if(start<0||end<0)throw Error('source')
const engine=`
const images09=${JSON.stringify(ss)}.map(src=>{
 if(!src)return null
 const im=new Image()
 im.src='data:image/webp;base64,'+src
 return im
})
const range09=${JSON.stringify(ranges)}
const clips09={
 idle:[1400,[12,12,12,13,13,12]],
 run:[490,[0,1,2,3,4,5]],
 jump:[900,[12,6,7,8,9,10,11,12]],
 hit:[580,[16,14,14,15,15,17,12]],
 attack:[900,[0,1,2,3,18,18,19,20,20,17,10,11,12,12]],
 special:[1390,[12,16,17,21,21,22,22,23,23,23,17,16,12]],
 ultimate:[1980,[12,24,24,25,25,26,26,27,27,28,28,28,29,29,17,12]]
}
const seq08=Object.fromEntries(Object.entries(clips09).map(([k,[d,s]])=>[k,[s.length,d]]))
function render08(root,key,t){
 if(!root)return
 if(root.querySelector('.nukt')){paintNukt(root,key,t);return}
 const c=root.querySelector('.body08');if(!c)return
 const i=+c.dataset.hero,img=images09[i],seq=clips09[key][1]
 if(!img.naturalWidth){img.addEventListener('load',()=>{if(c.isConnected)render08(root,key,t)},{once:true});return}
 const j=Math.max(0,Math.min(seq.length-1,Math.floor(t*seq.length))),id=seq[j]
 const jump=key==='jump'?[0,0,32,58,64,33,0,0][j]:key==='attack'&&j===10?15:0
 c.style.translate='0 '+(-jump*.34)+'%'
 if(+c.dataset.pose===id)return
 const g=c.getContext('2d'),w=img.width/6
 g.clearRect(0,0,c.width,c.height)
 g.drawImage(img,(id%6)*w,Math.floor(id/6)*w,w,w,0,0,c.width,c.height)
 c.dataset.pose=id
}
`
h=h.slice(0,start)+engine+h.slice(end)
h=h.replace('width:135%!important;max-width:none!important;margin-left:-17.5%;margin-top:-35%','width:152%!important;max-width:none!important;margin-left:-26%;margin-top:-52%;margin-bottom:-12%').replaceAll("cast08[i][6]==='0'","!range09[i]").replaceAll("cast08[actor.i][6]==='1'","range09[actor.i]").replaceAll(' · 0.8',' · 0.9').replace('<small>0.8','<small>0.9')
.replace('let x=tech||near?28+(near?36*k:0):50','let x=tech||near?34+(near?31*k:0):50')
.replace("fx.textContent=effects?'Эффекты ✓':'Без эффектов'","fx.textContent=effects?'Эффекты ✓':'Без наложений'")
.replace('if(all)key=order[(order.indexOf(key)+1)%order.length]',"if(all)key=order[(order.indexOf(key)+1)%order.length]")
.replace('width:min(60%,32vh,268px)','width:min(68%,38vh,315px)').replace('height:clamp(215px,35vh,310px)','height:clamp(230px,39vh,345px)')
if(h.includes('cast08[')||h.includes('body08(c,'))throw Error('legacy')
h=h.replace('<div id="stage08">','<div id="stage08">').replace('<button>Эффекты ✓</button>','<button>Эффекты ✓</button><button id="all09">30 поз</button>')
.replace('const stage=$(\'stage08\'),model=',"const stage=$('stage08'),model=")
.replace("const order=['idle','run','jump','attack','hit','special','ultimate']",`const sheet=document.createElement('canvas')
 sheet.width=1320;sheet.height=1100;sheet.style='width:100%;border-radius:12px;background:#40344f'
 stage.after(sheet);sheet.hidden=true
 function grid(flag){
 sheet.hidden=!flag;stage.hidden=flag
 $('all09').textContent=flag?'К движению':'30 поз'
 if(flag){
 let ctx=sheet.getContext('2d');ctx.clearRect(0,0,1320,1100)
 ctx.drawImage(i===13?atlas07:images09[i],0,0,1320,1100)
 ctx.strokeStyle='#fff2'
 for(let n=0;n<30;n++)ctx.strokeRect(n%6*220,Math.floor(n/6)*220,220,220)
 }
 }
 $('all09').onclick=()=>grid(sheet.hidden)
 const order=['idle','run','jump','attack','hit','special','ultimate']`)
.replace('sel.value=i;model.innerHTML','sel.value=i;if(!sheet.hidden)grid(true);model.innerHTML')
.replace("b.onclick=()=>{all=k","b.onclick=()=>{grid(false);all=k")
.replace("function step(n){play(false)","function step(n){grid(false);play(false)")
.replace("pause.onclick=()=>play(!playing)","pause.onclick=()=>{grid(false);play(!playing)}")
.replace("if(playing){time+=","if(playing&&sheet.hidden){time+=")
.replace('if(effects&&tech)magic','if(effects&&tech)magic')
.replace('if(t==1){stopMotion();return}',"if(t==1){stopMotion();return}")
new Function(h.split('<script>').pop().split('</script>')[0])
fs.writeFileSync('builds/AshMoon-0.9.html',h)

