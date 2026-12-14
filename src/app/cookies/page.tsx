import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { LegalPageLayout } from "@/components/legal/legal-page-layout";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Cookie Policy for Kepiai — how we use cookies and measurement tags on kepiai.co.",
  openGraph: {
    title: "Cookie Policy | Kepiai",
    description:
      "Cookie Policy for Kepiai — how we use cookies and measurement tags on kepiai.co.",
    url: "/cookies",
    siteName: "Kepiai",
    type: "website",
    locale: "id_ID",
  },
};

export default function CookiesPage() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      lastUpdated="14 December 2026"
      notice="Draft for legal review. Update the list once analytics and marketing tags are final."
      intro="We use cookies on kepiai.co to keep the site working, to understand how it is used, and to measure our own marketing."
    >
      {/* What we use */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          What we use
        </h3>
        <ul className="space-y-2.5 list-disc pl-5 text-ink/80">
          <li>
            <strong className="text-ink font-semibold">Essential</strong> — required, cannot be switched off.
          </li>
          <li>
            <strong className="text-ink font-semibold">Analytics</strong> — aggregate traffic and behaviour, measured with Google Analytics 4, loaded through Google Tag Manager.
          </li>
          <li>
            <strong className="text-ink font-semibold">Marketing</strong> — none at the moment. We will list any marketing tags here before we add them.
          </li>
        </ul>
      </Reveal>

      {/* Your choices */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Your choices
        </h3>
        <p>
          We do not show a cookie banner at the moment. You can clear or block cookies in your browser settings at any time, or opt out of Google Analytics with{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo font-medium underline underline-offset-2 hover:text-navy transition-colors"
          >
            Google&apos;s opt-out browser add-on
          </a>
          .
        </p>
      </Reveal>

      {/* Contact */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Contact
        </h3>
        <p>
          Questions about this policy:{" "}
          <a
            href="mailto:halo@kepiai.co"
            data-cta-location="cookie_policy"
            className="text-indigo font-medium underline underline-offset-2 hover:text-navy transition-colors"
          >
            halo@kepiai.co
          </a>
        </p>
      </Reveal>
    </LegalPageLayout>
  );
}
