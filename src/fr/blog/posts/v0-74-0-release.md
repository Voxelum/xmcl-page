---
date: 2026-11-28
title: "XMCL v0.74.0 : Mises à jour par mod, traduction IA des packs de shaders, réparation automatique de build, regroupement automatique de dossiers et profils Java"
description: "XMCL v0.74.0 est disponible ! Découvrez les raccourcis de mise à jour et de version par mod, la traduction IA pour les fichiers de langue des packs de shaders, la réparation automatique des builds d'instances, la personnalisation et le regroupement automatique de dossiers, les profils Java avec installateur intégré, une couverture à 100 % sur les 27 langues et des correctifs clés de stabilité."
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
cover: https://github.com/user-attachments/assets/2b0f0f08-1b8c-4fd3-8b49-380d6a2a60f6
---

<PostDetail>

Nous sommes ravis d'annoncer la sortie officielle de **[XMCL v0.74.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.74.0)** ! Cette version apporte des améliorations majeures de confort pour les amateurs de modpacks comme pour les utilisateurs avancés : mises à jour et changements de version par mod en un clic, traduction par IA des fichiers de langue des packs de shaders, réparation automatique de build pour les instances cassées, dossiers d'instances personnalisables avec regroupement automatique, tout nouveau système de profils Java avec installateur intégré et couverture de traduction à 100 % sur les 27 langues prises en charge par le lanceur.

:::tip MISE À JOUR DISPONIBLE
**XMCL v0.74.0** est disponible sur Windows, macOS et Linux. Mettez à jour directement via le système de mise à jour intégré du lanceur, téléchargez les installateurs autonomes depuis **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.74.0)** ou mettez à jour via **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 🔄 1. Raccourcis de mise à jour et de version par mod

