import type { ReactNode } from "react";
import { EmberField } from "@/components/EmberField";

type Props = {
  eyebrow: string;
  compact?: boolean;
  children: ReactNode; // h1 + lede + ctas
};

/** Firelit hero: layered ember glow, particle canvas, and film grain. */
export function Hero({ eyebrow, compact = false, children }: Props) {
  return (
    <section
      className={`relative isolate flex flex-col justify-center overflow-hidden ${
        compact ? "min-h-[62dvh] pt-32 pb-20" : "min-h-dvh"
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={{
          background: `
            radial-gradient(58% 46% at 50% 108%, rgba(232,80,31,0.34) 0%, rgba(217,108,44,0.16) 38%, transparent 72%),
            radial-gradient(34% 28% at 50% 104%, rgba(246,190,110,0.30) 0%, transparent 70%),
            radial-gradient(90% 65% at 50% -18%, rgba(38,28,22,0.9) 0%, transparent 70%),
            linear-gradient(180deg, #0E0B09 0%, #131009 55%, #1A120C 100%)`,
        }}
      >
        <div
          className="absolute inset-0 animate-breathe"
          style={{
            background:
              "radial-gradient(50% 38% at 50% 106%, rgba(240,163,75,0.22), transparent 70%)",
          }}
        />
      </div>
      <EmberField />
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0 z-0 opacity-50 mix-blend-overlay"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-24 pb-16 text-center sm:px-10">
        <p className="eyebrow eyebrow-center">{eyebrow}</p>
        {children}
      </div>

      {!compact && (
        <div
          aria-hidden="true"
          className="absolute bottom-9 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[0.68rem] uppercase tracking-[0.3em] text-ink3"
        >
          Scroll
          <span className="relative block h-14 w-px overflow-hidden bg-gradient-to-b from-ember to-transparent">
            <span className="absolute inset-x-0 -top-2/5 h-2/5 animate-drip bg-gradient-to-b from-transparent to-ink" />
          </span>
        </div>
      )}
    </section>
  );
}
