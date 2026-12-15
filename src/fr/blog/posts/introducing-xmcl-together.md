---
date: 2026-08-14
title: "Présentation de XMCL Together : L'histoire derrière notre vision, notre infrastructure cloud et l'hébergement intelligent"
description: "D'une soirée de lycée où un modpack a refusé de se lancer avec des amis jusqu'à notre nouvelle plateforme cloud Together. Découvrez notre histoire, les 4 offres d'hébergement, l'architecture de paiement à l'usage et notre garantie open-source."
category: Major Update
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
---

<PostDetail>

> *« La meilleure configuration Minecraft, ce sont les amis avec qui vous jouez. »*

Aujourd'hui, nous sommes ravis de dévoiler **[XMCL Together](https://xmcl.app/en/together/)** — une plateforme cloud et de services en ligne spécialement conçue pour résoudre la partie la plus difficile de Minecraft moddé : **jouer réellement avec ses amis sans friction, sans crash et sans coûts de serveur gaspillés.**

Dans cet article, nous partageons l'histoire à l'origine de XMCL, l'architecture technique qui propulse Together, nos 4 offres de services flexibles et notre engagement indéfectible envers le cœur libre et gratuit de XMCL.

---

## 1. L'histoire de XMCL : La soirée où nous n'avons jamais pu jouer

Je me souviens encore d'une soirée au lycée.

Un ami et moi voulions jouer à un modpack ensemble. À l'époque, peu de lanceurs rendaient l'installation de mods facile. J'étais sur Windows, mon ami était sur Mac, et j'avais à peine touché à Minecraft sur macOS. La simple installation de Forge engendrait problème sur problème.

Je l'ai aidé à dépanner à distance pendant trois heures interminables. Versions, chemins de fichiers, environnements Java, journaux de compilation Forge — tout ce qui pouvait mal tourner a mal tourné. Lorsque le jeu fut enfin installé et prêt, la soirée était presque terminée.

**Mais nous n'avons toujours pas pu jouer.**

Le logiciel de réseau local virtuel que nous utilisions refusait de se connecter. Lorsqu'une liaison finissait par s'établir, la latence était injouable et la connexion coupait sans cesse. Épuisé après des heures de débogage, mon ami a perdu tout enthousiasme et a abandonné pour la soirée.

Ce soir-là, je me suis fait une promesse en silence : **un jour, je créerais un lanceur.** Il ne se contenterait pas de rendre l'installation et la gestion des modpacks faciles — il résoudrait une fois pour toutes le problème de jouer avec ses amis.

À l'université, cette idée est devenue **XMCL**.

---

## 2. Quatre offres conçues pour chaque taille de groupe

Que vous hébergiez un monde décontracté depuis votre PC de jeu ou que vous gériez un serveur de modpack dédié 24h/24 et 7j/7, XMCL Together propose quatre formules adaptées :

<BlogTierCards />

### 1. Together Home — 2,99 $ / mois
Conçu pour les joueurs qui hébergent des mondes directement sur leur propre ordinateur. Lorsque la traversée NAT P2P directe échoue à cause de pare-feux de routeur stricts ou d'un NAT de classe opérateur (CGNAT) de votre FAI, Together Home achemine automatiquement le trafic via **plus de 300 points de relais Cloudflare dans le monde**.
- **20 Go de relais haut débit inclus** (couvre généralement ~65 heures de sessions à 3 joueurs ; seulement 0,08 $ / Go au-delà).
- **Assistant IA Modpack offert** pour diagnostiquer les crashs au démarrage et les conflits de configuration.

### 2. Together Camp — 4 $ / mois (Base) + 0,06 $ / heure d'exécution
Un serveur cloud léger, idéal pour 2 à 4 amis jouant en vanilla+, vanilla avec shaders ou avec des modpacks légers :
- **4 Gio de RAM haute fréquence** et **2 / 4 cœurs vCPU**.
- **32 Gio de stockage NVMe persistant** avec sauvegardes automatiques du monde.

### 3. Together Lodge — 6 $ / mois (Base) + 0,09 $ / heure d'exécution *(Recommandé)*
Notre offre la plus équilibrée, calibrée spécifiquement pour 4 à 6 amis jouant à des modpacks lourds classiques (All the Mods, FTB, Create, Vault Hunters) :
- **6 Gio de RAM haute fréquence** et **3 / 6 cœurs vCPU**.
- **48 Gio de stockage NVMe persistant**.

