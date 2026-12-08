/* ==========================================================================
   [8. UI - ARÈNE : LEÇON SUR LES TYPES]
   Mini-leçon en modale : schéma du triangle Flore > Marin > Faune > Flore, effet chiffré (+25 % / −25 %),
   puis 3 questions-réflexes (une par type d'ennemi). Ouverte par le bouton « 🧠 Types » de la préparation,
   par l'étape du guide de Tiki et après une défaite. Question tirée par GameEngine.arenaTypeQuiz (aucune règle ici).
   ========================================================================== */
Object.assign(UI, {
  _tl: { step: 0, order: [], ok: 0, picked: null },

  // Schéma : une flèche veut dire « bat »
  typeTriangleSvg() {
    const I = ARENA_DATA.TYPE_ICON, pos = { Flore: [110, 44], Marin: [188, 140], Faune: [32, 140] };
    const arrow = (a, b) => { const [x1, y1] = pos[a], [x2, y2] = pos[b], dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
      return `<line x1="${(x1 + ux * 26).toFixed(1)}" y1="${(y1 + uy * 26).toFixed(1)}" x2="${(x2 - ux * 30).toFixed(1)}" y2="${(y2 - uy * 30).toFixed(1)}" stroke="#2ef2e0" stroke-width="3" marker-end="url(#tl-head)"/>`; };
    const node = t => `<g><circle cx="${pos[t][0]}" cy="${pos[t][1]}" r="24" fill="rgba(5,18,30,0.92)" stroke="#2ef2e0" stroke-width="2"/><text x="${pos[t][0]}" y="${pos[t][1] + 7}" text-anchor="middle" font-size="22">${I[t]}</text><text x="${pos[t][0]}" y="${pos[t][1] + (t === 'Flore' ? -30 : 42)}" text-anchor="middle" font-size="13" font-weight="800" fill="#e6f4ff">${t}</text></g>`;
    return `<svg viewBox="0 0 220 190" class="tl-svg" role="img" aria-label="Flore bat Marin, Marin bat Faune, Faune bat Flore"><defs><marker id="tl-head" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#2ef2e0"/></marker></defs>
      ${Object.entries(ARENA_DATA.BEATS).map(([a, b]) => arrow(a, b)).join('')}${Object.keys(pos).map(node).join('')}</svg>`;
  },

  typesLesson() {
    state.seenTips.arenaTypes = true; Storage.save();
    const order = Object.keys(ARENA_DATA.BEATS).sort(() => Math.random() - 0.5);
    this._tl = { step: 0, order, ok: 0, picked: null };
    this.openModal('<div id="tl-root"></div>');
    this.tlRender();
  },

  tlRender() {
    const t = this._tl, root = document.getElementById('modal-box'), A = CONFIG.ARENA, I = ARENA_DATA.TYPE_ICON, B = ARENA_DATA.BEATS, pct = Math.round(A.TYPE_ADV * 100);
    const base = 20, up = Math.round(base * (1 + A.TYPE_ADV)), down = Math.round(base * (1 - A.TYPE_ADV));
    let html;
    if (t.step === 0) {
      html = `<div class="tl-lesson"><h3>🧠 Le triangle des types</h3>${this.typeTriangleSvg()}
        <p>Une flèche veut dire <strong>« bat »</strong> : 🌿 Flore bat 🌊 Marin, 🌊 Marin bat 🐾 Faune, 🐾 Faune bat 🌿 Flore.</p>
        <ul><li>Tu attaques un type que ton monstre bat : <strong>+${pct} %</strong> de dégâts (20 → <strong>${up}</strong>).</li>
          <li>Le type en face bat ton monstre : <strong>−${pct} %</strong> (20 → <strong>${down}</strong>).</li>
          <li>Même type, ou pas de flèche entre eux : dégâts normaux.</li></ul>
        <p class="tl-memo">💡 La forêt retient l’eau · l’océan engloutit les animaux · les animaux broutent les plantes.</p>
        <button type="button" class="btn btn-primary" id="tl-go" style="width:100%;">Je teste mes réflexes ▶</button></div>`;
    } else if (t.step <= t.order.length) {
      const foe = t.order[t.step - 1], q = GameEngine.arenaTypeQuiz(foe), done = t.picked !== null;
      html = `<div class="tl-lesson"><h3>🎯 Réflexe ${t.step} / ${t.order.length}</h3>
        <p>Ton adversaire est <strong>${I[foe]} ${foe}</strong>. Quel type de créature l’attaque avec <strong>avantage</strong> ?</p>
        <div class="tl-choices">${q.choices.map(c => `<button type="button" class="btn ${done ? (c === q.answer ? 'btn-primary' : c === t.picked ? 'btn-danger' : 'btn-ghost') : 'btn-ghost'}" data-tl-pick="${c}" ${done ? 'disabled' : ''}>${I[c]} ${c}</button>`).join('')}</div>
        ${done ? `<p class="${t.picked === q.answer ? 'tl-good' : 'tl-bad'}">${t.picked === q.answer ? '✅ Bravo !' : '❌ Pas tout à fait.'} ${I[q.answer]} ${q.answer} bat ${I[foe]} ${foe} : <strong>+${pct} %</strong> de dégâts (20 → ${up}).${t.picked !== q.answer ? ` ${I[t.picked]} ${t.picked} ${B[t.picked] === foe ? 'le bat' : B[foe] === t.picked ? `est battu par ${I[foe]} ${foe} : −${pct} %` : 'ne change rien'}.` : ''}</p>
          <button type="button" class="btn btn-primary" id="tl-next" style="width:100%;">${t.step < t.order.length ? 'Suivant ▶' : 'Terminer ▶'}</button>` : ''}</div>`;
    } else {
      html = `<div class="tl-lesson"><h3>${t.ok === t.order.length ? '🏆 Parfait !' : '👍 Bien joué !'}</h3>
        <p>${t.ok} bonne${t.ok > 1 ? 's' : ''} réponse${t.ok > 1 ? 's' : ''} sur ${t.order.length}.</p>${this.typeTriangleSvg()}
        <p>Dans l’Arène, regarde les <strong>▲ / ▼</strong> sur les vignettes : ils comptent pour toi les avantages et désavantages face aux adversaires.</p>
        <button type="button" class="btn btn-primary" id="tl-end" style="width:100%;">C’est parti !</button></div>`;
    }
    root.innerHTML = html;
    root.querySelectorAll('[data-tl-pick]').forEach(b => b.addEventListener('click', () => {
      AudioFX.play('click'); t.picked = b.dataset.tlPick;
      if (t.picked === GameEngine.arenaTypeQuiz(t.order[t.step - 1]).answer) t.ok++;
      this.tlRender();
    }));
    const go = id => { const el = document.getElementById(id); return el; };
    if (go('tl-go')) go('tl-go').addEventListener('click', () => { AudioFX.play('click'); t.step = 1; t.picked = null; this.tlRender(); });
    if (go('tl-next')) go('tl-next').addEventListener('click', () => { AudioFX.play('click'); t.step++; t.picked = null; this.tlRender(); });
    if (go('tl-end')) go('tl-end').addEventListener('click', () => { AudioFX.play('click'); this.closeModal(); });
  }
});
