import type { Metadata } from "next";
import Link from "next/link";
import { ConsultForm } from "@/components/consult-form";
import { PhoneLink } from "@/components/phone-link";
import { site } from "@/config/site";
import { shareMeta } from "@/lib/share-meta";

const title = `Contact ${site.name}: Call, Text, Email or Consult Form`;
const description =
  `Call, text, or email ${site.name}, or use the consult form. Written by ${site.author} in ${site.authorLocation}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact/" },
  ...shareMeta(title, description, "/contact/"),
};

export default function ContactPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="type-h1">Contact</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Last reviewed {site.lastReviewedLabel}.
      </p>
      <p className="type-prose mt-4">
        {site.name} is an education site written by {site.author} in{" "}
        {site.authorLocation}. Use the phone, email, or form on this page to
        reach us. The consult form posts to Formsubmit and is delivered to the{" "}
        {site.name} inbox.
      </p>

      <h2 className="type-h2 mt-8">Call, text, or email</h2>
      <p className="type-prose mt-3">
        Call or text{" "}
        <PhoneLink className="underline underline-offset-2" />
        . Email{" "}
        <a
          href={`mailto:${site.email}`}
          className="underline underline-offset-2"
        >
          {site.email}
        </a>
        . You can also use the{" "}
        <Link href="/consult/" className="underline underline-offset-2">
          consult page
        </Link>
        .
      </p>

      <h2 className="type-h2 mt-8">Consult form</h2>
      <p className="type-prose mt-3">
        Consults are for homeowners in served markets. Education on this site
        stays available either way. See the{" "}
        <Link href="/privacy/" className="underline underline-offset-2">
          privacy policy
        </Link>{" "}
        for what the form collects.
      </p>
      <div className="mt-6">
        <ConsultForm />
      </div>
    </article>
  );
}
