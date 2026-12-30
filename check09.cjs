const fs=require('fs'),cp=require('child_process')
let h=fs.readFileSync('builds/AshMoon-0.9.html','utf8')
function test(){
 const out=[]
 try{
 out.push(book[13][1],$('stage08').clientWidth,document.documentElement.scrollWidth)
 $('play07').children[2].click()
 out.push($('model08').firstChild.dataset.pose)
 let frames=0,used=new Set(),sel=$('choose08').children[1]
 for(let i=0;i<38;i++){
 sel.value=i;sel.onchange();$('all09').click();$('all09').click()
 const c=$('model08').firstChild,ctx=c.getContext('2d')
 for(const k of Object.keys(seq08)){
 let n=i===13?clips07[k][2].length:seq08[k][0]
 for(let j=0;j<n;j++){render08($('model08'),k,(j+.5)/n);frames++;used.add(i+":"+c.dataset.pose);if(!ctx.getImageData(0,0,c.width,c.height).data.some(v=>v))throw Error(i+" empty "+k+j)}
 if(!ctx.getImageData(0,0,c.width,c.height).data.some(v=>v))throw Error(i+' '+k)
 }
 for(let u of [false,true])magic(ctx,i,u,.48,40,100,280,50)
 }
 out.push(frames,used.size)
 $('modal').close()
 g.hero=0;home=desk=false;draw()
 out.push(a.i,$('left').innerHTML.slice(0,130))
 start();start();out.push(turn,busy)
 out.push(g.records.length,JSON.parse(localStorage.getItem('ashmoon-worlds-v2')).hero)
 $('modal').close();goHome();out.push(home);switchDesk(false);out.push(desk);switchDesk(true);out.push(forge);goHome();panel(1);pick(18);out.push(g.hero);$('modal').close()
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
if(process.argv[2])h=h.replace('<script>', '<script>window.onerror=(m,f,l)=>document.body.innerHTML=m+l;window.onunhandledrejection=e=>document.body.innerHTML=e.reason+e.reason.stack;').replace('}gallery08(0)})','}gallery08(0);('+test.toString()+')()})')
if(process.argv[2]==='sheet')h=fs.readFileSync('builds/AshMoon-0.9.html','utf8').replace('}gallery08(0)})','}document.body.innerHTML="";document.body.style="display:block;background:#675667;margin:0";for(let i=0;i<38;i++){let e=document.createElement("div");e.style="display:inline-block;width:140px;height:140px";e.innerHTML=actor08(i);document.body.append(e);e.firstChild.style="width:140px;height:140px";render08(e,"ultimate",.46)}})')
fs.writeFileSync('check09.html',h)
fs.writeFileSync('mobile09.html','<style>body{margin:0}iframe{border:0}</style><iframe width="390" height="840" src="check09.html"></iframe>')
for(let w of process.argv[2]?[1200]:[390,1200]){
let p=cp.spawnSync('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless','--disable-gpu','--no-first-run','--no-default-browser-check','--user-data-dir='+process.cwd()+'/chrome09qa'+process.pid+w,'--window-size='+w+',850','--disable-background-networking',process.argv[2]==='sheet'?'--screenshot='+process.cwd()+'/poses09.png':process.argv[2]?'--dump-dom':'--screenshot='+process.cwd()+'/shot09'+w+'.png',require('url').pathToFileURL(process.cwd()+(w===390&&!process.argv[2]?'/mobile09.html':'/check09.html')).href],{encoding:'utf8',timeout:80000,maxBuffer:110000000})
console.log(p.status,p.stderr.slice(-200),p.stdout.slice(-570))}



