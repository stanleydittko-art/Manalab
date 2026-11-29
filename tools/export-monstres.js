/* Exporte les créatures du jeu en fichiers SVG + planche d'aperçu HTML : `node tools/export-monstres.js`
   Sert à retravailler le design des monstres hors du jeu (docs/monstres/). */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'docs', 'monstres');
fs.mkdirSync(path.join(out, 'svg'), { recursive: true });
const ctx = { console, window: {}, document: { getElementById: () => null } };
vm.createContext(ctx);
const src = ['js/1-config.js', 'js/2-data.js'].map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n;\n');
vm.runInContext(src + '\n;this.__t = { SPECIES_LIST, getSpeciesSVG, getGuardianSVG, getEggSVG };', ctx);
const T = ctx.__t;
const mascot = fs.readFileSync(path.join(root, 'js/8-ui-mascot.js'), 'utf8');
const m = mascot.match(/svg\(\) \{\s*return `([\s\S]*?)`;/);
const tiki = m ? m[1].replace('class="tiki-svg" ', '') : '';
const save = (name, svg) => fs.writeFileSync(path.join(out, 'svg', name + '.svg'), svg.trim() + '\n');
const rar = { common: '#22d39c', rare: '#38bdf8', epic: '#c084fc', legendary: '#facc15' };
let cards = '';
for (const s of T.SPECIES_LIST) {
  save(s.id, T.getSpeciesSVG(s.id, false));
  save(s.id + '_chromatique', T.getSpeciesSVG(s.id, true));
  cards += `<div class="c" style="border-color:${rar[s.rarity]}"><div class="p">${T.getSpeciesSVG(s.id, false)}</div><b>${s.name}</b><small>${s.rarity} · ${s.type}</small></div>`;
}
save('gardien_alpha', T.getGuardianSVG());
save('oeuf', T.getEggSVG(false));
save('oeuf_surcharge', T.getEggSVG(true));
if (tiki) save('tiki', tiki);
const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;background:#06121f;color:#e6fffa;font-family:sans-serif;padding:14px}h1{font-size:18px;margin:0 0 12px}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.c{border:2px solid;border-radius:14px;padding:8px;text-align:center;background:#0b1f33}
.p{height:130px}.p svg{width:100%;height:100%}b{display:block;font-size:13px}small{color:#8fb5c9;font-size:11px}</style>
<h1>ManaLab — planche des créatures (état actuel)</h1><div class="g">${cards}
<div class="c" style="border-color:#facc15"><div class="p">${T.getGuardianSVG()}</div><b>Gardien Alpha</b><small>boss</small></div>
<div class="c"><div class="p">${T.getEggSVG(false)}</div><b>Œuf mutant</b><small>œuf</small></div>
<div class="c"><div class="p">${T.getEggSVG(true)}</div><b>Œuf surchargé</b><small>œuf</small></div>
${tiki ? `<div class="c"><div class="p">${tiki}</div><b>Tiki</b><small>mascotte</small></div>` : ''}</div>`;
fs.writeFileSync(path.join(out, 'planche.html'), html);
console.log('Exporté :', fs.readdirSync(path.join(out, 'svg')).length, 'SVG');
