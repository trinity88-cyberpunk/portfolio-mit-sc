const $=q=>document.querySelector(q);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const glyphs='01#*+=ABCDEFHKMNRSTXZ';
/* GSAP is preloaded by index.html only and attached here, so a slow CDN never holds up the rest of the site. */
const gsapLink=document.querySelector('link[rel=preload][href*="/gsap"]');
const gsapReady=new Promise(done=>{
 if(!gsapLink||calm)return done(null);
 const s=document.createElement('script');Object.assign(s,{src:gsapLink.href,integrity:gsapLink.integrity,crossOrigin:'anonymous'});
 s.onload=()=>done(window.gsap||null);s.onerror=()=>done(null);document.head.append(s);
});
function time(){ $('time').textContent=new Date().toLocaleTimeString('en-US',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'}) }
if ($("time")) {time();setInterval(time,15000);}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
 $('.projects').classList.toggle('list',b.dataset.view==='list');
 document.querySelectorAll('[data-view]').forEach(a=>a.setAttribute('aria-pressed',a===b));
});
function openPanel(panel){
 if(!panel||panel.open)return;
 panel.showModal();
 if(panel.id==='roll')show(0);
}
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openPanel(document.getElementById(b.dataset.open)));
document.querySelectorAll('dialog:not(#startup)').forEach(panel=>{
 panel.querySelector('.close').onclick=()=>panel.close();
 panel.onclick=e=>{if(e.target===panel){
 const r=panel.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()
 }};
 panel.onclose=()=>{if(location.hash==='#'+panel.id)history.replaceState(null,'',location.pathname+location.search)};
});
function hashPanel(){if(['#binder','#roll'].includes(location.hash))openPanel($(location.hash))}
document.querySelectorAll('[data-sheet]').forEach((b,i)=>b.onclick=()=>{
 document.querySelectorAll('[data-sheet]').forEach((tab,j)=>tab.setAttribute('aria-pressed',i===j));
 document.querySelectorAll('.leaf ol').forEach((ol,j)=>ol.hidden=i!==j)
});
const frames=[...document.querySelectorAll('[data-photo]')];
let current=0;
function show(n){
 current=(n+frames.length)%frames.length;
 const frame=frames[current],image=$('.stage img');
 image.src='art/'+frame.dataset.photo+'.jpg';image.alt=frame.firstChild.alt;
 $('.count').textContent=String(current+1).padStart(2,'0')+' / '+frames.length;
 frames.forEach((b,i)=>b.setAttribute('aria-pressed',i===current));
 $('.strip').scrollLeft=frame.offsetLeft-($('.strip').clientWidth-frame.clientWidth)/2;
}
if(frames.length){
 frames.forEach((b,i)=>b.onclick=()=>show(i));
 $('.stage button:first-child').onclick=()=>show(current-1);
 $('.stage button:last-child').onclick=()=>show(current+1);
 $('#roll').onkeydown=e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)};
 let start;
 $('.stage').ontouchstart=e=>start=e.touches[0].clientX;
 $('.stage').ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>45)show(current-Math.sign(dx))};
}
hashPanel();addEventListener('hashchange',hashPanel);
const map=$('.mind');
if(map){
 const wires=$('.wires'),intro=$('#startup');
 function drawMap(){
 const bounds=map.getBoundingClientRect(),head=$('.person').getBoundingClientRect();
 const x=head.left-bounds.left+head.width*.44,y=head.top-bounds.top+head.height*.115;
 wires.replaceChildren();
 document.querySelectorAll('.node').forEach((node,i)=>{
 const r=node.querySelector('.object').getBoundingClientRect();
 const a=r.left-bounds.left+r.width/2,b=r.top-bounds.top+r.height/2;
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');
 const side=a>x?1:-1;
 path.setAttribute('d','M'+x+','+y+' C'+[x+side*(.035+i*.008)*bounds.width,y-bounds.height*(.13+i*.012),a-side*.04*bounds.width,b+(b>y?-1:1)*bounds.height*.2,a,b].join(' '));
 path.setAttribute('pathLength','1');path.style.setProperty('--delay',i*65+'ms');
 node.onmouseenter=node.onfocus=()=>path.classList.add('lit');
 node.onmouseleave=node.onblur=()=>path.classList.remove('lit');
 wires.append(path);
 });
 }
 const ro=new ResizeObserver(drawMap);ro.observe(map);
 window.addEventListener('load',drawMap);
 let auto,done;
 function enter(skip=false){
 if(!intro.open)return;
 clearTimeout(auto);clearTimeout(done);
 intro.classList.add('zoom');
 introTl?.progress(1);
 done=setTimeout(()=>{intro.close();map.classList.add('unfold');drawMap();scramble($('.identity h1'),1100,450);try{sessionStorage.setItem('entered','yes')}catch{}},skip||matchMedia('(prefers-reduced-motion:reduce)').matches?0:790);
 }
 function boot(){
 map.classList.remove('unfold');intro.classList.remove('zoom');intro.showModal();intro.focus();
 auto=setTimeout(()=>enter(),3600);intro.classList.add('pre');introIn();
 }
 intro.querySelectorAll('button').forEach(b=>b.onclick=()=>enter(b.classList.contains('skipboot')));
 intro.oncancel=e=>{e.preventDefault();enter(true)};
 $('#replay').onclick=()=>{window.scrollTo({top:0,behavior:'instant'});boot()};
 let seen=false;try{seen=sessionStorage.getItem('entered')}catch{}
 if(!location.hash&&(!seen||location.search==='?intro')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)boot();
 else map.classList.add('unfold');
}

