# Maison Élégance — v1.0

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

### 6. `css/style.css` — Des règles communes

Le sélecteur `.carte` cible les éléments qui ont `class="carte"`. La marge les espace, la bordure les délimite et `inline-block` permet de placer plusieurs cartes sur la même ligne quand la largeur le permet. En dessous de 761 px, la règle média affiche les cartes l’une sous l’autre.

```css
.carte {
  display: inline-block;
  width: 31%;
}

@media (max-width: 760px) {
  .carte {
    display: block;
    width: 100%;
  }
}
```

Pour tester la relation entre structure et style, changez la couleur de la bordure dans `.carte` et observez l’accueil puis le catalogue.

## Checklist de validation

- [ ] Vérifier chaque fichier avec le [validateur HTML du W3C](https://validator.w3.org/nu/) et la feuille avec le [validateur CSS du W3C](https://jigsaw.w3.org/css-validator/).
- [ ] Vérifier `lang="fr"`, le titre de l’onglet, les métadonnées et l’ordre des titres.
- [ ] Parcourir le menu au clavier et vérifier la visibilité du focus.
- [ ] Ouvrir les six fiches depuis le catalogue et vérifier les prix, les images et les ancres.
- [ ] Vérifier les textes alternatifs avec les images affichées puis désactivées.
- [ ] Tester à environ 360 px et 1280 px. Vérifier la lisibilité et l’absence de défilement horizontal.
- [ ] Soumettre le formulaire vide, puis avec un email invalide. Essayer ensuite une saisie fictive valide et vérifier la confirmation ainsi que l’absence de données dans l’URL.

## Message de commit proposé

```text
feat: créer le site vitrine Maison Élégance v1.0
```
