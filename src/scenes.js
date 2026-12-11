import { wedding as w } from './config.js';
import { bouquet, ornament, diamond, seal, stem, plaqueArt, filigree, wishesFlourish } from './art.js';

export const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const corners = () => bouquet('print nw') + bouquet('print se');
const letters = line => [...line].map(c=>'<span class="letter">'+(c===' '?' ':esc(c))+'</span>').join('');
const hairline = '<div class="hairline" aria-hidden="true"><i></i>'+diamond+'<i></i></div>';
const [year, month, day] = w.isoDate.split('-').map(Number);
const names = w.firstNames.map(esc);
function opening() {
  return '<div class="stationery"><div class="letter-card"><div class="deckle"></div><div class="card-border"></div>'+
    bouquet('print letter-flower-left','etch')+bouquet('print letter-flower-right','etch')+
    '<div class="letter-content">'+ornament()+'<h1 aria-label="'+esc(w.scenes[0].title)+'"><span aria-hidden="true">'+letters(w.copy.opening[0])+'</span> <em aria-hidden="true">'+letters(w.copy.opening[1])+'</em></h1>'+
    '<div class="label-shadow"><div class="torn-label">'+esc(w.copy.label)+'</div></div>'+hairline+'</div>'+
    seal(esc(w.monogram))+'</div></div>';
}
function calendar() {
  const offset = new Date(Date.UTC(year,month-1,1)).getUTCDay();
  const count = new Date(Date.UTC(year,month,0)).getUTCDate();
  return '<article class="paper calendar-card">'+ornament()+'<h2>'+esc(w.month)+' <em>'+year+'</em></h2><div class="calendar-grid">'+
    w.copy.weekdays.map(s=>'<b>'+s+'</b>').join('')+'<i></i>'.repeat(offset)+
    Array.from({length:count},(_,i)=>i+1===day?'<span class="selected">'+day+'<svg aria-hidden="true" viewBox="0 0 48 40"><path pathLength="1" d="M39 11C31-1 9 3 4 17S10 37 25 35S48 18 38 9Q32 4 23 4"/></svg><i>♥</i></span>':'<span>'+(i+1)+'</span>').join('')+'</div></article>';
}
function invitation() {
  return '<div class="invitation-suite"><article class="paper invite-card">'+corners()+ornament()+
    '<div class="invite-names"><div class="invite-person"><h2>'+esc(w.groom)+'</h2><span class="invite-guardian">'+esc(w.groomGuardian)+'</span></div><em>&amp;</em><div class="invite-person"><h2>'+esc(w.bride)+'</h2><span class="invite-guardian">'+esc(w.brideGuardian)+'</span></div></div>'+
    hairline+'<p class="invite-date">'+esc(w.date)+'</p><p class="micro">'+esc(w.weekday)+' · '+esc(w.time)+'</p>'+
    '<p lang="ur" dir="rtl" class="urdu">'+esc(w.venueUrdu)+'</p><p class="venue">'+esc(w.venue)+'</p></article></div>';
}
const heartDivider = '<div class="wishes-divider" aria-hidden="true">♥</div>';
function framedCard(className, content) {
  return '<article class="paper framed-card '+className+'">'+filigree()+wishesFlourish()+
    content+wishesFlourish()+'</article>';
}
function wishes() {
  const { lead, heading, dedication } = w.copy.wishes;
  return framedCard('wishes-card', '<p class="wishes-lead">'+esc(lead)+'</p><h2>'+esc(heading)+'</h2>'+
    heartDivider+'<p class="wishes-dedication">'+dedication.map(esc).join('<br>')+'</p>');
}
function thankYou() {
  const { arabic, heading, message } = w.copy.thankYou;
  return framedCard('thank-you-card',
    '<p lang="ar" dir="rtl">'+esc(arabic)+'</p>'+heartDivider+'<h2>'+esc(heading)+'</h2>'+
    '<p class="thank-you-message">'+message.map(esc).join('<br>')+'</p>'+
    '<span class="thank-you-heart" aria-hidden="true">♥</span>'+
    '<p class="thank-you-signature">'+esc(w.shortNames)+'</p>');
}
// Built only when the playhead approaches a scene.
export const scenes = [
  opening,
  () => {
    const words=w.dua.split(' '), breaks=[words.slice(0,3),words.slice(3,5),words.slice(5)];
    return '<article class="paper blessing">'+corners()+filigree()+ornament()+'<h2 dir="rtl" lang="ar" class="dua">'+breaks.map(words=>'<span>'+esc(words.join(' '))+'</span>').join(' ')+'</h2>'+hairline+'</article>';
  },
  () => '<article class="paper arch ceremony">'+corners()+'<div class="gold-heart">♡</div><h2>'+esc(w.copy.ceremony[0])+'<em>'+esc(w.copy.ceremony[1])+'</em></h2>'+ornament()+'</article><div class="foreground-petals" aria-hidden="true"><i></i><i></i><i></i></div>',
  () => '<div class="oval-set"><div class="basket"><i></i>'+bouquet('basket-flowers left','basket')+bouquet('basket-flowers right','basket')+'</div><article class="oval paper">'+ornament()+'<h2>'+esc(w.copy.save[0])+'<em>'+esc(w.copy.save[1])+'</em>'+esc(w.copy.save[2])+'</h2><div class="hearts">♡ ♥ ♡</div></article></div>',
  () => '<article class="paper date-card">'+corners()+ornament()+'<h2>'+esc(w.month)+'</h2><b class="day-number">'+day+'</b><span class="year-number">'+year+'</span>'+hairline+'<em>'+esc(w.shortNames)+'</em></article>',
  calendar,
  () => '<div class="monogram-set"><div class="side-plaque">'+names[0]+'</div><article class="plaque">'+plaqueArt('monogram-gold')+ornament()+'<h2>'+esc(w.monogram)+'</h2>'+ornament()+'</article><div class="side-plaque">'+names[1]+'</div></div>',
  invitation,
  wishes,
  thankYou,
  () => '<article class="plaque closing-plaque">'+plaqueArt('closing-gold')+ornament()+'<h2 dir="rtl" lang="ar">'+esc(w.closing)+'</h2>'+ornament()+'</article>'
];

