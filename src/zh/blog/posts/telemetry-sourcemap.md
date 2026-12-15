---
date: 2023-12-18
title: "优化 XMCL：利用 Azure Application Insights 与 Azure Storage 实现安全的 Sourcemap 管理"
description: 借助 Azure Application Insights 和 Azure Storage 优化 XMCL。了解 Sourcemap 最佳实践、提升性能监控能力，并保障生产环境构建产物的安全。
category: Engineering
author: CI010
authorRole: Core Creator & Lead Architect
---

<PostDetail>

在 Electron 应用中使用 Azure Application Insights，并结合 Azure Storage Blob 配置 Sourcemap。

## Sourcemap 与调试

在 XMCL 中，我们过去曾将 Sourcemap 直接随生产代码一同打包发布。配合 `source-map-support` 包，错误堆栈变得极具参考价值，能够大大加速问题排查。

<!-- image of the error stack -->

我们可以直接定位到源代码中出错的具体行号。

然而，在生产环境中附带 Sourcemap 会让最终安装包体积急剧膨胀——基本上会让最终的 asar 构建体积**翻倍**。同时，运行时还需要将 Sourcemap 加载到内存中，这在生产环境下也会消耗大量内存。这显然不够理想。:/

因此，我们开始寻找一种既能保留完整清晰的错误堆栈，又能在生产构建中移除 Sourcemap 的解决方案。

## Azure Application Insight

启动器使用 [Azure Application Insight](https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview) 进行遥测。根据[官方文档](https://learn.microsoft.com/en-us/azure/azure-monitor/app/javascript-sdk-configuration#source-map)，它支持在遥测数据中反混淆错误堆栈。这听起来很棒，但我们很快遇到了一个难题。

## 遇到的问题

在官方文档中，示例演示的是将压缩后的**浏览器 JavaScript 错误堆栈**映射回源代码调用栈。浏览器中的 JavaScript 错误堆栈格式如下：

```
at x (https://xyz.com/path/js/a.js:123:456)
```

它以域名开头，Azure 可以直接忽略协议和域名，用路径 `/path/js/a.js` 去 Azure Storage Blob 中查找对应的 `.map` 文件，即 `<config-container>/path/js/a.js.map`。

但在桌面启动器里，我们的错误堆栈始终包含 JS 文件的完整本地磁盘路径——也就是说，路径取决于用户把程序安装在了哪里。例如：

```
at x (C:\Users\username\x-minecraft-launcher\resources\app.asar\index.js:123:456)
```

这样的路径根本无法让 Azure 直接完成映射。

## 灵感来源

理解了 Azure 重映射的底层逻辑后，我们想到可以主动修改调用栈的格式，使其适配 Azure 的解析规则。

`source-map-support` 给了我启发。

`source-map-support` 做的事情非常相似，只不过它是把调用栈映射回源码位置。阅读其源码后我们发现，可以借助 [V8 Stack Trace API](https://github.com/v8/v8/wiki/Stack-Trace-API) 将堆栈改造成我们需要的格式。

我们要做的，就是拦截 V8 的堆栈生成过程，把其中的绝对文件路径替换为指向 Azure Storage Blob 中对应 Sourcemap 的相对路径。

## 解决方案

启动器通过 GitHub Actions 构建发布产物，我们使用 GitHub 的 run number 作为启动器的构建号（build number）。我们决定将每次构建生成的 Sourcemap 上传并存入 Azure Storage Blob，按构建号来映射错误堆栈。

也就是说，Sourcemap 的存储路径形如：

```
<storage-url>/<build_number>/<file>.map
```

而我们的错误堆栈格式则应为：

```
at x (/<build_number>/index.js:123:456)
```

因此，我们先从 `source-map-support` 中借鉴了堆栈拦截代码：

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

在原始实现中，`wrapCallSite` 是一个将调用栈转换回源码的复杂函数。

而我们只需要一个精简版本：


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

其中的 `cloneCallSite` 直接沿用原始实现即可。

</PostDetail>
