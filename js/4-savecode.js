/* ==========================================================================
   [4. CODE DE SAUVEGARDE]
   Codage / décodage de la partie en texte (copier-coller ou fichier). ZÉRO DOM.
   Format « ML2. » : JSON compressé (deflate-raw, compression native du navigateur) puis base64 « url-safe » (≈ 5× plus court que l'ancien code).
   Repli sans compression (très vieux navigateur) : ancien format = JSON en base64. Le décodage accepte TOUJOURS les deux
   (les anciens codes restent importables), ignore espaces et retours à la ligne (code collé depuis un message).
   Rappel de sauvegarde : SaveCode.due(state, now) (pur, testable).
   ========================================================================== */
const SaveCode = {
  PREFIX: 'ML2.',

  canCompress() { return typeof CompressionStream === 'function' && typeof DecompressionStream === 'function' && typeof TextEncoder === 'function'; },

  _toB64(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  },
  _fromB64(t) {
    const b = atob(t.replace(/-/g, '+').replace(/_/g, '/')), out = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
    return out;
  },
  async _pipe(bytes, stream) {
    const w = stream.writable.getWriter(), r = stream.readable.getReader(), chunks = [];
    w.write(bytes).catch(() => {}); w.close().catch(() => {});
    for (;;) { const { done, value } = await r.read(); if (done) break; chunks.push(value); }
    const out = new Uint8Array(chunks.reduce((a, c) => a + c.length, 0));
    let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; }
    return out;
  },

  // Partie → texte
  async encode(obj) {
    const json = JSON.stringify(obj);
    if (!this.canCompress()) return btoa(unescape(encodeURIComponent(json)));
    return this.PREFIX + this._toB64(await this._pipe(new TextEncoder().encode(json), new CompressionStream('deflate-raw')));
  },

  // Texte → partie (lève une erreur si le code est invalide)
  async decode(text) {
    const raw = String(text || '').trim(), t = raw[0] === '{' ? raw : raw.replace(/\s+/g, '');   // JSON brut : les espaces des textes comptent
    if (!t) throw new Error('vide');
    let json;
    if (t.startsWith(this.PREFIX)) {
      if (!this.canCompress()) throw new Error('navigateur trop ancien');
      json = new TextDecoder().decode(await this._pipe(this._fromB64(t.slice(this.PREFIX.length)), new DecompressionStream('deflate-raw')));
    } else if (t[0] === '{') json = t;   // fichier JSON brut
    else json = decodeURIComponent(escape(atob(t)));
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.enclosures)) throw new Error('format');
    return parsed;
  },

  // Une sauvegarde est-elle à rappeler ? (partie assez avancée ; nouveau boss depuis la dernière ; ou REMIND_DAYS jours écoulés) — au plus une fois par jour
  due(st, now = Date.now(), ignoreNag = false) {
    const S = CONFIG.SAVE, b = st.backup || {}, bosses = Object.keys(st.bosses || {}).filter(k => st.bosses[k]).length, day = Math.floor(now / 86400000);
    if (!st.stats || st.stats.eggsHatched < S.MIN_EGGS || (b.nag === day && !ignoreNag)) return false;
    return bosses > (b.bosses || 0) || !b.at || now - b.at > S.REMIND_DAYS * 86400000;
  },
  // Enregistre « sauvegarde faite » (ou « rappel montré » si seulement `nag`)
  mark(st, now = Date.now(), nagOnly = false) {
    const b = st.backup || (st.backup = { at: 0, bosses: 0, nag: 0 });
    b.nag = Math.floor(now / 86400000);
    if (!nagOnly) { b.at = now; b.bosses = Object.keys(st.bosses || {}).filter(k => st.bosses[k]).length; }
  }
};
