---
date: 2026-08-24
title: "XMCL v0.67.0：自定义快捷操作、新一代流式安装器、全员可用 AI 副驾驶与全面全球隐私框架"
description: "XMCL v0.67.0 正式发布！深入解析核心提交：自定义快捷操作热键、双击极速启动、新一代流式安装器、Java 自动修复、Forge 稳定性提升、Flatpak Wayland 修复以及覆盖 15 种语言的全球隐私架构。"
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
---

<PostDetail>

![XMCL v0.67.0 发布](/blog/blog%2008.24.26.png)

我们非常高兴地推出 **[XMCL v0.67.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.67.0)**！这是迄今为止内容最丰富的版本更新之一，集底层架构性能重写、备受期待的工作流新特性、面向全员开放的 AI 助手以及覆盖 Windows、macOS 和 Linux 的全面跨平台稳定性修复于一身。

随着本次启动器发布，我们还在官方网站（[`xmcl.app`](https://xmcl.app)）同步上线了全面的**多国隐私与法律合规框架**。我们针对全球 **15 种语言和司法管辖区**（包括欧盟、英国、乌克兰、中国大陆、中国台湾、日本、韩国、美国、沙特阿拉伯、阿联酋、哈萨克斯坦和白俄罗斯）量身定制了本地化法律合规政策，再次重申我们的核心承诺：**XMCL 现在是、将来也永远是 100% 免费、开源且尊重用户隐私的软件。**

:::tip 更新现已可用
**XMCL v0.67.0** 已全平台上线。你可以直接通过启动器内置更新器升级，从 **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.67.0)** 下载独立安装包，或通过 **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)** 获取更新。
:::

---

## 1. 深度解析：核心平台与底层架构重构

