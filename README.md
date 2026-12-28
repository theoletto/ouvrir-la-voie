# Ouvrir la voie

Trois escape games sur téléphone pour réviser l'arrêt cardiaque de l'adulte (recommandations ERC 2025).
C'est un outil de révision. Il ne remplace pas la formation pratique.

## Modifier une question, sans installer quoi que ce soit

1. Ouvrez ce projet sur github.com et connectez-vous.
2. Ouvrez le dossier `docs`, puis `contenu`.
3. Choisissez le fichier : `jeu-1-domicile.js`, `jeu-2-gymnase.js` ou `jeu-3-soins.js`. Les textes communs sont dans `commun.js`.
4. Touchez le crayon en haut à droite.
5. Changez seulement le texte entre guillemets `" "`. Gardez les guillemets et les virgules.
6. Touchez « Commit changes ». Le site est à jour après une à deux minutes.

Exemple :

    situation: "Vous vous agenouillez près d'Henri.",

Évitez d'écrire le signe `"` à l'intérieur d'un texte : utilisez « ».
Si vous changez la réponse d'un code, changez aussi `note`, `indices` et `bravo`.
Si le jeu affiche « Le jeu ne peut pas s'ouvrir », il manque une virgule ou un guillemet : annulez la dernière modification.

Chaque étape porte une ligne `sources`. Ses numéros renvoient à `SOURCES.md`, gardé sur l'ordinateur.
Après une modification médicale, relisez la source correspondante.

## Ce que contient le dossier

- `docs/` : le site (jeux, espace formatrice, QR codes, affiche).
- `outils/` : contrôles automatiques et fabrication des QR codes et de l'affiche. Ils demandent Node.js.

La police Overpass est distribuée sous licence SIL OFL (voir `docs/app/overpass-LICENCE.txt`).
