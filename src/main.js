import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/great-vibes/latin-400.css';
import '@fontsource/amiri/arabic-400.css';
import '@fontsource/noto-nastaliq-urdu/arabic-400.css';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { wedding as w } from './config.js';
import { icon, diamond } from './art.js';
import { scenes, surroundings, candles, esc } from './scenes.js';
import './style.css';

gsap.registerPlugin(ScrollTrigger);
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
const clip = x => Math.max(0,Math.min(1,x));
const smooth = x => { const v=clip(x); return v*v*(3-2*v); };
const pad = n => String(n).padStart(2,'0');
const stage = $('#stage'), motion = matchMedia('(prefers-reduced-motion: reduce)');
const ends = w.scenes.map((_,i)=>w.scenes[i+1]?.start ?? 1);
const [year, month, day] = w.isoDate.split('-').map(Number);
const dateStamp = [pad(day),pad(month),year].join(' · ');
stage.innerHTML = '<div id="satin" aria-hidden="true"></div><div class="champagne"></div><div class="media-stage"></div>'+
  surroundings()+'<div class="stage-scenes"></div><div class="cream-fade"></div><div class="tulle"></div>'+
  '<div class="perimeter" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="progress"><i></i></div>'+
  '<header><div class="brand"><div class="crest">'+esc(w.monogram)+'</div><div class="brand-copy"><span>'+esc(w.shortNames)+'</span><small>'+esc(w.copy.masthead)+'</small></div></div>'+
  '</header>'+
  '<nav class="rail" aria-label="'+esc(w.copy.nav)+'">'+w.scenes.map((s,i)=>'<button aria-label="'+esc(w.copy.scene+' '+(i+1)+' · '+s.title)+'" title="'+esc(s.title)+'"><i></i></button>').join('')+'</nav>'+
  '<footer><div class="chapter"><div class="chapter-count"><b>01</b><i></i><span>'+pad(scenes.length)+'</span></div><span class="chapter-name"></span></div>'+
  '<button class="scroll-cue" aria-label="'+esc(w.copy.next)+'">'+icon('scroll')+'<span>'+esc(w.copy.scroll)+'</span></button>'+
  '<div class="date-stamp">'+diamond+dateStamp+'</div></footer>';
