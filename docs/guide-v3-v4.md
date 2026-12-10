# Guide pédagogique — versions V3 et V4

## Comment lire ce guide

Les supports de cours des chapitres 3 et 4 ne figurent pas dans le dépôt. Je ne les ai donc pas consultés. Les correspondances ci-dessous suivent les thèmes indiqués dans le cahier des charges et les exemples réellement présents dans le projet V2. Aucun règlement propre à l’établissement n’était fourni ; vérifiez-le avant de présenter le travail. Le meilleur moyen de vous l’approprier est de refaire les essais décrits et de pouvoir expliquer les extraits sans lire le guide.

Les lignes antérieures non mentionnées ont été **conservées**. Les anciennes règles de disposition en `inline-block` ont été **supprimées** dans `css/layout.css`; le reste de la charte, les produits, les textes alternatifs, les polices, BEM, les couches CSS et les tokens ont été **conservés**.

## Avant l’implémentation : état trouvé

- Cinq pages HTML, six feuilles CSS, sept photos JPEG, un README et deux documents dans `docs/`.
- Aucun fichier JavaScript, aucune variante d’image, aucun support de cours, aucun outil de validation/audit du navigateur dans le dépôt.
- La V2 a un lien d’évitement, `lang="fr"`, viewport, navigation et titres, des formulaires étiquetés, les deux thèmes CSS et la réduction du mouvement.
- Les rangées reposaient principalement sur `inline-block`, avec une seule règle à 760 px. Les images n’avaient pas de dimensions HTML, ni de `srcset`.
- La branche initiale était `feature/design-system`, propre, au commit `ba3fa47`, avec `main` et plusieurs branches distantes disponibles. Aucun changement Git n’a été exécuté.

## V3 — responsive et médias

### `css/layout.css` — disposition

**Avant** : largeur fixe en pourcentage, cartes en `inline-block` avec une largeur de 31 %, et règles de bureau inversées par une media query `max-width: 760px`.

**Après**, l’extrait mobile de base est :

```css
.layout-card-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-card);
}
```

Une seule colonne est le repli simple. `minmax(0, 1fr)` autorise la piste à rétrécir sans débordement dû au contenu. `gap` remplace les marges bricolées entre cartes. À 48 rem, Grid passe à deux colonnes ; à 64 rem, il passe à trois. 48 rem est le point où les éléments du header et la bannière peuvent partager l’espace ; 64 rem convient aux trois cartes à leur largeur utile. Ce sont des largeurs de viewport en rem, donc elles suivent l’échelle de texte.

Le header et le footer ont une seule direction principale : Flexbox empile d’abord leurs éléments, puis `flex-direction: row`, `align-items` et `justify-content` les rangent sur tablette et ordinateur. La bannière et les fiches ont deux dimensions : Grid place les colonnes et maintient les cartes en une colonne mobile. `minmax(0, 1fr)` évite qu’un mot ou une image élargisse la piste. `min()`, `clamp()`, `%`, `vw`, `rem` et `fr` règlent les largeurs et espacements fluides.

**Unités** : une unité absolue telle que `px` représente une longueur fixe CSS ; une unité relative comme `rem`, `%` ou `vw` dépend respectivement de la racine, du parent ou de la fenêtre ; une valeur fluide comme `clamp(min, idéal, max)` varie dans une plage. Exemple réel : `padding-block: clamp(var(--space-section-compact), 6vw, var(--space-page));`. Le `vw` fait évoluer l’espace avec l’écran, les deux tokens bornent cette variation.

**Test personnel** : ouvrir chaque page à 320, 375, 768, 1024 et 1440 px. Sur catalogue, vérifier 1, 2 puis 3 colonnes ; sur produit, vérifier que l’image passe au-dessus du descriptif ; sur accueil, vérifier que la bannière ne rétrécit pas le texte. Passer aussi le navigateur en zoom 200 %.

