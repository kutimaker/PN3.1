// Patch the verified standalone 1.3 release without modifying archived files or re-encoding art.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path')
const source=fs.readFileSync(path.join(__dirname,'builds/AshMoon-1.3.html'))
if(crypto.createHash('sha256').update(source).digest('hex')!=='787d0f3f7b5098ff602ee6048b30287f2be822c1722212894dd7c136d6f1b71f')
 throw Error('Нужен исходный HTML 1.3. Выполните git lfs pull --include="builds/AshMoon-1.3.html"')
const changes=[]
function patch(key,value,end){
 const pos=source.indexOf(key)
 if(pos<0||source.indexOf(key,pos+1)!==-1)throw Error('Неоднозначный фрагмент '+key)
 const stop=end?source.indexOf(end,pos+key.length):pos+Buffer.byteLength(key)
 if(stop<=pos)throw Error('Нет конца '+end)
 changes.push({pos,stop,value})
}
const rules=fs.readFileSync(path.join(__dirname,'tempering131.js'),'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n')
new (require('node:vm').Script)(rules)
patch('AshMoon · 1.3</h1>','AshMoon · 1.3.1</h1>')
patch('Персонаж <small>1.3</small>','Персонаж <small>1.3.1</small>')
patch('function craft(j){','','function trade(j)')
patch('function order13(x){',rules+'\n\nfunction order13(x){')
patch('r=enemy?0:g.rank','mask=enemy?{hp:0,atk:0,spd:0}:maskState()')
patch('e[1]*20+r*14','e[1]*20+mask.hp')
patch('e[0]*4+r*2','e[0]*4+mask.atk')
patch('e[2]*6+r*2','e[2]*6+mask.spd')
patch("row('Закалка маски +'+g.rank,", 'maskShop()',"+'<p>Монеты ◉ '")
patch("home=desk=false;draw();busy=true;","if(!checkPreparation())return;home=desk=false;draw();busy=true;")
patch("'+ch[1]+'</p><small>Опыт ","'+ch[1]+'</p>'+prepLine(requiredPrep())+'<small>Опыт ")
patch("'+lootLine13(n)+'</fieldset><button class=\"start13\"", "'+lootLine13(n)+'</fieldset>'+prepLine(requiredPrep(0,n))+'<button class=\"start13\"")
patch("n<journey13.cleared?'Повторить бой':'Вступить в бой'", "n<journey13.cleared?'Повторить бой':requiredPrep(0,n)>preparation().total?'Как усилиться':'Вступить в бой'")
patch("'<div class=numbers>'+['HP'", "'<details class=\"build131\"><summary>Подготовка '+preparation().total+' · Маска +'+maskState().active+'</summary><p>'+prepHelp()+'</p></details><div class=numbers>'+['HP'")
patch('Усиль клинок или закали маску в лавке.','Смени экипировку, улучши облик или обучи спутника.')
patch('</body>',`<style>
.mask131 p{margin:.25em 0}.mask131 summary,.build131 summary{cursor:pointer;font-weight:700}
.mask131 summary{color:#ffce83}.mask131 details{margin-top:6px;font-size:.9em}
.mask131 button{flex:none}.mask131 button:disabled{opacity:.75;cursor:default}
.prep131{display:block;font-weight:800;line-height:1.3;color:#ffcf80;margin:.3em 0}
.journey13 .prep131{color:#733012}.build131{margin:.6em 0;font-size:13px}
@media(max-width:550px){.mask131{display:grid;grid-template-columns:auto 1fr}.mask131 button{grid-column:2;width:100%}}
</style></body>`)
let last=0
const out=[]
for(const {pos,stop,value} of changes.sort((a,b)=>a.pos-b.pos)){
 if(pos<last)throw Error('Наложение изменений')
 out.push(source.subarray(last,pos),Buffer.from(value));last=stop
}
out.push(source.subarray(last))
const file=path.join(__dirname,'builds/AshMoon-1.3.1.html')
fs.writeFileSync(file+'.tmp',Buffer.concat(out))
fs.renameSync(file+'.tmp',file)
console.log('Собрано',file,fs.statSync(file).size)
