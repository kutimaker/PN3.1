const fs=require('node:fs'),path=require('node:path')
const file=p=>path.join(__dirname,p)
const read=p=>fs.readFileSync(file(p),'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').trimEnd()
const src=fs.readFileSync(file('builds/AshMoon-1.4.1.html'))
if(require('node:crypto').createHash('sha256').update(src).digest('hex')!=='07adbb9d38077e0ff54b5271c95e587ab8a2298f2d1eb74c444e17b38a57fbfd')throw Error('Требуется сборка 1.4.1 через Git LFS')
const blobs=[]
let h=src.toString().replace(/[a-zA-Z0-9+/]{200,}/g,x=>'__BLOB_'+(blobs.push(x)-1)+'__')
function patch(a,b,end){
 const i=h.indexOf(a),j=end?h.indexOf(end,i+a.length):i+a.length
 if(i<0||j<0||h.indexOf(a,i+1)>=0)throw Error('Проверьте место замены '+a)
 h=h.slice(0,i)+b+h.slice(j)
}
const before=(s,p)=>patch(s,p+'\n'+s)
const after=(s,p)=>patch(s,s+'\n'+p+'\n')
h=h.replaceAll('1.4.1</','1.5</')
let css='',images=''
for(let j=0;j<=10;j++){
 const type=j<2?'jpeg':'webp',data=fs.readFileSync(file('assets15/'+j+'.'+type)).toString('base64')
 const url='data:image/'+type+';base64,__BLOB_'+(blobs.push(data)-1)+'__'
 if(j<2)images+='<img hidden id="sheet15-'+j+'" src="'+url+'">'
 else css+='--a15-'+j+':url("'+url+'");'
}
before('<script>',images+'<style>:root{'+css+'}</style>')
before('heroes.push(...legends.map',read('heroes15.js'))
before('book.forEach((r,i)=>legends','book.push(...forms15)')
after('if(x.cast==2)return ultra(x,y);x.sure=true;', 'if(x.i>=38)return mageSpecial15(x,y)')
after('const vault=g.vault;',`for(let i=38;i<50;i++){
 g.school[i]??=[0,0,0];g.school[i+12]=g.school[i];vault.suits[i]??=0
 Object.defineProperty(vault.suits,i+12,{get(){return this[i]},set(v){this[i]=v},enumerable:true,configurable:true})
}`)
patch('i!==12&&i!==13)','i!==12&&i!==13&&(i<50||g.awake15[i-50]))')
patch('ids13.indexOf(i)+d+36)%36','ids13.indexOf(i)+d+ids13.length)%ids13.length')
patch('i=(j+38)%38','i=j')
patch('Семь миров · 36 героев',"Герои · '+ids13.length+' форм")
patch('t=roster()+','t=promotion15(g.hero)+roster()+')
after('function sprite(i){','if(i>=38)return stand15(i)')
before('const move11=',read('motion15.js'))
patch("k==='ultimate'?choreo10[i][3]","k==='ultimate'?(i>=38?.55:choreo10[i][3])")
after('function meeting11(i,j,key,soft){',"if(i>=38||j>=38)return {gap:.43,height:.49,lift:key==='ultimate'&&!soft?.09:0}")
patch('const poses10=Array.from({length:38}', 'const poses10=Array.from({length:legends.length}')
after('function body10(c,i,id){','if(i>=38)return renderMage15(c,i,id)')
after('function paint11(c,i,key,t,g,soft,miss){','if(i>=38)return spell15(c,i,key,t,g,soft,miss)')
patch('ctx.drawImage(extra10[i],0,1100,1320,1100)',`if(i>=38){
 const cell=document.createElement('canvas');cell.width=cell.height=220
 for(let n=0;n<60;n++){body10(cell,i,n);ctx.drawImage(cell,n%6*220,Math.floor(n/6)*220)}
 }else{
 ctx.drawImage(extra10[i],0,1100,1320,1100)
 ctx.drawImage(i===13?atlas07:images09[i],0,0,1320,1100)}
 `,"ctx.strokeStyle='#fff2'")
