import { mkdir, writeFile } from 'node:fs/promises';

// Original, deterministic vector artwork. Illustrations are symbolic, not to scale.
const directory = new URL('../app/src/main/assets/illustrations/', import.meta.url);
await mkdir(directory, { recursive: true });
let seed = 420;
const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const n = value => Number(value.toFixed(2));
const dot = (x, y, radius, fill, opacity = 1) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(radius)}" fill="${fill}" opacity="${n(opacity)}"/>`;
const stars = count => Array.from({ length: count }, () => dot(25 + random() * 280, 8 + random() * 190, .25 + random() * .65, '#d6d1ed', .15 + random() * .45)).join('');
const gradient = (id, stops, extra = '') => `<radialGradient id="${id}" ${extra}>${stops.map(([offset, color, opacity = 1]) => `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`).join('')}</radialGradient>`;
const common = gradient('aura', [['0', '#8e6ab8', .28], ['1', '#8e6ab8', 0]]) +
  gradient('light', [['0', '#fff0d4'], ['.12', '#e6c39b', .95], ['.4', '#b48bc4', .3], ['1', '#9270bd', 0]]) +
  `<filter id="haze" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5"/></filter>`;
const wrap = (name, title, defs, body) => writeFile(new URL(`${name}.svg`, directory), `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="440" viewBox="0 0 320 220" fill="none"><title>${title}</title><defs>${common}${defs}</defs><ellipse cx="190" cy="94" rx="127" ry="100" fill="url(#aura)"/>${stars(45)}${body}</svg>\n`);

// Expansion is shown as a widening history, rather than an explosion into space.
let expansion = `<path d="M38 115C92 109 122 38 288 22L290 185C134 170 95 120 38 115Z" fill="url(#history-mist)"/>`;
for (let i = 0; i < 10; i++) {
  const x = 70 + i * 22, height = 13 + i * 9;
  expansion += `<path d="M${x} ${115 - height}Q${x - 15 - i * 2} 115 ${x} ${115 + height}" stroke="#bba3de" stroke-opacity="${n(.48 - i * .028)}" stroke-width="${i % 3 === 0 ? 1.1 : .55}"/>`;
}
expansion += `<path d="M44 111C115 99 129 41 290 22M44 119C114 132 140 172 290 185" stroke="#d7b6e4" stroke-opacity=".45" stroke-width=".7"/>`;
for (let i = 0; i < 130; i++) {
  const x = 80 + random() * 220, spread = (x - 35) * .31;
  expansion += dot(x, 109 + (random() - .5) * spread * 2, .3 + random() * .8, i % 4 === 0 ? '#e5c4a4' : '#b4a1d9', .2 + random() * .6);
}
expansion += `<ellipse cx="44" cy="115" rx="28" ry="24" fill="url(#light)"/>${dot(44, 115, 2.2, '#fff0d8')}`;
await wrap('history', 'Symboliczna historia rozszerzania się wszechświata', `<linearGradient id="history-mist"><stop stop-color="#e1bb9c" stop-opacity=".2"/><stop offset=".4" stop-color="#a888c7" stop-opacity=".14"/><stop offset="1" stop-color="#7794bd" stop-opacity=".02"/></linearGradient>`, expansion);

// Irregular filaments, luminous galaxy clusters and open cosmic voids.
const nodes = [[62,50],[110,32],[150,70],[207,35],[261,54],[295,26],[88,110],[133,133],[193,109],[246,142],[298,107],[173,181],[279,193],[58,177]];
const edges = [[0,1],[0,6],[1,2],[2,3],[2,6],[2,8],[3,4],[4,5],[4,8],[4,10],[6,7],[6,13],[7,8],[7,11],[8,9],[9,10],[9,11],[9,12],[11,13]];
let network = '';
for (const [a, b] of edges) {
  const [x,y] = nodes[a], [xx,yy] = nodes[b];
  for (let lane = 0; lane < 5; lane++) {
    const bend = (lane - 2) * 2.5;
    network += `<path d="M${x} ${y}Q${n((x + xx) / 2 + bend)} ${n((y + yy) / 2 - 7 + bend)} ${xx} ${yy}" stroke="#ac97d0" stroke-opacity="${lane === 2 ? '.45' : '.13'}" stroke-width="${lane === 2 ? '.8' : '1.8'}"/>`;
  }
  for (let i = 0; i < 15; i++) {
    const t = random();
    network += dot(x + (xx - x) * t + (random() - .5) * 7, y + (yy - y) * t - Math.sin(t * Math.PI) * 3 + (random() - .5) * 7, .3 + random() * .55, '#c7bbdf', .2 + random() * .5);
  }
}
for (const [x,y] of nodes) network += `<circle cx="${x}" cy="${y}" r="16" fill="url(#light)"/>${dot(x, y, 1.5, '#ebe0ee')}`;
await wrap('structure', 'Włókna kosmicznej sieci i gromady galaktyk', '', network);

