function map13(n){
 const k=Math.floor(n/5),c=chapters13[k],land=Math.floor(k/5),locked=!open14(n),e=encounter14(0,n)
 const route=routes13[land].map(([x,y],j)=>[x,Math.min(71,Math.max(27,y+((k%5*3+j*2)%7-3)*3))])
 let path='M '+route[0].join(' ')
 route.slice(1).forEach(([x,y],j)=>{
  const [a,b]=route[j]
  path+=' C '+[(a+x)/2,b,(a+x)/2,y,x,y].join(' ')
 })
 const road='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+['#392215','#ffefba'].map((color,i)=>'<path d="'+path+'" fill="none" stroke="'+color+'" stroke-width="'+(i?.78:1.45)+'" stroke-dasharray="1.2 1.6" stroke-linecap="round"/>').join('')+'</svg>'
 const markers=route.map(([x,y],j)=>{
  const id=k*5+j,done=beaten14(id),ready=!done&&open14(id)
  return '<button class="node13 '+(done?'past13':ready?'now13':'locked13')+(j===4?' boss13':'')+'" style="left:'+x+'%;top:'+y+'%" aria-pressed="'+(n===id)+'" onclick="openStory13('+id+')" aria-label="'+room13(id)+' · '+(done?'Пройдено':ready?'Открыто':'Закрыто')+'">'+(done?'✓':j===4?'☠':ready?'✦':lock13)+'<span>'+(id%25+1)+'<em> · '+room13(id)+'</em></span></button>'
 }).join('')
 const jump=(from,len)=>Math.max(from,Math.min(from+len-1,Math.floor(from/25)*25+journey13.regions14[Math.floor(from/25)]))
 const tabs=lands14.map((s,j)=>'<button onclick="openStory13('+jump(j*25,25)+')" aria-pressed="'+(land===j)+'">'+s+'</button>').join('')
 const arcs=Array.from({length:5},(_,j)=>{const from=land*25+j*5;return '<button onclick="openStory13('+jump(from,5)+')" aria-pressed="'+(j===k%5)+'">'+(beaten14(from+4)?'✓ ':'')+(j*5+1)+'–'+(j*5+5)+'</button>'}).join('')
 const pet=enemyPet13(e.hero,n)
 return '<section class="journey13"><header><button onclick="closeStory13()">‹ В город</button><strong>Страна '+c.land+'</strong><b>'+journey13.cleared+' / 125</b></header><div class="atlas13"><div class="terrain13 land13-'+land+'">'+road+markers+'<nav class="arcs14">'+arcs+'</nav></div><nav>'+tabs+'</nav></div><aside><small>Глава '+(k+1)+' · '+c.title+'</small><h2>'+room13(n)+'</h2><p>'+(beaten14(5*k+4)?c.ending:c.intro)+'</p><fieldset><legend>'+(e.boss?'Босс':e.elite?'Элита':'Противник')+' · Ур. '+(e.elite||e.boss?Math.max(e.level,g.lv-2):e.level)+'</legend><div class="face13">'+sprite(e.hero)+familiar(pet)+'</div><b>'+heroes[e.hero]+' · '+pets[pet]+'</b></fieldset><fieldset><legend>Добыча · '+(e.legend?'шанс легендарной вещи':'до «'+rare[Math.min(4,gradeCap14(e.level))]+'»')+'</legend>'+lootLine13(n)+'</fieldset>'+
 counterHint14(e)+(!locked&&(e.boss||e.elite)?'<button onclick="planTeam14(0,'+n+',0)">Подобрать отряд</button>':'')+prepLine(requiredPrep(0,n))+'<button class="start13" onclick="fightStory13('+n+')" '+(locked?'disabled':'')+'>'+(locked?'Сначала пройди «'+room13(n-1)+'»':beaten14(n)?'Повторить бой':requiredPrep(0,n)>preparation().total?'Как усилиться':'Вступить в бой')+'</button></aside></section>'
}
