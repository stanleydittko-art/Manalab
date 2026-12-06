/* ==========================================================================
   [2. DATA - ANALYSE DE LA MÉTEORITE]
   Les trois pages du Journal `meteor_*` (js/2-story.js), révélées par la victoire sur le Gardien Alpha.
   (Les anciennes épreuves de la Pierre ont été retirées au build 76 ; `trials` ne sert plus qu'à lister ces pages.)
   ========================================================================== */
const METEOR = {
  trials: [
    { id: 'calcul', cat: 'calcul', icon: '🧮', title: 'Épreuve du Calcul', skill: 'Calcul mental', frag: 'meteor_calcul' },
    { id: 'pourcentage', cat: 'pourcentage', icon: '％', title: 'Épreuve des Pourcentages', skill: 'Pourcentages', frag: 'meteor_pourcentage' },
    { id: 'proba', cat: 'proba', icon: '🎲', title: 'Épreuve des Probabilités', skill: 'Probabilités', frag: 'meteor_proba' }
  ],
  finalFrag: 'meteor_final'
};
