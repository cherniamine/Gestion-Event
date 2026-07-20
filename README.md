# 📅 Gestion Événements — Suivi & Alertes 

[![Java](https://img.shields.io/badge/Java-17-orange?logo=openjdk)](https://www.java.com)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-6DB33F?logo=springboot)](https://spring.io/projects/spring-boot)
[![Angular](https://img.shields.io/badge/Angular-Frontend-DD0031?logo=angular)](https://angular.io)
[![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql)](https://www.mysql.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> Application de gestion d'événements, de calendrier et d'alertes automatiques par e-mail, développée avec **Spring Boot** (backend REST) et **Angular** (frontend), dans le cadre d'un stage à la société **SMI (Le Monde Informatique)**.

---

## 📋 Sommaire

- [Contexte](#-contexte)
- [Fonctionnalités](#-fonctionnalités)
- [Architecture](#-architecture)
- [Stack technique](#-stack-technique)
- [Sécurité & configuration](#-sécurité--configuration)
- [Installation & Lancement](#-installation--lancement)
- [Structure du projet](#-structure-du-projet)
- [Auteur](#-auteur)

---

## 🎯 Contexte

Ce projet répond à un besoin métier récurrent en environnement bancaire : le **suivi d'échéances** (contrats, titres, événements réglementaires) avec **notification automatique** des utilisateurs concernés, afin d'éviter les oublis et de fiabiliser le suivi opérationnel.

L'application permet de créer, planifier et suivre des événements dans un calendrier interactif, avec un système d'alertes déclenchées automatiquement par e-mail.

## ✨ Fonctionnalités

**Gestion des événements**
- Création, modification, suppression d'événements
- Statut de suivi (`En cours`, etc.) et fréquence (ponctuel / récurrent)
- Option "prorogeable" pour les échéances reportables

**Calendrier**
- Vue jour et vue mensuelle
- Affichage centralisé de tous les événements planifiés

**Alertes automatiques**
- Envoi d'e-mails automatiques à la création d'un événement (SMTP)
- Historique des alertes envoyées
- Paramétrage des règles de déclenchement

**Comptes utilisateurs**
- Inscription / connexion
- Gestion du profil et des paramètres de compte

**Synchronisation**
- Module dédié à la synchronisation externe (statut, paramètres)

---

## 🏗️ Architecture

Application **client-serveur classique**, avec un backend Spring Boot exposant une API REST consommée par un frontend Angular, connecté à une base de données relationnelle et à un service SMTP pour les notifications.
 
```mermaid
flowchart LR
    subgraph Client["🖥️ Client"]
        FE["Frontend Angular<br/><i>gestion-event-angular</i>"]
    end
 
    subgraph Server["⚙️ Backend — Spring Boot"]
        direction TB
        CTRL["Controllers<br/>Evenement · Calendrier · Alerte · Utilisateur"]
        SVC["Services<br/>Logique métier"]
        REPO["Repositories<br/>Spring Data JPA"]
        CTRL --> SVC --> REPO
    end
 
    subgraph Infra["🗄️ Infrastructure"]
        direction TB
        DB[("MySQL / MariaDB")]
        SMTP["Serveur SMTP<br/>(alertes e-mail)"]
    end
 
    FE <-->|"REST / JSON"| CTRL
    REPO <--> DB
    SVC -->|"envoi automatique"| SMTP
 
    classDef client fill:#DD0031,color:#fff,stroke:#a80025,stroke-width:1px
    classDef server fill:#6DB33F,color:#fff,stroke:#4b7d2b,stroke-width:1px
    classDef infra fill:#4479A1,color:#fff,stroke:#2d566b,stroke-width:1px
 
    class FE client
    class CTRL,SVC,REPO server
    class DB,SMTP infra
```
 
Le backend suit une architecture en couches classique : `Controller → Service → Repository → Entity` (Spring Data JPA).
 

## 🛠️ Stack technique

**Backend**
- Java 17 · Spring Boot 3.2 · Spring Web · Spring Data JPA
- Spring Security · Spring Mail (notifications SMTP)
- MySQL / MariaDB · Lombok

**Frontend**
- Angular · TypeScript · HTML/CSS

**Outils**
- Maven · Git/GitHub

---

## 🔐 Sécurité & configuration

> ⚠️ Le fichier `application.properties` contient des informations sensibles (identifiants base de données, identifiants SMTP) et **ne doit jamais être commité avec de vraies valeurs**.

Un fichier d'exemple est fourni : [`application.properties.example`](GESTION%20EVENT/GestionLocataire/src/main/resources/application.properties.example).

Pour lancer le projet en local :

1. Copie `application.properties.example` vers `application.properties`
2. Renseigne tes propres identifiants (base de données locale, compte SMTP dédié — utilise un **mot de passe d'application**, jamais ton mot de passe principal)
3. Vérifie que `application.properties` est bien listé dans `.gitignore`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/gestion_locataire
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=${MAIL_USERNAME}
spring.mail.password=${MAIL_PASSWORD}
```

---

## ⚙️ Installation & Lancement

### Prérequis
- Java 17+
- Node.js 18+ / Angular CLI
- MySQL ou MariaDB

### Backend
```bash
cd "GESTION EVENT/GestionLocataire"
cp src/main/resources/application.properties.example src/main/resources/application.properties
# → renseigner tes identifiants dans application.properties
./mvnw spring-boot:run
# API disponible sur http://localhost:8080
```

### Frontend
```bash
cd "GESTION EVENT/gestion-event-angular"
npm install
ng serve
# Application disponible sur http://localhost:4200
```

---

## 📁 Structure du projet

```
Gestion-Event/
└── GESTION EVENT/
    ├── GestionLocataire/               # Backend Spring Boot
    │   └── src/main/java/com/SMI/GestionLocataire/
    │       ├── controllers/            # EvenementController, CalendrierController,
    │       │                           # AlerteController, UtilisateurController
    │       ├── Services/                # Logique métier
    │       ├── models/                  # Evenement, Calendrier, Alerte, Utilisateur
    │       ├── repositories/            # Spring Data JPA
    │       └── exceptions/              # Gestion des erreurs
    └── gestion-event-angular/          # Frontend Angular
        └── src/app/
            ├── accueil/
            ├── alerte/
            ├── calendrier/
            └── ...
```

---

## 👤 Auteur

**Cherni Mohamed Amine**
Élève-ingénieur en Génie Informatique (Data Science & IA) — Université Centrale Tunisie

- 🔗 [LinkedIn](https://www.linkedin.com/in/cherni-mohamed-amine-40158b2b1/)
- 💻 [GitHub](https://github.com/cherniamine)

---

## 📄 License

Ce projet est distribué sous licence MIT — voir le fichier [LICENSE](LICENSE) pour plus de détails.
