"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Scene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene
    const scene = new THREE.Scene();

    // 2. Camera: (fov in degrees, aspect ratio, near, far)
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 100);
    camera.position.z = 3;

    // 3. Mesh = Geometry (shape) + Material (look)
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshNormalMaterial();
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    // 4. Renderer: draws the scene into a <canvas>
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // above 2 costs a lot for almost no visible gain
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // 5. Loop: runs once per frame
    const timer = new THREE.Timer();
    renderer.setAnimationLoop((timestamp) => {
      timer.update(timestamp);
      const elapsed = timer.getElapsed(); // seconds since start, same speed at 60Hz or 144Hz

      cube.rotation.x = elapsed * 0.5;
      cube.rotation.y = elapsed;

      renderer.render(scene, camera);
    });

    // 6. Resize: keep the image from stretching
    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // 7. Cleanup: runs when you leave the page; GPU memory is not garbage-collected
    return () => {
      resizeObserver.disconnect();
      renderer.setAnimationLoop(null);
      timer.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="h-full w-full" />;
}
