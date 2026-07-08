import type { Metadata } from "next";
import { BrandMarquee } from "@/components/BrandMarquee";
import { ButtonLink } from "@/components/ButtonLink";
import { CollectionGrid } from "@/components/CollectionGrid";
import { CtaBand } from "@/components/CtaBand";
import { HearthArt } from "@/components/HearthArt";
import { Hero } from "@/components/Hero";
import { ProcessSteps } from "@/components/ProcessSteps";
import { QuoteBand } from "@/components/QuoteBand";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { StatCounter } from "@/components/StatCounter";
import { ArrowRight } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero eyebrow={`The Hearth of the Smokies · Since ${site.founded}`}>
        <h1 className="heading-display mx-auto mt-7 mb-8 max-w-[15ch] font-display text-5xl leading-[1.08] font-medium text-balance sm:text-7xl lg:text-[6.2rem]">
          Gather around <em>something extraordinary</em>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-balance text-ink2">
          Premium fireplaces, stoves, and outdoor living — designed, crafted, and
          installed by the family that has warmed East Tennessee and Western North
          Carolina for more than three decades.
        </p>
        <div className="mt-11 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/collection">
            Explore the Collection <ArrowRight />
          </ButtonLink>
          <ButtonLink href="/visit" variant="ghost">
            Visit the Showroom
          </ButtonLink>
        </div>
      </Hero>

      <BrandMarquee />

      {/* Story */}
      <section className="bg-gradient-to-b from-bg0 to-bg1 py-36">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-10 md:grid-cols-[1.05fr_0.95fr] lg:gap-24">
          <div>
            <SectionHeading eyebrow="Our Story">
              Thirty-five years of <em>firelight</em> in the foothills
            </SectionHeading>
            <Reveal as="p" delay={2} className="drop-cap mb-5 max-w-xl text-ink2">
              American Fireplaces was founded in {site.founded} by {site.founder}{" "}
              with a simple belief: the fireplace is the one feature of a home that
              people gather around, remember, and pass down. From a showroom on
              West Main Street in Sevierville, we&rsquo;ve spent three decades
              helping families across the Smokies design hearths worthy of that
              role.
            </Reveal>
            <Reveal as="p" delay={3} className="max-w-xl text-ink2">
              From premium gas and wood-burning fireplaces to stoves, inserts,
              custom mantels, ProVia stone, and full outdoor kitchens — every
              project is guided by expert design and installed by our own
              craftsmen. Not subcontracted. Not rushed. Done right.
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

      {/* Collection */}
      <section className="bg-bg1 py-36">
        <div className="mx-auto max-w-6xl px-5 sm:px-10">
          <div className="mb-13 flex flex-wrap items-end justify-between gap-8">
            <SectionHeading eyebrow="The Collection">
              Everything the <em>hearth</em> touches
            </SectionHeading>
            <Reveal as="p" delay={2} className="max-w-sm text-lg text-ink2">
              Six ways we bring warmth to mountain homes — each designed in our
              showroom and installed by our own team.
            </Reveal>
          </div>
          <CollectionGrid />
        </div>
      </section>

      {/* Process */}
      <section className="py-36">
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
