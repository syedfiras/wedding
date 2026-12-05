// All illustrations are original paths. The shared symbols keep the nine
// compositions light, even when two are visible during a dissolve.
const seq = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
const use = (id, transform) => '<use href="#' + id + '" transform="' + transform + '"/>';
const svg = (view, body, cls = '') => '<svg aria-hidden="true" focusable="false" class="' + cls + '" viewBox="' + view + '">' + body + '</svg>';

function rose() {
  // Concentric whorls with individually curled lips and fine engraving.
  return [0,1,2,3,4].map(r => {
    const petals = [7,7,6,5,4][r], size = [.99,.79,.56,.35,.18][r];
    return seq(petals, i => {
      const rot = i * 360 / petals + r * 32 + 5 * Math.sin(i * 6.4 + r);
      return '<g transform="rotate(' + rot + ') scale(' + size + ')">' +
        '<path d="M-3 1C-16-2-32-12-35-24C-39-32-29-38-24-40C-21-47-8-51 2-49C11-51 18-46 21-40C22-35 13-27 11-19C7-8 5-2-3 1Z" fill="var(--petal)" stroke="currentColor" stroke-width=".92"/>' +
        '<path d="M-35-25C-28-27-23-32-20-36Q-14-44-4-44C4-42 13-48 18-42M-31-20Q-24-23-16-34M9-39Q13-37 17-40" fill="none" stroke="currentColor" stroke-width=".8"/>' +
        seq(12, j => '<path d="M' + (-31+j*3.9) + ' ' + (-24-13*Math.sin(j*.24)) + 'Q' + (-24+j*2.8) + ' -21 ' + (-7+j*.9) + ' ' + (-4-j%4) + '" fill="none" opacity=".52" stroke="currentColor" stroke-width=".48"/>')+'</g>';
    });
  }).join('');
}
function foliage() {
  return '<path d="M0 0Q-12-6-15-17L-17-21L-16-23L-20-30L-18-31L-20-39Q-8-35-4-27L-2-27L0-20L1-20Q5-10 0 0Z" fill="var(--leaf)" stroke="currentColor" stroke-width=".85"/>' +
    '<path d="M0 1Q-9-18-19-37" stroke="currentColor" fill="none" stroke-width=".85"/>' +
    seq(8, i => '<path d="M' + (-i*1.9) + ' ' + (-i*4.2-1) + 'q-5-1-9-6m9 6q2-6 1-10" fill="none" stroke="currentColor" opacity=".74" stroke-width=".55"/>');
}
function sprig() {
  return '<path d="M0 0C-2-48 24-89 13-147M0-13Q-17-55-46-69M6-56Q30-68 42-94M15-92Q-3-105-10-124" stroke="currentColor" stroke-width="1.8" fill="none"/>' +
    [[0,-13,-34,1],[1,-22,63,.88],[4,-39,-17,.86],[6,-52,65,.9],[12,-76,-16,.85],[15,-90,52,.75],[17,-110,-7,.67],[16,-125,42,.58],[-14,-42,-36,.65],[-26,-53,-32,.68],[25,-70,71,.72],[33,-82,68,.6],[3,-104,-20,.55]].map(([x,y,a,s])=>use('leaf','translate('+x+' '+y+') rotate('+a+') scale('+s+')')).join('');
}
export function symbols() {
  return svg('0 0 1 1','<defs><g id="rose">'+rose()+'</g><g id="leaf">'+foliage()+'</g><g id="sprig">'+sprig()+'</g><g id="bouquet">'+
    use('sprig','translate(132 256) rotate(-23) scale(1.15)')+
    use('sprig','translate(132 250) rotate(17) scale(1.4)')+
    use('sprig','translate(120 218) rotate(-62) scale(.96)')+
    use('sprig','translate(130 235) rotate(66) scale(.95)')+
    use('sprig','translate(115 184) rotate(-5) scale(.83)')+
    use('sprig','translate(132 178) rotate(53) scale(.76)')+
    use('rose','translate(94 141) rotate(-24) scale(.72)')+
    use('rose','translate(163 182) rotate(20) scale(.64  .58)')+
    use('rose','translate(102 205) rotate(38) scale(.94 .88)')+
    '</g></defs>','symbol-bank');
}
export const bouquet = cls => svg('0 0 260 270','<use href="#bouquet"/>', cls);
export const stem = cls => svg('-85 -168 170 180','<use href="#sprig"/>', cls);
export const bloom = cls => svg('-55 -55 110 110','<use href="#rose"/>',cls);
export function ornament(cls='') {
  const half = '<path d="M83 21Q58 19 29 21Q19 22 7 19M65 20Q53 18 46 10Q58 10 63 18M52 20Q43 25 35 25Q40 20 48 20M43 20Q34 18 30 13Q39 14 42 19M31 21Q21 25 15 23M72 20Q67 13 60 12" fill="none" stroke="currentColor" stroke-width="1.2"/>';
  return svg('0 0 176 40',half+'<g transform="translate(176 0) scale(-1 1)">'+half+'</g><path d="M88 13Q88 19 94 21Q88 22 88 29Q87 23 82 21Q87 19 88 13Z" fill="currentColor"/>', 'ornament '+cls);
}
export const diamond = '<span class="diamond" aria-hidden="true">✦</span>';
export function plaqueArt(id) {
  const shape='M160 9C173 9 178 20 191 15Q203 8 213 21C222 33 236 20 247 33Q251 44 268 43C282 42 280 56 294 60Q307 64 303 78Q303 88 313 99Q303 111 303 122Q307 136 292 141C280 144 282 157 267 157Q252 157 247 167C236 180 223 168 213 179Q203 191 191 186C178 180 172 191 160 191C148 191 142 180 129 186Q117 191 107 179C97 168 84 180 73 167Q68 157 53 157C38 157 40 144 28 141Q13 136 17 122Q17 111 7 99Q17 88 17 78Q13 64 26 60C40 56 38 42 52 43Q69 44 73 33C84 20 98 33 107 21Q117 8 129 15C142 20 147 9 160 9Z';
  return '<svg class="plaque-art" aria-hidden="true" viewBox="0 0 320 200" preserveAspectRatio="none"><defs><linearGradient id="'+id+'" x2=".85" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#a27e4b"/><stop offset=".24" stop-color="#e3c693"/><stop offset=".53" stop-color="#f0dbae"/><stop offset=".84" stop-color="#c7a36d"/><stop offset="1" stop-color="#dfc293"/></linearGradient></defs><path d="'+shape+'" fill="url(#'+id+')" stroke="#9d7949" stroke-width="4"/><path d="'+shape+'" fill="none" stroke="#eedbb3" stroke-width="2"/><path class="plaque-trace" transform="translate(8 5) scale(.95)" pathLength="1" d="'+shape+'" fill="none" stroke="#987744" stroke-width="1.3"/></svg>';
}
export function filigree() {
  const corner='<g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M2 57Q2 36 15 29Q27 22 20 16Q15 11 12 18Q11 24 16 22M3 38Q7 24 20 12Q27 5 42 3M24 12Q37 15 41 7Q43 2 38 3Q34 5 37 7M6 27Q12 24 9 15Q3 18 6 27ZM19 10Q20 3 30 3Q24 9 19 10Z"/></g>';
  return '<div class="filigree">'+seq(4,i=>svg('0 0 54 60',corner,'filigree-'+i))+'</div>';
}
export function icon(name) {
  const paths = {
    sound:'<path d="M3 11v2m4-6v10m5-13v16m5-13v10m4-6v2"/>',
    scroll:'<path d="M12 3v17m-5-5 5 5 5-5"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18"/>',
    share:'<path d="M12 15V3m-5 5 5-5 5 5M5 12v8h14v-8"/>',
    replay:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>'
  };
  return svg('0 0 24 24','<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</g>','icon');
}
export function seal(text) {
  return '<div class="seal-ribbon" aria-hidden="true"></div><div class="seal" aria-hidden="true"><span>'+text+'</span></div>';
}

