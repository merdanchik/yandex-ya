#!/usr/bin/env bash
# Build from an empty directory with Node 22 or newer. No runtime CDN.
set -eu
npm install --ignore-scripts --no-audit --no-fund --no-save framework7@9.4.0 esbuild@0.25.12
cat > entry.mjs <<'JS'
import Framework7 from 'framework7';
import Card from 'framework7/components/card';
import 'framework7/components/card/css';
Framework7.use([Card]);
window.Framework7 = Framework7;
JS
./node_modules/.bin/esbuild entry.mjs --bundle --minify --target=safari15,chrome98 --legal-comments=inline --metafile=meta.json --outfile=framework7-card.js
node <<'NODE'
const fs = require('node:fs');
const modules = new Set(Object.keys(require('./meta.json').outputs['framework7-card.js'].inputs).filter(p=>p.startsWith('node_modules/')).map(p=>p.split('/')[1]));
console.log('Bundled',...modules);
let seen = new Set();
function license(name) {
  if (!modules.has(name) || seen.has(name)) return '';
  seen.add(name);
  const dir = 'node_modules/' + name + '/';
  const pkg = JSON.parse(fs.readFileSync(dir+'package.json'));
  const file = fs.readdirSync(dir).find(s=>/^license(\.txt|\.md)?$/i.test(s));
  if(!file) throw Error('Missing license for '+name);
  return name+' '+pkg.version+'\n'+fs.readFileSync(dir+file,'utf8')+'\n'+Object.keys(pkg.dependencies||{}).map(license).join('');
}
fs.writeFileSync('framework7-card.LICENSE.txt',[...modules].map(license).join('\n'));
NODE
