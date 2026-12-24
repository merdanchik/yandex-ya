'use strict';
const $ = selector => document.querySelector(selector);
const phone = $('#phone');
const scrollView = $('.scroll');
const weeks = $('#weeks');
const morning = $('#morning');
const screens = ['home', 'memory', 'suggestions', 'weeks', 'morning', 'setup', 'ticket'];
const defaultBack = {memory:'home', suggestions:'memory', weeks:'home', morning:'weeks', ticket:'weeks', setup:'suggestions'};
const title = {home:'Яндекс Я', memory:'Память', suggestions:'Предложения', weeks:'Недели', morning:'Доброе утро', ticket:'Билет', setup:'Настрой'};
const section = name => document.getElementById(name === 'suggestions' ? 'memory' : name);
const asset = name => '../assets/' + name + '.png';

function picture(name, width, height, className = '') {
  const img = document.createElement('img');
  img.alt = '';
  img.className = className;
  img.style.width = width + 'px';
  img.style.height = height + 'px';
  img.src = asset(name);
  return img;
}

// The original 14 × 16 matrix. Zeroes stay dark throughout the cycle.
const pixels = [
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 2006, 2007, 2008, 0, 0, 0, 0, 0,
  0, 0, 0, 2018, 2019, 2020, 2021, 2022, 0, 2024, 2025, 2026, 0, 0,
  0, 0, 2032, 2033, 2034, 2035, 2036, 2037, 2038, 2039, 2040, 2041, 2042, 0,
  0, 0, 2047, 2048, 2049, 2050, 2051, 2052, 2053, 2054, 2055, 2056, 2057, 0,
  0, 0, 2062, 2063, 2064, 2065, 2066, 2067, 2068, 2069, 2070, 2071, 2072, 0,
  0, 0, 2077, 2078, 2079, 2080, 2081, 2082, 2083, 2084, 2085, 2086, 2087, 0,
  0, 0, 0, 2093, 2094, 2095, 2096, 2097, 2098, 2099, 2100, 2101, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
];
for (const id of pixels) {
  const pixel = document.createElement('i');
  if (id) {
    pixel.dataset.track = id;
    pixel.classList.toggle('on', timelines.get(id).backgroundColor[0][1] === '#FFB500');
  }
  $('#eyes').append(pixel);
}
for (let i = 0; i < 37; i++) $('.ruler').append(document.createElement('i'));
for (let i = 0; i < 8; i++) {
  const band = picture('memory-Band1', 372, 44);
  band.dataset.track = 1798 + i * 2;
  $('.bands').append(band);
}

// Orbit layers use independent Figma timing for the ring and artwork.
const orbitLayers = [
  [1897,"setup-Connections",0,0,381.9,684],
  [1906,"setup-Rim",135.85,206.15,110.2,110.2],
  [1907,"setup-Diamond",140.6,210.9,100.7,100.7],
  [1908,"setup-Rim1",249.38,271.23,86.45,86.45],
  [1909,"setup-Info",254.13,275.98,76.95,76.95],
  [1910,"setup-Rim1",291.17,370.02,86.45,86.45],
  [1911,"setup-Light",295.92,374.77,76.95,76.95],
  [1912,"setup-Rim1",249.38,471.67,86.45,86.45],
  [1913,"setup-Record",254.13,476.42,76.95,76.95],
  [1914,"setup-Rim1",147.73,514.42,86.45,86.45],
  [1915,"setup-Notes",152.48,519.17,76.95,76.95],
  [1916,"setup-Rim1",46.08,471.67,86.45,86.45],
  [1917,"setup-Alert",50.83,476.42,76.95,76.95],
  [1918,"setup-Rim1",4.28,370.02,86.45,86.45],
  [1919,"setup-Profile",9.02,374.77,76.95,76.95],
  [1920,"setup-Rim1",46.08,271.23,86.45,86.45],
  [1921,"setup-Power",50.83,275.98,76.95,76.95],
  [1922,"setup-Rim8",125.4,347.7,131.1,131.1],
  [1923,"setup-Flame",130.15,352.45,121.6,121.6],
];
for (const [id, name, x, y, w, h] of orbitLayers) {
  const img = picture(name, w, h);
  Object.assign(img.style, {left:x+'px', top:y+'px'});
  img.dataset.track = id;
  $('.orbit').append(img);
}

