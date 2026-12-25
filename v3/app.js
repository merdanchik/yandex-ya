import {board,matrix,COLS,ROWS} from './boards.js?grid=14x16';
import {mountEyes} from './eyes.js';

import {days,photos} from './days.js';
gsap.registerPlugin(Flip);
const $=s=>document.querySelector(s);
$('#phone').style.setProperty('--cols',COLS);
$('#phone').style.setProperty('--rows',ROWS);
const week=$('#week'), day=$('#day'), back=$('#back'), dates=$('#dates'), dialog=$('#detail');
const weekdays=['пн','вт','ср','чт','пт','сб','вс'];
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
const animate=()=>!quiet.matches;
const row=[], keys=[], panels=[], loops=[];
let page, current, transition, lastKey, touch, eyeLoop, waveLoop;
const toDay=i=>'day-'+(23+i);
const rootOf=s=>s==='home'||s==='tune'?s:'calendar';
const items=($parent,tag,cls,content='')=>{
  const el=document.createElement(tag);
  el.className=cls;el.innerHTML=content;$parent.append(el);return el;
};

days.forEach((d,i)=>{
  const b=items(week,'button','entry '+(i<2?'past':i===2?'now':d.idea?'idea':''),
    '<small></small><b>'+d.title+'</b>');
  b.dataset.to=toDay(i);
  row.push(b);
  const panel=items($('#panels'),'div','led');
  panel.style.setProperty('--i',i);
  panels.push(panel);loops.push(board(panel,i));
  const key=items(dates,'button','','<b>'+(23+i)+'</b>'+weekdays[i]);
  key.style.setProperty('--ink',d.ink);
  key.dataset.to=toDay(i);
  key.setAttribute('aria-label',(23+i)+' ноября, '+d.title);
  keys.push(key);
});
function labels(){
  days.forEach((d,i)=>{
    row[i].firstChild.textContent=d.when+(d.idea&&!d.saved?' · Идея Ауры':'');
    row[i].classList.toggle('idea',!!d.idea&&!d.saved);
  });
}
labels();

function cards(target,i,isHome=false){
  target.replaceChildren();
  const d=days[i];
  [d.left,d.right].forEach(([style,title,subtitle],n)=>{
    const photo=style==='photo';
    const content=photo?'<img alt="" src="'+title+'">':title+'<small>'+subtitle+'</small>'+(style==='book'?'<span class="progress"></span>':'');
    const b=items(target,'button','paper '+(n?'right ':'left ')+style,content);
    b.setAttribute('aria-label',photo?subtitle:title.replace('<br>',' '));
    b.onclick=()=>details(i,n);
  });
  const cover=items(target,'button','paper cover',isHome?
    '<strong>12:30</strong><span>'+d.title+'</span>':
    '<strong>'+d.title+'</strong><span>'+(d.saved?'В планах':d.time)+'</span>'+(d.kp?'<img src="assets/kinopoisk.png" alt="">':''));
  cover.onclick=()=>details(i,2);
}
function updateDay(i,enter){
  const d=days[i];
  keys.forEach((key,j)=>j===i?key.setAttribute('aria-current','date'):key.removeAttribute('aria-current'));
  day.hidden=false;
  const pile=$('#day .pile');
  cards(pile,i);
  if(animate()){
    gsap.from(pile.children,{yPercent:enter?23:9,xPercent:enter?0:(i>current?10:-10),
      opacity:0,scale:.95,duration:.29,stagger:.034,delay:enter ? .09 : 0,ease:'power3.out'});
  }
  document.title=d.title+' · Яндекс Я';
}
function refreshLoops(){
  const visible=animate()&&!document.hidden&&!dialog.open;
  loops.forEach((loop,i)=>loop.paused(!(visible && (current===i || (page==='weeks' && i===2)))));
  eyeLoop?.(visible&&page==='home',quiet.matches||page!=='home');
  waveLoop?.paused(!visible||page!=='tune');
}
document.addEventListener('visibilitychange',refreshLoops);
quiet.addEventListener('change',refreshLoops);
function clearMotion(){
  transition?.progress(1);
  gsap.killTweensOf([week,day,dates,...panels]);
  gsap.set([week,day,dates,...panels],{clearProps:'opacity,transform,visibility'});
}

