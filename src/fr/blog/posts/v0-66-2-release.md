---
date: 2026-08-14
title: "XMCL v0.66.2 : Authentification de compte renforcée, encodage de fichiers P2P et améliorations de la plateforme web"
description: "XMCL v0.66.2 est disponible ! Découvrez les correctifs clés pour l'authentification des fournisseurs d'identité, le renouvellement silencieux des jetons Microsoft, les transferts de fichiers en multijoueur P2P et les mises à niveau majeures de la plateforme web."
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
---

<PostDetail>

Nous sommes ravis d'annoncer la sortie de **[XMCL v0.66.2](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.2)** ! Cette mise à jour de maintenance apporte des améliorations essentielles de stabilité pour la gestion des comptes, l'authentification Microsoft, le partage de fichiers en multijoueur P2P et l'importation de mods par glisser-déposer, ainsi que d'importantes évolutions architecturales pour notre infrastructure web et la plateforme Together.

:::tip MISE À JOUR DISPONIBLE
**XMCL v0.66.2** est disponible pour Windows, macOS et Linux. Mettez à jour directement via le système de mise à jour intégré du lanceur, téléchargez-le depuis [GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.2) ou installez-le via [Flathub](https://flathub.org/en/apps/app.xmcl.voxelum).
:::

---

## 1. Gestion des comptes et renforcement de l'authentification

À la suite de la refonte architecturale de nos sous-systèmes de compte et d'identité, la v0.66.2 peaufine les cas particuliers et améliore la stabilité de connexion pour tous les fournisseurs d'identité :

- **Actualisation de l'identité après authentification** : Les identités de compte et les états de session s'actualisent désormais immédiatement dès la fin de l'authentification ([`4a798f4`](https://github.com/Voxelum/x-minecraft-launcher/commit/4a798f45b4e5c4b691f9d97467c3a72a427c1567)).
- **Authentification directe des fournisseurs depuis le panneau Compte** : Les utilisateurs peuvent désormais lancer les flux d'authentification des fournisseurs d'identité directement depuis le panneau Compte du lanceur sans changer de contexte ([`4afbab8`](https://github.com/Voxelum/x-minecraft-launcher/commit/4afbab87ebbdef7d9fbaa13c3790fc9887ec2286)).
- **Gestion plus claire des profils manquants** : Lors d'une connexion avec un compte Microsoft qui n'a pas encore acheté ou créé de profil Minecraft Java Edition, le lanceur affiche désormais des messages d'erreur normalisés et compréhensibles plutôt que des traces brutes d'API ([`fd2c0d1`](https://github.com/Voxelum/x-minecraft-launcher/commit/fd2c0d1f846d1e5f75f438a4e54c5b7e12866ec2)).
- **Connexion tracée et renouvellement silencieux passif des jetons** : Suivi amélioré des séquences de connexion Microsoft OAuth, et passage des renouvellements silencieux de jetons en arrière-plan à un cycle de vie passif et non intrusif ([`f616c6f`](https://github.com/Voxelum/x-minecraft-launcher/commit/f616c6f7dfe696a8d0fb0125081e597ee4dcfb1d)).

---

## 2. Multijoueur P2P : Encodage correct des noms de fichiers

Le multijoueur Peer-to-Peer intégré de XMCL permet à vos amis de rejoindre vos mondes LAN directement via des DataChannels WebRTC chiffrés. Dans la v0.66.2, nous avons corrigé un problème où les packs de ressources de monde, les charges utiles de synchronisation de mods et les fichiers personnalisés comportant des caractères Unicode ou spéciaux dans leur nom pouvaient échouer lors du transfert :

- **Réponses de fichiers partagés encodées** : Les réponses de transfert de fichiers sur les DataChannels P2P encodent désormais strictement les en-têtes de noms de fichiers ([`bf9bf56`](https://github.com/Voxelum/x-minecraft-launcher/commit/bf9bf56da4a6d63cca309370584e98b2f245adbe)), garantissant une synchronisation fluide des ressources quels que soient le nommage ou la langue des fichiers.

---

## 3. Importations fiables de fichiers par glisser-déposer

L'importation de mods `.jar`, de modpacks (`.mrpack`, `.zip` CurseForge), de packs de ressources et de sauvegardes de mondes par glisser-déposer est une fonctionnalité clé de XMCL.

- **Résolution des chemins via le preload Electron** : Correction d'une incohérence de résolution de chemin dans les versions modernes de Chromium/Electron en acheminant les chemins des fichiers déposés via notre pont preload sécurisé ([`8c002ee`](https://github.com/Voxelum/x-minecraft-launcher/commit/8c002ee8cf35ca5738d777859a5d8a91cf2d014d)), garantissant que les fichiers sont instantanément reconnus et importés dans les instances.

---

## 4. Améliorations de l'infrastructure web et de la plateforme

En parallèle de la mise à jour du lanceur, le mainteneur principal **CI010** a déployé d'importantes améliorations sur le site officiel et l'écosystème de services cloud (`xmcl-page`) :

| Domaine | Amélioration | Impact |
| :--- | :--- | :--- |
| **Routage OAuth** | Rappels préservant la langue | Les utilisateurs sont redirigés en douceur vers la langue choisie après avoir terminé les flux OAuth. |
| **Console Admin** | Réauthentification et gestion d'état | Ajout d'une réauthentification administrative sécurisée, du renouvellement de session et de chemins de retour dédiés. |
| **Hydratation de session** | Hydratation déterministe du thème et des offres | Correction des divergences d'hydratation SSR/CSR sur les composants VitePress et les offres tarifaires. |
| **Services Together** | Sécurité de typage de facturation et finition du flux | Renforcement de la sûreté des types pour la facturation Together, rationalisation des achats et modernisation des pipelines de préproduction. |

---

## 5. Résumé du journal des modifications

```
🐛 Launcher Bug Fixes (v0.66.2):
- account: refresh identities after authentication (4a798f45)
- account: authenticate providers from account panel (4afbab87)
- auth: normalize missing Minecraft profile errors (fd2c0d1f)
- auth: trace Microsoft login and keep silent refresh passive (f616c6f7)
- multiplayer: encode shared file response names (bf9bf56d)
- import: resolve dropped file paths via preload (8c002ee8)

🌐 Web Platform & Service Updates:
- auth: route OAuth callbacks to saved locale and support admin reauthentication
- session: deterministic theme hydration and Together plan hydration
- billing: type-safe billing integration and refined commercial checkout flow
```

---

## Obtenir la mise à jour

- **Mise à jour automatique** : Si vous utilisez déjà XMCL v0.66.0 ou v0.66.1, le lanceur vous proposera automatiquement de mettre à jour.
- **Téléchargements directs** : Récupérez l'installateur pour Windows, macOS ou Linux sur **[GitHub Releases v0.66.2](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.2)**.
- **Flatpak Linux** : Les paquets mis à jour sont en cours de déploiement sur **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.

</PostDetail>
