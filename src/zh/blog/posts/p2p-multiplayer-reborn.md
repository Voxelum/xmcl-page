---
date: 2026-08-12
title: "P2P 联机焕然新生：Cloudflare Workers、DPoP 安全认证与零信任隐私"
description: "XMCL 的 P2P 在线联机服务已在 v0.66.0 与 v0.66.1 正式恢复！了解我们基于 Cloudflare Workers 与 Durable Objects 打造的全新后端架构、客户端 DPoP 加密认证以及毫不妥协的零信任隐私设计。"
category: Major Update
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: P2P Architecture & Implementation
    github: https://github.com/ci010
---

<PostDetail>

我们非常高兴地宣布，**P2P 在线联机服务现已在 [XMCL v0.66.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.0) 和 [v0.66.1](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.1) 中正式回归并全面恢复运行**！

在经历因 Deno Deploy 配额耗尽导致的[临时停机](/en/blog/posts/p2p-multiplayer-status)之后，我们从零开始彻底重构了 WebRTC 信令基础设施。新系统基于 **Cloudflare Workers 与 Durable Objects**、客户端 **DPoP 加密认证（RFC 9449）**以及围绕严格**零信任隐私**构建的架构运行。

:::tip 服务状态：在线
**P2P 联机房间托管已全面恢复！**
将启动器更新至 **XMCL v0.66.1 或更高版本**，即可与世界各地的朋友畅享高速、免端口映射的多人联机体验。
:::

## 1. 无缝世界共享强势回归

XMCL 的 P2P 联机功能允许你直接托管单人 Minecraft 世界，通过互联网与好友联机，**无需配置端口映射、架设独立服务器，也无需使用 Hamachi 或 Radmin 等第三方虚拟局域网工具**。

随着 XMCL v0.66.0（全新账号系统、主机星型联机 v2 客户端、房主迁移与断线重连）的发布以及 v0.66.1 的稳定性补丁（P2P 连接修复、DPoP 认证、联机功能接入账号登录），房间创建、WebRTC ICE 候选地址交换以及连接握手比以往更快、更稳定。

---

## 2. 全新后端架构：Cloudflare Workers、Durable Objects 与 `xmcl-web-api`

