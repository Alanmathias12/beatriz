
const COVER="assets/capa.jpg";
const $=s=>document.querySelector(s);
$('#cv').src=COVER;
/* partículas + corações */
const cv=$('#fx'),cx=cv.getContext('2d');let W,H,ps=[];
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener('resize',rs);
const N=innerWidth<700?32:60;
for(let i=0;i<N;i++)ps.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.6,v:Math.random()*.4+.15,h:Math.random()<.22,p:Math.random()*6});
(function f(t){cx.clearRect(0,0,W,H);for(const p of ps){p.y-=p.v;p.x+=Math.sin(t/1500+p.p)*.3;if(p.y<-20){p.y=H+20;p.x=Math.random()*W}
cx.globalAlpha=.35+.35*Math.sin(t/700+p.p);if(p.h){cx.font=(p.r*7+8)+'px serif';cx.fillText('💜',p.x,p.y)}else{cx.fillStyle='#B78AFF';cx.shadowColor='#B78AFF';cx.shadowBlur=10;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill();cx.shadowBlur=0}}
requestAnimationFrame(f)})(0);
function burst(x,y,n=8){if(navigator.vibrate)navigator.vibrate(18);for(let i=0;i<n;i++){const e=document.createElement('div');e.className='fh';e.textContent=['💜','✨','🤍','💫'][i%4];e.style.cssText+=`left:${x}px;top:${y}px;--dx:${(Math.random()-.5)*160}px;font-size:${16+Math.random()*16}px;animation-delay:${i*50}ms`;document.body.appendChild(e);setTimeout(()=>e.remove(),2000)}}
addEventListener('pointerdown',e=>{if(e.target.closest('button,input'))return;burst(e.clientX,e.clientY,3)});
/* áudio */
const au=new Audio("assets/musica.mp3");au.volume=.7;au.preload='metadata';
const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
let muted=false;
const wv=$('.wave');for(let i=0;i<24;i++){const b=document.createElement('b');b.style.animationDelay=(i*.07)+'s';b.style.animationDuration=(.7+Math.random()*.8)+'s';wv.appendChild(b)}
function ui(){const pl=!au.paused;$('#pp').textContent=pl?'❚❚':'▶';$('#pp').setAttribute('aria-label',pl?'Pausar':'Tocar');$('#pl').classList.toggle('playing',pl)}
function toggle(){au.paused?au.play().catch(()=>{}):au.pause()}
$('#pp').onclick=toggle;au.onplay=au.onpause=ui;
au.onloadedmetadata=()=>$('#td').textContent=fmt(au.duration);
au.ontimeupdate=()=>{$('#tc').textContent=fmt(au.currentTime);if(au.duration)$('#sk').value=au.currentTime/au.duration*1000};
$('#sk').oninput=e=>{if(au.duration)au.currentTime=e.target.value/1000*au.duration};
$('#vo').oninput=e=>au.volume=e.target.value/100;
$('#mu').onclick=()=>{muted=!muted;au.muted=muted;$('#mu').textContent='Música: '+(muted?'desligada':'ligada')};
/* intro */
$('#go').onclick=e=>{burst(e.clientX,e.clientY,14);au.play().catch(()=>{});$('#intro').classList.add('out');document.body.classList.remove('lock');setTimeout(()=>$('#s1').scrollIntoView({behavior:'smooth'}),400)};
$('#ih').onclick=e=>burst(e.clientX,e.clientY,10);
$('#h2').onclick=e=>burst(e.clientX,e.clientY,16);
/* cards */
const C=[['💜','Muitos sorrisos','Que eles não faltem nunca.'],['🌙','Conversas que parecem não ter fim','Até o sono vencer.'],['✨','Passeios inesperados','Os melhores são sem plano.'],['😂','Risadas até a barriga doer','Eu quero ouvir a sua.'],['🌹','Momentos especiais','Com todo o capricho.'],['📸','Fotografias para guardar','Pra rever e sorrir.'],['🫶','Abraços demorados','Daqueles sem pressa.'],['❤️','Memórias inesquecíveis','Escritas a dois.']];
C.forEach(([i,t,x])=>{const b=document.createElement('button');b.className='card';b.innerHTML=`<i>${i}</i><small>${t}</small><span class="x">${x}</span>`;b.onclick=e=>{b.classList.toggle('on');burst(e.clientX,e.clientY,6)};$('#cards').appendChild(b)});
/* carta */
$('#env').onclick=e=>{$('#let').classList.add('show');$('#env').style.display='none';$('#eh').style.display='none';burst(e.clientX,e.clientY,14);$('#let').scrollIntoView({behavior:'smooth',block:'center'})};
$('#again').onclick=e=>{for(let i=0;i<5;i++)setTimeout(()=>burst(Math.random()*innerWidth,innerHeight*.7,10),i*180)};
/* reveal, nav, topo */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.transitionDelay=(e.target.dataset.d||0)+'ms';e.target.classList.add('in')}}),{threshold:.15});
document.querySelectorAll('section').forEach(s=>s.querySelectorAll('.rv').forEach((el,i)=>{el.dataset.d=Math.min(i*90,400);io.observe(el)}));
const secs=[...document.querySelectorAll('section')];
secs.forEach((s,i)=>{const a=document.createElement('a');a.href='#'+s.id;a.setAttribute('aria-label','Seção '+(i+1));$('#nav').appendChild(a)});
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const k=secs.indexOf(e.target);[...$('#nav').children].forEach((a,j)=>a.classList.toggle('act',j===k))}}),{threshold:.5});secs.forEach(s=>io2.observe(s));
addEventListener('scroll',()=>$('#top').classList.toggle('v',scrollY>600),{passive:true});
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});

