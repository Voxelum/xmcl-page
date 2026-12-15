---
date: 2026-11-28
title: "XMCL v0.74.0：单模组独立更新、AI 光影包翻译、自动构建修复、文件夹自动分组与 Java 配置文件"
description: "XMCL v0.74.0 现已发布！探索单模组更新与版本切换快捷入口、光影包语言文件 AI 翻译、实例自动构建修复、文件夹自定义与自动分组、Java 配置文件与内置 Java 安装器、全部 27 种语言 100% 本地化覆盖及多项关键稳定性修复。"
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
cover: https://github.com/user-attachments/assets/2b0f0f08-1b8c-4fd3-8b49-380d6a2a60f6
---

<PostDetail>

我们非常高兴地宣布 **[XMCL v0.74.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.74.0)** 正式发布！本次更新为整合包玩家和进阶用户带来了一系列贴心的体验升级：单模组一键更新与版本快捷切换、AI 驱动的光影包语言文件翻译、损坏实例的自动构建修复、支持自动分组的自定义实例文件夹、全新的 Java 配置文件系统及内置 Java 安装器，以及覆盖全部 27 种启动器语言的 100% 本地化支持。

:::tip 更新现已可用
**XMCL v0.74.0** 已全面支持 Windows、macOS 和 Linux。你可以直接通过启动器内置更新器升级，从 **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.74.0)** 下载独立安装包，或通过 **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)** 获取更新。
:::

---

## 🔄 1. 单模组独立更新与版本快捷切换

