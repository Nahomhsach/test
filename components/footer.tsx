"use client"

import Link from "next/link"
import { Instagram, Facebook, ArrowUp } from "lucide-react"

const footerLinks = {
  atelier: [
    { label: "Collections", href: "#gallery" },
    { label: "Services", href: "#services" },
    { label: "Our Story", href: "#story" },
    { label: "Events", href: "#events" },
  ],
  services: [
    { label: "Haute Couture", href: "#services" },
    { label: "Bespoke Tailoring", href: "#services" },
    { label: "Bridal", href: "#services" },
    { label: "Cultural Garments", href: "#services" },
  ],
  connect: [
    { label: "Book Consultation", href: "#booking" },
    { label: "Contact Us", href: "#booking" },
    { label: "Press Inquiries", href: "#booking" },
    { label: "Careers", href: "#booking" },
  ],
}

export function Footer() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative border-t border-border/30 pt-20 pb-10">
      <div className="noise-overlay absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <span
              className="text-2xl font-light tracking-[0.3em] text-foreground"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              BANA
            </span>
            <span
              className="block text-[8px] tracking-[0.5em] text-primary"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              LA MODE
            </span>
            <p
              className="mt-6 max-w-xs text-[11px] leading-relaxed tracking-wider text-foreground/40"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Heritage craftsmanship meets contemporary vision. Every stitch
              tells a story of elegance, culture, and uncompromising quality.
            </p>

            {/* Social */}
            <div className="mt-6 flex items-center gap-4">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center border border-border/50 text-foreground/40 transition-all duration-300 hover:border-primary hover:text-primary"
                aria-label="Instagram"
              >
                <Instagram size={14} strokeWidth={1} />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center border border-border/50 text-foreground/40 transition-all duration-300 hover:border-primary hover:text-primary"
                aria-label="Facebook"
              >
                <Facebook size={14} strokeWidth={1} />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center border border-border/50 text-foreground/40 transition-all duration-300 hover:border-primary hover:text-primary"
                aria-label="X"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4
                className="mb-6 text-[10px] tracking-[0.3em] text-primary/60"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {title.toUpperCase()}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[11px] tracking-wider text-foreground/40 transition-colors duration-300 hover:text-primary"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/20 pt-8 sm:flex-row">
          <p
            className="text-[10px] tracking-wider text-foreground/30"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            &copy; 2026 Bana La Mode. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-[10px] tracking-wider text-foreground/30 transition-colors hover:text-foreground/50"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-[10px] tracking-wider text-foreground/30 transition-colors hover:text-foreground/50"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Terms of Service
            </Link>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[10px] tracking-wider text-foreground/30 transition-colors hover:text-primary"
            aria-label="Back to top"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            BACK TO TOP
            <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  )
}
