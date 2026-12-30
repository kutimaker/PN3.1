const ids13=legends.map((_,i)=>i).filter(i=>i!==12&&i!==13)
const valid13=i=>ids13.includes(i)?i:0
const nextHero13=(i,d=1)=>ids13[(ids13.indexOf(i)+d+36)%36]
const journey13=g.journey13??={cleared:Math.min(8,g.chapter||0),room:Math.min(8,g.chapter||0),summit:g.floor>101}
g.floor=Math.max(1,Math.min(101,g.floor))
g.hero=g.hero===13?1:valid13(g.hero);g.rival=valid13(g.rival)
if(!Number.isInteger(g.pet)||!roster12[g.pet])g.pet=3
else if(g.pet<3)g.pet+=3
if(!journey13.migrated){
 for(let i=0;i<3;i++){
  vault.companions[i+3]=Math.max(vault.companions[i+3],vault.companions[i])
  dojo.pets[i+3]=dojo.pets[i+3].map((v,k)=>Math.max(v,dojo.pets[i][k]))
 }
 for(const [old,now] of [[12,0],[13,1]])vault.suits[now]=Math.max(vault.suits[now],vault.suits[old])
 journey13.migrated=true
}
journey13.room=Math.min(24,journey13.cleared,journey13.room)
const foes13=[3,1,4,6,7,17,18,19,20,21,9,29,2,14,15,22,23,24,26,25,30,31,32,34,37]
function enemyPet13(i,n=[journey13.room,g.floor,Math.floor(g.rating/25),i][g.mode]){const id=3+((i*11+n*5)%42+42)%42;return id===g.pet?3+(id-2)%42:id}
function opponent(){
 const n=journey13.room,k=g.mode===1?g.floor:Math.floor(g.rating/25)
 const i=[foes13[n],ids13[(k+3)%36],ids13[((k+3)%36+36)%36],g.rival][g.mode]
 const l=[1+Math.floor(n*.65),1+Math.floor((g.floor-1)*.57),Math.max(1,Math.floor((g.rating-950)/25)),g.lv][g.mode]
 const x=fighter(i,l,true)
 if(g.mode===0&&n<4){x.hp=x.max=175+25*n;x.atk=21+3*n;x.minAtk=x.atk-2;x.maxAtk=x.atk+3}
 if((g.mode===0&&boss13(n))||(g.mode===1&&g.floor%10===0)){
  x.hp=x.max=Math.round(x.max*1.18);x.shield=Math.round(x.max*.07)
 }
 if(g.mode===1&&g.floor===101){x.hp=x.max=Math.round(x.max*1.4);x.shield=Math.round(x.max*.12)}
 return x
}
function openStory13(n=Math.min(journey13.cleared,24)){
 if(busy)return
 halt();$('modal').close()
 const map=$('map13')
 map.innerHTML=map13(n)
 if(!map.open)map.showModal()
 map.scrollTop=0
}
function closeStory13(){$('map13').close();goHome()}
function fightStory13(n){
 if(busy||!Number.isInteger(n)||n<0||n>24||n>journey13.cleared)return
 $('map13').close();journey13.room=n;changeMode(0);start()
}
function journal(){openStory13()}
function foeCard13(n){
 const i=foes13[n],j=enemyPet13(i,n)
 return '<div class="face13">'+sprite(i)+familiar(j)+'</div><b>'+heroes[i]+' · '+pets[j]+'</b>'
}
function product13(i){return '<i class="product13" aria-hidden="true" style="background-position:'+i%4*100/3+'% '+Math.floor(i/4)*100/3+'%"></i>'}
function loot13(n){
 const v=1+Math.floor(n/10)
 return [[v,0,0],[0,v,0],[0,0,v],[1,1,1],[v+2,v+2,v+2]][n%5]
}
const mats13=['Копия облика','Дух спутника','Шёлк']
function lootLine13(n){
 return '<div class="loot13">'+loot13(n).map((q,i)=>!q?'':'<span>'+product13([3,7,6][i])+mats13[i]+' ×'+q+'</span>').join('')+'</div>'
}
journey13.silk??=0
function prize13(){
 const n=journey13.room,qty=loot13(n),ch=chapters13[Math.floor(n/5)]
 vault.tokens[0]+=qty[0];vault.tokens[1]+=qty[1];journey13.silk+=qty[2]
 const first=n===journey13.cleared
 if(first){journey13.cleared++;journey13.room=Math.min(24,n+1);g.chapter=Math.min(8,journey13.cleared)}
 return '<h3>'+room13(n)+' · Сокровища</h3>'+lootLine13(n)+(first&&boss13(n)?'<p>'+ch.ending+'</p><b>'+(n===24?'Путь пяти стран пройден':'Открыта Страна '+chapters13[(n+1)/5].land)+'</b>':'')
}
function palaceWin13(){
 const f=g.floor
 if(f===101)journey13.summit=true
 else g.floor++
 return '<p>'+(f===101?'Вершина покорена · 101 / 101':'Открыт этаж '+g.floor)+'</p>'
}
function quick13(r){
 const pick=g.bag.filter(o=>o.r===r&&(r!==4||o.n<10)).sort((a,b)=>a.n-b.n||a.id-b.id)
 filter=-1;mix=pick.slice(0,3).map(o=>o.id);sel=mix[0];draw()
 if(mix.length<3)notify('Не хватает вещей · '+(3-mix.length))
}
function forge13(){
 return '<div class="quick13">'+['Серый мусор','Синие','Фиолетовые','Золотые','Оранжевые'].map((s,i)=>'<button style="color:'+colors[i]+'" onclick="quick13('+i+')">'+s+' · '+g.bag.filter(o=>o.r===i&&(i!==4||o.n<10)).length+'</button>').join('')+'</div>'
}
function tailor13(){
 if(journey13.silk<3||busy)return
 journey13.silk-=3;const o=item(1,Math.min(4,1+Math.floor(journey13.cleared/7)))
 g.bag.unshift(o);sel=o.id;mix=[];filter=-1;draw();notify('Сшито · '+label(o))
}
function silk13(){return '<button onclick="tailor13()" '+(journey13.silk<3?'disabled':'')+'>Сшить доспех · шёлк '+journey13.silk+'/3</button>'}
