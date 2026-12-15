---
date: 2023-12-18
title: "تحسين XMCL: استخدام Azure Application Insights وAzure Storage لإدارة خرائط المصدر بأمان"
description: حسّن XMCL باستخدام Azure Application Insights وAzure Storage. تعلّم أفضل ممارسات خرائط المصدر (Sourcemap)، وعزّز مراقبة الأداء، واحمِ مخرجات الإنتاج.
category: Engineering
author: CI010
authorRole: Core Creator & Lead Architect
---

<PostDetail>

استخدام Azure Application Insights في Electron مع تهيئة خرائط المصدر (Sourcemap) في Azure Storage Blob.

## خرائط المصدر وتصحيح الأخطاء (Sourcemap & Debugging)

في XMCL، كنا سابقًا نُضمّن ملفات خرائط المصدر (sourcemap) داخل شيفرة الإنتاج. ومع حزمة `source-map-support`، يصبح تتبع مكدس الأخطاء (Error stack) مفيدًا للغاية في تحديد المشكلات.

<!-- image of the error stack -->

يمكننا معرفة السطر الدقيق في الشيفرة المصدرية الذي تسبب في المشكلة مباشرة.

ومع ذلك، فإن شحن خرائط المصدر في بيئة الإنتاج يجعل الحزمة النهائية أكبر بكثير. عمليًا، فإنه **يُضاعف** حجم حزمة `asar` النهائية. وفي الوقت نفسه، نحتاج إلى تحميل خريطة المصدر في الذاكرة، مما يؤدي إلى استهلاك كبير للذاكرة أثناء الاستخدام الفعلي. وهذا أمر سيئ. :/

لذلك، بدأنا بالبحث عن نهج يتيح لنا الحصول على تتبع أخطاء كامل وواضح، مع إزالة ملفات خرائط المصدر من بناء الإنتاج في الوقت ذاته.

## Azure Application Insight

يستخدم المشغّل [Azure Application Insight](https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview) للقياس عن بُعد (telemetry). ووفقًا لـ [الوثائق الرسمية](https://learn.microsoft.com/en-us/azure/azure-monitor/app/javascript-sdk-configuration#source-map)، فإنه يدعم فك تصغير (unminify) مكدس الأخطاء في بيانات القياس. بدا ذلك رائعًا، لكننا سرعان ما واجهنا مشكلة.

## المشكلة

في الوثائق الرسمية، رأينا المثال الذي يعيد ربط **مكدس أخطاء JavaScript في المتصفح** المصغّر بالشيفرة المصدرية الأصلية. يبدو مكدس أخطاء المتصفح بهذا الشكل:

```
at x (https://xyz.com/path/js/a.js:123:456)
```

إنه يبدأ بالنطاق، ويمكن لـ Azure تجاهل البروتوكول والنطاق واستخدام المسار `/path/js/a.js` مباشرة للبحث عن ملف `.map` المقابل في Azure Storage Blob ضمن `<config-container>/path/js/a.js.map`.

أما في المشغّل، فإن مكدس الأخطاء لدينا يكون دائمًا المسار الكامل لملف JavaScript على القرص. وهذا يعني أن مسار مكدس الأخطاء يعتمد على المكان الذي وضع فيه المستخدم البرنامج. مثال:

```
at x (C:\Users\username\x-minecraft-launcher\resources\app.asar\index.js:123:456)
```

من المستحيل أن يتعامل Azure مع هذا الربط تلقائيًا.

## الإلهام

بعد أن فهمنا طبيعة منطق إعادة الربط في Azure، فكرنا أنه ينبغي علينا ابتكار طريقة لتعديل مكدس الاستدعاءات (callstack) ليتوافق مع منطق Azure.

وقد أعطتني حزمة `source-map-support` الشرارة الأولى للفكرة.

تقوم `source-map-support` بشيء مشابه، باستثناء أنها تعيد ربط مكدس الاستدعاءات بالمصدر مباشرة. ومن خلال قراءة شيفرتها المصدرية، وجدنا أنه يمكننا استخدام [واجهة V8 Stack Trace API](https://github.com/v8/v8/wiki/Stack-Trace-API) لتعديل المكدس بالشكل الذي نريده.

كل ما نحتاج إلى فعله هو اعتراض عملية توليد تتبع المكدس في V8، واستبدال المسار المطلق للملف بمسار نسبي يشير إلى خريطة المصدر الخاصة بنا في Azure Storage Blob.

## الحل

يستخدم المشغّل GitHub Actions لبناء المخرجات، ونستخدم رقم تشغيل GitHub كرقم بناء للمشغّل. قررنا تخزين خرائط المصدر لكل بناء في Azure Storage Blob، وربط مكدس الأخطاء برقم البناء.

وهذا يعني أننا نخزّن خريطة المصدر بهذا الشكل:

```
<storage-url>/<build_number>/<file>.map
```

وينبغي أن يبدو مكدس الأخطاء لدينا هكذا:

```
at x (/<build_number>/index.js:123:456)
```

لذلك قمنا أولًا بنسخ شيفرة الاعتراض من `source-map-support`:

```ts
Error.prepareStackTrace = (error, stack) => {
  const name = error.name || 'Error'
  const message = error.message || ''
  const errorString = name + ': ' + message

  const processedStack = []
  for (let i = stack.length - 1; i >= 0; i--) {
    processedStack.push('\n    at ' + wrapCallSite(stack[i]))
  }
  return errorString + processedStack.reverse().join('')
}

```

في التنفيذ الأصلي، تعد الدالة `wrapCallSite` دالة معقدة لتحويل مكدس الاستدعاءات إلى المصدر.

أما نحن فنحتاج فقط إلى دالة بسيطة:


```ts
const buildNumber = process.env.BUILD_NUMBER
const prefix = `/${buildNumber}`

const wrapCallSite = (frame: any) => {
  if (frame.isNative()) return frame
  frame = cloneCallSite(frame)
  const original = frame.getScriptNameOrSourceURL
  frame.getScriptNameOrSourceURL = function () {
    // substract the path
    let name = original.call(this)
    if (name) {
      name = name.replace(__dirname, prefix)
      name = name.replace(/\\/g, '/')
    }
    return name
  }
  return frame
}
```

والدالة `cloneCallSite` مأخوذة من التنفيذ الأصلي.

</PostDetail>
