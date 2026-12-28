/* ------------------------------------------------------------------
   JEU 1 : À LA MAISON
   Vous pouvez modifier tous les textes entre guillemets " ".
   Gardez les guillemets, les virgules et les mots placés avant les « : ».
   sources: ["S01"] renvoie aux lignes du fichier SOURCES.md.
------------------------------------------------------------------- */
window.JEUX = window.JEUX || {};
window.JEUX.domicile = {
  numero: 1,
  titre: "Dimanche, troisième étage",
  lieu: "À la maison",
  niveau: "Facile",
  duree: "8 à 10 min",
  resume: "Votre oncle s'effondre dans sa cuisine. Les secours arrivent, mais la porte de l'immeuble est fermée.",
  intro: [
    "Vous déjeunez chez votre oncle Henri, 67 ans. Un bruit sourd : il est au sol dans la cuisine.",
    "Nadia, la voisine de palier, accourt avec vous."
  ],
  mission: "Prenez soin d'Henri. Puis trouvez le code de l'immeuble pour ouvrir aux secours.",

  etapes: [
    {
      id: "cuisine",
      type: "fouille",
      titre: "Un coup d'œil avant d'approcher",
      situation: "Henri est allongé près de l'évier.",
      consigne: "Touchez les objets. Trouvez 2 dangers et 1 objet pour alerter.",
      scene: "cuisine",
      aTrouver: 3,
      objets: [
        { image: "casserole", nom: "Casserole", bon: true, texte: "L'huile fume. Vous coupez le gaz : danger écarté." },
        { image: "photo", nom: "Photo", texte: "Henri et sa petite-fille secouriste. Plus tard : Henri attend." },
        { image: "telephone", nom: "Téléphone", bon: true, texte: "Il va servir tout de suite." },
        { image: "frigo", nom: "Frigo", texte: "Un mot : « Le code de la porte ». À lire plus tard." },
        { image: "mixeur", nom: "Mixeur", bon: true, texte: "Son fil branché trempe dans une flaque. Nadia coupe le courant : danger écarté." },
        { image: "radio", nom: "Radio", texte: "Rien de dangereux ici." }
      ],
      indices: [
        "Un danger peut brûler, un autre peut électriser.",
        "Regardez ce qui est sur le feu et ce qui touche l'eau.",
        "Touchez la casserole, le mixeur et le téléphone."
      ],
      bravo: "La pièce est sûre pour tous. C'est le premier réflexe.",
      point: "Sécuriser avant d'approcher",
      conduite: "Vérifier que la victime, les témoins et vous-même êtes en sécurité.",
      sources: ["S01"]
    },
    {
      id: "premiers-gestes",
      type: "ordre",
      titre: "Les premiers gestes",
      situation: "Vous vous agenouillez près d'Henri.",
      consigne: "Touchez les cartes dans l'ordre recommandé en Europe depuis 2025 (ERC).",
      cartes: [
        { id: "respire", texte: "Regarder, écouter et sentir sa respiration, 10 secondes au plus" },
        { id: "appel", texte: "Appeler le 15 ou le 112, haut-parleur activé" },
        { id: "reponse", texte: "Secouer doucement ses épaules : « Est-ce que ça va ? »" },
        { id: "tete", texte: "Sur le dos, basculer sa tête en arrière et élever son menton" }
      ],
      ordre: ["reponse", "appel", "tete", "respire"],
      pourquoi: {
        reponse: "On vérifie d'abord si la personne répond. C'est ce qui décide de toute la suite.",
        appel: "Il ne répond pas : depuis 2025, l'ERC demande d'appeler tout de suite, avant de vérifier la respiration. Le haut-parleur libère vos mains.",
        tete: "Avant de vérifier la respiration, on ouvre le passage de l'air : tête en arrière, menton élevé.",
        respire: "On vérifie la respiration une fois la tête basculée, pendant 10 secondes au plus."
      },
      indices: [
        "Commencez par vérifier s'il vous entend.",
        "Il ne répond pas : on alerte avant même de vérifier la respiration.",
        "Réponse, appel, tête en arrière, respiration."
      ],
      bravo: "Depuis 2025, l'ERC demande d'appeler dès que la personne ne répond pas.",
      point: "Enchaîner les premiers gestes",
      conduite: "Pas de réponse : appeler le 15 ou le 112 sur haut-parleur, basculer la tête, puis vérifier la respiration 10 secondes au plus.",
      sources: ["S02", "S03", "S04", "S05", "S06"]
    },
    {
      id: "respiration",
      type: "observer",
      titre: "Est-ce qu'il respire ?",
      situation: "Sa tête est basculée en arrière. Vous vous penchez vers lui.",
      consigne: "Touchez « Observer » et suivez ce qui se passe pendant 10 secondes.",
      releve: [
        { a: 0, texte: "Sa bouche s'ouvre. Un bruit rauque.", souffle: true },
        { a: 3, texte: "Plus rien. Sa poitrine ne bouge pas." },
        { a: 7, texte: "Encore un bruit, comme un ronflement.", souffle: true },
        { a: 9, texte: "Plus rien." }
      ],
      question: "Que décidez-vous ?",
      choix: [
        { texte: "Il respire encore : je le tourne sur le côté et je surveille.", explication: "Ces bruits rares et rauques sont des gasps. Ce n'est pas une respiration normale. On les prend souvent, à tort, pour un signe de vie." },
        { texte: "Je ne suis pas sûr : j'observe encore une minute.", explication: "Chaque minute sans massage compte. On observe 10 secondes au plus. Au moindre doute, on commence la réanimation." },
        { texte: "Il ne respire pas normalement : je commence la réanimation.", bon: true }
      ],
      indices: [
        "Combien de fois sa bouche s'est-elle ouverte en 10 secondes ?",
        "Respirer à peine, ou par bruits rares et lents, ce n'est pas respirer normalement.",
        "Bruits rares, longues pauses : il ne respire pas normalement."
      ],
      bravo: "Des inspirations rares, lentes et bruyantes sont des gasps. Avec une personne qui ne répond pas, c'est un arrêt cardiaque.",
      point: "Reconnaître les gasps",
      conduite: "Ne répond pas et respire à peine, rarement ou bruyamment : c'est un arrêt cardiaque. Commencer la réanimation.",
      sources: ["S06", "S07", "S10"]
    },
    {
      id: "mains",
      type: "mains",
      titre: "Où et comment appuyer ?",
      situation: "Nadia a demandé aux voisins : pas de défibrillateur dans l'immeuble. Vous commencez sans attendre.",
      consigne: "Choisissez où poser vos mains, puis la profondeur.",
      zones: [
        { id: "A", nom: "Haut de la poitrine", x: 50, y: 25, explication: "C'est trop haut. Visez le centre de la poitrine, sur la moitié inférieure du sternum." },
        { id: "B", nom: "Centre de la poitrine", x: 50, y: 48, bon: true },
        { id: "C", nom: "À gauche, sur le cœur", x: 71, y: 44, explication: "Erreur courante ! On n'appuie pas sur le côté, mais au centre : le sternum est l'os plat du milieu." },
        { id: "D", nom: "Haut du ventre", x: 50, y: 75, explication: "C'est trop bas. Il faut appuyer sur l'os, pas sur le ventre." }
      ],
      profondeur: { min: 5, max: 6, depart: 3, trop_peu: "Ce n'est pas assez profond. Il faut au moins 5 cm.", trop: "C'est trop profond. On ne dépasse pas 6 cm." },
      relachement: {
        question: "Entre deux appuis, que faites-vous ?",
        choix: [
          { texte: "Je reste un peu appuyé pour aller plus vite.", explication: "Si vous restez appuyé, la poitrine ne remonte pas. Relâchez toute la pression, sans décoller les mains." },
          { texte: "Je laisse la poitrine remonter.", bon: true }
        ]
      },
      indices: [
        "Cherchez l'os plat au milieu de la poitrine.",
        "La profondeur se situe entre 5 et 6 cm.",
        "Zone B, 5 cm, et on laisse remonter complètement."
      ],
      bravo: "Talon d'une main au centre de la poitrine, l'autre main par-dessus, bras tendus.",
      point: "Placer ses mains et doser l'appui",
      conduite: "Centre de la poitrine, moitié inférieure du sternum. Au moins 5 cm, sans dépasser 6 cm. Relâcher complètement entre deux appuis.",
      sources: ["S12", "S13", "S14", "S16", "S37"]
    },
    {
      id: "rythme",
      type: "rythme",
      titre: "Trouvez le bon rythme",
      situation: "Vos mains sont en place. À vous de donner la cadence.",
      consigne: "Touchez le grand bouton 30 fois, entre 100 et 120 fois par minute.",
      nombre: 30,
      repere: true,
      insufflations: false,
      lent: "C'est trop lent. Visez presque 2 appuis par seconde.",
      vite: "C'est trop rapide : on ne dépasse pas 120 par minute. Ralentissez un peu.",
      indices: [
        "Entre 100 et 120 par minute, c'est presque 2 appuis par seconde.",
        "Touchez « Afficher le repère » et suivez le cercle.",
        "Comptez « un et deux et trois et… », en appuyant sur chaque chiffre."
      ],
      bravo: "Bonne cadence ! De 100 à 120 compressions par minute, sans s'arrêter. Ici on travaille le rythme : la force s'apprend sur un mannequin.",
      point: "Tenir le rythme des compressions",
      conduite: "De 100 à 120 compressions par minute, avec le moins de pauses possible.",
      sources: ["S15", "S17"]
    },
    {
      id: "digicode",
      type: "code",
      titre: "Ouvrez aux secours",
      situation: "Nadia a pris le relais des compressions. Les secours sont en bas. Vous relisez le mot du frigo.",
      consigne: "Trouvez le code à 4 chiffres et ouvrez la porte.",
      appareil: "Digicode de l'immeuble",
      note: "Papi, pour le code, pense à mon cours : le nombre de compressions d'une série, puis le nombre d'insufflations, puis la profondeur minimale en centimètres.",
      reponse: "3025",
      erreurs: {
        "3026": "Presque ! 6 cm est la profondeur à ne pas dépasser. Le mot demande la profondeur minimale.",
        "1525": "Chez l'adulte, une série compte plus de 15 compressions.",
        "3024": "Presque ! 4 cm, ce n'est pas assez profond chez l'adulte."
      },
      erreur: "Ce n'est pas le bon code. Relisez le mot : trois nombres, dans l'ordre.",
      indices: [
        "Il y a trois nombres. Le premier a deux chiffres.",
        "Chez l'adulte, le cycle est de 30 compressions pour 2 insufflations.",
        "30, puis 2, puis 5."
      ],
      bravo: "La porte s'ouvre. 30 compressions, 2 insufflations, au moins 5 cm. Si l'on n'est pas formé aux insufflations, on masse sans s'arrêter.",
      point: "Connaître le cycle 30 pour 2",
      conduite: "30 compressions, puis 2 insufflations si l'on est formé. Sinon, compressions seules, en continu.",
      sources: ["S14", "S19", "S20"]
    }
  ],

  fin: "Les secours entrent et prennent le relais auprès d'Henri. Pendant tout ce temps, quelqu'un a massé. C'est ce qui compte le plus.",

  formatrice: {
    objectifs: [
      "Sécuriser les lieux avant d'approcher.",
      "Enchaîner : réponse, alerte sur haut-parleur, voies aériennes, respiration en 10 secondes au plus.",
      "Reconnaître des gasps et ne pas les confondre avec une respiration normale.",
      "Placer ses mains, doser la profondeur, relâcher, tenir le rythme de 100 à 120 par minute.",
      "Connaître le cycle 30 pour 2, et les compressions seules si l'on n'est pas formé."
    ],
    debriefing: [
      "Qu'est-ce qui, dans la respiration d'Henri, aurait pu vous rassurer à tort ?",
      "Pourquoi appelle-t-on avant même d'avoir vérifié la respiration ? Qu'est-ce que cela change par rapport à ce que vous aviez appris ?",
      "Chez vous, qui pourrait ouvrir la porte aux secours, et comment connaîtraient-ils le code ?"
    ]
  }
};
