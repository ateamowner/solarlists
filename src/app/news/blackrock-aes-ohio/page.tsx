import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PhoneLink } from "@/components/phone-link";
import { canonicalUrl, indexableRobots, site } from "@/config/site";
import type { Faq } from "@/lib/editorial";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { shareMeta } from "@/lib/share-meta";

const path = "/news/blackrock-aes-ohio/";
const datePublished = "2026-12-01";
const dateModified = "2026-12-01";
const dateLabel = "December 1, 2026";

const title =
  "BlackRock's GIP and AES: What the Sale Could Mean for AES Ohio Homeowners";
const metaTitle = "BlackRock's GIP and AES Sale: What It Could Mean for Ohio";
const description =
  "A cited guide to the GIP and EQT led purchase of AES Corp, what regulators approved, and what it could mean for Dayton area AES Ohio solar customers.";

export const metadata: Metadata = {
  title: metaTitle,
  description,
  alternates: { canonical: path },
  robots: indexableRobots,
  ...shareMeta(metaTitle, description, path),
};

/** Every fact on the page points at one of these. */
const sources = {
  aesRelease: {
    name: "AES press release, March 2, 2026: Consortium led by GIP and EQT agrees to acquire AES",
    href: "https://www.aes.com/energy-insights/consortium-led-global-infrastructure-partners-and-eqt-agrees-acquire-aes",
  },
  eqtRelease: {
    name: "EQT press release, March 2, 2026",
    href: "https://eqtgroup.com/news/consortium-led-by-global-infrastructure-partners-and-eqt-agrees-to-acquire-aes-2026-03-02",
  },
  sec8kMarch: {
    name: "AES Form 8-K, filed March 2, 2026 (merger agreement summary)",
    href: "https://www.sec.gov/Archives/edgar/data/874761/000119312526084157/d100078d8k.htm",
  },
  sec8kJune: {
    name: "AES Form 8-K, filed June 26, 2026 (stockholder vote and HSR waiting period)",
    href: "https://www.sec.gov/Archives/edgar/data/874761/000114036126026562/ef20076870_8k.htm",
  },
  sec8kSept: {
    name: "AES Form 8-K, filed September 17, 2026 (PUCO approval)",
    href: "https://www.sec.gov/Archives/edgar/data/874761/000114036126036994/ef20082051_8k.htm",
  },
  sec8kNov: {
    name: "AES Form 8-K, filed November 17, 2026 (FERC approval and expected closing date)",
    href: "https://www.sec.gov/Archives/edgar/data/874761/000114036126044548/ny20085743x1_8k.htm",
  },
  aesFercRelease: {
    name: "AES press release, November 17, 2026: final regulatory approval, closing expected December 2, 2026",
    href: "https://www.prnewswire.com/news-releases/aes-receives-final-regulatory-approval-for-acquisition-by-consortium-led-by-global-infrastructure-partners-and-eqt-closing-expected-december-2-2026-302942908.html",
  },
  fercDocket: {
    name: "FERC eLibrary, Docket EC26-99",
    href: "https://elibrary.ferc.gov/eLibrary/docketsheet?docket_number=EC26-99",
  },
  pucoRelease: {
    name: "PUCO news release, September 17, 2026: PUCO approves change in ownership of AES Ohio",
    href: "https://puco.ohio.gov/news/puco-approves-aes-ohio-ownership-change-renewable-certifications",
  },
  pucoMinutes: {
    name: "PUCO Commission meeting minutes, September 17, 2026 (Case 26-435-EL-MER)",
    href: "https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/Commission%20minutes/2026/September_17_2026.pdf",
  },
  reuters: {
    name: "Reuters, March 2, 2026: BlackRock, EQT-led group seals $33.4 billion AES deal",
    href: "https://www.reuters.com/legal/transactional/blackrocks-gip-eqt-buy-aes-corp-334-billion-deal-2026-03-02/",
  },
  ddn: {
    name: "Dayton Daily News, April 17, 2026: New AES owners could affect Ohio electric bills after 2027",
    href: "https://www.daytondailynews.com/community/dayton/new-aes-owners-could-impact-your-electric-bill-eventually-consumers-office-says/article_492d6ea3-ce9e-40c8-b8df-6dfb8acc5cae.html",
  },
  oac: {
    name: "Ohio Adm.Code 4901:1-10-28, Net metering",
    href: "https://codes.ohio.gov/ohio-administrative-code/rule-4901:1-10-28",
  },
  pucoNet: {
    name: "PUCO, Net metering",
    href: "https://puco.ohio.gov/utilities/electricity/resources/net-metering",
  },
  aesNet: {
    name: "AES Ohio, Net metering",
    href: "https://www.aes-ohio.com/net-metering",
  },
  aesInterconnect: {
    name: "AES Ohio, Interconnection online application and requirements",
    href: "https://www.aes-ohio.com/interconnection",
  },
  irs25d: {
    name: "IRS, Residential Clean Energy Credit",
    href: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
  },
} as const;

