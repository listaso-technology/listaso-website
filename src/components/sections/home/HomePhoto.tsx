import Image from "next/image";
import type { HomePhoto as Photo } from "@/content/media/home";

/** Pre-generated 3:2 WebP widths for the static export, with descriptive alt text. */
export function HomePhoto({ photo, sizes, className }: { photo: Photo; sizes: string; className?: string }) {
  return (
    <picture className="absolute inset-0">
      <source
        type="image/webp"
        srcSet={[640, 960, 1440].map((width) => `${photo.base}-${width}.webp ${width}w`).join(", ")}
        sizes={sizes}
      />
      <Image
        src={`${photo.base}-960.webp`}
        fill
        alt={photo.alt}
        sizes={sizes}
        loading="lazy"
        style={{ objectPosition: photo.position }}
        className={`object-cover ${className ?? ""}`}
      />
    </picture>
  );
}
