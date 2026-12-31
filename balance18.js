// Route difficulty determines loot. Combat level follows the player without mirroring every upgrade.
function foeLevel18(e){
 const weight=e.boss?.94:e.elite?.90:.87
 return Math.max(1,Math.min(g.lv,Math.round(g.lv*weight+e.level*(1-weight))))
}
function opponent(){
 if(duel15&&g.mode>=2)return opponent15(duel15)
 const e=encounter14()
 if(g.mode>=2)return fighter(e.hero,e.level,true)
 const x=fighter(e.hero,foeLevel18(e),true),player=fighter(g.hero,g.lv)
 const early=g.mode===0&&journey13.room<3
 const depth=g.mode===0?(journey13.room+1)/250:g.floor/101
 const [hero,pet,skills]=e.matches,danger=e.boss||e.elite
 const pressure=e.boss?(e.final?.54:.45):e.elite?.24:0
 const quality=g.equip.reduce((v,o)=>v+(available14(o)?power(o):0),0)/800
 const gear=Math.min(1,quality/9)
 // Give each opponent part of the current kit's stats. Extra gear, a better
 // pet, country choices and an appropriate counter remain player advantages.
 const factor=early?.74:e.final?.98:e.boss?.968:e.elite?.963:.925
 const counters=danger?Number(hero)+Number(pet)+Number(skills):0
 // Fire and turn-bound control bypass armour and need a smaller direct hit budget.
 const threat=[.048,.064,.022,.04,0][e.hero-62]||0
 const mod=factor+.012*depth-.028*gear-counters*.012-threat
 const blend=(key,weight,scale=mod)=>{
  const target=player[key],base=x[key]
  return Math.round(Math.min(target*1.01,base*(1-weight)+target*weight)*scale)
 }
 const routeHP=g.mode===0&&path18(journey13.room)===0&&!beaten14(journey13.room)
 x.max=x.hp=Math.max(1,blend('max',danger?.89:.80,mod/(routeHP?1.09:1)))
 x.atk=Math.max(1,blend('atk',danger?.88:.80,Math.min(.99,mod+.018)))
 x.def=blend('def',.71,.925)
 x.spd=Math.min(player.spd*.99,blend('spd',.74,.957+pressure*.055))
 x.interval=Math.round(100000/x.spd)
 x.minAtk=Math.floor(x.atk*.9);x.maxAtk=Math.ceil(x.atk*1.1)
 x.hit=Math.round(x.hit*.48+player.hit*.52)
 x.evade=Math.round(x.evade*.5+player.evade*.45)
 x.pen=Math.round(player.pen*.64)
 x.parry=Math.min(x.parry,player.parry)
 x.pve18=true
 x.tough=Math.round(x.tough*.5+player.tough*.48)
 x.crating=Math.round(x.crating*.56+player.crating*.4)
 if(danger){
  x.aspect14=e.kind;x.pressure14=pressure;x.petCounter14=pet;x.techCounter14=skills
  x.shield=Math.round(x.max*pressure*(pet?.02:.10))
  x.el=(e.school+1)%5
 }
 return x
}
