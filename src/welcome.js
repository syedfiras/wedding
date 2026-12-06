import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import { wedding } from './config.js';
import './welcome.css';

const welcome = document.querySelector('#welcome');
const track = document.querySelector('#track');
const distance = document.querySelector('#opening-distance');
const lid = welcome.querySelector('.envelope-lid');
const shell = welcome.querySelector('.envelope-shell');
const seal = welcome.querySelector('.wax-stamp');
const cue = welcome.querySelector('.open-cue');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let travel = distance.offsetHeight;
let frame = 0;
let position = 0;
let previousTime = 0;
let loading = false;
let scene;
const lining = shell.querySelector('.envelope-lining');
const front = shell.querySelector('.sleeve-front');
const hingeCarrier = shell.querySelector('.sleeve-hinge');
let card;
let geometry;
let controls;

function phase(progress, start, end) {
  const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

async function prepareStory() {
  loading = true;
  try {
    const story = await import('./main.js');
    story.startStory();
    scene = track.querySelector('.stage-scenes');
    scene.before(shell);
    card = scene.querySelector('.stationery');
    measureCard();
    new ResizeObserver(() => { measureCard(); schedule(); }).observe(card);
    controls = track.querySelectorAll('header, footer, .rail, .progress, .perimeter');
    welcome.querySelector('#opening-status').textContent = '';
    schedule();
  } catch {
    welcome.querySelector('#opening-status').textContent = wedding.copy.openError;
  } finally {
    loading = false;
  }
}

function measureCard() {
  if (!card) return;
  const height = welcome.hidden ? track.querySelector('#stage').clientHeight : welcome.clientHeight;
  const width = document.documentElement.clientWidth;
  const pocketTop = height * .53;
  const pocketHeight = height * .44;
  const fit = Math.min(.92, width * .74 / card.offsetWidth, pocketHeight * .84 / card.offsetHeight);
  // Include the letter's seal and ribbon below the sheet when clearing the lip.
  const heldScale = Math.min(fit, height * .62 / card.offsetHeight);
  geometry = { height, fit: heldScale, pocketTop, pocketHeight,
    clearCenter: pocketTop - card.offsetHeight * heldScale * .66 - height * .018 };
}

function paint(p) {
  const still = reduced.matches;
  const frameEnvelope = phase(p, .05, .36);
  const unfold = phase(p, .12, .43);
  const pull = phase(p, .42, .78);
  const depart = phase(p, .81, 1);
  const settle = phase(p, .80, 1);
  const fade = phase(p, .60, .98);

  seal.style.transform = still ? 'translate(-50%, -50%)' :
    'translate(-50%, -50%) translateZ(' + phase(p, 0, .14) * 7 + 'px)';
  lid.style.transform = still ? 'none' : 'rotateX(' + unfold * 170 + 'deg)';
  hingeCarrier.style.zIndex = unfold * 170 >= 90 ? '0' : '4';
  cue.style.opacity = 1 - phase(p, 0, .13);
  if (!scene) return;

  const { height, fit, pocketTop, pocketHeight, clearCenter } = geometry;
  const top = frameEnvelope * pocketTop;
  const sleeveHeight = height + frameEnvelope * (pocketHeight - height);
  const sleeveTransform = still ? 'none' : 'translateY(' + (top + depart * height * .83) +
    'px) scale(' + (1 - .14 * frameEnvelope) + ',' + sleeveHeight / height + ')';
  for (const panel of [lining, hingeCarrier, front]) {
    panel.style.transform = sleeveTransform;
    panel.style.opacity = still ? 1 - fade : 1;
  }

  const seatedCenter = top + sleeveHeight * .50;
  const extractedCenter = seatedCenter + (clearCenter - seatedCenter) * pull;
  const center = extractedCenter + (height / 2 - extractedCenter) * settle;
  const scale = 1 + (fit - 1) * frameEnvelope * (1 - settle);
  scene.style.transform = still || p === 1 ? 'none' :
    'translate3d(0,' + (center - height / 2) + 'px,0) scale(' + scale + ')';
  // Keep the card square to the opening until its bottom edge has cleared.
  card.style.rotate = still || p === 1 ? '' : (4.2 * (1 - settle)) + 'deg';
  welcome.hidden = shell.hidden = p === 1;
  for (const el of controls) el.style.opacity = phase(p, .87, 1);
  track.inert = p < .98;
}

function advance(now) {
  const target = Math.max(0, Math.min(1, scrollY / travel));
  // Hold the shell around its letter until the real first scene is ready.
  const goal = scene ? target : Math.min(.085, target);
  const dt = previousTime ? Math.min(64, now - previousTime) : 16;
  previousTime = now;
  position += (goal - position) * (reduced.matches ? 1 : 1 - Math.exp(-dt / 68));
  if (Math.abs(goal - position) < .0003) position = goal;
  paint(position);
  frame = position === goal ? 0 : requestAnimationFrame(advance);
  if (!frame) previousTime = 0;
}

function schedule() {
  if (scrollY > 0 && !scene && !loading) prepareStory();
  if (!frame && !(position === 1 && scrollY >= travel && !reduced.matches)) frame = requestAnimationFrame(advance);
}

new ResizeObserver(() => { travel = Math.max(1, distance.offsetHeight); measureCard(); schedule(); }).observe(distance);
addEventListener('scroll', schedule, { passive: true });
addEventListener('pageshow', schedule);
addEventListener('online', schedule);
reduced.addEventListener('change', schedule);
schedule();
