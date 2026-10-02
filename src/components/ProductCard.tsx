import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import AmazonIcon from "@/components/AmazonIcon";

export default function ProductCard({ product }: { product: Product }) {
  const amazonTargetUrl =
    product.amazonUrl ||
    `https://www.amazon.in/s?k=New+Century+Medicine+${encodeURIComponent(product.name)}`;

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl glass shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-herbal-mint/60 hover:shadow-glow">
      {/* gradient glow that fades in on hover */}
      <span className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-herbal-mint/15 via-transparent to-gold-400/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Image click goes to product page */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-square overflow-hidden bg-white/40 dark:bg-white/5 block"
        aria-label={`View ${product.name}`}
      >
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
        {product.amazonUrl && (
          <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#232f3e] px-2.5 py-1 text-[11px] font-bold text-[#ff9900] shadow-sm border border-[#ff9900]/30 backdrop-blur-sm dark:bg-black/85">
            <AmazonIcon className="h-3 w-3 fill-[#ff9900] shrink-0" />
            <span>Amazon</span>
          </span>
        )}
        {/* shimmer sweep across the image on hover */}
        <span className="shimmer-sweep absolute inset-0" />
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <Link href={`/products/${product.slug}`} className="block">
          <h3 className="text-sm sm:text-base font-semibold text-herb-900 transition-colors hover:text-herbal-teal dark:text-white dark:hover:text-herbal-mint">
            {product.name}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-herb-600 line-clamp-2 dark:text-herb-300">
            {product.tagline}
          </p>
        </Link>

        <div className="mt-2 text-[11px] sm:text-xs text-herb-500 dark:text-herb-400">
          <span>{product.form}{product.size && !product.size.startsWith("[") ? ` · ${product.size}` : ""}</span>
        </div>

        {/* Action strip: [ Buy ] on Amazon + Details → */}
        <div className="mt-auto pt-3.5 flex items-center justify-between gap-3 border-t border-sand/70 dark:border-white/10">
          <a
            href={amazonTargetUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={`Buy ${product.name} on Amazon`}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF9900] to-[#FF8800] px-3.5 py-1.5 text-xs font-bold text-gray-950 shadow-[0_2px_12px_rgba(255,148,0,0.38)] border border-[#d77d00]/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_18px_rgba(255,148,0,0.55)] active:scale-95"
          >
            <AmazonIcon className="h-3.5 w-3.5 fill-gray-950 shrink-0" />
            <span>Buy</span>
          </a>

          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#e5a93c] hover:text-herb-900 dark:hover:text-white transition-colors"
          >
            <span>Details</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
