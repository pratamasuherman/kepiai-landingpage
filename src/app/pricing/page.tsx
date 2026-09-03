import type { Metadata } from "next";
import { PricingPageClient } from "@/components/pricing/pricing-page-client";

export const metadata: Metadata = {
  title: "Pricing — One plan for everything it takes off your plate.",
  description:
    "The tools, the exports, the hours, the night before the meeting. One plan covers all of it.",
  openGraph: {
    title: "Pricing | Kepiai",
    description:
      "The tools, the exports, the hours, the night before the meeting. One plan covers all of it.",
    url: "/pricing",
    siteName: "Kepiai",
    type: "website",
    locale: "id_ID",
  },
};

export default function PricingPage() {
  return <PricingPageClient />;
}
