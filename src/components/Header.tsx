"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { Phone } from "@/components/icons";
import { nav, site } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-400 ${
        solid
          ? "border-hairline bg-bg0/70 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-10">
        <Logo />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex gap-9">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`group relative inline-flex min-h-11 items-center py-2 text-[0.9rem] tracking-[0.06em] transition-colors ${
                    pathname === item.href ? "text-ember" : "text-ink2 hover:text-ink"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-1.5 h-px origin-left bg-ember transition-transform duration-300 ${
                      pathname === item.href
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={site.phoneHref}
            className="hidden min-h-11 items-center gap-2 text-[0.92rem] text-ink2 transition-colors hover:text-ember lg:flex"
          >
            <Phone className="size-4 text-ember" />
            {site.phone}
          </a>
          <Link
            href="/visit"
            className="hidden min-h-11 items-center rounded-full bg-gradient-to-br from-[#F6BE6E] via-ember to-ember-deep px-6 py-2 text-[0.85rem] font-medium tracking-[0.04em] text-[#2A1503] shadow-[0_10px_34px_-10px_rgba(233,113,38,0.55)] transition-transform hover:-translate-y-0.5 active:scale-[0.97] md:inline-flex"
          >
            Visit Us
          </Link>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex size-11 cursor-pointer flex-col items-center justify-center gap-[5px] md:hidden"
          >
            <span
              className={`h-px w-6 bg-ink transition-transform duration-300 ${open ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-6 bg-ink transition-transform duration-300 ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-hairline transition-[grid-template-rows,border-color] duration-300 md:hidden ${
          open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr] border-t-0"
        }`}
      >
        <nav aria-label="Mobile" className="min-h-0 overflow-hidden">
          <ul className="flex flex-col px-5 py-2">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-hairline last:border-0">
                <Link
                  href={item.href}
                  className="flex min-h-12 items-center text-[1.05rem] text-ink2 transition-colors hover:text-ember"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="py-4">
              <a
                href={site.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 font-medium text-ember"
              >
                <Phone className="size-4" />
                {site.phone}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
