import { DotMatrix, encodeIcon } from './vendor/DotMatrix.js';

// Shared geometry for all full screens. The week uses a miniature of the same panel.
DotMatrix.PIXEL_SIZE = 32;
DotMatrix.GAP = 5;
export const COLS = 14, ROWS = 16;
const center = 6;
const polar = (x,y) => {
  const a=Math.abs(x-center), b=Math.abs(y-center);
  return [Math.max(a,b),Math.min(a,b)];
};
// The same octant is reflected around both axes and both diagonals.
// Smaller coordinates stay close to the center, larger ones form the tips.
export function snow(x,y) {
  const [r,s]=polar(x,y);
  if (!r || (r===5 && !s) || (r===3 && s===3)) return 'w';
  if (!s && r<5 || r===s && r<3 || r===4 && s===1 || r===5 && s===2) return 'b';
  return '.';
}
const glyphs=[
  [
    '.............',
    '..wwggwwggw..',
    '..wwggwwggw..',
    '..wggwwggww..',
    '..wggwwggww..',
    '..wwggwwggw..',
    '..wwggwwggw..',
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
    '..b..aaa..b..',
    '..bb.aaa.bb..',
    '..bb.aaa.bb..',
    '...bb.a.bb...',
    '.bb.bb.bb.bb.',
    '..bbba.abbb..',
    '....bbbbb....',
    '.............',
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
  for (let y=0;y<ROWS;y++) for (let x=0;x<COLS;x++) {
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
// Keep the existing 13-cell artwork centered on an even grid. Reflect
// through the central seam so both halves of the crystal remain identical.
function artwork(host,draw){
  matrix(host,(x,y)=>{
    if(y===0||y===ROWS-1)return null;
    return draw(x>center?x-1:x,y>center+1?y-2:y-1);
  });
}
export function board(host,index) {
  const glyph=glyphs[index];
  const paint=(x,y)=>typeof glyph==='function'?glyph(x,y):glyph[y][x];
  const color=(x,y)=>inks[index][paint(x,y)];
  const first=itemsLayer(host);
  artwork(first,(x,y)=>index===2 && y<4 ? null:color(x,y));
  const loop=gsap.timeline({repeat:-1,paused:true});
  if(index===2) {
    const frames=Array.from({length:4},(_,k)=>{
      const layer=itemsLayer(host);
      artwork(layer,(x,y)=> y<4 && y>0 &&
        [4,7].includes(x+[0,1,0,-1][(y+k)%4]) ? '#fff':null);
      return layer;
    });
    gsap.set(frames.slice(1),{opacity:0});
    frames.forEach((f,i)=>{
      loop.to(f,{opacity:0,duration:.28,ease:'sine.inOut'},i*.46+.18)
          .to(frames[(i+1)%4],{opacity:1,duration:.28,ease:'sine.inOut'},'<');
    });
  } else if(index===1) {
    // Light travels along all eight arms together. No changes to the silhouette.
    const rings=[2,3,4,5].map(radius=>{
      const layer=itemsLayer(host);
      artwork(layer,(x,y)=>polar(x,y)[0]===radius && snow(x,y)==='b'?'#fff':null);
      return layer;
    });
    gsap.set(rings,{opacity:0});
    loop.to(rings,{opacity:.96,duration:.42,ease:'sine.inOut',
      stagger:{each:.16,repeat:1,yoyo:true}}).to(rings,{opacity:0,duration:.72});
  } else {
    const layers=first.querySelectorAll('dot-matrix');
    loop.to(layers,{opacity:index===5 ? .35 : .68,duration:index===6 ? .48 : 1.1,
      stagger:.36,ease:'sine.inOut'}).to(layers,{opacity:1,duration:1,stagger:.32,ease:'sine.inOut'});
  }
  DotMatrix.clearCache();
  return loop;
}

function itemsLayer(host){
  const layer=document.createElement('div');
  layer.className='frame';
  host.appendChild(layer);
  return layer;
}
