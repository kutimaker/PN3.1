'use strict'
// Adapt the archived offline build at packaging time. Fail on a changed integration point.
function edit(source,changes){
 for(const [from,to] of changes){
  const next=source.replace(from,()=>to)
  if(next===source)throw Error('Missing integration point: '+from)
  source=next
 }
 return source
}
exports.owner=s=>edit(s,[["<div class=between><span>Отдельное сохранение",'<div class=barrow><button class=hot onclick="players27()">Игроки и выдача</button></div><div class=between><span>Отдельное сохранение']])
exports.arena=(s,league)=>edit(s,[
 [/function resolve\(m,loser\)\{[\s\S]*?(?=function act\()/,league+'\n'],
 ['p.score=1000;p.match=null','p.score=p.npc?875+Number(p.id.slice(4))*11:1000;p.match=null'],
 [" check(p,'Войдите в сеть')",` check(p&&!p.npc,'Войдите в сеть')
 if(cmd==='name'){
  check(p.auto&&valid(d.name)&&!players().some(v=>v!==p&&v.name.toLowerCase()===d.name.toLowerCase()),'Имя занято или недопустимо')
  p.name=d.name;if(int27(d.hero,0,109)&&![12,13].includes(d.hero))p.hero=d.hero;delete p.auto
 }`],
 [" if(cmd==='invite'){",` if(cmd==='solo'){
  m=solo27(p,user(d.id),p.duty,d.rank)
  league.fights=10-p.duty.fights
 }
 if(cmd==='invite'){`],
 ['check(q&&q!==p&&!p.match','check(q&&!q.npc&&q!==p&&!p.match'],
 [/  check\(d.k!==3\|\|m.mana\[a\]>=3[\s\S]*?(?=\n \}\n if\(cmd!=='state')/,`  if(attack27(m,p,q,d.k))m=null
  else if(m.solo){
   const k=m.mana[1]>=3?3:m.mana[0]>=3&&m.log.length%4===1?1:(m.log.length+q.hero)%3===0?2:0
   if(attack27(m,q,p,k))m=null
  }`],
 ["if(cmd!=='state'||lastSeason", "if(m)m.ranks=m.ids.map(id=>rank27(user(id)))\n if(cmd!=='state'||lastSeason"],
 [/players:players\(\)\.sort\(.*$/m,'players:standings27(),rank:rank27(p)}']
])
exports.game=s=>edit(s,[
 ["function arena15(page=0){",`function arena15(page=0){
 if(!testing16&&page===0)return board27()`],
 ["Рейтинговые соперники · боты","Тренировка · без смены мест"],
 ["Победа даёт +25 рейтинга и 1–3 жетона и 1 ✧. Поражение отнимает 10 рейтинга.","На тренировке можно заработать жетоны и монету призыва. Места в общей таблице меняются только в рейтинговых боях."],
 ["['Арена','Дуэль PvP','Лавка','Журнал'].map","(testing16?['Арена','Дуэль PvP','Лавка','Журнал']:['Рейтинг','По коду','Лавка','Журнал','Тренировка']).map"],
 ["if(prior?.fights)w.journal.push","if(testing16&&prior?.fights)w.journal.push"],
 [" const d=daily17(),p=place17(),r=bounty17(p),h=hub15",` if(!testing16)return pane15('<div class=rank17>'+sprite(g.hero)+'<b>'+skinName181(g.hero)+'</b></div><h2>Тренировка</h2><p>Победы '+hub15.wins+' · поражения '+hub15.loss+'</p><p>Осталось тренировок '+(10-daily17().fights)+'/10</p><p>'+hub15.points+' жет. · '+world17.medals+' сезон.</p>'+btn15('Обновить тренировку','hub15.seed++;persist();arena15(4)')+world17.journal.map(o=>btn15('Забрать за место № '+o.place,'claimRank17('+o.day+')',true)).join(''))
 const d=daily17(),p=place17(),r=bounty17(p),h=hub15`],
 ["if(result.token)window.arena19.joined=true","if(result.token)window.arena19.joined=!result.p?.auto; if(result.delivery)window.pulse27()"],
 ["if(result.error){const box=", "if(result.error){if($('net16'))netTimer16=setTimeout(()=>{if($('net16')&&$('modal').open)net16()},2600);const box="],
 ["const panes=[['Рейтинг','network16(0)'","const panes=[['Рейтинг','board27()'"],
 [/<div class=eventgrid16>\$\{m\.names\.map.*?(?=<div class=barrow>)/,"${duelView27(m)}"],
 [/ body=btn15\('Пригласить друзей','inviteFriends24\(\)',true\)\+\(result.league\?.*$/m," body=arena29(result,action)"],
 ["pop6('Сеть · '+p.name","pop6((m?'Поединок':netView16===0?'Арена':'Сеть')+' · №'+result.rank"],
 ["const invite=p.invite&&!m&&p.invite.until>Date.now()?action('Принять вызов · '+p.invite.name", "const invite=p.invite&&!m&&p.invite.until>Date.now()?action('Принять вызов · №'+players.find(x=>x.id===p.invite.id)?.rank+' '+p.invite.name"],
 ["portal15(m?[]:panes,","portal15(netView16===0?tabs29():panes,"],
 ["const scroll=$('modal').scrollTop\n pop6((m?'Поединок'", "const scroll=$('modal').scrollTop,showRewards27=$('awards27')?.open\n pop6((m?'Поединок'"],
 ["$('modal').scrollTop=scroll\n netTimer16", "$('modal').scrollTop=scroll;if($('lookup27'))$('lookup27').value=ladder27.q;if(showRewards27&&$('awards27'))$('awards27').open=true\n netTimer16"],
 ["document.activeElement?.id==='clan16'","['clan16','lookup27'].includes(document.activeElement?.id)"]
])
