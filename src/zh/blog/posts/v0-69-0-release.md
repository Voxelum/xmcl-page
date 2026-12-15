---
date: 2026-09-06
title: "XMCL v0.69.0：专注模式卡片自定义、光影与资源包分组、断点续装以及抗时钟偏移认证"
description: "XMCL v0.69.0 正式发布！深入解析核心更新：可自定义专注模式面板、光影与资源包分组、渐进式断点续装、Forge 残留输出自愈、DPoP 时钟偏移容错、存档预览恢复以及非阻塞蓝图加载。"
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
---

<PostDetail>

我们很高兴地宣布 **[XMCL v0.69.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.69.0)** 正式发布！本次更新带来了实例面板的个性化定制工作流、海量光影与资源包库的便捷分组管理、坚如磐石的网络与安装容错能力，以及深层次的加密认证加固。

:::tip 更新现已可用
**XMCL v0.69.0** 已支持 Windows、macOS 和 Linux。你可以通过启动器内置更新器直接升级，从 **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.69.0)** 下载独立安装包，或通过 **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)** 获取更新。
:::

---

## 🚀 1. 新功能与工作流增强

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       XMCL v0.69.0 Highlight Overview                       │
├─────────────────────────────────────────────────────────────────────────────┤
│  🎯 Focus Mode Personalization ──► Hide, restore & drag-reorder cards       │
│  📁 Pack Grouping Folders       ──► Organize hundreds of Shaders & Textures │
│  🔄 Resumable Installs          ──► Progressive recovery from network drops │
│  🛡️ DPoP Clock Skew Tolerance   ──► Flawless auth despite desynced clocks   │
│  ⚡ Non-Blocking Blueprints     ──► Zero UI freezes during instance parsing │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 🎯 可自定义的专注模式卡片（[#1745](https://github.com/Voxelum/x-minecraft-launcher/pull/1745) / [`06df494`](https://github.com/Voxelum/x-minecraft-launcher/commit/06df494e6264ef29168f5769971e05117380f2d3)）
专注模式旨在为你的 Minecraft 实例打造清爽、无干扰的驾驶舱视图。在 v0.69.0 中，你现在可以完全掌控面板布局：
* **拖拽排序**：自由调整各类卡片（模组统计、快捷操作、世界存档、服务器状态、游戏截图）的排列顺序，贴合你的使用习惯。
* **隐藏与恢复组件**：隐藏平时很少用到的卡片，让界面保持极简，随时可在视图自定义器中一键恢复。
* **持久化布局**：你的自定义卡片排布会自动跨会话、跨实例保存。

### 📁 资源包与光影包分组管理（[`30b9f92`](https://github.com/Voxelum/x-minecraft-launcher/commit/30b9f92441064ef972ff8798a4d157170515f149)）
管理庞大的材质与光影收藏如今变得毫不费力：
* **自定义分类分组**：为你的光影包（例如 *路径追踪*、*高性能*、*电影级*）和资源包（例如 *高清原版*、*奇幻风*、*界面美化*）创建专属文件夹分组。
* **批量操作**：轻松启用、禁用或筛选整个分类，再也不用在几百个 `.zip` 文件的扁平列表里没完没了地翻找。

### 📊 关联式运行时遥测（[`4b0a80c`](https://github.com/Voxelum/x-minecraft-launcher/commit/4b0a80c6252da833660ace1a3e7f37ecaff07278)）
为了更快速地诊断复杂的启动与运行崩溃，经过用户主动授权的匿名遥测事件现已支持跨生命周期阶段关联。这使得我们的自动诊断副驾驶在严格遵循隐私规范的前提下，能够更精准地定位故障点（例如区分模组加载器引导崩溃与显卡光影驱动故障）。

---

## 🐛 2. 深度解析：错误修复与容错能力提升

### 🔄 渐进式可续传实例安装（[`df78c00`](https://github.com/Voxelum/x-minecraft-launcher/commit/df78c00fc8569012695e285c46569e68bd76b109)）
包含数千个资源文件和数十个大型依赖项的重度整合包，很容易因为网络闪断或误关窗口而中断。现在，安装流水线已升级为**全面支持渐进式断点续装**：
* 下载进度会写入可校验的状态日志。
* 若中途中断，恢复安装时会自动校验已下载文件的哈希值，并从断点处无缝继续，彻底避免重复下载与流量浪费。

### 🔧 Forge 残留损坏输出自动修复（[`24f2d7e`](https://github.com/Voxelum/x-minecraft-launcher/commit/24f2d7ed6056e8843c53a5d328902c5572c74992)）
当 Forge 安装在中途失败（例如在繁重的 Forge 处理器步骤中出错或突然断电）时，残留的损坏中间 `.jar` 文件可能会导致后续安装一直失败。XMCL 现已能够主动识别陈旧损坏的 Forge 处理器输出、自动清理异常缓存并顺利完成安装。

### 🛡️ DPoP 认证时钟偏移自动恢复（[`1cdbf88`](https://github.com/Voxelum/x-minecraft-launcher/commit/1cdbf880089a72306bed0d20c756062062daee73)）
XMCL 采用现代 **DPoP（Demonstrating Proof-of-Possession，持有证明）** 加密令牌实现零信任 API 安全。此前，如果用户的系统时钟与标准 NTP 时间偏差超过几分钟，认证服务器会因时间戳过期而拒绝令牌。现在，XMCL 会根据服务端响应头动态测算时钟偏移量并自动校准令牌签发时间，即使在系统时间不准确的设备上也能顺畅完成认证。

### 🖼️ 恢复世界存档预览图与截图（[`c4821c8`](https://github.com/Voxelum/x-minecraft-launcher/commit/c4821c82d66886e6e54e1982b022ece516212a75)）
修复了世界存档缩略图（`icon.png`）在存档管理标签页中无法正常渲染的问题。现在，存档预览图可通过缓存图像流可靠加载。

### ⚡ 非阻塞蓝图加载（[`60af87f`](https://github.com/Voxelum/x-minecraft-launcher/commit/60af87f2a85db4160a03e159001e41cce875e7c4)）
实例蓝图模板的解析已迁移至后台工作线程。处理大型蓝图时不再阻塞主线程执行，也不会导致界面切换卡顿。

### 🛍️ 市场项目导航修复（[`328f6e0`](https://github.com/Voxelum/x-minecraft-launcher/commit/328f6e0f0cd3e92d6aeff4d6a3931799800bce1a)）
解决了 Modrinth/CurseForge 市场浏览器中，从部分被省略的项目页面返回时可能导致历史导航状态错乱的路由 Bug。

### 🧪 Node.js 22 LTS 核心测试套件稳定性提升（[`b4ccd5d`](https://github.com/Voxelum/x-minecraft-launcher/commit/b4ccd5d6a2ca21debbbbbe6dc3b3169d842dd929)）
重构了内部单元测试与集成测试框架，全面兼容 Node.js 22 LTS 运行时环境，进一步提升了 CI/CD 构建可靠性与持续测试速度。

---

## 📦 3. 提交摘要

| 提交 | 分类 | 说明 |
| :--- | :--- | :--- |
| [`06df494`](https://github.com/Voxelum/x-minecraft-launcher/commit/06df494e6264ef29168f5769971e05117380f2d3) | Feature | 支持在专注模式中自定义、隐藏、恢复及拖拽排序卡片（[#1745](https://github.com/Voxelum/x-minecraft-launcher/pull/1745)） |
| [`30b9f92`](https://github.com/Voxelum/x-minecraft-launcher/commit/30b9f92441064ef972ff8798a4d157170515f149) | Feature | 支持对资源包与光影包进行分组管理 |
| [`4b0a80c`](https://github.com/Voxelum/x-minecraft-launcher/commit/4b0a80c6252da833660ace1a3e7f37ecaff07278) | Feature | 跨执行阶段关联运行时遥测事件 |
| [`df78c00`](https://github.com/Voxelum/x-minecraft-launcher/commit/df78c00fc8569012695e285c46569e68bd76b109) | Bug Fix | 支持渐进式与断点续传的实例安装 |
| [`24f2d7e`](https://github.com/Voxelum/x-minecraft-launcher/commit/24f2d7ed6056e8843c53a5d328902c5572c74992) | Bug Fix | 自动从残留损坏输出中恢复 Forge 安装 |
| [`1cdbf88`](https://github.com/Voxelum/x-minecraft-launcher/commit/1cdbf880089a72306bed0d20c756062062daee73) | Bug Fix | DPoP 加密认证支持时钟偏移自动恢复 |
| [`c4821c8`](https://github.com/Voxelum/x-minecraft-launcher/commit/c4821c82d66886e6e54e1982b022ece516212a75) | Bug Fix | 恢复世界存档缩略图与截图预览 |
| [`60af87f`](https://github.com/Voxelum/x-minecraft-launcher/commit/60af87f2a85db4160a03e159001e41cce875e7c4) | Bug Fix | 实现非阻塞蓝图加载，避免主进程卡顿 |
| [`328f6e0`](https://github.com/Voxelum/x-minecraft-launcher/commit/328f6e0f0cd3e92d6aeff4d6a3931799800bce1a) | Bug Fix | 修复被省略市场项目的返回导航问题 |
| [`b4ccd5d`](https://github.com/Voxelum/x-minecraft-launcher/commit/b4ccd5d6a2ca21debbbbbe6dc3b3169d842dd929) | Bug Fix | 提升 Node.js 22 LTS 环境下的核心测试套件稳定性 |

---

## 💬 反馈与社区

遇到问题或有新功能建议？
* 💬 加入 **[Discord](https://discord.gg/W5XVwYY7GQ)** 参与讨论。
* 🐛 前往 **[GitHub Issues](https://github.com/Voxelum/x-minecraft-launcher/issues)** 反馈 Bug 或提交功能请求。

祝你在 **XMCL v0.69.0** 中畅快创造与游玩！🚀

</PostDetail>
