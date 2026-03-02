"use client"

import { useState, useCallback } from "react"
import Image from "next/image"
import { useScrollReveal } from "@/hooks/use-scroll-animations"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const categories = ["All", "Evening Wear", "Bridal", "Cultural", "Bespoke Suits", "Accessories"]

const galleryItems = [
  {
    src: "/images/gallery-1.jpg",
    title: "Midnight Sonata",
    category: "Evening Wear",
    fabric: "Italian Silk Charmeuse",
    description: "A symphony of dark elegance, hand-draped and sculpted to perfection with over 200 hours of meticulous craftsmanship.",
  },
  {
    src: "/images/gallery-2.jpg",
    title: "Eternal Grace",
    category: "Bridal",
    fabric: "French Chantilly Lace & Mikado Silk",
    description: "A timeless bridal masterpiece adorned with hand-sewn crystal beadwork, reflecting light like captured starlight.",
  },
  {
    src: "/images/gallery-3.jpg",
    title: "Heritage Luxe",
    category: "Cultural",
    fabric: "Hand-woven Kente & Gold Thread",
    description: "A modern interpretation of ancestral elegance, blending traditional weaving techniques with contemporary haute couture silhouettes.",
  },
  {
    src: "/images/gallery-4.jpg",
    title: "The Sovereign",
    category: "Bespoke Suits",
    fabric: "Super 200s Wool & Cashmere",
    description: "Precision-tailored for the discerning gentleman, featuring hand-rolled lapels and invisible stitching throughout.",
  },
  {
    src: "/images/gallery-5.jpg",
    title: "Crimson Reverie",
    category: "Evening Wear",
    fabric: "Duchess Satin & Gold Embroidery",
    description: "A bold statement of refined power, featuring hand-embroidered gold motifs cascading down flowing crimson satin.",
  },
  {
    src: "/images/gallery-6.jpg",
    title: "Golden Hour",
    category: "Accessories",
    fabric: "18K Gold & Italian Leather",
    description: "Curated luxury accessories handcrafted by master artisans, designed to complement the Bana La Mode aesthetic.",
  },
]

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [titleRef, titleRevealed] = useScrollReveal<HTMLDivElement>()
  const [gridRef, gridRevealed] = useScrollReveal<HTMLDivElement>()

  const filtered = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory)

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index)
    document.body.style.overflow = "hidden"
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
    document.body.style.overflow = ""
  }, [])

  const navigateLightbox = useCallback(
    (direction: number) => {
      if (lightboxIndex === null) return
      const newIndex = (lightboxIndex + direction + filtered.length) % filtered.length
      setLightboxIndex(newIndex)
    },
    [lightboxIndex, filtered.length]
  )

  return (
    <section id="gallery" className="relative py-24 lg:py-32">
      <div className="noise-overlay absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Title */}
        <div
          ref={titleRef}
          className="mb-16 text-center"
          style={{
            opacity: titleRevealed ? 1 : 0,
            transform: titleRevealed ? "translateY(0)" : "translateY(40px)",
            transition: "all 1s ease",
          }}
        >
          <span
            className="mb-4 block text-[10px] tracking-[0.5em] text-primary"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            OUR COLLECTIONS
          </span>
          <h2
            className="mb-4 text-4xl font-light tracking-[0.05em] text-foreground sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Couture Gallery
          </h2>
          <div className="mx-auto h-px w-16 bg-primary/40" />
        </div>

        {/* Filter */}
        <div
          className="mb-12 flex flex-wrap items-center justify-center gap-3 lg:gap-6"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-4 py-2 text-[10px] tracking-[0.2em] transition-all duration-500 ${
                activeCategory === cat
                  ? "text-primary"
                  : "text-foreground/40 hover:text-foreground/70"
              }`}
            >
              {cat.toUpperCase()}
              {activeCategory === cat && (
                <span className="absolute bottom-0 left-1/2 h-px w-full -translate-x-1/2 bg-primary animate-line-reveal" />
              )}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          style={{
            opacity: gridRevealed ? 1 : 0,
            transform: gridRevealed ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease",
          }}
        >
          {filtered.map((item, i) => (
            <button
              key={item.title}
              onClick={() => openLightbox(i)}
              className="group relative aspect-[3/4] cursor-pointer overflow-hidden text-left"
              style={{
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-background/0 transition-all duration-500 group-hover:bg-background/60" />

              {/* Content on hover */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 transition-all duration-500 group-hover:opacity-100">
                <span
                  className="mb-1 text-[9px] tracking-[0.3em] text-primary"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {item.category.toUpperCase()}
                </span>
                <h3
                  className="mb-2 text-2xl font-light text-foreground"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-[10px] tracking-wider text-foreground/60"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {item.fabric}
                </p>
              </div>

              {/* Corner accents */}
              <div className="absolute left-4 top-4 h-6 w-6 border-l border-t border-primary/0 transition-all duration-500 group-hover:border-primary/40" />
              <div className="absolute bottom-4 right-4 h-6 w-6 border-b border-r border-primary/0 transition-all duration-500 group-hover:border-primary/40" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
        >
          <div
            className="glass relative flex w-full max-w-5xl flex-col overflow-hidden lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            <div className="relative aspect-[3/4] w-full lg:w-3/5">
              <Image
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].title}
                fill
                className="object-cover"
              />
            </div>

            {/* Info */}
            <div className="flex flex-1 flex-col justify-center p-8 lg:p-12">
              <span
                className="mb-3 text-[9px] tracking-[0.4em] text-primary"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {filtered[lightboxIndex].category.toUpperCase()}
              </span>
              <h3
                className="mb-4 text-3xl font-light text-foreground lg:text-4xl"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {filtered[lightboxIndex].title}
              </h3>
              <div className="mb-4 h-px w-10 bg-primary/30" />
              <p
                className="mb-6 text-xs leading-relaxed tracking-wider text-foreground/50"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {filtered[lightboxIndex].description}
              </p>
              <div className="flex items-center gap-2">
                <span
                  className="text-[9px] tracking-[0.3em] text-primary/60"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  FABRIC
                </span>
                <span className="h-px flex-1 bg-border" />
              </div>
              <p
                className="mt-2 text-sm font-light text-foreground/70"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {filtered[lightboxIndex].fabric}
              </p>

              <a
                href="#booking"
                onClick={closeLightbox}
                className="mt-8 inline-block self-start border border-primary px-8 py-3 text-[10px] tracking-[0.25em] text-primary transition-all duration-500 hover:bg-primary hover:text-primary-foreground"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                INQUIRE
              </a>
            </div>

            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute right-4 top-4 text-foreground/60 transition-colors hover:text-foreground"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>

            {/* Navigation */}
            <button
              onClick={() => navigateLightbox(-1)}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 transition-colors hover:text-primary"
              aria-label="Previous item"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              onClick={() => navigateLightbox(1)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/40 transition-colors hover:text-primary lg:right-auto lg:left-[60%] lg:-translate-x-1/2"
              aria-label="Next item"
            >
              <ChevronRight size={32} />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
