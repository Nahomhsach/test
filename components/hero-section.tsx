"use client"

import { useEffect, useState, useCallback } from "react"
import Image from "next/image"
import { useMousePosition } from "@/hooks/use-scroll-animations"
import { ChevronDown } from "lucide-react"

const heroImages = ["/images/hero-1.jpg", "/images/hero-2.jpg"]

export function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const mouse = useMousePosition()

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const scrollToContent = useCallback(() => {
    const el = document.getElementById("gallery")
    el?.scrollIntoView({ behavior: "smooth" })
  }, [])

  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden">
      {/* Background images with crossfade */}
      {heroImages.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-[2000ms]"
          style={{ opacity: i === currentImage ? 1 : 0 }}
        >
          <Image
            src={src}
            alt="Luxury fashion couture"
            fill
            className="object-cover"
            style={{
              transform: `scale(1.05) translate(${mouse.x * 8}px, ${mouse.y * 5}px)`,
              transition: "transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
            priority={i === 0}
          />
        </div>
      ))}

      {/* Dark overlay with vignette */}
      <div className="absolute inset-0 bg-background/60" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(10, 8, 6, 0.7) 100%)",
        }}
      />

      {/* Noise overlay */}
      <div className="noise-overlay absolute inset-0" />

      {/* Geometric line decorations */}
      <div className="absolute left-10 top-1/4 hidden h-px w-24 bg-primary/20 lg:block" />
      <div className="absolute right-10 bottom-1/4 hidden h-px w-24 bg-primary/20 lg:block" />
      <div className="absolute top-1/3 left-10 hidden h-24 w-px bg-primary/20 lg:block" />
      <div className="absolute bottom-1/3 right-10 hidden h-24 w-px bg-primary/20 lg:block" />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        {/* Small top label */}
        <div
          className="mb-6 flex items-center gap-4 overflow-hidden"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 1s ease 0.3s",
          }}
        >
          <span className="h-px w-8 bg-primary/50" />
          <span
            className="text-[10px] tracking-[0.5em] text-primary"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            HAUTE COUTURE
          </span>
          <span className="h-px w-8 bg-primary/50" />
        </div>

        {/* Main heading with floating effect */}
        <h1
          className="mb-2 text-5xl font-light leading-none tracking-[0.08em] text-foreground sm:text-7xl lg:text-8xl xl:text-9xl"
          style={{
            fontFamily: "var(--font-cormorant)",
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded
              ? `translateY(0) translate(${mouse.x * 3}px, ${mouse.y * 2}px)`
              : "translateY(40px)",
            transition:
              "opacity 1.2s ease 0.5s, transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          }}
        >
          Bana La Mode
        </h1>

        {/* Decorative line */}
        <div
          className="my-6 h-px bg-primary/40"
          style={{
            width: isLoaded ? "120px" : "0px",
            transition: "width 1.5s ease 1s",
          }}
        />

        {/* Subtitle */}
        <p
          className="max-w-lg text-sm font-light leading-relaxed tracking-[0.15em] text-foreground/60 sm:text-base"
          style={{
            fontFamily: "var(--font-montserrat)",
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 1s ease 1.2s",
          }}
        >
          Where heritage craftsmanship meets contemporary vision. Bespoke
          couture, meticulously handcrafted for the extraordinary.
        </p>

        {/* CTA Buttons */}
        <div
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 1s ease 1.5s",
          }}
        >
          <a
            href="#gallery"
            className="group relative overflow-hidden border border-primary bg-primary px-10 py-3.5 text-xs tracking-[0.25em] text-primary-foreground transition-all duration-500"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="relative z-10">EXPLORE COLLECTIONS</span>
            <span className="absolute inset-0 -translate-x-full bg-foreground transition-transform duration-500 group-hover:translate-x-0" />
            <span className="absolute inset-0 z-10 flex items-center justify-center text-xs tracking-[0.25em] text-background opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              EXPLORE COLLECTIONS
            </span>
          </a>
          <a
            href="#booking"
            className="border border-foreground/20 px-10 py-3.5 text-xs tracking-[0.25em] text-foreground/80 transition-all duration-500 hover:border-primary hover:text-primary"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            BOOK CONSULTATION
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
        aria-label="Scroll to content"
        style={{
          opacity: isLoaded ? 1 : 0,
          transition: "opacity 1s ease 2s",
        }}
      >
        <span
          className="text-[9px] tracking-[0.4em] text-foreground/40"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          SCROLL
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce text-primary/60" />
      </button>

      {/* Side text */}
      <div
        className="absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 -rotate-90 lg:block"
        style={{
          opacity: isLoaded ? 1 : 0,
          transition: "opacity 1s ease 1.8s",
        }}
      >
        <span
          className="text-[9px] tracking-[0.5em] text-foreground/30"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          EST. 2024
        </span>
      </div>

      <div
        className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 rotate-90 lg:block"
        style={{
          opacity: isLoaded ? 1 : 0,
          transition: "opacity 1s ease 1.8s",
        }}
      >
        <span
          className="text-[9px] tracking-[0.5em] text-foreground/30"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          BESPOKE FASHION
        </span>
      </div>
    </section>
  )
}
