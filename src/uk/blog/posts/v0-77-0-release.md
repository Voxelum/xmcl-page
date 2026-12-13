---
date: 2026-12-13
title: "XMCL v0.77.0 та v0.77.1: ШІ-студії творчості, аватар SparkX, новий інтерфейс серверів, закріплені світи, блокування версій модів і стрічка блогу в лаунчері"
description: "Вийшли XMCL v0.77.0 та v0.77.1! AI Creative Studios (3D-моделі, воксельні креслення, датапаки й багатошарові скіни), анімований аватар SparkX, оновлений інтерфейс виділених серверів Together, швидкий запуск закріпленого одиночного світу, блокування версій модів та попередній перегляд оновлення Minecraft, локальне оновлення модпаків без втрати налаштувань, стрічка блогу XMCL у лаунчері, новий майстер налаштування, Demo-режим Microsoft та оновлений Big Picture."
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

Раді оголосити про вихід **[XMCL v0.77.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.0)** та патчу **[v0.77.1](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.1)**! Це масштабне оновлення приносить цілий набір **ШІ-студій творчості (AI Creative Studios)**, новий анімований аватар агента **SparkX**, перероблений інтерфейс виділених серверів **XMCL Together**, запуск одразу в **закріплений одиночний світ**, **блокування версій модів** із діалогом сумісності при оновленні Minecraft, **локальне оновлення модпаків на місці**, живу **стрічку блогу XMCL та патчноутів Java Edition** прямо в лаунчері, 5-кроковий **майстер першого запуску**, вхід у **Demo-режим** Microsoft і велике оновлення **Big Picture Mode**.

