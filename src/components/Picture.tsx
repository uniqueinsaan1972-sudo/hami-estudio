import type { ImageAsset } from "../data/types";
import { ArchScene } from "./ArchScene";

const WIDTHS = [480, 960, 1600];

interface Props {
  image?: ImageAsset;
  variant?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** alt used for the placeholder artwork (decorative by default) */
  fallbackLabel?: string;
}

/** Responsive AVIF/WebP picture. Falls back to original architectural artwork when no photo exists yet. */
export function Picture({ image, variant = 0, sizes = "100vw", priority = false, className, fallbackLabel }: Props) {
  if (!image) return <ArchScene variant={variant} className={className} label={fallbackLabel} />;
  const base = image.src.replace(/\.(jpe?g|png)$/i, "");
  const set = (ext: string) => WIDTHS.map((w) => `${base}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        className={className}
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        {...(priority ? ({ fetchpriority: "high" } as Record<string, string>) : {})}
      />
    </picture>
  );
}
