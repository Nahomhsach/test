"use client"

import { useScrollReveal } from "@/hooks/use-scroll-animations"
import { Scissors, Ruler, Sparkles, Crown, Gem, Shirt } from "lucide-react"

const services = [
  {
    icon: Crown,
    title: "Haute Couture Design",
    description:
      "One-of-a-kind garments conceived and crafted entirely by hand, from initial sketch to final stitch. Each piece is a masterwork of sartorial artistry.",
    detail: "Starting from $15,000",
  },
  {
    icon: Scissors,
    title: "Bespoke Tailoring",
    description:
      "Precision-cut and hand-finished garments tailored to your exact measurements, proportions, and personal style with uncompromising attention to detail.",
    detail: "Starting from $5,000",
  },
  {
    icon: Ruler,
    title: "Expert Alterations",
    description:
      "Masterful modifications that preserve the integrity of fine garments while achieving a flawless, customized fit worthy of the original design intent.",
    detail: "Consultation Required",
  },
  {
    icon: Sparkles,
    title: "Cultural Garments",
    description:
      "Exquisitely crafted traditional and ceremonial garments that honor cultural heritage while incorporating contemporary luxury finishes and techniques.",
    detail: "Starting from $8,000",
  },
  {
    icon: Gem,
    title: "Bridal Couture",
    description:
      "Dream wedding ensembles brought to life through months of meticulous handwork, featuring the world's finest fabrics, laces, and embellishments.",
    detail: "Starting from $12,000",
  },
  {
    icon: Shirt,
    title: "Personal Styling",
    description:
      "A curated wardrobe experience guided by our creative director, blending your personal aesthetic with the sophistication of Bana La Mode.",
    detail: "By Appointment",
  },
]

export function ServicesSection() {
  const [titleRef, titleRevealed] = useScrollReveal<HTMLDivElement>()
  const [gridRef, gridRevealed] = useScrollReveal<HTMLDivElement>()

  return (
    <section id="services" className="relative py-24 lg:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 top-1/4 h-80 w-80 rounded-full bg-primary/[0.02] blur-3xl" />
        <div className="absolute -left-40 bottom-1/4 h-80 w-80 rounded-full bg-primary/[0.02] blur-3xl" />
      </div>

      <div className="noise-overlay absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Title */}
        <div
          ref={titleRef}
          className="mb-20 text-center"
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
            ATELIER SERVICES
          </span>
          <h2
            className="mb-4 text-4xl font-light tracking-[0.05em] text-foreground sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Artisanal Mastery
          </h2>
          <div className="mx-auto h-px w-16 bg-primary/40" />
          <p
            className="mx-auto mt-6 max-w-xl text-sm font-light leading-relaxed tracking-wider text-foreground/50"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Every service at Bana La Mode is an invitation to experience fashion
            as it was meant to be: personal, exquisite, and utterly
            transformative.
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="glass-gold group relative overflow-hidden p-8 transition-all duration-700 hover:border-primary/40 lg:p-10"
                style={{
                  opacity: gridRevealed ? 1 : 0,
                  transform: gridRevealed ? "translateY(0)" : "translateY(30px)",
                  transition: `all 0.8s ease ${i * 0.1}s`,
                }}
              >
                {/* Icon */}
                <div className="mb-6 flex h-12 w-12 items-center justify-center border border-primary/20 text-primary transition-all duration-500 group-hover:border-primary/50 group-hover:bg-primary/10">
                  <Icon size={20} strokeWidth={1} />
                </div>

                {/* Title */}
                <h3
                  className="mb-3 text-xl font-light tracking-[0.05em] text-foreground"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  className="mb-6 text-[11px] leading-relaxed tracking-wider text-foreground/50"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {service.description}
                </p>

                {/* Detail */}
                <div className="flex items-center gap-3">
                  <span className="h-px flex-1 bg-border" />
                  <span
                    className="text-[9px] tracking-[0.3em] text-primary/70"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {service.detail.toUpperCase()}
                  </span>
                </div>

                {/* Hover line accent */}
                <div className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-700 group-hover:w-full" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