// Render an irregular woven surface once per viewport size. Swept highlight
// and shadow pairs follow the curved ridges of folded satin.
export function paintSatin(canvas) {
  const ratio = innerWidth / innerHeight;
  const w = canvas.width = Math.min(1500, innerWidth), h = canvas.height = Math.round(w/ratio);
  const ctx = canvas.getContext('2d'), pixels = ctx.createImageData(w,h);
  const folds = [[-.55,.12,.95],[-.29,.052,.65],[-.17,.09,.5],[.07,.081,.98],[.31,.043,.36],[.56,.14,.34],[1.08,.10,.71],[1.29,.052,.65],[1.57,.12,1.05],[1.83,.093,.75]];
  const curve = new Float32Array(w);
  for(let x=0;x<w;x++) {
    const u=x/w;
    curve[x]=1.24*u+.22*Math.sin(u*5.8+.38)+.069*Math.cos(u*10);
  }
  // Cache the cross-section so every pixel requires only one texture lookup.
  const lut = Float32Array.from({length:5000},(_,i)=>{
    const t=i/1600-1;
    return folds.reduce((sum,[pos,width,power])=>{
      const d=(t-pos)/width;
      return sum+power*(36*Math.exp(-d*d*2)-19*Math.exp(-((d-.99)**2)*1.2)+9*Math.exp(-((d+.92)**2)*.7));
    },0);
  });
  let seed=82;
  for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
    const u=x/w,v=y/h, pos=(y*w+x)*4;
    const field=curve[x]+v*(.71+u*.35)-.48+.075*v*v;
    const light=lut[Math.max(0,Math.min(4999,Math.round((field+1)*1600)))];
    const halo=10*(1-Math.min(1,(u-.46)**2*2+(v-.43)**2*1.8));
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const grain=(seed/4294967296-.5)*4;
    pixels.data[pos]=39+light*.94+halo+grain+u*7;
    pixels.data[pos+1]=33+light*.82+halo*.8+grain-u*6;
    pixels.data[pos+2]=37+light*.9+halo*.9+grain-u*3;
    pixels.data[pos+3]=255;
  }
  ctx.putImageData(pixels,0,0);
}
