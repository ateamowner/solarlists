import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ConsultForm } from "@/components/consult-form";
import { FaqList } from "@/components/faq-list";
import { NearbyCityHubs, NearbyCityLinks, RegionHubLinks } from "@/components/internal-links";
import { LocalFactsBlock } from "@/components/local-facts";
import { JsonLd } from "@/components/json-ld";
import { EmptyListingsNote } from "@/components/empty-listings";
import { TrustStrip } from "@/components/trust-strip";
import {
  cities,
  cityPath,
  getCity,
  getService,
  indexableRobots,
  servicePath,
  services,
  site,
  guideLabel,
  hubTitle,
} from "@/config/site";
import { hubFaqs, hubIntro } from "@/lib/content";
import {
  faqPageSchema,
  hubBreadcrumbs,
  publisherLocalBusiness,
} from "@/lib/schema";
import { shareMeta } from "@/lib/share-meta";
import { SeasonalHubSection, seasonalHubFaqs } from "@/seasonal";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCity(citySlug);
  if (!city) return {};

  const title = hubTitle(city);
  const description = `${site.name} hub for ${city.name}, ${city.stateAbbr}. Solar installation, TPO solar, and solar panels, each with its own page. Consults go to ${site.operator}.`;
  return {
    title,
    description,
    robots: indexableRobots,
    alternates: { canonical: cityPath(city) },
    ...shareMeta(title, description, cityPath(city)),
  };
}

export default async function CityHubPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: citySlug } = await params;
  const city = getCity(citySlug);
  if (!city) notFound();

  const tpo = getService("tpo-solar");
  const questions = seasonalHubFaqs(city, hubFaqs(city));
  const intro = hubIntro(city);

  return (
    <article className="relative isolate mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-screen -translate-x-1/2 opacity-80"
      />
      <JsonLd
        data={[
          publisherLocalBusiness(city),
          faqPageSchema(questions),
          hubBreadcrumbs(city),
        ]}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: cityPath(city), label: `${city.name}, ${city.stateAbbr}` },
        ]}
      />

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-[minmax(0,1fr)_minmax(20rem,26rem)] md:grid-rows-[auto_1fr]">
        <header className="md:col-start-1">
          <p className="type-label font-medium text-primary">{city.state}</p>
          <h1 className="type-h1 mt-2">
            {`Solar in ${city.name}, ${city.stateAbbr}`}
          </h1>
          <p className="mt-4 rounded-md border border-accent bg-accent/40 px-3 py-2 text-sm leading-6">
            TPO / $0-down is a first-class option in {city.name}: go solar
            without a huge loan. Ask for a purchase quote on the same form if
            you want to own the system.
          </p>
          <EmptyListingsNote className="mt-4" city={city} />
        </header>
        <aside className="md:col-start-2 md:row-span-2 md:sticky md:top-24 md:self-start">
          <h2 className="mb-3 font-heading text-lg font-semibold">
            {`Consult for ${city.name}`}
          </h2>
          <ConsultForm />
        </aside>
        <div className="md:col-start-1">
          {intro.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-base leading-7 first:mt-0">
              {paragraph}
            </p>
          ))}
          <TrustStrip className="mt-6" />

          <h2 className="mt-8 font-heading text-xl font-semibold">
            {`Services in ${city.name}`}
          </h2>
          <ul className="mt-3 grid gap-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={servicePath(city, service)}
                  className="block rounded-lg border border-border bg-card px-4 py-3 hover:border-primary"
                >
                  <span className="font-medium">
                    {guideLabel(service, city)}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {service.blurb}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <LocalFactsBlock city={city} />
          <SeasonalHubSection city={city} />
          <FaqList faqs={questions} />
          <AdSlot />
          <NearbyCityHubs city={city} />
          <NearbyCityLinks
            city={city}
            serviceSlug={tpo?.slug ?? "solar-installation"}
          />
          <RegionHubLinks city={city} />
          <p className="mt-8 text-sm">
            <Link href="/#cities" className="underline underline-offset-2">
              All Ohio city guides
            </Link>
          </p>
        </div>
      </div>
    </article>
  );
}
