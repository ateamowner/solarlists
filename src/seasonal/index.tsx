import type { ReactNode } from "react";
import type { City, Service } from "@/config/site";
import type { Faq } from "@/lib/editorial";
import * as federalCredit202611 from "./federal-credit-2026-11";
import * as daytonCommercialSolar202612 from "./dayton-commercial-solar-2026-12";
import * as cincinnatiHub202612 from "./cincinnati-hub-2026-12";
import * as hamiltonHub202612 from "./hamilton-hub-2026-12";
import * as aesOhioRate202701 from "./aes-ohio-rate-2027-01";
import { seasonalRegistry } from "./registry";

/**
 * A seasonal block: a section after the cost guide plus FAQ edits. On a city
 * hub (registry key "city:hub") the section renders after the local facts and
 * the FAQ edits apply to the hub FAQ list.
 */
export type SeasonalBlock = {
  Section?: (props: { city: City }) => ReactNode;
  faqs?: (city: City, base: Faq[]) => Faq[];
};

const blocks: Record<string, SeasonalBlock> = {
  "federal-credit-2026-11": federalCredit202611,
  "dayton-commercial-solar-2026-12": daytonCommercialSolar202612,
  "cincinnati-hub-2026-12": cincinnatiHub202612,
  "hamilton-hub-2026-12": hamiltonHub202612,
  "aes-ohio-rate-2027-01": aesOhioRate202701,
};

function hubBlockFor(city: City): SeasonalBlock | undefined {
  const id = seasonalRegistry[`${city.slug}:hub`];
  return id ? blocks[id] : undefined;
}

/** Hub FAQ list (visible list and FAQPage JSON-LD use the same array). */
export function seasonalHubFaqs(city: City, base: Faq[]): Faq[] {
  const block = hubBlockFor(city);
  return block?.faqs ? block.faqs(city, base) : base;
}

export function SeasonalHubSection({ city }: { city: City }) {
  const Section = hubBlockFor(city)?.Section;
  return Section ? <Section city={city} /> : null;
}

function blockFor(city: City, service: Service): SeasonalBlock | undefined {
  const id = seasonalRegistry[`${city.slug}:${service.slug}`];
  return id ? blocks[id] : undefined;
}

/** FAQ list for the page (visible list and FAQPage JSON-LD use the same array). */
export function seasonalFaqs(city: City, service: Service, base: Faq[]): Faq[] {
  const block = blockFor(city, service);
  return block?.faqs ? block.faqs(city, base) : base;
}

export function SeasonalSection({ city, service }: { city: City; service: Service }) {
  const Section = blockFor(city, service)?.Section;
  return Section ? <Section city={city} /> : null;
}
