// Estime la durée de chaque jeu pour un joueur lent.   Usage : node outils/duree.mjs
// Lecture lente : 130 mots par minute (un adulte lit souvent 200 à 250). Temps de réflexion et de geste ajoutés par étape.
globalThis.window = {};
for (const f of ["commun", "jeu-1-domicile", "jeu-2-gymnase", "jeu-3-soins"]) await import(new URL(`../docs/contenu/${f}.js`, import.meta.url));
const C = window.COMMUN, mots = (x) => JSON.stringify(x).replace(/"[a-zA-Z_]+":/g, " ").split(/\s+/).filter((m) => /[\p{L}\d]/u.test(m)).length;
const geste = { fouille: 25, ordre: 35, tri: 30, observer: 25, mains: 30, rythme: 45, combinaison: 30, dae: 50, journal: 35, code: 40 };
const vise = 130;
for (const [id, j] of Object.entries(window.JEUX)) {
  let lus = mots([j.titre, j.intro, j.mission, j.fin, C.aide, C.avertissement, C.sensible, C.urgence, C.reference]), sec = 0;
  for (const e of j.etapes) {
    const { sources, id: _, type, scene, conduite, point, erreurs, erreur, indices, lent, vite, pauseLongue, pourquoi, solution, ...ecran } = e;
    const visible = JSON.parse(JSON.stringify(ecran, (k, v) => (k === "explication" && type !== "tri" ? undefined : ["image", "bon", "piege", "genre", "x", "y", "id", "bac", "touche", "vrai", "faute", "ordre", "plan", "a", "nombre", "aTrouver", "pauseMax", "reponse", "repere", "insufflations", "min", "max", "depart", "trop", "trop_peu"].includes(k) ? undefined : v)));
    if (process.argv[2]) console.log("  ", e.id, mots(visible), "+", mots(indices.slice(0, 2)));
    lus += mots(visible) + mots(indices.slice(0, 2)) + 45;      // 2 indices lus et environ 2 corrections par étape
    sec += geste[type] * 1.6 + 15;                               // une reprise après erreur, et les changements d'écran
  }
  lus += mots(j.etapes.slice(0, 4).map((e) => [e.point, e.conduite]));  // bilan : 4 points à revoir
  const total = lus / vise + sec / 60;
  console.log(`${id} : ${lus} mots, lecture ${(lus / vise).toFixed(1)} min + gestes ${(sec / 60).toFixed(1)} min = ${total.toFixed(1)} min (joueur lent, avec erreurs)`);
  if (total > 15) process.exitCode = 1;
}
