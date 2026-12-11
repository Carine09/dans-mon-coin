# IMPLEMENTATION_PLAN · Pile à lire

> Phases, lots, gates et Definition of Done. L'agent travaille un lot à la fois, et un lot n'est fini que lorsque sa Definition of Done est remplie.

## 1. Phases

| Phase | Objectif | Gate pour passer à la suite |
| --- | --- | --- |
| 0 · Fondations | Projet initialisé, docs remplies, tokens en place | Le site se lance ; PRD et TRD relus |
| 1 · MVP | Les exigences « Haute » du PRD | Toutes passent leurs critères d'acceptation |
| 2 · Finitions | Audit RGAA, éco-conception, performance | Aucune non-conformité bloquante |
| 3 · Mise en ligne | Déploiement | Validation humaine avant publication |

## 2. Lots

Application : agenda culturel et associatif du quartier.
Contraintes : une seule page, données stockées dans le navigateur (`localStorage`), pas de serveur.

| Lot | Phase | Contenu | Exigences | Statut |
| --- | --- | --- | --- | --- |
| L0.1 | 0 | Initialiser le projet, les tokens et les données de démonstration | EX-027, EX-028 | À valider |
| L1.1 | 1 | Agenda, filtres, recherche, cartes et événements passés | EX-001 à EX-009, EX-029 | À valider |
| L1.2 | 1 | Détail, favoris et navigation | EX-010 à EX-016, EX-021 | À valider |
| L1.3 | 1 | Proposition accessible et stockage local | EX-017 à EX-020 | À valider |
| L2.1 | 2 | Responsive, sécurité, éco-conception et audit RGAA | EX-022 à EX-024, EX-026, EX-027 | À valider |

> Un lot doit tenir en une session de travail. Trop gros ? Découpez-le.




## 3. Definition of Done

Un lot est terminé quand :

- [ ] Tous les critères d'acceptation des exigences liées sont remplis
- [ ] Les tests passent
- [ ] Le skill d'audit RGAA ne signale aucune non-conformité bloquante
- [ ] Aucune valeur en dur : uniquement des tokens
- [ ] Aucune dépendance ajoutée sans justification
- [ ] Les docs sont à jour (APP_FLOW, ADR si nouvelle décision)
- [ ] Le commit cite l'identifiant de l'exigence
- [ ] Une relecture humaine a validé le code
