'use strict'
const vm=require('node:vm')
// Extract only pure game logic from the pinned 1.9 archive. No browser emulation or runtime eval.
module.exports=function combatSource(script,stats,server){
 const lines=script.split('\n')
 const piece=(a,b=a)=>lines.slice(a-99,b-98).join('\n')
 const fn=name=>{
  const i=lines.findIndex(line=>line.startsWith('function '+name+'('))
  if(i<0)throw Error('Unknown combat function '+name)
  for(let n=1;n<130;n++){
   const body=lines.slice(i,i+n).join('\n')
   try{new vm.Script(body);return body}catch{}
  }
  throw Error('Incomplete combat function '+name)
 }
 const shared=['special','mageSpecial15','ultra','moveName16','kit16','signature16','petPower18','petGuard22','petMove','cooldown19','beginCooldown19','legal141','order13','chooseMove','weight','affinity','hitChance','critChance','roll','armor','strikeBase16','strike','hazard14','elementBonus17','available14','parts14','power','sets15','setAura21','benefit22','applyPlus181'].map(fn).join('\n')
 const model=['fighter','applyModel','enhance','setup','playerSchool','equipHero16','preparation','maskState'].map(fn).join('\n')
 const text=[
 'const engine28=(()=>{',
 piece(258,311),piece(313,320),piece(324,412),piece(858),piece(912),piece(916,960),piece(962),piece(1014),
 piece(1112,1151),piece(2873),piece(2868,2869),piece(2898,2948),piece(3287,3298),piece(3582,3590),piece(3817,3825),
 piece(4283),piece(3601),piece(4801,4805),piece(604),piece(645,647),piece(2445),
 'const tech=Array(15).fill(1),testing16=false,levels14=[1,2,6,10,13,16],collections14=Array.from({length:14},()=>[0])',
 'passives15.push([8,3,11],[7,11,1],[9,2,0],[7,11,1],[8,3,12])',
 'const cooldowns19=[1,2,2,3,3,4],charge141=x=>x.count-(x.lastUlt141||0),ready141=x=>charge141(x)>=3',
 'function masterTurn22(){} function caveTurn21(){}',
 stats,shared.replace('const v=state16.village','const v=x.village28').replace('!x.enemy13&&s>=0','s>=0'),
 'function build28(g){ const vault=g.vault,dojo=g.dojo,state16=g.rpg16,world17=g.rpg17,plus181=i=>world17.plus181?.[i]||0,rank16=i=>stage19(plus181(i)),skinRank16=i=>Math.max(tier17[i]||0,world17.legacy?.[i]||0)',
 piece(2875),model.replace('  x.hp=x.max;x.mp=x.cap','  applyBook28(x,g);x.hp=x.max;x.mp=x.cap'),
 'return fighter(g.hero,g.lv)}',server,'})()'
 ].join('\n')
 // The equipment and set functions depend on the current fighter's level and equipment.
 const scoped=['available14','parts14','power','sets15','setAura21','benefit22'].map(fn).join('\n')
 const result=text.replace(scoped,'').replace('function build28(g){','function build28(g){\n'+scoped+'\n')
 new vm.Script(result)
 return result
}
