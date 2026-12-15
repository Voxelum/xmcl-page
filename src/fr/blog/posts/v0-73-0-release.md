---
date: 2026-10-31
title: "XMCL v0.73.0 : Système de sauvegarde et restauration automatique, gestionnaire de captures d'écran avec édition sécurisée, marché de mods repensé et sélecteur de compte rapide"
description: "XMCL v0.73.0 est arrivé ! Découvrez les points forts de cette version : sauvegarde complète et sauvegarde automatique planifiée en arrière-plan, gestionnaire natif de captures d'écran avec éditeur d'images intégré, refonte moderne du marché de mods conservant l'état de recherche, export packwiz validé, sélecteur de compte rapide via l'avatar et renforcement de la stabilité du moteur."
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
cover: https://github.com/user-attachments/assets/b110bf62-102e-4e03-97d0-556689211184
---

<PostDetail>

Nous sommes ravis d'annoncer la sortie officielle de **[XMCL v0.73.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.73.0)** ! Cette mise à jour majeure introduit un système robuste et très attendu de sauvegarde et de restauration avec automatisation en arrière-plan, un gestionnaire natif de captures d'écran avec outils d'édition intégrés, un marché de mods entièrement repensé conservant l'état de recherche, l'export packwiz validé, un sélecteur de compte rapide dans la barre latérale ainsi que d'importantes optimisations du moteur principal.

:::tip MISE À JOUR DISPONIBLE
**XMCL v0.73.0** est disponible sur Windows, macOS et Linux. Mettez à jour directement via le système de mise à jour intégré du lanceur, téléchargez les installateurs autonomes depuis **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.73.0)** ou mettez à jour via **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 🌟 1. Système complet de sauvegarde et de restauration avec sauvegarde automatique en arrière-plan

