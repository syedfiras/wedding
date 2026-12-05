import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/amiri/arabic-400.css';
import '@fontsource/noto-nastaliq-urdu/arabic-400.css';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { wedding as w } from './config.js';
import { symbols, paintSatin, icon, diamond } from './art.js';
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
stage.innerHTML = symbols()+'<canvas id="satin" aria-hidden="true"></canvas><div class="champagne"></div><div class="media-stage"></div>'+
  surroundings()+'<div class="stage-scenes"></div><div class="cream-fade"></div><div class="tulle"></div>'+
  '<div class="perimeter" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="progress"><i></i></div>'+
  '<header><div class="brand"><div class="crest">'+esc(w.monogram)+'</div><div class="brand-copy"><span>'+esc(w.shortNames)+'</span><small>'+esc(w.copy.masthead)+'</small></div></div>'+
  '<button id="music" aria-pressed="false">'+icon('sound')+'<span>'+esc(w.copy.musicOff)+'</span></button></header>'+
  '<nav class="rail" aria-label="'+esc(w.copy.nav)+'">'+w.scenes.map((s,i)=>'<button aria-label="'+esc(w.copy.scene+' '+(i+1)+' · '+s.title)+'" title="'+esc(s.title)+'"><i></i></button>').join('')+'</nav>'+
  '<footer><div class="chapter"><div class="chapter-count"><b>01</b><i></i><span>'+pad(scenes.length)+'</span></div><span class="chapter-name"></span></div>'+
  '<button class="scroll-cue">'+icon('scroll')+'<span>'+esc(w.copy.scroll)+'</span></button>'+
  '<div class="date-stamp">'+diamond+dateStamp+'</div></footer>'+
  '<div class="notice" role="status"></div><dialog class="share-dialog"><p></p><button></button></dialog>';
