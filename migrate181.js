function migrate181(){
 const w=world17,s=state16
 for(let old=62;old<=66;old++){
  const i=redirect181(old)
  for(const table of [w.skins,s.shards]){
   if(table?.[old])table[i]=(table[i]||0)+table[old]
   if(table)delete table[old]
  }
  for(const table of [w.plus181,w.legacy,s.aw,s.looks,vault.suits]){
   if(table?.[old]!=null)table[i]=Math.max(table[i]??-1,table[old])
   if(table)delete table[old]
  }
  for(const table of [s.records,s.asc]){
   if(table?.[old])table[i]=true
   if(table)delete table[old]
  }
  const invested=v=>v?.reduce((a,b)=>a+b,0)??0
  if(invested(g.school[old])>invested(g.school[i]))g.school[i]=g.school[old]
  delete g.school[old]
 }
 for(const arr of [g.school,vault.suits])if(Array.isArray(arr)&&arr.length>62)arr.length=62
 s.previous=redirect181(s.previous)
 for(const o of s.history)if(o.kind===0&&o.art>=62&&o.art<=66){
  o.art=redirect181(o.art);o.name='Облик · '+heroes[o.art]
 }
}
