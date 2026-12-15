---
date: 2026-07-11
title: "XMCL 现已通过 Flathub 官方认证！"
description: "我们很高兴地宣布，XMCL 已在 Flathub 上获得官方认证徽章。了解我们完成应用认证与配置元数据的历程。"
category: Announcement
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: VolodiaKraplich
    role: Flatpak & Metadata Packaging
    gitlab: https://gitlab.com/VolodiaKraplich
---

<PostDetail>

我们非常高兴地宣布，**XMCL** 现已在 **Flathub** 上获得官方认证！现在，你可以在商店中我们启动器的旁边看到蓝色的认证徽章。

👉 前往查看：**[Flathub 上的 app.xmcl.voxelum](https://flathub.org/en/apps/app.xmcl.voxelum)**

## 我们的认证历程

之前由于缺少许多必要配置，我们一直未能通过审核；但现在我们已经全部搞定——认证徽章，你好！

在 Flathub 上获得认证需要证明与 App ID 相关联域名的所有权。由于我们的 App ID 是 `app.xmcl.voxelum`，我们需要证明对域名的控制权，并满足 Flathub 现代 AppStream 验证器要求的多项元数据检查。

以下是我们为达成认证所解决的问题：

### 1. 域名所有权验证
Flathub 通过在特定的安全 URL 下查找唯一的验证令牌来验证开发者身份。我们在官方网站（`xmcl.app`）的 `.well-known/` 目录下添加了验证令牌：
- URL：`https://xmcl.app/.well-known/org.flathub.VerifiedApps.txt`

网站部署令牌后，Flathub 立即完成了对 `xmcl.app` 域名的验证。

### 2. 完善 AppData / AppStream 元数据
为了符合 Flathub 严格的质量标准，我们更新了 `app.xmcl.voxelum.metainfo.xml` 中的应用描述和元数据规范：
- **简洁友好的简介**：将应用摘要精简为 **“Play and manage Minecraft”**（35 个字符以内、非技术向，且不含冗余冠词或重复的应用名称）。
- **素材更新**：将元数据包中的所有旧截图替换为最新 XMCL 界面的高清截图，全面展示我们的多实例管理器、整合包浏览器、模组下载器、服务器面板以及游戏创建流程。

## 这对你意味着什么

Flathub 上的蓝色认证勾号意味着你可以完全放心地下载和更新 XMCL——该 Flatpak 软件包已通过验证，并由官方开发团队直接维护。

感谢社区中每一位成员一直以来的支持！

</PostDetail>
