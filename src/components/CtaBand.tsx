import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/ButtonLink";
import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden py-40 text-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(50% 42% at 50% 112%, rgba(232,80,31,0.4), rgba(217,108,44,0.14) 45%, transparent 75%),
            radial-gradient(30% 24% at 50% 108%, rgba(246,190,110,0.35), transparent 70%),
            linear-gradient(180deg, #151110, #181008)`,
        }}
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <Reveal as="p" className="eyebrow eyebrow-center">
          Begin Here
        </Reveal>
        <Reveal
          as="h2"
          delay={1}
          className="heading-display mx-auto mt-4 max-w-[18ch] font-display text-4xl leading-[1.08] font-medium text-balance sm:text-5xl lg:text-[4.2rem]"
        >
          Your home is waiting for its <em>warmest room</em>
        </Reveal>
        <Reveal as="p" delay={2} className="mx-auto mt-5 max-w-xl text-lg text-ink2">
          Stop by the showroom or give us a call — no pressure, just three decades
          of honest hearth advice.
        </Reveal>
        <Reveal delay={3} className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href={site.phoneHref}>Call {site.phone}</ButtonLink>
          <ButtonLink href="/visit" variant="ghost">
            Plan Your Visit
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
