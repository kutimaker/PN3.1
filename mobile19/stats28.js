// This module is shared by the story engine and the server's combat snapshots.
function bookBonus28(g){
 const counts=[0,0,0,0]
 const book=g.album28
 for(const [k,groups] of [['heroes',pools17],['pets',petRanks18]]){
  for(const [tier,ids] of groups.entries())for(const id of ids)if(book?.[k]?.[id]===2){
   const [slot,value]=entryBonus28(k,id,tier)
   counts[slot]+=value
  }
 }
 const title=g.rpg16?.title
 if(Number.isInteger(title)&&title>=0&&title<33&&g.rpg16?.badges?.includes(title)){
  const [slot,value]=titleBonus28(title);counts[slot]+=value
 }
 return counts
}
function entryBonus28(k,id,tier){
 const index=(id+(k==='pets'?1:0))%4
 return [index,[4,1,5,2][index]*(tier>=4?2:1)]
}
function titleBonus28(i){
 const j=i%4
 return [j,[35,6,90,40][j]*(1+Math.floor(i/11))]
}
function applyBook28(x,g){
 const [hp,atk,def,crit]=bookBonus28(g)
 x.max+=hp;x.atk+=atk;x.def+=def;x.crating+=crit
 return x
}
