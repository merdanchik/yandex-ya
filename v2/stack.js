'use strict';
const $ = selector => document.querySelector(selector);
const phone = $('#phone');
const scrollView = $('.scroll');
const weeks = $('#weeks');
const morning = $('#morning');
const screens = ['home','subscriptions', 'memory', 'suggestions', 'weeks', 'morning', 'setup', 'ticket'];
const defaultBack = {subscriptions:'home',memory:'home', suggestions:'memory', weeks:'home', morning:'home', ticket:'weeks', setup:'suggestions'};
const title = {subscriptions:'Настрой',home:'Яндекс Я', memory:'Память', suggestions:'Предложения', weeks:'Календарь', morning:'Доброе утро', ticket:'Билет', setup:'Настрой'};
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
  statusBack.setAttribute('aria-label', panel === 'ticket' ? 'Закрыть билет' : 'На главную');
}

for (const dock of document.querySelectorAll('.dock')) {
  const action = dock.dataset.center;
  const [caret, name] = {
    back: ['ticket-Expand', 'Закрыть билет'],
    memory: ['memory-Expand', 'К началу'],
    suggestions: ['memory-Expand', 'Предложения']
  }[action];
  const button = document.createElement('button');
  button.setAttribute('aria-label', name);
  button.dataset.go = action;
  button.append(picture(caret, 26, 16));
  dock.append(button);
}

// Demo days use UTC dates, with a stable Monday-to-Sunday view in every time zone.
const stories = new Map();
const storyButtons = new Map();
const dayLabel = new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',timeZone:'UTC'});
const weekday = new Intl.DateTimeFormat('ru-RU',{weekday:'long',timeZone:'UTC'});
const shortDays = ['пн','вт','ср','чт','пт','сб','вс'];
const dayInfo = {
  screening:['Москино Марс','night'], snow:['Москва · 0° · Сильный снег','bay'],
  track: ['Понравился трек','honey','music'], film: ['Посмотрел фильм','night','kinopoisk'],
  photo: ['Сохранил фото','terra'], note: ['Из заметок','violet'], chat: ['Из переписки','bay'],
  mail: ['Из почты','teal'], book: ['Из Яндекс Книг','plum'],
  plan: ['В планах','bay'], idea: ['Идея Ауры','violet'], open: ['Без планов','lake']
};
// Keep only the viewer's choices in this browser. There are no real bookings.
const planKey = 'ya-v2-stack-nov25';
let choices={};
try {
  const saved=JSON.parse(localStorage.getItem(planKey));
  if (saved && typeof saved==='object' && !Array.isArray(saved)) choices=saved;
} catch {}
const planSkins=['teal','berry','sky','honey','night','plum','leaf','violet','tomato','lake'];
function applyChoice(day) {
  const choice=choices[day.date] || {};
  const index=Number.isInteger(choice.index) && choice.index>=-1 && choice.index<day.options.length
    ? choice.index : day.initial;
  day.index=index;
  day.pinned=index>=0 && !!choice.pinned;
  day.kind=index<0?'open':'idea';
  const option=day.options[index] || ['Свободный день','Планов нет. Пусть так и будет.'];
  [day.cover,day.detail,day.art]=option;
  day.heading=splitTitle(day.cover);
  const colour=planSkins[(Date.parse(day.date)/86400000+index)%planSkins.length];
  day.skin=day.pinned?colour:index<0?'lake':['violet','night','honey'][index];
}
function isSuggestion(day) {
  return day.kind==='idea' && !day.pinned;
}
function dayTitle(date) {
  const day = weekday.format(date);
  return day[0].toUpperCase()+day.slice(1)+', '+dayLabel.format(date);
}
function weekTitle(first,last) {
  const same = first.getUTCMonth() === last.getUTCMonth();
  return same ? first.getUTCDate()+'–'+dayLabel.format(last) :
    dayLabel.format(first)+' – '+dayLabel.format(last);
}
function splitTitle(title) {
  if (title.length<12) return title;
  const gaps = [...title.matchAll(/ /g)].map(m=>m.index);
  if (!gaps.length) return title;
  const cut = gaps.sort((a,b)=>Math.abs(a-title.length/2)-Math.abs(b-title.length/2))[0];
  return title.slice(0,cut)+'\n'+title.slice(cut+1);
}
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
function featureArt(kind) {
  const box = span('feature-art art-'+kind);
  if (kind === 'flight') box.append(span('air-code','NYC'),span('route-line'),span('air-code','SFO'));
  else if (kind === 'garden') box.append(span('petals'));
  else if (kind === 'cinema') {
    for (const shot of ['cafe','city','coast']) box.append(artwork(shot));
  } else box.append(artwork(kind));
  return box;
}


