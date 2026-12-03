import type { Lesson } from "@/lib/lesson";

export const lesson: Lesson = {
  slug: "01-first-scene",
  title: "First Scene",
  goal: "أقل حاجة لازم تتعمل عشان تظهر حاجة 3D على الشاشة.",
  tags: ["three", "basics"],
  steps: [
    { title: "Scene: الحاوية اللي بنحط فيها كل حاجة", code: "new THREE.Scene()" },
    {
      title: "Camera: (fov, aspect, near, far) وابعدها لورا",
      code: "new THREE.PerspectiveCamera(75, w / h, 0.1, 100)",
    },
    {
      title: "Mesh = Geometry + Material، وبعدين scene.add",
      code: "new THREE.Mesh(geometry, material)",
    },
    {
      title: "Renderer: حط الحجم والـ pixelRatio وضيف الـ canvas للصفحة",
      code: "container.appendChild(renderer.domElement)",
    },
    {
      title: "Loop: حدّث الـ Timer وحرّك وعمل render كل frame",
      code: "renderer.setAnimationLoop(tick)",
    },
    {
      title: "Resize: حدّث camera.aspect ومعاه updateProjectionMatrix و setSize",
      code: "camera.updateProjectionMatrix()",
    },
    {
      title: "Cleanup: وقّف الـ loop واعمل dispose لكل حاجة وشيل الـ canvas",
      code: "renderer.dispose()",
    },
  ],
};