核心创建者 **CI010** 对启动器引擎进行了大刀阔斧的架构重写，在内存效率、启动响应速度与网络吞吐量上带来了显著提升：

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       XMCL v0.67.0 Architecture Pipeline                    │
├─────────────────────────────────────────────────────────────────────────────┤
│  User Action (Launch / Install)                                             │
│       │                                                                     │
│       ▼                                                                     │
│  [Next-Gen Stream Pipeline] ──► Non-blocking chunk workers & buffer streams │
│       │                                                                     │
│       ├──► [Concurrent Asset Downloader]   (Zero race-condition file locks) │
│       ├──► [Automatic Java Runtime Repair] (Self-healing missing DLLs/libs) │
│       └──► [DPoP Cryptographic Binding]    (Zero-trust replay protection)   │
│       │                                                                     │
│       ▼                                                                     │
│  🚀 Game Boot (< 1s launcher overhead, smooth 60 FPS UI)                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 📦 新一代流式安装器（[`8c9f647`](https://github.com/Voxelum/x-minecraft-launcher/commit/8c9f6474612e7eee70813a3afc949367950d94d9)）
负责下载 Minecraft 客户端 Jar、游戏资源文件、资源索引及第三方模组加载器（Forge、NeoForge、Fabric、Quilt）的安装流水线已从头彻底重写。全新实现采用非阻塞流式缓冲区与并行分块工作线程，大幅缓解磁盘 I/O 瓶颈，显著缩短整体整合包安装耗时。

### ⚡ 安装并发锁与竞态条件修复（[`0f4e3e2`](https://github.com/Voxelum/x-minecraft-launcher/commit/0f4e3e21c39569360f13f3a18a5ecb3de1f0ba9d)）
修复了同时安装多个模组、提取共享库 Jar 和解压运行环境时可能触发的文件锁竞态问题。跨进程文件操作现已由严格的并发互斥锁保护。

### 🧹 状态 Provide/Inject 架构精简（[`240504e`](https://github.com/Voxelum/x-minecraft-launcher/commit/240504e7fdf6846c24a702179b869b0e4271eb4e)）
重构并精简了整个 Vue 3 Composition API 响应式状态层级。通过消除深层嵌套的状态注入树，界面空闲内存占用更低，避免了无效组件重渲染，确保操作丝滑流畅。

### 📈 页面渲染性能与虚拟化优化（[`8a45ee33`](https://github.com/Voxelum/x-minecraft-launcher/commit/8a45ee3359bd51286c6c5fd3f160b68728912fb8)）
针对重负载视图（例如浏览包含数千条项目的 Modrinth/CurseForge 在线目录、管理庞大的本地模组列表以及翻阅整合包版本）优化了渲染管线与 DOM 节点回收机制。

### 🔬 高性能诊断引擎（[`d49205d`](https://github.com/Voxelum/x-minecraft-launcher/commit/d49205d482c48fe0f3c6c1e752d4ceadc6cc411d)）
负责扫描实例目录以排查缺失依赖、重复模组 ID 和损坏文件的诊断子系统现已移至后台工作线程执行，即便分析超过 400 个模组的大型实例也能保证界面零卡顿。

### 🏷️ 统一主品牌标识：XMCL（[`5b9cb51`](https://github.com/Voxelum/x-minecraft-launcher/commit/5b9cb511d72afb6a1ff2dc56a2bcba56c15aca5)）
将所有内部元数据、客户端请求头、窗口标题与遥测签名统一归并至官方主品牌：**XMCL**。

---

## 2. 效率特性与启动工作流打磨

| 特性 | 相关提交 / PR | 说明 |
| :--- | :--- | :--- |
| **自定义快捷操作热键** | [#1666](https://github.com/Voxelum/x-minecraft-launcher/pull/1666)（[`438e18c`](https://github.com/Voxelum/x-minecraft-launcher/commit/438e18ca061e183b25b731709ec2fbf03ec41be1)） | 用户现在可以在设置中完全自定义呼出命令面板 / 快捷操作栏的全局快捷键组合。 |
| **双击实例极速启动** | [`76e754e`](https://github.com/Voxelum/x-minecraft-launcher/commit/76e754ebe0829aa104bc01fd358d0857a34a482c) | 双击侧边栏或网格中的任意实例卡片或图标即可立即启动 Minecraft，省去多余点击。 |
| **实例卡片一键启动按钮** | [`c4f20c1`](https://github.com/Voxelum/x-minecraft-launcher/commit/c4f20c1345db5aae7be7cb6ccbcaac05bbadfa1c) | 在实例标题栏和概览卡片上直接添加了快速启动按钮，单击即可开玩。 |
| **前置依赖模组检查** | [`9d96b66`](https://github.com/Voxelum/x-minecraft-launcher/commit/9d96b66505cd84c279bc05385370d4f1495454ab) | 模组管理器现在会在你禁用或删除某个前置库（如 Cloth Config、Architectury、Curios）前，明确展示哪些已安装模组依赖它。 |
| **清爽的“无实例”引导态** | [`55dc3b2`](https://github.com/Voxelum/x-minecraft-launcher/commit/55dc3b2d2340a6659447bd704209a8595995b1c2) | 当尚未创建任何实例时展示引导界面，方便一键新建实例、选择模板或导入整合包。 |
| **排序标签页全面本地化** | [`9738673`](https://github.com/Voxelum/x-minecraft-launcher/commit/97386732fee4f4c43baa06596d5f384a29ca272d) | 实例排序标签（“最近游玩”、“版本”、“名称”、“创建日期”）现已在所有语言中正确翻译。 |

---

## 3. 全员可用 AI 副驾驶与联机体验演进

### 🤖 面向所有用户开放 AI 诊断副驾驶（[`dc76591`](https://github.com/Voxelum/x-minecraft-launcher/commit/dc76591ac1e9bba1fa31e9c56f75551c87aee308)）
我们相信智能整合包排错能力应当惠及每一位玩家。在 v0.67.0 中，内置 AI 助手现已向所有用户开放。启动器可直接分析你的崩溃转储日志、JVM 参数以及模组兼容性错误，并在高频使用时提供清晰的上下文提示。

### 💬 对话界面自动滚动修复（[`4bff059`](https://github.com/Voxelum/x-minecraft-launcher/commit/4bff0597776368843eec3782ec19b258cd0fac60)）
修复了打开 AI 助手长对话时视图停留在顶部的烦人问题。聊天窗口现在会在加载时平滑滚动至最新的助手回复。

### 🌐 整合 XMCL Together 联机信令栈（[`70a0670`](https://github.com/Voxelum/x-minecraft-launcher/commit/70a067056b64ed0c3b86a25befe3e59f8d0d1aa4)）
整合优化了信令与 WebRTC P2P 联机协议栈，进一步提升了互联网局域网联机时的 NAT 穿透稳定性与断线重连可靠性。

---

## 4. 全面错误修复与稳定性补丁

### 🛠️ 模组与整合包管理
- **区分大小写的整合包升级匹配（[`3b9a82c`](https://github.com/Voxelum/x-minecraft-launcher/commit/3b9a82c4980f4e7e1ed57571f6ac4ed881138421)）**：修复了在 Linux/macOS 区分大小写的文件系统上，因文件名大小写差异导致整合包更新时重复下载或文件错配的问题。
- **防止禁用模组重复添加后缀（[`7494c3a`](https://github.com/Voxelum/x-minecraft-launcher/commit/7494c3af970e9876e260e2b270d7b0a563171e6a)）**：避免已禁用的模组文件被错误叠加冗余的 `.disabled.disabled` 扩展名后缀。
- **CurseForge 升级计划键名对齐（[#1692](https://github.com/Voxelum/x-minecraft-launcher/pull/1692)，[`fbbf06d`](https://github.com/Voxelum/x-minecraft-launcher/commit/fbbf06d4a389e8f307186952fa3215304b80cf06)）**：将 CurseForge 模组更新计划的键名统一对齐至规范的 `item.id` 标识符。
- **Modrinth 合集移除接口升级（[#1688](https://github.com/Voxelum/x-minecraft-launcher/pull/1688)，[`a0f6c75`](https://github.com/Voxelum/x-minecraft-launcher/commit/a0f6c7548570c3adc8e95be340227a32301dd4d9)）**：采用官方 `remove_projects` 接口从 Modrinth 合集中移除项目。
- **合集收藏按钮激活态反馈（[#1689](https://github.com/Voxelum/x-minecraft-launcher/pull/1689)，[`bc07716`](https://github.com/Voxelum/x-minecraft-launcher/commit/bc077167c14392b19db8bba27d51e4a704355e96)）**：切换在线模组合集的收藏状态时，立即呈现清晰的视觉激活反馈。

### ☕ Java 与 Forge 安装可靠性
- **Java 运行时自动检测与修复（[`f130b2a`](https://github.com/Voxelum/x-minecraft-launcher/commit/f130b2a3966fe2a56ff75e538b9798af7e69a21d)）**：自动识别损坏或不完整的 Java 运行时下载，并实时补齐缺失的二进制依赖文件。
- **提升 Forge 安装成功率（[`ab2df49`](https://github.com/Voxelum/x-minecraft-launcher/commit/ab2df499fc1fe658572e34e916bf4c8d51b1a5f3)）**：加固了旧版与新版 Forge 安装器的执行逻辑、构件解压器以及校验和验证流程。
- **Linux Flatpak 显示异常处理（[`b4cfb2c`](https://github.com/Voxelum/x-minecraft-launcher/commit/b4cfb2c3393a6ecb3f90cca57284b8c1893027dc)）**：增强了 Flatpak 沙盒与 Wayland 合成器下的显示环境变量检测及回退处理机制。

### 🔒 身份认证与账号加固
- **DPoP 令牌密钥绑定（[`546ada4`](https://github.com/Voxelum/x-minecraft-launcher/commit/546ada4d103e7dd723119f09d504a8063a61ba9c)）**：通过持有证明（DPoP）将 OAuth 令牌与设备密钥进行密码学绑定，有效防范令牌重放攻击。
- **微软静默引导令牌去重（[`4b80842`](https://github.com/Voxelum/x-minecraft-launcher/commit/4b80842446e5f57d10e6fc5d69051540873c8f25)）**：对并发的后台令牌续期进行去重合并，消除冗余的微软认证请求。
- **优化登录缓存（[`2726659`](https://github.com/Voxelum/x-minecraft-launcher/commit/2726659e25d65c3f1caf51c628e924a04f6364df)）**：打磨凭据缓存机制，消除冷启动时的等待延迟。
- **右键菜单稳定性修复（[`1a79eb0`](https://github.com/Voxelum/x-minecraft-launcher/commit/1a79eb044da83e8d41d280a74c35baa64144247a)）**：修复了右键上下文菜单无法正常关闭或焦点锁死的小问题。

---

## 5. 全球隐私框架：自由、开源，为全球各法域量身构建

在 XMCL，我们坚信开源软件应当捍卫数字主权。我们全面重构了覆盖 **15 个不同地区语言版本**的法律文档，确保在严格保护用户隐私的同时完全符合国际法律法规。

```
🌍 XMCL Multi-Jurisdiction Privacy Matrix
├── 🇪🇺 European Union (GDPR) ──── Strict Opt-In · 90-Day Retention · Standard Contractual Clauses (SCCs)
├── 🇬🇧 United Kingdom (UK GDPR) ── ICO Oversight · UK IDTA Transfers · Age 13 Threshold
├── 🇺🇦 Ukraine (Data Protection) ─ Article 8 Rights · Age 14 Threshold · Ombudsman Representation
├── 🇷🇺 Russian Federation (152-FZ) No Local Servers · Refusal of Primary Storage · Voluntary Cross-Border
├── 🇨🇳 China (PIPL) ────────────── Separate Consent (单独同意) · Sanitized Diagnostics · Art. 53 Notice
├── 🇹🇼 Taiwan (PDPA) ───────────── Cross-Border Protections · Virtual Asset Classification
├── 🇺🇸 United States (COPPA/CCPA) ─ Under-13 Protection · "Do Not Sell or Share My Personal Info"
├── 🇯🇵 Japan (APPI) ────────────── Concrete Purpose Specification (Crash Logs & Release Delivery)
├── 🇰🇷 South Korea (PIPA) ──────── Statutory Guardian Consent for Minors under 14
├── 🇸🇦/🇦🇪 Saudi Arabia & UAE ───── PDPL Compliance · Explicit Cross-Border Infrastructure Consent
└── 🇰🇿/🇧🇾 Kazakhstan & Belarus ── Regional Compliance · Direct Data Subject Access Rights
```

### 🛡️ 这对全球各地的你意味着什么：
- 🇪🇺 **欧盟与 🇬🇧 英国**：严格采用**默认关闭、主动选择加入（Opt-in only）**的遥测策略，遵循标准合同条款（SCCs）、英国 IDTA 及第 15–22 条规定的法定权利。
- 🇺🇦 **乌克兰**：原生对齐《个人数据保护法》第 8 条法定权利、14 岁年龄门槛以及直接申诉专员通道（`hotline@ombudsman.gov.ua`）。
- 🇷🇺 **俄罗斯联邦**：明确发布 **152-FZ 免责声明**，说明 XMCL 在俄罗斯联邦境内**不设服务器或数据库**，不在俄境内收集或存储原始个人数据，且浏览网站不构成对数据收集的同意。
- 🇨🇳 **中国大陆（PIPL）与 🇹🇼 中国台湾（PDPA）**：对在线功能与跨境路由严格执行**单独同意**机制，诊断日志自动脱敏以剔除系统路径与用户名，并明确虚拟财产分类说明。
- 🇯🇵 **日本（APPI）与 🇰🇷 韩国（PIPA）**：细化诊断数据的具体用途限制（仅限崩溃日志分析与版本稳定性），并落实 14 岁以下未成年人法定监护人同意机制。
- 🇺🇸 **美国（COPPA 与 CCPA/CPRA）**：严格执行 13 岁以下儿童保护条款，并明确遵循 *“不出售或不共享我的个人信息”* 承诺。
- 🇸🇦/🇦🇪 **沙特阿拉伯与阿联酋（PDPL）**：严格遵守海合会跨境传输透明度要求及数字同意年龄规范。
- 🇰🇿 **哈萨克斯坦与 🇧🇾 白俄罗斯**：依据当地国家数据保护法规提供专属本地化隐私政策。
- ⏱️ **全球统一 90 天保留上限**：我们废除了模糊的“滚动保留周期”。运行遥测数据**最多保留 90 天**，到期即永久删除或进行不可逆匿名化处理。
- 🔓 **100% 免费开源软件（FOSS）**：管理实例、安装模组、下载光影或进行免费 P2P 局域网联机，**无需任何账号或订阅**。
- 🚫 **永不出售数据**：XMCL 绝不会出售用户数据，也不会出于行为广告目的共享任何信息。

你可以在我们的[隐私声明](/en/privacy)与 [Together 法律门户](/en/together/privacy)中查阅对应语言版本的定制法律条款。

---

## 6. 完整更新日志

```
🛰️ Core & Platform:
- brand: make XMCL the primary brand (5b9cb511)
- install: new high-performance stream install implementation (8c9f6474)
- install: fix download & extraction concurrency locks (0f4e3e21)
- state: simplify Vue 3 state provide/inject hierarchy (240504e7)
- perf: optimize heavy page rendering & DOM virtualization (8a45ee33)
- diagnose: improve diagnostic status & background worker perf (d49205d4)

🚀 New Features:
- shortcut: allow customizing Quick Action shortcut combination (#1666) (438e18ca)
- instance: support double-click instance icon to launch (76e754eb)
- instance: add instant play button on instance cards (c4f20c13)
- mods: support showing dependent mods before removal (9d96b665)
- instance: support clean no-instance state (55dc3b2d)
- ai: enable AI agent for all users with subscription hint (dc76591a)

🐛 Bug Fixes & Stability Patches:
- modpack: fix case-sensitive issues during modpack upgrades (3b9a82c4)
- mods: should not double-disable already disabled mods (7494c3af)
- launch: handle Flatpak Wayland display failures on Linux (b4cfb2c3)
- forge: improve Forge installer success rate & verification (ab2df499)
- java: detect and repair incomplete runtimes automatically (f130b2a3)
- ui: scroll agent chat to bottom on conversation load (4bff0597)
- ui: localize instance sort tabs in all languages (97386732)
- ui: show active state on collection bookmark button (#1689) (bc077167)
- modrinth: use remove_projects for collection removal (#1688) (a0f6c754)
- curseforge: align upgrade plan key with item.id (#1692) (fbbf06d4)
- auth: deduplicate silent Microsoft token bootstrap (4b808424)
- account: bind DPoP key during OAuth token exchange (546ada4d)
- auth: refine credential and session login cache (2726659e)
- ui: improve right-click context menu stability (1a79eb04)
- multiplayer: consolidate Together WebRTC signaling layer (70a06705)
```

---

## 获取更新与社区链接

- **直接下载**：前往 **[GitHub Releases v0.67.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.67.0)** 获取 Windows、macOS 或 Linux 安装包。
- **Linux Flatpak**：已在 **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)** 上线。
- **加入社区**：欢迎在 **[Discord](https://discord.gg/W5XVwYY7GQ)** 讨论本次更新并分享反馈。

</PostDetail>
