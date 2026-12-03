import type { Metadata } from "next";
import Link from "next/link";
import { PhoneLink } from "@/components/phone-link";
import { consultMarketSentence, site } from "@/config/site";
import { shareMeta } from "@/lib/share-meta";

const title = `Terms of Use for ${site.name}, an Ohio Solar Education Site`;
const description =
  `Terms for using ${site.name}, an Ohio solar education site. A consult is optional and is not a contract.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms/" },
  ...shareMeta(title, description, "/terms/"),
};

export default function TermsPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="type-h1">Terms of use</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Last reviewed {site.lastReviewedLabel}.
      </p>
      <p className="type-prose mt-4">
        {site.name} ({site.domain}) publishes Ohio city guides and solar
        education for homeowners, written by {site.author} in{" "}
        {site.authorLocation}. By using this site you agree to these terms.{" "}
        {site.disclosure}
      </p>

      <h2 className="type-h2 mt-8">Education, not a marketplace</h2>
      <p className="type-prose mt-3">
        This site is not a marketplace of other solar installers and not a
        contract for a solar installation. We do not publish dollar-per-watt
        figures, splits, or commissions, and city pages use cited national
        ranges rather than invented local prices.
      </p>

      <h2 className="type-h2 mt-8">Consults</h2>
      <p className="type-prose mt-3">
        A consult is optional. Consults are for homeowners in{" "}
        {consultMarketSentence()}. Submitting the form is a request to talk
        through your situation, not an agreement to buy a system. Form
        submissions post to Formsubmit and are delivered to the {site.name}{" "}
        inbox. {site.authorFormal} uses the request to follow up. That is not
        a lead sale to a list of other solar companies from this site. See the{" "}
        <Link href="/privacy/" className="underline underline-offset-2">
          privacy policy
        </Link>{" "}
        for what we collect.
      </p>

      <h2 className="type-h2 mt-8">Contact</h2>
      <p className="type-prose mt-3">
        Email{" "}
        <a
          href={`mailto:${site.email}`}
          className="underline underline-offset-2"
        >
          {site.email}
        </a>
        . Call or text <PhoneLink className="underline underline-offset-2" />
        . Or use the{" "}
        <Link href="/contact/" className="underline underline-offset-2">
          contact page
        </Link>
        .
      </p>
    </article>
  );
}