// A Sun-like stellar lifecycle: nursery, main sequence, red giant, white dwarf.
let evolution = `<g opacity=".8" filter="url(#haze)"><path d="M49 105C35 76 72 45 93 66S92 117 67 124 39 134 49 105Z" fill="#7f68ad" opacity=".48"/><path d="M43 93C62 81 80 78 90 106L65 120Z" fill="#b382a5" opacity=".5"/></g><path d="M68 100C92 61 118 48 146 59S204 101 236 84 272 63 289 76" stroke="#b7a2c6" stroke-opacity=".27" stroke-dasharray="2 4"/>`;
evolution += `<circle cx="69" cy="99" r="18" fill="url(#light)"/>${dot(69, 99, 2.4, '#e8d1ef')}`;
evolution += `<circle cx="143" cy="59" r="35" fill="url(#light)"/><circle cx="143" cy="59" r="11" fill="url(#sun)"/>`;
evolution += `<circle cx="228" cy="91" r="49" fill="url(#giant-halo)"/><circle cx="228" cy="91" r="28" fill="url(#giant)"/><path d="M206 77C216 66 236 64 246 82M203 93C217 83 234 95 253 87M213 111C229 100 236 110 247 103" stroke="#f7c09d" stroke-opacity=".22" stroke-width="2"/>`;
evolution += `<g transform="translate(282 153) rotate(-22)"><ellipse rx="24" ry="17" stroke="#a5b7d5" stroke-opacity=".22" stroke-width="4"/><ellipse rx="18" ry="11" stroke="#aca4d3" stroke-opacity=".3" stroke-width="2"/><circle r="15" fill="url(#light)"/>${dot(0,0,3,'#e1e9fa')}</g><path d="M249 115q26 3 31 25" stroke="#b7a2c6" stroke-opacity=".3" stroke-dasharray="2 4"/>`;
const sun = gradient('sun', [['0','#fff0c8'],['.5','#e7ba75'],['1','#ac7059']], 'cx="35%" cy="30%" r="75%"');
await wrap('stars', 'Od mgławicy przez gwiazdę i czerwonego olbrzyma do białego karła', sun + gradient('giant', [['0','#edc1a0'],['.45','#ca8b72'],['1','#693c53']], 'cx="32%" cy="27%" r="80%"') + gradient('giant-halo', [['0','#d49479',.45],['.6','#a26a8d',.12],['1','#9d7192',0]]), evolution);

// Dust lanes and forming worlds embedded in a protoplanetary disk.
let disk = `<g transform="translate(181 103) rotate(-22)"><ellipse rx="114" ry="43" fill="url(#disk-dust)"/>`;
for (const r of [36,47,62,81,98,113]) disk += `<ellipse rx="${r}" ry="${n(r * .36)}" stroke="${r === 62 || r === 98 ? '#211828' : '#bca0c3'}" stroke-opacity="${r === 62 || r === 98 ? '.7' : '.3'}" stroke-width="${r === 62 || r === 98 ? 4 : 1.2}"/>`;
for (let i = 0; i < 240; i++) {
  const a = random() * Math.PI * 2, r = 30 + random() * 83;
  disk += dot(Math.cos(a) * r, Math.sin(a) * r * .36, .3 + random() * .65, i % 3 ? '#c1a3c6' : '#dfbea0', .1 + random() * .45);
}
disk += `<circle r="37" fill="url(#light)"/><circle r="8" fill="url(#sun)"/>${dot(65,20,5.5,'#9b8cb2')}${dot(-86,-10,3.8,'#be9b8b')}${dot(93,-18,2.4,'#98a2c3')}</g><path d="M150 76C157 66 177 63 191 69" stroke="#ead6d3" stroke-opacity=".3" stroke-width=".8"/>`;
await wrap('planets', 'Dysk pyłu i gazu z powstającymi planetami', sun + gradient('disk-dust', [['0','#e3b996',.6],['.25','#ae8299',.33],['.65','#a98bc0',.38],['1','#8d76ae',0]]), disk);

