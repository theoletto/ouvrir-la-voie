// Fabrique les QR codes, l'affiche A4, et relit chaque QR code.
// Usage : node outils/affiche.mjs https://adresse-du-site/     (MODULES = dossier des modules)
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const r = createRequire(join(process.env.MODULES, "x.js"));
const QR = r("qrcode"), lire = r("jsqr"), { PNG } = r("pngjs"), { chromium } = r("playwright-core");
const base = process.argv[2]; if (!base?.startsWith("https://") || !base.endsWith("/")) throw new Error("Donnez l'adresse complète, avec / à la fin.");
const docs = fileURLToPath(new URL("../docs/", import.meta.url)); mkdirSync(docs + "qr", { recursive: true });
globalThis.window = {};
for (const f of ["commun", "jeu-1-domicile", "jeu-2-gymnase", "jeu-3-soins"]) await import(pathToFileURL(docs + `contenu/${f}.js`));
const C = window.COMMUN, J = Object.entries(window.JEUX).sort((a, b) => a[1].numero - b[1].numero);
const codes = [["accueil", base], ...J.map(([id]) => [id, `${base}${id}.html`])];
for (const [n, u] of codes) {
  await QR.toFile(`${docs}qr/${n}.png`, u, { width: 1000, margin: 4, errorCorrectionLevel: "M" });
  const p = PNG.sync.read(readFileSync(`${docs}qr/${n}.png`));
  const lu = lire(new Uint8ClampedArray(p.data), p.width, p.height)?.data;
  let page = "pas encore en ligne"; try { const x = await fetch(lu); page = `${x.status} ${(await x.text()).match(/<title>(.*?)<\/title>/)?.[1]}`; } catch { /* hors ligne */ }
  console.log(lu === u ? "QR OK " : "QR FAUX", n, lu, "|", page); if (lu !== u) process.exitCode = 1;
}
const court = base.replace("https://", "").replace(/\/$/, "");
writeFileSync(docs + "affiche.html", `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Affiche | ${C.nom}</title>
<style>
@font-face{font-family:Overpass;src:url(app/overpass.woff2) format("woff2");font-weight:100 900}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0}
body{font-family:Overpass,sans-serif;color:#0f2a22;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.a4{width:210mm;height:297mm;margin:0 auto;display:grid;grid-template-rows:auto 1fr auto auto;overflow:hidden}
.haut{background:#0b5d43;color:#fff;padding:13mm 14mm 9mm}
h1{font-size:29mm;line-height:.88;font-weight:900;letter-spacing:-.03em}
.haut p{font-size:5.8mm;font-weight:600;margin-top:5mm;line-height:1.25}
.grand{display:grid;grid-template-columns:86mm 1fr;gap:9mm;align-items:center;padding:6mm 14mm}
.grand img{width:86mm;display:block}.grand h2{font-size:12mm;line-height:1.05;font-weight:900}
.grand p{font-size:5.4mm;line-height:1.35;margin-top:4mm}.grand .url{font-weight:800;font-size:4.6mm;overflow-wrap:anywhere}
.trois{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;padding:0 14mm 7mm}
.jeu{color:#fff;padding:4mm;border-radius:1.5mm}.jeu img{width:100%;display:block;background:#fff}
.jeu h3{font-size:5.6mm;line-height:1.1;font-weight:800;margin-top:3mm;min-height:12.4mm}.jeu p{font-size:4.2mm;font-weight:600;margin-top:1mm}
.bas{background:#ffd23f;padding:5mm 14mm 4mm;font-size:4.3mm;font-weight:600;line-height:1.35}
@media screen{body{background:#c4cfcb}.a4{background:#fff}}
</style></head><body><div class="a4">
<div class="haut"><h1>${C.nom}</h1><p>${C.accroche}<br>Trois escape games pour réviser l'arrêt cardiaque de l'adulte.</p></div>
<div class="grand"><img src="qr/accueil.png" alt="QR code de l'accueil"><div><h2>Scannez pour jouer</h2><p>Ouvrez l'appareil photo de votre téléphone et visez le carré. Touchez le lien qui apparaît.</p><p>Rien à installer, pas de compte.</p><p class="url">${court}</p></div></div>
<div class="trois">${J.map(([id, j], i) => `<div class="jeu" style="background:${["#1f4e79", "#7a4206", "#54357a"][i]}"><img src="qr/${id}.png" alt="QR code du jeu ${j.titre}"><h3>${j.titre}</h3><p>${j.lieu}</p><p>${j.niveau}</p></div>`).join("")}</div>
<div class="bas">${C.avertissement} ${C.urgence.replace("Fermez le jeu et appelez", "Appelez")}</div>
</div></body></html>
`);
const nav = await chromium.launch({ channel: "chrome" }), pg = await nav.newPage();
await pg.goto(pathToFileURL(docs + "affiche.html").href); await pg.evaluate(() => document.fonts.ready);
const trop = await pg.evaluate(() => { const a = document.querySelector(".a4"); return a.scrollHeight - a.clientHeight; });
await pg.pdf({ path: docs + "affiche.pdf", format: "A4", printBackground: true, preferCSSPageSize: true }); await nav.close();
console.log(trop > 1 ? "AFFICHE : dépasse la page" : "Affiche A4 OK"); if (trop > 1) process.exitCode = 1;
