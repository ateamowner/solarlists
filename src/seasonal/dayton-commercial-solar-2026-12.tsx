import type { City } from "@/config/site";
import type { Faq } from "@/lib/editorial";

/**
 * Commercial solar education block for the /dayton-oh/ hub (12/9 visibility
 * audit: "commercial solar panel installation dayton oh" pos 57.4,
 * "commercial solar panels dayton oh" pos 55.8). Education only: SolarLists
 * does not list installers. Every fact keeps its source link (checked
 * 2026-12-09). No prices, no installer names.
 */

const src = {
  pucoNet: {
    label: "PUCO, Net metering",
    href: "https://puco.ohio.gov/utilities/electricity/resources/net-metering",
  },
  pucoSolar: {
    label: "PUCO, Solar power for residential consumers",
    href: "https://puco.ohio.gov/utilities/electricity/resources/solar-power-for-residential-consumers",
  },
  aesNet: {
    label: "AES Ohio, Net metering",
    href: "https://www.aes-ohio.com/net-metering",
  },
  aesInterconnect: {
    label: "AES Ohio, Interconnection",
    href: "https://www.aes-ohio.com/interconnection",
  },
  notice: {
    label: "IRS Notice 2025-42",
    href: "https://www.irs.gov/pub/irs-drop/n-25-42.pdf",
  },
  usc48e: {
    label: "26 U.S.C. § 48E(e)(4)",
    href: "https://uscode.house.gov/us/usc/119-136/t26/s48E/",
  },
  dayton: {
    label: "City of Dayton, Building permit FAQ",
    href: "https://www.daytonohio.gov/faq.aspx?TID=18",
  },
  mcbr: {
    label: "Montgomery County Building Regulations",
    href: "https://www.selectmcohio.com/building/",
  },
} as const;

function Cite({ label, href }: { label: string; href: string }) {
  return (
    <cite className="not-italic">
      Source:{" "}
      <a
        href={href}
        className="underline underline-offset-2"
        rel="noopener noreferrer"
        target="_blank"
      >
        {label}
      </a>
      .
    </cite>
  );
}

export function Section({ city }: { city: City }) {
  return (
    <section id="commercial-solar" className="mt-10">
      <h2 className="type-h2">
        {`Commercial solar in ${city.name}: what business owners should know`}
      </h2>
      <p className="mt-3 text-base leading-7">
        <strong>Short answer:</strong> a business, church, nonprofit or
        landlord in {city.name} goes through the same basic steps as a home:
        size the system to the building&apos;s own use, apply to AES Ohio for
        interconnection, then request net metering. What changes with size is
        the interconnection level, the engineering paperwork, and who can claim
        a federal credit. SolarLists is an education site and does not list or
        rank commercial installers.
      </p>

      <h3 className="mt-6 font-heading text-lg font-semibold">
        Net metering for a business
      </h3>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-base leading-7">
        <li>
          AES Ohio&apos;s net metering page covers renewable energy &quot;at your
          home or business.&quot; <Cite {...src.aesNet} />
        </li>
        <li>
          Under Ohio&apos;s rule, the system must be on your own premises,
          interconnected to the utility, and intended mainly to offset your own
          use, up to 120%. <Cite {...src.pucoNet} />
        </li>
        <li>
          Excess energy is credited at the utility&apos;s standard service offer
          energy rate. Net metering customers are not credited for distribution
          or transmission charges, so a solar proposal should not assume every
          line on the bill goes away. (Same source.)
        </li>
      </ul>

      <h3 className="mt-6 font-heading text-lg font-semibold">
        AES Ohio interconnection levels by size
      </h3>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-base leading-7">
        <li>Level 1: systems of 25 kW or less (most residential applications).</li>
        <li>Level 2: more than 25 kW up to 2 MW.</li>
        <li>
          Level 3: more than 2 MW, with impact and facility studies required.
        </li>
        <li>
          Drawings need a professional engineer&apos;s stamp for Level 2
          projects over 50 kW and for all Level 3 projects. AES Ohio lists the
          application fee for each level on the same page.
        </li>
        <li>
          AES Ohio also notes the 120% sizing limit: a customer-generator must
          not exceed 120% of its previous year&apos;s usage.{" "}
          <Cite {...src.aesInterconnect} />
        </li>
      </ul>

      <h3 className="mt-6 font-heading text-lg font-semibold">
        Federal credit for business-owned solar
      </h3>
      <p className="mt-2 text-base leading-7">
        The 2025 tax law ends the business clean electricity investment credit
        (section 48E) for solar placed in service after December 31, 2027,
        unless construction began on or before July 4, 2026. If a commercial
        proposal counts on that credit, ask for the placed-in-service date in
        writing and talk to a tax professional.{" "}
        <cite className="not-italic">
          Sources:{" "}
          <a
            href={src.notice.href}
            className="underline underline-offset-2"
            rel="noopener noreferrer"
            target="_blank"
          >
            {src.notice.label}
          </a>{" "}
          ·{" "}
          <a
            href={src.usc48e.href}
            className="underline underline-offset-2"
            rel="noopener noreferrer"
            target="_blank"
          >
            {src.usc48e.label}
          </a>
          .
        </cite>
      </p>

      <h3 className="mt-6 font-heading text-lg font-semibold">
        Permits and who regulates the seller
      </h3>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-base leading-7">
        <li>
          Inside city limits, the City of Dayton issues building and electrical
          permits; addresses in surrounding townships use Montgomery County
          Building Regulations. Confirm which applies to your parcel.{" "}
          <cite className="not-italic">
            Sources:{" "}
            <a
              href={src.dayton.href}
              className="underline underline-offset-2"
              rel="noopener noreferrer"
              target="_blank"
            >
              {src.dayton.label}
            </a>{" "}
            ·{" "}
            <a
              href={src.mcbr.href}
              className="underline underline-offset-2"
              rel="noopener noreferrer"
              target="_blank"
            >
              {src.mcbr.label}
            </a>
            .
          </cite>
        </li>
        <li>
          The PUCO says companies that sell, install, lease, or manage rooftop
          solar arrays are not regulated by the PUCO. Get the system size,
          production estimate, price and warranty terms in writing.{" "}
          <Cite {...src.pucoSolar} />
        </li>
      </ul>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        SolarLists is not a tax advisor or an installer. Rules and forms change;
        check the linked official pages before you rely on them.
      </p>
    </section>
  );
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const added: Faq[] = [
    {
      question: `Can a ${city.name} business use net metering for commercial solar?`,
      answer:
        "Yes, if the system meets Ohio's rule: on your own premises, interconnected to the utility, and sized mainly to offset your own use (up to 120%). AES Ohio's net metering page covers home or business systems. Excess energy is credited at the standard service offer energy rate, not for distribution or transmission charges. Sources: PUCO, Net metering; AES Ohio, Net metering.",
    },
    {
      question: "How big can a commercial solar system be on AES Ohio?",
      answer:
        "Size is capped by Ohio's 120% rule (no more than 120% of the previous year's usage). AES Ohio reviews 25 kW or less as Level 1, 25 kW to 2 MW as Level 2, and over 2 MW as Level 3 with impact and facility studies. Engineer-stamped drawings are needed for Level 2 projects over 50 kW and all Level 3 projects. Source: AES Ohio, Interconnection.",
    },
    {
      question: `Does SolarLists list commercial solar installers in ${city.name}?`,
      answer:
        "No. SolarLists publishes Ohio city guides and solar education and does not list or rank installers. The PUCO does not regulate companies that sell or install solar, so get every proposal in writing.",
    },
  ];
  return [...base, ...added];
}