function bindChoices(control, target) {
 const options = [...document.querySelectorAll(control)];
 const panels = [...document.querySelectorAll(target)];
 options.forEach((button, i) => button.addEventListener('click', () => {
  options.forEach((option,j) => option.setAttribute('aria-pressed', i===j));
  panels.forEach((panel,j) => {
   panel.hidden = i!==j;
   if(panel.hidden) panel.querySelectorAll('video').forEach(v=>v.pause());
  });
 }));
}
bindChoices('[data-pair]', '.pair');
bindChoices('[data-pillar]', '.sample');
const clips = [...document.querySelectorAll('.pair video')];
clips.forEach(clip=>clip.addEventListener('play',()=>clips.forEach(other=>{if(other!==clip)other.pause()})));
$('#clear')?.addEventListener('click',()=>document.querySelectorAll('.ratings input').forEach(r=>r.checked=false));
if($('#reel')){
 const reel=$('#reel');
 const player=$('#player');
 document.querySelectorAll('[data-open="reel"]').forEach(button=>button.addEventListener('click',()=>{
  const frame=document.createElement('iframe');
  frame.src='https://www.instagram.com/reel/Ddy6SBPPCIF/embed/';
  frame.title='Algorithmic Nostalgia on Instagram';
  frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.replaceChildren(frame);
 }));
 reel.addEventListener('close',()=>player.replaceChildren());
}

document.querySelectorAll('.leaf li').forEach((item, index) => {
 item.dataset.icon = '📸 🎞️ 📰 🎬 📢 💬 🧠 👥 🧩 🏘️ 🌏 ⚡ 📊 📈 🔎'.split(' ')[index] || '✳';
});
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('video.preview').forEach(video => {
 const syncPlayback = () => {
  if (motionPreference.matches || document.hidden) video.pause();
  else video.play().catch(() => {});
 };
 motionPreference.addEventListener('change', syncPlayback);
 document.addEventListener('visibilitychange', syncPlayback);
 syncPlayback();
});
/* scroll reveal */
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 document.querySelectorAll('.card,.plate,.copy>h2,.extras>*,.marks a').forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--rd',(i%3)*90+'ms');io.observe(el)});
}

