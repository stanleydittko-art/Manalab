/* ==========================================================================
   [8. UI - CARTE]
   Écran principal : la carte de l'île de Fenua. Chaque lieu regroupe une partie
   du jeu (Labo : incubateur, exercices, fusion, ManaDex, journal ; Lagon : enclos ;
   Volcan : Gardien). Aucune règle de jeu ici : navigation et lecture de `state`.
   ========================================================================== */
Object.assign(UI, {
  // Onglet -> lieu (sert à n'afficher que la navigation du lieu courant)
  PLACE_OF: { map: 'map', enclosures: 'lagoon', incubator: 'lab', exercises: 'lab', fusion: 'lab', manadex: 'lab', journal: 'lab' },
  lastLabTab: null,
  _mapSig: '',

  PLACES: [
    { id: 'lab', icon: '🔬', label: 'Labo' },
    { id: 'lagoon', icon: '🏝️', label: 'Lagon' },
    { id: 'forest', icon: '🌿', label: 'Forêt', sub: '🔒 Bientôt' },
    { id: 'plain', icon: '⛰️', label: 'Plaine', sub: '🔒 Bientôt' },
    { id: 'volcano', icon: '🌋', label: 'Volcan', sub: 'Gardien' }
  ],

  placeOfTab(tab) { return tab === 'guardian' ? 'volcano' : (this.PLACE_OF[tab] || null); },

  // Appelé à chaque changement d'onglet : lieu courant pour le CSS, mémoire du dernier onglet du Labo
  applyPlace(tabName) {
    const place = this.PLACE_OF[tabName] || 'lab';
    document.documentElement.dataset.place = place;
    if (place === 'lab') this.lastLabTab = tabName;
  },

  // État d'un lieu : open | locked | soon | done, et pastille d'alerte
  placeInfo(id) {
    const readyEggs = state.incubators.filter(i => i.unlocked && i.egg && i.egg.remainingSec <= 0).length;
    switch (id) {
      case 'lab': return { status: 'open', badge: readyEggs + GameEngine.getFusableGroups().length + Story.unreadCount() };
      case 'lagoon': {
        const unstable = state.enclosures.filter(e => e.unlocked && e.unstable).length;
        const alert = GameEngine.isReservoirAlert() || GameEngine.isReservoirWorth() ? 1 : 0;
        return { status: state.unlocked.enclosures ? 'open' : 'locked', badge: unstable + alert };
      }
      case 'volcano':
        return { status: state.meteor.done ? 'done' : (state.unlocked.guardian ? 'open' : 'locked'), badge: state.guardianDefeated && !state.meteor.done ? 1 : 0 };
      default: return { status: 'soon', badge: 0 };
    }
  },

  goToPlace(id) {
    const info = this.placeInfo(id);
    if (id === 'lab') {
      this.switchTab(this.lastLabTab || 'incubator');
    } else if (id === 'lagoon') {
      this.goToTab('enclosures');
    } else if (id === 'volcano') {
      this.goToTab('guardian');
    } else if (info.status === 'soon') {
      this.showToast('🔒 Ce biome n’est pas encore ouvert. Reviens bientôt !', 'cyan');
    }
  },

  mapSignature() {
    const ids = this.PLACES.map(p => { const i = this.placeInfo(p.id); return `${i.status}${i.badge}`; });
    const m = GameEngine.getMission();
    return ids.join('|') + (m ? this.placeOfTab(m.tab) : '');
  },

  renderMap() {
    const container = document.getElementById('tab-map');
    const open = { lagoon: !!state.unlocked.enclosures, volcano: !!state.unlocked.guardian, forest: false, plain: false };
    const spots = this.PLACES.map(p => {
      const info = this.placeInfo(p.id);
      const pos = MapArt.spots[p.id];
      const sub = info.status === 'locked' ? '🔒' : (info.status === 'done' ? '✅ Vaincu' : (p.sub || ''));
      return `<button class="map-spot ${info.status}" data-action="go-place" data-place="${p.id}" aria-label="${p.label}"
          style="left:${(pos.x / MapArt.W * 100).toFixed(2)}%;top:${(pos.y / MapArt.H * 100).toFixed(2)}%;">
        <span class="map-ic">${p.icon}</span>
        ${info.badge > 0 ? `<span class="map-badge">${info.badge}</span>` : ''}
        <span class="map-label">${p.label}${sub ? `<small>${sub}</small>` : ''}</span>
      </button>`;
    }).join('');

    container.innerHTML = `
      <div class="panel map-panel">
        ${this.questChipHtml()}
        <div class="map-wrap">${MapArt.svg(open)}${spots}</div>
      </div>`;
    this._mapSig = this.mapSignature();
    const mission = GameEngine.getMission();
    if (mission) this.pulseMissionTarget(mission);
  },

  // Fait pulser l'endroit à toucher : lieu sur la carte, bouton Carte, ou onglet du lieu courant
  pulseMissionTarget(mission) {
    document.querySelectorAll('.pulse').forEach(b => b.classList.remove('pulse'));
    const place = this.placeOfTab(mission.tab);
    let target = null;
    if (this.activeTab === 'map') {
      target = document.querySelector(`.map-spot[data-place="${place}"]`);
    } else if (place !== (this.PLACE_OF[this.activeTab] || 'lab')) {
      target = document.querySelector('.nav-tab[data-tab="map"]');
    } else if (mission.tab !== this.activeTab) {
      target = document.querySelector(`.nav-tab[data-tab="${mission.tab}"]`);
    }
    if (target) target.classList.add('pulse');
  }
});