**Soutenance** : Pourquoi Grid pour les cartes et Flexbox pour l’en-tête ? Que signifie `minmax(0, 1fr)` ? Pourquoi ces seuils et pas les valeurs par défaut d’un framework ?

### `css/components.css` et `css/base.css` — adaptation des composants

Les titres utilisent `clamp()` pour grandir entre un minimum lisible et le token maximal. Les images emploient `aspect-ratio` et `object-fit: cover` pour garder un cadrage homogène dans les cartes. Les contrôles, liens de navigation et boutons ont une hauteur minimale de `2.75rem` (44 px à la taille initiale). Les styles des boutons, focus, thèmes et mouvements V2 restent en place.

Les contrôles de menu et de thème ont un attribut HTML `hidden` initial. La règle `[hidden] { display: none; }` spécifique au projet assure leur masquage. Le navigateur n’intègre alors pas un contrôle non fonctionnel dans la tabulation. Les liens de navigation eux-mêmes ne sont jamais masqués en l’absence de JavaScript.

### Container query réelle

Dans `components.css`, chaque `.product-card` déclare `container: product-card / inline-size`. Cela donne un nom au conteneur et permet d’interroger sa dimension en ligne. `@container product-card (min-width: 28rem)` augmente l’espace interne et change le ratio de l’image quand **la carte elle-même** est assez large. Une media query interroge la fenêtre ; une container query interroge le composant hôte. On peut déplacer la carte dans une autre grille sans réécrire la règle selon le viewport. Sans prise en charge, les règles de base de la carte et son image restent fonctionnelles.

`container-name` est le nom facultatif ici utilisé (`product-card`). La forme abrégée `container` associe nom et type ; `inline-size` demande au navigateur de rendre disponible la taille dans l’axe en ligne. `@container` applique alors le bloc conditionnel aux descendants de ce conteneur.

### Images et ressources

Les originaux mesurés avant réduction : salon 1600×2400, 675 488 octets ; canape 900×1350, 147 709 ; fauteuil 900×1350, 166 252 ; table-basse 900×600, 71 247 ; table-repas 900×1440, 296 848 ; buffet 900×1125, 131 397 ; lampadaire 900×1350, 111 916. Tous sont des JPEG. Le total des originaux est 1 600 857 octets (environ 1,53 Mio).

| Image | Dimensions dérivées | Poids des fichiers dérivés (octets) | Usage |
| --- | --- | --- | --- |
| `buffet` | 480×600, 720×900 | 39 209 ; 80 644 | Carte catalogue et fiche |
| `canape` | 480×720, 720×1080 | 47 132 ; 91 145 | Carte accueil/catalogue et fiche |
| `fauteuil` | 480×720, 720×1080 | 46 626 ; 96 922 | Carte accueil/catalogue et fiche |
| `lampadaire` | 480×720, 720×1080 | 38 628 ; 70 877 | Carte catalogue et fiche |
| `salon` | 640×960, 960×1440, 1280×1920 | 76 676 ; 184 821 ; 349 483 | Bannière accueil |
| `table-basse` | 480×320, 720×480 | 22 220 ; 42 499 | Carte accueil/catalogue et fiche |
| `table-repas` | 480×768, 720×1152 | 88 835 ; 176 173 | Carte catalogue et fiche |

Le lot des variantes pèse 1 451 890 octets (environ 1,38 Mio), mais un navigateur choisit une taille adaptée par image au lieu de télécharger toutes les tailles.

Des JPEG redimensionnés ont été produits dans `assets/images/responsive/` en gardant les proportions : 480 et 720 px de large pour les photos produit ; 640, 960 et 1280 px pour la bannière. La qualité d’encodage utilisée est 86. L’original reste une solution de repli. `picture` contient `source` avec `srcset` et `sizes`, puis `img` avec un autre `srcset` et le `src` original. Le navigateur choisit une ressource adéquate. `width` et `height` réservent le rapport d’aspect ; `loading="lazy"` est réservé aux images secondaires ; la bannière initiale ne charge pas en différé et a `fetchpriority="high"`. `decoding="async"` autorise le décodage hors du rendu courant. Les textes alternatifs descriptifs V2 sont conservés.

