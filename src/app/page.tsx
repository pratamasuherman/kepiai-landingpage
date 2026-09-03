import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { Solutions } from "@/components/home/solutions";
import { Closing } from "@/components/home/closing";

export const metadata: Metadata = {
  title: "Kepiai — We go hard on social analytics for your KPI",
  description:
    "Data is scattered, and it is stressing everyone out. Kepiai unifies channels, content, audience, campaigns, community, and competitors into automated, presentation-ready reports.",
  openGraph: {
    title: "Kepiai — We go hard on social analytics for your KPI",
    description:
      "Data is scattered, and it is stressing everyone out. Kepiai unifies channels, content, audience, campaigns, community, and competitors into automated, presentation-ready reports.",
    url: "/",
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