const sceneRoot=$('.stage-scenes'), mediaRoot=$('.media-stage'), nav=$$('.rail button'), progressLine=$('.progress i');
const layers=[], cameras=[], media=[], details=[], mounted=new Set(), visible=new Set();
const champagne=$('.champagne'), cream=$('.cream-fade'), tulle=$('.tulle');
const foliage=$('.floral-layer'), petals=$('.loose-petals');
let active=-1, playhead=0, intro=0, introTween, lenis, timeline, altar;
for (const [i,scene] of w.scenes.entries()) {
  const layer=document.createElement('div');
  layer.className='scene scene-'+i;
  layer.inert=true;
  layer.setAttribute('aria-label',scene.title);
  layer.setAttribute('role','group');
  layer.innerHTML='<div class="camera"></div>';
  sceneRoot.append(layer);
  layers.push(layer);
  cameras.push(layer.firstElementChild);
}
function mount(i) {
  if (i<0 || i>=scenes.length || mounted.has(i)) return;
  mounted.add(i);
  const camera=cameras[i];
  camera.innerHTML=scenes[i]();
  // Resolve each animated target once, while its scene is being mounted.
  const find=selector=>$(selector,camera);
  switch(i) {
    case 0: details[i]={glyphs:$$('.letter',camera),label:find('.label-shadow'),card:find('.letter-card')}; break;
    case 1:
      details[i]={lines:$$('.dua span',camera),dua:find('.dua')};
      stage.insertAdjacentHTML('afterbegin',candles()); altar=$('.altar'); altar.hidden=true;
      break;
    case 2: details[i]={card:find('.ceremony'),title:find('h2'),petals:find('.foreground-petals')}; break;
    case 4: details[i]={day:find('.day-number'),year:find('.year-number')}; break;
    case 5: details[i]={circle:find('.selected path'),heart:find('.selected i')}; break;
    case 6: details[i]={plaque:find('.monogram-set')}; break;
    case 7: details[i]={card:find('.invite-card')}; break;
    case scenes.length-1: details[i]={plaque:find('.closing-plaque .plaque-art')}; break;
  }
  const slot=w.scenes[i].media;
  if (slot) {
    const el=document.createElement(slot.type==='video'?'video':'img');
    if (el.tagName==='VIDEO') {
      el.muted=true; el.playsInline=true; el.preload='auto';
      el.addEventListener('loadedmetadata',()=>render(playhead));
      el.addEventListener('seeked',()=>seekMedia(i));
    } else { el.alt=''; el.decoding='async'; }
    el.setAttribute('aria-hidden','true');
    el.src=slot.src;
    mediaRoot.append(el); media[i]=el;
  }
}
function seekMedia(i) {
  const el=media[i];
  if (!el || el.tagName!=='VIDEO' || !Number.isFinite(el.duration) || el.seeking) return;
  const fraction=clip((playhead-w.scenes[i].start)/(ends[i]-w.scenes[i].start));
  const t=motion.matches?0:fraction*Math.max(0,el.duration-.025);
  if (Math.abs(t-el.currentTime)>.025) el.currentTime=t;
}
function sceneDetail(i,p) {
  const parts=details[i], reduced=motion.matches;
  const q=reduced?1:p;
  if (i===0) {
    const type = reduced?1:Math.max(intro,clip(p/.42));
    const glyphs=parts.glyphs;
    if (parts.type!==type) {
      glyphs.forEach((el,n)=>el.style.opacity=clip(type*(glyphs.length+1)-n));
      parts.type=type;
    }
    parts.label.style.opacity=reduced?1:Math.max(.12,smooth((Math.max(p,intro*.7)-.35)/.26));
    const wash=reduced?0:1-smooth((p-.48)/.46);
    if (parts.wash!==wash) {parts.card.style.setProperty('--wash',wash);parts.wash=wash;}
  }
  if (i===1) {
    parts.dua.style.setProperty('--shimmer',(q*180).toFixed(1)+'%');
    parts.lines.forEach((el,n)=>el.style.opacity=smooth((q+.08-n*.19)/.27));
  }
  if (i===2) {
    parts.card.style.transform='translateY('+(1-smooth(q/.65))*24+'px)';
    parts.title.style.opacity=.1+.9*smooth(q/.55);
    parts.petals.style.transform=reduced?'none':'translate('+p*26+'px,'+p*82+'px) rotate('+p*9+'deg)';
  }
  if (i===4) {
    const t=smooth(q/.53);
    const dayText=pad(Math.round(1+(day-1)*t)), yearText=String(year-26+Math.round(26*t));
    if(parts.day.textContent!==dayText) parts.day.textContent=dayText;
    if(parts.year.textContent!==yearText) parts.year.textContent=yearText;
  }
  if (i===5) {
    parts.circle.style.strokeDashoffset=1-smooth(q/.55);
    parts.heart.style.transform='scale('+smooth((q-.45)/.16)+')';
  }
  if (i===6) parts.plaque.style.setProperty('--draw',String(smooth(q/.55)));
  if (i===7) {
    const el=parts.card;
    el.style.transform=reduced?'none':'perspective(900px) rotateY('+Math.sin((p-.2)*Math.PI*2)*8+'deg) rotateX('+Math.cos(p*Math.PI*2)*2+'deg)';
    el.style.borderRadius=(reduced?45:8+40*(.5+.5*Math.cos(p*Math.PI*2)))+'% '+(reduced?45:8+40*(.5+.5*Math.cos(p*Math.PI*2)))+'% 3px 3px / 20% 20% 3px 3px';
  }
  if (i===scenes.length-1) {
    parts.plaque.style.opacity=1-smooth((p-.45)/.5);
  }
}
function render(position) {
  playhead=clip(position);
  if (playhead>=.072 && introTween) {introTween.kill();introTween=null;intro=0;}
  const current=Math.max(0,ends.findIndex(end=>playhead<end || end===1));
  mount(current);
  if (current!==active) {
    layers.forEach((layer,i)=>{layer.inert=i!==current;layer.setAttribute('aria-hidden',String(i!==current));});
    nav.forEach((el,i)=>i===current?el.setAttribute('aria-current','step'):el.removeAttribute('aria-current'));
    $('.chapter-count b').textContent=pad(current+1);
    $('.chapter-name').textContent=w.scenes[current].title;
    $('.scroll-cue').hidden=current===scenes.length-1;
    active=current;
    // Prepare adjacent cards between frames so a dissolve can start immediately.
    const warmNeighbors=()=>{
      if (active!==current) return;
      mount(current-1);
      mount(current+1);
    };
    if ('requestIdleCallback' in window) requestIdleCallback(warmNeighbors,{timeout:700});
    else setTimeout(warmNeighbors,80);
  }
  const blend=.016;
  const first=current>0 && playhead<w.scenes[current].start+blend?current-1:current;
  const last=current<scenes.length-1 && playhead>ends[current]-blend?current+1:current;
  for (const i of visible) {
    if (i>=first && i<=last) continue;
    layers[i].classList.remove('is-visible');
    if(media[i]) media[i].style.opacity=0;
    visible.delete(i);
  }
  for (let i=first;i<=last;i++) {
    const start=w.scenes[i].start,end=ends[i];
    mount(i);
    const local=clip((playhead-start)/(end-start));
    const appear=i===0?1:smooth((playhead-start+blend)/(2*blend));
    const vanish=i===scenes.length-1?1:1-smooth((playhead-end+blend)/(2*blend));
    const opacity=appear*vanish;
    const layer=layers[i];
    if(!visible.has(i)) {visible.add(i);layer.classList.add('is-visible');}
    layer.style.opacity=opacity;
    cameras[i].style.transform=motion.matches?'none':'translateY('+(-4*local)+'px) scale('+(1+.10*local)+')';
    sceneDetail(i,local);
    if(media[i]) {media[i].style.opacity=opacity;seekMedia(i);}
  }
  progressLine.style.transform='scaleX('+playhead+')';
  champagne.style.opacity=smooth((playhead-.055)/.113)*.78;
  champagne.style.setProperty('--peach',smooth((playhead-.872)/.048));
  const drift=motion.matches?'none':'translate3d(0,'+(-playhead*28).toFixed(2)+'px,0)';
  foliage.style.transform=drift; petals.style.transform=drift;
  cream.style.opacity=smooth((playhead-.93)/.067);
  tulle.style.opacity=motion.matches?0:(1-clip(Math.abs(playhead-.56)/.022))*.55;
  if(altar) {
    const glow=smooth((playhead-.083)/.035)*(1-smooth((playhead-.34)/.03));
    altar.hidden=glow===0;
    if(glow) altar.style.opacity=glow;
  }
  stage.classList.toggle('light-ui',playhead>.965);
}
function jumpTo(i) {
  const pos=i===0?0:i===scenes.length-1?1:w.scenes[i].start+(ends[i]-w.scenes[i].start)*.55;
  const { start, end } = timeline.scrollTrigger;
  const target=start + pos*(end-start);
  if (lenis) lenis.scrollTo(target,{duration:1.35,onComplete:()=>{if(i===0) playOpening();}});
  else {
    window.scrollTo({top:target,behavior:'instant'});
    if(i===0) playOpening();
  }
}
nav.forEach((el,i)=>el.addEventListener('click',()=>jumpTo(i)));
$('.scroll-cue').addEventListener('click',()=>{
  if(active<scenes.length-1) jumpTo(active+1);
});
function setupMotion() {
  timeline?.scrollTrigger?.kill(); timeline?.kill();
  lenis?.destroy(); lenis=null;
  const touch=matchMedia('(pointer: coarse)').matches;
  if (!motion.matches && !touch) {
    lenis=new Lenis({lerp:.14, autoRaf:true, smoothWheel:true, syncTouch:false, anchors:false});
    lenis.on('scroll',ScrollTrigger.update);
  }
  const state={p:0};
  const scrub = motion.matches ? true : (touch ? .25 : 1);
  timeline=gsap.timeline({scrollTrigger:{trigger:'#track',start:()=>document.querySelector('#opening-distance').offsetHeight,end:'bottom bottom',scrub}})
    .to(state,{p:1,duration:1,ease:'none',onUpdate:()=>render(state.p)});
  ScrollTrigger.refresh(); render(timeline.progress());
}
// The opening also resolves for a guest who pauses before their first scroll.
// After that first gesture the scroll position owns every letter in both directions.
function playOpening() {
  introTween?.kill();
  if(motion.matches) return;
  const idle={v:0};
  introTween=gsap.to(idle,{v:1,duration:1.15,ease:'power1.out',onUpdate:()=>{
    intro=idle.v;
    if (active===0) sceneDetail(0,clip(playhead/ends[0]));
  }});
}
export function startStory() {
  setupMotion();
  playOpening();
  motion.addEventListener('change',()=>{introTween?.kill();setupMotion();});
}