Les fichiers SVG de l’interface n’ont pas été remplacés : le projet n’avait aucune icône d’interface, seulement un dossier vide. Aucun service ou jeu d’icônes externe n’a été ajouté. Aucun encodeur WebP n’était disponible ; aucun fichier WebP n’est référencé ni annoncé.

**Test personnel** : dans l’inspecteur réseau, comparer la ressource chargée à 375, 768 et 1440 px ; vérifier qu’elle vient de `assets/images/responsive/` et que la bannière prend une variante adaptée. Ouvrir directement chaque `src` ou variante depuis le projet pour repérer un chemin manquant.

## V4 — JavaScript natif et accessibilité

### Arborescence JavaScript

`js/main.js` importe les quatre modules ES et lance chaque initialiseur. `menu.js` s’occupe du menu ; `theme.js` du thème ; `catalogue.js` de la recherche et catégorie ; `form.js` de la simulation de validation. Tous les modules vérifient les éléments dont ils dépendent ; ils retournent sans erreur si le formulaire, le menu ou le catalogue n’existe pas sur la page courante. Aucun framework, bibliothèque, backend, API ou transfert de données n’est ajouté.

Les scripts sont chargés à la fin des cinq corps HTML par `<script type="module" src="js/main.js"></script>`. Les modules sont différés par le navigateur et doivent être servis via HTTP local, par exemple `python -m http.server 8000`; ce serveur ne fait que distribuer des fichiers.

### `js/menu.js` et contrôles HTML du header

Le vrai `button` a `aria-controls="navigation-principale"` et `aria-expanded="false"`. `aria-controls` désigne l’identifiant de la navigation ; `aria-expanded` reflète l’état. Sur petit écran, le module masque la navigation avec `hidden`, puis l’affiche au clic. À l’ouverture, il place le focus sur le premier lien. Escape ferme le menu et rend le focus au bouton. `matchMedia("(min-width: 48rem)")` remet automatiquement le menu visible sur grand écran et masque le bouton ; le listener `change` répète cette synchronisation quand la fenêtre est redimensionnée. Les liens ne sont donc jamais cachés si le script ne s’exécute pas.

Méthodes : `querySelector()` trouve les éléments ; `addEventListener()` écoute les clics, Escape et changement de taille ; `setAttribute()` synchronise ARIA ; `focus()` déplace le clavier ; `matchMedia()` interroge le breakpoint. Il n’y a pas de piège à tabulation.

**Test** : désactiver JavaScript, vérifier les quatre liens ; réactiver, réduire à 375 px, ouvrir le bouton, parcourir Tab, fermer avec Escape et confirmer le focus au bouton ; élargir à 1024 px et confirmer que la navigation est visible et le bouton absent de l’ordre de tabulation.

**Soutenance** : Pourquoi `hidden` plutôt qu’une translation hors écran ? Pourquoi rendre le focus au bouton après Escape ? Pourquoi le menu est-il navigable sans script ?

### `js/theme.js` et `css/tokens.css`

Le CSS conserve les tokens et leur règle `prefers-color-scheme`. En l’absence de choix, JavaScript retire `data-theme` et le navigateur suit la préférence système. Un clic inverse le thème, définit `document.documentElement.dataset.theme`, met à jour le libellé et `aria-pressed`, puis tente `localStorage.setItem()`. Au prochain chargement, `getItem()` restaure seulement `light` ou `dark`. Les blocs `try/catch` préservent le fonctionnement lorsque le stockage est indisponible. Le listener de `matchMedia()` suit un changement système uniquement si aucun choix manuel n’est actif. Les couleurs sont entièrement appliquées par les tokens CSS, pas par JavaScript.

