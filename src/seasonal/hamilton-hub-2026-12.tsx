import type { City } from "@/config/site";
import type { Faq } from "@/lib/editorial";

/**
 * Hamilton hub block (12/9 visibility audit: /hamilton-oh/ pos 24.4, the
 * closest solar hub to page 2). Hamilton runs its own electric utility, so
 * the statewide PUCO net metering rule does not automatically apply. Every
 * fact keeps its source (checked 2026-12-09). The Interconnection Standards
 * PDF is the "Residential Solar Information" link on the city's utilities
 * rules page. No prices or installer names.
 */

const src = {
  pucoNet: {
    label: "PUCO, Net metering",
    href: "https://puco.ohio.gov/utilities/electricity/resources/net-metering",
  },
  rules: {
    label: "City of Hamilton, Utilities rules & regulations",
    href: "https://www.hamilton-oh.gov/utilities-rules-regulations",
  },
  standards: {
    label: "City of Hamilton, Interconnection Standards (PDF)",
    href: "https://gis.hamilton-oh.gov/webdocs/Dept%20Utility%20Bus%20Services/Hamilton%20Interconnect%20Standards%20.pdf",
  },
  rate: {
    label: "Hamilton Codified Ordinances § 943.051",
    href: "https://codelibrary.amlegal.com/codes/hamilton/latest/hamilton_oh/0-0-0-56275",
  },
  building: {
    label: "City of Hamilton, Building",
    href: "https://www.hamilton-oh.gov/building",
  },
  permits: {
    label: "City of Hamilton, Permits, certificates & registrations",
    href: "https://www.hamilton-oh.gov/permits-certificates-registrations",
  },
} as const;

function A({ label, href }: { label: string; href: string }) {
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

function Cite(props: { label: string; href: string }) {
  return (
    <cite className="not-italic">
      Source: <A {...props} />.
    </cite>
  );
}

export function Section({ city }: { city: City }) {
  return (
    <section id="hamilton-city-utility" className="mt-10">
      <h2 className="type-h2">
        {`Solar in ${city.name}: the city is your electric utility`}
      </h2>
      <p className="mt-3 text-base leading-7">
        <strong>Short answer:</strong> the City of Hamilton runs its own electric
        utility, so customers on it are not on an investor-owned utility. The PUCO says
        municipal electric utilities are not required to offer net metering,
        though some do, so {city.name}&apos;s own interconnection standards and
        solar rate schedule decide how a system connects and how surplus is
        credited. If your bill prints Duke Energy instead, Duke&apos;s process
        applies. <Cite {...src.pucoNet} />
      </p>

      <h3 className="mt-6 font-heading text-lg font-semibold">
        What Hamilton&apos;s rules say
      </h3>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-base leading-7">
        <li>
          The city&apos;s interconnection standards cover customer-owned,
          inverter-based renewable systems of 25 kW AC or less, for residential
          or commercial electric customers. Systems outside those limits are
          handled by separate negotiation with the city.{" "}
          <Cite {...src.standards} />
        </li>
        <li>
          A system&apos;s yearly production may not exceed the customer&apos;s
          yearly energy use. (Same source.)
        </li>
        <li>
          Under the city&apos;s residential solar generation rate schedule,
          surplus energy is credited at that schedule&apos;s energy charge rate,
          and generation beyond what the home uses over a year earns no credit.
          So size to your own use. <Cite {...src.rate} />
        </li>
        <li>
          The city links these standards as &quot;Residential Solar
          Information&quot; on its utilities rules page.{" "}
          <Cite {...src.rules} />
        </li>
      </ul>

      <h3 className="mt-6 font-heading text-lg font-semibold">
        Permits and contractors in Hamilton
      </h3>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-base leading-7">
        <li>
          Hamilton&apos;s Department of Building reviews plans and issues
          permits for residential and commercial work. Most building permits
          need a plan review, which the city says averages 10 working days.{" "}
          <Cite {...src.building} />
        </li>
        <li>
          Electric work that needs a permit in Hamilton must be done under a
          City of Hamilton contractor registration. Ask the solar company whose
          registration the electrical permit will use.{" "}
          <Cite {...src.permits} />
        </li>
      </ul>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        SolarLists does not list or rank installers. Rules and forms change;
        check the linked official pages before you rely on them.
      </p>
    </section>
  );
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const added: Faq[] = [
    {
      question: `Does ${city.name} offer net metering for solar?`,
      answer:
        "Hamilton runs its own electric utility, and the PUCO says municipal utilities are not required to offer net metering. Hamilton has its own interconnection standards (customer-owned systems of 25 kW AC or less) and a residential solar rate schedule that credits surplus at that schedule's energy charge rate, with no credit for generation beyond a year's use. Sources: PUCO, Net metering; City of Hamilton Interconnection Standards; Hamilton Codified Ordinances 943.051.",
    },
    {
      question: `Who issues solar permits in ${city.name}?`,
      answer:
        "The City of Hamilton Department of Building. Most building permits need a plan review, which the city says averages 10 working days, and permitted electric work needs a City of Hamilton contractor registration.",
    },
  ];
  return [...base, ...added];
}
