const fs=require('fs')
let h=fs.readFileSync('builds/AshMoon-1.0.html','utf8')
function sub(a,b){if(!h.includes(a))throw Error(a);h=h.replace(a,()=>b)}
function section(a,b,s){let i=h.indexOf(a),j=h.indexOf(b,i+1);if(i<0||j<0)throw Error(a);h=h.slice(0,i)+s+'\n'+h.slice(j)}
h=h.replaceAll(' · 1.0',' · 1.1').replaceAll('<small>1.0','<small>1.1')
section('function magic(', 'let home=true','let reel=0')
section('const contact10=', 'function body10(', '')
section('function path10(', 'function resize10()', '')
sub('const actions10=', 'const edges11='+fs.readFileSync('bounds11.json','utf8')+'\n'+fs.readFileSync('fx11.js','utf8')+'\nconst actions10=')
sub("const reach=key==='attack'?1:choreo10[i][key==='ultimate'?1:0],close=reach>.7","const close=move11(i,key).close")
sub('id="stage08"><div id="model08"></div>','id="stage08" class="duel11"><div id="model08"></div><div id="dummy11"></div>')
sub("let key='ultimate',all=false,playing=true,effects=!soft10","let key='ultimate',all=false,playing=true,effects=true")
sub("sel.value=i;if(!sheet.hidden)grid(true);model.innerHTML=actor08(i);","sel.value=i;if(!sheet.hidden)grid(true);model.innerHTML=actor08(i);$('dummy11').innerHTML=actor08((i+3)%38);")
section(" render08(model,key,t,!playing)",' function play(v)',` const moment=playing?t:clock11(i,key,phase)
 preview11($('fx08'),model,$('dummy11'),i,key,moment,effects,soft10)
 }
`)
sub("sheet.hidden=!flag;stage.hidden=flag","sheet.hidden=!flag;stage.hidden=flag;if(!flag)requestAnimationFrame(render)")
sub("if(playing&&sheet.hidden)","if(playing&&sheet.hidden)")
sub("choose(i);requestAnimationFrame(tick)","const observer=new ResizeObserver(()=>{if(stage.isConnected&&!stage.hidden)render()});observer.observe(stage);choose(i);requestAnimationFrame(tick)")
sub("if(!stage.isConnected||!$('modal').open)return","if(!stage.isConnected||!$('modal').open){observer.disconnect();return}")
sub("function step(n){grid(false);play(false)","function step(n){grid(false);play(false)")

sub('</style></body></html>',`
.duel11{isolation:isolate;position:relative;overflow:hidden}
.reel.duel11{height:clamp(170px,26vh,240px);border-radius:12px}
#stage08.duel11,.reel.duel11{background:radial-gradient(ellipse at 50% 84%,#764b72 0%,#392846 43%,#171426 92%)}
.duel11:before{content:'';position:absolute;inset:84% 0 0;border-top:1px solid #f7ba826b;background:linear-gradient(#291c34,#120e20)}
.duel11 #model08,.duel11 #caster,.duel11 #rival11,.duel11 #dummy11{position:absolute;bottom:auto;transform:none;pointer-events:none;z-index:2}
.duel11 #rival11,.duel11 #dummy11{transform:scaleX(-1);z-index:1}
.duel11 #caster canvas.body08,.duel11 #model08 canvas.body08,.duel11 #rival11 canvas.body08,.duel11 #dummy11 canvas.body08{width:100%!important;max-width:none!important;margin:0;height:auto;display:block;filter:drop-shadow(0 4px 3px #1d0e2488)}
.duel11 #fx08,.duel11 #demo{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none}
.duel11 output,.duel11 strong{z-index:4}
#stage08.duel11 output{font-weight:bold;text-align:center;background:#1a0e21aa;padding:5px 8px;border-radius:6px}
@media(max-width:540px){#stage08.duel11{height:clamp(180px,57vw,252px)}}
</style></body></html>`)
new Function(h.split('<script>').pop().split('</script>')[0])
fs.writeFileSync('builds/AshMoon-1.1.html',h)
