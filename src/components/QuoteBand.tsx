import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export function QuoteBand() {
  return (
    <section className="relative overflow-hidden border-y border-hairline bg-bg1 py-28 text-center">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 90% at 50% 130%, rgba(232,80,31,0.16), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-10">
        <Reveal as="blockquote" className="mx-auto max-w-3xl">
          <p className="font-display text-3xl leading-[1.35] font-normal text-balance italic before:text-gold before:content-['“'] after:text-gold after:content-['”'] sm:text-4xl">
            A fireplace isn&rsquo;t something we sell. It&rsquo;s the room everyone
            remembers.
          </p>
          <cite className="mt-7 block text-[0.78rem] not-italic uppercase tracking-[0.28em] text-ink3">
            <b className="font-medium text-ember">{site.founder}</b> — Founder,{" "}
            {site.name}
          </cite>
        </Reveal>
      </div>
    </section>
  );
}
