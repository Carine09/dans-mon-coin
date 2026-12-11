# PRD · Dans mon coin
> Product Requirements Document : le *quoi* et le *pourquoi*. **Source de vérité pour les règles métier.**
> On ne le modifie qu'après une décision, notée au §11.

## 1. Contexte

Beaucoup d'habitants du quartier de vaise ne connaissent pas évènements qui s'y déroulent.

## 2. Problème à résoudre

On ne sait pas quand et où un évènement a lieu dans notre quartier de Vaise.

## 3. Utilisateurs

| Profil | Besoin principal | Contexte d'usage |
| --- | --- | --- |
| Habitant de Vaise | Regarder, chercher, filtrer ou sauvegarder les évènements programmés dans le quartier de Vaise | Sur mobile, sur ordinateur |

## 4. Périmètre

### 4.1 Dans la V1

- Voir la liste des évènements du quartier de Vaise:  La page d'accueil affiche les éléments du fichier JSON ; un message clair s'affiche si la liste est vide
- Filtrer Au moins deux filtres combinables, par exempleune catégorie et une recherche texte ; le nombre de résultats est annoncé aux lecteurs d'écran
- Voir le détail Chaque élément a sa page de détail, avec une adresse partageable, un titre et une description propres
- Garder ses favoris : Ajouter ou retirer un favori ; les favoris restent après un rechargement ; un compteur les affiche
- Proposer un élément Un formulaire d'au moins trois champs, validé de façon accessible ;l'élément proposé apparaît dans la liste et reste après un rechargement

### 4.2 Hors périmètre

- Compte utilisateur et synchronisation entre appareils : pas de backend en V1.
- Recherche de couvertures ou d'informations sur un site externe : aucune API externe en V1.
- Notes, avis, import et export.
- modération des propositions, envoi d'e-mails, modification ou suppression d'un événement proposé, carte, agenda exportable, notifications.

## 5. Exigences

### 5.1 Règles métier

#### Événements

| ID | Règle | Exemple |
| --- | --- | --- |
| RM-01 | Un événement a une seule catégorie parmi : Concert, Atelier, Exposition, Fête de quartier, Conférence | « Soirée jazz manouche avec le Trio Camille » est un Concert |
| RM-02 | Un événement a un identifiant unique et stable, qui sert dans l'adresse de sa page ; ceux proposés par les habitants commencent par `u-` | `concert-noel-chorale` donne `#/evenement/concert-noel-chorale` |
| RM-03 | Titre, catégorie, date, lieu et description sont obligatoires ; heure, adresse, organisateur et prix sont facultatifs et s'affichent « à préciser » s'ils manquent | Sans heure, la carte affiche « Heure à préciser » |
| RM-04 | Le prix est un texte libre, jamais un nombre | « Gratuit (participation libre) », « 8 € par duo » |
| RM-05 | La date est un jour calendaire (AAAA-MM-JJ) ; l'heure est facultative (HH:MM) et s'affiche « 18 h » ou « 18 h 30 » | `2026-12-12` + `18:00` s'affiche « samedi 12 décembre 2026, 18 h » |

#### Événements passés

| ID | Règle | Exemple |
| --- | --- | --- |
| RM-06 | Un événement est **passé** quand sa date est strictement antérieure à aujourd'hui ; un événement du jour même est à venir, quelle que soit son heure ; le calcul se refait à chaque ouverture de la page | Le 11 décembre, l'atelier du 5 décembre est passé ; un événement du 11 décembre est à venir |
| RM-07 | Un événement passé est **signalé visuellement** sur la carte et sur sa page de détail : une étiquette « Terminé » (texte + icône) et une carte à l'aspect atténué (fond plus neutre, sans ombre portée marquée) | La carte du « Vernissage de l'exposition » affiche « Terminé » à côté de la date |
| RM-08 | Le signalement ne repose jamais sur la couleur seule, et l'atténuation ne fait jamais descendre le texte sous le contraste AA (4,5:1) ; le mot « Terminé » est aussi lu par les lecteurs d'écran | Un lecteur d'écran lit « Terminé » avant le titre ; pas d'opacité réduite sur le texte |
| RM-09 | Les événements passés restent visibles, cherchables, filtrables et consultables ; ils comptent dans le nombre de résultats | La recherche « chorale » trouve le concert, passé ou non |
| RM-10 | Dans la liste, les événements à venir passent d'abord, du plus proche au plus lointain ; les événements passés suivent, du plus récent au plus ancien | Le 11 décembre : 12, 13, 15 décembre… puis le 10, puis le 5 décembre |
| RM-11 | Un événement passé peut être mis en favori et reste dans « Mes favoris », avec son étiquette « Terminé » | Un favori du 5 décembre reste dans la vue favoris, étiqueté |
| RM-12 | Le formulaire de proposition refuse une date passée | Le 11 décembre, la date 2026-12-10 donne « La date doit être aujourd'hui ou plus tard » |