Le contrôle a `aria-pressed`, qui signale l’état activé du thème sombre. Son nom visible indique l’action suivante (« Activer le thème clair » ou « Activer le thème sombre »). `color-scheme` reste la responsabilité du CSS.

**Test** : vider la clé dans DevTools, choisir chaque thème, recharger puis ouvrir une autre page ; retirer la clé et changer la préférence système ; simuler une erreur de stockage et confirmer que le bouton agit encore pendant la page courante. Examiner hover, active et focus dans les deux thèmes.

**Soutenance** : Pourquoi enregistrer une préférence manuelle ? Que se passe-t-il si `localStorage` lève une exception ? Où se trouvent les couleurs ?

### `js/catalogue.js` et `catalogue.html`

Les six produits restent directement dans le HTML. Chaque `article` reçoit `data-category` (`salon`, `salle-a-manger` ou `eclairage`). Les commandes HTML — champ `type="search"`, liste `select`, bouton reset et compteur `aria-live="polite"` — sont initialement cachées. Le script ne les révèle que si tous les éléments attendus et les produits existent.

`updateProducts()` applique ensemble le nom saisi et la catégorie choisie. Elle normalise la casse, retire les espaces périphériques (`trim()`), cherche le nom avec `includes()`, lit `dataset.category`, masque l’article avec `hidden`, compte les correspondances et actualise `textContent`. Les sections sans produit correspondant sont masquées. Le message vide apparaît lorsque le compteur vaut zéro. Le bouton restaure les valeurs par défaut et rend le focus au champ de recherche.

**Test** : taper « canapé », choisir chaque catégorie, combiner nom et catégorie, rechercher un mot sans correspondance, réinitialiser, puis désactiver JavaScript et vérifier les six liens de fiche.

**Soutenance** : Pourquoi les produits sont-ils du HTML au lieu d’être créés en JS ? À quoi sert `dataset` ? Pourquoi `aria-live="polite"` ?

### `js/form.js` et `contact.html`

Les `label`, `required`, `type="email"`, `autocomplete`, le formulaire GET de démonstration et l’absence d’attribut `name` sont conservés ou complétés. Sans JavaScript, le navigateur réalise la validation native et la confirmation V2 reste ciblable par l’ancre `#validation` ; aucune valeur n’est sérialisée faute de `name`.

Avec JavaScript, le formulaire active `noValidate` pour remplacer les messages génériques du navigateur par des messages explicites. À la soumission, `preventDefault()` évite toute navigation ou transmission. `trim()`, `setCustomValidity()`, `validity`, `checkValidity()` et `value` vérifient les champs. Chaque champ est lié à son élément d’erreur par `aria-describedby`; un champ invalide reçoit `aria-invalid="true"`. Le premier invalide reçoit le focus. La correction à la saisie retire l’état invalide. La région `role="status"` annonce erreur ou simulation réussie. Aucun contenu des champs n’est montré dans cette confirmation, stocké ou envoyé.

**Test** : soumettre vide ; saisir un email incorrect ; saisir des espaces uniquement dans un champ obligatoire ; corriger ; compléter avec des données fictives et valider ; vérifier qu’aucun paramètre ne s’ajoute à l’URL et que le formulaire est réinitialisé. Refaire sans JavaScript.

**Soutenance** : Pourquoi garder `required` et `type` si le script vérifie déjà ? À quoi sert `aria-describedby` ? Pourquoi `preventDefault()` ? Comment le code évite-t-il l’envoi des données ?

## Changements HTML communs

Dans les cinq pages : le `viewport`, `lang`, le titre, le skip link, la navigation, `main`, `footer` et les produits restent. Le header ajoute deux boutons réels masqués par défaut et un `id` à la navigation. Chaque page charge le module ES à la fin du `body`. La page active garde `aria-current`. Les autres textes et fiches sont conservés. `index.html`, `catalogue.html` et `produit.html` remplacent leurs images par des éléments `picture` et `img` dimensionnés. `catalogue.html` ajoute le formulaire de filtre et les catégories de données. `contact.html` ajoute les éléments d’erreur, `autocomplete` adapté et la région de statut.

