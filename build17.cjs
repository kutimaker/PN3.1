// Pinned LFS source. Patch the script outside of the embedded art, then restore the exact bytes.
const fs=require('node:fs'),crypto=require('node:crypto')
process.chdir(__dirname)
const raw=fs.readFileSync('builds/AshMoon-1.6.html')
if(crypto.createHash('sha256').update(raw).digest('hex')!=='f6dc4c39ad60a2e729041185b7800a0e3d09de42b4d7a2f473e757419ec14c57')throw Error('Нужна исходная сборка 1.6 из Git LFS')
const blobs=[],a=['',...raw.toString().replace(/[A-Za-z0-9+/]{200,}/g,s=>'__PN17_'+(blobs.push(s)-1)+'__').split(/\r?\n/)]
const source=f=>fs.readFileSync(f,'utf8').trim().replaceAll('\r\n','\n')
function edit(n,from,to){if(!a[n].includes(from))throw Error(n+' '+from);a[n]=a[n].replaceAll(from,()=>to)}
function cut(i,j,line=''){a.fill('',i,j+1);a[i]=line}
edit(138,'{const scroll','{clock17();const scroll')
edit(153,"ids13.length+' из 61'","ids13.filter(owned17).length+' из 60'")
edit(155,'promotion15(g.hero)+','')
edit(164,'!ids13.includes(j)','busy||!owned17(j)')
edit(171,'if(!checkPreparation())','if(!checkPreparation()||!admit17())')
edit(192,'x.boost*=mult','x.boost*=mult*elementBonus17(x,s)')
edit(240,'remember(win);','remember(win);if(win&&g.mode!==3)debit17();')
a[260]="['—','','','','',190,30,136,10,6,1],"
edit(433,'+o.n*.44','+o.n*.44+(o.star17?(o.r===5?3.2:1.4):0)')
edit(438,'return a','if(o.star17){a[7]+=o.r===5?110:45;a[11]+=o.r===5?22:9}return a')
edit(440,'pieceName15(o)',"(o.star17?(o.r===5?'Клинок затмения':'Звёздная грань'):pieceName15(o))")
edit(441,'return parts14(o)',"return (o.star17&&o.r===5?'Пульс затмения · ультимейт возвращает 18 чакры и наносит +15% урона · ':'')+parts14(o)")
edit(568,'+pets[g.pet]',"+(pets[g.pet]||'Без спутника')")
edit(618,"['Все',...series].map((s,k)=>","['Все',...series].map((s,k)=>k===7?'':")
a[618]=a[618].split("legends.map((v,k)")[0]+"heroCards17()+'</div>'}"
edit(634,'pet=enemy?0','pet=enemy||g.pet<0?0')
edit(655,'bench=j','if(j===1&&g.pet<0)return panel(9);bench=j')
edit(660,'if(bench===0)','if(bench===1&&g.pet<0)return panel(9);if(bench===0)')
edit(665,'{','{if(bench===1&&g.pet<0)return petUI()')
edit(797,'dojo.pets[x.pet]', '(dojo.pets[x.pet]||[0,0,0])')
edit(809,'let n=', 'if(g.pet<0||!hasPet17(g.pet))return;let n=')
edit(923,'return {id,','return {id,star17:!!o.star17,')
edit(1140,'measure15(i)','standing17(i)')
edit(1142,'332*s.width/s.height','Math.min(332,332*s.width/s.height)')
edit(1143,'4,w,332','336-w*s.height/s.width,w,w*s.height/s.width')
edit(2580,'skinRank16(k)','skinRank16(g.hero)')
edit(1298,'{',"{if(i<0)return ''")
cut(1346,1351,`function pickPet12(i){if(!busy&&hasPet17(i)){g.pet=i;update();$('modal').scrollTop=0}}
function petUI(){
 const i=g.pet
 const list=petList17()
 if(i<0)return list
 const m=roster12[i],r=dojo.pets[i],role=m.role
 requestAnimationFrame(()=>{if($('sample12'))petDemo12(true)})
 return '<div class="keeper12">'+list+`)
