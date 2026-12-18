// Ce qui relie l'appli à la page : la télécommande, la voix, les autres écrans, et l'image à la place de la vidéo.
{
  const role = window.pont.ROLE, nuit = document.createElement('div'); nuit.className = 'd-nuit'; document.body.appendChild(nuit)
  const reveiller = () => { const dormait = nuit.classList.contains('oui'); nuit.classList.remove('oui'); return dormait }
  const pret = new Promise(ok => { const t = setInterval(() => { if (app.querySelector('.ecran') && !document.querySelector('.ouverture')) { clearInterval(t); ok() } }, 100) })
  nuit.onclick = reveiller
  new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(x => { if (!x.matches?.('.lecteur')) return
    const image = x.querySelector('video')?.poster; if (!image) return; const s = document.createElement('div'); s.className = 'd-scene'; s.innerHTML = '<i></i>'; s.firstChild.style.backgroundImage = `url("${image}")`; x.prepend(s); x.style.setProperty('--d-image', `url("${image.replace('/w1280/', '/w300/')}")`) }))).observe(document.body, { childList: true })
  const quitterLecteur = async () => { document.querySelectorAll('.panneau').forEach(p => p.remove()); for (let i = 0; i < 4 && document.querySelector('.lecteur'); i++) { document.querySelector('.lecteur #fermer')?.click(); await new Promise(r => setTimeout(r, 120)) } }
  const lancer = async (cle, o) => { await pret; reveiller(); await quitterLecteur(); const t = await parCle(cle); if (!t) return
    if (o) return reprendre(t, { ...o, position: o.position, episode: o.episode_id, serie: o.serie_flux, numero: o.episode })
    const h = (await historique()).find(x => x.cle === cle); if (t.type === 'serie' && !h) return fiche(t.id); h ? reprendre(t, h) : lancerFilm(t) }
  addEventListener('message', ev => { const m = ev.data; if (ev.origin !== location.origin || !m) return
    if (m.marche) return reveiller() || (quitterLecteur(), nuit.classList.add('oui'))
    if (m.alexa) return lancer(m.alexa)
    if (m.touche) { if (reveiller()) return; const k = new KeyboardEvent('keydown', { key: m.touche, bubbles: true, cancelable: true }); k.essai = true; (document.activeElement || document.body).dispatchEvent(k) } })
  // Un autre écran a lancé, terminé ou mis de côté un titre : l'accueil se met à jour, sans déranger une lecture ni une page ouverte.
  let attente, ordre = ''
  window.pont.change(m => { if (m.lire) { if (role === 'tv') lancer(m.lire.cle, m.lire); return }
    if (!['historique', 'liste', 'fini', 'depart'].includes(m.quoi)) return; clearTimeout(attente); attente = setTimeout(async () => { const n = JSON.stringify([(await historique()).map(x => x.cle), await maListe(), m.quoi === 'fini' ? Date.now() : 0]); if (n === ordre) return; ordre = n
      if (!document.querySelector('.lecteur, .panneau, .ouverture') && !explore && !voletOuvert && !pile.length && app.querySelector('.v-traits')) accueil() }, 500) })
  // L'ordinateur s'ouvre sur l'exploration : chaque écran montre autre chose.
  pret.then(async () => { if (role === 'mac') { ouvrirVolet(true); rafraichir({ ...filtre, genres: ['Science-Fiction'], epoques: ['2010-2019'] }) } })
}
