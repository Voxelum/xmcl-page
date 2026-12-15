---
date: 2026-12-10
title: "XMCL v0.76.0 : Personnalisation du thème dans tout le lanceur, mise en page style Modrinth et import app.db, dossiers multi-répertoires, bac à sable OS et profils partageables"
description: "XMCL v0.76.0 est arrivé ! Découvrez la personnalisation du thème à l'échelle du lanceur, la personnalisation complète de la barre latérale avec dossiers encoche (notch), l'import Modrinth app.db et la mise en page optionnelle style Modrinth, les dossiers de jeu liés multi-répertoires, le bac à sable système pour les processus, les liens de profils de modpacks partageables, le partage de packs de shaders traduits, les cartes de versions compactes et l'architecture d'agent IA nouvelle génération dans le processus principal."
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
cover: /blog/v0-76-0/settings-sidebar.png
---

<PostDetail>

Nous sommes ravis d'annoncer **[XMCL v0.76.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.76.0)** ! Cette mise à jour majeure marque un bond extraordinaire en matière de personnalisation visuelle, d'interopérabilité entre lanceurs, de sécurité et de partage : thématisation complète du lanceur, barre latérale à placement libre et dossiers encoche (notch), import natif des profils Modrinth `app.db` avec vue d'instance optionnelle style Modrinth, dossiers de jeu liés multi-répertoires avec résolution des doublons, isolation des processus Minecraft au niveau du système d'exploitation, liens de profils de modpacks partageables avec synchronisation amont, partage de packs de shaders traduits, cartes de versions compactes et une architecture d'agent IA entièrement repensée dans le processus principal.

