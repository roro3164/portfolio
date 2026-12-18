// Ce que l'appli demande d'habitude au réseau : ici, une petite base locale et un rangement partagé entre les écrans de la page.
{
  const ROLE = new URLSearchParams(location.search).get('r') || 'tel', RANGE = 'voxel-demo', canal = 'BroadcastChannel' in window ? new BroadcastChannel('voxel-demo') : null, VIDEO = 'film.mp4'
  const H = 3600e3, film = (id, cle, nom, fait, duree, il) => ({ cle, quand: Date.now() - il * H, url: `${VIDEO}#${id}`, nom, logo: '', detail: '', position: Math.round(duree * fait) * 60e3, duree: duree * 60e3, espagnol: false, serie: '', episode: '', saison: 0, numero: 0 })
  const depart = () => ({
    profils: { liste: ['s', JSON.stringify([{ id: '0', nom: 'Romain', couleur: 0xFF19C8C4, portrait: '' }, { id: '1', nom: 'Salon', couleur: 0xFFE8A13A, portrait: '' }, { id: '2', nom: 'Invités', couleur: 0xFFB56BE0, portrait: '' }])] },
    reglages: { extraits: ['s', 'non'] }, historique: { liste: ['s', '[]'] }, liste: { cles: ['s', '[]'] } })
  let garde; const relire = () => { try { garde = JSON.parse(sessionStorage.getItem(RANGE)) } catch {} garde ??= depart() }; relire()
  const ecrire = quoi => { try { sessionStorage.setItem(RANGE, JSON.stringify(garde)) } catch {} canal?.postMessage({ de: ROLE, quoi }) }
  let actif = '0'   // chaque écran a son profil ouvert
  const base = (async () => { const SQL = await initSqlJs({ locateFile: f => f }), r = await fetch('films.db'); const db = new SQL.Database(new Uint8Array(await r.arrayBuffer()))
    // Première visite : trois titres commencés et deux mis de côté.
    if (!sessionStorage.getItem(RANGE)) { const de = cle => requete(db, 'SELECT * FROM titres WHERE imdb_id = ?', [cle])[0], h = []
      for (const [cle, fait, il] of [['tt3659388', .42, 2], ['tt1375666', .63, 26]]) { const t = de(cle); if (t) h.push(film(t.id, cle, t.titre, fait, t.duree, il)) }
      const s = de('tt0903747'), ep = s && requete(db, 'SELECT * FROM episodes WHERE titre_id = ? AND saison = 2 AND numero = 4', [s.id])[0]
      if (ep) h.splice(1, 0, { ...film(s.id, s.imdb_id, s.titre, .3, ep.duree, 20), url: `${VIDEO}#e${s.id}`, detail: 'Saison 2  ·  Épisode 4', serie: String(s.id), episode: `${s.id}-2-4`, saison: 2, numero: 4 })
      garde.historique.liste[1] = JSON.stringify(h); garde.liste.cles[1] = JSON.stringify(['tt0211915', 'tt2380307', 'tt11280740']); ecrire('depart') }
    return db })()
  const requete = (db, q, p) => { const s = db.prepare(q), l = []; try { s.bind(p || []); while (s.step()) l.push(s.getAsObject()) } finally { s.free() } return l }
  const sql = async (q, p) => requete(await base, q, p)
  const actions = {
    etat: () => ({ rempli: true, abonnement: {}, synchro: false, code: '', sousTitres: {}, version: '0.5.9' }),
    lire: (r, c, d = null) => r === 'profils' && c === 'actif' ? actif : garde[r]?.[c]?.[1] ?? d,
    poser: (r, c, t, v) => { if (r === 'profils' && c === 'actif') { actif = v; return } relire(); (garde[r] ??= {})[c] = [t, v]; ecrire(r) },
    rangement: r => garde[r] || {}, vider: r => { delete garde[r]; ecrire(r) },
    catalogue: async () => { await base; return true }, sql,
    serie: async id => { const r = {}; for (const x of await sql('SELECT * FROM episodes WHERE titre_id = ? ORDER BY saison, numero', [+id])) (r[x.saison] ??= []).push({ id: `${id}-${x.saison}-${x.numero}`, ext: 'mp4', saison: x.saison, numero: x.numero, titre: `Épisode ${x.numero}`, resume: '', image: x.image, duree: `${String(Math.floor(x.duree / 60)).padStart(2, '0')}:${String(x.duree % 60).padStart(2, '0')}:00` }); return r },
    adresseFilm: id => `${VIDEO}#${id}`, adresseEpisode: id => `${VIDEO}#e${id.split('-')[0]}`,
    preparer: async url => { const x = url.split('#')[1], ep = x[0] === 'e', id = +x.replace('e', ''), t = (await sql('SELECT duree, langues, langue_originale FROM titres WHERE id = ?', [id]))[0] || {}
      const min = ep ? (await sql('SELECT duree FROM episodes WHERE titre_id = ? LIMIT 1', [id]))[0]?.duree : t.duree, VO = { en: 'eng', es: 'spa', fr: 'fre', ja: 'jpn', ko: 'kor', it: 'ita', de: 'ger' }[t.langue_originale] || 'eng'
      return { video: true, flux: null, duree: (min || 110) * 60, audios: [...new Set(['fre', VO, ...(/ES/.test(t.langues) ? ['spa'] : [])])].map(langue => ({ langue, titre: '', format: '', son: '5.1' })), sous: ['fre', 'spa'].map((langue, i) => ({ langue, i })) } },
    teles: () => [{ nom: 'la télé', adresse: 'tele' }], envoyerTele: (_a, o) => { canal?.postMessage({ de: ROLE, lire: o }); return true },
    arreterFlux: () => { canal?.postMessage({ de: ROLE, quoi: 'fini' }) },
    minutages: () => ({}), sousTitresAjoutes: () => ({}), completer: () => 0, guide: () => ({ prog: {} }),
  }
  window.pont = { ROLE, appel: async (nom, ...a) => actions[nom] ? actions[nom](...a) : null, recu() {}, change(f) { canal?.addEventListener('message', ({ data: m }) => { relire(); f(m) }) } }
  // La démo est posée dans une page : elle ne doit ni la faire défiler, ni lui prendre la molette tant qu'on n'a pas cliqué dedans.
  Element.prototype.scrollIntoView = function () { const z = (p => { while (p && p.scrollHeight <= p.clientHeight + 2) p = p.parentElement; return p })(this.parentElement); if (!z || z === document.documentElement || z === document.body) return
    const a = this.getBoundingClientRect(), b = z.getBoundingClientRect(); if (a.top < b.top) z.scrollTop -= b.top - a.top + 8; else if (a.bottom > b.bottom) z.scrollTop += a.bottom - b.bottom + 8 }
  const viser = HTMLElement.prototype.focus; HTMLElement.prototype.focus = function () { viser.call(this, { preventScroll: true }) }
  let dedans = false; addEventListener('pointerdown', () => { dedans = true }, true); document.documentElement.addEventListener('mouseleave', () => { dedans = false })
  if (ROLE !== 'tel') addEventListener('wheel', ev => { if (!dedans) ev.stopImmediatePropagation() }, { capture: true, passive: true })
}
