import type { Metadata } from "next";
import { PageShell, PatternSection } from "@/components/remaining/page-shell";
import { pageAsset } from "@/lib/remaining/assets";
import partners from "@/lib/remaining/partners.json";
import { PartnerGrid } from "./partner-grid";

export const metadata: Metadata = { title: "Macaws Infotech || Technology Partners" };

export default function TechnologyPartnersPage() {
  return <PageShell title="Technology Partners" banner="industry-banner.jpg"><PatternSection><div className="site-container">
    <PartnerGrid partners={partners.map((partner) => ({ ...partner, image: pageAsset(partner.logo, partner.name) }))} />
  </div></PatternSection></PageShell>;
}
