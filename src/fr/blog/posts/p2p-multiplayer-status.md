---
date: 2026-07-30
title: "Point de situation : Interruption du service multijoueur P2P et migration du backend"
description: Une explication technique approfondie de l'architecture multijoueur P2P de XMCL, des raisons pour lesquelles les limites de l'API Deno ont causé une panne temporaire, et de notre migration en cours vers Cloudflare Durable Objects.
category: Maintenance
author: BANSAFAn
authorRole: Technical Writer & Contributor
---

<PostDetail>

Un point complet concernant l'interruption temporaire du service multijoueur en ligne Peer-to-Peer (P2P) de XMCL, la façon dont le lanceur interagit avec `xmcl-web-api`, les raisons de l'épuisement des limites de l'API Deno et notre migration backend actuelle.

:::warning AVIS DE SERVICE
**L'hébergement de salons en ligne P2P est temporairement indisponible.**
Lorsque vous tentez de créer ou de rejoindre des salons P2P dans XMCL, vous pouvez rencontrer des erreurs `multiplayer_room_request_failed` ou de connexion WebSocket. Le jeu en réseau local (LAN) et la connexion à des serveurs dédiés restent **100 % fonctionnels**.
:::

## Vue d'ensemble

Au cours des derniers jours, de nombreux joueurs ont signalé que la création ou la connexion à des salons multijoueurs en ligne via XMCL échoue actuellement.

Nous souhaitons faire preuve d'une totale transparence en expliquant comment fonctionne le système multijoueur P2P de XMCL en coulisses, comment le lanceur communique avec notre backend ([`xmcl-web-api`](https://github.com/Voxelum/xmcl-web-api)), pourquoi les changements de quotas de l'offre gratuite de Deno Deploy ont provoqué cette interruption de service, et comment nous y remédions.

---

## Comment fonctionne le multijoueur P2P de XMCL

Le multijoueur P2P de XMCL permet aux joueurs d'héberger des mondes solo Minecraft et de les ouvrir à leurs amis sur Internet **sans redirection de ports, sans hébergement de serveur externe et sans outils VPN tiers comme Hamachi**.

```
+------------------+         Signaling & Ticket Broker        +------------------+
|                  |     (https://api.xmcl.app / Web-API)     |                  |
|  Host Launcher   | <======== WebSocket Control ========> |  Guest Launcher  |
|                  |           (SDP & ICE Exchange)           |                  |
+------------------+                                          +------------------+
         |                                                              |
         +================ Direct P2P WebRTC Connection ===============+
                           (Host-Star DataChannel Mesh)
```

### 1. Architecture du lanceur et `xmcl-web-api`

Le lanceur (`xmcl-electron-app`) utilise `@xmcl/wrtc-multiplayer` et `PeerService` pour gérer le cycle de vie des salons et les connexions pair-à-pair :

- **Création de salon par l'hôte** : L'hôte envoie une requête à `POST /v2/multiplayer/rooms`. Le backend valide le jeton de session XMCL du joueur et émet un ticket d'admission à usage unique valable 5 minutes ainsi qu'une URL WebSocket.
- **Socket de contrôle** : L'hôte ouvre une connexion WebSocket de contrôle persistante (`GET /v2/multiplayer/rooms/:roomId/socket?ticket=...`).
- **Admission des invités** : Les invités demandent un ticket d'admission via `POST /v2/multiplayer/rooms/:roomId/join` et se connectent en WebSocket pour échanger les charges utiles SDP offre/réponse WebRTC et les candidats ICE.
- **DataChannels P2P directs** : Une fois la négociation SDP terminée, les invités ferment leur connexion WebSocket temporaire. Tout le trafic de jeu Minecraft et les transferts de mods/fichiers circulent **directement entre pairs** via des DataChannels WebRTC et un pont de port virtuel local (`http://localhost:25566/files/...`). Le trafic de jeu n'est **jamais** relayé par les serveurs de l'API web.

### 2. Topologie réseau : Maillage en étoile autour de l'hôte