type SourceKey = keyof typeof sources;

function Cite({ id, children }: { id: SourceKey; children?: React.ReactNode }) {
  const source = sources[id];
  return (
    <a
      href={source.href}
      className="underline underline-offset-2"
      rel="noopener noreferrer"
      target="_blank"
    >
      {children ?? "source"}
    </a>
  );
}

const faqs: Faq[] = [
  {
    question: "Who is buying AES?",
    answer:
      "A consortium led by Global Infrastructure Partners (GIP), a part of BlackRock, and the EQT Infrastructure VI fund, with CalPERS and Qatar Investment Authority as co-underwriters. The buying entity in the merger agreement is Horizon Parent, L.P., per AES's March 2, 2026 Form 8-K.",
  },
  {
    question: "Has the AES sale closed?",
    answer:
      "As of December 1, 2026, AES said it expects the merger to close on or about December 2, 2026, subject to remaining closing conditions, and that there is no assurance it closes on that timeline. Check AES's investor news for the final status.",
  },
  {
    question: "Will my AES Ohio rates go up because of the sale?",
    answer:
      "PUCO's September 17, 2026 order says AES Ohio will not change any rates, terms and conditions of service because of the merger, and may not put merger costs in customer rates. Rates can still change later through normal PUCO rate cases, which is separate from the sale.",
  },
  {
    question: "Does the sale change Ohio net metering?",
    answer:
      "Ohio net metering is set by PUCO rule, Ohio Adm.Code 4901:1-10-28, not by who owns the utility's parent company. The rule credits excess generation at the energy component of the standard service offer, and the credit carries forward on future bills.",
  },
  {
    question: "Do I still apply to AES Ohio to connect solar?",
    answer:
      "Yes. AES Ohio runs the interconnection application, and its page says most residential systems of 25 kW or less are Level 1 applications. Interconnection is approved before the net meter is installed.",
  },
  {
    question: "Is the 30% federal residential solar tax credit still available?",
    answer:
      "The IRS says the Residential Clean Energy Credit is not available for property placed in service after December 31, 2025. Ask a tax professional about your own situation.",
  },
];

function articleSchema() {
  const org = {
    "@type": "Organization",
    name: site.name,
    url: canonicalUrl("/"),
  };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified,
    mainEntityOfPage: canonicalUrl(path),
    url: canonicalUrl(path),
    image: [`${site.url.replace(/\/+$/, "")}/og.png`],
    author: org,
    publisher: {
      ...org,
      logo: {
        "@type": "ImageObject",
        url: `${site.url.replace(/\/+$/, "")}/og.png`,
      },
    },
    about: [
      { "@type": "Organization", name: "The AES Corporation" },
      { "@type": "Organization", name: "AES Ohio" },
      { "@type": "Organization", name: "Global Infrastructure Partners" },
    ],
    citation: Object.values(sources).map((source) => source.href),
  };
}

