---
date: 2026-10-04
title: "XMCL v0.71.0: عارض تقدم العوالم وFTB Quests، وإعادة تصميم مدير المهام، ونافذة دخول P2P بتصميم زجاجي، واستيراد حزم المودات عبر الرابط"
description: "وصل XMCL v0.71.0! اكتشف تحليلات معمّقة للتحديثات: عارض مدمج لشجرة الإنجازات وتقدم العوالم، ومستكشف FTB Quests، ومدير مهام معاد تصميمه مع رسوم متحركة وأيقونات، ونافذة دخول P2P بتصميم زجاجي حديث، واستيراد مباشر لحزم المودات عبر الرابط، ومزامنة تلقائية للغة اللعبة، وإصلاحات أساسية لاستقرار النظام."
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
---

<PostDetail>

يسعدنا جدًا الإعلان عن إطلاق **[XMCL v0.71.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.71.0)**! يجلب هذا الإصدار الرئيسي عرضًا بصريًا معمّقًا لتقدم اللعبة، وإعادة تصميم شاملة لسير العمل الأساسي في الواجهة، واستيرادًا سلسًا لحزم المودات من أي رابط ويب، ومزامنة تلقائية للغة، وتعزيزًا شاملًا لاستقرار المنصة عبر Windows وmacOS وLinux.

:::tip التحديث متاح الآن
**XMCL v0.71.0** جاهز لأنظمة Windows وmacOS وLinux. حدّث مباشرة عبر محدّث المشغّل المدمج، أو نزّل المثبّتات المستقلة من **[إصدارات GitHub](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.71.0)**، أو حدّث عبر **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 🌟 1. نظرة عامة على أبرز المزايا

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

## 📜 2. عارض تقدم العوالم: شجرة الإنجازات وFTB Quests ([`5c9bfcbb`](https://github.com/Voxelum/x-minecraft-launcher/commit/5c9bfcbb689bf2d151e59e82a43bf097008a4670))

إحدى أكثر الميزات طلبًا من اللاعبين وصنّاع حزم المودات هي القدرة على استعراض تقدم اللعبة مباشرة داخل المشغّل دون الحاجة إلى تشغيل Minecraft والانتظار خلال شاشات تحميل حزم المودات الثقيلة.

### 🏆 عارض شجرة الإنجازات (Vanilla والمودات)

يحلّل XMCL الآن سجلات إنجازات حفظ العوالم (`advancements/*.json`) ويربطها بهياكل الإنجازات المسجلة في النسخة.

<img width="1112" height="947" alt="Minecraft Advancements Tree Viewer in XMCL" src="https://github.com/user-attachments/assets/9ca75f15-6a75-4f97-8273-b7c4f431a0d5" />

* **تصور بياني كامل**: تنقّل عبر مخططات شجرية مترابطة توضح علاقات الأب والابن عبر جميع تبويبات الإنجازات.
* **حالة الإكمال**: تنسيق بصري مميز يفرّق بوضوح بين الإنجازات المفتوحة والأهداف المقفلة.
* **تلميحات تفصيلية**: مرّر المؤشر فوق أي عقدة إنجاز لاستعراض وصفها، ونوع إطارها (مهمة، هدف، أو تحدٍ)، ومعايير الإنجاز الفردية.

---

### 🗺️ مستكشف كتاب مهام FTB Quests التفاعلي

لحزم المودات التي تعتمد نظام **FTB Quests** الشهير، يضم XMCL الآن عارضًا أصليًا مخصصًا لكتاب المهام. يحلّل المشغّل إعدادات الفصول (`config/ftbquests/quests/`) وحالات إكمال اللاعبين لكل عالم:

<img width="1024" height="915" alt="FTB Quests Chapter View in XMCL" src="https://github.com/user-attachments/assets/315e252e-9248-4a58-97c8-0f660804bf93" />

<img width="1851" height="1080" alt="Full Screen FTB Quests Book in XMCL" src="https://github.com/user-attachments/assets/b061e4a0-f83c-4316-9104-38299a85a3de" />

* **الفصول ومخططات الاعتماديات**: بدّل بين فصول المهام، وتتبّع أسهم الاعتماديات المتفرعة، وخطّط لتقدمك في حزمة المودات.
* **المهام والمكافآت**: استعرض العناصر المطلوبة، والسوائل، والأعداء، أو المعايير المخصصة إلى جانب المكافآت الممنوحة عند إتمام المهمة.
* **نسبة إكمال العالم الإجمالية**: تحسب بطاقات الحفظ في المشغّل الآن وتعرض نسبة الإكمال الإجمالية لعالمك.

