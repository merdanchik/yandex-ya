'use strict';
const $ = selector => document.querySelector(selector);
const phone = $('#phone');
const scrollView = $('.scroll');
const weeks = $('#weeks');
const morning = $('#morning');
const screens = ['home','subscriptions', 'memory', 'suggestions', 'weeks', 'morning', 'setup', 'ticket'];
const defaultBack = {subscriptions:'home',memory:'home', suggestions:'memory', weeks:'home', morning:'weeks', ticket:'weeks', setup:'suggestions'};
const title = {subscriptions:'Настрой',home:'Яндекс Я', memory:'Память', suggestions:'Предложения', weeks:'Недели', morning:'Доброе утро', ticket:'Билет', setup:'Настрой'};
const section = name => document.getElementById(isMemory(name) ? 'memory' : stories.has(name) ? 'morning' : name);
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

// The desktop phone has one system bar, independent of screen animations.
const statusBar = $('#phone > .status');
const statusBack = $('.status .return');
for (const panel of [$('#home'), $('#ticket'), $('#setup')]) {
  panel.insertAdjacentHTML('beforeend', '<span class="indicator"></span>');
}

function syncStatus(name) {
  const panel = section(name).id;
  statusBar.dataset.panel = panel;
  statusBack.hidden = panel !== 'memory' && panel !== 'ticket';
  statusBack.dataset.go = panel === 'ticket' ? 'back' : 'home';
  statusBack.setAttribute('aria-label', panel === 'ticket' ? 'Назад к неделе' : 'На главную');
}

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

// Generate all week labels from UTC dates. Keep Monday–Sunday ranges stable across time zones.
const stories = new Map(weekStories.map(s => [s.key === 'today' ? 'morning' : 'week-' + s.key, s]));
const storyButtons = new Map();
const dayLabel = new Intl.DateTimeFormat('ru-RU',{day:'numeric', month:'long', timeZone:'UTC'});
const shortMonth = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
const monthLabel = new Intl.DateTimeFormat('ru-RU',{month:'long',timeZone:'UTC'});
function span(cls, text) {
  const part = document.createElement('span');
  part.className = cls;
  if (text) part.textContent = text;
  return part;
}
function artwork(name, cls = name) {
  const image = new Image();
  image.src = name === 'moon' ? '../assets/weeks-Moon.png' : 'assets/'+name+'.png';
  image.alt = '';
  image.className = cls;
  return image;
}
function interval(date) {
  const start = new Date(date);
  start.setUTCDate(date.getUTCDate()-(date.getUTCDay()+6)%7);
  const end = new Date(+start+6*86400000);
  const split = start.getUTCMonth() !== end.getUTCMonth();
  const dates = span('dates'+(split?' split':''));
  if (split) {
    dates.append(span('', start.getUTCDate()+' '+shortMonth[start.getUTCMonth()]),
      span('', '– '+end.getUTCDate()+' '+shortMonth[end.getUTCMonth()]));
  } else {
    const month = document.createElement('small');
    month.textContent = dayLabel.format(end).split(' ')[1];
    dates.append(span('', start.getUTCDate()+'–'+end.getUTCDate()),month);
  }
  return {dates,end,spoken: dayLabel.format(start)+' – '+dayLabel.format(end)};
}

function featureArt(kind) {
  const box = span('feature-art art-'+kind);
  if (kind === 'flight') box.append(span('air-code','NYC'),span('route-line'),span('air-code','SFO'));
  else if (kind === 'garden') box.append(span('petals'));
  else if (kind === 'cinema') {
    for (const shot of ['cafe','city','coast']) box.append(artwork(shot));
  } else box.append(artwork(kind));
  return box;
}

