# Site vitrine IZVAL

Site statique (HTML, Tailwind CSS, JavaScript sans dépendance) qui présente le procédé breveté IZVAL : capter à la source la donnée carbone de chaque activité, la comparer à une référence scellée, la faire vérifier par un tiers et récompenser la réduction.

## Structure

- `index.html` : la page d'accueil (8 sections : navigation, hero, preuves, scrollytelling, secteurs, terrain, simulateur, unités de fidélité, comparatif, brevet, sécurité, appel à l'action).
- `src/input.css` : source Tailwind CSS (design system IZVAL).
- `tailwind.config.js` : couleurs, polices et courbes d'animation de la marque.
- `assets/css/style.css` : CSS compilé, c'est lui que le site charge.
- `assets/js/app.js` : animations (prisme en canvas, scrollytelling, compteurs, révélations) et simulateur.
- `assets/video/` : emplacements des vidéos `rue-paris.mp4`, `cuisine-pesee.mp4`, `paiement-carte.mp4`. Tant qu'un fichier manque, le site affiche une illustration à sa place.
- `assets/fonts/` : Space Grotesk et Inter, hébergées avec le site (aucun appel à Google).

## Modifier le style

```bash
npm install
npm run build   # recompile assets/css/style.css
npm run dev     # recompile à chaque modification
```

## Mettre en ligne

Le site n'a besoin d'aucun serveur applicatif : il suffit de copier `index.html` et le dossier `assets/` à la racine de l'hébergement (dossier `www` chez OVH).

Toutes les données chiffrées affichées sur le site sont fictives et servent à la démonstration.