Protéger vos mondes Minecraft, vos instances et vos configurations personnelles est primordial. La version 0.73.0 introduit un sous-système complet et résilient de sauvegarde et de restauration ([PR #1815](https://github.com/Voxelum/x-minecraft-launcher/pull/1815)).

![XMCL Backup and Restore System](https://github.com/user-attachments/assets/b110bf62-102e-4e03-97d0-556689211184)

### Capacités clés de sauvegarde :
* **Archives portables en un seul fichier (`.xmclbackup` / `.zip`)** :
  * Sauvegardez et restaurez la configuration du lanceur (`setting.json`), les collections enregistrées (`collections.json`), les thèmes visuels personnalisés et médias (`theme.json`, `theme.css`, `theme-media/`) ainsi que les instances Java sélectionnées.
  * **Exclusion intelligente des fichiers** : XMCL exclut automatiquement les bibliothèques partagées, les ressources Minecraft vanilla et les dossiers temporaires de journaux/cache. Vos archives restent ainsi légères, extrêmement rapides à créer et dépourvues de gigaoctets superflus.
  * **Double mode d'archivage des mods** :
    1. *Fichiers de mods complets (`.jar`)* — des instantanés hors ligne totalement autonomes.
    2. *Liste légère des mods uniquement (`mods-list.json`)* — un manifeste ultra-compact d'identifiants, versions et empreintes qui retélécharge les fichiers manquants lors de la restauration.
* **Suivi granulaire en temps réel** :
  * Suivez la progression de la sauvegarde en cours grâce à des compteurs par catégorie en temps réel, des estimations de temps écoulé/restant et un journal d'activité de diagnostic intégré.
* **Résolution flexible des conflits** :
  * Lors de la restauration d'une instance correspondant à un dossier existant, choisissez entre **Renommer**, **Écraser** ou **Ignorer**.

### Sauvegarde automatique en arrière-plan :
* **Désactivée par défaut** pour préserver l'espace disque et les cycles CPU en arrière-plan.
* Sélectionnez une ou plusieurs instances Java (les profils Bedrock sont automatiquement filtrés).
* **Planification personnalisable** : déclenchez des instantanés automatiques toutes les 30 minutes, 1, 2, 6, 12 ou 24 heures.
* **Rotation automatique de rétention (`maxBackups`)** : supprime automatiquement les anciennes sauvegardes pour éviter de saturer le disque.
* **Filtres de contenu granulaires** : choisissez exactement quels composants archiver (sauvegardes/mondes, fichiers de configuration, mods, packs de ressources, shaders ou paramètres du lanceur).
* **Déclencheur manuel « Exécuter maintenant »** et liste d'historique avec actions en un clic : **Restaurer**, **Afficher dans le dossier** et **Supprimer**.

#### Démo vidéo du système de sauvegarde et restauration :
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/8375af05-b16b-433f-a1aa-184fffd9511f" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## 📸 2. Gestionnaire natif de captures d'écran avec édition sécurisée et opérations sur fichiers

Gérer vos souvenirs en jeu devient fluide grâce au tout nouveau gestionnaire de captures d'écran intégré ([PR #1803](https://github.com/Voxelum/x-minecraft-launcher/pull/1803), [PR #1824](https://github.com/Voxelum/x-minecraft-launcher/pull/1824)).

### Fonctionnalités :
* **Galerie visuelle adaptative** : Consultez les captures d'écran d'une instance précise ou parcourez l'ensemble de vos installations dans une grille de miniatures claire avec horodatage et taille des fichiers.
* **Visionneuse pleine résolution (Lightbox)** : Inspectez vos clichés dans leur qualité d'origine avec un zoom fluide et une navigation aux touches fléchées.
* **Opérations rapides sur les fichiers** :
  * Copiez directement les images ou leurs chemins de fichiers dans le presse-papiers.
  * Renommez ou supprimez vos captures en toute sécurité avec des confirmations de protection.
  * Ouvrez l'emplacement d'une capture dans votre gestionnaire de fichiers natif (Explorateur, Finder ou Nautilus) en un clic.
* **Éditeur d'images intégré** :
  * Recadrez, surlignez, ajoutez des annotations textuelles et tracez des flèches directement dans le lanceur avant de partager vos constructions sur Discord.
* **Intégration modale non intrusive** : S'ouvre sous forme de boîte de dialogue modale qui préserve votre page active, le focus clavier et les actions de glisser-déposer.

#### Démo vidéo de la galerie du gestionnaire de captures d'écran :
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/8d34059d-0550-4f09-91f2-f3df9ad821dc" type="video/mp4">
  Your browser does not support the video tag.
</video>

#### Démo vidéo de l'éditeur de captures d'écran :
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/66afcf23-5520-4282-97d1-080df9722e91" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## 🛒 3. Refonte moderne du marché de mods avec conservation de l'état de recherche

Le marché de contenu communautaire a bénéficié d'une mise à niveau visuelle et architecturale ([PR #1805](https://github.com/Voxelum/x-minecraft-launcher/pull/1805)) :

* **Typographie et mise en page des cartes affinées** : Nouvelles cartes de projets avec crédits d'auteurs plus lisibles, chargeurs de mods compatibles et statistiques de téléchargement issues de Modrinth et CurseForge.
* **Conservation de l'état de recherche** :
  * Consulter la fiche détaillée d'un projet puis revenir en arrière ne réinitialise plus votre recherche active, vos filtres appliqués ni votre position de défilement.
* **Filtrage instantané** : Pastilles rapides pour les chargeurs de mods (Forge, Fabric, Quilt, NeoForge), les versions cibles de Minecraft et les environnements d'exécution client/serveur.

#### Vidéo du marché de mods repensé :
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/d12e9fe9-c81a-4868-97bd-a1db339094ec" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## ⚡ 4. Menu contextuel de changement rapide de compte

Pour les joueurs gérant plusieurs comptes de jeu ou alternant entre connexions Microsoft officielles et serveurs d'authentification personnalisés, la v0.73.0 ajoute un sélecteur contextuel instantané ([PR #1808](https://github.com/Voxelum/x-minecraft-launcher/pull/1808)) :

* Un clic droit sur l'avatar utilisateur dans la barre de navigation gauche ouvre un menu contextuel instantané.
* Basculez entre n'importe quel profil configuré (Microsoft, Hors ligne, Ely.by, LittleSkin) sans avoir à ouvrir la vue complète des paramètres de compte.
* Le profil actif est clairement indiqué, et un raccourci rapide « Ajouter un compte » reste toujours accessible.

#### Démo vidéo du sélecteur de compte rapide :
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/6924be8e-c4ee-4813-8517-6b148a47f3a2" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## 📦 5. Export Packwiz validé et améliorations du constructeur de modpacks

Les auteurs de modpacks et administrateurs de serveurs disposent de nouveaux outils d'exportation puissants ([PR #1804](https://github.com/Voxelum/x-minecraft-launcher/pull/1804)) :

* **Export au format Packwiz** : Générez des manifestes `pack.toml` et `index.toml` valides avec empreintes cryptographiques des fichiers. Packwiz est le format idéal pour les modpacks gérés sous Git et les mises à jour clientes légères.
* **Constructeur de modpacks rationalisé** : Sélecteur de fichiers amélioré pour choisir les configurations, remplacements (`overrides`) et packs de ressources inclus lors de la préparation de paquets CurseForge ou Modrinth.

---

## 🛠️ 6. Correctifs, patchs de stabilité et renforcement du moteur

En plus des fonctionnalités phares, la v0.73.0 inclut des correctifs essentiels de stabilité sur toutes les plateformes :

* **Finition du dialogue des captures d'écran (#1824)** : Uniformisation des marges de la barre d'outils, suppression des coins arrondis indésirables en mode lightbox plein écran et finalisation des traductions chinoises et multilingues.
* **Protections de retour utilisateur et télémétrie (#1817)** : Renforcement des services de signalement d'erreurs et de retours utilisateurs contre les boucles de crash.
* **Imports de l'installateur principal (#1809)** : Passage de `@xmcl/installer` aux imports publics publiés afin que les consommateurs externes puissent le charger proprement hors du monorepo.
* **Ciblage de l'environnement Java (#1813, `ecc13691`)** : Résout et télécharge automatiquement la version exacte de Java (ex. Java 17 ou 21) requise par la version de Minecraft et le chargeur de mods sélectionnés lors du clic sur « Installer ».
* **Performances du chat de l'agent IA (#1812)** : Suppression des observateurs de réactivité profonds sur les transcriptions du chat de l'agent IA, mettant fin aux pics CPU et aux chutes de fluidité lors des longues sessions de dépannage.
* **Intégration DeskGap / Electron (`b64e90f6`)** : Ajout de polyfills pour les callbacks d'inactivité et exposition des capacités de mise à jour système aux fenêtres secondaires.
* **Gestion des erreurs d'authentification (`029f9ba4`)** : Efface immédiatement les anciens messages d'erreur de connexion lors du changement d'autorité d'authentification.
* **Suppression de la console Java sous Windows (`e43edcbe`)** : Suppression des fenêtres de console noires clignotantes lors de la détection Java en arrière-plan et correction de la redirection locale (loopback) Microsoft OAuth.

---

Merci à tous les contributeurs, traducteurs et joueurs de la communauté qui ont aidé à tester et peaufiner cette version ! Téléchargez **XMCL v0.73.0** dès aujourd'hui et bon jeu !

</PostDetail>
