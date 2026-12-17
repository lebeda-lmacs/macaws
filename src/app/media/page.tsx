import type { Metadata } from "next";
import { PageShell, PatternSection } from "@/components/remaining/page-shell";
import { ImageGallery } from "@/components/remaining/image-gallery";
import { pageAsset } from "@/lib/remaining/assets";

export const metadata: Metadata = { title: "Macaws Infotech || Media" };

export default function MediaPage() {
  // The PHP deliberately repeats the three source images across nine positions.
  const items = Array.from({ length: 9 }, (_, index) => {
    const number = index % 3 + 1;
    const asset = pageAsset(`assets/images/gallery/gallery-img-1-${number}.jpg`, `Media gallery image ${number}`);
    return { thumbnail: asset, full: asset };
  });
  return <PageShell title="Media" banner="media-banner.jpg"><PatternSection><div className="site-container"><ImageGallery items={items} /></div></PatternSection></PageShell>;
}
