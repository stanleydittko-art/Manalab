/* ==========================================================================
   [8. UI - TRAVERSÉE]
   Fenêtre de la Traversée : carte quadrillée recadrée sur la route (village → destination), puis 3 questions
   (distance réelle, durée, heure de départ avant la nuit). Mauvaise réponse : explication + tableau + autre variante.
   Règles et questions : js/5-engine-travel.js. Succès → GameEngine.travelComplete.
   ========================================================================== */
Object.assign(UI, {
  _tv: null,   // { id, step, tries, prev, q, route, onDone }

  // Carte du jeu recadrée sur la route : grille, carreaux parcourus (dorés), village et destination
  travelMapHtml(R) {
    const T = CONFIG.TRAVEL, C = T.CELL, W = MapArt.W, H = MapArt.H, rows = [R.from.r, R.to.r], cols = [R.from.c, R.to.c];
    const x0 = Math.max(0, (Math.min(...cols) - 2) * C), x1 = Math.min(W, (Math.max(...cols) + 3) * C), y0 = Math.max(0, (Math.min(...rows) - 2) * C), y1 = Math.min(H, (Math.max(...rows) + 3) * C);
    const w = x1 - x0, h = y1 - y0, ctr = (c, r) => ({ x: c * C + C / 2, y: r * C + C / 2 });
    const open = { lagoon: true, forest: true, plain: true, volcano: true }, pts = [R.from, ...R.cells].map(p => ctr(p.c, p.r)), s = ctr(R.from.c, R.from.r), e = ctr(R.to.c, R.to.r);
    const dest = (this.PLACES.find(p => p.id === R.id) || {}).icon || '📍';
    const route = `<svg class="map-svg tv-route" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      ${R.cells.map(p => `<rect x="${p.c * C}" y="${p.r * C}" width="${C}" height="${C}" rx="2"/>`).join('')}
      <polyline points="${pts.map(p => `${p.x},${p.y}`).join(' ')}"/>
      <text x="${s.x}" y="${s.y + 5}" text-anchor="middle" font-size="16">🛖</text><text x="${e.x}" y="${e.y + 5}" text-anchor="middle" font-size="16">${dest}</text></svg>`;
    return `<div class="tv-map" style="aspect-ratio:${w} / ${h};--r:${(w / h).toFixed(3)}"><div class="map-wrap grid" style="width:${(W / w * 100).toFixed(3)}%;margin-left:${(-x0 / w * 100).toFixed(3)}%;margin-top:${(-y0 / w * 100).toFixed(3)}%">
      ${MapArt.svg(open)}${this.mapGridSvg()}${route}</div>${this.mapScaleBarHtml(C / w * 100, R.id)}</div>`;
  },

  openTravel(id, onDone) {
    if (!CONFIG.TRAVEL.KM[id]) return;
    const R = GameEngine.travelRoute(id), name = CONFIG.TRAVEL.LABEL[id].the;
    this._tv = { id, step: 1, tries: 0, prev: null, q: null, route: R, onDone };
    this.openModal(`
      <div class="tv">
        <div class="tv-head"><strong>🧭 Traversée vers ${name}</strong><span id="tv-pill" class="biome-pill"></span></div>
        <p class="tv-lead">Tiki trace la route sur la carte. <strong>Chaque carreau</strong> a la même longueur réelle : à toi de passer de la carte à la réalité.</p>
        <p class="tv-terrain">${CONFIG.TRAVEL.LABEL[id].terrain}</p>
        ${this.travelMapHtml(R)}
        <div id="tv-body"></div>
      </div>`);
    if (state.seenTips.travel) this._travelAsk(); else this._travelIntro();
  },

  // 1re Traversée : Tiki explique la méthode en 3 phrases avant la première question
  _travelIntro() {
    const X = this._tv.route.km;
    document.getElementById('tv-pill').textContent = 'Méthode';
    document.getElementById('tv-body').innerHTML = `<div class="tv-intro"><span class="tiki" data-mood="happy">${Art.tiki()}</span><div>
      <p><strong>Une carte rétrécit la réalité.</strong> Ici, chaque <strong>carreau</strong> représente toujours la même distance : c’est l’<strong>échelle</strong> (1 carreau = ${String(X).replace('.', ',')} km).</p>
      <p>1️⃣ Je compte les carreaux de la route · 2️⃣ je les multiplie par l’échelle · 3️⃣ avec la vitesse, je trouve le temps de trajet, puis l’heure de départ.</p></div></div>
      <button type="button" class="btn btn-lg btn-primary" id="tv-start" data-lock style="width:100%;">C’est compris !</button>`;
    this.lockButtons(document.getElementById('tv-body'));
    document.getElementById('tv-start').addEventListener('click', () => { state.seenTips.travel = true; Storage.save(); this._travelAsk(); });
  },

  _travelAsk() {
    const t = this._tv, q = t.q = GameEngine.travelQuestion(t.id, t.step, t.tries, t.prev);
    document.getElementById('tv-pill').textContent = `Question ${t.step} / 3`;
    document.getElementById('tv-body').innerHTML = `
      <div class="quiz-question-box">${q.prompt}</div>
      <div class="quiz-choices">${q.choices.map((c, i) => `<button type="button" class="quiz-choice-btn" data-choice="${i}">${c}</button>`).join('')}</div>
      <div id="tv-fb" class="quiz-feedback"></div><div id="tv-next" class="tv-next"></div>`;
    document.querySelectorAll('#tv-body .quiz-choice-btn').forEach(b => b.addEventListener('click', () => this._travelPick(Number(b.dataset.choice))));
  },

  _travelPick(i) {
    const t = this._tv, q = t.q, ok = i === q.answerIndex, btns = document.querySelectorAll('#tv-body .quiz-choice-btn'), fb = document.getElementById('tv-fb'), nx = document.getElementById('tv-next');
    btns.forEach(b => { b.disabled = true; });
    btns[i].classList.add(ok ? 'correct' : 'wrong');
    if (!ok) btns[q.answerIndex].classList.add('correct');
    GameEngine.travelAnswer(ok);
    AudioFX.play(ok ? 'success' : 'error');
    const aid = !ok && q.aid ? this.methodBarHtml(MethodKit.scaffoldBar(q.aid, 'full')) : '';
    fb.className = `quiz-feedback show ${ok ? 'ok' : 'ko'}`;
    fb.innerHTML = `${ok ? '✅ Bien joué !' : '💡 Pas tout à fait. Voici la méthode :'} ${q.explain}${aid}`;
    setTimeout(() => nx.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 60);
    if (ok) {
      const last = t.step === 3;
      nx.innerHTML = `<button type="button" class="btn btn-lg btn-gold" id="tv-go">${last ? '🧭 Arriver à destination' : 'Question suivante →'}</button>`;
      document.getElementById('tv-go').addEventListener('click', () => { if (last) this._travelFinish(); else { t.prev = q.ctx; t.step++; t.tries = 0; this._travelAsk(); } });
    } else {
      nx.innerHTML = '<button type="button" class="btn btn-lg btn-primary" id="tv-retry">↻ Autre question du même type</button>';
      document.getElementById('tv-retry').addEventListener('click', () => { t.tries++; this._travelAsk(); });
    }
  },

  _travelFinish() {
    const t = this._tv, id = t.id, name = CONFIG.TRAVEL.LABEL[id].the;
    GameEngine.travelComplete(id); Storage.save();
    document.getElementById('tv-pill').textContent = '✔ Route tracée';
    document.getElementById('tv-body').innerHTML = `<div class="tv-done"><h3>🧭 ${name.charAt(0).toUpperCase() + name.slice(1)} est atteint !</h3>
      <p>Distance réelle, durée du trajet et heure de départ : tu as lu la carte comme un vrai navigateur.</p>
      <button type="button" class="btn btn-lg btn-gold" id="tv-end">Explorer</button></div>`;
    document.getElementById('tv-end').addEventListener('click', () => {
      this.closeModal(); this._tv = null;
      if (t.onDone) t.onDone(); else this.goToPlace(id);
      this.markDirty(['hud', 'nav', 'map', 'biome']); this.renderDirty();
    });
  },

  // Carte de la page Carte : une destination ouverte attend sa route
  travelCardHtml() {
    const id = GameEngine.travelPending();
    if (!id) return '';
    const name = CONFIG.TRAVEL.LABEL[id].the;
    return `<div class="tv-card"><span>🧭 <strong>Nouvelle destination : ${name}</strong><small>Trace la route avec l’échelle de la carte.</small></span>
      <button type="button" class="btn btn-sm btn-gold" data-action="travel-open" data-id="${id}">Tracer la route</button></div>`;
  }
});
