---
date: 2026-07-11
title: "XMCL est désormais vérifié sur Flathub !"
description: "Nous sommes ravis d'annoncer que XMCL a reçu son badge de vérification officiel sur Flathub. Découvrez notre parcours pour vérifier l'application et configurer les métadonnées."
category: Announcement
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: VolodiaKraplich
    role: Flatpak & Metadata Packaging
    gitlab: https://gitlab.com/VolodiaKraplich
---

<PostDetail>

Nous sommes ravis d'annoncer que **XMCL** est désormais officiellement vérifié sur **Flathub** ! Vous verrez désormais le badge bleu de vérification à côté de notre lanceur sur la boutique.

👉 Retrouvez-nous ici : **[app.xmcl.voxelum sur Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**

## Notre parcours vers la vérification

Nous n'avions pas pu passer l'étape auparavant car plusieurs éléments manquaient, mais nous avons trouvé la solution, et maintenant — bonjour la vérification !

Obtenir la vérification sur Flathub nécessite de prouver la propriété du domaine associé à l'identifiant d'application (App ID). Comme notre App ID est `app.xmcl.voxelum`, nous devions démontrer le contrôle de notre domaine et répondre à certaines vérifications de métadonnées exigées par le validateur AppStream moderne de Flathub.

Voici ce que nous avons résolu pour y parvenir :

### 1. Vérification de la propriété du domaine
Flathub valide les développeurs en recherchant un jeton de vérification unique à une URL sécurisée spécifique. Nous avons ajouté notre jeton de vérification dans le répertoire `.well-known/` de notre site officiel (`xmcl.app`) :
- URL : `https://xmcl.app/.well-known/org.flathub.VerifiedApps.txt`

Une fois le jeton déployé sur le site, Flathub a immédiatement vérifié le domaine `xmcl.app`.

### 2. Amélioration des métadonnées AppData / AppStream
Pour respecter les normes de qualité strictes de Flathub, nous avons mis à jour la description de l'application et les règles de métadonnées dans `app.xmcl.voxelum.metainfo.xml` :
- **Résumé clair** : Nous avons simplifié le résumé de l'application en **« Play and manage Minecraft »** (moins de 35 caractères, non technique, sans articles ni mention redondante du nom de l'application).
- **Mise à jour des visuels** : Nous avons remplacé toutes les anciennes captures d'écran du paquet de métadonnées par de nouveaux clichés en haute résolution de la dernière interface XMCL, mettant en avant notre gestionnaire multi-instances, l'explorateur de modpacks, le téléchargeur de mods, le tableau de bord des serveurs et le flux de création de jeu.

## Ce que cela signifie pour vous

La coche bleue sur Flathub signifie que vous pouvez télécharger et mettre à jour XMCL en toute confiance, en sachant que le paquet Flatpak est vérifié et maintenu par l'équipe de développement officielle.

Merci à toute la communauté pour votre soutien continu !

</PostDetail>
