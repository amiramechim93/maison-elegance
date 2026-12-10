# Maison Élégance — v3.0

Site vitrine fictif pour un projet universitaire, réalisé en HTML5 et CSS3 natifs. Cette version adapte les cinq pages aux petits, moyens et grands écrans, sans JavaScript ni bibliothèque.

Le [guide pédagogique de la v3.0](docs/guide-v3.md) explique les choix Flexbox, Grid, unités fluides, container queries, optimisation des images et les contrôles dans Chrome DevTools.

## Pages et ressources

- `index.html` : accueil, collections et produits populaires.
- `catalogue.html` : six produits en trois collections.
- `produit.html` : six fiches accessibles par ancre.
- `about.html` : histoire et valeurs de la marque.
- `contact.html` : formulaire de démonstration avec validation native.
- `css/style.css` : tokens, règles partagées, composants et mises en page responsive.
- `assets/images/` : sept photos JPEG d’origine et variantes 480/720 px.

Le [cahier des charges](docs/cahier-des-charges.md) et les [crédits photo](docs/credits-images.md) décrivent le projet initial.

## Repères CSS

Les règles commencent par une colonne mobile. À partir de `40rem`, les cartes et fiches utilisent une mise en page intermédiaire ; à partir de `64rem`, les grilles s’élargissent. Flexbox aligne les éléments sur un axe, Grid répartit le contenu sur deux axes. Les cartes produits gardent leurs actions alignées grâce à Flexbox et `margin-top: auto`.

Les classes CSS et les contenus des pages sont conservés. Les tokens et les couches CSS organisent les styles, et le nesting regroupe les règles d’un composant. Le site utilise Georgia et Arial uniquement.

## Images

Chaque original JPEG possède des dérivés JPEG en 480 et 720 px. Les pages utilisent `picture`, `srcset`, `sizes`, les dimensions intrinsèques et un chargement différé pour les images hors écran. L’image principale de l’accueil n’est pas différée.

Les variantes WebP restent à produire. Pour les préparer, convertir les originaux en 480, 720 px et largeur native avec un encodeur WebP, vérifier le cadrage et la qualité, puis ajouter une source `image/webp` avant les sources JPEG. Le guide décrit cette étape sans référencer de fichiers absents.

## Vérifications

- Contrôle DOM dans Edge des cinq pages à 320, 375, 768, 1024 et 1440 px : aucune largeur de document supérieure au viewport.
- Capture à 375 px de l’accueil et à 1440 px du catalogue : le menu se replie, le catalogue affiche trois colonnes et les actions des cartes restent alignées.
- Contrôles natifs du formulaire : vide et email invalide refusés, valeurs fictives valides acceptées. Les liens du menu sont focalisables et le lien d’évitement existe.
- À vérifier manuellement dans DevTools : ordre complet de tabulation et cohérence d’un second thème. Le dépôt actuel ne contient qu’un thème clair.

## Message de commit proposé

```text
feat: préparer le responsive et les images pour Maison Élégance v3.0
```
