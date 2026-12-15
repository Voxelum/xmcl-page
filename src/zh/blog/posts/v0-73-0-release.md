---
date: 2026-10-31
title: "XMCL v0.73.0：备份与自动恢复系统、带安全编辑器的截图管理器、全新模组市场与快捷账号切换器"
description: "XMCL v0.73.0 正式发布！深入探索版本亮点：功能完善的备份与定时后台自动备份、内置图像编辑器的原生截图管理器、保留搜索状态的现代模组市场改版、可验证的 Packwiz 导出、侧边栏头像快捷账号切换器以及核心稳定性加固。"
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
cover: https://github.com/user-attachments/assets/b110bf62-102e-4e03-97d0-556689211184
---

<PostDetail>

我们非常高兴地宣布 **[XMCL v0.73.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.73.0)** 正式发布！本次重磅功能更新带来了呼声极高、稳健可靠的备份与恢复系统（支持后台自动备份）、集成图像编辑工具的启动器原生截图管理器、支持保留搜索状态的全新模组市场、经过校验的 Packwiz 导出功能、侧边栏快捷账号切换器以及多项核心引擎优化。

:::tip 更新现已可用
**XMCL v0.73.0** 已全面支持 Windows、macOS 和 Linux。你可以直接通过启动器内置更新器升级，从 **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.73.0)** 下载独立安装包，或通过 **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)** 获取更新。
:::

---

## 🌟 1. 完善的备份与恢复系统（支持后台自动备份）

