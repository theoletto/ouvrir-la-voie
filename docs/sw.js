/* Garde le site en mémoire pour jouer sans connexion.
   Avec du réseau, la dernière version en ligne est toujours prise en priorité. */
const MEMOIRE = "ouvrir-la-voie";
const FICHIERS = ["./", "index.html", "domicile.html", "gymnase.html", "soins.html", "app/style.css", "app/overpass.woff2", "app/dessins.js", "app/moteur.js", "app/accueil.js", "contenu/commun.js", "contenu/jeu-1-domicile.js", "contenu/jeu-2-gymnase.js", "contenu/jeu-3-soins.js"];

self.addEventListener("install", (e) => { e.waitUntil(caches.open(MEMOIRE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(MEMOIRE);
    const garde = await c.match(e.request, { ignoreSearch: true });
    const reseau = fetch(e.request, { cache: "no-cache" }).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!garde) return reseau;
    const delai = new Promise((ok) => setTimeout(() => ok(garde), 3000));
    return Promise.race([reseau.catch(() => garde), delai]);
  })());
});
