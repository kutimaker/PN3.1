const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const folder=path.join(__dirname,'.tmp13');fs.mkdirSync(folder,{recursive:true})
for(const k of ['TEMP','TMP','TMPDIR'])process.env[k]=folder
;(async()=>{
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--disable-background-networking','--no-first-run']})
try{
const page=await browser.newPage({viewport:{width:1280,height:870}})
page.setDefaultTimeout(5000)
const errors=[]
page.on('pageerror',e=>{console.log(e.message.slice(0,120),e.stack?.slice(0,260));errors.push(e.message)})
const ev=(f,d)=>page.evaluate(f,d),click=s=>page.locator(s).first().click(),shot=async n=>{await page.waitForTimeout(250);await page.screenshot({path:path.join(folder,n+'.png')})}
process.env.PN3_TEST='1'
const server=require('./server18.cjs')
try{
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const other=await browser.newPage({viewport:{width:390,height:844}})
other.on('pageerror',e=>errors.push(e.message))
const btn=(p,t)=>p.locator('#content').getByRole('button',{name:t,exact:true}).first().click({timeout:8000})
for(const p of [page,other]){
 await p.goto('http://127.0.0.1:'+server.address().port+'/',{timeout:150000})
 await p.locator('.starters16 button').nth(p===page?0:7).click()
 await p.locator('.villagegrid16 button').nth(1).click()
 await btn(p,'Осмотреть деревню')
 await p.locator('.more17').click()
 await p.locator('.quick17').getByText('Онлайн',{exact:true}).click()
 await p.fill('#nick16',p===page?'Ветер':'Лотос')
 await btn(p,'Войти')
 await p.waitForSelector('#net16 .skinrow16')
}
await btn(page,'Вызвать')
await btn(other,'Принять вызов · Ветер')
await btn(page,'Удар +1')
await other.getByText(/Ваш ход/).first().waitFor({timeout:7000})
await other.screenshot({path:path.join(folder,'pvp16.png')})
await btn(other,'Сдаться')
await page.getByText(/Победа · \+20/).first().waitFor({timeout:7000})
console.log('Онлайн в двух окнах Chrome',errors)
}finally{server.close()}
assert.deepEqual(errors,[]);console.log('OK')
}finally{await browser.close()}
})().catch(e=>{console.log(String(e).slice(0,400),e.stack?.slice(-320));process.exitCode=1})
