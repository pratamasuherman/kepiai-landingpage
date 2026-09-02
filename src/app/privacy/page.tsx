import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { LegalPageLayout } from "@/components/legal/legal-page-layout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Kepiai — how we access, process, store, and protect your platform data.",
  openGraph: {
    title: "Privacy Policy | Kepiai",
    description:
      "Privacy Policy for Kepiai — how we access, process, store, and protect your platform data.",
    url: "https://kepiai.com/privacy",
    siteName: "Kepiai",
    type: "website",
    locale: "id_ID",
  },
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="1 September 2026"
      notice="Draft for legal review. Must be checked against Indonesia's Personal Data Protection Law, UU 27/2022, before publication."
      intro="Kepiai is operated by [legal entity name], Jakarta, Indonesia. This policy explains what we collect, why, and what you can ask us to do with it."
    >
      {/* What we collect */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          What we collect
        </h3>
        <ul className="space-y-2.5 list-disc pl-5 text-ink/80">
          <li>
            <strong className="text-ink font-semibold">Account data</strong> — name, work email, company, role, billing details of people using Kepiai on your behalf.
          </li>
          <li>
            <strong className="text-ink font-semibold">Platform data</strong> — metrics, content, public interaction data from social accounts you authorise, via official Instagram/TikTok/Facebook APIs.
          </li>
          <li>
            <strong className="text-ink font-semibold">Public data</strong> — publicly available metrics from competitor accounts you nominate.
          </li>
          <li>
            <strong className="text-ink font-semibold">Usage data</strong> — platform usage, for support and improvement.
          </li>
        </ul>
      </Reveal>

      {/* How we access it */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          How we access it
        </h3>
        <p>
          We access your platform data only through official APIs, and only after you authorise the connection. We do not scrape, and we do not ask for your platform passwords. You can withdraw authorisation at any time from the platform itself or by writing to us.
        </p>
      </Reveal>

      {/* Why we process it */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Why we process it
        </h3>
        <p>
          To deliver the analytics and reporting you have contracted us for, to support your account, and to meet legal and accounting obligations. We do not sell your data and we do not use it to train third-party models.
        </p>
      </Reveal>

      {/* Where it is stored and who can access it */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Where it is stored and who can access it
        </h3>
        <p>
          Data is stored on [provider, region]. Access is limited to Kepiai personnel who need it to deliver your service, under confidentiality obligations. Sub-processors are listed at [link].
        </p>
      </Reveal>

      {/* How long we keep it */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          How long we keep it
        </h3>
        <p>
          For the term of your agreement plus [x] months, unless you ask us to delete it sooner or law requires us to keep it longer.
        </p>
      </Reveal>

      {/* Your rights */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Your rights
        </h3>
        <p>
          You may request access, correction, deletion or export of your data, and you may object to certain processing. Write to{" "}
          <a
            href="mailto:halo@kepiai.co"
            className="text-indigo font-medium underline underline-offset-2 hover:text-navy transition-colors"
          >
            halo@kepiai.co
          </a>{" "}
          and we will respond within [x] working days.
        </p>
      </Reveal>

      {/* Changes */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Changes
        </h3>
        <p>
          We will post changes on this page and notify account holders of anything material.
        </p>
      </Reveal>
    </LegalPageLayout>
  );
}
