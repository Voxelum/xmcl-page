---
date: 2026-12-13
title: "XMCL v0.77.0 & v0.77.1: AI Creative Studios, SparkX Avatar, Dedicated Server UI, Pinned Worlds, Mod Locking & In-Launcher Blog Feed"
description: "XMCL v0.77.0 & v0.77.1 are out now! Explore AI Creative Studios (3D Models, Voxel Blueprints, Data Packs & Multi-Layer Skins), the animated SparkX agent avatar, Together Dedicated Server Rental v1 UI, one-click pinned single-player world launches, mod version locking & Minecraft upgrade previews, in-place local modpack updates, the new in-launcher XMCL Blog & Java Patch Notes feed, 5-step onboarding wizard, Microsoft Demo mode, and Big Picture Mode fixes."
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

We are thrilled to announce **[XMCL v0.77.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.0)** and the follow-up **[v0.77.1](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.1)** release! This landmark update introduces a unified suite of **AI Creative Studios**, the brand-new animated **SparkX** agent identity, the redesigned **XMCL Together Dedicated Server** interface, one-click launching directly into **pinned single-player worlds**, **mod version locking** with a Minecraft version upgrade compatibility preview, **in-place local modpack updates**, a live **in-launcher XMCL Blog & Java Patch Notes feed**, an intent-driven **5-step onboarding wizard**, **Microsoft Demo mode** login, and major **Big Picture Mode** and UI polish.

:::tip UPDATE NOW AVAILABLE
**XMCL v0.77.1** (including all v0.77.0 features plus SparkX and UI/multiplayer fixes) is available for Windows, macOS, and Linux. Update directly via the built-in launcher updater, download installers from **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.1)** (including the Windows DeskGap unsigned preview), or update via **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 🎨 1. AI Creative Studios & Animated SparkX Avatar

XMCL's built-in AI Agent gains both a powerful creative toolkit and a fresh visual identity ([PR #1907](https://github.com/Voxelum/x-minecraft-launcher/pull/1907), [PR #1927](https://github.com/Voxelum/x-minecraft-launcher/pull/1927)):

* **AI Creative Studios (`@xmcl/model-studio`)**:
  * **3D Model & Pixel Texture Studio**: Author native Minecraft Java model JSONs with batch geometry operations (`add_elements`, `mirror`, `scale`, `translate`), automatic pixel-aligned UV packing, and multi-face texture painting with interactive 3D previews right inside chat.
  * **Voxel Blueprint Builder**: Sandboxed JS voxel builder supporting arches, roofs, domes, spiral stairs, trees, and `.litematic` / `.schem` / `.schematic` / `.nbt` import & export.
  * **Data Pack & Multi-Layer Skin Studios**: Generate and inspect custom data packs and multi-layer Minecraft skins with interactive 3D preview modals.
