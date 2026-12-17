import type { Metadata } from "next";
import { PageShell } from "@/components/remaining/page-shell";
import { pageAsset } from "@/lib/remaining/assets";
import { NetworkAccordions } from "./network-accordions";

export const metadata: Metadata = { title: "Macaws Infotech || Solutions || Network Security" };

export default function NetworkSecurityPage() {
  return <PageShell title="Network Security" parent={{ label: "Solutions", href: "/solutions" }}>
    <NetworkAccordions image={pageAsset("assets/images/resources/welcome-one-img-1.jpg", "Network Security")} background={pageAsset("assets/images/backgrounds/two-section-bg.jpg", "").src} />
  </PageShell>;
}