// Barred spiral: bulge, central bar, curved arms, knots and dark dust lanes.
let galaxy = `<g transform="translate(190 100) rotate(-26) scale(1 .61)"><ellipse rx="126" ry="95" fill="url(#galaxy-halo)"/>`;
for (let arm = 0; arm < 4; arm++) {
  let path = '', dust = '';
  for (let i = 0; i <= 105; i++) {
    const t = i / 105, a = arm * Math.PI / 2 + t * 4.7, r = 17 + t * 104;
    const x = Math.cos(a) * r, y = Math.sin(a) * r * .85;
    path += `${i ? 'L' : 'M'}${n(x)} ${n(y)}`;
    dust += `${i ? 'L' : 'M'}${n(Math.cos(a + .1) * (r + 4))} ${n(Math.sin(a + .1) * (r + 4) * .85)}`;
  }
  galaxy += `<path d="${path}" stroke="#927ebd" stroke-opacity=".15" stroke-width="12" filter="url(#haze)"/><path d="${path}" stroke="#bba6d4" stroke-opacity=".3" stroke-width="4"/><path d="${dust}" stroke="#241d36" stroke-opacity=".6" stroke-width="2"/>`;
  for (let i = 0; i < 160; i++) {
    const t = random(), a = arm * Math.PI / 2 + t * 4.7, r = 17 + t * 104;
    galaxy += dot(Math.cos(a) * r + (random() - .5) * 9, Math.sin(a) * r * .85 + (random() - .5) * 9, .3 + random() * .9, i % 7 === 0 ? '#e0b7c8' : '#c3c4e9', .2 + random() * .6);
  }
}
galaxy += `<ellipse rx="38" ry="22" fill="url(#light)"/><path d="M-23 0H23" stroke="#e1c4bc" stroke-opacity=".65" stroke-width="4" stroke-linecap="round"/><ellipse rx="10" ry="7" fill="url(#light)"/></g>`;
await wrap('milky-way', 'Galaktyka spiralna z poprzeczką, ramionami i pasmami pyłu', gradient('galaxy-halo', [['0','#dec5bf',.25],['.25','#a68abd',.17],['1','#8a78ae',0]]), galaxy);

// Eight planets in order; their sizes and orbital distances are illustrative.
let solar = `<g transform="translate(167 104) rotate(-26)">`;
const planets = [[24,-2.1,2,'#b4a6a2'],[35,.7,3.1,'#c7ae89'],[48,3.7,3.3,'#8faebf'],[61,1.9,2.8,'#bb887d'],[80,-.48,8.5,'#c3a78f'],[103,2.8,7,'#bea6ba'],[123,.8,4.4,'#9bbdc4'],[142,3.75,4.3,'#7c91bf']];
for (const [r,a,size,color] of planets) {
  solar += `<ellipse rx="${r}" ry="${n(r * .48)}" stroke="#b6a2cc" stroke-opacity=".2" stroke-width=".65"/>`;
  const x = Math.cos(a) * r, y = Math.sin(a) * r * .48;
  solar += `<g transform="translate(${n(x)} ${n(y)})"><circle r="${size}" fill="${color}"/>`;
  if (r === 80) solar += `<path d="M-7-2H7M-8 1H8M-5 4H5" stroke="#776176" stroke-opacity=".6" stroke-width="1.4"/>`;
  if (r === 103) solar += `<ellipse rx="12" ry="3.5" stroke="#d4c1c1" stroke-opacity=".7" stroke-width="1.5" transform="rotate(-8)"/>`;
  solar += `<path d="M0-${size}a${size} ${size} 0 0 1 0 ${size * 2}a${size * .72} ${size} 0 0 0 0-${size * 2}" fill="#151426" opacity=".42"/></g>`;
}
for (let i = 0; i < 85; i++) {
  const a = random() * Math.PI * 2, r = 68 + random() * 5;
  solar += dot(Math.cos(a) * r, Math.sin(a) * r * .48, .25 + random() * .4, '#c2abc7', .35);
}
solar += `<circle r="31" fill="url(#light)"/><circle r="11" fill="url(#sun)"/></g>`;
await wrap('solar-system', 'Słońce, osiem planet, orbity i pas planetoid', sun, solar);

