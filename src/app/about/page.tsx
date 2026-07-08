import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { HearthArt } from "@/components/HearthArt";
import { Hero } from "@/components/Hero";
import { ProcessSteps } from "@/components/ProcessSteps";
import { QuoteBand } from "@/components/QuoteBand";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { StatCounter } from "@/components/StatCounter";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story — Family-Owned Since 1990",
  description: `American Fireplaces was founded in ${site.founded} by ${site.founder} in Sevierville, TN. Three decades of expert fireplace design and installation across East Tennessee and Western North Carolina.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Hero eyebrow={`Family-Owned · Est. ${site.founded}`} compact>
        <h1 className="heading-display mx-auto mt-7 mb-8 max-w-[16ch] font-display text-4xl leading-[1.08] font-medium text-balance sm:text-6xl">
          Thirty-five years of <em>firelight</em> in the foothills
        </h1>
        <p className="mx-auto max-w-xl text-lg text-balance text-ink2">
          The story of a Sevierville showroom, a founder&rsquo;s simple belief, and
          three decades of warming the Smokies.
        </p>
      </Hero>

      <section className="bg-gradient-to-b from-bg0 to-bg1 py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-10 md:grid-cols-[1.05fr_0.95fr] lg:gap-24">
          <div>
            <SectionHeading eyebrow="Our Story">
              Built on a <em>simple belief</em>
            </SectionHeading>
            <Reveal as="p" delay={2} className="drop-cap mb-5 max-w-xl text-ink2">
              American Fireplaces was founded in {site.founded} by {site.founder}{" "}
              with a simple belief: the fireplace is the one feature of a home that
              people gather around, remember, and pass down. From a showroom on
              West Main Street in Sevierville, we&rsquo;ve spent three decades
              helping families across the Smokies design hearths worthy of that
              role.
            </Reveal>
            <Reveal as="p" delay={3} className="mb-5 max-w-xl text-ink2">
              From premium gas and wood-burning fireplaces to stoves, inserts,
              custom mantels, ProVia stone, and full outdoor kitchens — every
              project is guided by expert design and installed by our own
              craftsmen. Not subcontracted. Not rushed. Done right.
            </Reveal>
            <Reveal as="p" delay={3} className="max-w-xl text-ink2">
              Today we carry seven of the most respected names in hearth —{" "}
              {site.brands.slice(0, -1).join(", ")}, and {site.brands.at(-1)} — and
              stand behind every installation with service and parts for the life
              of your hearth.
            </Reveal>
            <Reveal
              delay={4}
              className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline"
            >
              <StatCounter value={35} suffix="+" label="Years of Craft" />
              <StatCounter value={7} suffix="+" label="Premier Brands" />
              <StatCounter value={2} label="States Served" />
            </Reveal>
          </div>
          <Reveal delay={2}>
            <HearthArt />
          </Reveal>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-10">
          <SectionHeading eyebrow="How It Works" center>
            From first visit to <em>first fire</em>
          </SectionHeading>
          <ProcessSteps />
        </div>
      </section>

      <QuoteBand />
      <CtaBand />
    </>
  );
}