#### Recherche et filtres

| ID | Règle | Exemple |
| --- | --- | --- |
| RM-13 | Un seul filtre de catégorie est actif à la fois ; « Tous » est le filtre par défaut | Choisir « Atelier » désactive « Tous » |
| RM-14 | La recherche porte sur le titre, le lieu et la description, sans tenir compte de la casse ni des accents | « eglise » trouve « Église Saint-Éloi » |
| RM-15 | La catégorie et la recherche se combinent (ET) | « Concert » + « jazz » : 1 résultat |
| RM-16 | Le nombre de résultats compte les événements affichés, passés compris ; il est accordé au singulier ou au pluriel | « 1 événement trouvé », « 4 événements trouvés » |
| RM-17 | Deux situations vides sont distinctes : aucun événement du tout, ou aucun événement qui correspond aux filtres | Liste vide : « Le calendrier est vide pour le moment » ; recherche sans résultat : « Aucun événement ne correspond » |
| RM-18 | « Réinitialiser » remet la catégorie sur « Tous » et vide la recherche | Après réinitialisation, 12 événements sont affichés |

#### Favoris

| ID | Règle | Exemple |
| --- | --- | --- |
| RM-19 | Un événement est favori ou ne l'est pas ; il ne peut pas l'être deux fois | Cliquer deux fois sur « Favori » le retire |
| RM-20 | Le compteur de l'en-tête est le nombre d'événements favoris | 3 favoris donnent « Mes favoris 3 » |
| RM-21 | Les favoris sont mémorisés sur l'appareil et retrouvés au rechargement ; ils ne sont pas partagés entre appareils | Un favori ajouté sur le téléphone n'apparaît pas sur l'ordinateur |
| RM-22 | Un favori dont l'événement n'existe plus dans la liste est ignoré à l'affichage | Un identifiant retiré de `events.json` n'affiche aucune carte |

#### Propositions des habitants

| ID | Règle | Exemple |
| --- | --- | --- |
| RM-23 | Le titre compte au moins 3 caractères et la description au moins 20, espaces de début et de fin exclus | « Lo » est refusé ; « Un loto pour tous. » (18 caractères) est refusé |
| RM-24 | L'adresse e-mail est facultative ; si elle est remplie, elle doit avoir un format valide | « prenom@exemple.fr » est accepté ; « prenom@ » est refusé |
| RM-25 | L'e-mail de contact est conservé avec la proposition mais n'est jamais affiché | La page de l'événement ne montre aucune adresse e-mail |
| RM-26 | Un événement proposé a pour organisateur « Proposé par un habitant » et pour prix « À préciser auprès de l'organisateur » | — |
| RM-27 | Un événement proposé apparaît immédiatement et est traité comme les autres (page de détail, recherche, filtres, favoris, tri, signalement « Terminé ») | Une proposition datée du 6 février 2027 se classe après les événements de janvier |
| RM-28 | Les propositions sont enregistrées sur l'appareil de la personne qui les fait ; il n'y a pas de serveur ni de modération | Une proposition faite sur un appareil n'est visible que sur cet appareil |
| RM-29 | Après un envoi réussi, la catégorie et la recherche sont réinitialisées pour que le nouvel événement soit visible | Une recherche « jazz » active est effacée après l'ajout |

#### Stockage, navigation et affichage

| ID | Règle | Exemple |
| --- | --- | --- |
| RM-30 | Si le stockage du navigateur est indisponible, l'application fonctionne en mémoire, sans message d'erreur bloquant | En navigation privée, les favoris tiennent jusqu'à la fermeture de la page |
| RM-31 | Un identifiant d'événement inconnu affiche « Événement introuvable », sauf pendant le chargement initial | `#/evenement/nope` affiche « Événement introuvable » |
| RM-32 | Chaque vue a son propre titre de page et sa propre description ; pour un événement, ils reprennent son titre et un résumé de 160 caractères au plus | « Concert de Noël de la chorale Les Voix du Lundi — Dans mon coin » |
| RM-33 | Les dates sont écrites en français ; le jour de la semaine et le mois sont en toutes lettres sur la page de détail | « samedi 12 décembre 2026 » |

