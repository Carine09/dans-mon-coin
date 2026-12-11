# DESIGN_SYSTEM · Dans mon coin

> Tokens et composants. Reprenez ce que vous avez construit au module design system. Règle d'or : jamais de valeur en dur, et on réutilise un composant avant d'en créer un.

## 1. Tokens

Fichier source : `[styles/tokens.css]`. Les tokens sont déclarés sur `:root` pour l'unique thème clair.

### 1.1 Couleurs

#### 1.1 Couleurs de base

| Token | Valeur | Usage | Contraste |
| --- | --- | --- | --- |
| `--color-paper` | `#F4E4C1` | Fond de page (papier kraft) | Fond |
| `--color-card` | `#FFFAEE` | Fond des cartes, panneaux, boutons | Fond |
| `--color-ink` | `#2A1A12` | Texte courant, titres, bordures fortes, bloc date | 13,3:1 sur papier, 16,1:1 sur carte |
| `--color-muted` | `#5C4637` | Texte secondaire (méta, aides, libellés) | 7,0:1 sur papier, 8,4:1 sur carte |
| `--color-accent` | `#B3341A` | Bouton primaire, bouton favori actif, liens | 5,9:1 sur carte, 4,9:1 sur papier |
| `--color-on-accent` | `#FFFFFF` | Texte sur fond accent | 6,1:1 |
| `--color-mustard` | `#F0B02E` | Bandeau d'en-tête, « adhésif » des cartes | Texte encre dessus : 8,7:1 |
| `--color-line` | `#2A1A12` | Bordures des cartes, champs, boutons | 13,3:1 sur papier |
| `--color-shadow` | `#2A1A12` | Ombre dure des cartes et panneaux | Décor |
| `--color-focus` | `#1B4F9C` | Contour de focus | 6,3:1 sur papier |
| `--color-error` | `#A3200F` | Textes et bordures d'erreur | 7,3:1 sur carte, 6,0:1 sur papier |

Cas particuliers dans l'en-tête : boutons de navigation fond `#FFFAEE` / texte `#2A1A12` (16,1:1) ; lien actif fond `#2A1A12` / texte `#FFFAEE` ; pastille de compteur fond `#B3341A` / texte `#FFFFFF` (6,1:1) ; focus `#1B4F9C` (4,1:1 sur moutarde).

#### 1.2 Couleurs des catégories

Chaque catégorie a un fond de pastille et une couleur d'icône et de bordure. Le texte de la pastille est toujours `--color-ink`.

| Catégorie (`id`) | Libellé | Fond | Icône | Icône (nom) |
| --- | --- | --- | --- | --- |
| `concert` | Concert | `#F8CFC2` | `#A32A12` | Note de musique |
| `atelier` | Atelier | `#C9E6E1` | `#14565D` | Crayon |
| `exposition` | Exposition | `#F9E0A0` | `#7A5200` | Cadre avec image |
| `fete` | Fête de quartier | `#D2E8BE` | `#2F6317` | Étoile |
| `conference` | Conférence | `#E8D9C9` | `#5A3A22` | Bulle de dialogue |

Contrastes : texte encre sur fond de pastille entre 11,7:1 et 12,9:1 ; icône sur fond entre 5,1:1 et 7,4:1. L'information ne repose jamais sur la couleur seule : icône + libellé texte.

Tokens associés : `--color-cat-{id}-bg` et `--color-cat-{id}-fg`. Une classe `.cat-{id}` les expose sous `--c-bg` et `--c-fg` pour que les composants n'aient pas à connaître la catégorie.

#### 1.3 Couleurs d'événement passé (nouveau)

À ajouter pour la règle RM-07 (événement « Terminé »).

| Token | Valeur | Usage | Contraste |
| --- | --- | --- | --- |
| `--color-card-past` | `#EBDFC6` | Fond d'une carte ou d'une page d'événement passé | Encre dessus : 12,7:1 ; texte secondaire : 6,7:1 |
| `--color-past-badge-bg` | `#5C4637` (= `--color-muted`) | Fond de l'étiquette « Terminé » et du bloc date passé | Texte `--color-card` dessus : 8,4:1 |

### 1.2 Espacements

Échelle à utiliser. Le prototype emploie quelques valeurs intermédiaires (6, 10, 14, 18, 22, 26 px) à ramener sur l'échelle.

