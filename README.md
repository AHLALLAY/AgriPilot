# 🌾 CropPilot – Extension intelligente

**Projet académique** · Assigné par : Zakaria Ziane · Créé le 09/03/2026

---

## 1. 📋 Vue d’ensemble du projet

L’application sera nommée **CropPilot**. Il s’agit d’une extension intelligente destinée à une application mobile agricole existante. Développée dans un cadre académique avec **React Native**, elle vise à enrichir l’application avec des fonctionnalités d’**aide à la décision** fondées sur l’intelligence artificielle : informations agronomiques, anticipation des récoltes et détection rapide des problèmes pouvant affecter les cultures.

L’objectif est de fournir à l’agriculteur un outil mobile unique (Android et iOS) qui l’accompagne au quotidien dans la gestion de ses parcelles, tout en mettant en œuvre des compétences en développement cross-platform, architecture logicielle et intégration de services (LLM, analyse d’images, stockage).

---

## 2. 🎯 Contexte et objectifs

### 🌍 Contexte métier

Le secteur agricole doit faire face à la gestion des cultures, à la surveillance des plantations et à l’anticipation des récoltes. La digitalisation améliore déjà la gestion des parcelles et le suivi des récoltes, mais les agriculteurs manquent encore d’outils d’aide à la décision pour optimiser leurs cultures.

Les avancées en **intelligence artificielle** — modèles de langage (**LLM**) et analyse d’images — permettent d’intégrer des fonctionnalités intelligentes directement dans les applications mobiles agricoles.

### 🎯 Objectifs du projet

- 📊 Enrichir l’application existante avec des fonctionnalités d’**analyse** et de **prévision**.
- 🌱 Fournir des **informations agronomiques** pertinentes et des recommandations ciblées.
- 📅 **Anticiper les périodes de récolte** pour mieux planifier les interventions.
- 🔍 **Identifier rapidement** les problèmes susceptibles d’affecter les cultures (maladies, parasites, carences, anomalies).

---

## 3. ⚙️ Fonctionnalités

### 3.1 🌱 Suivi intelligent des cultures

L’agriculteur sélectionne le **type de culture ou de grain** planté dans une parcelle. Un système basé sur un **modèle de langage (LLM)** génère automatiquement des recommandations et des informations agronomiques, notamment :

| Type d’information                     | Description                                |
| -------------------------------------- | ------------------------------------------ |
| 📅 **Date estimée de récolte**         | Aide à la planification des interventions  |
| 🌡️ **Conditions optimales de culture** | Paramètres recommandés pour la parcelle    |
| 🧪 **pH du sol**                       | Niveau de pH recommandé                    |
| 💧 **Irrigation**                      | Besoins en eau selon la culture            |
| ☀️ **Climat**                          | Conditions climatiques favorables          |
| ✅ **Bonnes pratiques**                | Pratiques agricoles associées à la culture |

L’ensemble constitue une forme de **forecasting agricole** pour mieux planifier les interventions.

### 3.2 📸 Analyse d’images des cultures

L’utilisateur peut **prendre des photos** depuis l’application. Les images sont analysées par un système d’**intelligence artificielle** qui permet de :

- 🦠 Détecter des **maladies** sur les plantes
- 🐛 Identifier des **parasites** ou insectes nuisibles
- ⚠️ Repérer des **anomalies** sur les feuilles ou les tiges
- 💊 Identifier des **carences** possibles des cultures

Pour chaque analyse, l’application fournit :

- 📝 Une **description** du problème détecté
- 💡 Des **solutions ou recommandations**
- 🚜 Des **actions agricoles** recommandées
- 🛡️ Des **mesures préventives** lorsque pertinent

### 3.3 📊 Historique de suivi des cultures

Toutes les analyses sont **enregistrées** dans un historique de suivi. L’agriculteur peut consulter :

- 🖼️ Les **images** prises
- 🔍 Les **problèmes** détectés
- 💡 Les **recommandations** fournies
- 📈 L’**évolution** de l’état des cultures dans le temps

Cet historique renforce la **traçabilité** et le **suivi sanitaire** des cultures et des parcelles.

---

## 4. 🛠️ Technologies demandées

Les technologies suivantes sont attendues pour la réalisation du projet CropPilot :

| Domaine                          | Technologie             | Rôle                                                                             |
| -------------------------------- | ----------------------- | -------------------------------------------------------------------------------- |
| 📱 **Application mobile**        | React Native            | Développement cross-platform (Android et iOS) avec une seule base de code        |
| 🤖 **Intelligence artificielle** | Modèle de langage (LLM) | Génération des recommandations agronomiques et du suivi intelligent des cultures |
| 🖼️ **Analyse d’images**          | Modèle d’IA (vision)    | Détection des maladies, parasites, anomalies et carences à partir des photos     |
| ☁️ **Backend / Services**        | Firebase                | Authentification, base de données, hébergement (architecture à documenter)       |
| 🗄️ **Stockage d’images**         | MinIO                   | Communication et stockage des images                                             |
| 📊 **Gestion de projet**         | Jira                    | Planification et suivi des tâches                                                |
| 📂 **Dépôt de code**             | GitHub                  | Versionnement et partage du code source                                          |

