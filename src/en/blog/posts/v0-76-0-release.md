---
date: 2026-12-10
title: "XMCL v0.76.0: Launcher-Wide Theme Customization, Modrinth-Style Layout & app.db Import, Multi-Directory Folders, OS Sandboxing & Shareable Profiles"
description: "XMCL v0.76.0 is here! Discover launcher-wide theme customization, comprehensive sidebar customization with notch folders, Modrinth app.db import & optional Modrinth-style instance layout, multi-directory linked game folders, OS-level process sandboxing, shareable modpack profile links, translated shader pack sharing, compact version cards, and the next-gen main-process AI Agent architecture."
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

We are thrilled to announce **[XMCL v0.76.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.76.0)**! This milestone update delivers an extraordinary leap in visual customization, cross-launcher interoperability, security, and sharing: full launcher-wide theming, free-placement sidebar & notch folder customization, native Modrinth `app.db` profile import with an optional Modrinth-style instance layout, multi-directory linked game folders with duplicate resolution, OS-level Minecraft process sandboxing, shareable modpack profile links with upstream sync, shared translated shader packs, compact version cards, and a ground-up main-process AI Agent architecture.

:::tip UPDATE NOW AVAILABLE
**XMCL v0.76.0** is available for Windows, macOS, and Linux. Update directly using the built-in launcher updater, download installers from **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.76.0)** (including the experimental Windows DeskGap preview), or update via **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 🎨 1. Launcher-Wide Theme Customization & Unified UI

