# Maison Élégance — v2.0

Maison Élégance est une boutique de meubles fictive créée pour un projet universitaire de troisième année. Pour parcourir le site, ouvrez `index.html` dans un navigateur. Les images et le style sont fournis dans le dossier.

Consultez le [cahier des charges](docs/cahier-des-charges.md) pour le périmètre, l’arborescence et les croquis. Retrouvez les [crédits photo](docs/credits-images.md) pour les visuels.

## Construire le site fichier par fichier

### 1. `index.html` — La structure commune

L’en-tête contient le lien du logo et la navigation. Le contenu propre à la page va dans `main`. Une `section` regroupe le contenu d’un même sujet, avec un titre. La bannière porte le `h1`, les grandes sections leurs `h2` et les cartes leurs `h3`.

```html
<section>
  <h2>Nos collections</h2>
  <article>
    <h3>Salon</h3>
    <p>Canapé, fauteuil et table basse.</p>
  </article>
</section>
```

Pour adapter la structure, changez une description de collection sur l’accueil. Le lien de la navigation qui représente la page ouverte reçoit `aria-current="page"`.

### 2. `catalogue.html` — Une carte par produit

Une carte est un `article` avec une image, un nom, un prix et un lien. L’attribut `alt` décrit le visuel. La partie après `#` dans le lien désigne la fiche à atteindre.

```html
<a href="produit.html#fauteuil-nacre">Voir la fiche du Fauteuil Nacre</a>
```

Pour adapter une carte, changez son prix puis reportez le changement sur la fiche et sur l’accueil si le produit y apparaît.

### 3. `produit.html` — Six fiches dans une page

Chaque fiche a un `id` unique. Le navigateur repère cet identifiant et amène le lecteur jusqu’à la fiche. La liste `dl` associe un terme `dt` à sa valeur `dd`.

```html
<dl>
  <dt>Dimensions</dt>
  <dd>72 × 78 × 80 cm (L × P × H)</dd>
</dl>
```

Pour adapter une fiche, ajoutez par exemple le poids sous la forme d’un nouveau couple `dt` et `dd`.

### 4. `about.html` — Une page éditoriale

Le premier paragraphe présente la marque. Deux sections développent l’histoire et les engagements. Une liste `ul` permet de parcourir rapidement les valeurs.

### 5. `contact.html` — Les champs et la validation native

Le `for` du libellé désigne l’`id` du champ. Cliquer sur le libellé place le curseur dans le champ. Le navigateur vérifie les champs `required` et le format de l’email.

```html
<label for="email">Adresse email</label>
<input type="email" id="email" autocomplete="off" required>
```

Essayez d’abord une adresse sans arobase, puis une adresse fictive comme `test@example.test`. Après validation, le formulaire revient à `contact.html#validation`. Les champs sont volontairement dépourvus d’attribut `name` pour que le navigateur ne transmette aucune valeur saisie.

## 6. Feuilles CSS — Le design system

La v1 rassemblait les couleurs, la disposition et les composants dans `style.css`. Les mêmes couleurs réapparaissaient dans plusieurs règles. Le sélecteur `nav` visait tout menu, ce qui compliquait l’ajout d’un fil d’Ariane. Les classes `.carte` et `.prix` partageaient des styles entre des éléments ayant des rôles différents.

### Réorganisation fichier par fichier

| Fichier | Rôle |
| --- | --- |
| `css/main.css` | Point d’entrée commun. Il déclare l’ordre `reset, tokens, base, layout, components, utilities` et importe chaque feuille dans sa couche. |
| `css/reset.css` | Harmonise les marges de départ et le calcul des dimensions. Les contrôles de formulaire héritent de la police. |
| `css/tokens.css` | Définit les valeurs brutes puis les rôles utilisés par les autres feuilles. Il gère aussi les thèmes et la réduction du mouvement. |
| `css/base.css` | Applique les styles communs au texte, aux titres, aux liens et au focus clavier. |
| `css/layout.css` | Organise les conteneurs et les rangées. Le seuil de 760 px hérité de la v1 fait passer ces rangées en une colonne. |
| `css/components.css` | Habille l’en-tête, la navigation, les boutons, les cartes, les badges, les fiches, les champs, le fil d’Ariane et le pied de page. |
| `css/utilities.css` | Contient le lien d’évitement, visible quand il reçoit le focus. |

