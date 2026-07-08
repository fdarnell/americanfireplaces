import Link from "next/link";
import { FlameMark } from "@/components/icons";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className="flex min-h-11 items-center gap-3"
    >
      <FlameMark className="size-9 flex-none" />
      <span className="font-display text-[1.22rem] leading-[1.1] tracking-[0.02em]">
        {site.name}
        <small className="mt-0.5 block font-body text-[0.58rem] font-medium uppercase tracking-[0.42em] text-ember">
          Sevierville · Est. {site.founded}
        </small>
      </span>
    </Link>
  );
}