**Balises et attributs** : `picture` regroupe des choix de média ; `source` décrit les variantes ; `img` porte le repli, l’alternative, les dimensions et le chargement. `data-category` donne une donnée au script. `hidden` retire un élément de l’affichage et de la tabulation. `aria-current`, `aria-controls`, `aria-expanded`, `aria-live`, `aria-describedby`, `aria-invalid` et `aria-pressed` enrichissent des éléments HTML natifs lorsque nécessaire.

| Fichier | Avant → après | Notion et méthode de contrôle |
| --- | --- | --- |
| `index.html` | La navigation textuelle et le contenu de la bannière/cartes sont conservés ; ajout des deux contrôles initiaux `hidden`, du `picture` de bannière et des `picture` des cartes | Progressive enhancement, `fetchpriority`, `width`/`height`, `srcset`. Ouvrir accueil à 375 et 1440 px, puis vérifier les liens de fiches. |
| `catalogue.html` | Les six `article` et leurs liens sont conservés ; ajout de `data-category`, du formulaire de recherche, du select, du compteur live et du message vide ; les cartes reçoivent des images réactives | `dataset`, labels natifs, `aria-live`, `hidden`. Tester chaque catégorie, la recherche combinée et tous les liens. |
| `produit.html` | Les six fiches, textes, prix et ancres sont conservés ; les photos reçoivent leurs sources adaptées et dimensions | `picture/source/img`, ancres d’articles, texte alternatif. Ouvrir les six liens depuis le catalogue et vérifier que chaque ancre cible le bon `h2`. |
| `about.html` | Le contenu éditorial reste inchangé ; ajout des contrôles du header et du chargement modulaire | Boutons natifs et script différé. Vérifier les liens et l’absence de commandes visibles sans script. |
| `contact.html` | Le formulaire natif reste la base ; `autocomplete` devient adapté, une zone d’erreur est associée à chaque champ et une région de statut est ajoutée | `label`, `required`, `type=email`, `aria-describedby`, `aria-invalid`, `role=status`. Tester avec et sans JavaScript, en n’utilisant que des données fictives. |

Les insertions d’images ajoutent un `source` avant l’`img`, puis `srcset`, `sizes`, `width`, `height` et `decoding`; pour la bannière visible, `loading="lazy"` n’est pas ajouté. Les changements du header ajoutent un `div` de contrôles et un identifiant à `nav`. L’inclusion du script à la fin du `body` ajoute le point d’entrée sans remplacer le contenu HTML. Toute ancienne structure ou ligne non signalée dans ces changements reste conservée.

## Préférences, compatibilité et vocabulaire

- **Progressive enhancement** : HTML porte contenu et navigation ; CSS ajoute la présentation ; JavaScript améliore les interactions. Si le module échoue, les éléments JS restent cachés et la navigation est encore visible.
- **Feature detection** : choisir ou vérifier une capacité avant de s’appuyer dessus. Le projet utilise le repli des règles de base pour les container queries et la détection de capacité WebP n’est pas nécessaire puisqu’aucun WebP n’est fourni.
- **Fallback** : comportement de base quand une fonction manque. Ici, grille d’une colonne et JPG original.
- **Transpiler** : transforme une syntaxe récente en syntaxe plus ancienne. Non nécessaire ici : aucun outil de compilation ni JavaScript récent à convertir n’a été ajouté.
- **Polyfill** : code qui ajoute une API manquante. Non ajouté ; aucune API tierce n’est indispensable.
- **Linter** : signale des erreurs ou conventions de code. Aucun linter disponible dans l’environnement.
- **Minifier** : réduit la taille du code en supprimant espaces et noms secondaires. Non appliqué pour garder le code lisible et pédagogique.
- **Bundler** : regroupe modules et ressources. Non utilisé ; les modules ES natifs suffisent et restent séparés pour le cours.
- **Préfixes CSS** : variantes préfixées historiques de propriétés. Aucun n’a été ajouté automatiquement ; les navigateurs de cette session n’étaient pas disponibles pour une matrice de compatibilité.
- `@media (prefers-reduced-motion: reduce)` conserve les tokens de mouvement V2 ; `prefers-contrast: more` renforce bordures et focus. Les deux thèmes CSS restent actifs.

