"use client";

import { useEffect, useRef } from "react";

export default function CursorLayer() {
  const glowRef = useRef<HTMLDivElement>(null);
  const hLineRef = useRef<HTMLDivElement>(null);
  const vLineRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduceMotion) return;

    document.body.classList.add("custom-cursor-active");

    let frame = 0;

    function onMove(e: MouseEvent) {
      const x = e.clientX;
      const y = e.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (hLineRef.current) hLineRef.current.style.transform = `translateY(${y}px)`;
        if (vLineRef.current) vLineRef.current.style.transform = `translateX(${x}px)`;
        if (dotRef.current) dotRef.current.style.transform = `translate(${x}px, ${y}px)`;
        if (labelRef.current) {
          labelRef.current.style.transform = `translate(${x + 14}px, ${y + 16}px)`;
          labelRef.current.textContent = `X ${Math.round(x)} · Y ${Math.round(y)}`;
        }
        if (glowRef.current) {
          glowRef.current.style.setProperty("--gx", `${x}px`);
          glowRef.current.style.setProperty("--gy", `${y}px`);
        }
      });
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (frame) cancelAnimationFrame(frame);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  return (
    <div className="custom-cursor-layer pointer-events-none fixed inset-0 z-[999]" aria-hidden="true">
      <div ref={glowRef} className="cursor-glow" />
      <div ref={hLineRef} className="cursor-line-h" />
      <div ref={vLineRef} className="cursor-line-v" />
      <div ref={dotRef} className="cursor-dot" />
      <div ref={labelRef} className="cursor-label" />
    </div>
  );
}