* **SparkX Avatar & State Animations (v0.77.1, #1927)**:
  * Replaces generic icons across the agent sidebar, command palette, and chat dialog with a theme-adaptive SVG+CSS **SparkX** badge featuring smooth state animations (`idle`, `thinking`, `working`, `confirm`, `error`) and full `prefers-reduced-motion` support.

![AI Creative Studios interactive 3D Model preview modal](https://gist.githubusercontent.com/xmcladmin/d5d02b1c428ab846f4cc1b947389bbbe/raw/d81f2a0cd65047b8766b88e4b395d78a5429d495/agent-model-3d-modal.png)

![AI Creative Studios multi-layer 3D Skin preview modal](https://gist.githubusercontent.com/xmcladmin/d5d02b1c428ab846f4cc1b947389bbbe/raw/3a533ec9559db7ac84f536713443db4060d975f6/agent-skin-3d-modal.png)

![SparkX agent avatar in sidebar and chat dialog](https://gist.githubusercontent.com/xmcladmin/85b8bb13998ee8035c49e5cd3185cfd2/raw/787dfe1313385250a36ce6d9778f9c413a76ca0c/01-agent-dialog-and-sidebar.png)

---

## 🌍 2. Launch Straight into Pinned Single-Player Worlds

Mirroring XMCL's existing pinned server feature, you can now jump directly into your favorite single-player save on launch ([PR #1924](https://github.com/Voxelum/x-minecraft-launcher/pull/1924)):

* **One-Click Pinning**: Click the pin icon on any world in the Saves list to pass `--quickPlaySingleplayer` automatically on Minecraft 1.20+, skipping the title screen straight into your world.
* **Clear Status & Guards**: Displays `· pinned: <world>` in the header and a quick **Unpin** banner in the footer, automatically guarding against unsupported versions (`< 1.20`) or missing folders (a pinned server continues to take precedence if both are set).

![Pinned single-player world header badge and footer banner](https://gist.githubusercontent.com/yan-cat/b332438f6e13f64de9931fdc11893cf3/raw/save-banner2.png)

---

## 📦 3. Mod Version Locking, Minecraft Upgrade Preview & In-Place Modpack Updates

Mod and modpack management receives three huge upgrades for power users and friend groups:

* **Mod Version Locking & Minecraft Upgrade Dialog ([PR #1923](https://github.com/Voxelum/x-minecraft-launcher/pull/1923))**:
  * Lock individual mods to their current version via the context menu so bulk updates never overwrite critical pinned versions.
  * Preview mod and resource pack compatibility in a dedicated **Minecraft Version Upgrade Dialog** before upgrading an instance to a newer game version.
* **Vendor Source Filtering & Modification-Date Sorting ([PR #1922](https://github.com/Voxelum/x-minecraft-launcher/pull/1922))**:
  * Filter installed mods by source (**Modrinth**, **CurseForge**, or **Local**) and sort by modification date (newest/oldest) with clean hover timestamps.
* **In-Place Local Modpack Updates ([PR #1921](https://github.com/Voxelum/x-minecraft-launcher/pull/1921))**:
  * Update private `.zip` / `.mrpack` modpacks shared between friends **in-place** on an existing instance using `instance-lock.json` diffing—cleanly removing replaced mods while protecting personal client data (keybinds, video settings, minimap data, worlds, and screenshots).

![Mod version locking context menu and locked mod state](https://gist.githubusercontent.com/xmcladmin/bd7e574782653c093c06e7aba844d425/raw/b4650ef63aac41c9768eb1fc04a2761854e23bea/02-locked-mod-and-upgrade-panel.png)

![Minecraft version upgrade compatibility preview dialog](https://gist.githubusercontent.com/xmcladmin/bd7e574782653c093c06e7aba844d425/raw/f079826502d4090058d674bd3da41051d9b6797f/04-compat-dialog-mods.png)

![Vendor source filter panel for installed mods](https://gist.githubusercontent.com/xmcladmin/22c77ecf004e4692037a247b02af69b2/raw/ab442c701c648cfe8ac575922c7e5de1de1d8a7f/01-vendor-filter-panel.png)

![In-place local modpack update diff preview](https://gist.githubusercontent.com/xmcladmin/fcd4584dc48faada9903e9c23e8cd09b/raw/76dc6d2966cada2e2b996d40b5414acf1d9885b1/instance-update-preview.png)

---

## 🖥️ 4. XMCL Together Dedicated Server Rental v1 & Redesigned Server UI

For groups hosting dedicated worlds, v0.77.0 introduces the **Dedicated Rental v1** runtime integration and a completely redesigned instance-centric Server UI ([PR #1902](https://github.com/Voxelum/x-minecraft-launcher/pull/1902), [PR #1920](https://github.com/Voxelum/x-minecraft-launcher/pull/1920), [PR #1908](https://github.com/Voxelum/x-minecraft-launcher/pull/1908)):

* **Redesigned Dedicated Server Experience**: Lean server bundle export with automatic client-only mod filtering, official CDN modpack deploy, world snapshot download/reset, live inline console tail & RCON command dispatch, and per-instance server binding (currently gated to staging / flight rollout).
* **Local Server & Export Hardening**: Fixed server mod persistence/export bugs, improved standalone server pack export UX, and hardened local server installation, launch, and console commands.

![Redesigned XMCL Together Dedicated Server hero view](https://gist.githubusercontent.com/xmcladmin/8b3996fa7e2e53d7a720d8a22628ea10/raw/5bfbd6eb2728a465d2a40c749df21d41813694f2/01-ready-hero.png)

![Dedicated Server inline live console and RCON panel](https://gist.githubusercontent.com/xmcladmin/8b3996fa7e2e53d7a720d8a22628ea10/raw/de19c3f5f0fdf5eb61f39099b13c351038d25384/02-ready-inline-console.png)

---

## 📰 5. In-Launcher XMCL Blog Feed, News Switcher & Java Patch Notes

Stay up to date without leaving the launcher ([PR #1912](https://github.com/Voxelum/x-minecraft-launcher/pull/1912)):

* **Live XMCL Blog Integration**: Fetches official release posts directly from `xmcl.app/uk/blog/` (for Ukrainian) and `xmcl.app/en/blog/` (for all other locales), complete with multi-image screenshot collages.
* **News Source Switcher**: Toggle cleanly between **All**, **Minecraft**, and **XMCL Blog** in the News header.
* **Minecraft: Java Edition Patch Notes**: Automatically merges Mojang's official Java Edition patch notes alongside Minecraft news.

![In-launcher XMCL Blog feed and news source switcher](https://github.com/user-attachments/assets/a177e86e-36e2-42de-800b-35c4461e23b8)

---

## ✨ 6. Intent-Driven Onboarding Wizard, Demo Mode & Big Picture Overhaul

* **5-Step Intent-Driven Setup Wizard ([PR #1906](https://github.com/Voxelum/x-minecraft-launcher/pull/1906))**: Redesigned first-run experience combining language/theme selection, automatic launcher migration (`Prism`, `CurseForge`, `Modrinth`, `PCL2`, `HMCL`, `Vanilla`), playstyle profiling, and interactive **Layout Preview** (Classic vs Modrinth-style vs Lightweight).
* **Microsoft Account Demo Mode ([PR #1903](https://github.com/Voxelum/x-minecraft-launcher/pull/1903))**: Microsoft accounts without a Minecraft license can now sign in cleanly and launch the game in official **Demo Mode** (`--demo`) instead of hitting a login error.
* **Big Picture Mode Overhaul & 29-Locale Localization ([PR #1914](https://github.com/Voxelum/x-minecraft-launcher/pull/1914))**: Rewritten `requestAnimationFrame` gamepad driver with real-gamepad filtering, fixed duplicate A-button clicks, improved responsive layouts across 800×400 and 1200×720 screens, and full localization across all 29 languages.

![Intent-driven onboarding wizard layout preview](https://gist.githubusercontent.com/xmcladmin/48b78f005e330b8dcaf1eb71cfe55182/raw/step4-layout-modrinth.png)

![Refined Big Picture Mode library view](https://gist.githubusercontent.com/xmcladmin/1343e3af81a728901727c866770c5ee5/raw/926130a716d5fa6a4da2b25ce5e519004210b4b0/library-1200x720.png)

---

## 🛠️ 7. AI Crash Diagnosis, Mod Bisecting & v0.77.1 Polish

* **Deterministic Client & Server Crash Diagnosis + Batch Mod Bisecting ([PR #1918](https://github.com/Voxelum/x-minecraft-launcher/pull/1918), [PR #1916](https://github.com/Voxelum/x-minecraft-launcher/pull/1916), [PR #1915](https://github.com/Voxelum/x-minecraft-launcher/pull/1915))**: XMCL's AI Agent can now classify client and server crashes (GPU/shader conflicts, mixin conflicts, Java mismatch, OOM, corrupt configs/worlds), stream-search huge logs (`>8 MiB` and `.log.gz`), inspect JARs, back up worlds, and run automated binary-search mod bisecting to pinpoint crashing mods fast.
* **Modrinth Layout Actions & Notch Clipping Fix (v0.77.1, [PR #1929](https://github.com/Voxelum/x-minecraft-launcher/pull/1929))**: Restored contextual primary action buttons (**Export Modpack**, **Launch/Stop Server**, **Save Modrinth Project**) in Modrinth-style view and eliminated shadow/badge clipping on Notch sidebar instances.
* **Smooth Virtual Scrolling (#1919)**: Eliminated scroll jumpiness in long Mod and Market virtualized lists.
* **Multiplayer Signaling Reliability (v0.77.1, #1926)**: Ignores orphan and out-of-state remote WebRTC answers to prevent connection errors.
* **Java Profile Clearing (#1913)** & **Telemetry Sanitization (#1917, #1904)**: Allows clearing a Java profile's prepend command and JVM options cleanly, and adds strict export sanitization for diagnostic telemetry.

![Restored Modrinth-style contextual actions in v0.77.1](https://gist.githubusercontent.com/xmcladmin/70ff698b66d9c7685bf8b2641b278c2a/raw/725c5700d5ea3b5471bd0fc9f258adfd49db8def/01-modrinth-modpack-export.png)

---

Thank you to all contributors, translators, and players helping shape XMCL! Update to **XMCL v0.77.1** today and enjoy all the new capabilities.

</PostDetail>