---

## ⚡ 3. إعادة تصميم شاملة لمدير المهام ([`938d90df`](https://github.com/Voxelum/x-minecraft-launcher/commit/938d90df04edfe7ca7c9ab7e3cf3d3c6d2061957))

خضع مدير المهام في الخلفية لتحول شامل في الواجهة، ليحوّل التنزيلات والعمليات الروتينية إلى تجربة غنية بالمعلومات ومصقولة.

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

* **أيقونات عناصر لكل مهمة**: استُبدلت مؤشرات التحميل العامة بأيقونات سياقية غنية تمثل الأصول التي يتم تنزيلها فعليًا — بما في ذلك أيقونات المودات، وشعارات Forge/Fabric/Quilt/NeoForge، وشارات Java، وملفات الأصول.
* **تفاعلات دقيقة سلسة**: رسوم متحركة انسيابية لبدء المهام، وانتقال الخطوات، وحالات الاكتمال.
* **مقاييس تقدم شاملة**: معدل النقل المباشر، والحجم المنزّل مقابل الإجمالي بالبايت، والوقت المتبقي التقديري، وأشجار تنفيذ مهام فرعية قابلة للتوسيع.
* **ترجمة متعددة اللغات شاملة (i18n)**: كل عنوان عملية وحالة مهمة فرعية ورسالة خطأ مترجمة بالكامل عبر جميع اللغات الـ 15 المدعومة.

---

## 🌐 4. نافذة تسجيل الدخول للعب الجماعي P2P بتصميم زجاجي ([#1768](https://github.com/Voxelum/x-minecraft-launcher/pull/1768) / [`74e2dc90`](https://github.com/Voxelum/x-minecraft-launcher/commit/74e2dc900806052ec413b101797f34b230d97c62))

أُعيد تصميم نافذة اتصال اللعب الجماعي عبر P2P من الصفر بلغة بصرية زجاجية ضبابية (Glassmorphism) عصرية:

<img width="548" height="373" alt="Redesigned P2P Multiplayer Login Dialog in XMCL" src="https://github.com/user-attachments/assets/c34a0934-dc9f-4d48-b364-3707e1f0bba4" />

* **جمالية زجاج شبه شفاف مصنفر**: ضبابية أكريليك نظيفة مع لمسات حدود أنيقة تتماشى مع سمات أنظمة التشغيل الحديثة.
* **شارات مميزة للمزوّدين**: تنسيق بصري واضح لمزوّدي الشبكة (STUN/TURN، وTogether Relay، والاتصال المباشر من الندّ للندّ).
* **سير عمل اتصال سلس**: إدخال مبسّط لرموز الغرف وروابط الدعوة مع مؤشرات زمن استجابة فورية.

---

## 📦 5. استيراد مباشر لحزم المودات عبر الرابط ([#1686](https://github.com/Voxelum/x-minecraft-launcher/pull/1686) / [`10cae668`](https://github.com/Voxelum/x-minecraft-launcher/commit/10cae66869efeaefddf306d621ad6a67c7568aff))

وداعًا لتنزيل أرشيفات حزم المودات يدويًا عبر المتصفح، والتنقل في مجلد التنزيلات، وسحب الملفات إلى المشغّل:

* الصق أي رابط تنزيل مباشر **HTTP/HTTPS** يشير إلى أرشيف `.zip` أو `.mrpack` (من CurseForge أو Modrinth أو إصدارات GitHub أو خوادم المجتمعات الخاصة أو Discord).
* ينزّل XMCL الحزمة تلقائيًا، ويتعرف على مواصفات البيان (manifest)، ويحل اعتماديات محمّل المودات، ويثبّت النسخة بسلاسة.

---

## 🔄 6. مزامنة لغة المشغّل مع إعدادات اللعبة ([#1757](https://github.com/Voxelum/x-minecraft-launcher/pull/1757) / [`32580ef7`](https://github.com/Voxelum/x-minecraft-launcher/commit/32580ef7b50c83baaf238bd412b687b545921165))

كلما قمت بتغيير أو اختيار لغة الواجهة في XMCL، يقوم المشغّل الآن تلقائيًا بنشر هذا الإعداد مباشرة إلى ملف إعدادات Minecraft `options.txt` (`lang:xx_yy`).
لن تضطر بعد الآن للبحث داخل قوائم اللعبة لمطابقة لغتك المفضلة — تنطلق نسخك جاهزة بلغتك فورًا.