const sceneRoot=$('.stage-scenes'), mediaRoot=$('.media-stage'), nav=$$('.rail button'), progressLine=$('.progress i');
const layers=[], media=[], mounted=new Set();
let active=-1, playhead=0, intro=0, introTween, lenis, timeline, resizeTimer;
for (const [i,scene] of w.scenes.entries()) {
  const layer=document.createElement('div');
  layer.className='scene scene-'+i;
  layer.inert=true;
  layer.setAttribute('aria-label',scene.title);
  layer.setAttribute('role','group');
  layer.innerHTML='<div class="camera"></div>';
  sceneRoot.append(layer);
  layers.push(layer);
}
function mount(i) {
  if (i<0 || i>=scenes.length || mounted.has(i)) return;
  mounted.add(i);
  $('.camera',layers[i]).innerHTML=scenes[i]();
  if (i===1) stage.insertAdjacentHTML('afterbegin',candles());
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
  if (i===7) updateClock();
  if (i===8) {
    $('#calendar').addEventListener('click',downloadCalendar);
    $('#share').addEventListener('click',share);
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
  const root=layers[i], reduced=motion.matches;
  const q=reduced?1:p;
  if (i===0) {
    const type = reduced?1:Math.max(intro,clip(p/.42));
    const glyphs=$$('.letter',root);
    glyphs.forEach((el,n)=>el.style.opacity=clip(type*(glyphs.length+1)-n));
    $('.label-shadow',root).style.opacity=reduced?1:Math.max(.12,smooth((Math.max(p,intro*.7)-.35)/.26));
    root.style.setProperty('--wash',reduced?0:String(1-smooth((p-.48)/.46)));
  }
  if (i===1) {
    root.style.setProperty('--shimmer',q*180+'%');
    $$('.dua span',root).forEach((el,n)=>el.style.opacity=smooth((q+.08-n*.19)/.27));
  }
  if (i===2) {
    $('.ceremony',root).style.transform='translateY('+(1-smooth(q/.65))*24+'px)';
    $('.ceremony h2',root).style.opacity=.1+.9*smooth(q/.55);
    $('.foreground-petals',root).style.transform=reduced?'none':'translate('+p*26+'px,'+p*82+'px) rotate('+p*9+'deg)';
  }
  if (i===4) {
    const t=smooth(q/.53);
    $('.day-number',root).textContent=pad(Math.round(1+(day-1)*t));
    $('.year-number',root).textContent=year-26+Math.round(26*t);
  }
  if (i===5) {
    $('.selected path',root).style.strokeDashoffset=1-smooth(q/.55);
    $('.selected i',root).style.transform='scale('+smooth((q-.45)/.16)+')';
  }
  if (i===6) $('.monogram-set',root).style.setProperty('--draw',String(smooth(q/.55)));
  if (i===7) {
    const el=$('.invite-card',root);
    el.style.transform=reduced?'none':'perspective(900px) rotateY('+Math.sin((p-.2)*Math.PI*2)*8+'deg) rotateX('+Math.cos(p*Math.PI*2)*2+'deg)';
    el.style.borderRadius=(reduced?45:8+40*(.5+.5*Math.cos(p*Math.PI*2)))+'% '+(reduced?45:8+40*(.5+.5*Math.cos(p*Math.PI*2)))+'% 3px 3px / 20% 20% 3px 3px';
  }
  if (i===8) {
    $('.closing-plaque .plaque-art',root).style.opacity=1-smooth((p-.45)/.5);
    const a=$('.actions',root);
    a.style.opacity=smooth((p-.52)/.32);
    a.inert=p<.68;
  }
}
function render(position) {
  playhead=clip(position);
  if (playhead>=.072) {introTween?.kill();intro=0;}
  const current=Math.max(0,ends.findIndex(end=>playhead<end || end===1));
  mount(current);
  if (current!==active) {
    layers.forEach((layer,i)=>{layer.inert=i!==current;layer.setAttribute('aria-hidden',String(i!==current));});
    nav.forEach((el,i)=>i===current?el.setAttribute('aria-current','step'):el.removeAttribute('aria-current'));
    $('.chapter-count b').textContent=pad(current+1);
    $('.chapter-name').textContent=w.scenes[current].title;
    const last=current===8;
    $('.scroll-cue').innerHTML=icon(last?'replay':'scroll')+'<span>'+esc(last?w.copy.replay:w.copy.scroll)+'</span>';
    active=current;
  }
  const blend=.016;
  for (let i=0;i<scenes.length;i++) {
    const start=w.scenes[i].start,end=ends[i];
    if (playhead<start-blend-.025 || playhead>end+blend+.025) {
      layers[i].style.visibility='hidden';
      if(media[i]) media[i].style.opacity=0;
      continue;
    }
    mount(i);
    const local=clip((playhead-start)/(end-start));
    const appear=i===0?1:smooth((playhead-start+blend)/(2*blend));
    const vanish=i===8?1:1-smooth((playhead-end+blend)/(2*blend));
    const opacity=appear*vanish;
    const layer=layers[i];
    layer.style.visibility=opacity>0?'visible':'hidden';
    layer.style.opacity=opacity;
    if(opacity===0) { if(media[i]) media[i].style.opacity=0; continue; }
    layer.style.filter=motion.matches||opacity>.998?'none':'blur('+((1-opacity)*7)+'px)';
    $('.camera',layer).style.transform=motion.matches?'none':'translateY('+(-4*local)+'px) scale('+(1+.10*local)+')';
    sceneDetail(i,local);
    if(media[i]) {media[i].style.opacity=opacity;seekMedia(i);}
  }
  progressLine.style.transform='scaleX('+playhead+')';
  stage.style.setProperty('--warm',String(smooth((playhead-.055)/.113)*.78));
  stage.style.setProperty('--parallax',motion.matches?'0px':(-playhead*28)+'px');
  stage.style.setProperty('--peach',String(smooth((playhead-.872)/.048)));
  stage.style.setProperty('--cream',String(smooth((playhead-.93)/.067)));
  stage.style.setProperty('--tulle',motion.matches?'0':String((1-clip(Math.abs(playhead-.56)/.022))*.55));
  stage.style.setProperty('--altar',String(smooth((playhead-.083)/.035)*(1-smooth((playhead-.34)/.03))));
  stage.classList.toggle('light-ui',playhead>.965);
}
function jumpTo(i) {
  const pos=i===0?0:i===8?1:w.scenes[i].start+(ends[i]-w.scenes[i].start)*.55;
  const target=pos*(document.documentElement.scrollHeight-innerHeight);
  if (lenis) lenis.scrollTo(target,{duration:1.35,onComplete:()=>{if(i===0) playOpening();}});
  else window.scrollTo({top:target,behavior:'instant'});
}
nav.forEach((el,i)=>el.addEventListener('click',()=>jumpTo(i)));
$('.scroll-cue').addEventListener('click',()=>jumpTo(active===8?0:active+1));
const tick = time=>lenis?.raf(time*1000);
function setupMotion() {
  timeline?.scrollTrigger?.kill(); timeline?.kill();
  lenis?.destroy(); lenis=null; gsap.ticker.remove(tick);
  if (!motion.matches) {
    lenis=new Lenis({lerp:.105, smoothWheel:true, syncTouch:false, anchors:false});
    lenis.on('scroll',ScrollTrigger.update); gsap.ticker.add(tick);
  }
  const state={p:0};
  timeline=gsap.timeline({scrollTrigger:{trigger:'#track',start:'top top',end:'bottom bottom',scrub:motion.matches?true:1}})
    .to(state,{p:1,duration:1,ease:'none',onUpdate:()=>render(state.p)});
  ScrollTrigger.refresh(); render(timeline.progress());
}
function updateClock() {
  const items=$$('.clock b');
  if (!items.length) return;
  const total=Math.max(0,Math.floor((Date.parse(w.countdownTarget)-Date.now())/1000));
  const values=[Math.floor(total/86400),Math.floor(total/3600)%24,Math.floor(total/60)%60,total%60];
  items.forEach((el,i)=>{const s=pad(values[i]);if(el.textContent!==s) el.textContent=s;});
}
function downloadCalendar() {
  const clean=s=>s.replaceAll('\\','\\\\').replaceAll('\n','\\n').replaceAll(',','\\,').replaceAll(';','\\;');
  const next=new Date(Date.UTC(year,month-1,day+1)).toISOString().slice(0,10).replaceAll('-','');
  const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding Invitation//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT',
    'UID:'+w.isoDate+'-salih-ruqaiya@wedding.local','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+w.isoDate.replaceAll('-',''),
    'DTEND;VALUE=DATE:'+next,'SUMMARY:'+clean(w.shortNames+' · '+w.scenes[2].title),
    'LOCATION:'+clean([w.venue,w.address].join(', ')),
    'DESCRIPTION:'+clean([w.groom+' & '+w.bride,w.date,w.time,w.hostFamily].join('\n')),'END:VEVENT','END:VCALENDAR'];
  // RFC 5545 folds content lines at 75 octets, including the continuation space.
  const encoder=new TextEncoder();
  const folded=lines.map(line=>{
    let out='',length=0;
    for(const char of line){
      const bytes=encoder.encode(char).length;
      if(length+bytes>75){out+='\r\n ';length=1;}
      out+=char;length+=bytes;
    }
    return out;
  });
  const url=URL.createObjectURL(new Blob([folded.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=w.isoDate+'-wedding.ics';document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
let noticeTimer;
function notice(msg) {
  const el=$('.notice');el.textContent=msg;el.classList.add('show');
  clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>el.classList.remove('show'),2500);
}
async function share() {
  const url=location.href.split('#')[0];
  if (navigator.share) {
    try {await navigator.share({title:w.metadata.title,text:w.date,url});return;}
    catch(error) {if(error.name==='AbortError') return;}
  }
  try {await navigator.clipboard.writeText(url);notice(w.copy.copied);}
  catch {
    const dialog=$('.share-dialog');
    $('p',dialog).textContent=url;dialog.setAttribute('aria-label',w.copy.copyLink);
    $('button',dialog).textContent=w.copy.close;$('button',dialog).onclick=()=>dialog.close();dialog.showModal();
  }
}
let audio;
function musicState(playing) {
  $('#music').setAttribute('aria-pressed',String(playing));$('#music span').textContent=playing?w.copy.musicOn:w.copy.musicOff;
}
$('#music').addEventListener('click',async()=>{
  if (!audio) {audio=new Audio(w.music);audio.loop=true;audio.volume=.45;audio.onpause=()=>musicState(false);}
  if (!audio.paused) {audio.pause();return;}
  try {await audio.play();musicState(true);} catch {musicState(false);notice(w.copy.musicMissing);}
});
paintSatin($('#satin'));setupMotion();gsap.ticker.lagSmoothing(0);
// The opening also resolves for a guest who pauses before their first scroll.
// After that first gesture the scroll position owns every letter in both directions.
function playOpening() {
  introTween?.kill();
  if(motion.matches) return;
  const idle={v:0};
  introTween=gsap.to(idle,{v:1,duration:1.5,ease:'power1.out',onUpdate:()=>{intro=idle.v;render(playhead);}});
}
if (scrollY<2) playOpening();
addEventListener('scroll',()=>introTween?.kill(),{passive:true});
motion.addEventListener('change',()=>{introTween?.kill();setupMotion();});
addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>paintSatin($('#satin')),180);});
setInterval(()=>{if(!document.hidden && active===7) updateClock();},1000);
