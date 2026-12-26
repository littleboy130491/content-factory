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
 const search=mode==='search', web=mode==='web', second=search||web;
 rect(0,0,1280,720,'#f7f8fa');rect(0,0,1280,48,'#d9e0e9');
 round(12,6,320,44,10,second?'#e5eaf1':'#fff');text('✉   Email kantor',33,34,'22px Arial','#253447');
 if(second){round(332,6,488,44,10,'#fff');text(search?'Google – Pencarian':'FurniSolusi – Your Trusted Partner',350,34,'20px Arial','#253447');text('×',782,34,'24px Arial','#253447')}
 text('+',second?840:354,34,'24px Arial','#53647b');
 rect(0,48,1280,42,'#fff');text('‹   ›   ↻',18,77,'24px Arial','#53647b');round(132,53,1120,32,10,'#eef1f5');text(web?'furnisolusi.example':search?'google.com/search':'mail.example/inbox',154,76,'18px Arial','#53647b');
}
function trash(x,y,color='#435366'){ctx.save();ctx.strokeStyle=color;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+25,y);ctx.moveTo(x+7,y);ctx.lineTo(x+7,y-5);ctx.lineTo(x+18,y-5);ctx.lineTo(x+18,y);ctx.moveTo(x+4,y+3);ctx.lineTo(x+6,y+25);ctx.lineTo(x+19,y+25);ctx.lineTo(x+21,y+3);ctx.moveTo(x+11,y+7);ctx.lineTo(x+11,y+20);ctx.moveTo(x+15,y+7);ctx.lineTo(x+15,y+20);ctx.stroke();ctx.restore()}
function clickRing(x,y,t,start){let amt=cl((t-start)/.22);if(t>=start&&amt<1){ctx.save();ctx.strokeStyle='rgba(45,90,150,'+(.40*(1-amt))+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,8+23*amt,0,Math.PI*2);ctx.stroke();ctx.restore()}}
function mail(mode,t){
 browserChrome(mode);
 if(mode==='web'){
   const max=website.height-630;
   let scroll=535*ramp(t,16.35,17.10)+410*ramp(t,17.45,18.03)+480*ramp(t,18.45,19.06);
   if(t>19.6)scroll=1425+115*ramp(t,19.72,20.25);scroll=cl(scroll,0,max);
   ctx.drawImage(website,0,scroll,website.width,630,0,90,1280,630);
   if(t>20.25){pointer(mix(1100,787,ramp(t,20.25,20.98)),mix(560,18,ramp(t,20.25,20.98)));clickRing(787,18,t,20.96)}else pointer(1132,590);
 }else if(mode==='search'){
   rect(0,90,1280,630,'#fff');
   if(t<14.43){
    const letters='Google',colors=['#4285f4','#ea4335','#fbbc05','#4285f4','#34a853','#ea4335'];let x=470;for(let i=0;i<letters.length;i++){text(letters[i],x,252,'bold 70px Arial',colors[i]);ctx.font='bold 70px Arial';x+=ctx.measureText(letters[i]).width}
    round(280,292,720,64,30,'#edf1f5');round(282,294,716,60,28,'#fff');text('⌕',309,334,'30px Arial','#53647b');
    let q='FurniSolusi'.slice(0,Math.floor(cl((t-13.27)/.90)*11.99));text(q+(Math.floor(t*4)%2?'|':''),355,334,'30px Arial','#17283d');round(514,385,249,45,8,'#f2f5f8');text('Google Search',639,415,'21px Arial','#344458','center');pointer(970,322);
   }else{
    text('Google',32,153,'bold 42px Arial','#4285f4');round(226,113,760,57,28,'#eef1f5');round(228,115,756,53,26,'#fff');text('FurniSolusi',254,150,'27px Arial','#253447');text('⌕',944,149,'28px Arial','#4774b3');
    text('Semua     Gambar     Berita     Lainnya',230,207,'23px Arial','#5d6b80');rect(0,223,1280,1,'#e0e4eb');
    text('FurniSolusi',241,275,'20px Arial','#42516b');text('furnisolusi.example',241,304,'18px Arial','#6c7886');
    text('PT FurniSolusi Mitra Sejahtera',241,355,'bold 32px Arial','#1a0dab');text('Supplier furnitur kantor dan interior.',241,393,'25px Arial','#49515d');text('Your Trusted Solution Partner.',241,427,'23px Arial','#5b6472');
    pointer(mix(970,560,ramp(t,14.62,15.5)),mix(148,340,ramp(t,14.62,15.5)));clickRing(560,340,t,15.52);
   }
 } else {
 rect(0,90,225,630,'#eef2f8');text('Mail',24,137,'bold 31px Arial','#3c5370');round(18,159,190,60,12,'#dce9fc');text('+  Tulis email',37,198,'bold 23px Arial','#314963');round(10,246,205,47,7,'#d3e1f6');text(mode==='deleted'?'Kotak masuk':'Kotak masuk   1',27,278,'bold 21px Arial');text('Terkirim',29,330,'22px Arial','#6a7789');text('Draf'+((mode==='reply'&&t>=10.5)||(mode==='emailback'&&t<22.05)?'  1':''),29,380,'22px Arial','#6a7789');text('Sampah',29,428,'22px Arial','#6a7789');
 rect(225,90,1055,630,'#fff');rect(225,90,1055,67,'#f5f7f9');round(264,105,620,40,9,'#e6ebf2');text('Cari email',286,133,'21px Arial','#728098');
 if(mode==='email'||mode==='reply'||mode==='emailback'){
 const draft=mode==='reply'||(mode==='emailback'&&t<22.05);
 text('‹',268,194,'bold 30px Arial','#516a89');text('20 set workstation siap kirim',312,197,'bold 33px Arial','#22344c');
 trash(1180,173);text('Hapus',1147,223,'18px Arial','#435366');
 ballEmail();text('FurniSolusi',348,250,'bold 25px Arial');text('sales@furnisolusi.example  •  kepada saya',348,277,'17px Arial','#6d7c8c');
 text('Halo Pak, kami ada 20 set meja workstation',292,335,'26px Arial','#23364b');
 text('dan kursi ready stock.',292,371,'26px Arial','#23364b');
 text('Gratis pengiriman dan pemasangan untuk',292,419,'26px Arial','#23364b');text('pemesanan minggu ini.',292,453,'26px Arial','#23364b');
 text('Jika Bapak tertarik, silakan balas email ini.',292,499,'26px Arial','#23364b');
 if(draft){
   round(278,521,980,185,11,'#e2e7ee');round(282,525,972,177,9,'#fff');text('↩  FurniSolusi',305,561,'21px Arial','#637288');
   const typed=mode==='emailback'?'Menarik,':'Menarik,'.slice(0,Math.floor(cl((t-9.62)/.84)*8.99));
   text(typed+(mode==='reply'&&t<10.65&&Math.floor(t*5)%2?'|':''),305,614,'bold 33px Arial','#24344b');
   round(301,641,120,47,10,'#2459a7');text('Kirim',361,672,'bold 23px Arial','#fff','center');trash(1194,655);text('Buang',1127,681,'18px Arial','#435366');
 }else{
   round(290,530,162,54,10,'#e5edf8');text('↩  Balas',370,564,'bold 24px Arial','#244d80','center');
 }
 if(mode==='email'){pointer(mix(1050,344,ramp(t,8.2,9.43)),mix(370,550,ramp(t,8.2,9.43)));clickRing(344,550,t,9.38)}
 if(mode==='reply'){pointer(t<10.55?335:mix(335,354,ramp(t,11.15,12.0)),t<10.55?600:mix(600,26,ramp(t,11.15,12.0)))}
 if(mode==='emailback'){
   if(t<22.05){pointer(mix(1015,1205,ramp(t,21.46,21.92)),mix(552,672,ramp(t,21.46,21.92)));clickRing(1205,672,t,21.92)}
   else{pointer(mix(1205,1192,ramp(t,22.15,22.83)),mix(672,191,ramp(t,22.15,22.83)));clickRing(1192,191,t,22.82)}
 }
 }else {
 text('Kotak masuk',270,196,'bold 30px Arial','#263644');
 let names=['FurniSolusi','Tim Operasional','Admin Kantor','Tim Purchasing','Rapat Mingguan'],subjects=['20 set workstation siap kirim','Agenda Senin','Kelengkapan dokumen','Rekap pengadaan bulan ini','Undangan rapat minggu depan'];
 if(mode==='deleted'){names=names.slice(1);subjects=subjects.slice(1)}
 for(let i=0;i<names.length;i++){const y=216+i*74;const isNew=i===0&&mode!=='deleted';rect(252,y,1015,69,isNew?'#e9f1ff':'#f5f7fb');rect(252,y+69,1015,1,'#d3dae3');text(isNew?'●':'○',272,y+43,'21px Arial',isNew?'#315e9c':'#8d98a7');text(names[i],306,y+42,isNew?'bold 24px Arial':'21px Arial');text(subjects[i],535,y+42,isNew?'bold 24px Arial':'21px Arial');text(isNew?'Baru saja':'Kemarin',1240,y+42,'18px Arial','#6a7686','right')}
 if(mode==='deleted'){round(253,640,658,64,8,'#343b47');text('Percakapan dipindahkan ke Sampah.',278,680,'bold 24px Arial','#fff');text('Urungkan',804,680,'bold 23px Arial','#a5c8fb','center');pointer(1192,192)}
 else pointer(mix(1090,743,ramp(t,3.7,4.7)),mix(500,255,ramp(t,3.7,4.7)));
 }
 }
 texture.needsUpdate=true;
}
function ballEmail(){ctx.fillStyle='#385e89';ctx.beginPath();ctx.arc(300,253,25,0,Math.PI*2);ctx.fill();text('F',300,262,'bold 24px Arial','#fff','center')}
function update(t){
 const re=t>=23.5,bookX=.27,bookZ=.23;
 const fall=ramp(t,1.9,2.48),roll=ramp(t,0,.1);
 const glance=ramp(t,2.65,3.38),lean=ramp(t,4.8,5.8),dis=ramp(t,19.65,20.95),back=ramp(t,23.8,24.7);
 let shift=-.055*lean+.09*back,hy=1.470-.035*lean+.023*back,bodyZ=.733+shift;
 torso.position.set(.01,1.08,bodyZ);torso.rotation.x=-.10*lean+.12*back;neck.position.set(.01,1.34,bodyZ-.015);collar.position.set(.01,1.31,bodyZ-.015);head.position.set(.01,hy,bodyZ-.035);head.rotation.y=mix(-.28,.47,glance)+.10*lean-.17*dis-.60*back;head.rotation.x=-.25-.12*glance-.06*lean+.18*back+.02*Math.sin(t*1.8);
 const smile=(1-fall)*.4+Math.sin(t*1.4)*.03,interest=ramp(t,9.5,11.8)*(1-ramp(t,19.6,20.7));
 brows(interest,dis);
 const bnk=Math.max(0,1-Math.abs((t%5.8)-4.2)*16);eyeL.scale.y=.008*(1-.9*bnk);eyeR.scale.y=.008*(1-.9*bnk);
 mouth.scale.x=.028+.004*interest-.012*dis;mouth.rotation.z=.04*smile;
 // Book spin, lose balance and settle. One notebook remains in the same spatial position.
 if(t<2.48){book.position.set(bookX+.025*fall,1.002-.224*fall,bookZ-.07*fall);book.rotation.set(.045*Math.sin(t*7)+.45*Math.sin(Math.PI*fall),t*5.0,.045*Math.cos(t*7)+.26*Math.sin(Math.PI*fall))}
 else if(t<24.6){book.position.set(bookX+.025,.775,bookZ-.07);book.rotation.set(0,1.6,0)}
 else {const lift=ramp(t,24.6,25.55);book.position.set(bookX+.025*(1-lift),mix(.775,1.002,lift),mix(bookZ-.07,bookZ,lift));book.rotation.set(.05*Math.sin(t*7)*lift,mix(1.6,(t-25.55)*5.0+1.6,lift),.05*Math.cos(t*6)*lift)}
 if(t>=4.8&&t<5.35){const a=ramp(t,4.8,5.35);pen.position.set(mix(bookX,bookX+.020,a),mix(.902,.802,a),mix(bookZ,bookZ-.04,a));pen.rotation.z=Math.PI/2*a}
 else if(t>=5.35&&t<24.4){pen.position.set(bookX+.02,.802,bookZ-.04);pen.rotation.z=Math.PI/2}
 else if(t>=24.4){let a=ramp(t,24.4,25.6);pen.position.set(mix(bookX+.02,bookX,a),mix(.802,.902,a),mix(bookZ-.04,bookZ,a));pen.rotation.z=Math.PI/2*(1-a)}
 else{pen.position.set(bookX,.902,bookZ);pen.rotation.z=0;}
 const shL=V(-.194,1.225,bodyZ),shR=V(.201,1.225,bodyZ);
 const ldesk=V(-.23,.851,.34),track=V(LX,.83,.15),lc=ramp(t,4.8,5.8)*(1-ramp(t,23.8,24.5));
 const lW=interp(ldesk,track,lc);let click=[5.8,9.40,13.15,15.52,20.96,21.92,22.82].reduce((sum,e)=>sum+Math.exp(-Math.pow((t-e)/.09,2)),0);lW.y-=.023*click;
 // At the payoff the free hand reaches and lifts the notebook, then releases it.
 const reach=ramp(t,24.2,24.8)*(1-ramp(t,25.45,25.85));
 if(reach>0)lW.lerp(book.position.clone().add(V(-.085,-.015,.014)),reach);
 const lE=V(-.24+.22*reach,.91+.06*reach,bodyZ-.08-.10*reach);poseArm(left,shL,lE,lW,-1);
 const rHold=V(bookX,.868,bookZ+.016),rDesk=V(.27,.812,.32);let place=ramp(t,4.8,5.35)*(1-ramp(t,24.1,25.0));const rW=interp(rHold,rDesk,place);if(t>24.4&&t<25.4)rW.y+=.08*Math.sin(Math.PI*cl((t-24.4)/1));const rE=V(.33,.93,bodyZ-.04);poseArm(right,shR,rE,rW,1);
 const mode=t<6?'inbox':t<9.42?'email':t<13.2?'reply':t<15.7?'search':t<21.1?'web':t<22.96?'emailback':'deleted';
 mail(mode,t);
}
function brows(interest,dis){browL.position.y=.047+.012*interest-.007*dis;browR.position.y=.047+.012*interest-.007*dis;browL.rotation.z=.13*dis;browR.rotation.z=-.13*dis}
const shots=await fetch('./shots.json').then(x=>x.json());
function cam(t,idx){
 // 36 mm horizontal full-frame conversion. Camera position and framing repeat by setup.
 let p,f,lens;
 if(idx===0||idx===9){p=V(1.70,1.46,-1.90);f=V(.04,1.09,.32);lens=40}
 if(idx===1||idx===3||idx===5||idx===6||idx===8){p=V(LX,SY,SZ+.83);f=V(LX,SY,SZ+.015);lens=47}
 if(idx===2){p=V(1.36,1.42,-1.63);f=V(.01,1.09,.32);lens=50}
 if(idx===4){p=V(-.32,1.52,-.69);f=V(.012,1.465-.035,.68);lens=85;p.lerp(V(-.29,1.51,-.58),.22*ramp(t,12.1,13.2))}
 if(idx===7){p=V(.95,1.54,.97);f=V(-.27,1.14,-.04);lens=39}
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
