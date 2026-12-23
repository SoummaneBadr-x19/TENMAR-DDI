# TENMAR DDI – Gestion des idées, projets et réalisations IT

## Présentation du projet

**TENMAR DDI** est une application web interne développée dans le but d'améliorer la gestion et le suivi des activités informatiques au sein du service IT.

L'application permet de centraliser les idées de projets, gérer les demandeurs, transformer les idées acceptées en projets, organiser les ressources et suivre l'avancement des tâches.

## Objectifs

- Centraliser les idées et demandes de développement informatique.
- Gérer les demandeurs internes.
- Analyser et prioriser les idées proposées.
- Transformer les idées acceptées en projets.
- Planifier et suivre les projets IT.
- Gérer les ressources informatiques.
- Suivre les tâches et leur avancement.
- Comparer les prévisions avec les réalisations.

## Fonctionnalités principales

- **Gestion des demandeurs :** ajout, modification, consultation et désactivation.
- **Gestion des idées :** création, modification, suivi des statuts et priorités.
- **Transformation idée → projet :** création d'un projet à partir d'une idée acceptée.
- **Gestion des projets :** planification et suivi des projets.
- **Gestion des ressources :** gestion des ressources IT.
- **Gestion des tâches :** affectation des ressources, dates et suivi de l'avancement.
- **Dashboard :** visualisation des indicateurs et statistiques.
- **Filtres :** recherche par projet, ressource, statut et demandeur.
- **Export Excel :** extraction des données.

## Cycle de vie

Demandeur → Idée → Décision → Projet → Tâches → Suivi

## Technologies utilisées

| Partie | Technologie |
|---|---|
| Frontend | React |
| Backend | ASP.NET Core Web API (C#) |
| Base de données | SQL Server |
| ORM | Entity Framework Core |
| API | REST API |

## Structure du projet

```text
TENMAR-DDI/
│
├── Front-End/          # Application React
│
├── Back-End/           # API ASP.NET Core
│
├── databse DDI/        # Scripts de base de données SQL
│
└── README.md
```

## Base de données

Les principales tables sont :

- Requesters
- Ideas
- Projects
- Resources
- Tasks

## Objectif final

Mettre en place une solution simple, fonctionnelle et évolutive permettant au service IT de centraliser, organiser et piloter efficacement les idées, projets et réalisations informatiques.
