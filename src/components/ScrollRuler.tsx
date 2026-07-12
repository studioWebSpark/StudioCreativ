"use client";

import { useEffect, useRef } from "react";

export default function ScrollRuler() {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop;
      const scrollHeight = doc.scrollHeight - doc.clientHeight;
      const progress = scrollHeight > 0 ? Math.min(scrollTop / scrollHeight, 1) : 0;
      if (dotRef.current) {
        dotRef.current.style.top = `${progress * 100}%`;
      }
      if (labelRef.current) {
        labelRef.current.textContent = `${Math.round(progress * 100)}%`;
      }
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:flex lg:flex-col lg:items-center"
    >
      <span className="font-mono text-[9px] uppercase tracking-widest text-muted">Plan</span>
      <div className="relative mt-2 h-52 w-px bg-hairline">
        {Array.from({ length: 6 }).map((_, i) => (
          <span
            key={i}
            className="absolute -left-1 h-px w-2 bg-hairline"
            style={{ top: `${(i / 5) * 100}%` }}
          />
        ))}
        <div
          ref={dotRef}
          className="absolute -left-[3px] h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-signal"
          style={{ boxShadow: "0 0 8px var(--color-signal)" }}
        />
      </div>
      <div ref={labelRef} className="mt-2 font-mono text-[10px] text-blueprint-soft">
        0%
      </div>
    </div>
  );
}
