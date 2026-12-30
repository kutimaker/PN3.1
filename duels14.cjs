module.exports=async({ev,assert})=>{
 const result=await ev(()=>{
  let seed=79;Math.random=()=>((seed=seed*16807%2147483647)-1)/2147483646
  g.lv=57;g.rank=15;g.mode=1;g.floor=100;g.equip=types.map((_,i)=>item(i,4,4,i))
  const e=encounter14(),profile=[],attempt=(count)=>{
   let wins=0
   for(let i=0;i<count;i++){
    const u=fighter(g.hero,g.lv),v=opponent();u.time=100/u.spd;v.time=100/v.spd
    const end=plan13(u,v).at(-1)
    if(end.left.hp/end.left.max>end.right.hp/end.right.max)wins++
   }
   return wins
  }
  g.skills=[...new Set([...e.skills,4,8,1,0,2,3,7])].slice(0,6)
  for(const id of ids13.filter(i=>native[i]===e.school)){
   const row=[heroes[id]]
   for(const pet of roster12.map((r,i)=>i).filter(i=>i>=3&&e.traits.includes(roster12[i].type))){
    g.hero=id;g.pet=pet;row.push(attempt(40))
   }
   profile.push(row)
  }
  const totals=[]
  for(const m of [0,1]){
   g.mode=m;g.lv=m?55:32;g.equip=types.map((_,i)=>item(i,5,10,i))
   const runs=Array.from({length:m?11:25},(_,j)=>m?Math.min(101,(j+1)*10):5*j+4)
   const scores=[0,0,0,0,0],bad=[0,0,0,0,0],fixed=[],adapted=[]
   for(const n of runs){
    if(m)g.floor=n;else journey13.room=n
    const s=encounter14()
    for(const [i,mask] of [0,1,2,4,7].entries()){
     g.hero=mask&1?ids13.find(id=>native[id]===s.school):0
     g.pet=mask&2?roster12.findIndex((r,id)=>id>=3&&s.traits.includes(r.type)):3
     g.skills=mask&4?[...new Set([...s.skills,1,0,2,3,4,7])].slice(0,6):[1,0,2,3,4,7]
     const w=attempt(40)
     scores[i]+=w;if(w===0)bad[i]++
     if(!mask)fixed.push(w);if(mask===7)adapted.push(w)
    }
   }
   totals.push({mode:m,tests:runs.length*40,scores,bad,fixed,adapted})
  }
  return {profile,totals}
 })
 console.log(JSON.stringify(result));for(const t of result.totals){assert(t.scores[4]>t.scores[0]);assert(t.bad[0]>0)}
}
