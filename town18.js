// The unmodified 2720 × 1530 WebP is shared by all ten transparent buttons.
function townIcon17(i){
 const x=(50+530*(i%5))/2220*100,y=(178+653*Math.floor(i/5))/990*100
 return `<i class="medal18" aria-hidden="true" style="background-position:${x}% ${y}%"></i>`
}
function scrollIcon17(){return townIcon17(9)}
let idleTimer17
function idle17(){
 clearInterval(idleTimer17)
 const hero=$('waiting17')
 if(!hero)return
 const actors=[hero,...document.querySelectorAll('canvas[data-villager]')]
 // Hold the relaxed stance, blink, raise hands and settle. Distinct phase and tempo per actor.
 const sequence=[12,12,12,13,12,12,16,16,17,16,16,12,12,12,13,13,13,12,12,16,12,12,12,12]
 const start=performance.now(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 function paint(){
  if(!hero.isConnected){clearInterval(idleTimer17);return}
  if(document.hidden||busy)return
  actors.forEach((el,k)=>{
   const id=k?+el.dataset.villager:g.hero
   const frame=reduced?0:(Math.floor((performance.now()-start)/[155,188,171][k])+k*6)%sequence.length
   body10(el,id,sequence[frame])
   if(!k)el.parentElement.classList.toggle('bored17',frame>=13&&frame<=16)
  })
 }
 paint();idleTimer17=setInterval(paint,75)
}
