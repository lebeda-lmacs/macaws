import { existsSync } from "node:fs";
import { join } from "node:path";
import manifest from "./assets.json";

export type PageAsset = { src: string; width: number; height: number; alt: string };

// Server-side only. All manifest originals are installed under public/assets/images.
// Retain the prior fallback for an incomplete checkout; verification audits originals.
export function pageAsset(path: string, alt: string): PageAsset {
  const entry = manifest[path as keyof typeof manifest];
  if (!entry) throw new Error(`Unknown page asset: ${path}`);
  return {
    src: existsSync(join(process.cwd(), "public", path)) ? `/${path}` : entry.placeholder,
    width: entry.width,
    height: entry.height,
    alt,
  };
}