### 5.2 Règles de données et de validation

Un événement a ces champs :

| Champ | Type | Remarque |
| --- | --- | --- |
| `id` | texte | Unique |
| `titre` | texte | |
| `categorie` | texte | `concert`, `atelier`, `exposition`, `fete` ou `conference` |
| `date` | texte | Format AAAA-MM-JJ |
| `heure` | texte | Format HH:MM, facultatif |
| `lieu` | texte | |
| `adresse` | texte | |
| `description` | texte | |
| `organisateur` | texte | |
| `prix` | texte | Texte libre : « Gratuit », « 8 € par duo »… |

Deux clés de stockage local : événements proposés et favoris (liste d'identifiants).

### 5.3 Exigences fonctionnelles

| ID | Besoin | Critères d'acceptation | Priorité |
| --- | --- | --- | --- |
| EX-001 | En tant qu'habitant, je veux voir les événements à venir, afin de savoir ce qui se passe près de chez moi | Au démarrage, la liste est chargée depuis un fichier statique `events.json` ; pendant le chargement, un message « Chargement… » s'affiche ; les événements sont triés par date puis heure croissantes ; ceux proposés par les habitants (EX-019) sont fusionnés à la liste | Haute |
| EX-002 | Je veux des cartes lisibles, afin de repérer vite un événement | Chaque carte affiche : date (jour de la semaine, numéro, mois), pastille de catégorie, titre (lien vers le détail), date longue, heure, lieu, prix, bouton « Voir le détail » et bouton « Favori » ; 1 colonne sur mobile, plusieurs colonnes dès que la largeur le permet ; pas de défilement horizontal à 320 px | Haute |
| EX-003 | Je veux reconnaître les catégories, afin de choisir selon mes goûts | 5 catégories : Concert, Atelier, Exposition, Fête de quartier, Conférence ; chacune a une icône et un libellé texte, plus une couleur ; l'information ne repose jamais sur la couleur seule ; les couleurs de pastille respectent le contraste AA | Haute |
| EX-004 | Je veux un message clair si rien ne s'affiche, afin de ne pas croire à un bug | Si le JSON est vide ou ne se charge pas, la page affiche un message bienveillant et un bouton « Proposer un événement » ; en cas d'erreur de chargement s'ajoute un bouton « Réessayer » ; les filtres sont alors masqués ; ce message est distinct de celui d'EX-009 | Haute |
| EX-005 | Je veux filtrer par catégorie, afin de ne voir que ce qui m'intéresse | Boutons « Tous » + 5 catégories ; un seul actif à la fois, signalé par `aria-pressed` ET par un style visible différent ; chaque bouton contient l'icône de sa catégorie | Haute |
| EX-006 | Je veux rechercher par mot, afin de retrouver un événement précis | Un champ de recherche avec un label visible ; filtre sur titre, lieu et description ; insensible à la casse et aux accents ; se combine avec le filtre de catégorie (ET) ; la liste se met à jour à chaque frappe | Haute |
| EX-007 | Je veux tout réinitialiser, afin de repartir de zéro | Un bouton « Réinitialiser » remet la catégorie sur « Tous » et vide la recherche ; le focus revient dans le champ de recherche | Moyenne |
| EX-008 | Je veux connaître le nombre de résultats, afin de savoir si ma recherche est trop large | Un texte visible « N événements trouvés » (singulier « 1 événement trouvé », « Aucun événement trouvé ») placé dans une zone `aria-live="polite"` présente en permanence dans la page, y compris quand elle est vide | Haute |
| EX-009 | Je veux un message quand ma recherche ne donne rien, afin de savoir quoi faire | Si des événements existent mais aucun ne correspond : message dédié « Aucun événement ne correspond » et bouton « Réinitialiser la recherche » ; ce message n'apparaît jamais quand la liste est vide (EX-004) | Haute |
| EX-010 | Je veux la page d'un événement, afin de voir tous ses détails et de la partager | Adresse partageable `#/evenement/ID` qui fonctionne en ouvrant le lien directement ; la page affiche titre (h1), pastille de catégorie, description complète, date longue, heure, lieu, adresse, organisateur, prix, bouton favori et lien « Retour à la liste » ; un champ vide s'affiche « à préciser » (jamais vide) ; si la page est intégrée dans un iframe ou aperçu, le routage par adresse peut être désactivé et remplacé par une navigation interne | Haute |
| EX-011 | Je veux des pages bien référencées, afin de les retrouver et les partager | Chaque vue a un `<title>` et une meta description propres : pour un événement, le titre de l'événement et un résumé (date, heure, lieu, début de description, 160 caractères max) ; accueil, favoris, formulaire et « introuvable » ont aussi les leurs | Haute |
| EX-012 | Je veux un message clair si le lien est faux, afin de ne pas être perdu | Un identifiant inconnu affiche « Événement introuvable » (h1) et un lien vers la liste ; pendant le chargement initial, aucun faux « introuvable » n'est montré (message de chargement à la place) | Moyenne |
| EX-013 | Je veux ajouter ou retirer un favori, afin de garder ce qui m'intéresse | Bouton sur la carte et sur la page de détail ; `aria-pressed` vrai ou faux ; `aria-label` explicite « Ajouter {titre} aux favoris » ; texte visible « Favori » ; état actif visible sans la couleur seule (cœur rempli + fond inversé) ; l'action est annoncée : « {titre} ajouté aux favoris. N favoris. » ou « … retiré des favoris. … » | Haute |
| EX-014 | Je veux voir combien j'ai de favoris, afin de m'y retrouver | Compteur dans le lien « Mes favoris » de l'en-tête, mis à jour en direct ; son équivalent texte (« 3 favoris ») est lu aux lecteurs d'écran, et le changement est annoncé dans une zone `aria-live="polite"` | Haute |
| EX-015 | Je veux retrouver mes favoris en revenant, afin de ne rien perdre | Les favoris sont enregistrés dans `localStorage` et restaurés après rechargement ; si le stockage est indisponible (navigation privée, bloqué), l'application fonctionne quand même, sans erreur visible, en mémoire | Haute |
| EX-016 | Je veux une vue « Mes favoris », afin de retrouver mes événements d'un coup | Route `#/favoris` ; liste des événements favoris sous forme de cartes identiques à EX-002, avec décompte ; si aucun favori : « Vous n'avez pas encore de favori » + explication du bouton + lien « Voir l'agenda » | Moyenne |
| EX-017 | Je veux proposer un événement, afin de le faire connaître | Route `#/proposer` ; champs : titre (obligatoire), type (liste, obligatoire), date (obligatoire), heure (facultatif), lieu (obligatoire), description (obligatoire), e-mail de contact (facultatif) ; chaque champ a un `<label>` visible avec la mention « (obligatoire) » ou « (facultatif) » et un texte d'aide ; le formulaire précise que la proposition est enregistrée sur l'appareil (pas de serveur) | Haute |
| EX-018 | Je veux des erreurs compréhensibles, afin de corriger sans aide | Règles : titre ≥ 3 caractères ; type dans la liste ; date valide, aujourd'hui ou plus tard ; lieu non vide ; description ≥ 20 caractères ; e-mail, s'il est rempli, au format valide. À la soumission invalide : un résumé « Il y a N erreurs à corriger » reçoit le focus (`role="alert"`) et liste des liens vers chaque champ ; chaque champ fautif affiche, juste dessous, un message « Erreur : … » avec icône, `aria-invalid="true"`, `aria-describedby` vers l'aide + l'erreur, et une bordure épaisse en pointillés (pas la couleur seule) ; l'erreur d'un champ disparaît quand on le modifie ; pas de validation native du navigateur (pas de `required`, pas de `type="email"`) | Haute |
| EX-019 | Je veux voir mon événement publié tout de suite, afin d'être sûr qu'il est pris en compte | Un envoi valide : crée l'événement (id unique, organisateur « Proposé par un habitant », prix « À préciser auprès de l'organisateur ») ; l'enregistre dans `localStorage` ; vide le formulaire ; réinitialise filtre et recherche ; ramène à la liste où un message de confirmation (`role="status"`, focus dessus) cite le titre, propose « Voir sa page » et « Fermer ce message » ; l'événement reste après rechargement ; l'e-mail n'est jamais affiché | Haute |
| EX-020 | Je veux que mon événement soit traité comme les autres, afin qu'on le trouve | Un événement proposé a sa page de détail, est filtrable et cherchable, peut être mis en favori | Haute |
| EX-021 | Je veux naviguer facilement, afin de ne pas me perdre | Repères `header`, `nav` (étiquette « Navigation principale »), `main`, `footer` ; liens Agenda, Mes favoris, Proposer un événement ; la page courante a `aria-current="page"` ; le logo ramène à l'accueil ; un seul h1 par vue, puis h2 ; lien d'évitement « Aller au contenu » en premier élément focusable, visible au focus | Haute |
| EX-022 | Je veux un site utilisable par tous, afin de ne laisser personne de côté | WCAG 2.1 AA : contraste texte ≥ 4,5:1 (3:1 pour les grands textes et les icônes) ; focus visible (contour de 3 px) sur tout élément interactif ; parcours complet au clavier ; cibles tactiles ≥ 44 px ; texte de base ≥ 17 px ; aucun élément interactif en `div`/`span` ; icônes décoratives masquées aux lecteurs d'écran ; zoom 200 % sans perte de contenu | Haute |
| EX-023 | Je veux savoir où je suis après un changement de page, afin de ne pas me perdre au clavier ou au lecteur d'écran | À chaque changement de vue, le défilement revient en haut et le focus va sur le h1 ; après l'envoi du formulaire, sur le message de confirmation ; après une erreur, sur le résumé | Moyenne |
| EX-024 | Je veux un site agréable sur téléphone, afin de le consulter partout | Conception mobile first ; adaptation de 320 px à 1440 px ; l'en-tête et les filtres passent à la ligne ; aucun défilement horizontal | Haute |
| EX-026 | Je veux une ambiance de quartier, afin de me sentir chez moi | Ton chaleureux (affiche collée chez le boulanger) : fond papier kraft, cartes avec ombre dure, « adhésif » moutarde ; palette chaude contrastée (brique, moutarde, pétrole, vert) sans violet ni dégradé ; titres en Alfa Slab One, texte en Atkinson Hyperlegible, avec polices de secours ; textes entièrement en français | Moyenne |
| EX-027 | En tant qu'équipe, je veux un site simple à héberger, afin de le mettre en ligne sans serveur | Site statique (HTML, CSS, JS) sans backend ni dépendance obligatoire ; `lang="fr"` ; routage par `#` ; aucune erreur de stockage, de réseau ou de lien ne bloque l'affichage ; aucun appel à un service tiers hors polices | Haute |
| EX-028 | En tant qu'équipe, je veux des données de démonstration, afin de tester | `events.json` contient 12 événements réalistes entre le 5 décembre 2026 et le 17 janvier 2027, dans un quartier fictif (« quartier des Tilleuls ») : 3 concerts, 3 ateliers, 2 expositions, 2 fêtes, 2 conférences ; lieux fictifs, descriptions de 2 à 3 phrases | Moyenne |
| EX-029 | Je veux des dates lisibles, afin de les comprendre d'un coup d'œil | Dates en français (« samedi 12 décembre 2026 ») ; heures au format « 18 h » ou « 18 h 30 » ; heure absente = « Heure à préciser » | Moyenne |

