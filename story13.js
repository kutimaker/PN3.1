const routes13=[
 [[13,63],[31,32],[49,64],[69,45],[86,67]],
 [[12,59],[29,34],[49,69],[66,43],[85,62]],
 [[13,70],[31,48],[51,68],[68,41],[86,62]],
 [[13,50],[30,72],[49,42],[68,68],[86,39]],
 [[13,67],[32,39],[48,66],[66,42],[86,62]]
]
function map13(n){
 const k=Math.floor(n/5),c=chapters13[k],route=routes13[k],locked=n>journey13.cleared
 let path='M '+route[0].join(' ')
 route.slice(1).forEach(([x,y],j)=>{
  const [a,b]=route[j]
  path+=' C '+[(a+x)/2,b,(a+x)/2,y,x,y].join(' ')
 })
 const road='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="'+path+'" fill="none" stroke="#392215" stroke-width="1.45" stroke-dasharray="1.2 1.6" stroke-linecap="round"/><path d="'+path+'" fill="none" stroke="#ffefba" stroke-width=".78" stroke-linecap="round" stroke-dasharray="1.2 1.6"/></svg>'
 const markers=route.map(([x,y],j)=>{
  const id=k*5+j,done=id<journey13.cleared,ready=id===journey13.cleared
  return '<button class="node13 '+(done?'past13':ready?'now13':'locked13')+(j===4?' boss13':'')+'" style="left:'+x+'%;top:'+y+'%" aria-pressed="'+(n===id)+'" onclick="openStory13('+id+')" aria-label="'+room13(id)+' · '+(done?'Пройдено':ready?'Открыто':'Закрыто')+'">'+(done?'✓':j===4?'☠':ready?'✦':lock13)+'<span>'+(k+1)+'–'+(j+1)+'<em> '+room13(id)+'</em></span></button>'
 }).join('')
 const tabs=chapters13.map((ch,j)=>'<button onclick="openStory13('+Math.min(5*j+4,Math.max(5*j,journey13.cleared))+')" aria-pressed="'+(k===j)+'">'+ch.land+'</button>').join('')
 return '<section class="journey13"><header><button onclick="closeStory13()">‹ В город</button><strong>Страна '+c.land+'</strong><b>'+journey13.cleared+' / 25</b></header><div class="atlas13"><div class="terrain13 land13-'+k+'">'+road+markers+'</div><nav>'+tabs+'</nav></div><aside><small>Глава '+(k+1)+' · '+c.title+'</small><h2>'+room13(n)+'</h2><p>'+(journey13.cleared>=5*k+5?c.ending:c.intro)+'</p><fieldset><legend>'+(boss13(n)?'Босс главы':'Противник')+'</legend>'+foeCard13(n)+'</fieldset><fieldset><legend>Награда за победу</legend>'+lootLine13(n)+'</fieldset><button class="start13" onclick="fightStory13('+n+')" '+(locked?'disabled':'')+'>'+(locked?'Пройди '+(Math.floor((n-1)/5)+1)+'–'+((n-1)%5+1):n<journey13.cleared?'Повторить бой':'Вступить в бой')+'</button></aside></section>'
}
const lock13='<svg viewBox="0 0 32 32" width="52%" aria-hidden="true"><path d="M9 15V10a7 7 0 0 1 14 0v5" fill="none" stroke="currentColor" stroke-width="3"/><rect x="5" y="13" width="22" height="16" rx="3" fill="currentColor"/><circle cx="16" cy="21" r="2.4" fill="#483629"/></svg>'

