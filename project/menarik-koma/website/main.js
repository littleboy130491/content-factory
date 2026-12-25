const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const diam=matchMedia('(prefers-reduced-motion:reduce)').matches;

// kepala beranda transparan selama masih di atas foto
const beranda=$('.hero');
const bagian=beranda?$$('section[id]').map(s=>[s,$(`#menu a[href^="${s.id}"]`)]):[];
const kepala=()=>{document.body.classList.toggle('atas',!!beranda&&scrollY<40);
  for(const[s,a]of bagian){const r=s.getBoundingClientRect();a.classList.toggle('di',r.top<innerHeight/2&&r.bottom>=innerHeight/2)}};
addEventListener('scroll',kepala,{passive:true});kepala();

// menu layar kecil
const burger=$('.burger'),menu=v=>{document.body.classList.toggle('buka',v);burger.setAttribute('aria-expanded',v)};
burger.onclick=()=>menu(!document.body.classList.contains('buka'));
$('#menu').onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

// foto proyek: tumbuh dari kartunya sampai memenuhi layar
const foto=$('#foto');
if(foto){
  const gbr=$('img',foto),ket=$('.ket',foto),x=$('.x',foto);let asal;
  const dari=()=>{const r=$('img',asal).getBoundingClientRect(),W=innerWidth,H=innerHeight,s=Math.max(r.width/W,r.height/H),dx=r.left+(r.width-W*s)/2,dy=r.top+(r.height-H*s)/2,cx=(W-r.width/s)/2,cy=(H-r.height/s)/2;
    return{transform:`translate(${dx}px,${dy}px) scale(${s})`,clipPath:`inset(${cy}px ${cx}px)`}};
  const penuh={transform:'none',clipPath:'inset(0)'},gerak={duration:diam?0:450,easing:'cubic-bezier(.45,0,.15,1)',fill:'both'};
  const pudar=[{opacity:0},{opacity:1}];
  $$('.prj button').forEach(b=>b.onclick=()=>{asal=b;gbr.src=$('img',b).currentSrc||$('img',b).src;gbr.alt=$('img',b).alt;
    $('p',ket).textContent=b.dataset.ket;const l=$('a',ket);l.hidden=!b.dataset.url;if(b.dataset.url)l.href=b.dataset.url;
    foto.showModal();foto.focus();gbr.animate([dari(),penuh],gerak);
    for(const e of[ket,x])e.animate(pudar,{duration:diam?0:180,delay:diam?0:330,fill:'both'})});
  const tutup=()=>{for(const e of[ket,x])e.animate(pudar,{duration:120,direction:'reverse',fill:'both'});gbr.animate([penuh,dari()],gerak).onfinish=()=>foto.close()};
  x.onclick=tutup;foto.addEventListener('cancel',e=>{e.preventDefault();tutup()});
}

// formulir kontak membuka aplikasi email
const form=$('form');
if(form)form.onsubmit=e=>{e.preventDefault();const d=new FormData(form);location.href='mailto:halo@nirmalatataruang.id?subject='+encodeURIComponent('Tanya soal '+d.get('kebutuhan').toLowerCase())+'&body='+encodeURIComponent(`${d.get('cerita')}\n\n${d.get('nama')}\n${d.get('telepon')}`)};
