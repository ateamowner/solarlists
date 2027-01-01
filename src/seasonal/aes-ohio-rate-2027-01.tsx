import type { City } from "@/config/site";
import type { Faq } from "@/lib/editorial";

/**
 * "What grid power costs in Dayton right now" paragraph, drafted 2027-01-01 by
 * SEO & AEO Desk (seo-tracking/refresh/2027-01-01/02-solarlists-aes-ohio-rate-2027.md).
 * Informational only: no savings, payback, installer or price quote.
 * Shown only where the city's utility field is exactly "AES Ohio".
 * On /dayton-oh/solar-installation/ it renders inside the federal credit block,
 * right after the "Winter is a planning season" paragraph. On the other
 * Dayton-area AES Ohio solar service pages it renders as its own section.
 */

const src = {
  aesSupply: {
    label: "AES Ohio, Understanding energy supply",
    href: "https://www.aes-ohio.com/energy-supply",
  },
  oher: {
    label: "OHEnergyRatings, Ohio Electric Utility Default Rates Increase in 2027",
    href: "https://www.ohenergyratings.com/about-us/press/ohio-utility-rates-increase-january-2027",
  },
} as const;

function Link({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="underline underline-offset-2"
      rel="noopener noreferrer"
      target="_blank"
    >
      {label}
    </a>
  );
}

function Source(props: { label: string; href: string }) {
  return (
    <cite className="not-italic">
      Source: <Link {...props} />.
    </cite>
  );
}

export function isAesOhio(city: City): boolean {
  return city.utility === "AES Ohio";
}

export function GridCostBlock({ city }: { city: City }) {
  if (!isAesOhio(city)) return null;
  return (
    <div id="aes-ohio-grid-cost-2027">
      <h4 className="mt-6 font-heading text-base font-semibold">
        What grid power costs in {city.name} right now
      </h4>
      <p className="mt-2 text-base leading-7">
        AES Ohio&apos;s typical residential “Price to Compare” for the supply
        part of the bill is $0.109 per kWh for June 1, 2026 through May 31,
        2027. That is supply only; delivery charges, taxes and fees are
        separate. <Source {...src.aesSupply} />
      </p>
      <p className="mt-3 text-base leading-7">
        AES Ohio&apos;s default rate did not change on January 1, 2027 (10.86¢
        before and after, rounded), while several other Ohio utilities&apos;
        default rates went up that day. <Source {...src.oher} />
      </p>
      <p className="mt-3 text-base leading-7">
        AES Ohio says PJM capacity auction results were “significantly higher
        for the 2026/2027 delivery year,” which fed into the current supply
        price. <Source {...src.aesSupply} />
      </p>
      <p className="mt-3 text-base leading-7">
        How to use this: solar savings in {city.name} come from the kWh you
        don&apos;t buy at these rates, plus Ohio net-metering credits. A
        professional solar consultant can line up your last 12 months of AES
        Ohio bills against a system&apos;s estimated output. Watch for the next
        AES Ohio supply price, which takes effect June 1, 2027.
      </p>
    </div>
  );
}

export function Section({ city }: { city: City }) {
  if (!isAesOhio(city)) return null;
  return (
    <section id="grid-power-cost" className="mt-10">
      <GridCostBlock city={city} />
    </section>
  );
}

export function faqs(city: City, base: Faq[]): Faq[] {
  if (!isAesOhio(city)) return base;
  const added: Faq = {
    question: `How much does electricity cost in ${city.name} in 2027?`,
    answer:
      "AES Ohio's typical residential supply “Price to Compare” is $0.109 per kWh through May 31, 2027, not counting delivery charges, taxes and fees. It did not change on January 1, 2027. Sources: AES Ohio, Understanding energy supply; OHEnergyRatings.",
  };
  const i = base.findIndex(
    (faq) => faq.question.startsWith("What does ") && faq.question.includes(" cost in ")
  );
  if (i < 0) return [...base, added];
  return [...base.slice(0, i + 1), added, ...base.slice(i + 1)];
}