Plutôt que d'obliger chaque invité à se connecter à tous les autres invités, XMCL utilise une **topologie efficace en étoile autour de l'hôte (Host-Star)** :
- L'**hôte** maintient un socket de contrôle persistant pour accepter immédiatement les poignées de main des nouveaux invités.
- Les **invités** établissent des liens WebRTC exclusivement avec l'hôte.
- Les serveurs STUN/TURN (`/rtc/official`) aident à découvrir les adresses IP publiques et à traverser les NAT/routeurs domestiques complexes (via UPnP / NAT-PMP).

---

## La cause racine : Quotas de l'API Deno et épuisement des limites

Notre déploiement public principal de [`xmcl-web-api`](https://github.com/Voxelum/xmcl-web-api) reposait sur **Deno Deploy** (utilisant Deno KV et la signalisation native WebSocket `BroadcastChannel`).

Récemment, Deno a instauré des mises à jour strictes de sa politique de plateforme et réduit les quotas gratuits de Deno Deploy et Deno KV :

1. **Croissance exponentielle des utilisateurs** : Avec l'expansion de la base de joueurs de XMCL, le volume quotidien de créations de salons WebSocket, de tickets d'autorisation et d'échanges de signalisation en temps réel a considérablement augmenté.
2. **Épuisement des quotas** : L'utilisation totale de l'API générée par les sessions multijoueurs P2P actives a **dépassé 100 % de toutes les limites gratuites de Deno**.
3. **Rejet par l'API** : Deno Deploy a commencé à rejeter les requêtes API `/v2/multiplayer/rooms` entrantes et à fermer les connexions WebSocket.

Étant donné que le serveur de signalisation agit comme le « courtier de poignée de main » indispensable pour que les pairs WebRTC échangent leurs candidats ICE et établissent des connexions directes, la création de salons est devenue indisponible dans le monde entier.

---

## Ce que nous faisons : Migration vers Cloudflare Durable Objects

Nous finalisons activement une migration architecturale majeure de [`xmcl-web-api`](https://github.com/Voxelum/xmcl-web-api) de Deno Deploy vers **Cloudflare Workers avec des Durable Objects `MultiplayerRoom`**.

### Pourquoi Cloudflare Durable Objects ?

- **Haute disponibilité mondiale** : Les Durable Objects fournissent des nœuds de signalisation WebSocket avec état et faible latence, distribués mondialement sur le réseau périphérique de Cloudflare.
- **Aucun blocage par quota tiers** : Élimine les limites de débit strictes de l'offre gratuite qui ont interrompu le déploiement Deno.
- **Sécurité renforcée** : Les tickets d'admission (`XMCL_MULTIPLAYER_TICKET_SECRET`) expirent après 5 minutes et la validation à usage unique empêche le détournement de salons.
- **Infrastructure TURN améliorée** : Pools de serveurs relais STUN/TURN étendus pour un taux de réussite accru lors de la traversée NAT.

---

## Que doivent faire les joueurs

:::tip MERCI DE PATIENTER
Nous demandons aimablement à tous les joueurs de **bien vouloir patienter** pendant que nous terminons la migration du backend et déployons la nouvelle infrastructure de signalisation.
:::

Pendant le rétablissement de l'hébergement de salons P2P en ligne :

- 📶 **Jeu en réseau local (LAN)** : Jouer avec des amis sur le même Wi-Fi ou réseau domestique fonctionne via la découverte locale multicast/ssdp et reste **100 % fonctionnel**.
- 🌐 **Serveurs Minecraft dédiés** : Rejoindre des serveurs Minecraft publics ou privés classiques par adresse IP ou nom de domaine n'est **absolument pas affecté**.

---

## Canaux d'annonce

Dès que le nouveau backend Cloudflare Durable Objects sera entièrement déployé et vérifié, **nous annoncerons immédiatement le rétablissement du service** sur nos canaux de communication officiels :

- 📰 **Blog XMCL** : Les mises à jour et analyses post-mortem seront publiées directement ici dans notre journal.
- 💬 **Canaux communautaires** : Les annonces seront publiées sur notre **serveur Discord**.

*(Remarque : Les annonces officielles d'état de service sont publiées sur notre blog et nos réseaux sociaux plutôt que dans les issues du dépôt GitHub).*

Nous vous présentons nos sincères excuses pour la perturbation de vos sessions multijoueurs. Merci pour votre patience, votre soutien et votre compréhension pendant la mise à niveau de notre infrastructure !

</PostDetail>