function buildStatus(panel) {
  const lte = panel.id === 'memory';
  const light = panel.id === 'ticket';
  const bar = document.createElement('div');
  bar.className = 'status';
  bar.innerHTML = '<span class="time">' + (lte ? '07:44' : '9:41') + '</span>' +
    '<span class="signal"></span><span class="battery"></span>';
  const heights = lte ? [4.7, 5.95, 7.2, 8.45] : [5, 7, 9, 11];
  for (const height of heights) {
    const cell = document.createElement('i');
    cell.style.height = height + 'px';
    bar.querySelector('.signal').append(cell);
  }
  if (lte) {
    bar.append(picture('memory-Group', 13.2, 13.26, 'location'));
    bar.insertAdjacentHTML('beforeend', '<span class="lte">LTE</span>');
  } else {
    const island = document.createElement('span');
    island.className = 'island';
    island.append(picture('home-Camera', 11, 11));
    bar.append(island, picture(light ? 'ticket-WiFi' : 'home-WiFi', 18, 14, 'wifi'));
    panel.insertAdjacentHTML('beforeend', '<span class="indicator"></span>');
  }
  if (lte || light) {
    const back = document.createElement('button');
    back.className = 'return';
    back.dataset.go = light ? 'back' : 'home';
    back.setAttribute('aria-label', light ? 'Назад к Неделям' : 'На главную');
    bar.append(back);
  }
  panel.append(bar);
}
document.querySelectorAll('.screen:not(.edition)').forEach(buildStatus);

for (const dock of document.querySelectorAll('.dock')) {
  const action = dock.dataset.center;
  const [icon, wave, caret, name] = {
    back: ['ticket-Assistant', 'memory-Wave1', 'ticket-Expand', 'Вернуться в Недели'],
    memory: ['memory-Assistant2', 'memory-Wave1', 'memory-Expand', 'К началу'],
    suggestions: ['memory-Assistant1', 'memory-Wave', 'memory-Expand', 'Предложения']
  }[action];
  const button = document.createElement('button');
  button.setAttribute('aria-label', name);
  button.dataset.go = action;
  button.append(picture(caret, 26, 16));
  const speaker = document.createElement('div');
  speaker.className = 'speaker';
  const iconBox = document.createElement('span');
  iconBox.append(picture(wave, 18, 16));
  speaker.append(iconBox);
  dock.append(picture(icon, 70, 70), button, speaker);
}

// Miniatures use the actual text and photos from the morning view.
const fullNotes = [...morning.querySelectorAll('.note')];
const miniatures = $('.miniatures');
for (const note of fullNotes) {
  const preview = document.createElement('span');
  preview.className = note.className;
  for (const child of note.children) preview.append(child.cloneNode(true));
  miniatures.append(preview);
}
const entries = [...weeks.querySelectorAll('.entry[aria-expanded]')];
const openEntry = () => entries.find(b => b.getAttribute('aria-expanded') === 'true');
let visibilityTimer;
function reveal(button) {
  clearTimeout(visibilityTimer);
  const target = button === openEntry() ? null : button;
  for (const entry of entries) entry.setAttribute('aria-expanded', String(entry === target));
  if (!target) return;
  // Wait for the vertical layout to settle before ensuring the last card is visible.
  visibilityTimer = setTimeout(() => {
    if (current !== 'weeks' || openEntry() !== target) return;
    const rect = target.getBoundingClientRect();
    const area = weeks.getBoundingClientRect();
    const scale = area.height / weeks.clientHeight;
    const distance = rect.top < area.top ? rect.top - area.top - 10 : Math.max(0, rect.bottom - area.bottom + 14);
    if (distance) weeks.scrollBy({top: distance/scale, behavior:lessMotion.matches ? 'instant' : 'smooth'});
  }, lessMotion.matches ? 0 : 450);
}
for (const entry of entries) entry.addEventListener('click', () => reveal(entry));

let current;
let running = [];
let scrolling = 0;
let transitions = [];
const isMemory = name => ['memory', 'suggestions'].includes(name);
const parseRoute = () => screens.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';

function layout() {
  const width = document.documentElement.clientWidth;
  const style = getComputedStyle($('#stage'));
  const height = $('#stage').clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
  const handset = width <= 540 && height > width;
  const compact = handset && (matchMedia('(pointer:coarse)').matches || height / width < 1.98);
  const cut = compact ? 54 : 0;
  const zoom = handset ? Math.min(width / 402, height / (738 - cut)) :
    Math.min(1, (width - 20) / 402, (height - 28) / 874);
  const h = handset ? height / zoom + cut : 874;
  phone.classList.toggle('compact', compact);
  const dimensions = {'--zoom':zoom, '--cut':cut+'px', '--h':h+'px',
    '--radius':handset ? '0px' : '58px', '--eyes':Math.min(1, (h - 440) / 433),
    '--field':Math.min(1, (h - 464) / 410)};
  for (const [key, val] of Object.entries(dimensions)) phone.style.setProperty(key, val);
  const pageHeight = Math.max(696, (h-cut)*430/402);
  const day = $('.day');
  day.style.setProperty('--day-height',pageHeight+'px');
  day.style.setProperty('--note-scale',Math.min(1, pageHeight*.635/556));
  day.classList.toggle('compact-day', pageHeight < 900);
  if (current === 'suggestions' && !scrolling) scrollView.scrollTop = $('.space').offsetHeight;
}
layout();
window.addEventListener('resize', layout);