---

## 🗑️ 7. تحسين تغذية حذف النسخ ([`3b5a0461`](https://github.com/Voxelum/x-minecraft-launcher/commit/3b5a04618a06e24837112e47e8cb5236102aeb06))

يتميز حذف النسخة الآن بنافذة تأكيد واضحة ووقائية:
* توضح بالتفصيل الملفات المحلية الفريدة التي ستُزال (حفظ العوالم، الإعدادات المحلية، المودات المخصصة) مع التأكيد على بقاء الأصول المخزنة مؤقتًا والمشتركة آمنة في المكتبة العامة.
* يزيل عرض التقدم الواضح أثناء الحذف خطر فقدان البيانات بالخطأ.

---

## 🛠️ 8. نظرة معمّقة: إصلاحات الأخطاء وتحسينات المرونة

خلف التحديثات البصرية، يقدم v0.71.0 إصلاحات استقرار معمارية مهمة. إليك كيف يعمل كل إصلاح تحت الغطاء:

### 🧩 تعبيرات نمطية متوافقة مع ASCII لتقدم الحفظ في DeskGap ([`bd872b1`](https://github.com/Voxelum/x-minecraft-launcher/commit/bd872b19125803b4399933095fe2a51417b56699))
* **المشكلة:** في توزيعة DeskGap فائقة الخفة من XMCL، كانت التعبيرات النمطية التي تحتوي على أحرف غير ASCII تسبب أخطاء عدم تطابق ترميز النصوص أثناء تحليل تقدم الحفظ.
* **الإصلاح:** قصر التعبيرات النمطية لتحليل تقدم الحفظ على حدود أحرف ASCII القياسية، لضمان تنفيذ مطابق وموثوق عبر كل من إصدارات Electron القياسية وDeskGap فائقة الخفة.

### 🛡️ تقييد إعادة محاولات المصادقة وتقليل عبء القياس عن بُعد ([#1780](https://github.com/Voxelum/x-minecraft-launcher/pull/1780) / [`a5a8fa8`](https://github.com/Voxelum/x-minecraft-launcher/commit/a5a8fa82fb3aa42ae4542ad612e920ab6dc117fe))
* **المشكلة:** قد تؤدي الانقطاعات المؤقتة أو حدود المعدل من نقاط نهاية مصادقة Microsoft إلى حلقات إعادة محاولة متسارعة، مما ينتج عنه تقييد مؤقت لعنوان IP وضجيج زائد في القياس عن بُعد في الخلفية.
* **الإصلاح:** تطبيق تراجع أسي محدود (bounded exponential backoff) على محاولات المصادقة وتبسيط إرسال أحداث القياس، مما يقلل عبء الشبكة غير الضروري ويعزز تعافي الاتصال.

### 🍎 صلاحيات خصوصية الشبكة المحلية على macOS ([`4e712f9`](https://github.com/Voxelum/x-minecraft-launcher/commit/4e712f90cb485a79e7c12ec73f88673e9be330ef))
* **المشكلة:** في macOS Sequoia وSonoma، تفرض Apple قيودًا صارمة على خصوصية الشبكة المحلية، وتُحظر عمليات اكتشاف المقابس المحلية بصمت للتطبيقات التي لا تعلن عن نيتها الشبكية.
* **الإصلاح:** إضافة صلاحية `NSLocalNetworkUsageDescription` المطلوبة في حزمة XMCL لنظام macOS، مما يتيح للنظام طلب الإذن بشكل صحيح وتمكين اكتشاف أقران LAN وP2P بسلاسة.

### 📥 احترام تعطيل تقسيم النطاق لقواعد البيانات ([`49c4313`](https://github.com/Voxelum/x-minecraft-launcher/commit/49c43133cc1e3d481dd2655425b9af7e0274c139))
* **المشكلة:** بعض شبكات CDN المرايا ونقاط نهاية قواعد البيانات لا تدعم تقسيم نطاقات بايت HTTP، وكانت محاولة التنزيل المجزأ تنتج أخطاء `416 Range Not Satisfiable` أو ملفات تالفة.
* **الإصلاح:** يحترم مدير التنزيل الآن علم تعطيل تقسيم النطاق على نقاط نهاية قواعد البيانات بدقة، ويسحب البيانات كتدفق متصل واحد.