/* ---------- motion pass: boot timeline, Matrix decode, magnetic folders, page transitions, cloud & fish ---------- */
/* Decode a plain-text heading left to right, with a few green terminal glyphs running ahead. Text ends exactly as written. */
function scramble(el,dur=900,wait=0){
 if(!el||calm||el.children.length||el.dataset.decoding)return;
 const text=el.textContent,len=text.length,lead=6;let t0;
 el.dataset.decoding=1;el.setAttribute('aria-label',text);
 const esc=c=>c.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 function frame(now){
  t0??=now;const p=Math.max(0,Math.min(1,(now-t0-wait)/dur)),n=Math.round((1-(1-p)**2)*len);
  let fuzz='';for(let i=n;i<Math.min(len,n+lead);i++)fuzz+=text[i]===' '?' ':glyphs[Math.random()*glyphs.length|0];
  el.innerHTML=esc(text.slice(0,n))+'<span class="glyph" aria-hidden="true">'+fuzz+'</span><span class="ghost" aria-hidden="true">'+esc(text.slice(n+lead))+'</span>';
  if(p<1)requestAnimationFrame(frame);else{el.textContent=text;el.removeAttribute('aria-label');delete el.dataset.decoding}
 }
 requestAnimationFrame(frame);
}
/* Project page titles decode once per visit, not on every return. */
const title=$('.feature h1');
if(title){let seen;try{seen=sessionStorage.getItem('decoded:'+location.pathname);sessionStorage.setItem('decoded:'+location.pathname,1)}catch{}if(!seen)scramble(title,800,120)}
/* Boot intro: the desk and title settle in (if GSAP arrives within 0.4 s), and the screen types its name. */
var introTl;
function introIn(){
 const intro=$('#startup');
 scramble($('.screen span:nth-child(2)'),1500,350);
 Promise.race([gsapReady,new Promise(r=>setTimeout(r,400))]).then(g=>{
  intro.classList.remove('pre');
  if(!g||!intro.open)return;
  introTl?.progress(1);
  introTl=g.timeline({defaults:{ease:'power3.out',duration:.75}})
   .from('.machine',{y:22,autoAlpha:0,duration:.9,clearProps:'transform,opacity,visibility'})
   .from('.startupText>*',{y:26,autoAlpha:0,stagger:.09,clearProps:'transform,opacity,visibility'},.2)
   .from('.skipboot',{autoAlpha:0,duration:.4,clearProps:'opacity,visibility'},.8);
 });
}
/* Magnetic folders: each folder leans toward the cursor and springs back when it leaves. Mouse/trackpad only. */
gsapReady.then(gsap=>{
 if(!gsap||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 document.querySelectorAll('.node .object>*').forEach(o=>{
  const node=o.closest('.node'),x=gsap.quickTo(o,'x',{duration:.45,ease:'power3'}),y=gsap.quickTo(o,'y',{duration:.45,ease:'power3'});
  gsap.set(o,{transformPerspective:520});
  node.addEventListener('pointermove',e=>{
   const r=node.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;
   x(dx*14);y(dy*10);gsap.to(o,{rotationY:dx*16,rotationX:-dy*12,duration:.45,ease:'power3',overwrite:'auto'});
  });
  node.addEventListener('pointerleave',()=>gsap.to(o,{x:0,y:0,rotationX:0,rotationY:0,duration:1.1,ease:'elastic.out(1,.38)',overwrite:true}));
 });
});
/* Cross-page transitions (CSS @view-transition): the clicked card's picture travels into the project page and back. */
const file=u=>new URL(u,location.href).pathname.split('/').pop()||'index.html';
function heroFor(other){
 const el=$('.projects')?document.querySelector('.card[href="'+file(other)+'"] .art'):file(other)==='index.html'?$('main figure .art'):null;
 if(!el)return null;const r=el.getBoundingClientRect();
 return r.bottom>0&&r.top<innerHeight?el:null;
}
function nameHero(el,vt){if(!el||!vt)return;el.style.viewTransitionName='hero';const off=()=>el.style.viewTransitionName='';vt.finished.then(off,off)}
addEventListener('pageswap',e=>{if(e.viewTransition&&e.activation?.entry)nameHero(heroFor(e.activation.entry.url),e.viewTransition)});
addEventListener('pagereveal',e=>{const from=window.navigation?.activation?.from;if(e.viewTransition&&from)nameHero(heroFor(from.url),e.viewTransition)});
/* Small things: a fish crosses the footer the first time it scrolls into view. */
const foot=$('footer');
if(foot&&!calm&&'IntersectionObserver' in window){
 const fio=new IntersectionObserver(es=>{if(es[0].isIntersecting){foot.classList.add('swim');fio.disconnect()}},{threshold:.5});fio.observe(foot);
}
