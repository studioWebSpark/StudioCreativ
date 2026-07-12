"use client";

import { useRef } from "react";

export default function TiltCard({
  children,
  className = "",
  max = 6,
  lift = 0,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  /** Extra translateZ (px) + dynamic shadow applied on hover, for a more pronounced 3D "lift". 0 = off (default card behavior). */
  lift?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = -py * max;
    const ry = px * max;
    el.style.transform = `perspective(800px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(${lift}px)`;
    if (lift) {
      const shadowX = (ry / max) * (lift * 0.6);
      const shadowY = (-rx / max) * (lift * 0.6) + lift * 0.3;
      el.style.filter = `drop-shadow(${shadowX.toFixed(1)}px ${shadowY.toFixed(1)}px ${lift * 0.5}px rgba(0,0,0,0.35))`;
    }
  }

  function onMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    if (lift) el.style.filter = "";
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}
