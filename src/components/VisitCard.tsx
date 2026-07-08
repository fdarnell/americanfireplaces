import { Reveal } from "@/components/Reveal";
import { Campfire, Clock, MapPin, Phone } from "@/components/icons";
import { site } from "@/lib/site";

function Row({
  icon,
  heading,
  children,
}: {
  icon: React.ReactNode;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 border-b border-hairline py-4.5 last:border-0">
      <span className="mt-1 flex-none text-ember [&_svg]:size-5">{icon}</span>
      <div className="flex-1">
        <h3 className="mb-1.5 font-body text-[0.75rem] font-medium uppercase tracking-[0.24em] text-ink3">
          {heading}
        </h3>
        {children}
      </div>
    </div>
  );
}

export function VisitCard() {
  return (
    <Reveal
      delay={2}
      className="rounded-2xl border border-hairline-strong bg-gradient-to-br from-surface2 to-[#161210] p-10 shadow-[0_40px_90px_-50px_rgba(0,0,0,0.9)]"
    >
      <Row icon={<MapPin />} heading="Address">
        <p className="text-[1.02rem]">
          {site.address.street}
          <span className="block text-[0.92rem] text-ink2">
            {site.address.city}, {site.address.state} {site.address.zip}
          </span>
        </p>
      </Row>
      <Row icon={<Clock />} heading="Hours">
        <table className="w-full border-collapse text-[0.98rem]">
          <tbody>
            {site.hours.map((row) => (
              <tr key={row.days}>
                <td className="py-0.5">{row.days}</td>
                <td
                  className={`py-0.5 text-right tabular-nums ${
                    row.time === "Closed" ? "italic text-ink3" : "text-ink2"
                  }`}
                >
                  {row.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Row>
      <Row icon={<Phone />} heading="Phone">
        <p>
          <a
            href={site.phoneHref}
            className="text-[1.02rem] transition-colors hover:text-ember"
          >
            {site.phone}
          </a>
        </p>
      </Row>
      <Row icon={<Campfire />} heading="Service Area">
        <p className="text-[1.02rem]">
          East Tennessee &amp; Western North Carolina
          <span className="block text-[0.92rem] text-ink2">
            Sevierville · Pigeon Forge · Gatlinburg · Knoxville &amp; beyond
          </span>
        </p>
      </Row>
    </Reveal>
  );
}
