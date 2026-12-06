const seq = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
const svg = (view, body, cls = '') => '<svg aria-hidden="true" focusable="false" class="' + cls + '" viewBox="' + view + '">' + body + '</svg>';

// These local textures are pre-rendered from the invitation's vector engravings.
import edge from './textures/edge.webp';
import print from './textures/print.webp';
import etch from './textures/etch.webp';
import basket from './textures/basket.webp';
import sprig from './textures/sprig.webp';

const bouquets = { edge, print, etch, basket };
export const bouquet = (cls, palette = 'print') =>
  '<img alt="" width="260" height="270" decoding="async" class="' + cls + '" src="' + bouquets[palette] + '">';
export const stem = cls =>
  '<img alt="" width="170" height="180" decoding="async" class="' + cls + '" src="' + sprig + '">';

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
export function wishesFlourish() {
  const curl = '<path d="M81 29C70 26 63 19 66 12C69 5 79 11 74 16Q71 18 70 14M67 24C54 31 43 23 46 17C49 11 56 17 51 20M46 25C34 28 24 25 27 20Q30 16 32 21M4 27H41M79 23Q81 12 74 7Q82 8 84 19"/>';
  return svg('0 0 170 39', '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6">'+curl+'<g transform="translate(170 0) scale(-1 1)">'+curl+'</g></g><path fill="currentColor" d="M85 1Q78 8 85 15Q92 8 85 1ZM85 20Q84 28 78 29Q84 31 85 37Q86 31 92 29Q86 28 85 20Z"/>', 'wishes-flourish');
}
export function icon(name) {
  const paths = {
    scroll:'<path d="M12 3v17m-5-5 5 5 5-5"/>'
  };
  return svg('0 0 24 24','<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</g>','icon');
}
export function seal(text) {
  return '<div class="seal-ribbon" aria-hidden="true"></div><div class="seal" aria-hidden="true"><span>'+text+'</span></div>';
}
