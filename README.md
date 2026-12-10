# Maison Élégance

Site statique universitaire de présentation d’une collection fictive de meubles. Le projet conserve les cinq pages et les produits de V1/V2, puis ajoute la mise en page responsive (V3), des médias adaptatifs, et des interactions JavaScript natives avec amélioration progressive (V4).

## Lancer le site

Depuis ce dossier, démarrez un serveur HTTP statique local :

```powershell
python -m http.server 8000
```

Ouvrez ensuite `http://localhost:8000`. Ce serveur distribue les fichiers statiques ; il ne constitue pas un backend. Les modules ES sont servis en HTTP pour que les navigateurs les chargent correctement. Sans JavaScript, les pages, le menu, les fiches, les produits et la validation HTML native restent disponibles.

## Pages et versions

| Page | Contenu |
| --- | --- |
| `index.html` | Bannière, collections et produits populaires |
| `catalogue.html` | Six produits et recherche/filtre activés par JavaScript |
| `produit.html` | Six fiches produits accessibles par ancres |
| `about.html` | Présentation et engagements fictifs |
| `contact.html` | Formulaire de démonstration, sans envoi de données |

- **V1** : structure HTML5, contenu, navigation et liens vers les fiches.
- **V2** : tokens primitifs et sémantiques, BEM, nesting CSS natif, couches `@layer`, thèmes système, focus et réduction du mouvement.
- **V3** : styles mobile-first, Flexbox, Grid, images responsives et container query.
- **V4** : menu clavier, thème manuel mémorisé, recherche/filtre et validation accessible.

## Architecture

```text
index.html, catalogue.html, produit.html, about.html, contact.html
css/       reset, tokens, base, layout, components, utilities, main
js/        main, menu, theme, catalogue, form (modules ES natifs)
assets/    images originales et variantes JPEG responsives
docs/      cahier des charges, crédits photo, guide pédagogique
```

`css/main.css` fixe l’ordre des couches. Les règles de composant restent en BEM et utilisent les tokens sémantiques. Les polices Georgia et Arial ainsi que les thèmes clair et sombre sont conservés. La mise en page part du mobile, passe à deux colonnes à 48 rem (768 px) et à trois colonnes à 64 rem (1024 px), quand le contenu des cartes et de la navigation peut tenir sans les comprimer.

Les cartes possèdent `container: product-card / inline-size`; leur contenu réagit avec `@container` quand la carte atteint 28 rem. Leur présentation de base reste utilisable sans prise en charge des container queries. Les dimensions fluides utilisent `clamp()`, `min()`, `vw`, `rem` et `fr`.

## Images

Les sept originaux JPEG restent les replis. Des variantes JPEG 480/720 px ont été créées pour les photos de produits, et 640/960/1280 px pour la bannière. `picture`, `source`, `srcset`, `sizes`, les dimensions intrinsèques, `object-fit`, le chargement différé des images secondaires et `decoding="async"` permettent de choisir la variante. La bannière visible au chargement reste prioritaire. Les variantes WebP n’ont pas été créées : aucun encodeur WebP n’était disponible dans l’environnement.

## JavaScript et amélioration progressive

`js/main.js` charge les quatre modules. Chaque module vérifie les éléments dont il dépend. Les contrôles nécessitant JavaScript sont masqués par défaut et ne s’affichent qu’après leur initialisation. La navigation reste visible si JavaScript est désactivé. Les produits sont du HTML statique. Le formulaire utilise `required`, `type="email"`, des labels et `autocomplete`; sa simulation n’envoie et n’enregistre aucune valeur, et les champs n’ont pas de `name`.

## Accessibilité

Les pages ont `lang="fr"`, un titre, un lien d’évitement, une navigation nommée, un `main`, une hiérarchie de titres, des textes alternatifs, un focus visible et une indication de page courante. Le menu utilise un bouton, `aria-controls`, `aria-expanded`, Escape et un retour de focus. Les annonces de résultats et du formulaire ont une région de statut. Les contrôles tactiles principaux ont une hauteur minimale de 44 px. Les paires principales des tokens donnent, par calcul des couleurs, un contraste de 5,36:1 ou plus en clair et de 9,65:1 ou plus en sombre pour le texte ordinaire. Cela ne constitue pas un audit WCAG complet des composants rendus ; les états au navigateur et les lecteurs d’écran restent à vérifier.

## Vérifications et limites connues

Vérifications réalisées : revue de l’arborescence et du code, dimensions et poids des originaux, création des variantes JPEG, contrôles statiques de liens/ancres/images, syntaxe JavaScript, cohérence du diff et disponibilité des ressources locales.

Non vérifiés dans cette session : rendu réel aux cinq largeurs demandées et dans les deux thèmes, parcours interactifs dans un navigateur, zoom 200 %, lecteurs d’écran, Lighthouse, axe, validateurs W3C, compatibilité multi-navigateurs et appareil mobile. Le navigateur intégré et les outils Lighthouse/axe/validateurs ne sont pas disponibles ici. Les procédures et résultats sont consignés dans [le guide pédagogique](docs/guide-v3-v4.md).

## Historique Git

La branche de travail est `feature/design-system`, basée sur le commit V2 `ba3fa47`; `main` est distincte. Aucun changement de branche ni commit n’a été effectué. Pour préparer deux commits propres, intégrer par hunks les modifications responsive des HTML dans le commit V3, puis les contrôles JavaScript dans le commit V4 :

```bash
git add css/base.css css/components.css css/layout.css css/tokens.css assets/images/responsive
git add -p index.html catalogue.html produit.html
git commit -m "feat: responsive design et images adaptatives v3"

git add README.md docs js index.html catalogue.html produit.html about.html contact.html
git commit -m "feat: interactions accessibles et robustesse v4"
```

Le `git add -p` permet de garder les changements d’interface V4 dans le second commit. Les commandes sont proposées, non exécutées.

## Pédagogie et attribution

Le [guide pédagogique V3/V4](docs/guide-v3-v4.md) décrit les changements, les notions, les méthodes de test manuel et des pistes de questions pour la soutenance. Les supports de cours des chapitres 3 et 4 n’étaient pas présents dans le dépôt ; le guide s’appuie donc sur le code V2, le cahier des charges et les notions indiquées dans la consigne. Vérifiez les règles d’utilisation de l’IA de votre établissement et appropriez-vous chaque choix avant la soutenance.
