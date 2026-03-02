"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "Collections", href: "#gallery" },
  { label: "Services", href: "#services" },
  { label: "Our Story", href: "#story" },
  { label: "Events", href: "#events" },
  { label: "Book", href: "#booking" },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 60)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          isScrolled
            ? "glass py-3"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Logo */}
          <Link href="/" className="group relative z-10">
            <span
              className="font-[var(--font-cormorant)] text-2xl font-light tracking-[0.3em] text-foreground transition-colors duration-300 group-hover:text-primary lg:text-3xl"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              BANA
            </span>
            <span
              className="block font-[var(--font-montserrat)] text-[9px] tracking-[0.5em] text-primary"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              LA MODE
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-10 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group relative"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                <span className="text-xs font-light tracking-[0.2em] text-foreground/70 transition-colors duration-300 group-hover:text-primary">
                  {link.label.toUpperCase()}
                </span>
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA */}
          <Link
            href="#booking"
            className="hidden border border-primary/30 px-6 py-2.5 text-xs font-light tracking-[0.2em] text-primary transition-all duration-500 hover:border-primary hover:bg-primary hover:text-primary-foreground lg:block"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            APPOINTMENT
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="relative z-10 text-foreground lg:hidden"
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-background transition-all duration-700 lg:hidden ${
          isMobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className="text-3xl font-light tracking-[0.15em] text-foreground transition-all duration-300 hover:text-primary"
              style={{
                fontFamily: "var(--font-cormorant)",
                transitionDelay: `${i * 80}ms`,
                opacity: isMobileOpen ? 1 : 0,
                transform: isMobileOpen ? "translateY(0)" : "translateY(20px)",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#booking"
            onClick={() => setIsMobileOpen(false)}
            className="mt-4 border border-primary/30 px-8 py-3 text-sm tracking-[0.2em] text-primary transition-all duration-500 hover:bg-primary hover:text-primary-foreground"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            BOOK NOW
          </Link>
        </div>
      </div>
    </>
  )
}
