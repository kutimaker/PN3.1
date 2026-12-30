// Two sheets per fighter, contact frames 39, 45 and 55.
// Playback state is local to a mounted fighter. Never advance it from the render loop.
const sequences151=new WeakMap()
function alternate151(canvas,i,key){
 if(i<38||!['attack','special'].includes(key))return false
 const state=sequences151.get(canvas)||{}
 const alt=!!state[key]
 state[key]=!alt
 sequences151.set(canvas,state)
 return alt
}
function cel151(id,alt){
 return alt&&id>=36&&id<=47?id-18:id
}
function timeline151(i,key){
 const rush=move11(i,key).close
 const approach=rush?[...run10,17]:[12,16,17],back=rush?retreat10:[16,12]
 switch(key){
 case 'idle':return [12,12,12,16,16,12]
 case 'run':return run10
 case 'jump':return [12,6,7,8,9,10,11,12]
 case 'hit':return [16,13,14,15,15,16,12]
 case 'attack':return [...run10,36,37,38,39,40,41,...retreat10,12]
 case 'special':return [...approach,42,43,44,45,46,47,...back,12]
 case 'ultimate':return [...approach,48,49,50,51,52,53,54,55,56,57,58,59,...back,12]
 }
}
// Hand-painted projectile and impact atlas from the original cast.
// Rows follow roster order. Each triplet is basic, special, ultimate.
const magicInk151=[
 [90,70,9], [92,25,160], [100,113,19], [88,40,18],
 [86,127,140], [101,42,35], [83,150,104], [91,22,77],
 [84,72,130], [81,26,6], [118,57,2], [107,112,38],
 [98,115,44], [117,74,25], [113,19,66], [92,74,117],
 [172,140,174], [95,13,129], [106,175,50], [167,77,22],
 [116,169,157], [87,7,171], [118,2,3], [117,38,160]
]
function effect151(i,key){
 return magicInk151[i-38][key==='ultimate'?2:key==='special'?1:0]
}