/* ===== MOBILE ===== */
const touch=matchMedia('(pointer:coarse)').matches;
/* rastro de corações no dedo */
let lt=0;addEventListener('touchmove',e=>{const n=Date.now();if(n-lt<110||e.target.closest('input'))return;lt=n;const t=e.touches[0],h=document.createElement('div');h.className='fh';h.textContent=['💜','✨'][n%2];h.style.cssText+=`left:${t.clientX}px;top:${t.clientY}px;--dx:${(Math.random()-.5)*60}px;font-size:16px`;document.body.appendChild(h);setTimeout(()=>h.remove(),1700)},{passive:true});
/* toque duplo: coração gigante */
let lastTap=0;addEventListener('touchend',e=>{if(e.target.closest('button,input,a'))return;const n=Date.now();if(n-lastTap<320){const t=e.changedTouches[0],h=document.createElement('div');h.className='fh';h.textContent='💜';h.style.cssText+=`left:${t.clientX-40}px;top:${t.clientY-40}px;--dx:0px;font-size:80px`;document.body.appendChild(h);if(navigator.vibrate)navigator.vibrate([30,40,30]);setTimeout(()=>h.remove(),1700)}lastTap=n});
/* segurar o coração = chuva de corações */
[$('#ih'),$('#h2')].forEach(b=>{let iv;const st=e=>{const r=b.getBoundingClientRect();iv=setInterval(()=>burst(r.left+r.width/2+(Math.random()-.5)*120,r.top+r.height/2,4),220)};const sp=()=>clearInterval(iv);b.addEventListener('touchstart',st,{passive:true});['touchend','touchcancel','pointerleave'].forEach(x=>b.addEventListener(x,sp))});
/* inclinar o celular move a luz */
const glow=document.querySelector('.glow');
function tilt(){addEventListener('deviceorientation',e=>{const x=Math.max(-30,Math.min(30,e.gamma||0)),y=Math.max(-30,Math.min(30,(e.beta||45)-45));glow.style.left=(50+x)+'%';glow.style.top=(30+y)+'%'},{passive:true})}
$('#go').addEventListener('click',()=>{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission){DeviceOrientationEvent.requestPermission().then(r=>r==='granted'&&tilt()).catch(()=>{})}else if(touch)tilt()});
/* botão flutuante de música */
const fm=document.createElement('button');fm.id='fm';fm.setAttribute('aria-label','Música');fm.textContent='🎵';document.body.appendChild(fm);
fm.onclick=()=>{toggle();if(navigator.vibrate)navigator.vibrate(15)};
const _ui=ui;au.addEventListener('play',()=>fm.classList.add('on'));au.addEventListener('pause',()=>fm.classList.remove('on'));
/* deslizar entre seções com os dedos já é nativo (snap); dica de rolagem */
const hint=document.createElement('div');hint.id='hint';hint.textContent='deslize ↓';$('#s1').appendChild(hint);
addEventListener('scroll',()=>hint.remove(),{once:true,passive:true});
