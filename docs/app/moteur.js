/* Moteur des jeux. Les textes médicaux sont dans le dossier « contenu », pas ici. */
(function () {
  "use strict";
  const ID = document.body.dataset.jeu;
  const J = window.JEUX && window.JEUX[ID];
  const C = window.COMMUN;
  const D = window.DESSINS;
  const app = document.getElementById("app");

  if (!J || !C) {
    app.innerHTML = '<main class="page"><h1>Le jeu ne peut pas s\'ouvrir</h1><p>Un fichier de contenu est absent ou contient une faute de frappe : une virgule ou un guillemet manquant, le plus souvent. Annulez la dernière modification.</p></main>';
    return;
  }

  /* ---------- Outils ---------- */
  const PLEIN = 10, PAR_ERREUR = 2, PAR_INDICE = 1, MINIMUM = 4;
  const CLE = "ouvrir-la-voie-" + ID;

  function el(balise, attrs, ...enfants) {
    const n = document.createElement(balise);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "html") n.innerHTML = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    enfants.flat().forEach((e) => { if (e !== null && e !== undefined && e !== false) n.append(e); });
    return n;
  }
  const btn = (texte, onclick, classe = "", attrs = {}) => el("button", { type: "button", class: "btn " + classe, onclick, ...attrs }, texte);
  const choix = (texte, onclick, attrs) => btn(texte, onclick, "choix", attrs);
  function melange(t) {
    const r = t.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  }
  const duree = (s) => `${Math.floor(s / 60)} min ${String(Math.floor(s % 60)).padStart(2, "0")}`;

  /* ---------- État de la partie, gardé sur ce téléphone seulement ---------- */
  const neuf = () => ({ etape: -1, temps: 0, stats: J.etapes.map(() => ({ erreurs: 0, indices: 0, solution: false, fini: false })) });
  let P = neuf();
  const lire = () => { try { const v = JSON.parse(sessionStorage.getItem(CLE)); return v && v.stats && v.stats.length === J.etapes.length ? v : null; } catch (e) { return null; } };
  const garder = () => { try { sessionStorage.setItem(CLE, JSON.stringify(P)); } catch (e) { /* mode privé : on joue sans sauvegarde */ } };
  const oublier = () => { try { sessionStorage.removeItem(CLE); } catch (e) { /* rien à effacer */ } };
  const preference = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };

  let chronoVisible = preference("olv-chrono") !== "non";
  if (preference("olv-grand") === "oui") document.documentElement.classList.add("grand");
  let enJeu = false, nettoyer = null, boutonChrono = null;

  function majChrono() {
    if (!boutonChrono) return;
    boutonChrono.textContent = chronoVisible ? duree(P.temps) : "Temps masqué";
    boutonChrono.setAttribute("aria-label", chronoVisible ? "Temps écoulé " + duree(P.temps) + ". Toucher pour masquer." : "Temps masqué. Toucher pour afficher.");
  }
  setInterval(() => { if (enJeu && !document.hidden) { P.temps++; majChrono(); if (P.temps % 5 === 0) garder(); } }, 1000);

  /* ---------- Fenêtre de correction ---------- */
  function feuille({ bon, titre, corps, bouton, suite, autre }) {
    const h = el("h2", { tabindex: "-1" }, el("span", { class: "signe", "aria-hidden": "true" }, bon ? "✓" : "!"), titre);
    const fermer = (f) => { voile.remove(); app.inert = false; if (f) f(); };
    const f = el("div", { class: "feuille" + (bon ? "" : " non"), role: "dialog", "aria-modal": "true", "aria-label": titre, "data-t": bon ? "bravo" : "correction" },
      h, corps.map((t) => (typeof t === "string" ? el("p", {}, t) : t)),
      btn(bouton, () => fermer(suite), "principal", { "data-t": "fermer" }),
      autre && el("button", { type: "button", class: "lien", "data-t": "autre", onclick: () => fermer(autre.action) }, autre.texte));
    const voile = el("div", { class: "voile" }, f);
    app.inert = true;
    document.body.append(voile);
    h.focus();
  }
  const refs = (s) => el("p", { class: "petit" }, "Source : ERC 2025, " + s.join(", "));

  /* ---------- Écrans ---------- */
  function vue(...contenu) {
    if (nettoyer) { nettoyer(); nettoyer = null; }
    boutonChrono = null;
    app.replaceChildren(...contenu);
    window.scrollTo(0, 0);
    const t = app.querySelector("h1, h2");
    if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
  }

  function boutonTexte() {
    const b = btn("", () => {
      const g = document.documentElement.classList.toggle("grand");
      preference("olv-grand", g ? "oui" : "non");
      nom();
    }, "", { "data-t": "texte" });
    const nom = () => { b.textContent = document.documentElement.classList.contains("grand") ? "Texte plus petit" : "Texte plus grand"; };
    nom();
    return b;
  }

  function accueil() {
    enJeu = false;
    const reprise = lire();
    const enCours = reprise && reprise.etape >= 0 && reprise.etape < J.etapes.length;
    vue(
      el("header", { class: "barre" }, el("div", { class: "page" }, el("div", { class: "ou" }, J.lieu), el("a", { href: "index.html", class: "lien", style: "color:#fff" }, "Accueil"))),
      el("main", { class: "page pile" },
        el("h1", {}, J.titre),
        J.intro.map((t) => el("p", {}, t)),
        el("p", { class: "consigne" }, J.mission),
        enCours && btn(`Reprendre à l'étape ${reprise.etape + 1}`, () => { P = reprise; etape(); }, "principal", { "data-t": "reprendre" }),
        btn(enCours ? "Recommencer au début" : "Commencer", () => { P = neuf(); P.etape = 0; etape(); }, enCours ? "" : "principal", { "data-t": "commencer" }),
        el("h2", {}, "Comment jouer"),
        el("ul", { class: "pile", style: "gap:8px;padding-left:1.2em" }, C.aide.map((t) => el("li", {}, t))),
        boutonTexte(),
        el("p", { class: "avis" }, C.avertissement),
        el("p", { class: "petit" }, C.sensible + " " + C.urgence),
        el("p", { class: "petit" }, C.reference)
      ));
  }

  function etape() {
    if (P.etape >= J.etapes.length) return bilan();
    enJeu = true;
    garder();
    const e = J.etapes[P.etape];
    const s = P.stats[P.etape];
    boutonChrono = el("button", { type: "button", "data-t": "chrono", onclick: () => { chronoVisible = !chronoVisible; preference("olv-chrono", chronoVisible ? "oui" : "non"); majChrono(); } });
    const bChrono = boutonChrono;
    const zone = el("div", { class: "pile" });
    const listeIndices = el("div", { class: "indices", hidden: true, "aria-live": "polite" });
    const bIndice = btn("", () => { s.indices++; garder(); montrerIndices(); }, "", { "data-t": "indice" });
    const bSolution = el("button", { type: "button", class: "lien", "data-t": "solution", hidden: true, onclick: solution }, "Voir la réponse et continuer");

    function montrerIndices() {
      const n = Math.min(s.indices, e.indices.length);
      listeIndices.hidden = n === 0;
      listeIndices.replaceChildren(...e.indices.slice(0, n).map((t, i) => el("p", {}, el("b", {}, `Indice ${i + 1} : `), t)));
      bIndice.textContent = n < e.indices.length ? `Indice (${n} sur ${e.indices.length})` : "Tous les indices sont affichés";
      bIndice.disabled = n >= e.indices.length;
      bSolution.hidden = !(n >= e.indices.length || s.erreurs >= 3);
    }
    function solution() {
      s.solution = true; s.fini = true; garder();
      feuille({ bon: true, titre: "La réponse", corps: [e.solution || e.indices[e.indices.length - 1], e.conduite, refs(e.sources)], bouton: "Continuer", suite: suivante });
    }
    function suivante() { P.etape++; garder(); etape(); }

    const outils = {
      reussir() {
        if (s.fini) return;
        s.fini = true; garder();
        feuille({ bon: true, titre: s.erreurs ? "C'est ça !" : "Bravo !", corps: [e.bravo, refs(e.sources)], bouton: P.etape + 1 < J.etapes.length ? "Continuer" : "Voir la fin", suite: suivante });
      },
      erreur(texte, apres) {
        s.erreurs++; garder();
        feuille({
          bon: false, titre: "Pas tout à fait", corps: [texte, refs(e.sources)], bouton: "J'ai compris, je réessaie",
          suite: () => { montrerIndices(); if (apres) apres(); },
          autre: s.erreurs >= 3 ? { texte: "Voir la réponse et continuer", action: solution } : null
        });
      },
      stats: s,
      surSortie(f) { nettoyer = f; }
    };

    vue(
      el("header", { class: "barre" },
        el("div", { class: "page" }, el("div", { class: "ou" }, `Étape ${P.etape + 1} sur ${J.etapes.length}`), bChrono),
        el("div", { class: "avance", "aria-hidden": "true" }, J.etapes.map((_, i) => el("i", { class: i < P.etape ? "fait" : "" })))),
      el("main", { class: "page pile", "data-etape": e.id },
        el("h1", {}, e.titre), el("p", {}, e.situation), el("p", { class: "consigne" }, e.consigne),
        zone, el("div", { class: "pied" }, listeIndices, bIndice, bSolution)));
    boutonChrono = bChrono;
    majChrono(); montrerIndices();
    MECA[e.type](zone, e, outils);
  }

  function resultat() {
    let total = 0;
    const acquis = [], revoir = [];
    J.etapes.forEach((e, i) => {
      const s = P.stats[i];
      total += s.solution ? 0 : Math.max(MINIMUM, PLEIN - s.erreurs * PAR_ERREUR - s.indices * PAR_INDICE);
      (!s.solution && s.erreurs === 0 && s.indices <= 1 ? acquis : revoir).push(e);
    });
    return { score: Math.round((total * 100) / (J.etapes.length * PLEIN)), acquis, revoir };
  }

  function bilan() {
    enJeu = false; garder();
    const r = resultat();
    const texte = [
      `${C.nom} : ${J.titre}`, `Score : ${r.score} sur 100. Temps : ${duree(P.temps)}.`,
      "Maîtrisé : " + (r.acquis.map((e) => e.point).join(", ") || "à construire") + ".",
      "À revoir : " + (r.revoir.map((e) => e.point).join(", ") || "rien") + "."
    ].join("\n");
    const etat = el("p", { "aria-live": "polite" });
    async function partager() {
      if (navigator.share) { try { await navigator.share({ title: "Mon bilan", text: texte }); return; } catch (x) { if (x.name === "AbortError") return; } }
      try { await navigator.clipboard.writeText(texte); etat.textContent = "Bilan copié. Collez-le dans un message à votre formatrice."; }
      catch (x) { etat.replaceChildren("Copiez ce texte :", el("textarea", { rows: 7, style: "width:100%", readonly: true }, texte)); }
    }
    vue(
      el("header", { class: "barre" }, el("div", { class: "page" }, el("div", { class: "ou" }, "Votre bilan"))),
      el("main", { class: "page pile", "data-etape": "bilan" },
        el("h1", {}, "La voie est ouverte"),
        el("p", {}, J.fin),
        J.finSources && refs(J.finSources),
        el("div", { class: "score" }, el("b", { "data-t": "score" }, String(r.score)), el("div", {}, el("strong", {}, "sur 100"), el("div", {}, "Temps : " + duree(P.temps)), el("div", {}, J.titre))),
        el("h2", {}, r.acquis.length ? "Vous maîtrisez" : "Vous avez terminé"),
        r.acquis.length ? el("ul", { class: "bilan" }, r.acquis.map((e) => el("li", {}, "✓ " + e.point))) : el("p", {}, "Une première partie sert à repérer ce qu'il faut revoir. Rejouez pour progresser."),
        r.revoir.length > 0 && el("h2", {}, "À revoir"),
        r.revoir.length > 0 && el("ul", { class: "bilan revoir" }, r.revoir.map((e) => el("li", {}, el("b", {}, e.point), el("br"), e.conduite))),
        btn("Partager mon bilan", partager, "principal", { "data-t": "partager" }), etat,
        el("p", { class: "petit" }, "Vous pouvez aussi faire une capture d'écran."),
        btn("Rejouer", () => { oublier(); P = neuf(); accueil(); }, "", { "data-t": "rejouer" }),
        el("a", { class: "btn", href: "index.html" }, "Choisir un autre jeu"),
        el("p", { class: "avis" }, C.avertissement)));
  }

  /* ---------- Mécaniques ---------- */
  function zonesCorps(zones, max, change) {
    let pris = [];
    const ronds = {}, lignes = {};
    const maj = () => zones.forEach((z) => {
      const oui = pris.includes(z.id);
      ronds[z.id].setAttribute("aria-pressed", oui); lignes[z.id].setAttribute("aria-pressed", oui); lignes[z.id].classList.toggle("choisi", oui);
    });
    const toucher = (id) => { pris = pris.includes(id) ? pris.filter((x) => x !== id) : [...pris, id].slice(-max); maj(); if (change) change(pris); };
    const corps = el("div", { class: "corps", html: D.buste });
    zones.forEach((z) => {
      ronds[z.id] = el("button", { type: "button", class: "zone", style: `left:${z.x}%;top:${z.y}%`, "aria-label": z.nom, "data-zone": z.id, onclick: () => toucher(z.id) }, z.id);
      corps.append(ronds[z.id]);
      lignes[z.id] = choix(`${z.id}. ${z.nom}`, () => toucher(z.id));
    });
    maj();
    return { noeud: el("div", { class: "pile", style: "gap:8px" }, el("div", { class: "cote" }, el("span", {}, "Côté droit de la victime"), el("span", {}, "Côté gauche de la victime")), corps, Object.values(lignes)), pris: () => pris };
  }

  const MECA = {
    fouille(z, e, o) {
      const trouves = new Set();
      const dit = el("div", { class: "dit", "aria-live": "polite" }, "Touchez un objet pour l'examiner.");
      const compte = el("p", { class: "compte" });
      const suite = btn("Continuer", () => o.reussir(), "principal", { "data-t": "valider", hidden: true });
      const maj = () => { compte.textContent = `Trouvé : ${trouves.size} sur ${e.aTrouver}`; };
      z.append(el("div", { class: "piece " + e.scene }, e.objets.map((x, i) => {
        const etat = el("span", { class: "etat" });
        const b = el("button", { type: "button", class: "objet", "data-objet": i, onclick: () => {
          if (x.piege && !b.classList.contains("vu")) { b.classList.add("vu"); etat.textContent = "Inutile"; dit.textContent = x.texte; return o.erreur(x.texte); }
          b.classList.add(x.bon ? "trouve" : "vu");
          etat.textContent = x.bon ? "✓ Trouvé" : x.piege ? "Inutile" : "Examiné";
          dit.textContent = x.texte;
          if (x.bon) trouves.add(i);
          maj();
          if (trouves.size >= e.aTrouver && suite.hidden) { suite.hidden = false; suite.scrollIntoView({ block: "center" }); }
        } }, el("span", { html: D.objets[x.image], style: "display:contents" }), x.nom, etat);
        return b;
      })), dit, compte, suite);
      maj();
    },

    ordre(z, e, o) {
      let pose = [];
      const cartes = melange(e.cartes);
      const suite = el("ol", { class: "suite" }), reste = el("div", { class: "pile", style: "gap:8px" });
      const valider = btn("Valider l'ordre", () => {
        const faux = pose.findIndex((id, i) => id !== e.ordre[i]);
        if (faux < 0) return o.reussir();
        const c = e.cartes.find((x) => x.id === pose[faux]);
        const bons = faux ? ` Vos ${faux === 1 ? "première carte est bien placée" : faux + " premières cartes sont bien placées"}.`.replace("Vos première", "Votre première") : "";
        o.erreur((c.piege || e.pourquoi[e.ordre[faux]]) + bons, () => { pose = pose.slice(0, faux); dessine(); });
      }, "principal", { "data-t": "valider" });
      function dessine() {
        suite.replaceChildren(...e.ordre.map((_, i) => el("li", {}, el("span", { class: "num" }, String(i + 1)),
          pose[i] ? choix(e.cartes.find((c) => c.id === pose[i]).texte, () => { pose.splice(i, 1); dessine(); }, { "aria-label": `Position ${i + 1} : ${e.cartes.find((c) => c.id === pose[i]).texte}. Toucher pour retirer.` }) : el("span", { class: "vide" }))));
        reste.replaceChildren(...cartes.filter((c) => !pose.includes(c.id)).map((c) => choix(c.texte, () => { if (pose.length < e.ordre.length) { pose.push(c.id); dessine(); } }, { "data-carte": c.id })));
        valider.disabled = pose.length < e.ordre.length;
      }
      dessine();
      z.append(el("p", { class: "petit" }, "Touchez une carte placée pour la retirer."), suite, reste, valider);
    },

    tri(z, e, o) {
      let pile = e.cartes.slice();
      const compte = el("p", { class: "compte" }), carte = el("div", { class: "carte", "aria-live": "polite" });
      const retour = el("div", { class: "dit", hidden: true, "aria-live": "polite" });
      const range = (b) => {
        const c = pile[0];
        if (b !== c.bac) return o.erreur(c.explication, () => { pile = [...pile.slice(1), c]; retour.hidden = true; dessine(); });
        pile = pile.slice(1);
        retour.hidden = false; retour.textContent = "✓ " + c.explication;
        if (pile.length) dessine(); else { compte.textContent = "Tout est trié."; carte.hidden = true; boutons.replaceWith(btn("Continuer", () => o.reussir(), "principal", { "data-t": "valider" })); }
      };
      const boutons = el("div", { class: "deux" }, e.bacs.map((t, i) => btn(t, () => range(i), "", { "data-bac": i })));
      function dessine() { compte.textContent = `Encore ${pile.length} à trier`; carte.textContent = pile[0].texte; carte.dataset.i = e.cartes.indexOf(pile[0]); }
      dessine();
      z.append(compte, carte, boutons, retour);
    },

    observer(z, e, o) {
      let minuteur = null;
      const dessin = el("div", { html: D.respire });
      const barre = el("b"), jauge = el("div", { class: "jauge", role: "img", "aria-label": "Durée de l'observation : 10 secondes" }, barre);
      const releve = el("ol", { class: "releve", "aria-live": "polite" }, el("li", {}, "Prêt à observer."));
      const reponses = el("div", { class: "pile", hidden: true }, el("h2", {}, e.question),
        e.choix.map((c, i) => choix(c.texte, () => (c.bon ? o.reussir() : o.erreur(c.explication)), { "data-choix": i })));
      const lancer = btn("Observer", () => {
        lancer.disabled = true; releve.replaceChildren();
        const debut = performance.now(); let vus = 0;
        minuteur = setInterval(() => {
          const t = (performance.now() - debut) / 1000;
          barre.style.width = Math.min(100, t * 10) + "%";
          while (vus < e.releve.length && t >= e.releve[vus].a) {
            const r = e.releve[vus++];
            releve.append(el("li", {}, el("b", {}, r.a + " s : "), r.texte));
            if (r.souffle) { dessin.classList.add("souffle"); setTimeout(() => dessin.classList.remove("souffle"), 900); }
          }
          if (t >= 10) { clearInterval(minuteur); lancer.disabled = false; lancer.textContent = "Revoir ces 10 secondes"; reponses.hidden = false; }
        }, 100);
      }, "principal", { "data-t": "observer" });
      o.surSortie(() => clearInterval(minuteur));
      z.append(el("div", { class: "obs" }, dessin, jauge, releve), lancer, reponses);
    },

    mains(z, e, o) {
      const zc = zonesCorps(e.zones, 1);
      let cm = e.profondeur.depart, relache = null;
      const sortie = el("output", { "aria-live": "polite" });
      const maj = () => { sortie.textContent = cm + " cm"; };
      const pas = (d) => { cm = Math.max(1, Math.min(9, cm + d)); maj(); };
      const rel = e.relachement.choix.map((c, i) => choix(c.texte, () => { relache = i; rel.forEach((b, k) => { b.classList.toggle("choisi", k === i); b.setAttribute("aria-pressed", k === i); }); }, { "data-choix": i }));
      z.append(zc.noeud,
        el("h2", {}, "Profondeur"),
        el("div", { class: "profondeur" }, btn("−", () => pas(-1), "", { "aria-label": "Moins profond", "data-t": "moins" }), sortie, btn("+", () => pas(1), "", { "aria-label": "Plus profond", "data-t": "plus" })),
        el("h2", {}, e.relachement.question), ...rel,
        btn("Valider", () => {
          const zone = e.zones.find((x) => x.id === zc.pris()[0]);
          if (!zone) return annoncerManque("Choisissez d'abord où poser les mains.");
          if (relache === null) return annoncerManque("Répondez aussi à la question sur le relâchement.");
          if (!zone.bon) return o.erreur(zone.explication);
          if (cm < e.profondeur.min) return o.erreur(e.profondeur.trop_peu);
          if (cm > e.profondeur.max) return o.erreur(e.profondeur.trop);
          if (!e.relachement.choix[relache].bon) return o.erreur(e.relachement.choix[relache].explication);
          o.reussir();
        }, "principal", { "data-t": "valider" }), manque);
      maj();
    },

    rythme(z, e, o) {
      let t = [], phase = "masser", souffles = 0, finMasse = 0, horloge = null, son = null;
      const nb = el("b", {}, "0"), bpm = el("b", {}, "–");
      const aig = el("div", { class: "aig" });
      const verdict = el("p", { class: "verdict" }, "Prêt ? Commencez.");
      const cadre = el("div", { class: "pile" });
      const appui = el("button", { type: "button", class: "appui", "data-t": "appui" }, "Appuyer");
      const pause = el("p", { class: "verdict", hidden: true });
      const souffler = btn("", insuffler, "principal", { "data-t": "insuffler", hidden: true });
      const reprendre = btn("Reprendre les compressions", finir, "principal", { "data-t": "reprise", hidden: true });
      const bRepere = btn("Afficher le repère", () => { const oui = cadre.classList.toggle("repere-on"); bRepere.textContent = oui ? "Masquer le repère" : "Afficher le repère"; }, "", { "data-t": "repere", hidden: !(e.repere || o.stats.erreurs || o.stats.indices >= 3) });
      const bSon = btn("Ajouter un son", () => { if (son) { clearInterval(son); son = null; bSon.textContent = "Ajouter un son"; } else { bip(); son = setInterval(bip, 60000 / 110); bSon.textContent = "Couper le son"; } }, "", { hidden: bRepere.hidden });
      let audio = null;
      function bip() {
        try {
          audio = audio || new (window.AudioContext || window.webkitAudioContext)();
          const g = audio.createGain(), s = audio.createOscillator();
          s.frequency.value = 660; g.gain.setValueAtTime(0.15, audio.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.07);
          s.connect(g).connect(audio.destination); s.start(); s.stop(audio.currentTime + 0.08);
        } catch (x) { /* pas de son : le repère visuel suffit */ }
      }
      const rythme = (liste) => {
        const d = liste.slice(1).map((v, i) => v - liste[i]).sort((a, b) => a - b);
        const m = d.length >> 1;
        return d.length ? 60000 / (d.length % 2 ? d[m] : (d[m - 1] + d[m]) / 2) : 0;
      };
      function remise() {
        t = []; phase = "masser"; souffles = 0; clearInterval(horloge);
        nb.textContent = "0"; bpm.textContent = "–"; aig.style.left = "2%"; verdict.textContent = "Prêt ? Commencez."; verdict.hidden = false;
        appui.hidden = false; pause.hidden = souffler.hidden = reprendre.hidden = true;
        bRepere.hidden = bSon.hidden = false;
      }
      function presser(ev) {
        ev.preventDefault();
        if (phase !== "masser") return;
        appui.classList.add("bas"); setTimeout(() => appui.classList.remove("bas"), 110);
        const la = performance.now();
        if (t.length && la - t[t.length - 1] > 1500) { t = []; verdict.textContent = "Longue pause : on repart de zéro."; }
        t.push(la);
        nb.textContent = String(t.length);
        if (t.length >= 4) {
          const v = Math.round(rythme(t.slice(-7)));
          bpm.textContent = String(v);
          aig.style.left = Math.max(2, Math.min(98, v - 60)) + "%";
          verdict.textContent = v < 100 ? "Plus vite" : v > 120 ? "Moins vite" : "✓ Bon rythme";
        }
        if (t.length >= e.nombre) {
          phase = "attente";
          if (e.insufflations) debutPause(); else setTimeout(juger, 250);
        }
      }
      const moyen = () => Math.round(rythme(t.slice(4)));
      function juger(duPause) {
        const v = moyen();
        const chiffre = ` Votre rythme : ${v} par minute.`;
        if (v < 100) return o.erreur(e.lent + chiffre, remise);
        if (v > 120) return o.erreur(e.vite + chiffre, remise);
        if (duPause > e.pauseMax) return o.erreur(e.pauseLongue + ` Votre pause : ${Math.round(duPause)} secondes.`, remise);
        o.reussir();
      }
      function debutPause() {
        finMasse = performance.now();
        appui.hidden = true; verdict.hidden = true; pause.hidden = false; souffler.hidden = false;
        souffler.disabled = false; souffler.textContent = "Insufflation 1";
        const maj = () => { pause.textContent = `Pause : ${Math.floor((performance.now() - finMasse) / 1000)} s sur ${e.pauseMax} au plus`; };
        maj(); horloge = setInterval(maj, 200);
        souffler.focus();
      }
      function insuffler() {
        souffler.disabled = true; souffler.textContent = "La poitrine se soulève…";
        setTimeout(() => {
          souffles++;
          if (souffles < 2) { souffler.disabled = false; souffler.textContent = "Insufflation 2"; souffler.focus(); }
          else { souffler.hidden = true; reprendre.hidden = false; reprendre.focus(); }
        }, 1000);
      }
      function finir() { clearInterval(horloge); juger((performance.now() - finMasse) / 1000); }
      appui.addEventListener("pointerdown", presser);
      appui.addEventListener("keydown", (ev) => { if ((ev.key === " " || ev.key === "Enter") && !ev.repeat) presser(ev); });
      o.surSortie(() => { clearInterval(horloge); clearInterval(son); if (audio) audio.close(); });
      cadre.append(
        el("div", { class: "compteurs" }, el("div", {}, nb, `appuis sur ${e.nombre}`), el("div", {}, bpm, "par minute")),
        el("div", {}, el("div", { class: "cadran", "aria-hidden": "true" }, el("div", { class: "bon" }), aig), el("div", { class: "echelle" }, el("span", {}, "Trop lent"), el("span", {}, "100 à 120"), el("span", {}, "Trop vite"))),
        verdict, appui, pause, souffler, reprendre, bRepere, bSon);
      z.append(cadre);
    },

    combinaison(z, e, o) {
      const pris = e.rangees.map(() => null);
      if (e.plan) z.append(el("div", { class: "obs", html: D.plan }));
      e.rangees.forEach((r, i) => {
        const bs = r.options.map((x, k) => choix(x.texte, () => { pris[i] = k; bs.forEach((b, q) => { b.classList.toggle("choisi", q === k); b.setAttribute("aria-pressed", q === k); }); }, { "data-rang": i, "data-option": k }));
        z.append(el("div", { class: "pile", style: "gap:8px" }, el("h2", {}, r.nom), bs));
      });
      z.append(btn("Valider", () => {
        if (pris.includes(null)) return annoncerManque("Choisissez une réponse par ligne.");
        const faux = pris.map((k, i) => e.rangees[i].options[k]).find((x) => !x.bon);
        if (faux) o.erreur(faux.explication); else o.reussir();
      }, "principal", { "data-t": "valider" }), manque);
    },

    dae(z, e, o) {
      let n = 0;
      function pas() {
        const d = e.deroule[n];
        const suivant = () => { n++; if (n < e.deroule.length) { pas(); z.scrollIntoView({ block: "start" }); window.scrollBy(0, -90); } else o.reussir(); };
        const marche = el("button", { type: "button", class: "marche" + (d.genre === "allumer" ? " actif" : ""), "data-t": "marche", onclick: () => { if (d.genre === "allumer") suivant(); } }, d.genre === "allumer" ? "Allumer" : "Allumé");
        const bas = el("div", { class: "pile", style: "gap:10px" });
        let restent = [];
        const tchoc = el("button", { type: "button", class: "tchoc" + (d.genre === "choc" ? " actif" : ""), "data-t": "choc", onclick: () => { if (d.genre !== "choc") return; if (restent.length) o.erreur(d.explication); else suivant(); } }, "Choc");
        const gens = () => {
          restent = d.personnes.filter((p) => p.touche);
          return el("div", { class: "pers" }, d.personnes.map((p, i) => {
            const etat = el("span", {}, p.etat);
            const b = btn("", () => { restent = restent.filter((x) => x !== p); etat.textContent = p.touche ? "✓ s'est écarté(e)" : "✓ ne touche pas la victime"; b.classList.add("loin"); }, "", { "data-personne": i });
            b.append(el("b", {}, p.nom), etat);
            return b;
          }));
        };
        if (d.genre === "allumer" || d.genre === "choix") bas.append(...(d.choix || []).map((c, i) => choix(c.texte, () => (c.bon ? suivant() : o.erreur(c.explication)), { "data-choix": i })));
        if (d.genre === "electrodes") {
          const zc = zonesCorps(d.zones, 2);
          bas.append(zc.noeud, btn("Coller les électrodes", () => {
            const p = zc.pris().map((id) => d.zones.find((x) => x.id === id));
            if (p.length < 2) return annoncerManque("Choisissez deux emplacements.");
            const faux = p.find((x) => !x.bon);
            if (faux) o.erreur(faux.explication); else suivant();
          }, "principal", { "data-t": "coller" }), manque);
        }
        if (d.genre === "ecarter") bas.append(gens(), btn(d.bouton, () => (restent.length ? o.erreur(d.explication) : suivant()), "principal", { "data-t": "ecarte" }));
        if (d.genre === "choc") bas.append(gens());
        manque.textContent = "";
        z.replaceChildren(
          el("div", { class: "dae", "data-pas": n }, el("div", { class: "ecran", "aria-live": "polite" }, d.ecran), el("div", { class: "touches" }, marche, tchoc)),
          el("p", { style: "font-weight:700" }, d.texte), bas);
      }
      pas();
    },

    journal(z, e, o) {
      const pris = new Set();
      const compte = el("p", { class: "compte", "aria-live": "polite" });
      const maj = () => { compte.textContent = `Choisi : ${pris.size} sur ${e.nombre}`; };
      z.append(el("div", { class: "lignes" }, e.lignes.map((l, i) => {
        const b = btn("", () => { if (pris.has(i)) pris.delete(i); else pris.add(i); b.classList.toggle("choisi", pris.has(i)); b.setAttribute("aria-pressed", pris.has(i)); maj(); }, "", { "data-ligne": i, "aria-pressed": "false" });
        b.append(el("small", {}, l.heure + " "), l.texte);
        return b;
      })), compte, btn("Valider", () => {
        if (pris.size !== e.nombre) return annoncerManque(`Choisissez exactement ${e.nombre} lignes.`);
        const faux = [...pris].map((i) => e.lignes[i]).filter((l) => !l.faute);
        if (faux.length) o.erreur(`${faux[0].heure} : ${faux[0].explication}`); else o.reussir();
      }, "principal", { "data-t": "valider" }), manque);
      maj();
    },

    code(z, e, o) {
      let saisi = "";
      const sortie = el("output", { "aria-live": "polite", "data-t": "ecran-code" });
      const maj = () => { sortie.textContent = saisi.padEnd(e.reponse.length, "•"); sortie.setAttribute("aria-label", "Code saisi : " + (saisi.split("").join(" ") || "vide")); };
      function verifier() {
        if (saisi.length < e.reponse.length) return annoncerManque(`Il faut ${e.reponse.length} chiffres.`);
        if (saisi === e.reponse) return o.reussir();
        let texte = (e.erreurs && e.erreurs[saisi]) || "";
        if (!texte && e.panneaux) {
          const p = e.panneaux.find((x) => !x.vrai && saisi.includes(x.chiffre)) || e.panneaux.find((x) => x.vrai && !saisi.includes(x.chiffre));
          if (p) texte = p.explication;
        }
        o.erreur(texte || e.erreur, () => { saisi = ""; maj(); });
      }
      if (e.note) z.append(el("p", { class: "note" }, e.note));
      if (e.panneaux) z.append(el("p", { class: "petit" }, "Touchez une affiche pour la barrer."), el("ul", { class: "affiches" }, e.panneaux.map((p) => {
        const b = el("button", { type: "button", "aria-pressed": "false", onclick: () => { b.setAttribute("aria-pressed", b.classList.toggle("barre-non")); } }, el("b", {}, p.chiffre), el("span", {}, p.texte));
        return el("li", {}, b);
      })));
      const touche = (t, f, classe) => el("button", { type: "button", class: classe, onclick: f, "data-touche": t }, t);
      z.append(el("div", { class: "clavier", role: "group", "aria-label": e.appareil }, el("b", {}, e.appareil), sortie,
        el("div", { class: "touches3" }, "123456789".split("").map((c) => touche(c, () => ajoute(c))), touche("Effacer", () => { saisi = saisi.slice(0, -1); maj(); }, "t"), touche("0", () => ajoute("0")), touche("Ouvrir", verifier, "t"))), manque);
      function ajoute(c) { if (saisi.length < e.reponse.length) { saisi += c; maj(); manque.textContent = ""; } }
      maj();
    }
  };

  const manque = el("p", { role: "status", "data-t": "manque", style: "font-weight:700" });
  function annoncerManque(t) { manque.textContent = t; }

  /* ---------- Départ ---------- */
  accueil();
  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
