import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl glass shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-herbal-mint/60 hover:shadow-glow"
    >
      {/* gradient glow that fades in on hover */}
      <span className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-herbal-mint/15 via-transparent to-gold-400/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative aspect-square overflow-hidden bg-white/40">
        <Image
          src={product.image}
          alt={`${product.name} front pack`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-1"
        />
        <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-herb-600 to-herbal-teal px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
          {product.category}
        </span>
        {/* shimmer sweep across the image on hover */}
        <span className="shimmer-sweep absolute inset-0" />
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <h3 className="text-sm sm:text-base font-semibold text-herb-900 transition-colors group-hover:text-herbal-teal">
          {product.name}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-herb-600 line-clamp-2">{product.tagline}</p>
        <div className="mt-auto flex items-center justify-between pt-3 sm:pt-4 text-[11px] sm:text-xs text-herb-500">
          <span>{product.form}{product.size && !product.size.startsWith("[") ? ` · ${product.size}` : ""}</span>
          <span className="font-semibold text-herb-700 transition-all duration-300 group-hover:translate-x-1 group-hover:text-herbal-teal">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
