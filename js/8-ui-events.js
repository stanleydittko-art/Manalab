/* ==========================================================================
   [8. UI - EVENEMENTS]
   Extension de UI (defini dans 8-ui.js)
   ========================================================================== */
Object.assign(UI, {
  // --- LIAISON DES ÉVÉNEMENTS (Délégation propre) ---
  switchTab(tabName) {
    this.activeTab = tabName;
    document.documentElement.dataset.tab = tabName; // l'en-tête s'adapte à l'écran (Mana seulement sur Œufs/Exercices)
    this.applyPlace(tabName);
    this._arenaChrome(); // plein écran d'Arène seulement pendant un combat
    // Enclos et Expédition sont des écrans de la carte : le bouton Carte reste allumé
    const sub = this.isSubTab(tabName);
    const navTab = sub || tabName === 'arena' ? 'map' : tabName; // l'Arène s'ouvre depuis la Carte : le bouton Carte reste allumé
    document.querySelectorAll('.nav-tab[data-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === navTab);
    });
    document.getElementById('place-switch').hidden = !sub;
    document.querySelectorAll('.place-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.target === tabName);
    });
    document.querySelectorAll('.tab-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === `tab-${tabName}`);
    });
    this.markDirty([tabName, 'nav']);
    this.renderDirty();
    this.maybeShowFirstTip(tabName);
  },

  bindEvents() {
    // Boutons HUD
    document.getElementById('btn-sound').addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      if (state.soundEnabled) AudioFX.play('click');
      this.markDirty(['hud']);
      this.renderDirty();
      Storage.save();
    });

    document.getElementById('btn-journal').addEventListener('click', () => {
      AudioFX.play('click');
      this.goToTab('journal');
    });

    document.getElementById('btn-manadex').addEventListener('click', () => {
      AudioFX.play('click');
      this.goToTab('manadex');
    });

    document.getElementById('btn-help').addEventListener('click', () => {
      AudioFX.play('click');
      this.openHelpModal();
    });

    document.getElementById('btn-settings').addEventListener('click', () => {
      AudioFX.play('click');
      this.openSettingsModal();
    });

    document.getElementById('mission-bubble').addEventListener('click', (ev) => {
      const tab = ev.currentTarget.dataset.tab;
      if (tab) { AudioFX.play('click'); this.goToTab(tab); }
    });

    // Navigation par onglets
    document.querySelector('.nav-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      AudioFX.play('click');
      if (btn.dataset.tab) this.goToTab(btn.dataset.tab);
    });

    // Délégation globale sur le contenu principal
    document.querySelector('main').addEventListener('click', (e) => {
      const el = e.target.closest('[data-action]');
      if (!el || el.disabled) return;
      const action = el.dataset.action;

      switch (action) {
        case 'open-quest':
          AudioFX.play('click');
          this.openQuestModal();
          break;

        case 'go-place':
          AudioFX.play('click');
          this.goToPlace(el.dataset.place);
          break;

        case 'set-biome':
          AudioFX.play('click');
          this.setBiomeView(el.dataset.biome);
          break;

        case 'boss-fight':
          AudioFX.play('click');
          this.openBossModal(el.dataset.boss);
          break;

        case 'market':
          AudioFX.play('click');
          this.marketAction(el.dataset);
          break;

        case 'arena':
          AudioFX.play('click');
          this.arenaAction(el.dataset);
          break;

        case 'go-tab':
          AudioFX.play('click');
          this.goToTab(el.dataset.target);
          break;

        case 'goto-tab':
          AudioFX.play('click');
          this.switchTab(el.dataset.target);
          break;

        case 'remove-specimen':
          AudioFX.play('click');
          GameEngine.removeSpecimenFromEnclosure(el.dataset.uid);
          break;

        case 'place-auto': {
          AudioFX.play('click');
          const freeEnc = state.enclosures.find(enc => enc.unlocked && enc.slots.includes(null));
          if (freeEnc) GameEngine.assignSpecimenToEnclosure(el.dataset.uid, freeEnc.id);
          break;
        }

        case 'quick-fill': {
          const reserve = GameEngine.getReserveSpecimens();
          if (reserve.length > 0) {
            AudioFX.play('click');
            GameEngine.assignSpecimenToEnclosure(reserve[0].uid, Number(el.dataset.enc));
          } else {
            this.showToast('Aucun spécimen en réserve. Incube un œuf !', 'cyan');
          }
          break;
        }

        case 'unlock-enclosure':
          GameEngine.unlockEnclosure(Number(el.dataset.enc));
          break;

        case 'buy-lab-boost':
          GameEngine.buyLabBoost();
          break;

        case 'stabilize': {
          const encId = Number(el.dataset.enc);
          EffortBridge.requestAction(
            'STABILIZE',
            'flash',
            () => GameEngine.stabilizeEnclosure(encId),
            () => this.showToast('Stabilisation ratée — réessaie le flash-quiz !', 'danger')
          );
          break;
        }

        case 'mana-step':
          GameEngine.adjustManaSelection(el.dataset.mana, Number(el.dataset.delta));
          break;

        case 'start-incubation': {
          const res = GameEngine.startIncubation();
          if (!res.ok) this.showToast(res.msg, 'danger');
          break;
        }

        case 'unlock-incubator':
          GameEngine.unlockIncubator(Number(el.dataset.inc));
          break;

        case 'accelerate-egg': {
          const incId = Number(el.dataset.inc);
          EffortBridge.requestAction(
            'ACCELERATE',
            'flash',
            () => GameEngine.accelerateEgg(incId),
            () => this.showToast('Accélération ratée, l’incubation continue normalement.', 'danger')
          );
          break;
        }

        case 'open-hatch-modal':
          AudioFX.play('click');
          this.openHatchModal(Number(el.dataset.inc));
          break;

        case 'collect-pile':
        case 'collect': {
          if (GameEngine.getCollectGain() <= 0) break;
          EffortBridge.requestAction(
            'COLLECT',
            'flash',
            () => {
              const gain = GameEngine.collectReservoir();
              this.showToast(`💎 +${Utils.formatNum(gain)} Éclats récoltés !`, 'gold');
              Mascot.react('collect');
            },
            () => { this.showToast('Récolte ratée : ton réservoir est intact, réessaie !', 'danger'); Mascot.react('fail'); }
          );
          break;
        }

        case 'show-tip':
          AudioFX.play('click');
          this.showTip(el.dataset.tip);
          break;

        case 'start-exercise': {
          const diff = el.dataset.diff;
          if (!GameEngine.isExerciseTierOpen(diff)) break;
          EffortBridge.requestAction(
            'EARN_MANA',
            diff,
            () => {
              const rew = GameEngine.grantExerciseReward(diff);
              const names = { raw: 'Mana Brut', pure: 'Mana Pur', prismatic: 'Mana Prismatique' };
              this.showToast(`+${rew.gained} ${names[rew.manaKey]} & +${rew.shardBonus} ✦ !`, rew.bonusDose ? 'gold' : 'cyan');
              Mascot.react('win');
            },
            () => { this.showToast('Série réinitialisée ! Analyse l’explication et retente.', 'danger'); Mascot.react('fail'); }
          );
          break;
        }

        case 'fuse':
          this.openFusionSuspenseModal(el.dataset.species, el.dataset.mode);
          break;

        case 'fuse-cross':
          this.openCrossFusionModal(el.dataset.recipe, el.dataset.mode);
          break;
      }
      this.renderDirty();
    });
  }
});