function play(panel, from) {
  running.forEach(animation => animation.cancel());
  running = [];
  if (panel.id === 'home') {
    // Leave navigation available even during the listening animation.
    running = [...motion($('.eye-area'), 5400), ...motion($('.home-dock'), 5400)];
  } else if (panel.id === 'weeks') {
    if (from !== 'ticket' && from !== 'morning') {
      reveal(null);
      weeks.scrollTop = 0;
    }
  } else if (panel.id === 'morning') {
    morning.scrollTop = 0;
  } else if (panel.id === 'setup') {
    running = motion($('.orbit'), 3800, {loop:false, limit:74.211});
  } else {
    running = motion(panel, 3200);
  }
}
$('.orbit').addEventListener('click', () => play($('#setup')));

function cancelScroll() {
  if (scrolling) cancelAnimationFrame(scrolling);
  scrolling = 0;
  scrollView.style.scrollSnapType = '';
}
function scrollToPart(name, animate) {
  cancelScroll();
  const top = name === 'memory' ? 0 : $('.space').offsetHeight;
  const start = scrollView.scrollTop;
  if (!animate || lessMotion.matches || Math.abs(top - start) < 1) {
    scrollView.scrollTop = top;
    return;
  }
  const time = performance.now();
  scrollView.style.scrollSnapType = 'none';
  function move(now) {
    const t = Math.min(1, (now - time) / 530);
    scrollView.scrollTop = start + (top - start) * (1 - Math.cos(Math.PI*t)) / 2;
    if (t < 1) scrolling = requestAnimationFrame(move);
    else cancelScroll();
  }
  scrolling = requestAnimationFrame(move);
}
for (const type of ['touchstart','wheel','pointerdown']) scrollView.addEventListener(type, cancelScroll, {passive:true});

function setTitle(name) {
  current = name;
  phone.classList.toggle('on-paper', name === 'weeks' || name === 'morning');
  document.title = name === 'home' ? title.home : title[name] + ' · Яндекс Я';
  $('[role=status]').textContent = title[name];
  document.querySelector('meta[name=theme-color]').content = ({weeks:'#121116', morning:'#e6e1e6', ticket:'#dcdcdc'})[name] || '#000000';
}
function switchScreen(to, back = false, restore = 0) {
  const from = current;
  const previous = from && section(from);
  const next = section(to);
  transitions.forEach(animation => animation.cancel());
  transitions = [];
  for (const screen of document.querySelectorAll('.screen')) {
    screen.hidden = screen !== next && screen !== previous;
    screen.inert = screen !== next;
    screen.style.zIndex = '';
  }
  setTitle(to);
  if (previous === next) {
    if (isMemory(to)) scrollToPart(to, true);
    return;
  }
  cancelScroll();
  if (isMemory(to)) {
    if (to === 'suggestions' && restore) scrollView.scrollTop = Math.max(restore, $('.space').offsetHeight);
    else scrollToPart(to, false);
  }
  play(next, from);
  if (!previous) return;
  if (lessMotion.matches || !next.animate) {
    previous.hidden = true;
    return;
  }
  const moving = back ? previous : next;
  moving.style.zIndex = '2';
  const timing = {duration: (to === 'home' ? 310 : (to === 'weeks' && from === 'home' ? 360 : 380)),
    easing:'ease-in-out', direction:back ? 'reverse' : 'normal'};
  function animate(el, frames) {transitions.push(el.animate(frames, timing))}
  if (moving.id === 'morning') {
    timing.duration = 480;
    timing.easing = 'cubic-bezier(.22,.74,.18,1)';
    animate(moving, [{opacity:0}, {opacity:1,offset:.46}, {opacity:1}]);
    const scale = phone.getBoundingClientRect().width / 430;
    const compactScale = $('.day').classList.contains('compact-day') ?
      Number($('.day').style.getPropertyValue('--note-scale')) : 1;
    fullNotes.forEach((card,i) => {
      const mini = miniatures.children[i];
      const start = mini.getBoundingClientRect();
      const end = card.getBoundingClientRect();
      const dx = (start.left+start.width/2-end.left-end.width/2)/(scale*compactScale);
      const dy = (start.top+start.height/2-end.top-end.height/2)/(scale*compactScale);
      const ratio = start.width/end.width;
      const origin = getComputedStyle(card).transform;
      const finish = new DOMMatrix(origin);
      const startPose = new DOMMatrix().translate(dx,dy).translate(92.5,card.offsetHeight/2)
          .scale(ratio).translate(-92.5,-card.offsetHeight/2).multiply(finish);
      animate(card,[{transform:startPose.toString()}, {transform:origin}]);
    });
  } else if (moving.id === 'ticket') {
    animate(moving, [{transform:'translateX(100%)'}, {transform:'translateX(0)'}]);
    animate(back ? next : previous, [{transform:'translateX(0)'}, {transform:'translateX(-100%)'}]);
  } else if (['weeks', 'setup'].includes(moving.id)) {
    animate(moving, [{transform:'translateY(100%)'}, {transform:'translateY(0)'}]);
  } else {
    animate(moving, [{opacity:0}, {opacity:1}]);
  }
  transitions[0].onfinish = () => {
    if (current === to) previous.hidden = true;
    moving.style.zIndex = '';
  };
}

