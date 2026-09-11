"use client";

import { useState } from "react";
import { canLoadAsset, type AtelierImageAsset } from "@/lib/atelier/assets";

export interface AtelierArtworkProps {
  asset: AtelierImageAsset;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}

/** Static HTML fallback survives pending delivery, blocked images and load errors. */
export function AtelierArtwork({ asset, className = "", priority = false, decorative = false }: AtelierArtworkProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const ready = canLoadAsset(asset) && failedSrc !== asset.src;
  return (
    <div
      className={`atelier-artwork ${className}`}
      style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
      data-asset-state={ready ? "ready" : failedSrc === asset.src ? "error" : "pending"}
      aria-hidden={decorative || undefined}
    >
      {ready ? (
        <img
          src={asset.src}
          alt={decorative ? "" : asset.alt}
          width={asset.width}
          height={asset.height}
          loading={priority ? "eager" : "lazy"}
          {...{fetchpriority: priority ? "high" : "auto"}}
          decoding="async"
          onError={() => setFailedSrc(asset.src)}
        />
      ) : (
        <div className="atelier-artwork-fallback">
          <span className="atelier-paper-mark" aria-hidden="true" />
          <span className="atelier-kicker">From the sketchbook</span>
          <span className="font-heading text-xl">Artwork unavailable</span>
          {!decorative && <span className="sr-only">Artwork description: {asset.alt}. No illustration is loaded.</span>}
        </div>
      )}
    </div>
  );
}
