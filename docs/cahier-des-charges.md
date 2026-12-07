# Cahier des charges — Maison Élégance v1.0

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

La v1.0 couvre la consultation et la simulation de contact. Le panier, le paiement, les comptes, les filtres et l’envoi de messages sont hors périmètre. Le site repose sur HTML5 et CSS3, sans framework, JavaScript ni stockage.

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
│   └── style.css
├── assets/
│   ├── images/
│   │   └── sept photos au format JPEG
│   └── icons/
├── docs/
    ├── cahier-des-charges.md
    └── credits-images.md
└── README.md
```

Les fichiers HTML sont au même niveau pour simplifier les liens relatifs. La feuille CSS partagée regroupe l’apparence des pages. Le dossier `assets/icons/` est réservé aux icônes. Le logo de la v1.0 est un lien textuel.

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

Fond crème, vert olive profond pour la bannière et le pied de page, photographies d’intérieurs, titres en Georgia et textes en Arial. Les prix et les liens restent identifiables grâce au poids du texte et au soulignement.