// The lead card is part of the fan. The remaining items share that week's timeline.
function memoryFor(s) {
  const [lead,track,artist,film,quote,source,insight,summary] = memories[s.key];
  const start = new Date(s.date);
  start.setUTCDate(start.getUTCDate()-(start.getUTCDay()+6)%7);
  const day = offset => dayLabel.format(new Date(+start+offset*86400000));
  const parts = {
    music: ['Понравился трек',track,artist,'music',day(1)],
    film: ['Посмотрел фильм',film,'Кинопоиск','kinopoisk',day(4)],
    quote: [source.includes('Оуэнс')?'Цитата из Яндекс Книг':'Из заметок',quote,source,'',day(0)],
    note: [s.thought[0],s.thought[1],'','',dayLabel.format(new Date(s.date))]
  };
  return {lead,parts,insight,summary,start};
}

function journal(s) {
  const {lead,parts,insight,summary,start}=memoryFor(s);
  const feed=$('.journal-items');
  feed.replaceChildren();
  $('.week-journal h2').textContent=interval(start).spoken;
  for (const [type,[label,heading,detail,icon,date]] of Object.entries(parts)) {
    if(type===lead) continue;
    const item=document.createElement('article');
    item.className='journal-card '+type+'-item';
    if(icon) item.append(artwork(icon));
    item.append(span('kicker',date+' · '+label),span('note-title',heading));
    if(detail)item.append(span('caption',detail));
    feed.append(item);
  }
  const link=document.createElement('article');
  link.className='journal-card observation';
  link.append(span('note-title',insight),span('caption',summary));
  if (s.key==='cinema') link.append(featureArt('cinema'));
  if (s.key==='sea') link.append(artwork('coast'));
  feed.append(link);
}
const weekCollapse = $('#morning .collapse');
function updateCollapseContrast() {
  statusBar.classList.toggle('scrolled', morning.scrollTop > 12);
  weekCollapse.classList.toggle('on-light', morning.scrollTop > morning.clientHeight * .42);
}
morning.addEventListener('scroll', updateCollapseContrast, {passive:true});

$('.more-notes').addEventListener('click',()=>{
  const header=$('.week-journal h2');
  header.focus({preventScroll:true});
  morning.scrollTo({top:morning.scrollHeight,behavior:lessMotion.matches?'instant':'smooth'});
});

function paperNotes(story, small=false) {
  const fragment = document.createDocumentFragment();
  function note(cls, action) {
    const card = document.createElement(!small && action ? 'button' : small ? 'span' : 'article');
    card.className = 'note '+cls;
    if (!small && action) card.dataset.go = action;
    fragment.append(card);
    return card;
  }
  const thought = note('thought');
  const {lead,parts}=memoryFor(story);
  const [label,heading,detail,icon] = parts[lead];
  thought.classList.add('from-'+lead);
  if (icon) thought.append(artwork(icon));
  thought.append(span('kicker',label),span('note-title',heading));
  if (icon && detail) thought.append(span('caption',detail));
  const gift = note('gift');
  gift.append(featureArt(story.feature[0]),span('note-title',story.feature[1]),span('caption',story.feature[2]));
  const memo = note('hotel-note',story.ticket?'ticket':null);
  memo.append(span('note-title',story.memo[1]),span('caption',story.memo[2]),
    span(story.ticket?'note-link':'source',story.ticket?'Посмотреть билет ›':story.memo[0]));
  const agenda = note('agenda','back');
  agenda.append(span('kicker',dayLabel.format(new Date(story.date))),span('note-title','Сегодня'),span('caption',story.agenda.join('\n')));
  if (!small) agenda.setAttribute('aria-label','Сегодня. Вернуться в календарь');
  return fragment;
}

