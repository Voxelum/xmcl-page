---
date: 2026-11-28
title: "XMCL v0.74.0: Per-Mod Updates, AI Shader Pack Translation, Automatic Build Repair, Folder Auto-Grouping & Java Profiles"
description: "XMCL v0.74.0 is out now! Explore per-mod update & version shortcuts, AI translation for shader pack language files, automatic instance build repair, folder customization with auto-grouping, Java profiles & built-in Java installer, 100% coverage across all 27 locales, and key stability fixes."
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

We are excited to announce the official release of **[XMCL v0.74.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.74.0)**! This release brings major quality-of-life upgrades for modpack players and power users alike: one-click per-mod updates and version switching, AI-powered translation for shader pack language files, automatic build repair for broken instances, customizable instance folders with auto-grouping, a brand-new Java Profiles system with an integrated Java installer, and 100% localization coverage across all 27 supported launcher languages.

:::tip UPDATE NOW AVAILABLE
**XMCL v0.74.0** is available across Windows, macOS, and Linux. Update directly using the built-in launcher updater, download standalone installers from **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.74.0)**, or update via **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 🔄 1. Per-Mod Update & Version Shortcuts

Managing updates in large modded instances is now faster and far more surgical ([PR #1874](https://github.com/Voxelum/x-minecraft-launcher/pull/1874)):

* **Single-Mod Update Button**: After running **Check for Updates**, each mod with an available update displays an **Update mod** button right over its icon. Clicking it opens the confirmation dialog scoped strictly to that mod's files while preserving all other pending updates.
* **Direct "Change Version" Shortcut**: A dedicated **Change version** button beside the enable toggle jumps straight to the provider's **Versions** tab (for both Modrinth and CurseForge linked mods), even when that mod is already selected.
* **Compact Enable Switch**: The installed-mod toggle switch has been slimmed down (`39 × 24 px` instead of `52 × 32 px`) for cleaner, denser mod lists.

![Per-mod update button over mod icon and Change version shortcut beside the enable switch](https://raw.githubusercontent.com/Voxelum/x-minecraft-launcher/6cc558ee564cdfd92eb106a4bc2b2a36771b32a4/mod-row-actions.png)

![Single-mod update confirmation dialog](https://raw.githubusercontent.com/Voxelum/x-minecraft-launcher/6cc558ee564cdfd92eb106a4bc2b2a36771b32a4/update-mod.png)

![Change version shortcut opening Versions tab directly](https://raw.githubusercontent.com/Voxelum/x-minecraft-launcher/6cc558ee564cdfd92eb106a4bc2b2a36771b32a4/change-version.png)

---

## 🌐 2. AI Translation for Shader Pack Language Files

Want to read complex shader settings in your native language? XMCL v0.74.0 introduces an integrated AI translation workflow for `.lang` files inside installed shader packs ([PR #1871](https://github.com/Voxelum/x-minecraft-launcher/pull/1871)):

* **Zero-Extraction Zip Scanning**: Trigger **"AI translate language files"** directly from any shader pack's gear menu. XMCL scans `lang/*.lang` and `shaders/lang/*.lang` inside the `.zip` archive without needing to extract the pack.
* **Reuses Your Configured AI Provider**: Translates in parallel batches using the AI endpoint, model, and API key already configured in Settings (API keys stay securely in the main process and are never exposed to the renderer).
* **Safe Formatting & Merge**: Automatically protects Minecraft color/formatting codes (`§`/`&`), placeholders (`%s`, `%1$s`, `%%`), and literal `\n` breaks while preserving comments, BOM, line endings, key order, and existing manual translations.
* **Atomic Write-Back with Rollback**: Writes the updated archive atomically using a temporary file and backup swap—if anything fails, your original shader pack is restored untouched.

![AI Shader Pack Language Translation Dialog](https://github.com/user-attachments/assets/2b0f0f08-1b8c-4fd3-8b49-380d6a2a60f6)

---

## 🛠️ 3. Automatic Build Repair

Diagnosing and fixing broken modpacks just got significantly easier with the new **Automatic Build Repair** workflow ([PR #1873](https://github.com/Voxelum/x-minecraft-launcher/pull/1873)):

* **Accessible Right Where You Need It**: Launch Automatic Build Repair directly from the instance context menu, the Home launch button menu, or the game crash exit dialog when a launch fails.
* **Automated Dependency & Crash Analysis**: Scans your instance for missing or incompatible mod dependencies, analyzes crash reports, and offers one-click automated repair actions to get your modpack booting cleanly again.

![Automatic Build Repair menu entry](https://github.com/user-attachments/assets/8451868c-9d33-43d1-a542-bf422d1018e9)

![Automatic Build Repair dialog](https://github.com/user-attachments/assets/bfcab048-b341-4a56-a55d-82e2a608d982)

---

## 📁 4. Folder Customization & Auto-Grouping

Keeping dozens of Minecraft instances organized is now effortless with **Folder Customization & Auto-Grouping** ([PR #1850](https://github.com/Voxelum/x-minecraft-launcher/pull/1850)):

* **Automatic Grouping**: Automatically organize instances into neat folders by criteria such as Minecraft version or mod loader, keeping your sidebar tidy as your library grows.
* **Custom Folder Styling**: Personalize instance folders with custom names, colors, and visual presentation directly from the launcher sidebar.

#### Folder Customization & Auto-Grouping Video Demo:
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/16cad80b-2e92-430b-838a-97d832b69c8c" type="video/mp4">
  Your browser does not support the video tag.
</video>

![Folder customization and auto-group view](https://github.com/user-attachments/assets/3f2d721f-5121-4a25-b920-a0b54d07dd8b)

![Folder auto-group settings](https://github.com/user-attachments/assets/90a94dbe-5801-47a7-801b-00155c72e00c)

![Folder customization options](https://github.com/user-attachments/assets/4655c7d9-b89a-40f2-8d2d-2079a7149d1e)

---

## ☕ 5. Java Profiles & Built-in Java Installer

Version 0.74.0 completely revamps Java runtime management with **Java Profiles** and a dedicated **Java Installer** ([PR #1859](https://github.com/Voxelum/x-minecraft-launcher/pull/1859)):

* **Per-Profile Launch Arguments**: Create distinct Java profiles, each with its own `Prepend Command` and custom `JVM Options`.
* **New Java Installer Window**: Manually browse and install specific Java versions right inside XMCL, choose your preferred Java vendor, and power automatic Java installations through the new archive installer.
* **Launch-Time Java Update Check**: Automatically checks for Java updates when launching an instance.
* **Cleaner Java Settings UX**: Dedicated **Java Settings** button in the Settings sidebar, version-sorted installed Java lists, clear badges showing whether a runtime was installed by XMCL or imported, improved memory-bar spacing, and automatic cleanup on disk when removing launcher-installed runtimes.
* **Linux Legacy Java Fix**: Fixed legacy Java (`Java 8.0.202` provided by Mojang) failing to complete installation on Linux.

![Java Settings and Profiles](https://github.com/user-attachments/assets/696101d9-b44e-427c-aec8-7cd94c17f1af)

![Built-in Java Installer window](https://github.com/user-attachments/assets/20eb8fdd-3a5c-44d7-9dd6-cc344648e930)

![Java update notification and profile indicator](https://github.com/user-attachments/assets/3e047421-6f9e-4c61-8b6f-dc89e724ca19)

---

## 🌍 6. 100% Localization Coverage Across All 27 Languages

Thanks to a massive community localization push ([PR #1849](https://github.com/Voxelum/x-minecraft-launcher/pull/1849), [PR #1855](https://github.com/Voxelum/x-minecraft-launcher/pull/1855)):

* **All 27 supported launcher locales** have been brought to **100% translation coverage**.
* **Polish Typography & Translations (#1855)**: Updated Polish translations and upgraded bundled Roboto fonts so Latin Extended characters like `ą` and `ę` render crisply everywhere.

---

## 🐛 7. Bug Fixes & Quality-of-Life Patches

* **Safe Addon Disabling (#1846)**: Disabling a mod addon now disables **only explicitly selected mods**—preventing XMCL from silently disabling required parent content mods (such as Terramity or Sophisticated Storage) and risking world data loss.
* **Persistent Split Pane Sizes (#1863)**: Resize bars (such as between the mod list and filters) now remember their widths across navigation and restarts.
* **Human-Readable Playtime (#1854)**: Instance playtime is now displayed cleanly in hours and minutes (e.g., `1 hour 20 minutes` instead of `1.33 hours`).
* **System-Locale Date Formatting (#1858)**: Displayed dates now respect your operating system's regional date format independently of UI language (e.g., `15.11.2026` when using `pl-PL` regional settings with `en-US` UI).
* **YouTube Embed Error 153 Fix (#1865)**: Fixed `Video player configuration error 153` on modpack description pages with embedded YouTube videos.
* **CurseForge Search Card Image Fallback (#1868)**: Keeps original CurseForge logo/gallery URLs as automatic fallbacks whenever smaller CDN thumbnails return `404`.
* **Linux Hybrid GPU Detection (#1864)**: Fixed dedicated GPU detection on hybrid Linux setups (tested on both AMD + AMD and Intel + NVIDIA).
* **Backup Stability (`d29c6998`)**: Properly handles Windows drive roots and ensures clean archive flushing during backup creation.
* **Update Panel Scroll Fix (#1844)**: Prevented the virtualized file list inside the Update Instance dialog from shrinking and clipping rows.
* **Server Service Error Surfacing (#1847)**: Clearly surfaces server service preparation and action failures in the UI instead of failing silently.
* **Unzip Package Fix (#1867)**: Prepared a corrected npm package for `@xmcl/unzip`.

![Fixed embedded YouTube player on modpack pages](https://github.com/user-attachments/assets/df74bcaf-d4f2-42ef-8a07-6befc630236b)

---

A huge thank you to all contributors, translators, and testers who made **XMCL v0.74.0** possible! Update today and enjoy a smoother Minecraft experience.

</PostDetail>
