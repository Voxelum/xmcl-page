---
date: 2026-07-30
title: "状态更新：P2P 联机服务临时停机与后端迁移说明"
description: 深入解析 XMCL P2P 联机架构的技术细节、Deno API 配额限制导致本次临时中断的原因，以及我们正在进行的 Cloudflare Durable Objects 后端迁移工作。
category: Maintenance
author: BANSAFAn
authorRole: Technical Writer & Contributor
---

<PostDetail>

本文深入说明 XMCL 点对点（P2P）在线联机服务临时中断的情况，包括启动器如何与 `xmcl-web-api` 交互、Deno API 配额耗尽的原因，以及我们当前正在进行的后端迁移。

:::warning 服务公告
**P2P 在线房间托管服务当前暂时不可用。**
在 XMCL 中尝试创建或加入 P2P 房间时，你可能会遇到 `multiplayer_room_request_failed` 或 WebSocket 连接错误。本地局域网（LAN）联机和加入独立服务器均保持 **100% 正常运行**。
:::

## 概述

过去几天里，许多玩家反馈无法通过 XMCL 创建或加入在线联机房间。

我们希望保持完全透明，向大家详细说明 XMCL 的 P2P 联机系统在幕后是如何运作的、启动器如何与我们的后端（[`xmcl-web-api`](https://github.com/Voxelum/xmcl-web-api)）通信、为何 Deno Deploy 免费套餐的配额调整导致了本次服务中断，以及我们正在采取的修复方案。

---

## XMCL P2P 联机是如何运作的

XMCL 的 P2P 联机让玩家可以直接托管 Minecraft 单人世界，并通过互联网向好友开放，**无需端口映射、租用外部服务器，也无需使用 Hamachi 等第三方 VPN 工具**。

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

### 1. 启动器架构与 `xmcl-web-api`

启动器（`xmcl-electron-app`）通过 `@xmcl/wrtc-multiplayer` 和 `PeerService` 来管理房间生命周期与节点连接：

- **房主创建房间**：房主向 `POST /v2/multiplayer/rooms` 发起请求。后端验证玩家的 XMCL 会话令牌后，签发一张有效期 5 分钟的一次性准入凭据和 WebSocket 地址。
- **控制通道**：房主建立一条持久化控制 WebSocket（`GET /v2/multiplayer/rooms/:roomId/socket?ticket=...`）。
- **访客加入**：访客通过 `POST /v2/multiplayer/rooms/:roomId/join` 获取准入凭据，并通过 WebSocket 连接以交换 WebRTC Offer/Answer SDP 载荷与 ICE 候选地址。
- **P2P 直连 DataChannel**：SDP 协商完成后，访客会关闭临时 WebSocket 连接。此后所有的 Minecraft 游戏流量和模组/文件传输全部通过 WebRTC DataChannel 与本地虚拟端口桥接（`http://localhost:25566/files/...`）在**节点之间直接传输**。游戏流量**绝不会**经过 Web API 服务器中转。

### 2. 网络拓扑：主机星型网状结构（Host-Star Mesh）

XMCL 并未要求所有访客两两互联，而是采用了高效的**主机星型拓扑**：
- **房主**保持一条持久化控制通道，随时响应新访客的握手请求。
- **访客**仅与房主建立 WebRTC 连接。
- STUN/TURN 服务器（`/rtc/official`）协助探测公网 IP 地址并穿透复杂的家庭 NAT/路由器环境（结合 UPnP / NAT-PMP）。

---

## 根本原因：Deno API 配额与额度耗尽

我们公开部署的主 [`xmcl-web-api`](https://github.com/Voxelum/xmcl-web-api) 服务原先运行在 **Deno Deploy** 上（依赖 Deno KV 与原生 WebSocket `BroadcastChannel` 信令）。

近期，Deno 实施了更严格的平台策略调整，并大幅削减了 Deno Deploy 和 Deno KV 的免费层配额：

1. **用户规模爆发式增长**：随着 XMCL 玩家群体不断壮大，每日 WebSocket 房间创建、授权凭据签发以及实时信令交换的请求量急剧攀升。
2. **配额彻底耗尽**：活跃 P2P 联机产生的总 API 用量**超过了 Deno 免费层所有配额上限的 100%**。
3. **API 请求被拒**：Deno Deploy 开始拒绝传入的 `/v2/multiplayer/rooms` API 请求，并主动断开 WebSocket 连接。

由于信令服务器充当着 WebRTC 节点交换 ICE 候选地址并建立直连所必需的“握手撮合者”，房间创建功能因此在全球范围内陷入不可用状态。

---

## 我们的应对措施：迁移至 Cloudflare Durable Objects

我们正在全力推进 [`xmcl-web-api`](https://github.com/Voxelum/xmcl-web-api) 的重大架构迁移，将其从 Deno Deploy 彻底迁往 **Cloudflare Workers 与 `MultiplayerRoom` Durable Objects**。

### 为什么选择 Cloudflare Durable Objects？

- **全球高可用性**：Durable Objects 在 Cloudflare 全球边缘网络上提供有状态、低延迟的 WebSocket 信令节点。
- **摆脱第三方免费配额限制**：彻底消除导致 Deno 部署瘫痪的严苛免费层 API 速率限制。
- **更强的安全性**：准入凭据（`XMCL_MULTIPLAYER_TICKET_SECRET`）5 分钟后自动过期，且一次性验证机制可有效防止房间劫持。
- **升级 TURN 基础设施**：扩充 STUN/TURN 中继服务器池，进一步提升 NAT 穿透成功率。

---

## 玩家现阶段可以做什么

:::tip 请耐心等待
恳请各位玩家**稍作耐心等待**，我们正在加紧完成后端迁移并部署全新的信令基础设施。
:::

在在线 P2P 房间托管恢复期间：

- 📶 **本地局域网（LAN）联机**：与处于同一物理 Wi-Fi 或家庭网络下的好友联机依赖本地组播/SSDP 发现，目前仍 **100% 正常可用**。
- 🌐 **独立 Minecraft 服务器**：通过 IP 地址或域名加入常规公开或私人 Minecraft 服务器**完全不受影响**。

---

## 官方公告渠道

待全新的 Cloudflare Durable Objects 后端完成部署并验证通过后，**我们将第一时间通过官方渠道发布服务恢复公告**：

- 📰 **XMCL 博客**：最新进展与事后复盘将直接发布在我们的官方博客中。
- 💬 **社区频道**：公告将同步发布在我们的 **Discord 服务器** 中。

*（注：官方状态公告将通过我们的博客和社交渠道发布，而非 GitHub 仓库 Issues。）*

对于此次中断给各位联机体验带来的不便，我们深表歉意。衷心感谢大家在我们升级基础设施期间的耐心、支持与理解！

</PostDetail>
