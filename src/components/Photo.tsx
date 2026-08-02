"use client";

import { useState } from "react";

type PhotoProps = {
  /** Path under /public (e.g. "/images/hero-technician.jpg"). Drop a real file at
   *  this exact path later and the placeholder disappears automatically. */
  src: string;
  alt: string;
  /** Text shown inside the placeholder while no real file exists at `src`. */
  label?: string;
  className?: string;
  /** "cover" crops to fill (photos); "contain" keeps the whole image visible (logos). */
  fit?: "cover" | "contain";
};

export function Photo({ src, alt, label, className = "", fit = "cover" }: PhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-light to-surface-alt text-center ${className}`}
      >
        <span className="text-3xl" aria-hidden>
          🖼️
        </span>
        <span className="px-4 text-xs font-medium text-slate-400">{label ?? alt}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"} ${className}`}
    />
  );
}
