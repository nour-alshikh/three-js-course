# 01 · First Scene

## الهدف
أقل حاجة لازم تتعمل عشان تظهر حاجة 3D على الشاشة.

## الخطوات
1. **Scene**: الحاوية اللي بنحط فيها كل حاجة.
2. **Camera**: `PerspectiveCamera(fov, aspect, near, far)`، وابعدها لورا على `z`.
3. **Mesh** = `Geometry` + `Material`، وبعدين `scene.add(mesh)`.
4. **Renderer**: `setSize` و `setPixelRatio`، وبعدين `appendChild(renderer.domElement)`.
5. **Loop**: `setAnimationLoop`، وجواه `timer.update` ثم تحريك ثم `render`.
6. **Resize**: `camera.aspect`، وبعدها `updateProjectionMatrix()`، وبعدها `renderer.setSize`.
7. **Cleanup**: وقّف الـ loop، واعمل `dispose` للـ geometry والـ material والـ renderer، وشيل الـ canvas.

## الكود المهم
```ts
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 100);
const cube = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshNormalMaterial());
scene.add(cube);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setAnimationLoop(() => renderer.render(scene, camera));
```

## ليه؟ (لما تحتاج تفهم)
- **ليه `Timer` بدل `rotation += 0.01`؟** لأن الشاشات اللي بتشتغل 144Hz بترسم frames أكتر من اللي بتشتغل 60Hz، فلو زودت رقم ثابت كل frame الحركة هتبقى أسرع على الشاشة الأسرع. الوقت (`elapsed`) واحد على كل الشاشات.
- **ليه `pixelRatio` بحد أقصى 2؟** لأن من بعد 2 العين مش بتفرق تقريباً، والـ GPU بيرسم pixels أكتر بكتير على الفاضي.
- **ليه `dispose`؟** لأن الـ geometry والـ material محجوزين في ذاكرة الـ GPU، والـ garbage collector مش بيوصلهم. لو مشلتهمش، الذاكرة هتفضل تزيد كل ما تخش وتطلع من الصفحة.
- **`Clock` اتلغى (deprecated) من r183**، استخدم `THREE.Timer` مكانه.

## غلطات وقعت فيها
-

## أسئلة مراجعة (جاوب من غير ما تبص)
1. إيه الـ 4 parameters بتوع `PerspectiveCamera`؟
2. لو عملت resize ونسيت `updateProjectionMatrix()`، إيه اللي هيحصل؟
3. إيه الحاجات اللي لازم تتعمل لها `dispose`؟
