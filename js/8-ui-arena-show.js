/* ==========================================================================
   [8. UI - ARÈNE : MISE EN SCÈNE]
   - arenaIntro()  : écran « VS » au début du combat (les deux premières créatures arrivent).
   - arenaFinale() : victoire (bonds, confettis, bannière) ou défaite (scène grisée) avant
     l'écran de bilan.
   Purement visuel. Toucher la scène passe l'animation ; en mouvement réduit, pas de
   déplacements ni de confettis (les bannières restent affichées un instant).
   ========================================================================== */
Object.assign(UI, {
  // Exécute une mise en scène en bloquant les actions et les rendus (ar.busy), comme arenaPlay
  async _asRun(job) {
    const ar = this._ar, root = document.getElementById('tab-arena');
    ar.busy = true; ar.skip = false;
    if (root) root.classList.add('arena-busy');
    try { await job(); } catch (err) { console.warn('Arène : mise en scène interrompue', err); }
    ar.busy = false; ar.skip = false;
    if (root) root.classList.remove('arena-busy');
  },

  arenaIntro() {
    return this._asRun(async () => {
      const f = this._ar.fight, sc = this._asEl('');
      if (!f || !sc) return;
      const me = f.team[f.front], foe = f.foes[f.foeFront], n = f.foes.length;
      const el = document.createElement('div');
      el.className = 'as-intro';
      el.innerHTML = `<div class="ai-side me"><div class="ai-fig">${Art.species(me.speciesId, me.chromatic)}</div><strong>${me.name}</strong></div>
        <div class="ai-vs">VS</div>
        <div class="ai-side foe"><div class="ai-fig">${this._unitArt(foe)}</div><strong>${foe.name}</strong></div>
        <div class="ai-diff">${f.boss ? `Boss · ${BIOMES[f.biome].short}` : `${ARENA_DATA.DIFF_LABEL[f.diff]} · ${BIOMES[f.biome].short} · ${n} ennemi${n > 1 ? 's' : ''}`}</div>`;
      sc.appendChild(el);
      AudioFX.play('fx_vs');
      const q = s => el.querySelector(s), keep = { fill: 'both' };
      this._asAnim(el, [{ opacity: 0 }, { opacity: 1 }], 220, { always: true, ...keep });
      this._asAnim(q('.ai-side.me'), [{ transform: 'translateX(-70%)', opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }], 480, keep);
      this._asAnim(q('.ai-side.foe'), [{ transform: 'translateX(70%)', opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }], 480, keep);
      this._asAnim(q('.ai-vs'), [{ transform: 'scale(3)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], 380, { delay: 250, ...keep });
      await this._asSleep(1700);
      await this._asAnim(el, [{ opacity: 1 }, { opacity: 0 }], 260, { always: true, fill: 'forwards' });
      el.remove();
    });
  },

  arenaFinale(won) {
    return this._asRun(async () => {
      const f = this._ar.fight, sc = this._asEl('');
      if (!f || !sc) return;
      AudioFX.play(won ? 'fx_win' : 'fx_lose');
      const b = document.createElement('div');
      b.className = 'as-banner ' + (won ? 'win' : 'lose');
      b.textContent = won ? '🏆 VICTOIRE !' : '💫 DÉFAITE…';
      sc.appendChild(b);
      sc.classList.add(won ? 'victory' : 'defeat');
      this._asAnim(b, [{ transform: 'translate(-50%,-50%) scale(0.2)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.2)', opacity: 1, offset: 0.6 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }], 520, { always: true, fill: 'both' });
      // Le gagnant saute de joie (3 bonds)
      const winner = this._asUnit(won ? 'me' : 'foe');
      this._asAnim(winner, [{ transform: 'translateY(0)' }, { transform: 'translateY(-22%)' }, { transform: 'translateY(0)' }], 480, { iterations: 3, easing: 'ease-in-out' });
      if (won && !this._asReduced()) {
        const W = sc.clientWidth, H = sc.clientHeight, emo = ['🎉', '✨', '🎊', '⭐'];
        for (let i = 0; i < 18; i++) {
          const x = W * (0.08 + Math.random() * 0.84), r = Math.random() * 360;
          this._asPiece('emo', emo[i % emo.length], { fontSize: '18px' },
            [{ opacity: 1, transform: this._asT(x, -12, 1, 0) }, { opacity: 1, transform: this._asT(x + (Math.random() - 0.5) * 50, H + 12, 1, r), offset: 0.9 }, { opacity: 0, transform: this._asT(x, H + 12, 1, r) }],
            1300 + Math.random() * 600, Math.random() * 500);
        }
      }
      await this._asSleep(1900);
    });
  }
});
