"use client";

import { useState } from "react";
import { faqs } from "@/data/faqs";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-hairline bg-panel/40">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-signal">FAQ</span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Questions fréquentes
          </h2>
        </div>

        <div className="mt-12 divide-y divide-hairline border-y border-hairline">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base font-medium text-paper"
                >
                  {item.q}
                  <span
                    className={`shrink-0 text-lg text-signal transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-6 pr-8 text-sm leading-relaxed text-muted">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