### 4. Together Village — 8 $ / mois (Base) + 0,12 $ / heure d'exécution
Une infrastructure haute capacité pour 6 à 10 amis, de gros modpacks techniques/magiques, de l'automatisation à forte densité d'entités et la génération de dimensions personnalisées :
- **8 Gio de RAM haute fréquence** et **4 / 8 cœurs vCPU**.
- **64 Gio de stockage NVMe persistant**.

---

## 3. La philosophie de serveur « Pay-As-You-Play » (Paiement à l'usage)

Les hébergeurs de serveurs Minecraft traditionnels vous enferment dans des abonnements mensuels 24h/24 coûteux — même lorsque votre groupe ne joue que quelques heures le week-end.

Avec **XMCL Together Camp, Lodge et Village**, vous ne payez jamais pour le temps d'inactivité :
1. **Frais de base réduits** : Conserve indéfiniment l'adresse de votre serveur, l'installation de votre modpack, vos fichiers de sauvegarde et la configuration de votre monde.
2. **Calcul facturé uniquement en ligne** : Allumez le serveur lorsque vos amis se rassemblent et ne payez que les heures réellement exécutées (0,06 $ – 0,12 $ / h).
3. **Pause instantanée** : Lorsque tout le monde se déconnecte, mettez le serveur en pause en un seul clic. La facturation à l'heure s'arrête immédiatement.

---

## 4. Copilote IA de diagnostic et de modpacks offert

Faire tourner un serveur avec plus de 200 mods ne devrait pas nécessiter un diplôme en informatique. Chaque formule Together inclut un accès offert à notre **Copilote IA de diagnostic** :
- **Analyse des journaux de crash** : Collez ou analysez automatiquement les rapports de crash pour identifier les identifiants de mods en conflit ou les entités de blocs corrompues en quelques secondes.
- **Résolution des dépendances** : Signale automatiquement les mods de bibliothèques manquants (ex. Cloth Config, Architectury, Curios).
- **Optimisation JVM du serveur** : Recommande les paramètres de ramasse-miettes optimaux (drapeaux d'Aikar / G1GC / ZGC) en fonction de la RAM allouée.

---

## 5. Garantie 100 % gratuit et open-source

Nous tenons à être parfaitement clairs : **XMCL restera toujours 100 % gratuit et open-source.**

- Le lanceur autonome ne nécessite **aucun compte et aucun abonnement** pour être utilisé.
- La gestion locale des instances, le téléchargement de mods depuis Modrinth/CurseForge, l'installation de shaders et le multijoueur P2P direct gratuit ne seront jamais verrouillés derrière un mur payant.
- Les services Together existent uniquement pour financer et pérenniser les coûts réels d'infrastructure : bande passante des relais mondiaux haut débit, calcul cloud dédié et quotas de jetons IA.

---

## 6. Ingénierie de la plateforme web et de l'authentification

Sous le capot, l'architecte principal **CI010** a déployé d'importantes mises à jour d'infrastructure pour rendre la console web Together à toute épreuve :

- **Routage OAuth avec langue mémorisée** : Lors de l'authentification via des fournisseurs d'identité tiers, les utilisateurs sont automatiquement redirigés vers la langue sélectionnée (`/uk/`, `/de/`, `/fr/`, `/en/`).
- **Réauthentification administrative** : Garanties de sécurité dédiées permettant une validation instantanée de la session et des opérations de console sécurisées.
- **Hydratation déterministe du thème et des offres** : Élimination du scintillement d'état client/serveur sur les comparatifs tarifaires et les widgets du tableau de bord.
- **Conformité RGPD et paiements** : Mentions de confidentialité RGPD européennes entièrement localisées et politiques juridiques transparentes.

---

## Découvrez Together dès aujourd'hui

Prêt à démarrer votre prochaine aventure moddée ?

👉 **[Découvrir XMCL Together et les offres serveur](https://xmcl.app/en/together/)**  
👉 **[Lire l'histoire complète de XMCL](https://xmcl.app/en/together/story)**  
👉 **[Rejoindre la discussion sur Discord](https://discord.gg/W5XVwYY7GQ)**

</PostDetail>
