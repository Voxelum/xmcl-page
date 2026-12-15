---
date: 2026-12-13
title: "XMCL v0.77.0 وv0.77.1: استوديوهات الإبداع بالذكاء الاصطناعي، وأفاتار SparkX، وواجهة الخوادم المخصصة، والعوالم المثبّتة، وقفل المودات، وموجز المدونة داخل المشغّل"
description: "وصل XMCL v0.77.0 وv0.77.1! استكشف استوديوهات الإبداع بالذكاء الاصطناعي (النماذج ثلاثية الأبعاد، ومخططات الفوكسل، وحزم البيانات، والجلود متعددة الطبقات)، وأفاتار الوكيل المتحرك SparkX، وواجهة استئجار الخوادم المخصصة Together v1، والتشغيل بنقرة واحدة إلى العوالم الفردية المثبّتة، وقفل إصدارات المودات ومعاينة ترقية Minecraft، وتحديث حزم المودات المحلية في مكانها، وموجز مدونة XMCL وملاحظات تحديث Java داخل المشغّل، ومعالج الإعداد من 5 خطوات، ووضع العرض التجريبي لـ Microsoft، وإصلاحات Big Picture Mode."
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

يسعدنا جدًا الإعلان عن إطلاق **[XMCL v0.77.0](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.0)** والتحديث التابع له **[v0.77.1](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.1)**! يقدم هذا التحديث البارز مجموعة موحّدة من **استوديوهات الإبداع بالذكاء الاصطناعي (AI Creative Studios)**، وهوية الوكيل المتحركة الجديدة كليًا **SparkX**، وواجهة **الخادم المخصص XMCL Together** المعاد تصميمها، والتشغيل الفوري بنقرة واحدة مباشرة إلى **العوالم الفردية المثبّتة**، و**قفل إصدارات المودات** مع معاينة توافق ترقية إصدار Minecraft، و**تحديث حزم المودات المحلية في مكانها**، وموجزًا مباشرًا لـ **مدونة XMCL وملاحظات إصدار Java داخل المشغّل**، ومعالج إعداد موجّه بالهدف من **5 خطوات**، وتسجيل الدخول في **وضع العرض التجريبي لـ Microsoft**، وصقلًا واسعًا لـ **Big Picture Mode** والواجهة.

:::tip التحديث متاح الآن
يتوفر **XMCL v0.77.1** (الذي يشمل جميع ميزات v0.77.0 بالإضافة إلى SparkX وإصلاحات الواجهة واللعب الجماعي) لأنظمة Windows وmacOS وLinux. حدّث مباشرة عبر محدّث المشغّل المدمج، أو نزّل المثبّتات من **[إصدارات GitHub](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.77.1)** (بما في ذلك المعاينة غير الموقّعة Windows DeskGap)، أو حدّث عبر **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.
:::

---

## 🎨 1. استوديوهات الإبداع بالذكاء الاصطناعي وأفاتار SparkX المتحرك

