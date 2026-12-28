/* Espace formatrice : tout est tiré des fichiers de contenu, donc toujours à jour. */
(function () {
  const S = window.SOURCES || { points: {}, avalider: [], lien: "" };
  const cible = document.getElementById("fiches");
  const n = (b, attrs, ...e) => { const x = document.createElement(b); Object.entries(attrs || {}).forEach(([k, v]) => x.setAttribute(k, v)); e.flat().forEach((c) => c && x.append(c)); return x; };
  const liste = (t, b = "ul") => n(b, {}, t.map((x) => n("li", {}, x)));

  function solution(e) {
    const carte = (id) => e.cartes.find((c) => c.id === id).texte;
    switch (e.type) {
      case "fouille": return [liste(e.objets.filter((o) => o.bon).map((o) => `${o.nom} : ${o.texte}`))];
      case "ordre": return [liste(e.ordre.map(carte), "ol"), ...e.cartes.filter((c) => c.piege).map((c) => n("p", {}, `Piège : ${c.texte}. ${c.piege}`))];
      case "tri": return e.bacs.map((b, i) => n("div", {}, n("b", {}, b), liste(e.cartes.filter((c) => c.bac === i).map((c) => `${c.texte} ${c.explication}`))));
      case "observer": return [n("p", {}, e.choix.find((c) => c.bon).texte)];
      case "mains": return [n("p", {}, `${e.zones.find((z) => z.bon).nom}. De ${e.profondeur.min} à ${e.profondeur.max} cm. ${e.relachement.choix.find((c) => c.bon).texte}`)];
      case "rythme": return [n("p", {}, `${e.nombre} appuis entre 100 et 120 par minute` + (e.insufflations ? `, 2 insufflations, reprise en ${e.pauseMax} secondes au plus.` : "."))];
      case "combinaison": return [liste(e.rangees.map((r) => `${r.nom} ${r.options.find((o) => o.bon).texte}`))];
      case "dae": return [liste(e.deroule.map((d) => {
        if (d.genre === "allumer") return "Allumer l'appareil.";
        if (d.genre === "electrodes") return "Électrodes : " + d.zones.filter((z) => z.bon).map((z) => `${z.id}, ${z.nom.toLowerCase()}`).join(" ; ") + ".";
        if (d.genre === "ecarter") return "Pendant l'analyse, écarter : " + d.personnes.filter((p) => p.touche).map((p) => p.nom).join(", ") + ".";
        if (d.genre === "choc") return "Écarter " + d.personnes.filter((p) => p.touche).map((p) => p.nom).join(", ") + ", puis bouton orange.";
        return `« ${d.ecran} » : ${d.choix.find((c) => c.bon).texte}`;
      }), "ol")];
      case "journal": return [liste(e.lignes.filter((l) => l.faute).map((l) => `${l.heure} : ${l.texte} ${l.explication}`))];
      case "code": return [n("p", {}, n("b", {}, `Code : ${e.reponse}`)), e.panneaux && liste(e.panneaux.map((p) => p.explication))].filter(Boolean);
      default: return [];
    }
  }

  const imprimer = n("button", { type: "button", class: "btn principal sansimpression" }, "Imprimer les fiches");
  imprimer.onclick = () => window.print();
  cible.append(imprimer);

  Object.entries(window.JEUX).sort((a, b) => a[1].numero - b[1].numero).forEach(([id, j]) => {
    const f = n("section", { class: "fiche", "data-jeu": id },
      n("h2", {}, `Jeu ${j.numero} : ${j.titre}`), n("p", {}, `${j.lieu}. ${j.niveau}. ${j.duree}.`),
      n("h3", {}, "Objectifs pédagogiques"), liste(j.formatrice.objectifs),
      n("h3", {}, "Solutions"),
      j.etapes.map((e, i) => n("div", { class: "sol" }, n("b", {}, `${i + 1}. ${e.titre}`), solution(e), n("p", {}, "À retenir : " + e.conduite), n("p", { class: "petit" }, "Sources : " + e.sources.join(", ")))),
      n("h3", {}, "Trois questions de débriefing"), liste(j.formatrice.debriefing, "ol"),
      n("h3", {}, "Sources de ce jeu"),
      n("ul", { class: "src" }, [...new Set(j.etapes.flatMap((e) => e.sources))].sort().map((s) => n("li", {}, n("b", {}, s + " "), S.points[s] ? `${S.points[s].point}. ${S.points[s].texte} (${S.points[s].lieu})` : "référence absente de SOURCES.md"))),
      n("p", { class: "src" }, "Texte de référence : ", n("a", { href: S.lien }, "ERC Guidelines 2025, Adult Basic Life Support")));
    cible.append(f);
  });

  cible.append(n("section", { class: "fiche" }, n("h2", {}, "À valider avant de diffuser"),
    n("ol", {}, S.avalider.map((v) => n("li", {}, v.point, " Dans les jeux : " + v.jeu)))));
  cible.append(n("p", { class: "avis" }, window.COMMUN.avertissement));
})();