function cover(s) {
  const art = span('canvas');
  const label = span('headline');
  const [title,sub] = s.cover.split('\n');
  label.textContent = title;
  if (sub) label.append(span('sub',sub));
  switch (s.preview) {
    case 'recipe': {
      const note = span('recipe-note','Томаты и перец');
      note.append(span('','из сохранённого'));
      art.append(artwork('lilac'),note,artwork('shakshuka','dish'));
      break;
    }
    case 'stack': {
      if (s.key === 'today') art.append(artwork('blush'),artwork('rose'),artwork('peach'));
      const mini = span('miniatures');
      mini.setAttribute('aria-hidden','true');
      mini.append(paperNotes(s,true));
      art.append(mini);
      break;
    }
    case 'cinema':
      art.append(artwork('plum'));
      for (const shot of ['cafe','city','coast']) art.append(artwork(shot,'still '+shot));
      break;
    case 'flight': {
      const pass = span('boarding');
      pass.append(span('route','NYC → SFO'),span('','11:00'),span('barcode'));
      art.append(pass);
      break;
    }
    case 'record': {
      const disc = span('disc');
      disc.append(artwork('music')); art.append(disc); break;
    }
    case 'table':
      art.append(span('postcard','11:00\nНа четверых'),artwork('mug','mug-photo')); break;
    case 'moon': art.append(artwork('moon'));break;
    case 'service': art.append(artwork('kinopoisk'));break;
  }
  art.append(label);
  if (s.time) {const t = document.createElement('time'); t.textContent=s.time; art.append(t)}
  return art;
}

let group, lastMonth;
for (const [route,story] of stories) {
  const {dates,end,spoken} = interval(new Date(story.date));
  const month = monthLabel.format(end);
  if (month !== lastMonth) {
    group=document.createElement('div'); group.className='month';
    const header=document.createElement('header'), title=document.createElement('h1');
    title.textContent=month[0].toUpperCase()+month.slice(1);
    header.append(title); group.append(header); $('.months').append(group); lastMonth=month;
  }
  if (story.key === 'today') dates.setAttribute('aria-current','date');
  const period = document.createElement('div');
  period.className='period '+story.key+' '+story.preview+'-cover tone-'+story.skin;
  const entry = document.createElement('button');
  entry.className='entry'; entry.dataset.go=route;
  entry.setAttribute('aria-label',spoken+'. '+story.cover.replace('\n',' '));
  entry.append(dates,cover(story)); period.append(entry); group.append(period);
  storyButtons.set(route,entry);
}

let activeStory;
function showStory(route) {
  const s = stories.get(route);
  activeStory=route;
  morning.className='screen edition tone-'+s.skin;
  morning.setAttribute('aria-label',s.cover.replace('\n',' '));
  const date=$('.greeting time'), heading=$('.greeting h1');
  date.dateTime=s.date; date.textContent=dayLabel.format(new Date(s.date));
  heading.replaceChildren(...s.heading.split('\n').map(line=>span('heading-line',line)));
  heading.setAttribute('aria-label',s.heading.replace('\n',' '));
  const width=Math.max(...s.heading.split('\n').map(l=>l.length));
  const size=route==='morning'?86:Math.min(83,Math.round(590/width));
  heading.style.setProperty('--headline-size',size+'px');
  $('.notes').replaceChildren(paperNotes(s));
  journal(s);
  morning.scrollTop=0;
}

