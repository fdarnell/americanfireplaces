import type { Metadata } from "next";
import { BrandMarquee } from "@/components/BrandMarquee";
import { ButtonLink } from "@/components/ButtonLink";
import { CollectionGrid } from "@/components/CollectionGrid";
import { CtaBand } from "@/components/CtaBand";
import { Hero } from "@/components/Hero";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "The Collection — Fireplaces, Stoves, Inserts & Outdoor Living",
  description:
    "Explore premium gas, wood, and electric fireplaces, free-standing stoves, high-efficiency inserts, custom mantels, ProVia stone, and outdoor kitchens at American Fireplaces in Sevierville, TN.",
  alternates: { canonical: "/collection" },
};

export default function CollectionPage() {
  return (
    <>
      <Hero eyebrow="The Collection" compact>
        <h1 className="heading-display mx-auto mt-7 mb-8 max-w-[16ch] font-display text-4xl leading-[1.08] font-medium text-balance sm:text-6xl">
          Everything the <em>hearth</em> touches
        </h1>
        <p className="mx-auto max-w-xl text-lg text-balance text-ink2">
          Six ways we bring warmth to mountain homes — each designed in our
          showroom, matched to your architecture, and installed by our own team.
        </p>
      </Hero>

      <section className="bg-bg1 py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-10">
          <h2 className="sr-only">Product categories</h2>
          <CollectionGrid />
          <div className="mt-14 text-center">
            <ButtonLink href="/visit">
              See them burning in the showroom <ArrowRight />
            </ButtonLink>
          </div>
        </div>
      </section>

      <BrandMarquee />
      <CtaBand />
    </>
  );
}
