const fs=require('fs')
let h=fs.readFileSync('builds/AshMoon-1.1.html','utf8')
function sub(a,b){const i=h.indexOf(a);if(i<0)throw Error(a);h=h.slice(0,i)+b+h.slice(i+a.length)}
function section(a,b,s){let i=h.indexOf(a),j=h.indexOf(b,i+1);if(i<0||j<0)throw Error(a);h=h.slice(0,i)+s+'\n'+h.slice(j)}
h=h.replaceAll(' · 1.1',' · 1.2').replaceAll('<small>1.1','<small>1.2')
sub('p=enemy?-1:g.pet;', 'p=enemy?-1:role12(g.pet);')
for(let j=0;j<3;j++)sub('g.pet=='+j+'?pet','role12(g.pet)=='+j+'?pet')
sub("'+5 энергии'][g.pet]","'+5 энергии'][role12(g.pet)]")
sub('if(!x.pet)x.hit+=16*lv;if(x.pet==1)x.def+=25*lv;if(x.pet==2)x.tough+=16*lv','let role=role12(x.pet);if(role===0)x.hit+=16*lv;if(role===1)x.def+=25*lv;if(role===2)x.tough+=16*lv')
section('if(i==1)t=roster()', 'if(i==2){',`if(i==1)t=roster()+'<h3>Спутники</h3><button onclick="panel(9)">Питомцы · 45 спутников</button>';`)
section('function petMove(', 'function chooseBranch(', '')
section('function petUI()', 'function schoolUI(', '')
section('function familiar(', 'function chip(', '')
section('function paint11(', 'function stopMotion()', fs.readFileSync('motion12.js','utf8'))
sub(",petBase=[21,11,11],petEle=",",petEle=")
sub('const petHeights10=[0.98619,0.90331,0.94337]', 'const petHeights10=roster12.map(()=>.91)')
sub("function hud(){$('hud').innerHTML=unit(a)", "function hud(){$('hud').innerHTML=hudMarkup12()}function hudMarkup12(){return unit(a)")
sub('res=strike(x,y)+petMove(x,y),line=', 'res=strike(x,y),heroDmg=prev-y.hp,heroHUD=skip?null:hudMarkup12(),assist=petMove(x,y),line=')
sub("turn+'. '+line+'　HP ", "turn+'. '+line+assist+'　HP ")
sub("let delay=times10[x.cast===2?'ultimate':x.cast?'special':'attack']/g.fast;", "let delay=(times10[x.cast===2?'ultimate':x.cast?'special':'attack']+petTime12(x.petProc))/g.fast;")
sub("animateMove(x,first,prev-y.hp,res.includes('промах')&&prev==y.hp,delay*.985,line)", "animateMove(x,first,heroDmg,res.includes('промах')&&!heroDmg,delay*.985,line,heroHUD)")
sub('function stopMotion(){',"function petTime12(proc){return proc?(proc.spec?1350:1040):0}\nfunction stopMotion(){\n $('petArt').style.visibility=''")
sub('function animateMove(actor,first,amount,miss,delay,line){','function animateMove(actor,first,amount,miss,delay,line,heroHUD){')
sub("let shown=false,w=0,h=0,sx,ex,size,floor",`const proc=first&&actor.petProc,span=times10[key]/(times10[key]+petTime12(proc))
 let petShown=false,inPet=false,shown=false,w=0,h=0,sx,ex,size,floor`)
