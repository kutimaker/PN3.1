'use strict'
const fs=require('node:fs'),path=require('node:path')
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replaceAll('\r\n','\n')
module.exports=function install(html){
 function patch(needle,replacement){
  const out=html.replace(needle,()=>replacement)
  if(out===html)throw Error('Не найдена точка интеграции деревни: '+needle)
  html=out
 }
 patch(/let idleTimer17\s+function idle17\(\)\{[\s\S]*?\n\}/,read('walk.js'))
 patch(/function npc17\(k\)\{[\s\S]*?\n\}/,read('season.js'))
 patch('${npc17(0)}${npc17(1)}','${npc17(0)}${npc17(1)}${npc17(2)}<span class="ground20" aria-hidden="true"></span>')
 patch('onclick="panel(1)"><canvas id=waiting17','title="Нажмите на дорогу для перемещения · A/D или ←/→" onclick="inspect20(event)"><canvas id=waiting17')
 patch(/\$\{task\('Цепочка недели'.*?\)\}/,'${seasonTask20(task)}')
 patch("['События','events16()'],['Крылья'","['Сезонные задания','season20()'],['События','events16()'],['Крылья'")
 patch("j===4?'id=gifts17'","j===5?'id=gifts17'")
 patch("['Коллекции','collection16()'],['Онлайн','network16()']","['Задания','season20()'],['Коллекции','collection16()'],['Онлайн','network16()']")
 patch('function victory17(e,n){','function victory17(e,n){\n seasonVictory20(e)')
 patch('const {msg,loot}=rewards14(win);',"if(arenaMode17())record20('arena');const {msg,loot}=rewards14(win);")
 patch('s.coins-=n\n const batch=',"s.coins-=n;record20('wish',n)\n const batch=")
 patch('w.quest=2;w.finished=d.day',"w.quest=2;w.finished=d.day;record20('post')")
 patch('w.food[k]--;w.energy+=v','w.food[k]--;w.energy+=v;record20("meal")')
 patch("d.claimed.push(i);world17.energy","d.claimed.push(i);record20('gift');world17.energy")
 patch('const now=Date.now(),d=clock17(now)','const now=Date.now(),d=clock17(now);tickSeason20()')
 patch('</body>','<style>'+read('town.css')+'</style></body>')
 return html
}
