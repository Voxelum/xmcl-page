---
date: 2023-12-18
title: "Optimiser XMCL : Utiliser Azure Application Insights et Azure Storage pour une gestion sécurisée des sourcemaps"
description: Optimisez XMCL avec Azure Application Insights et Azure Storage. Découvrez les bonnes pratiques pour les sourcemaps, améliorez le suivi des performances et sécurisez les artefacts de production.
category: Engineering
author: CI010
authorRole: Core Creator & Lead Architect
---

<PostDetail>

Utiliser Azure Application Insights dans Electron avec une configuration de sourcemaps dans Azure Storage Blob.

## Sourcemap et débogage

Dans XMCL, nous avions l'habitude d'inclure les sourcemaps dans le code de production. Grâce au paquet `source-map-support`, la pile d'erreurs (Error stack) devient nettement plus utile pour diagnostiquer les problèmes.

<!-- image of the error stack -->

Nous pouvons savoir directement quelle ligne du code source pose problème.

Cependant, embarquer les sourcemaps en production alourdit notre paquet final. Concrètement, cela **double** la taille du build asar final. En parallèle, nous devons charger les sourcemaps en mémoire, ce qui consomme également beaucoup de mémoire en production. Ce n'est pas idéal. :/

Nous avons donc cherché une approche nous permettant à la fois de conserver une pile d'erreurs complète et lisible, et de retirer les sourcemaps du build de production.

## Azure Application Insights

Le lanceur utilise [Azure Application Insight](https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview) pour la télémétrie. D'après la [documentation officielle](https://learn.microsoft.com/en-us/azure/azure-monitor/app/javascript-sdk-configuration#source-map), il prend en charge la déminification de la pile d'erreurs dans la télémétrie. Cela semble génial, mais nous nous sommes vite heurtés à un problème.

## Le problème

Dans la documentation officielle, l'exemple montre comment faire correspondre une **pile d'erreurs JavaScript de navigateur** minifiée avec la pile d'appels du code source. Une pile d'erreurs JavaScript de navigateur ressemble à ceci :

```
at x (https://xyz.com/path/js/a.js:123:456)
```

Elle commence par un domaine, et Azure peut ignorer le protocole et le domaine, puis utiliser directement le chemin `/path/js/a.js` pour rechercher le fichier `.map` correspondant dans Azure Storage Blob à l'emplacement `<config-container>/path/js/a.js.map`.

Dans le lanceur, notre pile d'erreurs contient toujours le chemin disque complet du fichier js. Cela signifie que le chemin de la pile d'erreurs dépend de l'endroit où l'utilisateur a installé le programme. Exemple :

```
at x (C:\Users\username\x-minecraft-launcher\resources\app.asar\index.js:123:456)
```

Il est impossible de laisser Azure gérer cette correspondance tel quel.

## L'inspiration

Après avoir compris le fonctionnement de la logique de remappage d'Azure, nous avons pensé qu'il fallait trouver un moyen de modifier la pile d'appels pour qu'elle corresponde à ce qu'attend Azure.

C'est `source-map-support` qui m'a donné le déclic.

`source-map-support` fait quelque chose de similaire, sauf qu'il remappe la pile d'appels directement vers le code source. En lisant son code source, nous avons découvert que nous pouvions utiliser l'[API V8 Stack Trace](https://github.com/v8/v8/wiki/Stack-Trace-API) pour transformer la pile au format souhaité.

Tout ce dont nous avons besoin, c'est d'intercepter le processus de génération de la pile d'appels V8 et de remplacer le chemin de fichier absolu par un chemin relatif pointant vers notre sourcemap dans Azure Storage Blob.

## La solution

Le lanceur utilise GitHub Actions pour compiler les artefacts, et nous utilisons le numéro d'exécution GitHub (`run number`) comme numéro de build du lanceur. Nous avons décidé de stocker les sourcemaps de chaque build dans Azure Storage Blob et de faire correspondre la pile d'erreurs via le numéro de build.

Cela signifie que nous stockons le sourcemap comme ceci :

```
<storage-url>/<build_number>/<file>.map
```

et notre pile d'erreurs doit ressembler à ceci :

```
at x (/<build_number>/index.js:123:456)
```

Nous commençons donc par reprendre le code d'interception de `source-map-support` :

```ts
Error.prepareStackTrace = (error, stack) => {
  const name = error.name || 'Error'
  const message = error.message || ''
  const errorString = name + ': ' + message

  const processedStack = []
  for (let i = stack.length - 1; i >= 0; i--) {
    processedStack.push('\n    at ' + wrapCallSite(stack[i]))
  }
  return errorString + processedStack.reverse().join('')
}

```

Dans l'implémentation d'origine, `wrapCallSite` est une fonction complexe qui transforme la pile d'appels vers le code source.

Nous n'avons besoin que d'une version simple :


```ts
const buildNumber = process.env.BUILD_NUMBER
const prefix = `/${buildNumber}`

const wrapCallSite = (frame: any) => {
  if (frame.isNative()) return frame
  frame = cloneCallSite(frame)
  const original = frame.getScriptNameOrSourceURL
  frame.getScriptNameOrSourceURL = function () {
    // substract the path
    let name = original.call(this)
    if (name) {
      name = name.replace(__dirname, prefix)
      name = name.replace(/\\/g, '/')
    }
    return name
  }
  return frame
}
```

La fonction `cloneCallSite` provient de l'implémentation d'origine.

</PostDetail>