Gérer les mises à jour dans les grandes instances moddées est désormais plus rapide et beaucoup plus précis ([PR #1874](https://github.com/Voxelum/x-minecraft-launcher/pull/1874)) :

* **Bouton de mise à jour individuelle** : Après avoir lancé **Vérifier les mises à jour**, chaque mod disposant d'une mise à jour affiche un bouton **Mettre à jour le mod** directement sur son icône. Un clic ouvre la fenêtre de confirmation limitée uniquement aux fichiers de ce mod, tout en préservant les autres mises à jour en attente.
* **Raccourci direct « Changer de version »** : Un bouton dédié **Changer de version** à côté de l'interrupteur d'activation ouvre directement l'onglet **Versions** du fournisseur (pour les mods liés à Modrinth comme à CurseForge), même lorsque ce mod est déjà sélectionné.
* **Interrupteur d'activation compact** : L'interrupteur des mods installés a été affiné (`39 × 24 px` au lieu de `52 × 32 px`) pour des listes de mods plus nettes et plus denses.

![Per-mod update button over mod icon and Change version shortcut beside the enable switch](https://raw.githubusercontent.com/Voxelum/x-minecraft-launcher/6cc558ee564cdfd92eb106a4bc2b2a36771b32a4/mod-row-actions.png)

![Single-mod update confirmation dialog](https://raw.githubusercontent.com/Voxelum/x-minecraft-launcher/6cc558ee564cdfd92eb106a4bc2b2a36771b32a4/update-mod.png)

![Change version shortcut opening Versions tab directly](https://raw.githubusercontent.com/Voxelum/x-minecraft-launcher/6cc558ee564cdfd92eb106a4bc2b2a36771b32a4/change-version.png)

---

## 🌐 2. Traduction IA pour les fichiers de langue des packs de shaders

Vous souhaitez lire les paramètres complexes de vos shaders dans votre langue maternelle ? XMCL v0.74.0 introduit un flux de traduction IA intégré pour les fichiers `.lang` à l'intérieur des packs de shaders installés ([PR #1871](https://github.com/Voxelum/x-minecraft-launcher/pull/1871)) :

* **Analyse Zip sans extraction** : Lancez **« Traduire les fichiers de langue par IA »** directement depuis le menu engrenage de n'importe quel pack de shaders. XMCL analyse `lang/*.lang` et `shaders/lang/*.lang` dans l'archive `.zip` sans avoir besoin d'extraire le pack.
* **Réutilise votre fournisseur IA configuré** : Traduit par lots en parallèle en utilisant le point de terminaison IA, le modèle et la clé API déjà configurés dans les Paramètres (les clés API restent en sécurité dans le processus principal et ne sont jamais exposées au moteur de rendu).
* **Formatage et fusion sécurisés** : Protège automatiquement les codes couleur/formatage Minecraft (`§`/`&`), les marqueurs (`%s`, `%1$s`, `%%`) et les retours à la ligne littéraux `\n`, tout en préservant les commentaires, le BOM, les fins de ligne, l'ordre des clés et les traductions manuelles existantes.
* **Écriture atomique avec retour arrière** : Écrit l'archive mise à jour de façon atomique via un fichier temporaire et un échange de sauvegarde — en cas d'erreur, votre pack de shaders d'origine est restauré intact.

![AI Shader Pack Language Translation Dialog](https://github.com/user-attachments/assets/2b0f0f08-1b8c-4fd3-8b49-380d6a2a60f6)

---

## 🛠️ 3. Réparation automatique de build

Diagnostiquer et réparer des modpacks cassés devient nettement plus simple grâce au nouveau flux **Réparation automatique de build** ([PR #1873](https://github.com/Voxelum/x-minecraft-launcher/pull/1873)) :

* **Accessible exactement là où vous en avez besoin** : Lancez la réparation automatique directement depuis le menu contextuel de l'instance, le menu du bouton Lancer sur l'accueil ou la boîte de dialogue d'erreur de crash lorsque le lancement échoue.
* **Analyse automatisée des dépendances et des crashs** : Analyse votre instance pour repérer les dépendances de mods manquantes ou incompatibles, examine les rapports de crash et propose des actions de réparation automatiques en un clic pour faire redémarrer proprement votre modpack.

![Automatic Build Repair menu entry](https://github.com/user-attachments/assets/8451868c-9d33-43d1-a542-bf422d1018e9)

![Automatic Build Repair dialog](https://github.com/user-attachments/assets/bfcab048-b341-4a56-a55d-82e2a608d982)

---

## 📁 4. Personnalisation des dossiers et regroupement automatique

Garder des dizaines d'instances Minecraft organisées devient sans effort grâce à la **Personnalisation des dossiers et au regroupement automatique** ([PR #1850](https://github.com/Voxelum/x-minecraft-launcher/pull/1850)) :

* **Regroupement automatique** : Organisez automatiquement vos instances dans des dossiers soignés selon des critères tels que la version de Minecraft ou le chargeur de mods, pour garder votre barre latérale ordonnée à mesure que votre bibliothèque grandit.
* **Style personnalisé des dossiers** : Personnalisez les dossiers d'instances avec des noms, des couleurs et une présentation visuelle sur mesure directement depuis la barre latérale du lanceur.

#### Démo vidéo de la personnalisation et du regroupement automatique des dossiers :
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/16cad80b-2e92-430b-838a-97d832b69c8c" type="video/mp4">
  Your browser does not support the video tag.
</video>

![Folder customization and auto-group view](https://github.com/user-attachments/assets/3f2d721f-5121-4a25-b920-a0b54d07dd8b)

![Folder auto-group settings](https://github.com/user-attachments/assets/90a94dbe-5801-47a7-801b-00155c72e00c)

![Folder customization options](https://github.com/user-attachments/assets/4655c7d9-b89a-40f2-8d2d-2079a7149d1e)

---

## ☕ 5. Profils Java et installateur Java intégré

La version 0.74.0 refond entièrement la gestion des environnements d'exécution Java avec les **Profils Java** et un **Installateur Java** dédié ([PR #1859](https://github.com/Voxelum/x-minecraft-launcher/pull/1859)) :

* **Arguments de lancement par profil** : Créez des profils Java distincts, chacun avec sa propre `Prepend Command` et ses `JVM Options` personnalisées.
* **Nouvelle fenêtre d'installateur Java** : Parcourez et installez manuellement des versions précises de Java directement dans XMCL, choisissez votre fournisseur Java préféré et bénéficiez du nouvel installateur d'archives pour les installations automatiques.
* **Vérification des mises à jour Java au lancement** : Vérifie automatiquement les mises à jour Java lors du lancement d'une instance.
* **Paramètres Java plus clairs** : Bouton **Paramètres Java** dédié dans la barre latérale des paramètres, listes Java installées triées par version, badges clairs indiquant si un environnement a été installé par XMCL ou importé, espacement amélioré de la barre mémoire et nettoyage automatique sur disque lors de la suppression des environnements installés par le lanceur.
* **Correctif Java hérité sous Linux** : Correction de l'échec d'installation de l'ancienne version Java (`Java 8.0.202` fournie par Mojang) sous Linux.

![Java Settings and Profiles](https://github.com/user-attachments/assets/696101d9-b44e-427c-aec8-7cd94c17f1af)

![Built-in Java Installer window](https://github.com/user-attachments/assets/20eb8fdd-3a5c-44d7-9dd6-cc344648e930)

![Java update notification and profile indicator](https://github.com/user-attachments/assets/3e047421-6f9e-4c61-8b6f-dc89e724ca19)

---

## 🌍 6. Couverture de localisation à 100 % sur les 27 langues

Grâce à un formidable effort de localisation de la communauté ([PR #1849](https://github.com/Voxelum/x-minecraft-launcher/pull/1849), [PR #1855](https://github.com/Voxelum/x-minecraft-launcher/pull/1855)) :

* **Les 27 langues prises en charge par le lanceur** atteignent désormais **100 % de couverture de traduction**.
* **Typographie et traductions polonaises (#1855)** : Mise à jour des traductions polonaises et des polices Roboto intégrées afin que les caractères latins étendus comme `ą` et `ę` s'affichent nettement partout.

---

## 🐛 7. Correctifs et améliorations de confort

* **Désactivation sécurisée des extensions (#1846)** : Désactiver un addon de mod ne désactive désormais **que les mods explicitement sélectionnés** — évitant que XMCL ne désactive silencieusement des mods parents requis (tels que Terramity ou Sophisticated Storage) au risque de perdre des données de monde.
* **Tailles des panneaux divisés persistantes (#1863)** : Les barres de redimensionnement (comme celle entre la liste des mods et les filtres) mémorisent désormais leur largeur entre les navigations et les redémarrages.
* **Temps de jeu lisible (#1854)** : Le temps de jeu d'une instance s'affiche désormais proprement en heures et minutes (ex. `1 heure 20 minutes` au lieu de `1.33 hours`).
* **Formatage de date selon la locale système (#1858)** : Les dates affichées respectent désormais le format régional de votre système d'exploitation indépendamment de la langue de l'interface (ex. `15.11.2026` avec des paramètres régionaux `pl-PL` et une interface `en-US`).
* **Correction de l'erreur 153 des vidéos YouTube intégrées (#1865)** : Correction de `Video player configuration error 153` sur les pages de description de modpacks contenant des vidéos YouTube intégrées.
* **Repli d'image sur les cartes de recherche CurseForge (#1868)** : Conserve les URL originales de logo/galerie CurseForge comme repli automatique lorsque les miniatures CDN plus petites renvoient une erreur `404`.
* **Détection des GPU hybrides sous Linux (#1864)** : Correction de la détection du GPU dédié sur les configurations Linux hybrides (testé sur AMD + AMD et Intel + NVIDIA).
* **Stabilité des sauvegardes (`d29c6998`)** : Gère correctement les racines de lecteurs Windows et assure un vidage propre des archives lors de la création de sauvegardes.
* **Correction du défilement du panneau de mise à jour (#1844)** : Empêche la liste virtualisée de fichiers dans la fenêtre de mise à jour d'instance de rétrécir et de tronquer des lignes.
* **Affichage des erreurs du service serveur (#1847)** : Affiche clairement les échecs de préparation et d'action du service serveur dans l'interface au lieu d'échouer silencieusement.
* **Correctif du paquet Unzip (#1867)** : Préparation d'un paquet npm corrigé pour `@xmcl/unzip`.

![Fixed embedded YouTube player on modpack pages](https://github.com/user-attachments/assets/df74bcaf-d4f2-42ef-8a07-6befc630236b)

---

Un immense merci à tous les contributeurs, traducteurs et testeurs qui ont rendu **XMCL v0.74.0** possible ! Mettez à jour dès aujourd'hui et profitez d'une expérience Minecraft encore plus fluide.

</PostDetail>
