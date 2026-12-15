---
date: 2026-12-13
title: "XMCL v0.77.0 et v0.77.1 : Studios créatifs IA, avatar SparkX, interface serveur dédié, mondes épinglés, verrouillage de mods et flux Blog intégré"
description: "XMCL v0.77.0 et v0.77.1 sont disponibles ! Découvrez les Studios créatifs IA (modèles 3D, plans voxel, datapacks et skins multicouches), l'avatar animé de l'agent SparkX, l'interface v1 de location de serveur dédié Together, le lancement en un clic dans un monde solo épinglé, le verrouillage de version de mod et l'aperçu de mise à niveau Minecraft, les mises à jour locales sur place de modpacks, le nouveau flux Blog XMCL et notes de patch Java intégré au lanceur, l'assistant de configuration en 5 étapes, le mode Démo Microsoft et les correctifs Big Picture."
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
cover: https://gist.githubusercontent.com/xmcladmin/d5d02b1c428ab846f4cc1b947389bbbe/raw/d81f2a0cd65047b8766b88e4b395d78a5429d495/agent-model-3d-modal.png
---

<PostDetail>

Nous sommes ravis d'annoncer **[XMCL v0.77.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.0)** ainsi que sa mise à jour de suivi **[v0.77.1](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.1)** ! Cette sortie marquante introduit une suite unifiée de **Studios créatifs IA**, la toute nouvelle identité animée **SparkX** de l'agent, l'interface repensée de **serveur dédié XMCL Together**, le lancement direct en un clic dans vos **mondes solo épinglés**, le **verrouillage de version des mods** avec aperçu de compatibilité lors d'une mise à niveau Minecraft, les **mises à jour locales sur place des modpacks**, un flux en direct du **Blog XMCL et des notes de patch Java intégré au lanceur**, un **assistant de démarrage en 5 étapes** guidé par vos objectifs, la connexion en **mode Démo Microsoft** ainsi qu'une refonte majeure du **mode Big Picture** et de l'interface.

:::tip MISE À JOUR DISPONIBLE
**XMCL v0.77.1** (incluant toutes les fonctionnalités de la v0.77.0 ainsi que SparkX et des correctifs d'interface/multijoueur) est disponible pour Windows, macOS et Linux. Mettez à jour directement via le système de mise à jour intégré du lanceur, téléchargez les installateurs depuis **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.1)** (y compris l'aperçu non signé Windows DeskGap) ou mettez à jour via **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 🎨 1. Studios créatifs IA et avatar animé SparkX

