# espace-referentiel

> **Espace Grist clé en main.** Un document Grist prêt à l'emploi pour **recenser des éléments et leurs responsables** — démarches en ligne, applications, formulaires, textes de référence — et savoir quand les réviser, au Système de design de l'État (DSFR).

Un **espace** est un document Grist complet — tables, formules, pages, widgets et réglages — à importer en une fois. Il assemble des widgets de la famille `grist-…` autour d'une manière de travailler. Chaque widget reste utilisable seul.

## À quoi ça sert

- **Déclarer** : un agent qui crée ou modifie une démarche, une application ou un texte le déclare par un formulaire au DSFR. La déclaration arrive dans le référentiel à l'état *Déclarée*.
- **Valider** : un gestionnaire vérifie la fiche, désigne son responsable et la passe à l'état *Validée*. Elle apparaît alors dans le catalogue ; rien n'est ressaisi.
- **Consulter** le référentiel dans un catalogue au DSFR, par type, structure ou révision dépassée, dans Grist ou en page publique.
- **Réviser à temps** : chaque élément a une périodicité de révision ; la prochaine date est calculée et les révisions dépassées sont signalées.
- **Savoir qui fait quoi** : chaque fiche de l'annuaire indique de combien d'éléments la personne est responsable, chaque structure combien d'éléments elle porte.

## Ce que contient l'espace

