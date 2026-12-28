/* ------------------------------------------------------------------
   JEU 2 : AU GYMNASE
   Vous pouvez modifier tous les textes entre guillemets " ".
   Gardez les guillemets, les virgules et les mots placés avant les « : ».
   sources: ["S01"] renvoie aux lignes du fichier SOURCES.md.
------------------------------------------------------------------- */
window.JEUX = window.JEUX || {};
window.JEUX.gymnase = {
  numero: 2,
  titre: "Le dernier match",
  lieu: "Dans un lieu public",
  niveau: "Moyen",
  duree: "10 à 12 min",
  resume: "Une joueuse s'effondre en plein match. Tout le monde a un avis. Le portail du gymnase est cadenassé.",
  intro: [
    "Gymnase municipal, fin de match. Inès, 34 ans, s'effondre sans aucun choc.",
    "Son corps a eu de brèves secousses. Maintenant elle ne répond pas. Ses yeux sont ouverts et elle halète."
  ],
  mission: "Triez les avis, faites venir un défibrillateur, puis ouvrez le portail aux secours.",

  etapes: [
    {
      id: "avis",
      type: "tri",
      titre: "Qui faut-il écouter ?",
      situation: "Autour d'Inès, tout le monde parle en même temps.",
      consigne: "Pour chaque phrase : faut-il la suivre ou l'écarter ?",
      bacs: ["À suivre", "À écarter"],
      cartes: [
        { texte: "Lucie : « Ses yeux sont ouverts, donc elle est consciente. »", bac: 1, explication: "Elle ne répond pas : c'est cela qui compte. Un sportif en arrêt cardiaque peut garder les yeux ouverts." },
        { texte: "Karim : « Elle ne répond pas. J'appelle le 15, haut-parleur activé ! »", bac: 0, explication: "Oui : elle ne répond pas, on appelle sans attendre. Le haut-parleur garde les mains libres." },
        { texte: "Paul : « Elle halète, donc elle respire bien. »", bac: 1, explication: "Chez un sportif qui s'effondre et ne répond pas, un halètement peut être un signe d'arrêt cardiaque." },
        { texte: "L'arbitre : « Elle a convulsé. Laissons-la récupérer. »", bac: 1, explication: "De brèves secousses peuvent accompagner un arrêt cardiaque. Sans réponse et sans respiration normale, on commence." },
        { texte: "Une spectatrice : « Et si son cœur bat encore ? On va lui faire mal ! »", bac: 1, explication: "Le risque de blesser quelqu'un qui n'est pas en arrêt est faible. Attendre est plus dangereux." },
        { texte: "Karim : « On a un doute ? Alors on commence la réanimation. »", bac: 0, explication: "Exactement : au moindre doute, on commence." }
      ],
      indices: [
        "Deux questions seulement : répond-elle ? Respire-t-elle normalement ?",
        "Méfiez-vous des phrases qui invitent à attendre.",
        "Seules les deux phrases de Karim sont à suivre."
      ],
      bravo: "Yeux ouverts, halètement, secousses : trois signes trompeurs. Tête basculée, 10 secondes au plus pour vérifier : elle ne respire pas normalement. C'est un arrêt cardiaque.",
      point: "Déjouer les signes trompeurs",
      conduite: "Yeux ouverts, halètement ou brèves secousses n'excluent pas un arrêt cardiaque. Pas de réponse et respiration anormale : on commence.",
      sources: ["S03", "S04", "S05", "S06", "S08", "S09", "S10", "S32"]
    },
    {
      id: "mission-dae",
      type: "combinaison",
      titre: "Qui va chercher le défibrillateur ?",
      situation: "Karim masse Inès. Il a confié le téléphone à Lucie : les secours sont sur haut-parleur. Paul est disponible.",
      consigne: "Choisissez une réponse par ligne, puis validez.",
      plan: "gymnase",
      rangees: [
        {
          nom: "Qui part ?",
          options: [
            { texte: "Karim", explication: "Si Karim part, le massage s'arrête. Il doit rester." },
            { texte: "Lucie", explication: "Lucie parle avec les secours, qui la guident. Elle doit rester près d'Inès." },
            { texte: "Paul", bon: true }
          ]
        },
        {
          nom: "Où ?",
          options: [
            { texte: "A. Hall : armoire ouverte, 1 min aller-retour", bon: true },
            { texte: "B. Infirmerie : fermée à clé, gardien absent", explication: "On perdrait un temps précieux à trouver la clé." },
            { texte: "C. Pharmacie : 5 min aller-retour", explication: "Il y en a un beaucoup plus près. Chaque minute compte." }
          ]
        },
        {
          nom: "Pendant ce temps ?",
          options: [
            { texte: "On attend le défibrillateur", explication: "Sans massage, le sang ne circule plus. On n'attend jamais le défibrillateur les bras croisés." },
            { texte: "On continue la réanimation", bon: true }
          ]
        }
      ],
      indices: [
        "Qui peut partir sans rien interrompre ?",
        "Cherchez le plus proche, et vraiment accessible.",
        "Paul, dans le hall, pendant que la réanimation continue."
      ],
      bravo: "Paul part vers le hall. Et si vous étiez seul ? Vous iriez le chercher uniquement si vous pouviez le rapporter et coller les électrodes en une minute au plus.",
      point: "Faire venir un défibrillateur",
      conduite: "Envoyer quelqu'un chercher le plus proche, sans arrêter la réanimation. Seul : y aller uniquement si on peut le rapporter et l'appliquer en une minute au plus.",
      sources: ["S04", "S11", "S17", "S34", "S37"]
    },
    {
      id: "cycle",
      type: "rythme",
      titre: "Un cycle complet",
      situation: "Vous êtes formé aux insufflations. Vous prenez la place de Karim.",
      consigne: "Faites 30 compressions en rythme, puis 2 insufflations. Reprenez vite !",
      nombre: 30,
      repere: true,
      insufflations: true,
      pauseMax: 10,
      lent: "C'est trop lent. Visez presque 2 appuis par seconde.",
      vite: "C'est trop rapide : on ne dépasse pas 120 par minute. Ralentissez un peu.",
      pauseLongue: "La pause a dépassé 10 secondes. Pour les 2 insufflations, on s'interrompt 10 secondes au plus.",
      indices: [
        "Entre 100 et 120 par minute, c'est presque 2 appuis par seconde.",
        "Touchez « Afficher le repère » et suivez le cercle.",
        "Après 30 appuis : deux insufflations, puis touchez tout de suite « Reprendre »."
      ],
      bravo: "30 compressions. On bascule de nouveau la tête, 2 insufflations d'environ 1 seconde chacune, et on reprend. La poitrine doit juste commencer à se soulever.",
      point: "Enchaîner 30 compressions et 2 insufflations",
      conduite: "30 compressions entre 100 et 120 par minute, 2 insufflations d'environ 1 seconde, pause de 10 secondes au plus.",
      sources: ["S05", "S15", "S19", "S21", "S22"]
    },
    {
      id: "defibrillateur",
      type: "dae",
      titre: "Le défibrillateur est là",
      situation: "Karim masse. Vous utilisez l'appareil.",
      consigne: "Suivez l'appareil, étape par étape.",
      deroule: [
        {
          genre: "allumer",
          ecran: "Appareil éteint",
          texte: "Que touchez-vous en premier ?",
          choix: [
            { texte: "Attendre un secouriste formé", explication: "Tout le monde peut utiliser un défibrillateur, même sans formation. L'appareil vous guide." }
          ]
        },
        {
          genre: "electrodes",
          ecran: "Collez les électrodes sur la poitrine nue",
          texte: "Karim masse toujours. Vous déplacez la brassière d'Inès pour coller sur la peau. Choisissez 2 emplacements.",
          zones: [
            { id: "A", nom: "Sous la clavicule droite", x: 32, y: 27, bon: true },
            { id: "B", nom: "Sous la clavicule gauche", x: 68, y: 27, explication: "Suivez le schéma de l'appareil : une électrode sous la clavicule droite de la victime, l'autre sur son côté gauche, sous l'aisselle." },
            { id: "C", nom: "Côté gauche, sous l'aisselle", x: 77, y: 52, bon: true },
            { id: "D", nom: "Milieu du ventre", x: 50, y: 82, explication: "C'est trop bas. L'électrode du bas se colle sur le côté gauche, sous l'aisselle." }
          ]
        },
        {
          genre: "ecarter",
          ecran: "Analyse en cours. Ne touchez pas la victime.",
          texte: "Touchez chaque personne qui doit s'écarter.",
          personnes: [
            { nom: "Karim", etat: "mains sur la poitrine", touche: true },
            { nom: "Lucie", etat: "au téléphone, à 2 mètres" },
            { nom: "Paul", etat: "tient la main d'Inès", touche: true }
          ],
          bouton: "Tout le monde est écarté",
          explication: "Quelqu'un touche encore Inès. Personne ne doit la toucher pendant l'analyse."
        },
        {
          genre: "choc",
          ecran: "Choc conseillé. Écartez-vous. Appuyez sur le bouton orange.",
          texte: "Un dernier regard : quelqu'un touche-t-il Inès ?",
          personnes: [
            { nom: "Karim", etat: "à genoux, mains en l'air" },
            { nom: "Paul", etat: "a reposé sa main sur son bras", touche: true }
          ],
          explication: "Attendez ! Paul touche Inès. Personne ne doit la toucher pendant le choc."
        },
        {
          genre: "choix",
          ecran: "Choc délivré",
          texte: "Que faites-vous maintenant ?",
          choix: [
            { texte: "Regarder si elle se réveille", explication: "Pas de pause : après le choc, on reprend tout de suite les compressions." },
            { texte: "Reprendre immédiatement les compressions", bon: true },
            { texte: "Attendre la prochaine consigne de l'appareil", explication: "On n'attend pas : les compressions reprennent immédiatement après le choc." }
          ]
        }
      ],
      indices: [
        "L'appareil vous guide : lisez son écran.",
        "Avant l'analyse et avant le choc, personne ne doit toucher Inès.",
        "Allumer, électrodes A et C, écarter tout le monde, choc, compressions."
      ],
      bravo: "Sauver une vie passe avant la gêne de découvrir la poitrine.",
      point: "Utiliser un défibrillateur",
      conduite: "L'allumer dès son arrivée, coller les électrodes sur la peau nue pendant le massage, écarter tout le monde, puis reprendre les compressions juste après le choc.",
      sources: ["S23", "S24", "S25", "S26", "S27", "S28", "S29"]
    },
    {
      id: "portail",
      type: "code",
      titre: "Le portail des secours",
      situation: "Karim et Paul poursuivent la réanimation. L'ambulance attend devant le portail cadenassé. Au mur, des affiches numérotées.",
      consigne: "Le gardien a écrit : « Le code, ce sont les numéros des affiches qui disent vrai, de haut en bas. »",
      appareil: "Cadenas du portail",
      panneaux: [
        { chiffre: "7", vrai: true, texte: "Tout le monde peut utiliser un défibrillateur.", explication: "Affiche 7 : c'est vrai. Même sans formation, on peut l'utiliser." },
        { chiffre: "4", vrai: false, texte: "On masse pendant que l'appareil analyse.", explication: "Affiche 4 : c'est faux. Personne ne touche la victime pendant l'analyse." },
        { chiffre: "1", vrai: true, texte: "Sans formation aux insufflations, on masse sans s'arrêter.", explication: "Affiche 1 : c'est vrai. Les compressions seules, en continu, sont recommandées dans ce cas." },
        { chiffre: "8", vrai: false, texte: "Personne obèse : on adapte la réanimation.", explication: "Affiche 8 : c'est faux. La réanimation est la même : 30 pour 2, sans modification." },
        { chiffre: "5", vrai: true, texte: "On laisse la poitrine remonter après chaque appui.", explication: "Affiche 5 : c'est vrai. On relâche complètement entre deux appuis." }
      ],
      reponse: "715",
      erreur: "Vérifiez aussi l'ordre : de haut en bas.",
      indices: [
        "Il y a trois affiches vraies.",
        "Souvenez-vous de l'analyse : qui touchait Inès ?",
        "Écartez les affiches 4 et 8."
      ],
      bravo: "Le cadenas s'ouvre.",
      point: "Écarter les idées fausses",
      conduite: "Un défibrillateur est pour tout le monde. On ne touche pas pendant l'analyse. La réanimation est la même pour une personne obèse.",
      sources: ["S16", "S20", "S23", "S28", "S33"]
    }
  ],

  fin: "L'ambulance entre. Les secours prennent le relais auprès d'Inès. Grâce à l'équipe, le massage ne s'est presque pas arrêté.",

  formatrice: {
    objectifs: [
      "Reconnaître un arrêt cardiaque malgré des signes trompeurs : yeux ouverts, halètement, brèves secousses.",
      "Répartir les rôles pour faire venir le défibrillateur sans arrêter la réanimation.",
      "Réaliser un cycle 30 pour 2 avec une pause de 10 secondes au plus.",
      "Utiliser un défibrillateur de l'allumage à la reprise des compressions."
    ],
    debriefing: [
      "Lequel des avis entendus autour d'Inès vous a fait hésiter, et pourquoi ?",
      "Qu'est-ce qui peut retenir quelqu'un de découvrir la poitrine d'une femme ? Que lui répondriez-vous ?",
      "À quels moments a-t-on le droit d'interrompre les compressions, et combien de temps ?"
    ]
  }
};
