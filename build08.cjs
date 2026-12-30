const fs=require('fs')
let h=fs.readFileSync('builds/AshMoon-0.7.html','utf8')
function sub(a,b){if(!h.includes(a))throw Error(a);h=h.replace(a,()=>b)}
sub('function paintNukt(root,key,t){','function paintNukt(root,key,t){if(!root)return;')
sub('AshMoon · 0.7','AshMoon · 0.8');sub('<small>0.7','<small>0.8')
sub('onclick="showNukt()">▶ Нукт','onclick="gallery08()">▶ Атлас')
sub("innerHTML=sprite(a.i);$('right').innerHTML=sprite(b.i);hud()", "innerHTML=actor08(a.i);$('right').innerHTML=actor08(b.i);render08($('left'),'idle',0);render08($('right'),'idle',0);hud()")
sub("if(actor.i===13){","if(actor.i===13||f.querySelector('.body08')){")
sub("const reach=Math.max","const reach=(actor.cast&&cast08[actor.i][6]==='1'?.1:1)*Math.max")
sub("paintNukt(f,name,t)","render08(f,name,t)")
sub("if(v.querySelector('.nukt')&&t>=.42)paintNukt","if(t>=.42)render08")
sub("paintNukt(node,'idle',0)","render08(node,'idle',0)")
sub("if(i===13)paintNukt($('caster')","render08($('caster')")
sub("id=caster>'+sprite(i)","id=caster>'+actor08(i)")
sub("id=caster>'+actor08(i)","id=caster>'+actor08(i)")
sub('function preview6(i){return','function preview6(i){requestAnimationFrame(()=>{if($(\"caster\"))render08($(\"caster\"),\"idle\",0)});return')
sub('function showNukt()'+h.split('function showNukt()')[1].split('setInterval(()=>')[0],fs.readFileSync('motion08.js','utf8')+'\n')
sub("paintNukt($(id),'idle'","render08($(id),'idle'")
sub('draw();showNukt()',`draw();window.addEventListener('load',()=>{for(const id of ['left','right']){const c=$(id).querySelector('canvas');if(c)delete c.dataset.pose;render08($(id),'idle',0)}gallery08(0)})`)
sub('</style>',`</style>`)
h=h.slice(0,h.lastIndexOf('</style>'))+(`
.body08{background:none!important;animation:none!important;overflow:visible!important;clip-path:none!important}
.side .body08,#caster .body08{width:135%!important;max-width:none!important;margin-left:-17.5%;margin-top:-35%;height:auto}
#choose08{display:flex;gap:6px;margin-bottom:8px}#choose08 select{flex:1;min-width:0;color:#ffdc96;background:#392737;border:1px solid #986c54;border-radius:9px;padding:6px;font:bold 16px Georgia}
#stage08{height:clamp(215px,35vh,310px);position:relative;isolation:isolate;overflow:hidden;border:1px solid #8b657f;border-radius:12px;background:radial-gradient(ellipse at 50% 90%,#735575,#302541 52%,#141221)}
#stage08 output{position:absolute;top:8px;left:10px;right:10px;text-align:right;color:#ffe2a7;font-size:13px}
#model08{position:absolute;bottom:5%;width:min(60%,32vh,268px);transform:translateX(-50%)}
#model08 canvas{display:block;width:100%;height:auto;filter:drop-shadow(0 6px 4px #170f21aa)}
#model08 .nukt{width:75%;margin:auto}
#fx08{position:absolute;width:100%;height:100%}
@media(max-width:560px){#modal:has(#stage08){width:94vw;max-width:94vw;margin-left:3vw}#moves07 button,#play07 button{font-size:12px;padding:6px}}
</style></body></html>`)
new Function(h.split('<script>').pop().split('</script>')[0])
fs.writeFileSync('builds/AshMoon-0.8.html',h)
