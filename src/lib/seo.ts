import type { Metadata } from "next";
import { company } from "@/lib/company";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
};

/** Build consistent page-level metadata with canonical URL and social tags. */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = "/logo.png",
}: PageMetadataInput): Metadata {
  const canonicalUrl = `${company.url}${path}`;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: company.name,
      title: `${title} | ${company.name}`,
      description,
      url: canonicalUrl,
      images: [image],
    },
    twitter: {
      card: "summary",
      title: `${title} | ${company.name}`,
      description,
      images: [image],
    },
  };
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

/** Build Schema.org BreadcrumbList JSON-LD for Google search rich breadcrumbs. */
export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${company.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
