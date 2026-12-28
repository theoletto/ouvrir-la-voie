// Joue les trois jeux du début à la fin.   Usage : node outils/jouer.mjs [adresse]
// Nécessite playwright-core (dossier donné par la variable MODULES) et Chrome.
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { join, extname } from "node:path";
const { chromium, webkit } = (await import(pathToFileURL(join(process.env.MODULES, "playwright-core/index.js")))).default;
const photos = process.env.PHOTOS; if (photos) await mkdir(photos, { recursive: true });
const docs = new URL("../docs/", import.meta.url);
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".png": "image/png" };
let base = process.argv[2], serveur;
if (!base) {
  serveur = createServer(async (q, r) => { try { let p = new URL(q.url, "http://x").pathname; if (p.endsWith("/")) p += "index.html"; const b = await readFile(new URL("." + p, docs)); r.writeHead(200, { "content-type": types[extname(p)] || "text/plain" }); r.end(b); } catch { r.writeHead(404); r.end(); } });
  await new Promise((ok) => serveur.listen(0, ok)); base = `http://localhost:${serveur.address().port}/`;
}
const soucis = [];

async function controle(page, ou) {
  const p = await page.evaluate(() => {
    const L = document.documentElement.clientWidth, r = [];
    if (document.documentElement.scrollWidth > L) r.push("défilement horizontal");
    for (const n of document.querySelectorAll("#app *, .voile *, main *, header *")) {
      if (n.closest("svg") || n.closest(".sr") || n.closest(".cadran") || n.closest(".dessin")) continue;
      const b = n.getBoundingClientRect(); if (!b.width) continue;
      if (b.right > L + 1 || b.left < -1) r.push("hors écran : " + n.className + " " + n.textContent.slice(0, 30));
      if (n.children.length === 0 && n.scrollWidth > n.clientWidth + 2 && getComputedStyle(n).display !== "inline") r.push("texte coupé : " + n.textContent.slice(0, 40));
      if (n.tagName === "BUTTON" && (b.height < 44 || b.width < 44)) r.push("bouton trop petit : " + n.textContent.slice(0, 20));
    }
    return [...new Set(r)];
  });
  p.forEach((x) => soucis.push(ou + " : " + x));
}

const masser = (page, n, ms) => page.evaluate(([n, ms]) => new Promise((ok) => {
  const b = document.querySelector('[data-t="appui"]'), d = performance.now(); let i = 0;
  (function f() { b.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true })); if (++i < n) setTimeout(f, d + i * ms - performance.now()); else ok(); })();
}), [n, ms]);

