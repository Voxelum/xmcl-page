---
date: 2026-08-24
title: "XMCL v0.67.0: إجراءات سريعة قابلة للتخصيص، ومثبّت الجيل التالي، ومساعد الذكاء الاصطناعي للجميع، وإطار خصوصية عالمي شامل"
description: "وصل XMCL v0.67.0! اكتشف تحليلات معمّقة للتحديثات: اختصارات الإجراءات السريعة المخصصة، والتشغيل الفوري بالنقر المزدوج، ومثبّت البث من الجيل التالي، وإصلاح Java التلقائي، واستقرار Forge، وإصلاحات Flatpak Wayland، وبنيتنا العالمية للخصوصية بـ 15 لغة."
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
---

<PostDetail>

![إصدار XMCL v0.67.0](/blog/blog%2008.24.26.png)

يسعدنا تقديم **[XMCL v0.67.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.67.0)**! يُعد هذا واحدًا من أوسع تحديثاتنا حتى اليوم، إذ يجمع بين إعادة كتابة جذرية لأداء البنية التحتية، وميزات سير عمل طال انتظارها، وإتاحة مساعد الذكاء الاصطناعي للجميع، وإصلاحات استقرار شاملة عبر Windows وmacOS وLinux.

وبالتزامن مع هذا الإصدار للمشغّل، أطلقنا **إطار خصوصية وقانونية متعدد الدول** ضخم عبر موقعنا الرسمي ([`xmcl.app`](https://xmcl.app)). صممنا سياسات امتثال قانوني مخصصة أصليًا عبر **15 لغة ونطاقًا قضائيًا** حول العالم (بما في ذلك الاتحاد الأوروبي والمملكة المتحدة وأوكرانيا والصين وتايوان واليابان وكوريا الجنوبية والولايات المتحدة والمملكة العربية السعودية والإمارات وكازاخستان وبيلاروس)، تعزيزًا لالتزامنا الأساسي: **سيبقى XMCL دائمًا برنامجًا مجانيًا ومفتوح المصدر بنسبة 100% ومحترمًا للخصوصية.**

:::tip التحديث متاح الآن
**XMCL v0.67.0** جاهز لجميع المنصات. حدّث مباشرة عبر محدّث المشغّل المدمج، أو نزّل الحزم المستقلة من **[إصدارات GitHub](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.67.0)**، أو حدّث عبر **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 1. نظرة معمّقة: تحديثات النواة والبنية المعمارية

أجرى المؤسس الأساسي **CI010** عمليات إعادة كتابة معمارية واسعة في محرك المشغّل، مما حقق تحسينات ملموسة في كفاءة الذاكرة، وسرعة استجابة التشغيل، ومعدل نقل الشبكة:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       XMCL v0.67.0 Architecture Pipeline                    │
├─────────────────────────────────────────────────────────────────────────────┤
│  User Action (Launch / Install)                                             │
│       │                                                                     │
│       ▼                                                                     │
│  [Next-Gen Stream Pipeline] ──► Non-blocking chunk workers & buffer streams │
│       │                                                                     │
│       ├──► [Concurrent Asset Downloader]   (Zero race-condition file locks) │
│       ├──► [Automatic Java Runtime Repair] (Self-healing missing DLLs/libs) │
│       └──► [DPoP Cryptographic Binding]    (Zero-trust replay protection)   │
│       │                                                                     │
│       ▼                                                                     │
│  🚀 Game Boot (< 1s launcher overhead, smooth 60 FPS UI)                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 📦 مثبّت الجيل التالي المعتمد على البث ([`8c9f647`](https://github.com/Voxelum/x-minecraft-launcher/commit/8c9f6474612e7eee70813a3afc949367950d94d9))
أُعيدت كتابة مسار التثبيت المسؤول عن تنزيل ملفات عميل Minecraft وأصول اللعبة وفهارس الأصول ومحمّلات الطرف الثالث (Forge وNeoForge وFabric وQuilt) بالكامل من الصفر. يعتمد التنفيذ الجديد على مخازن بث غير حاصرة (non-blocking streaming buffers) وعمّال أجزاء متوازيين، مما يقلل اختناقات القرص ويخفض أوقات تثبيت حزم المودات بشكل كبير.

### ⚡ إصلاح أقفال التزامن وحالات التسابق في التثبيت ([`0f4e3e2`](https://github.com/Voxelum/x-minecraft-launcher/commit/0f4e3e21c39569360f13f3a18a5ecb3de1f0ba9d))
إصلاح حالات التسابق في أقفال الملفات التي كانت تحدث عند تثبيت عدة مودات في وقت واحد، أو استخراج مكتبات jar المشتركة، أو فك ضغط بيئات التشغيل. أصبحت عمليات الملفات بين العمليات محمية الآن بأقفال تزامن صارمة.

### 🧹 تبسيط بنية Provide/Inject للحالة ([`240504e`](https://github.com/Voxelum/x-minecraft-launcher/commit/240504e7fdf6846c24a702179b869b0e4271eb4e))
تبسيط التسلسل التفاعلي الكامل لواجهة Vue 3 Composition API. وبإزالة أشجار حقن الحالة المتداخلة بعمق، تستهلك الواجهة الآن ذاكرة أقل في وضع الخمول، وتمنع إعادة التصيير غير الضرورية للمكونات، وتضمن استجابة فورية.

### 📈 أداء الصفحات والتمثيل الافتراضي ([`8a45ee33`](https://github.com/Voxelum/x-minecraft-launcher/commit/8a45ee3359bd51286c6c5fd3f160b68728912fb8))
تحسين مسارات العرض وإعادة تدوير عقد DOM للشاشات الثقيلة، مثل تصفح كتالوجات Modrinth/CurseForge التي تضم آلاف العناصر، وإدارة مجموعات المودات المحلية الكبيرة، وتصفح إصدارات حزم المودات.

### 🔬 محرك تشخيص عالي الأداء ([`d49205d`](https://github.com/Voxelum/x-minecraft-launcher/commit/d49205d482c48fe0f3c6c1e752d4ceadc6cc411d))
يقوم نظام التشخيص الذي يفحص مجلدات النسخ بحثًا عن الاعتماديات المفقودة ومعرّفات المودات المكررة والملفات التالفة الآن بتنفيذ الفحوصات في عمّال خلفية، مما يضمن انعدام أي تقطيع في الواجهة حتى عند تحليل نسخ تحتوي على أكثر من 400 مود.

### 🏷️ توحيد العلامة التجارية الأساسية: XMCL ([`5b9cb51`](https://github.com/Voxelum/x-minecraft-launcher/commit/5b9cb5111d72afb6a1ff2dc56a2bcba56c15aca5))
توحيد جميع البيانات الوصفية الداخلية وترويسات العميل وعناوين النوافذ وتوقيعات القياس عن بُعد تحت علامتنا التجارية الرسمية الأساسية: **XMCL**.

---

## 2. ميزات الإنتاجية وصقل سير عمل التشغيل

| الميزة | الإيداع التقني / طلب الدمج | الوصف |
| :--- | :--- | :--- |
| **اختصارات الإجراءات السريعة المخصصة** | [#1666](https://github.com/Voxelum/x-minecraft-launcher/pull/1666) ([`438e18c`](https://github.com/Voxelum/x-minecraft-launcher/commit/438e18ca061e183b25b731709ec2fbf03ec41be1)) | يمكن للمستخدمين الآن تخصيص اختصار لوحة المفاتيح العام لاستدعاء لوحة الأوامر / شريط الإجراءات السريعة من الإعدادات. |
| **تشغيل النسخة بالنقر المزدوج** | [`76e754e`](https://github.com/Voxelum/x-minecraft-launcher/commit/76e754ebe0829aa104bc01fd358d0857a34a482c) | النقر المزدوج على أي بطاقة نسخة أو أيقونة في الشريط الجانبي أو الشبكة يشغّل Minecraft فورًا دون نقرات إضافية. |
| **زر التشغيل على بطاقة النسخة** | [`c4f20c1`](https://github.com/Voxelum/x-minecraft-launcher/commit/c4f20c1345db5aae7be7cb6ccbcaac05bbadfa1c) | إضافة زر تشغيل فوري مباشرة على رؤوس النسخ وبطاقات النظرة العامة لتشغيل سلس بنقرة واحدة. |
| **فحص المودات المعتمدة** | [`9d96b66`](https://github.com/Voxelum/x-minecraft-launcher/commit/9d96b66505cd84c279bc05385370d4f1495454ab) | يعرض مدير المودات الآن قائمة المودات المثبتة التي تعتمد على مكتبة معينة (مثل Cloth Config وArchitectury وCurios) قبل تعطيلها أو إزالتها. |
| **حالة «لا توجد نسخ» نظيفة** | [`55dc3b2`](https://github.com/Voxelum/x-minecraft-launcher/commit/55dc3b2d2340a6659447bd704209a8595995b1c2) | شاشة إرشادية عند عدم وجود نسخ، تتيح الإنشاء الفوري أو اختيار قالب أو الاستيراد. |
| **تبويبات فرز مترجمة** | [`9738673`](https://github.com/Voxelum/x-minecraft-launcher/commit/97386732fee4f4c43baa06596d5f384a29ca272d) | أصبحت تبويبات فرز النسخ ("المشغّلة مؤخرًا"، "الإصدار"، "الاسم"، "تاريخ الإنشاء") تُترجم بشكل صحيح في جميع اللغات. |

---

## 3. مساعد الذكاء الاصطناعي للجميع وتطور اللعب الجماعي

### 🤖 تفعيل مساعد التشخيص بالذكاء الاصطناعي لجميع المستخدمين ([`dc76591`](https://github.com/Voxelum/x-minecraft-launcher/commit/dc76591ac1e9bba1fa31e9c56f75551c87aee308))
نؤمن بأن تصحيح أخطاء حزم المودات الذكي يجب أن يكون متاحًا للجميع. في الإصدار v0.67.0، أصبح وكيل الذكاء الاصطناعي المدمج مفعّلًا لجميع المستخدمين. يحلّل المشغّل تقارير الأعطال ومعاملات JVM وأخطاء توافق المودات مباشرة، مع تلميحات سياقية للاستخدام المكثّف.

### 💬 إصلاح التمرير التلقائي في واجهة المحادثة ([`4bff059`](https://github.com/Voxelum/x-minecraft-launcher/commit/4bff0597776368843eec3782ec19b258cd0fac60))
إصلاح مشكلة مزعجة في الواجهة حيث كان فتح نافذة وكيل الذكاء الاصطناعي يبقي التمرير عند أعلى المحادثات الطويلة. الآن تتمرّر نافذة المحادثة بسلاسة إلى أحدث رسالة من المساعد عند التحميل.

### 🌐 توحيد اللعب الجماعي XMCL Together ([`70a0670`](https://github.com/Voxelum/x-minecraft-launcher/commit/70a067056b64ed0c3b86a25befe3e59f8d0d1aa4))
توحيد طبقة إشارات اللعب الجماعي وWebRTC من الندّ للندّ، مما يحسّن استقرار اختراق NAT وموثوقية إعادة الاتصال عند لعب عوالم LAN عبر الإنترنت.

---

## 4. إصلاحات أخطاء شاملة وتصحيحات استقرار

### 🛠️ إدارة المودات وحزم المودات
- **حل ترقيات حزم المودات الحساسة لحالة الأحرف ([`3b9a82c`](https://github.com/Voxelum/x-minecraft-launcher/commit/3b9a82c4980f4e7e1ed57571f6ac4ed881138421))**: إصلاح مطابقة الملفات على أنظمة ملفات Linux/macOS حيث كانت اختلافات حالة الأحرف أثناء تحديث حزم المودات تسبب إعادة تنزيل أو عدم تطابق الملفات.
- **حماية المودات المعطّلة من تكرار اللاحقة ([`7494c3a`](https://github.com/Voxelum/x-minecraft-launcher/commit/7494c3af970e9876e260e2b270d7b0a563171e6a))**: منع الملفات المعطّلة بالفعل من الحصول على لاحقة مكررة `.disabled.disabled`.
- **مواءمة مفتاح خطة الترقية لـ CurseForge ([#1692](https://github.com/Voxelum/x-minecraft-launcher/pull/1692), [`fbbf06d`](https://github.com/Voxelum/x-minecraft-launcher/commit/fbbf06d4a389e8f307186952fa3215304b80cf06))**: توحيد مفاتيح خطط تحديث مودات CurseForge مع معرّفات `item.id` القياسية.
- **واجهة إزالة المجموعات في Modrinth ([#1688](https://github.com/Voxelum/x-minecraft-launcher/pull/1688), [`a0f6c75`](https://github.com/Voxelum/x-minecraft-launcher/commit/a0f6c7548570c3adc8e95be340227a32301dd4d9))**: اعتماد نقطة النهاية الرسمية `remove_projects` لإزالة المشاريع من مجموعات Modrinth.
- **حالة التفعيل لزر الإشارة المرجعية للمجموعات ([#1689](https://github.com/Voxelum/x-minecraft-launcher/pull/1689), [`bc07716`](https://github.com/Voxelum/x-minecraft-launcher/commit/bc077167c14392b19db8bba27d51e4a704355e96))**: إضافة تغذية بصرية فورية عند تبديل حالة الحفظ للمجموعات عبر الإنترنت.

### ☕ موثوقية تثبيت Java وForge
- **إصلاح تلقائي لبيئة تشغيل Java ([`f130b2a`](https://github.com/Voxelum/x-minecraft-launcher/commit/f130b2a3966fe2a56ff75e538b9798af7e69a21d))**: اكتشاف تنزيلات Java التالفة أو غير المكتملة تلقائيًا وإصلاح الاعتماديات الثنائية المفقودة فورًا.
- **تحسين معدل نجاح تثبيت Forge ([`ab2df49`](https://github.com/Voxelum/x-minecraft-launcher/commit/ab2df499fc1fe658572e34e916bf4c8d51b1a5f3))**: تقوية تنفيذ مثبّت Forge القديم والحديث، ومفككات الحزم، والتحقق من مجاميع الاختبار (checksums).
- **معالجة فشل العرض في Flatpak على Linux ([`b4cfb2c`](https://github.com/Voxelum/x-minecraft-launcher/commit/b4cfb2c3393a6ecb3f90cca57284b8c1893027dc))**: تحسين اكتشاف متغيرات بيئة العرض والبدائل الاحتياطية ضمن صناديق Flatpak الرملية ومؤلفات Wayland.

### 🔒 تعزيز المصادقة والحسابات
- **ربط مفتاح DPoP للرموز ([`546ada4`](https://github.com/Voxelum/x-minecraft-launcher/commit/546ada4d103e7dd723119f09d504a8063a61ba9c))**: ربط رموز OAuth تشفيريًا باستخدام إثبات الحيازة (DPoP) لمنع هجمات إعادة الإرسال.
- **إزالة تكرار تهيئة رمز Microsoft الصامت ([`4b80842`](https://github.com/Voxelum/x-minecraft-launcher/commit/4b80842446e5f57d10e6fc5d69051540873c8f25))**: إلغاء تكرار عمليات تجديد الرموز المتزامنة في الخلفية، مما يزيل استدعاءات مصادقة Microsoft الزائدة.
- **تحسين ذاكرة التخزين المؤقت لتسجيل الدخول ([`2726659`](https://github.com/Voxelum/x-minecraft-launcher/commit/2726659e25d65c3f1caf51c628e924a04f6364df))**: صقل تخزين بيانات الاعتماد المؤقت للقضاء على تأخير التشغيل البارد.
- **استقرار القائمة السياقية ([`1a79eb0`](https://github.com/Voxelum/x-minecraft-launcher/commit/1a79eb044da83e8d41d280a74c35baa64144247a))**: إصلاح مشكلات إغلاق قائمة النقر بزر الفأرة الأيمن واحتجاز التركيز.

---

## 5. إطار الخصوصية العالمي: مجاني، حر، ومبني لكل نطاق قضائي

في XMCL، نؤمن بأن البرمجيات مفتوحة المصدر يجب أن تدافع عن السيادة الرقمية. لقد أعدنا صياغة جميع الوثائق القانونية بالكامل عبر **15 تعريبًا إقليميًا مميزًا**، لضمان الامتثال الكامل للقوانين الدولية مع حماية خصوصية المستخدم.

```
🌍 XMCL Multi-Jurisdiction Privacy Matrix
├── 🇪🇺 European Union (GDPR) ──── Strict Opt-In · 90-Day Retention · Standard Contractual Clauses (SCCs)
├── 🇬🇧 United Kingdom (UK GDPR) ── ICO Oversight · UK IDTA Transfers · Age 13 Threshold
├── 🇺🇦 Ukraine (Data Protection) ─ Article 8 Rights · Age 14 Threshold · Ombudsman Representation
├── 🇷🇺 Russian Federation (152-FZ) No Local Servers · Refusal of Primary Storage · Voluntary Cross-Border
├── 🇨🇳 China (PIPL) ────────────── Separate Consent (单独同意) · Sanitized Diagnostics · Art. 53 Notice
├── 🇹🇼 Taiwan (PDPA) ───────────── Cross-Border Protections · Virtual Asset Classification
├── 🇺🇸 United States (COPPA/CCPA) ─ Under-13 Protection · "Do Not Sell or Share My Personal Info"
├── 🇯🇵 Japan (APPI) ────────────── Concrete Purpose Specification (Crash Logs & Release Delivery)
├── 🇰🇷 South Korea (PIPA) ──────── Statutory Guardian Consent for Minors under 14
├── 🇸🇦/🇦🇪 Saudi Arabia & UAE ───── PDPL Compliance · Explicit Cross-Border Infrastructure Consent
└── 🇰🇿/🇧🇾 Kazakhstan & Belarus ── Regional Compliance · Direct Data Subject Access Rights
```

### 🛡️ ماذا يعني هذا لك في كل منطقة:
- 🇪🇺 **الاتحاد الأوروبي و🇬🇧 المملكة المتحدة**: قياس عن بُعد قائم على **الموافقة الصريحة (Opt-in فقط)** (معطّل افتراضيًا)، وبنود تعاقدية قياسية (SCCs)، وUK IDTA، وحقوق نافذة بموجب المواد 15–22.
- 🇺🇦 **أوكرانيا**: توافق أصلي مع حقوق المادة 8 من قانون «حماية البيانات الشخصية»، والحد العمري 14 عامًا، والتمثيل المباشر لأمين المظالم (`hotline@ombudsman.gov.ua`).
- 🇷🇺 **الاتحاد الروسي**: إخلاء مسؤولية صريح وفق **152-FZ** يوضح أن XMCL يعمل **دون أي خوادم أو قواعد بيانات في الاتحاد الروسي**، ولا يجمع أو يخزن البيانات الشخصية الأولية داخل روسيا، وأن تصفح الموقع لا يشكل موافقة على جمع البيانات.
- 🇨🇳 **الصين (PIPL) و🇹🇼 تايوان (PDPA)**: تطبيق الموافقة المنفصلة (**单独同意**) للميزات عبر الإنترنت والتوجيه العابر للحدود، وسجلات تشخيص منقّاة خالية من مسارات النظام أو أسماء المستخدمين، وتصنيفات الأصول الافتراضية.
- 🇯🇵 **اليابان (APPI) و🇰🇷 كوريا الجنوبية (PIPA)**: تحديد دقيق لأغراض التشخيص (تحليل تقارير الأعطال واستقرار الإصدار) وحماية صريحة بموافقة ولي الأمر لمن هم دون 14 عامًا.
- 🇺🇸 **الولايات المتحدة (COPPA وCCPA/CPRA)**: حماية صارمة للأطفال دون 13 عامًا والامتثال الصريح لخيار *"عدم بيع أو مشاركة معلوماتي الشخصية"*.
- 🇸🇦/🇦🇪 **المملكة العربية السعودية والإمارات العربية المتحدة (PDPL)**: شفافية صارمة في نقل البيانات عبر الحدود لدول مجلس التعاون الخليجي ومواءمة سن الموافقة الرقمية.
- 🇰🇿 **كازاخستان و🇧🇾 بيلاروس**: سياسات خصوصية مترجمة مخصصة وفق لوائح حماية البيانات الوطنية.
- ⏱️ **سقف احتفاظ عالمي لمدة 90 يومًا**: ألغينا الجداول الغامضة؛ يُحتفظ ببيانات القياس التشغيلية لمدة **أقصاها 90 يومًا** قبل الحذف الدائم أو إخفاء الهوية غير القابل للعكس.
- 🔓 **برمجيات حرة ومفتوحة المصدر بنسبة 100% (FOSS)**: لا يتطلب المشغّل **أي حساب أو اشتراك** لإدارة النسخ أو تثبيت المودات أو تنزيل الشيدرز أو اللعب الجماعي المجاني عبر P2P LAN.
- 🚫 **لا بيع للبيانات أبدًا**: لن يبيع XMCL بيانات المستخدمين أبدًا ولن يشارك المعلومات لأغراض الإعلانات السلوكية.

يمكنك الاطلاع على السياسات القانونية المخصصة للغتك في [إشعار الخصوصية](/en/privacy) و[البوابة القانونية لـ Together](/en/together/privacy).

---

## 6. سجل التغييرات الكامل

```
🛰️ Core & Platform:
- brand: make XMCL the primary brand (5b9cb511)
- install: new high-performance stream install implementation (8c9f6474)
- install: fix download & extraction concurrency locks (0f4e3e21)
- state: simplify Vue 3 state provide/inject hierarchy (240504e7)
- perf: optimize heavy page rendering & DOM virtualization (8a45ee33)
- diagnose: improve diagnostic status & background worker perf (d49205d4)

🚀 New Features:
- shortcut: allow customizing Quick Action shortcut combination (#1666) (438e18ca)
- instance: support double-click instance icon to launch (76e754eb)
- instance: add instant play button on instance cards (c4f20c13)
- mods: support showing dependent mods before removal (9d96b665)
- instance: support clean no-instance state (55dc3b2d)
- ai: enable AI agent for all users with subscription hint (dc76591a)

🐛 Bug Fixes & Stability Patches:
- modpack: fix case-sensitive issues during modpack upgrades (3b9a82c4)
- mods: should not double-disable already disabled mods (7494c3af)
- launch: handle Flatpak Wayland display failures on Linux (b4cfb2c3)
- forge: improve Forge installer success rate & verification (ab2df499)
- java: detect and repair incomplete runtimes automatically (f130b2a3)
- ui: scroll agent chat to bottom on conversation load (4bff0597)
- ui: localize instance sort tabs in all languages (97386732)
- ui: show active state on collection bookmark button (#1689) (bc077167)
- modrinth: use remove_projects for collection removal (#1688) (a0f6c754)
- curseforge: align upgrade plan key with item.id (#1692) (fbbf06d4)
- auth: deduplicate silent Microsoft token bootstrap (4b808424)
- account: bind DPoP key during OAuth token exchange (546ada4d)
- auth: refine credential and session login cache (2726659e)
- ui: improve right-click context menu stability (1a79eb04)
- multiplayer: consolidate Together WebRTC signaling layer (70a06705)
```

---

## الحصول على التحديث وروابط المجتمع

- **التنزيل المباشر**: احصل على المثبّت لأنظمة Windows أو macOS أو Linux من **[إصدارات GitHub v0.67.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.67.0)**.
- **حزمة Flatpak لـ Linux**: متاحة على **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
- **انضم إلى مجتمعنا**: ناقش التحديث وشاركنا ملاحظاتك على **[Discord](https://discord.gg/W5XVwYY7GQ)**.

</PostDetail>
