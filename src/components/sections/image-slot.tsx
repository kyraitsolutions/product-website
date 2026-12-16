import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";

import { cn } from "@/lib/utils";

export type ImageData = {
  /** Path inside /public, e.g. "/images/home/hero.webp". */
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * Shows the image once the file exists in /public. Until then it shows a tidy placeholder
 * with the expected path, so designers know exactly which file to drop in. The prompts for
 * every image are in IMAGE-PROMPTS.md. Runs at build time (static), so no cost per visit.
 */
export function ImageSlot({ image, className, priority, sizes }: { image: ImageData; className?: string; priority?: boolean; sizes?: string }) {
  const exists = existsSync(path.join(process.cwd(), "public", image.src));
  if (exists) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
        className={cn("h-auto w-full", className)}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={image.alt}
      style={{ aspectRatio: `${image.width} / ${image.height}` }}
      className={cn(
        "relative flex w-full flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-ky-primary-subtle via-ky-bg-surface-sunken to-ky-bg-surface text-center",
        className,
      )}
    >
      <div aria-hidden className="ky-grid-bg absolute inset-0 opacity-60" />
      <ImageIcon className="relative size-8 text-ky-primary-text/70" aria-hidden />
      <p className="relative max-w-[80%] text-sm font-medium text-ky-text-secondary">{image.alt}</p>
      {process.env.NODE_ENV !== "production" && (
        <code className="relative rounded bg-ky-bg-surface px-2 py-0.5 text-[11px] text-ky-text-secondary">public{image.src}</code>
      )}
    </div>
  );
}
