const fs=require('fs'),cp=require('child_process')
let h=fs.readFileSync('builds/AshMoon-0.7.html','utf8')
function test(){
 const out=[]
 try{
 out.push(book[13][1],$('stage07').clientWidth,document.documentElement.scrollWidth)
 $('play07').children[2].click()
 out.push($('stage07').firstChild.dataset.pose)
 $('modal').close()
 g.hero=13;home=desk=false;draw()
 out.push(a.i,$('left').innerHTML.slice(0,130))
 start();start();out.push(turn,busy)
 let count=0
 for(let i=0;i<38;i++)for(let j=0;j<38;j++){
 g.hero=i
 let x=fighter(i,5),y=fighter(j,5,true)
 x.time=100/x.spd;y.time=100/y.spd
 for(let n=0;n<60&&x.hp>0&&y.hp>0;n++){
 let [u,v]=x.time<=y.time?[x,y]:[y,x];strike(u,v);petMove(u,v)
 if(![u.hp,v.hp,u.time,v.time].every(Number.isFinite))throw Error(i+' vs '+j)
 }
 count++
 }
 out.push(count)
 }catch(e){out.push(e.stack)}
 document.body.innerHTML=JSON.stringify(out)
}
if(process.argv[2])h=h.replace('draw();showNukt()', 'draw();showNukt();atlas07.decode().then('+test.toString()+')')
fs.writeFileSync('check07.html',h)
fs.writeFileSync('mobile07.html','<style>body{margin:0}iframe{border:0}</style><iframe width="390" height="840" src="check07.html"></iframe>')
for(let w of [390,1200]){
let p=cp.spawnSync('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless','--disable-gpu','--no-first-run','--no-default-browser-check','--user-data-dir='+process.cwd()+'/chrome07','--window-size='+w+',850','--virtual-time-budget=1800',process.argv[2]?'--dump-dom':'--screenshot='+process.cwd()+'/view'+w+'.png',require('url').pathToFileURL(process.cwd()+(w===390&&!process.argv[2]?'/mobile07.html':'/check07.html')).href],{encoding:'utf8',timeout:15000,maxBuffer:30000000})
console.log(p.status,p.stderr.slice(-200),p.stdout.slice(-450))}