// A saved history entry lets browser Back and the on-screen arrows agree.
history.scrollRestoration = 'manual';
let depth = 0;
const address = name => location.pathname + location.search + (name === 'home' ? '' : '#' + name);
function saveRoute(name, parent, replace) {
  if (!replace) depth++;
  const state = {depth, parent, name, y:0};
  history[replace ? 'replaceState' : 'pushState'](state, '', address(name));
}
function visit(name, fromScroll = false) {
  if (name === current || !screens.includes(name)) return;
  const prev = current;
  if (isMemory(prev) && !fromScroll) history.replaceState({...history.state, y:scrollView.scrollTop}, '');
  saveRoute(name, prev, false);
  if (fromScroll) setTitle(name);
  else switchScreen(name);
}
function returnToParent() {
  if (history.state?.parent && depth > 0) {
    history.back();
  } else if (defaultBack[current]) {
    const next = defaultBack[current];
    saveRoute(next, null, true);
    switchScreen(next, true);
  }
}
function go(name) {
  if (name === 'back' || name === history.state?.parent) return returnToParent();
  if (isMemory(current) && name === defaultBack[current]) {
    saveRoute(name, null, true);
    switchScreen(name, true);
    return;
  }
  visit(name);
}
window.addEventListener('popstate', event => {
  const route = parseRoute();
  const priorDepth = depth;
  depth = event.state?.depth || 0;
  switchScreen(route, depth < priorDepth, event.state?.y);
});
phone.addEventListener('click', event => {
  const control = event.target.closest('[data-go]');
  if (control) go(control.dataset.go);
});
document.addEventListener('keydown', event => {
  if (event.altKey || event.metaKey || event.ctrlKey) return;
  if (event.key === 'Escape') {
    if (current === 'weeks' && openEntry()) reveal(null);
    else go('back');
  } else if (event.key === 'ArrowDown' && current === 'memory') {
    event.preventDefault();
    go('suggestions');
  } else if (event.key === 'ArrowUp' && current === 'suggestions') {
    event.preventDefault();
    go('memory');
  }
});
let settle;
scrollView.addEventListener('scroll', () => {
  clearTimeout(settle);
  if (scrolling || !isMemory(current)) return;
  settle = setTimeout(() => {
    if (scrolling || !isMemory(current)) return;
    const top = scrollView.scrollTop;
    if (current === 'memory' && top >= $('.space').offsetHeight - 3) visit('suggestions', true);
    else if (current === 'suggestions' && top <= 2) go('memory');
  }, 140);
}, {passive:true});

// Allow a downward swipe on sheets and a right swipe on the boarding pass.
let start, atTop;
phone.addEventListener('touchstart', event => {
  atTop = section(current).scrollTop <= 0;
  start = event.touches.length === 1 ? event.touches[0] : null;
}, {passive:true});
phone.addEventListener('touchend', event => {
  if (!start || event.touches.length) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  if (atTop && ['weeks','setup','morning'].includes(current) && dy > 75 && dy > Math.abs(dx) * 1.5) go('back');
  else if (['ticket','morning'].includes(current) && dx > 75 && dx > Math.abs(dy) * 1.5 && start.clientX > 25) go('back');
  start = null;
}, {passive:true});

const initial = parseRoute();
if (history.state?.name === initial) depth = history.state.depth;
else saveRoute(initial, null, true);
switchScreen(initial, false, history.state?.y);
