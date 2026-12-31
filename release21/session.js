const onlineHost21=document.documentElement.hasAttribute('data-server21')
const session21=(()=>{
 try{
  if(location.hash==='#test'||!onlineHost21)return null
  const s=JSON.parse(localStorage.getItem('ashmoon-session21'))
  return s&&/^[a-f0-9-]{36}$/.test(s.id)&&Number.isSafeInteger(s.rev)?s:null
 }catch{return null}
})()
let ready21=false,timer21,active21,failed21='',version21=0
