/* Exporte toutes les familles de questions du jeu dans docs/questions.md (lecture à plat).
   Usage : `node tools/export-questions.js`. Les questions sont GÉNÉRÉES (nombres tirés au hasard) :
   le fichier donne, pour chaque modèle, quelques exemples et le nombre approximatif de variantes. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const mkEl = () => ({ style: {}, dataset: {}, classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
  addEventListener() {}, appendChild() {}, querySelector: () => mkEl(), textContent: '', innerHTML: '', remove() {}, click() {} });
const els = {}, store = {};
const ctx = { document: { getElementById: id => els[id] || (els[id] = mkEl()), querySelector: () => mkEl(), querySelectorAll: () => [],
    createElement: () => mkEl(), addEventListener() {}, documentElement: mkEl() },
  localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } },
  console: { log() {}, warn() {}, error() {} }, setInterval() {}, setTimeout() {}, requestAnimationFrame() {}, navigator: {}, Math, Date, JSON };
ctx.window = ctx; ctx.addEventListener = () => {};
vm.createContext(ctx);
vm.runInContext(scripts.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n;\n') +
  '\n;this.__t = { CONFIG, ExerciseGenerators, GameEngine, ARENA_DATA, MARKET_DATA, state: () => state };', ctx);
const T = ctx.__t, EG = T.ExerciseGenerators, G = T.GameEngine;

const clean = s => String(s).replace(/<br\s*\/?>/g, ' / ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const CAT = { calcul: '🧮 Calcul', pourcentage: '％ Pourcentages', proba: '🎲 Probabilités', stats: '📊 Statistiques', propor: '⚖️ Proportionnalité' };
const GRADE = { 1: '6e', 2: '5e', 3: '4e', 4: '3e' };
const DIFF = { easy: 'Facile', medium: 'Moyen', hard: 'Difficile' };
const fmtQ = q => {
  const good = clean(q.choices[q.answerIndex]), others = q.choices.filter((_, i) => i !== q.answerIndex).map(clean).join(' · ');
  return `- **${clean(q.prompt)}**\n  - ✅ ${good} — autres choix : ${others}\n  - 💡 ${clean(q.explain)}\n`;
};
// n exemples distincts d'une fabrique de questions ; renvoie aussi le nombre de variantes observées sur 400 tirages
const sample = (make, n = 3) => {
  const seen = new Map();
  for (let i = 0; i < 400; i++) { try { const q = make(); if (q && !seen.has(q.prompt)) seen.set(q.prompt, q); } catch (e) { /* ignoré */ } }
  return { list: [...seen.values()].slice(0, n), variants: seen.size };
};
const kindQuestion = (k, diff) => { const raw = k.make(EG), b = EG._buildChoices(raw.val, raw.unit, raw.deltas);
  return { prompt: raw.prompt, choices: b.choices, answerIndex: b.answerIndex, explain: raw.explain }; };

let out = `# Base des questions de ManaLab

> Fichier **généré** par \`node tools/export-questions.js\` — ne pas modifier à la main.
> Les questions sont fabriquées par des **modèles** (les nombres changent à chaque fois) : chaque modèle montre ici ${3} exemples
> et le nombre de variantes observées (« ≥ 400 » = plus de 400 tirages différents). Le **niveau** est la classe minimale du modèle (réglage enseignant : 6e, 5e, 4e, 3e).
> Sources : \`js/2-exercises.js\`, \`js/2-exercises-plus.js\` (modèles), \`js/5-engine-bossfight.js\`, \`js/5-engine-arena.js\`, \`js/5-engine-market.js\`, \`js/5-engine-companion.js\` (questions de jeu).

`;
// --- Sommaire chiffré
const count = {};
for (const diff of ['easy', 'medium', 'hard']) for (const k of EG.KINDS[diff]) { count[k.cat] = count[k.cat] || { easy: 0, medium: 0, hard: 0 }; count[k.cat][diff]++; }
out += `## Sommaire : nombre de modèles par compétence\n\n| Compétence | Facile | Moyen | Difficile | Total |\n|---|---|---|---|---|\n`;
let total = 0;
for (const c of Object.keys(CAT)) { const x = count[c] || { easy: 0, medium: 0, hard: 0 }, t = x.easy + x.medium + x.hard; total += t; out += `| ${CAT[c]} | ${x.easy} | ${x.medium} | ${x.hard} | ${t} |\n`; }
out += `| **Total** | | | | **${total}** |\n\n`;