### Contrastes calculés des tokens

Un calcul local de luminance relative des paires de tokens donne : texte courant / fond 15,09:1 en clair et 13,88:1 en sombre ; texte atténué / fond 5,36:1 et 9,65:1 ; lien / fond 10,81:1 et 11,17:1. Les textes des boutons primaires sont à 10,81:1 en clair et 12,14:1 en sombre ; au survol, ils sont à 13,10:1 et 15,75:1. Les boutons secondaires au survol sont à 8,70:1 et 10,23:1. Le contour de focus contraste avec le fond de page à 10,81:1 en clair et 11,17:1 en sombre. Les états actifs gardent les mêmes paires texte/fond que les états correspondants. Les contrôles bordés utilisent des tokens de bordure plus contrastés que les bordures décoratives.

Ces ratios sont des calculs sur les valeurs CSS, pas un audit automatique ni une inspection de chaque pixel rendu. Les changements de contraste renforcé, les images, la redistribution réelle et les états au navigateur restent à tester visuellement ; ils ne prouvent pas à eux seuls la conformité WCAG 2.2 AA.

## Fichiers et ce qui arrive si on les retire

| Fichier | Statut | Rôle / conséquence d’une suppression |
| --- | --- | --- |
| `index.html`, `catalogue.html`, `produit.html`, `about.html`, `contact.html` | Modifiés | Contenu, liens, catégories et points de montage des modules. La suppression enlève une destination ou un parcours du site. |
| `css/main.css` | Conservé | Point d’entrée et ordre des couches. Sans lui, le système CSS commun n’est plus chargé. |
| `css/reset.css` | Conservé | Normalisation V2. Sans lui, les styles de navigateur peuvent introduire des écarts. |
| `css/tokens.css` | Modifié | Tokens et préférences de thème/contraste/mouvement. Sans lui, les variables et thèmes manquent. |
| `css/base.css` | Modifié | Texte, focus et tailles de titres fluides. Sans lui, lisibilité et focus perdent leur base. |
| `css/layout.css` | Modifié | Container, Flexbox, Grid et breakpoints. Sans lui, les pages ne suivent plus la mise en page responsive. |
| `css/components.css` | Modifié | Composants, tailles de cible, container query et contrôles. Sans lui, les composants perdent leur forme/états. |
| `css/utilities.css` | Conservé | Skip link. Sans lui, le lien existe mais n’a plus sa présentation visible au focus. |
| `js/main.js` | Créé | Initialise les modules. Sans lui, les interactions ne démarrent pas. |
| `js/menu.js` | Créé | Menu mobile et focus. Sans lui, les liens restent visibles mais le bouton de menu masqué par défaut n’apparaît pas. |
| `js/theme.js` | Créé | Choix manuel et persistance. Sans lui, seul le thème système s’applique. |
| `js/catalogue.js` | Créé | Recherche et filtre. Sans lui, les contrôles restent cachés et les six produits restent affichés. |
| `js/form.js` | Créé | Messages accessibles. Sans lui, la validation native demeure. |
| `assets/images/responsive/*.jpg` | Créés | Variantes de largeur. Sans eux, `srcset` choisit des URLs manquantes ; les originaux de repli ne doivent pas être supprimés. |
| `README.md`, `docs/guide-v3-v4.md` | Modifiés/créé | Lancement, limites et pédagogie. Sans eux, le démarrage et la transmission des choix deviennent moins clairs. |

