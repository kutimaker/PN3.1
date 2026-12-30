// First twelve exposures use the original drawing. Exposures 12–23 add travel and attack phases.
// The rigs use a head, shoulder, wing root or hip pivot in the registered cell.
const joints13={
 12:['paw',.51,.75],13:['paw',.49,.77],14:['frog',.49,.78],
 27:['wing',.43,.64],28:['wing',.46,.6],29:['coil',.56,.75],
 30:['paw',.48,.76],31:['box',.51,.66],32:['flock',.5,.61],
 33:['paw',.53,.77],34:['paw',.52,.77],35:['wing',.49,.59],
 36:['frog',.52,.77],37:['paw',.47,.81],38:['paw',.53,.78],
 39:['wing',.52,.55],40:['cap',.51,.54],41:['float',.5,.66],
 42:['paw',.52,.78],43:['paw',.5,.78],44:['paw',.5,.75]
}
function jointPose13(c,im,i,k){
 const [type,px,py]=joints13[i],id=[2,3,4,4,5,2,6,6,7,9,10,11][k]
 const sw=im.naturalWidth/6,sh=im.naturalHeight/6,u=id%6*sw,v=(i%3*2+Math.floor(id/6))*sh
 const w=[-.62,-1,-.55,.72,1,.58,-.9,-.48,.62,-.7,.9,.38][k]
 function part(l,t,r,b,x,y,a,ox=0,oy=0){
  c.save();c.translate(x+ox,y+oy);c.rotate(a)
  c.drawImage(im,u+l*sw,v+t*sh,(r-l)*sw,(b-t)*sh,l-x,t-y,r-l,b-t)
  c.restore()
 }
 const s=.032,run=k<6
 if(type==='paw'||type==='frog'){
  const flex=w*(type==='frog'?.29:.21)
  // Hind and leading feet have opposite contacts. The belly covers both pivot seams.
  part(0,py-s,px+.007,1,px-.13,py,flex,0,Math.min(0,w)*.022)
  part(px-.007,py-s,1,1,px+.135,py,-flex,0,Math.min(0,-w)*.025)
  part(0,0,1,py+.012,px,py,w*(run?.045:.07),0,-.012)
 }else if(type==='wing'||type==='flock'){
  part(0,0,px+s,1,px,py,w*.19,0,-.018)
  part(px-s,0,1,1,px,py,-w*(type==='flock'?.115:.05),0,-.018)
 }else if(type==='coil'){
  part(0,0,px+s,1,px,py,w*.084)
  part(px-s,0,1,1,px,py,-w*.135,0,-.01)
 }else{
  part(0,py-s,1,1,px,py,type==='box'?0:w*.09)
  part(0,0,1,py+.015,px,py,-w*(type==='cap'?.15:.073),0,-.018*Math.abs(w))
 }
}
function drawPet12(c,i,f,x,y,h,dir=1){
 const group=Math.floor(i/3),extra=f>=12,extension=extra&&second13[group],im=extension||petSheets12[group]
 if(!im?.naturalWidth)return
 const side=h/(extension?ratios13[i]:petRatio12[i]),k=f%12
 c.save();c.translate(x,y);c.scale(dir*side,side);c.translate(-.5,-.94)
 if(extra&&!extension)jointPose13(c,im,i,k)
 else{
  const sw=im.naturalWidth/6,sh=im.naturalHeight/6
  c.drawImage(im,k%6*sw,(i%3*2+Math.floor(k/6))*sh,sw,sh,0,0,1,1)
 }
 c.restore()
}
const rush13=[2,12,13,14,15,16,17,3,4,5]
const melee13=[6,18,19,7,20,8],cast13=[9,21,22,10,23,11]
function frame13(t,spec){
 const slice=(list,start,stop)=>list[Math.min(list.length-1,Math.max(0,Math.floor((t-start)*list.length/(stop-start))))]
 const end=spec?.30:.46
 if(t<.055)return t<.025?0:2
 if(t<end)return slice(spec?rush13.slice(1,7):rush13,.055,end)
 if(t<.755)return slice(spec?cast13:melee13,end,.755)
 if(t<.966)return slice([5,4,3,17,16,15,14,13],.755,.966)
 return 0
}

