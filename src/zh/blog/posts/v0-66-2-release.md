---
date: 2026-08-14
title: "XMCL v0.66.2：更稳健的账号认证、P2P 文件名编码修复与 Web 平台升级"
description: "XMCL v0.66.2 现已发布！了解身份提供商认证修复、微软静默令牌刷新、P2P 联机文件传输编码修复以及 Web 平台的重大升级。"
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
---

<PostDetail>

我们很高兴地宣布 **[XMCL v0.66.2](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.2)** 正式发布！本次维护更新在账号管理、微软身份认证、P2P 联机文件共享和模组拖拽导入等方面带来了关键的稳定性提升，同时也对我们的 Web 基础设施与 Together 平台进行了多项重要架构增强。

:::tip 更新现已可用
**XMCL v0.66.2** 已全面支持 Windows、macOS 和 Linux。你可以通过启动器内置更新器直接升级，或从 [GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.2) 下载，也可通过 [Flathub](https://flathub.org/en/apps/app.xmcl.voxelum) 安装更新。
:::

---

## 1. 账号管理与身份认证加固

继此前对账号和身份子系统进行架构重构之后，v0.66.2 进一步打磨了各类边界情况，提升了所有身份提供商的登录稳定性：

- **认证完成后即时刷新身份信息**：完成身份认证后，账号身份和会话状态现在会立即刷新（[`4a798f4`](https://github.com/Voxelum/x-minecraft-launcher/commit/4a798f45b4e5c4b691f9d97467c3a72a427c1567)）。
- **在账号面板中直接发起提供商认证**：用户现在可以直接在启动器的账号面板内触发身份提供商的认证流程，无需切换界面（[`4afbab8`](https://github.com/Voxelum/x-minecraft-launcher/commit/4afbab87ebbdef7d9fbaa13c3790fc9887ec2286)）。
- **更清晰的缺失游戏档案错误提示**：当使用尚未购买或尚未创建 Minecraft Java 版档案的微软账号登录时，启动器现在会返回规范且友好的错误提示，而不再直接暴露原始 API 堆栈信息（[`fd2c0d1`](https://github.com/Voxelum/x-minecraft-launcher/commit/fd2c0d1f846d1e5f75f438a4e54c5b7e12866ec2)）。
- **登录链路追踪与被动静默令牌刷新**：增强了微软 OAuth 登录流程的链路追踪能力，并将后台静默令牌续期调整为被动、无干扰的生命周期模式（[`f616c6f`](https://github.com/Voxelum/x-minecraft-launcher/commit/f616c6f7dfe696a8d0fb0125081e597ee4dcfb1d)）。

---

## 2. P2P 联机：正确的文件名编码

XMCL 内置的 P2P 联机功能让好友可以通过加密的 WebRTC DataChannel 直接加入局域网世界。在 v0.66.2 中，我们修复了当世界资源包、模组同步载荷或自定义文件的文件名包含 Unicode 或特殊字符时，可能导致传输失败的问题：

- **对共享文件响应头进行文件名编码**：通过 P2P DataChannel 发送的文件传输响应现已严格对文件名标头进行编码（[`bf9bf56`](https://github.com/Voxelum/x-minecraft-launcher/commit/bf9bf56da4a6d63cca309370584e98b2f245adbe)），确保无论文件名采用何种语言或字符，资源都能无缝同步。

---

## 3. 更可靠的拖拽文件导入

通过拖拽导入 `.jar` 模组、整合包（`.mrpack`、CurseForge `.zip`）、资源包和世界存档是 XMCL 的核心特性。

- **Electron 预加载路径解析**：通过安全预加载桥接层解析拖入文件的路径（[`8c002ee`](https://github.com/Voxelum/x-minecraft-launcher/commit/8c002ee8cf35ca5738d777859a5d8a91cf2d014d)），解决了现代 Chromium/Electron 版本中的路径解析不一致问题，确保文件能够被即时识别并导入实例。

---

## 4. Web 基础设施与平台增强

在发布启动器更新的同时，核心维护者 **CI010** 也为官方网站与云服务生态（`xmcl-page`）部署了大量增强功能：

| 领域 | 增强内容 | 带来的提升 |
| :--- | :--- | :--- |
| **OAuth 路由** | 保留语言偏好的回调路由 | 用户完成 OAuth 认证后，会自动平滑跳转回原先选定的语言版本。 |
| **管理控制台** | 二次认证与状态管理 | 新增安全的管理员二次认证、会话续期以及专属控制台返回路径。 |
| **会话水合** | 确定性主题与套餐状态水合 | 修复了 VitePress 组件和服务价格方案之间的 SSR/CSR 水合不一致问题。 |
| **Together 服务** | 计费类型安全与流程打磨 | 强化了 Together 计费集成的类型安全，精简了购买操作，并升级了预发布流水线。 |

---

## 5. 更新日志摘要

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

## 获取更新

- **自动更新**：如果你正在运行 XMCL v0.66.0 或 v0.66.1，启动器将自动提示更新。
- **直接下载**：前往 **[GitHub Releases v0.66.2](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.2)** 获取 Windows、macOS 或 Linux 安装包。
- **Linux Flatpak**：新版构建正在 **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)** 上逐步推送。

</PostDetail>
