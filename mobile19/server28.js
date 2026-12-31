// Construct a fresh numeric combat profile. Never return a campaign save, login or inventory.
const number28=(v,limit,base=0)=>Number.isFinite(v)?Math.min(limit,Math.max(base,Math.trunc(v))):base
function snapshot(p,source,lv=1){
 const npc=p.npc||!source,hero=source?.hero??p.hero
 const l=source?number28(source.lv,10000,1):p.npc?Math.max(1,lv+Math.floor((p.score-1200)/300)):1
 const pet=source?.pet>=3&&source.pet<=44&&source.rpg17?.pets?.[source.pet]?source.pet:npc&&p.npc?3+hero%42:-1
 const s=source?.rpg16||{},w=source?.rpg17||{},vault=source?.vault||{}
 const part=(o,t)=>o&&o.t===t&&int27(o.r,0,5)&&int27(o.skin,0,13)?{t,r:o.r,n:number28(o.n,10),skin:o.skin,star17:o.skin===10&&t===0&&!!o.star17,legacy:!!o.legacy}:null
 const g={mode:2,hero,lv:l,pet,gear:[0,0,0],rank:number28(source?.rank,15),skills:[],school:{[hero]:[0,1,2].map(i=>number28(source?.school?.[hero]?.[i],2*l+4))},
  equip:Array.from({length:8},(_,t)=>source?part(source.equip[t],t):p.npc?{t,r:Math.min(5,Math.floor(l/10)),skin:hero%9,n:Math.min(8,Math.floor(l/12))}:null),
  vault:{suits:{[hero]:number28(vault.suits?.[hero],30)},companions:{[pet]:number28(vault.companions?.[pet],30)},stones:[0,1,2].map(i=>number28(vault.stones?.[i],31,1))},
  dojo:{pets:{[pet]:[0,1,2].map(i=>number28(source?.dojo?.pets?.[pet]?.[i],5,1))}},
  rpg16:{wing:int27(s.wing,0,8)&&s.wings?.[s.wing]>=0?s.wing:-1,wings:Array.from({length:9},(_,i)=>number28(s.wings?.[i],5)),title:s.title,badges:Array.isArray(s.badges)?s.badges:[]},
  rpg17:{plus181:{[hero]:number28(w.plus181?.[hero],16)},legacy:{[hero]:number28(w.legacy?.[hero],5)}},
  master22:{ranks:[0,1,2].map(i=>number28(source?.master22?.ranks?.[i],100))},album28:source?.album28}
 const x=build28(g)
 x.village28=number28(s.village,4);x.plus28=g.rpg17.plus181[hero]
 x.title28=g.rpg16.badges.includes(s.title)&&int27(s.title,0,32)?s.title:-1
 x.time=100/x.spd
 if(p.worn===0)x.atk=Math.round(x.atk*1.03)
 if(p.worn===1)x.def=Math.round(x.def*1.05)
 if(p.worn===2)x.leech14+=1
 if(p.worn===3)x.cap=x.mp+=10
 x.minAtk=Math.floor(x.atk*.9);x.maxAtk=Math.ceil(x.atk*1.1)
 return x
}
function advance(m,choice){
 const i=m.ids.indexOf(m.turn),x=m.units[i],y=m.units[1-i]
 if(choice!=null&&(!Number.isInteger(choice)||!legal141(x,choice)||ready141(x)&&choice!==-2))throw Error('Техника недоступна')
 const before=y.hp
 const res=strike(x,y,choice??undefined),heroDmg=before-y.hp
 const pre=m.units.map(v=>[v.hp,v.mp,v.shield]),assist=petMove(x,y)
 m.log.push(legends[x.i][0]+' · '+res+assist)
 const frame={n:m.log.length,i,res,heroDmg,assist,pre,units:structuredClone(m.units)}
 m.frames.push(frame);if(m.frames.length>6)m.frames.shift()
 m.turn=m.ids[m.units[0].time<=m.units[1].time?0:1]
 m.deadline=Date.now()+90000
 if(x.hp<=0||y.hp<=0||m.log.length>=60){
  const [a,b]=m.units
  return a.hp/a.max>b.hp/b.max?1:0
 }
 return -1
}
return {snapshot,advance}