## Résultats de vérification

La vérification statique locale a porté sur les chemins de ressources, les liens/ancres internes, les cinq points d’entrée HTML, les attributs d’images et la syntaxe des modules JavaScript. Le dépôt et le diff ont été relus. Les contrastes de certaines paires de tokens ont été calculés, mais aucun contrôle WCAG complet n’a été exécuté. L’exécution visuelle/interactives du site n’a pas pu être faite : aucun navigateur n’était fourni au runtime UI et aucun moteur Playwright/Puppeteer/DOM n’était installé. Les validations W3C, Lighthouse, axe, lecteurs d’écran, tests sur Chrome/Firefox/Edge/Safari et appareil mobile sont **non vérifiés**.

### Procédure à exécuter dans un navigateur

Lancer `python -m http.server 8000`, ouvrir `http://localhost:8000`, puis refaire les essais ci-dessous avec JavaScript actif et désactivé. Utiliser Chrome, Firefox et Edge disponibles ; pour Safari, un appareil Apple est nécessaire. Consigner le nom et la version du navigateur au moment du test, car ils ne sont pas disponibles dans cette session.

| Pages | Navigateur/configuration | Scénario et résultat attendu | Observé ici | Statut |
| --- | --- | --- | --- | --- |
| Toutes les pages | Chrome/Firefox/Edge/Safari, 320/375/768/1024/1440 px, clair/sombre | Lire chaque page, suivre menu et pied de page, vérifier images, espaces, colonnes et absence de défilement horizontal inutile | Aucun rendu de navigateur disponible | Non vérifié |
| Accueil → Catalogue → Fiches produits | Même liste de navigateurs | Suivre les quatre liens du menu, trois collections de l’accueil et les six liens produits ; arriver à la bonne ancre | Vérification statique des cibles et ancres réussie ; clic réel non observé | Partiel |
| Toutes les pages | Mobile 320/375 px, clavier Tab/Shift+Tab/Entrée/Espace/Escape | Le skip link apparaît au focus ; ordre logique ; aucune cible masquée/focus piégé ; sur Catalogue, les liens du menu sont accessibles sans JS | Non exécuté au clavier dans un navigateur | Non vérifié |
| Toutes les pages | Mobile, JavaScript actif, clavier | Ouvrir le menu, suivre un lien, fermer avec Escape, retourner le focus au bouton ; élargir à 768 px et confirmer l’affichage du menu desktop | Non exécuté | Non vérifié |
| Toutes les pages | Deux thèmes et préférence système | Cliquer chaque thème ; changer page/recharger ; retirer la clé de stockage et simuler le changement système ; vérifier libellés, hover, active, focus | Contrastes des valeurs de tokens calculés ; interaction UI non exécutée | Partiel |
| Catalogue | Recherche et liste de catégories | Tester nom, chaque catégorie, combinaison, zéro résultat, compteur annoncé et réinitialisation ; vérifier que Entrée ne recharge pas | HTML et scripts statiquement contrôlés ; événement non exécuté | Non vérifié |
| Contact | Formulaire, JavaScript actif | Soumettre vide, email invalide, champs d’espaces, puis données fictives valides ; vérifier erreurs, `aria-invalid`, focus et confirmation ; l’URL ne contient pas les valeurs | Code relu, aucune saisie ni soumission de navigateur | Non vérifié |
| Toutes les pages, surtout Contact/Catalogue | JavaScript désactivé | Les pages, liens, produits et validation native restent ; boutons et commandes JS non fonctionnels ne sont pas visibles | Structure statique vérifiée ; navigateur sans JS non lancé | Non vérifié |
| Toutes les pages | Zoom navigateur 200 %, texte agrandi 200 %, fenêtre 320 px, lecteur d’écran | Garder toute l’information et fonctionnalité ; vérifier annonces de statut, focus, labels et absence de perte | Non exécuté | Non vérifié |
| Toutes les pages | `prefers-reduced-motion` et `prefers-contrast: more` | Vérifier mouvements réduits et focus/bordures renforcés ; confirmer les deux thèmes | Tokens/règles CSS présents ; rendu non observé | Non vérifié |
| Toutes les pages | W3C HTML/CSS, Lighthouse, axe ; Chrome/Firefox/Edge/Safari | Consigner page, version, réglages, résultat brut et anomalies. Compléter par contrôle manuel ; aucun score automatisé ne certifie WCAG seul | Validateurs/audits et navigateurs indisponibles | Non vérifié |
| Accueil, Catalogue, Produit | DevTools réseau, largeurs 375/768/1440 px | Contrôler la variante sélectionnée, le poids transféré, les dimensions réservées, le chargement différé des images secondaires et le chargement prioritaire de la bannière | Fichiers et chemins vérifiés statiquement ; sélection réseau non observée | Partiel |

