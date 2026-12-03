"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Scene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1.

    return () => {
      // cleanup
    };
  }, []);

  return <div ref={containerRef} className="h-full w-full" />;
}
