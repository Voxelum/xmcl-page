---
date: 2026-08-14
title: "XMCL v0.66.2: مصادقة حسابات أكثر موثوقية، وترميز ملفات P2P، وترقيات منصة الويب"
description: "إصدار XMCL v0.66.2 متوفر الآن! اكتشف أبرز إصلاحات مصادقة مزوّدي الهوية، وتجديد رمز Microsoft الصامت، ونقل ملفات اللعب الجماعي P2P، وترقيات منصة الويب الرئيسية."
category: Release
author: BANSAFAn
authorRole: Technical Writer & Contributor
coAuthors:
  - name: CI010
    role: Core Creator & Lead Architect
    github: https://github.com/ci010
---

<PostDetail>

يسعدنا الإعلان عن إطلاق **[XMCL v0.66.2](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.2)**! يقدم هذا التحديث الصياني تحسينات استقرار أساسية في إدارة الحسابات، ومصادقة Microsoft، ومشاركة الملفات في اللعب الجماعي عبر P2P، واستيراد المودات بالسحب والإفلات، إلى جانب تحسينات معمارية كبيرة لبنيتنا التحتية على الويب ومنصة Together.

:::tip تحديث متاح
يتوفر **XMCL v0.66.2** لأنظمة Windows وmacOS وLinux. يمكنك التحديث مباشرة عبر محدّث المشغّل المدمج، أو التنزيل من [إصدارات GitHub](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.2)، أو التثبيت عبر [Flathub](https://flathub.org/en/apps/app.xmcl.voxelum).
:::

---

## 1. تعزيز إدارة الحسابات والمصادقة

بعد إعادة الهيكلة المعمارية لأنظمة الحسابات والهوية، يعمل الإصدار v0.66.2 على صقل الحالات الطرفية وتحسين استقرار تسجيل الدخول لجميع مزوّدي الهوية:

- **تحديث الهوية فور المصادقة**: يتم الآن تحديث هويات الحساب وحالات الجلسة فور إتمام المصادقة ([`4a798f4`](https://github.com/Voxelum/x-minecraft-launcher/commit/4a798f45b4e5c4b691f9d97467c3a72a427c1567)).
- **مصادقة المزوّد مباشرة من لوحة الحساب**: يمكن للمستخدمين الآن بدء عمليات مصادقة مزوّدي الهوية مباشرة من داخل لوحة الحساب في المشغّل دون تبديل السياق ([`4afbab8`](https://github.com/Voxelum/x-minecraft-launcher/commit/4afbab87ebbdef7d9fbaa13c3790fc9887ec2286)).
- **معالجة أوضح لأخطاء الملفات الشخصية المفقودة**: عند تسجيل الدخول بحساب Microsoft لم يشترِ أو ينشئ ملفًا شخصيًا لـ Minecraft Java Edition بعد، يعرض المشغّل الآن رسائل خطأ واضحة وموحّدة بدلًا من تتبعات واجهة البرمجة الخام ([`fd2c0d1`](https://github.com/Voxelum/x-minecraft-launcher/commit/fd2c0d1f846d1e5f75f438a4e54c5b7e12866ec2)).
- **تسجيل دخول متتبّع وتجديد صامت غير متطفل للرموز**: تحسين تتبع خطوات تسجيل الدخول عبر Microsoft OAuth، وتحويل تجديد الرموز الصامت في الخلفية إلى دورة حياة سلبية غير متطفلة ([`f616c6f`](https://github.com/Voxelum/x-minecraft-launcher/commit/f616c6f7dfe696a8d0fb0125081e597ee4dcfb1d)).

---

## 2. اللعب الجماعي P2P: ترميز سليم لأسماء الملفات

يتيح اللعب الجماعي المدمج عبر P2P في XMCL للأصدقاء الانضمام إلى عوالم LAN مباشرة عبر قنوات WebRTC DataChannels المشفرة. في الإصدار v0.66.2، أصلحنا مشكلة كانت تؤدي إلى فشل نقل حزم الموارد وبيانات مزامنة المودات والملفات المخصصة التي تحتوي أسماؤها على أحرف Unicode أو أحرف خاصة:

- **ترميز استجابات الملفات المشتركة**: أصبحت استجابات نقل الملفات عبر WebRTC DataChannels تقوم بترميز ترويسات أسماء الملفات بدقة ([`bf9bf56`](https://github.com/Voxelum/x-minecraft-launcher/commit/bf9bf56da4a6d63cca309370584e98b2f245adbe))، مما يضمن مزامنة سلسة للموارد بغض النظر عن لغة أو تسمية الملفات.

---

## 3. استيراد موثوق للملفات عبر السحب والإفلات

يُعد استيراد مودات `.jar` وحزم المودات (`.mrpack` وملفات `.zip` من CurseForge) وحزم الموارد وحفظ العوالم بالسحب والإفلات ميزة أساسية في XMCL.

- **حل مسارات الملفات عبر Electron Preload**: تم حل تباين في البحث عن المسارات في إصدارات Chromium/Electron الحديثة عبر تمرير مسارات الملفات المسقطة من خلال جسر التحميل المسبق الآمن (`preload`) ([`8c002ee`](https://github.com/Voxelum/x-minecraft-launcher/commit/8c002ee8cf35ca5738d777859a5d8a91cf2d014d))، لضمان التعرف الفوري على الملفات واستيرادها في النسخ.

---

## 4. تحسينات البنية التحتية للويب والمنصة

بالتوازي مع تحديث المشغّل، نشر المشرف الأساسي **CI010** تحسينات واسعة للموقع الرسمي ومنظومة الخدمات السحابية (`xmcl-page`):

| المجال | التحسين | الأثر |
| :--- | :--- | :--- |
| **توجيه OAuth** | استدعاءات تحفظ اللغة | يُعاد توجيه المستخدمين بسلاسة إلى لغتهم المختارة بعد إتمام مصادقة OAuth. |
| **لوحة الإدارة** | إعادة المصادقة وإدارة الحالة | إضافة إعادة مصادقة إدارية آمنة، وتجديد الجلسة، ومسارات عودة مخصصة للوحة التحكم. |
| **تحميل الجلسة** | تحميل حتمي للمظهر والباقات | إصلاح تباينات SSR/CSR عبر مكونات VitePress وباقات أسعار الخدمات. |
| **خدمات Together** | أمان أنواع الفوترة وصقل التدفق | تعزيز أمان الأنواع لتكاملات فوترة Together، وتبسيط إجراءات الشراء، وتحديث مسارات الاختبار. |

---

## 5. ملخّص سجل التغييرات

```
🐛 Launcher Bug Fixes (v0.66.2):
- account: refresh identities after authentication (4a798f45)
- account: authenticate providers from account panel (4afbab87)
- auth: normalize missing Minecraft profile errors (fd2c0d1f)
- auth: trace Microsoft login and keep silent refresh passive (f616c6f7)
- multiplayer: encode shared file response names (bf9bf56d)
- import: resolve dropped file paths via preload (8c002ee8)

🌐 Web Platform & Service Updates:
- auth: route OAuth callbacks to saved locale and support admin reauthentication
- session: deterministic theme hydration and Together plan hydration
- billing: type-safe billing integration and refined commercial checkout flow
```

---

## الحصول على التحديث

- **التحديث التلقائي**: إذا كنت تستخدم بالفعل XMCL v0.66.0 أو v0.66.1، سيقترح المشغّل عليك التحديث تلقائيًا.
- **التنزيل المباشر**: احصل على المثبّت لأنظمة Windows أو macOS أو Linux من **[إصدارات GitHub v0.66.2](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.66.2)**.
- **حزمة Flatpak لـ Linux**: يجري طرح الإصدارات المحدثة على **[Flathub](https://flathub.org/en/apps/app.xmcl.voxelum)**.

</PostDetail>
