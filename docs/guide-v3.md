# Maison Élégance — version 3.0

Ce guide accompagne la mise en page responsive des cinq pages, sans JavaScript. Les textes, les liens, les couleurs principales et les deux polices du projet sont conservés.

## 1. Commencer par le mobile

La feuille de style décrit d’abord une colonne : le menu peut revenir à la ligne, les cartes s’empilent et les fiches produit placent l’image au-dessus du texte. Les media queries ajoutent ensuite des colonnes quand le contenu en a la place.

```css
.rangee { display: grid; grid-template-columns: minmax(0, 1fr); }

@media (min-width: 40rem) {
  .rangee { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (min-width: 64rem) {
  .rangee { grid-template-columns: repeat(auto-fit, minmax(min(100%, 18.25rem), 1fr)); }
}
```

`40rem` correspond ici au moment où deux cartes restent confortables. À partir de `64rem`, les trois cartes du catalogue Salon tiennent dans la largeur du conteneur. `minmax(0, 1fr)` autorise les colonnes à rétrécir sans imposer la largeur minimale de leur contenu.

## 2. Choisir Flexbox ou Grid

Flexbox aligne les éléments sur un axe : le logo et les liens du menu, les actions du pied de page, ou le contenu d’une carte. Dans `.carte-texte`, `margin-top: auto` pousse le lien vers le bas quand les cartes partagent une même hauteur.

Grid répartit les éléments sur les deux axes : `.rangee` crée les colonnes du catalogue et `.fiche` place l’image et les informations côte à côte sur les écrans assez larges. Le titre de la fiche occupe toute la ligne.

## 3. Container query

Chaque `.carte` devient un conteneur avec `container-type: inline-size`. À partir de 20rem de largeur, la zone `.carte-texte` passe en grille et présente le prix et le lien sur une même rangée. La disposition Flexbox verticale reste le comportement de base si les container queries ne sont pas prises en charge.

Une media query observe la largeur de la fenêtre. Une container query observe la largeur de la carte elle-même. Ainsi, la même carte peut adapter son contenu selon la place que lui laisse sa colonne, même si la fenêtre ne change pas.

## 4. Images responsives

Les fichiers d’origine étaient sept JPEG : `salon.jpg` (1600 × 2400) et six photos produit (900 px de large). Deux dérivés JPEG, en 480 et 720 px de large, ont été produits pour chacun. Ils conservent les proportions de l’original et sont encodés en qualité 82.

Chaque photo utilise `picture`, un `srcset` et `sizes`. Les attributs `width` et `height` réservent sa proportion avant son chargement. Les photos de contenu restent en chargement différé ; la grande photo d’accueil est prioritaire et n’a pas de `loading="lazy"`.

```html
<picture>
  <source type="image/jpeg"
    srcset="assets/images/canape-480.jpg 480w,
            assets/images/canape-720.jpg 720w,
            assets/images/canape.jpg 900w"
    sizes="(max-width: 39.99rem) 92vw,
           (max-width: 63.99rem) 45vw, 30vw">
  <img src="assets/images/canape.jpg" width="900" height="1350"
       alt="Canapé beige avec des coussins décoratifs" loading="lazy">
</picture>
```

Les variantes WebP ne sont pas livrées : aucun fichier WebP prêt à intégrer n’était présent dans les ressources du projet. Pour compléter cette étape, encoder les mêmes originaux en WebP à 480 et 720 px ainsi qu’à leur largeur native, contrôler visuellement chaque export, puis ajouter une source `type="image/webp"` avant la source JPEG. Garder les JPEG responsive et l’original comme solution de repli. Ne pas ajouter de chemin avant que le fichier correspondant existe.

## 5. Tokens, couches et polices

