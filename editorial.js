(()=>{
"use strict";
const mark=document.querySelector('.signature-brand');if(mark){try{if(!sessionStorage.getItem('tailin-signature-seen')){mark.classList.add('ink-entry');sessionStorage.setItem('tailin-signature-seen','1')}}catch{mark.classList.add('ink-entry')}}
// Fit the translated title to the actual cover height and reserved left margin.
const title=document.querySelector('.chapter-title'),cover=document.querySelector('.chapter-photo'),chapter=document.querySelector('.chapter-stage');
if(title&&cover&&chapter){
 let fitFrame=0;
 function fitTitle(){
  cancelAnimationFrame(fitFrame);
  fitFrame=requestAnimationFrame(()=>{
   const c=cover.getBoundingClientRect(),g=chapter.getBoundingClientRect();
   if(!c.height||!c.width)return;
   const mobile=matchMedia('(max-width:760px)').matches;
   const gap=parseFloat(getComputedStyle(chapter).columnGap)||10;
   const width=Math.max(28,Math.min(mobile?c.left-g.left-gap:c.left-g.left-gap-132,mobile?125:210));
   const height=c.height*.96;
   const reference=100;
   title.style.fontSize=reference+'px';
   const b=title.getBoundingClientRect();
   if(b.width&&b.height){
    const cap=['zh','ja','ko'].includes(document.documentElement.dataset.locale)?(mobile?125:225):(mobile?82:155);
    const size=Math.max(18,Math.min(cap,reference*height/b.height,reference*width/b.width));
    title.style.fontSize=Math.floor(size)+'px';
   }
  });
 }
 new ResizeObserver(fitTitle).observe(cover);
 new MutationObserver(fitTitle).observe(title,{childList:true,characterData:true,subtree:true});
 new MutationObserver(fitTitle).observe(document.documentElement,{attributes:true,attributeFilter:['data-locale']});
 document.fonts?.ready.then(fitTitle);fitTitle();
}

// Shared corner navigation on all secondary pages; modal controls remain separate.
if(!/\/(?:index|mobile)\.html$/.test(location.pathname)&&location.pathname!=='/'){
 const controls=document.createElement('div');controls.className='site-corner-controls';
 controls.innerHTML='<a class="site-corner-home" href="index.html"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5"/></svg></a><button class="site-corner-back" type="button"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 7 3 13l6 6M3 13h12a5 5 0 0 0 0-10h-2"/></svg></button>';
 document.body.append(controls);
 const homeBtn=controls.querySelector('.site-corner-home'),backBtn=controls.querySelector('.site-corner-back');
 const names={en:['Home','Back'],zh:['主页','返回'],fr:['Accueil','Retour'],es:['Inicio','Volver'],de:['Startseite','Zurück'],it:['Home','Indietro'],pt:['Início','Voltar'],ru:['Главная','Назад'],ko:['홈','뒤로'],ja:['ホーム','戻る']};
 const updateNames=()=>{const n=names[document.documentElement.dataset.locale]||names.en;homeBtn.setAttribute('aria-label',n[0]);backBtn.setAttribute('aria-label',n[1]);};
 updateNames();new MutationObserver(updateNames).observe(document.documentElement,{attributes:true,attributeFilter:['data-locale']});
 backBtn.addEventListener('click',()=>{try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){history.back();return}}catch{}location.href='index.html'});
}