Personalize XMCL from top to bottom with the brand-new **launcher-wide theming system** ([PR #1895](https://github.com/Voxelum/x-minecraft-launcher/pull/1895)):

* **Full-Scope Theme Controls**: Customize colors and visual surfaces across the entire launcher, with the ability to reset either the entire theme or individual sections cleanly.
* **Light Theme Visual Fixes**: Fixed Particle and Halo background effects so they look crisp in light mode as well as dark mode.
* **Unified UI & Big Picture Access**: Polished modpack browsing, version sorting, and install flows; added Big Picture Mode quick buttons to both the system bar and tray; added an option to open newly created instances in expanded or focus view; and fixed Prism import icons, NeoForge versions, and stray non-save files inside save folders.

![XMCL v0.76.0 Launcher-Wide Theme Customization](/blog/v0-76-0/settings-theme.png)

#### Launcher-Wide Theme Customization Demo:
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/680e93c1-4b4d-4b08-ba75-74759d4bada0" type="video/mp4">
  Your browser does not support the video tag.
</video>

#### Improved UI & Modpack Browsing Demo:
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/b52a77f1-2d69-4a86-90a6-a407313f899c" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## 📌 2. Comprehensive Sidebar Customization, Free Placement & Notch Folders

Take complete control of your navigation rail ([PR #1894](https://github.com/Voxelum/x-minecraft-launcher/pull/1894)):

* **Free Placement**: Rearrange and customize sidebar items freely to match how you play.
* **Notch Folder Support**: Group and access instance folders with a sleek notch folder layout directly from the sidebar.
* **Refined Sidebar Polish (`0e2208fb`)**: Cleaner default borders, flush back button alignment, and a dedicated quick actions section.

![XMCL v0.76.0 Sidebar Style & Notch Customization](/blog/v0-76-0/settings-sidebar.png)

#### Sidebar Customization & Notch Folders Video Demo:
<video controls autoplay loop muted playsinline width="100%" style="border-radius: 8px; margin: 16px 0; border: 1px solid var(--card-line, #334139);">
  <source src="https://github.com/user-attachments/assets/3975d5d8-6a84-46e2-8da0-6fb9634d733b" type="video/mp4">
  Your browser does not support the video tag.
</video>

---

## 🧩 3. Modrinth `app.db` Profile Import & Optional Modrinth-Style Layout

Switching from Modrinth App—or simply preferring its layout—is now seamless ([PR #1898](https://github.com/Voxelum/x-minecraft-launcher/pull/1898)):

* **Direct `app.db` SQLite Import**: Newer Modrinth App releases store profile metadata in SQLite (`app.db`) rather than `profile.json`. XMCL now reads `app.db` directly (read-only via `node:sqlite`), supporting both legacy `profiles` and newer `instances` + `instance_content_sets` + `instance_links` schemas—importing names, icons, Minecraft & loader versions, modpack links, and per-file hashes/IDs while keeping `profile.json` fallback intact.
* **Optional Modrinth-Style Instance View**: Enable **"Modrinth-style instance view"** under **Settings → Interface layout** (off by default) to replace the instance header with a compact Modrinth-style banner (icon, name, version/playtime chips, Launch, settings) and a unified tab bar (**Overview, Mods, Resource packs, Shader packs, Saves**).

| Default Layout | Modrinth-Style Layout (Mods Tab) |
| :---: | :---: |
| ![Default XMCL layout](https://gist.githubusercontent.com/awesomeshot5051/9d5094e36655d9d1af71f336398445d1/raw/596ea7fdd9e2b1bfaa2f73586ab9e6ef9d0ce7fe/layout-off.png) | ![Modrinth-style instance layout](https://gist.githubusercontent.com/awesomeshot5051/9d5094e36655d9d1af71f336398445d1/raw/ea0b8cb8ed90c9af22fe6c4a4c674a610dd39462/layout-on-mods.png) |

---

## 📂 4. Multi-Directory Linked Game Folders & Duplicate Resolution

Managing instances spread across multiple drives or external directories is now built in ([PR #1899](https://github.com/Voxelum/x-minecraft-launcher/pull/1899)):

* **Multi-Directory Support**: Link multiple external game folders simultaneously and keep their instances indexed inside XMCL without having to move gigabytes of files onto one drive.
* **Smart Duplicate Resolution**: When scanning linked directories detects overlapping or duplicate instances, XMCL provides a clear resolution interface so you stay in control.

![Multi-directory linked game folders](https://github.com/user-attachments/assets/2e0ea036-9cbb-49ee-a8b2-9ccd8b51ea1f)

![Duplicate resolution prompt](https://github.com/user-attachments/assets/cdab2283-aae4-4672-a1d2-e9a6cd526b18)

---

## 🛡️ 5. OS-Level Minecraft Process Sandboxing

Security takes a major step forward with opt-in **OS-level process sandboxing** powered by `xmcl-sandbox-napi` (`d5edf5db`):

* **Native Isolation per Platform**:
  * **Windows**: AppContainer
  * **macOS**: Seatbelt
  * **Linux**: Bubblewrap
* **Opt-In Global Setting**: Disabled by default (`enableSandbox`), ready to enable in Settings whenever you want extra isolation for untrusted mods or modpacks.
* **Smart Runtime Handling**: Automatically redirects JNA/LWJGL/Netty temporary directories, isolates host environment variables, verifies platform binaries via SHA-256, and guards against `prependCommand`/shell conflicts.

![Multi-Directory Storage, OS Process Sandbox & API Environment Settings](/blog/v0-76-0/settings-multi-dir.png)

---

## 🔗 6. Shareable Modpack Profile Links & Upstream Sync

Sharing custom modpacks with friends just got dramatically easier (`2ae587ca`, `559b9f95`, `d1376a9c`, `0704c657`):

* **Shareable Profile Links & Upstream Sync**: Generate a shareable link for your modpack profile and let friends stay synchronized with upstream updates.
* **Unified Clipboard Paste**: Copying a shared profile link and focusing XMCL automatically opens the **Add Instance** dialog pre-bound to the upstream profile.
* **Together Shared Profiles Tab**: List, reuse, and delete your account's shared profiles directly from the **Together** tab.

![XMCL Together Workspace with Shared Profiles Tab](/blog/v0-76-0/together-profiles.png)

---

## 🌐 7. Translated Shader Pack Sharing & Compact Version Cards

Two polished quality-of-life upgrades for content management:

* **Shareable Translated Shader Packs & "Translated" Badge ([PR #1896](https://github.com/Voxelum/x-minecraft-launcher/pull/1896))**:
  * Building on v0.74.0's AI shader translator, you can now opt to **share translated shader packs** to the global shared folder via hard link (with automatic cross-volume copy fallback).
  * Translated packs embed `xmcl.translation.json`, inherit Modrinth/CurseForge metadata (icon, title, description) from the source pack by SHA-1, display a dedicated **"Translated"** chip, and appear cleanly alongside the original ZIP without overwriting it.
* **Compact Single-Line Version Cards ([PR #1897](https://github.com/Voxelum/x-minecraft-launcher/pull/1897))**:
  * Long Minecraft version lists on mod, resource pack, shader pack, and datapack detail pages no longer stretch cards vertically. Cards now stay compact on a single line with a `+N` overflow badge and a smooth hover popover showing the full version list.

![Translated shader pack with badge and inherited metadata](https://github.com/user-attachments/assets/a6d9ba8b-78a3-4b95-af28-3a0bb1e04691)

![Share translated shader pack option in AI translate dialog](https://github.com/user-attachments/assets/0b4acd48-e3a6-4b64-b038-fbd0f02d7855)

![Shader pack detail panel listing both source and translated ZIPs](https://github.com/user-attachments/assets/a3581fcc-1b7e-410f-996b-c22124f8cb5b)

---

## 🤖 8. Next-Gen Main-Process AI Agent Architecture & Developer Tools

* **Shadow-Style 4-Tool VFS & Main-Process Agent ([PR #1893](https://github.com/Voxelum/x-minecraft-launcher/pull/1893))**:
  * Refactored XMCL's built-in AI Agent onto a main-process-first engine with 4 core tools (`read`, `write`, `search`, `invoke_tool`), virtual resources (`v:*`), built-in workflow skills (`v:skills/`), one-step undo via `vfs_rollback`, argument-aware risk confirmations, allowlisted `fetch` with main-process credential injection, and a unified 67-command tool layer shared by both Built-in Agent and External MCP (removing 8,400+ lines of duplicated code).
* **Developer Mode Staging API Switch ([PR #1890](https://github.com/Voxelum/x-minecraft-launcher/pull/1890))**:
  * Developers and testers can now switch between `production` and `staging` API environments under **Developer Mode** with isolated keychain slots, isolated flights cache, one-click relaunch, and a clear `STAGING` system-bar badge.

---

## 🐛 9. Key Bug Fixes & Stability Improvements

* **CurseForge 8-Digit File ID Fix (#1891)**: Fixed fallback URL generation (`Math.floor(id / 1000)` / `id % 1000`) for CurseForge file IDs exceeding 8 digits, preventing HTTP 403 install failures.
* **Global Launch Options Sync (#1892)**: Fixed `SettingGlobal` and `SettingJava` overwriting each other's `prependCommand` and `vmOptions` edits on unmount.
* **Modrinth Layout & Market UI Polish (`5beada57`, `8a93680e`, `d3cee97a`, `002628dc`, `8eaab557`, `bb5e2808`)**: Deferred header Teleports to prevent route-switch crashes, unified tab bar heights and spacing, fixed local-only mod detail actions, hoisted instance auto-repair to the top-level menu, and refreshed AI agent access immediately on Together subscription changes.
* **Runtime, Java & WebGL Hardening (`f029cddf`, `5b4f03da`, `fc7ec65a`, `49434b92`)**: Isolated staged downloads and unzip archive handles, added EISDIR launch-link recovery, retried Windows Java version probes on timeout, handled WebGL context creation failures gracefully in SkinView/Halo, and hardened telemetry error paths.
* **All GitHub Contributors (#1887) & 29-Locale i18n (`06974cea`)**: Displays all GitHub contributors beyond the default 30-item API cap and updates shared profile strings across all 29 locales.

---

Thank you to everyone in the XMCL community who built, tested, translated, and refined **XMCL v0.76.0**! Update today and enjoy the new features.

</PostDetail>