| Page | Outil | Contenu |
| --- | --- | --- |
| **Référentiel** | [grist-catalogue](https://github.com/lab17bis/grist-catalogue) | Les éléments validés, par type, avec responsable, structure et prochaine révision. Page *Éditeur du référentiel* pour la présentation. Table `Fiches`. |
| **Toutes les fiches** | tables Grist, [grist-questionnaire](https://github.com/lab17bis/grist-questionnaire) | Toutes les fiches, dont les déclarations à valider, et la fiche détaillée. Page *Formulaire de déclaration* pour concevoir et publier le formulaire. |
| **État du référentiel** | [grist-graphique](https://github.com/lab17bis/grist-graphique) | Éléments validés, à valider, révisions dépassées, répartition par structure, prochaines révisions. Page *Éditeur des indicateurs*. |
| **Responsables** | [grist-annuaire](https://github.com/lab17bis/grist-annuaire) | Personnes et structures. Tables `Personnes` et `Structures`. |

## L'installer en 2 minutes

1. **Télécharger** le fichier de l'espace :
   - [`espace-referentiel.grist`](https://github.com/lab17bis/espace-referentiel/raw/main/espace-referentiel.grist) : l'espace vide, prêt à l'usage ;
   - [`espace-referentiel-exemple.grist`](https://github.com/lab17bis/espace-referentiel/raw/main/espace-referentiel-exemple.grist) : le même, rempli de données fictives, pour essayer.
2. **L'importer dans Grist** : depuis l'accueil de votre espace Grist, *Ajouter › Importer un document*, puis choisissez le fichier.
3. **L'ouvrir** : les pages et les widgets sont déjà en place. Si Grist le demande, confirmez l'accès complet des widgets au document.
4. **Inviter l'équipe** (*Partager*), en éditeur pour celles et ceux qui saisissent.

Vous êtes propriétaire du document importé. Rien n'est installé ailleurs : les widgets sont des pages web publiques, qui lisent et écrivent dans votre document avec les droits de la personne connectée.

Les widgets sont chargés depuis leur **adresse stable** (`…/v1/`) : une évolution d'un widget ne modifie pas votre espace sans que vous l'ayez décidé.

## Le régler

- **Types d'éléments** et **statuts** : colonnes de choix *Type* et *Statut* de la table `Fiches`. Gardez *Validée* : c'est lui qui publie une fiche et déclenche le suivi des révisions.
- **Périodicité** : 12 mois par défaut pour une nouvelle déclaration, modifiable fiche par fiche.
- **Formulaire de déclaration** : page *Formulaire de déclaration*, remplacez « Nom du service » dans l'en-tête, puis onglet *Publication*. La structure responsable se choisit dans l'annuaire du document.
- **Référentiel** et **indicateurs** : pages *Éditeur du référentiel* et *Éditeur des indicateurs*.

## Relié d'emblée

- **Une seule table** : la déclaration, la validation et la publication sont trois états de la même fiche, sans copie.
- Responsable et structure sont des **références à l'annuaire** : renommer une personne ou une structure la renomme partout.
- La fiche du déclarant est retrouvée par son adresse (`Fiches.Declarant_fiche`) ; l'onglet *Importer* de l'annuaire propose d'ajouter les personnes connues ailleurs dans le document.

## Statistiques de visite

Chaque widget a un onglet *Statistiques* : les visites des pages du document (pages publiques et vues dans Grist) par jour, par heure et par page. Une mise en route d'un clic par document, puis un lien à coller ; rien qui identifie une personne. Le détail est dans le README de chaque widget.

## Données et droits d'accès

Le référentiel ne contient pas de donnée sensible, mais l'annuaire et les déclarants (nom, adresse) sont des données personnelles : pour une page publique du référentiel, publiez seulement la table `Fiches`, sans les colonnes du déclarant, en suivant l'onglet *Publication* du catalogue. Par défaut, toute personne invitée dans le document peut modifier les fiches ; réservez la validation aux gestionnaires avec les *Permissions avancées* si besoin.

Les fichiers de ce dépôt ne contiennent aucune donnée réelle. L'exemple est entièrement fictif.

## Le reconstruire

Le dossier [`outils/`](outils) contient de quoi reconstruire l'espace dans un document Grist neuf, par exemple pour l'adapter : `construire.js` (le constructeur commun) et `espace-referentiel.js` (la description de l'espace : tables, formules, pages, widgets, réglages et données fictives). Les deux s'exécutent dans la console du navigateur, sur une page Grist où vous êtes connecté. `ajouter_liens.py` pose les colonnes de lien vers l'annuaire dans un fichier `.grist`. La plupart des personnes n'en ont pas besoin : importer le fichier `.grist` suffit.

## Widgets utilisés

- [grist-catalogue](https://github.com/lab17bis/grist-catalogue) : catalogue de fiches au DSFR, avec recherche et filtres.
- [grist-questionnaire](https://github.com/lab17bis/grist-questionnaire) : questionnaires au DSFR avec logique conditionnelle, notes sur une échelle, classement, tableau de choix, médias et options de réponse.
- [grist-graphique](https://github.com/lab17bis/grist-graphique) : tableaux de bord et indicateurs à seuils au DSFR.
- [grist-annuaire](https://github.com/lab17bis/grist-annuaire) : annuaire des personnes et des structures d'un document : recherche, fiches, doublons, import, protection des données.

## Autres espaces

- [espace-pilotage](https://github.com/lab17bis/espace-pilotage) : regarder et décider : un écran d'équipe qui rassemble indicateurs, réunions, projets, priorités et parties prenantes.
- [espace-collaboratif](https://github.com/lab17bis/espace-collaboratif) : faire ensemble : réunions, projets partagés, décisions collectives et ressources communes d'une équipe.
- [espace-accompagnement](https://github.com/lab17bis/espace-accompagnement) : suivre les personnes qui sollicitent un service : offre de service, sollicitations, contacts et satisfaction.
- [espace-sondage](https://github.com/lab17bis/espace-sondage) : concevoir un questionnaire, savoir qui a répondu et lire les résultats en indicateurs.
- [espace-communaute](https://github.com/lab17bis/espace-communaute) : animer une communauté de pratique ou un réseau : membres, groupes, rencontres, présences, ressources partagées, retours, carte et liens entre acteurs.
- [espace-contributions](https://github.com/lab17bis/espace-contributions) : faire participer : boîte à idées, valorisation des réalisations des équipes, votes et suites données.
- [espace-evenement](https://github.com/lab17bis/espace-evenement) : organiser un événement : programme, inscriptions avec places et liste d'attente, émargement, ressources, satisfaction et bilan.
- [espace-referentiel](https://github.com/lab17bis/espace-referentiel) : recenser des démarches, applications ou textes de référence, leurs responsables et leurs dates de révision.

## Écosystème

- **[Grist](https://grist.numerique.gouv.fr)** : tableur-base de données libre ([gristlabs/grist-core](https://github.com/gristlabs/grist-core)), proposé aux agents publics par la [DINUM](https://www.numerique.gouv.fr/) dans [La Suite numérique](https://lasuite.numerique.gouv.fr/). L'espace s'importe dans toute instance de Grist.
- **[Système de design de l'État (DSFR)](https://www.systeme-de-design.gouv.fr/)** ([GouvernementFR/dsfr](https://github.com/GouvernementFR/dsfr)). Son usage est réservé aux sites des services de l'État.

## Mots-clés

Grist, espace Grist, modèle Grist, document clé en main, référentiel, inventaire, recensement, démarches en ligne, dématérialisation, applications, textes de référence, circulaires, révision, responsable, déclaration, annuaire, DSFR, Système de design de l'État, La Suite numérique, service public, logiciel libre.

## Licence

Fichiers de l'espace et documentation sous licence Creative Commons [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr) : réutilisation et adaptation autorisées, en citant la source et en partageant sous la même licence. Le code des widgets est sous licence MIT, dans leurs dépôts.

Conçu par le Lab 17 bis, laboratoire d'innovation publique de l'académie de Reims. Contact : <lab17bis@ac-reims.fr>