| Contrôle | Page/configuration | Résultat observé | Statut |
| --- | --- | --- | --- |
| Arborescence, versions et Git | Dépôt local, branche `feature/design-system` | Cinq pages, aucun JS préexistant, dépôt propre au début | Effectué |
| Images originales | Sept JPEG | Formats, dimensions et octets mesurés | Effectué |
| Variantes d’images | JPEG 480/720, bannière 640/960/1280 | Création des fichiers et poids vérifiés | Effectué |
| Liens, ancres, images et structure statique | Cinq HTML | Contrôle local par script Python | Effectué |
| Syntaxe JS | Cinq modules | `node --check` sur chaque module | Effectué |
| Viewports 320/375/768/1024/1440, deux thèmes | Cinq pages, Chrome/Firefox/Edge/Safari non disponibles, versions non observées | À vérifier : redistribution, images, menu, cartes et absence de débordement | Non vérifié |
| Menu, thème, recherche/filtre et formulaire | Navigateur/clavier | Pas de moteur DOM ou navigateur disponible | Non vérifié |
| WCAG, zoom, contraste, Lighthouse/axe/W3C | Outils spécialisés | Non disponibles dans la session | Non vérifié |

## Limites et commandes Git

Le total des JPEG dérivés sera mesuré dans le bilan de livraison ; les JPEG originaux restent intacts. Le WebP n’est pas fourni. Le rendu réel, la compatibilité navigateur, l’absence de débordement aux largeurs demandées, le contraste numérique et l’accessibilité avec lecteur d’écran doivent encore être vérifiés manuellement. Un audit automatique éventuel ne suffirait pas à démontrer une conformité WCAG complète.

La branche initiale était `feature/design-system` avec `main` disponible. Pour enregistrer séparément les versions sans mélanger leurs changements HTML, préparer V3 par `git add` des feuilles CSS et variantes, puis sélectionner avec `git add -p` uniquement les hunks de médias/layout des pages avant un commit V3. Après, ajouter les hunks d’interactions et les nouveaux modules pour V4. Aucun commit, push, merge ou changement de branche n’a été fait.

## Avancement estimé

Estimation basée sur des critères pondérés également dans chaque version : structure/contenu, exigences de code, fonctionnement dégradé/accessibilité et validation/documentation. Un critère vaut 25 % de la version. V1 et V2 sont les acquis du commit d’origine, non réaudités exhaustivement. V3 : trois critères de code/documentation sur quatre (75 %), car les tests visuels sont manquants. V4 : trois critères d’implémentation/documentation sur quatre (75 %), car interactions et tests d’accessibilité ne sont pas exécutés. Avancement de V1 à V4 : V1 100 %, V2 100 %, V3 75 %, V4 75 %, soit **87,5 %** en moyenne arithmétique. Une feature présente dans le code n’est pas pour autant une feature testée/validée.

