/* ==========================================================================
   [8. UI - CARTE]
   Écran principal : la carte de l'île de Fenua. Chaque lieu regroupe une partie
   du jeu (Labo : incubateur, exercices, fusion, ManaDex, journal ; Lagon : enclos ;
   Forêt, Plaine : Zone ; Volcan : épreuves, Gardien, fins). Aucune règle de jeu ici : navigation et lecture de `state`.
   ========================================================================== */
Object.assign(UI, {
  // Onglet -> lieu (sert à n'afficher que la navigation du lieu courant)
  SUB_TABS: ['enclosures', 'biome'], // écrans de la carte : sélecteur Enclos | Zone (Lagon) (l'Arène est un écran à part, avec sa flèche ←)
  isSubTab(tab) { return this.SUB_TABS.includes(tab); },
  PLACE_OF: { map: 'map', arena: 'arena', market: 'lab', enclosures: 'lagoon', biome: 'lagoon', incubator: 'lab', exercises: 'lab', fusion: 'lab', manadex: 'lab', journal: 'lab' },
  lastLabTab: null,
  viewBiome: 'lagoon', // biome affiché dans l'onglet Zone (change seulement via la carte)
  lastLagoonTab: 'enclosures', // dernier écran du Lagon (Enclos ou Zone) : la carte y ramène
  _mapSig: '',

  PLACES: [
    { id: 'lab', icon: '🔬', label: 'Labo' },
    { id: 'lagoon', icon: '🏝️', label: 'Lagon' },
    { id: 'forest', icon: '🌿', label: 'Forêt' },
    { id: 'plain', icon: '⛰️', label: 'Plaine' },
    { id: 'arena', icon: '🏟️', label: 'Arène' },
    { id: 'volcano', icon: '🌋', label: 'Volcan' }
  ],

  // Onglet (ou cible de mission « biome:forest ») -> lieu
  placeOfTab(tab) {
    if (tab === 'guardian' || tab === 'volcano') return 'volcano';
    if (tab && tab.startsWith('biome:')) return tab.split(':')[1];
    return this.PLACE_OF[tab] || null;
  },

  // Lieu actuellement affiché (l'onglet Zone suit le biome visité)
  currentPlace() { return this.activeTab === 'biome' ? this.viewBiome : (this.PLACE_OF[this.activeTab] || 'lab'); },

  // Appelé à chaque changement d'onglet : lieu courant pour le CSS, mémoire du dernier onglet du Labo
  applyPlace(tabName) {
    const place = tabName === 'biome' ? this.viewBiome : (this.PLACE_OF[tabName] || 'lab');
    document.documentElement.dataset.place = place;
    if (place === 'lab') this.lastLabTab = tabName;
    if (tabName === 'enclosures' || (tabName === 'biome' && place === 'lagoon')) this.lastLagoonTab = tabName;
  },

  // État d'un lieu : open | locked | done, et pastille d'alerte
  placeInfo(id) {
    const readyEggs = state.incubators.filter(i => i.unlocked && i.egg && i.egg.remainingSec <= 0).length;
    switch (id) {
      case 'arena': return { status: GameEngine.arenaOpen() ? 'open' : 'locked', badge: 0, sub: GameEngine.arenaOpen() ? '' : '🔒 3 œufs' };
      case 'lab': return { status: 'open', badge: readyEggs + GameEngine.getFusableGroups().length + Story.unreadCount() };
      case 'lagoon': {
        const unstable = state.enclosures.filter(e => e.unlocked && e.unstable).length;
        const alert = GameEngine.isReservoirAlert() || GameEngine.isReservoirWorth() ? 1 : 0;
        const boss = !state.bosses.lagoon && GameEngine.canChallengeBoss('lagoon') ? 1 : 0;
        return { status: state.unlocked.enclosures ? 'open' : 'locked', badge: unstable + alert + boss, sub: state.bosses.lagoon ? BIOMES.lagoon.germ.icon + ' Germe' : (boss ? '⚔️ Boss prêt' : '') };
      }
      case 'forest':
      case 'plain': {
        const open = GameEngine.biomeOpen(id);
        const boss = open && !state.bosses[id] && GameEngine.canChallengeBoss(id) ? 1 : 0;
        return { status: !open ? 'locked' : (state.bosses[id] ? 'done' : 'open'), badge: boss, sub: state.bosses[id] ? BIOMES[id].germ.icon + ' Germe' : (boss ? '⚔️ Boss prêt' : '') };
      }
      case 'volcano': {
        const e = state.ending, n = GameEngine.germCount();
        const open = GameEngine.volcanoOpen();
        const pending = open && (GameEngine.canChallengeGuardian() && !state.guardianDefeated ? 1 : 0);
        return { status: e.choice ? 'done' : (open ? 'open' : 'locked'), badge: pending, sub: open ? '' : `🔒 ${n}/${BIOME_ORDER.length} germes` };
      }
      default: return { status: 'open', badge: 0 };
    }
  },

  goToPlace(id) {
    const info = this.placeInfo(id);
    if (id === 'lab') {
      this.switchTab(this.lastLabTab || 'incubator');
    } else if (id === 'lagoon') {
      if (this.lastLagoonTab === 'biome') { this.viewBiome = 'lagoon'; this.switchTab('biome'); } else this.goToTab('enclosures');
    } else if (id === 'volcano') {
      this.goToTab('guardian');
    } else if (id === 'arena') {
      this._ar.boss = null; this._ar.view = 'prep'; this._ar.fight = null; this._ar.foes = null; // l'Arène normale (pas un combat de boss)
      this.goToTab('arena');
    } else if (info.status === 'locked') {
      this.showToast('🔒 Apaise d’abord le boss du biome précédent.', 'cyan');
    } else {
      GameEngine.setBiome(id);
      this.viewBiome = id;
      this.switchTab('biome');
    }
  },

  mapSignature() {
    const ids = this.PLACES.map(p => { const i = this.placeInfo(p.id); return `${i.status}${i.badge}`; });
    const m = GameEngine.getMission();
    const sp = GameEngine.companionSpecimen();
    return ids.join('|') + `|c${sp ? sp.speciesId + (sp.nick || '') : ''}${GameEngine.companionQuest() ? 'q' : ''}${GameEngine.companionReadyCount()}` + (m ? this.placeOfTab(m.tab) : '');
  },

  renderMap() {
    const container = document.getElementById('tab-map');
    const open = { lagoon: !!state.unlocked.enclosures, forest: GameEngine.biomeOpen('forest'), plain: GameEngine.biomeOpen('plain'), volcano: GameEngine.volcanoOpen() };
    const spots = this.PLACES.map(p => {
      const info = this.placeInfo(p.id);
      const pos = MapArt.spots[p.id];
      const sub = info.sub || (info.status === 'locked' ? '🔒' : (info.status === 'done' ? '✅' : ''));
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
        ${this.companionMapHtml()}
        <div class="map-wrap">${MapArt.svg(open)}${spots}</div>
      </div>`;
    this._mapSig = this.mapSignature();
    const mission = GameEngine.getMission();
    if (mission) this.pulseMissionTarget(mission);
  },

  // Fait pulser l'endroit à toucher : lieu sur la carte, bouton Carte, ou onglet du lieu courant
  pulseMissionTarget(mission) {
    document.querySelectorAll('.pulse').forEach(b => b.classList.remove('pulse'));
    const place = this.placeOfTab(mission.tab), base = mission.tab.split(':')[0];
    const navBtn = document.querySelector(`.nav-tab[data-tab="${base}"]`) || (base === 'manadex' ? document.getElementById('btn-manadex') : null); // ManaDex : bouton de l'en-tête
    const onSub = this.isSubTab(this.activeTab);
    let target = null;
    if (navBtn) {
      // Onglet de la barre du bas (Œufs, Exercices, Fusion, ManaDex, Carte)
      if (base !== this.activeTab) target = navBtn;
    } else if (this.activeTab === 'map') {
      target = document.querySelector(`.map-spot[data-place="${place}"]`);
    } else if (!onSub || (base === 'biome' && place !== this.currentPlace())) {
      target = document.querySelector('.nav-tab[data-tab="map"]');
    } else if (base !== this.activeTab) {
      target = document.querySelector(`.place-tab[data-target="${base}"]`);
    }
    if (target) target.classList.add('pulse');
  }
});
