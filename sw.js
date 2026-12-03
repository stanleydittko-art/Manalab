/* Service Worker ManaLab — cache hors-ligne complet.
   RÈGLE : incrémenter CACHE_NAME (et CONFIG.BUILD) à chaque ajout/suppression/modification notable de fichier. */
const CACHE_NAME = 'manalab-cache-v20';
const FILES = [
  "./",
  "index.html",
  "styles.css",
  "manifest.json",
  "icons/icon.svg",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "img/creatures/tupa_corail.webp",
  "img/creatures/tiare_luciole.webp",
  "img/creatures/moo_sables.webp",
  "img/creatures/tupa_lave.webp",
  "img/creatures/tiare_volt.webp",
  "img/creatures/maito_neon.webp",
  "img/creatures/honu_cristal.webp",
  "img/creatures/puhi_plasma.webp",
  "img/creatures/fai_eclipse.webp",
  "img/creatures/moo_celeste.webp",
  "img/creatures/tupa_solaire.webp",
  "img/creatures/aito_vent.webp",
  "img/creatures/aito_vent_scene.webp",
  "img/creatures/apetahi_aurore.webp",
  "img/creatures/apetahi_aurore_scene.webp",
  "img/creatures/auti_rubis.webp",
  "img/creatures/auti_rubis_scene.webp",
  "img/creatures/fei_braise.webp",
  "img/creatures/fei_braise_scene.webp",
  "img/creatures/mape_racine.webp",
  "img/creatures/mape_racine_scene.webp",
  "img/creatures/moa_ariki.webp",
  "img/creatures/moa_ariki_scene.webp",
  "img/creatures/omamao_ombre.webp",
  "img/creatures/omamao_ombre_scene.webp",
  "img/creatures/otaha_tempete.webp",
  "img/creatures/otaha_tempete_scene.webp",
  "img/creatures/puaa_herbe.webp",
  "img/creatures/puaa_herbe_scene.webp",
  "img/creatures/tavake_comete.webp",
  "img/creatures/tavake_comete_scene.webp",
  "img/creatures/upe_mousse.webp",
  "img/creatures/upe_mousse_scene.webp",
  "img/creatures/vini_saphir.webp",
  "img/creatures/vini_saphir_scene.webp",
  "img/boss/leviathan.webp",
  "img/boss/leviathan_scene.webp",
  "img/boss/banian.webp",
  "img/boss/banian_scene.webp",
  "img/boss/torea.webp",
  "img/boss/torea_scene.webp",
  "img/gardien/gardien_alpha.webp",
  "img/gardien/gardien_alpha_calm.webp",
  "img/gardien/gardien_alpha_scene.webp",
  "img/creatures/tupa_corail_scene.webp",
  "img/creatures/tiare_luciole_scene.webp",
  "img/creatures/moo_sables_scene.webp",
  "img/creatures/tupa_lave_scene.webp",
  "img/creatures/tiare_volt_scene.webp",
  "img/creatures/maito_neon_scene.webp",
  "img/creatures/honu_cristal_scene.webp",
  "img/creatures/puhi_plasma_scene.webp",
  "img/creatures/fai_eclipse_scene.webp",
  "img/creatures/moo_celeste_scene.webp",
  "img/creatures/tupa_solaire_scene.webp",
  "img/oeufs/oeuf.webp",
  "img/oeufs/oeuf_surcharge.webp",
  "img/oeufs/oeuf_fissure1.webp",
  "img/oeufs/oeuf_fissure2.webp",
  "img/oeufs/oeuf_coquille.webp",
  "img/tiki/tiki_happy.webp",
  "img/tiki/tiki_celebrate.webp",
  "img/tiki/tiki_think.webp",
  "img/tiki/tiki_sad.webp",
  "img/tiki/tiki_point.webp",
  "js/1-config.js",
  "js/2-data-biomes.js",
  "js/2-data.js",
  "js/2-art.js",
  "js/2-biomes.js",
  "js/2-exercises.js",
  "js/2-exercises-plus.js",
  "js/2-tips.js",
  "js/2-story.js",
  "js/2-story-art.js",
  "js/2-meteor.js",
  "js/2-map-art.js",
  "js/2-guide.js",
  "js/3-state.js",
  "js/4-utils.js",
  "js/5-engine.js",
  "js/5-engine-progress.js",
  "js/5-engine-biomes.js",
  "js/6-bridge.js",
  "js/7-fx.js",
  "js/7-fx-vivarium.js",
  "js/8-ui.js",
  "js/8-ui-tabs.js",
  "js/8-ui-modals.js",
  "js/8-ui-progress.js",
  "js/8-ui-mascot.js",
  "js/8-ui-story.js",
  "js/8-ui-map.js",
  "js/8-ui-help.js",
  "js/8-ui-biome.js",
  "js/8-ui-meteor.js",
  "js/8-ui-ending.js",
  "js/8-ui-guide.js",
  "js/8-ui-settings.js",
  "js/8-ui-events.js",
  "js/9-main.js"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true })
      .then((hit) => hit || fetch(e.request).catch(() => caches.match('./index.html')))
  );
});