L'agent IA intégré de XMCL s'enrichit à la fois d'une puissante boîte à outils créative et d'une nouvelle identité visuelle ([PR #1907](https://github.com/Voxelum/x-minecraft-launcher/pull/1907), [PR #1927](https://github.com/Voxelum/x-minecraft-launcher/pull/1927)) :

* **Studios créatifs IA (`@xmcl/model-studio`)** :
  * **Studio de modèles 3D et textures pixel** : Créez des modèles JSON natifs Minecraft Java avec des opérations géométriques par lot (`add_elements`, `mirror`, `scale`, `translate`), un empaquetage UV aligné au pixel automatique et la peinture de textures multifaces avec aperçus 3D interactifs directement dans le chat.
  * **Constructeur de plans Voxel** : Constructeur voxel JS isolé prenant en charge arches, toits, dômes, escaliers en colimaçon, arbres et import/export `.litematic` / `.schem` / `.schematic` / `.nbt`.
  * **Studios de Data Packs et de Skins multicouches** : Générez et inspectez des datapacks personnalisés et des skins Minecraft multicouches grâce à des fenêtres modales d'aperçu 3D interactif.
* **Avatar SparkX et animations d'état (v0.77.1, #1927)** :
  * Remplace les icônes génériques dans la barre latérale de l'agent, la palette de commandes et la fenêtre de chat par un badge **SparkX** SVG+CSS adaptatif au thème, doté d'animations d'état fluides (`idle`, `thinking`, `working`, `confirm`, `error`) et d'une prise en charge complète de `prefers-reduced-motion`.

![AI Creative Studios interactive 3D Model preview modal](https://gist.githubusercontent.com/xmcladmin/d5d02b1c428ab846f4cc1b947389bbbe/raw/d81f2a0cd65047b8766b88e4b395d78a5429d495/agent-model-3d-modal.png)

![AI Creative Studios multi-layer 3D Skin preview modal](https://gist.githubusercontent.com/xmcladmin/d5d02b1c428ab846f4cc1b947389bbbe/raw/3a533ec9559db7ac84f536713443db4060d975f6/agent-skin-3d-modal.png)

![SparkX agent avatar in sidebar and chat dialog](https://gist.githubusercontent.com/xmcladmin/85b8bb13998ee8035c49e5cd3185cfd2/raw/787dfe1313385250a36ce6d9778f9c413a76ca0c/01-agent-dialog-and-sidebar.png)

---

## 🌍 2. Lancer directement dans un monde solo épinglé

À l'image de la fonction de serveur épinglé déjà présente dans XMCL, vous pouvez désormais entrer directement dans votre sauvegarde solo favorite dès le lancement ([PR #1924](https://github.com/Voxelum/x-minecraft-launcher/pull/1924)) :

* **Épinglage en un clic** : Cliquez sur l'icône d'épingle sur n'importe quel monde de la liste Sauvegardes pour transmettre automatiquement `--quickPlaySingleplayer` sous Minecraft 1.20+, passant l'écran titre pour charger directement votre monde.
* **Statut clair et garde-fous** : Affiche `· pinned: <world>` dans l'en-tête ainsi qu'une bannière rapide **Désépingler** en pied de page, tout en protégeant automatiquement contre les versions non prises en charge (`< 1.20`) ou les dossiers manquants (un serveur épinglé reste prioritaire si les deux sont définis).

![Pinned single-player world header badge and footer banner](https://gist.githubusercontent.com/yan-cat/b332438f6e13f64de9931fdc11893cf3/raw/save-banner2.png)

---

## 📦 3. Verrouillage de version des mods, aperçu de mise à niveau Minecraft et mises à jour sur place des modpacks

La gestion des mods et modpacks reçoit trois grandes améliorations pour les utilisateurs avancés et les groupes d'amis :

* **Verrouillage de version des mods et dialogue de mise à niveau Minecraft ([PR #1923](https://github.com/Voxelum/x-minecraft-launcher/pull/1923))** :
  * Verrouillez des mods individuels sur leur version actuelle via le menu contextuel afin que les mises à jour groupées n'écrasent jamais des versions critiques épinglées.
  * Prévisualisez la compatibilité des mods et packs de ressources dans un **Dialogue de mise à niveau de version Minecraft** dédié avant de migrer une instance vers une version plus récente du jeu.
* **Filtrage par source fournisseur et tri par date de modification ([PR #1922](https://github.com/Voxelum/x-minecraft-launcher/pull/1922))** :
  * Filtrez les mods installés par source (**Modrinth**, **CurseForge** ou **Local**) et triez par date de modification (plus récent/plus ancien) avec des horodatages nets au survol.
* **Mises à jour locales sur place des modpacks ([PR #1921](https://github.com/Voxelum/x-minecraft-launcher/pull/1921))** :
  * Mettez à jour des modpacks privés `.zip` / `.mrpack` partagés entre amis **directement sur place** sur une instance existante grâce au diff `instance-lock.json` — supprimant proprement les mods remplacés tout en protégeant vos données clientes personnelles (raccourcis clavier, paramètres vidéo, données de minicarte, mondes et captures d'écran).

![Mod version locking context menu and locked mod state](https://gist.githubusercontent.com/xmcladmin/bd7e574782653c093c06e7aba844d425/raw/b4650ef63aac41c9768eb1fc04a2761854e23bea/02-locked-mod-and-upgrade-panel.png)

![Minecraft version upgrade compatibility preview dialog](https://gist.githubusercontent.com/xmcladmin/bd7e574782653c093c06e7aba844d425/raw/f079826502d4090058d674bd3da41051d9b6797f/04-compat-dialog-mods.png)

![Vendor source filter panel for installed mods](https://gist.githubusercontent.com/xmcladmin/22c77ecf004e4692037a247b02af69b2/raw/ab442c701c648cfe8ac575922c7e5de1de1d8a7f/01-vendor-filter-panel.png)

![In-place local modpack update diff preview](https://gist.githubusercontent.com/xmcladmin/fcd4584dc48faada9903e9c23e8cd09b/raw/76dc6d2966cada2e2b996d40b5414acf1d9885b1/instance-update-preview.png)

---

## 🖥️ 4. Location de serveur dédié XMCL Together v1 et interface serveur repensée

Pour les groupes hébergeant des mondes dédiés, la v0.77.0 introduit l'intégration d'exécution **Dedicated Rental v1** et une interface Serveur centrée sur l'instance entièrement repensée ([PR #1902](https://github.com/Voxelum/x-minecraft-launcher/pull/1902), [PR #1920](https://github.com/Voxelum/x-minecraft-launcher/pull/1920), [PR #1908](https://github.com/Voxelum/x-minecraft-launcher/pull/1908)) :

* **Expérience de serveur dédié repensée** : Export allégé de bundle serveur avec filtrage automatique des mods uniquement clients, déploiement officiel de modpacks via CDN, téléchargement/réinitialisation d'instantanés de monde, console en direct intégrée et envoi de commandes RCON, ainsi que liaison serveur par instance (actuellement réservée au déploiement progressif / staging).
* **Renforcement du serveur local et de l'export** : Correction de bugs de persistance/export de mods serveur, amélioration de l'ergonomie d'export de packs serveur autonomes et fiabilisation de l'installation, du lancement et des commandes console des serveurs locaux.

![Redesigned XMCL Together Dedicated Server hero view](https://gist.githubusercontent.com/xmcladmin/8b3996fa7e2e53d7a720d8a22628ea10/raw/5bfbd6eb2728a465d2a40c749df21d41813694f2/01-ready-hero.png)

![Dedicated Server inline live console and RCON panel](https://gist.githubusercontent.com/xmcladmin/8b3996fa7e2e53d7a720d8a22628ea10/raw/de19c3f5f0fdf5eb61f39099b13c351038d25384/02-ready-inline-console.png)

---

## 📰 5. Flux Blog XMCL intégré au lanceur, sélecteur d'actualités et notes de patch Java

Restez informé sans quitter le lanceur ([PR #1912](https://github.com/Voxelum/x-minecraft-launcher/pull/1912)) :

* **Intégration en direct du Blog XMCL** : Récupère les articles officiels de sortie directement depuis `xmcl.app/uk/blog/` (pour l'ukrainien) et `xmcl.app/en/blog/` (pour toutes les autres langues), accompagnés de collages multi-images de captures d'écran.
* **Sélecteur de source d'actualités** : Basculez proprement entre **Tout**, **Minecraft** et **Blog XMCL** dans l'en-tête Actualités.
* **Notes de patch Minecraft: Java Edition** : Fusionne automatiquement les notes de patch officielles Java Edition de Mojang aux côtés des actualités Minecraft.

![In-launcher XMCL Blog feed and news source switcher](https://github.com/user-attachments/assets/a177e86e-36e2-42de-800b-35c4461e23b8)

---

## ✨ 6. Assistant de configuration guidé par l'intention, mode Démo et refonte Big Picture

* **Assistant de configuration en 5 étapes guidé par l'intention ([PR #1906](https://github.com/Voxelum/x-minecraft-launcher/pull/1906))** : Première utilisation repensée combinant choix de langue/thème, migration automatique depuis d'autres lanceurs (`Prism`, `CurseForge`, `Modrinth`, `PCL2`, `HMCL`, `Vanilla`), profilage du style de jeu et **Aperçu de disposition** interactif (Classique vs style Modrinth vs Léger).
* **Mode Démo de compte Microsoft ([PR #1903](https://github.com/Voxelum/x-minecraft-launcher/pull/1903))** : Les comptes Microsoft sans licence Minecraft peuvent désormais se connecter proprement et lancer le jeu en **Mode Démo** officiel (`--demo`) au lieu de rencontrer une erreur de connexion.
* **Refonte du mode Big Picture et localisation en 29 langues ([PR #1914](https://github.com/Voxelum/x-minecraft-launcher/pull/1914))** : Pilote de manette `requestAnimationFrame` réécrit avec filtrage des vraies manettes, correction des doubles clics du bouton A, dispositions adaptatives améliorées sur écrans 800×400 et 1200×720, et localisation complète dans les 29 langues.

![Intent-driven onboarding wizard layout preview](https://gist.githubusercontent.com/xmcladmin/48b78f005e330b8dcaf1eb71cfe55182/raw/step4-layout-modrinth.png)

![Refined Big Picture Mode library view](https://gist.githubusercontent.com/xmcladmin/1343e3af81a728901727c866770c5ee5/raw/926130a716d5fa6a4da2b25ce5e519004210b4b0/library-1200x720.png)

---

## 🛠️ 7. Diagnostic de crash par IA, bissection de mods et finition de la v0.77.1

* **Diagnostic déterministe des crashs client/serveur et bissection de mods par lots ([PR #1918](https://github.com/Voxelum/x-minecraft-launcher/pull/1918), [PR #1916](https://github.com/Voxelum/x-minecraft-launcher/pull/1916), [PR #1915](https://github.com/Voxelum/x-minecraft-launcher/pull/1915))** : L'agent IA de XMCL peut désormais classifier les crashs client et serveur (conflits GPU/shaders, conflits mixin, incompatibilité Java, OOM, configurations/mondes corrompus), rechercher en flux dans de volumineux journaux (`>8 Mio` et `.log.gz`), inspecter les JAR, sauvegarder les mondes et exécuter une recherche dichotomique (bissection) automatisée pour identifier rapidement le mod responsable d'un crash.
* **Actions en vue Modrinth et correction du rognage Notch (v0.77.1, [PR #1929](https://github.com/Voxelum/x-minecraft-launcher/pull/1929))** : Restauration des boutons d'action principaux contextuels (**Exporter le modpack**, **Lancer/Arrêter le serveur**, **Enregistrer le projet Modrinth**) en vue style Modrinth et suppression du rognage des ombres/badges sur les instances de la barre latérale Notch.
* **Défilement virtuel fluide (#1919)** : Suppression des sauts de défilement dans les longues listes virtualisées des Mods et du Marché.
* **Fiabilité de la signalisation multijoueur (v0.77.1, #1926)** : Ignore les réponses WebRTC distantes orphelines ou hors état pour éviter les erreurs de connexion.
* **Nettoyage des profils Java (#1913)** et **Assainissement de la télémétrie (#1917, #1904)** : Permet d'effacer proprement la commande préalable et les options JVM d'un profil Java, et ajoute un assainissement strict à l'export pour la télémétrie de diagnostic.

![Restored Modrinth-style contextual actions in v0.77.1](https://gist.githubusercontent.com/xmcladmin/70ff698b66d9c7685bf8b2641b278c2a/raw/725c5700d5ea3b5471bd0fc9f258adfd49db8def/01-modrinth-modpack-export.png)

---

Merci à tous les contributeurs, traducteurs et joueurs qui participent à faire évoluer XMCL ! Passez à **XMCL v0.77.1** dès aujourd'hui et profitez de toutes ces nouveautés.

</PostDetail>
