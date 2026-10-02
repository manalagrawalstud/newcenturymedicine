import type { Metadata } from "next";
import CatalogGrid from "@/components/CatalogGrid";
import { products, categories } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse the full range of homeopathic medicines from New Century Medicine — tonics, fever care, digestive care, skin care, women's care and more.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <section className="section relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-mesh-herb opacity-70" />
      <div className="container-page">
        <p className="eyebrow">Catalogue</p>
        <h1 className="mt-2 text-4xl font-bold text-herb-900 dark:text-white">
          Our <span className="text-gradient">Products</span>
        </h1>
        <p className="mt-3 max-w-2xl text-herb-700 dark:text-herb-200">
          A complete range of homeopathic medicines crafted for everyday family wellness. Filter by
          category or search to find what you need.
        </p>
        <div className="mt-10">
          <CatalogGrid products={products} categories={categories} />
        </div>
      </div>
    </section>
  );
}