a[1725]="const ids13=legends.map((_,i)=>i).filter(i=>i!==12&&i!==13)"
edit(1731,'if(!Number','if(g.pet===-1){}else if(!Number')
edit(1821,'traits.includes(roster12[g.pet].type)','g.pet>=3&&traits.includes(roster12[g.pet].type)')
cut(1861,1879);a[1882]="return counterHint14(e)"
a[1941]=" counterHint14(e)+prepLine("+a[1941].split('+prepLine(')[1]
edit(1950,'pet=vault.companions[g.pet]','pet=vault.companions[g.pet]||0')
edit(2137,"pets[x.pet]+' · '+petNames[x.pet]","(x.pet<0?'Без спутника':pets[x.pet]+' · '+petNames[x.pet])")
cut(2165,2172,' renderTown17(hero,n,ch,sites,dock)')
a[2232]=a[2232].split("+' '+btn15('Подобрать")[0]+')'
edit(2449,'g.awake15.forEach','if(!g.rpg17)g.awake15.forEach')
edit(2969,"'Фрагменты облика',n=>{const k=base16(g.hero);state16.shards[k]=(state16.shards[k]||0)+n}","'Копии для синтеза',n=>vault.tokens[0]+=n")
edit(2584,'Фрагменты ${s}','Копии для синтеза ${vault.tokens[0]}')
edit(2232,'и экипировка','и шанс добычи')
a[2255]=' const stats=arenaCard17()'
edit(2258,"true)","true,daily17().fights>=10)")
edit(2259,'1–3 очка арены','1–3 жетона и 1 ✧')
a[2263]=' if(page===2)body=groups15(stats+arenaStore17())'
edit(2276,'!num(pet,3,44)','!ids13.includes(i)||pet!==-1&&!num(pet,3,44)')
edit(2339,'6,12,38','6,38')
edit(2420,'if(x.aw16', 'x.star17=g.equip[0]?.star17&&g.equip[0].r===5&&available14(g.equip[0]);if(x.aw16')
edit(176,'+hazard14(x,y);','+hazard14(x,y);if(x.cast===2&&x.star17){x.boost*=1.15;x.mp=Math.min(x.cap,x.mp+18)}')
cut(2535,2556)
cut(2561,2566," if(n===2&&higher16.includes(k)&&k<38)state16.asc[k]=true")
edit(2580,'v=stock16(),','')
edit(2582,"'Высшая форма · '+form","'Высшая форма · '+form+(k>=38?' · призыв, синтез или событие':'')")
cut(2586,2588,' ${mixPanel17()}`)')
edit(2610,'addSkin16(id,n===50?5:4)',"const won=randomSkin17(n===50?5:4);giveSkin17(won);msg+=' · облик '+heroes[won]")
edit(2642,'return txt','return victory17(e,n)+txt')
cut(2644,2680)
edit(2687,"series[d%9]","series[[0,1,2,3,4,5,7,8][d%8]]")
edit(2687,"===d%9","===[0,1,2,3,4,5,7,8][d%8]")
edit(2818,'79,57','74,57')
edit(2820,'92,49','72,40')
edit(2821,'89,63','89,78')
edit(2821,'57,23','57,27')
edit(2822,'60,24','60,28')
edit(2842,'Позже можно менять героя в деревне.','Другие облики открываются в призыве, синтезе и событиях.')
edit(2843,'Дом можно сменить.','Выбор навсегда. Родная стихия усиливает подходящие техники.')
edit(2843,'${accent16[i]}','${accent16[i]} · ${blessing17(i)}')
edit(2848,'if(!lands14[i]','if(state16.village>=0||!Number.isInteger(i)||!lands14[i]')
edit(2850,'stock16()[0]=Math.max(1,stock16()[0])','giveSkin17(g.hero)')
cut(2866,2873)
edit(2971,']','],')
a[2971]+=" ['Энергия',n=>world17.energy+=n],['Сезонные жетоны',n=>world17.medals+=n]"
a[2980]=' const heroList=ids13.map(i=>heroes[i])'
edit(2990,"${send('skin'","${send('blade','Клинок затмения')}${send('skin'")
a[3018]=" }else if(op==='blade'){deliver17(0,0);text='Клинок затмения · в сумке'}else return"
edit(2994,'d.hero>=13?d.hero+1:d.hero','ids13[d.hero]')
a[3010]="  giveSkin17(k,3);text=heroes[k]+' · '+skinColors16[tier17[k]]+' ×3'"
cut(3012,3014,'  s.aw[base16(k)]=3;g.hero=k;if(higher16.includes(k)&&k<38)s.asc[k]=true')
edit(3021,'init16();draw();','init16();init17();draw();')
a[3021]=['collection','economy','wish','icons','town'].map(n=>source(n+'17.js')).join('\n')+'\n'+a[3021]
let html=a.slice(1).join('\n').replaceAll('1.6</','1.7</').replace('Атлас движений · 1.6','Атлас движений · 1.7').replace('</body>','<style>'+source('style17.css')+'</style></body>')
if(!html.includes('.town17{'))html+='<style>'+source('style17.css')+'</style>'
try{new(require('node:vm').Script)(html.split('<script>')[1].split('</script>')[0])}catch(err){console.error(err.stack.slice(0,400));process.exit(1)}
fs.mkdirSync('.tmp13',{recursive:true});fs.writeFileSync('.tmp13/check17.txt',html)
fs.writeFileSync('builds/AshMoon-1.7.html',html.replace(/__PN17_(\d+)__/g,(_,n)=>blobs[n]))
console.log('AshMoon 1.7',fs.statSync('builds/AshMoon-1.7.html').size)