保护你的 Minecraft 世界、游戏实例和个人配置至关重要。v0.73.0 引入了一套功能完备且高可靠性的备份与恢复子系统（[PR #1815](https://github.com/Voxelum/x-minecraft-launcher/pull/1815)）。

![XMCL 备份与恢复系统](https://github.com/user-attachments/assets/b110bf62-102e-4e03-97d0-556689211184)

### 核心备份能力：
* **便携单文件归档（`.xmclbackup` / `.zip`）**：
  * 支持备份并恢复启动器配置（`setting.json`）、已保存合集（`collections.json`）、自定义视觉主题与媒体素材（`theme.json`、`theme.css`、`theme-media/`）以及选定的 Java 版游戏实例。
  * **智能文件排除**：XMCL 会自动排除共享核心库、原版 Minecraft 资源以及临时日志/缓存目录，确保备份包轻巧紧凑、打包速度飞快，不会浪费数 GB 的冗余空间。
  * **双模组归档模式**：
    1. *完整模组文件（`.jar`）* — 完全自包含的离线快照。
    2. *仅轻量模组清单（`mods-list.json`）* — 仅记录模组 ID、版本与哈希值的超精简清单，恢复时自动重新下载缺失文件。
* **细粒度实时监控**：
  * 实时展示各分类进度计数、已用时间与预计剩余时间，并集成诊断活动日志。
* **灵活的冲突处理**：
  * 当恢复的实例与现有文件夹重名时，可自由选择**重命名**、**覆盖**或**跳过**。

### 后台自动备份：
* **默认关闭**，以免占用不必要的磁盘空间与后台 CPU 资源。
* 支持选择一个或多个 Java 实例（自动过滤基岩版配置）。
* **可自定义计划周期**：支持每隔 30 分钟，或每 1、2、6、12、24 小时自动触发后台快照。
* **自动保留轮换（`maxBackups`）**：自动清理旧备份，防止磁盘被占满。
* **细粒度内容筛选**：精确勾选要归档的组件（存档/世界、配置文件、模组、资源包、光影包或启动器设置）。
* **手动“立即运行”按钮**及历史记录列表，支持一键**恢复**、**在文件夹中显示**与**删除**。

#### 备份与恢复系统视频演示：
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/8375af05-b16b-433f-a1aa-184fffd9511f" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## 📸 2. 原生截图管理器（支持安全编辑与文件操作）

全新内置的截图管理器让管理游戏里的精彩瞬间变得轻松惬意（[PR #1803](https://github.com/Voxelum/x-minecraft-launcher/pull/1803)、[PR #1824](https://github.com/Voxelum/x-minecraft-launcher/pull/1824)）。

### 主要特性：
* **响应式视觉图库**：在简洁的响应式缩略图网格中查看单个实例或全部实例的截图，并附带时间戳与文件大小信息。
* **原画全屏灯箱**：以原始画质鉴赏截图，支持流畅缩放与方向键快速翻页。
* **快捷文件操作**：
  * 一键将图片或文件路径直接复制到剪贴板。
  * 安全重命名或删除截图，并配有确认防护。
  * 单击即可在系统原生文件管理器（Explorer、Finder 或 Nautilus）中定位截图文件。
* **内置图像编辑器**：
  * 无需离开启动器即可进行裁剪、高亮标记、添加文字批注以及绘制指引箭头，轻松修饰作品后直接分享到 Discord。
* **无干扰弹窗集成**：以模态弹窗形式打开，完整保留当前页面状态、键盘焦点与局部拖拽操作。

#### 截图管理器图库视频演示：
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/8d34059d-0550-4f09-91f2-f3df9ad821dc" type="video/mp4">
  Your browser does not support the video tag.
</video>

#### 截图编辑器视频演示：
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/66afcf23-5520-4282-97d1-080df9722e91" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## 🛒 3. 全新现代模组市场（保留搜索状态）

社区内容市场迎来了视觉与架构的双重升级（[PR #1805](https://github.com/Voxelum/x-minecraft-launcher/pull/1805)）：

* **焕新的卡片排版与布局**：全新的项目卡片更清晰地呈现作者署名、支持的模组加载器以及来自 Modrinth 与 CurseForge 的下载统计。
* **搜索状态持久化**：
  * 点进项目详情页后再返回列表时，不再重置你的搜索关键词、已选筛选标签或滚动条位置。
* **即时快捷筛选**：提供模组加载器（Forge、Fabric、Quilt、NeoForge）、目标 Minecraft 版本以及客户端/服务端运行环境的快速切换标签。

#### 全新模组市场视频演示：
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/d12e9fe9-c81a-4868-97bd-a1db339094ec" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## ⚡ 4. 快捷账号切换右键菜单

针对管理多个游戏账号或在微软正版登录与第三方认证服务器之间频繁切换的玩家，v0.73.0 新增了即时上下文切换菜单（[PR #1808](https://github.com/Voxelum/x-minecraft-launcher/pull/1808)）：

* 右键点击左侧导航栏中的用户头像即可呼出快捷菜单。
* 无需跳转到完整的账号设置页，即可在任意已配置账号（Microsoft、离线、Ely.by、LittleSkin）之间一键切换。
* 当前激活的账号会有清晰标识，并随时提供“添加账号”快捷入口。

#### 快捷账号切换器视频演示：
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/6924be8e-c4ee-4813-8517-6b148a47f3a2" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## 📦 5. 经过校验的 Packwiz 导出与整合包构建器增强

整合包作者和服主获得了更强大的导出工具（[PR #1804](https://github.com/Voxelum/x-minecraft-launcher/pull/1804)）：

* **Packwiz 格式导出**：生成包含加密文件哈希的标准 `pack.toml` 和 `index.toml` 清单。Packwiz 是基于 Git 托管整合包与轻量客户端热更新的理想格式。
* **更顺手的整合包构建器**：优化了构建 CurseForge 或 Modrinth 分发包时挑选配置文件、覆盖文件（overrides）与资源包的文件选择流程。

---

## 🛠️ 6. 错误修复、稳定性补丁与引擎加固

除重磅新功能外，v0.73.0 还包含覆盖全平台的关键稳定性补丁：

* **截图弹窗细节打磨（#1824）**：统一工具栏内边距、消除全屏灯箱模式下多余的圆角裁剪，并补全中文及多语言本地化文本。
* **反馈与遥测防护（#1817）**：加固错误上报与用户反馈服务，防止触发崩溃循环。
* **核心安装器导入修复（#1809）**：将 `@xmcl/installer` 切换为公开包导入路径，使下游项目在 Monorepo 工作区之外也能正常加载。
* **精准匹配目标 Java 运行时（#1813、`ecc13691`）**：点击“安装”时，自动根据所选 Minecraft 版本与模组加载器解析并下载所需的确切 Java 版本（例如 Java 17 或 21）。
* **AI 助手对话性能优化（#1812）**：移除了 AI 助手聊天记录上的深度响应式监听，消除复杂排错长对话中的高 CPU 占用峰值与掉帧现象。
* **DeskGap / Electron 集成（`b64e90f6`）**：为辅助窗口补充了空闲回调 Polyfill 并暴露平台级更新器能力。
* **认证错误状态清理（`029f9ba4`）**：在不同认证服务之间切换时，立即清除遗留的登录错误提示。
* **Windows Java 控制台闪窗抑制（`e43edcbe`）**：屏蔽后台检测 Java 运行时闪烁出现的黑色控制台窗口，并修复了微软 OAuth 回环重定向处理。

---

感谢所有参与测试、翻译和打磨本版本的社区贡献者与玩家们！立即下载 **XMCL v0.73.0**，畅享游戏吧！

</PostDetail>