:::tip ОНОВЛЕННЯ ВЖЕ ДОСТУПНЕ
**XMCL v0.77.1** (включає всі можливості v0.77.0 плюс SparkX і виправлення інтерфейсу й мультиплеєра) доступна для Windows, macOS та Linux. Оновіться через вбудований оновлювач лаунчера, завантажте інсталятори на **[GitHub Releases](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.1)** (включно з непідписаним прев'ю Windows DeskGap) або через **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 🎨 1. ШІ-студії творчості (AI Creative Studios) та анімований аватар SparkX

Вбудований ШІ-агент XMCL отримав потужні інструменти створення контенту й оновлений візуальний стиль ([PR #1907](https://github.com/Voxelum/x-minecraft-launcher/pull/1907), [PR #1927](https://github.com/Voxelum/x-minecraft-launcher/pull/1927)):

* **AI Creative Studios (`@xmcl/model-studio`)**:
  * **Студія 3D-моделей і піксельних текстур**: створення нативних JSON-моделей Minecraft Java з пакетними геометричними операціями (`add_elements`, `mirror`, `scale`, `translate`), автоматичним UV-пакуванням та інтерактивним 3D-переглядом прямо в чаті.
  * **Конструктор воксельних креслень (Voxel Blueprint Builder)**: ізольований JS-конструктор споруд (арки, дахи, куполи, гвинтові сходи, дерева) з імпортом та експортом у `.litematic`, `.schem`, `.schematic` і `.nbt`.
  * **Студії датапаків і багатошарових скінів**: генерація й інтерактивний 3D-перегляд власних датапаків та багатошарових скінів Minecraft.
* **Аватар SparkX та анімації станів (v0.77.1, #1927)**:
  * Замінює стандартні іконки агента в бічній панелі, командній палітрі та діалозі чату на адаптивний до теми векторний значок **SparkX** із плавними анімаціями станів (`idle`, `thinking`, `working`, `confirm`, `error`) та підтримкою `prefers-reduced-motion`.

![Інтерактивний 3D-перегляд моделі в AI Creative Studios](https://gist.githubusercontent.com/xmcladmin/d5d02b1c428ab846f4cc1b947389bbbe/raw/d81f2a0cd65047b8766b88e4b395d78a5429d495/agent-model-3d-modal.png)

![Інтерактивний 3D-перегляд багатошарового скіна в AI Creative Studios](https://gist.githubusercontent.com/xmcladmin/d5d02b1c428ab846f4cc1b947389bbbe/raw/3a533ec9559db7ac84f536713443db4060d975f6/agent-skin-3d-modal.png)

![Аватар SparkX у бічній панелі та діалозі ШІ-агента](https://gist.githubusercontent.com/xmcladmin/85b8bb13998ee8035c49e5cd3185cfd2/raw/787dfe1313385250a36ce6d9778f9c413a76ca0c/01-agent-dialog-and-sidebar.png)

---

## 🌍 2. Запуск одразу в закріплений одиночний світ

За аналогією із закріпленим сервером, тепер можна заходити прямо у свій улюблений одиночний світ одним кліком запуску ([PR #1924](https://github.com/Voxelum/x-minecraft-launcher/pull/1924)):

* **Закріплення в один клік**: натисніть іконку шпильки на потрібному світі у списку збережень — для Minecraft 1.20+ лаунчер автоматично передасть `--quickPlaySingleplayer` і пропустить головне меню гри.
* **Зрозуміла індикація та захист**: у заголовку відображається `· pinned: <світ>`, а внизу з'являється підказка з кнопкою **Відкріпити (Unpin)**. Для версій `< 1.20` або видалених папок діють безпечні перевірки (закріплений сервер має пріоритет, якщо вибрані обидва).

![Закріплений одиночний світ у списку збережень](https://gist.githubusercontent.com/yan-cat/b332438f6e13f64de9931fdc11893cf3/raw/save-banner2.png)

---

## 📦 3. Блокування версій модів, перегляд оновлення Minecraft і локальне оновлення модпаків

Керування модами та збірками отримало три потужні нововведення:

* **Блокування версій модів і діалог оновлення Minecraft ([PR #1923](https://github.com/Voxelum/x-minecraft-launcher/pull/1923))**:
  * Блокуйте окремі моди на поточній версії через контекстне меню, щоб масове оновлення ніколи не перезаписало потрібну версію.
  * Перед переходом інстансу на новішу версію Minecraft відкривається спеціальний **діалог перевірки сумісності** модів і ресурспаків.
* **Фільтрація за джерелом та сортування за датою зміни ([PR #1922](https://github.com/Voxelum/x-minecraft-launcher/pull/1922))**:
  * Фільтруйте встановлені моди за платформою (**Modrinth**, **CurseForge** або **Локальні**) і сортуйте за датою зміни (найновіші/найстаріші) із датою у спливаючій підказці.
* **Локальне оновлення модпаків «на місці» ([PR #1921](https://github.com/Voxelum/x-minecraft-launcher/pull/1921))**:
  * Оновлюйте приватні `.zip` / `.mrpack` збірки друзів **прямо поверх наявного інстансу** за допомогою дифу `instance-lock.json` — застарілі моди акуратно видаляються, а ваші особисті дані (прив'язки клавіш, налаштування графіки, мінімапа, світи та скріншоти) залишаються недоторканими.

![Контекстне меню блокування версії мода та панель оновлень](https://gist.githubusercontent.com/xmcladmin/bd7e574782653c093c06e7aba844d425/raw/b4650ef63aac41c9768eb1fc04a2761854e23bea/02-locked-mod-and-upgrade-panel.png)

![Діалог перевірки сумісності модів при оновленні версії Minecraft](https://gist.githubusercontent.com/xmcladmin/bd7e574782653c093c06e7aba844d425/raw/f079826502d4090058d674bd3da41051d9b6797f/04-compat-dialog-mods.png)

![Панель фільтрації встановлених модів за джерелом](https://gist.githubusercontent.com/xmcladmin/22c77ecf004e4692037a247b02af69b2/raw/ab442c701c648cfe8ac575922c7e5de1de1d8a7f/01-vendor-filter-panel.png)

![Попередній перегляд змін при локальному оновленні модпака](https://gist.githubusercontent.com/xmcladmin/fcd4584dc48faada9903e9c23e8cd09b/raw/76dc6d2966cada2e2b996d40b5414acf1d9885b1/instance-update-preview.png)

---

## 🖥️ 4. XMCL Together Dedicated Rental v1 та оновлений інтерфейс серверів

Для компаній друзів, які піднімають виділені сервери, v0.77.0 додає сервіс **Dedicated Rental v1** і повністю перероблений інтерфейс керування серверами ([PR #1902](https://github.com/Voxelum/x-minecraft-launcher/pull/1902), [PR #1920](https://github.com/Voxelum/x-minecraft-launcher/pull/1920), [PR #1908](https://github.com/Voxelum/x-minecraft-launcher/pull/1908)):

* **Новий інтерфейс виділених серверів**: легкий експорт серверних збірок з автоматичним виключенням клієнтських модів, розгортання модпаків з офіційного CDN, знімки світів, жива вбудована консоль і відправка команд RCON (наразі відкривається поетапно через staging / feature flags).
* **Надійність локальних серверів та експорту**: виправлено помилки збереження та експорту серверних модів, покращено UX експорту автономних серверних паків і стабілізовано встановлення та запуск локальних серверів.

![Оновлений головний екран виділеного сервера XMCL Together](https://gist.githubusercontent.com/xmcladmin/8b3996fa7e2e53d7a720d8a22628ea10/raw/5bfbd6eb2728a465d2a40c749df21d41813694f2/01-ready-hero.png)

![Вбудована жива консоль і панель RCON виділеного сервера](https://gist.githubusercontent.com/xmcladmin/8b3996fa7e2e53d7a720d8a22628ea10/raw/de19c3f5f0fdf5eb61f39099b13c351038d25384/02-ready-inline-console.png)

---

## 📰 5. Стрічка блогу XMCL, перемикач новин і патчноути Java Edition у лаунчері

Стежте за оновленнями прямо всередині XMCL ([PR #1912](https://github.com/Voxelum/x-minecraft-launcher/pull/1912)):

* **Жива стрічка блогу XMCL**: лаунчер напряму підтягує офіційні статті з `xmcl.app/uk/blog/` (для української мови) та `xmcl.app/en/blog/` (для інших мов) із колажами скріншотів.
* **Перемикач джерел новин**: перемикайтеся між **Усі**, **Minecraft** та **XMCL Blog** у заголовку розділу новин.
* **Патчноути Minecraft: Java Edition**: офіційні нотатки релізів Java Edition від Mojang автоматично додано до стрічки новин.

![Стрічка блогу XMCL і перемикач джерел новин у лаунчері](https://github.com/user-attachments/assets/a177e86e-36e2-42de-800b-35c4461e23b8)

---

## ✨ 6. Новий 5-кроковий майстер налаштування, Demo-режим і велике оновлення Big Picture

* **5-кроковий майстер першого запуску ([PR #1906](https://github.com/Voxelum/x-minecraft-launcher/pull/1906))**: оновлений онбординг поєднує вибір мови й теми, автоматичний імпорт з інших лаунчерів (`Prism`, `CurseForge`, `Modrinth`, `PCL2`, `HMCL`, `Vanilla`), вибір стилю гри та інтерактивний **попередній перегляд макета** (Класичний, у стилі Modrinth або Легкий).
* **Demo-режим для акаунтів Microsoft ([PR #1903](https://github.com/Voxelum/x-minecraft-launcher/pull/1903))**: облікові записи Microsoft без придбаної ліцензії Minecraft тепер можуть успішно входити та запускати гру в офіційному **Demo-режимі** (`--demo`) замість помилки авторизації.
* **Оновлення Big Picture Mode і локалізація 29 мов ([PR #1914](https://github.com/Voxelum/x-minecraft-launcher/pull/1914))**: переписаний драйвер геймпадів на `requestAnimationFrame` із фільтрацією реальних контролерів, виправлено подвійні натискання кнопки A, покращено адаптивну верстку для екранів `800×400` і `1200×720` та додано повний переклад на всі 29 мов.

![Попередній перегляд макета інтерфейсу в новому майстрі налаштування](https://gist.githubusercontent.com/xmcladmin/48b78f005e330b8dcaf1eb71cfe55182/raw/step4-layout-modrinth.png)

![Оновлена бібліотека Big Picture Mode](https://gist.githubusercontent.com/xmcladmin/1343e3af81a728901727c866770c5ee5/raw/926130a716d5fa6a4da2b25ce5e519004210b4b0/library-1200x720.png)

---

## 🛠️ 7. ШІ-діагностика крашів, бісекція модів та виправлення v0.77.1

* **Діагностика клієнтських і серверних крашів + пакетна бісекція модів ([PR #1918](https://github.com/Voxelum/x-minecraft-launcher/pull/1918), [PR #1916](https://github.com/Voxelum/x-minecraft-launcher/pull/1916), [PR #1915](https://github.com/Voxelum/x-minecraft-launcher/pull/1915))**: ШІ-агент XMCL тепер автоматично класифікує причини збоїв (конфлікти GPU/шейдерів, mixin, версії Java, OOM, пошкоджені конфіги чи світи), шукає по великих логах (`>8 МіБ` та `.log.gz`), інспектує JAR-файли, створює бекапи світів і може бінарним пошуком (bisect) визначити проблемний мод.
* **Контекстні кнопки в макеті Modrinth і виправлення Notch-панелі (v0.77.1, [PR #1929](https://github.com/Voxelum/x-minecraft-launcher/pull/1929))**: повернуто кнопки **Export Modpack**, **Launch/Stop Server** і **Save Modrinth Project** у шапці Modrinth-макета та усунено обрізання тіней/бейджів інстансів у Notch-сайдбарі.
* **Плавна прокрутка списків (#1919)**: усунено стрибки скролу у великих віртуалізованих списках модів та ринку.
* **Стабільність мультиплеєра (v0.77.1, #1926)**: ігноруються зайві та застарілі WebRTC-відповіді, що підвищило надійність з'єднань.
* **Очищення профілів Java (#1913)** і **санітизація телеметрії (#1917, #1904)**: тепер можна повністю очистити `prependCommand` та JVM-аргументи профілю Java, а також посилено очищення діагностичних даних.

![Повернуті контекстні кнопки дій у макеті Modrinth у v0.77.1](https://gist.githubusercontent.com/xmcladmin/70ff698b66d9c7685bf8b2641b278c2a/raw/725c5700d5ea3b5471bd0fc9f258adfd49db8def/01-modrinth-modpack-export.png)

---

Дякуємо всім розробникам, перекладачам і гравцям спільноти XMCL! Оновлюйтеся до **XMCL v0.77.1** вже сьогодні та приємної гри!

</PostDetail>