---

## 5. 📌 Cadre du projet

### 💼 Situation professionnelle

Création d’une **application mobile multiplateforme** avec **React Native**, permettant un seul code source pour **Android** et **iOS**, avec intégration de services cloud (Firebase, MinIO) et de modèles IA (LLM, analyse d’images).

### 👥 Modalités pédagogiques

- 👫 **Travail en binôme**
- 📅 **Date limite de rendu :** 13 mars 2026

### 🏆 Compétences visées

**📋 Organisation et pilotage du travail**

- **C01.** Planifier le travail à effectuer individuellement ![Niveau 3](https://img.shields.io/badge/Niveau-3-green)
- **C02.** Contribuer au pilotage du travail individuel et collectif ![Niveau 3](https://img.shields.io/badge/Niveau-3-green)
- **C10.** Contribuer à la gestion d’un projet ![Niveau 2](https://img.shields.io/badge/Niveau-2-blue)

**🔍 Recherche et résolution de problèmes**

- **C03.** Rechercher de façon méthodique des solutions au problème rencontré ![Niveau 3](https://img.shields.io/badge/Niveau-3-green)

**💬 Communication et partage**

- **C04.** Partager la solution adoptée (documentation, partage de connaissances) ![Niveau 3](https://img.shields.io/badge/Niveau-3-green)
- **C05.** Présenter un travail réalisé (synthèse, démarche, résultats) ![Niveau 3](https://img.shields.io/badge/Niveau-3-green)
- **C06.** Interagir dans un contexte professionnel de façon respectueuse et constructive ![Niveau 3](https://img.shields.io/badge/Niveau-3-green)

**🎨 Conception et analyse**

- **C11.** Analyser les besoins et maquetter une application ![Niveau 2](https://img.shields.io/badge/Niveau-2-blue)
- **C12.** Définir l’architecture logicielle d’une application ![Niveau 2](https://img.shields.io/badge/Niveau-2-blue)

**💻 Développement**

- **C07.** Installer et configurer son environnement de travail en fonction du projet ![Niveau 2](https://img.shields.io/badge/Niveau-2-blue)
- **C08.** Développer des interfaces utilisateur ![Niveau 2](https://img.shields.io/badge/Niveau-2-blue)
- **C09.** Développer des composants métier ![Niveau 2](https://img.shields.io/badge/Niveau-2-blue)
- **C13.** Concevoir et mettre en place une base de données ![Niveau 2](https://img.shields.io/badge/Niveau-2-blue)
- **C14.** Développer des composants d’accès aux données ![Niveau 2](https://img.shields.io/badge/Niveau-2-blue)

**✅ Qualité et déploiement**

- **C15.** Préparer et exécuter les plans de tests ![Niveau 2](https://img.shields.io/badge/Niveau-2-blue)
- **C16.** Préparer et documenter le déploiement d’une application ![Niveau 2](https://img.shields.io/badge/Niveau-2-blue)

---

## 6. 📝 Évaluation et livrables

### ⏱️ Modalités d’évaluation (25 min)

| Durée  | Activité                                                               |
| ------ | ---------------------------------------------------------------------- |
| 5 min  | 📱 Démontrer le contenu et les fonctionnalités de l’application mobile |
| 5 min  | 💻 Présenter le code source et expliquer son fonctionnement            |
| 10 min | 🎭 Mise en situation                                                   |
| 5 min  | 🔎 Code review                                                         |

### 📦 Livrables attendus

- 🔗 **Dépôt GitHub** de l’application (lien fourni)
- 📄 **Code** clair, modulaire et commenté
- 🏗️ **Description de l’architecture** de l’application
- 📖 **Guide d’installation et de configuration**
- 📋 **Liste des dépendances** externes et leur rôle
- 📱 **Démonstration** de l’application sur émulateur ou appareil physique
- 📊 **Planification Jira** (lien ou export)
- 🔥 **Projet Firebase** : lien avec accès et schéma de l’architecture adoptée
- 🗄️ **MinIO** : communication et stockage des images (architecture / configuration)

---

## 7. ✅ Critères de qualité du code

- 📁 Structure et **organisation** du projet
- 🏷️ **Nommage** cohérent des dossiers, fichiers, fonctions et variables
- 👁️ **Lisibilité** et clarté du code
- 🔄 Respect des principes **DRY** (Don’t Repeat Yourself) et **SRP** (Single Responsibility Principle)
- ✔️ **Validation** des entrées utilisateur
- ⚠️ **Gestion des erreurs** (Error Handling) robuste