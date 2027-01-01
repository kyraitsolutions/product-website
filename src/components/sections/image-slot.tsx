import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";

import { cn } from "@/lib/utils";
import { Illustration, illustrationFor } from "./illustrations";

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
 * every image are kept with the design files. Runs at build time (static), so no cost per visit.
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
  // No file yet: show an on-brand SVG illustration instead of an empty grey box.
  return (
    <div
      role="img"
      aria-label={image.alt}
      style={{ aspectRatio: `${image.width} / ${image.height}` }}
      className={cn(
        "relative flex w-full items-center justify-center overflow-hidden bg-linear-to-br from-ky-brand-50 via-ky-bg-surface to-ky-bg-canvas dark:from-ky-brand-950/40",
        className,
      )}
    >
      <svg aria-hidden className="absolute inset-0 size-full text-ky-border mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]">
        <defs>
          <pattern id="slot-dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.2" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#slot-dots)" />
      </svg>
      <Illustration kind={illustrationFor(image.src)} className="relative h-[86%] w-auto max-w-[92%]" />
      {process.env.NODE_ENV !== "production" && (
        <code className="absolute bottom-2 right-2 rounded bg-ky-bg-surface/90 px-2 py-0.5 text-[10px] text-ky-text-secondary">public{image.src}</code>
      )}
    </div>
  );
}