const daytonAreaHubs = [
  { slug: "dayton-oh", name: "Dayton" },
  { slug: "kettering-oh", name: "Kettering" },
  { slug: "beavercreek-oh", name: "Beavercreek" },
  { slug: "centerville-oh", name: "Centerville" },
  { slug: "huber-heights-oh", name: "Huber Heights" },
  { slug: "vandalia-oh", name: "Vandalia" },
  { slug: "tipp-city-oh", name: "Tipp City" },
  { slug: "fairborn-oh", name: "Fairborn" },
  { slug: "miamisburg-oh", name: "Miamisburg" },
  { slug: "oakwood-oh", name: "Oakwood" },
];

const timeline: { date: string; event: React.ReactNode }[] = [
  {
    date: "March 1, 2026",
    event: (
      <>
        AES signs a merger agreement with Horizon Parent, L.P. and Horizon
        Merger Sub, Inc. (<Cite id="sec8kMarch">AES 8-K</Cite>)
      </>
    ),
  },
  {
    date: "March 2, 2026",
    event: (
      <>
        AES, GIP and EQT announce the deal at $15.00 per share in cash (
        <Cite id="aesRelease">AES release</Cite>)
      </>
    ),
  },
  {
    date: "April 10, 2026",
    event: (
      <>
        AES Ohio files a change of control application at PUCO (
        <Cite id="ddn">Dayton Daily News</Cite>)
      </>
    ),
  },
  {
    date: "June 22, 2026",
    event: (
      <>
        The federal HSR antitrust waiting period expires (
        <Cite id="sec8kJune">AES 8-K</Cite>)
      </>
    ),
  },
  {
    date: "June 26, 2026",
    event: (
      <>
        AES stockholders approve the merger (
        <Cite id="sec8kJune">AES 8-K</Cite>)
      </>
    ),
  },
  {
    date: "September 17, 2026",
    event: (
      <>
        PUCO approves the change in control of AES Ohio, 5-0 (
        <Cite id="pucoMinutes">PUCO minutes</Cite>)
      </>
    ),
  },
  {
    date: "November 17, 2026",
    event: (
      <>
        FERC issues its order approving the merger (
        <Cite id="sec8kNov">AES 8-K</Cite>)
      </>
    ),
  },
  {
    date: "On or about December 2, 2026",
    event: (
      <>
        Expected closing, subject to remaining conditions (
        <Cite id="sec8kNov">AES 8-K</Cite>)
      </>
    ),
  },
];

