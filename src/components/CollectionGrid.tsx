import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { Reveal } from "@/components/Reveal";
import {
  ArrowRight,
  Fireplace,
  Grill,
  Insert,
  Mantel,
  Stone,
  Stove,
} from "@/components/icons";

export type CollectionItem = {
  id: string;
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const collection: CollectionItem[] = [
  {
    id: "fireplaces",
    title: "Fireplaces",
    description:
      "Gas, wood-burning, and electric fireplaces from the finest names in hearth — sized and styled for everything from cabins to grand living rooms.",
    icon: Fireplace,
  },
  {
    id: "stoves",
    title: "Stoves",
    description:
      "Free-standing wood and gas stoves that heat like workhorses and sit in the room like furniture — efficient, certified, and beautiful.",
    icon: Stove,
  },
  {
    id: "inserts",
    title: "Inserts",
    description:
      "Transform a drafty old masonry fireplace into a sealed, high-efficiency heater — without losing an ounce of its character.",
    icon: Insert,
  },
  {
    id: "mantels",
    title: "Mantels & Surrounds",
    description:
      "Hand-finished mantels and custom surrounds that frame the fire the way it deserves — rustic timber to refined millwork.",
    icon: Mantel,
  },
  {
    id: "stone",
    title: "ProVia Stone",
    description:
      "Manufactured stone veneer with the depth and texture of the real Smokies — for fireplaces, facades, and accent walls.",
    icon: Stone,
  },
  {
    id: "outdoor",
    title: "Outdoor Kitchens & Grills",
    description:
      "Fire Magic grills, fire pits, and complete outdoor rooms from The Outdoor GreatRoom Co. — built for mountain evenings.",
    icon: Grill,
  },
];

export function CollectionCard({
  item,
  delay = 0,
}: {
  item: CollectionItem;
  delay?: 0 | 1 | 2;
}) {
  const Icon = item.icon;
  return (
    <Reveal
      as="article"
      delay={delay}
      className="group relative overflow-hidden rounded-2xl border border-hairline bg-gradient-to-br from-surface to-[#171310] p-8 pb-7 transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-ember/35 hover:shadow-[0_26px_60px_-28px_rgba(232,113,38,0.35)]"
    >
      <span id={item.id} className="absolute -top-24" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-450 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(120% 90% at 85% -10%, rgba(240,163,75,0.14), transparent 55%)",
        }}
      />
      <div className="mb-6 grid size-12 place-items-center rounded-xl border border-ember/25 bg-gradient-to-br from-ember/15 to-flame/10">
        <Icon className="size-6 text-ember" />
      </div>
      <h3 className="mb-3 font-display text-[1.45rem] font-medium">{item.title}</h3>
      <p className="mb-6 text-[0.97rem] text-ink2">{item.description}</p>
      <Link
        href="/visit"
        className="inline-flex min-h-11 items-center gap-2 text-[0.8rem] font-medium uppercase tracking-[0.18em] text-ember [&_svg]:size-4 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-1"
      >
        See it in the showroom <ArrowRight />
      </Link>
    </Reveal>
  );
}

export function CollectionGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {collection.map((item, i) => (
        <CollectionCard key={item.id} item={item} delay={(i % 3) as 0 | 1 | 2} />
      ))}
    </div>
  );
}
