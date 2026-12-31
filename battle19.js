// Durations count only the owner's subsequent turns. Snapshots share no mutable timers.
const cooldowns19=[1,2,2,3,3,4]
function cooldown19(x,id){return Math.max(0,(x.cool19?.[id]||0)-x.count)}
function beginCooldown19(x,id){
 if(id>=0)x.cool19={...x.cool19,[id]:x.count+cooldowns19[x.skills.indexOf(id)]}
}
function levelUp19(count=1){
 g.lv+=count
 if(count>0){
  world17.energy=Math.max(120,world17.energy)
  world17.refill=Date.now()
 }
}
function controls141(){
 const auto=!manual141(),label=auto?'Выключить автобой':'Включить автобой'
 return `<div class="controls141"><button id="auto141" aria-label="Автобой" aria-pressed="${auto}" title="${label}" onclick="toggle141()"></button></div>`
}
function skills141(x){
 const manual=manual141(),canPick=manual&&waiting141&&busy
 return '<div class="strip13">'+x.skills.map((id,k)=>{
  const cd=cooldown19(x,id),name=moveName16(x.i,id),usable=legal141(x,id)
  const reason=cd?'Откат · ещё '+cd+' х.':x.seal?'Печать':x.mp<10?'Мало энергии':!x.ranks[id]?'Не изучено':'Готово'
  const title=name+' · '+reason+' · 10 энергии · откат '+cooldowns19[k]+' х. · '+tech[id][1]
  const badge=cd?cd:!usable?(x.mp<10?'⚡':'×'):canPick?'✓':''
  return `<button class="${cd?'cool19':usable?'':'locked19'}" ${canPick&&usable?'':'disabled'} data-skill="${id}" data-cooldown="${cd}" onclick="pick141(${id})" title="${title}" aria-label="${title}"><canvas class="sig16" data-hero16="${x.i}" data-k="${k}" width="96" height="96"></canvas>${badge?'<b>'+badge+'</b>':''}<small>${name}</small></button>`
 }).join('')+'</div>'
}
