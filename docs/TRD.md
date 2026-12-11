# TRD · Dans mon coin

> Technical Requirements Document : le *comment*. **Source de vérité pour les choix techniques.**
> Une nouvelle décision technique = un nouvel ADR au §5, jamais une modification silencieuse.

## 1. Stack

| Couche | Choix | Version |
| --- | --- | --- |
| Front | HTML, CSS et JS natifs | — |
| Back | aucun, on stock les données dans localStorage | — |
| Hébergement | GitHub Pages | — |

## 2. Commandes

| Usage | Commande |
| --- | --- |
| Lancer en local | `npm run dev` |
| Tests | `npm test` |
| Lint | `npm run lint` |

## 3. Architecture

```text
Dans mon coin/
├── index.html
├── styles/       tokens et styles globaux
├── components/   un composant = un fichier CSS (et JS si besoin)
├── scripts/      comportements des pages
└── docs/         ce dossier
```

- tous les fichiers de Dans mon coin s'exécute côté client
- Un composant d'affichage ne lit ni n'écrit le stockage directement : les accès sont centralisés dans `scripts/app.js`.
- Les données externes sont insérées avec `textContent` ou des noeuds DOM, jamais avec `innerHTML`.
- Les fonctions pures de tri, filtrage, validation et formatage vivent dans `scripts/core.mjs`.

## 4. Conventions

- Nommage : fichiers en kebab-case, classes CSS en BEM
- Commits : `type(EX-xxx): description`, par exemple `feat(EX-001): formulaire de contact`.
- Langue du code et des commentaires : français

## 5. Décisions techniques (ADR)

### ADR-001 · Aucun framework JavaScript

- **Contexte** : Le site doit rester statique, léger et hébergeable sur GitHub Pages sans serveur.
- **Décision** : Utiliser HTML, CSS et JavaScript natifs, avec des modules ES.
- **Alternatives écartées** : React et autres frameworks, qui imposeraient une étape de build et une dépendance.
- **Conséquences** : Le projet reste sans dépendance, mais la gestion des vues et du DOM est réalisée directement.

### ADR-002 · Routage par fragment d'adresse

- **Contexte** : GitHub Pages doit servir une seule page sans configuration serveur.
- **Décision** : Utiliser les routes `#/`, `#/favoris`, `#/proposer` et `#/evenement/ID`.
- **Alternatives écartées** : Un routeur côté serveur ou l'API History, incompatibles avec une page statique sans réécriture d'URL.
- **Conséquences** : Les liens restent partageables et fonctionnent sans backend ; les liens sont interceptés dans les aperçus intégrés.

### ADR-003 · Stockage local avec repli mémoire

- **Contexte** : Les propositions et favoris doivent persister sur l'appareil sans serveur.
- **Décision** : Utiliser les clés `dmc-mine` et `dmc-favs` décrites dans `BACKEND_SCHEMA.md`, avec un repli mémoire si `localStorage` échoue.
- **Alternatives écartées** : Cookies, `sessionStorage`, IndexedDB et backend.
- **Conséquences** : Les données restent locales et privées, mais ne sont pas synchronisées entre appareils.

### ADR-004 · Rendu DOM sûr

- **Contexte** : Les contenus issus du stockage sont non fiables et peuvent contenir du HTML.
- **Décision** : Construire les vues avec `createElement`, `textContent` et les noeuds DOM.
- **Alternatives écartées** : `innerHTML` avec échappement manuel ou une bibliothèque de templating.
- **Conséquences** : Le code est plus verbeux, mais les données externes ne peuvent pas devenir du HTML actif.

## 6. Sécurité

- Les secrets vivent dans des variables d'environnement, jamais dans le code ni dans le dépôt.
- Toute entrée est validée côté client.
- Aucun `innerHTML` avec des données externes.
- Une CSP restrictive autorise uniquement les ressources locales et interdit les formulaires, les objets et les scripts inline.

## 7. Tests

- Tests unitaires avec le runner natif Node.js (`node:test`) : tri, dates passées, recherche accentuée et validation du formulaire.
- Vérification syntaxique avec `node --check`.
- Vérification manuelle dans un navigateur : routes, filtres, favoris, proposition, stockage, clavier, responsive 320 px et audit RGAA.

## 8. Déploiement

- On déploie sur GitHub Pages après validation humaine. Aucun build n'est nécessaire : `index.html`, `styles/`, `scripts/` et `events.json` sont publiés tels quels.
