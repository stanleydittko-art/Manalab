/* ==========================================================================
   [2. DATA - ANALYSE DE LA MÉTEORITE]
   Les trois épreuves du sommet (une par compétence) et leur scénario.
   Les textes révélés sont les pages du Journal `meteor_*` (js/2-story.js).
   ========================================================================== */
const METEOR = {
  intro: 'Les trois germes brillent dans ta main. Au sommet de Mou’a Ora, la Pierre qui chante pulse doucement. Pour la comprendre, réussis trois épreuves d’analyse. Ensuite, le Gardien Alpha t’attend.',
  trials: [
    { id: 'calcul', cat: 'calcul', icon: '🧮', title: 'Épreuve du Calcul', skill: 'Calcul mental',
      intro: 'Compte les pulsations de la Pierre et décode son rythme.', frag: 'meteor_calcul' },
    { id: 'pourcentage', cat: 'pourcentage', icon: '％', title: 'Épreuve des Pourcentages', skill: 'Pourcentages',
      intro: 'Analyse la composition de la Pierre, échantillon après échantillon.', frag: 'meteor_pourcentage' },
    { id: 'proba', cat: 'proba', icon: '🎲', title: 'Épreuve des Probabilités', skill: 'Probabilités',
      intro: 'Mesure le hasard de la Pierre : est-il vraiment aléatoire ?', frag: 'meteor_proba' }
  ],
  finalFrag: 'meteor_final'
};
