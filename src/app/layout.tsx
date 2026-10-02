import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: `${company.name} | Homeopathic Medicine Manufacturer`,
    template: `%s | ${company.name}`,
  },
  description: company.about,
  keywords: [
    "homeopathic medicine",
    "homeopathy manufacturer",
    "New Century Medicine",
    "Indore",
    "AYUSH",
    "GMP",
  ],
  openGraph: {
    type: "website",
    siteName: company.name,
    title: `${company.name} | Homeopathic Medicine Manufacturer`,
    description: company.about,
    url: company.url,
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary",
    title: `${company.name} | Homeopathic Medicine Manufacturer`,
    description: company.about,
    images: ["/logo.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('ncm_theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(s==='dark'||(!s&&d)){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
