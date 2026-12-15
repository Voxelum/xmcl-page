---
date: 2026-10-04
title: "XMCL v0.71.0 : Visionneuse de progrès et quêtes FTB, refonte du gestionnaire de tâches, connexion P2P Glassmorphism et import de modpacks par URL"
description: "XMCL v0.71.0 est arrivé ! Découvrez nos analyses détaillées des commits : visionneuse intégrée des progrès et de l'arbre des succès, explorateur FTB Quests, gestionnaire de tâches repensé avec animations et icônes, dialogue de connexion P2P moderne en glassmorphism, import direct de modpacks par URL, synchronisation automatique de la langue du jeu et correctifs essentiels de résilience système."
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
---

<PostDetail>

Nous sommes ravis d'annoncer la sortie de **[XMCL v0.71.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.71.0)** ! Cette version majeure apporte une visualisation approfondie de la progression en jeu, une refonte complète de flux d'interface essentiels, l'importation transparente de modpacks depuis n'importe quelle URL web, la synchronisation automatique de la langue et un renforcement global de la stabilité sur Windows, macOS et Linux.

:::tip MISE À JOUR DISPONIBLE
**XMCL v0.71.0** est prêt pour Windows, macOS et Linux. Mettez à jour directement via le système de mise à jour intégré du lanceur, téléchargez les installateurs autonomes depuis **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.71.0)** ou mettez à jour via **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 🌟 1. Aperçu des nouveautés marquantes

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       XMCL v0.71.0 Highlights Overview                      │
│                                                                             │
│  📜 Save Progress: Advancements & FTB Quests ──► Interactive Quest Canvases │
│  ⚡ Overhauled Task Manager                 ──► Item Icons, Animations & i18n│
│  🌐 Glassmorphism P2P Login Dialog          ──► Modern Provider Identity    │
│  📦 Direct Modpack Import via URL           ──► Any HTTP/HTTPS .zip/.mrpack │
│  🔄 Launcher & Game Language Sync           ──► Automatic options.txt Sync  │
│  🛡️ Core System & Network Resilience        ──► Java, macOS, Network & DeskGap│
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 📜 2. Visualiseur de progression des sauvegardes : Arbre des progrès et FTB Quests ([`5c9bfcbb`](https://github.com/Voxelum/x-minecraft-launcher/commit/5c9bfcbb689bf2d151e59e82a43bf097008a4670))

L'une des fonctionnalités les plus demandées par les joueurs et les créateurs de modpacks est la possibilité de consulter la progression en jeu directement dans le lanceur, sans avoir à lancer Minecraft et attendre de longs écrans de chargement de modpacks.

### 🏆 Visionneuse d'arbre des progrès Vanilla et Moddé

XMCL analyse désormais les fichiers de progrès des sauvegardes de mondes (`advancements/*.json`) et les met en correspondance avec les hiérarchies de progrès enregistrées de l'instance.

<img width="1112" height="947" alt="Minecraft Advancements Tree Viewer in XMCL" src="https://github.com/user-attachments/assets/9ca75f15-6a75-4f97-8273-b7c4f431a0d5" />

* **Visualisation graphique complète** : Naviguez dans des arbres reliés illustrant les relations parent-enfant à travers tous les onglets de progrès.
* **Statut d'accomplissement** : Un style visuel distinct différencie clairement les succès débloqués des objectifs encore verrouillés.
* **Info-bulles détaillées** : Survolez n'importe quel nœud de progrès pour consulter sa description, son type de cadre (Tâche, Objectif ou Défi) et les critères individuels.

---

### 🗺️ Explorateur interactif de livre FTB Quests

Pour les modpacks utilisant le célèbre système **FTB Quests**, XMCL intègre désormais une visionneuse native de livre de quêtes. Le lanceur analyse les configurations de chapitres (`config/ftbquests/quests/`) et les états d'accomplissement par monde :

<img width="1024" height="915" alt="FTB Quests Chapter View in XMCL" src="https://github.com/user-attachments/assets/315e252e-9248-4a58-97c8-0f660804bf93" />

<img width="1851" height="1080" alt="Full Screen FTB Quests Book in XMCL" src="https://github.com/user-attachments/assets/b061e4a0-f83c-4316-9104-38299a85a3de" />

* **Chapitres et graphes de dépendances** : Basculez entre les chapitres de quêtes, suivez les flèches de dépendances ramifiées et planifiez votre progression dans le modpack.
* **Tâches et récompenses** : Consultez les objets, fluides, éliminations ou critères personnalisés requis ainsi que les récompenses octroyées à la fin de chaque quête.
* **Avancement global du monde** : Les cartes de sauvegardes du lanceur calculent et affichent désormais le pourcentage global de complétion de votre monde.

---

## ⚡ 3. Refonte complète du gestionnaire de tâches ([`938d90df`](https://github.com/Voxelum/x-minecraft-launcher/commit/938d90df04edfe7ca7c9ab7e3cf3d3c6d2061957))

Le gestionnaire de tâches en arrière-plan a bénéficié d'une transformation complète de son interface, rendant les téléchargements et opérations courants plus informatifs et fluides.

<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 12px 0;">
  <source src="https://github.com/user-attachments/assets/f9658430-e31e-48bc-8f85-ab6c2dcadab0" type="video/mp4">
  Your browser does not support the video tag.
</video>

<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 12px 0;">
  <source src="https://github.com/user-attachments/assets/d16976bf-342f-4fa1-8b2b-b85a0c102095" type="video/mp4">
  Your browser does not support the video tag.
</video>

<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 12px 0;">
  <source src="https://github.com/user-attachments/assets/1d2aefe5-ff45-4e92-a74f-258287d6cc9f" type="video/mp4">
  Your browser does not support the video tag.
</video>

* **Icônes d'éléments pour chaque tâche** : Les indicateurs génériques sont remplacés par de riches icônes contextuelles représentant les ressources réellement téléchargées — icônes de mods, logos Forge/Fabric/Quilt/NeoForge, badges Java et fichiers d'assets.
* **Micro-interactions fluides** : Animations soignées pour le démarrage des tâches, les transitions d'étapes et les états d'achèvement.
* **Métriques de progression complètes** : Débit réseau en direct, octets téléchargés par rapport au total, temps restant estimé et arborescences dépliables des sous-tâches.
* **Localisation multilingue complète (i18n)** : Chaque titre d'opération, statut de sous-tâche et message d'erreur est entièrement traduit dans les 15 langues prises en charge.

---

## 🌐 4. Connexion multijoueur P2P en Glassmorphism ([#1768](https://github.com/Voxelum/x-minecraft-launcher/pull/1768) / [`74e2dc90`](https://github.com/Voxelum/x-minecraft-launcher/commit/74e2dc900806052ec413b101797f34b230d97c62))

La boîte de dialogue de connexion multijoueur P2P a été entièrement repensée avec un langage visuel moderne en verre dépoli (glassmorphism) :

<img width="548" height="373" alt="Redesigned P2P Multiplayer Login Dialog in XMCL" src="https://github.com/user-attachments/assets/c34a0934-dc9f-4d48-b364-3707e1f0bba4" />

* **Esthétique en verre translucide dépoli** : Flou acrylique net et bordures élégantes en harmonie avec les thèmes des systèmes d'exploitation modernes.
* **Badges de fournisseurs dédiés** : Styles visuels distincts pour les fournisseurs réseau (STUN/TURN, relais Together et pair-à-pair direct).
* **Flux de connexion sans friction** : Saisie simplifiée des codes de salon et liens d'invitation avec indicateurs de latence en temps réel.

---

## 📦 5. Import direct de modpacks par URL ([#1686](https://github.com/Voxelum/x-minecraft-launcher/pull/1686) / [`10cae668`](https://github.com/Voxelum/x-minecraft-launcher/commit/10cae66869efeaefddf306d621ad6a67c7568aff))

Plus besoin de télécharger manuellement les archives de modpacks dans votre navigateur, de fouiller dans votre dossier Téléchargements puis de glisser les fichiers dans le lanceur :

* Collez n'importe quel lien de téléchargement direct **HTTP/HTTPS** pointant vers une archive `.zip` ou `.mrpack` (depuis CurseForge, Modrinth, GitHub Releases, des serveurs communautaires privés ou Discord).
* XMCL télécharge automatiquement le paquet, reconnaît la spécification du manifeste, résout les dépendances du chargeur de mods et installe l'instance sans effort.

---

## 🔄 6. Synchronisation de la langue du lanceur avec les paramètres du jeu ([#1757](https://github.com/Voxelum/x-minecraft-launcher/pull/1757) / [`32580ef7`](https://github.com/Voxelum/x-minecraft-launcher/commit/32580ef7b50c83baaf238bd412b687b545921165))

Dès que vous modifiez ou choisissez la langue de votre interface dans XMCL, le lanceur propage désormais automatiquement ce réglage dans la configuration `options.txt` de Minecraft (`lang:xx_yy`).
Vous n'avez plus besoin de parcourir les menus en jeu pour retrouver votre langue préférée — vos instances démarrent immédiatement dans votre langue.

---

## 🗑️ 7. Retour amélioré lors de la suppression d'instance ([`3b5a0461`](https://github.com/Voxelum/x-minecraft-launcher/commit/3b5a04618a06e24837112e47e8cb5236102aeb06))

La suppression d'une instance propose désormais une boîte de confirmation informative et protectrice :
* Précise exactement quels fichiers locaux uniques seront supprimés (sauvegardes, configurations locales, mods personnalisés) tout en confirmant que les ressources partagées en cache restent en sécurité dans la bibliothèque globale.
* Une progression visuelle claire durant la suppression évite toute perte accidentelle de données.

---

## 🛠️ 8. Plongée technique : Correctifs et améliorations de résilience

Derrière les nouveautés visuelles, la v0.71.0 introduit des correctifs critiques de stabilité architecturale. Voici comment chacun agit sous le capot :

### 🧩 Expressions régulières compatibles ASCII pour DeskGap ([`bd872b1`](https://github.com/Voxelum/x-minecraft-launcher/commit/bd872b19125803b4399933095fe2a51417b56699))
* **Le problème :** Dans la distribution ultra-légère DeskGap de XMCL, les expressions régulières contenant des caractères non-ASCII provoquaient des erreurs d'encodage lors de l'analyse de la progression des sauvegardes.
* **La solution :** Restriction des expressions régulières d'analyse de progression aux limites de caractères ASCII standard, garantissant une exécution identique et fiable sur les builds Electron standard et DeskGap ultra-légers.

### 🛡️ Tentatives d'authentification bornées et réduction de la télémétrie ([#1780](https://github.com/Voxelum/x-minecraft-launcher/pull/1780) / [`a5a8fa8`](https://github.com/Voxelum/x-minecraft-launcher/commit/a5a8fa82fb3aa42ae4542ad612e920ab6dc117fe))
* **Le problème :** Des pannes temporaires ou limitations de débit des points de terminaison d'authentification Microsoft pouvaient déclencher des boucles de tentatives incontrôlées, entraînant une limitation d'IP temporaire et un bruit de télémétrie excessif en arrière-plan.
* **La solution :** Implémentation d'un délai exponentiel borné pour les tentatives d'authentification et rationalisation de l'émission d'événements de télémétrie, réduisant la surcharge réseau inutile et améliorant la reprise de connexion.

### 🍎 Autorisations de confidentialité du réseau local sur macOS ([`4e712f9`](https://github.com/Voxelum/x-minecraft-launcher/commit/4e712f90cb485a79e7c12ec73f88673e9be330ef))
* **Le problème :** Dans macOS Sequoia et Sonoma, Apple applique strictement la confidentialité du réseau local. Les applications sans intention réseau déclarée voient leur découverte de sockets locaux bloquée silencieusement.
* **La solution :** Ajout de l'autorisation requise `NSLocalNetworkUsageDescription` dans le bundle macOS de XMCL, permettant à macOS de demander correctement la permission et d'assurer une découverte LAN et P2P fluide.

### 📥 Respect de la désactivation du découpage par plages pour les bases de données ([`49c4313`](https://github.com/Voxelum/x-minecraft-launcher/commit/49c43133cc1e3d481dd2655425b9af7e0274c139))
* **Le problème :** Certains CDN miroirs et points de terminaison de bases de données ne prennent pas en charge le découpage par plages d'octets HTTP. Tenter des téléchargements fragmentés sur ces serveurs provoquait des erreurs `416 Range Not Satisfiable` ou des fichiers corrompus.
* **La solution :** Le gestionnaire de téléchargement respecte désormais strictement l'indicateur désactivant le découpage par plages sur les points de terminaison de bases de données, récupérant les données en un flux continu et atomique.

### ☕ Détection d'Adoptium Java et sélecteur d'import manuel ([`cfba8b4`](https://github.com/Voxelum/x-minecraft-launcher/commit/cfba8b4dbb790bc825735d693b3da1f8affb454e))
* **Le problème :** Les installations très répandues d'Eclipse Adoptium (Temurin) JRE/JDK s'installent souvent dans des clés de registre ou dossiers système spécifiques qui échappaient à la découverte standard.
* **La solution :** Amélioration des heuristiques de recherche d'environnement Java pour détecter automatiquement les installations Adoptium, et ajout d'une action d'importation manuelle directe dans l'interface pour parcourir et ajouter n'importe quel binaire `java` / `javaw` personnalisé.

### 🪟 Chemins de service serveur Windows et élévation UAC ([`894a6e6`](https://github.com/Voxelum/x-minecraft-launcher/commit/894a6e64fb4f537deca6c38f3d6bf13d0e78b5cc))
* **Le problème :** La configuration d'un service serveur Windows local échouait si XMCL était installé dans un chemin contenant des espaces, et expirait prématurément si l'utilisateur tardait à accepter l'invite administrateur UAC.
* **La solution :** Ajout d'un échappement robuste des chemins et d'une gestion asynchrone qui attend proprement l'élévation des privilèges UAC avant d'exécuter les commandes d'enregistrement du service.

### 📦 Persistance des origines des datapacks et actualisation à chaud des sauvegardes ([`b2f0461`](https://github.com/Voxelum/x-minecraft-launcher/commit/b2f0461833138b2f5cd9bd7aec67250054682728))
* **Le problème :** Les datapacks inclus dans des mods et ceux ajoutés manuellement par l'utilisateur étaient confondus dans les métadonnées, et les modifications apportées aux datapacks nécessitaient un redémarrage du lanceur pour apparaître dans l'interface.
* **La solution :** XMCL conserve désormais les origines des datapacks et actualise automatiquement de manière réactive l'état des sauvegardes dès qu'une configuration de datapack change.

### 🛒 Synchronisation des ressources installées dans le marché ([`0178407`](https://github.com/Voxelum/x-minecraft-launcher/commit/01784071376452904890ef361310b4447ed320d5))
* **Le problème :** Les mods ou packs de ressources installés dans les navigateurs de marché Modrinth et CurseForge affichaient parfois des badges d'installation obsolètes ou manquaient de nouvelles mises à jour de version.
* **La solution :** Synchronisation directe et en temps réel des empreintes du contenu installé avec les états des projets du marché.

### 📐 Correction d'erreur de sélection de plans et améliorations d'éclairage 3D ([#1770](https://github.com/Voxelum/x-minecraft-launcher/pull/1770) / [`28eb066`](https://github.com/Voxelum/x-minecraft-launcher/commit/28eb066f349802814d48474ec33d2b66b8ac8885))
* **Le problème :** La sélection de certains plans complexes Litematica ou WorldEdit déclenchait des exceptions de sélection de structure, avec parfois des artefacts de rendu de texture dans l'aperçu 3D.
* **La solution :** Résolution des erreurs d'état de sélection de plans, affinement des shaders d'éclairage et amélioration du mappage des atlas de textures pour les aperçus schématiques.

### ✏️ Corrections de fautes de frappe et de localisation ([#1762](https://github.com/Voxelum/x-minecraft-launcher/pull/1762) / [`d16ecd3`](https://github.com/Voxelum/x-minecraft-launcher/commit/d16ecd38e09fc0d317e37ef8b874b99999c8e759))
* Correction de fautes d'orthographe et amélioration des formulations localisées dans les composants de l'interface.

---

## 📋 9. Résumé des commits

| Commit | Catégorie | Description |
| :--- | :--- | :--- |
| [`5c9bfcbb`](https://github.com/Voxelum/x-minecraft-launcher/commit/5c9bfcbb689bf2d151e59e82a43bf097008a4670) | Feature | saves: add progress, advancements, and quest viewers |
| [`3b5a0461`](https://github.com/Voxelum/x-minecraft-launcher/commit/3b5a04618a06e24837112e47e8cb5236102aeb06) | Feature | instances: improve deletion confirmation and feedback |
| [`938d90df`](https://github.com/Voxelum/x-minecraft-launcher/commit/938d90df04edfe7ca7c9ab7e3cf3d3c6d2061957) | Feature | tasks: add item icons, animations, progress details, and full i18n |
| [`10cae668`](https://github.com/Voxelum/x-minecraft-launcher/commit/10cae66869efeaefddf306d621ad6a67c7568aff) | Feature | add import modpack via URL (Source: ALL) ([#1686](https://github.com/Voxelum/x-minecraft-launcher/pull/1686)) |
| [`74e2dc90`](https://github.com/Voxelum/x-minecraft-launcher/commit/74e2dc900806052ec413b101797f34b230d97c62) | Feature | ui: redesign P2P multiplayer login dialog with modern glassmorphism and brand provider styles ([#1768](https://github.com/Voxelum/x-minecraft-launcher/pull/1768)) |
| [`32580ef7`](https://github.com/Voxelum/x-minecraft-launcher/commit/32580ef7b50c83baaf238bd412b687b545921165) | Feature | sync launcher language to minecraft game settings ([#1757](https://github.com/Voxelum/x-minecraft-launcher/pull/1757)) |
| [`bd872b1`](https://github.com/Voxelum/x-minecraft-launcher/commit/bd872b19125803b4399933095fe2a51417b56699) | Bug Fix | keep save progress regex ASCII for DeskGap packaging |
| [`a5a8fa8`](https://github.com/Voxelum/x-minecraft-launcher/commit/a5a8fa82fb3aa42ae4542ad612e920ab6dc117fe) | Bug Fix | bound auth retries and telemetry overhead ([#1780](https://github.com/Voxelum/x-minecraft-launcher/pull/1780)) |
| [`4e712f9`](https://github.com/Voxelum/x-minecraft-launcher/commit/4e712f90cb485a79e7c12ec73f88673e9be330ef) | Bug Fix | declare macOS local network usage |
| [`49c4313`](https://github.com/Voxelum/x-minecraft-launcher/commit/49c43133cc1e3d481dd2655425b9af7e0274c139) | Bug Fix | honor disabled range splitting for database downloads |
| [`cfba8b4`](https://github.com/Voxelum/x-minecraft-launcher/commit/cfba8b4dbb790bc825735d693b3da1f8affb454e) | Bug Fix | detect Adoptium Java and expose manual imports |
| [`894a6e6`](https://github.com/Voxelum/x-minecraft-launcher/commit/894a6e64fb4f537deca6c38f3d6bf13d0e78b5cc) | Bug Fix | resolve Windows server service paths and await elevation |
| [`b2f0461`](https://github.com/Voxelum/x-minecraft-launcher/commit/b2f0461833138b2f5cd9bd7aec67250054682728) | Bug Fix | saves: persist data pack origins and refresh save state |
| [`0178407`](https://github.com/Voxelum/x-minecraft-launcher/commit/01784071376452904890ef361310b4447ed320d5) | Bug Fix | market: keep installed resource versions in sync |
| [`28eb066`](https://github.com/Voxelum/x-minecraft-launcher/commit/28eb066f349802814d48474ec33d2b66b8ac8885) | Bug Fix | fix blueprint selection error and improve 3D preview and textures ([#1770](https://github.com/Voxelum/x-minecraft-launcher/pull/1770)) |
| [`d16ecd3`](https://github.com/Voxelum/x-minecraft-launcher/commit/d16ecd38e09fc0d317e37ef8b874b99999c8e759) | Bug Fix | ui: correct misspelled word ([#1762](https://github.com/Voxelum/x-minecraft-launcher/pull/1762)) |

---

## 💬 Retours et communauté

Vous avez rencontré un problème ou vous souhaitez proposer une nouvelle fonctionnalité ?
* 💬 Rejoignez la discussion sur **[Discord](https://discord.gg/W5XVwYY7GQ)**.
* 🐛 Signalez des bugs et proposez des fonctionnalités sur **[GitHub Issues](https://github.com/Voxelum/x-minecraft-launcher/issues)**.

Bonne exploration de vos mondes et de vos quêtes avec **XMCL v0.71.0** ! 🚀

</PostDetail>
