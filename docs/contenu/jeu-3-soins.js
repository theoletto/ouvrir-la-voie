/* ------------------------------------------------------------------
   JEU 3 : EN LIEU DE SOINS
   Vous pouvez modifier tous les textes entre guillemets " ".
   Gardez les guillemets, les virgules et les mots placés avant les « : ».
   sources: ["S01"] renvoie aux lignes du fichier SOURCES.md.
------------------------------------------------------------------- */
window.JEUX = window.JEUX || {};
window.JEUX.soins = {
  numero: 3,
  titre: "Nuit au deuxième étage",
  lieu: "Dans un lieu de soins",
  niveau: "Difficile",
  duree: "10 à 15 min",
  resume: "Un patient ne répond plus dans son lit. L'équipe d'urgence est bloquée devant l'ascenseur de service.",
  intro: [
    "Centre de rééducation, 2 h du matin. Vous passez voir M. Duval, 72 ans. Il est au lit et ne réagit pas.",
    "Votre collègue Awa est dans le couloir."
  ],
  mission: "Prenez M. Duval en charge avec Awa. Puis débloquez l'ascenseur pour l'équipe d'urgence.",

  etapes: [
    {
      id: "lit",
      type: "ordre",
      titre: "Au bord du lit",
      situation: "Attention : deux cartes sont des pièges. Elles feraient perdre du temps.",
      consigne: "Touchez les 4 bonnes cartes, dans l'ordre. Laissez les 2 pièges.",
      cartes: [
        { id: "sol", texte: "Descendre M. Duval au sol", piege: "On ne descend pas la personne au sol : cela retarde le massage et peut blesser les soignants. On commence dans le lit." },
        { id: "aide", texte: "Appeler Awa à l'aide" },
        { id: "respire", texte: "Basculer la tête et vérifier la respiration, 10 secondes au plus" },
        { id: "reponse", texte: "Lui parler fort et secouer doucement ses épaules" },
        { id: "pouls", texte: "Chercher son pouls pendant une minute", piege: "Inutile de passer une minute à chercher un pouls. Ne répond pas et ne respire pas normalement : cela suffit pour commencer." },
        { id: "equipe", texte: "Awa alerte l'équipe et demande le défibrillateur. Vous commencez les compressions" }
      ],
      ordre: ["reponse", "aide", "respire", "equipe"],
      pourquoi: {
        reponse: "On commence toujours par vérifier si la personne répond.",
        aide: "Il ne répond pas : on appelle à l'aide sans délai, avant de vérifier la respiration.",
        respire: "Awa arrive : on bascule la tête et on vérifie la respiration, 10 secondes au plus.",
        equipe: "Il ne respire pas normalement : Awa alerte l'équipe et demande le défibrillateur. Pendant ce temps, vous massez déjà."
      },
      indices: [
        "Les pièges : l'un déplace le patient, l'autre dure trop longtemps.",
        "Réponse, puis appel à l'aide, puis respiration.",
        "Parler, appeler Awa, vérifier la respiration, puis alerter et masser en même temps."
      ],
      bravo: "À deux, tout s'enchaîne : pendant qu'Awa alerte, vous massez déjà. On reste dans le lit.",
      point: "Réagir à deux au lit du patient",
      conduite: "Pas de réponse : appeler à l'aide, vérifier la respiration, faire alerter l'équipe et demander le défibrillateur, masser dans le lit.",
      sources: ["S02", "S05", "S06", "S10", "S12", "S18", "S35"]
    },
    {
      id: "chambre",
      type: "fouille",
      titre: "Le bon matériel",
      situation: "Awa masse M. Duval. Le matelas est mou et ses mains s'enfoncent.",
      consigne: "Trouvez les 2 objets vraiment utiles tout de suite.",
      scene: "chambre",
      aTrouver: 2,
      objets: [
        { image: "planche", nom: "Planche", piege: true, texte: "Une planche à glisser sous le dos ? L'ERC ne la préconise pas. Cherchez plutôt le « mode RCP » du matelas." },
        { image: "lit", nom: "Levier du lit", bon: true, texte: "Le levier « mode RCP » : le matelas devient ferme. Awa appuie enfin sur quelque chose de dur." },
        { image: "tensiometre", nom: "Tensiomètre", piege: true, texte: "Prendre la tension ferait perdre du temps. M. Duval ne respire pas normalement : on masse." },
        { image: "defibrillateur", nom: "Chariot", bon: true, texte: "Le défibrillateur ! On l'utilise dès qu'il est disponible." }
      ],
      indices: [
        "Un objet règle le problème du matelas.",
        "L'autre peut délivrer un choc.",
        "Touchez le levier du lit, puis le chariot."
      ],
      bravo: "Matelas ferme et défibrillateur prêt. Sans « mode RCP », on appuie plus fort pour compenser le matelas.",
      point: "Masser efficacement dans un lit",
      conduite: "Activer le « mode RCP » du matelas s'il existe. Sinon, appuyer plus fort. Ne pas descendre au sol, pas de planche dorsale.",
      sources: ["S10", "S18", "S24"]
    },
    {
      id: "surprises",
      type: "dae",
      titre: "Un défibrillateur, deux surprises",
      situation: "Awa masse. Vous vous occupez de l'appareil.",
      consigne: "Suivez l'appareil. Tout ne se passe pas comme prévu.",
      deroule: [
        {
          genre: "allumer",
          ecran: "Appareil éteint",
          texte: "Par quoi commencez-vous ?",
          choix: [
            { texte: "Coller d'abord les électrodes", explication: "On allume d'abord : l'appareil vous guide ensuite pour les électrodes." }
          ]
        },
        {
          genre: "ecarter",
          ecran: "Analyse en cours. Ne touchez pas la victime.",
          texte: "Vous avez collé les électrodes sans qu'Awa arrête de masser. Touchez chaque personne qui doit s'écarter.",
          personnes: [
            { nom: "Awa", etat: "mains sur la poitrine", touche: true },
            { nom: "Vous", etat: "la main sur son épaule", touche: true }
          ],
          bouton: "Tout le monde est écarté",
          explication: "Quelqu'un touche encore M. Duval. Personne ne doit le toucher pendant l'analyse."
        },
        {
          genre: "choix",
          ecran: "Choc non conseillé",
          texte: "Que comprenez-vous ?",
          choix: [
            { texte: "Son cœur est reparti : on surveille.", explication: "Attention, piège ! « Choc non conseillé » ne veut pas dire que le cœur est reparti. On reprend les compressions." },
            { texte: "Un choc ne l'aiderait pas : on masse tout de suite.", bon: true },
            { texte: "L'appareil s'est trompé : on relance l'analyse.", explication: "L'appareil est fiable. On reprend les compressions et on suit ses consignes." }
          ]
        },
        {
          genre: "choc",
          ecran: "Nouvelle analyse : choc conseillé. Appuyez sur le bouton orange.",
          texte: "Le massage a repris, puis l'appareil a refait une analyse. Quelqu'un touche-t-il M. Duval ?",
          personnes: [
            { nom: "Awa", etat: "appuyée contre sa jambe", touche: true },
            { nom: "Vous", etat: "près de l'appareil" }
          ],
          explication: "Attendez ! Awa touche encore M. Duval. Personne ne doit le toucher pendant le choc."
        },
        {
          genre: "choix",
          ecran: "Choc délivré",
          texte: "M. Duval fait une grande inspiration bruyante, puis plus rien. Que faites-vous ?",
          choix: [
            { texte: "On s'arrête : il respire !", explication: "Une inspiration bruyante isolée est un gasp. Il ne respire pas normalement : on masse." },
            { texte: "On reprend immédiatement les compressions.", bon: true }
          ]
        }
      ],
      indices: [
        "Quelle que soit l'annonce, demandez-vous : qui masse ?",
        "« Choc non conseillé » n'est pas une bonne nouvelle.",
        "Avec ou sans choc, on reprend tout de suite les compressions."
      ],
      bravo: "Choc ou pas choc, on reprend immédiatement les compressions. On s'arrête seulement dans trois cas : un professionnel de santé le demande, la personne se réveille vraiment et respire normalement, ou vous êtes épuisé.",
      point: "Réagir à « choc non conseillé »",
      conduite: "« Choc non conseillé » ne veut pas dire que le cœur est reparti. Reprendre immédiatement les compressions. Continuer jusqu'à la demande d'un professionnel de santé, un réveil évident avec une respiration normale, ou l'épuisement.",
      sources: ["S07", "S24", "S27", "S28", "S29", "S30", "S31"]
    },
    {
      id: "journal",
      type: "journal",
      titre: "La boîte noire",
      situation: "Une nuit plus tôt, une autre équipe s'est entraînée sur un mannequin. L'appareil a tout enregistré.",
      consigne: "Touchez les 3 pauses qui sont des erreurs selon l'ERC 2025, puis validez.",
      nombre: 3,
      lignes: [
        { heure: "02:10", texte: "2 insufflations. Pause : 7 secondes.", explication: "7 secondes pour 2 insufflations, c'est correct : la limite est de 10 secondes." },
        { heure: "02:11", texte: "Pose des électrodes à deux. Massage arrêté : 25 secondes.", faute: true, explication: "À deux, on continue de masser pendant la pose des électrodes." },
        { heure: "02:12", texte: "Analyse. Tout le monde s'écarte à la demande de l'appareil.", explication: "Cette pause est nécessaire : personne ne touche la victime pendant l'analyse." },
        { heure: "02:12", texte: "Choc délivré. On cherche le pouls : 20 secondes.", faute: true, explication: "Après le choc, on reprend tout de suite les compressions, sans chercher le pouls." },
        { heure: "02:14", texte: "Une insufflation ne passe pas. On insiste : 18 secondes.", faute: true, explication: "Même si une insufflation ne passe pas, la pause ne dépasse pas 10 secondes." },
        { heure: "02:16", texte: "2 insufflations. Pause : 9 secondes.", explication: "9 secondes, c'est encore correct : la limite est de 10 secondes." }
      ],
      indices: [
        "Pour les insufflations, la limite est de 10 secondes.",
        "Certaines pauses sont demandées par l'appareil : elles sont normales.",
        "Cherchez les pauses de 25, 20 et 18 secondes."
      ],
      bravo: "Ces trois pauses durent 63 secondes en tout. Sans massage, le sang ne circule plus : chaque pause doit être courte et utile.",
      point: "Repérer les pauses trop longues",
      conduite: "Pas de pause pour coller les électrodes à deux, ni pour chercher un pouls. 10 secondes au plus pour 2 insufflations.",
      sources: ["S17", "S22", "S27", "S28", "S29"]
    },
    {
      id: "ascenseur",
      type: "code",
      titre: "L'ascenseur de service",
      situation: "Awa a repris le massage. L'équipe d'urgence est en bas : la nuit, l'ascenseur demande un code. Une affiche est collée à côté.",
      consigne: "Trouvez le code à 4 chiffres et débloquez l'ascenseur.",
      appareil: "Ascenseur de service",
      note: "D'abord la durée maximale pour vérifier la respiration, en secondes. Puis la profondeur à ne pas dépasser, en centimètres. Enfin, le nombre d'insufflations par cycle.",
      reponse: "1062",
      erreurs: {
        "1052": "Presque ! 5 cm est la profondeur minimale. L'affiche demande la limite à ne pas dépasser.",
        "6062": "Une minute, c'est trop long pour vérifier la respiration.",
        "3062": "30 secondes, c'est trop long pour vérifier la respiration."
      },
      erreur: "Ce n'est pas le bon code. Relisez l'affiche : trois nombres, dans l'ordre.",
      indices: [
        "Le premier nombre a deux chiffres.",
        "On vérifie la respiration 10 secondes au plus.",
        "10, puis 6, puis 2."
      ],
      bravo: "L'ascenseur s'ouvre. 10 secondes pour vérifier, 6 cm à ne pas dépasser, 2 insufflations.",
      point: "Connaître les limites à respecter",
      conduite: "Vérifier la respiration 10 secondes au plus. Ne pas dépasser 6 cm. 2 insufflations après 30 compressions.",
      sources: ["S06", "S14", "S19"]
    }
  ],

  fin: "L'équipe d'urgence entre et prend le relais. Awa et vous soufflez enfin. Un moment comme celui-ci peut secouer : parlez-en, demandez du soutien.",
  finSources: ["S36"],

  formatrice: {
    objectifs: [
      "Organiser une réanimation à deux au lit d'un patient.",
      "Interpréter correctement « choc non conseillé ».",
      "Repérer et réduire les interruptions des compressions.",
      "Connaître les trois cas où l'on peut arrêter une réanimation (rappel à lire à l'étape 3, à vérifier à l'oral)."
    ],
    debriefing: [
      "Que signifie pour vous « Choc non conseillé » ? Qu'auriez-vous fait avant de jouer ?",
      "Dans la boîte noire, quelle pause vous semblait la plus justifiée ? Comment l'éviter dans votre équipe ?",
      "Après une réanimation, vers qui un professionnel ou un témoin peut-il se tourner ?"
    ]
  }
};
