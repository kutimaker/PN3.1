const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
const url=require('url').pathToFileURL(process.cwd()+'/builds/AshMoon-1.2.html').href
;(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-background-networking']})
 try{
 const page=await browser.newPage({viewport:{width:1280,height:850}})
 const errors=[];page.on('pageerror',e=>{console.error(e.message.slice(0,250));errors.push(e.message)})
 await page.goto(url,{timeout:90000})
 const legacy=await page.evaluate(()=>{
 let old=JSON.parse(localStorage.getItem('ashmoon-worlds-v2'))
 old.pet=2;old.dojo.pets=[[1,1,1],[1,1,1],[2,4,5]];old.vault.companions=[0,1,6]
 localStorage.setItem('ashmoon-worlds-v2',JSON.stringify(old));return old.gold
 })
 await page.reload({timeout:90000})
 console.log('перенос',await page.evaluate(gold=>{
 if(g.pet!==2||g.gold!==gold||dojo.pets.length!==45||vault.companions.length!==45||vault.companions[2]!==6||dojo.pets[2].join()!=='2,4,5')throw Error('миграция')
 return [pets[g.pet],dojo.pets[2],vault.companions[2]]
 },legacy))
 for(const width of [1280,390]){
 await page.setViewportSize({width,height:850})
 for(const stage of ['город','инвентарь','синтез','герои','техника','спутники']){
 let r=await page.evaluate(stage=>{
 if(stage==='город')goHome()
 if(stage==='инвентарь')switchDesk(false)
 if(stage==='синтез')switchDesk(true)
 if(stage==='герои'){goHome();panel(1);pick(11)}
 if(stage==='техника')gallery08(11)
 if(stage==='спутники'){panel(9);pickPet12(44);petStudy(1)}
 let el=$('modal').open?$('modal'):desk?$('desk'):$('town')
 if(!el.getBoundingClientRect().width)throw Error(stage)
 return [el.clientWidth,el.scrollWidth,document.documentElement.scrollWidth]
 },stage)
 console.log(width,stage,r)
 await page.waitForTimeout(200)
 if(stage==='спутники'){await page.getByText('12 кадров',{exact:true}).click(); await page.locator('#frames12').screenshot({path:'frames12-'+width+'.png'})}
 }
 }
 if(errors.length)throw Error(errors.join())
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
