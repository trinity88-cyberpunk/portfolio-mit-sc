const $=q=>document.querySelector(q);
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
 done=setTimeout(()=>{intro.close();map.classList.add('unfold');drawMap();try{sessionStorage.setItem('entered','yes')}catch{}},skip||matchMedia('(prefers-reduced-motion:reduce)').matches?0:790);
 }
 function boot(){
 map.classList.remove('unfold');intro.classList.remove('zoom');intro.showModal();intro.focus();
 auto=setTimeout(()=>enter(),3600);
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