يحصل وكيل الذكاء الاصطناعي المدمج في XMCL على مجموعة أدوات إبداعية قوية وهوية بصرية جديدة ([PR #1907](https://github.com/Voxelum/x-minecraft-launcher/pull/1907)، [PR #1927](https://github.com/Voxelum/x-minecraft-launcher/pull/1927)):

* **استوديوهات الإبداع بالذكاء الاصطناعي (`@xmcl/model-studio`)**:
  * **استوديو النماذج ثلاثية الأبعاد وإكساءات البكسل**: أنشئ ملفات JSON أصلية لنماذج Minecraft Java مع عمليات هندسية جماعية (`add_elements`، `mirror`، `scale`، `translate`)، وتعبئة UV تلقائية محاذية للبكسل، وطلاء إكساءات متعدد الأوجه مع معاينات ثلاثية الأبعاد تفاعلية داخل المحادثة مباشرة.
  * **منشئ مخططات الفوكسل (Voxel Blueprint Builder)**: منشئ فوكسل بلغة JS معزول يدعم الأقواس والأسقف والقباب والسلالم الحلزونية والأشجار واستيراد وتصدير صيغ `.litematic` و`.schem` و`.schematic` و`.nbt`.
  * **استوديوهات حزم البيانات والجلود متعددة الطبقات**: إنشاء وفحص حزم بيانات مخصصة وجلود Minecraft متعددة الطبقات مع نوافذ معاينة ثلاثية الأبعاد تفاعلية.
* **أفاتار SparkX وحركات الحالة (v0.77.1، #1927)**:
  * يستبدل الأيقونات العامة في الشريط الجانبي للوكيل ولوحة الأوامر ونافذة المحادثة بشارة **SparkX** بتقنية SVG+CSS تتكيف مع السمة وتتميز بحركات حالة سلسة (`idle`، `thinking`، `working`، `confirm`، `error`) ودعم كامل لـ `prefers-reduced-motion`.

![نافذة معاينة النموذج ثلاثي الأبعاد التفاعلية في استوديوهات الإبداع بالذكاء الاصطناعي](https://gist.githubusercontent.com/xmcladmin/d5d02b1c428ab846f4cc1b947389bbbe/raw/d81f2a0cd65047b8766b88e4b395d78a5429d495/agent-model-3d-modal.png)

![نافذة معاينة الجلد ثلاثي الأبعاد متعدد الطبقات في استوديوهات الإبداع بالذكاء الاصطناعي](https://gist.githubusercontent.com/xmcladmin/d5d02b1c428ab846f4cc1b947389bbbe/raw/3a533ec9559db7ac84f536713443db4060d975f6/agent-skin-3d-modal.png)

![أفاتار الوكيل SparkX في الشريط الجانبي ونافذة المحادثة](https://gist.githubusercontent.com/xmcladmin/85b8bb13998ee8035c49e5cd3185cfd2/raw/787dfe1313385250a36ce6d9778f9c413a76ca0c/01-agent-dialog-and-sidebar.png)

---

## 🌍 2. التشغيل المباشر إلى العوالم الفردية المثبّتة

على غرار ميزة الخادم المثبّت الموجودة في XMCL، يمكنك الآن الدخول مباشرة إلى عالم اللعب الفردي المفضل لديك فور التشغيل ([PR #1924](https://github.com/Voxelum/x-minecraft-launcher/pull/1924)):

* **التثبيت بنقرة واحدة**: انقر على أيقونة الدبوس على أي عالم في قائمة الحفظ لتمرير `--quickPlaySingleplayer` تلقائيًا في Minecraft 1.20+، وتجاوز شاشة العنوان مباشرة إلى عالمك.
* **حالة واضحة وضمانات حماية**: يعرض `· pinned: <world>` في الرأس ولافتة سريعة لـ **إلغاء التثبيت (Unpin)** في التذييل، مع حماية تلقائية ضد الإصدارات غير المدعومة (`< 1.20`) أو المجلدات المفقودة (وتبقى الأولوية للخادم المثبّت إذا تم تعيين كليهما).

![شارة العالم الفردي المثبّت في الرأس ولافتة التذييل](https://gist.githubusercontent.com/yan-cat/b332438f6e13f64de9931fdc11893cf3/raw/save-banner2.png)

---

## 📦 3. قفل إصدارات المودات، ومعاينة ترقية Minecraft، وتحديث حزم المودات في مكانها

تحصل إدارة المودات وحزم المودات على ثلاث ترقيات ضخمة للمستخدمين المتقدمين ومجموعات الأصدقاء:

* **قفل إصدارات المودات ونافذة ترقية Minecraft ([PR #1923](https://github.com/Voxelum/x-minecraft-launcher/pull/1923))**:
  * اقفِل مودات فردية على إصدارها الحالي عبر القائمة السياقية حتى لا تستبدل التحديثات الجماعية الإصدارات المثبّتة المهمة.
  * عاين توافق المودات وحزم الموارد في **نافذة ترقية إصدار Minecraft** المخصصة قبل ترقية نسختك إلى إصدار أحدث من اللعبة.
* **التصفية حسب المصدر والفرز حسب تاريخ التعديل ([PR #1922](https://github.com/Voxelum/x-minecraft-launcher/pull/1922))**:
  * صفِّ المودات المثبتة حسب المصدر (**Modrinth** أو **CurseForge** أو **Local**) وافرزها حسب تاريخ التعديل (الأحدث/الأقدم) مع طوابع زمنية واضحة عند التمرير.
* **تحديث حزم المودات المحلية في مكانها ([PR #1921](https://github.com/Voxelum/x-minecraft-launcher/pull/1921))**:
  * حدّث حزم المودات الخاصة `.zip` / `.mrpack` المتبادلة بين الأصدقاء **في مكانها** على نسخة موجودة باستخدام مقارنة `instance-lock.json` — لإزالة المودات المستبدلة بنظافة مع حماية بيانات العميل الشخصية (اختصارات المفاتيح، إعدادات الفيديو، بيانات الخريطة المصغرة، العوالم، ولقطات الشاشة).

![القائمة السياقية لقفل إصدار المود وحالة المود المقفل](https://gist.githubusercontent.com/xmcladmin/bd7e574782653c093c06e7aba844d425/raw/b4650ef63aac41c9768eb1fc04a2761854e23bea/02-locked-mod-and-upgrade-panel.png)

![نافذة معاينة توافق ترقية إصدار Minecraft](https://gist.githubusercontent.com/xmcladmin/bd7e574782653c093c06e7aba844d425/raw/f079826502d4090058d674bd3da41051d9b6797f/04-compat-dialog-mods.png)

![لوحة التصفية حسب المصدر للمودات المثبتة](https://gist.githubusercontent.com/xmcladmin/22c77ecf004e4692037a247b02af69b2/raw/ab442c701c648cfe8ac575922c7e5de1de1d8a7f/01-vendor-filter-panel.png)

![معاينة الفروق لتحديث حزمة المودات المحلية في مكانها](https://gist.githubusercontent.com/xmcladmin/fcd4584dc48faada9903e9c23e8cd09b/raw/76dc6d2966cada2e2b996d40b5414acf1d9885b1/instance-update-preview.png)

---

## 🖥️ 4. استئجار الخوادم المخصصة XMCL Together v1 وواجهة الخادم المعاد تصميمها

للمجموعات التي تستضيف عوالم مخصصة، يقدم v0.77.0 تكامل وقت تشغيل **Dedicated Rental v1** وواجهة خادم متمحورة حول النسخ ومعاد تصميمها بالكامل ([PR #1902](https://github.com/Voxelum/x-minecraft-launcher/pull/1902)، [PR #1920](https://github.com/Voxelum/x-minecraft-launcher/pull/1920)، [PR #1908](https://github.com/Voxelum/x-minecraft-launcher/pull/1908)):

* **تجربة خادم مخصص معاد تصميمها**: تصدير خفيف لحزمة الخادم مع تصفية تلقائية للمودات الخاصة بالعميل فقط، ونشر حزم المودات من CDN الرسمي، وتنزيل/إعادة تعيين لقطات العالم، ومتابعة مباشرة لوحدة التحكم وإرسال أوامر RCON، وربط الخادم لكل نسخة (مفعّل حاليًا ضمن الإطلاق التجريبي staging / flight).
* **تحصين الخادم المحلي والتصدير**: إصلاح أخطاء حفظ وتصدير مودات الخادم، وتحسين تجربة تصدير حزمة الخادم المستقلة، وتقوية تثبيت الخادم المحلي وتشغيله وأوامر وحدة التحكم.

![واجهة الخادم المخصص XMCL Together المعاد تصميمها](https://gist.githubusercontent.com/xmcladmin/8b3996fa7e2e53d7a720d8a22628ea10/raw/5bfbd6eb2728a465d2a40c749df21d41813694f2/01-ready-hero.png)

![وحدة التحكم المباشرة ولوحة RCON للخادم المخصص](https://gist.githubusercontent.com/xmcladmin/8b3996fa7e2e53d7a720d8a22628ea10/raw/de19c3f5f0fdf5eb61f39099b13c351038d25384/02-ready-inline-console.png)

---

## 📰 5. موجز مدونة XMCL داخل المشغّل، ومبدّل الأخبار، وملاحظات تحديث Java

ابقَ على اطلاع دائم دون مغادرة المشغّل ([PR #1912](https://github.com/Voxelum/x-minecraft-launcher/pull/1912)):

* **تكامل مباشر مع مدونة XMCL**: يجلب منشورات الإصدارات الرسمية مباشرة من `xmcl.app/uk/blog/` (للأوكرانية) و`xmcl.app/en/blog/` (لبقية اللغات)، مكتملةً بمعارض صور متعددة اللقطات.
* **مبدّل مصادر الأخبار**: بدّل بسهولة بين **All** و**Minecraft** و**XMCL Blog** من رأس صفحة الأخبار.
* **ملاحظات تحديث Minecraft: Java Edition**: دمج تلقائي لملاحظات إصدار Java Edition الرسمية من Mojang إلى جانب أخبار Minecraft.

![موجز مدونة XMCL ومبدّل مصادر الأخبار داخل المشغّل](https://github.com/user-attachments/assets/a177e86e-36e2-42de-800b-35c4461e23b8)

---

## ✨ 6. معالج الإعداد الموجّه بالهدف، ووضع العرض التجريبي، وتجديد Big Picture

* **معالج إعداد من 5 خطوات موجّه بالهدف ([PR #1906](https://github.com/Voxelum/x-minecraft-launcher/pull/1906))**: تجربة تشغيل أولى معاد تصميمها تجمع بين اختيار اللغة والمظهر، والترحيل التلقائي من المشغّلات الأخرى (`Prism`، `CurseForge`، `Modrinth`، `PCL2`، `HMCL`، `Vanilla`)، وتحديد أسلوب اللعب، و**معاينة تفاعلية للتخطيط** (الكلاسيكي مقابل أسلوب Modrinth مقابل الخفيف).
* **وضع العرض التجريبي لحسابات Microsoft ([PR #1903](https://github.com/Voxelum/x-minecraft-launcher/pull/1903))**: يمكن لحسابات Microsoft التي لا تملك ترخيص Minecraft الآن تسجيل الدخول بنظافة وتشغيل اللعبة في **وضع العرض التجريبي الرسمي (Demo Mode)** (`--demo`) بدلًا من مواجهة خطأ تسجيل دخول.
* **تجديد Big Picture Mode وتعريب 29 لغة ([PR #1914](https://github.com/Voxelum/x-minecraft-launcher/pull/1914))**: إعادة كتابة مشغّل يد التحكم بـ `requestAnimationFrame` مع تصفية أيادي التحكم الحقيقية، وإصلاح النقرات المكررة لزر A، وتحسين التخطيط المتجاوب عبر شاشات 800×400 و1200×720، وتعريب كامل لجميع اللغات الـ 29.

![معاينة التخطيط في معالج الإعداد الموجّه بالهدف](https://gist.githubusercontent.com/xmcladmin/48b78f005e330b8dcaf1eb71cfe55182/raw/step4-layout-modrinth.png)

![عرض المكتبة المحسّن في وضع Big Picture Mode](https://gist.githubusercontent.com/xmcladmin/1343e3af81a728901727c866770c5ee5/raw/926130a716d5fa6a4da2b25ce5e519004210b4b0/library-1200x720.png)

---

## 🛠️ 7. تشخيص الأعطال بالذكاء الاصطناعي، والبحث الثنائي عن المودات، وصقل v0.77.1

* **تشخيص حتمي لأعطال العميل والخادم + البحث الثنائي الجماعي عن المودات ([PR #1918](https://github.com/Voxelum/x-minecraft-launcher/pull/1918)، [PR #1916](https://github.com/Voxelum/x-minecraft-launcher/pull/1916)، [PR #1915](https://github.com/Voxelum/x-minecraft-launcher/pull/1915))**: يستطيع وكيل الذكاء الاصطناعي في XMCL الآن تصنيف أعطال العميل والخادم (تعارضات البطاقة الرسومية/الشيدرز، وتعارضات mixin، وعدم تطابق Java، ونفاد الذاكرة OOM، وتلف الإعدادات/العوالم)، والبحث المتدفق في السجلات الضخمة (`>8 MiB` و`.log.gz`)، وفحص ملفات JAR، وأخذ نسخ احتياطية للعوالم، وتشغيل بحث ثنائي آلي لعزل المودات المسببة للأعطال بسرعة.
* **إجراءات تخطيط Modrinth وإصلاح اقتطاع Notch (v0.77.1، [PR #1929](https://github.com/Voxelum/x-minecraft-launcher/pull/1929))**: استعادة أزرار الإجراءات السياقية الأساسية (**Export Modpack**، **Launch/Stop Server**، **Save Modrinth Project**) في عرض أسلوب Modrinth وإزالة اقتطاع الظلال/الشارات على نسخ الشريط الجانبي بنمط Notch.
* **تمرير افتراضي سلس (#1919)**: إزالة قفزات التمرير في قوائم المودات والسوق الافتراضية الطويلة.
* **موثوقية إشارات اللعب الجماعي (v0.77.1، #1926)**: تجاهل إجابات WebRTC البعيدة اليتيمة أو خارج الحالة لمنع أخطاء الاتصال.
* **مسح ملف تعريف Java (#1913)** و**تنقية بيانات القياس (#1917، #1904)**: إتاحة مسح أمر `prependCommand` وخيارات JVM لملف تعريف Java بنظافة، وإضافة تنقية صارمة للتصدير في بيانات القياس التشخيصية.

![استعادة الإجراءات السياقية في تخطيط Modrinth بالإصدار v0.77.1](https://gist.githubusercontent.com/xmcladmin/70ff698b66d9c7685bf8b2641b278c2a/raw/725c5700d5ea3b5471bd0fc9f258adfd49db8def/01-modrinth-modpack-export.png)

---

شكرًا لجميع المساهمين والمترجمين واللاعبين الذين يساهمون في تشكيل XMCL! حدّث إلى **XMCL v0.77.1** اليوم واستمتع بجميع القدرات الجديدة.

</PostDetail>
