import { DotMatrix, encodeIcon } from './vendor/DotMatrix.js';

// 13 visible cells of DotMatrix's 16 square format, common origin for every color.
DotMatrix.PIXEL_SIZE = 38;
DotMatrix.GAP = 6;
const N = 13, center = 6;
const polar = (x,y) => {
  const a=Math.abs(x-center), b=Math.abs(y-center);
  return [Math.max(a,b),Math.min(a,b)];
};
// The same octant is reflected around both axes and both diagonals.
// Smaller coordinates stay close to the center, larger ones form the tips.
export function snow(x,y) {
  const [r,s]=polar(x,y);
  if (!r || (r===5 && !s) || (r===4 && s===4)) return 'w';
  if (!s && r<5 || r===s && r<=3 || r===4 && s===1 ||
      r===3 && (s===2 || s===3)) return 'b';
  return '.';
}
const glyphs=[
  [
    '.............',
    '..ww.gg..ww..',
    '..wwgg.wwgg..',
    '..ggww.ggww..',
    '..ggwwgg.ww..',
    '..wwggwwgg...',
    '..ww..gg.w...',
    '..w..........',
    '..w..........',
    '..w..........',
    '..w..........',
    '..w..........',
    '.............'
  ],
  snow,
  [
    '.............',
    '....a..b.....',
    '...a..b......',
    '....a..b.....',
    '.............',
    '..yyyyyyyy...',
    '..yyyyyyyyyy.',
    '..yyyyyyyy.y.',
    '..yyyyyyyyyy.',
    '...yyyyyy....',
    '.............',
    '..yyyyyyyy...',
    '.............'
  ],
  [
    '.............',
    '......a......',
    '.....aaa.....',
    '.....aba.....',
    '..b..aba..b..',
    '..bb.aba.bb..',
    '..baa.a.aab..',
    'b..baa.aab..b',
    '.bb.baaab.bb.',
    '..bbb.a.bbb..',
    '....bbbbb....',
    '.............',
    '.............'
  ],
  [
    '.............',
    '.............',
    '...aa.....b..',
    '..a..a...b...',
    '..a..a..b....',
    '...aa..b.....',
    '......b......',
    '.....b..aa...',
    '....b..a..a..',
    '...b...a..a..',
    '..b.....aa...',
    '.............',
    '.............'
  ],
  [
    '.............',
    '....a........',
    '....a....b...',
    '...aaa..bbb..',
    '.aaaaaaa.b...',
    '...aaa.......',
    '....a....b...',
    '....a....b...',
    '........bbb..',
    '..w....bbbbb.',
    '.........b...',
    '.............',
    '.............'
  ],
  [
    '.............',
    '......b......',
    '.....bb......',
    '....bbb......',
    '....bbbb.b...',
    '..b.bbbbbb...',
    '..bbbbabbbb..',
    '..bbbaabbbb..',
    '..bbaaaaabb..',
    '...baaaaab...',
    '....baaab....',
    '.....bbb.....',
    '.............'
  ]
];
const inks = [
  {w:'#f8f6f2',g:'#999ba4'}, {b:'#99bdff',w:'#fff'}, {y:'#ffda06',a:'#fff',b:'#fff'},
  {a:'#adffd2',b:'#58d59c'}, {a:'#ff7b51',b:'#ff5133'}, {a:'#ae86ff',b:'#fd9ed8',w:'#fff'},
  {a:'#ffdf47',b:'#ff702e'}
];
export function matrix(host, draw) {
  const layers={};
  for (let y=0;y<N;y++) for (let x=0;x<N;x++) {
    const key=draw(x,y);
    if(key && key!=='.') (layers[key] ??= Array(256).fill(0))[y*16+x]=1;
  }
  for(const [key,data] of Object.entries(layers)) {
    const layer=document.createElement('dot-matrix');
    layer.setAttribute('size','100%');
    layer.setAttribute('color',key);
    layer.setAttribute('d',encodeIcon(data,1,16));
    host.appendChild(layer);
  }
}
export function board(host,index) {
  const glyph=glyphs[index];
  const paint=(x,y)=>typeof glyph==='function'?glyph(x,y):glyph[y][x];
  const color=(x,y)=>inks[index][paint(x,y)];
  const first=document.createElement('div');
  first.className='frame';
  host.appendChild(first);
  matrix(first,color);
  const loop=gsap.timeline({repeat:-1,paused:true});
  if(index===2 || index===1) {
    // Steam and snow drift by one cell. The cup and the crystal never move.
    const frames=[];
    for(let k=0;k<4;k++){
      const layer=document.createElement('div');
      layer.className='frame';
      if(index===2) {
        matrix(layer,(x,y)=> y<4 && y>0 &&
          [4,7].includes(x+([0,1,0,-1][(y+k)%4])) ? '#fff':null);
      } else {
        const flakes=[[1,1],[11,5],[2,9],[10,12]];
        matrix(layer,(x,y)=>flakes.some(([u,v])=>x===u&&y===(v+k)%13)&&!color(x,y)?'#d5edff':null);
      }
      host.appendChild(layer); frames.push(layer);
    }
    if(index===2) {
      first.replaceChildren();
      matrix(first,(x,y)=>y>=4?color(x,y):null);
    }
    gsap.set(frames.slice(1),{opacity:0});
    frames.forEach((f,i)=>{
      loop.to(f,{opacity:0,duration:.28,ease:'sine.inOut'},i*.46+.18)
          .to(frames[(i+1)%4],{opacity:1,duration:.28,ease:'sine.inOut'},'<');
    });
  } else {
    const layers=first.querySelectorAll('dot-matrix');
    loop.to(layers,{opacity:index===5?.35:.68,duration:index===6?.48:1.1,
      stagger:.36,ease:'sine.inOut'}).to(layers,{opacity:1,duration:1,stagger:.32,ease:'sine.inOut'});
  }
  return loop;
}
