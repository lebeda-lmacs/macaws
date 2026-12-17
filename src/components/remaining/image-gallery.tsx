"use client";

import Image from "next/image";
import { useState } from "react";
import { FiSearch, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import type { PageAsset } from "@/lib/remaining/assets";
import { Reveal } from "@/components/reveal";
import { PageDialog } from "./dialog";
import styles from "./pages.module.css";

export type GalleryItem = { thumbnail: PageAsset; full: PageAsset };

export function ImageGallery({ items, single = false }: { items: GalleryItem[]; single?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const active = selected === null ? null : items[selected];
  const step = (offset: number) => setSelected((index) => index === null ? null : (index + offset + items.length) % items.length);
  return <>
    <div className={single ? styles.singleGallery : styles.galleryGrid}>
      {items.map((item, index) => <Reveal key={index}>
        <button type="button" className={styles.galleryTile} aria-label={`Open ${item.thumbnail.alt}${single ? "" : ` (${index + 1} of ${items.length})`}`} onClick={() => setSelected(index)}>
          <Image {...item.thumbnail} alt={item.thumbnail.alt} sizes={single ? "(min-width: 992px) 600px, 100vw" : "(min-width: 768px) 33vw, 100vw"} />
          <span className={styles.gallerySearch}><FiSearch aria-hidden="true" /></span>
        </button>
      </Reveal>)}
    </div>
    {active && <PageDialog label={active.full.alt} gallery onClose={() => setSelected(null)} onKeyDown={(event) => {
      if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
      if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
    }}>
      <button className={styles.fullImage} type="button" aria-label="Close image" onClick={() => setSelected(null)}><Image {...active.full} alt={active.full.alt} sizes="90vw" /></button>
      {items.length > 1 && <div className={styles.galleryControls}>
        <button type="button" aria-label="Previous image" onClick={() => step(-1)}><FiChevronLeft aria-hidden="true" /></button>
        <span aria-live="polite">{selected! + 1} / {items.length}</span>
        <button type="button" aria-label="Next image" onClick={() => step(1)}><FiChevronRight aria-hidden="true" /></button>
      </div>}
    </PageDialog>}
  </>;
}
