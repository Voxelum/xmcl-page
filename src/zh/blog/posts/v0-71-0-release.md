---
date: 2026-10-04
title: "XMCL v0.71.0：存档进度与 FTB Quests 查看器、任务管理器重构、毛玻璃 P2P 登录与 URL 整合包导入"
description: "XMCL v0.71.0 正式发布！深入解析核心更新：内置存档进度与进度树查看器、FTB Quests 任务书浏览器、带动画进度与图标的全新任务管理器、现代毛玻璃风格 P2P 登录对话框、URL 直链导入整合包、游戏语言自动同步及关键系统容错修复。"
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
---

<PostDetail>

我们非常高兴地宣布 **[XMCL v0.71.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.71.0)** 正式发布！本次重大更新带来了深度的游戏进度可视化功能、核心界面工作流的全面重塑、支持从任意网页链接无缝导入整合包、游戏语言自动同步，以及横跨 Windows、macOS 和 Linux 的全面平台稳定性加固。

:::tip 更新现已可用
**XMCL v0.71.0** 已支持 Windows、macOS 和 Linux。你可以通过启动器内置更新器直接升级，从 **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.71.0)** 下载独立安装包，或通过 **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)** 获取更新。
:::

---

## 🌟 1. 版本亮点概览

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       XMCL v0.71.0 Highlights Overview                      │
│                                                                             │
│  📜 Save Progress: Advancements & FTB Quests ──► Interactive Quest Canvases │
│  ⚡ Overhauled Task Manager                 ──► Item Icons, Animations & i18n│
│  🌐 Glassmorphism P2P Login Dialog          ──► Modern Provider Identity    │
│  📦 Direct Modpack Import via URL           ──► Any HTTP/HTTPS .zip/.mrpack │
│  🔄 Launcher & Game Language Sync           ──► Automatic options.txt Sync  │
│  🛡️ Core System & Network Resilience        ──► Java, macOS, Network & DeskGap│
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 📜 2. 存档进度可视化：进度树与 FTB Quests（[`5c9bfcbb`](https://github.com/Voxelum/x-minecraft-launcher/commit/5c9bfcbb689bf2d151e59e82a43bf097008a4670)）

玩家和整合包作者呼声最高的功能之一，就是无需启动游戏、无需忍受漫长的重度整合包加载界面，就能直接在启动器里查看游戏进度。

### 🏆 原版与模组进度树查看器

XMCL 现已支持解析世界存档的进度记录（`advancements/*.json`），并将其映射到实例中注册的完整进度层级结构中。

<img width="1112" height="947" alt="XMCL 中的 Minecraft 进度树查看器" src="https://github.com/user-attachments/assets/9ca75f15-6a75-4f97-8273-b7c4f431a0d5" />

* **完整图谱可视化**：在所有进度分页中自由浏览节点相连的树状图谱，清晰呈现父子前置关系。
* **直观的完成状态**：鲜明的视觉样式将已解锁成就与未解锁目标一目了然地区分开来。
* **详尽悬浮提示**：鼠标悬停在任意进度节点上，即可查看其描述、边框类型（任务、目标或挑战）以及各项子条件完成情况。

---

### 🗺️ 交互式 FTB Quests 任务书浏览器

对于采用经典 **FTB Quests** 系统的整合包，XMCL 现已内置专属的原生任务书查看器。启动器会自动解析章节配置（`config/ftbquests/quests/`）以及各个世界中的玩家完成状态：

<img width="1024" height="915" alt="XMCL 中的 FTB Quests 章节视图" src="https://github.com/user-attachments/assets/315e252e-9248-4a58-97c8-0f660804bf93" />

<img width="1851" height="1080" alt="XMCL 中的全屏 FTB Quests 任务书" src="https://github.com/user-attachments/assets/b061e4a0-f83c-4316-9104-38299a85a3de" />

* **章节与依赖关系图**：自由切换任务章节，循着分支依赖箭头清晰规划你的整合包推进路线。
* **任务目标与奖励**：直观查看任务所需的物品、流体、击杀目标或自定义条件，以及完成后可获得的奖励。
* **世界总完成度**：启动器中的存档卡片现会自动计算并展示当前世界的整体完成百分比。

---

## ⚡ 3. 任务管理器全面重塑（[`938d90df`](https://github.com/Voxelum/x-minecraft-launcher/commit/938d90df04edfe7ca7c9ab7e3cf3d3c6d2061957)）

后台任务管理器迎来了全方位的 UI 蜕变，将日常的下载与安装操作打磨为信息丰富、流畅精致的交互体验。

<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 12px 0;">
  <source src="https://github.com/user-attachments/assets/f9658430-e31e-48bc-8f85-ab6c2dcadab0" type="video/mp4">
  Your browser does not support the video tag.
</video>

<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 12px 0;">
  <source src="https://github.com/user-attachments/assets/d16976bf-342f-4fa1-8b2b-b85a0c102095" type="video/mp4">
  Your browser does not support the video tag.
</video>

<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 12px 0;">
  <source src="https://github.com/user-attachments/assets/1d2aefe5-ff45-4e92-a74f-258287d6cc9f" type="video/mp4">
  Your browser does not support the video tag.
</video>

* **每个任务专属项目图标**：用丰富的上下文图标取代单调的通用旋转加载条，直观显示正在下载的实际内容——包括模组图标、Forge/Fabric/Quilt/NeoForge 徽标、Java 标识与资源文件图标。
* **流畅微交互动画**：任务初始化、步骤过渡和完成状态均配有细腻流畅的动效。
* **详尽的进度指标**：实时展示带宽速率、已下载与总字节大小、预计剩余时间（ETA）倒计时，以及可展开的子任务执行树。
* **全面多语言本地化（i18n）**：所有操作标题、子任务状态和错误提示均已完整翻译至全部 15 种支持语言。

---

## 🌐 4. 毛玻璃风格 P2P 联机登录界面（[#1768](https://github.com/Voxelum/x-minecraft-launcher/pull/1768) / [`74e2dc90`](https://github.com/Voxelum/x-minecraft-launcher/commit/74e2dc900806052ec413b101797f34b230d97c62)）

P2P 联机连接对话框已采用现代磨砂毛玻璃（Glassmorphism）视觉语言彻底重新设计：

<img width="548" height="373" alt="XMCL 全新设计的 P2P 联机登录对话框" src="https://github.com/user-attachments/assets/c34a0934-dc9f-4d48-b364-3707e1f0bba4" />

* **半透明磨砂玻璃美学**：通透的亚克力模糊质感搭配精致边框高光，与现代操作系统主题自然融合。
* **品牌化提供商标识**：为不同网络服务商（STUN/TURN、Together 中继与 P2P 直连）提供清晰可辨的视觉样式。
* **无阻力连接流程**：精简房间码与邀请链接的输入体验，并附带实时延迟指示。

---

## 📦 5. 通过 URL 直接导入整合包（[#1686](https://github.com/Voxelum/x-minecraft-launcher/pull/1686) / [`10cae668`](https://github.com/Voxelum/x-minecraft-launcher/commit/10cae66869efeaefddf306d621ad6a67c7568aff)）

再也不用先用浏览器手动下载整合包压缩文件、翻找下载文件夹、再拖进启动器了：

* 直接粘贴任意指向 `.zip` 或 `.mrpack` 压缩包的 **HTTP/HTTPS** 直链（来自 CurseForge、Modrinth、GitHub Releases、私人社区服务器或 Discord）。
* XMCL 会自动下载压缩包、识别清单规范、解析模组加载器依赖并无缝完成实例安装。

---

## 🔄 6. 启动器语言自动同步至游戏设置（[#1757](https://github.com/Voxelum/x-minecraft-launcher/pull/1757) / [`32580ef7`](https://github.com/Voxelum/x-minecraft-launcher/commit/32580ef7b50c83baaf238bd412b687b545921165)）

每当你在 XMCL 中更改或选择界面语言时，启动器现在会自动将该设置同步写入 Minecraft 的 `options.txt` 配置文件中（`lang:xx_yy`）。
无需再进游戏层层翻找语言菜单——你的实例一启动就是你熟悉的语言。

---

## 🗑️ 7. 改进的实例删除确认反馈（[`3b5a0461`](https://github.com/Voxelum/x-minecraft-launcher/commit/3b5a04618a06e24837112e47e8cb5236102aeb06)）

删除实例时新增了信息详尽且具保护性的确认对话框：
* 明确列出将被删除的实例独有本地文件（存档、本地配置、自定义模组），同时向你确认全局库中的共享缓存资源不受影响。
* 删除过程中提供清晰的进度展示，避免误删数据。

---

## 🛠️ 8. 深度解析：错误修复与容错能力提升

在视觉焕新的背后，v0.71.0 引入了多项关键架构级稳定性修复，以下为各项修复的底层原理：

### 🧩 面向 DeskGap 的 ASCII 安全存档进度正则（[`bd872b1`](https://github.com/Voxelum/x-minecraft-launcher/commit/bd872b19125803b4399933095fe2a51417b56699)）
* **问题原因**：在超轻量级 DeskGap 发行版 XMCL 中，包含非 ASCII 字符的正则表达式在解析存档进度时会导致字符串编码不匹配错误。
* **修复方案**：将存档进度解析正则表达式严格限制在标准 ASCII 字符范围内，确保标准 Electron 版与超轻量 DeskGap 版拥有完全一致、稳健可靠的执行表现。

### 🛡️ 有界认证重试与遥测降噪（[#1780](https://github.com/Voxelum/x-minecraft-launcher/pull/1780) / [`a5a8fa8`](https://github.com/Voxelum/x-minecraft-launcher/commit/a5a8fa82fb3aa42ae4542ad612e920ab6dc117fe)）
* **问题原因**：当微软认证接口发生临时故障或限流时，可能触发失控的循环重试，进而导致临时 IP 限速并产生大量无意义的后台遥测噪声。
* **修复方案**：为认证重试实现了带上限的指数退避策略，并精简了遥测事件上报，降低不必要的网络开销并加快连接恢复。

### 🍎 macOS 本地网络隐私权限声明（[`4e712f9`](https://github.com/Voxelum/x-minecraft-launcher/commit/4e712f90cb485a79e7c12ec73f88673e9be330ef)）
* **问题原因**：在 macOS Sequoia 和 Sonoma 中，Apple 严格执行本地网络隐私管控，未声明网络用途的应用会被静默拦截本地套接字发现。
* **修复方案**：在 XMCL 的 macOS 应用包中补充了必需的 `NSLocalNetworkUsageDescription` 权限声明，让 macOS 正常弹出授权提示，确保局域网与 P2P 节点发现顺畅工作。

### 📥 数据库下载严格遵循禁用分片标志（[`49c4313`](https://github.com/Voxelum/x-minecraft-launcher/commit/49c43133cc1e3d481dd2655425b9af7e0274c139)）
* **问题原因**：部分镜像 CDN 与数据库端点不支持 HTTP 字节范围分片请求，强行分块下载会触发 `416 Range Not Satisfiable` 错误或导致文件损坏。
* **修复方案**：下载管理器现严格遵守针对数据库端点的禁用分片标志，以连续完整的单一数据流方式拉取数据。

### ☕ Adoptium Java 自动检测与手动导入选择器（[`cfba8b4`](https://github.com/Voxelum/x-minecraft-launcher/commit/cfba8b4dbb790bc825735d693b3da1f8affb454e)）
* **问题原因**：广泛使用的 Eclipse Adoptium（Temurin）JRE/JDK 常安装在特定注册表项或自定义系统目录下，导致标准运行时探测逻辑遗漏。
* **修复方案**：升级了 Java 环境扫描启发式逻辑以自动识别 Adoptium 安装路径，并在界面中提供直接手动导入入口，方便浏览并添加任意自定义 `java` / `javaw` 可执行文件。

### 🪟 Windows 服务端路径引号转义与 UAC 提权等待（[`894a6e6`](https://github.com/Voxelum/x-minecraft-launcher/commit/894a6e64fb4f537deca6c38f3d6bf13d0e78b5cc)）
* **问题原因**：当 XMCL 安装在包含空格的路径下时，配置本地 Windows 服务端服务会失败；且如果用户稍晚点击确认 UAC 管理员提权弹窗，操作会提前超时。
* **修复方案**：增加了稳健的路径引号转义处理与异步等待机制，在完成 UAC 权限提升后再稳妥执行服务注册命令。

### 📦 数据包来源持久化与存档状态热刷新（[`b2f0461`](https://github.com/Voxelum/x-minecraft-launcher/commit/b2f0461833138b2f5cd9bd7aec67250054682728)）
* **问题原因**：模组内置数据包与用户手动添加的世界数据包在元数据中容易混淆，且修改数据包后需要重启启动器才能在界面中看到最新状态。
* **修复方案**：XMCL 现已持久化记录数据包来源，并在数据包配置变更时自动响应式刷新存档状态。

### 🛒 市场已安装资源版本实时同步（[`0178407`](https://github.com/Voxelum/x-minecraft-launcher/commit/01784071376452904890ef361310b4447ed320d5)）
* **问题原因**：Modrinth 与 CurseForge 市场浏览器中，已安装的模组或资源包偶尔会显示过期的安装角标或漏报新版本更新。
* **修复方案**：将已安装内容的哈希值与市场项目状态进行实时同步。

### 📐 蓝图选择报错修复与 3D 光照增强（[#1770](https://github.com/Voxelum/x-minecraft-launcher/pull/1770) / [`28eb066`](https://github.com/Voxelum/x-minecraft-launcher/commit/28eb066f349802814d48474ec33d2b66b8ac8885)）
* **问题原因**：选中部分复杂的 Litematica 或 WorldEdit 蓝图时会触发结构选择异常，且 3D 预览器偶现纹理渲染瑕疵。
* **修复方案**：修复了蓝图选择状态异常，优化了光照着色器，并改进了投影预览的纹理图集映射。

### ✏️ 界面拼写与本地化修正（[#1762](https://github.com/Voxelum/x-minecraft-launcher/pull/1762) / [`d16ecd3`](https://github.com/Voxelum/x-minecraft-launcher/commit/d16ecd38e09fc0d317e37ef8b874b99999c8e759)）
* 修正了界面组件中的拼写错误并进一步润色了本地化文案。

---

## 📋 9. 提交摘要

| 提交 | 分类 | 说明 |
| :--- | :--- | :--- |
| [`5c9bfcbb`](https://github.com/Voxelum/x-minecraft-launcher/commit/5c9bfcbb689bf2d151e59e82a43bf097008a4670) | Feature | saves：新增存档进度、进度树与任务书查看器 |
| [`3b5a0461`](https://github.com/Voxelum/x-minecraft-launcher/commit/3b5a04618a06e24837112e47e8cb5236102aeb06) | Feature | instances：改进实例删除确认弹窗与进度反馈 |
| [`938d90df`](https://github.com/Voxelum/x-minecraft-launcher/commit/938d90df04edfe7ca7c9ab7e3cf3d3c6d2061957) | Feature | tasks：新增项目图标、动画、进度详情与完整多语言支持 |
| [`10cae668`](https://github.com/Voxelum/x-minecraft-launcher/commit/10cae66869efeaefddf306d621ad6a67c7568aff) | Feature | 新增通过 URL 导入整合包（来源：ALL）（[#1686](https://github.com/Voxelum/x-minecraft-launcher/pull/1686)） |
| [`74e2dc90`](https://github.com/Voxelum/x-minecraft-launcher/commit/74e2dc900806052ec413b101797f34b230d97c62) | Feature | ui：以现代毛玻璃与品牌提供商样式重塑 P2P 联机登录对话框（[#1768](https://github.com/Voxelum/x-minecraft-launcher/pull/1768)） |
| [`32580ef7`](https://github.com/Voxelum/x-minecraft-launcher/commit/32580ef7b50c83baaf238bd412b687b545921165) | Feature | 将启动器语言自动同步至 Minecraft 游戏设置（[#1757](https://github.com/Voxelum/x-minecraft-launcher/pull/1757)） |
| [`bd872b1`](https://github.com/Voxelum/x-minecraft-launcher/commit/bd872b19125803b4399933095fe2a51417b56699) | Bug Fix | 保持存档进度正则为 ASCII 安全以兼容 DeskGap 打包 |
| [`a5a8fa8`](https://github.com/Voxelum/x-minecraft-launcher/commit/a5a8fa82fb3aa42ae4542ad612e920ab6dc117fe) | Bug Fix | 限制认证重试次数并降低遥测开销（[#1780](https://github.com/Voxelum/x-minecraft-launcher/pull/1780)） |
| [`4e712f9`](https://github.com/Voxelum/x-minecraft-launcher/commit/4e712f90cb485a79e7c12ec73f88673e9be330ef) | Bug Fix | 声明 macOS 本地网络使用权限 |
| [`49c4313`](https://github.com/Voxelum/x-minecraft-launcher/commit/49c43133cc1e3d481dd2655425b9af7e0274c139) | Bug Fix | 数据库下载严格遵守禁用分片标志 |
| [`cfba8b4`](https://github.com/Voxelum/x-minecraft-launcher/commit/cfba8b4dbb790bc825735d693b3da1f8affb454e) | Bug Fix | 自动检测 Adoptium Java 并提供手动导入入口 |
| [`894a6e6`](https://github.com/Voxelum/x-minecraft-launcher/commit/894a6e64fb4f537deca6c38f3d6bf13d0e78b5cc) | Bug Fix | 修复 Windows 服务端路径解析并正确等待 UAC 提权 |
| [`b2f0461`](https://github.com/Voxelum/x-minecraft-launcher/commit/b2f0461833138b2f5cd9bd7aec67250054682728) | Bug Fix | saves：持久化数据包来源并自动刷新存档状态 |
| [`0178407`](https://github.com/Voxelum/x-minecraft-launcher/commit/01784071376452904890ef361310b4447ed320d5) | Bug Fix | market：保持已安装资源版本状态实时同步 |
| [`28eb066`](https://github.com/Voxelum/x-minecraft-launcher/commit/28eb066f349802814d48474ec33d2b66b8ac8885) | Bug Fix | 修复蓝图选择报错并改进 3D 预览与纹理表现（[#1770](https://github.com/Voxelum/x-minecraft-launcher/pull/1770)） |
| [`d16ecd3`](https://github.com/Voxelum/x-minecraft-launcher/commit/d16ecd38e09fc0d317e37ef8b874b99999c8e759) | Bug Fix | ui：修正界面拼写错误（[#1762](https://github.com/Voxelum/x-minecraft-launcher/pull/1762)） |

---

## 💬 反馈与社区

遇到问题或有新功能建议？
* 💬 加入 **[Discord](https://discord.gg/W5XVwYY7GQ)** 参与讨论。
* 🐛 前往 **[GitHub Issues](https://github.com/Voxelum/x-minecraft-launcher/issues)** 反馈 Bug 或提交功能请求。

祝你在 **XMCL v0.71.0** 中尽情探索世界与任务书！🚀

</PostDetail>
