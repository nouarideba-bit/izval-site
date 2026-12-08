# Site vitrine IZVAL

Site d'une page qui présente le procédé breveté IZVAL : capter à la source la donnée carbone de chaque activité, la comparer à la propre référence de chaque site, la faire vérifier par un tiers et transformer la réduction prouvée en valeur.

Construit avec React, Tailwind CSS, Lucide React et Framer Motion, puis exporté en fichiers statiques : aucun serveur applicatif n'est nécessaire.

## Sections

Hero (schéma vivant du Noyau Breveté) · L'Exclusivité (le procédé pas à pas) · L'Ère Décarbonée (manifeste) · Tous les Secteurs (8 secteurs) · Ce que gagnent les entreprises (simulateur « Une année avec IZVAL ») · Sur le terrain (3 vidéos sous-titrées) · Votre Profil (4 profils) · Le Nouveau Standard (comparatif) · Confiance · Contact par profil.

## Où changer quoi

- `src/data/contenu.js` : **tous les textes** du site, et l'adresse `CONTACT_EMAIL` qui reçoit les demandes du formulaire.
- `src/components/` : une section par fichier.
- `public/video/` et `public/img/` : vidéos et images.
- `tailwind.config.js` : couleurs de la marque.

## Travailler sur le site

```bash
npm install
npm run dev      # aperçu local avec rechargement
npm run build    # génère le site final dans dist/
```

## Mettre en ligne chez OVH

Copier **le contenu** du dossier `dist/` (index.html, assets/, img/, video/) dans le dossier `izval` de l'hébergement Perso (cluster131) ; c'est fait automatiquement à chaque mise à jour de `main`.

Le formulaire ouvre la messagerie du visiteur avec un message déjà rédigé (site statique, sans serveur). Les montants du simulateur sont calculés à partir des chiffres saisis par le visiteur.