### ☕ اكتشاف Adoptium Java ومنتقي الاستيراد اليدوي ([`cfba8b4`](https://github.com/Voxelum/x-minecraft-launcher/commit/cfba8b4dbb790bc825735d693b3da1f8affb454e))
* **المشكلة:** غالبًا ما تُثبّت حزم Eclipse Adoptium (Temurin) JRE/JDK الشائعة في مفاتيح سجل مخصصة أو مجلدات نظام محددة لا يكتشفها المسح القياسي.
* **الإصلاح:** ترقية خوارزميات مسح بيئات Java لاكتشاف تثبيتات Adoptium تلقائيًا، وإضافة إجراء استيراد يدوي مباشر في الواجهة لتصفح وإضافة أي ملف ثنائي مخصص `java` / `javaw`.

### 🪟 مسارات خدمة خادم Windows ورفع صلاحيات UAC ([`894a6e6`](https://github.com/Voxelum/x-minecraft-launcher/commit/894a6e64fb4f537deca6c38f3d6bf13d0e78b5cc))
* **المشكلة:** كانت تهيئة خدمة خادم محلي على Windows تفشل إذا كان XMCL مثبتًا في مسار يحتوي على مسافات، وكانت تنتهي مهلتها مبكرًا إذا تأخر المستخدم في قبول نافذة مسؤول UAC.
* **الإصلاح:** إضافة تغليف محكم للمسارات ومعالجة غير متزامنة تنتظر رفع صلاحيات UAC بشكل سليم قبل تنفيذ أوامر تسجيل الخدمة.

### 📦 حفظ مصادر حزم البيانات وتحديث حالة الحفظ فوريًا ([`b2f0461`](https://github.com/Voxelum/x-minecraft-launcher/commit/b2f0461833138b2f5cd9bd7aec67250054682728))
* **المشكلة:** كان يحدث خلط بين حزم البيانات (datapacks) المدمجة مع المودات وتلك المضافة يدويًا للعالم في البيانات الوصفية، وكانت التغييرات تتطلب إعادة تشغيل المشغّل لتظهر في الواجهة.
* **الإصلاح:** يحتفظ XMCL الآن بمصادر حزم البيانات ويحدّث حالة الحفظ تفاعليًا وتلقائيًا فور تغيّر إعدادات حزم البيانات.

### 🛒 مزامنة الموارد المثبتة في السوق ([`0178407`](https://github.com/Voxelum/x-minecraft-launcher/commit/01784071376452904890ef361310b4447ed320d5))
* **المشكلة:** كانت المودات أو حزم الموارد المثبتة في متصفحي سوق Modrinth وCurseForge تعرض أحيانًا شارات تثبيت قديمة أو تفوّت التحديثات الأحدث.
* **الإصلاح:** مزامنة تجزئات المحتوى المثبت مباشرة مع حالات مشاريع السوق في الوقت الفعلي.

### 📐 إصلاح خطأ تحديد المخططات وتحسين الإضاءة ثلاثية الأبعاد ([#1770](https://github.com/Voxelum/x-minecraft-launcher/pull/1770) / [`28eb066`](https://github.com/Voxelum/x-minecraft-launcher/commit/28eb066f349802814d48474ec33d2b66b8ac8885))
* **المشكلة:** كان تحديد بعض مخططات Litematica أو WorldEdit المعقدة يطلق استثناءات تحديد البنية، مع ظهور عيوب عرض إكساءات أحيانًا في العارض ثلاثي الأبعاد.
* **الإصلاح:** حل أخطاء حالة تحديد المخططات، وصقل شيدرز الإضاءة، وتحسين ربط أطلس الإكساءات لمعاينات المخططات.

### ✏️ تصحيحات إملائية وتعريب الواجهة ([#1762](https://github.com/Voxelum/x-minecraft-launcher/pull/1762) / [`d16ecd3`](https://github.com/Voxelum/x-minecraft-launcher/commit/d16ecd38e09fc0d317e37ef8b874b99999c8e759))
* تصحيح الأخطاء الإملائية وصقل عبارات الترجمة عبر مكونات الواجهة.

---

## 📋 9. ملخّص الإيداعات