patch('const marks14=',read('sets15.js')+'\n','const types=')
before('  x.parry=Math.min(45','  for(const s of sets15())for(const [k,v] of s.bonus)x[keys14[k]]+=v')
patch("'+bonus(o)+'</p></div></div>'","'+bonus(o)+'</p>'+setInfo15(o.skin)+'</div></div>'")
patch("'+info()+'</div></section>'}","'+info()+'</div></section>';desk15()}")
patch('function city(){','function city(){city15()}\n','function pop6(')
before("draw();window.addEventListener('load'",read('window15.js'))
before('</body>','<style>'+read('window15.css')+'</style>')
before('const move11=',"bodyHeights10.push(...Array(24).fill(.79))")
patch('AshMoon · Семь миров','AshMoon · Девять миров')
patch('Атлас движений · 1.4.1','Атлас движений · 1.5')
patch('t=schoolUI(x)','t=skills15(x)')
patch("$('content').innerHTML=t;if(i===5)","$('content').innerHTML=i===5?market15(t):t;if(i===5)")
patch("'panel(10)':j==0?'journal()':'changeMode('+j+')'","'panel(10)':j==0?'villages15()':j===1?'tower15()':'arena15()'")
patch("function changeMode(j){if(busy)return;","function changeMode(j){if(busy)return;duel15=null;")
after('function opponent(){','if(duel15&&g.mode>=2)return opponent15(duel15)')
patch('if(g.mode===2)g.rating+=win?25:-10','if(g.mode===2)loot+=settle15(win)')
patch('if(g.mode===1)loot=palaceWin13()',`if(g.mode===1){
    const marks=journey13.summit?0:e.boss?3:1;hub15.marks+=marks
    loot=palaceWin13()+(marks?'<p>Метки Дворца +'+marks+'</p>':'')
   }`)
before('  x.parry=Math.min(45',`  if(g.mode===1&&g.hub15?.perk===1)x.atk=Math.round(x.atk*1.05)
  if(g.mode===1&&g.hub15?.perk===2)x.max=Math.round(x.max*1.08)`)
patch("['Арена теней','Дуэль с ботом. Победа даёт 25 рейтинга, поражение отнимает 10.']","duel15?.kind==='raid'?['Босс гильдии','Награда за победу · 5 жетонов и 50 вклада']:['Арена теней','Дуэль с ботом. Победа даёт 25 рейтинга, поражение отнимает 10.']")
before("draw();window.addEventListener('load'",read('arena15.js'))
patch('g.school[g.hero]=[0,0,0]','g.school[g.hero].fill(0)')
patch("if(forge&&innerWidth<=760)$('desk').lastElementChild.scrollIntoView","if(forge&&innerWidth<=760)$('desk').querySelector('.info').scrollIntoView")
patch(" sel=id;draw()"," sel=id;draw();if(innerWidth<=760)$('desk').querySelector('.info').scrollIntoView({block:'nearest'})")
patch("return c[5].split('|')[o.t]+' '+c[1]","return pieceName15(o)+' · '+c[0]")
patch("function area13(){","function area13(){if(g.mode===2&&duel15?.kind==='raid')return 'Рейд · '+(hub15.raids+1);if(g.mode===3&&duel15)return 'Дуэль PvP';")
patch("let ch=g.mode==3?","let ch=duel15?.kind==='player'&&g.mode===3?['Дуэль · '+heroes[duel15.i],'По коду игрока · без наград и рейтинга']:g.mode==3?")
patch("function goHome(){if(busy)return;","function goHome(){if(busy)return;duel15=null;")
h=h.replaceAll("let t=templates[x.i%templates.length]","let t=templates[(x.i>=50?x.i-12:x.i)%templates.length]")
patch("Герои · '+ids13.length+' форм","Герои · доступно '+ids13.length+' из 60")
patch("Вещи в сумке и на герое отмечены галочкой. Выбери значок, чтобы рассмотреть предмет.","Вещи в сумке и на герое отмечены галочкой. Цифра в углу — номер комплекта. Бонусы открываются за 1, 4 и 8 надетых частей.")
patch("'+name+'</b> · '+packs12[world+1]+'<div>'","'+(skin+1)+'. '+name+'</b> · '+packs12[world+1]+'<details><summary>Ранги и бонусы</summary>'+setInfo15(skin)+'</details><div>'")
new (require('node:vm').Script)(h.slice(h.indexOf('<script>')+8,h.indexOf('</script>')))
fs.mkdirSync(file('.tmp13'),{recursive:true})
fs.writeFileSync(file('.tmp13/check15.txt'),h)
const out=file('builds/AshMoon-1.5.html')
fs.writeFileSync(out+'.tmp',h.replace(/__BLOB_(\d+)__/g,(_,i)=>blobs[i]))
fs.renameSync(out+'.tmp',out)
console.log('AshMoon 1.5',fs.statSync(out).size)
