// Assemble la démo de Voxel TV : les vrais écrans de l'appli (télé, ordinateur), branchés sur une petite base locale au lieu du réseau.
// node scripts/voxel/fabriquer.mjs <dossier de l'appli>
import fs from 'fs'
import path from 'path'
import { createRequire } from 'module'
const appli = process.argv[2], ici = import.meta.dirname, sortie = path.join(ici, '../../public/voxel'), ecran = path.join(appli, 'bureau/ecran')
const { transform } = createRequire(path.join(appli, 'lg/package.json'))('esbuild')
const lire = (...p) => fs.readFileSync(path.join(...p), 'utf8'), ecrire = (n, t) => fs.writeFileSync(path.join(sortie, n), t)
const js = async t => (await transform(t, { minifyWhitespace: true, target: ['chrome94', 'safari15'], charset: 'utf8' })).code, css = async t => (await transform(t, { loader: 'css', minify: true, target: ['chrome94', 'safari15'] })).code
let remplacements = 0
const changer = (t, de, par) => { if (!(de instanceof RegExp ? de.test(t) : t.includes(de))) throw new Error('introuvable : ' + de); remplacements++; return t.replace(de, () => par) }
const couper = (t, de, a, par) => { const i = t.indexOf(de), j = t.indexOf(a, i); if (i < 0 || j < 0) throw new Error('introuvable : ' + de); return t.slice(0, i) + par + t.slice(j) }

// Ce qui n'a pas sa place dans une démo : le compte, les chaînes, les réglages de connexion.
let app = lire(ecran, 'app.js')
app = couper(app, 'async function connexion(', '// ---------- chaînes en direct', 'async function connexion() {}\nfunction compteSousTitres() {}\n')
app = couper(app, '// ---------- chaînes en direct', 'async function quiRegarde()', 'const chainesTele = () => {}\n')
app = changer(app, /, ligne\('Chaînes', 'chaines', 'chaines'\)\)/, ')')
app = changer(app, "${RUBRIQUES.map((r, i) => `", "${RUBRIQUES.map((r, i) => [1, 2, 3].includes(i) ? '' : `")
app = changer(app, /\n    \(\) => titre\('Abonnement'[^\n]*\n    \(\) => etat\.code[\s\S]*?\n    \(\) => titre\('Sous-titres'[^\n]*/, "\n    () => '', () => '', () => '',")
app = changer(app, /\n    if \(LG && direct\) url = [^\n]*/, '')
app = changer(app, 'abonnement: () => connexion(false), ', '')
app = changer(app, 'id="abo">Modifier l\'abonnement', 'id="abo" hidden>')
app = changer(app, "'Abonnement', 'Synchronisation', 'Sous-titres'", "'', '', ''")
const vise = t => t.replaceAll(':hover', '.vise')
ecrire('app-tele.js', await js(vise(app).replace("'/w185/'", "'/w342/'")))
ecrire('app-ordi.js', await js(app))
// Le téléphone partage les réglages et les requêtes de l'appli, pas ses écrans.
ecrire('requetes.js', await js(app.slice(0, app.indexOf('const app =')) + "const e = t => String(t ?? '').replace(/[&<>\"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' }[c]))\n" + app.slice(app.indexOf('const GENRES ='), app.indexOf("// ---------- morceaux d'écran")) + app.slice(app.indexOf("const POSTE ="), app.indexOf('const LOGO =')) + app.slice(app.indexOf('const LOGOS ='), app.indexOf('// Le filtre qu'))))
ecrire('tele.js', await js(lire(appli, 'lg/src/tele.js').replace('return window.close()', 'return')))
const style = lire(ecran, 'style.css'), demo = lire(ici, 'demo.css')
ecrire('style-ordi.css', await css(style + demo))
ecrire('style-tele.css', await css(vise(style).replaceAll('.rangees:has(.rangee.vise)', '.rangees.vise').replaceAll('.v-traits:has(button.vise)', '.v-traits.vise') + lire(appli, 'lg/src/tele.css') + demo))
for (const f of ['pont.js', 'demo.js', 'telephone.js', 'telephone.css']) ecrire(f, f.endsWith('css') ? lire(ici, f) : await js(lire(ici, f)))
for (const f of ['logo_allocine.png', 'logo_imdb.png', 'police.woff2', 'plateformes']) fs.cpSync(path.join(ecran, f), path.join(sortie, f), { recursive: true })
for (const f of ['sql-wasm.js', 'sql-wasm.wasm']) fs.copyFileSync(path.join(appli, 'bureau/node_modules/sql.js/dist', f), path.join(sortie, f))
const page = (style, scripts, corps, plus = '') => `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Voxel TV</title><link rel="stylesheet" href="${style}"></head>${corps}${plus}${['sql-wasm.js', 'pont.js', ...scripts].map(s => `<script src="${s}"></script>`).join('')}</body></html>\n`
ecrire('tele.html', page('style-tele.css', ['app-tele.js', 'tele.js', 'demo.js'], '<body class="lg"><div id="app"></div>', '<script>window.LG = true</script>'))
ecrire('ordi.html', page('style-ordi.css', ['app-ordi.js', 'demo.js'], '<body><div id="app"></div>'))
ecrire('telephone.html', page('telephone.css', ['requetes.js', 'telephone.js'], '<body><div id="tel"></div>'))
const reste = fs.readdirSync(sortie).filter(f => /\.(js|css|html)$/.test(f) && f !== 'sql-wasm.js').flatMap(f => [...lire(sortie, f).matchAll(/.{30}(iptv|xtream|abonnement|m3u|opensubtitles).{30}/gi)].map(m => `${f} : ${m[0]}`))
console.log(remplacements, 'remplacements ; mots à vérifier :', reste)
