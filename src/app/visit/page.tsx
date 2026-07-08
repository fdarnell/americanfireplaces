import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { VisitCard } from "@/components/VisitCard";
import { ArrowRight } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit the Showroom — Sevierville, TN",
  description: `Visit American Fireplaces at ${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}. Live burning displays, expert advice, Mon–Fri 9–5 and Sat 9–1. Call ${site.phone}.`,
  alternates: { canonical: "/visit" },
};

export default function VisitPage() {
  return (
    <>
      <Hero eyebrow="The Showroom" compact>
        <h1 className="heading-display mx-auto mt-7 mb-8 max-w-[16ch] font-display text-4xl leading-[1.08] font-medium text-balance sm:text-6xl">
          Come stand in front of <em>the real thing</em>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-balance text-ink2">
          Photos don&rsquo;t do fire justice. Our West Main Street showroom
          features live burning displays so you can feel the heat, hear the
          crackle, and see the flame before you decide.
        </p>
      </Hero>

      <section className="bg-bg1 py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-10 md:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Plan Your Visit"
              lede="No appointment needed — walk in any time we're open, or call ahead and we'll have the right displays burning for you."
            >
              We&rsquo;ll keep a <em>fire lit</em> for you
            </SectionHeading>
            <Reveal delay={3} className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href={site.directionsUrl} external>
                Get Directions <ArrowRight />
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="ghost">
                Call {site.phone}
              </ButtonLink>
            </Reveal>
          </div>
          <VisitCard />
        </div>
      </section>
    </>
  );
}
