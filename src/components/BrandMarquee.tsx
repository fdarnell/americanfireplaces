import { site } from "@/lib/site";

function BrandRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex items-center gap-18" aria-hidden={hidden || undefined}>
      {site.brands.map((brand) => (
        <span
          key={brand}
          className="flex items-center gap-18 font-display text-[1.18rem] italic whitespace-nowrap text-ink3 after:text-[0.6rem] after:not-italic after:text-ember-deep after:content-['✦']"
        >
          {brand}
        </span>
      ))}
    </div>
  );
}

export function BrandMarquee() {
  return (
    <section
      aria-label="Brands we carry"
      className="relative overflow-hidden border-y border-hairline bg-bg1 py-6
        before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-32 before:bg-gradient-to-r before:from-bg1 before:to-transparent before:content-['']
        after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-32 after:bg-gradient-to-l after:from-bg1 after:to-transparent after:content-['']
        motion-reduce:before:hidden motion-reduce:after:hidden"
    >
      <div className="flex w-max animate-marquee gap-18 motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
        <BrandRow />
        <div className="motion-reduce:hidden">
          <BrandRow hidden />
        </div>
      </div>
    </section>
  );
}
