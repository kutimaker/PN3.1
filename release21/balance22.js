// Values are applied once, before the first character or tooltip is built.
function tunePets22(){
 const changes={
  6:[0,17],8:[56,12],10:[64,18],12:[64,24],13:[92,23],
  16:[87,56],17:[48,14],19:[0,17],20:[48,48],22:[44,15],
  25:[72,27],27:[0,16],28:[37,1],29:[42,1],30:[97,20],
  31:[51,7],34:[98,68],36:[36,34],37:[59,29],38:[0,69],
  39:[55,32],40:[91,16],43:[86,33],44:[68,26]
 }
 for(const [i,[dmg,val]] of Object.entries(changes))Object.assign(roster12[i],{dmg,val})
}
function petGuard22(i,lv){
 return 6+(petTier18[i]||0)+lv
}
function combatGold22(e,repeat){
 if(duel15?.kind==='master')return 420+120*duel15.stage
 // Ease the flood of gold late in the two acts. Keep the entry prices affordable.
 const growth=g.mode===0?3*Math.min(e.level,7)+1.65*Math.max(0,e.level-7):3*e.level
 return Math.round((39+growth)*(e.boss?2.4:e.elite?1.6:1)*(repeat?.38:1))
}
function studyCost22(n){return [0,40,110,240,450][n]||0}
