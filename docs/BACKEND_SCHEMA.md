# BACKEND_SCHEMA · Pile à lire

> **Aucun backend en V1** (PRD §11). Les données vivent dans le `localStorage` du navigateur. N'ajoute ni serveur, ni base de données, ni API.

## 1. Stockage local

- **Clé** : `dans-mon-coin:v1`
- **Valeur** : un tableau JSON des évènements.

| Champ | Type | Obligatoire | Description |
| --- | --- | --- | --- |
| id | texte | Oui | Identifiant unique et stable, en minuscules séparées par des tirets (ex. `jazz-manouche-cave-des-lilas`) ; sert dans l'adresse `#/evenement/ID` (RM-02) ; pour une proposition d'habitant, préfixe `u-` |
| titre | texte | Oui | 3 caractères minimum (RM-23) |
| categorie | texte | Oui | `concert`, `atelier`, `exposition`, `fete` ou `conference` (RM-01) |
| date | texte | Oui | Jour de l'événement au format `AAAA-MM-JJ` ; sert à déterminer si l'événement est passé (RM-06) |
| heure | texte | Non | Heure de début au format `HH:MM` ; absente, la page affiche « Heure à préciser » (RM-05) |
| lieu | texte | Oui | Nom du lieu (ex. « La Cave des Lilas ») |
| adresse | texte | Non | Adresse postale ; absente, la page affiche « Adresse à préciser » |
| description | texte | Oui | 20 caractères minimum (RM-23) |
| organisateur | texte | Non | Nom de l'organisateur ; absent, la page affiche « Non précisé » ; « Proposé par un habitant » pour une proposition (RM-26) |
| gratuit | booléen | Oui | `true` si l'entrée est gratuite, `false` sinon |
| prix | texte | Non | Texte libre (« 8 € », « 8 € par duo ») ; obligatoire si `gratuit` vaut `false` ; absent et `gratuit` à `true`, la page affiche « Gratuit » |


Exemple :

```json
[
  {
    "id": "jazz-manouche-cave-des-lilas",
    "titre": "Soirée jazz manouche",
    "categorie": "concert",
    "date": "2026-12-05",
    "heure": "20:30",
    "lieu": "La Cave des Lilas",
    "adresse": "12 rue des Lilas",
    "description": "Le trio Swing Pavé reprend les standards de Django Reinhardt dans l'ambiance intimiste de la cave voûtée. Une soirée chaleureuse pour bien commencer l'hiver, avec une assiette de fromages et de charcuteries en vente sur place.",
    "organisateur": "Association Les Nuits de la Cave",
    "gratuit": false,
    "prix": "8 €"
  }
]
```

## 2. Règles d'accès au stockage

- Toute lecture et toute écriture du `localStorage` passent par un `try/catch` : s'il est indisponible (navigation privée, stockage bloqué, quota dépassé), l'app continue en mémoire, sans message d'erreur bloquant (EX-015, RM-30).
- Toutes les clés commencent par `dmc-` et contiennent du JSON :

| Clé | Contenu | Format |
| --- | --- | --- |
| `dmc-mine` | Événements proposés par l'habitant | Liste d'événements au format de la section 1, avec le champ `email` |
| `dmc-favs` | Favoris | Liste d'identifiants d'événements (textes) |
- Une valeur illisible est ignorée : si le JSON est invalide ou n'a pas la forme attendue (une liste pour `dmc-mine` et `dmc-favs`), l'app repart d'une valeur vide (aucune proposition, aucun favori), sans planter.
- Dans `dmc-mine`, une entrée invalide (champ obligatoire manquant, catégorie inconnue, date mal formée) est ignorée seule : les autres entrées restent affichées.
- Le contenu lu dans le stockage est une donnée non fiable : il est toujours affiché comme du texte, jamais interprété comme du HTML.
- L'écriture se fait à chaque changement (ajout d'une proposition, ajout ou retrait d'un favori), jamais en différé.
- Si l'écriture d'une proposition échoue, la proposition reste visible tant que la page est ouverte et un message discret prévient qu'elle ne sera pas conservée au rechargement (nouveau).
- L'app n'utilise ni cookie, ni `sessionStorage`, ni IndexedDB.

## 3. Données personnelles (RGPD)

| Donnée | Pourquoi on la garde | Durée de conservation |
| --- | --- | --- |
| Titre, lieu, description d'une proposition | Afficher l'événement dans l'agenda de cet appareil | Jusqu'à ce que l'utilisateur vide les données du navigateur pour ce site (aucune suppression dans l'app aujourd'hui) |
| Adresse e-mail de contact (facultative) | Aucun usage aujourd'hui : elle est conservée avec la proposition, jamais affichée ni envoyée (RM-25) | Idem |
| Favoris (identifiants d'événements) | Retrouver les événements mis de côté | Jusqu'à ce que l'utilisateur les retire ou vide les données du navigateur |

Aucune donnée saisie ne quitte le navigateur : pas de serveur, pas de cookie, pas de traceur, pas d'envoi du formulaire. Les propositions et les favoris ne sont pas partagés entre appareils.
