import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { LegalPageLayout } from "@/components/legal/legal-page-layout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Kepiai — commercial terms, platform usage, ownership, and responsibilities.",
  openGraph: {
    title: "Terms of Service | Kepiai",
    description:
      "Terms of Service for Kepiai — commercial terms, platform usage, ownership, and responsibilities.",
    url: "https://kepiai.com/terms",
    siteName: "Kepiai",
    type: "website",
    locale: "id_ID",
  },
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      lastUpdated="1 September 2026"
      notice="Draft for legal review. Commercial terms must match the signed contract template before publication."
    >
      {/* The service */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          The service
        </h3>
        <p>
          Kepiai is a managed analytics service. It combines a proprietary analytics platform with delivery support from Kepiai personnel. Scope, channels, seats and analyst involvement are set out in your plan or your signed scope of work.
        </p>
      </Reveal>

      {/* Subscription and payment */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Subscription and payment
        </h3>
        <p>
          Plans are billed monthly. Annual commitment pricing requires a minimum term of twelve months. Invoices are payable within [x] days. Prices are quoted in IDR and exclude applicable taxes.
        </p>
      </Reveal>

      {/* Your responsibilities */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Your responsibilities
        </h3>
        <p>
          You confirm you are authorised to connect the social accounts you nominate, and that doing so does not breach the terms of those platforms. You are responsible for keeping user access within your organisation secure.
        </p>
      </Reveal>

      {/* Ownership */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Ownership
        </h3>
        <p>
          Your data remains yours. Reports and analysis produced for you are yours to use. The Kepiai platform, engine, methodology and templates remain the property of Kepiai.
        </p>
      </Reveal>

      {/* Availability and platform dependency */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Availability and platform dependency
        </h3>
        <p>
          Parts of the service depend on third-party platform APIs. Where a platform changes, restricts or removes access to data, we will tell you and work on an alternative, but we cannot guarantee continuity of data a platform stops providing.
        </p>
      </Reveal>

      {/* Confidentiality */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Confidentiality
        </h3>
        <p>
          Each party will keep the other&apos;s confidential information confidential. We will not identify you as a client publicly without your written consent.
        </p>
      </Reveal>

      {/* Limitation of liability */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Limitation of liability
        </h3>
        <p>
          Analysis and recommendations are provided to support your decisions, not to replace them. Our aggregate liability is limited to the fees paid in the [x] months preceding the claim.
        </p>
      </Reveal>

      {/* Termination */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Termination
        </h3>
        <p>
          Either party may terminate with [x] days written notice, subject to any minimum term. On termination we will return or delete your data on request.
        </p>
      </Reveal>

      {/* Governing law */}
      <Reveal>
        <h3 className="font-sora font-bold text-navy text-xl mb-3">
          Governing law
        </h3>
        <p>
          These terms are governed by the laws of the Republic of Indonesia.
        </p>
      </Reveal>
    </LegalPageLayout>
  );
}
