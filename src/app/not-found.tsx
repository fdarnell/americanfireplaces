import { ButtonLink } from "@/components/ButtonLink";
import { Hero } from "@/components/Hero";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <Hero eyebrow="Page Not Found">
      <h1 className="heading-display mx-auto mt-7 mb-8 max-w-[16ch] font-display text-4xl leading-[1.08] font-medium text-balance sm:text-6xl">
        This room has <em>gone cold</em>
      </h1>
      <p className="mx-auto max-w-xl text-lg text-balance text-ink2">
        The page you&rsquo;re looking for doesn&rsquo;t exist — but the fire is
        still burning back home.
      </p>
      <div className="mt-11 flex justify-center">
        <ButtonLink href="/">
          Back to the hearth <ArrowRight />
        </ButtonLink>
      </div>
    </Hero>
  );
}
