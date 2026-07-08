"use client";

import { useEffect, useRef } from "react";

type Props = {
  value: number;
  suffix?: string;
  label: string;
};

/** Counts up from zero when scrolled into view. */
export function StatCounter({ value, suffix = "", label }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        let start: number | null = null;
        const step = (t: number) => {
          if (start === null) start = t;
          const k = Math.min(1, (t - start) / 1200);
          const eased = 1 - Math.pow(1 - k, 3);
          el.textContent = `${Math.round(value * eased)}${suffix}`;
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, suffix]);

  return (
    <div className="bg-bg0 px-5 py-6 text-center">
      <span
        ref={ref}
        className="block font-display text-4xl leading-[1.1] font-medium text-ember tabular-nums"
      >
        {value}
        {suffix}
      </span>
      <span className="text-[0.72rem] uppercase tracking-[0.22em] text-ink3">
        {label}
      </span>
    </div>
  );
}
