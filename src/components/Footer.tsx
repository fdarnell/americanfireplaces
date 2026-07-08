import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

const columns = [
  {
    heading: "Explore",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "The Collection", href: "/collection" },
      { label: "How It Works", href: "/about#process" },
      { label: "Showroom", href: "/visit" },
    ],
  },
  {
    heading: "Collection",
    links: [
      { label: "Fireplaces", href: "/collection#fireplaces" },
      { label: "Stoves & Inserts", href: "/collection#stoves" },
      { label: "Mantels & Stone", href: "/collection#mantels" },
      { label: "Outdoor Living", href: "/collection#outdoor" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-[#0B0908] pt-18 pb-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[26ch] text-[0.95rem] text-ink2">
              Premium hearth and outdoor living for the Smoky Mountains —
              family-owned since {site.founded}.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h2 className="mb-4 text-[0.72rem] font-medium uppercase tracking-[0.28em] text-ink3">
                {col.heading}
              </h2>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-8 items-center text-[0.95rem] text-ink2 transition-colors hover:text-ember"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="mb-4 text-[0.72rem] font-medium uppercase tracking-[0.28em] text-ink3">
              Contact
            </h2>
            <ul className="space-y-2 text-[0.95rem] text-ink2">
              <li>
                <a
                  href={site.phoneHref}
                  className="inline-flex min-h-8 items-center transition-colors hover:text-ember"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </li>
              <li>Mon–Fri 9–5 · Sat 9–1</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-hairline pt-8 text-[0.83rem] text-ink3">
          <span>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span>
            Serving East Tennessee & Western North Carolina since {site.founded}.
          </span>
        </div>
      </div>
    </footer>
  );
}
