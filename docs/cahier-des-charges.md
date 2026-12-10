# Cahier des charges — Maison Élégance v2.0

## Idée du projet

Maison Élégance met en scène une boutique de meubles fictive. Le visiteur découvre une sélection pour le salon et la salle à manger, ainsi qu’un luminaire. Il peut consulter les dimensions et tester un parcours de demande d’information.

## Objectifs

- Concevoir cinq pages statiques cohérentes en HTML5 et CSS3.
- Aider le visiteur à passer d’une collection à la fiche du produit qui l’intéresse.
- Présenter des prix, dimensions et caractéristiques fictifs de façon lisible.
- Prévoir une consultation sur ordinateur et sur téléphone.
- Mettre en pratique les balises sémantiques, les chemins relatifs, les ancres et la validation native.

## Public cible

Particuliers qui cherchent des idées pour aménager leur intérieur. Ils souhaitent comparer rapidement des meubles et vérifier si les dimensions conviennent à leur pièce.

## Périmètre fonctionnel

| Page | Contenu et interactions |
| --- | --- |
| Accueil | Bannière, collections, trois produits populaires et avantages. |
| Catalogue | Six cartes réparties entre le salon, la salle à manger et l’éclairage. |
| Fiches produits | Six fiches accessibles par ancre, avec image, description, prix, dimensions, caractéristiques et lien de contact. |
| À propos | Présentation de la marque, histoire fictive, valeurs et engagements. |
| Contact | Formulaire de démonstration à six champs, avec validation par le navigateur et confirmation locale. |

La v2.0 conserve la consultation et la simulation de contact. Elle introduit un fil d’Ariane sur les pages intérieures, des badges pour les produits populaires et deux thèmes CSS. Le panier, le paiement, les comptes, les filtres et l’envoi de messages sont hors périmètre. Le site repose sur HTML5 et CSS3, sans framework, JavaScript ni stockage.

## Arborescence des pages

```text
Accueil
├── Catalogue
│   ├── Salon → trois fiches
│   ├── Salle à manger → deux fiches
│   └── Éclairage → une fiche
├── À propos
└── Contact
```

Le menu propose les quatre destinations principales depuis chacune des cinq pages. Dans le catalogue, chaque carte ouvre la bonne ancre de `produit.html`. Chaque fiche donne accès au formulaire de contact. Les trois collections de l’accueil pointent vers les sections du catalogue.

## Architecture des fichiers

```text
maison-elegance/
├── index.html
├── catalogue.html
├── produit.html
├── about.html
├── contact.html
├── css/
│   ├── main.css
│   ├── reset.css
│   ├── tokens.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── utilities.css
├── assets/
│   ├── images/
│   │   └── sept photos au format JPEG
│   └── icons/
├── docs/
│   ├── cahier-des-charges.md
│   └── credits-images.md
└── README.md
```

Les fichiers HTML sont au même niveau pour simplifier les liens relatifs. Une feuille commune, `main.css`, charge les couches de style. Le dossier `assets/icons/` est réservé aux icônes. Le logo est un lien textuel.

## Zoning

| Page | Zones dans l’ordre de lecture |
| --- | --- |
| Accueil | En-tête → bannière et accès au catalogue → collections → produits populaires → avantages → pied de page |
| Catalogue | En-tête → titre et introduction → sections de collection → cartes → pied de page |
| Fiches produits | En-tête → titre et retour catalogue → fiches avec titre, image, informations et contact → pied de page |
| À propos | En-tête → présentation → histoire → valeurs et engagements → accès au catalogue → pied de page |
| Contact | En-tête → titre → avis de démonstration → formulaire → confirmation après validation → pied de page |

## Proposition desktop — environ 1280 px

```text
┌───────────────────────────────────────────────────────────┐
│ Maison Élégance          Accueil Catalogue À propos Contact│
├───────────────────────────────────────────────────────────┤
│ Photo du salon             │ Titre de la bannière         │
│                            │ Texte et accès au catalogue  │
├───────────────────────────────────────────────────────────┤
│ Nos collections                                           │
│ [Salon]            [Salle à manger]      [Éclairage]       │
│ Produits populaires                                       │
│ [Photo, prix]      [Photo, prix]         [Photo, prix]     │
├───────────────────────────────────────────────────────────┤
│ Avantages                                                 │
├───────────────────────────────────────────────────────────┤
│ Pied de page                                              │
└───────────────────────────────────────────────────────────┘
```

Le catalogue reprend les cartes sur trois colonnes lorsque la collection contient trois produits. Chaque fiche place le titre au-dessus de l’image à gauche et du descriptif à droite. Les pages À propos et Contact utilisent une colonne centrée plus étroite.

## Proposition mobile — environ 360 px

```text
┌────────────────────────────┐
│ Maison Élégance            │
│ Accueil Catalogue          │
│ À propos Contact           │
├────────────────────────────┤
│ Photo du salon             │
│ Titre de la bannière       │
│ Texte et accès catalogue   │
├────────────────────────────┤
│ Nos collections            │
│ [Salon]                    │
│ [Salle à manger]           │
│ [Éclairage]                │
│ Produits populaires        │
│ [Photo, prix]              │
│ [Photo, prix]              │
│ [Photo, prix]              │
├────────────────────────────┤
│ Avantages                  │
│ Pied de page               │
└────────────────────────────┘
```

Les cartes du catalogue se suivent en une colonne. Dans une fiche, la photo précède le descriptif. À propos conserve son ordre de lecture. Le formulaire affiche un libellé au-dessus de chaque champ, puis le bouton de validation.

## Direction visuelle

Palette ivoire, beige, taupe, marron et noir doux. Le thème sombre adapte les surfaces, les textes et les bordures par les tokens sémantiques. Georgia sert aux titres, Arial au texte courant. Les cartes reçoivent des bordures discrètes et les liens soulignés restent repérables. Les croquis conservent le principe de disposition de la v1.0. Le fil d’Ariane prend place au-dessus du titre sur les pages intérieures.

## Évolutions V3 et V4

La V3 conserve les cinq pages et leur contenu, avec une base mobile-first, Flexbox pour les rangées unidimensionnelles, Grid pour les cartes/fiches, des seuils de 48 rem et 64 rem et une container query sur les cartes produits. Les images JPEG originales servent de replis ; des variantes responsives sont référencées par `picture`, `source`, `srcset` et `sizes`.

La V4 ajoute les modules ES natifs dans `js/`. Le menu mobile, le thème manuel, la recherche/filtrage et les messages de validation sont activés progressivement. Les produits et leurs liens restent dans le HTML ; le formulaire demeure une simulation sans transmission ni stockage de saisie. Les détails d’implémentation et les limites de vérification sont dans [le guide pédagogique V3/V4](guide-v3-v4.md).

Les supports de cours des chapitres 3 et 4 n’étaient pas présents dans le dépôt à la date de l’audit.
