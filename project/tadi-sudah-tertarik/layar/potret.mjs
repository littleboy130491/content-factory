// Potret diam semua layar untuk visual bible. node layar/potret.mjs [folder keluaran]
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {createRequire} from 'node:module';
const M=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),pp=(await import(createRequire(path.join(M,'../menarik-koma/previz/x.js')).resolve('puppeteer-core'))).default;
const out=path.resolve(process.argv[2]||path.join(M,'refs/layar'));fs.mkdirSync(out,{recursive:true});
const chrome=[process.env.CHROME,'/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium','/snap/bin/chromium'].find(p=>p&&fs.existsSync(p));
const b=await pp.launch({executablePath:chrome,args:['--allow-file-access-from-files','--no-sandbox']});
const S=[['1-kotak-masuk','email.html?masuk'],['2-email','email.html'],['3-balasan','email.html?balas'],['4-cari','pencarian.html'],['5-hasil','pencarian.html?hasil'],['6-situs-atas','situs.html',0],['7-situs-tentang','situs.html',560],['8-situs-galeri','situs.html',1500],['9-lapor-spam','email.html?lapor'],['10-ditandai-spam','email.html?spam']];
await Promise.all(S.map(async([n,u,y])=>{const p=await b.newPage();await p.setViewport({width:1440,height:900,deviceScaleFactor:1.5});p.on('pageerror',e=>console.log(n,e.message));await p.goto('file://'+path.join(M,'layar',u),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);if(y!=null){const f=p.frames().find(f=>f.url().includes('website'));await f.evaluate(y=>scrollTo(0,y),y);console.log(n,await f.evaluate(()=>document.documentElement.scrollHeight))}await new Promise(r=>setTimeout(r,300));await p.screenshot({path:path.join(out,n+'.png')})}));
await b.close();
