---
date: 2026-09-06
title: "XMCL v0.69.0 : Personnalisation des cartes du mode Focus, regroupement des packs, installations reprenables et authentification tolérante au décalage d'horloge"
description: "XMCL v0.69.0 est arrivé ! Découvrez nos analyses détaillées des commits : tableau de bord personnalisable en mode Focus, regroupement des packs de shaders et de ressources, installations d'instances progressives et reprenables, récupération de Forge après sorties obsolètes, tolérance au décalage d'horloge DPoP, restauration des aperçus de mondes et chargement non bloquant des plans."
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
---

<PostDetail>

Nous sommes ravis d'annoncer la sortie de **[XMCL v0.69.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.69.0)** ! Cette version apporte des améliorations majeures de flux de travail pour personnaliser vos tableaux de bord d'instance, une organisation pratique pour les vastes bibliothèques de shaders et de packs de ressources, une résilience réseau et d'installation à toute épreuve, ainsi qu'un renforcement poussé de l'authentification cryptographique.

:::tip MISE À JOUR DISPONIBLE
**XMCL v0.69.0** est prêt pour Windows, macOS et Linux. Mettez à jour directement via le système de mise à jour intégré du lanceur, téléchargez les installateurs autonomes depuis **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.69.0)** ou mettez à jour via **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 🚀 1. Nouvelles fonctionnalités et améliorations de flux de travail

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       XMCL v0.69.0 Highlight Overview                       │
├─────────────────────────────────────────────────────────────────────────────┤
│  🎯 Focus Mode Personalization ──► Hide, restore & drag-reorder cards       │
│  📁 Pack Grouping Folders       ──► Organize hundreds of Shaders & Textures │
│  🔄 Resumable Installs          ──► Progressive recovery from network drops │
│  🛡️ DPoP Clock Skew Tolerance   ──► Flawless auth despite desynced clocks   │
│  ⚡ Non-Blocking Blueprints     ──► Zero UI freezes during instance parsing │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 🎯 Cartes personnalisables en mode Focus ([#1745](https://github.com/Voxelum/x-minecraft-launcher/pull/1745) / [`06df494`](https://github.com/Voxelum/x-minecraft-launcher/commit/06df494e6264ef29168f5769971e05117380f2d3))
Le mode Focus est conçu pour offrir un tableau de bord épuré et sans distraction pour vos instances Minecraft. Avec la v0.69.0, vous disposez désormais d'un contrôle total sur la disposition :
* **Réorganisation par glisser-déposer** : Réorganisez les cartes (Statistiques des mods, Actions rapides, Sauvegardes, État du serveur, Captures d'écran) selon vos habitudes.
* **Masquer et restaurer des éléments** : Masquez les cartes que vous utilisez rarement pour garder un espace minimaliste, et restaurez-les à tout moment depuis le personnalisateur de vue.
* **Dispositions persistantes** : Vos agencements personnalisés sont conservés d'une session et d'une instance à l'autre.

### 📁 Regroupement des packs de ressources et de shaders ([`30b9f92`](https://github.com/Voxelum/x-minecraft-launcher/commit/30b9f92441064ef972ff8798a4d157170515f149))
Gérer de vastes collections de textures et de shaders devient un jeu d'enfant :
* **Groupes de catégories personnalisés** : Créez vos propres dossiers de catégories pour vos packs de shaders (ex. *Path Tracing*, *Performance*, *Cinématique*) et packs de ressources (ex. *Faithful/Vanilla+*, *Fantaisie*, *Interface*).
* **Opérations par lot** : Activez, désactivez ou filtrez facilement des catégories entières sans faire défiler indéfiniment des listes plates de centaines de fichiers `.zip`.

### 📊 Télémétrie d'exécution corrélée ([`4b0a80c`](https://github.com/Voxelum/x-minecraft-launcher/commit/4b0a80c6252da833660ace1a3e7f37ecaff07278))
Pour diagnostiquer plus rapidement les crashs complexes au démarrage et en cours d'exécution, les événements de télémétrie anonymes (activés sur choix de l'utilisateur) sont désormais corrélés entre les phases du cycle de vie. Cela permet à notre copilote de diagnostic automatisé d'identifier les points de défaillance exacts (comme un crash d'amorçage du chargeur de mods vs une erreur de pilote GPU pour shaders) avec une précision accrue, tout en respectant strictement nos normes de confidentialité.

---

## 🐛 2. Plongée technique : Correctifs et améliorations de résilience

### 🔄 Installation d'instance progressive et reprenable ([`df78c00`](https://github.com/Voxelum/x-minecraft-launcher/commit/df78c00fc8569012695e285c46569e68bd76b109))
Les gros modpacks contenant des milliers de fichiers de ressources et des dizaines de dépendances de plusieurs mégaoctets peuvent être interrompus par des coupures réseau ou la fermeture accidentelle d'une fenêtre. Le pipeline d'installation est désormais **entièrement progressif et reprenable** :
* Les téléchargements inscrivent leur progression dans des journaux d'état vérifiables.
* En cas d'interruption, la reprise de l'installation vérifie les empreintes existantes et reprend exactement là où elle s'était arrêtée, évitant les téléchargements redondants et le gaspillage de bande passante.

### 🔧 Auto-réparation des installations Forge après sorties obsolètes ([`24f2d7e`](https://github.com/Voxelum/x-minecraft-launcher/commit/24f2d7ed6056e8843c53a5d328902c5572c74992))
Lorsque l'installation de Forge échoue en cours de route (par exemple pendant les étapes lourdes du processeur Forge ou une coupure de courant), des fichiers `.jar` intermédiaires obsolètes ou corrompus pouvaient bloquer définitivement les tentatives suivantes. XMCL détecte désormais activement les sorties obsolètes du processeur Forge, nettoie le cache cassé et termine proprement l'installation.

### 🛡️ Récupération de l'authentification DPoP face au décalage d'horloge ([`1cdbf88`](https://github.com/Voxelum/x-minecraft-launcher/commit/1cdbf880089a72306bed0d20c756062062daee73))
XMCL utilise des jetons cryptographiques **DPoP (Demonstrating Proof-of-Possession)** modernes pour une sécurité API zero-trust. Auparavant, si l'horloge système d'un utilisateur était désynchronisée de l'heure NTP standard de plus de quelques minutes, les serveurs d'authentification rejetaient les jetons cryptographiques en raison d'horodatages expirés. XMCL mesure désormais dynamiquement le décalage d'horloge à partir des en-têtes de réponse du serveur et recalibre automatiquement la génération des jetons, garantissant une authentification fluide même sur les appareils mal réglés.

### 🖼️ Aperçus de mondes et captures d'écran restaurés ([`c4821c8`](https://github.com/Voxelum/x-minecraft-launcher/commit/c4821c82d66886e6e54e1982b022ece516212a75))
Correction d'un problème empêchant l'affichage des miniatures de sauvegardes de mondes (`icon.png`) dans l'onglet de gestion des sauvegardes. Les aperçus de mondes se chargent désormais de manière fiable grâce à des flux d'images mis en cache.

### ⚡ Chargement non bloquant des plans (Blueprints) ([`60af87f`](https://github.com/Voxelum/x-minecraft-launcher/commit/60af87f2a85db4160a03e159001e41cce875e7c4))
L'analyse des modèles de plans d'instances a été déplacée vers des threads workers en arrière-plan. Le traitement de plans lourds ne bloque plus le thread principal et ne provoque plus de saccades lors des transitions d'interface.

### 🛍️ Correction de la navigation des éléments du marché ([`328f6e0`](https://github.com/Voxelum/x-minecraft-launcher/commit/328f6e0f0cd3e92d6aeff4d6a3931799800bce1a))
Résolution d'un bug de routage dans le navigateur du marché Modrinth/CurseForge où le retour en arrière depuis certains projets omis pouvait casser l'état de l'historique.

### 🧪 Stabilité de la suite de tests sur Node.js 22 LTS ([`b4ccd5d`](https://github.com/Voxelum/x-minecraft-launcher/commit/b4ccd5d6a2ca21debbbbbe6dc3b3169d842dd929))
Refactorisation des harnais de tests unitaires et d'intégration internes pour une compatibilité totale avec Node.js 22 LTS, améliorant la fiabilité des builds CI/CD et la rapidité des tests continus.

---

## 📦 3. Résumé des commits

| Commit | Catégorie | Description |
| :--- | :--- | :--- |
| [`06df494`](https://github.com/Voxelum/x-minecraft-launcher/commit/06df494e6264ef29168f5769971e05117380f2d3) | Feature | Personnaliser, masquer, restaurer et réorganiser les cartes en mode Focus ([#1745](https://github.com/Voxelum/x-minecraft-launcher/pull/1745)) |
| [`30b9f92`](https://github.com/Voxelum/x-minecraft-launcher/commit/30b9f92441064ef972ff8798a4d157170515f149) | Feature | Prise en charge du regroupement des packs de ressources et de shaders |
| [`4b0a80c`](https://github.com/Voxelum/x-minecraft-launcher/commit/4b0a80c6252da833660ace1a3e7f37ecaff07278) | Feature | Corrélation de la télémétrie d'exécution entre les phases |
| [`df78c00`](https://github.com/Voxelum/x-minecraft-launcher/commit/df78c00fc8569012695e285c46569e68bd76b109) | Bug Fix | Installation d'instance progressive et reprenable |
| [`24f2d7e`](https://github.com/Voxelum/x-minecraft-launcher/commit/24f2d7ed6056e8843c53a5d328902c5572c74992) | Bug Fix | Récupération des installations Forge après sorties obsolètes ou corrompues |
| [`1cdbf88`](https://github.com/Voxelum/x-minecraft-launcher/commit/1cdbf880089a72306bed0d20c756062062daee73) | Bug Fix | Récupération de l'authentification cryptographique DPoP face au décalage d'horloge |
| [`c4821c8`](https://github.com/Voxelum/x-minecraft-launcher/commit/c4821c82d66886e6e54e1982b022ece516212a75) | Bug Fix | Restauration des miniatures de sauvegardes et aperçus de captures d'écran |
| [`60af87f`](https://github.com/Voxelum/x-minecraft-launcher/commit/60af87f2a85db4160a03e159001e41cce875e7c4) | Bug Fix | Chargement non bloquant des plans évitant les gels du processus principal |
| [`328f6e0`](https://github.com/Voxelum/x-minecraft-launcher/commit/328f6e0f0cd3e92d6aeff4d6a3931799800bce1a) | Bug Fix | Restauration de la navigation pour les éléments omis du marché |
| [`b4ccd5d`](https://github.com/Voxelum/x-minecraft-launcher/commit/b4ccd5d6a2ca21debbbbbe6dc3b3169d842dd929) | Bug Fix | Stabilisation des suites de tests principales sous Node.js 22 LTS |

---

## 💬 Retours et communauté

Vous avez rencontré un problème ou vous souhaitez proposer une nouvelle fonctionnalité ?
* 💬 Rejoignez la discussion sur **[Discord](https://discord.gg/W5XVwYY7GQ)**.
* 🐛 Signalez des bugs et proposez des fonctionnalités sur **[GitHub Issues](https://github.com/Voxelum/x-minecraft-launcher/issues)**.

Amusez-vous bien à construire et jouer avec **XMCL v0.69.0** ! 🚀

</PostDetail>
