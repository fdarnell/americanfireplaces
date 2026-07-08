import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

type Props = {
  eyebrow: string;
  center?: boolean;
  children: ReactNode; // heading content, may include <em> accents
  lede?: ReactNode;
};

export function SectionHeading({ eyebrow, center = false, children, lede }: Props) {
  return (
    <div className={center ? "text-center" : ""}>
      <Reveal as="p" className={`eyebrow ${center ? "eyebrow-center" : ""}`}>
        {eyebrow}
      </Reveal>
      <Reveal
        as="h2"
        delay={1}
        className={`heading-display mt-4 mb-6 font-display text-4xl leading-[1.08] font-medium sm:text-5xl lg:text-[3.4rem] ${
          center ? "mx-auto max-w-[22ch] text-balance" : "text-balance"
        }`}
      >
        {children}
      </Reveal>
      {lede ? (
        <Reveal
          as="p"
          delay={2}
          className={`max-w-xl text-lg text-ink2 ${center ? "mx-auto" : ""}`}
        >
          {lede}
        </Reveal>
      ) : null}
    </div>
  );
}
