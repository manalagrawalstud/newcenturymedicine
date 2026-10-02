"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  name: string;
  primary: string; // front image
  gallery: string[]; // side / back / box images
};

export default function ProductGallery({ name, primary, gallery }: Props) {
  const images = [primary, ...gallery];
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      <div className="group relative aspect-square overflow-hidden rounded-2xl glass shadow-card">
        <span className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-herbal-mint/15 via-transparent to-gold-400/10" />
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${name} ${i === 0 ? "front" : "view " + i}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={i === 0}
            className={`object-contain p-6 transition-all duration-500 ease-out ${
              active === i ? "scale-100 opacity-100" : "scale-95 opacity-0"
            }`}
          />
        ))}
        <span className="shimmer-sweep absolute inset-0" />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-3 sm:grid-cols-6">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              className={`relative aspect-square overflow-hidden rounded-xl border bg-white/70 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 dark:bg-herb-900/60 ${
                active === i
                  ? "border-herbal-teal ring-2 ring-herbal-mint/60 shadow-glow"
                  : "border-sand hover:border-herb-300 dark:border-herb-800/80 dark:hover:border-herbal-mint"
              }`}
            >
              <Image
                src={src}
                alt={`${name} thumbnail ${i + 1}`}
                fill
                sizes="80px"
                className="object-contain p-1.5"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
