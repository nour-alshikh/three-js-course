# Three.js Course

مشروع تعليمي: كل صفحة فيه درس أو تجربة بـ Three.js و GSAP. الصفحة الرئيسية بتعرض لينكات لكل الدروس.

## التشغيل

```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
```

## درس جديد

```bash
cd frontend
npm run new-lesson -- gsap-basics "GSAP Basics"
```
الأمر ده بيعمل الفولدر `src/app/lessons/02-gsap-basics/` وبيضيفه للصفحة الرئيسية.

## شكل كل درس

| الملف | فيه إيه |
|---|---|
| `lesson.ts` | العنوان والهدف والخطوات (بتظهر في اللوحة الجانبية) |
| `scene.tsx` | الكود. الكومنتات مرقمة `// 1.` `// 2.` بنفس ترتيب الخطوات |
| `NOTES.md` | الهدف، الخطوات، الكود المهم، ليه، غلطاتك، أسئلة مراجعة |
| `page.tsx` | ثابت، مش محتاج تلمسه |

## طريقة المذاكرة

1. اكتب الكود في `scene.tsx`، وكل خطوة عليها كومنت مرقم.
2. اكتب الخطوات في `lesson.ts`، كل خطوة سطر واحد.
3. املأ `NOTES.md`، أو قول لـ Claude "لخص الدرس".
4. انقل سطر الخطوات لملف [CHEATSHEET.md](./CHEATSHEET.md).
5. اعمل commit باسم الدرس.
6. للمراجعة: جاوب على أسئلة الـ `NOTES.md` من غير ما تبص، وبعدين افتح الصفحة واتأكد.

## الهيكل

```
frontend/
  scripts/new-lesson.mjs
  src/
    lessons.ts                ← قائمة الدروس بالترتيب
    lib/lesson.ts             ← الـ type بتاع الدرس
    components/lesson-shell.tsx ← الإطار المشترك (المشهد واللوحة الجانبية للخطوات)
    app/
      page.tsx                ← الرئيسية
      lessons/
        _template/            ← قالب الدرس الجديد (مش بيظهر كصفحة)
        01-first-scene/
```

> `backend/` (Laravel) و `docs/` جايين من الـ template الأصلي، والفرونت مش بيستخدمهم دلوقتي.
