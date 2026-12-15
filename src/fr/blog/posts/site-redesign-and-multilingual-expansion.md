---
date: 2026-10-29
title: "Mise à jour majeure du site web XMCL : Nouveau portail de documentation, 22 langues et refonte de l'interface"
description: "Un tour d'horizon complet de la récente refonte du site web XMCL : portail de documentation technique cyberpunk, 22 langues avec localisation intégrale du catalogue de fonctionnalités, drapeaux vectoriels et optimisation des performances."
category: Announcement
author: BANSAFAn
cover: /blog/new-language-selector.png
---

<PostDetail>

Nous sommes ravis de dévoiler l'une des mises à jour les plus importantes du site officiel **XMCL** ! Au cours des deux derniers commits, le site a bénéficié d'une refonte visuelle majeure de ses composants principaux, d'une extension de la prise en charge linguistique à 22 langues, d'un tout nouveau portail de documentation technique cyberpunk, ainsi que d'importantes améliorations de performances et de stabilité.

Voici un aperçu détaillé de toutes les nouveautés, améliorations et réarchitectures.

---

## 1. Tout nouveau portail de documentation interactif

Le portail de documentation a été entièrement repensé avec une esthétique sombre cyberpunk technique inspirée des terminaux :

![New XMCL Documentation Hub](/blog/doc-hub-redesign.png)

### Principales améliorations :
* **Esthétique de spécification technique cyberpunk** : Des arrière-plans sombres à fort contraste, des grilles lumineuses et des étiquettes à chasse fixe offrent une véritable sensation de centre de commande de lanceur.
* **Barre de requête terminal `query-docs`** : Une interface de recherche interactive façon ligne de commande avec raccourci global `Ctrl + K`.
* **Drapeaux rapides interactifs** : Des filtres directs tels que `--install`, `--modloaders`, `--together`, `--ai-models`, `--p2p-lan`, `--custom-skins` et `--diagnostics` permettent d'accéder instantanément aux guides ciblés.
* **Architecture modulaire épurée** :
  * `01 / Getting Started` — Installation, mises à jour, mode hors ligne, authentification Microsoft et migration de disque.
  * `02 / Game Management & Mods` — Isolation des instances, chargeurs de mods, apparence et thèmes CSS, prise en charge manette Big Picture et configuration de l'assistant IA.
  * `03 / Multiplayer & Diagnostics` — XMCL Together, multijoueur LAN P2P sans IP publique, analyse des crashs et journaux de jeu.
* **Guides complets d'intégration IA** : Documentation étape par étape pour configurer l'assistant IA intégré Agnes, les fournisseurs LLM cloud (Google Gemini, OpenAI GPT) et les modèles locaux via Ollama et LM Studio.

---

## 2. Expansion linguistique mondiale : 22 langues et localisation complète des fonctionnalités

XMCL rassemble les passionnés de Minecraft à travers le monde. Nous avons élargi notre couverture internationale en ajoutant **6 nouvelles langues demandées** :
* 🇹🇷 **Turc (`tr`)** — Traduction complète de l'interface, des guides et du catalogue de fonctionnalités.
* 🇻🇳 **Vietnamien (`vi`)** — Localisation vietnamienne intégrale.
* 🇮🇳 **Hindi (`hi`)** — Prise en charge dédiée pour la communauté indienne.
* 🇧🇩 **Bengali (`bn`)** — Documentation et guides d'instances localisés.
* 🇮🇩 **Javanais (`jv`)** — Localisation régionale authentique pour l'Indonésie.
* 🐱 **LOLCAT (`lol`)** — Le dialecte félin adoré de la communauté (`Mod Boss`, `World Map & Chunk Slicer`, `Built-in AI Robo-Cat` !).

![Complete Features Catalog Localization](/blog/i18n-blog-banner.png)

### Localisation complète du catalogue de fonctionnalités :
Les **22 cartes de flux de travail**, groupes, pastilles de statut et boutons d'interface ont été minutieusement traduits pour chaque nouvelle langue ajoutée.

---

## 3. Sélecteur de langue repensé et navigation supérieure

Remplaçant le menu déroulant classique, le nouveau sélecteur de langue est désormais une fenêtre modale flottante et interactive :

![New Language Selector with Vector SVG Flags](/blog/new-language-selector.png)

### Points forts :
* **Recherche instantanée de langue** : Un champ de recherche filtre les 22 langues par nom natif, nom anglais ou code régional en temps réel.
* **Drapeaux vectoriels SVG** : Des graphismes vectoriels nets remplacent les emojis et balises textuelles, garantissant un rendu impeccable sur tous les écrans haute densité (HiDPI).
* **Conservation de la route et de l'ancre** : Changer de langue conserve votre page active et votre section de documentation sans vous rediriger vers la page d'accueil.
* **Accessibilité au clavier** : Prise en charge complète de la fermeture rapide via `Escape` et gestion fluide du focus.
* **Séparateurs mathématiquement équilibrés** : Les séparateurs de la barre de navigation supérieure ont été alignés avec une symétrie optique (`22px` de hauteur) et de subtils halos cyberpunk en mode sombre.

---

## 4. Architecture du blog et routage linguistique intelligent

![Ukrainian Blog Bilingual Side Box](/blog/uk-bilingual-widget.png)

* **Flux mondial universel** : L'onglet blog est désormais actif dans les 22 langues du site.
* **Repli intelligent des articles** : Les visiteurs des versions ukrainienne et russe bénéficient en priorité des traductions ukrainiennes, tandis que les visiteurs internationaux voient les articles en anglais avec un repli propre.
* **Encadré latéral bilingue dédié** : Le blog ukrainien dispose d'un indicateur latéral informant les lecteurs des publications bilingues (UA + EN).
* **Bannières localisées dans la langue maternelle** : Les lecteurs internationaux en allemand, français, espagnol, chinois, turc, etc. bénéficient de bannières d'information utiles rédigées dans leur propre langue.
* **Expérience anglaise épurée** : Pour les lecteurs anglophones, les avis superflus sont automatiquement masqués pour un confort de lecture optimal.

---

## 5. Optimisation des performances et nettoyage de la dette technique

* **Largest Contentful Paint (LCP) accéléré** : Suppression de l'animation CSS initiale `opacity: 0` sur le visuel principal et application de `fetchpriority="high"` aux graphismes prioritaires.
* **Zéro erreur console** : Désactivation des requêtes de télémétrie Application Insights sur les environnements de développement `localhost`, éliminant les erreurs 400.
* **Résolution des avertissements de portée `[intlify]`** : Mise à jour de tous les appels `useI18n` pour utiliser explicitement la portée globale.

---

Merci à toute la communauté pour son soutien à XMCL ! Si vous souhaitez contribuer aux traductions ou proposer de nouvelles fonctionnalités, rejoignez-nous sur [GitHub](https://github.com/Voxelum/x-minecraft-launcher).

</PostDetail>
