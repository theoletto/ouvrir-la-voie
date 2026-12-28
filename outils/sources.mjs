// Recopie SOURCES.md dans docs/contenu/sources.js (utilisé par l'espace formatrice)
// et vérifie que chaque numéro de source cité dans les jeux existe.   Usage : node outils/sources.mjs
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const racine = new URL("../", import.meta.url);
const md = readFileSync(new URL("SOURCES.md", racine), "utf8");
const cases = (l) => l.split("|").slice(1, -1).map((c) => c.trim().replace(/\*\*/g, ""));
const points = {}, avalider = [];
for (const l of md.split(/\r?\n/)) {
  if (/^\| S\d\d /.test(l)) { const [id, point, texte, , lieu] = cases(l); points[id] = { point, texte, lieu }; }
  if (/^\| V\d+ /.test(l)) { const [, point, jeu] = cases(l); avalider.push({ point, jeu }); }
}
const lien = md.match(/https:\/\/doi\.org\/\S+/)[0];
writeFileSync(new URL("docs/contenu/sources.js", racine), "/* Fichier fabriqué à partir de SOURCES.md. Ne pas modifier ici. */\nwindow.SOURCES = " + JSON.stringify({ lien, points, avalider }, null, 1) + ";\n");
globalThis.window = {};
for (const f of readdirSync(new URL("docs/contenu/", racine))) if (f.startsWith("jeu-")) await import(new URL("docs/contenu/" + f, racine));
const cites = new Set(); let faux = 0;
for (const [id, j] of Object.entries(window.JEUX)) for (const e of [...j.etapes, ...(j.finSources ? [{ id: "fin", sources: j.finSources }] : [])]) {
  if (!e.sources?.length) { console.log("SANS SOURCE", id, e.id); faux++; }
  for (const s of e.sources ?? []) { cites.add(s); if (!points[s]) { console.log("SOURCE INCONNUE", id, e.id, s); faux++; } }
}
console.log(`${Object.keys(points).length} sources, ${cites.size} citées, ${avalider.length} points à valider, ${faux} erreur(s). Non citées : ${Object.keys(points).filter((s) => !cites.has(s)).join(", ") || "aucune"}`);
process.exitCode = faux ? 1 : 0;
