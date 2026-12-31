const thresholds19=[1,4,9]
const stages19=['I','II','III']
const talents19=['Атака +3%','Здоровье +6%','Вампиризм +3%']
const stage19=level=>Number(level>=1)+Number(level>=4)+Number(level>=9)
const rank16=i=>stage19(plus181(i))
const ascended19=(i,level=plus181(i))=>stage19(level)===3&&higher16.includes(i)&&i<38
function inherit19(){
 if(g.awakening19)return
 // Old forms used a shared paid rank. Only convert skins actually owned at migration.
 for(const i of ids13)if(world17.skins[i]>0){
  const n=Math.min(3,Math.max(0,state16.aw[base16(i)]||0))
  if(n)world17.plus181[i]=Math.max(plus181(i),thresholds19[n-1])
 }
 g.awakening19=true
}
function awakening19(i){
 const n=rank16(i)
 const cards=thresholds19.map((level,j)=>`<div class="${n>j?'earned19':n===j?'next19':''}"><b>${n>j?'✓ ':''}${stages19[j]} · +${level}</b><small>${talents19[j]}</small></div>`).join('')
 return `<section class="awakening19"><div>${cards}</div><p>${n===3?'Все этапы пройдены.':'Пробуждение '+stages19[n]+' откроется автоматически на +'+thresholds19[n]+'.'} Каждый этап усиливает техники на 4,5%.${higher16.includes(i)&&i<38?' На +9 также откроется высшая форма с бонусом 5% к скорости и 35 к пробитию.':''}</p></section>`
}
function notice19(i,level,won){
 const n=stage19(level)
 if(n===3)return ''
 const imminent=thresholds19[n]===level+1
 if(!imminent&&won)return ''
 return `<div class="notice19">${won?'Открыто пробуждение':imminent?'При успехе откроется пробуждение':'Следующее пробуждение'} ${stages19[n]} · +${thresholds19[n]}<br>${talents19[n]} · Техники +4,5%${n===2&&ascended19(i,9)?'<br>Высшая форма · Скорость +5% · Пробитие +35':''}</div>`
}
