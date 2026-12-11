/* Simulation de l'économie des Éclats (outil de réglage, hors `node tests/run.js`) :  node tests/eco.js
   Estime la production passive (✦/h) à quelques étapes types et le temps de production nécessaire pour s'offrir chaque dépense.
   Sert à vérifier qu'aucune dépense n'est « gratuite » quand on règle CONFIG.ECONOMY / CONFIG.MARKET / CONFIG.BANK. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const mkEl = () => ({ style: {}, dataset: {}, classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } }, addEventListener() {}, appendChild() {},
  querySelector: () => mkEl(), querySelectorAll: () => [], textContent: '', innerHTML: '', remove() {}, click() {} });
const els = {}, store = {};
const ctx = { document: { getElementById: id => els[id] || (els[id] = mkEl()), querySelector: () => mkEl(), querySelectorAll: () => [], createElement: () => mkEl(), addEventListener() {}, documentElement: mkEl() },
  localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } }, console, setInterval() {}, setTimeout() {}, requestAnimationFrame() {}, navigator: {}, Math, Date, JSON };
ctx.window = ctx; ctx.addEventListener = () => {};
vm.createContext(ctx);
vm.runInContext(scripts.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n;\n') + '\n;this.__t = { Utils, CONFIG };', ctx);
const { Utils, CONFIG: C } = ctx.__t;

const rate = prod => Utils.specimenRate({ prod }, false);           // ✦/s d'un spécimen de production `prod`
const N = n => Math.round(n).toLocaleString('fr-FR');
// étape, production moyenne par spécimen, nombre de spécimens, boosts d'enclos (0..4), bonus de synergie
const STAGES = [['Début (3 communs du Lagon)', 4.7, 3, 0, 0], ['Milieu (6 rares/épiques)', 15, 6, 1, 0.25], ['Fin de la Forêt (9 épiques)', 31, 9, 2, 0.25], ['Fin (12 épiques/légendaires)', 50, 12, 4, 0.25]];
const sinks = [['Œuf du Lagon', C.BIOME_EGG_COST.lagoon || C.EGG_SHARD_COST], ['Œuf ciblé (type)', C.MARKET.PRICES.egg], ['Commande rare', C.ECONOMY.ORDER.rare], ['Commande épique', C.ECONOMY.ORDER.epic], ['Commande légendaire', C.ECONOMY.ORDER.legendary],
  ['Mana brut (1er achat)', C.ECONOMY.CONVERT.raw], ['Mana pur (1er achat)', C.ECONOMY.CONVERT.pure], ...C.BANK.UPGRADES.map((u, i) => [`Coffre agrandi n°${i + 1}`, u.cost])];

console.log('Production passive estimée (hors récompenses d\'exercice)\n');
const perHour = STAGES.map(([name, p, n, boost, syn]) => { const h = rate(p) * n * (1 + syn) * (1 + 0.2 * boost) * 3600; console.log(`${name.padEnd(36)} ${N(h).padStart(9)} ✦/h`); return h; });
console.log('\nHeures de production pour s\'offrir chaque dépense (réservoir plein à chaque fois, joueur actif)\n');
console.log('Dépense'.padEnd(26) + 'Prix'.padStart(9) + STAGES.map((s, i) => `étape ${i + 1}`.padStart(10)).join(''));
for (const [name, price] of sinks) console.log(name.padEnd(26) + N(price).padStart(9) + perHour.map(h => (price / h).toFixed(price / h < 0.1 ? 2 : 1).padStart(10)).join(''));
console.log('\nLecture : une dépense à 0,0 h est « gratuite » à cette étape ; à ≥ 1 h, elle demande un vrai choix.');
