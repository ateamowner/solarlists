import type { Metadata } from "next";
import { PhoneLink } from "@/components/phone-link";
import { site } from "@/config/site";
import { shareMeta } from "@/lib/share-meta";

const title = `Privacy Policy: How ${site.name} Handles Consult Form Data`;
const description =
  `How ${site.name} handles consult-form data for ${site.author}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy/" },
  ...shareMeta(title, description, "/privacy/"),
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="type-h1">Privacy</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Last reviewed {site.lastReviewedLabel}.
      </p>
      <p className="type-prose mt-4">
        {site.name} ({site.domain}) is an education site written by{" "}
        {site.author}. The consult form is a soft close for homeowners in
        served markets. Submissions post to Formsubmit, which emails{" "}
        <a href={`mailto:${site.email}`} className="underline underline-offset-2">
          {site.email}
        </a>
        .
      </p>

      <h2 className="type-h2 mt-8">What we collect</h2>
      <p className="type-prose mt-3">
        The consult form asks for name, one phone or email, ZIP, state, timing,
        and a required privacy checkbox. SMS consent is a separate, optional
        checkbox and is unchecked unless you choose it. Optional fields sit
        behind More details: home ownership, monthly bill range, roof age and
        type, and a message.
      </p>

      <h2 className="type-h2 mt-8">Text messages</h2>
      <p className="type-prose mt-3">
        If you check the SMS box on the consult form, {site.author} may text
        you about that consult from {site.phone}. Message and data rates may
        apply. Reply STOP to opt out. Agreeing to this privacy policy is not
        SMS consent. Texting requires the separate, optional checkbox. You can
        request a consult without agreeing to texts.
      </p>

      <h2 className="type-h2 mt-8">How we use it</h2>
      <p className="type-prose mt-3">
        {site.authorFormal} uses the request to talk through your situation. That is
        not a marketplace handoff and not a lead sale to a list of other solar
        companies from this site.
      </p>


      <h2 className="type-h2 mt-8">Cookies and analytics</h2>
      <p className="type-prose mt-3">
        When a Google Analytics measurement ID is configured for this site, we
        use Google Analytics 4 to count page views and lead events (call taps
        and consult-form submissions). Google may set cookies such as _ga and
        _ga_* to tell visits apart. We use this to see which pages lead to a
        consult. We do not use these events to invent or estimate numbers. If
        no measurement ID is configured, this site does not load Google
        Analytics.
      </p>

      <h2 className="type-h2 mt-8">What we do not do</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
        <li>We do not take card numbers on this site.</li>
        <li>We do not publish your request on a city page.</li>
        <li>We do not operate a marketplace of other solar installers.</li>
        <li>We do not publish dollar-per-watt figures, splits, or commissions.</li>
      </ul>


      <h2 className="type-h2 mt-8">Cookies and ads</h2>
      <p className="type-prose mt-3">
        This site may use cookies and similar storage for basic functions, such
        as the consult form. When ads are shown, third-party vendors, including
        Google, use cookies to serve ads based on a user&apos;s prior visits to
        this website or other websites.
      </p>
      <p className="type-prose mt-3">
        Google uses the DoubleClick DART cookie to serve ads to you based on
        your visit to this site and other sites on the Internet. You can opt
        out of personalized advertising, including the use of the DART cookie,
        at{" "}
        <a
          href="https://adssettings.google.com"
          className="underline underline-offset-2"
          rel="noopener noreferrer"
        >
          adssettings.google.com
        </a>
        . You can also opt out of some third-party vendors&apos; use of cookies
        for personalized advertising at{" "}
        <a
          href="https://www.aboutads.info/choices/"
          className="underline underline-offset-2"
          rel="noopener noreferrer"
        >
          aboutads.info/choices
        </a>
        .
      </p>

      <h2 className="type-h2 mt-8">Contact</h2>
      <p className="type-prose mt-3">
        Email{" "}
        <a href={`mailto:${site.email}`} className="underline underline-offset-2">
          {site.email}
        </a>
        . Call or text <PhoneLink className="underline underline-offset-2" />.
      </p>
    </article>
  );
}