// --- Partie 1 : exercices
out += `---\n\n# Partie 1 — Exercices et épreuves (modèles)\n\nUtilisés par l'onglet Exercices, le flash-quiz, les points faibles des boss, la fin cachée et le Marché.\n\n`;
for (const c of Object.keys(CAT)) {
  out += `## ${CAT[c]}\n\n`;
  for (const diff of ['easy', 'medium', 'hard']) {
    const kinds = EG.KINDS[diff].filter(k => k.cat === c);
    if (!kinds.length) continue;
    out += `### ${DIFF[diff]}\n\n`;
    kinds.forEach((k, i) => {
      const s = sample(() => kindQuestion(k, diff));
      out += `#### ${CAT[c].split(' ')[0]} ${DIFF[diff]} n°${i + 1} · dès la ${GRADE[k.grade]} · ${s.variants >= 400 ? '≥ 400' : s.variants} variantes\n\n${s.list.map(fmtQ).join('')}\n`;
    });
  }
}

// --- Partie 2 : questions de jeu
out += `---\n\n# Partie 2 — Questions intégrées aux mécaniques\n\n`;
const sec = (title, where, make, n = 3) => { const s = sample(make, n); out += `## ${title}\n\n*${where} · ${s.variants >= 400 ? '≥ 400' : s.variants} variantes*\n\n${s.list.map(fmtQ).join('')}\n`; };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const fake = () => ({ power: rnd(8, 30) });
sec('🧮 Plan de bataille des boss (moyenne de l\'équipe)', 'js/5-engine-bossfight.js › bossPlanQuestion', () => G.bossPlanQuestion([fake(), fake(), fake()]));
for (const [id, kind, rage] of [['lagoon', 'moyenne', 'Flore'], ['forest', 'comparer des fractions', 'Faune'], ['plain', 'médiane', 'Marin']]) {
  sec(`🧠 Analyse du boss en rage — ${id === 'lagoon' ? 'Lagon' : id === 'forest' ? 'Forêt' : 'Plaine'} (${kind})`, 'js/5-engine-bossfight.js › bossAnalysisQuestion',
    () => G.bossAnalysisQuestion({ boss: { id, rage: { weak: rage }, phase: 0 } }), 3);
}
for (const [diff, lab] of [['easy', 'Facile'], ['medium', 'Moyen'], ['hard', 'Difficile']]) {
  sec(`🏟️ Plan de bataille de l'Arène — ${lab}`, 'js/5-engine-arena.js › arenaPlanQuestion',
    () => G.arenaPlanQuestion([fake(), fake(), fake()], [fake(), fake(), fake()], diff), 4);
}
const items = Object.keys(T.MARKET_DATA.ITEMS || {}).filter(id => G.marketPrice(id) !== null);
sec('🏷️ Caisse du Marché (soldes du jour)', 'js/5-engine-market.js › marketQuestion', () => { const id = items[rnd(0, items.length - 1)]; return G.marketQuestion(id, T.CONFIG.MARKET.SALE_PCTS[rnd(0, T.CONFIG.MARKET.SALE_PCTS.length - 1)]); });
sec('🐾 Évolution du compagnon (probabilités composées)', 'js/5-engine-companion.js › companionEvoQuestion', () => G.companionEvoQuestion(), 5);
out += `## 🍳 Cuisine de Tiki, 🎲 Arène, fusion risquée, incubateur\n\nPas de question à choix : le joueur **calcule et agit** (proportions de la recette, espérance des attaques, 65 % de la fusion, probabilités d'éclosion). Voir \`AGENT.md\`.\n\n`;
out += `## 🔒 Fin cachée C et épreuves des compagnons\n\nElles reprennent les modèles de la Partie 1 : probabilités pour la fin C et le compagnon Ha'ari, statistiques pour Ma'o, proportionnalité pour Véri (\`ExerciseGenerators.forCat\`).\n`;
fs.writeFileSync(path.join(root, 'docs', 'questions.md'), out);
console.log(`docs/questions.md écrit (${total} modèles d'exercices, ${out.split('\n').length} lignes)`);