| الإيداع | الفئة | الوصف |
| :--- | :--- | :--- |
| [`5c9bfcbb`](https://github.com/Voxelum/x-minecraft-launcher/commit/5c9bfcbb689bf2d151e59e82a43bf097008a4670) | ميزة | saves: add progress, advancements, and quest viewers |
| [`3b5a0461`](https://github.com/Voxelum/x-minecraft-launcher/commit/3b5a04618a06e24837112e47e8cb5236102aeb06) | ميزة | instances: improve deletion confirmation and feedback |
| [`938d90df`](https://github.com/Voxelum/x-minecraft-launcher/commit/938d90df04edfe7ca7c9ab7e3cf3d3c6d2061957) | ميزة | tasks: add item icons, animations, progress details, and full i18n |
| [`10cae668`](https://github.com/Voxelum/x-minecraft-launcher/commit/10cae66869efeaefddf306d621ad6a67c7568aff) | ميزة | add import modpack via URL (Source: ALL) ([#1686](https://github.com/Voxelum/x-minecraft-launcher/pull/1686)) |
| [`74e2dc90`](https://github.com/Voxelum/x-minecraft-launcher/commit/74e2dc900806052ec413b101797f34b230d97c62) | ميزة | ui: redesign P2P multiplayer login dialog with modern glassmorphism and brand provider styles ([#1768](https://github.com/Voxelum/x-minecraft-launcher/pull/1768)) |
| [`32580ef7`](https://github.com/Voxelum/x-minecraft-launcher/commit/32580ef7b50c83baaf238bd412b687b545921165) | ميزة | sync launcher language to minecraft game settings ([#1757](https://github.com/Voxelum/x-minecraft-launcher/pull/1757)) |
| [`bd872b1`](https://github.com/Voxelum/x-minecraft-launcher/commit/bd872b19125803b4399933095fe2a51417b56699) | إصلاح | keep save progress regex ASCII for DeskGap packaging |
| [`a5a8fa8`](https://github.com/Voxelum/x-minecraft-launcher/commit/a5a8fa82fb3aa42ae4542ad612e920ab6dc117fe) | إصلاح | bound auth retries and telemetry overhead ([#1780](https://github.com/Voxelum/x-minecraft-launcher/pull/1780)) |
| [`4e712f9`](https://github.com/Voxelum/x-minecraft-launcher/commit/4e712f90cb485a79e7c12ec73f88673e9be330ef) | إصلاح | declare macOS local network usage |
| [`49c4313`](https://github.com/Voxelum/x-minecraft-launcher/commit/49c43133cc1e3d481dd2655425b9af7e0274c139) | إصلاح | honor disabled range splitting for database downloads |
| [`cfba8b4`](https://github.com/Voxelum/x-minecraft-launcher/commit/cfba8b4dbb790bc825735d693b3da1f8affb454e) | إصلاح | detect Adoptium Java and expose manual imports |
| [`894a6e6`](https://github.com/Voxelum/x-minecraft-launcher/commit/894a6e64fb4f537deca6c38f3d6bf13d0e78b5cc) | إصلاح | resolve Windows server service paths and await elevation |
| [`b2f0461`](https://github.com/Voxelum/x-minecraft-launcher/commit/b2f0461833138b2f5cd9bd7aec67250054682728) | إصلاح | saves: persist data pack origins and refresh save state |
| [`0178407`](https://github.com/Voxelum/x-minecraft-launcher/commit/01784071376452904890ef361310b4447ed320d5) | إصلاح | market: keep installed resource versions in sync |
| [`28eb066`](https://github.com/Voxelum/x-minecraft-launcher/commit/28eb066f349802814d48474ec33d2b66b8ac8885) | إصلاح | fix blueprint selection error and improve 3D preview and textures ([#1770](https://github.com/Voxelum/x-minecraft-launcher/pull/1770)) |
| [`d16ecd3`](https://github.com/Voxelum/x-minecraft-launcher/commit/d16ecd38e09fc0d317e37ef8b874b99999c8e759) | إصلاح | ui: correct misspelled word ([#1762](https://github.com/Voxelum/x-minecraft-launcher/pull/1762)) |

---

## 💬 الملاحظات والمجتمع

هل واجهت مشكلة أو ترغب في اقتراح ميزة جديدة؟
* 💬 انضم إلى النقاش على **[Discord](https://discord.gg/W5XVwYY7GQ)**.
* 🐛 أبلغ عن الأخطاء وقدّم طلبات الميزات على **[GitHub Issues](https://github.com/Voxelum/x-minecraft-launcher/issues)**.

استمتع باستكشاف عوالمك ومهامك مع **XMCL v0.71.0**! 🚀

</PostDetail>
