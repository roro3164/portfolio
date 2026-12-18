"""La petite base de la démo Voxel : environ 600 titres connus tirés du catalogue, sans rien de l'appli personnelle.
python3 scripts/voxel/base.py <base source> <base de sortie>"""
import json, sqlite3, sys, time, urllib.request
source, sortie = sys.argv[1:3]
s = sqlite3.connect(f"file:{source}?mode=ro", uri=True); s.row_factory = sqlite3.Row
BASE = "masque=0 AND affiche IS NOT NULL AND fond IS NOT NULL AND logo IS NOT NULL AND annee<=2025 AND (langues LIKE '%,FR,%' OR langues LIKE '%,VOST,%' OR langues LIKE '%,ES,%')"
lots = [("type='film'", "imdb_votes", 300), ("type='film' AND annee=2025 AND langues LIKE '%,FR,%'", "imdb_votes", 60), ("type='film' AND langue_originale='fr'", "imdb_votes", 60),
        ("type='film' AND langue_originale='es'", "imdb_votes", 20), ("type='film' AND allo_nb>=3000", "allo_spect", 60), ("type='film' AND genres LIKE '%Animation%'", "imdb_votes", 40),
        ("type='film' AND genres LIKE '%Horreur%'", "imdb_votes", 25), ("type='film' AND id IN (SELECT titre_id FROM genres WHERE genre='Noël')", "imdb_votes", 14),
        ("type='serie'", "imdb_votes", 90), ("type='serie' AND annee=2025", "imdb_votes", 22), ("type='serie' AND langue_originale='fr'", "imdb_votes", 14), ("type='serie' AND langue_originale='ko'", "imdb_votes", 12)]
ids = {}
for ou, ordre, n in lots:
    for r in s.execute(f"SELECT * FROM titres WHERE {BASE} AND {ou} ORDER BY {ordre} DESC LIMIT {n}"): ids[r["id"]] = r
COLS = "id type titre titre_original annee resume affiche fond genres duree acteurs bande langue_originale imdb imdb_votes allo_presse allo_spect allo_nb ajout langues qualite masque prix allo_video imdb_id logo tendance autres_titres".split()
d = sqlite3.connect(sortie); d.executescript("DROP TABLE IF EXISTS titres;" + "".join(f"DROP TABLE IF EXISTS {t};" for t in ("plateformes", "versions", "genres", "portraits", "infos", "episodes")) + f"""
CREATE TABLE titres({','.join(c + (' INTEGER PRIMARY KEY' if c == 'id' else '') for c in COLS)});
CREATE TABLE plateformes(titre_id INTEGER PRIMARY KEY, nom, logo, rang INTEGER, nouveau INTEGER);
CREATE TABLE versions(titre_id INTEGER, flux, ext, qualite, langue, groupe, nom);
CREATE TABLE genres(titre_id INTEGER, genre); CREATE INDEX i_genres ON genres(genre, titre_id);
CREATE TABLE portraits(nom, image, titre); CREATE TABLE infos(cle, valeur);
CREATE TABLE episodes(titre_id INTEGER, saison INTEGER, numero INTEGER, image, duree INTEGER);""")
# « Du moment » : les titres récents les plus suivis, jamais ceux qui sont encore au cinéma.
rang = {}
for type_ in ("film", "serie"):
    l = sorted((r for r in ids.values() if r["type"] == type_ and r["annee"] >= (2025 if type_ == "film" else 2022) and ",FR," in r["langues"]), key=lambda r: -(r["imdb_votes"] or 0))
    rang.update({r["id"]: i + 1 for i, r in enumerate(l[:30])})
for r in ids.values():
    v = {c: r[c] for c in COLS}; v.update(tendance=rang.get(r["id"]), bande=None, allo_video=None, langues=",".join(x for x in r["langues"].split(",") if x in ("", "FR", "VOST", "ES")))
    d.execute(f"INSERT INTO titres VALUES({','.join('?' * len(COLS))})", [v[c] for c in COLS])
    for g in s.execute("SELECT genre FROM genres WHERE titre_id=?", (r["id"],)): d.execute("INSERT INTO genres VALUES(?,?)", (r["id"], g[0]))
    for p in s.execute("SELECT * FROM plateformes WHERE titre_id=?", (r["id"],)): d.execute("INSERT INTO plateformes VALUES(?,?,?,?,?)", tuple(p))
    vues = {(x["qualite"], x["groupe"]) for x in s.execute("SELECT qualite, groupe FROM versions WHERE titre_id=? AND groupe IN ('FR','VOST','ES')", (r["id"],))}
    for q, g in vues: d.execute("INSERT INTO versions VALUES(?,?,'mp4',?,?,?,'')", (r["id"], str(r["id"]), q, g, g))
    if r["type"] == "serie":
        duree = 45
        try:
            with urllib.request.urlopen(f"https://api.tvmaze.com/lookup/shows?imdb={r['imdb_id']}", timeout=15) as x: duree = json.load(x).get("averageRuntime") or 45
        except Exception as e: print("durée inconnue", r["titre"], e)
        time.sleep(.55)
        for v in s.execute("SELECT saison, numero, image FROM vignettes WHERE tmdb=? AND saison BETWEEN 1 AND 8 AND numero<=24 ORDER BY 1,2", (r["tmdb"],)): d.execute("INSERT INTO episodes VALUES(?,?,?,?,?)", (r["id"], v[0], v[1], "https://image.tmdb.org/t/p/w780" + v[2], duree))
d.commit(); d.execute("VACUUM")
print(len(ids), "titres,", d.execute("SELECT COUNT(*) FROM episodes").fetchone()[0], "épisodes")
print("sans épisode :", [x[0] for x in d.execute("SELECT titre FROM titres WHERE type='serie' AND id NOT IN (SELECT titre_id FROM episodes)")])