// Stylised Earth with coastlines, ocean shading, cloud bands and atmospheric rim.
const land = `<path d="m155 46-13 8-2 8-10 3-4 14 8 8 6 1 3 9 10 5 7 11 8 2 4-9-6-10-10-8-3-10 8-7 10-1 6-7-3-8-10-3-3-10Zm28 4 11-2 9 6 13-1 9 5-2 7-14 3-2 8-10 3-6 7-8-6 4-10-9-5-3-8Zm-1 42 13-8 13 3 7 12-2 10-7 10-3 15-9 10-7-7 1-13-7-10-6-10Zm33-29 17-5 18 7 15 13-4 8-12-1-3 8-10-1-9 7-8-12-14-6Zm26 57 11-5 14 7 5 10-8 7-17-1-8-8Z"/>`;
let earth = `<circle cx="202" cy="99" r="76" fill="url(#earth-aura)"/><circle cx="202" cy="99" r="65" fill="url(#ocean)"/><g clip-path="url(#earth-clip)"><g fill="#789e9b" opacity=".85">${land}</g><g fill="none" stroke="#b3c0ab" stroke-width=".65" opacity=".4">${land}</g><path d="M159 45c16-16 64-12 83 1l-14 5-21-3-22 4Z" fill="#d5e0dc" opacity=".65"/><g stroke="#e3e3e7" stroke-linecap="round"><path d="M145 73c13-9 29-8 45-3s36 5 48-5M148 79c13-7 22-4 33-1M170 112c13-5 17 6 30 7s28-8 48-1M155 132c18 12 50 9 66 4M216 96c20-5 35 6 50-1" stroke-width="3" opacity=".32"/><path d="M151 62c10-4 21-4 30-1M197 81c13-1 21-7 31-5M166 123c11 7 18 7 29 5M211 147c19-1 32-10 42-10" stroke-width="1.4" opacity=".65"/></g><circle cx="202" cy="99" r="66" fill="url(#night)"/></g><circle cx="202" cy="99" r="65" stroke="#a6cedb" stroke-opacity=".55" stroke-width=".9"/><path d="M147 66a64 64 0 0 1 62-30" stroke="#c2dfe8" stroke-opacity=".8" stroke-width="1.5"/>`;
await wrap('earth', 'Ziemia z kontynentami, oceanami, atmosferą i pasmami chmur', `<clipPath id="earth-clip"><circle cx="202" cy="99" r="65"/></clipPath>` + gradient('ocean', [['0','#94bbcb'],['.25','#557f9d'],['.65','#294a68'],['1','#15263f']], 'cx="25%" cy="22%" r="85%"') + gradient('night', [['0','#080e21',0],['.55','#080e21',0],['1','#080e21',.85]], 'cx="20%" cy="25%" r="85%"') + gradient('earth-aura', [['0','#82b0c7',.3],['.83','#82b0c7',.15],['1','#82b0c7',0]]), earth);
// A quiet, spacious future: symbolic galaxies, not one predicted cosmic ending.
let future = `<ellipse cx="214" cy="88" rx="99" ry="70" fill="url(#future-glow)"/><g stroke="#aaa0c8" stroke-opacity=".15"><ellipse cx="213" cy="88" rx="70" ry="39" transform="rotate(-17 213 88)"/><ellipse cx="213" cy="88" rx="96" ry="55" transform="rotate(-17 213 88)"/></g>`;
for (const [cx, cy, radius, opacity] of [[214, 87, 43, .9], [116, 128, 18, .5], [289, 40, 10, .3]]) {
  future += `<g transform="translate(${cx} ${cy}) rotate(-18) scale(1 .52)" opacity="${opacity}">`;
  for (let arm = 0; arm < 3; arm++) for (let i = 0; i < 53; i++) {
    const r = 5 + i / 52 * radius, a = arm * Math.PI * 2 / 3 + Math.log(r / 5) * 1.4;
    future += dot(Math.cos(a) * r + (random() - .5) * 3, Math.sin(a) * r + (random() - .5) * 3, .35 + random() * .55, i % 4 ? '#b7a9ce' : '#d9bfa5', .2 + random() * .48);
  }
  future += `<circle r="15" fill="url(#light)"/>${dot(0, 0, 1.8, '#dbc7b2')}</g>`;
}
await wrap('future', 'Galaktyki na tle rozległej ciemnej przestrzeni', gradient('future-glow', [['0','#9b8cb5',.2],['1','#6c6388',0]]), future);
console.log('Created eight chapter illustrations.');
