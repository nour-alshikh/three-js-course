# Cheatsheet

خطوات كل درس في مكان واحد. التفاصيل في `NOTES.md` بتاع كل درس.

## 01 · First Scene
1. Scene
2. Camera `(fov, aspect, near, far)` وبعدين `position.z`
3. Mesh = Geometry + Material، وبعدين `scene.add`
4. Renderer: `setSize` و `setPixelRatio(min(dpr, 2))`، وبعدين `appendChild(domElement)`
5. `setAnimationLoop`، وجواه `timer.update` ثم تحريك ثم `render`
6. Resize: `aspect`، وبعدين `updateProjectionMatrix()`، وبعدين `setSize`
7. Cleanup: loop(null)، وبعدين `dispose()` للكل، وبعدين `removeChild`
