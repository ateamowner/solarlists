import type { City } from "@/config/site";
import type { Faq } from "@/lib/editorial";

/**
 * Cincinnati hub block (12/9 visibility audit: /cincinnati-oh/ pos 29.7,
 * searches like "solar companies cincinnati", "solar installers near me").
 * SolarLists does not list installers, so this is a "how to check a solar
 * company in Cincinnati" guide built from official sources (checked
 * 2026-12-09). No installer names, no prices.
 */

const src = {
  pucoSolar: {
    label: "PUCO, Solar power for residential consumers",
    href: "https://puco.ohio.gov/utilities/electricity/resources/solar-power-for-residential-consumers",
  },
  pucoNet: {
    label: "PUCO, Net metering",
    href: "https://puco.ohio.gov/utilities/electricity/resources/net-metering",
  },
  checklist: {
    label: "Cincinnati, Solar PV installations checklist",
    href: "https://www.cincinnati-oh.gov/buildings/building-permit-forms-applications/application-forms/all-forms-handouts-checklists-alphabetical-list/solar-photovoltaic-installations-checklist-pdf/",
  },
  zoning: {
    label: "Cincinnati, Solar zoning fact sheet",
    href: "https://www.cincinnati-oh.gov/oes/buildings-and-energy/solar-and-clean-energy/solar-zoning-fact-sheet/",
  },
  duke: {
    label: "Duke Energy Ohio, Rider NM (PDF)",
    href: "https://p-cd.duke-energy.com/-/media/pdfs/for-your-home/rates/electric-oh/sheet-no-48-rider-nm.pdf",
  },
  irs: {
    label: "IRS, Residential Clean Energy Credit",
    href: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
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
    <section id="check-a-solar-company" className="mt-10">
      <h2 className="type-h2">
        {`Comparing solar companies in ${city.name}: six checks`}
      </h2>
      <p className="mt-3 text-base leading-7">
        <strong>Short answer:</strong> SolarLists does not list or rank{" "}
        {city.name} installers. Whoever you call, use these checks. Each one
        comes from a city, utility, state or federal source.
      </p>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-base leading-7">
        <li>
          <strong>Nobody at the state level regulates the seller.</strong> The
          PUCO says companies that sell, install, lease, or manage rooftop solar
          arrays are not regulated by the PUCO. Get the system size, price,
          production estimate and warranty in writing. <Cite {...src.pucoSolar} />
        </li>
        <li>
          <strong>Every Cincinnati install needs a building permit.</strong>{" "}
          Rooftop or ground-mounted, with zoning reviewed in the same process.
          Ask who pulls it and when. <Cite {...src.checklist} />
        </li>
        <li>
          <strong>The electrical permit is separate.</strong> Inspection Bureau,
          Inc. (IBI) handles electrical permit review and inspection for the
          city. Ask the company which electrician will be on the permit.
        </li>
        <li>
          <strong>Zoning is rarely the blocker, historic districts can be.</strong>{" "}
          The city says rooftop and ground-mounted solar are permitted by right
          in all zoning districts when they meet that district&apos;s standards;
          local historic districts may add review. <Cite {...src.zoning} />
        </li>
        <li>
          <strong>Check the bill math against Duke&apos;s rider.</strong> Duke
          Energy Ohio serves Cincinnati and publishes its net metering rider
          (Rider NM). Under Ohio net metering, excess energy is
          credited at the standard service offer energy rate, not for
          distribution or transmission charges.{" "}
          <cite className="not-italic">
            Sources:{" "}
            <a
              href={src.duke.href}
              className="underline underline-offset-2"
              rel="noopener noreferrer"
              target="_blank"
            >
              {src.duke.label}
            </a>{" "}
            ·{" "}
            <a
              href={src.pucoNet.href}
              className="underline underline-offset-2"
              rel="noopener noreferrer"
              target="_blank"
            >
              {src.pucoNet.label}
            </a>
            .
          </cite>
        </li>
        <li>
          <strong>No 30% home credit for a 2026 purchase.</strong> The IRS says
          the Residential Clean Energy Credit is not available for property
          placed in service after December 31, 2025. A purchase quote that shows
          one needs an explanation in writing. <Cite {...src.irs} />
        </li>
      </ol>
    </section>
  );
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const added: Faq[] = [
    {
      question: `Does SolarLists recommend solar companies in ${city.name}?`,
      answer:
        "No. SolarLists publishes city guides and solar education and does not list or rank installers. The PUCO does not regulate companies that sell or install rooftop solar, so compare written proposals: size, price, production estimate, warranty, and who pulls the building and electrical permits.",
    },
    {
      question: `What should a ${city.name} solar quote include?`,
      answer:
        "The system size, total price with no 2026 federal home credit built in, a production estimate, warranty terms, who pulls the Cincinnati building permit and the IBI electrical permit, and how the bill savings were figured against Duke Energy Ohio's net metering rider.",
    },
  ];
  return [...base, ...added];
}