在大型模组实例中管理更新如今更快速、更精准（[PR #1874](https://github.com/Voxelum/x-minecraft-launcher/pull/1874)）：

* **单模组更新按钮**：执行**检查更新**后，每个存在可用更新的模组图标上方都会显示**更新模组**按钮。点击后打开的确认弹窗仅作用于该模组自身文件，同时完整保留其余待更新项。
* **直达“切换版本”快捷按钮**：在启用开关旁新增专属的**切换版本**按钮，点击即可直接跳转至对应平台（Modrinth 与 CurseForge 关联模组均支持）的**版本**标签页，即便当前已选中该模组也能一键直达。
* **更紧凑的启用开关**：已安装模组的开关尺寸精简为 `39 × 24 px`（原为 `52 × 32 px`），让模组列表更清爽、信息密度更高。

![模组图标上的单模组更新按钮与启用开关旁的切换版本快捷按钮](https://raw.githubusercontent.com/Voxelum/x-minecraft-launcher/6cc558ee564cdfd92eb106a4bc2b2a36771b32a4/mod-row-actions.png)

![单模组更新确认对话框](https://raw.githubusercontent.com/Voxelum/x-minecraft-launcher/6cc558ee564cdfd92eb106a4bc2b2a36771b32a4/update-mod.png)

![点击切换版本快捷按钮直接打开版本标签页](https://raw.githubusercontent.com/Voxelum/x-minecraft-launcher/6cc558ee564cdfd92eb106a4bc2b2a36771b32a4/change-version.png)

---

## 🌐 2. AI 翻译光影包语言文件

想用母语读懂复杂的光影设置项吗？XMCL v0.74.0 为已安装光影包内的 `.lang` 文件引入了集成式 AI 翻译工作流（[PR #1871](https://github.com/Voxelum/x-minecraft-launcher/pull/1871)）：

* **免解压扫描压缩包**：直接在任意光影包的齿轮菜单中点击 **“AI 翻译语言文件”**。XMCL 无需解压压缩包即可自动扫描 `.zip` 内的 `lang/*.lang` 和 `shaders/lang/*.lang`。
* **复用已配置的 AI 服务商**：使用你在设置中已配置的 AI 端点、模型与 API 密钥进行并行批量翻译（API 密钥安全保留在主进程中，绝不暴露给渲染进程）。
* **安全的格式保护与合并**：自动保护 Minecraft 颜色/格式代码（`§`/`&`）、占位符（`%s`、`%1$s`、`%%`）及字面 `\n` 换行符，同时完整保留注释、BOM、换行风格、键顺序以及已有的人工翻译。
* **原子写回与失败回滚**：通过临时文件与备份交换以原子方式写回更新后的压缩包——一旦出现任何异常，原始光影包将完好无损地回滚恢复。

![AI 光影包语言文件翻译对话框](https://github.com/user-attachments/assets/2b0f0f08-1b8c-4fd3-8b49-380d6a2a60f6)

---

## 🛠️ 3. 自动构建修复

全新推出的**自动构建修复（Automatic Build Repair）**工作流让排查和修复损坏的整合包变得前所未有的轻松（[PR #1873](https://github.com/Voxelum/x-minecraft-launcher/pull/1873)）：

* **触手可及的入口**：可直接从实例右键菜单、主页启动按钮菜单，或在游戏启动失败弹出的崩溃退出对话框中一键启动自动构建修复。
* **自动依赖与崩溃分析**：自动扫描实例中缺失或不兼容的模组依赖、解析崩溃报告，并提供一键自动修复方案，助你的整合包重新顺利启动。

![自动构建修复菜单入口](https://github.com/user-attachments/assets/8451868c-9d33-43d1-a542-bf422d1018e9)

![自动构建修复对话框](https://github.com/user-attachments/assets/bfcab048-b341-4a56-a55d-82e2a608d982)

---

## 📁 4. 文件夹自定义与自动分组

借助**文件夹自定义与自动分组**功能，井井有条地管理几十个 Minecraft 实例如今毫不费力（[PR #1850](https://github.com/Voxelum/x-minecraft-launcher/pull/1850)）：

* **自动分组**：按 Minecraft 版本或模组加载器等维度自动将实例归类到整洁的文件夹中，随着实例库不断增长，侧边栏依然清爽有序。
* **自定义文件夹样式**：直接在启动器侧边栏为实例文件夹定制名称、颜色与视觉样式。

#### 文件夹自定义与自动分组视频演示：
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/16cad80b-2e92-430b-838a-97d832b69c8c" type="video/mp4">
  Your browser does not support the video tag.
</video>

![文件夹自定义与自动分组视图](https://github.com/user-attachments/assets/3f2d721f-5121-4a25-b920-a0b54d07dd8b)

![文件夹自动分组设置](https://github.com/user-attachments/assets/90a94dbe-5801-47a7-801b-00155c72e00c)

![文件夹自定义选项](https://github.com/user-attachments/assets/4655c7d9-b89a-40f2-8d2d-2079a7149d1e)

---

## ☕ 5. Java 配置文件与内置 Java 安装器

v0.74.0 通过全新的 **Java 配置文件（Java Profiles）**与专属 **Java 安装器**彻底革新了 Java 运行时管理体验（[PR #1859](https://github.com/Voxelum/x-minecraft-launcher/pull/1859)）：

* **按配置区分启动参数**：创建多套独立的 Java 配置文件，每套均可单独配置前置命令（`Prepend Command`）与自定义 `JVM Options`。
* **全新 Java 安装器窗口**：直接在 XMCL 内手动浏览并安装指定版本的 Java，自由选择偏好的 Java 发行商，并通过全新归档安装器驱动自动安装。
* **启动时 Java 更新检测**：启动实例时自动检测 Java 运行时是否有可用更新。
* **更清爽的 Java 设置体验**：在设置侧边栏新增专属 **Java 设置**入口、已安装 Java 列表按版本号排序、清晰标注运行时是由 XMCL 安装还是手动导入、优化内存条间距，并在移除由启动器安装的运行时自动清理磁盘文件。
* **Linux 旧版 Java 修复**：修复了 Mojang 提供的旧版 Java（`Java 8.0.202`）在 Linux 上无法完成安装的问题。

![Java 设置与配置文件](https://github.com/user-attachments/assets/696101d9-b44e-427c-aec8-7cd94c17f1af)

![内置 Java 安装器窗口](https://github.com/user-attachments/assets/20eb8fdd-3a5c-44d7-9dd6-cc344648e930)

![Java 更新提示与配置文件标识](https://github.com/user-attachments/assets/3e047421-6f9e-4c61-8b6f-dc89e724ca19)

---

## 🌍 6. 全部 27 种语言 100% 本地化覆盖

得益于社区大力推动的本地化协作（[PR #1849](https://github.com/Voxelum/x-minecraft-launcher/pull/1849)、[PR #1855](https://github.com/Voxelum/x-minecraft-launcher/pull/1855)）：

* **启动器支持的全部 27 种语言**均已达成 **100% 翻译覆盖率**。
* **波兰语字体与翻译升级（#1855）**：更新了波兰语译文，并升级内置 Roboto 字体，使 `ą`、`ę` 等扩展拉丁字符在各处均能清晰锐利地显示。

---

## 🐛 7. 错误修复与体验优化补丁

* **安全禁用附属模组（#1846）**：禁用模组附属插件时现在**仅禁用显式选中的模组**——避免 XMCL 静默连带禁用必需的主体内容模组（如 Terramity 或 Sophisticated Storage）而引发存档数据丢失风险。
* **持久化分栏宽度（#1863）**：拖拽分隔栏（例如模组列表与筛选栏之间）调整后的宽度现会在页面切换和重启后持久保留。
* **更易读的游玩时长（#1854）**：实例游玩时长现以“小时 + 分钟”形式清晰展示（例如显示 `1 hour 20 minutes` 而非 `1.33 hours`）。
* **遵循系统区域设置的日期格式（#1858）**：日期显示现独立于界面语言，尊重操作系统的区域日期格式设置（例如在 `pl-PL` 系统区域设置下使用 `en-US` 界面时，仍显示 `15.11.2026`）。
* **修复 YouTube 嵌入错误 153（#1865）**：修复了整合包介绍页面中嵌入的 YouTube 视频出现 `Video player configuration error 153` 报错的问题。
* **CurseForge 搜索卡片图片回退（#1868）**：当小尺寸 CDN 缩略图返回 `404` 时，自动保留并回退至原始 CurseForge 图标/画廊链接。
* **Linux 混合双显卡检测修复（#1864）**：修复了 Linux 混合显卡环境下的独立显卡识别（已在 AMD + AMD 和 Intel + NVIDIA 组合上验证通过）。
* **备份稳定性（`d29c6998`）**：正确处理 Windows 磁盘根目录路径，并确保备份创建时的归档流完整落盘。
* **更新面板滚动修复（#1844）**：修复了“更新实例”弹窗内虚拟化文件列表高度异常收缩并截断行内容的问题。
* **服务端错误清晰呈现（#1847）**：在界面中明确提示服务端准备与操作失败原因，不再静默失败。
* **解压包修复（#1867）**：为 `@xmcl/unzip` 准备并发布了修复后的 npm 包。

![整合包页面中修复后的嵌入 YouTube 播放器](https://github.com/user-attachments/assets/df74bcaf-d4f2-42ef-8a07-6befc630236b)

---

衷心感谢所有让 **XMCL v0.74.0** 成为现实的贡献者、译者与测试者！立即更新，享受更加丝滑顺畅的 Minecraft 体验。

</PostDetail>