function compactDay(fields,date) {
  const [kind,cover,detail,picture,time,colour,source] = fields;
  const [,skin,service] = dayInfo[kind];
  const day={kind,cover,heading:splitTitle(cover),detail,date,skin:colour||skin,time,source,art:picture||service,preview:'daily'};
  if (kind==='idea' || kind==='open') {
    const i=Math.floor(Date.parse(date)/86400000)%alternatives.length;
    day.initial=kind==='open'?-1:0;
    const more=ideasByDate[date] || [alternatives[i],alternatives[(i+1)%alternatives.length]];
    day.options=[[cover,detail,picture],...more];
    applyChoice(day);
  }
  return day;
}
function daySource(day) {
  if (day.source) return day.source;
  if (day.kind==='track') return 'Любимое · '+day.detail;
  if (day.pinned) return 'В планах';
  return dayInfo[day.kind][0];
}
// Covers and details draw from the same itinerary, note or saved photo.
function dateSlip(day) {
  const date=new Date(day.date);
  const rail=day.art==='rail';
  const slip=span(rail?'date-slip rail-pass':'date-slip');
  slip.append(span('slip-date',dayLabel.format(date)));
  if (rail) {
    const row=span('rail-line');
    row.append(span('','Поезд'),span('',day.time));
    slip.append(row,span('barcode'));
  } else {
    slip.append(span('slip-value',weekday.format(date)));
  }
  return slip;
}
function planPreview(day) {
  const fan=span('plan-fan');
  fan.setAttribute('aria-hidden','true');
  const paper=span('plan-paper');
  paper.append(span('excerpt',day.detail));
  const visual=day.art && day.art!=='rail' ? featureArt(day.art) : dateSlip(day);
  fan.append(paper,visual);
  return fan;
}
function singleNote(day) {
  const card = document.createElement('article');
  card.className='note keepsake'+(day.art?' has-picture':'');
  if (day.art==='rail') card.append(dateSlip(day));
  else if (day.art) card.append(featureArt(day.art));
  card.append(span('kicker',day.source||dayInfo[day.kind][0]));
  if (day.kind==='track') {
    card.append(span('note-title',day.detail),span('caption','Яндекс Музыка'));
  } else {
    if (day.time && day.art!=='rail') card.append(span('note-title',day.time));
    card.append(span('caption',day.detail));
  }
  if (day.options) {
    card.querySelector('.kicker').textContent=daySource(day);
    const addAction=(label,cls,index,pinned=false)=>{
      const action=document.createElement('button');
      action.className=cls;
      action.textContent=label;
      action.addEventListener('click',()=>changeChoice(day,index,pinned));
      card.append(action);
    };
    if (day.index===-1) addAction('Подкинуть идею','add-plan',0);
    else if (day.pinned) addAction('Передумал','add-plan',day.index);
    else {
      addAction('Хочу','add-plan',day.index,true);
      addAction('Другая идея','swap-plan',(day.index+1)%day.options.length);
      addAction('Оставить день свободным','free-plan',-1);
    }
  }
  return card;
}
function renderEntry(entry,day) {
  const parent=entry.parentElement;
  parent.className=['period',day.date===demoToday?'today':day.key||'kind-'+day.kind,day.preview+'-cover','tone-'+day.skin].join(' ');
  parent.classList.toggle('has-plan',day.kind==='plan'||!!day.pinned);
  parent.classList.toggle('filled',!isSuggestion(day) && day.kind!=='open');
  entry.setAttribute('aria-label',entryLabel(day));
  entry.querySelector('.canvas')?.remove();
  entry.append(cover(day));
  const remix=parent.querySelector('.remix');
  if (remix) {
    remix.hidden=day.pinned;
    remix.setAttribute('aria-label',(day.index<0?'Предложить идею':'Сменить идею')+' на '+dayLabel.format(new Date(day.date)));
    remix.innerHTML=day.index<0?'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>':
      '<svg viewBox="0 0 24 24"><path d="M3 7h3c5 0 7 10 12 10h3m-3-3 3 3-3 3M3 17h3c1.8 0 3.1-1.2 4.4-2.8m3.2-4.4C15 8 16.1 7 18 7h3m-3-3 3 3-3 3"/></svg>';
  }
}
function changeChoice(day,index,pinned=false) {
  const route='day-'+day.date;
  choices[day.date]={index,pinned};
  try {localStorage.setItem(planKey,JSON.stringify(choices));} catch {}
  applyChoice(day);
  const entry=storyButtons.get(route);
  renderEntry(entry,day);
  updateDeck();
  title[route]=day.cover;
  const expanded=current===route;
  if (expanded) {
    showStory(route);
    setTitle(route);
  }
  const target=expanded?morning.querySelector('.keepsake'):entry.querySelector('.canvas');
  if (!lessMotion.matches && target.animate)
    target.animate([{opacity:.18,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:185,easing:'ease-out'});
  $('[role=status]').textContent=daySource(day)+'. '+day.cover;
}
function paperNotes(story, small=false) {
  const fragment = document.createDocumentFragment();
  function note(cls, action) {
    const card = document.createElement(!small && action ? 'button' : small ? 'span' : 'article');
    card.className = 'note '+cls;
    if (!small && action) card.dataset.go = action;
    fragment.append(card);
    return card;
  }
  const today=story.date===demoToday;
  const thought = note('thought');
  if (today) {
    thought.append(span('kicker','Из календаря'),span('note-title',story.time),span('caption',story.event));
  } else {
    thought.append(span('kicker',story.thought[0]),span('note-title',story.thought[1]));
  }
  const gift = note('gift');
  gift.append(featureArt(story.feature[0]),span('note-title',story.feature[1]),span('caption',story.feature[2]));
  const memo = note('hotel-note',story.ticket?'ticket':null);
  memo.append(span('note-title',story.memo[1]),span('caption',story.memo[2]),
    span(story.ticket?'note-link':'source',story.ticket?'Посмотреть билет ›':story.memo[0]));
  const agenda = note('agenda',today?null:'back');
  if (today) {
    agenda.append(span('kicker',story.thought[0]),span('note-title',story.thought[1]));
  } else {
    const caption=story.date<demoToday?'Как прошёл день':'В планах';
    agenda.append(span('kicker',dayLabel.format(new Date(story.date))),span('note-title',caption),span('caption',story.agenda.join('\n')));
    if (!small) agenda.setAttribute('aria-label',caption+'. Вернуться в календарь');
  }
  return fragment;
}
function cover(s, layout='calendar') {
  const art = span('canvas');
  const label = span('headline');
  const [title,sub] = s.cover.split('\n');
  label.textContent = title;
  if (sub) label.append(span('sub',sub));
  switch (s.preview) {
    case 'daily': {
      art.classList.add('tile-'+s.kind);
      const idea=isSuggestion(s);
      if (s.kind==='plan'||s.pinned) art.append(planPreview(s));
      else if (s.art && !s.time && !s.options && s.art!=='garden' && s.art!=='flight') art.append(artwork(s.art,'tile-art'));
      if(s.kind!=='open') art.append(span('byline',daySource(s)));
      if (idea) art.classList.add('proposed');
      break;
    }
    case 'recipe': {
      const note = span('recipe-note','Томаты и перец');
      note.append(span('','из сохранённого'));
      art.append(artwork('lilac'),note,artwork('shakshuka','dish'));
      break;
    }
    case 'stack': {
      if (layout!=='home' && s.date===demoToday) art.append(span('studio-label',s.event));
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
    case 'moon': {
      const stub=span('museum-pass');
      stub.append(span('slip-date',s.memo[0]),span('slip-value',s.memo[1]));
      art.append(artwork('moon'),stub);
      break;
    }
    case 'service': art.append(artwork('kinopoisk'));break;
  }
  art.append(label);
  if (layout!=='home' && s.time && !isSuggestion(s)) {const t = document.createElement('time'); t.textContent=s.time; art.append(t)}
  return art;
}


function entryLabel(day) {
  const description=day.kind ? daySource(day) : day.date===demoToday ? 'Сегодня, '+day.event : '';
  return [dayTitle(new Date(day.date)),day.cover.replace('\n',' '),description,
    isSuggestion(day) ? '' : day.time].filter(Boolean).join('. ');
}
const todayUTC=Date.parse(demoToday);
const relativeDays=['Вчера','Сегодня','Завтра'];
const groups = document.createDocumentFragment();
for (const highlight of highlights) {
  const date = new Date(highlight.date);
  const offset = (date.getUTCDay()+6)%7;
  const first = new Date(+date-offset*86400000);
  const group = document.createElement('section');
  group.className='month';
  const header=document.createElement('header');
  const range=document.createElement('h1');
  range.textContent=weekTitle(first,new Date(+first+6*86400000));
  range.classList.toggle('long-range',range.textContent.length>15);
  header.append(range);
  group.append(header);
  groups.append(group);

  for (let i=0;i<7;i++) {
    const day=new Date(+first+i*86400000);
    const iso=day.toISOString().slice(0,10);
    const offsetDays=(+day-todayUTC)/86400000;
    const today=offsetDays===0;
    const story=i===offset ? highlight : compactDay(dailyEntries[highlight.key][i<offset?i:i-1],iso);
    const route=today?'morning':story.key?'week-'+story.key:'day-'+iso;
    const period=document.createElement('div');
    period.dataset.phase=today?'today':offsetDays<0?'past':'future';
    const dates=span('dates');
    const relative=relativeDays[offsetDays+1];
    dates.append(span('number',String(day.getUTCDate())),span(relative?'relative-day':'weekday',relative||shortDays[i]));
    if (today) {
      group.classList.add('this-week');
      dates.setAttribute('aria-current','date');
    }
    const entry=document.createElement('button');
    entry.className='entry';
    entry.dataset.go=route;
    entry.append(dates); period.append(entry); group.append(period);
    if (story.options) {
      const remix=document.createElement('button');
      remix.className='remix';
      remix.addEventListener('click',()=>changeChoice(story,
        story.index===story.options.length-1 ? -1 : story.index+1));
      period.append(remix);
    }
    renderEntry(entry,story);
    stories.set(route,story); storyButtons.set(route,entry);
  }
}
$('.months').append(groups);

// Use the day cover in both places, with a square layout on Home.
const homeWidget=$('.calendar');
const morningEntry=storyButtons.get('morning');
const homePreview=span(morningEntry.parentElement.className+' home-preview');
homePreview.append(cover(stories.get('morning'),'home'));
homeWidget.append(homePreview);
const jump=$('.jump-today');
// The seven rows retain their natural positions for scrolling and history.
// Move only the face of each row. Once the next one catches it, leave a
// narrow, tappable edge visible. The next week pushes the whole pile away.
const piles = [...weeks.querySelectorAll('.month')].map(section=>({
  section, rows:[...section.querySelectorAll('.period')]
}));
const pinnedRows = new Set();
const edge = 10;
const todayEntry = storyButtons.get('morning');

function updateDeck() {
  if (weeks.hidden) return;
  const screen = weeks.getBoundingClientRect();
  const unit = screen.width/430;
  if (!unit) return;
  const updates = new Map();
  const todayBox = todayEntry.parentElement.getBoundingClientRect();
  let tuckedToday = false;

  // Read every relevant box before writing transforms. No layout reads per
  // off-screen card. All measurements use the same local 430px coordinate space.
  for (const {section,rows} of piles) {
    const area=section.getBoundingClientRect();
    if (area.top>screen.top+1 || area.bottom<=screen.top) continue;
    const rects=rows.map(row=>row.getBoundingClientRect());
    const ys=rects.map(rect=>(rect.top-screen.top)/unit);
    // Keep Sunday in the pile until the new week reaches it from below.
    const end=(rects[rects.length-1].bottom-screen.top)/unit;
    if (end<=0) continue;
    const stop=Math.min(section.firstElementChild.offsetHeight,end-rows.length*edge);
    const tops=ys.map((y,i)=>Math.max(y,stop+i*edge));
    tops.push(end);
    // Compute depth from the number of folds, independent of card height.
    let depth=0;
    for (let i=rows.length-1;i>=0;i--) {
      const dy=tops[i]-ys[i];
      if (dy<1) continue;
      const row=rows[i], height=rects[i].height/unit;
      const visible=Math.min(height, Math.max(edge,tops[i+1]-tops[i]));
      depth+=(height-visible)/(height-edge);
      const nextFilled=rows[i+1]?.classList.contains('filled');
      // Extend the paper under the next opaque cover's corners, but never
      // beyond that cover into a translucent suggestion or an empty day.
      const behind=nextFilled ? Math.min(27,tops[i+2]-tops[i+1]) : 0;
      const gap=nextFilled || !rows[i+1] ? 0 : Math.min(8,Math.max(0,visible-edge));
      const cut=height-visible+gap-behind;
      const radius=nextFilled ? 0 : Math.min(29,(visible-gap-edge)/2);
      const ink=Math.max(0,Math.min(1,(visible-45)/(Math.min(height,143)-45)));
      updates.set(row,[dy,cut,visible,depth,ink,radius]);
      if (row===todayEntry.parentElement && visible<height-1) tuckedToday=true;
    }
  }
  for(const row of pinnedRows) {
    if(updates.has(row)) continue;
    row.classList.remove('held','sliver');
    for(const key of ['--rise','--cutoff','--width-scale','--ink','--fold-radius']) row.style.removeProperty(key);
    pinnedRows.delete(row);
  }
  for(const [row,[dy,cut,visible,depth,ink,radius]] of updates) {
    pinnedRows.add(row);
    row.classList.add('held');
    row.classList.toggle('sliver',visible<54);
    row.style.setProperty('--rise',dy.toFixed(2)+'px');
    row.style.setProperty('--cutoff',cut.toFixed(2)+'px');
    row.style.setProperty('--width-scale',(1-.029*depth).toFixed(4));
    row.style.setProperty('--ink',ink.toFixed(3));
    row.style.setProperty('--fold-radius',radius.toFixed(2)+'px');
  }
  jump.hidden=!tuckedToday && todayBox.top>=screen.top+54 && todayBox.bottom<=screen.bottom+1;
}

function centerOffset(entry) {
  const bounds=entry.parentElement.getBoundingClientRect(), screen=phone.getBoundingClientRect();
  return (bounds.top+bounds.bottom-screen.top-screen.bottom)*phone.offsetWidth/(2*screen.width);
}
function centerDay(entry=todayEntry,smooth=false) {
  const top=weeks.scrollTop+centerOffset(entry);
  weeks.scrollTo({top,behavior:smooth&&!lessMotion.matches?'smooth':'instant'});
  updateDeck();
}
weeks.addEventListener('scroll',updateDeck,{passive:true});
jump.addEventListener('click',()=>centerDay(todayEntry,true));
// Reveal a tucked date before the keyboard moves into it.
weeks.addEventListener('focusin',event=>{
  const row=event.target.closest('.period.sliver');
  if (row && event.target.matches(':focus-visible')) centerDay(row.querySelector('.entry'));
});

let activeStory;
function showStory(route) {
  const s = stories.get(route);
  activeStory=route;
  morning.className='screen edition tone-'+s.skin+(s.kind?' single':'');
  morning.setAttribute('aria-label',entryLabel(s));
  const date=$('.greeting time'), heading=$('.greeting h1');
  date.dateTime=s.date; date.textContent=dayTitle(new Date(s.date));
  heading.replaceChildren(...s.heading.split('\n').map(line=>span('heading-line',line)));
  heading.setAttribute('aria-label',s.heading.replace('\n',' '));
  const width=Math.max(...s.heading.split('\n').map(l=>l.length));
  const size=route==='morning'?86:Math.min(78,Math.round(565/width));
  heading.style.setProperty('--headline-size',size+'px');
  $('.notes').replaceChildren(s.kind ? singleNote(s) : paperNotes(s));
  morning.scrollTop=0;
}

// Align both the home and calendar covers with the expanded day.
let storyCover = null;
function animateStory(animate, homeChange) {
  const source = homeChange ? homeWidget : storyButtons.get(activeStory);
  const tile = source.querySelector('.canvas');
  // Only the uncovered part of a card is a tap target and an animation origin.
  const originBox = (homeChange ? tile : source).getBoundingClientRect();
  const nextRow = !homeChange && source.parentElement.nextElementSibling;
  const bottom = nextRow ? Math.min(originBox.bottom,nextRow.querySelector('.entry').getBoundingClientRect().top) : originBox.bottom;
  const box = {top:originBox.top, left:originBox.left, right:originBox.right, bottom,
    height:Math.max(1,bottom-originBox.top),width:originBox.width};
  const view = morning.getBoundingClientRect();
  const zoom = view.width / morning.offsetWidth;
  const unit = view.width / 430;
  const insets = [box.top-view.top, view.right-box.right, view.bottom-box.bottom, box.left-view.left]
    .map(v => v/zoom + 'px').join(' ');
  const crop = 'inset(' + insets + ' round ' + (homeChange ? 20 : 30*unit/zoom) + 'px)';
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
  const stack = tile.querySelector('.miniatures');
  const stackScale = stack ? stack.getBoundingClientRect().width / stack.offsetWidth / unit : 1;
  const compact = day.classList.contains('compact-day') ? Number(day.style.getPropertyValue('--note-scale')) : 1;
  const cardUnit = unit*compact;
  const fan = [[-.23,.00,-10],[.22,.04,9],[-.12,.10,-4],[.08,.14,5]];
  const notes = [...day.querySelectorAll('.notes > .note')].map((card,i) => {
    const mini = miniatures[i];
    const rect = card.getBoundingClientRect();
    const [u,v,tilt] = fan[i];
    const target = getComputedStyle(card).transform;
    const original = new DOMMatrix(target);
    const origin = mini ? new DOMMatrix(getComputedStyle(mini).transform).scale(stackScale) :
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
  if (!homeChange) {
    // Match the visible part of the fan instead of sliding it up by the overlap.
    art.style.setProperty('--tuck',getComputedStyle(tile).getPropertyValue('--tuck'));
    storyCover.classList.add('from-stack');
    // Keep each caption, date and piece of artwork in place when the title
    // leaves the layout. Works for one- and two-line titles alike.
    const stamp = source.querySelector('.dates');
    const parts = [...tile.children, stamp];
    art.append(stamp.cloneNode(true));
    for (const [i, copy] of Array.from(art.children).entries()) {
      if (copy.matches('.miniatures,.headline')) continue;
      const part = parts[i], look = getComputedStyle(part);
      const boxStyle = copy.style;
      boxStyle.position = 'absolute';
      boxStyle.inset = part.offsetTop+'px auto auto '+part.offsetLeft+'px';
      boxStyle.width = part.offsetWidth+'px';
      boxStyle.height = part.offsetHeight+'px';
      for (const key of ['transform','transformOrigin','fontSize','lineHeight','fontWeight','color','opacity']) {
        boxStyle[key] = look[key];
      }
    }
  }
  art.querySelector('.miniatures')?.remove();
  art.querySelector('.headline').remove();
  art.style.width=box.width/unit+'px';
  art.style.height=tile.getBoundingClientRect().height/unit+'px';
  art.style.transformOrigin = 'center';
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
  if (route!=='morning') defaultBack[route]='weeks';
  title[route]=s.cover.replace('\n',' ');
}
let spaceMode='memory';
const isMemory = name => ['memory', 'subscriptions','suggestions'].includes(name);
function parseRoute() {
  const requested=location.hash.slice(1);
  if (requested==='week-wheel' || requested==='today') return 'morning';
  return screens.includes(requested) ? requested : 'home';
}

function layout() {
  const todayButton=storyButtons.get('morning');
  const stayCentered=weeks.clientHeight && Math.abs(centerOffset(todayButton))<2;
  const weekRatio=weeks.clientHeight ? weeks.scrollTop/weeks.clientHeight : null;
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
    '--radius':handset ? '0px' : '58px', '--eyes':Math.min(1, (h - 352) / 433),
    '--field':Math.min(1, (h - 464) / 410)};
  for (const [key, val] of Object.entries(dimensions)) phone.style.setProperty(key, val);
  const pageHeight = Math.max(696, (h-cut)*430/402);
  const weekHeight=(h-54)*430/402;
  weeks.style.setProperty('--week-height',weekHeight+'px');
  weeks.classList.toggle('tight',weekHeight<820);
  if (stayCentered) centerDay();
  else if (weekRatio!==null) {
    weeks.scrollTop=weekRatio*weeks.clientHeight;
    updateDeck();
  }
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
    running = motion($('.eye-area'), 5400);
  } else if (panel.id === 'weeks') {
    if (!stories.has(from)) centerDay();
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
  const homeChange = (from==='home' && to==='morning') || (from==='morning' && to==='home');
  if ((weekChange || homeChange) && !next.hidden && !previous.hidden &&
      transitions[0]?.effect.target === morning &&
      transitions[0].playState === 'running' && !lessMotion.matches &&
      activeStory === (previous === morning ? from : to)) {
    // A fast second tap should unwind from the frame already on the screen.
    previous.inert = true;
    next.inert = false;
    setTitle(to);
    if (homeChange) play(next, from);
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
  if (stories.has(to) && restore) morning.scrollTop=restore;
  if (to==='weeks' && stories.has(from)) {
    const selected = storyButtons.get(from);
    if (history.state?.viewed && Number.isFinite(restore)) weeks.scrollTop=restore;
    else centerDay(selected);
    updateDeck();
    const rect=selected.getBoundingClientRect(), area=weeks.getBoundingClientRect();
    if (rect.top>=area.bottom || rect.bottom<area.top+48) centerDay(selected);
    selected.focus({preventScroll:true});
    updateDeck();
  }
  if (!previous) return;
  if (lessMotion.matches || !next.animate) {
    previous.hidden = true;
    return;
  }
  const moving = (weekChange || homeChange) ? morning : back ? previous : next;
  moving.style.zIndex = '2';
  const timing = {duration: (to === 'home' ? 235 : (to === 'weeks' || from === 'weeks' ? 275 : 345)),
    easing:'ease-in-out', direction:back ? 'reverse' : 'normal'};
  function animate(el, frames) {transitions.push(el.animate(frames, timing))}
  if (weekChange || homeChange) {
    const opening = next === morning;
    timing.duration = opening ? 350 : 255;
    timing.direction = opening ? 'normal' : 'reverse';
    timing.easing = opening ? 'cubic-bezier(.24,.08,.23,1)' : 'cubic-bezier(.42,0,.7,.98)';
    timing.fill = 'both';
    animateStory(animate, homeChange);
  } else if (moving.id === 'ticket') {
    animate(moving, [{transform:'translateX(100%)'}, {transform:'translateX(0)'}]);
    animate(back ? next : previous, [{transform:'translateX(0)'}, {transform:'translateX(-100%)'}]);
  } else if (['weeks', 'setup'].includes(moving.id) || (back?from:to)==='subscriptions') {
    animate(moving, [{transform:'translateY(100%)'}, {transform:'translateY(0)'}]);
  } else {
    animate(moving, [{opacity:0}, {opacity:1}]);
  }
  transitions[0].onfinish = () => {
    if (weekChange || homeChange) {
      const underlay=homeChange ? $('#home') : weeks;
      underlay.hidden = current !== underlay.id;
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
  if (prev === 'weeks') history.replaceState({...history.state, viewed:true, y:weeks.scrollTop}, '');
  if (isMemory(prev) && !fromScroll) history.replaceState({...history.state, y:scrollView.scrollTop}, '');
  // Only the suggestion flow leads back through the calendar.
  if (name==='morning' && prev==='suggestions') {
    saveRoute('weeks',prev,false);
    saveRoute(name,'weeks',false);
  } else saveRoute(name,prev,false);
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
  // When opened outside the week, replace the day so Back skips it.
  if (name==='weeks' && stories.has(current)) {
    saveRoute('weeks',history.state?.parent ?? null,true);
    switchScreen('weeks',true);
    return;
  }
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
