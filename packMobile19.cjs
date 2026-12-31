// Prepare cacheable, bandwidth-efficient variants, keeping all atlas cell boundaries.
const path=require('node:path'),fs=require('node:fs'),crypto=require('node:crypto')
const sharp=require(process.env.SHARP_PATH||'sharp')
const src=path.join(__dirname,'.tmp13','web19'),out=path.resolve(process.argv[2]||path.join(__dirname,'.tmp13','mobile19'))
fs.mkdirSync(path.join(out,'assets'),{recursive:true})
const hash=b=>crypto.createHash('sha256').update(b).digest('hex').slice(0,24)
;(async()=>{
 let html=fs.readFileSync(path.join(src,'index.html'),'utf8'),total=0
 const files=Array.from(new Set([...html.matchAll(/\.\/assets\/([a-f0-9]{24}\.(?:webp|png|jpg|wav))/g)].map(m=>m[1])))
 if(files.length!==312)throw Error('Invalid asset count '+files.length)
 const queue=files.slice()
 await Promise.all([1,2,3].map(async()=>{
  while(queue.length){
   const name=queue.shift()
   let buf=fs.readFileSync(path.join(src,'assets',name)),dest=name
   if(!name.endsWith('.wav')){
    const {width:w,height:h}=await sharp(buf).metadata(),sheet=w===1920&&h===1600
    const thumb=w===2048&&h===2048
    // Keep character and companion atlases byte-for-byte. A second encode blurs line art.
    if(!sheet&&w!==1248&&!(w===1374&&h===1145)){
    const size=thumb?256:w===2720?1600:w
    const picture=await sharp(buf).resize(size).webp({quality:80,alphaQuality:80,effort:3}).toBuffer()
    if(picture.length<buf.length){buf=picture;dest=hash(buf)+'.webp'}
    }
   }
   total+=buf.length
   fs.writeFileSync(path.join(out,'assets',dest),buf)
   html=html.replaceAll('./assets/'+name,'./assets/'+dest)
  }
 }))
 html=html.replace('extra10[i],3*320,2*320,320,320,-20,-33','extra10[i],extra10[i].width/2,extra10[i].height*2/5,extra10[i].width/6,extra10[i].height/5,-20,-33')
 fs.writeFileSync(path.join(out,'base.html'),html)
 console.log({count:files.length,total})
})().catch(e=>{console.error(e);process.exitCode=1})