Les couleurs et espacements communs sont déclarés dans `:root`. Les règles sont séparées en couches `tokens`, `base`, `layout`, `components`, `pages` et `responsive`. Le nesting regroupe les états et éléments d’un composant près de sa règle principale. Le CSS de départ utilisait des noms descriptifs avec tirets, sans nomenclature BEM stricte ; v3 les conserve pour éviter une refonte HTML qui n’est pas nécessaire à l’adaptation responsive. Le site garde Arial et Georgia, soit deux familles de polices, sans ressource externe.

## 6. Reproduire la vérification dans Chrome DevTools

1. Ouvrir chaque page dans Chrome, puis DevTools avec `F12`.
2. Activer l’émulation responsive avec `Ctrl+Shift+M`.
3. Saisir successivement les largeurs 320, 375, 768, 1024 et 1440 px.
4. Sur chaque largeur, parcourir la page entière : menu, bannières, cartes, fiches, formulaire et pied de page.
5. Vérifier l’absence de barre de défilement horizontale. Dans la console, comparer `document.documentElement.scrollWidth` et `document.documentElement.clientWidth` : les valeurs doivent être égales.
6. Dans l’onglet Network, filtrer sur Img et vérifier que le navigateur choisit un fichier approprié du `srcset` ; désactiver le cache puis recharger pour refaire l’observation.
7. Tester au clavier le lien d’évitement, les liens du menu et les contrôles du formulaire. Le menu demeure visible et utilisable sans JavaScript.
8. Soumettre le formulaire vide, puis avec un email mal formé, et vérifier la validation native.

## Checklist v3.0

- [x] Cinq pages conservées et six produits dans le catalogue.
- [x] Mise en page mobile-first, media queries `min-width` à 40rem et 64rem.
- [x] Flexbox pour les alignements à un axe ; Grid pour les cartes et fiches.
- [x] Container query avec une disposition Flexbox de repli.
- [x] Attributs intrinsèques, proportions CSS et JPEG responsive réellement présents.
- [x] Menu utilisable sans JavaScript ; aucune fonctionnalité de la v4 ajoutée.
- [ ] Encoder et contrôler les variantes WebP à partir des sept originaux JPEG.
- [x] Contrôle DOM du débordement sur les cinq pages aux largeurs 320, 375, 768, 1024 et 1440 px dans Edge.
- [x] Contrôle visuel à 375 px sur l’accueil et à 1440 px sur le catalogue ; les cartes du catalogue tiennent sur trois colonnes avec les actions alignées.
- [x] Contrôler la validation native du formulaire vide, avec un email invalide puis avec des valeurs fictives valides ; aucun message n’est envoyé.
- [x] Vérifier que les quatre liens du menu sont focalisables et que le lien d’évitement est présent.
- [ ] Parcourir manuellement l’ordre de tabulation sur les cinq pages dans Chrome DevTools.
- [ ] Le dépôt ne contient qu’un thème clair ; la cohérence d’un second thème ne peut pas être vérifiée sans ses règles et ses tokens.

## Problèmes observés dans la version précédente

- Les largeurs `31%` des cartes avec leurs marges, et les largeurs `35%` + `64%` de l’en-tête, pouvaient dépasser la place disponible à cause des marges ou espaces inline.
- La bannière utilisait deux blocs inline totalisant presque toute la ligne, ce qui laissait peu de tolérance aux espaces et au texte.
- Le catalogue et les fiches utilisaient des dimensions fixes pour les images, sans attributs intrinsèques ni variantes de résolution.
- La feuille existante n’avait pas de design tokens, de couches CSS, de nesting, de Grid ou de container query.
- Les classes existantes suivaient une convention descriptive avec tirets, pas une nomenclature BEM complète.

Le contrôle DOM confirme l’absence de débordement horizontal aux cinq largeurs. Les captures visuelles ont été contrôlées à 375 px pour l’accueil et à 1440 px pour le catalogue. La validation native a été vérifiée avec le formulaire vide, un email invalide et des valeurs fictives valides. L’ordre complet de tabulation reste à parcourir dans Chrome DevTools.

## Message de commit

```text
feat: préparer le responsive et les images pour Maison Élégance v3.0
```