:::tip MISE À JOUR DISPONIBLE
**XMCL v0.76.0** est disponible pour Windows, macOS et Linux. Mettez à jour directement via le système de mise à jour intégré du lanceur, téléchargez les installateurs depuis **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.76.0)** (y compris l'aperçu expérimental Windows DeskGap) ou mettez à jour via **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 🎨 1. Personnalisation du thème dans tout le lanceur et interface unifiée

Personnalisez XMCL de fond en comble grâce au tout nouveau **système de thèmes à l'échelle du lanceur** ([PR #1895](https://github.com/Voxelum/x-minecraft-launcher/pull/1895)) :

* **Contrôles de thème complets** : Personnalisez les couleurs et surfaces visuelles sur l'ensemble du lanceur, avec la possibilité de réinitialiser proprement tout le thème ou des sections individuelles.
* **Correctifs visuels du thème clair** : Les effets d'arrière-plan Particules et Halo ont été corrigés pour être aussi nets en mode clair qu'en mode sombre.
* **Interface unifiée et accès Big Picture** : Navigation de modpacks, tri des versions et flux d'installation peaufinés ; ajout de boutons rapides pour le mode Big Picture dans la barre système et la zone de notification ; option pour ouvrir les nouvelles instances en vue étendue ou en vue Focus ; et correction des icônes d'import Prism, des versions NeoForge et des fichiers parasites non liés aux sauvegardes dans les dossiers de mondes.

![XMCL v0.76.0 Launcher-Wide Theme Customization](/blog/v0-76-0/settings-theme.png)

#### Démo de personnalisation du thème à l'échelle du lanceur :
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/680e93c1-4b4d-4b08-ba75-74759d4bada0" type="video/mp4">
  Your browser does not support the video tag.
</video>

#### Démo de l'interface améliorée et de la navigation de modpacks :
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/b52a77f1-2d69-4a86-90a6-a407313f899c" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## 📌 2. Personnalisation complète de la barre latérale, placement libre et dossiers encoche (Notch)

Prenez le contrôle total de votre barre de navigation ([PR #1894](https://github.com/Voxelum/x-minecraft-launcher/pull/1894)) :

* **Placement libre** : Réorganisez et personnalisez librement les éléments de la barre latérale selon votre façon de jouer.
* **Prise en charge des dossiers encoche (Notch)** : Regroupez et accédez à vos dossiers d'instances via une élégante disposition en encoche directement depuis la barre latérale.
* **Finition de la barre latérale (`0e2208fb`)** : Bordures par défaut plus propres, bouton retour aligné au bord et section dédiée aux actions rapides.

![XMCL v0.76.0 Sidebar Style & Notch Customization](/blog/v0-76-0/settings-sidebar.png)

#### Démo vidéo de la personnalisation de la barre latérale et des dossiers encoche :
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/3975d5d8-6a84-46e2-8da0-6fb9634d733b" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## 🧩 3. Import de profils Modrinth `app.db` et mise en page optionnelle style Modrinth

Passer de Modrinth App à XMCL — ou simplement préférer sa disposition — devient transparent ([PR #1898](https://github.com/Voxelum/x-minecraft-launcher/pull/1898)) :

* **Import SQLite `app.db` direct** : Les versions récentes de Modrinth App stockent les métadonnées des profils dans SQLite (`app.db`) plutôt que dans `profile.json`. XMCL lit désormais directement `app.db` (en lecture seule via `node:sqlite`), en prenant en charge aussi bien l'ancien schéma `profiles` que les nouveaux schémas `instances` + `instance_content_sets` + `instance_links` — important noms, icônes, versions Minecraft et chargeurs, liens de modpacks et empreintes/ID par fichier tout en conservant le repli sur `profile.json`.
* **Vue d'instance optionnelle style Modrinth** : Activez **« Vue d'instance style Modrinth »** dans **Paramètres → Disposition de l'interface** (désactivée par défaut) pour remplacer l'en-tête d'instance par une bannière compacte façon Modrinth (icône, nom, puces de version/temps de jeu, Lancer, paramètres) et une barre d'onglets unifiée (**Aperçu, Mods, Packs de ressources, Packs de shaders, Sauvegardes**).

| Disposition par défaut | Disposition style Modrinth (Onglet Mods) |
| :---: | :---: |
| ![Default XMCL layout](https://gist.githubusercontent.com/awesomeshot5051/9d5094e36655d9d1af71f336398445d1/raw/596ea7fdd9e2b1bfaa2f73586ab9e6ef9d0ce7fe/layout-off.png) | ![Modrinth-style instance layout](https://gist.githubusercontent.com/awesomeshot5051/9d5094e36655d9d1af71f336398445d1/raw/ea0b8cb8ed90c9af22fe6c4a4c674a610dd39462/layout-on-mods.png) |

---

## 📂 4. Dossiers de jeu liés multi-répertoires et résolution des doublons

La gestion d'instances réparties sur plusieurs disques ou répertoires externes est désormais intégrée ([PR #1899](https://github.com/Voxelum/x-minecraft-launcher/pull/1899)) :

* **Prise en charge multi-répertoires** : Liez simultanément plusieurs dossiers de jeu externes et conservez leurs instances indexées dans XMCL sans devoir déplacer des gigaoctets de fichiers sur un même disque.
* **Résolution intelligente des doublons** : Lorsque l'analyse des répertoires liés détecte des instances qui se chevauchent ou en double, XMCL propose une interface claire de résolution pour vous laisser le contrôle total.

![Multi-directory linked game folders](https://github.com/user-attachments/assets/2e0ea036-9cbb-49ee-a8b2-9ccd8b51ea1f)

![Duplicate resolution prompt](https://github.com/user-attachments/assets/cdab2283-aae4-4672-a1d2-e9a6cd526b18)

---

## 🛡️ 5. Bac à sable système (OS) pour les processus Minecraft

La sécurité franchit une étape majeure avec le **bac à sable de processus au niveau du système d'exploitation** activable à la demande, propulsé par `xmcl-sandbox-napi` (`d5edf5db`) :

* **Isolation native par plateforme** :
  * **Windows** : AppContainer
  * **macOS** : Seatbelt
  * **Linux** : Bubblewrap
* **Paramètre global optionnel** : Désactivé par défaut (`enableSandbox`), prêt à être activé dans les Paramètres dès que vous souhaitez une isolation supplémentaire pour des mods ou modpacks non vérifiés.
* **Gestion intelligente de l'exécution** : Redirige automatiquement les répertoires temporaires JNA/LWJGL/Netty, isole les variables d'environnement hôtes, vérifie les binaires plateforme via SHA-256 et prévient les conflits avec `prependCommand`/shell.

![Multi-Directory Storage, OS Process Sandbox & API Environment Settings](/blog/v0-76-0/settings-multi-dir.png)

---

## 🔗 6. Liens de profils de modpacks partageables et synchronisation amont

Partager des modpacks personnalisés avec des amis devient considérablement plus simple (`2ae587ca`, `559b9f95`, `d1376a9c`, `0704c657`) :

* **Liens de profil partageables et synchronisation amont** : Générez un lien partageable pour votre profil de modpack et permettez à vos amis de rester synchronisés avec les mises à jour amont.
* **Collage unifié depuis le presse-papiers** : Copier un lien de profil partagé puis donner le focus à XMCL ouvre automatiquement la boîte de dialogue **Ajouter une instance** pré-liée au profil amont.
* **Onglet Profils partagés Together** : Listez, réutilisez et supprimez les profils partagés de votre compte directement depuis l'onglet **Together**.

![XMCL Together Workspace with Shared Profiles Tab](/blog/v0-76-0/together-profiles.png)

---

## 🌐 7. Partage de packs de shaders traduits et cartes de versions compactes

Deux améliorations soignées pour la gestion de contenu :

* **Packs de shaders traduits partageables et badge « Traduit » ([PR #1896](https://github.com/Voxelum/x-minecraft-launcher/pull/1896))** :
  * Dans la continuité du traducteur IA de shaders de la v0.74.0, vous pouvez désormais choisir de **partager les packs de shaders traduits** dans le dossier partagé global via lien matériel (avec repli automatique sur une copie inter-volumes).
  * Les packs traduits embarquent `xmcl.translation.json`, héritent des métadonnées Modrinth/CurseForge (icône, titre, description) du pack source par SHA-1, affichent une puce dédiée **« Traduit »** et apparaissent proprement aux côtés du ZIP d'origine sans l'écraser.
* **Cartes de versions compactes sur une seule ligne ([PR #1897](https://github.com/Voxelum/x-minecraft-launcher/pull/1897))** :
  * Les longues listes de versions Minecraft sur les pages de détails des mods, packs de ressources, shaders et datapacks n'étirent plus les cartes verticalement. Les cartes restent compactes sur une ligne avec un badge de dépassement `+N` et une infobulle fluide au survol affichant la liste complète des versions.

![Translated shader pack with badge and inherited metadata](https://github.com/user-attachments/assets/a6d9ba8b-78a3-4b95-af28-3a0bb1e04691)

![Share translated shader pack option in AI translate dialog](https://github.com/user-attachments/assets/0b4acd48-e3a6-4b64-b038-fbd0f02d7855)

![Shader pack detail panel listing both source and translated ZIPs](https://github.com/user-attachments/assets/a3581fcc-1b7e-410f-996b-c22124f8cb5b)

---

## 🤖 8. Architecture d'agent IA nouvelle génération dans le processus principal et outils développeurs

* **VFS à 4 outils façon Shadow et agent dans le processus principal ([PR #1893](https://github.com/Voxelum/x-minecraft-launcher/pull/1893))** :
  * Refactorisation de l'agent IA intégré de XMCL sur un moteur centré sur le processus principal avec 4 outils de base (`read`, `write`, `search`, `invoke_tool`), ressources virtuelles (`v:*`), compétences de flux intégrées (`v:skills/`), annulation en une étape via `vfs_rollback`, confirmations de risque sensibles aux arguments, `fetch` sur liste autorisée avec injection d'identifiants dans le processus principal, et couche d'outils unifiée de 67 commandes partagée entre l'agent intégré et MCP externe (supprimant plus de 8 400 lignes de code dupliqué).
* **Bascule API Staging en mode Développeur ([PR #1890](https://github.com/Voxelum/x-minecraft-launcher/pull/1890))** :
  * Les développeurs et testeurs peuvent désormais basculer entre les environnements API `production` et `staging` sous **Mode Développeur** avec des emplacements de trousseau isolés, un cache de déploiements isolé, un redémarrage en un clic et un badge `STAGING` clair dans la barre système.

---

## 🐛 9. Correctifs clés et améliorations de stabilité

* **Correctif des identifiants de fichiers CurseForge à 8 chiffres (#1891)** : Correction de la génération d'URL de repli (`Math.floor(id / 1000)` / `id % 1000`) pour les ID de fichiers CurseForge dépassant 8 chiffres, évitant les échecs d'installation HTTP 403.
* **Synchronisation des options globales de lancement (#1892)** : Correction du problème où `SettingGlobal` et `SettingJava` écrasaient mutuellement leurs modifications de `prependCommand` et `vmOptions` au démontage.
* **Finition de la disposition Modrinth et de l'interface Marché (`5beada57`, `8a93680e`, `d3cee97a`, `002628dc`, `8eaab557`, `bb5e2808`)** : Report des Teleports d'en-tête pour éviter les crashs de changement de route, harmonisation des hauteurs et espacements de la barre d'onglets, correction des actions sur les mods locaux uniquement, remontée de la réparation automatique d'instance dans le menu principal et actualisation immédiate de l'accès à l'agent IA lors des changements d'abonnement Together.
* **Renforcement Runtime, Java et WebGL (`f029cddf`, `5b4f03da`, `fc7ec65a`, `49434b92`)** : Isolation des téléchargements intermédiaires et descripteurs d'archives unzip, ajout de la récupération de lien de lancement EISDIR, nouvelles tentatives sur expiration lors de la détection Java Windows, gestion propre des échecs de création de contexte WebGL dans SkinView/Halo et sécurisation des chemins d'erreur de télémétrie.
* **Tous les contributeurs GitHub (#1887) et i18n sur 29 langues (`06974cea`)** : Affiche tous les contributeurs GitHub au-delà de la limite API par défaut de 30 entrées et met à jour les chaînes de profils partagés dans les 29 langues.

---

Merci à toute la communauté XMCL qui a construit, testé, traduit et peaufiné **XMCL v0.76.0** ! Mettez à jour dès aujourd'hui et profitez des nouvelles fonctionnalités.

</PostDetail>
