---
date: 2026-12-13
title: "XMCL v0.77.0 & v0.77.1：AI 创意工作室、SparkX 动态形象、专属服务器界面、置顶世界、模组锁定与内置博客订阅"
description: "XMCL v0.77.0 & v0.77.1 现已发布！探索 AI 创意工作室（3D 模型、体素蓝图、数据包与多层皮肤）、SparkX 动态助手形象、Together 专属服务器租赁 v1 界面、一键直进置顶单人世界、模组版本锁定与 Minecraft 升级兼容性预览、本地整合包原地更新、启动器内置 XMCL 博客与 Java 版更新日志、5 步引导向导、微软试玩模式以及大屏模式全面修复。"
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
cover: https://gist.githubusercontent.com/xmcladmin/d5d02b1c428ab846f4cc1b947389bbbe/raw/d81f2a0cd65047b8766b88e4b395d78a5429d495/agent-model-3d-modal.png
---

<PostDetail>

我们非常高兴地宣布 **[XMCL v0.77.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.0)** 及后续 **[v0.77.1](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.1)** 正式发布！这一里程碑更新带来了一体化的 **AI 创意工作室**、全新动态 **SparkX** 助手形象、焕然一新的 **XMCL Together 专属服务器**界面、一键直进**置顶单人世界**、附带 Minecraft 版本升级兼容性预览的**模组版本锁定**、**本地整合包原地更新**、启动器内置的 **XMCL 博客与 Java 版更新日志流**、目标导向的 **5 步新手引导向导**、**微软试玩模式（Demo Mode）**登录，以及重磅的**大屏模式**与界面细节打磨。

:::tip 更新现已可用
**XMCL v0.77.1**（包含 v0.77.0 全部新特性以及 SparkX 与界面/联机修复）已全面支持 Windows、macOS 和 Linux。你可以通过启动器内置更新器直接升级，从 **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.1)** 下载安装包（包含 Windows DeskGap 未签名预览版），或通过 **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)** 获取更新。
:::

---

## 🎨 1. AI 创意工作室与 SparkX 动态形象

