---
date: 2026-12-10
title: "XMCL v0.76.0：全局主题自定义、Modrinth 风格布局与 app.db 导入、多目录关联文件夹、操作系统级沙盒与可分享配置文件"
description: "XMCL v0.76.0 正式发布！探索启动器全局主题自定义、支持刘海文件夹的全面侧边栏定制、Modrinth app.db 导入与可选 Modrinth 风格实例布局、多目录关联游戏文件夹、操作系统级进程沙盒、可分享整合包配置链接、已翻译光影包共享、紧凑版本卡片以及新一代主进程 AI 助手架构。"
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
cover: /blog/v0-76-0/settings-sidebar.png
---

<PostDetail>

我们非常高兴地宣布 **[XMCL v0.76.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.76.0)** 正式发布！这一里程碑版本在视觉自定义、跨启动器互通、安全防护与分享协作方面实现了巨大飞跃：全局主题定制、自由摆放侧边栏与刘海文件夹、原生 Modrinth `app.db` 配置导入与可选 Modrinth 风格实例布局、支持重复项处理的多目录关联游戏文件夹、操作系统级 Minecraft 进程沙盒、支持上游同步的可分享整合包配置链接、已翻译光影包共享、紧凑单行版本卡片，以及从底层重构的主进程 AI 助手架构。

:::tip 更新现已可用
**XMCL v0.76.0** 已支持 Windows、macOS 和 Linux。你可以直接通过启动器内置更新器升级，从 **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.76.0)** 下载安装包（包含实验性 Windows DeskGap 预览版），或通过 **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)** 获取更新。
:::

---

## 🎨 1. 全局主题自定义与统一界面体验

