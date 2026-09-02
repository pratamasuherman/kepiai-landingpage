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
    url: "https://kepiai.com/cookies",
    siteName: "Kepiai",
    type: "website",
    locale: "id_ID",
  },
};

export default function CookiesPage() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      lastUpdated="1 September 2026"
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
            <strong className="text-ink font-semibold">Analytics</strong> — aggregate traffic/behaviour, [tool name].
          </li>
          <li>
            <strong className="text-ink font-semibold">Marketing</strong> — measuring campaigns that bring people here, [tool names].
          </li>
        </ul>
      </Reveal>

      {/* Your choices */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Your choices
        </h3>
        <p>
          You can accept or reject non-essential cookies through the banner, change your choice at any time at [link], and clear or block cookies in your browser settings.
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
            className="text-indigo font-medium underline underline-offset-2 hover:text-navy transition-colors"
          >
            halo@kepiai.co
          </a>
        </p>
      </Reveal>
    </LegalPageLayout>
  );
}
