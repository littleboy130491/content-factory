import * as THREE from './node_modules/three/build/three.module.js';
const W=960,H=540;
const Q=new URLSearchParams(location.search),renderMode=Q.has('render');
if(renderMode)document.body.classList.add('render');
const scene=new THREE.Scene();scene.background=new THREE.Color('#a5acb2');
const camera=new THREE.PerspectiveCamera(42,W/H,.025,35);
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
renderer.setPixelRatio(1);renderer.setSize(W,H,false);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);
const V=(x,y,z)=>new THREE.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),smooth=(x)=>{x=cl(x);return x*x*(3-2*x)},ramp=(t,a,b)=>smooth((t-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t;
const M=(color,rough=.85,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
const mat={floor:M('#7d8182'),wall:M('#c0c1bd'),ceiling:M('#d4d5d0'),trim:M('#a4a9a9'),desk:M('#9c9080'),leg:M('#535b60'),chair:M('#48535c'),skin:M('#b8bfbd'),shirt:M('#84a7b8'),shirtDark:M('#698b9f'),pants:M('#555d63'),hair:M('#6d7475'),eye:M('#515b60'),screen:M('#272c31',.65),white:M('#e9e6db'),book:M('#616c79'),pen:M('#383e46'),mug:M('#e1e2dc'),dark:M('#333a3f')};
function mesh(g,m,p,par=scene){const o=new THREE.Mesh(g,m);o.position.copy(p);o.castShadow=true;o.receiveShadow=true;par.add(o);return o}
function box(w,h,d,p,m,par=scene){return mesh(new THREE.BoxGeometry(w,h,d),m,p,par)}
function ball(rx,ry,rz,p,m,par=scene){const o=mesh(new THREE.SphereGeometry(1,20,14),m,p,par);o.scale.set(rx,ry,rz);return o}
function cylinder(rad,height,p,m,par=scene,rt=rad){return mesh(new THREE.CylinderGeometry(rt,rad,height,16),m,p,par)}
const hemi=new THREE.HemisphereLight(0xe6edf5,0x6d6b67,2.05);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff3da,2.6);sun.position.set(3.6,4.2,-1.4);sun.target.position.set(0,.9,.4);scene.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-4;sun.shadow.camera.right=4;sun.shadow.camera.top=4;sun.shadow.camera.bottom=-4;sun.shadow.normalBias=.025;sun.shadow.bias=-.00012;
const fill=new THREE.DirectionalLight(0xd2e6ff,.25);fill.position.set(-4,2,3);scene.add(fill);
// 6 x 5 m office. Side window is the primary daylight source.
box(6.4,.10,5.6,V(0,-.055,.3),mat.floor);
box(6.4,3,.12,V(0,1.5,3.1),mat.wall);
box(.12,3,5.6,V(-3.2,1.5,.3),mat.wall);
// partial right wall leaves a physically plausible window; outside plane, mullions
box(.12,3,1.6,V(3.2,1.5,2.3),mat.wall);
box(.12,.85,3.95,V(3.2,.425,-.45),mat.wall);box(.12,.45,3.95,V(3.2,2.775,-.45),mat.wall);
const windowMat=new THREE.MeshBasicMaterial({color:0xdce7eb});
box(.02,1.72,3.95,V(3.28,1.72,-.45),windowMat);
for(const z of [-2.4,-1.1,.2,1.5])box(.17,1.82,.055,V(3.18,1.72,z),mat.trim);
box(.17,.055,3.95,V(3.18,1.72,-.45),mat.trim);box(.22,.055,4,V(3.15,.86,-.45),mat.trim);
box(6.4,.11,.065,V(0,.065,3.02),mat.trim);box(.065,.11,5.6,V(-3.12,.065,.3),mat.trim);
// closed hallway door, low storage and folders in background
box(.94,2.15,.08,V(2.1,1.08,3.0),M('#a1aaa6'));box(.055,.055,.05,V(1.74,1.03,2.94),mat.leg);
box(1.55,.76,.42,V(-1.98,.4,2.76),M('#949c9e'));for(let i=0;i<3;i++){box(.48,.68,.014,V(-2.48+i*.50,.4,2.535),M('#a4acad'));box(.10,.018,.035,V(-2.48+i*.50,.56,2.52),mat.leg)}
for(let i=0;i<7;i++)box(.045,.25+.025*(i%3),.23,V(-2.56+i*.057,.91,2.70),[mat.book,mat.white,mat.trim][i%3]);
box(.56,.06,.33,V(-1.32,.83,2.73),mat.white);box(.45,.03,.29,V(-1.33,.88,2.72),mat.book);
// wall print plain geometric as previz prop
box(.75,.55,.04,V(-.85,1.76,3.01),mat.leg);box(.69,.49,.025,V(-.85,1.76,2.983),mat.white);for(let i=0;i<3;i++)box(.06,.30-.07*i,.009,V(-1.06+.14*i,1.75-.035*i,2.965),mat.trim);
// desk surface y .76
const tableY=.76;
box(1.86,.055,.94,V(0,.733,0),mat.desk);
for(let x of [-.83,.83])for(let z of [-.37,.37])box(.055,.70,.055,V(x,.35,z),mat.leg);
box(1.62,.075,.045,V(0,.64,-.40),mat.leg);
// chair
const chair=new THREE.Group();scene.add(chair);chair.position.set(.03,0,.85);
const chairBack=box(.46,.55,.085,V(0,.94,.17),mat.chair,chair);chairBack.rotation.x=-.12;
box(.49,.08,.46,V(0,.48,-.015),mat.chair,chair);cylinder(.03,.37,V(0,.24,0),mat.leg,chair);
for(let i=0;i<5;i++){const a=i*Math.PI*2/5;const l=box(.36,.025,.025,V(Math.cos(a)*.16,.069,Math.sin(a)*.16),mat.leg,chair);l.rotation.y=-a;ball(.035,.035,.035,V(Math.cos(a)*.31,.045,Math.sin(a)*.31),mat.dark,chair)}
// laptop, 15" at -0.42, screen faces actor (+Z)
const LX=-.42,SZ=-.255,SY=1.008,SW=.610,SH=.343125;
box(.65,.025,.45,V(LX,.779,-.02),mat.screen);
box(.58,.007,.20,V(LX,.795,-.088),M('#4a5057'));
for(let j=0;j<5;j++)for(let i=0;i<12;i++)box(.035,.004,.027,V(LX-.244+i*.044,.800,-.167+j*.038),mat.dark);
box(.18,.004,.112,V(LX,.800,.139),M('#797e82'));
box(.652,.382,.026,V(LX,SY,SZ),mat.screen);
const cv=document.createElement('canvas');cv.width=1280;cv.height=720;const ctx=cv.getContext('2d');
const texture=new THREE.CanvasTexture(cv);texture.colorSpace=THREE.SRGBColorSpace;texture.minFilter=THREE.LinearFilter;texture.magFilter=THREE.LinearFilter;
const scr=mesh(new THREE.PlaneGeometry(SW,SH),new THREE.MeshBasicMaterial({map:texture,toneMapped:false}),V(LX,SY,SZ+.014));scr.castShadow=false;scr.receiveShadow=false;
const camDot=ball(.005,.005,.005,V(LX,SY+.182,SZ+.017),mat.dark);
// main mug and pencil/book
const mug=new THREE.Group();scene.add(mug);mug.position.set(-.76,tableY,-.29);
cylinder(.047,.095,V(0,.048,0),mat.mug,mug);cylinder(.036,.005,V(0,.097,0),M('#696963'),mug);
const handle=mesh(new THREE.TorusGeometry(.034,.008,9,28),mat.mug,V(-.051,.055,0),mug);handle.rotation.y=Math.PI/2;
const book=new THREE.Group();scene.add(book);
box(.21,.017,.148,V(0,0,0),mat.white,book);box(.216,.004,.153,V(0,.010,0),mat.book,book);box(.216,.004,.153,V(0,-.010,0),mat.book,book);
box(.014,.027,.153,V(-.10,0,0),mat.book,book);
for(let i=0;i<8;i++){const ring=mesh(new THREE.TorusGeometry(.006,.0018,6,10),mat.leg,V(-.098,.011,-.060+i*.017),book);ring.rotation.y=Math.PI/2}
box(.06,.0008,.020,V(.035,.012,-.025),mat.white,book);
const pen=new THREE.Group();scene.add(pen);
cylinder(.0055,.145,V(0,0,0),mat.pen,pen);cylinder(.0055,.015,V(0,.079,0),mat.leg,pen,.0012);cylinder(.006,.009,V(0,-.076,0),mat.white,pen);
// mannequin components
const torso=ball(.205,.252,.125,V(0,1.08,.73),mat.shirt);
const collar=mesh(new THREE.TorusGeometry(.065,.012,9,24),mat.shirtDark,V(0,1.307,.72));collar.rotation.x=Math.PI/2;
const neck=cylinder(.052,.105,V(0,1.34,.72),mat.skin);
const hips=ball(.18,.12,.12,V(0,.66,.78),mat.pants);
const head=new THREE.Group();scene.add(head);
ball(.106,.145,.098,V(0,0,0),mat.skin,head);ball(.114,.085,.105,V(0,.076,.012),mat.hair,head);
for(let s of [-1,1])ball(.024,.039,.022,V(s*.106,-.004,.002),mat.skin,head);
ball(.026,.025,.030,V(0,-.011,-.095),mat.skin,head);
const eyeL=ball(.015,.008,.008,V(-.039,.025,-.090),mat.eye,head),eyeR=ball(.015,.008,.008,V(.039,.025,-.090),mat.eye,head);
const browL=box(.035,.006,.006,V(-.040,.047,-.091),mat.eye,head),browR=box(.035,.006,.006,V(.040,.047,-.091),mat.eye,head);
const mouth=ball(.028,.004,.004,V(0,-.052,-.091),mat.eye,head);
function limb(m,rad){return mesh(new THREE.CylinderGeometry(rad,rad,1,14),m,V(0,0,0))}
function segment(mesh,a,b){mesh.position.copy(a).add(b).multiplyScalar(.5);const d=b.clone().sub(a);mesh.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());mesh.scale.y=d.length()}
function arm(){return {upper:limb(mat.shirt,.054),elbow:ball(.049,.049,.049,V(0,0,0),mat.shirtDark),fore:limb(mat.skin,.033),hand:ball(.044,.027,.062,V(0,0,0),mat.skin),thumb:ball(.016,.021,.027,V(0,0,0),mat.skin)}}
const left=arm(),right=arm();const thighs=[limb(mat.pants,.075),limb(mat.pants,.075)],shins=[limb(mat.pants,.053),limb(mat.pants,.053)];
for(const [i,s] of [-1,1].entries()){segment(thighs[i],V(s*.11,.62,.77),V(s*.13,.48,.43));segment(shins[i],V(s*.13,.48,.43),V(s*.13,.115,.40));const foot=box(.115,.075,.21,V(s*.13,.06,.32),mat.dark);}
function poseArm(obj,shoulder,elbow,wrist,side){segment(obj.upper,shoulder,elbow);obj.elbow.position.copy(elbow);segment(obj.fore,elbow,wrist);obj.hand.position.copy(wrist);obj.hand.rotation.y=side*.12;obj.thumb.position.copy(wrist).add(V(side*-.034,-.004,-.015))}
function interp(a,b,t){return a.clone().lerp(b,t)}
const website=new Image();website.src='./assets/furnisolusi-screen.png';
await Promise.all([new Promise((resolve,reject)=>{if(website.complete){website.naturalWidth?resolve():reject(Error('website screenshot missing'))}else{website.onload=resolve;website.onerror=reject}}),document.fonts.ready]);
function text(s,x,y,font='28px Arial',color='#253447',align='left'){ctx.font=font;ctx.fillStyle=color;ctx.textAlign=align;ctx.fillText(s,x,y)}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
function round(x,y,w,h,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function pointer(x,y){ctx.save();ctx.translate(x,y);ctx.fillStyle='#111';ctx.strokeStyle='#fff';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,31);ctx.lineTo(8,22);ctx.lineTo(15,36);ctx.lineTo(21,33);ctx.lineTo(14,20);ctx.lineTo(29,20);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
function browserChrome(mode){
 rect(0,0,1280,720,'#f7f8fa');rect(0,0,1280,48,'#d9e0e9');round(12,6,320,44,10,'#ffffff');text('✉   Email kantor',33,34,'22px Arial','#253447');if(mode==='web'){round(328,6,490,44,10,'#fff');text('FurniSolusi - Your Trusted Partner',347,34,'20px Arial','#253447');text('×',785,34,'22px Arial','#253447')}
 rect(0,48,1280,42,'#fff');text('‹   ›   ↻',18,77,'24px Arial','#53647b');round(132,53,1120,32,10,'#eef1f5');text(mode==='web'?'furnisolusi.example':'mail.example/inbox',154,76,'18px Arial','#53647b');
}
function mail(mode,t){
 browserChrome(mode==='web'?'web':'mail');
 if(mode==='web'){
   const a=16.8,b=20.45;let p=cl((t-a)/(b-a));let scroll=0;const max=website.height-630;scroll=560*ramp(t,16.9,17.7)+385*ramp(t,18.1,18.8)+480*ramp(t,19.1,19.85);if(t>20.5)scroll=1425+120*ramp(t,20.7,21.7);scroll=cl(scroll,0,max);
   ctx.drawImage(website,0,scroll,website.width,630,0,90,1280,630);
   if(t>22.2){pointer(mix(1100,787,ramp(t,22.2,22.9)),mix(560,18,ramp(t,22.2,22.9)));} else pointer(1132,590);
 } else {
 rect(0,90,240,630,'#eef2f8');text('Mail',24,137,'bold 31px Arial','#3c5370');round(18,159,200,60,12,'#dce9fc');text('+  Tulis email',37,198,'bold 23px Arial','#314963');round(10,246,218,47,7,'#d3e1f6');text('Kotak masuk   1',27,278,'bold 21px Arial');text('Terkirim',29,330,'22px Arial','#6a7789');text('Draf',29,380,'22px Arial','#6a7789');
 rect(240,90,1040,630,'#fff');rect(240,90,1040,67,'#f5f7f9');round(264,105,620,40,9,'#e6ebf2');text('Cari email',286,133,'21px Arial','#728098');
 if(mode==='email'){
 text('‹',273,197,'bold 30px Arial','#516a89');text('Furnitur kantor siap dalam 7 hari',325,199,'bold 32px Arial','#22344c');ballEmail();text('FurniSolusi',348,250,'bold 24px Arial');text('sales@furnisolusi.example   •   kepada saya',348,278,'17px Arial','#6d7c8c');
 text('Meja, kursi, dan kabinet ready stock.',304,352,'bold 27px Arial');text('Kirim dan pasang maksimal 7 hari kerja.',304,403,'27px Arial');text('Gratis rekomendasi layout kantor.',304,454,'27px Arial');
 round(304,494,438,67,7,'#214e88');text('Lihat produk & proyek kami  →',523,535,'bold 25px Arial','#fff','center');
 pointer(mix(1060,627,ramp(t,12.4,14.25)),mix(354,525,ramp(t,12.4,14.25)));
 }else {
 text('Kotak masuk',270,196,'bold 30px Arial','#263644');let names=['FurniSolusi','Tim Operasional','Admin Kantor','Tim Purchasing','Rapat Mingguan'],subjects=['Furnitur kantor siap dalam 7 hari','Agenda Senin','Kelengkapan dokumen','Rekap pengadaan bulan ini','Undangan rapat minggu depan'];for(let i=0;i<5;i++){const y=216+i*74;rect(252,y,1015,69,i===0?'#e9f1ff':'#f5f7fb');rect(252,y+69,1015,1,'#d3dae3');text(i===0?'●':'○',272,y+43,'21px Arial',i===0?'#315e9c':'#8d98a7');text(names[i],306,y+42,i===0?'bold 24px Arial':'21px Arial');text(subjects[i],535,y+42,i===0?'bold 24px Arial':'21px Arial');text(i===0?'Baru saja':'Kemarin',1240,y+42,'18px Arial','#6a7686','right')}
 pointer(t<6.1?1080:mix(1090,743,ramp(t,6.2,7.8)),t<6.1?490:mix(500,255,ramp(t,6.2,7.8)));
 }
 }
 texture.needsUpdate=true;
}
function ballEmail(){ctx.fillStyle='#385e89';ctx.beginPath();ctx.arc(300,253,25,0,Math.PI*2);ctx.fill();text('F',300,262,'bold 24px Arial','#fff','center')}
function update(t){
 const re=t>=23.5,bookX=.27,bookZ=.23;
 const fall=ramp(t,2.6,3.35),roll=ramp(t,0,.1);
 const glance=ramp(t,4.75,5.55),lean=ramp(t,8.25,9.65),dis=ramp(t,20.65,22.65),back=ramp(t,23.5,24.7);
 let shift=-.055*lean+.09*back,hy=1.470-.035*lean+.023*back,bodyZ=.733+shift;
 torso.position.set(.01,1.08,bodyZ);torso.rotation.x=-.10*lean+.12*back;neck.position.set(.01,1.34,bodyZ-.015);collar.position.set(.01,1.31,bodyZ-.015);head.position.set(.01,hy,bodyZ-.035);head.rotation.y=mix(-.28,.47,glance)+.10*lean-.17*dis-.60*back;head.rotation.x=-.25-.12*glance-.06*lean+.18*back+.02*Math.sin(t*1.8);
 const smile=(1-fall)*.4+Math.sin(t*1.4)*.03,interest=ramp(t,14.6,15.6)*(1-ramp(t,20.5,21.2));
 brows(interest,dis);
 const bnk=Math.max(0,1-Math.abs((t%5.8)-4.2)*16);eyeL.scale.y=.008*(1-.9*bnk);eyeR.scale.y=.008*(1-.9*bnk);
 mouth.scale.x=.028+.004*interest-.012*dis;mouth.rotation.z=.04*smile;
 // Book spin, lose balance and settle. One notebook remains in the same spatial position.
 if(t<3.35){book.position.set(bookX+.025*fall,1.002-.224*fall,bookZ-.07*fall);book.rotation.set(.045*Math.sin(t*7)+.45*Math.sin(Math.PI*fall),t*5.0,.045*Math.cos(t*7)+.26*Math.sin(Math.PI*fall))}
 else if(t<24.6){book.position.set(bookX+.025,.775,bookZ-.07);book.rotation.set(0,1.6,0)}
 else {const lift=ramp(t,24.6,25.55);book.position.set(bookX+.025*(1-lift),mix(.775,1.002,lift),mix(bookZ-.07,bookZ,lift));book.rotation.set(.05*Math.sin(t*7)*lift,mix(1.6,(t-25.55)*5.0+1.6,lift),.05*Math.cos(t*6)*lift)}
 if(t>=8.1&&t<9.05){const a=ramp(t,8.1,9.05);pen.position.set(mix(bookX,bookX+.020,a),mix(.902,.802,a),mix(bookZ,bookZ-.04,a));pen.rotation.z=Math.PI/2*a}
 else if(t>=9.05&&t<24.4){pen.position.set(bookX+.02,.802,bookZ-.04);pen.rotation.z=Math.PI/2}
 else if(t>=24.4){let a=ramp(t,24.4,25.6);pen.position.set(mix(bookX+.02,bookX,a),mix(.802,.902,a),mix(bookZ-.04,bookZ,a));pen.rotation.z=Math.PI/2*(1-a)}
 else{pen.position.set(bookX,.902,bookZ);pen.rotation.z=0;}
 const shL=V(-.194,1.225,bodyZ),shR=V(.201,1.225,bodyZ);
 const ldesk=V(-.23,.851,.34),track=V(LX,.83,.15),lc=ramp(t,8.1,9.6)*(1-ramp(t,23.5,24.5));
 const lW=interp(ldesk,track,lc);let click=(Math.exp(-Math.pow((t-9.7)/.11,2))+Math.exp(-Math.pow((t-15.77)/.09,2))+Math.exp(-Math.pow((t-23.08)/.09,2)));lW.y-=.023*click;
 // At the payoff the free hand reaches and lifts the notebook, then releases it.
 const reach=ramp(t,24.2,24.8)*(1-ramp(t,25.45,25.85));
 if(reach>0)lW.lerp(book.position.clone().add(V(-.085,-.015,.014)),reach);
 const lE=V(-.24+.22*reach,.91+.06*reach,bodyZ-.08-.10*reach);poseArm(left,shL,lE,lW,-1);
 const rHold=V(bookX,.868,bookZ+.016),rDesk=V(.27,.812,.32);let place=ramp(t,8.1,9.25)*(1-ramp(t,24.1,25.0));const rW=interp(rHold,rDesk,place);if(t>24.4&&t<25.4)rW.y+=.08*Math.sin(Math.PI*cl((t-24.4)/1));const rE=V(.33,.93,bodyZ-.04);poseArm(right,shR,rE,rW,1);
 const mode=t>=10&&t<16?'email':t>=16&&t<23.05?'web':'inbox';
 mail(mode,t);
}
function brows(interest,dis){browL.position.y=.047+.012*interest-.007*dis;browR.position.y=.047+.012*interest-.007*dis;browL.rotation.z=.13*dis;browR.rotation.z=-.13*dis}
const shots=await fetch('./shots.json').then(x=>x.json());
function cam(t,idx){
 // 36 mm horizontal full-frame conversion. Camera position and framing repeat by setup.
 let p,f,lens;
 if(idx===0||idx===7){p=V(1.70,1.46,-1.90);f=V(.04,1.09,.32);lens=40}
 if(idx===1||idx===3||idx===5){p=V(LX,SY,SZ+.83);f=V(LX,SY,SZ+.015);lens=47}
 if(idx===2){p=V(1.36,1.42,-1.63);f=V(.01,1.09,.32);lens=50}
 if(idx===4){p=V(-.32,1.52,-.69);f=V(.012,1.465-.035,.68);lens=85;p.lerp(V(-.29,1.51,-.58),.22*ramp(t,14.5,16))}
 if(idx===6){p=V(.95,1.54,.97);f=V(-.27,1.14,-.04);lens=39}
 camera.position.copy(p);camera.lookAt(f);camera.fov=THREE.MathUtils.radToDeg(2*Math.atan((36*H/W)/(2*lens)));camera.updateProjectionMatrix();
}
let current=0;
window.seek=function(t,withClosing=true){t=cl(t,0,29.999999);current=t;const idx=shots.findIndex(s=>t>=s.start&&t<s.end);update(t);cam(t,idx);renderer.render(scene,camera);
 const title=document.querySelector('#title'),closing=document.querySelector('#closing'),brand=document.querySelector('#brand');
 title.style.display=withClosing&&t>=24.5?'block':'none';closing.style.display=t<28?'block':'none';closing.innerHTML=t>=26?'Website Anda malah bikin kesempatan melayang?<br>Segera konsultasikan dengan ahlinya.':'Website Anda malah bikin kesempatan melayang?';brand.style.display=t>=28?'block':'none';
 document.querySelector('#scrub').value=t;document.querySelector('#readout').textContent=t.toFixed(2)+'s · Shot '+shots[idx].id;
};
window.seek(0);window.ready=true;
let playing=false,begin=0,from=0;
const play=document.querySelector('#play'),scrub=document.querySelector('#scrub');
function loop(now){if(!playing)return;if(!begin)begin=now;let t=from+(now-begin)/1000;if(t>=30){t=0;from=0;begin=now}window.seek(t);requestAnimationFrame(loop)}
play.onclick=()=>{playing=!playing;play.textContent=playing?'Pause':'Play';if(playing){from=current;begin=0;requestAnimationFrame(loop)}};
scrub.oninput=()=>{playing=false;play.textContent='Play';window.seek(+scrub.value)}
