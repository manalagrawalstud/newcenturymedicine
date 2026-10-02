import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import ProductCard from "@/components/ProductCard";
import EnquiryForm from "@/components/EnquiryForm";
import AmazonIcon from "@/components/AmazonIcon";
import { products, getProduct } from "@/lib/products";
import { company } from "@/lib/company";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProduct(params.slug);
  if (!product) return { title: "Product not found" };

  const symptomList = product.symptoms.slice(0, 5).join(", ");
  const keywords = [
    product.name,
    product.category,
    ...product.symptoms,
    ...product.ingredients.map((i) => i.name),
    "homeopathic medicine",
    "homeopathy India",
    "New Century Medicine Indore",
  ];

  return {
    title: product.seoTitle,
    description: product.metaDescription,
    keywords: keywords,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.seoTitle,
      description: product.metaDescription,
      images: [product.image],
      type: "website",
      url: `${company.url}/products/${product.slug}`,
      siteName: company.name,
    },
    twitter: {
      card: "summary_large_image",
      title: product.seoTitle,
      description: product.metaDescription,
      images: [product.image],
    },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  // High-authority Schema.org Medical & Product JSON-LD for Google rich snippets
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${company.url}/products/${product.slug}#product`,
        name: product.name,
        description: product.metaDescription,
        image: `${company.url}${product.image}`,
        category: product.category,
        brand: {
          "@type": "Brand",
          name: company.name,
        },
        manufacturer: {
          "@type": "Organization",
          name: company.name,
          url: company.url,
        },
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceCurrency: "INR",
          url: `${company.url}/products/${product.slug}`,
          seller: {
            "@type": "Organization",
            name: company.name,
          },
        },
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${company.url}/products/${product.slug}#medical`,
        name: product.name,
        about: {
          "@type": "MedicalCondition",
          name: product.category,
          possibleTreatment: {
            "@type": "MedicalTherapy",
            name: product.name,
            indication: product.indications,
            adverseOutcome: "Non-habit forming, no known adverse side effects under standard homeopathic dosage",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: company.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Products",
            item: `${company.url}/products`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            item: `${company.url}/products/${product.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <article className="section relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 -z-10 h-[60vh] bg-mesh-herb opacity-60" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container-page">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-herb-600 dark:text-herb-400">
          <Link href="/" className="hover:text-herb-900 dark:hover:text-white transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-herb-900 dark:hover:text-white transition-colors">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-herb-900 dark:text-white font-semibold">{product.name}</span>
        </nav>

        {/* Hero Section of Product */}
        <div className="grid gap-10 lg:grid-cols-2 items-start">
          <ProductGallery name={product.name} primary={product.image} gallery={product.gallery} />

          <div className="animate-fade-up">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-gradient-to-r from-herb-600 to-herbal-teal px-3 py-1 text-xs font-semibold text-white shadow-sm">
                {product.category}
              </span>
              <span className="rounded-full glass px-3 py-1 text-xs font-medium text-herb-700 dark:text-herb-200">
                AYUSH Licensed
              </span>
              <span className="rounded-full glass px-3 py-1 text-xs font-medium text-herb-700 dark:text-herb-200">
                GMP Certified Unit
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold text-herb-900 dark:text-white sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-lg font-medium text-herbal-teal dark:text-herbal-mint">{product.tagline}</p>

            <dl className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 rounded-2xl glass p-4 text-sm">
              <div>
                <dt className="text-xs text-herb-500 dark:text-herb-400 uppercase tracking-wider">Dosage Form</dt>
                <dd className="font-bold text-herb-900 dark:text-white mt-0.5">{product.form}</dd>
              </div>
              <div>
                <dt className="text-xs text-herb-500 dark:text-herb-400 uppercase tracking-wider">Pack Size</dt>
                <dd className="font-bold text-herb-900 dark:text-white mt-0.5">{product.size}</dd>
              </div>
              <div>
                <dt className="text-xs text-herb-500 dark:text-herb-400 uppercase tracking-wider">Standard</dt>
                <dd className="font-bold text-herb-900 dark:text-white mt-0.5">Pharmacopoeial</dd>
              </div>
            </dl>

            {/* Target Symptoms Pills - Crucial for SEO */}
            <div className="mt-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-herb-600 dark:text-herb-300 mb-2.5">
                Target Symptoms & Relief:
              </h2>
              <div className="flex flex-wrap gap-2">
                {product.symptoms.map((symptom) => (
                  <span
                    key={symptom}
                    className="inline-flex items-center gap-1.5 rounded-full bg-herb-100/80 px-3 py-1 text-xs font-medium text-herb-800 border border-herb-200 dark:bg-herb-900/60 dark:text-herb-200 dark:border-herb-800"
                  >
                    <svg className="w-3.5 h-3.5 text-herbal-teal dark:text-herbal-mint" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {symptom}
                  </span>
                ))}
              </div>
            </div>

            <div className="prose-soft mt-6 text-herb-800 dark:text-herb-200 text-sm leading-relaxed">
              <p>{product.description}</p>
            </div>

            {/* Quick Action CTAs */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
                  `Hello New Century Medicine, I would like to order or enquire about ${product.name} (${product.size}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group btn-primary shimmer-sweep"
              >
                Order / Enquire on WhatsApp
              </a>

              {product.amazonUrl ? (
                <a
                  href={product.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn inline-flex items-center gap-2 rounded-xl bg-[#ff9900] px-5 py-3 font-bold text-gray-950 shadow-md transition-all duration-300 hover:bg-[#e68a00] hover:shadow-lg hover:-translate-y-0.5"
                >
                  <AmazonIcon className="h-4 w-4 fill-gray-950 shrink-0" />
                  <span>Buy from Amazon</span>
                </a>
              ) : (
                <a
                  href={`https://www.amazon.in/s?k=New+Century+Medicine+${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn inline-flex items-center gap-2 rounded-xl border border-sand bg-cream/80 px-5 py-3 text-xs font-semibold text-herb-700 transition-colors hover:border-[#ff9900] hover:text-[#b36b00] dark:border-herb-800 dark:bg-herb-950/60 dark:text-herb-300"
                >
                  <AmazonIcon className="h-3.5 w-3.5 fill-[#ff9900] shrink-0" />
                  <span>Search on Amazon</span>
                </a>
              )}
              <Link href="/contact" className="btn-outline">
                Contact Desk
              </Link>
            </div>
          </div>
        </div>

        {/* Detailed Clinical Sections Grid */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Clinical Indications */}
          <div className="rounded-3xl glass p-6 sm:p-8 shadow-card">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-herb-500 to-herbal-teal text-white shadow-glow">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <h2 className="text-xl font-bold text-herb-900 dark:text-white">Therapeutic Indications</h2>
            </div>
            <ul className="mt-5 space-y-3">
              {product.indications.map((ind) => (
                <li key={ind} className="flex items-start gap-3 text-sm text-herb-800 dark:text-herb-200">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-herbal-teal dark:bg-herbal-mint" />
                  <span>{ind}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-herb-700 dark:text-herb-300">
              Formulation Action
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-herb-700 dark:text-herb-300">
              {product.fullDescription}
            </p>
          </div>

          {/* Active Ingredients & Function Table */}
          <div className="rounded-3xl glass p-6 sm:p-8 shadow-card">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 text-herb-900 shadow-glow">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </span>
              <h2 className="text-xl font-bold text-herb-900 dark:text-white">Key Active Ingredients</h2>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-white/60 dark:border-white/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-herb-100/70 dark:bg-herb-900/80 text-xs font-bold uppercase tracking-wider text-herb-800 dark:text-herb-200">
                  <tr>
                    <th className="p-3.5">Botanical / Potency</th>
                    <th className="p-3.5">Medicinal Function</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/60 dark:divide-white/10 bg-white/40 dark:bg-black/20">
                  {product.ingredients.map((ing) => (
                    <tr key={ing.name} className="hover:bg-white/60 dark:hover:bg-white/5 transition-colors">
                      <td className="p-3.5 font-bold text-herb-900 dark:text-white whitespace-nowrap">{ing.name}</td>
                      <td className="p-3.5 text-herb-700 dark:text-herb-300 text-xs leading-relaxed">{ing.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Dosage Box */}
            <div className="mt-6 rounded-2xl bg-gradient-to-r from-herb-50 to-cream dark:from-[#112417] dark:to-[#0c1810] border border-herb-200/80 dark:border-herb-800/80 p-4">
              <div className="flex items-start gap-2.5">
                <svg className="w-5 h-5 text-herbal-teal dark:text-herbal-mint flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-herb-800 dark:text-herb-200">
                    Recommended Dosage & Administration
                  </h4>
                  <p className="mt-1 text-sm font-medium text-herb-800 dark:text-herb-300">{product.dosage}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Distributor & Customer Enquiry Form */}
        <div className="mt-16 grid gap-8 rounded-3xl glass p-6 shadow-card sm:p-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <span className="eyebrow">Direct Manufacturing Desk</span>
            <h2 className="mt-2 text-2xl font-bold text-herb-900 dark:text-white">Enquire about {product.name}</h2>
            <p className="mt-2 text-sm text-herb-700 dark:text-herb-300 leading-relaxed">
              Available for wholesale distribution, retail medical store stocking, clinic supply, and individual order delivery across India. Send us your requirement below.
            </p>
            <div className="mt-6 space-y-2 text-xs text-herb-600 dark:text-herb-400">
              <p>✔ AYUSH License & GMP Batch Certificate supplied on request.</p>
              <p>✔ Safe packaging for break-free pan-India transit.</p>
            </div>
          </div>
          <EnquiryForm productName={product.name} />
        </div>

        {/* Related Formulations in Same Category */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between">
              <div>
                <span className="eyebrow">Explore More</span>
                <h2 className="text-2xl font-bold text-herb-900">Related {product.category} Formulations</h2>
              </div>
              <Link href="/products" className="text-sm font-semibold text-herbal-teal hover:underline hidden sm:block">
                View All Products →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