// The exact same matrix stays mounted between the two layouts.
// Only the shared object changes geometry. Flip handles both directions.
function calendar(i,prev,initial){
  const open=i>=0, wasOpen=prev>=0;
  const switching=open&&wasOpen;
  const hero=panels[open?i:prev];
  const moving=!initial&&animate()&&open!==wasOpen;
  clearMotion();
  const state=moving?Flip.getState(hero):null;
  back.setAttribute('aria-label',open?'Свернуть в неделю':'На главную');
  week.inert=open;day.inert=!open;
  if(open) updateDay(i,!wasOpen);
  else document.title='23–29 ноября · Яндекс Я';
  panels.forEach((el,n)=>{
    el.classList.toggle('big',n===i);
    el.style.zIndex=el===hero?4:0;
  });
  const others=panels.filter(p=>p!==hero);
  if(moving){
    const time=open ? .44 : .34;
    transition=Flip.from(state,{duration:time,scale:true,ease:open?'power3.inOut':'power2.inOut',simple:true,
      onComplete:()=>{if(!open) day.hidden=true;hero.style.zIndex=open?2:0}});
    gsap.fromTo([week,...others],{opacity:open?1:0},{opacity:open?0:1,duration:.16,delay:open?0:.13});
    gsap.fromTo(day,{opacity:open?0:1},{opacity:open?1:0,duration:.15,delay:open ? .08 : 0});
    if(open) gsap.from(dates.children,{opacity:0,y:9,stagger:.015,duration:.22,delay:.14,ease:'power2.out'});
  } else {
    gsap.set([week,...others],{opacity:open?0:1});
    day.hidden=!open;
    if(switching&&animate())gsap.fromTo(hero,{opacity:0,scale:.96},{opacity:1,scale:1,duration:.23,ease:'power2.out',clearProps:'transform'});
  }
  if(lastKey && !initial)(open?keys[i]:row[Math.max(0,prev)])?.focus({preventScroll:true});
}
function home(){
  if(eyeLoop)return;
  eyeLoop=mountEyes($('#eyes'),COLS,ROWS);
  cards($('#home .pile'),2,true);
}
function tune(){
  if(waveLoop)return;
  const wave=$('#wave');
  for(let j=0;j<ROWS;j++)matrix(wave,(x,y)=>y===j?'#fff':null);
  waveLoop=gsap.timeline({repeat:-1,paused:true}).to(wave.children,{opacity:.05,stagger:{each:1.44/(ROWS-1),yoyo:true,repeat:1},duration:.68,ease:'sine.inOut'});
}
function render(){
  let hash=location.hash.slice(1)||'weeks';
  if(!/^(home|weeks|tune|day-2[3-9])$/.test(hash))hash='weeks';
  if(hash===page)return;
  if(dialog.open)dialog.close();
  const i=hash.startsWith('day-')?Number(hash.slice(-2))-23:-1;
  const root=rootOf(hash),prev=rootOf(page);
  if(root!==prev)clearMotion();
  for(const el of document.querySelectorAll('main>section'))el.hidden=el.id!==root;
  if(root==='calendar')calendar(i,current??-1,!page||prev!==root);
  else if(root==='home')home();
  else tune();
  if(root!=='calendar')document.title=root==='home'?'Яндекс Я':'Настрой';
  if(root!==prev&&animate())gsap.fromTo($('#'+root),{opacity:0,y:8},{opacity:1,y:0,duration:.22,clearProps:'transform'});
  current=i;page=hash;
  refreshLoops();
}
function go(dest){
  if(page===dest)return;
  const sameLevel=current>=0&&dest.startsWith('day-');
  history[sameLevel?'replaceState':'pushState']({from:sameLevel?history.state?.from:page},'','#'+dest);
  render();
}
function close(){
  if(dialog.open){dialog.close();return}
  if(history.state?.from){history.back();return}
  history.replaceState(null,'','#'+(current>=0?'weeks':'home'));render();
}
dialog.onclose=refreshLoops;
function sheet(label,title,text){
  dialog.classList.toggle('picker',!label);
  $('#detail small').textContent=label;
  $('#subject').textContent=title;
  $('#detail p').textContent=text;
  $('#actions').replaceChildren();
  dialog.showModal();refreshLoops();
  if(animate())gsap.fromTo(dialog,{y:35,opacity:0,scale:.97},{y:0,opacity:1,scale:1,duration:.24,ease:'power3.out'});
}
function details(i,n){
  const d=days[i], paper=[d.left,d.right][n];
  const title=paper?(paper[0]==='photo'?paper[2]:paper[1].replace('<br>',' ')):d.title;
  sheet(weekdays[i]+', '+(23+i)+' ноября',title,paper?paper[3]:d.body);
  if(d.idea&&n===2){
    const b=items($('#actions'),'button','',d.saved?'Оставить идеей':'В планы');
    b.onclick=()=>{d.saved=!d.saved;labels();cards($('#day .pile'),i);dialog.close()};
  }
  if(i===2&&n!==0){
    const link=items($('#actions'),'a','','На карте ↗');
    link.href='https://yandex.ru/maps/?text='+encodeURIComponent('Москва, кофейня Аэроплан Садовническая');
    link.rel='noreferrer';link.target='_blank';
  }
}
document.addEventListener('click',e=>{
  const control=e.target.closest('button');
  if(control?.dataset.to)go(control.dataset.to);
  if(control===back||control?.hasAttribute('data-close'))close();
  if(e.target===dialog){
    const b=dialog.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
  }
});
const services=[
  {name:'Музыка',object:'Музыку',file:'music.png'},
  {name:'Кинопоиск',file:'kinopoisk.png'},
  {name:'Книги',file:'books.svg'},
  {name:'Диск',file:'disk.svg'},
  {name:'Алиса',object:'Алису',file:'alice.svg'}
];
const slots=[services[0],services[1],null];
const slotButtons=slots.map((_,index)=>{
  const slot=items($('.services'),'div','service-slot');
  const button=items(slot,'button','service-tile');
  button.setAttribute('aria-haspopup','dialog');
  button.onclick=()=>pickService(index);
  const minus=items(slot,'button','service-minus');
  minus.onclick=()=>{
    setSlot(index,null);
    if(lastKey)button.focus({preventScroll:true});
  };
  return {button,minus};
});
function setSlot(index,service){
  slots[index]=service;
  showServices();
}
function serviceLogo(service){
  const img=new Image();
  img.src='assets/'+service.file;
  img.alt='';
  return img;
}
function showServices(){
  const selection=$('#selection');
  selection.replaceChildren();
  slots.forEach((service,index)=>{
    const {button,minus}=slotButtons[index];
    minus.hidden=!service;
    button.setAttribute('aria-label',service?service.name:'Добавить сервис');
    if(service){
      minus.setAttribute('aria-label','Убрать '+(service.object||service.name));
      button.dataset.service=service.file.split('.')[0];
      button.replaceChildren(serviceLogo(service));
      selection.append(serviceLogo(service));
    }else{
      minus.removeAttribute('aria-label');
      delete button.dataset.service;
      button.textContent='+';
    }
  });
}
function pickService(index){
  const current=slots[index];
  const available=services.filter(service=>!slots.includes(service));
  sheet('','Настрой подписку',current
    ?'Чем заменить '+(current.object||current.name)+'?'
    :'Выбери до трёх сервисов. Набор можно менять.');
  const actions=$('#actions');
  actions.dataset.count=available.length;
  function choose(service){
    setSlot(index,service);
    dialog.close();
  }
  for(const service of available){
    const choice=items(actions,'button','choice',service.name);
    choice.prepend(serviceLogo(service));
    choice.onclick=()=>choose(service);
  }
  if(current)items(actions,'button','remove','Убрать из подписки').onclick=()=>choose(null);
}
showServices();
window.addEventListener('popstate',render);
window.addEventListener('hashchange',render);
window.addEventListener('pointerdown',()=>lastKey=false);
window.addEventListener('keydown',e=>{
  lastKey=true;
  if(dialog.open)return;
  if(e.key==='Escape'&&page!=='home')close();
  if(current>=0&&e.key.startsWith('Arrow')){
    e.preventDefault();
    go(toDay((current+(/Right|Down/.test(e.key)?1:6))%7));
  }
});
$('#calendar').addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
$('#calendar').addEventListener('touchend',e=>{
  if(!touch||current<0)return;
  const x=e.changedTouches[0].clientX-touch.clientX,y=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(x)>48&&Math.abs(x)>Math.abs(y)*1.5)go(toDay((current+(x<0?1:6))%7));
  else if(y>85&&Math.abs(x)<50)close();
  touch=null;
},{passive:true});
render();
for(const d of days)for(const src of photos(d))new Image().src=src;