Pour les déclarations normales d’une même origine, le navigateur départage d’abord les couches. La spécificité et l’ordre des règles départagent ensuite les déclarations dans la couche gagnante. Par exemple, le `margin-bottom` du titre de carte dans `components` l’emporte sur celui des `h3` dans `base`. Une règle normale placée hors couche l’emporterait sur celles des couches de ce projet. [Référence MDN sur les couches](https://developer.mozilla.org/fr/docs/Web/CSS/Reference/At-rules/@layer)

### Deux niveaux de tokens

Un primitif mémorise une valeur. Un token sémantique nomme le rôle de cette valeur dans l’interface. Les mêmes deux niveaux s’appliquent aux couleurs, à la typographie, aux espacements, aux rayons, aux ombres et aux transitions.

```css
:root {
  --brown-700: #4a3528;
  --color-primary: var(--brown-700);
}

.button--primary {
  background: var(--color-primary);
}
```

Pour essayer une variation sur l’ensemble du site, modifiez la valeur associée à `--color-primary` dans le thème clair. Les liens et les boutons reflètent le même changement.

### BEM et nesting natif

Dans `index.html` et `catalogue.html`, `product-card` est le bloc, `product-card__image` un élément de ce bloc et `product-card--featured` un modificateur à ajouter à côté de la classe de bloc. La classe `badge` identifie séparément le composant qui affiche l’état « Populaire » dans le catalogue. Dans `contact.html`, chaque champ et son libellé forment le bloc `form-field`.

```css
.button {
  transition: transform var(--motion-fast) var(--motion-easing);

  &:hover {
    transform: translateY(var(--motion-lift));
  }
}
```

Ici, `&:hover` correspond à `.button:hover`. Les classes d’éléments et de modificateurs s’écrivent en entier dans la feuille. [Guide MDN sur le nesting natif](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Nesting/Using)

### Thèmes et états

Le thème clair est la base. Si le système préfère le sombre et qu’aucun thème explicite n’est indiqué, la règle `prefers-color-scheme` redéfinit les tokens sémantiques concernés. Dans l’inspecteur, ajoutez `data-theme="dark"` ou `data-theme="light"` à l’élément `<html>` pour forcer le thème. Retirez l’attribut pour revenir à la préférence système. Les deux blocs sombres de `tokens.css` couvrent respectivement la préférence système et le choix explicite. Ils partagent les mêmes réglages.

Les cartes et les boutons se déplacent légèrement au survol, et les boutons s’abaissent à l’activation. Le focus clavier reste visible. Avec `prefers-reduced-motion: reduce`, la durée et l’amplitude de ces mouvements passent à zéro. [Préférence de couleur](https://developer.mozilla.org/fr/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme) · [Préférence de mouvement](https://developer.mozilla.org/fr/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)

### Avant / après

| v1.0 | v2.0 |
| --- | --- |
| Palette crème et olive répartie dans la feuille | Palette ivoire, beige, taupe, marron et noir doux, avec thèmes clair et sombre |
| Classes génériques et sélecteurs de balise | Blocs et éléments BEM, variantes explicites et navigation contextuelle |
| Un style commun dans `style.css` | Six couches ordonnées, chargées par `main.css` |
| Survol des liens et des boutons | Survol, activation, focus visible et réduction du mouvement |

## Checklist de validation

- [ ] Vérifier chaque fichier avec le [validateur HTML du W3C](https://validator.w3.org/nu/) et la feuille avec le [validateur CSS du W3C](https://jigsaw.w3.org/css-validator/).
- [ ] Vérifier `lang="fr"`, le titre de l’onglet, les métadonnées et l’ordre des titres.
- [ ] Parcourir le menu au clavier. Vérifier le lien d’évitement et le focus des liens, boutons et champs.
- [ ] Vérifier les fils d’Ariane et le marquage des trois produits populaires.
- [ ] Tester les deux préférences système, puis chaque valeur de `data-theme` sous la préférence opposée.
- [ ] Survoler une carte et un bouton, puis activer le bouton. Refaire l’essai avec la réduction du mouvement.
- [ ] Ouvrir les six fiches depuis le catalogue et vérifier les prix, les images et les ancres.
- [ ] Vérifier les textes alternatifs avec les images affichées puis désactivées.
- [ ] Tester à environ 360 px et 1280 px. Vérifier la lisibilité et l’absence de défilement horizontal.
- [ ] Soumettre le formulaire vide, puis avec un email invalide. Essayer ensuite une saisie fictive valide et vérifier la confirmation ainsi que l’absence de données dans l’URL.

## Message de commit proposé

```text
feat: intégrer le design system de Maison Élégance v2.0
```