| Token | Valeur | Équivalent | Exemples d'usage |
| --- | --- | --- | --- |
| `--space-1` | `0.25rem` | 4 px | Écart entre lignes de méta |
| `--space-2` | `0.5rem` | 8 px | Écart entre boutons de navigation, icône et texte |
| `--space-3` | `0.75rem` | 12 px | Écart entre champs de recherche et bouton, écart d'en-tête |
| `--space-4` | `1rem` | 16 px | Marge latérale de page, écart de filtres |
| `--space-5` | `1.25rem` | 20 px | Padding des panneaux, écart de la page de détail |
| `--space-6` | `1.5rem` | 24 px | Écart des colonnes de la grille, marge au-dessus des filtres |
| `--space-7` | `1.75rem` | 28 px | Écart des lignes de la grille, padding haut de page |
| `--space-8` | `3.5rem` | 56 px | Padding bas de page |

### 1.3 Typographie

| Token | Valeur | Usage |
| --- | --- | --- |
| `--font-display` | `'Alfa Slab One', Georgia, serif` | Titres h1, h2, nom du site, numéro du jour |
| `--font-body` | `'Atkinson Hyperlegible', Verdana, Arial, sans-serif` | Tout le reste |
| `--font-weight-regular` | `400` | Texte courant |
| `--font-weight-bold` | `700` | Libellés, boutons, pastilles, texte d'erreur |
| `--line-height-body` | `1.55` | Texte courant |
| `--line-height-title` | `1.15` | Titres |

Le texte courant fait 18 px (17 px en dessous de 520 px de large), défini sur le conteneur de l'application. Les tailles ci-dessous sont en `rem` (1 rem = 16 px du navigateur).

| Token | Valeur | Équivalent | Usage |
| --- | --- | --- | --- |
| `--font-size-base` | `18px` (`17px` sous 520 px) | 18 px | Texte courant |
| `--font-size-2xs` | `0.8rem` | 12,8 px | Jour de la semaine et mois du bloc date (majuscules, gras) |
| `--font-size-xs` | `0.95rem` | 15,2 px | Aides, pastilles de catégorie, libellés de la liste d'infos, compteur |
| `--font-size-sm` | `1rem` | 16 px | Méta des cartes, boutons de navigation, boutons de filtre et favori |
| `--font-size-md` | `1.05rem` | 16,8 px | Saisie dans les champs, boutons « .btn » |
| `--font-size-lg` | `1.15rem` | 18,4 px | Introduction de page, description, nombre de résultats |
| `--font-size-xl` | `1.3rem` | 20,8 px | Titre de carte, titre du résumé d'erreurs |
| `--font-size-2xl` | `1.6rem` | 25,6 px | Titre des messages (liste vide, aucun résultat) |
| `--font-size-brand` | `2rem` (`1.7rem` sous 520 px) | 32 px | Nom du site |
| `--font-size-day` | `1.9rem` | 30,4 px | Numéro du jour dans le bloc date |
| `--font-size-h1` | `clamp(1.9rem, 5.5vw, 3rem)` | 30 à 48 px | Titre de page |

## 2. Composants