export default function BlackrockAesOhioPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd
        data={[
          articleSchema(),
          faqPageSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "BlackRock's GIP and AES", path },
          ]),
        ]}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: path, label: "BlackRock's GIP and AES" },
        ]}
      />

      <p className="type-label mt-6 font-medium text-primary">
        Ohio utility news
      </p>
      <h1 className="type-h1 mt-2">
        BlackRock&apos;s GIP is buying AES. What could it mean for AES Ohio
        homeowners?
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Published {dateLabel}. Written by {site.name}. Every fact below links
        to its source.
      </p>

      <div className="clay-panel mt-6 rounded-[16px] border px-5 py-4">
        <h2 className="font-heading text-lg font-semibold">The short version</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6">
          <li>
            A group led by Global Infrastructure Partners, a part of BlackRock,
            and EQT agreed to buy AES Corp, the parent of AES Ohio, for $15.00
            per share in cash (<Cite id="aesRelease">AES</Cite>).
          </li>
          <li>
            Stockholders, PUCO and FERC have all approved it. AES expects it to
            close on or about December 2, 2026 (
            <Cite id="sec8kNov">AES 8-K</Cite>).
          </li>
          <li>
            PUCO says AES Ohio will not change rates or terms of service because
            of the merger (<Cite id="pucoRelease">PUCO</Cite>).
          </li>
          <li>
            Net metering and interconnection rules stay where they are: in Ohio
            rule and AES Ohio&apos;s PUCO-approved tariff, and PUCO says terms
            of service do not change because of the merger (
            <Cite id="pucoRelease">PUCO</Cite>).
          </li>
        </ul>
      </div>

      <h2 className="type-h2 mt-12">Who is buying AES, and for how much</h2>
      <p className="type-prose mt-3">
        On March 2, 2026, The AES Corporation announced a definitive agreement
        to be acquired by a consortium of Global Infrastructure Partners
        (GIP), a part of BlackRock, and the EQT Infrastructure VI fund, with
        the California Public Employees&apos; Retirement System (CalPERS) and
        Qatar Investment Authority (QIA) as co-underwriters (
        <Cite id="aesRelease">AES release</Cite>,{" "}
        <Cite id="eqtRelease">EQT release</Cite>). AES stockholders are to
        receive $15.00 per share in cash. AES put the total equity value at
        $10.7 billion and the enterprise value at about $33.4 billion,
        including assumed debt (<Cite id="aesRelease">AES release</Cite>,{" "}
        <Cite id="reuters">Reuters</Cite>).
      </p>
      <p className="type-prose mt-3">
        The exact buyer in the merger agreement is Horizon Parent, L.P., a
        Delaware limited partnership jointly controlled by investment vehicles
        affiliated with funds managed or advised by Global Infrastructure
        Management, LLC and the EQT Infrastructure VI fund. Its subsidiary,
        Horizon Merger Sub, Inc., merges into AES, and AES continues as the
        surviving company (<Cite id="sec8kMarch">AES 8-K, March 2, 2026</Cite>
        ). After closing, AES shares stop trading on the New York Stock
        Exchange (<Cite id="sec8kNov">AES 8-K, November 17, 2026</Cite>).
      </p>
      <p className="type-prose mt-3">
        AES said AES Indiana and AES Ohio will continue as locally operated and
        managed regulated utilities (<Cite id="aesRelease">AES release</Cite>
        ). AES Ohio serves more than 500,000 customers in western Ohio,
        including the Dayton area (<Cite id="ddn">Dayton Daily News</Cite>).
      </p>

      <h2 className="type-h2 mt-12">Approvals and where the deal stands</h2>
      <ol className="mt-4 space-y-3">
        {timeline.map((item) => (
          <li
            key={item.date}
            className="rounded-[16px] border border-border bg-card px-5 py-3"
          >
            <p className="text-sm font-semibold text-primary">{item.date}</p>
            <p className="mt-1 text-sm leading-6">{item.event}</p>
          </li>
        ))}
      </ol>
      <p className="type-prose mt-4">
        AES said the November 17 FERC order was the final suspensory
        regulatory approval it needed, and that the deal has also been approved
        by the Committee on Foreign Investment in the United States and by
        PUCO (<Cite id="aesFercRelease">AES release, November 17, 2026</Cite>
        ). The FERC case is Docket EC26-99 (
        <Cite id="fercDocket">FERC eLibrary</Cite>). AES also said there can
        be no assurance the closing happens on the expected timeline (
        <Cite id="sec8kNov">AES 8-K</Cite>). This page was written on{" "}
        {dateLabel}, the day before the expected closing.
      </p>

      <h2 className="type-h2 mt-12">What PUCO required for AES Ohio</h2>
      <p className="type-prose mt-3">
        PUCO approved the change in control of AES Ohio in Case
        26-435-EL-MER on September 17, 2026 (
        <Cite id="pucoMinutes">PUCO minutes</Cite>). According to PUCO (
        <Cite id="pucoRelease">PUCO release</Cite>):
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7">
        <li>
          AES Ohio keeps its headquarters in Dayton, its senior management, and
          its status as a regulated electric distribution utility.
        </li>
        <li>
          AES Ohio will not change any rates, terms and conditions of service,
          employees, management practices or operations because of the merger.
        </li>
        <li>
          AES Ohio may not include any costs of executing the merger in
          customer rates, and must update PUCO on changes in systems, policy or
          procedures for three years.
        </li>
        <li>
          Board members with financial interests in data centers must recuse
          themselves from data center issues.
        </li>
        <li>
          Astrid Holdings keeps its current 30% share of AES Ohio.
        </li>
      </ul>
      <p className="type-prose mt-3 text-muted-foreground">
        PUCO also notes that it reviews changes in control of an electric
        distribution utility and has no jurisdiction over holding companies or
        corporate parents (<Cite id="pucoRelease">PUCO release</Cite>).
      </p>

      <h2 className="type-h2 mt-12">What it could mean for your electric rates</h2>
      <p className="type-prose mt-3">
        The fact: PUCO&apos;s order says rates do not change because of the
        merger, and merger costs stay out of customer rates (
        <Cite id="pucoRelease">PUCO release</Cite>). The Office of the Ohio
        Consumers&apos; Counsel said the transaction &quot;is not an immediate
        rate increase&quot; and noted AES has said it faces a significant need
        for capital beyond 2027 (<Cite id="ddn">Dayton Daily News</Cite>).
      </p>
      <div className="mt-4 rounded-md border border-accent bg-accent/40 px-4 py-3 text-sm leading-6">
        <p className="font-semibold">Possibilities, not facts</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            More capital for grid spending could show up later in AES Ohio rate
            cases. The Consumers&apos; Counsel raised this as a long-term
            question, not a prediction of a specific increase (
            <Cite id="ddn">Dayton Daily News</Cite>).
          </li>
          <li>
            Any future rate change would still need to go through PUCO. Rates
            may go up, down, or sideways for reasons that have nothing to do
            with who owns AES.
          </li>
          <li>
            We do not publish a forecast for future AES Ohio bills, because no
            source we trust has one.
          </li>
        </ul>
      </div>

      <h2 className="type-h2 mt-12">Net metering for AES Ohio customers</h2>
      <p className="type-prose mt-3">
        Ohio net metering is set by PUCO rule, Ohio Adm.Code 4901:1-10-28 (
        <Cite id="oac">rule text</Cite>, <Cite id="pucoNet">PUCO</Cite>). The
        sale does not change that rule. Under it:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7">
        <li>
          When you send more power to the grid than you use in a monthly
          billing cycle, the excess becomes a monetary credit at the energy
          component of the utility&apos;s standard service offer, and the
          credit carries forward on future bills (<Cite id="oac">OAC
          4901:1-10-28(B)(8)(c)</Cite>).
        </li>
        <li>
          Credits are not paid out as cash and may be lost if you move or stop
          taking service. You are not credited for distribution or
          transmission charges (<Cite id="pucoNet">PUCO</Cite>).
        </li>
        <li>
          The system must be sized to no more than 120% of your electricity
          requirements, must be on your premises, and must be interconnected
          with the utility (<Cite id="oac">OAC 4901:1-10-28</Cite>).
        </li>
        <li>
          The net metering tariff must match the rate structure you would be on
          without solar, and the utility may not charge you for the electricity
          you feed back (<Cite id="oac">OAC 4901:1-10-28</Cite>).
        </li>
        <li>
          Renewable energy credits from your system belong to you unless you
          sign them away by contract (<Cite id="oac">OAC 4901:1-10-28</Cite>).
        </li>
      </ul>
      <p className="type-prose mt-3">
        AES Ohio says excess generation in a billing month gets a credit based
        on the Standard Offer Rate, unless you have a net metering contract
        with an alternate supplier (<Cite id="aesNet">AES Ohio</Cite>).
      </p>
      <p className="type-prose mt-3 text-muted-foreground">
        Possibility: PUCO could revise its net metering rule in a future rule
        review, as it can for any rule. The rule page lists its next five
        year review date as February 12, 2031 (<Cite id="oac">OAC
        4901:1-10-28</Cite>). Any change would be a separate public PUCO
        proceeding, not part of this sale.
      </p>

      <h2 className="type-h2 mt-12">Interconnection with AES Ohio</h2>
      <p className="type-prose mt-3">
        Before a net meter goes in, AES Ohio has to approve your
        interconnection. Its page says (
        <Cite id="aesInterconnect">AES Ohio interconnection</Cite>):
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7">
        <li>
          Applications go through AES Ohio&apos;s online interconnection
          system. Residential systems of 0 to 25 kW are usually Level 1
          applications.
        </li>
        <li>
          For Level 1, AES Ohio lists 10 business days to give notice of
          receipt, 10 to give notice of approval, and 5 to provide the
          interconnection agreement.
        </li>
        <li>
          Level 1 equipment must be certified to IEEE 1547 and UL 1741, and
          any equipment change after approval needs an updated application.
        </li>
        <li>
          Interconnection rules, timeframes and fees are defined in AES
          Ohio&apos;s tariff approved by PUCO. AES Ohio lists its application
          and meter fees on its own pages (
          <Cite id="aesNet">AES Ohio net metering</Cite>).
        </li>
      </ul>
      <p className="type-prose mt-3 text-muted-foreground">
        Possibility: new ownership could bring changes to AES Ohio systems or
        procedures, such as the online application. PUCO requires AES Ohio to
        report changes in systems, policy or procedures for three years (
        <Cite id="pucoRelease">PUCO release</Cite>). Tariff terms, including
        interconnection fees, are approved by PUCO.
      </p>

      <h2 className="type-h2 mt-12">Solar incentives and timing</h2>
      <p className="type-prose mt-3">
        The deal does not create or remove any solar incentive that we could
        find in the filings above. One federal change matters more for most
        homeowners: the IRS says the Residential Clean Energy Credit is not
        available for property placed in service after December 31, 2025 (
        <Cite id="irs25d">IRS</Cite>). Talk to a tax professional about your
        own return.
      </p>
      <div className="mt-4 rounded-md border border-accent bg-accent/40 px-4 py-3 text-sm leading-6">
        <p className="font-semibold">If you are deciding on timing</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            Waiting for the sale to close is not required to apply for
            interconnection. The application process is AES Ohio&apos;s, under
            its PUCO-approved tariff (
            <Cite id="aesInterconnect">AES Ohio</Cite>).
          </li>
          <li>
            Your own bill, roof and usage history usually matter more than the
            ownership news. The rule requires the utility to help you work out
            your requirements from past usage, and caps size at 120% of them (
            <Cite id="oac">OAC 4901:1-10-28</Cite>).
          </li>
          <li>
            Ownership changes could affect long-term rates in ways no one can
            confirm today. Treat any pitch that says otherwise as a pitch.
          </li>
        </ul>
      </div>

      <h2 className="type-h2 mt-12">Dayton area city guides</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Local utility, net metering and permit basics for AES Ohio area cities.
        Confirm the utility printed on your own bill.
      </p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-3">
        {daytonAreaHubs.map((hub) => (
          <li key={hub.slug}>
            <Link
              href={`/${hub.slug}/`}
              className="inline-flex min-h-10 items-center underline underline-offset-2"
            >
              Solar in {hub.name}, OH
            </Link>
          </li>
        ))}
      </ul>

      <FaqList faqs={faqs} />

      <section className="clay-panel mt-12 rounded-[16px] border px-5 py-5">
        <h2 className="font-heading text-lg font-semibold">
          Want to talk it through for your own home?
        </h2>
        <p className="mt-2 text-sm leading-6">
          A professional solar consultant can look at your AES Ohio bill and
          roof with you and explain options, including third-party ownership
          and purchase, without a pressure quote. Start with the{" "}
          <Link href="/consult/" className="underline underline-offset-2">
            consult form
          </Link>{" "}
          or call <PhoneLink className="underline underline-offset-2" />.
        </p>
      </section>

      <section id="sources" className="mt-12">
        <h2 className="type-h2">Sources</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Accessed {dateLabel}. Read how we treat numbers on our{" "}
          <Link href="/sources/" className="underline underline-offset-2">
            sources and editorial policy
          </Link>{" "}
          page.
        </p>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6">
          {Object.values(sources).map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                className="underline underline-offset-2"
                rel="noopener noreferrer"
                target="_blank"
              >
                {source.name}
              </a>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