为取代旧版 Deno Deploy 基础设施，我们将整个后端迁移至 [Cloudflare Workers](https://workers.cloudflare.com/)，并开源了全新的后端仓库：**[`xmcl-web-api`](https://github.com/Voxelum/xmcl-web-api)**。该后端基于 [Hono](https://hono.dev) Web 框架构建。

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

### 生产环境域名拆分

后端以三个独立的 Cloudflare Workers 运行，各司其职并拥有独立域名：

| 域名 | 用途 |
|---|---|
| `api.xmcl.app` | 核心 API：启动器更新、通知、实验性特性开关（flights）、模组翻译 |
| `ai.xmcl.app` | AI 对话补全代理（Agnes） |
| `signaling.xmcl.app` | 联机房间信令（`/v1/multiplayer/*`）与 WebRTC（`/v1/rtc/official`） |

### 为什么选择 Cloudflare Workers 与 Durable Objects？
- **全球低延迟：** 信令交换通过 Cloudflare 全球 300+ 个边缘数据中心路由，最大程度缩短 WebRTC 连接建立耗时。
- **有状态房间对象：** 每个 P2P 房间均由专属的 `MultiplayerRoomObject` Durable Object 实例管理，具备 `master`/`member` 角色划分与带版本号的房间状态快照。一旦房间关闭或所有玩家断开连接，该 Durable Object 就会自动从内存中回收销毁。
- **高可用性：** 内置 DDoS 防护与 Serverless 弹性伸缩确保房间信令不会受到流量高峰或单点故障的影响——彻底根除了导致[上次停机](/en/blog/posts/p2p-multiplayer-status)的 Deno Deploy 配额耗尽问题。

---

## 3. 为什么现在需要账号会话

XMCL 账号系统已在 v0.66.0 中引入（`add account system #1619`）。从 v0.66.1 开始，创建或加入 P2P 在线联机房间**需要登录**轻量级 XMCL Web 账号（`gate multiplayer behind XMCL account login`）。

### 引入账号认证的原因：
1. **防止垃圾滥用与攻击：** 开放的 WebRTC 信令中转服务极易成为自动化僵尸网络、恶意刷房和拒绝服务攻击的目标。账号会话提供了限流与访问控制能力。
2. **加密身份验证：** 账号机制使启动器能够签发经过 DPoP 签名的安全会话令牌，验证房主与访客均为合法客户端。
3. **STUN/TURN 中继管理：** 当严格的 NAT 路由器限制了 P2P 直连时，账号会话可授予经过认证的中继服务器访问权限，保障游戏连接顺畅稳定。

---

## 4. 零信任隐私与安全架构

我们理解引入用户账号可能会引发关于隐私的疑问。因此，我们严格按照**零信任隐私模型（Zero-Trust Privacy Model）**设计了整套认证与会话体系。

| 原则 | 安全保障 |
| :--- | :--- |
| **1. 客户端 DPoP** | 非对称加密私钥仅在你的本地设备生成并保存 *（RFC 9449）*。 |
| **2. 开发者权限** | 对私钥、会话令牌或用户凭据拥有 **零访问权限**。 |
| **3. Cloudflare 托管** | 身份认证与房间信令全部运行在沙盒隔离的 Cloudflare Workers 中。 |
| **4. 阅后即焚房间** | 房间关闭时，Durable Objects 会立即被销毁并从内存清除。 |
| **5. 零数据采集** | 无活动追踪、无 IP 日志留存、绝不将用户数据商业化。 |


### 1. 客户端 DPoP 加密安全（RFC 9449）
XMCL v0.66.1 将 **DPoP（Demonstrating Proof-of-Possession，持有证明）** 实现为 Web 账号会话的客户端认证机制。
- 登录时，启动器会在你的电脑本地生成一对**非对称加密密钥**，私钥永远不会离开你的设备。
- 发送至 `xmcl-web-api` 的每一次 API 请求都会附带由本地私钥签名的 DPoP 证明，从密码学层面将令牌与你的特定设备牢牢绑定。
- **即便会话令牌在传输过程中被截获，缺少你设备上的私钥也完全无法使用。** 这从根本上杜绝了传统的令牌盗用攻击。

### 2. 开发者与管理员零访问权限
- XMCL 核心开发者、服务器管理员和社区版主**对用户私钥或凭据拥有零访问权限**。
- 所有账号认证、令牌签发与校验均**严格运行在 Cloudflare 隔离的 Worker 执行环境中**。任何人工运维人员都无法从运行中的 Worker 提取运行时密钥。

### 3. 基于 Durable Objects 的临时房间信令
- P2P 房间信令数据**仅存在于 Cloudflare Durable Objects 中**——这种按房间分配的有状态实例只在房间活跃期间存在。
- 一旦所有玩家断开连接或房间关闭，该 Durable Object 就会**自动从内存中清除**。会话结束后，不会留下任何房间状态、聊天记录或连接元数据。
- 启动器**不会**维护任何用于存储用户活动日志、连接历史或房间归档的数据库。

### 4. 不采集数据、不追踪活动
- 启动器**不会**收集、抓取、追踪或变现用户的账号数据、IP 地址或游玩习惯。
- XMCL 始终保持 100% 开源，任何人都可以自由审计[启动器源代码](https://github.com/Voxelum/x-minecraft-launcher)以及 [`xmcl-web-api`](https://github.com/Voxelum/xmcl-web-api) 后端仓库。

---

## 5. 如何在 XMCL v0.66.1 中开启 P2P 联机

重新体验 P2P 联机只需不到一分钟：

1. **更新 XMCL：** 下载最新版本（[v0.66.1](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.1)）。
2. **创建 / 登录账号：** 点击右上角的账号菜单，创建或登录一个轻量级 XMCL 账号。
3. **启动你的世界：** 进入任意一个 Minecraft 单人世界。
4. **开启 P2P 房间：** 按 Esc -> 点击 **“对局域网开放 / P2P”** -> 将你的房间链接或二维码分享给好友！

---

## 6. 开源审计与发布链接

我们欢迎安全研究人员与社区开发者检视我们的开源代码库：

- **XMCL 启动器发布版本：** [v0.66.0 更新日志](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.0) | [v0.66.1 更新日志](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.1)
- **Web API 后端仓库：** [github.com/Voxelum/xmcl-web-api](https://github.com/Voxelum/xmcl-web-api)
- **RFC 9449 DPoP 标准：** [OAuth 2.0 Demonstrating Proof-of-Possession](https://datatracker.ietf.org/doc/html/rfc9449)
- **此前停机报告：** [P2P 联机服务临时停机与后端迁移说明](/en/blog/posts/p2p-multiplayer-status)

感谢大家在后端迁移期间的耐心等待。祝游戏愉快！

---
*XMCL 核心团队*

</PostDetail>
