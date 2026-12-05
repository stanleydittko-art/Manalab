/* ==========================================================================
   [5. ENGINE - COMPAGNON]
   Compagnon de départ : un spécimen unique, non fusionnable, avec un petit bonus de lien.
   Extension de GameEngine — ZÉRO accès au DOM.
   ========================================================================== */
Object.assign(GameEngine, {
  isCompanion(uid) { return !!uid && state.companion.uid === uid; },

  companionSpecimen() { return state.companion.uid ? state.specimens[state.companion.uid] || null : null; },

  // Valeur du bonus de lien de ce type ('dmg' | 'luck' | 'rest'), 0 si le compagnon n'en a pas ou n'existe pas
  companionBonus(kind) {
    const sp = this.companionSpecimen(), c = sp && CONFIG.COMPANION.CHOICES[sp.speciesId];
    return c && c.bonus === kind ? c.value : 0;
  },

  // Réserve disponible pour les fusions : le compagnon n'en fait jamais partie
  fusionReserve() { return this.getReserveSpecimens().filter(s => !this.isCompanion(s.uid)); },

  // Première attribution (intro ou ancienne partie) : crée le compagnon et le place en enclos si possible
  chooseCompanion(speciesId) {
    if (state.companion.uid && state.specimens[state.companion.uid]) return { ok: false, msg: 'Tu as déjà un compagnon.' };
    return this._makeCompanion(speciesId);
  },

  // Changement unique, contre des Éclats ; l'ancien compagnon devient un spécimen ordinaire
  changeCompanion(speciesId) {
    const C = CONFIG.COMPANION, cur = this.companionSpecimen();
    if (!cur) return this.chooseCompanion(speciesId);
    if (state.companion.changed) return { ok: false, msg: 'Tu as déjà changé de compagnon une fois.' };
    if (cur.speciesId === speciesId) return { ok: false, msg: 'C’est déjà ton compagnon.' };
    if (state.shards < C.CHANGE_COST) return { ok: false, msg: 'Pas assez d’Éclats.' };
    const r = this._makeCompanion(speciesId);
    if (!r.ok) return r;
    state.shards -= C.CHANGE_COST;
    state.companion.changed = true;
    this.emit('stateChanged', { areas: ['hud'] });
    return r;
  },

  _makeCompanion(speciesId) {
    if (!CONFIG.COMPANION.CHOICES[speciesId] || !SPECIES[speciesId]) return { ok: false, msg: 'Compagnon inconnu.' };
    const sp = this.createSpecimen(speciesId, false);
    state.companion.uid = sp.uid;
    state.companion.nick = '';
    const enc = state.enclosures.find(e => e.unlocked && e.slots.includes(null));
    if (enc) this.assignSpecimenToEnclosure(sp.uid, enc.id);
    this.emit('stateChanged', { areas: ['enclosures', 'hud', 'nav', 'journal', 'arena'] });
    return { ok: true, specimen: sp };
  },

  setCompanionNick(text) {
    if (!this.companionSpecimen()) return false;
    state.companion.nick = String(text || '').replace(/[<>&"]/g, '').trim().slice(0, CONFIG.COMPANION.NICK_MAX);
    return true;
  }
});
