# APP_FLOW · Dans mon coin

> Routes, écrans, et ce que fait chaque clic.

Les références EX-xxx renvoient aux exigences fonctionnelles et RM-xxx aux règles métiers. Les éléments marqués **(nouveau)** n'existent pas encore dans le prototype publié.

## 1. Plan des routes

Le site est une page unique, `index.html`, avec un routage par fragment d'adresse (`#`). Ouvrir directement une adresse affiche l'écran correspondant (EX-010).

| Route | Écran | Accès | Exigences |
| --- | --- | --- | --- |
| `index.html` ou `index.html#/` | Agenda (liste des événements) | Public | EX-001 à EX-009, EX-013, EX-014 |
| `#/evenement/ID` | Détail d'un événement | Public | EX-010 à EX-013 |
| `#/favoris` | Mes favoris | Public | EX-013 à EX-016 |
| `#/proposer` | Proposer un événement | Public | EX-017 à EX-020 |
| Toute autre route, ou `#/evenement/ID` avec un identifiant inconnu | Événement introuvable | Public | EX-012 |

Éléments communs à tous les écrans : lien d'évitement, en-tête avec navigation, zone d'annonce, pied de page (EX-021).

### Titre de page et description par écran (EX-011)

| Écran | `<title>` | Meta description |
| --- | --- | --- |
| Agenda | « Dans mon coin — l'agenda culturel et associatif du quartier » | « Dans mon coin : concerts, ateliers, expositions et fêtes de quartier à venir près de chez vous. » |
| Détail | « {titre de l'événement} — Dans mon coin » | Date, heure, lieu et début de la description, 160 caractères au plus |
| Mes favoris | « Mes favoris — Dans mon coin » | « Retrouvez les événements du quartier que vous avez mis de côté. » |
| Proposer | « Proposer un événement — Dans mon coin » | « Vous organisez un concert, un atelier ou une expo dans le quartier ? Proposez votre événement en quelques minutes. » |
| Introuvable | « Événement introuvable — Dans mon coin » | « Cet événement n'existe pas ou n'est plus au programme de Dans mon coin. » |

## 2. Parcours principaux

### 2.1 Trouver un événement

1. L'habitante ouvre le site : elle voit le titre « Ce qui se passe dans mon coin », la recherche, les filtres par type et les événements, du plus proche au plus lointain.
2. Elle choisit « Atelier » : la liste ne montre que les ateliers et annonce « 3 événements trouvés ».
3. Elle tape « récup » dans la recherche : la liste se réduit à l'atelier correspondant.
4. Elle ouvre sa page : elle lit la description, l'adresse, l'organisateur et le prix.
5. Elle appuie sur « Favori » : le compteur de l'en-tête passe à 1 et le changement est annoncé.
6. Elle revient à la liste avec « Retour à la liste ».

### 2.2 Retrouver ses favoris

1. Elle ouvre « Mes favoris » dans l'en-tête : elle voit les événements mis de côté.
2. Elle retire un favori depuis sa carte : le compteur diminue et l'annonce le confirme.

### 2.3 Proposer un événement

1. Elle ouvre « Proposer un événement » dans l'en-tête.
2. Elle remplit le titre, le type, la date, le lieu et la description, puis appuie sur « Envoyer ma proposition ».
3. Elle revient à la liste, où un message confirme l'ajout et propose « Voir sa page » ; son événement est dans la liste, à sa date.
4. Elle recharge la page : son événement est toujours là, sur cet appareil.

### 2.4 Ouvrir un lien partagé

1. Elle ouvre `index.html#/evenement/concert-noel-chorale` : la page affiche « Chargement… » puis l'événement.
2. Avec un identifiant inconnu, elle voit « Événement introuvable » et un lien vers la liste.

## 3. Éléments communs

### 3.1 Lien d'évitement, en-tête, zone d'annonce, pied de page

- **Rôle** : naviguer d'un écran à l'autre, changer d'affichage, annoncer les changements aux lecteurs d'écran.
- **Zones, dans l'ordre de lecture** :
  1. Lien d'évitement « Aller au contenu » : premier élément focusable, visible au focus.
  2. En-tête (`header`) : nom du site (lien vers l'accueil) et « L'agenda du quartier des Tilleuls ».
  3. Navigation principale (`nav`, « Navigation principale ») : Agenda, Mes favoris (avec compteur), Proposer un événement.
  4. Zone d'annonce masquée `aria-live="polite"` : annonce l'ajout et le retrait d'un favori.
  5. Contenu (`main`).
  6. Pied de page (`footer`) : phrase de présentation et lien « Proposez-le ici ».

| Action | Résultat |
| --- | --- |
| Clic sur le nom du site ou sur « Agenda » | Écran Agenda, focus sur le titre de la page, retour en haut |
| Clic sur « Mes favoris » | Écran Mes favoris |
| Clic sur « Proposer un événement » (en-tête ou pied de page) | Écran Proposer un événement |
| Activation du lien d'évitement | Focus sur le contenu principal |

## 4. Écrans

### 4.1 Agenda

- **Rôle** : voir tous les événements, filtrer par type, chercher par mot.
- **Zones, dans l'ordre de lecture** :
  1. Titre de page : `h1` « Ce qui se passe dans mon coin » et phrase d'introduction.
  2. Message de confirmation d'une proposition, s'il y en a un (EX-019).
  3. Message d'erreur de chargement avec « Réessayer », s'il y a lieu (EX-004).
  4. Recherche et filtres (EX-005 à EX-007) : champ « Rechercher un événement (titre, lieu, description) », bouton « Réinitialiser », puces Tous, Concert, Atelier, Exposition, Fête de quartier, Conférence.
  5. Nombre de résultats, `aria-live="polite"` (EX-008).
  6. Liste des événements (EX-002) : chaque carte a la date, la pastille de catégorie, le titre, la date longue et l'heure, le lieu, le prix, « Voir le détail » et « Favori ». Un événement passé porte l'étiquette « Terminé » **(nouveau, RM-07)**.

| Action | Résultat |
| --- | --- |
| Saisie dans la recherche | Liste filtrée à chaque frappe (titre, lieu, description, sans tenir compte de la casse ni des accents), nombre de résultats mis à jour et annoncé, focus conservé dans le champ |
| Clic sur une puce de catégorie | Liste filtrée sur la catégorie, puce active en `aria-pressed="true"` (les autres en `false`), nombre de résultats annoncé ; se combine avec la recherche |
| Clic sur « Réinitialiser » | Catégorie « Tous », recherche vide, liste complète, focus dans le champ de recherche |
| Clic sur le titre d'une carte ou sur « Voir le détail » | Écran Détail de cet événement |
| Clic sur « Favori » | Favori ajouté ou retiré, `aria-pressed` mis à jour, compteur de l'en-tête mis à jour, annonce « {titre} ajouté aux favoris. N favoris. » |
| Clic sur « Voir sa page » dans le message de confirmation | Écran Détail de l'événement proposé |
| Clic sur « Fermer ce message » | Message retiré |
| Clic sur « Réessayer » | Nouveau chargement de `events.json` |
| Clic sur « Proposer un événement » dans le message de liste vide | Écran Proposer un événement |

**États à prévoir**

- Chargement : « Chargement… » à la place de la liste.
- Liste vide (JSON vide ou illisible) : « Le calendrier est vide pour le moment », avec « Proposer un événement » ; en cas d'erreur de chargement, « Réessayer » en plus ; les filtres sont masqués (EX-004).
- Recherche sans résultat : « Aucun événement ne correspond » avec « Réinitialiser la recherche » (EX-009), distinct du message de liste vide.
- Erreur de chargement alors que des propositions existent : les propositions s'affichent, avec un message « Le programme officiel n'a pas pu être chargé » et « Réessayer ».
- Stockage indisponible : le site fonctionne, mais favoris et propositions ne sont pas conservés au rechargement (RM-30).

**Accessibilité**

- Un seul `h1`, puis un `h2` par carte.
- Ordre de tabulation : lien d'évitement, navigation, recherche, « Réinitialiser », puces de filtre, puis les cartes (titre, « Voir le détail », « Favori »).
- Le nom accessible du bouton favori contient le titre : « Ajouter Soirée jazz manouche avec le Trio Camille aux favoris ». Le lien « Voir le détail » est complété par le titre en texte masqué.
- Le nombre de résultats est annoncé à chaque changement ; la zone existe en permanence, même vide.

### 4.2 Détail d'un événement

- **Rôle** : lire toutes les informations d'un événement et le mettre en favori.
- **Zones, dans l'ordre de lecture** :
  1. Lien « Retour à la liste ».
  2. Pastille de catégorie, et étiquette « Terminé » si l'événement est passé **(nouveau)**.
  3. `h1` : titre de l'événement.
  4. Informations (`dl`) : Date, Heure, Lieu, Adresse, Organisateur, Prix ; une information absente s'affiche « à préciser ».
  5. `h2` « À propos » et description complète.
  6. Boutons « Favori » et « Retour à la liste ».

| Action | Résultat |
| --- | --- |
| Arrivée sur l'écran (clic ou adresse directe) | Retour en haut, focus sur le `h1`, `<title>` et description propres à l'événement |
| Clic sur « Favori » | Favori ajouté ou retiré, `aria-pressed` mis à jour, compteur et annonce comme sur l'Agenda |
| Clic sur « Retour à la liste » (haut ou bas) | Écran Agenda |

**États à prévoir**

- Chargement initial par adresse directe : « Chargement… », jamais un faux « introuvable » (EX-012).
- Identifiant inconnu : écran Événement introuvable (section 4.5).
- Événement proposé par un habitant : organisateur « Proposé par un habitant », prix « À préciser auprès de l'organisateur » ; l'e-mail de contact n'est jamais affiché (RM-25).

**Accessibilité**

- Un seul `h1` (le titre de l'événement), puis un `h2` « À propos ».
- Ordre de tabulation : « Retour à la liste », « Favori », « Retour à la liste » (bas).
- Le nom accessible du bouton favori contient le titre.

### 4.3 Mes favoris

- **Rôle** : retrouver les événements mis de côté sur cet appareil.
- **Zones, dans l'ordre de lecture** :
  1. `h1` « Mes favoris » et phrase d'introduction.
  2. Nombre de favoris, `aria-live="polite"` : « 2 événements en favori ».
  3. Liste de cartes identiques à celles de l'Agenda, ou message de liste vide.

| Action | Résultat |
| --- | --- |
| Clic sur le titre ou « Voir le détail » | Écran Détail |
| Clic sur « Favori » | Favori retiré (la carte reste affichée jusqu'au prochain affichage de l'écran), compteur de l'en-tête mis à jour, annonce |
| Clic sur « Voir l'agenda » (liste vide) | Écran Agenda |

**États à prévoir**

- Aucun favori : « Vous n'avez pas encore de favori » + explication du bouton « Favori » + « Voir l'agenda ».
- Chargement initial par adresse directe : « Chargement… ».
- Un favori dont l'événement n'existe plus est ignoré (RM-22).

**Accessibilité**

- Un seul `h1`, puis un `h2` par carte.
- Mêmes règles de nom accessible que sur l'Agenda.

### 4.4 Proposer un événement

- **Rôle** : ajouter un événement à l'agenda de cet appareil.
- **Zones, dans l'ordre de lecture** :
  1. `h1` « Proposer un événement », phrase d'introduction, rappel « Ce site n'a pas de serveur : votre proposition est enregistrée sur cet appareil ».
  2. Résumé d'erreurs, uniquement après un envoi invalide (EX-018).
  3. Formulaire (EX-017) : Titre de l'événement, Type d'événement, Date, Heure de début, Lieu, Description, Votre adresse e-mail de contact ; chaque champ a son label avec « (obligatoire) » ou « (facultatif) » et son aide.
  4. Boutons « Envoyer ma proposition » et « Annuler ».

| Action | Résultat |
| --- | --- |
| Saisie dans un champ | L'erreur de ce champ disparaît |
| Clic sur « Envoyer ma proposition », formulaire invalide | Résumé « Il y a N erreurs à corriger » avec focus ; sous chaque champ fautif, « Erreur : … » avec icône, `aria-invalid="true"`, `aria-describedby` vers l'aide et l'erreur, bordure épaisse en pointillés |
| Clic sur un lien du résumé d'erreurs | Focus sur le champ correspondant |
| Clic sur « Envoyer ma proposition », formulaire valide | Événement ajouté et enregistré, formulaire vidé, filtre et recherche réinitialisés, retour à l'Agenda avec le message de confirmation et le focus dessus |
| Clic sur « Annuler » | Écran Agenda, sans enregistrer ; ce qui a été saisi reste dans le formulaire tant que la page n'est pas rechargée |

**États à prévoir**

- Date passée : refusée avec « La date doit être aujourd'hui ou plus tard » (RM-12).
- Échec d'enregistrement (stockage indisponible) : l'événement reste visible tant que la page est ouverte, avec un message discret qu'il ne sera pas conservé **(nouveau)**.

**Accessibilité**

- Un seul `h1`, puis un `h2` pour le résumé d'erreurs.
- Ordre de tabulation : résumé d'erreurs s'il existe, champs dans l'ordre du formulaire, « Envoyer ma proposition », « Annuler ».
- Aucune validation native du navigateur : pas de `required`, pas de `type="email"` ; chaque champ obligatoire porte `aria-required="true"`.
- Rien ne repose sur la couleur seule : texte « Erreur : », icône et bordure en pointillés.

### 4.5 Événement introuvable

- **Rôle** : expliquer qu'une adresse ne mène à rien et ramener à la liste.
- **Zones, dans l'ordre de lecture** :
  1. `h1` « Événement introuvable ».
  2. Message « Cet événement n'existe pas ou n'est plus au programme. Le lien est peut-être incomplet. »
  3. Bouton « Retour à la liste ».

| Action | Résultat |
| --- | --- |
| Clic sur « Retour à la liste » | Écran Agenda |

**Accessibilité**

- Un seul `h1`. Le focus est placé sur le `h1` à l'arrivée.

## 5. Règles transversales

- À chaque changement d'écran : retour en haut de page et focus sur le `h1`. Exceptions : après un envoi valide, le focus va sur le message de confirmation ; après un envoi invalide, sur le résumé d'erreurs (EX-023).
- Dans un aperçu intégré (iframe), la navigation reste interne : l'adresse n'est pas modifiée.
- Toute erreur de chargement, de stockage ou de lien laisse le site utilisable (EX-027).