// Keep the calendar still underneath the expanding cover. All bounds below
// come from the rendered layout, including phone zoom and calendar scroll.
let storyCover = null;
function animateStory(animate) {
  const tile = storyButtons.get(activeStory).querySelector('.canvas');
  const box = tile.getBoundingClientRect();
  const view = morning.getBoundingClientRect();
  const zoom = view.width / morning.offsetWidth;
  const unit = view.width / 430;
  const insets = [box.top-view.top, view.right-box.right, view.bottom-box.bottom, box.left-view.left]
    .map(v => v/zoom + 'px').join(' ');
  const crop = 'inset(' + insets + ' round ' + (30*unit/zoom) + 'px)';
  const full = 'inset(0px 0px 0px 0px round 0px)';
  const scrolled = morning.scrollTop > 12;
  animate(morning, [
    {clipPath:crop, opacity:0},
    {opacity:1, offset:scrolled ? .46 : .018},
    {clipPath:full, opacity:1}
  ]);
  if (scrolled) {
    // When reading the journal, shrink the current view without jumping to its top.
    const dx = (box.left+box.width/2-view.left-view.width/2)/zoom;
    const dy = (box.top+box.height/2-view.top-view.height/2)/zoom;
    animate(morning.querySelector('.paper-size'), [
      {transformOrigin:'50% '+(morning.scrollTop+morning.clientHeight/2)+'px',
       transform:'translate('+dx+'px,'+dy+'px) scale(.54)'},
      {transformOrigin:'50% '+(morning.scrollTop+morning.clientHeight/2)+'px', transform:'none'}
    ]);
    return;
  }

  const day = morning.querySelector('.day');
  const heading = day.querySelector('h1');
  const label = tile.querySelector('.headline');
  const start = label.getBoundingClientRect();
  const x = (box.left-view.left)/unit, y = (box.top-view.top)/unit;
  // Each line starts on its matching words, even when a single-line cover
  // wraps to two lines. Never superimpose a second, differently wrapped title.
  const textBox = (node, i, length) => {
    const range = document.createRange();
    range.setStart(node,i);
    range.setEnd(node,i+length);
    return range.getBoundingClientRect();
  };
  const words = [label.firstChild, label.querySelector('.sub')?.firstChild].filter(Boolean);
  const lines = [...heading.children].map(line => {
    const word = line.textContent.toLowerCase();
    const node = words.find(n => n.data.toLowerCase().includes(word));
    const a = node ? textBox(node, node.data.toLowerCase().indexOf(word), word.length) : start;
    const b = textBox(line.firstChild,0,word.length);
    const dx = (a.left+a.width/2-b.left-b.width/2)/unit;
    const dy = ((node ? a.top+a.height/2 : a.top-a.height/2)-b.top-b.height/2)/unit;
    const scale = node ? (a.width/b.width)+','+(a.height/b.height) : .36;
    const opacity = node ? Number(getComputedStyle(node.parentElement).opacity) : 0;
    return {line, dx, dy, scale, opacity};
  });
  const miniatures = tile.querySelectorAll('.miniatures .note');
  const compact = day.classList.contains('compact-day') ? Number(day.style.getPropertyValue('--note-scale')) : 1;
  const cardUnit = unit*compact;
  const fan = [[-.23,.00,-10],[.22,.04,9],[-.12,.10,-4],[.08,.14,5]];
  const notes = [...day.querySelectorAll('.notes > .note')].map((card,i) => {
    const mini = miniatures[i];
    const rect = card.getBoundingClientRect();
    const [u,v,tilt] = fan[i];
    const target = getComputedStyle(card).transform;
    const original = new DOMMatrix(target);
    const origin = mini ? new DOMMatrix(getComputedStyle(mini).transform) :
      new DOMMatrix().rotate(tilt).scale(.38);
    const startBox = mini?.getBoundingClientRect();
    const cx = startBox ? startBox.left+startBox.width/2 : box.left+box.width*(.5+u);
    const cy = startBox ? startBox.top+startBox.height/2 :
      Math.max(box.top+box.height*(.5+v), start.bottom+(card.offsetHeight*.19+16)*unit);
    // Rotate around the real top-left anchor of each miniature.
    const px = card.offsetWidth/2, py = card.offsetHeight/2;
    const center = original.transformPoint({x:px,y:py});
    const tx = (cx-rect.left-rect.width/2)/cardUnit + center.x;
    const ty = (cy-rect.top-rect.height/2)/cardUnit + center.y;
    const pose = new DOMMatrix().translate(tx,ty).scale(1/compact).multiply(origin)
      .translate(-px, -py);
    return {card, start:pose.toString(), target};
  });

  // Preserve the original artwork during the handoff. Only the gradient stretches.
  storyCover = span('opening-cover ' + tile.closest('.period').className);
  storyCover.setAttribute('aria-hidden','true');
  const backdrop = span('opening-gradient');
  backdrop.style.backgroundImage = getComputedStyle(tile).backgroundImage;
  const art = tile.cloneNode(true);
  art.querySelector('.miniatures')?.remove();
  art.querySelector('.headline').remove();
  art.style.transformOrigin = '160px '+(box.height/unit/2)+'px';
  storyCover.append(backdrop,art);
  day.prepend(storyCover);

  const move = (a,b,z) => 'translate3d('+a+'px,'+b+'px,0) scale('+z+')';
  animate(backdrop, [
    {transform:move(x,y,box.width/view.width+','+box.height/view.height), opacity:1},
    {opacity:0, offset:.86}, {transform:move(0,0,'1,1'), opacity:0}
  ]);
  animate(art, [
    {transform:move(x,y,1), opacity:1}, {opacity:0, offset:.28},
    {transform:move(x-42,y-56,1.3), opacity:0}
  ]);
  for (const {line,dx,dy,scale,opacity} of lines) {
    animate(line, [
      {transform:move(dx,dy,scale),opacity},
      {opacity:1,offset:.55}, {transform:move(0,0,'1,1'),opacity:1}
    ]);
  }
  const fade = [{opacity:0},{opacity:0,offset:.83},{opacity:1}];
  animate(day.querySelector('.greeting time'),[
    {transform:move(0,y,.8),opacity:0}, {opacity:0,offset:.53},
    {transform:move(0,0,1),opacity:1}
  ]);
  animate(day.querySelector('.day-links'),fade);
  animate(morning.querySelector('.collapse'),fade);
  notes.forEach(({card,start,target},i)=>{
    const from = {transform:start, opacity:miniatures.length ? 1 : 0};
    const delay = [.02,.06,0,.1][i]+(miniatures.length ? 0 : .16);
    animate(card,[from, {...from,offset:delay}, {opacity:1,offset:.61}, {transform:target,opacity:1}]);
  });
}