XMCL 内置 AI 助手不仅迎来了强大的创作工具套件，还换上了焕然一新的视觉形象（[PR #1907](https://github.com/Voxelum/x-minecraft-launcher/pull/1907)、[PR #1927](https://github.com/Voxelum/x-minecraft-launcher/pull/1927)）：

* **AI 创意工作室（`@xmcl/model-studio`）**：
  * **3D 模型与像素纹理工作室**：支持编写原生 Minecraft Java 模型 JSON，提供批量几何操作（`add_elements`、`mirror`、`scale`、`translate`）、自动像素对齐 UV 打包与多面纹理绘制，并可在对话中直接交互式 3D 预览。
  * **体素蓝图构建器**：基于沙盒 JS 的体素构建器，支持拱门、屋顶、穹顶、螺旋楼梯、树木生成，以及 `.litematic` / `.schem` / `.schematic` / `.nbt` 格式的导入与导出。
  * **数据包与多层皮肤工作室**：生成并检视自定义数据包与多层 Minecraft 皮肤，配备交互式 3D 预览弹窗。
* **SparkX 形象与状态动效（v0.77.1，#1927）**：
  * 将助手侧边栏、命令面板和聊天窗口中的通用图标替换为自适应主题的 SVG+CSS **SparkX** 徽标，支持丝滑的状态动画（`idle`、`thinking`、`working`、`confirm`、`error`）并完整兼容 `prefers-reduced-motion`。

![AI 创意工作室交互式 3D 模型预览弹窗](https://gist.githubusercontent.com/xmcladmin/d5d02b1c428ab846f4cc1b947389bbbe/raw/d81f2a0cd65047b8766b88e4b395d78a5429d495/agent-model-3d-modal.png)

![AI 创意工作室多层 3D 皮肤预览弹窗](https://gist.githubusercontent.com/xmcladmin/d5d02b1c428ab846f4cc1b947389bbbe/raw/3a533ec9559db7ac84f536713443db4060d975f6/agent-skin-3d-modal.png)

![侧边栏与聊天对话框中的 SparkX 助手形象](https://gist.githubusercontent.com/xmcladmin/85b8bb13998ee8035c49e5cd3185cfd2/raw/787dfe1313385250a36ce6d9778f9c413a76ca0c/01-agent-dialog-and-sidebar.png)

---

## 🌍 2. 启动即直达置顶单人世界

与 XMCL 现有的置顶服务器功能相呼应，你现在可以在启动游戏时直接进入最常玩的单人存档（[PR #1924](https://github.com/Voxelum/x-minecraft-launcher/pull/1924)）：

* **一键置顶**：点击存档列表中任意世界的图钉图标，在 Minecraft 1.20+ 版本中启动时会自动传入 `--quickPlaySingleplayer`，跳过标题界面直接载入世界。
* **清晰的状态提示与防护**：顶部标题栏显示 `· pinned: <world>`，底部展示快捷**取消置顶**横幅，并自动对不支持的版本（`< 1.20`）或缺失文件夹进行安全防护（若同时设置了置顶服务器，置顶服务器仍保持优先）。

![置顶单人世界的顶部徽章与底部横幅](https://gist.githubusercontent.com/yan-cat/b332438f6e13f64de9931fdc11893cf3/raw/save-banner2.png)

---

## 📦 3. 模组版本锁定、Minecraft 升级预览与原地整合包更新

面向进阶玩家与联机小队，模组与整合包管理迎来三项重磅升级：

* **模组版本锁定与 Minecraft 升级对话框（[PR #1923](https://github.com/Voxelum/x-minecraft-launcher/pull/1923)）**：
  * 通过右键菜单将单个模组锁定在当前版本，避免批量更新意外覆盖关键固定版本。
  * 在将实例升级至更高游戏版本之前，可在专属的 **Minecraft 版本升级对话框**中预先查看模组与资源包的兼容性状态。
* **按来源平台筛选与按修改日期排序（[PR #1922](https://github.com/Voxelum/x-minecraft-launcher/pull/1922)）**：
  * 支持按来源（**Modrinth**、**CurseForge** 或 **本地**）筛选已安装模组，并支持按修改时间（最新/最早）排序及悬停查看精确时间戳。
* **本地整合包原地更新（[PR #1921](https://github.com/Voxelum/x-minecraft-launcher/pull/1921)）**：
  * 好友间分享的私有 `.zip` / `.mrpack` 整合包现已支持基于 `instance-lock.json` 差异比对在现有实例上**原地更新**——干净移除被替换的旧模组，同时完整保护个人客户端数据（按键绑定、视频设置、小地图数据、存档与截图）。

![模组版本锁定右键菜单与锁定状态](https://gist.githubusercontent.com/xmcladmin/bd7e574782653c093c06e7aba844d425/raw/b4650ef63aac41c9768eb1fc04a2761854e23bea/02-locked-mod-and-upgrade-panel.png)

![Minecraft 版本升级兼容性预览对话框](https://gist.githubusercontent.com/xmcladmin/bd7e574782653c093c06e7aba844d425/raw/f079826502d4090058d674bd3da41051d9b6797f/04-compat-dialog-mods.png)

![已安装模组的来源平台筛选面板](https://gist.githubusercontent.com/xmcladmin/22c77ecf004e4692037a247b02af69b2/raw/ab442c701c648cfe8ac575922c7e5de1de1d8a7f/01-vendor-filter-panel.png)

![本地整合包原地更新差异预览](https://gist.githubusercontent.com/xmcladmin/fcd4584dc48faada9903e9c23e8cd09b/raw/76dc6d2966cada2e2b996d40b5414acf1d9885b1/instance-update-preview.png)

---

## 🖥️ 4. XMCL Together 专属服务器租赁 v1 与全新服务器界面

针对托管专属服务器的玩家小队，v0.77.0 引入了 **Dedicated Rental v1** 运行时集成与以实例为核心彻底重塑的服务器界面（[PR #1902](https://github.com/Voxelum/x-minecraft-launcher/pull/1902)、[PR #1920](https://github.com/Voxelum/x-minecraft-launcher/pull/1920)、[PR #1908](https://github.com/Voxelum/x-minecraft-launcher/pull/1908)）：

* **焕新的专属服务器体验**：精简服务端包导出（自动过滤纯客户端模组）、官方 CDN 整合包一键部署、世界快照下载与重置、内联实时控制台日志追踪与 RCON 指令下发，以及按实例绑定服务器（目前面向 staging / 灰度测试开放）。
* **本地服务端与导出加固**：修复了服务端模组持久化/导出 Bug，改进了独立服务端整合包导出交互，并加固了本地服务器的安装、启动与控制台指令执行。

![全新设计的 XMCL Together 专属服务器主视图](https://gist.githubusercontent.com/xmcladmin/8b3996fa7e2e53d7a720d8a22628ea10/raw/5bfbd6eb2728a465d2a40c749df21d41813694f2/01-ready-hero.png)

![专属服务器内联实时控制台与 RCON 面板](https://gist.githubusercontent.com/xmcladmin/8b3996fa7e2e53d7a720d8a22628ea10/raw/de19c3f5f0fdf5eb61f39099b13c351038d25384/02-ready-inline-console.png)

---

## 📰 5. 启动器内置 XMCL 博客流、资讯源切换与 Java 版更新日志

无需离开启动器即可掌握最新动态（[PR #1912](https://github.com/Voxelum/x-minecraft-launcher/pull/1912)）：

* **实时 XMCL 博客集成**：直接从 `xmcl.app/uk/blog/`（乌克兰语）和 `xmcl.app/en/blog/`（其他语言）拉取官方发布文章，并完整支持多图截图拼贴展示。
* **资讯来源切换器**：在资讯顶部栏中自由切换 **全部（All）**、**Minecraft** 与 **XMCL 博客**。
* **Minecraft: Java 版更新日志**：自动将 Mojang 官方 Java 版更新日志与 Minecraft 资讯整合呈现。

![启动器内置 XMCL 博客流与资讯来源切换器](https://github.com/user-attachments/assets/a177e86e-36e2-42de-800b-35c4461e23b8)

---

## ✨ 6. 目标导向新手引导、试玩模式与大屏模式全面焕新

* **5 步目标导向设置向导（[PR #1906](https://github.com/Voxelum/x-minecraft-launcher/pull/1906)）**：重新设计的首次运行体验，整合语言/主题选择、自动启动器迁移（`Prism`、`CurseForge`、`Modrinth`、`PCL2`、`HMCL`、`Vanilla`）、游玩风格配置以及交互式**布局预览**（经典布局 vs Modrinth 风格 vs 轻量布局）。
* **微软账号试玩模式（[PR #1903](https://github.com/Voxelum/x-minecraft-launcher/pull/1903)）**：尚未购买 Minecraft 授权的微软账号现在也能顺利登录，并以官方**试玩模式（Demo Mode，`--demo`）**启动游戏，而不再弹出登录报错。
* **大屏模式重构与 29 种语言本地化（[PR #1914](https://github.com/Voxelum/x-minecraft-launcher/pull/1914)）**：重写基于 `requestAnimationFrame` 的手柄驱动并支持真实手柄过滤、修复 A 键重复触发点击、优化 800×400 与 1200×720 屏幕的响应式布局，并完成全部 29 种语言的完整本地化。

![目标导向新手引导向导的布局预览步骤](https://gist.githubusercontent.com/xmcladmin/48b78f005e330b8dcaf1eb71cfe55182/raw/step4-layout-modrinth.png)

![焕新后的大屏模式游戏库视图](https://gist.githubusercontent.com/xmcladmin/1343e3af81a728901727c866770c5ee5/raw/926130a716d5fa6a4da2b25ce5e519004210b4b0/library-1200x720.png)

---

## 🛠️ 7. AI 崩溃诊断、模组二分排查与 v0.77.1 细节打磨

* **确定性客户端/服务端崩溃诊断与批量模组二分排查（[PR #1918](https://github.com/Voxelum/x-minecraft-launcher/pull/1918)、[PR #1916](https://github.com/Voxelum/x-minecraft-launcher/pull/1916)、[PR #1915](https://github.com/Voxelum/x-minecraft-launcher/pull/1915)）**：XMCL 的 AI 助手现已能够精准归类客户端与服务端崩溃原因（显卡/光影冲突、Mixin 冲突、Java 版本不匹配、内存溢出 OOM、损坏的配置或存档），支持流式检索超大日志（`>8 MiB` 与 `.log.gz`）、检视 JAR 包、备份世界，并运行自动化二分法排查快速定位导致崩溃的罪魁祸首模组。
* **Modrinth 布局操作恢复与刘海裁剪修复（v0.77.1，[PR #1929](https://github.com/Voxelum/x-minecraft-launcher/pull/1929)）**：在 Modrinth 风格视图中恢复了上下文主操作按钮（**导出整合包**、**启动/停止服务器**、**保存 Modrinth 项目**），并消除了刘海侧边栏实例卡片的阴影/徽章裁剪问题。
* **丝滑虚拟滚动（#1919）**：消除了长模组列表与市场虚拟化列表中的滚动跳动问题。
* **联机信令可靠性提升（v0.77.1，#1926）**：自动忽略孤立或状态不匹配的远端 WebRTC Answer，防止触发连接错误。
* **Java 配置文件清空（#1913）与遥测脱敏（#1917、#1904）**：支持干净清空 Java 配置文件的前置命令与 JVM 参数，并为诊断遥测导出增加严格脱敏处理。

![v0.77.1 中恢复的 Modrinth 风格上下文主操作按钮](https://gist.githubusercontent.com/xmcladmin/70ff698b66d9c7685bf8b2641b278c2a/raw/725c5700d5ea3b5471bd0fc9f258adfd49db8def/01-modrinth-modpack-export.png)

---

感谢所有助力塑造 XMCL 的贡献者、译者与玩家们！立即更新至 **XMCL v0.77.1**，尽情体验所有新功能吧。

</PostDetail>
