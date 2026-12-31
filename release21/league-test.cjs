'use strict'
const assert=require('node:assert/strict')
const league=require('./league.cjs')
const original=Date.now
let time=Date.UTC(2026,11,28,12)
Date.now=()=>time
try{
 const db={guilds:[{name:'Север'},{name:'Юг'}],players:{}}
 for(let i=0;i<6;i++)db.players[i]={id:i+1,name:'Игрок '+i,clan:i%2?'Юг':'Север',gold:0,items:[0,0,0,0],wins:0,worn:-1}
 const play=(i,cmd='state')=>league.play(db,db.players[i],{cmd},assert.ok)
 const users=Object.values(db.players)
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)play(i,'world')
 assert.throws(()=>play(1,'world'))
 while(play(4).hp)play(4,'world')
 assert.throws(()=>play(5,'world'))
 for(let i=0;i<5;i++)assert.equal(users[i].items.reduce((v,w)=>v+w),1)
 assert.equal(users[5].gold,0)
 time+=86400000
 assert.equal(play(0).world,4);assert.equal(play(0).hp,0)
 const gold=users.map(p=>p.gold)
 time+=6*86400000
 assert.equal(play(0).hp,900)
 assert.deepEqual(users.map((p,i)=>p.gold-gold[i]),[120,80,120,80,120,0])
 assert.equal(play(0).hit,0);assert.equal(users[0].gold-gold[0],120)
 console.log('OK · Победа, лимиты, смена недели, однократные выплаты')
}finally{Date.now=original}