| Composant | Fichier | Variantes | Règles d'accessibilité |
| --- | --- | --- | --- |
| Bouton | `components/button.css` | `.btn` (neutre), `.btn-primary` (accent) | Vrai `<button>` ou `<a href>` ; hauteur ≥ 48 px ; focus visible ; libellé explicite (« Voir le détail » est complété par le titre en texte masqué) ; le style du lien-bouton ne modifie pas sa couleur de texte au survol |
| Bouton favori | `components/favorite.css` | inactif, actif (`aria-pressed="true"`) | `aria-pressed` + `aria-label` « Ajouter {titre} aux favoris » ; texte visible « Favori » ; actif = fond accent + cœur rempli (pas la couleur seule) ; changement annoncé dans une zone `aria-live="polite"` |
| Puce de filtre | `components/filter-chip.css` | inactive, active (`aria-pressed="true"`) | Un seul actif à la fois ; actif = fond encre + liseré intérieur (pas la couleur seule) ; icône + libellé |
| Pastille de catégorie | `components/category-chip.css` | une par catégorie (`.cat-{id}`) | Icône + libellé texte ; contraste AA ; jamais de couleur seule |
| Bloc date | `components/date-block.css` | à venir, passé **(nouveau)** | Information redondante avec la date longue ; le jour de la semaine est en toutes lettres abrégées, lu normalement |
| Carte d'événement | `components/event-card.css` | à venir, passée **(nouveau)** | `<article>` dans un `<li>` d'une `<ul>` ; titre en `<h2>` avec lien vers la page de détail ; l'adhésif est décoratif ; la carte entière n'est pas un lien |
| Étiquette « Terminé » **(nouveau)** | `components/past-badge.css` | — | Texte « Terminé » + icône, jamais l'icône seule ; lue avant le titre par les lecteurs d'écran ; fond `--color-past-badge-bg`, texte `--color-card` (8,4:1) |
| Panneau | `components/panel.css` | standard, confirmation (bordure 3 px) | Message de confirmation : `role="status"`, focusable par programme (`tabindex="-1"`) |
| Champ de formulaire | `components/form.css` | texte, date, heure, liste, zone de texte, recherche | `<label>` visible avec « (obligatoire) » ou « (facultatif) » ; aide en dessous ; `aria-invalid` ; `aria-describedby` vers l'aide + l'erreur ; `aria-required` ; pas de `required` ni de `type="email"` natifs ; texte d'exemple (`::placeholder`) en `--color-muted` |
| Message d'erreur de champ | `components/form.css` | — | Texte « Erreur : … » + icône, `--color-error`, gras ; champ en erreur : bordure 4 px en pointillés |
| Résumé d'erreurs | `components/error-summary.css` | — | `role="alert"`, `tabindex="-1"`, reçoit le focus à l'envoi ; liens vers chaque champ ; titre « Il y a N erreurs à corriger » |
| Message d'état | `components/message.css` | liste vide, aucun résultat, introuvable, erreur de chargement | Texte clair et bienveillant + au moins une action (bouton) ; les messages « liste vide » et « aucun résultat » restent distincts |
| Navigation principale | `components/nav.css` | lien courant (`aria-current="page"`) | `<nav aria-label="Navigation principale">` ; cibles ≥ 48 px ; compteur de favoris masqué aux lecteurs d'écran (`aria-hidden`) et remplacé par un texte masqué (« , 3 favoris ») |
| Lien d'évitement | `components/skip-link.css` | — | Premier élément focusable ; visible au focus ; mène à `<main>` |
| Zone d'annonce | `components/live-region.css` | texte masqué (`.sr`), compteur de résultats visible | `aria-live="polite"` ; présente en permanence dans la page, même vide |
| Liste d'informations | `components/info-list.css` | — | `<dl>` avec `<dt>` et `<dd>` ; champ absent = « à préciser » |
| En-tête et pied de page | `layout/header.css`, `layout/footer.css` | — | Repères `header` et `footer` ; liens du pied en `--color-paper` gras (contraste ≥ 13:1) |


## 3. Règles d'usage

- Jamais de valeur en dur (couleur, espacement, taille, rayon) : toujours un token.
- Un seul bouton primaire (`.btn-primary`) par vue.
- Les icônes seules ont toujours un libellé accessible ; ici toutes les icônes accompagnent un texte et sont masquées aux lecteurs d'écran.
- L'information ne repose jamais sur la couleur seule : catégorie = icône + texte ; favori actif = cœur rempli + fond ; champ en erreur = message texte + icône + bordure en pointillés ; événement passé = mot « Terminé » + icône + aspect atténué.
- Tout texte respecte 4,5:1 sur son fond (3:1 pour les grands textes et les icônes) dans les deux modes. Ne jamais atténuer un texte avec `opacity` ; utiliser un token de couleur.
- Toute cible cliquable fait au moins 48 px de haut.
- Le focus est toujours visible (`--focus-ring`, décalage 3 px) ; ne jamais le supprimer.
- Les éléments interactifs sont de vrais `<button>`, `<a href>` ou champs de formulaire, jamais des `<div>` ou `<span>` avec un rôle.
- Titres : un seul `h1` par vue, puis `h2` ; les titres utilisent `--font-display`, le reste `--font-body`.
- Pas de dégradé, pas de violet, pas d'emoji ; les cartes sont des « affiches » : bordure 2 px, ombre dure `--shadow-card`, adhésif moutarde décoratif.
- Pour un événement passé : carte avec `--color-card-past`, bordure en pointillés, sans adhésif ni ombre marquée, bloc date en `--color-past-badge-bg`, étiquette « Terminé » ; le texte reste en `--color-ink` et `--color-muted`.
- Avant de créer un composant, vérifier la section 3 ; l'ajouter au tableau s'il est vraiment nouveau.