> Une exigence = un identifiant stable. Le code, les commits et le plan d'implémentation y renvoient.

## 6. Exigences non fonctionnelles

| Domaine | Exigence |
| --- | --- |
| Accessibilité | RGAA : labels visibles, tout au clavier avec focus visible, contraste du texte d'au moins 4,5:1, messages de statut annoncés (`role="status"`), un seul `h1` |
| Éco-conception | Aucune dépendance, aucune image ; poids total de la page inférieur à 100 Ko |
| Responsive | Utilisable dès 320 px de large |
| Sécurité | Les textes saisis sont affichés avec `textContent`, jamais `innerHTML` |
| RGPD | Les données restent dans le navigateur ; rien n'est envoyé à un serveur |

## 7. Indicateurs de succès

- L'app est en ligne sur GitHub Pages.
- Score d'accessibilité Lighthouse d'au moins 95.

## 8. Hypothèses

- Une seule personne utilise l'app par navigateur.

## 9. Risques

| Risque | Probabilité | Parade |
| --- | --- | --- |
| Perte des données si la lectrice vide les données de son navigateur | Moyenne | Accepté en V1 (voir §11) ; un export pourra venir en V2 |

## 10. Questions ouvertes

- [ ].

## 11. Journal des décisions

| Date | Décision | Pourquoi | Impacts |
| --- | --- | --- | --- |
| 2026-11-20 | Pas de backend : données dans le `localStorage` | C'est un projet purement frontend | `BACKEND_SCHEMA.md` décrit le stockage local |
| 2026-11-20 | Pas de compte utilisateur | Réduire le périmètre et faciliter la livraison | Aucun écran de connexion |
| 2026-12-11 | Un thème clair unique | Simplifier l'interface, réduire le coût de maintenance et garantir une seule palette validée | Suppression de EX-025, de `dmc-dark` et des variantes sombres |
