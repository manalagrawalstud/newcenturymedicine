"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company } from "@/lib/company";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/symptoms", label: "Symptoms" },
  { href: "/about", label: "About Us" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/40 bg-cream/70 shadow-card backdrop-blur-xl"
          : "border-b border-transparent bg-cream/30 backdrop-blur-md"
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/logo.png"
            alt={`${company.name} logo`}
            width={132}
            height={48}
            priority
            className="h-9 w-auto transition-transform duration-300 group-hover:scale-105"
          />
          <span className="hidden text-sm font-semibold text-herb-800 sm:block">
            {company.name}
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`group relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                isActive(l.href) ? "text-herb-800" : "text-herb-700 hover:text-herb-900"
              }`}
            >
              {l.label}
              <span
                className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-herb-500 to-herbal-teal transition-all duration-300 ${
                  isActive(l.href) ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                }`}
              />
            </Link>
          ))}
          <a
            href={`https://wa.me/${company.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group btn-gold ml-2 shimmer-sweep"
          >
            Enquire
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-herb-700 transition hover:bg-herb-50 md:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform duration-300" style={{ transform: open ? "rotate(90deg)" : "none" }}>
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="animate-fade-in border-t border-white/40 bg-cream/90 backdrop-blur-xl md:hidden">
          <div className="container-page flex flex-col py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive(l.href) ? "bg-herb-100 text-herb-800" : "text-herb-700 hover:bg-herb-50"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={`https://wa.me/${company.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-2"
            >
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