function clearTransitions() {
  for (const animation of transitions) {
    animation.onfinish = null;
    animation.cancel();
  }
  transitions = [];
  storyCover?.remove();
  storyCover = null;
}
let current;
let running = [];
let scrolling = 0;
let transitions = [];
for(const [route,s] of stories) {
  screens.push(route);
  defaultBack[route]='weeks';
  title[route]=s.cover.replace('\n',' ');
}
let spaceMode='memory';
const isMemory = name => ['memory', 'subscriptions','suggestions'].includes(name);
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
    if (!stories.has(from) && from !== 'ticket') weeks.scrollTop = 0;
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
  const top = name === 'suggestions' ? $('.space').offsetHeight : 0;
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
  if (name==='subscriptions'||name==='memory') {
    spaceMode=name;
    const subs = name==='subscriptions';
    const spaceTitle=$('.space-title');
    if(subs)spaceTitle.textContent=title[name];
    else spaceTitle.replaceChildren(artwork('yandex-ya','memory-brand'));
    spaceTitle.setAttribute('aria-label',(subs?title[name]:'Яндекс Я')+'. На главную');
    $('.space h1').hidden=subs;
    $('#memory').setAttribute('aria-label',title[name]);
  }
  syncStatus(name);
  document.title = name === 'home' ? title.home : title[name] + ' · Яндекс Я';
  $('[role=status]').textContent = title[name];
  document.querySelector('meta[name=theme-color]').content = ({morning:'#e6e1e6', ticket:'#dcdcdc'})[name] || '#000000';
}
function switchScreen(to, back = false, restore = 0) {
  const from = current;
  const previous = from && section(from);
  const next = section(to);
  const weekChange = (previous === weeks && next === morning) || (previous === morning && next === weeks);
  if (weekChange && transitions[0]?.effect.target === morning &&
      transitions[0].playState === 'running' && !lessMotion.matches &&
      activeStory === (to === 'weeks' ? from : to)) {
    // A fast second tap should unwind from the frame already on the screen.
    previous.inert = true;
    next.inert = false;
    setTitle(to);
    for (const animation of transitions) animation.reverse();
    return;
  }
  clearTransitions();
  for (const screen of document.querySelectorAll('.screen')) {
    screen.hidden = screen !== next && screen !== previous;
    screen.inert = screen !== next;
    screen.style.zIndex = '';
  }
  if (stories.has(to) && to!==activeStory) showStory(to);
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
  if (stories.has(to)) {
    if (restore) morning.scrollTop=restore;
    updateCollapseContrast();
  }
  if (to==='weeks' && !from && restore) weeks.scrollTop=restore;
  if (to==='weeks' && stories.has(from)) {
    if (Number.isFinite(restore)) weeks.scrollTop = restore;
    const selected = storyButtons.get(from);
    const rect = selected?.getBoundingClientRect();
    const area = weeks.getBoundingClientRect();
    if (rect && (rect.top >= area.bottom || rect.bottom < area.top+50)) selected.scrollIntoView({block:'center'});
    selected?.focus({preventScroll:true});
  }
  if (!previous) return;
  if (lessMotion.matches || !next.animate) {
    previous.hidden = true;
    return;
  }
  const moving = weekChange ? morning : back ? previous : next;
  moving.style.zIndex = '2';
  const timing = {duration: (to === 'home' ? 310 : (to === 'weeks' && from === 'home' ? 360 : 380)),
    easing:'ease-in-out', direction:back ? 'reverse' : 'normal'};
  function animate(el, frames) {transitions.push(el.animate(frames, timing))}
  if (weekChange) {
    const opening = next === morning;
    timing.duration = opening ? 640 : 490;
    timing.direction = opening ? 'normal' : 'reverse';
    timing.easing = opening ? 'cubic-bezier(.3,.06,.24,1)' : 'cubic-bezier(.4,0,.68,.94)';
    timing.fill = 'both';
    animateStory(animate);
  } else if (moving.id === 'ticket') {
    animate(moving, [{transform:'translateX(100%)'}, {transform:'translateX(0)'}]);
    animate(back ? next : previous, [{transform:'translateX(0)'}, {transform:'translateX(-100%)'}]);
  } else if (['weeks', 'setup'].includes(moving.id) || (back?from:to)==='subscriptions') {
    animate(moving, [{transform:'translateY(100%)'}, {transform:'translateY(0)'}]);
  } else {
    animate(moving, [{opacity:0}, {opacity:1}]);
  }
  transitions[0].onfinish = () => {
    if (weekChange) {
      weeks.hidden = current !== 'weeks';
      morning.hidden = !stories.has(current);
    } else if (current === to) previous.hidden = true;
    moving.style.zIndex = '';
    clearTransitions();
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
  if (stories.has(prev)) history.replaceState({...history.state, y:morning.scrollTop}, '');
  if (prev === 'weeks') history.replaceState({...history.state, y:weeks.scrollTop}, '');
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
  if (name==='memory' && current==='suggestions') name=spaceMode;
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
    go('back');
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
    if (current !== 'suggestions' && top >= $('.space').offsetHeight - 3) visit('suggestions', true);
    else if (current === 'suggestions' && top <= 2) go('memory');
  }, 140);
}, {passive:true});

// Allow a downward swipe on sheets and a right swipe on the boarding pass.
let start, atTop;
phone.addEventListener('touchstart', event => {
  atTop = (isMemory(current)?scrollView:section(current)).scrollTop <= 0;
  start = event.touches.length === 1 ? event.touches[0] : null;
}, {passive:true});
phone.addEventListener('touchend', event => {
  if (!start || event.touches.length) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  if (atTop && (['weeks','setup','subscriptions'].includes(current) || stories.has(current)) && dy > 75 && dy > Math.abs(dx) * 1.5) go('back');
  else if ((current==='ticket'||stories.has(current)) && dx > 75 && dx > Math.abs(dy) * 1.5 && start.clientX > 25) go('back');
  start = null;
}, {passive:true});

const initial = parseRoute();
if (history.state?.name === initial) depth = history.state.depth;
else saveRoute(initial, null, true);
switchScreen(initial, false, history.state?.y);
