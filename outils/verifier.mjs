// Vérifie l'accueil, l'espace formatrice, le mode hors connexion et la reprise.   Usage : node outils/verifier.mjs [adresse]
import { createServer } from "node:http"; import { readFile } from "node:fs/promises"; import { pathToFileURL } from "node:url"; import { join, extname } from "node:path";
const { chromium } = (await import(pathToFileURL(join(process.env.MODULES, "playwright-core/index.js")))).default;
const docs = new URL("../docs/", import.meta.url), types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".png": "image/png" };
let base = process.argv[2];
if (!base) { const s = createServer(async (q, r) => { try { let p = new URL(q.url, "http://x").pathname; if (p.endsWith("/")) p += "index.html"; const b = await readFile(new URL("." + p, docs)); r.writeHead(200, { "content-type": types[extname(p)] || "text/plain" }); r.end(b); } catch { r.writeHead(404); r.end(); } }); await new Promise((o) => s.listen(0, o)); base = `http://localhost:${s.address().port}/`; }
let faux = 0; const dire = (ok, t) => { console.log(ok ? "OK   " : "FAUX ", t); if (!ok) faux++; };
const nav = await chromium.launch({ channel: "chrome" });
const ctx = await nav.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
const p = await ctx.newPage(); p.setDefaultTimeout(9000); p.on("pageerror", (e) => dire(false, "erreur " + e.message));
const tiers = new Set(); p.on("request", (r) => { if (!r.url().startsWith(base) && !r.url().startsWith("data:")) tiers.add(r.url()); });
const large = () => p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth && ![...document.querySelectorAll("main *, header *")].some((n) => !n.closest("svg") && !n.closest(".dessin") && n.getBoundingClientRect().right > innerWidth + 1));
for (const g of [false, true]) for (const u of ["", "domicile.html", "gymnase.html", "soins.html", "formatrice.html"]) {
  await p.goto(base + u); await p.evaluate((g) => { localStorage.setItem("olv-grand", g ? "oui" : "non"); document.documentElement.classList.toggle("grand", g); }, g);
  dire(await large(), `${u || "accueil"} tient dans 360 px${g ? ", texte agrandi" : ""}`);
  if (process.env.PHOTOS && !g) await p.screenshot({ path: `${process.env.PHOTOS}/page-${u || "accueil"}.png`, fullPage: true });
}
await p.goto(base + "formatrice.html"); dire(!(await p.locator("text=/undefined|\\[object|référence absente/").count()), "espace formatrice complet");
dire((await p.locator(".fiche").count()) === 4, "3 fiches et la liste à valider");
await p.goto(base); await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForFunction(() => navigator.serviceWorker.controller);
await ctx.setOffline(true);
for (const u of ["", "domicile.html", "gymnase.html", "soins.html"]) { await p.goto(base + u); dire(await p.locator("h1").first().isVisible(), `${u || "accueil"} s'ouvre sans connexion`); }
await p.locator('[data-t="commencer"]').tap(); await p.locator('[data-t="indice"]').tap(); await p.reload(); await p.locator('[data-t="reprendre"]').tap();
dire((await p.locator('[data-t="indice"]').textContent()).includes("1 sur 3"), "la partie reprend après un rechargement, sans connexion");
await p.locator('[data-t="chrono"]').tap(); dire((await p.locator('[data-t="chrono"]').textContent()) === "Temps masqué", "le temps se masque");
dire(tiers.size === 0, "aucun appel à un autre site");
dire((await ctx.cookies()).length === 0, "aucun cookie");
process.exit(faux ? 1 : 0);
