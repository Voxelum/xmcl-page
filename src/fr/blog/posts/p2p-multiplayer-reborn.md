---
date: 2026-08-12
title: "Renaissance du multijoueur P2P : Cloudflare Workers, sécurité DPoP et confidentialité Zero-Trust"
description: "Le multijoueur en ligne P2P de XMCL est officiellement rétabli dans les versions v0.66.0 et v0.66.1 ! Découvrez notre nouvelle architecture backend construite sur Cloudflare Workers avec Durable Objects, authentification cryptographique DPoP côté client et confidentialité zero-trust sans compromis."
category: Major Update
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: P2P Architecture & Implementation
    github: https://github.com/ci010
---

<PostDetail>

Nous sommes ravis d'annoncer que le **multijoueur en ligne P2P est officiellement de retour et pleinement opérationnel** dans [XMCL v0.66.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.0) et [v0.66.1](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.1) !

À la suite de l'[interruption temporaire](/en/blog/posts/p2p-multiplayer-status) causée par l'épuisement des quotas Deno Deploy, nous avons entièrement reconstruit notre infrastructure de signalisation WebRTC à partir de zéro. Le nouveau système repose sur **Cloudflare Workers avec Durable Objects**, une **authentification cryptographique DPoP côté client (RFC 9449)** et une architecture conçue autour d'une stricte **confidentialité zero-trust**.

:::tip ÉTAT DU SERVICE : EN LIGNE
**L'hébergement de salons multijoueurs P2P est entièrement rétabli !**
Mettez à jour votre lanceur vers **XMCL v0.66.1 ou une version ultérieure** pour profiter d'un multijoueur rapide et sans redirection de ports avec vos amis dans le monde entier.
:::

## 1. Le retour du partage de monde sans effort

Le multijoueur P2P de XMCL vous permet d'héberger des mondes Minecraft solo et de jouer avec vos amis sur Internet **sans redirection de ports, sans configuration de serveur dédié et sans outils VPN tiers comme Hamachi ou Radmin**.