async function partie(nav, jeu, taille, mode, nomNav) {
  const ou = `${nomNav} ${taille.width}px ${jeu} ${mode}`, faux = mode === "erreurs";
  const ctx = await nav.newContext({ viewport: taille, isMobile: true, hasTouch: true, deviceScaleFactor: 2, locale: "fr-FR" });
  const page = await ctx.newPage(); page.setDefaultTimeout(9000);
  page.on("pageerror", (e) => soucis.push(ou + " : erreur " + e.message));
  page.on("console", (m) => { if (m.type() === "error") soucis.push(ou + " : console " + m.text()); });
  const t = (s) => page.locator(s).first().tap();
  const T = (n) => t(`[data-t="${n}"]`);
  let erreurs = 0, etape = "";
  const corrige = async () => { await page.waitForSelector('[data-t="correction"]'); await controle(page, ou + " " + etape + " correction"); erreurs++; await T("fermer"); };
  try {
    await page.goto(base + jeu + ".html"); await controle(page, ou + " accueil");
    const J = await page.evaluate((j) => JSON.parse(JSON.stringify(window.JEUX[j])), jeu);
    if (photos && !faux) await page.screenshot({ path: `${photos}/${nomNav}-${taille.width}-${jeu}-0.png`, fullPage: true });
    await T("commencer");
    for (const [n, e] of J.etapes.entries()) {
      etape = e.id;
      await page.waitForSelector(`[data-etape="${e.id}"]`); await controle(page, `${ou} ${e.id}`);
      if (photos && !faux) await page.screenshot({ path: `${photos}/${nomNav}-${taille.width}-${jeu}-${n + 1}.png`, fullPage: true });
      if (faux) { await T("indice"); await T("indice"); await T("indice"); await controle(page, `${ou} ${e.id} indices`); }
      if (faux && n === 1) { await T("solution"); await page.waitForSelector('[data-t="bravo"]'); await controle(page, `${ou} ${e.id} solution`); await T("fermer"); continue; }
      const z = async (id) => t(`[data-zone="${id}"]`);
      if (e.type === "fouille") for (const [i, o] of e.objets.entries()) { if (!o.bon && !faux) continue; await t(`[data-objet="${i}"]`); if (o.piege) await corrige(); }
      if (e.type === "ordre") {
        const poser = async (ids) => { for (const id of ids) await t(`[data-carte="${id}"]`); await T("valider"); };
        const pieges = e.cartes.filter((c) => c.piege).map((c) => c.id);
        if (faux) { await poser([...pieges, ...[...e.ordre].reverse()].slice(0, e.ordre.length)); await corrige(); await poser([e.ordre[0], ...[...e.ordre.slice(1)].reverse()]); await corrige();
          const deja = await page.locator(".suite li .btn").count(); await poser(e.ordre.slice(deja)); } else await poser(e.ordre);
      }
      if (e.type === "tri") {
        const vus = new Set();
        while (await page.locator("[data-bac]").count()) { const i = +(await page.locator(".carte").getAttribute("data-i")); const b = e.cartes[i].bac;
          if (faux && !vus.has(i)) { vus.add(i); await t(`[data-bac="${1 - b}"]`); await corrige(); } else await t(`[data-bac="${b}"]`); }
        await T("valider");
      }
      if (e.type === "observer") { await T("observer"); await page.waitForSelector('[data-choix="0"]', { state: "visible", timeout: 14000 }); await controle(page, `${ou} ${e.id} choix`);
        if (photos && !faux) await page.screenshot({ path: `${photos}/${nomNav}-${taille.width}-${jeu}-${n + 1}b.png`, fullPage: true });
        for (const [i, c] of e.choix.entries()) if (!c.bon && faux) { await t(`[data-choix="${i}"]`); await corrige(); } await t(`[data-choix="${e.choix.findIndex((c) => c.bon)}"]`); }
      if (e.type === "mains") {
        if (faux) { await T("valider"); for (const x of e.zones.filter((x) => !x.bon)) { await z(x.id); await t('[data-choix="0"]'); await T("valider"); await corrige(); } }
        await z(e.zones.find((x) => x.bon).id);
        if (faux) { await T("valider"); await corrige(); for (let i = 0; i < 5; i++) await T("plus"); await T("valider"); await corrige(); for (let i = 0; i < 2; i++) await T("moins"); await T("valider"); await corrige(); } else { await T("plus"); await T("plus"); }
        await t(`[data-choix="${e.relachement.choix.findIndex((c) => c.bon)}"]`); await T("valider");
      }
      if (e.type === "rythme") {
        const cycle = async (ms, attente = 0) => { await masser(page, e.nombre, ms); if (e.insufflations) { await T("insuffler"); await page.waitForFunction(() => !document.querySelector('[data-t="insuffler"]').disabled); await controle(page, `${ou} ${e.id} pause`); await T("insuffler"); if (attente) await page.waitForTimeout(attente); await T("reprise"); } };
        if (faux) { await cycle(300); await corrige(); await T("repere"); await cycle(760); await corrige(); if (e.insufflations) { await cycle(545, 9900); await corrige(); } }
        await cycle(545);
      }
      if (e.type === "combinaison") {
        for (const i of e.rangees.keys()) await t(`[data-rang="${i}"][data-option="${e.rangees[i].options.findIndex((o) => o.bon)}"]`);
        if (faux) for (const [i, r] of e.rangees.entries()) { for (const [k, o] of r.options.entries()) if (!o.bon) { await t(`[data-rang="${i}"][data-option="${k}"]`); await T("valider"); await corrige(); } await t(`[data-rang="${i}"][data-option="${r.options.findIndex((o) => o.bon)}"]`); }
        await T("valider");
      }
      if (e.type === "dae") for (const [i, d] of e.deroule.entries()) {
        await page.waitForSelector(`[data-pas="${i}"]`); await controle(page, `${ou} ${e.id} ${i}`);
        if (photos && !faux) await page.screenshot({ path: `${photos}/${nomNav}-${taille.width}-${jeu}-${n + 1}-${i}.png`, fullPage: true });
        if (faux) for (const [k, c] of (d.choix || []).entries()) if (!c.bon) { await t(`[data-choix="${k}"]`); await corrige(); }
        if (d.genre === "allumer") await T("marche");
        if (d.genre === "electrodes") { if (faux) for (const x of d.zones.filter((x) => !x.bon)) { await z("A"); await z(x.id); await T("coller"); await corrige(); } await page.evaluate(() => document.querySelectorAll('.zone[aria-pressed="true"]').forEach((b) => b.click())); for (const x of d.zones.filter((x) => x.bon)) await z(x.id); await T("coller"); }
        if (d.personnes) { const go = d.genre === "choc" ? "choc" : "ecarte"; if (faux) { await T(go); await corrige(); } for (const [k, p] of d.personnes.entries()) if (p.touche) await t(`[data-personne="${k}"]`); await T(go); }
        if (d.genre === "choix") await t(`[data-choix="${d.choix.findIndex((c) => c.bon)}"]`);
      }
      if (e.type === "journal") {
        const L = [...e.lignes.keys()], ok = L.filter((i) => e.lignes[i].faute);
        if (faux) for (const i of L.filter((i) => !e.lignes[i].faute)) { await t(`[data-ligne="${i}"]`); await t(`[data-ligne="${ok[0]}"]`); await t(`[data-ligne="${ok[1]}"]`); await T("valider"); await corrige(); for (const k of [i, ok[0], ok[1]]) await t(`[data-ligne="${k}"]`); }
        for (const i of ok) await t(`[data-ligne="${i}"]`); await T("valider");
      }
      if (e.type === "code") { const taper = async (c) => { for (const x of c) await t(`[data-touche="${x}"]`); await t('[data-touche="Ouvrir"]'); };
        if (faux) { for (const c of [...Object.keys(e.erreurs || {}), "9".repeat(e.reponse.length), ...(e.panneaux ? ["748", "157"] : [])]) { await taper(c); await corrige(); } } await taper(e.reponse); }
      if (e.type === "fouille") await T("valider");
      await page.waitForSelector('[data-t="bravo"]'); await controle(page, `${ou} ${e.id} bravo`); await T("fermer");
    }
    await page.waitForSelector('[data-etape="bilan"]'); await controle(page, ou + " bilan");
    if (photos) await page.screenshot({ path: `${photos}/${nomNav}-${taille.width}-${jeu}-bilan-${mode}.png`, fullPage: true });
    const score = await page.locator('[data-t="score"]').textContent();
    if (!faux && score !== "100") soucis.push(ou + " : score " + score + " au lieu de 100");
    await T("partager");
    console.log(`OK  ${ou}  score ${score}, ${erreurs} erreurs corrigées`);
  } catch (e) { soucis.push(`${ou} BLOQUÉ à ${etape} : ${e.message.split("\n")[0]}`); if (photos) await page.screenshot({ path: `${photos}/BLOQUE-${nomNav}-${taille.width}-${jeu}-${mode}.png` }).catch(() => {}); }
  await ctx.close();
}

const navs = { Chrome: await chromium.launch({ channel: "chrome" }), Safari: await webkit.launch() };
const tailles = [{ width: 360, height: 640 }, { width: 390, height: 844 }];
const file = [];
for (const [n, nav] of Object.entries(navs)) for (const ta of tailles) for (const j of ["domicile", "gymnase", "soins"]) for (const m of ["parfait", "erreurs"]) if (!process.env.FILTRE || `${n} ${ta.width} ${j} ${m}`.match(process.env.FILTRE)) file.push(() => partie(nav, j, ta, m, n));
await Promise.all(Array.from({ length: 12 }, async () => { while (file.length) await file.shift()(); }));

console.log(soucis.length ? "\nPROBLÈMES\n" + [...new Set(soucis)].join("\n") : "\nAucun problème.");
process.exit(soucis.length ? 1 : 0);
