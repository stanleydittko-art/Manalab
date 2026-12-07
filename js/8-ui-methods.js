/* ==========================================================================
   [8. UI - MÉTHODES]
   Carnet de méthodes (onglet `methods`), leçon en 3 touches (schéma en barres à manipuler),
   offre de Tiki après une erreur, atelier de 4 questions. Aucune règle de jeu ici :
   tout passe par GameEngine.method* (js/5-engine-methods.js).
   ========================================================================== */
Object.assign(UI, {
  // --- Une barre (méthode de Singapour) : n parts ; `tap` = les parts se touchent ---
  // Alternative textuelle d'un schéma (lecteur d'écran) : « ? » devient « case à trouver »
  methodBarAlt(bar) {
    const L = (bar.labels || []).map(l => (l === '?' ? 'inconnu' : (l === '' || l == null ? 'vide' : l)));
    const t = bar.table;
    if (t) { const c = t.c; return `Tableau de proportionnalité. ${t.labels[0]} : ${L.slice(0, c).join(', ')}. ${t.labels[1]} : ${L.slice(c).join(', ')}.${t.ops && t.ops.length ? ` Opérations : ${t.ops.join(', ')}.` : ''}`; }
    if (bar.chart) return `Diagramme en barres, ${bar.n} barres : ${L.join(', ')}.${bar.chart.line ? ` Repère : ${bar.chart.line.label}.` : ''}`;
    return `Schéma en barre de ${bar.n} parties${bar.top ? ` (${String(bar.top).replace(/<[^>]*>/g, '')})` : ''} : ${L.join(', ')}. ${bar.lit.length} partie${bar.lit.length > 1 ? 's' : ''} colorée${bar.lit.length > 1 ? 's' : ''}.`;
  },

  methodBarHtml(bar, opts = {}) {
    const html = this._methodBarInner(bar, opts), alt = this.methodBarAlt(bar).replace(/"/g, '&quot;');
    return `<div role="group" aria-label="${alt}">${html}</div>`;
  },

  _methodBarInner(bar, opts = {}) {
    const sel = opts.selected || [];
    if (bar.table) return this.methodTableHtml(bar, opts);
    if (bar.chart) return this.methodChartHtml(bar, opts);
    const cells = Array.from({ length: bar.n }, (_, i) => {
      const seg = bar.segs ? bar.segs[i] : null;
      const cls = `mcell${bar.segs ? ' seg' : ''}${bar.lit.includes(i) ? ' lit' : ''}${sel.includes(i) ? ' sel' : ''}`;
      const lab = bar.labels[i] == null ? '' : bar.labels[i];
      const style = `--d:${i * 35}ms${seg ? `;flex-grow:${seg.w}` : ''}`;
      return opts.tap ? `<button type="button" class="${cls}" data-i="${i}" style="${style}">${lab}</button>` : `<div class="${cls}" style="${style}">${lab}</div>`;
    }).join('');
    return `<div class="mbar${bar.cols ? ' grid' : ''}" style="--n:${bar.n};--cols:${bar.cols || bar.n}">${bar.top ? `<div class="mbar-top">${bar.top}</div>` : ''}<div class="mbar-cells">${cells}</div></div>`;
  },

  // Diagramme en barres verticales (statistiques) : hauteurs proportionnelles, repère (moyenne), barres inconnues en pointillés
  methodChartHtml(bar, opts) {
    const ch = bar.chart, sel = opts.selected || [];
    const cols = Array.from({ length: bar.n }, (_, i) => {
      const cls = `mcol${bar.lit.includes(i) ? ' lit' : ''}${sel.includes(i) ? ' sel' : ''}${ch.unk.includes(i) ? ' unk' : ''}`;
      const inner = `<span class="mcol-v">${bar.labels[i] == null ? '' : bar.labels[i]}</span><span class="mcol-fill" style="height:${Math.max(6, Math.round(ch.hs[i] / ch.max * 100))}%"></span>`;
      return opts.tap ? `<button type="button" class="${cls}" data-i="${i}">${inner}</button>` : `<div class="${cls}">${inner}</div>`;
    }).join('');
    const line = ch.line ? `<div class="mchart-line" style="bottom:${Math.round(ch.line.v / ch.max * 100)}%"><span>${ch.line.label}</span></div>` : '';
    return `<div class="mbar">${bar.top ? `<div class="mbar-top">${bar.top}</div>` : ''}<div class="mchart${ch.hide ? ' hide' : ''}">${line}${cols}</div></div>`;
  },

  // Tableau à 2 lignes (proportionnalité, tableau de gains) : labels = ligne du haut puis ligne du bas
  methodTableHtml(bar, opts) {
    const t = bar.table, c = t.c, sel = opts.selected || [];
    const cols = `58px ${Array.from({ length: c }, (_, i) => (i ? '30px ' : '') + '1fr').join(' ')}`;
    const cell = i => {
      const cls = `mcell${bar.lit.includes(i) ? ' lit' : ''}${sel.includes(i) ? ' sel' : ''}${bar.labels[i] === '?' ? ' unk' : ''}`;
      const lab = bar.labels[i] == null ? '' : bar.labels[i];
      return opts.tap ? `<button type="button" class="${cls}" data-i="${i}">${lab}</button>` : `<div class="${cls}">${lab}</div>`;
    };
    const row = (r, label) => `<b class="mt-lab">${label}</b>${Array.from({ length: c }, (_, i) => (i ? `<span class="mt-gap">${(t.gaps || [])[i - 1] || ''}</span>` : '') + cell(r * c + i)).join('')}`;
    const ops = t.ops && t.ops.length ? `<span></span>${Array.from({ length: c }, (_, i) => (i ? `<span class="mt-op">${t.ops[i - 1] || ''}</span>` : '') + '<span></span>').join('')}` : '';
    const heads = t.heads ? `<span></span>${t.heads.map((h, i) => (i ? '<span></span>' : '') + `<span class="mt-head">${h}</span>`).join('')}` : '';
    return `<div class="mbar mtable" style="grid-template-columns:${cols}">${heads}${ops}${row(0, t.labels[0])}${row(1, t.labels[1])}</div>`;
  },

  // --- Leçon : 3 touches. `onDone(completed)` est appelé à la fin ou à la fermeture ---
  openMethodLesson(schema, onDone, opts = {}) {
    const id = opts.id || 'pct', steps = MethodKit.steps(schema);
    let i = 0, picked = [];
    const leave = (completed) => {
      if (completed) GameEngine.completeMethodLesson(id);
      if (onDone) onDone(completed); else { this.closeModal(); this.markDirty(['methods', 'nav']); this.renderDirty(); }
    };
    const draw = () => {
      const st = steps[i], a = st.act, tap = a.type === 'tap';
      picked = [];
      this.openModal(`
        <div class="ml">
          <div class="ml-head">
            <div class="ml-tiki">${Art.tiki(i === steps.length - 1 ? 'celebrate' : 'think')}</div>
            <div class="ml-dots" aria-label="Étape ${i + 1} sur ${steps.length}">${steps.map((_, k) => `<span class="${k <= i ? 'on' : ''}"></span>`).join('')}</div>
            <button type="button" class="ml-x" id="ml-close" aria-label="Fermer">✕</button>
          </div>
          <div class="ml-say">${st.say}</div>
          ${this.methodBarHtml(st.bars[0], { tap })}
          ${a.calc ? `<div class="ml-calc" id="ml-calc" aria-live="polite"><small>Calcul</small> <span>${MethodKit.calcLine(a.calc, [], a.need || 0)}</span></div>` : ''}
          <div class="ml-act">
            ${tap ? `<div class="ml-count" id="ml-count">0 / ${a.need} ${a.unit || 'part'}${a.need > 1 ? 's' : ''}</div>` : ''}
            <button type="button" class="btn btn-lg ${a.type === 'end' ? 'btn-gold' : 'btn-primary'}" id="ml-go" ${tap ? 'disabled' : ''}>
              ${a.type === 'btn' ? a.label : a.type === 'end' ? '✅ J’ai compris !' : 'Suivant ➜'}
            </button>
          </div>
        </div>`);
      document.getElementById('ml-close').addEventListener('click', () => leave(false));
      document.getElementById('ml-go').addEventListener('click', () => { AudioFX.play('click'); if (a.type === 'end') { AudioFX.play('correct'); leave(true); } else { i++; draw(); } });
      if (tap) {
        const go = document.getElementById('ml-go'), cnt = document.getElementById('ml-count');
        document.querySelectorAll('#modal-box .mcell[data-i], #modal-box .mcol[data-i]').forEach(cell => cell.addEventListener('click', () => {
          const k = Number(cell.dataset.i), at = picked.indexOf(k);
          if (at >= 0) picked.splice(at, 1);
          else if (a.ok && !a.ok.includes(k)) { cell.classList.add('shake'); setTimeout(() => cell.classList.remove('shake'), 400); return; }
          else if (picked.length < a.need) picked.push(k);
          else { cell.classList.add('shake'); setTimeout(() => cell.classList.remove('shake'), 400); return; }
          AudioFX.play('click');
          cell.classList.toggle('sel', picked.includes(k));
          cnt.textContent = `${picked.length} / ${a.need} ${a.unit || 'part'}${a.need > 1 ? 's' : ''}`;
          go.disabled = picked.length !== a.need;
          cnt.classList.toggle('ok', picked.length === a.need);
          const cl = document.querySelector('#ml-calc span');
          if (cl) { cl.textContent = MethodKit.calcLine(a.calc, picked, a.need); cl.parentNode.classList.toggle('ok', picked.length === a.need); }
        }));
      }
    };
    draw();
  },

  // --- Bilan de fin de combat : Tiki a gardé les erreurs à méthode (jamais d'interruption pendant l'action) ---
  methodDeferCardHtml() {
    const list = GameEngine.methodDeferred();
    if (!list.length) return '';
    return `<div class="moffer-bubble defer-card">
      <div class="mb-tiki">${Art.tiki('think')}</div>
      <div class="mb-body"><div class="mb-hook">Tiki a repéré ${list.length} erreur${list.length > 1 ? 's' : ''} pendant le combat. On les revoit en 30 secondes ?</div>
        <div class="mb-btns defer-btns">${list.map((d, i) => `<button type="button" class="btn btn-sm btn-primary" data-action="meth-defer" data-i="${i}">${METHODS[d.method].icon} ${METHODS[d.method].lessons[d.schema.k] || METHODS[d.method].name}</button>`).join('')}</div></div>
    </div>`;
  },

  // --- Après une erreur sur une question à méthode : le jeu attend (pas de fermeture automatique) ---
  methodAfterError(question, proceed) {
    const id = question.method, hooks = METHODS[id].hooks, hook = () => `« ${ExerciseGenerators._pick(hooks)} »`;
    const lesson = () => this.openMethodLesson(question.schema, () => proceed(), { id });
    const kind = GameEngine.methodOffer(question);   // 'full' | 'bubble' | null (dosé par le moteur)

    if (kind === 'full') {   // 1re erreur de la partie : Tiki en plein écran (une seule fois)
      this.openModal(`
        <div class="moffer">
          <div class="moffer-tiki">${Art.tiki('point')}</div>
          <div class="moffer-hook">${hook()}</div>
          <div class="moffer-ans">❌ Bonne réponse : <strong>${question.choices[question.answerIndex]}</strong><small>${question.explain}</small></div>
          <button type="button" class="btn btn-lg btn-primary" id="moffer-yes">🔍 Montre-moi !</button>
          <button type="button" class="btn btn-sm btn-ghost" id="moffer-no">Passer</button>
        </div>`);
      document.getElementById('moffer-yes').addEventListener('click', () => { GameEngine.methodOfferAnswer(id, true); lesson(); });
      document.getElementById('moffer-no').addEventListener('click', () => { GameEngine.methodOfferAnswer(id, false); proceed(); });
      return;
    }

    const box = document.getElementById('modal-box');
    box.insertAdjacentHTML('beforeend', `
      <div id="mq-extra" class="mq-extra">
        ${kind === 'bubble' ? `<div class="moffer-bubble" id="mq-bubble">
          <div class="mb-tiki">${Art.tiki('think')}</div>
          <div class="mb-body"><div class="mb-hook">${hook()}</div>
            <div class="mb-btns"><button type="button" class="btn btn-sm btn-primary" id="mq-yes">🔍 Montre-moi</button><button type="button" class="btn btn-sm btn-ghost" id="mq-no">Passer</button></div></div>
        </div>` : ''}
        <button type="button" class="btn btn-lg btn-primary mq-go" id="mq-go">Continuer ➜</button>
        <button type="button" class="mq-link" id="mq-help" ${kind === 'bubble' ? 'hidden' : ''}>🦎 Tiki m’explique</button>
      </div>`);
    document.getElementById('mq-go').addEventListener('click', () => proceed());
    document.getElementById('mq-help').addEventListener('click', lesson);
    if (kind === 'bubble') {
      document.getElementById('mq-yes').addEventListener('click', () => { GameEngine.methodOfferAnswer(id, true); lesson(); });
      document.getElementById('mq-no').addEventListener('click', () => {
        GameEngine.methodOfferAnswer(id, false);
        document.getElementById('mq-bubble').remove();
        document.getElementById('mq-help').hidden = false;
      });
    }
  },

  // --- Atelier : 4 questions, l'aide s'estompe (schéma complet → à moitié → rien → autre contexte) ---
  openMethodWorkshop(id) {
    const qs = GameEngine.methodWorkshop(id), W = CONFIG.METHODS.WORKSHOP_PASS;
    const LABEL = { full: 'Avec le schéma complet', half: 'Schéma à moitié', none: 'À toi de jouer', transfer: 'Autre situation' };
    let i = 0, ok = 0;
    const next = () => {
      if (i >= qs.length) return result();
      const q = qs[i], hasBar = q.scaffold === 'full' || q.scaffold === 'half', done = { v: false };
      this.openModal(`
        <div class="mw">
          <div class="mw-head"><span class="biome-pill">🎓 Atelier · ${i + 1} / ${qs.length}</span><span class="mw-lvl">${LABEL[q.scaffold]}</span>
            <button type="button" class="ml-x" id="mw-close" aria-label="Fermer">✕</button></div>
          <div id="mw-bar">${hasBar ? this.methodBarHtml(MethodKit.scaffoldBar(q.schema, q.scaffold)) : ''}</div>
          <div class="quiz-question-box">${q.prompt}</div>
          <div class="quiz-choices">${q.choices.map((c, k) => `<button type="button" class="quiz-choice-btn" data-choice="${k}">${c}</button>`).join('')}</div>
          ${!hasBar ? '<button type="button" class="mq-link" id="mw-hint">💡 Indice : montre-moi le schéma</button>' : ''}
          <div id="mw-fb" class="quiz-feedback"></div>
          <button type="button" class="btn btn-lg btn-primary mq-go" id="mw-next" hidden>${i + 1 >= qs.length ? 'Voir mon résultat' : 'Suite ➜'}</button>
        </div>`);
      document.getElementById('mw-close').addEventListener('click', () => { this.closeModal(); this.markDirty(['methods']); this.renderDirty(); });
      const hint = document.getElementById('mw-hint');
      if (hint) hint.addEventListener('click', () => { document.getElementById('mw-bar').innerHTML = this.methodBarHtml(MethodKit.scaffoldBar(q.schema, 'half')); hint.remove(); });
      document.querySelectorAll('#modal-box .quiz-choice-btn').forEach(btn => btn.addEventListener('click', () => {
        if (done.v) return;
        done.v = true;
        const right = Number(btn.dataset.choice) === q.answerIndex;
        if (right) ok++; else btn.classList.add('wrong');
        document.querySelectorAll('#modal-box .quiz-choice-btn').forEach((b, k) => { b.disabled = true; if (k === q.answerIndex) b.classList.add('correct'); });
        const fb = document.getElementById('mw-fb');
        fb.className = `quiz-feedback show ${right ? 'ok' : 'ko'}`;
        fb.innerHTML = `${right ? '✅ <strong>Bravo !</strong>' : '❌ <strong>Pas tout à fait.</strong>'} ${q.explain}`;
        AudioFX.play(right ? 'correct' : 'wrong');
        const nx = document.getElementById('mw-next');
        nx.hidden = false;
        nx.addEventListener('click', () => { i++; next(); });
      }));
    };
    const result = () => {
      const r = GameEngine.finishMethodWorkshop(id, ok);
      this.openModal(`
        <div class="mw-result">
          <div class="moffer-tiki">${Art.tiki(r.passed ? 'celebrate' : 'happy')}</div>
          <h2>${r.passed ? (r.fresh ? '★ Argent débloqué !' : 'Atelier réussi !') : 'Presque !'}</h2>
          <div class="mw-score">${ok} / ${qs.length}</div>
          <p>${r.passed ? 'Tu maîtrises « ${METHODS[id].name} ». Continue à t’en servir en jeu pour viser l’or !' : `Il faut ${W} bonnes réponses sur ${qs.length}. Revois la leçon, puis réessaie : les questions changent à chaque fois.`}</p>
          <button type="button" class="btn btn-lg btn-primary" id="mw-again">${r.passed ? '↻ Refaire un atelier' : '↻ Réessayer'}</button>
          <button type="button" class="btn btn-sm btn-ghost" id="mw-end">Changer de compétence</button>
        </div>`);
      document.getElementById('mw-again').addEventListener('click', () => this.openMethodWorkshop(id));
      document.getElementById('mw-end').addEventListener('click', () => { this.closeModal(); this.markDirty(['methods', 'nav']); this.renderDirty(); });
    };
    next();
  },

  // --- Onglet Carnet de méthodes ---
  methodPerkText(id) {
    const p = GameEngine.methodPerkInfo(id), v = p && p.value;
    return { recycleBonus: `recyclage : bonus de calcul +${CONFIG.RECYCLE.BONUS_PCT + v} % au lieu de +${CONFIG.RECYCLE.BONUS_PCT} %`, eggDiscount: `œufs ${v} % moins chers`,
      kitchenDiscount: `ingrédients de la Cuisine ${v} % moins chers`, planBoost: `Plan de bataille +${v} % plus efficace` }[p && p.key] || '';
  },
  _mcOpen: null, _mcAll: false,   // fiche ouverte du Carnet, liste complète des paliers
  renderMethods() {
    const c = document.getElementById('tab-methods');
    const stars = GameEngine.methodTotalStars(), max = GameEngine.methodMaxStars(), M = CONFIG.METHODS;
    const ms = GameEngine.methodMilestones(), nextMs = ms.find(m => m.status === 'locked');
    const rewardTxt = m => [m.shards ? `${m.shards} ✦` : '', ...Object.keys(m.mana || {}).map(k => `${m.mana[k]} ${{ raw: '●', pure: '◆', prismatic: '★' }[k]}`)].filter(Boolean).join(' · ');
    const msRow = m => `
      <div class="ms-row ${m.status}">
        <span class="ms-star">★ ${m.stars}</span>
        <span class="ms-info"><strong>${m.label}</strong><small>${rewardTxt(m)}</small></span>
        ${m.status === 'ready' ? `<button type="button" class="btn btn-sm btn-gold" data-ms="${m.idx}">🎁 Réclamer</button>` : m.status === 'claimed' ? '<span class="ms-done">✅</span>' : '<span class="ms-lock">🔒</span>'}
      </div>`;
    const claimed = ms.filter(m => m.status === 'claimed').length;
    const shown = this._mcAll ? ms : ms.filter(m => m.status === 'ready' || m === nextMs);   // compact : à réclamer + prochain palier
    const msHtml = `${!this._mcAll && claimed ? `<div class="ms-claimed">✅ ${claimed} récompense${claimed > 1 ? 's' : ''} déjà reçue${claimed > 1 ? 's' : ''}</div>` : ''}${shown.map(msRow).join('')}
      <button type="button" class="mq-link" id="ms-toggle">${this._mcAll ? 'Réduire la liste' : `Voir les ${ms.length} paliers`}</button>`;

    const cards = Object.keys(METHODS).map(id => {
      const me = METHODS[id], m = state.methods[id], right = m.recent.reduce((a, b) => a + b, 0), open = this._mcOpen === id, st = GameEngine.methodStars(id);
      const row = (done, txt) => `<div class="mc-cond ${done ? 'done' : ''}">${done ? '★' : '☆'} ${txt}</div>`;
      return `
      <div class="panel method-card${open ? ' open' : ''}">
        <button type="button" class="mc-head" data-open="${id}" aria-expanded="${open}">
          <span class="mc-ic">${me.icon}</span><span class="mc-name"><strong>${me.name}</strong><small>${me.tagline}</small></span>
          <span class="mc-stars">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span><span class="mc-chev">${open ? '▲' : '▼'}</span>
        </button>
        ${open ? `
        <div class="mc-recap"><div class="mc-title">À retenir</div><ol>${me.recap.map(t => `<li>${t}</li>`).join('')}</ol></div>
        <div class="mc-title">Leçons (3 touches)</div>
        <div class="mc-lessons">${Object.keys(me.lessons).map(k => `<button type="button" class="btn btn-sm" data-lesson="${id}:${k}">▶ ${me.lessons[k]}</button>`).join('')}</div>
        <div class="mc-conds">
          ${row(m.lesson, 'Bronze : suivre une leçon')}
          ${row(m.workshop, `Argent : ${M.WORKSHOP_PASS} bonnes réponses sur 4 à l’atelier`)}
          ${row(m.gold, `Or : ${M.GOLD_CORRECT} bonnes sur ${M.GOLD_WINDOW} en jeu (${right} / ${M.GOLD_WINDOW} récentes)`)}
        </div>
        <div class="mc-perk ${m.gold ? 'on' : ''}">🎁 Avantage à l’or : ${this.methodPerkText(id)} <small>${m.gold ? '(actif)' : '(à débloquer)'}</small></div>` : ''}
      </div>`;
    }).join('');

    c.innerHTML = `
      <div class="panel">
        <div class="panel-header"><div><div class="panel-title">📐 Carnet de méthodes</div></div><span class="biome-pill">★ ${stars} / ${max}</span></div>
        <div class="mc-prog"><div class="mc-prog-fill" style="width:${max ? Math.round(stars / max * 100) : 0}%"></div></div>
        <p class="mc-next">${nextMs ? `Prochaine récompense : <strong>${nextMs.label}</strong> à ${nextMs.stars} ★` : 'Toutes les récompenses sont à toi, bravo !'}</p>
        ${msHtml}
      </div>
      <div class="panel">
        <div class="panel-header"><div class="panel-title">🎓 Atelier</div><span class="biome-pill">4 questions</span></div>
        <p class="mc-next">Facultatif. Choisis la compétence à travailler : 4 questions, l’aide du schéma s’estompe peu à peu. ${M.WORKSHOP_PASS} bonnes réponses = ★ argent.</p>
        ${Object.keys(METHODS).map(id => `<button type="button" class="btn btn-lg ws-pick" data-workshop="${id}"><span class="ws-ic">${METHODS[id].icon}</span><span class="ws-txt"><strong>${METHODS[id].name}</strong><small>${state.methods[id].workshop ? '★ Argent · ' : ''}${state.methods[id].best ? `record ${state.methods[id].best}/4` : 'pas encore tenté'}</small></span><span>▶</span></button>`).join('')}
      </div>
      <div class="mc-section">📚 Mes méthodes <small>touche une fiche pour l’ouvrir</small></div>
      ${cards}`;
    const again = () => { this.markDirty(['methods']); this.renderDirty(); };
    c.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => { AudioFX.play('click'); this._mcOpen = this._mcOpen === b.dataset.open ? null : b.dataset.open; again(); }));
    const tg = document.getElementById('ms-toggle');
    if (tg) tg.addEventListener('click', () => { this._mcAll = !this._mcAll; again(); });

    c.querySelectorAll('[data-ms]').forEach(b => b.addEventListener('click', () => {
      const r = GameEngine.claimMethodMilestone(Number(b.dataset.ms));
      if (r.ok) { AudioFX.play('correct'); this.markDirty(['methods', 'hud', 'nav']); this.renderDirty(); }
    }));
    c.querySelectorAll('[data-lesson]').forEach(b => b.addEventListener('click', () => {
      const [id, kind] = b.dataset.lesson.split(':');
      AudioFX.play('click');
      this.openMethodLesson(MethodKit.sample(kind), undefined, { id });
    }));
    c.querySelectorAll('[data-workshop]').forEach(b => b.addEventListener('click', () => { AudioFX.play('click'); this.openMethodWorkshop(b.dataset.workshop); }));
  }
});