Avec la sortie de XMCL v0.66.0 (nouveau système de compte, client multijoueur v2 en étoile autour de l'hôte, migration du maître de salon et reconnexion) et les correctifs de stabilité de la v0.66.1 (correction de connexion P2P, authentification DPoP, multijoueur protégé par la connexion au compte), la création de salons, les échanges de candidats ICE WebRTC et les poignées de main de connexion sont plus rapides et plus fiables que jamais.

---

## 2. Nouvelle architecture backend : Cloudflare Workers, Durable Objects et `xmcl-web-api`

Pour remplacer l'ancienne infrastructure Deno Deploy, nous avons migré l'ensemble de notre backend vers [Cloudflare Workers](https://workers.cloudflare.com/) et publié en open-source le tout nouveau dépôt backend : **[`xmcl-web-api`](https://github.com/Voxelum/xmcl-web-api)**. Le backend est construit sur le framework web [Hono](https://hono.dev).

```
+---------------------------+                                     +---------------------------+
|                           |       signaling.xmcl.app            |                           |
|   Host XMCL Launcher     | <==== WebSocket + DPoP Auth ====>   |   Guest XMCL Launcher     |
|   (Local DPoP Key Pair)  |    (Durable Object per Room)        |   (Local DPoP Key Pair)   |
+---------------------------+                                     +---------------------------+
             |                                                                 |
             +=================== Direct WebRTC P2P Connection ===============+
                              (Encrypted Host-Star DataChannel)
```

### Séparation des domaines en production

Le backend fonctionne sous forme de trois Cloudflare Workers indépendants, chacun doté de son propre domaine :

| Domaine | Rôle |
|---|---|
| `api.xmcl.app` | API principale : mises à jour du lanceur, notifications, déploiements, traductions de mods |
| `ai.xmcl.app` | Proxy de complétions de chat IA (Agnes) |
| `signaling.xmcl.app` | Signalisation des salons multijoueurs (`/v1/multiplayer/*`) et WebRTC (`/v1/rtc/official`) |

### Pourquoi Cloudflare Workers et Durable Objects ?
- **Faible latence mondiale :** Les échanges de signalisation transitent par les plus de 300 centres de données périphériques de Cloudflare dans le monde, réduisant les temps d'établissement des connexions WebRTC.
- **Objets de salon avec état :** Chaque salon P2P est géré par une instance dédiée de Durable Object `MultiplayerRoomObject` avec des rôles `master`/`member` et des instantanés d'état de salon versionnés. Lorsqu'un salon ferme ou que tous les joueurs se déconnectent, le Durable Object est automatiquement évincé de la mémoire.
- **Haute disponibilité :** La protection DDoS intégrée et la scalabilité serverless garantissent que la signalisation des salons ne souffre jamais de pics de trafic ou de points de défaillance uniques — éliminant l'épuisement de quota Deno Deploy à l'origine de la [panne précédente](/en/blog/posts/p2p-multiplayer-status).

---

## 3. Pourquoi une session de compte est désormais requise

Le système de compte XMCL a été introduit dans la v0.66.0 (`add account system #1619`). À partir de la v0.66.1, héberger ou rejoindre des salons multijoueurs P2P en ligne **nécessite de se connecter** à un compte web XMCL léger (`gate multiplayer behind XMCL account login`).

### Les raisons de l'authentification par compte :
1. **Prévention du spam et des abus :** Les courtiers de signalisation WebRTC ouverts sont vulnérables aux botnets automatisés, au spam de salons et aux attaques par déni de service. Les sessions de compte offrent une limitation de débit et un contrôle d'accès.
2. **Vérification cryptographique d'identité :** Les comptes permettent au lanceur d'émettre des jetons de session sécurisés signés par DPoP pour vérifier que les hôtes et les invités sont des clients légitimes.
3. **Gestion des relais STUN/TURN :** Lorsque les connexions P2P directes sont bloquées par des routeurs NAT stricts, les sessions de compte accordent un accès authentifié aux relais pour maintenir une connexion fluide.

---

## 4. Architecture de confidentialité Zero-Trust et sécurité

Nous comprenons que l'introduction de comptes utilisateurs soulève des questions de confidentialité. Nous avons conçu notre système d'authentification et de session selon un strict **modèle de confidentialité Zero-Trust**.

| Principe | Garantie de sécurité |
| :--- | :--- |
| **1. DPoP côté client** | Clés cryptographiques privées générées et stockées uniquement sur votre appareil *(RFC 9449)*. |
| **2. Accès développeur** | **Zéro accès** aux clés privées, jetons de session ou identifiants utilisateurs. |
| **3. Géré par Cloudflare** | L'authentification et la signalisation des salons s'exécutent dans des Cloudflare Workers isolés. |
| **4. Salons éphémères** | Les Durable Objects sont immédiatement détruits et évincés dès la fermeture des salons. |
| **5. Aucune collecte de données** | Zéro suivi d'activité, zéro journalisation d'adresses IP et zéro monétisation des données. |


### 1. Sécurité cryptographique DPoP côté client (RFC 9449)
XMCL v0.66.1 implémente **DPoP (Demonstrating Proof-of-Possession)** comme mécanisme d'authentification côté client pour les sessions de compte web.
- Lorsque vous vous connectez, votre lanceur génère une **paire de clés cryptographiques asymétriques** localement sur votre ordinateur. La clé privée ne quitte jamais votre appareil.
- Chaque requête API envoyée à `xmcl-web-api` inclut une preuve DPoP signée par votre clé privée locale, liant cryptographiquement le jeton à votre appareil spécifique.
- **Même si un jeton de session était intercepté en transit, il serait totalement inutilisable sans la clé privée de votre appareil.** Cela élimine les attaques traditionnelles par vol de jeton.

### 2. Zéro accès pour les développeurs et modérateurs
- Les développeurs principaux de XMCL, les administrateurs serveur et les modérateurs **n'ont AUCUN accès aux clés privées ni aux identifiants des utilisateurs**.
- Toute l'authentification des comptes, l'émission et la validation des jetons s'exécutent **strictement dans l'environnement d'exécution isolé de Cloudflare Workers**. Aucun opérateur humain ne peut extraire les secrets d'exécution d'un Worker actif.

### 3. Signalisation de salon éphémère via Durable Objects
- Les données de signalisation des salons P2P résident **exclusivement dans Cloudflare Durable Objects** — des instances avec état, par salon, qui n'existent que tant que le salon est actif.
- Lorsque tous les joueurs se déconnectent ou qu'un salon est fermé, le Durable Object est **automatiquement évincé de la mémoire**. Aucun état de salon, historique de discussion ou métadonnée de connexion ne persiste après la fin d'une session.
- Le lanceur ne maintient **aucune** base de données stockant des journaux d'activité utilisateur, des historiques de connexion ou des archives de salons.

### 4. Aucune collecte de données ni suivi d'activité
- Le lanceur ne collecte, ne moissonne, ne suit et ne monétise **PAS** les données de compte utilisateur, les adresses IP ou les habitudes de jeu.
- XMCL reste 100 % open-source, permettant à quiconque d'auditer à la fois le [code source du lanceur](https://github.com/Voxelum/x-minecraft-launcher) et le dépôt backend [`xmcl-web-api`](https://github.com/Voxelum/xmcl-web-api).

---

## 5. Comment commencer à jouer en P2P dans XMCL v0.66.1

Reprendre le multijoueur P2P prend moins d'une minute :

1. **Mettez à jour XMCL :** Téléchargez la dernière version ([v0.66.1](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.1)).
2. **Créez un compte / Connectez-vous :** Cliquez sur le menu de compte dans le coin supérieur droit et créez un compte XMCL léger.
3. **Lancez votre monde :** Démarrez n'importe quel monde solo Minecraft.
4. **Ouvrez un salon P2P :** Appuyez sur Échap -> Cliquez sur **« Ouvrir au réseau local / P2P »** -> Partagez votre lien de salon ou votre QR code avec vos amis !

---

## 6. Vérification open-source et liens des versions

Nous invitons les chercheurs en sécurité et les développeurs de la communauté à inspecter notre code open-source :

- **Versions du lanceur XMCL :** [Notes de version v0.66.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.0) | [Notes de version v0.66.1](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.1)
- **Dépôt backend Web API :** [github.com/Voxelum/xmcl-web-api](https://github.com/Voxelum/xmcl-web-api)
- **Norme DPoP RFC 9449 :** [OAuth 2.0 Demonstrating Proof-of-Possession](https://datatracker.ietf.org/doc/html/rfc9449)
- **Rapport de panne précédent :** [Interruption du service multijoueur P2P et migration du backend](/en/blog/posts/p2p-multiplayer-status)

Merci pour votre patience durant la migration du backend. Bon jeu !

---
*L'équipe principale de XMCL*

</PostDetail>
