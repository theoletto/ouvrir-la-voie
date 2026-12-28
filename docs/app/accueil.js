/* Page d'accueil : les textes viennent du dossier « contenu ». */
(function () {
  const C = window.COMMUN || {}, JX = window.JEUX || {};
  const mettre = (id, t) => { document.getElementById(id).textContent = t || ""; };
  mettre("nom", C.nom); mettre("accroche", C.accroche); mettre("presentation", C.presentation);
  mettre("avertissement", C.avertissement); mettre("urgence", C.urgence); mettre("reference", C.reference);
  const couloir = document.getElementById("couloir");
  Object.entries(JX).sort((a, b) => a[1].numero - b[1].numero).forEach(([id, j]) => {
    const a = document.createElement("a");
    a.className = "porte"; a.href = id + ".html"; a.dataset.jeu = id;
    a.innerHTML = `<span class="dessin">${window.DESSINS.portes[id] || ""}</span><span class="txt"><strong></strong><span class="meta"></span><span class="res"></span><span class="entrer">Jouer</span></span>`;
    a.querySelector("strong").textContent = j.titre;
    a.querySelector(".meta").textContent = `${j.niveau}, ${j.duree}`;
    a.querySelector(".res").textContent = j.lieu;
    couloir.append(a);
  });
  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