通过全新的**启动器全局主题系统**，从头到脚个性化你的 XMCL（[PR #1895](https://github.com/Voxelum/x-minecraft-launcher/pull/1895)）：

* **全范围主题控制**：自定义整个启动器的色彩与视觉表面，并支持一键重置整个主题或单独还原某个区域。
* **浅色主题视觉修复**：修复了粒子（Particle）与光晕（Halo）背景特效，使其在浅色模式与深色模式下同样清晰锐利。
* **统一界面与大屏模式入口**：打磨了整合包浏览、版本排序与安装流程；在系统栏与托盘中均添加了大屏模式快捷按钮；新增新建实例时选择以展开视图或专注视图打开的选项；同时修复了 Prism 导入图标、NeoForge 版本识别以及存档目录中混入非存档文件的问题。

![XMCL v0.76.0 全局主题自定义](/blog/v0-76-0/settings-theme.png)

#### 全局主题自定义演示：
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/680e93c1-4b4d-4b08-ba75-74759d4bada0" type="video/mp4">
  Your browser does not support the video tag.
</video>

#### 界面优化与整合包浏览演示：
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/b52a77f1-2d69-4a86-90a6-a407313f899c" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## 📌 2. 全方位侧边栏自定义、自由摆放与刘海文件夹

全面掌控你的导航侧边栏（[PR #1894](https://github.com/Voxelum/x-minecraft-launcher/pull/1894)）：

* **自由摆放**：按你的游玩习惯随心重排并自定义侧边栏项目。
* **刘海文件夹（Notch Folder）支持**：直接在侧边栏中以利落的刘海文件夹布局收纳并快速访问实例分组。
* **侧边栏细节打磨（`0e2208fb`）**：更清爽的默认边框、齐平对齐的返回按钮，以及专属快捷操作区域。

![XMCL v0.76.0 侧边栏样式与刘海自定义](/blog/v0-76-0/settings-sidebar.png)

#### 侧边栏自定义与刘海文件夹视频演示：
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/3975d5d8-6a84-46e2-8da0-6fb9634d733b" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## 🧩 3. Modrinth `app.db` 配置导入与可选 Modrinth 风格布局

从 Modrinth App 迁移至 XMCL——或单纯偏爱它的布局风格——现在变得无缝顺畅（[PR #1898](https://github.com/Voxelum/x-minecraft-launcher/pull/1898)）：

* **直接读取 `app.db` SQLite 导入**：新版 Modrinth App 将配置元数据存储在 SQLite（`app.db`）而非 `profile.json` 中。XMCL 现已支持直接只读解析 `app.db`（基于 `node:sqlite`），同时兼容旧版 `profiles` 与新版 `instances` + `instance_content_sets` + `instance_links` 表结构——完整导入实例名称、图标、Minecraft 与加载器版本、整合包关联及单文件哈希/ID，并保留对 `profile.json` 的回退兼容。
* **可选 Modrinth 风格实例视图**：在 **设置 → 界面布局** 中开启 **“Modrinth 风格实例视图”**（默认关闭），即可将实例顶部替换为紧凑的 Modrinth 风格横幅（图标、名称、版本/时长标签、启动、设置）与统一标签栏（**概览、模组、资源包、光影包、存档**）。

| 默认布局 | Modrinth 风格布局（模组标签页） |
| :---: | :---: |
| ![默认 XMCL 布局](https://gist.githubusercontent.com/awesomeshot5051/9d5094e36655d9d1af71f336398445d1/raw/596ea7fdd9e2b1bfaa2f73586ab9e6ef9d0ce7fe/layout-off.png) | ![Modrinth 风格实例布局](https://gist.githubusercontent.com/awesomeshot5051/9d5094e36655d9d1af71f336398445d1/raw/ea0b8cb8ed90c9af22fe6c4a4c674a610dd39462/layout-on-mods.png) |

---

## 📂 4. 多目录关联游戏文件夹与重复项处理

管理分布在多块硬盘或外部目录中的游戏实例现已原生内置（[PR #1899](https://github.com/Voxelum/x-minecraft-launcher/pull/1899)）：

* **多目录支持**：同时关联多个外部游戏目录，无需将数十 GB 文件搬迁至同一块磁盘，即可在 XMCL 中统一索引和管理其中的全部实例。
* **智能重复项解决**：扫描关联目录若发现重叠或重复实例，XMCL 会提供清晰的处理界面，让你全权决定保留方式。

![多目录关联游戏文件夹](https://github.com/user-attachments/assets/2e0ea036-9cbb-49ee-a8b2-9ccd8b51ea1f)

![重复项处理提示](https://github.com/user-attachments/assets/cdab2283-aae4-4672-a1d2-e9a6cd526b18)

---

## 🛡️ 5. 操作系统级 Minecraft 进程沙盒

安全性迈出重要一步：基于 `xmcl-sandbox-napi` 推出可选的**操作系统级进程沙盒**（`d5edf5db`）：

* **全平台原生隔离**：
  * **Windows**：AppContainer
  * **macOS**：Seatbelt
  * **Linux**：Bubblewrap
* **可选全局开关**：默认关闭（`enableSandbox`），当你想为不受信任的模组或整合包提供额外隔离防护时，可随时在设置中开启。
* **智能运行时适配**：自动重定向 JNA/LWJGL/Netty 临时目录、隔离宿主机环境变量、通过 SHA-256 校验平台二进制文件，并防范 `prependCommand`/Shell 冲突。

![多目录存储、操作系统进程沙盒与 API 环境设置](/blog/v0-76-0/settings-multi-dir.png)

---

## 🔗 6. 可分享整合包配置链接与上游同步

向好友分享自定义整合包如今变得异常轻松（`2ae587ca`、`559b9f95`、`d1376a9c`、`0704c657`）：

* **可分享配置链接与上游同步**：为你的整合包配置生成可分享链接，让好友随时与上游更新保持同步。
* **剪贴板智能识别粘贴**：复制分享配置链接并切回 XMCL 窗口时，自动弹出已预绑定该上游配置的**添加实例**对话框。
* **Together 共享配置标签页**：直接在 **Together** 标签页中查看、复用和删除你账号下的共享配置。

![带有共享配置标签页的 XMCL Together 工作区](/blog/v0-76-0/together-profiles.png)

---

## 🌐 7. 已翻译光影包共享与紧凑版本卡片

两项精致的内容管理体验升级：

* **可共享的已翻译光影包与“已翻译”徽章（[PR #1896](https://github.com/Voxelum/x-minecraft-launcher/pull/1896)）**：
  * 在 v0.74.0 的 AI 光影翻译器基础上，你现在可以选择通过硬链接（跨卷时自动回退为复制）将**已翻译光影包共享**至全局共享文件夹。
  * 已翻译光影包内嵌 `xmcl.translation.json`，按 SHA-1 自动继承原包的 Modrinth/CurseForge 元数据（图标、标题、描述），显示专属 **“已翻译”** 标签，并与原版 ZIP 并列展示而不会覆盖原文件。
* **紧凑单行版本卡片（[PR #1897](https://github.com/Voxelum/x-minecraft-launcher/pull/1897)）**：
  * 模组、资源包、光影包与数据包详情页上的长串 Minecraft 版本列表不再把卡片纵向撑得很长。卡片现保持紧凑单行排版，超出部分以 `+N` 徽章折叠，悬停即可平滑弹出完整版本列表。

![带有徽章与继承元数据的已翻译光影包](https://github.com/user-attachments/assets/a6d9ba8b-78a3-4b95-af28-3a0bb1e04691)

![AI 翻译对话框中的共享已翻译光影包选项](https://github.com/user-attachments/assets/0b4acd48-e3a6-4b64-b038-fbd0f02d7855)

![同时列出原版与已翻译 ZIP 的光影包详情面板](https://github.com/user-attachments/assets/a3581fcc-1b7e-410f-996b-c22124f8cb5b)

---

## 🤖 8. 新一代主进程 AI 助手架构与开发者工具

* **Shadow 风格 4 工具 VFS 与主进程 AI 助手（[PR #1893](https://github.com/Voxelum/x-minecraft-launcher/pull/1893)）**：
  * 将 XMCL 内置 AI 助手重构为以主进程为核心的新引擎，提供 4 个核心工具（`read`、`write`、`search`、`invoke_tool`）、虚拟资源（`v:*`）、内置工作流技能（`v:skills/`）、基于 `vfs_rollback` 的一键撤销、参数感知风险确认、带主进程凭据注入的白名单 `fetch`，以及由内置助手与外部 MCP 共享的统一 67 命令工具层（共精简超过 8,400 行重复代码）。
* **开发者模式预发布 API 切换（[PR #1890](https://github.com/Voxelum/x-minecraft-launcher/pull/1890)）**：
  * 开发者与测试人员现可在**开发者模式**下自由切换 `production` 与 `staging` API 环境，配备隔离的钥匙串槽位、独立 flights 缓存、一键重启以及醒目的系统栏 `STAGING` 标识。

---

## 🐛 9. 关键错误修复与稳定性改进

* **CurseForge 8 位数文件 ID 修复（#1891）**：修复了超过 8 位数的 CurseForge 文件 ID 的回退下载 URL 生成逻辑（`Math.floor(id / 1000)` / `id % 1000`），避免出现 HTTP 403 安装失败。
* **全局启动选项同步修复（#1892）**：修复了 `SettingGlobal` 与 `SettingJava` 在组件卸载时互相覆盖 `prependCommand` 和 `vmOptions` 修改的问题。
* **Modrinth 布局与市场界面打磨（`5beada57`、`8a93680e`、`d3cee97a`、`002628dc`、`8eaab557`、`bb5e2808`）**：延迟头部 Teleport 以防止路由切换崩溃、统一标签栏高度与间距、修复仅本地模组的详情操作、将实例自动修复提升至顶层菜单，并在 Together 订阅状态变更时立即刷新 AI 助手权限。
* **运行时、Java 与 WebGL 加固（`f029cddf`、`5b4f03da`、`fc7ec65a`、`49434b92`）**：隔离暂存下载与解压归档句柄、新增 EISDIR 启动链接恢复机制、为 Windows Java 版本探测超时增加重试、在 SkinView/Halo 中优雅处理 WebGL 上下文创建失败，并加固遥测错误上报链路。
* **展示全部 GitHub 贡献者（#1887）与 29 种语言本地化（`06974cea`）**：突破默认 30 条 API 上限以展示全部 GitHub 贡献者，并在全部 29 种语言中更新了共享配置文案。

---

感谢 XMCL 社区中每一位参与开发、测试、翻译与打磨 **XMCL v0.76.0** 的朋友！立即更新，体验全新功能吧。

</PostDetail>
