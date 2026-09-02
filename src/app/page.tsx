import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { Solutions } from "@/components/home/solutions";
import { Closing } from "@/components/home/closing";

export const metadata: Metadata = {
  title: "Kepiai — Automated social analytics in capybara mode",
  description:
    "Data is scattered, and it is stressing everyone out. Kepiai unifies channels, content, audience, campaigns, community, and competitors into automated, presentation-ready reports.",
  openGraph: {
    title: "Kepiai — Automated social analytics in capybara mode",
    description:
      "Data is scattered, and it is stressing everyone out. Kepiai unifies channels, content, audience, campaigns, community, and competitors into automated, presentation-ready reports.",
    url: "https://kepiai.com",
    siteName: "Kepiai",
    type: "website",
    locale: "id_ID",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Solutions />
      <Closing />
    </>
  );
}
