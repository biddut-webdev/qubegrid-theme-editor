"use client";

import { useState } from "react";
import { safeImageSrc } from "@/lib/preview-safety";

type StoreImageProps = {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
};

export function StoreImage({ src, alt, className = "", fallbackLabel = "Morrow & Moss botanical illustration" }: StoreImageProps) {
  const safeSrc = safeImageSrc(src);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!safeSrc || failedSrc === safeSrc) {
    return (
      <div className={`${className} store-image-fallback`} role="img" aria-label={alt || fallbackLabel}>
        <span className="fallback-sun" />
        <span className="fallback-stem" />
        <span className="fallback-leaf fallback-leaf-one" />
        <span className="fallback-leaf fallback-leaf-two" />
        <span className="fallback-vase" />
      </div>
    );
  }

  return (
    // Arbitrary merchant-provided URLs are intentionally rendered without Next image optimization.
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} src={safeSrc} alt={alt} loading="lazy" onError={() => setFailedSrc(safeSrc)} />
  );
}