// Small still-life details occupy the edge of the stage, leaving type legible.
export function surroundings() {
  const petals = [[13,23,-45,17],[31,17,47,11],[79,76,-20,18],[19,63,90,10],[82,33,-35,11],[61,82,-71,13],[8,71,98,14],[76,17,60,8],[33,85,-25,8],[90,62,-30,9],[23,77,60,12]];
  const pearls = [[15,19,7],[16.1,20,5],[84,80,10],[85,81.4,7],[83.7,82.1,4],[25,72,6],[76,25,5]];
  return '<div class="floral-layer">'+bouquet('edge-flower lower','edge')+bouquet('edge-flower upper','edge')+
    stem('edge-sprig')+'</div><div class="loose-petals">'+petals.map(([x,y,a,s],i)=>'<i style="--x:'+x+'%;--y:'+y+'%;--a:'+a+'deg;--s:'+s+'px;--delay:-'+i*2.37+'s"></i>').join('')+'</div>'+
    '<div class="pearls">'+pearls.map(([x,y,s])=>'<i style="left:'+x+'%;top:'+y+'%;width:'+s+'px"></i>').join('')+'</div>';
}
export function candles() {
  return '<div class="altar" aria-hidden="true"><div class="mirror"></div>'+[0,1].map(i=>'<div class="candelabra c'+i+'">'+[0,1,2].map(n=>'<i class="candle candle-'+n+'"><b></b></i>').join('')+'<i class="foot"></i></div>').join('')+'<i class="smoke"></i></div>';
}
