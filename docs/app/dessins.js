/* Dessins des jeux (SVG). Aucun texte à modifier ici. */
(function () {
  const E = "#0f2a22"; // trait
  const o = (corps, vb = "0 0 80 64") => `<svg viewBox="${vb}" aria-hidden="true" focusable="false" stroke="${E}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" fill="none">${corps}</svg>`;

  const objets = {
    casserole: o(`<path d="M8 54h64" stroke-width="5"/><path d="M28 50c-3-4 2-5 0-9M40 50c-3-4 2-5 0-9M52 50c-3-4 2-5 0-9" stroke="#c2410c"/><path d="M20 22h40v13a5 5 0 0 1-5 5H25a5 5 0 0 1-5-5z" fill="#9fb4ad"/><path d="M60 26h16"/><path d="M32 16c-4-5 4-6 0-12M44 16c-4-5 4-6 0-12"/>`),
    photo: o(`<rect x="16" y="6" width="48" height="52" fill="#d9a35b"/><rect x="23" y="13" width="34" height="38" fill="#fff"/><circle cx="34" cy="28" r="5" fill="#9fb4ad"/><circle cx="47" cy="30" r="4" fill="#ffd23f"/><path d="M26 47c0-8 16-8 16 0M41 47c0-7 12-7 12 0"/>`),
    telephone: o(`<rect x="26" y="4" width="28" height="56" rx="5" fill="#1f4e79"/><rect x="30" y="11" width="20" height="38" fill="#e8f1ee"/><path d="M37 55h6" stroke="#fff"/><path d="M35 24c0 9 5 14 11 14" /><path d="M35 24l4-2M46 38l2-4"/>`),
    frigo: o(`<rect x="20" y="3" width="40" height="58" rx="4" fill="#e8f1ee"/><path d="M20 24h40M26 12v6M26 31v9"/><rect x="36" y="30" width="17" height="17" fill="#ffd23f"/><path d="M40 36h9M40 41h6"/>`),
    mixeur: o(`<path d="M30 6h18l-3 26H33z" fill="#cfe3dc"/><path d="M31 32h16v14H31z" fill="#7a8f88"/><path d="M47 42c14 0 6 12 18 12"/><path d="M42 59c0-6 32-6 32 0z" fill="#7fb6dd"/><path d="M12 14l6 7-7 3 7 8" stroke="#c2410c"/>`),
    radio: o(`<rect x="10" y="20" width="60" height="36" rx="5" fill="#b86f52"/><circle cx="28" cy="38" r="10" fill="#e8f1ee"/><path d="M46 30h16M46 38h16"/><circle cx="50" cy="47" r="2.5" fill="#ffd23f"/><path d="M54 20L68 5"/>`),
    planche: o(`<rect x="10" y="20" width="60" height="26" rx="8" fill="#d9a35b"/><path d="M18 27v12M62 27v12"/>`),
    lit: o(`<path d="M8 14v44M72 34v24M8 48h64"/><rect x="8" y="34" width="64" height="14" fill="#cfe3dc"/><rect x="12" y="26" width="18" height="8" rx="3" fill="#fff"/><path d="M52 40l8-20" stroke="#c2410c" stroke-width="5"/><circle cx="61" cy="17" r="5" fill="#c2410c"/>`),
    fenetre: o(`<rect x="16" y="5" width="48" height="52" fill="#1f3350"/><path d="M40 5v52M16 31h48"/><path d="M56 13a7 7 0 1 0 2 9 6 6 0 0 1-2-9z" fill="#ffd23f" stroke="none"/>`),
    tensiometre: o(`<rect x="8" y="22" width="34" height="26" rx="4" fill="#1f4e79"/><path d="M42 36c10 0 6 14 14 14"/><path d="M56 42c0-6 12-6 12 2s-4 14-6 14-6-8-6-16z" fill="#9fb4ad"/><circle cx="54" cy="16" r="11" fill="#fff"/><path d="M54 16l5-5"/>`),
    fauteuil: o(`<path d="M22 34V14a6 6 0 0 1 6-6h24a6 6 0 0 1 6 6v20" fill="#8c6bb0"/><path d="M12 30a5 5 0 0 1 10 0v8h36v-8a5 5 0 0 1 10 0v22H12z" fill="#a98bc7"/><path d="M18 52v7M62 52v7"/>`),
    defibrillateur: o(`<rect x="14" y="4" width="52" height="38" rx="5" fill="#0b7a50"/><path d="M40 35C22 24 27 11 34 11c4 0 6 4 6 4s2-4 6-4c7 0 12 13-6 24z" fill="#fff" stroke="none"/><path d="M42 14l-6 9h7l-5 8" stroke="#0b7a50" stroke-width="3"/><path d="M8 48h64M16 48v8M64 48v8"/><circle cx="16" cy="59" r="2.5"/><circle cx="64" cy="59" r="2.5"/>`)
  };

  /* Buste vu de face. La droite de la victime est à gauche de l'écran. */
  const buste = `<svg viewBox="0 0 300 300" aria-hidden="true" focusable="false" stroke="${E}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none">
    <path d="M122 4v26c0 12-20 16-52 26-22 7-34 22-38 48L14 214h36l14-70c4 46 2 90-2 152h176c-4-62-6-106-2-152l14 70h36L268 104c-4-26-16-41-38-48-32-10-52-14-52-26V4" fill="#e3cdb8"/>
    <path d="M84 72c20 2 40 6 62 12M216 72c-20 2-40 6-62 12" stroke-width="2.5"/>
    <path d="M150 86v78" stroke-width="9" stroke="#c9ad93"/>
    <path d="M150 172c-22 6-40 20-50 40M150 172c22 6 40 20 50 40" stroke-width="2.5"/>
    <path d="M148 246h4" stroke-width="5"/></svg>`;

  /* Personne allongée, tête basculée : la poitrine et la bouche s'animent. */
  const respire = `<svg class="dessin-respire" viewBox="0 0 340 130" aria-hidden="true" focusable="false" stroke="${E}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none">
    <path d="M6 112h328" stroke-width="5"/>
    <path d="M74 98c10 2 20-2 30-10l2 22H78z" fill="#e3cdb8"/>
    <path d="M30 88c-2-16 8-30 22-32l6-10 7 9c6 0 9 3 9 8l7 3c4 6 3 14 0 22-3 12-14 22-28 21-13-1-22-9-23-21z" fill="#e3cdb8"/>
    <path d="M50 57c-20-2-32 16-28 36 3 13 14 19 28 17-10-8-14-20-8-30 6-6 10-12 8-23z" fill="#cfd6d3"/>
    <path d="M52 68c3-2 6-2 8 0" />
    <ellipse class="bouche" cx="75" cy="66" rx="2.5" ry="2" fill="#0f2a22"/>
    <path class="torse" d="M88 82c14-18 40-26 68-24 30 2 52 14 76 18h92c6 0 8 32 0 32H96c-12-4-16-14-8-26z" fill="#1f4e79"/>
    <g class="son" stroke="#a3260f"><path d="M88 46l10-10M94 56l14-5M78 42l2-14"/></g></svg>`;

  const plan = `<svg viewBox="0 0 340 170" role="img" aria-label="Plan : A, hall d'entrée, tout près du terrain. B, infirmerie fermée à clé. C, pharmacie, de l'autre côté de la rue." stroke="${E}" stroke-width="3" fill="none" font-family="inherit">
    <rect x="6" y="6" width="236" height="158" fill="#fff"/><rect x="18" y="18" width="136" height="134" fill="#e9c48e"/><circle cx="86" cy="85" r="22"/><path d="M86 18v134"/>
    <path d="M166 6v64M166 100v64M166 85h76" /><path d="M262 0v170M282 0v170" stroke-dasharray="10 8" stroke-width="2.5"/>
    <g stroke="none" fill="${E}" font-size="15" font-weight="700"><text x="26" y="142">Terrain</text><text x="178" y="30">Hall</text><text x="172" y="154" font-size="13">Infirmerie</text><text x="291" y="154" font-size="12">Pharm.</text></g>
    <circle cx="86" cy="85" r="8" fill="#a3260f"/><text x="46" y="58" stroke="none" fill="${E}" font-size="14" font-weight="700">Inès</text>
    <g font-size="20" font-weight="800" text-anchor="middle"><circle cx="206" cy="56" r="17" fill="#fff"/><circle cx="206" cy="118" r="17" fill="#fff"/><circle cx="311" cy="85" r="17" fill="#fff"/><g stroke="none"><text x="206" y="63" fill="${E}">A</text><text x="206" y="125" fill="${E}">B</text><text x="311" y="92" fill="${E}">C</text></g></g></svg>`;

  /* Une porte par jeu. */
  const portes = {
    domicile: `<svg viewBox="0 0 120 180" aria-hidden="true" focusable="false"><rect width="120" height="180" fill="#163a5c"/><rect x="12" y="10" width="96" height="170" fill="#2f6ca3"/><rect x="24" y="24" width="72" height="56" fill="none" stroke="#163a5c" stroke-width="4"/><rect x="24" y="102" width="72" height="62" fill="none" stroke="#163a5c" stroke-width="4"/><circle cx="60" cy="52" r="6" fill="#ffd23f"/><circle cx="97" cy="92" r="6" fill="#ffd23f"/></svg>`,
    gymnase: `<svg viewBox="0 0 120 180" aria-hidden="true" focusable="false"><rect width="120" height="180" fill="#5a3206"/><rect x="8" y="10" width="50" height="170" fill="#c97a1e"/><rect x="62" y="10" width="50" height="170" fill="#c97a1e"/><rect x="18" y="26" width="30" height="60" fill="#fff3dc"/><rect x="72" y="26" width="30" height="60" fill="#fff3dc"/><path d="M18 46h30M18 66h30M33 26v60M72 46h30M72 66h30M87 26v60" stroke="#c97a1e" stroke-width="2"/><rect x="14" y="104" width="38" height="8" fill="#5a3206"/><rect x="68" y="104" width="38" height="8" fill="#5a3206"/></svg>`,
    soins: `<svg viewBox="0 0 120 180" aria-hidden="true" focusable="false"><rect width="120" height="180" fill="#3b2553"/><rect x="10" y="34" width="49" height="146" fill="#cfc6da"/><rect x="61" y="34" width="49" height="146" fill="#cfc6da"/><path d="M22 34v146M98 34v146" stroke="#b3a6c4" stroke-width="3"/><rect x="38" y="8" width="44" height="19" fill="#1d1130"/><text x="60" y="23" text-anchor="middle" font-size="15" font-weight="800" fill="#ffd23f" font-family="inherit">2</text></svg>`
  };

  window.DESSINS = { objets, buste, respire, plan, portes };
})();
