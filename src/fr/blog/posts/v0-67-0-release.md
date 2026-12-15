---
date: 2026-08-24
title: "XMCL v0.67.0 : Actions rapides personnalisables, installateur nouvelle génération, copilote IA pour tous et cadre mondial de confidentialité"
description: "XMCL v0.67.0 est arrivé ! Découvrez nos analyses détaillées des commits : raccourcis d'actions rapides personnalisés, lancement instantané par double-clic, installateur en flux nouvelle génération, réparation automatique de Java, stabilité de Forge, correctifs Flatpak Wayland et notre architecture mondiale de confidentialité en 15 langues."
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
---

<PostDetail>

![XMCL v0.67.0 Release](/blog/blog%2008.24.26.png)

Nous sommes ravis de vous présenter **[XMCL v0.67.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.67.0)** ! Il s'agit de l'une de nos mises à jour les plus ambitieuses à ce jour, combinant des réécritures architecturales profondes pour les performances, des fonctionnalités très demandées pour le flux de travail, l'accessibilité de l'agent IA pour tous et des correctifs complets de stabilité multiplateforme sur Windows, macOS et Linux.

Parallèlement à cette version du lanceur, nous avons déployé un vaste **cadre juridique et de confidentialité multi-pays** sur notre site officiel ([`xmcl.app`](https://xmcl.app)). Nous avons adapté des politiques de conformité juridique dédiées nativement dans **15 langues et juridictions** à travers le monde (dont l'UE, le Royaume-Uni, l'Ukraine, la Chine, Taïwan, le Japon, la Corée du Sud, les États-Unis, l'Arabie saoudite, les Émirats arabes unis, le Kazakhstan et la Biélorussie), renforçant notre engagement fondamental : **XMCL est et restera toujours un logiciel 100 % gratuit, open-source et respectueux de la vie privée.**

:::tip MISE À JOUR DISPONIBLE
**XMCL v0.67.0** est prêt pour toutes les plateformes. Mettez à jour directement via le système de mise à jour intégré du lanceur, téléchargez les binaires autonomes depuis **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.67.0)** ou mettez à jour via **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 1. Plongée technique : Refontes du cœur et de l'architecture

Le créateur principal **CI010** a mené d'importantes réécritures architecturales dans le moteur du lanceur, offrant des gains mesurables en efficacité mémoire, réactivité au lancement et débit réseau :

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       XMCL v0.67.0 Architecture Pipeline                    │
├─────────────────────────────────────────────────────────────────────────────┤
│  User Action (Launch / Install)                                             │
│       │                                                                     │
│       ▼                                                                     │
│  [Next-Gen Stream Pipeline] ──► Non-blocking chunk workers & buffer streams │
│       │                                                                     │
│       ├──► [Concurrent Asset Downloader]   (Zero race-condition file locks) │
│       ├──► [Automatic Java Runtime Repair] (Self-healing missing DLLs/libs) │
│       └──► [DPoP Cryptographic Binding]    (Zero-trust replay protection)   │
│       │                                                                     │
│       ▼                                                                     │
│  🚀 Game Boot (< 1s launcher overhead, smooth 60 FPS UI)                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 📦 Installateur en flux nouvelle génération ([`8c9f647`](https://github.com/Voxelum/x-minecraft-launcher/commit/8c9f6474612e7eee70813a3afc949367950d94d9))
Le pipeline d'installation chargé de télécharger les fichiers JAR clients Minecraft, les ressources de jeu, les index d'assets et les chargeurs tiers (Forge, NeoForge, Fabric, Quilt) a été entièrement réécrit à partir de zéro. La nouvelle implémentation s'appuie sur des tampons en flux non bloquants et des workers parallélisés, réduisant les goulots d'étranglement d'E/S disque et diminuant nettement le temps d'installation des modpacks.

### ⚡ Correctifs de verrous de concurrence et de conditions de course ([`0f4e3e2`](https://github.com/Voxelum/x-minecraft-launcher/commit/0f4e3e21c39569360f13f3a18a5ecb3de1f0ba9d))
Correction des conditions de course liées aux verrous de fichiers qui survenaient lors de l'installation simultanée de plusieurs mods, de l'extraction de bibliothèques JAR partagées et de la décompression d'environnements d'exécution. Les opérations sur fichiers inter-processus sont désormais protégées par des mutex de concurrence stricts.

### 🧹 Simplification de l'architecture d'état Provide/Inject ([`240504e`](https://github.com/Voxelum/x-minecraft-launcher/commit/240504e7fdf6846c24a702179b869b0e4271eb4e))
Rationalisation de toute la hiérarchie réactive Vue 3 Composition API. En éliminant les arbres d'injection d'état profondément imbriqués, l'interface consomme moins de mémoire au repos, évite les rendus superflus de composants et garantit une réactivité instantanée.

### 📈 Performances des pages et virtualisation ([`8a45ee33`](https://github.com/Voxelum/x-minecraft-launcher/commit/8a45ee3359bd51286c6c5fd3f160b68728912fb8))
Optimisation des pipelines de rendu et du recyclage des nœuds DOM pour les vues gourmandes en ressources, telles que la navigation dans les catalogues Modrinth/CurseForge contenant des milliers d'éléments, la gestion de grandes collections locales de mods et l'exploration des versions de modpacks.

### 🔬 Moteur de diagnostic haute performance ([`d49205d`](https://github.com/Voxelum/x-minecraft-launcher/commit/d49205d482c48fe0f3c6c1e752d4ceadc6cc411d))
Le sous-système de diagnostic qui analyse les répertoires d'instances à la recherche de dépendances manquantes, d'identifiants de mods en double et de fichiers corrompus effectue désormais ses vérifications dans des workers en arrière-plan, éliminant tout ralentissement de l'interface même lors de l'analyse d'instances de plus de 400 mods.

### 🏷️ Consolidation de la marque principale : XMCL ([`5b9cb51`](https://github.com/Voxelum/x-minecraft-launcher/commit/5b9cb5111d72afb6a1ff2dc56a2bcba56c15aca5))
Consolidation de toutes les métadonnées internes, en-têtes clients, titres de fenêtres et signatures de télémétrie sous notre marque principale officielle : **XMCL**.

---

## 2. Fonctionnalités de productivité et finition du flux de lancement

| Fonctionnalité | Commit technique / PR | Description |
| :--- | :--- | :--- |
| **Raccourcis d'actions rapides personnalisés** | [#1666](https://github.com/Voxelum/x-minecraft-launcher/pull/1666) ([`438e18c`](https://github.com/Voxelum/x-minecraft-launcher/commit/438e18ca061e183b25b731709ec2fbf03ec41be1)) | Les utilisateurs peuvent désormais personnaliser entièrement la combinaison de touches globale ouvrant la palette de commandes / barre d'actions rapides dans les paramètres. |
| **Lancement d'instance par double-clic** | [`76e754e`](https://github.com/Voxelum/x-minecraft-launcher/commit/76e754ebe0829aa104bc01fd358d0857a34a482c) | Un double-clic sur n'importe quelle carte ou icône d'instance dans la barre latérale/grille démarre immédiatement Minecraft sans clics supplémentaires. |
| **Bouton Jouer sur les cartes d'instance** | [`c4f20c1`](https://github.com/Voxelum/x-minecraft-launcher/commit/c4f20c1345db5aae7be7cb6ccbcaac05bbadfa1c) | Ajout d'un bouton de lancement instantané directement sur les en-têtes et cartes d'aperçu d'instance pour un démarrage en un seul clic. |
| **Inspection des mods dépendants** | [`9d96b66`](https://github.com/Voxelum/x-minecraft-launcher/commit/9d96b66505cd84c279bc05385370d4f1495454ab) | Le gestionnaire de mods affiche désormais quels mods installés dépendent d'une bibliothèque précise (ex. Cloth Config, Architectury, Curios) avant de la désactiver ou la supprimer. |
| **État « Aucune instance » soigné** | [`55dc3b2`](https://github.com/Voxelum/x-minecraft-launcher/commit/55dc3b2d2340a6659447bd704209a8595995b1c2) | Vue d'accueil guidée lorsqu'aucune instance n'existe, permettant une création instantanée, le choix d'un modèle ou une importation. |
| **Onglets de tri localisés** | [`9738673`](https://github.com/Voxelum/x-minecraft-launcher/commit/97386732fee4f4c43baa06596d5f384a29ca272d) | Les onglets de tri des instances (« Joué récemment », « Version », « Nom », « Date de création ») sont désormais correctement traduits dans toutes les langues. |

---

## 3. Copilote IA pour tous les utilisateurs et évolution du multijoueur

### 🤖 Copilote IA de diagnostic activé pour tous les utilisateurs ([`dc76591`](https://github.com/Voxelum/x-minecraft-launcher/commit/dc76591ac1e9bba1fa31e9c56f75551c87aee308))
Nous pensons que le débogage intelligent des modpacks doit être accessible à tous. Dans la v0.67.0, l'agent IA intégré est désormais activé pour tous les utilisateurs. Le lanceur analyse directement vos rapports de crash, vos drapeaux JVM et vos erreurs de compatibilité de mods, avec des indications contextuelles en cas d'utilisation intensive.

### 💬 Correction du défilement automatique du chat ([`4bff059`](https://github.com/Voxelum/x-minecraft-launcher/commit/4bff0597776368843eec3782ec19b258cd0fac60))
Correction d'un souci d'interface agaçant où l'ouverture de la fenêtre de l'agent IA restait en haut des longues conversations. La vue de chat défile désormais en douceur jusqu'au dernier message de l'assistant au chargement.

### 🌐 Multijoueur XMCL Together consolidé ([`70a0670`](https://github.com/Voxelum/x-minecraft-launcher/commit/70a067056b64ed0c3b86a25befe3e59f8d0d1aa4))
Consolidation de notre pile de signalisation et de multijoueur pair-à-pair WebRTC, améliorant la stabilité de la traversée NAT et la fiabilité de reconnexion lors des parties LAN sur Internet.

---

## 4. Correctifs complets et améliorations de stabilité

### 🛠️ Gestion des mods et modpacks
- **Résolution sensible à la casse lors de la mise à niveau de modpacks ([`3b9a82c`](https://github.com/Voxelum/x-minecraft-launcher/commit/3b9a82c4980f4e7e1ed57571f6ac4ed881138421))** : Correction de la correspondance de fichiers sur les systèmes de fichiers Linux/macOS où des différences de majuscules/minuscules pendant les mises à jour pouvaient provoquer des retéléchargements ou des fichiers incohérents.
- **Protection contre le double suffixe des mods désactivés ([`7494c3a`](https://github.com/Voxelum/x-minecraft-launcher/commit/7494c3af970e9876e260e2b270d7b0a563171e6a))** : Empêche les fichiers déjà désactivés de recevoir des suffixes d'extension redondants `.disabled.disabled`.
- **Alignement des clés de plan de mise à niveau CurseForge ([#1692](https://github.com/Voxelum/x-minecraft-launcher/pull/1692), [`fbbf06d`](https://github.com/Voxelum/x-minecraft-launcher/commit/fbbf06d4a389e8f307186952fa3215304b80cf06))** : Standardisation des clés de plan de mise à jour des mods CurseForge avec les identifiants canoniques `item.id`.
- **API de suppression de collection Modrinth ([#1688](https://github.com/Voxelum/x-minecraft-launcher/pull/1688), [`a0f6c75`](https://github.com/Voxelum/x-minecraft-launcher/commit/a0f6c7548570c3adc8e95be340227a32301dd4d9))** : Adoption du point de terminaison officiel `remove_projects` pour retirer des projets des collections Modrinth.
- **État actif des favoris de collection ([#1689](https://github.com/Voxelum/x-minecraft-launcher/pull/1689), [`bc07716`](https://github.com/Voxelum/x-minecraft-launcher/commit/bc077167c14392b19db8bba27d51e4a704355e96))** : Ajout d'un retour visuel immédiat lors du basculement de l'état de favori sur les collections de mods en ligne.

### ☕ Fiabilité d'installation de Java et Forge
- **Réparation automatique de l'environnement Java ([`f130b2a`](https://github.com/Voxelum/x-minecraft-launcher/commit/f130b2a3966fe2a56ff75e538b9798af7e69a21d))** : Détecte automatiquement les téléchargements d'environnements Java cassés ou incomplets et répare à la volée les dépendances binaires manquantes.
- **Taux de réussite amélioré de l'installation de Forge ([`ab2df49`](https://github.com/Voxelum/x-minecraft-launcher/commit/ab2df499fc1fe658572e34e916bf4c8d51b1a5f3))** : Renforcement de l'exécution des installateurs Forge anciens et modernes, des extracteurs d'artefacts et de la validation des sommes de contrôle.
- **Gestion des échecs d'affichage Flatpak sous Linux ([`b4cfb2c`](https://github.com/Voxelum/x-minecraft-launcher/commit/b4cfb2c3393a6ecb3f90cca57284b8c1893027dc))** : Détection améliorée des variables d'environnement d'affichage et gestion des replis dans les bacs à sable Flatpak et sous les compositeurs Wayland.

### 🔒 Authentification et renforcement des comptes
- **Liaison de clé de jeton DPoP ([`546ada4`](https://github.com/Voxelum/x-minecraft-launcher/commit/546ada4d103e7dd723119f09d504a8063a61ba9c))** : Lie cryptographiquement les jetons OAuth à l'aide de Demonstrating Proof-of-Possession (DPoP), empêchant les attaques par rejeu de jeton.
- **Déduplication de l'amorçage silencieux Microsoft ([`4b80842`](https://github.com/Voxelum/x-minecraft-launcher/commit/4b80842446e5f57d10e6fc5d69051540873c8f25))** : Déduplication des renouvellements de jetons simultanés en arrière-plan, éliminant les appels d'authentification Microsoft redondants.
- **Cache de connexion affiné ([`2726659`](https://github.com/Voxelum/x-minecraft-launcher/commit/2726659e25d65c3f1caf51c628e924a04f6364df))** : Optimisation de la mise en cache des identifiants pour supprimer le délai au démarrage à froid.
- **Stabilité du menu contextuel ([`1a79eb0`](https://github.com/Voxelum/x-minecraft-launcher/commit/1a79eb044da83e8d41d280a74c35baa64144247a))** : Correction des problèmes de fermeture et de capture du focus du menu contextuel au clic droit.

---

## 5. Cadre mondial de confidentialité : Gratuit, libre et conçu pour chaque juridiction

Chez XMCL, nous pensons que les logiciels open-source doivent défendre la souveraineté numérique. Nous avons entièrement repensé toute notre documentation juridique dans **15 localisations régionales distinctes**, garantissant une conformité totale aux lois internationales tout en protégeant la vie privée des utilisateurs.

```
🌍 XMCL Multi-Jurisdiction Privacy Matrix
├── 🇪🇺 European Union (GDPR) ──── Strict Opt-In · 90-Day Retention · Standard Contractual Clauses (SCCs)
├── 🇬🇧 United Kingdom (UK GDPR) ── ICO Oversight · UK IDTA Transfers · Age 13 Threshold
├── 🇺🇦 Ukraine (Data Protection) ─ Article 8 Rights · Age 14 Threshold · Ombudsman Representation
├── 🇷🇺 Russian Federation (152-FZ) No Local Servers · Refusal of Primary Storage · Voluntary Cross-Border
├── 🇨🇳 China (PIPL) ────────────── Separate Consent (单独同意) · Sanitized Diagnostics · Art. 53 Notice
├── 🇹🇼 Taiwan (PDPA) ───────────── Cross-Border Protections · Virtual Asset Classification
├── 🇺🇸 United States (COPPA/CCPA) ─ Under-13 Protection · "Do Not Sell or Share My Personal Info"
├── 🇯🇵 Japan (APPI) ────────────── Concrete Purpose Specification (Crash Logs & Release Delivery)
├── 🇰🇷 South Korea (PIPA) ──────── Statutory Guardian Consent for Minors under 14
├── 🇸🇦/🇦🇪 Saudi Arabia & UAE ───── PDPL Compliance · Explicit Cross-Border Infrastructure Consent
└── 🇰🇿/🇧🇾 Kazakhstan & Belarus ── Regional Compliance · Direct Data Subject Access Rights
```

### 🛡️ Ce que cela signifie pour vous dans chaque région :
- 🇪🇺 **Union européenne et 🇬🇧 Royaume-Uni** : Télémétrie strictement **sur consentement explicite (Opt-in)** (désactivée par défaut), Clauses Contractuelles Types (SCC), UK IDTA et droits applicables au titre des articles 15 à 22.
- 🇺🇦 **Ukraine** : Alignement natif avec les droits statutaires de l'article 8 de la loi « sur la protection des données personnelles », seuil d'âge de 14 ans et représentation directe auprès du Médiateur (`hotline@ombudsman.gov.ua`).
- 🇷🇺 **Fédération de Russie** : Mention explicite **152-FZ** précisant que XMCL fonctionne **sans aucun serveur ni base de données en Fédération de Russie**, ne collecte ni ne stocke de données personnelles primaires en Russie, et que la navigation sur le site ne vaut pas consentement à la collecte de données.
- 🇨🇳 **Chine (PIPL) et 🇹🇼 Taïwan (PDPA)** : Consentement séparé (**单独同意**) imposé pour les fonctionnalités en ligne et le routage transfrontalier, journaux de diagnostic assainis sans chemins système ni noms d'utilisateur, et classifications des biens virtuels.
- 🇯🇵 **Japon (APPI) et 🇰🇷 Corée du Sud (PIPA)** : Limitation granulaire des finalités de diagnostic (analyse de crashs et stabilité des versions) et protection explicite par tuteur légal pour les moins de 14 ans.
- 🇺🇸 **États-Unis (COPPA et CCPA/CPRA)** : Protections strictes pour les enfants de moins de 13 ans et conformité explicite *« Ne pas vendre ni partager mes informations personnelles »*.
- 🇸🇦/🇦🇪 **Arabie saoudite et Émirats arabes unis (PDPL)** : Transparence stricte des transmissions transfrontalières du CCG et harmonisation de l'âge de consentement numérique.
- 🇰🇿 **Kazakhstan et 🇧🇾 Biélorussie** : Politiques de confidentialité localisées dédiées, adaptées aux réglementations nationales sur la protection des données.
- ⏱️ **Plafond universel de conservation de 90 jours** : Nous avons supprimé les « calendriers glissants » flous. La télémétrie opérationnelle est conservée **90 jours au maximum** avant suppression définitive ou anonymisation irréversible.
- 🔓 **Logiciel 100 % gratuit et open-source (FOSS)** : Le lanceur ne nécessite **aucun compte ni abonnement** pour gérer des instances, installer des mods, télécharger des shaders ou jouer en multijoueur LAN P2P gratuit.
- 🚫 **Aucune vente de données, jamais** : XMCL ne vendra jamais les données utilisateurs et ne partagera jamais d'informations à des fins de publicité comportementale.

Vous pouvez consulter les politiques juridiques adaptées à votre langue dans notre [Avis de confidentialité](/en/privacy) et notre [Portail juridique Together](/en/together/privacy).

---

## 6. Journal complet des modifications

```
🛰️ Core & Platform:
- brand: make XMCL the primary brand (5b9cb511)
- install: new high-performance stream install implementation (8c9f6474)
- install: fix download & extraction concurrency locks (0f4e3e21)
- state: simplify Vue 3 state provide/inject hierarchy (240504e7)
- perf: optimize heavy page rendering & DOM virtualization (8a45ee33)
- diagnose: improve diagnostic status & background worker perf (d49205d4)

🚀 New Features:
- shortcut: allow customizing Quick Action shortcut combination (#1666) (438e18ca)
- instance: support double-click instance icon to launch (76e754eb)
- instance: add instant play button on instance cards (c4f20c13)
- mods: support showing dependent mods before removal (9d96b665)
- instance: support clean no-instance state (55dc3b2d)
- ai: enable AI agent for all users with subscription hint (dc76591a)

🐛 Bug Fixes & Stability Patches:
- modpack: fix case-sensitive issues during modpack upgrades (3b9a82c4)
- mods: should not double-disable already disabled mods (7494c3af)
- launch: handle Flatpak Wayland display failures on Linux (b4cfb2c3)
- forge: improve Forge installer success rate & verification (ab2df499)
- java: detect and repair incomplete runtimes automatically (f130b2a3)
- ui: scroll agent chat to bottom on conversation load (4bff0597)
- ui: localize instance sort tabs in all languages (97386732)
- ui: show active state on collection bookmark button (#1689) (bc077167)
- modrinth: use remove_projects for collection removal (#1688) (a0f6c754)
- curseforge: align upgrade plan key with item.id (#1692) (fbbf06d4)
- auth: deduplicate silent Microsoft token bootstrap (4b808424)
- account: bind DPoP key during OAuth token exchange (546ada4d)
- auth: refine credential and session login cache (2726659e)
- ui: improve right-click context menu stability (1a79eb04)
- multiplayer: consolidate Together WebRTC signaling layer (70a06705)
```

---

## Obtenir la mise à jour et liens communautaires

- **Téléchargements directs** : Récupérez l'installateur pour Windows, macOS ou Linux sur **[GitHub Releases v0.67.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.67.0)**.
- **Flatpak Linux** : Disponible sur **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
- **Rejoignez notre communauté** : Discutez de la mise à jour et partagez vos retours sur **[Discord](https://discord.gg/W5XVwYY7GQ)**.

</PostDetail>
