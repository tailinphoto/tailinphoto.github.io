(()=>{"use strict";const cards=[...document.querySelectorAll(".motion-card .motion-cover")];if(!cards.length)return;
const hand='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" focusable="false" aria-hidden="true"><path d="M26 39V10a5 5 0 0 1 10 0v18-4a4 4 0 0 1 8 0v5-1a4 4 0 0 1 8 0v5a4 4 0 0 1 8 0v10c0 13-9 18-19 18h-5c-8 0-12-5-16-12L11 34a5 5 0 0 1 8-6l7 8Z" fill="#fff" stroke="#232323" stroke-width="2" stroke-linejoin="round"/><ellipse cx="31" cy="7" rx="12" ry="6" fill="none" stroke="#fff" stroke-width="2" opacity=".9"/></svg>';
let ready=false,leaving=false,timer;
const hints=cards.map(c=>{const h=document.createElement('span');h.className='cover-tap-hint';h.setAttribute('aria-hidden','true');h.innerHTML=hand;c.append(h);return{c,h}});
function show(c,h){if(!ready||leaving||document.hidden||h.classList.contains('show-hint'))return;h.classList.add('show-hint');h.addEventListener('animationend',()=>h.classList.remove('show-hint'),{once:true})}
let vis=new Map();
const intersect=new IntersectionObserver(entries=>{for(const e of entries){vis.set(e.target,e.isIntersecting);if(e.isIntersecting){const item=hints.find(x=>x.c===e.target);show(item.c,item.h)}}},{threshold:.3});
hints.forEach(({c})=>intersect.observe(c));
function start(){clearInterval(timer);ready=false;leaving=false;hints.forEach(({c})=>intersect.observe(c));timer=setInterval(()=>{ready=true;for(const{c,h}of hints)if(vis.get(c))show(c,h)},5000)}
start();window.addEventListener("pageshow", e=>{if(e.persisted)start()});
for(const {c}of hints)c.closest('a').addEventListener('click',e=>{if(!e.defaultPrevented){leaving=true;clearInterval(timer);hints.forEach(({h})=>h.classList.remove('show-hint'));intersect.disconnect()}});
})();