const collection=document.querySelector('.chapter-collection');if(!collection)return;
const figures=[...collection.querySelectorAll('figure')];if(!figures.length)return;
const images=figures.map(f=>f.querySelector('img'));
const text={
en:['Viewing room','View photograph','Previous photograph','Next photograph','Close','Current photograph'],
zh:['沉浸浏览','查看照片','上一张','下一张','关闭','当前照片'],
fr:['Salle de visionnage','Voir la photographie','Photographie précédente','Photographie suivante','Fermer','Photographie actuelle'],
es:['Sala de visualización','Ver fotografía','Fotografía anterior','Fotografía siguiente','Cerrar','Fotografía actual'],
de:['Betrachtungsraum','Fotografie ansehen','Vorheriges Foto','Nächstes Foto','Schließen','Aktuelles Foto'],
it:['Sala di visione','Vedi fotografia','Fotografia precedente','Fotografia successiva','Chiudi','Fotografia attuale'],
pt:['Sala de visualização','Ver fotografia','Fotografia anterior','Fotografia seguinte','Fechar','Fotografia atual'],
ru:['Просмотр','Открыть фотографию','Предыдущая фотография','Следующая фотография','Закрыть','Текущая фотография'],ko:['몰입형 감상','사진 보기','이전 사진','다음 사진','닫기','현재 사진'],ja:['没入型ビュー','写真を見る','前の写真','次の写真','閉じる','現在の写真']};
const trans=()=>text[document.documentElement.dataset.locale]||text.en;
const number=i=>String(i+1).padStart(2,'0')+' / '+String(figures.length).padStart(2,'0');
const counter=document.createElement('button');counter.type='button';counter.className='gallery-page-number';counter.hidden=true;counter.textContent=number(0);document.body.append(counter);
const viewer=document.createElement('dialog');viewer.className='photo-viewer';viewer.innerHTML='<div class="viewer-frame"><div class="photo-viewer-top"><span class="photo-viewer-label"></span><button class="viewer-home" type="button"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5"/></svg></button><button class="viewer-close" type="button"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 7 3 13l6 6M3 13h12a5 5 0 0 0 0-10h-2"/></svg></button></div><div class="photo-viewer-stage"><img class="photo-viewer-image" alt="" draggable="false"></div><div class="photo-viewer-bottom"><button class="viewer-prev" type="button">−</button><span class="photo-viewer-number" aria-live="polite"></span><button class="viewer-next" type="button">+</button></div></div>';document.body.append(viewer);
const label=viewer.querySelector('.photo-viewer-label'),close=viewer.querySelector('.viewer-close'),prev=viewer.querySelector('.viewer-prev'),next=viewer.querySelector('.viewer-next'),stage=viewer.querySelector('.photo-viewer-stage'),pic=viewer.querySelector('.photo-viewer-image'),page=viewer.querySelector('.photo-viewer-number');
const frame=viewer.querySelector('.viewer-frame'),bottomControls=viewer.querySelector('.photo-viewer-bottom'),cornerControls=viewer.querySelector('.photo-viewer-top'),home=viewer.querySelector('.viewer-home');
let i=0,activeIndex=0,opener=null,raf=0,layoutRaf=0,restoreTimer=0,lastViewport=null;
const isPhone=()=>/(iPhone|iPod|Android.*Mobile|Windows Phone)/i.test(navigator.userAgent)||(navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<=600);
function computeLayout(w,h,phone,wide){
 const sideways=phone&&wide&&h>w;
 return{sideways,w:sideways?h:w,h:sideways?w:h};
}
function layoutViewer(){
 layoutRaf=0;
 const v=window.visualViewport;
 const w=Math.round(v?.width||innerWidth),h=Math.round(v?.height||innerHeight);
 const l=computeLayout(w,h,isPhone(),figures[i].dataset.wide==='true');
 if(viewer.open&&lastViewport&&((lastViewport.w>lastViewport.h)!==(w>h))){viewer.classList.add('orientation-settling');clearTimeout(restoreTimer);restoreTimer=setTimeout(()=>viewer.classList.remove('orientation-settling'),170)}
 lastViewport={w,h};
 const phone=isPhone();
 // The screen-fixed UI never inherits image-layers' transform or visibility.
 if(bottomControls.parentElement!==viewer)viewer.append(bottomControls);
 if(cornerControls.parentElement!==viewer)viewer.append(cornerControls);
 viewer.classList.toggle('phone-layout',phone);
 viewer.classList.toggle('viewer-sideways',l.sideways);
 viewer.style.setProperty('--view-width',w+'px');viewer.style.setProperty('--view-height',h+'px');
 viewer.style.setProperty('--frame-width',l.w+'px');viewer.style.setProperty('--frame-height',l.h+'px');
 viewer.style.setProperty('--offset-x',Math.round(v?.offsetLeft||0)+'px');viewer.style.setProperty('--offset-y',Math.round(v?.offsetTop||0)+'px');
}
function queueLayout(){if(viewer.open&&!layoutRaf)layoutRaf=requestAnimationFrame(layoutViewer)}
window.addEventListener('resize',queueLayout,{passive:true});window.addEventListener('orientationchange',()=>{if(viewer.open){viewer.classList.add('orientation-settling');clearTimeout(restoreTimer);restoreTimer=setTimeout(()=>viewer.classList.remove('orientation-settling'),240);queueLayout()}},{passive:true});window.visualViewport?.addEventListener('resize',queueLayout,{passive:true});window.visualViewport?.addEventListener('scroll',queueLayout,{passive:true});
function setLabels(){const a=trans();label.textContent=a[0];viewer.setAttribute('aria-label',a[0]);const l=document.documentElement.dataset.locale||'en';close.setAttribute('aria-label',({en:'Back to gallery',zh:'返回图库',fr:'Retour à la galerie',es:'Volver a la galería',de:'Zurück zur Galerie',it:'Torna alla galleria',pt:'Voltar à galeria',ru:'Назад в галерею',ko:'갤러리로 돌아가기',ja:'ギャラリーに戻る'})[l]||'Back to gallery');home.setAttribute('aria-label',({en:'Home',zh:'主页',fr:'Accueil',es:'Inicio',de:'Startseite',it:'Home',pt:'Início',ru:'Главная',ko:'홈',ja:'ホーム'})[l]||'Home');prev.setAttribute('aria-label',a[2]);next.setAttribute('aria-label',a[3]);counter.setAttribute('aria-label',a[5]+' '+counter.textContent);figures.forEach((f,n)=>f.querySelector('.photo-open')?.setAttribute('aria-label',a[1]+' '+number(n)))}
function show(n){i=Math.max(0,Math.min(figures.length-1,n));viewer.classList.toggle('landscape-image',figures[i].dataset.wide==='true');layoutViewer();const src=images[i].getAttribute('src');pic.src=src;pic.alt=images[i].alt;page.textContent=String(i+1);prev.disabled=i===0;next.disabled=i===figures.length-1;pic.classList.remove('change-photo');void pic.offsetWidth;pic.classList.add('change-photo');setLabels()}
function open(n,from){if(viewer.open)return;opener=from;show(n);document.body.classList.add('viewer-open');viewer.showModal();layoutViewer();close.focus({preventScroll:true})}
function end(){if(viewer.open)viewer.close()}
viewer.addEventListener('close',()=>{clearTimeout(restoreTimer);viewer.classList.remove('orientation-settling');lastViewport=null;document.body.classList.remove('viewer-open');opener?.focus({preventScroll:true});schedule()});
close.addEventListener('click',end);home.addEventListener('click',()=>{window.location.href='index.html'});prev.addEventListener('click',()=>show(i-1));next.addEventListener('click',()=>show(i+1));
// The central grip behaves like a springy glass scrubber. Only a deliberate
// drag changes the photo; releasing it returns to its fixed resting position.
let grip=null,reboundTimer;
function pulse(){try{if(typeof navigator.vibrate==='function')navigator.vibrate(10)}catch{}}
function setGlass(dx,dy){
 const dyElastic=Math.max(-12,Math.min(12,dy*.30));
 const pressure=Math.min(1,Math.abs(dy)/40);
 bottomControls.style.setProperty('--glass-y',dyElastic+'px');
 bottomControls.style.setProperty('--glass-sx',String(1-pressure*.045));
 bottomControls.style.setProperty('--glass-sy',String(1+pressure*.12));
 bottomControls.style.setProperty('--glass-energy',String(Math.max(.08,pressure*.75)));
 bottomControls.style.setProperty('--glass-spot',dy<0?'0%':'100%');
}
page.addEventListener('pointerdown',e=>{
 if(e.button!==0)return;clearTimeout(reboundTimer);bottomControls.classList.remove('glass-returning');
 bottomControls.classList.add('glass-active');grip={x:e.clientX,y:e.clientY,base:i,axis:null};
 page.setPointerCapture?.(e.pointerId);setGlass(0,0);e.preventDefault();
});
page.addEventListener('pointermove',e=>{
 if(!grip)return;const dx=e.clientX-grip.x,dy=e.clientY-grip.y;
 if(!grip.axis&&Math.max(Math.abs(dx),Math.abs(dy))>=8)grip.axis=Math.abs(dy)>=Math.abs(dx)?'y':'x';
 if(grip.axis==='x')return;
 setGlass(0,dy);
 const delta=-dy;
 const n=Math.max(0,Math.min(figures.length-1,grip.base+Math.trunc(delta/24)));
 if(n!==i){show(n);pulse()}
});
function releaseGrip(){
 if(!grip)return;grip=null;bottomControls.classList.remove('glass-active');
 bottomControls.classList.add('glass-returning');setGlass(0,0);bottomControls.style.setProperty('--glass-energy','0');
 clearTimeout(reboundTimer);reboundTimer=setTimeout(()=>bottomControls.classList.remove('glass-returning'),380);
}
page.addEventListener('pointerup',releaseGrip);page.addEventListener('pointercancel',releaseGrip);page.addEventListener('lostpointercapture',releaseGrip);
window.addEventListener('orientationchange',releaseGrip,{passive:true});
viewer.addEventListener('close',releaseGrip);
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowUp'){e.preventDefault();show(i-1)}if(e.key==='ArrowDown'){e.preventDefault();show(i+1)}});
let wheelSum=0,wheelAt=0;viewer.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;e.preventDefault();const now=Date.now();if(now-wheelAt<280)return;wheelSum+=e.deltaY;if(Math.abs(wheelSum)>=36){show(i+(wheelSum>0?1:-1));wheelAt=now;wheelSum=0}}, {passive:false});
let swipe=null;stage.addEventListener('pointerdown',e=>{swipe={x:e.clientX,y:e.clientY};if(e.pointerType==="touch")stage.setPointerCapture?.(e.pointerId)});stage.addEventListener('pointerup',e=>{if(!swipe)return;let dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;swipe=null;if(Math.abs(dy)>46&&Math.abs(dy)>Math.abs(dx)*1.2){show(i+(dy<0?1:-1))}});stage.addEventListener('pointercancel',()=>{swipe=null});
images.forEach((img,n)=>{const button=document.createElement('button');button.type='button';button.className='photo-open';img.before(button);button.append(img);button.addEventListener('click',()=>open(n,button))});
counter.addEventListener('click',()=>open(activeIndex,counter));
function update(){raf=0;const section=collection.getBoundingClientRect();const visible=section.top<innerHeight*.86&&section.bottom>innerHeight*.18&&!viewer.open;counter.hidden=!visible;counter.classList.toggle('active',visible);if(!visible)return;let near=Infinity;const target=innerHeight*.48;figures.forEach((f,n)=>{const r=f.getBoundingClientRect(),d=target<r.top?r.top-target:target>r.bottom?target-r.bottom:0;if(d<near){near=d;activeIndex=n}});counter.textContent=number(activeIndex);counter.setAttribute('aria-label',trans()[5]+' '+counter.textContent)}
function schedule(){if(!raf)raf=requestAnimationFrame(update)}
window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);images.forEach(img=>img.addEventListener('load',schedule,{once:true}));new MutationObserver(setLabels).observe(document.documentElement,{attributes:true,attributeFilter:['data-locale']});setLabels();schedule()
})();