sub("const t=clamp10((now-begin)/delay)","const total=clamp10((now-begin)/delay),t=clamp10(total/span)")
sub("shown=true;hud();$('flash').textContent=line","shown=true;$('hud').innerHTML=heroHUD||hudMarkup12();$('flash').textContent=line")
sub("if(t>=1){stopMotion();return}","if(total>=1){if(proc&&!petShown)hud();stopMotion();return}")
sub("if(first&&actor.petProc&&!soft10)$('petArt').style.translate=g.progress*42+'px '+(-g.progress*29)+'px'","")
const normal='const g=geometry11(i,j,key,t,sx,ex,floor,size,soft10,miss)'
sub(normal,`if(proc&&total>=span){
   const pet=$('petArt'),p=clamp10((total-span)/(1-span)),tx=proc.support?sx:ex
   if(!inPet){
    inPet=true;pet.style.visibility='hidden';f.style.translate=v.style.translate=''
    render08(f,'idle',0);render08(v,'idle',0)
    $('flash').classList.remove('ultimate')
    $('flash').textContent=pets[proc.i]+' · '+(proc.spec?petNames[proc.i]:'Атака')
   }
   ctx.clearRect(0,0,w,h)
   pose12(ctx,proc.i,proc.spec,p,pet.offsetLeft+pet.offsetWidth/2,pet.offsetTop+pet.offsetHeight,tx-size*.09,floor-size*.46,size/1.8,soft10,true)
   if(p>=.62){
    if(!petShown){petShown=true;hud();$('flash').textContent=proc.text}
    const q=(p-.62)/.38
    if(!proc.support&&proc.dmg){v.style.translate=size*(soft10?.025:.1)*Math.sin(Math.PI*q)+'px 0';render08(v,'hit',q)}
    const label=proc.dmg?'−'+proc.dmg:proc.boost
    if(label){
     ctx.save();ctx.font='bold '+Math.max(16,size*.15)+'px Georgia';ctx.textAlign='center';ctx.lineWidth=4
     ctx.strokeStyle='#22162a';ctx.fillStyle=proc.dmg?'#ffd18b':'#99ffce';ctx.globalAlpha=Math.min(1,(1-q)*3)
     ctx.strokeText(label,tx,floor-size-20*q);ctx.fillText(label,tx,floor-size-20*q);ctx.restore()
    }
   }
   animId=requestAnimationFrame(frame);return
  }
  `+normal)
sub('<button id="all09">60 поз</button></div>','<button id="all09">60 поз</button></div><button class="hot" id="goPets12" onclick="panel(9)">Питомцы · 45 спутников</button>')
sub('let actionTime=x.time;x.time+=100/x.spd;', 'let actionTime=x.time;x.minTime12=actionTime+12/x.spd;x.time+=100/x.spd;')
const root='assets/pets12/',ids=Array.from({length:15},(_,i)=>i),effects=ids.slice(0,9).map(i=>'fx'+i)
let ratios=ids.flatMap(id=>JSON.parse(fs.readFileSync(root+id+'.json')).ratios)
const images=arr=>JSON.stringify(arr.map(id=>'data:image/webp;base64,'+fs.readFileSync(root+id+'.webp').toString('base64')))+'.map(loadSheet12)'
sub('const dojo=g.dojo;',`const dojo=g.dojo;
${fs.readFileSync('pets12.js','utf8')}
pets.splice(0,pets.length,...roster12.map(m=>m.name))
petNames.splice(0,petNames.length,...roster12.map(m=>m.skill))
petEle.splice(0,petEle.length,...roster12.map(m=>m.el))
while(dojo.pets.length<pets.length)dojo.pets.push([1,1,1])
while(vault.companions.length<pets.length)vault.companions.push(0)
const petRatio12=${JSON.stringify(ratios)}
function loadSheet12(src){const im=new Image();im.src=src;return im}
const petSheets12=${images(ids)}
const fxSheets12=${images(effects)}
const paintStyle12=document.createElement('style')
paintStyle12.textContent=petSheets12.map((im,i)=>'.pet12.species'+i+'{background-image:url("'+im.src+'")}').join('')
document.head.append(paintStyle12)
`)
sub('</style></body></html>',fs.readFileSync('style12.css','utf8')+'</style></body></html>')
new Function(h.split('<script>').pop().split('</script>')[0])
fs.writeFileSync('builds/AshMoon-1.2.html',h)
console.log('AshMoon 1.2',h.length)

