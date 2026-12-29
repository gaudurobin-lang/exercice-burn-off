# Exercice Burn'Off

**[Voir le site](https://gaudurobin-lang.github.io/exercice-burn-off/)**

Exercice : une maquette web pour montrer des idées, pas le site officiel de Burn'Off. Maurice, un bonhomme bâton en 3D, aide quand le travail pèse.

Deux univers, les mêmes outils :

- **Couleurs** : l'accueil et l'application de tous les jours. La couleur dit le poids, de bleu ciel (« Léger ») à rouge (« C'est trop »).
- **Nature** (bouton « La maison ») : une maison à visiter, une pièce par outil, trois lumières, une surprise cachée par pièce.

## Lancer

Il faut Node 22 ou plus récent.

```sh
npm install
npm start
```

`npm run apercu` crée `apercu.html`, tout le site dans un seul fichier à ouvrir d'un double-clic.

`npm run build` crée le dossier `www/` : un site complet, installable et utilisable hors ligne. Il peut être déposé chez n'importe quel hébergeur en HTTPS.

## Où changer quoi

| Fichier | Contenu |
|---|---|
| `src/contenu.js` | Tous les textes : fiches SOS, scènes, droits, petits mots du jour |
| `src/page.html` | Structure et styles |
| `src/maurice.js` | Maurice en 3D, sa marche, ses expressions |
| `src/app.js` | Les outils et la navigation |
| `src/couleurs.css` | Les couleurs et le nouveau style, par-dessus `page.html` |
| `src/batons.js` | Les bâtonnets 3D : soleil, pluie, confettis, arche |
| `src/mouvement.js` | Défilement doux (Lenis) et animations (GSAP) |
| `src/maison.js` | La maison nature |
| `src/vivant.js` | Son, papier à jeter, petit mot, vibrations |
| `public/` | Photos, icônes, police, three.js, fonctionnement hors ligne |
| `server/index.mjs` | Petit serveur pour l'IA |

## Brancher l'IA

Sans serveur, Maurice utilise des réponses préparées. Pour de vraies réponses, la clé doit rester sur un serveur, jamais dans l'application :

```sh
ANTHROPIC_API_KEY=... ALLOW_ORIGIN=https://ton-site.fr npm run server
BURNOFF_API=https://ton-serveur.fr/api/maurice npm run build
```

`ALLOW_ORIGIN` accepte plusieurs adresses séparées par des virgules. Pour les applications mobiles, ajouter `https://localhost` (Android) et `capacitor://localhost` (iPhone). Le serveur limite chaque adresse à 12 messages par minute. Derrière un proxy, cette limite est à adapter : tous les visiteurs y ont la même adresse. Fixer aussi un plafond de dépenses sur le compte de l'IA.

## Applications Android et iPhone

```sh
npm run build
npx cap add android   # puis : npm run android && npx cap open android
npx cap add ios       # sur Mac, puis : npm run ios && npx cap open ios
```

L'identifiant `fr.burnoff.maurice` dans `capacitor.config.json` est provisoire. Le choisir avant la première mise en ligne : il ne se change plus ensuite.

## Vie privée

Les journées, les phrases gardées et les surprises trouvées restent sur l'appareil. Le papier à jeter n'est ni gardé ni envoyé. Seuls les messages à Maurice et les scènes partent vers l'IA quand elle est branchée.

## Avant une vraie sortie

- Faire relire les fiches, les droits et les numéros d'urgence par des professionnels.
- Tester sur de vrais téléphones.
- Remplacer les photos provisoires du bureau et du jardin fleuri.
- Écrire la politique de confidentialité, demandée par les deux stores.
